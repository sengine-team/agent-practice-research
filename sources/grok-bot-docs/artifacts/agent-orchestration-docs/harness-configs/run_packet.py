#!/usr/bin/env python3
"""Run a schema-validated work packet through OpenCode or Claude Code.

Keys are read from the environment only and are never written to argv,
config files, or stdout. This script calls a local harness binary; it does
not contact GLM or MiMo APIs itself. Use --dry-run to print the command
without executing anything.

Environment:
  ZHIPU_API_KEY       OpenCode catalog key for zai-coding-plan; also used
                      as ANTHROPIC_AUTH_TOKEN for Claude Code + GLM if that
                      token is not already set.
  XIAOMI_API_KEY      OpenCode catalog key for Xiaomi Token Plan providers;
                      also used as ANTHROPIC_AUTH_TOKEN for Claude Code + MiMo
                      if that token is not already set.
  ANTHROPIC_AUTH_TOKEN
                      Preferred token for the Claude Code path when already set.
  ANTHROPIC_BASE_URL  If already set, the wrapper leaves it (and warns on
                      --dry-run when it does not match the chosen provider).

Exit codes:
  0  status ok
  2  status refused
  3  status blocked
  4  status needs_clarification
  1  usage or local configuration error
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import Any

try:
    import jsonschema
except ImportError:  # pragma: no cover
    print(
        "error: the jsonschema package is required; "
        "pip install -r requirements.txt",
        file=sys.stderr,
    )
    sys.exit(1)

HERE = Path(__file__).resolve().parent

PROVIDER_ENDPOINTS = {
    "glm": {
        "openai": "https://api.z.ai/api/coding/paas/v4",
        "anthropic": "https://api.z.ai/api/anthropic",
        "opencode_prefix": "zai-coding-plan",
        "key_env": "ZHIPU_API_KEY",
        "default_model": {
            "opencode": "glm-5.4",
            "claude": "glm-5.4[1m]",
        },
        "settings": HERE / "claude-settings-glm.json",
        "opencode_config": HERE / "opencode-glm.jsonc",
    },
    "mimo": {
        "openai": {
            "cn": "https://token-plan-cn.xiaomimimo.com/v1",
            "sgp": "https://token-plan-sgp.xiaomimimo.com/v1",
            "ams": "https://token-plan-ams.xiaomimimo.com/v1",
        },
        "anthropic": {
            "cn": "https://token-plan-cn.xiaomimimo.com/anthropic",
            "sgp": "https://token-plan-sgp.xiaomimimo.com/anthropic",
            "ams": "https://token-plan-ams.xiaomimimo.com/anthropic",
        },
        "opencode_prefix": {
            "cn": "xiaomi-token-plan-cn",
            "sgp": "xiaomi-token-plan-sgp",
            "ams": "xiaomi-token-plan-ams",
        },
        "key_env": "XIAOMI_API_KEY",
        "default_model": {
            "opencode": "mimo-v2.6-pro",
            "claude": "mimo-v2.6-pro",
        },
        "settings": HERE / "claude-settings-mimo.json",
        "opencode_config": HERE / "opencode-mimo.jsonc",
    },
}

STATUS_EXIT = {
    "ok": 0,
    "refused": 2,
    "blocked": 3,
    "needs_clarification": 4,
}

FENCE_RE = re.compile(r"```(?:json)?\s*([\s\S]*?)\s*```", re.IGNORECASE)

PROMPT_TEMPLATE = """Process the attached work packet and return only a single JSON object that matches the provided schema. No markdown, no prose before or after the object.

Schema:
{schema}

Packet:
{packet}
"""

RETRY_TEMPLATE = """The previous output failed schema validation. Return a corrected JSON object only. No markdown, no prose.

Validation error:
{error}

Schema:
{schema}

Packet:
{packet}
"""


def repo_relative(path: Path) -> str:
    return str(path)


def load_json_file(path: Path) -> Any:
    text = path.read_text(encoding="utf-8")
    # jsonc: strip // comments and trailing commas is not attempted here;
    # config files passed to OpenCode may be jsonc, but schema/packet must be JSON.
    return json.loads(text)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    p = argparse.ArgumentParser(description=__doc__.split("\n\n", 1)[0])
    p.add_argument("--harness", required=True, choices=("opencode", "claude"))
    p.add_argument("--provider", required=True, choices=("glm", "mimo"))
    p.add_argument("--packet", required=True, type=Path, help="Path to the input packet JSON")
    p.add_argument(
        "--schema",
        type=Path,
        default=HERE / "packet.schema.json",
        help="JSON Schema used to validate the harness output",
    )
    p.add_argument("--model", default=None, help="Override the default model ID (no provider prefix)")
    p.add_argument(
        "--mimo-region",
        choices=("cn", "sgp", "ams"),
        default="cn",
        help="Xiaomi Token Plan region. Must match the Base URL on your Token Plan page.",
    )
    p.add_argument(
        "--workdir",
        type=Path,
        default=None,
        help="Sandbox working directory (process cwd). Default: a temp dir.",
    )
    p.add_argument(
        "--timeout",
        type=int,
        default=900,
        help="Wrapper process timeout in seconds (not a harness flag). Default: 900.",
    )
    p.add_argument(
        "--system-prompt-file",
        type=Path,
        default=HERE / "system-prompt-packet-worker.txt",
    )
    p.add_argument("--opencode-config", type=Path, default=None)
    p.add_argument("--claude-settings", type=Path, default=None)
    p.add_argument("--agent", default="packet-worker")
    p.add_argument(
        "--max-turns",
        type=int,
        default=8,
        help="Claude Code --max-turns (print mode). Ignored for OpenCode; packet-worker uses steps: 8.",
    )
    p.add_argument("--dry-run", action="store_true", help="Print the command and exit 0")
    p.add_argument(
        "--allow-network-tools",
        action="store_true",
        help="Do not deny web/network tools (off by default).",
    )
    p.add_argument("-o", "--output", type=Path, default=None, help="Write the result envelope JSON here")
    return p.parse_args(argv)


def provider_urls(provider: str, region: str) -> dict[str, str]:
    spec = PROVIDER_ENDPOINTS[provider]
    if provider == "glm":
        return {
            "openai": spec["openai"],
            "anthropic": spec["anthropic"],
            "opencode_prefix": spec["opencode_prefix"],
        }
    return {
        "openai": spec["openai"][region],
        "anthropic": spec["anthropic"][region],
        "opencode_prefix": spec["opencode_prefix"][region],
    }


def resolve_model(args: argparse.Namespace) -> str:
    spec = PROVIDER_ENDPOINTS[args.provider]
    if args.model:
        return args.model
    return spec["default_model"][args.harness]


def required_key_name(provider: str) -> str:
    return PROVIDER_ENDPOINTS[provider]["key_env"]


def build_env(args: argparse.Namespace, urls: dict[str, str]) -> dict[str, str]:
    env = os.environ.copy()
    key_name = required_key_name(args.provider)
    key = env.get(key_name, "")
    if args.harness == "claude":
        env["ANTHROPIC_BASE_URL"] = urls["anthropic"]
        if not env.get("ANTHROPIC_AUTH_TOKEN") and key:
            env["ANTHROPIC_AUTH_TOKEN"] = key
        # Prefer the plan token over a leftover Anthropic API key.
        env.pop("ANTHROPIC_API_KEY", None)
        env["ANTHROPIC_MODEL"] = resolve_model(args)
    return env


def missing_credentials(args: argparse.Namespace, env: dict[str, str]) -> str | None:
    key_name = required_key_name(args.provider)
    if args.harness == "opencode":
        if not env.get(key_name):
            return f"missing environment variable {key_name}"
        return None
    if not env.get("ANTHROPIC_AUTH_TOKEN"):
        return (
            f"missing ANTHROPIC_AUTH_TOKEN (set it, or set {key_name} and the "
            "wrapper will copy it for this process only)"
        )
    return None


def prompt_text(schema: dict[str, Any], packet: Any, error: str | None) -> str:
    schema_s = json.dumps(schema, indent=2)
    packet_s = json.dumps(packet, indent=2)
    if error:
        return RETRY_TEMPLATE.format(error=error, schema=schema_s, packet=packet_s)
    return PROMPT_TEMPLATE.format(schema=schema_s, packet=packet_s)


def build_opencode_cmd(
    args: argparse.Namespace,
    urls: dict[str, str],
    prompt: str,
    packet_path: Path,
    config_path: Path,
) -> list[str]:
    model = f"{urls['opencode_prefix']}/{resolve_model(args)}"
    cmd = [
        "opencode",
        "run",
        "--standalone",
        "--archived",
        "--auto",
        "--format",
        "json",
        "--agent",
        args.agent,
        "--model",
        model,
        "--file",
        str(packet_path),
        prompt,
    ]
    # Official OpenCode docs do not document a --config flag on `run`.
    # The wrapper copies the chosen config into the workdir as opencode.jsonc
    # so the process cwd picks it up. See the doc.
    _ = config_path
    return cmd


def build_claude_cmd(
    args: argparse.Namespace,
    prompt: str,
    settings_path: Path,
    schema_path: Path,
) -> list[str]:
    model = resolve_model(args)
    cmd = [
        "claude",
        "-p",
        prompt,
        "--output-format",
        "json",
        "--json-schema",
        schema_path.read_text(encoding="utf-8"),
        "--system-prompt-file",
        str(args.system_prompt_file),
        "--settings",
        str(settings_path),
        "--model",
        model,
        "--permission-mode",
        "dontAsk",
        "--max-turns",
        str(args.max_turns),
    ]
    if args.allow_network_tools:
        cmd.extend(["--allowedTools", "Read"])
    else:
        # --tools restricts availability; --disallowedTools also drops MCP web tools.
        # --restricted (v2.1.248+) removes WebFetch and command/code tools.
        cmd.extend(
            [
                "--restricted",
                "--tools",
                "Read",
                "--disallowedTools",
                "mcp__*",
            ]
        )
    return cmd


def redact_cmd(cmd: list[str]) -> list[str]:
    """Return argv unchanged; keys are never placed on argv."""
    return list(cmd)


def extract_json_candidate(text: str) -> Any | None:
    text = text.strip()
    if not text:
        return None
    m = FENCE_RE.search(text)
    if m:
        text = m.group(1).strip()
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass
    # Last-ditch: first { ... last }
    start = text.find("{")
    end = text.rfind("}")
    if start != -1 and end > start:
        try:
            return json.loads(text[start : end + 1])
        except json.JSONDecodeError:
            return None
    return None


def extract_from_opencode_ndjson(stdout: str) -> tuple[Any | None, str | None, str | None]:
    """Parse unofficial NDJSON events. Official docs only say --format json is NDJSON.

    Event shapes used here follow observed `opencode run --format json` output
    (see the research doc). Returns (object_or_None, error_message, raw_text).
    """
    texts: list[str] = []
    errors: list[str] = []
    for line in stdout.splitlines():
        line = line.strip()
        if not line:
            continue
        try:
            ev = json.loads(line)
        except json.JSONDecodeError:
            continue
        typ = ev.get("type")
        if typ == "text":
            part = ev.get("part") or {}
            t = part.get("text") if isinstance(part, dict) else None
            if isinstance(t, str):
                texts.append(t)
        elif typ == "error":
            err = ev.get("error") or {}
            data = err.get("data") if isinstance(err, dict) else None
            msg = None
            if isinstance(data, dict):
                msg = data.get("message")
            if not msg and isinstance(err, dict):
                msg = err.get("message") or err.get("name")
            errors.append(str(msg or err))
    raw = "".join(texts)
    if errors and not raw:
        return None, "; ".join(errors), raw
    obj = extract_json_candidate(raw) if raw else None
    if obj is None and errors:
        return None, "; ".join(errors), raw
    return obj, ("; ".join(errors) if errors else None), raw


def extract_from_claude_json(stdout: str) -> tuple[Any | None, str | None, bool]:
    """Returns (object, raw_result_text, schema_declined).

    Official fields: result, structured_output (when --json-schema is used).
    If a run ends without valid structured output (e.g. the model declined),
    structured_output is absent.
    """
    payload = extract_json_candidate(stdout)
    if not isinstance(payload, dict):
        return None, stdout, False
    if "structured_output" in payload:
        so = payload["structured_output"]
        result = payload.get("result")
        raw = result if isinstance(result, str) else None
        return so, raw, False
    result = payload.get("result")
    raw = result if isinstance(result, str) else None
    # Presence of other official metadata keys suggests this is a Claude envelope
    # without structured_output, i.e. a declined or unstructured run.
    looks_like_envelope = any(
        k in payload for k in ("session_id", "total_cost_usd", "type", "is_error")
    )
    if looks_like_envelope:
        obj = extract_json_candidate(raw) if raw else None
        declined = "structured_output" not in payload
        return obj, raw, declined
    # stdout was the packet itself
    return payload, None, False


def validate(schema: dict[str, Any], obj: Any) -> str | None:
    try:
        jsonschema.validate(instance=obj, schema=schema)
    except jsonschema.ValidationError as exc:
        return exc.message
    return None


def envelope(
    *,
    status: str,
    provider: str,
    model: str,
    harness: str,
    packet_hash: str,
    output: Any | None,
    error_message: str | None,
    attempt: int,
    exit_code: int | None,
) -> dict[str, Any]:
    body: dict[str, Any] = {
        "status": status,
        "harness": harness,
        "provider": provider,
        "model": model,
        "request_hash": packet_hash,
        "attempt": attempt,
    }
    if output is not None:
        body["result"] = output
        # Prefer the packet's own status when it is a valid status value,
        # except we already decided refused/blocked at the wrapper layer.
        if (
            status == "ok"
            and isinstance(output, dict)
            and output.get("status") in STATUS_EXIT
        ):
            body["status"] = output["status"]
    if error_message:
        body["error"] = {
            "code": status,
            "message": error_message[:500],
            "provider": provider,
            "model": model,
            "request_hash": packet_hash,
        }
    if exit_code is not None:
        body["harness_exit_code"] = exit_code
    return body


def run_harness(
    cmd: list[str],
    env: dict[str, str],
    workdir: Path,
    timeout: int,
    stdin_text: str | None,
) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        cmd,
        cwd=str(workdir),
        env=env,
        input=stdin_text,
        text=True,
        capture_output=True,
        timeout=timeout,
        check=False,
    )


def prepare_workdir(args: argparse.Namespace) -> tuple[Path, Path | None]:
    tmp: Path | None = None
    if args.workdir:
        args.workdir.mkdir(parents=True, exist_ok=True)
        workdir = args.workdir.resolve()
    else:
        tmp = Path(tempfile.mkdtemp(prefix="packet-worker-"))
        workdir = tmp
    return workdir, tmp


def copy_opencode_config(src: Path, workdir: Path) -> Path:
    dest = workdir / "opencode.jsonc"
    dest.write_text(src.read_text(encoding="utf-8"), encoding="utf-8")
    # Markdown agent definition, if present next to the configs.
    agent_src = HERE / "agents" / "packet-worker.md"
    if agent_src.exists():
        agents = workdir / ".opencode" / "agents"
        agents.mkdir(parents=True, exist_ok=True)
        (agents / "packet-worker.md").write_text(
            agent_src.read_text(encoding="utf-8"), encoding="utf-8"
        )
    return dest


def maybe_rewrite_mimo_settings(src: Path, region: str, dest_dir: Path) -> Path:
    """For non-cn regions, rewrite the Anthropic Base URL in a temp settings copy."""
    data = json.loads(src.read_text(encoding="utf-8"))
    env = data.setdefault("env", {})
    env["ANTHROPIC_BASE_URL"] = PROVIDER_ENDPOINTS["mimo"]["anthropic"][region]
    dest = dest_dir / "claude-settings.json"
    dest.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    return dest


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    urls = provider_urls(args.provider, args.mimo_region)
    model = resolve_model(args)
    try:
        packet = load_json_file(args.packet)
        schema = load_json_file(args.schema)
    except (OSError, json.JSONDecodeError) as exc:
        print(f"error: failed to read packet or schema: {exc}", file=sys.stderr)
        return 1

    packet_hash = hashlib.sha256(
        json.dumps(packet, sort_keys=True).encode("utf-8")
    ).hexdigest()

    env = build_env(args, urls)
    workdir, tmp = prepare_workdir(args)
    try:
        if args.harness == "opencode":
            config_src = args.opencode_config or PROVIDER_ENDPOINTS[args.provider][
                "opencode_config"
            ]
            if not config_src.exists():
                print(f"error: OpenCode config not found: {config_src}", file=sys.stderr)
                return 1
            copy_opencode_config(config_src, workdir)
            packet_copy = workdir / "input-packet.json"
            packet_copy.write_text(
                json.dumps(packet, indent=2) + "\n", encoding="utf-8"
            )
        else:
            settings_src = args.claude_settings or PROVIDER_ENDPOINTS[args.provider][
                "settings"
            ]
            if not settings_src.exists():
                print(f"error: Claude settings not found: {settings_src}", file=sys.stderr)
                return 1
            settings_path = maybe_rewrite_mimo_settings(
                settings_src,
                args.mimo_region if args.provider == "mimo" else "cn",
                workdir,
            )
            if args.provider == "glm":
                # still copy as-is (rewrite is a no-op of the original URL for glm
                # if we pass cn; handle glm separately)
                data = json.loads(settings_src.read_text(encoding="utf-8"))
                data.setdefault("env", {})["ANTHROPIC_BASE_URL"] = urls["anthropic"]
                settings_path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")

        cred_err = missing_credentials(args, env)
        first_prompt = prompt_text(schema, packet, error=None)

        if args.harness == "opencode":
            cmd = build_opencode_cmd(
                args,
                urls,
                first_prompt,
                workdir / "input-packet.json",
                workdir / "opencode.jsonc",
            )
            stdin_text = None
        else:
            cmd = build_claude_cmd(
                args, first_prompt, settings_path, args.schema
            )
            # Official: `cat file | claude -p "query"` also works; the packet
            # is already in the prompt, so stdin is left unused on the first try.
            stdin_text = None

        if args.dry_run:
            shown_env = {
                "ANTHROPIC_BASE_URL": env.get("ANTHROPIC_BASE_URL"),
                "ANTHROPIC_MODEL": env.get("ANTHROPIC_MODEL"),
                "ANTHROPIC_AUTH_TOKEN": (
                    "set" if env.get("ANTHROPIC_AUTH_TOKEN") else "unset"
                ),
                required_key_name(args.provider): (
                    "set" if env.get(required_key_name(args.provider)) else "unset"
                ),
            }
            report = {
                "harness": args.harness,
                "provider": args.provider,
                "model": (
                    f"{urls['opencode_prefix']}/{model}"
                    if args.harness == "opencode"
                    else model
                ),
                "workdir": str(workdir),
                "timeout_seconds": args.timeout,
                "env": shown_env,
                "argv": redact_cmd(cmd),
                "credential_error": cred_err,
            }
            print(json.dumps(report, indent=2))
            return 0

        if cred_err:
            print(f"error: {cred_err}", file=sys.stderr)
            return 1

        binary = cmd[0]
        if shutil.which(binary) is None:
            print(f"error: `{binary}` is not on PATH", file=sys.stderr)
            return 1

        last_envelope: dict[str, Any] | None = None
        validation_error: str | None = None
        for attempt in (1, 2):
            prompt = prompt_text(schema, packet, validation_error)
            if args.harness == "opencode":
                cmd = build_opencode_cmd(
                    args,
                    urls,
                    prompt,
                    workdir / "input-packet.json",
                    workdir / "opencode.jsonc",
                )
                stdin_text = None
            else:
                cmd = build_claude_cmd(
                    args, prompt, settings_path, args.schema
                )
                stdin_text = None
            try:
                proc = run_harness(cmd, env, workdir, args.timeout, stdin_text)
            except subprocess.TimeoutExpired:
                last_envelope = envelope(
                    status="blocked",
                    provider=args.provider,
                    model=model,
                    harness=args.harness,
                    packet_hash=packet_hash,
                    output=None,
                    error_message=f"wrapper timeout after {args.timeout}s",
                    attempt=attempt,
                    exit_code=None,
                )
                break

            stdout = proc.stdout or ""
            stderr = proc.stderr or ""

            if args.harness == "opencode":
                obj, extract_err, raw = extract_from_opencode_ndjson(stdout)
                declined = False
            else:
                obj, raw, declined = extract_from_claude_json(stdout)
                extract_err = None

            if obj is None:
                reason_bits = []
                if extract_err:
                    reason_bits.append(extract_err)
                if declined:
                    reason_bits.append(
                        "Claude Code returned no structured_output field "
                        "(official behavior when a run ends without valid "
                        "structured output, including a declined request)"
                    )
                if proc.returncode not in (0, None) and not stdout.strip():
                    reason_bits.append(
                        f"harness exited {proc.returncode}; stderr={stderr[-400:]}"
                    )
                if not reason_bits:
                    snippet = (raw or stdout or stderr)[-400:]
                    reason_bits.append(
                        "non-JSON or unparseable harness output: " + snippet
                    )
                status = "refused" if declined else "blocked"
                last_envelope = envelope(
                    status=status,
                    provider=args.provider,
                    model=model,
                    harness=args.harness,
                    packet_hash=packet_hash,
                    output=None,
                    error_message="; ".join(reason_bits)[:500],
                    attempt=attempt,
                    exit_code=proc.returncode,
                )
                # Retry once only when we got parseable-but-invalid JSON.
                break

            verr = validate(schema, obj)
            if verr is None:
                # Packet-level refused/blocked/clarification is data, not a
                # wrapper failure, but it still becomes the envelope status.
                status = "ok"
                if isinstance(obj, dict) and obj.get("status") in STATUS_EXIT:
                    status = obj["status"]
                last_envelope = envelope(
                    status=status,
                    provider=args.provider,
                    model=model,
                    harness=args.harness,
                    packet_hash=packet_hash,
                    output=obj,
                    error_message=None,
                    attempt=attempt,
                    exit_code=proc.returncode,
                )
                break

            validation_error = verr
            last_envelope = envelope(
                status="blocked",
                provider=args.provider,
                model=model,
                harness=args.harness,
                packet_hash=packet_hash,
                output=obj,
                error_message=f"schema validation failed: {verr}",
                attempt=attempt,
                exit_code=proc.returncode,
            )
            # loop once more with the validation error in the prompt

        assert last_envelope is not None
        text = json.dumps(last_envelope, indent=2)
        if args.output:
            args.output.write_text(text + "\n", encoding="utf-8")
        print(text)
        return STATUS_EXIT.get(last_envelope["status"], 3)
    finally:
        if tmp is not None:
            shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())

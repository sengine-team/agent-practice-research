#!/usr/bin/env python3
"""Syntactic and unit tests for run_packet.py. Does not call any provider API."""

from __future__ import annotations

import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import run_packet  # noqa: E402


SCHEMA = {
    "type": "object",
    "additionalProperties": False,
    "required": ["status"],
    "properties": {
        "status": {"enum": ["ok", "refused", "blocked", "needs_clarification"]},
        "result": True,
        "error": {"type": "object"},
        "questions": {"type": "array"},
        "assumptions": {"type": "array"},
    },
}


class DryRunTests(unittest.TestCase):
    def setUp(self) -> None:
        self.packet = HERE / "example-packet.json"
        self.schema = HERE / "packet.schema.json"

    def _dry(self, extra: list[str], env: dict[str, str] | None = None) -> dict:
        cmd = [
            sys.executable,
            str(HERE / "run_packet.py"),
            "--dry-run",
            "--packet",
            str(self.packet),
            "--schema",
            str(self.schema),
            *extra,
        ]
        merged = os.environ.copy()
        # Drop leftover tokens so dry-run reports accurately.
        for k in ("ZHIPU_API_KEY", "XIAOMI_API_KEY", "ANTHROPIC_AUTH_TOKEN", "ANTHROPIC_API_KEY"):
            merged.pop(k, None)
        if env:
            merged.update(env)
        proc = subprocess.run(cmd, capture_output=True, text=True, env=merged, check=False)
        self.assertEqual(proc.returncode, 0, proc.stderr)
        return json.loads(proc.stdout)

    def test_opencode_glm_command_shape(self) -> None:
        report = self._dry(["--harness", "opencode", "--provider", "glm"])
        argv = report["argv"]
        self.assertEqual(argv[0], "opencode")
        self.assertIn("run", argv)
        self.assertIn("--standalone", argv)
        self.assertIn("--format", argv)
        self.assertEqual(argv[argv.index("--format") + 1], "json")
        self.assertIn("--auto", argv)
        self.assertIn("--archived", argv)
        self.assertIn("--agent", argv)
        self.assertEqual(argv[argv.index("--agent") + 1], "packet-worker")
        self.assertEqual(argv[argv.index("--model") + 1], "zai-coding-plan/glm-5.4")
        self.assertIn("--file", argv)
        self.assertTrue(any(a.endswith("input-packet.json") for a in argv))
        joined = " ".join(argv)
        self.assertNotIn("sk-", joined)
        self.assertNotIn("tp-", joined)
        self.assertEqual(report["env"]["ZHIPU_API_KEY"], "unset")

    def test_opencode_mimo_region_prefixes(self) -> None:
        for region, prefix in (
            ("cn", "xiaomi-token-plan-cn"),
            ("sgp", "xiaomi-token-plan-sgp"),
            ("ams", "xiaomi-token-plan-ams"),
        ):
            report = self._dry(
                ["--harness", "opencode", "--provider", "mimo", "--mimo-region", region]
            )
            self.assertEqual(
                report["argv"][report["argv"].index("--model") + 1],
                f"{prefix}/mimo-v2.6-pro",
            )

    def test_claude_glm_command_shape(self) -> None:
        report = self._dry(["--harness", "claude", "--provider", "glm"])
        argv = report["argv"]
        self.assertEqual(argv[0], "claude")
        self.assertIn("-p", argv)
        self.assertEqual(argv[argv.index("--output-format") + 1], "json")
        self.assertIn("--json-schema", argv)
        self.assertIn("--system-prompt-file", argv)
        self.assertIn("--settings", argv)
        self.assertIn("--restricted", argv)
        self.assertEqual(argv[argv.index("--permission-mode") + 1], "dontAsk")
        self.assertEqual(argv[argv.index("--model") + 1], "glm-5.4[1m]")
        self.assertEqual(argv[argv.index("--tools") + 1], "Read")
        self.assertEqual(argv[argv.index("--disallowedTools") + 1], "mcp__*")
        self.assertEqual(report["env"]["ANTHROPIC_BASE_URL"], "https://api.z.ai/api/anthropic")
        self.assertEqual(report["env"]["ANTHROPIC_AUTH_TOKEN"], "unset")
        self.assertTrue(report["credential_error"])

    def test_claude_mimo_sgp_base_url(self) -> None:
        report = self._dry(
            ["--harness", "claude", "--provider", "mimo", "--mimo-region", "sgp"]
        )
        self.assertEqual(
            report["env"]["ANTHROPIC_BASE_URL"],
            "https://token-plan-sgp.xiaomimimo.com/anthropic",
        )
        self.assertEqual(report["argv"][report["argv"].index("--model") + 1], "mimo-v2.6-pro")

    def test_dry_run_redacts_keys(self) -> None:
        report = self._dry(
            ["--harness", "claude", "--provider", "glm"],
            env={"ZHIPU_API_KEY": "secret-should-never-appear"},
        )
        blob = json.dumps(report)
        self.assertNotIn("secret-should-never-appear", blob)
        self.assertEqual(report["env"]["ZHIPU_API_KEY"], "set")
        self.assertEqual(report["env"]["ANTHROPIC_AUTH_TOKEN"], "set")


class ExtractAndValidateTests(unittest.TestCase):
    def test_extract_claude_structured_output(self) -> None:
        payload = {
            "session_id": "abc",
            "result": "ignored prose",
            "structured_output": {"status": "ok", "result": {"done": True}},
            "total_cost_usd": 0,
        }
        obj, raw, declined = run_packet.extract_from_claude_json(json.dumps(payload))
        self.assertEqual(obj, {"status": "ok", "result": {"done": True}})
        self.assertEqual(raw, "ignored prose")
        self.assertFalse(declined)

    def test_extract_claude_declined_has_no_structured_output(self) -> None:
        payload = {
            "session_id": "abc",
            "result": "I can't help with that.",
            "total_cost_usd": 0,
        }
        obj, raw, declined = run_packet.extract_from_claude_json(json.dumps(payload))
        self.assertIsNone(obj)
        self.assertTrue(declined)
        self.assertIn("can't help", raw or "")

    def test_extract_opencode_ndjson_text(self) -> None:
        lines = [
            json.dumps({"type": "step_start", "sessionID": "ses_1"}),
            json.dumps(
                {
                    "type": "text",
                    "sessionID": "ses_1",
                    "part": {"type": "text", "text": '{"status":"ok","result":1}'},
                }
            ),
            json.dumps(
                {
                    "type": "step_finish",
                    "part": {"type": "step-finish", "reason": "stop"},
                }
            ),
        ]
        obj, err, raw = run_packet.extract_from_opencode_ndjson("\n".join(lines))
        self.assertEqual(obj, {"status": "ok", "result": 1})
        self.assertIsNone(err)
        self.assertIn("status", raw)

    def test_extract_opencode_error_event(self) -> None:
        line = json.dumps(
            {
                "type": "error",
                "error": {"name": "APIError", "data": {"message": "Rate limit exceeded"}},
            }
        )
        obj, err, raw = run_packet.extract_from_opencode_ndjson(line)
        self.assertIsNone(obj)
        self.assertIn("Rate limit exceeded", err or "")

    def test_schema_accepts_example_statuses(self) -> None:
        schema = json.loads((HERE / "packet.schema.json").read_text())
        self.assertIsNone(run_packet.validate(schema, {"status": "ok"}))
        self.assertIsNone(
            run_packet.validate(
                schema,
                {
                    "status": "needs_clarification",
                    "questions": [
                        {
                            "id": "q1",
                            "prompt": "Which auth?",
                            "choices": ["oauth", "token"],
                        }
                    ],
                },
            )
        )
        self.assertIsNotNone(run_packet.validate(schema, {"status": "maybe"}))
        self.assertIsNotNone(run_packet.validate(schema, {"status": "ok", "extra": 1}))

    def test_fenced_json(self) -> None:
        self.assertEqual(
            run_packet.extract_json_candidate('```json\n{"status":"ok"}\n```'),
            {"status": "ok"},
        )


class MockedHarnessTests(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = Path(tempfile.mkdtemp())
        self.out = self.tmp / "out.json"
        self.packet = HERE / "example-packet.json"
        self.schema = HERE / "packet.schema.json"

    def tearDown(self) -> None:
        import shutil

        shutil.rmtree(self.tmp, ignore_errors=True)

    def _run_mocked(self, stdout: str, returncode: int = 0, extra: list[str] | None = None):
        def fake_run(*_a, **_k):
            class P:
                pass

            p = P()
            p.stdout = stdout
            p.stderr = ""
            p.returncode = returncode
            return p

        argv = [
            "--harness",
            "claude",
            "--provider",
            "glm",
            "--packet",
            str(self.packet),
            "--schema",
            str(self.schema),
            "--workdir",
            str(self.tmp / "work"),
            "-o",
            str(self.out),
            *(extra or []),
        ]
        env = {"ZHIPU_API_KEY": "test-key-not-real", "PATH": os.environ.get("PATH", "")}
        with patch.dict(os.environ, env, clear=False):
            with patch("run_packet.shutil.which", return_value="/usr/bin/claude"):
                with patch("run_packet.run_harness", side_effect=fake_run):
                    return run_packet.main(argv)

    def test_valid_structured_output_ok(self) -> None:
        payload = json.dumps(
            {
                "session_id": "s",
                "structured_output": {"status": "ok"},
                "result": "",
                "total_cost_usd": 0,
            }
        )
        code = self._run_mocked(payload)
        self.assertEqual(code, 0)
        body = json.loads(self.out.read_text())
        self.assertEqual(body["status"], "ok")

    def test_declined_maps_to_refused(self) -> None:
        payload = json.dumps(
            {
                "session_id": "s",
                "result": "I must refuse this request.",
                "total_cost_usd": 0,
            }
        )
        code = self._run_mocked(payload)
        self.assertEqual(code, 2)
        body = json.loads(self.out.read_text())
        self.assertEqual(body["status"], "refused")
        self.assertIn("structured_output", body["error"]["message"])

    def test_invalid_then_retry_succeeds(self) -> None:
        bad = json.dumps(
            {
                "session_id": "s",
                "structured_output": {"status": "not-a-status"},
                "total_cost_usd": 0,
            }
        )
        good = json.dumps(
            {
                "session_id": "s",
                "structured_output": {"status": "ok"},
                "total_cost_usd": 0,
            }
        )
        calls = {"n": 0}

        def fake_run(cmd, *a, **k):
            calls["n"] += 1
            class P:
                pass

            p = P()
            p.stdout = bad if calls["n"] == 1 else good
            p.stderr = ""
            p.returncode = 0
            # Second prompt must include the validation error.
            if calls["n"] == 2:
                prompt = cmd[cmd.index("-p") + 1]
                self.assertIn("failed schema validation", prompt.lower())
            return p

        argv = [
            "--harness",
            "claude",
            "--provider",
            "glm",
            "--packet",
            str(self.packet),
            "--schema",
            str(self.schema),
            "--workdir",
            str(self.tmp / "work"),
            "-o",
            str(self.out),
        ]
        env = {"ZHIPU_API_KEY": "test-key-not-real"}
        with patch.dict(os.environ, env, clear=False):
            with patch("run_packet.shutil.which", return_value="/usr/bin/claude"):
                with patch("run_packet.run_harness", side_effect=fake_run):
                    code = run_packet.main(argv)
        self.assertEqual(code, 0)
        self.assertEqual(calls["n"], 2)
        self.assertEqual(json.loads(self.out.read_text())["status"], "ok")
        self.assertEqual(json.loads(self.out.read_text())["attempt"], 2)

    def test_invalid_twice_maps_to_blocked(self) -> None:
        bad = json.dumps(
            {
                "session_id": "s",
                "structured_output": {"status": "not-a-status"},
                "total_cost_usd": 0,
            }
        )
        code = self._run_mocked(bad)
        self.assertEqual(code, 3)
        body = json.loads(self.out.read_text())
        self.assertEqual(body["status"], "blocked")
        self.assertEqual(body["attempt"], 2)

    def test_non_json_maps_to_blocked(self) -> None:
        code = self._run_mocked("hello I am your helpful assistant")
        self.assertEqual(code, 3)
        body = json.loads(self.out.read_text())
        self.assertEqual(body["status"], "blocked")

    def test_timeout_maps_to_blocked(self) -> None:
        def boom(*_a, **_k):
            raise subprocess.TimeoutExpired(cmd="claude", timeout=1)

        argv = [
            "--harness",
            "claude",
            "--provider",
            "glm",
            "--packet",
            str(self.packet),
            "--schema",
            str(self.schema),
            "--workdir",
            str(self.tmp / "work"),
            "-o",
            str(self.out),
        ]
        with patch.dict(os.environ, {"ZHIPU_API_KEY": "test-key-not-real"}):
            with patch("run_packet.shutil.which", return_value="/usr/bin/claude"):
                with patch("run_packet.run_harness", side_effect=boom):
                    code = run_packet.main(argv)
        self.assertEqual(code, 3)
        self.assertEqual(json.loads(self.out.read_text())["status"], "blocked")
        self.assertIn("timeout", json.loads(self.out.read_text())["error"]["message"])

    def test_keys_never_on_argv_during_mocked_run(self) -> None:
        seen: list[list[str]] = []

        def fake_run(cmd, *a, **k):
            seen.append(list(cmd))
            class P:
                pass

            p = P()
            p.stdout = json.dumps(
                {
                    "session_id": "s",
                    "structured_output": {"status": "ok"},
                    "total_cost_usd": 0,
                }
            )
            p.stderr = ""
            p.returncode = 0
            return p

        argv = [
            "--harness",
            "claude",
            "--provider",
            "glm",
            "--packet",
            str(self.packet),
            "--schema",
            str(self.schema),
            "--workdir",
            str(self.tmp / "work"),
            "-o",
            str(self.out),
        ]
        with patch.dict(os.environ, {"ZHIPU_API_KEY": "super-secret-token"}):
            with patch("run_packet.shutil.which", return_value="/usr/bin/claude"):
                with patch("run_packet.run_harness", side_effect=fake_run):
                    self.assertEqual(run_packet.main(argv), 0)
        blob = json.dumps(seen)
        self.assertNotIn("super-secret-token", blob)


class SyntaxTests(unittest.TestCase):
    def test_compile(self) -> None:
        import py_compile

        py_compile.compile(str(HERE / "run_packet.py"), doraise=True)
        py_compile.compile(str(HERE / "test_run_packet.py"), doraise=True)

    def test_settings_are_json_without_secrets(self) -> None:
        for name in ("claude-settings-glm.json", "claude-settings-mimo.json"):
            data = json.loads((HERE / name).read_text())
            blob = json.dumps(data)
            self.assertNotIn("your_zai_api_key", blob)
            self.assertNotIn("MIMO_API_KEY", blob)
            self.assertNotIn("ANTHROPIC_AUTH_TOKEN", blob)
            self.assertIn("ANTHROPIC_BASE_URL", data["env"])


if __name__ == "__main__":
    unittest.main()

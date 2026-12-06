# 10 — Harness configs for GLM Coding Plan and Xiaomi MiMo Token Plan

*Research and configs compiled 2026-12-04. Every URL below was fetched and resolved (HTTP 200) this run unless a specific miss is noted. Numbers, endpoints, model IDs, env vars, and CLI flags come from the linked official pages. Where advice is my own rather than something a source says, it is tagged **(synthesis)**. Where a flag, schema field, or behavior was not confirmed in official docs fetched today, the note says **GAP** or **unconfirmed**. Companion docs: `08-anthropomorphic-post-training-research.md` (persona containment) and `09-ideation-specifying-needs-scope-and-shipping.md`.*

Copy-ready files live in [`harness-configs/`](./harness-configs/). Keys are never stored in those files; they come from environment variables only.

Scope: drive Z.ai GLM Coding Plan and Xiaomi MiMo Token Plan as worker models for a personal orchestrator that passes only schema-validated work packets, ADRs, and conflict objects between models. The plan keys must go through officially supported coding-tool harnesses run headless, not through a raw HTTP client in a custom backend.

---

## 0. TL;DR and confirmation matrix

**Recommended default: OpenCode as the worker harness, Claude Code as the alternative.** OpenCode is named as a supported tool by both vendors, has a first-class headless `opencode run` command, a custom agent with a replaced system prompt and permission rules, and a built-in provider catalog that already includes `zai-coding-plan` and `xiaomi-token-plan-{cn,sgp,ams}`. Claude Code is also officially supported by both, and its print mode (`claude -p`) has a stronger official story for JSON output and JSON Schema (`--output-format json`, `--json-schema`).

**Four combos, confirmation as of this run:**

| Combo | Auth, endpoint, model IDs | Headless invocation | Persona / tool containment |
| --- | --- | --- | --- |
| OpenCode + GLM | **Confirmed.** Built-in provider `zai-coding-plan`, endpoint `https://api.z.ai/api/coding/paas/v4`, env `ZHIPU_API_KEY`, models `glm-5.4` / `glm-5.3` / `glm-5.3-flash`. Official Z.ai path is `opencode auth login` → "Z.AI Coding Plan". | **Mostly confirmed.** `opencode run --standalone --model … --format json --agent … --file … --auto --archived`. Official docs do **not** document stdin for `run`, a `--config` flag, a working-directory flag, a timeout flag, or the NDJSON event schema. | **Confirmed** for custom agents: `system` replaces the provider base prompt; `permissions` can deny `webfetch` / `websearch` / `edit` / `shell`. |
| OpenCode + MiMo | **Confirmed** for Token Plan endpoints, key format (`tp-` / `ttp-`), model IDs `mimo-v2.6-pro` / `mimo-v2.6-flash`, `/connect` region providers, and catalog env `XIAOMI_API_KEY`. **Partial** for a hand-written `opencode.json`: MiMo's official example (updated 2026-09-21) still uses the older `provider` / `npm` / `options.apiKey` shape; current OpenCode docs use `providers` / `package` / `settings` / `env`. Prefer the built-in catalog and do not put keys in the file. | Same as the OpenCode row above. | Same as the OpenCode row above. |
| Claude Code + GLM | **Confirmed.** `ANTHROPIC_BASE_URL=https://api.z.ai/api/anthropic`, `ANTHROPIC_AUTH_TOKEN`, model IDs `glm-5.4[1m]`, `glm-5.3`, `glm-5.3-flash[1m]`, written to `~/.claude/settings.json` `env` (or passed per process). | **Confirmed.** `claude -p`, stdin (10 MB cap), `--output-format json`, `--json-schema` (exists; structured result is `structured_output`), `.result`, exit 0 / non-zero, `--max-turns`, `--settings`. No `--cwd` start flag; working dir is the process cwd. | **Confirmed.** `--system-prompt` / `--system-prompt-file` replace the default prompt; `--append-system-prompt` appends; `--permission-mode dontAsk`; `--tools`, `--allowedTools`, `--disallowedTools`; `--restricted` (v2.1.248+); `--bare`. |
| Claude Code + MiMo | **Confirmed.** Anthropic-compatible Token Plan URL `https://token-plan-{cn\|sgp\|ams}.xiaomimimo.com/anthropic`, key `tp-` / `ttp-`, `ANTHROPIC_MODEL` and the opus/sonnet/haiku slots all set to `mimo-v2.6-pro` in MiMo's official example. Suffix `[1m]` is documented for 1M context. | Same as the Claude Code row above. | Same as the Claude Code row above. |

**Do not call the plan endpoints from your own HTTP client.** Both vendors restrict plan quota to supported coding tools. The wrapper in `harness-configs/run_packet.py` only launches `opencode` or `claude`.

**Do not put keys in config files.** Official vendor snippets often show the token inside `settings.json` or `opencode.json`. The copies in `harness-configs/` omit them. Set `ZHIPU_API_KEY` (GLM) or `XIAOMI_API_KEY` (MiMo). The wrapper copies the matching key into `ANTHROPIC_AUTH_TOKEN` for the Claude Code process only.

---

## 1. Terms constraint: plan keys only through supported tools

**Z.ai GLM Coding Plan.** "The GLM Coding Plan is limited to use within the following officially supported tools and product environments; users may not use their subscription benefits for tools or scenarios outside of this scope." OpenCode and Claude Code are both listed as coding-agent tools. "Use limited to supported tools: GLM Coding Plan may only be used within officially supported tools and products. Use in unsupported tools may result in restricted benefits." FAQ: "The subscriber shall not use the subscription benefits in any unsupported tools or scenarios." Incorrect Base URL is also treated as outside the plan (error 1113 / balance deduction). Sources: [Tool Integration](https://docs.z.ai/devpack/tool/others), [Usage Policy](https://docs.z.ai/devpack/usage-policy), [FAQ](https://docs.z.ai/devpack/faq).

Supported coding endpoints (must match the tool's protocol, or quota will not apply):

| Protocol | Base URL |
| --- | --- |
| Anthropic Messages | `https://api.z.ai/api/anthropic` |
| OpenAI Chat Completions | `https://api.z.ai/api/coding/paas/v4` |
| OpenAI Responses | `https://api.z.ai/api/v1` |

**Xiaomi MiMo Token Plan.** Official Chinese subscription page: "Token Plan 套餐额度仅可在编程工具（如 OpenClaw、OpenCode 等）中使用，禁止以 API 调用的形式用于自动化脚本、自定义应用程序后端等明显非 Coding 场景的请求行为." Using the plan key outside that scope can lead to suspension or a banned key. OpenCode and Claude Code are listed as supported tools. Source: [个人版](https://mimo.mi.com/docs/zh-CN/tokenplan/Token%20Plan/subscription).

Running `opencode run` or `claude -p` from your orchestrator, pointed at a frozen packet in a sandboxed working directory, is the path that stays inside those tool lists. **(synthesis)** A raw `curl` or SDK call from a custom backend is exactly what MiMo's terms call out, and it is also how you lose GLM plan quota if you hit the wrong URL.

Personal use does not create an exception in the pages fetched today. The constraint is about the calling path, not about "production" vs "personal."

---

## 2. Install

**OpenCode.** Official install script (macOS/Linux), cited by both Z.ai and MiMo:

```bash
curl -fsSL https://opencode.ai/install | bash
```

Vendor pages also document `npm install -g opencode-ai`. Current OpenCode CLI docs show CI installing `npm install --global @opencode/cli`. Use the install script or the package named in the OpenCode docs you are following; do not assume the two npm names are interchangeable without checking `opencode -v` / `opencode --help`. **(GAP:** whether `opencode-ai` and `@opencode/cli` currently ship the same CLI.)

**Claude Code.**

```bash
npm install -g @anthropic-ai/claude-code
claude --version
```

Requires Node.js 18+. Z.ai has verified compatibility with Claude Code 2.0.14 "and other versions" and recommends the latest (`claude update`). Several flags used below (`--restricted`, `--json-schema` already older, `--system-prompt-snapshot`) have minimum versions noted in Anthropic's CLI reference; prefer a current 2.1.x.

Z.ai also ships `npx @z_ai/coding-helper` and a settings installer script. Those write `ANTHROPIC_AUTH_TOKEN` into `~/.claude/settings.json`. Skip them if you want keys only in the environment and isolated per-provider settings, as the files in `harness-configs/` assume.

---

## 3. OpenCode + GLM

### 3.1 Auth and models (confirmed)

Z.ai's official OpenCode page: run `opencode auth login`, select **Z.AI Coding Plan** (not the pay-as-you-go "Z.AI" entry if you are on the subscription), paste the Coding Plan API key from Plan Overview, then `opencode` and `/models` to pick a GLM model. Source: [OpenCode (Z.ai)](https://docs.z.ai/devpack/tool/opencode).

OpenCode's model catalog (models.dev, which OpenCode's providers guide says it uses) currently lists provider ID **`zai-coding-plan`**:

- API: `https://api.z.ai/api/coding/paas/v4` (matches Z.ai's OpenAI Chat Completions coding endpoint)
- Env: `ZHIPU_API_KEY`
- Plan models named by Z.ai today: **GLM-5.4, GLM-5.3, GLM-5.3-Flash**, IDs `glm-5.4`, `glm-5.3`, `glm-5.3-flash` (catalog also lists older or extra IDs such as `glm-5.2` and `glm-4.7`; Z.ai FAQ says the plan may call only 5.4 / 5.3 / 5.3-Flash)

Headless model flag (OpenCode format is `provider/model`):

```bash
export ZHIPU_API_KEY=...   # not printed, not written to disk by the wrapper
opencode run --standalone --model zai-coding-plan/glm-5.4 --format json --agent packet-worker --auto --archived --file packet.json "Return only the work-packet JSON."
```

Copy-ready project config: [`harness-configs/opencode-glm.jsonc`](./harness-configs/opencode-glm.jsonc). It sets `model` and a `packet-worker` agent. It does **not** embed a key and does **not** redefine the provider, because the catalog already has it.

### 3.2 What you do not need to invent

Z.ai's OpenCode page does not show an `opencode.json` provider block. A hand-written provider is unnecessary for GLM if you use `auth login` or `ZHIPU_API_KEY` plus `--model zai-coding-plan/glm-5.4`.

---

## 4. OpenCode + MiMo

### 4.1 Endpoints and keys (confirmed)

From [MiMo OpenCode Configuration](https://mimo.mi.com/docs/tokenplan/integration/opencode) (updated 2026-09-21) and the [个人版](https://mimo.mi.com/docs/zh-CN/tokenplan/Token%20Plan/subscription) page:

| Usage | OpenAI-compatible Base URL | Key format |
| --- | --- | --- |
| Pay-as-you-go (not the Token Plan) | `https://api.xiaomimimo.com/v1` | `sk-…` |
| Token Plan, China | `https://token-plan-cn.xiaomimimo.com/v1` | Individual `tp-…`, team `ttp-…` |
| Token Plan, Singapore | `https://token-plan-sgp.xiaomimimo.com/v1` | same |
| Token Plan, Europe | `https://token-plan-ams.xiaomimimo.com/v1` | same |

Use the Base URL printed on **your** Token Plan page. The wrapper's `--mimo-region` default is `cn` only because that is the example in MiMo's docs, not because it is correct for every account.

Models documented for the plan: `mimo-v2.6-pro`, `mimo-v2.6-flash`. Pro/Max also include `mimo-v2.6-pro-ultraspeed` (not required here). Context/output limits in MiMo's official OpenCode example: 1,048,576 / 131,072.

**Anthropic protocol warning (confirmed):** "When OpenCode uses MiMo under the Anthropic protocol, since the assistant containing tool calls is missing `reasoning_content`, the API will return a 400 error." Use the OpenAI-compatible Token Plan URL with OpenCode, not the Anthropic URL.

### 4.2 Preferred setup: built-in catalog (confirmed IDs; recommended)

MiMo's official OpenCode IDE section: enter `/connect`, search **Xiaomi**, and pick the provider that matches the Token Plan Base URL:

- `https://token-plan-cn.xiaomimimo.com/*` → Xiaomi Token Plan (China)
- `https://token-plan-sgp.xiaomimimo.com/*` → Xiaomi Token Plan (Singapore)
- `https://token-plan-ams.xiaomimimo.com/*` → Xiaomi Token Plan (Europe)

That matches OpenCode's catalog IDs and env var, fetched today from models.dev:

| Provider ID | API | Env |
| --- | --- | --- |
| `xiaomi-token-plan-cn` | `https://token-plan-cn.xiaomimimo.com/v1` | `XIAOMI_API_KEY` |
| `xiaomi-token-plan-sgp` | `https://token-plan-sgp.xiaomimimo.com/v1` | `XIAOMI_API_KEY` |
| `xiaomi-token-plan-ams` | `https://token-plan-ams.xiaomimimo.com/v1` | `XIAOMI_API_KEY` |

```bash
export XIAOMI_API_KEY=tp-...   # or ttp-...
opencode run --standalone --model xiaomi-token-plan-cn/mimo-v2.6-pro --format json --agent packet-worker --auto --archived --file packet.json "Return only the work-packet JSON."
```

Copy-ready config: [`harness-configs/opencode-mimo.jsonc`](./harness-configs/opencode-mimo.jsonc). Swap the `xiaomi-token-plan-cn` prefix if your page shows sgp or ams.

### 4.3 Schema drift on custom `opencode.json` (partial / unconfirmed if you copy MiMo's snippet blindly)

MiMo's CLI section still tells you to write `~/.config/opencode/opencode.json` with this **older** shape (abbreviated; their example also puts `apiKey` in the file):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "mimo": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "MiMo",
      "options": {
        "baseURL": "BASE_URL",
        "apiKey": "MIMO_API_KEY"
      },
      "models": { "mimo-v2.6-pro": { "name": "mimo-v2.6-pro" } }
    }
  }
}
```

Current OpenCode config/providers docs (fetched today) use **`providers`** (plural), **`package`**: `@opencode/ai/providers/openai-compatible`, **`settings.baseURL`**, and **`env`: `["XIAOMI_API_KEY"]`** — no key in the file. I did not verify that the singular `provider` / `npm` / `options` shape is still accepted by current OpenCode. **GAP.** Prefer `/connect` or `XIAOMI_API_KEY` plus the catalog provider IDs above.

If you must declare a custom provider on current OpenCode, the shape in [Providers](https://opencode.ai/docs/providers/) is the one to follow, with `env` rather than an in-file key. That translation is **(synthesis)** and was not published by Xiaomi.

---

## 5. Claude Code + GLM

### 5.1 Env vars and settings (confirmed)

Official Anthropic meanings ([Environment variables](https://code.claude.com/docs/en/env-vars)):

| Variable | Meaning |
| --- | --- |
| `ANTHROPIC_AUTH_TOKEN` | Value for the `Authorization` header; Claude Code prefixes `Bearer ` |
| `ANTHROPIC_BASE_URL` | Override the API endpoint |
| `ANTHROPIC_MODEL` | Model setting for the session; `--model` and `/model` override it |
| `ANTHROPIC_DEFAULT_OPUS_MODEL` | ID the `opus` alias resolves to |
| `ANTHROPIC_DEFAULT_SONNET_MODEL` | ID the `sonnet` alias resolves to |
| `ANTHROPIC_DEFAULT_HAIKU_MODEL` | ID the `haiku` alias resolves to; also used for background work |
| `API_TIMEOUT_MS` | Time for each API attempt to receive response headers. Default 600000 (10 minutes). Does not limit a streaming body after headers arrive. Z.ai's example sets `3000000`. |

Z.ai endpoint for Claude Code: `https://api.z.ai/api/anthropic`. Put the Coding Plan key in `ANTHROPIC_AUTH_TOKEN` (not as a long-lived value in the committed settings file).

**Model-mapping inconsistency in Z.ai's own pages, both fetched today:**

- The prose at the top of [Claude Code (Z.ai)](https://docs.z.ai/devpack/tool/claude) still says the default mapping is `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL: GLM-5.3-Flash`.
- The same page's manual `settings.json` example sets `HAIKU=glm-5.3-flash[1m]`, `SONNET=glm-5.4[1m]`, `OPUS=glm-5.4[1m]`.
- [How to Switch Models](https://docs.z.ai/devpack/latest-model) tells existing users who want 5.4 everywhere to set all three aliases to `glm-5.4[1m]` and `CLAUDE_CODE_AUTO_COMPACT_WINDOW=1000000`.

The copy-ready file [`harness-configs/claude-settings-glm.json`](./harness-configs/claude-settings-glm.json) follows the **manual example on the Claude Code page** (Flash for Haiku, 5.4[1m] for Sonnet and Opus). To force 5.4 in every slot, follow the "How to Switch Models" page instead. The `[1m]` suffix enables 1M context; if Claude Code says the suffixed ID does not exist, upgrade Claude Code.

Z.ai also sets `CLAUDE_CODE_SIMPLE_SYSTEM_PROMPT` to `"0"` in that example. Official meaning: `0` / `false` / `no` / `off` forces the **full** Claude Code system prompt. That is the opposite of persona containment, so the copy-ready file **omits** this variable and the wrapper passes `--system-prompt-file` instead. **(synthesis)**

Z.ai also sets `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` and `DISABLE_TELEMETRY`. Those are real Anthropic variables; the copy-ready file keeps them as `"1"`.

```bash
export ANTHROPIC_AUTH_TOKEN="..."    # or ZHIPU_API_KEY and let run_packet.py copy it
export ANTHROPIC_BASE_URL="https://api.z.ai/api/anthropic"
# Isolated settings, no key in the file:
claude -p "Return only the work-packet JSON." \
  --settings /path/to/harness-configs/claude-settings-glm.json \
  --model 'glm-5.4[1m]' \
  --output-format json \
  --json-schema "$(cat harness-configs/packet.schema.json)" \
  --system-prompt-file harness-configs/system-prompt-packet-worker.txt \
  --permission-mode dontAsk \
  --restricted \
  --tools Read \
  --disallowedTools 'mcp__*' \
  --max-turns 8
```

Launch the process with cwd set to the sandbox. There is no `claude --cwd` start flag in the CLI reference fetched today (`--cwd` appears only on `claude agents`).

If you also use official Anthropic accounts on the same machine, clear leftover `ANTHROPIC_AUTH_TOKEN` / `ANTHROPIC_BASE_URL` / `ANTHROPIC_API_KEY` in the parent shell before launching a GLM worker, or the request may go to the wrong host. MiMo documents this cleanup explicitly; it applies equally here. **(synthesis)** `ANTHROPIC_API_KEY` in non-interactive mode "is always used when present" and is sent as `X-Api-Key`, which is the wrong auth style for these gateways.

---

## 6. Claude Code + MiMo

Official page: [Claude Code Configuration (MiMo)](https://mimo.mi.com/docs/tokenplan/integration/claudecode) (updated 2026-09-21). The English URL `…/docs/en-US/tokenplan/integration/claudecode` returned 404 this run; the non-locale path above returned 200.

Token Plan Anthropic URLs:

- China: `https://token-plan-cn.xiaomimimo.com/anthropic`
- Singapore: `https://token-plan-sgp.xiaomimimo.com/anthropic`
- Europe: `https://token-plan-ams.xiaomimimo.com/anthropic`

Pay-as-you-go Anthropic URL (not the subscription): `https://api.xiaomimimo.com/anthropic` with `sk-…`. Do not mix that URL with a `tp-` key.

MiMo's official `~/.claude/settings.json` example (replace `BASE_URL` and do **not** copy the key into the committed file):

```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "BASE_URL",
    "ANTHROPIC_AUTH_TOKEN": "MIMO_API_KEY",
    "ANTHROPIC_MODEL": "mimo-v2.6-pro",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "mimo-v2.6-pro",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "mimo-v2.6-pro",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "mimo-v2.6-pro"
  }
}
```

They also create `~/.claude.json` with `{"hasCompletedOnboarding": true}` and tell you to reopen the terminal. For 1M context, append `[1m]` (`mimo-v2.6-pro[1m]`) and verify with `/context`.

Copy-ready file: [`harness-configs/claude-settings-mimo.json`](./harness-configs/claude-settings-mimo.json) uses the China Anthropic URL and the official all-pro slot mapping, with **no token**. The wrapper rewrites `ANTHROPIC_BASE_URL` when you pass `--mimo-region sgp` or `ams`. Pointing Haiku at `mimo-v2.6-flash` to save credits is **(synthesis)** and is not in MiMo's official example; if you do it, change `ANTHROPIC_DEFAULT_HAIKU_MODEL` yourself.

```bash
export ANTHROPIC_AUTH_TOKEN="tp-..."   # or XIAOMI_API_KEY and let the wrapper copy it
export ANTHROPIC_BASE_URL="https://token-plan-cn.xiaomimimo.com/anthropic"
claude -p "Return only the work-packet JSON." \
  --settings /path/to/harness-configs/claude-settings-mimo.json \
  --model mimo-v2.6-pro \
  --output-format json --json-schema "$(cat harness-configs/packet.schema.json)" \
  --system-prompt-file harness-configs/system-prompt-packet-worker.txt \
  --permission-mode dontAsk --restricted --tools Read --disallowedTools 'mcp__*' \
  --max-turns 8
```

---

## 7. Headless invocation

### 7.1 OpenCode `opencode run`

Official flags documented today on [CLI commands](https://opencode.ai/docs/cli/commands):

| Flag | Official meaning |
| --- | --- |
| `opencode run "prompt"` | Send a message and print the reply without the TUI |
| `--standalone` | Private server, so a process env key is visible to the run (shown in their CI example) |
| `--model provider/model` | Select the model |
| `--format json` | "Emit newline-delimited JSON for scripts" |
| `--file path` | Attach a file to the message (repeatable) |
| `--agent name` | Run a specific agent |
| `--continue` / `--session ID` | Continue a session |
| `--auto` | "Auto-approve permissions that are not explicitly denied" |
| `--archived` | Create the session archived so scripted runs stay out of session lists and the inbox |
| `--help` | Full flag list for that build |

**Packet input.** Official docs do not say that `opencode run` reads the prompt from stdin. **GAP.** Attach the packet with `--file packet.json` and put short instructions in the prompt argument (this is what the wrapper does).

**Extracting the final message.** Official docs do not specify the NDJSON event schema. **GAP.** Observed `opencode run --format json` output (third-party corroboration, not an official schema) uses one JSON object per line with `type` in `step_start`, `tool_use`, `text`, `step_finish`, `error`. Text lives at `part.text` on `type=text` events. The wrapper concatenates those text parts and parses JSON from the result; an `error` event with no text becomes `blocked`. Re-check `opencode run --help` and a live `--dry-run` against your installed binary before treating this shape as stable.

**Exit codes and timeouts.** **GAP.** Official docs do not list `run` exit codes or a timeout flag. The wrapper applies a process-level timeout (`--timeout`, default 900 seconds) and treats a timeout or unparseable output as `blocked`.

**Working directory.** **GAP** for a dedicated flag on `run`. Official interactive usage is: cd to the project, then run OpenCode. The wrapper sets the process cwd to `--workdir` and copies `opencode.jsonc` plus `.opencode/agents/packet-worker.md` into that directory so project discovery picks them up. Official OpenCode config search is from the current directory upward, including `opencode.json(c)` and `.opencode/`.

### 7.2 Claude Code `claude -p`

Official sources: [Run Claude Code programmatically](https://code.claude.com/docs/en/headless), [CLI reference](https://code.claude.com/docs/en/cli-reference).

| Item | Official behavior |
| --- | --- |
| `-p` / `--print` | Non-interactive; prints and exits |
| stdin | Print mode reads stdin. `cat packet.json \| claude -p "…"`. Capped at 10 MB; over the cap is a non-zero exit |
| `--output-format json` | Structured JSON with `result`, session ID, and metadata. Extract text with `jq -r '.result'` |
| `--output-format stream-json` | NDJSON events (not used by the wrapper) |
| `--json-schema '<schema>'` | Print mode only, used with `--output-format json`. Validated object is in `structured_output`. Invalid schema: Claude Code exits with `Error: --json-schema is not a valid JSON Schema`. If the run ends without valid structured output, "for example because Claude declined the request", **`structured_output` is absent** |
| Exit codes | 0 on success, non-zero on failure. Invalid flags go to stderr before the run starts. Failures inside the run (e.g. missing auth) are printed as the result on stdout. Specific numeric codes beyond 0 / non-zero: **GAP** |
| `--max-turns N` | Print mode only; no default limit |
| `--settings path-or-json` | Overrides same keys in settings files for this session; omitted keys stay file-based. File must be a regular file ≤ 2 MiB |
| `--model` | Alias (`opus` / `sonnet` / `haiku`) or full name; overrides `ANTHROPIC_MODEL` |
| Working directory | Process cwd. `--add-dir` adds extra readable/editable dirs. No start-flag `--cwd` |

`--bare` skips auto-discovery of hooks, skills, custom commands, subagents, MCP servers, auto memory, and `CLAUDE.md`. Official credential note: bare mode does not read OAuth or the keychain, and "for the Anthropic API, set `ANTHROPIC_API_KEY`". These gateways authenticate with `ANTHROPIC_AUTH_TOKEN`, which is an ordinary environment variable, not keychain OAuth. Whether `--bare` still honors `ANTHROPIC_AUTH_TOKEN` is **not explicitly documented**. **GAP.** Verify with one `-p` call before relying on `--bare`. The wrapper uses `--system-prompt-file` (confirmed replacement of the default prompt) and `--restricted` rather than `--bare`.

`--restricted` (v2.1.248+): "Restricted mode for evaluation harnesses: removes WebFetch and built-in tools that run commands or code." It also confines file tools to the working directories, loads only managed settings and `--settings`, and refuses `bypassPermissions`. Hooks/plugins/MCP passed on the flags can still run commands, so the wrapper also passes `--disallowedTools mcp__*`.

---

## 8. Persona containment for the harness

This is the same rule as doc 08: control the **form** of the reply, treat a vendor refusal as a packet state, and do not let free prose cross an agent boundary. The harness adds a second problem: both OpenCode and Claude Code ship a coding-assistant persona and a large default tool set (shell, edit, web).

### 8.1 OpenCode custom agent (confirmed)

[Agents](https://opencode.ai/docs/agents/): a Markdown file at `~/.config/opencode/agents/<name>.md` or `.opencode/agents/<name>.md`, or an `agents` block in `opencode.jsonc`. The Markdown body (or JSON `system` field) is the agent's system prompt. "A non-empty value replaces the provider's base prompt for that agent." Project instructions, skills, and other instruction sources are still added — so keep those out of the sandbox. **(synthesis)**

Copy-ready agent: [`harness-configs/agents/packet-worker.md`](./harness-configs/agents/packet-worker.md). It is a `primary` agent with `steps: 8`. Permissions deny everything first, then allow only `read`, `glob`, and `grep`. That last-matching-rule-wins list is the official pattern. `webfetch` and `websearch` stay denied. `edit` and `shell` stay denied, which is the right default for a packet that should only *propose* JSON. If a later execution-mode agent must edit files, give it a different agent definition and a tighter workdir; do not reuse `packet-worker`. **(synthesis)**

Headless: `opencode run --agent packet-worker --auto …`. `--auto` auto-approves only permissions that are not explicitly denied, which pairs with the deny-all-then-allow-read list.

### 8.2 Claude Code flags (confirmed)

System prompt flags ([CLI reference](https://code.claude.com/docs/en/cli-reference)):

| Flag | Behavior |
| --- | --- |
| `--system-prompt` / `--system-prompt-file` | **Replaces** the entire default prompt |
| `--append-system-prompt` / `--append-system-prompt-file` | Appends to the default (or to the replacement, if combined with `--system-prompt`) |
| `--system-prompt-snapshot off` | Rebuild the prompt on every request (useful across `--continue`) |

Copy-ready replacement text: [`harness-configs/system-prompt-packet-worker.txt`](./harness-configs/system-prompt-packet-worker.txt). Prefer replacement over append so the default coding-assistant prompt does not remain in the control plane.

Permission mode `--permission-mode dontAsk` ([Configure permissions](https://code.claude.com/docs/en/permissions)): "Auto-denies every call that would otherwise prompt." File reads in the working directories and pre-approved allow rules still run. That is the right unattended mode when you have already restricted tools; `bypassPermissions` is documented as skipping prompts even for writes to `.git` and `.claude` and is reserved for isolated VMs.

Tool restriction:

- `--tools "Read"` — only Read is available (plus a few tools official docs say cannot be removed while others remain, e.g. `EndConversation` in some cases).
- `--disallowedTools "mcp__*"` — remove MCP tools, which `--tools` does not affect.
- `--restricted` — drop WebFetch and command/code tools, confine file tools to the workdir.
- `--allowedTools` only auto-approves; it does not remove other tools. Official docs: "To restrict which tools are available, use `--tools` instead."

Working-dir sandbox: start the process with cwd set to a dedicated directory. Optionally `--add-dir` if the packet must read a second tree. Do not start `claude -p` in a repo you do not trust without `--restricted` or `--bare` / `--setting-sources user`; official warning: without `--bare`, `-p` will run project hooks and `.mcp.json` servers with no trust dialog.

---

## 9. Wrapper: `harness-configs/run_packet.py`

A Python wrapper that:

1. Builds a headless OpenCode or Claude Code command for GLM or MiMo.
2. Reads keys only from `ZHIPU_API_KEY`, `XIAOMI_API_KEY`, and/or `ANTHROPIC_AUTH_TOKEN`. Never puts a key on argv, in a config file, or in `--dry-run` output.
3. Copies the chosen OpenCode config into `--workdir` (default: a temp dir) or writes a per-run Claude `--settings` file with the right Base URL and **no** token.
4. Runs the harness once, extracts JSON, and validates it with the `jsonschema` package against `--schema` (default `packet.schema.json`).
5. On a schema failure, retries **once** with the validator error in the prompt.
6. Maps outcomes:
   - valid packet → envelope `status` from the packet (`ok` / `refused` / `blocked` / `needs_clarification`)
   - Claude envelope with no `structured_output` (official decline behavior) → `refused`
   - non-JSON, harness crash, wrapper timeout, or schema still failing after the retry → `blocked`

Exit codes: `0` ok, `2` refused, `3` blocked, `4` needs_clarification, `1` local usage/config error.

```bash
pip install -r harness-configs/requirements.txt   # jsonschema

# Inspect the command only (no API call):
python3 harness-configs/run_packet.py \
  --dry-run --harness opencode --provider glm \
  --packet harness-configs/example-packet.json

# Real run, after the harness is installed and the key is in the environment:
export ZHIPU_API_KEY=...    # or XIAOMI_API_KEY for --provider mimo
python3 harness-configs/run_packet.py \
  --harness opencode --provider glm \
  --packet harness-configs/example-packet.json \
  --workdir /path/to/sandbox \
  -o /tmp/packet-out.json
```

Useful flags: `--model`, `--mimo-region {cn,sgp,ams}`, `--timeout` (wrapper process seconds, default 900; this is **not** a vendor CLI flag), `--schema`, `--system-prompt-file`, `--allow-network-tools`.

**Tests run this session (no provider keys, no API calls):** 20 unit tests in `harness-configs/test_run_packet.py` covering command shape for all four combos, region prefixes, key redaction, Claude `structured_output` / declined-request mapping, OpenCode NDJSON text/error extraction, schema retry, timeout → `blocked`, and `py_compile`. All passed under Python 3 with `jsonschema` 4.26.0 in a temporary venv.

---

## 10. Plan limits, off-peak windows, and scheduling

Times below are also given in America/New_York, the operator's zone.

### 10.1 GLM Coding Plan

Source: [Overview](https://docs.z.ai/devpack/overview), [FAQ](https://docs.z.ai/devpack/faq).

- All plans support GLM-5.4, GLM-5.3, and GLM-5.3-Flash.
- Credits have both a 5-hour window and a weekly cap. The 5-hour quota "resets 5 hours after consumption." Weekly credits reset every 7 days from subscription time.

| Plan | 5-hour credits | Weekly credits |
| --- | --- | --- |
| Lite | 2,000 | 10,000 |
| Pro | 12,000 | 60,000 |
| Max | 28,000 | 140,000 |

Starting price stated on the overview page: "Starting at just 18 USD per month." Pro/Max USD prices were **not** printed on the pages fetched today. **GAP.**

Credit math: `(input tokens × input multiplier + cached input × cached multiplier + output × output multiplier) / 10,000`, plus MCP calls × their output multiplier. Multipliers (standard):

| Model | Input | Cached input | Output |
| --- | --- | --- | --- |
| GLM-5.4 | 4.6 | 1.1 | 16 |
| GLM-5.3 | 6.9 | 1.7 | 24 |
| GLM-5.3-Flash | 1.15 | 0.28 | 4 |

**Peak hours:** Monday–Friday, 14:00–18:00 Singapore Standard Time (UTC+8) = **Monday–Friday, 01:00–05:00 America/New_York**. Off-peak (everything else, including weekends) is charged at **50%** of the standard credit rate. The overview's "estimated token allowance" range is max = all off-peak (0.5×), min = all peak (1×). Lite / GLM-5.4 at 95% cache hit is 72–146M tokens/week; Pro 440–870M; Max 1,014–2,028M.

**Limited-time:** 24 Nov–24 Dec, GLM-5.3-Flash is charged at 50% of its (already reduced) quota rate — "effectively doubling your available quota." This is still in effect on 2026-12-04 and ends in 20 days.

Concurrency is described qualitatively (Lite: one project; Pro: 1–2; Max: 2+), with higher concurrency off-peak. No numeric QPS was published on the pages fetched today.

Once plan quota is exhausted, the system does not fall through to cash balance for supported-tool plan calls; you wait for the next 5-hour refresh.

### 10.2 MiMo Token Plan (individual)

Sources: [Usage and Quota](https://mimo.mi.com/docs/en-US/quick-start/faq/token-plan/Usage%26Quota) (updated 2026-11-19), [个人版](https://mimo.mi.com/docs/zh-CN/tokenplan/Token%20Plan/subscription), [Token Plan](https://mimo.mi.com/docs/price/token-plan).

| Plan | USD / month | Monthly credits | Vendor's "medium–complex tasks" estimate (Flash baseline) |
| --- | --- | --- | --- |
| Lite | $6 | 4.1 billion | ~200 |
| Standard | $16 | 11 billion | ~1,600 |
| Pro | $50 | 38 billion | ~5,600 |
| Max | $100 | 82 billion | ~12,800 |

Credit rates (not off-peak):

| Model | Input (cache hit) | Input (cache miss) | Output |
| --- | --- | --- | --- |
| mimo-v2.6-pro | 2.5 | 300 | 600 |
| mimo-v2.6-flash | 2 | 100 | 200 |
| mimo-v2.6-pro-ultraspeed | 25 | 3,000 | 6,000 |

**Off-peak:** 00:00–08:00 Beijing time (UTC+8) = **11:00–19:00 America/New_York**, credit coefficient **0.8×**. Example from the FAQ: 10M credits at peak become 8M off-peak.

Quota exhaustion stops the service; it does not spend cash balance. Upgrade or switch to pay-as-you-go to continue.

### 10.3 Scheduling **(synthesis)**

For an operator in America/New_York:

- **Heavy GLM work** is off-peak (half credits) at all times except Mon–Fri 01:00–05:00. Evening and weekend runs are the cheap window. Mid-day weekday runs are also off-peak for GLM.
- **Heavy MiMo work** is cheapest from 11:00–19:00 America/New_York (0.8×). Overnight MiMo is full price.
- Those two cheap windows overlap **11:00–19:00 America/New_York on weekdays and weekends** (weekend GLM is off-peak all day). That is the natural batch window if you run both.
- Flash tiers (`glm-5.3-flash`, `mimo-v2.6-flash`) are the cheaper workers; keep 5.4 / v2.6-pro for harder packets or for the judge/verifier role in doc 08.

---

## 11. Sources (fetched 2026-12-04)

**Z.ai**

- [GLM Coding Plan overview](https://docs.z.ai/devpack/overview)
- [Usage policy](https://docs.z.ai/devpack/usage-policy)
- [FAQ](https://docs.z.ai/devpack/faq)
- [Tool integration / endpoints](https://docs.z.ai/devpack/tool/others)
- [OpenCode](https://docs.z.ai/devpack/tool/opencode)
- [Claude Code](https://docs.z.ai/devpack/tool/claude)
- [How to Switch Models](https://docs.z.ai/devpack/latest-model)

**Xiaomi MiMo**

- [OpenCode configuration](https://mimo.mi.com/docs/tokenplan/integration/opencode)
- [Claude Code configuration](https://mimo.mi.com/docs/tokenplan/integration/claudecode) (the `en-US` URL 404'd; this path returned 200)
- [个人版 / subscription and terms](https://mimo.mi.com/docs/zh-CN/tokenplan/Token%20Plan/subscription)
- [Usage and Quota](https://mimo.mi.com/docs/en-US/quick-start/faq/token-plan/Usage%26Quota)
- [Token Plan pricing](https://mimo.mi.com/docs/price/token-plan)

**OpenCode**

- [CLI commands](https://opencode.ai/docs/cli/commands)
- [Providers](https://opencode.ai/docs/providers/)
- [CLI providers / env credentials](https://opencode.ai/docs/cli/providers)
- [Config](https://opencode.ai/docs/config/)
- [Agents](https://opencode.ai/docs/agents/)
- Catalog used by OpenCode: [models.dev Z.AI Coding Plan](https://models.opencode.ai/providers/zai-coding-plan/) and the `models.dev/api.json` snapshot fetched this run (`zai-coding-plan`, `xiaomi-token-plan-cn/sgp/ams`)

**Anthropic Claude Code**

- [Run Claude Code programmatically](https://code.claude.com/docs/en/headless)
- [CLI reference](https://code.claude.com/docs/en/cli-reference)
- [Environment variables](https://code.claude.com/docs/en/env-vars)
- [Settings](https://code.claude.com/docs/en/settings)
- [Configure permissions](https://code.claude.com/docs/en/permissions)

**Unofficial, used only as corroboration for a GAP**

- Observed `opencode run --format json` event shapes: [takopi cheatsheet](https://takopi.dev/reference/runners/opencode/stream-json-cheatsheet/). Not an official schema.

---

## Appendix A — Explicit gaps and unconfirmed items

1. OpenCode `run` NDJSON event schema is not in official docs.
2. OpenCode `run` does not document stdin, a timeout flag, exit codes, or a working-directory / `--config` flag.
3. Whether MiMo's older `provider` / `npm` / `options.apiKey` `opencode.json` is still accepted by current OpenCode is unconfirmed. Do not copy the in-file `apiKey`.
4. Whether npm packages `opencode-ai` (vendor pages) and `@opencode/cli` (current OpenCode CI docs) are the same binary is unconfirmed.
5. `--bare` + `ANTHROPIC_AUTH_TOKEN` (no `ANTHROPIC_API_KEY`) is not explicitly documented.
6. Claude Code numeric exit codes beyond 0 / non-zero are not listed.
7. Z.ai Pro/Max USD list prices were not on the pages fetched today.
8. No official statement that a personal orchestrator is in- or out-of-scope beyond "supported tools" / "not a custom backend API client."
9. `CLAUDE_CONFIG_DIR` is used in official examples as a launch-time absolute path that relocates Claude Code's config tree, and it cannot be set from project settings `env`. A full definition row was not captured from the env-vars page this run; using it for GLM/MiMo isolation is reasonable but should be checked against the current [env-vars](https://code.claude.com/docs/en/env-vars) page before you rely on it.
10. No live API call was made this run (no keys). Confirm with one `--dry-run` and then one small `opencode run` / `claude -p` against your installed versions.

---

## Appendix B — File list

| Path | What it is |
| --- | --- |
| `harness-configs/opencode-glm.jsonc` | OpenCode project config for `zai-coding-plan` + `packet-worker` |
| `harness-configs/opencode-mimo.jsonc` | Same for `xiaomi-token-plan-cn` (edit the prefix for sgp/ams) |
| `harness-configs/agents/packet-worker.md` | OpenCode Markdown agent (system prompt + deny-all-then-allow-read) |
| `harness-configs/claude-settings-glm.json` | Claude Code `--settings` for GLM (no token) |
| `harness-configs/claude-settings-mimo.json` | Claude Code `--settings` for MiMo CN (no token) |
| `harness-configs/system-prompt-packet-worker.txt` | Replacement system prompt for `claude --system-prompt-file` |
| `harness-configs/packet.schema.json` | Default output schema (`status`, optional `result` / `error` / `questions` / `assumptions`) |
| `harness-configs/example-packet.json` | Sample input packet |
| `harness-configs/run_packet.py` | Wrapper |
| `harness-configs/requirements.txt` | `jsonschema` |
| `harness-configs/test_run_packet.py` | Syntactic / unit tests (no API calls) |

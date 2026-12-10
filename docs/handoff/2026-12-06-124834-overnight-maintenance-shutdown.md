---
kind: handoff
status: "active"
created: "2026-12-06T12:48:35Z"
created_at: "2026-12-06T12:48:35Z"
owner: agent:claude
branch: main
scope: close-wev-p1
worktree: /mnt/work/projects/agent-practice-research
base_commit: 369a85bd8b42876815d1107d555f7698e5fce42c
supersedes: ""
handoff_reason: user_requested
host: claude-code
---

# Overnight Agent Practice maintenance: stopped, push held

## Goal

Overnight Agent Practice maintenance of this repo: audit, fix gaps, run checks, commit, and push to the private `sengine-team/agent-practice-research` origin after a history check.

## Done

- Audited the repo. All 48 files under `sources/` match their SHA-256 in `inventory.tsv`. Every README link resolves. gitleaks found no secrets.
- Commit `369a85b` on `main` added `scripts/verify-sources`, `justfile`, `mise.toml`, `.markdownlint-cli2.yaml`, `.gitignore`, `agent-practice-sprawl.toml` with its baseline, and `AGENTS.md` with `CLAUDE.md` as a symlink to it.
- AGENTS.md got one substantive review, with three findings fixed, and a final readability pass with verify `pass`. The shell script got one review. Its five medium findings and the signal-trap low finding are fixed. The link-parser limits are documented in the script header.
- `just check` passes with 0 failures. Its one advisory is that `CLAUDE.md` has no inbound links.
- The agent run `r-20261206-0002-f808` is ended. This session scheduled no wakeups.

## Not yet done

- Nothing is pushed. The origin is private and still empty. Local `main` holds 2 commits plus this handoff commit.

## Failed approaches

- `agent-practice-sprawl init --paths 'scripts/**'` refused, because extensionless scripts are not source by default. The fix was a full init, then marking `sources/**` vendored and adding `scripts/*` to the source globs.

## Key decisions

- The push is held. Two archived reports in `sources/` give the owner's full name, and about 225 more lines use the first name. Source bytes must stay unchanged, so redacting them is not an option. The owner decides whether a private team repo is acceptable.
- `sources/` is vendored for sprawl and ignored by markdownlint, because it is frozen archive content.
- No diagrams. A flat archive with no running parts needs none.
- No branch or worktree cleanup was needed. Only `main` exists.

## Current state

The `main` branch at `369a85b`, plus this handoff commit, has a clean tree. No upstream is set.

## Pointers

- `AGENTS.md`
- `scripts/verify-sources`
- `justfile`
- `agent-practice-sprawl.toml`
- `sources/grok-bot-docs/agent-orchestration-docs/overview.md` (line 3)
- `sources/grok-bot-docs/artifacts/ai-gen-pipeline/two-stage-image-video-pipeline-landscape-2026.md` (line 3)

## Resume steps

As checked on 2026-12-10, the local `origin/master` tracking ref already contains this handoff. The integration branch is `master`. Keep the approval step below for any further push.

1. Get the owner's decision on pushing archives that give their full name to the private team repo.
2. If approved, run `git push -u origin master`, then compare `git ls-remote origin refs/heads/master` with `git rev-parse master`.
3. If not approved, choose another home for the archive with the owner. Do not rewrite `sources/`.

## Setup & warnings

- Run `mise install` for the pinned tools. `agent-practice-docs` and `agent-practice-sprawl` must already be on PATH.
- gitleaks runs through `mise x gitleaks@8.30.1 -- gitleaks`, because no global version is set.

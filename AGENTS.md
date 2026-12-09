---
kind: process
status: active
last_verified: 2026-12-09
---

# Agent Practice Research

This repo archives research reports written by Grok, unchanged, and indexes them by topic. [The README](README.md) is the index. Agents read it to find research on requirements, agent orchestration, solo shipping and image pipelines.

## Never edit files under sources/

Every file under `sources/` is an original archive member, kept byte for byte. [inventory.tsv](inventory.tsv) records each file's archive, its path inside the archive and its SHA-256. Do not fix typos, reformat or redact these files. Write corrections or commentary in a new file outside `sources/`.

The ten solo-founder chapters appear twice: once from their own archive and once inside the Grok archive. Keep both copies.

## Add a new archive in four steps

1. Extract the archive into `sources/<archive name without .zip>/`.
2. Add one tab-separated row per file to `inventory.tsv`, under its header row: `archive` is the archive file name, `member` is the path inside the archive, and `sha256` comes from `sha256sum`.
3. Run `git add sources/<archive name without .zip>`. `just verify` finds unlisted files with `git ls-files`, so it cannot see untracked ones.
4. Link the new files from the matching README section, or add a section.

## Run the checks with just

Run `just check` before committing. `just ci` runs the same checks.

- `just verify` checks every SHA-256 in `inventory.tsv`, finds tracked source files missing from it, and checks README links.
- `just lint` lints this repo's own Markdown and shell scripts. It skips `sources/`.
- `just docs` checks the Agent Practice Docs graph; see [AGENT-PRACTICE-DOCS.md](AGENT-PRACTICE-DOCS.md) for indexing and lifecycle rules.
- `just agent-practice-sprawl` checks growth against `agent-practice-sprawl.toml`. Sprawl treats `sources/` as vendored, so archived code there is not measured.

Run `mise install` to get the tools `mise.toml` pins: `just`, `markdownlint-cli2`, `shellcheck` and `shfmt`. `agent-practice-docs` and `agent-practice-sprawl` are not pinned there. They come with the Agent Practice Docs and Agent Practice Sprawl plugins and must already be on PATH.

## Owner names appear in the sources

Some source reports name the owner. Keep the GitHub repo private. Ask the owner before making it public.

## Writing and review

Use write-readably for new durable prose and edit-for-readability for revisions.

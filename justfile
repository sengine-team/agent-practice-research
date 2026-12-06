# agent-practice-research task runner. `just` lists the recipes; `just ci` is the full gate.
set shell := ["sh", "-eu", "-c"]

# List available recipes.
default:
    @just --list --unsorted

# Check source hashes against inventory.tsv, and README links.
verify:
    scripts/verify-sources

# Lint the repo's own Markdown and shell. sources/ is excluded.
lint:
    markdownlint-cli2 "**/*.md"
    shfmt -ln posix -d scripts/verify-sources
    shellcheck -s sh scripts/verify-sources

# Check the documentation graph.
docs:
    agent-practice-docs check --strict

# Compare growth against the recorded baseline.
agent-practice-sprawl *ARGS:
    @agent-practice-sprawl check --no-update "$@"

# Run all repository checks.
check: verify lint docs agent-practice-sprawl

# Full CI gate.
ci: check

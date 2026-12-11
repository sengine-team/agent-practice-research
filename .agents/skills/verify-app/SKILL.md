---
name: verify-app
description: Use to verify research index navigation, archive provenance and the just verify command in a local checkout.
---

# Verify the research archive

## Launch

Start a Bash shell at the repository root. Keep it open through cleanup.
Read the current checkout for the walkthroughs. Use a temporary Git clone for the broken-link test.

```bash
set -eo pipefail
root=$(git rev-parse --show-toplevel)
cd "$root"
mkdir -p "$root/.scratch"
evidence=$(mktemp -d "$root/.scratch/evidence.XXXXXXXX")
scratch=$(mktemp -d "$root/.scratch/verify.XXXXXXXX")
trap 'rm -rf -- "${scratch:?}"' EXIT
export TMPDIR="$scratch"
printf 'Evidence: %s\n' "$evidence"
git clone --quiet --local "$root" "$scratch/archive"
```

## Doctor

Check the commands and fixtures. The dry run confirms the docs CLI supports feature documents.

```bash
for tool in git just awk sed rg sha256sum agent-practice-docs; do command -v "$tool"; done
test -r README.md && test -r inventory.tsv
agent-practice-docs new feature probe --dry-run >/dev/null
```

## Drive

Follow the inputs and expected results in the [walkthroughs](../../../docs/features/README.md).
For `feat.find-chapter`, resolve both links from the index text and record the chapter heading.

```bash
series=$(sed -n '/^- \[09 — Ideation/s/.*](\([^)]*\)).*/\1/p' README.md)
chapter=$(sed -n '/\[09-03 Scope creep\]/s/.*](\([^)]*\)).*/\1/p' "$series")
report=$(dirname "$series")/$chapter
rg -x '# 09-03 — Scope creep in personal and solo projects' "$report" | tee "$evidence/chapter"
```

For `feat.identify-member`, match the selected report to its inventory row and verify both copies.

```bash
awk -F '\t' -v selected="$report" '$2 ~ /\/09-03-scope-creep\.md$/ {
  archive=$1
  sub(/\.zip$/, "", archive)
  path="sources/" archive "/" $2
  print $3 "  " path
  count++
  if (path == selected) found++
  if (count == 1) digest=$3
  if ($3 != digest) mismatch++
} END {exit !(count == 2 && found == 1 && !mismatch)}' inventory.tsv > "$evidence/members"
sha256sum -c "$evidence/members" | tee "$evidence/hashes"
```

For `feat.check-archive`, check the working tree, then introduce one broken link in the disposable clone of HEAD.

```bash
just verify > "$evidence/verify" 2>&1
rg '^sources ok: [0-9]+ files match inventory.tsv$' "$evidence/verify"
target="missing-$(basename "$scratch").md"
test ! -e "$scratch/archive/$target"
printf '\n[Missing](%s)\n' "$target" >> "$scratch/archive/README.md"
if (cd "$scratch/archive" && just verify) > "$evidence/broken" 2>&1; then
  echo 'Expected the broken link check to fail' >&2
  exit 1
fi
rg -Fx "broken README link: $target" "$evidence/broken"
```

## Evidence

Record Pass for each ID whose commands produced the expected results. Record Fail with the command and observed output if a result differs. Record Unrun with the missing prerequisite if a check cannot start. Keep the transcripts in the printed evidence directory.

## Cleanup

Remove the disposable clone. The evidence directory survives cleanup.

```bash
rm -rf -- "${scratch:?}/archive"
unset TMPDIR
rmdir -- "$scratch"
trap - EXIT
ls "$evidence"
```

## Helpers

The commands above use the repository's `just verify` recipe.

## Feature-to-Source Map

| Feature | Source paths |
| --- | --- |
| `docs/features/browse-topics.md` | `README.md`, `sources/solo-founder-specs-scope-shipping-docs/solo-founder-specs-scope-shipping/09-*.md` |
| `docs/features/trace-source.md` | `README.md`, `inventory.tsv`, `sources/**/09-03-scope-creep.md` |
| `docs/features/verify-archive.md` | `justfile`, `scripts/verify-sources`, `inventory.tsv`, `README.md`, `sources/**` |

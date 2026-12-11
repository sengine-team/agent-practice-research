---
Kind: feature
Status: active
Last verified: 2026-12-11
Actors: [human, llm]
Surfaces: [cli]
---

# Check the archive and index links

## Agent Index

- **Kind:** feature
- **Status:** active
- **Last verified:** 2026-12-11
- **Read when:** checking archive integrity after an index or inventory change.

## Sub-features

- `feat.check-archive` (`human`, `llm` / `cli`) — Check the archive and index links.

## How to get to it

Run `just verify` from the repository root in a Git checkout.

## Driving it

1. Run `just verify` and check the exit status.
2. A passing check exits zero and prints `sources ok: N files match inventory.tsv`, with the current count in place of N.
3. In a disposable checkout, add a relative link to a missing file in the root README. Run the check again. It exits nonzero and names the broken target.

## Gotchas

Stage new source files before checking inventory coverage. The check looks for unlisted files among Git-tracked sources. It checks simple inline relative links in the root README.

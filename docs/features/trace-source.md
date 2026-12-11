---
Kind: feature
Status: active
Last verified: 2026-12-11
Actors: [human, llm]
Surfaces: [cli]
---

# Trace a chapter to its original archive

## Agent Index

- **Kind:** feature
- **Status:** active
- **Last verified:** 2026-12-11
- **Read when:** identifying which archive supplied a chapter.

## Sub-features

- `feat.identify-member` (`human`, `llm` / `cli`) — Trace a chapter to its original archive.

## How to get to it

Start with the scope-creep chapter in the [research index](../../README.md). Open the [archive inventory](../../inventory.tsv) beside it.

## Driving it

1. Find both rows ending in `/09-03-scope-creep.md` in the member column.
2. For each row, remove `.zip` from the archive name. Join `sources/`, that name and the member path to locate the file.
3. Match the chapter link to the solo-founder archive row. Compute the SHA-256 of each copy and compare it with its row. Both copies have the same digest.

## Gotchas

The member paths differ between the two archives. Keep the archive name and full member path together when citing a copy.

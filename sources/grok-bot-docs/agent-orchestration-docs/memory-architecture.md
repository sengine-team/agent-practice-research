# Memory Architecture

**Labels:** [SOURCED] means backed by the linked source. [PROPOSAL] is a design choice for Nate's system. [ESTIMATE] is a derived number nobody measured.

## 1. Two layers, one rule

> **The common layer is a court record, not a whiteboard.** It holds only what has survived review. Everything provisional lives in isolated scratch and dies with the bead unless it is promoted.

Why it is split this way:
- **Trust economics.** Yegge argues that agents in a trusted environment skip expensive re-verification. If a model finds one falsified record, "all your records are now suspect" and it "revert[s] to expensive-mode" ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)). The common layer has to be something agents can trust without re-deriving it, so writes to it must be rare and reviewed.
- **Context economics.** Model performance declines as input length grows, even on constant-difficulty tasks, and distractors make it worse ([Chroma, Context Rot](https://www.trychroma.com/research/context-rot)). Scratch from other agents is distractor material by definition.
- **Implicit-decision isolation.** When parallel agents share in-progress notes, their implicit choices leak and conflict ([Cognition](https://cognition.com/blog/dont-build-multi-agents)).

## 2. Layer specifications [PROPOSAL]

### 2.1 Common layer (central knowledge tool plus central graph)

| Store | Content | Schema notes | Writers |
|---|---|---|---|
| `doctrine/` | Active rules, one per file, with the `source / applies_to / retire_when` triple ([agentpatterns.ai](https://agentpatterns.ai/instructions/rule-lifecycle-metadata/)) | `status: active/sunset-review/retired`, `expires:` | Coordinator, via doctrine-change bead |
| `adr/` | ADRs with trigger conditions (escalation-and-adr.md §4) | Nygard fields (context, decision, status, consequences) plus `trigger:` and `review_by:` ([Nygard 2011](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions); [adr.github.io](https://adr.github.io/)) | Coordinator, after human approval at irreversibility ≥ 4 |
| `glossary/` | Ubiquitous-language terms: name, definition, owning bounded context, forbidden synonyms ([Fowler](https://martinfowler.com/bliki/UbiquitousLanguage.html)) | One term per node | Coordinator |
| `req/` | Accepted requirements (EARS-shaped where possible), each with examples, a source quote from the human, and a status | `accepted_by`, `accepted_at`, `supersedes` | Coordinator, after human sign-off |
| `ledger/` | The bead graph: work items, status, leases, links (`blocks`, `implements REQ`, `conflicts ADR`, `spawned-by`, `cross-repo`) | Append-mostly. Status fields are mutable by dispatcher and reviewer only. | Dispatcher (lease/status), reviewer (closure), workers (P: conflict and friction beads) |
| `topology/` | Repos, services, interfaces, and owners; edges such as `consumes`, `publishes`, `depends-on` | Generated from manifests, lockfiles, and CI config by T0 jobs. **Never written by a model.** | T0 indexer |
| `aar/` | Weekly review reports and closed-bead summaries (≤ 200 tokens each) | Immutable once published | Auditor |

### 2.2 In-repo layer (Nate's semantic graph search)

- Holds repo-local docs, issues, requirements, and code. Writes go through ordinary commits behind gates.
- **Scope rule:** a worker queries only its own repo's index. The central graph resolves anything cross-repo (§5).

### 2.3 Isolated scratch

- One namespace per `(agent_id, bead_id)`, holding notes, hypotheses, dead ends, and friction observations.
- Not indexed by the semantic search and not visible to other agents. Deleted at bead close + 7 days, except nominated items.
- **Friction capture is in-the-moment:** a tiny structured append (`target, severity, description`) is made when the pain happens. This follows Brandon Wie's harness, where a buffer is the capture queue, "not the final store" ([Wie](https://brandonwie.dev/posts/a-harness-that-fixes-itself)).

## 3. Write-access policy [PROPOSAL]

| Principle | Rule | Enforcement |
|---|---|---|
| Least privilege | Each role gets only the writes in its permission table (roles-and-doctrine.md) | Credentials per role. Chalko's lesson: prompt-only lanes fail, and agents with host access ignore polite fences ([Chalko](https://showmetheinference.com/posts/everyones-riding-the-agent-wave-suitcase-ai-steers-with-a-usmc-staff/)). |
| Propose, don't write | Workers and researchers *propose* into the common layer and never write directly | The API accepts writes only from coordinator, reviewer, and auditor identities |
| No direct doctrine edits | All doctrine, ADR, and req writes reference a doctrine-change bead or a human sign-off ID | T0 pre-write check |
| Delete-or-compress-before-add | A new doctrine item at cap must retire or merge one | T0 count check. Yegge's AIE slide proposes the same ("a writer delete or compress something before adding another entry") ([AIE talk](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)). |
| No silent rewrites of history | Ledger and AAR records are never edited, only superseded with a link | Append-only storage. Yegge: "record modification and fabrication are the beginning of a long, miserable, expensive journey" ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)). |
| Tentative is not doctrine | Human remarks are tagged with `certainty: tentative / decided`. Only `decided` can be promoted. | Coordinator asks "decision or thinking aloud?" when the tag is ambiguous. Motivated by Yegge's cartoon in which agents turned a tentative answer into fleet-wide doctrine ([AIE talk](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)). |

## 4. Promotion path: scratch → common doctrine (during the AAR)

```
scratch friction note ──(bead close)──▶ nomination (≤3 per bead, worker picks)
       │
       ▼
auditor clusters nominations weekly ──▶ recurrence count, severity
       │
       ├─ recurrence < 3 and not critical ──▶ stays in "accumulating" (expires in 30 days)
       │
       ▼
promotion test (all must pass):
  1. Is it mechanically enforceable?  → YES: becomes a hook/gate/lint (T0), NOT prose doctrine
  2. Does it name a signal it should move?
  3. Does an existing rule already cover it? → merge, don't add
  4. Is the active-doctrine cap respected (or a retirement paired)?
  5. Is the source "decided" (not tentative)?
       │
       ▼
doctrine-change bead (criteria, budget, sunset) ──▶ coordinator approve (human if safety gate)
       │
       ▼
common layer; watch recurrence for 30 days ──▶ verified | ineffective→strengthen | revert
```

- **Prefer mechanism to prose.** If a hook now blocks the bad state, the prose warning is redundant. "The machine should not keep paying context for a trap it can no longer fall into" ([Wie](https://brandonwie.dev/posts/a-harness-that-fixes-itself)).
- **Verification means the recurrence stops,** not that the rule exists ([Wie](https://brandonwie.dev/posts/a-harness-that-fixes-itself)).

## 5. Cross-repo bead linking [PROPOSAL]

- **IDs.** `<repo-slug>#<local-id>` for repo-local beads; `X#<id>` for cross-repo epics. Every cross-repo bead has exactly one **home repo** that holds the write lease.
- **Edges** live in the central ledger, not in repos: `X#41 --implements--> REQ-17`, `api#203 --blocks--> web#88`, `web#88 --conflicts--> ADR-009`.
- **Interface beads.** Any change to an edge in `topology/` (an API, schema, or event) spawns an interface bead in each consuming repo. They are auto-generated by a T0 job from the topology graph.
- **Resolution:** a cross-repo bead closes only when every linked child closes or is explicitly waived by the coordinator.
- **Retrieval:** a worker in `web` asking about `api` gets the **interface contract and owning ADRs** from the central graph. It does not get `api`'s internal docs. This keeps cross-repo context small and stable.
- **Durability.** Lease ownership must survive coordinator crashes (generation-fenced leases, start-or-attach). Jarmak's Gas City experience was that the work record survived and the *procedure* connecting states was lost ([Jarmak](https://medium.com/@steph.jarmak/i-put-temporal-around-my-software-factory-heres-what-it-fixed-and-what-it-didn-t-d656e8215122)). For a solo operator, a single SQLite or Dolt ledger with lease generations is probably enough. Consider durable execution (Temporal, Restate) only past roughly 10 concurrent workers [ESTIMATE]; Chalko rejected Temporal for his small control plane because of memory overhead ([Chalko](https://showmetheinference.com/posts/everyones-riding-the-agent-wave-suitcase-ai-steers-with-a-usmc-staff/)).

## 6. Staleness handling [PROPOSAL]

| Item | Staleness signal (T0) | Action |
|---|---|---|
| Doctrine rule | `expires` passed; or zero invocations (trigger never matched) in 60 days; or the rule is now enforced by a hook | Auto-move to `sunset-review`. The auditor proposes retire or renew. Renewal requires evidence. |
| ADR | `review_by` passed; a trigger-path file was deleted or renamed; ≥ 2 conflict beads in 30 days | Flag ADR-stale candidate (escalation-and-adr.md §6) |
| Requirement | Code under its `implemented_by` changed with no linked bead; or the human contradicted it in a later conversation | Mark `suspect`. The reviewer re-checks it at next touch. |
| Topology | Regenerated nightly from manifests, so never hand-maintained | — |
| Ledger beads | Open > 30 days with no activity; or blocked on a closed or retired item | Auto-triage: close as stale, re-plan, or mark `needs-human` |
| Semantic index entries | The source doc's commit hash differs from the indexed hash | Re-embed. Stale embeddings are never served. |

**Precedence rule.** When two common-layer items conflict, the newer `decided` item wins *only if* it explicitly lists the older one in `supersedes`. Otherwise both are flagged. Yegge describes the failure: his reversal was recorded "just as faithfully as the first" ruling, and "every new session had to decide which version to believe" ([AIE talk](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)).

## 7. The ledger problem

### 7.1 What happened at Wheelhouse [SOURCED]

- **About 2,000 open tasks, 20 agents, fuel available, and nothing happened overnight.** Agents had written rules after repeated criticism until "every available task broke some rule" ([AIE talk](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)).
- That ledger state sat alongside 400+ ruling/law beads, 185 `CLAUDE.md` rule rows, and 650 refusal sites in 173 scripts ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)).
- Beads also runs at about 12,000 git commits/day of ledger traffic, compared with about 175 real source commits/day ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)). Beads upkeep "burn[s] tokens invisibly" ([Shape of Things](https://yegge.ai/essays/the-shape-of-things-to-come/)).
- In Dec 2026 the backlog shape changed: thousands of beads are cleared, and **several hundred remain blocked on Yegge himself**, at a clearing rate of about 20/day (hands-on-keyboard tasks, taste gates, accountability gates) ([X, 2026-12-02](https://x.com/i/status/2127977854944288923)).

**Takeaway:** the ledger's problem was never *size*. It was **unactionability**. Work was either illegal (fenced) or waiting on the one resource that doesn't scale (human attention).

### 7.2 Why unconstrained semantic search makes it worse [PROPOSAL, mechanism argued from sources]

Semantic search over a large ledger has four failure mechanisms:

1. **Retrieval surfaces precedent, not policy.** A query like "how should I handle X?" pulls the k most *similar* beads, rulings, and complaints, including superseded and tentative ones. Each retrieved ruling acts as a constraint. More history means more retrieved constraints and more refusals, which feeds the "no work is legal" spiral.
2. **Context rot.** Similar-but-irrelevant beads are exactly the "distractors" that degrade performance in long contexts ([Chroma](https://www.trychroma.com/research/context-rot)).
3. **Instruction density.** If retrieved items read as rules, the prompt drifts toward the 150–250-instruction region where compliance drops sharply ([IFScale](https://arxiv.org/abs/2507.11538)).
4. **Duplication feedback.** An agent that can't find a near-duplicate (or finds five) files a new bead. The ledger grows, retrieval gets noisier, and duplicates rise. Yegge notes "Beads could record new work as fast as agents invented it" ([AIE talk](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)).

### 7.3 Constraints [PROPOSAL]

- **Typed retrieval.** Queries declare a type (`doctrine | adr | req | bead | code`). Doctrine and ADRs are fetched by **trigger match**, not similarity. Similarity search is allowed only for `bead` and `code`.
- **Status filter by default.** Only `active` doctrine, `accepted` requirements, and `open` or recently closed beads are returned. Superseded and tentative items are returned only on explicit request, and are labeled.
- **Hard top-k and token cap** per retrieval (e.g., k ≤ 5 and ≤ 1,500 tokens) [ESTIMATE].
- **Dedup on write.** Filing a bead runs a T0+T1 near-duplicate check. The filer must link to or justify a new bead when similarity exceeds a threshold.
- **WIP ceiling on the ledger itself.** If open beads exceed 5× weekly closure rate, new non-critical beads queue in an "intake" state and are not plannable [PROPOSAL].
- **Liveness probe:** the dispatcher must be able to name at least one leasable bead whenever open > 0. If it can't, that is a P0 incident, and the auditor runs a fence-geometry check: which rules blocked which beads.
- **Needs-human budget.** At most N needs-human beads open (default 15), batched daily. Past the cap, the coordinator must decide with a default and log it as reversible, or downgrade the gate. This is a direct response to Yegge's "several hundred" blocked beads.

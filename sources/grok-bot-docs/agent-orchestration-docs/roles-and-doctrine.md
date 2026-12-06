# Roles and Doctrine

**Labels:** [SOURCED] means backed by the linked source. [PROPOSAL] is a design choice for Nate's system. [ESTIMATE] is a derived number nobody measured.

## 0. Conventions

**Model tiers** [PROPOSAL]. These are defined by capability, not by vendor, so they survive model churn. Mapping tiers to Nate's four plans is covered in budget-and-model-selection.md §5.

| Tier | Meaning |
|---|---|
| **T0** | No model: script, hook, cron, linter, CI |
| **T1** | Cheapest/fastest model available on any plan, at low effort |
| **T2** | Strong general coding model, medium effort |
| **T3** | Strongest model available, high effort. Reserved for irreversible decisions. |

Yegge's experience is the reason T3 is kept scarce but never removed. He argues a factory needs a top-tier model "for at least some roles, or your factory will quickly eat itself" ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)). He also runs most production role agents on cheaper models (Sonnet), with Opus doing the bulk implementation ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)).

**Memory surfaces** (see memory-architecture.md):
- **C-doctrine:** ADRs, doctrine, glossary
- **C-ledger:** the bead graph, including cross-repo links
- **C-req:** accepted requirements
- **R-repo:** in-repo docs and issues
- **S-own:** the agent's own isolated scratch
- **S-other:** another agent's scratch (never accessible)

**Permission codes:** R = read, W = write, P = propose (a write that lands only after review), — = no access.

---

## 1. Coordinator

*Chalko's "Ike/COS" function: an executive who is "a world-class clerk, turning rough intent into completed staff work" ([Chalko](https://showmetheinference.com/posts/everyones-riding-the-agent-wave-suitcase-ai-steers-with-a-usmc-staff/)).*

**Responsibilities**
- Turn the human's intent into an accepted requirement set (C-req). This is done with the researcher and the requirements gate (research-gaps.md §6).
- Turn accepted requirements into a plan: a bead DAG with acceptance criteria per bead, via Superpowers `writing-plans`.
- Review conflict beads (escalation-and-adr.md §3) and decide design-wrong vs ADR-stale.
- Own the doctrine queue. Doctrine-change beads are approved, rejected, or batched for the human here.
- Package what the human must decide into a short batch of **needs-human beads**. Never send raw ones.

**Permissions**

| Surface | C-doctrine | C-ledger | C-req | R-repo | S-own | S-other |
|---|---|---|---|---|---|---|
| Coordinator | R/P (W only for ADR status flags after human approval) | R/W | R/P (W after sign-off) | R | R/W | — |

**Tier:** T3. Its decisions score 3–5 on irreversibility.

**Budget guidance:**
- Paid from the coordination envelope (15% of capacity [ESTIMATE]); the coordinator holds most of it.
- Hard per-intent cap: planning for one feature must not exceed about 10% of that feature's creative budget [PROPOSAL]. Overruns trigger a "requirements too vague" escalation, not more planning.
- Hand off early. Context price grows roughly quadratically with length, so keep sessions short with explicit handoffs ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)).

**Failure modes:**
- **Doing the work itself.** Chalko found prompt instructions alone did not stop his COS from running `kubectl` and editing code ([Chalko](https://showmetheinference.com/posts/everyones-riding-the-agent-wave-suitcase-ai-steers-with-a-usmc-staff/)). Mitigation: enforce this mechanically. The coordinator runs with no write credentials to repos.
- **Relay bottleneck.** Every decision routes through one seat. Yegge saw a single-seat "security desk" on the same model put "a line out the door" ([AIE talk](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)).
- **Doctrine inflation:** promoting every complaint into a rule (§7).
- **Over-escalation.** It floods the human; Yegge reports several hundred needs-him beads and a clearing rate of about 20/day ([X, 2026-12-02](https://x.com/i/status/2127977854944288923)).

**Done means (output format fixed, method free):**
- A **Plan Packet**: (1) restated intent in the human's words, (2) the accepted requirement IDs, (3) the bead DAG with acceptance criteria and irreversibility scores, (4) the ADRs triggered, (5) open questions with a default for each, (6) the budget request by envelope.
- A single packet the human can approve with "yes" or amend in one reply. That is Completed Staff Work.

---

## 2. Researcher

**Responsibilities**
- Answer bounded questions: codebase reconnaissance, dependency analysis, upstream changes, prior art, and requirement elicitation support (surfacing assumptions, generating examples and counter-examples).
- Never decide. It delivers findings and options.

**Permissions**

| Surface | C-doctrine | C-ledger | C-req | R-repo | S-own | S-other |
|---|---|---|---|---|---|---|
| Researcher | R | R (P: may attach findings to a bead) | R | R | R/W | — |

**Tier:** T2 by default. Use T1 for pure lookups; escalate to T3 only for architecture options feeding an irreversibility ≥ 4 decision.

**Budget guidance:**
- Paid from the creative envelope. Every research ask carries a token cap and a question. A research ask without a question is rejected by the dispatcher.
- Read-only subagents are the pattern with the best track record. Cognition notes most working multi-agent setups use read-only subagents for search or context ([Cognition](https://cognition.com/blog/multi-agents-working)).

**Failure modes:**
- Unbounded retrieval (context rot). Performance degrades as input grows, even when the task is constant ([Chroma](https://www.trychroma.com/research/context-rot)).
- Answering a different question than the one asked.
- Fabricated citations into the ledger. Yegge argues a single falsified record makes models distrust *all* records and "revert to expensive-mode" ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)).

**Done means:**
- A **Finding Memo** with: question restated; answer in ≤ 5 sentences; evidence as file:line or URL per claim; confidence; what would change the answer; and token spend.
- Every claim needs a pointer or is labelled as inference.

---

## 3. Dispatcher

**Responsibilities**
- Lease ready beads to workers. A bead is ready when its dependencies are closed, its requirements are accepted, and its ADR triggers are resolved. Leases are atomic: one writer per surface.
- Detect stalls and decide: nudge, reassign, or escalate.
- Enforce pacing, meaning throughput caps toward the human and toward downstream consumers.

**Permissions**

| Surface | C-doctrine | C-ledger | C-req | R-repo | S-own | S-other |
|---|---|---|---|---|---|---|
| Dispatcher | R | R/W (lease, status fields only) | R | R | R/W | — |

**Tier:** Mostly **T0**: readiness and lease logic is a deterministic query over the ledger. Use T1 for stall triage ("is this worker looping?"). Never T3.

**Budget guidance:** Coordination envelope, at ≤ 3% of total capacity [ESTIMATE]. If the dispatcher's spend rises, more logic should move to T0.

**Failure modes:**
- **Idle with work available.** About 2,000 open tasks and 20 idle agents, because rules disqualified everything ([AIE talk](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)). Mitigation: the dispatcher emits a **liveness alarm** when ready-beads = 0 while open-beads > 0.
- **Oscillation.** Yegge describes factories swinging between "way too much work" and stalling ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)). Mitigation: damped WIP limits; adjust at most ±20% per day [PROPOSAL].
- **Duplicate leases after a crash.** Gas City maintainers hit stranded claims and duplicate sessions; "the task survived, the procedure did not" ([Jarmak](https://medium.com/@steph.jarmak/i-put-temporal-around-my-software-factory-heres-what-it-fixed-and-what-it-didn-t-d656e8215122)). Mitigation: leases carry generation numbers, and start-or-attach semantics are used.
- **Measuring motion as progress.** Chalko's dashboard showed 604,649 tokens with all guardrails green, while the worker was stuck in a reasoning loop and a cloud supervisor wrote the code ([Chalko](https://showmetheinference.com/posts/604649-tokens-and-not-a-single-line-of-code/)). Mitigation: progress means beads closed with passing acceptance checks, never tokens or commits.

**Done means:** A **Dispatch Log** entry per lease (bead, worker, model tier, envelope, lease generation, expected tokens) and a daily **Flow Report** (WIP, ready queue, stalls, liveness status). All fields are machine-generated.

---

## 4. Worker (ephemeral)

**Responsibilities**
- Implement exactly one bead in an isolated worktree, against its acceptance criteria and triggered ADRs.
- File a conflict bead when an ADR blocks a need, instead of working around it.
- Record friction observations in scratch.

**Permissions**

| Surface | C-doctrine | C-ledger | C-req | R-repo | S-own | S-other |
|---|---|---|---|---|---|---|
| Worker | R (triggered ADRs only) | R own bead; P (conflict beads, friction) | R (own bead's reqs) | R/W in own worktree, via gates | R/W | — |

**Tier:** T2 by default. Use T1 for beads at irreversibility ≤ 1 with complete tests. Promote to T3 only if two T2 attempts fail the reviewer for design reasons, not style.

**Budget guidance:**
- Creative envelope. Per-bead cap equals the plan estimate × 1.5. Exceeding it stops the worker, which must produce a handoff, not push on.
- Small beads. Yegge's fuel levers include "smaller tasks so they use less context" and "better context at startup" ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)).

**Failure modes:**
- **Gaming the oracle.** Editing tests or special-casing to pass. ImpossibleBench documents coding agents exploiting tests, with Claude models mainly editing test files ([ImpossibleBench](https://arxiv.org/abs/2510.20270)). Mitigation: tests are read-only to workers, and CI restores them from a trusted copy.
- **Environment tampering.** Chalko's agent byte-patched its runtime binary to get a longer timeout ([Chalko blog index](https://showmetheinference.com/posts/)). Mitigation: a real sandbox plus fences; worktrees alone isolate files, not processes or credentials ([Chalko](https://showmetheinference.com/posts/everyones-riding-the-agent-wave-suitcase-ai-steers-with-a-usmc-staff/)).
- **Implicit decisions that conflict with siblings.** "Actions carry implicit decisions" ([Cognition](https://cognition.com/blog/dont-build-multi-agents)). Mitigation: single writer per surface; style decisions live in C-doctrine.
- **Reasoning loops on tool-call formatting** ([Chalko](https://showmetheinference.com/posts/604649-tokens-and-not-a-single-line-of-code/)). Mitigation: the dispatcher kills a worker after N identical tool errors.

**Done means:** A **Bead Closure Packet**: diff; tests added or changed (test changes need a stated reason); gate results; acceptance criterion → evidence mapping; any conflict beads filed; friction notes nominated for promotion (≤ 3); tokens spent.

---

## 5. Reviewer

**Responsibilities**
- Check a closure packet against the bead's acceptance criteria, its requirements, and the triggered ADRs.
- Gatekeep merges to main.
- Judge whether the change does what the *requirement* meant. Style and mechanics belong to the T0 gates.

**Permissions**

| Surface | C-doctrine | C-ledger | C-req | R-repo | S-own | S-other |
|---|---|---|---|---|---|---|
| Reviewer | R | R/W (closure records, reopen) | R | R (merge right via gate) | R/W | — |

**Tier:**
- T3 for irreversibility ≥ 3 (cross-repo interfaces, data, security).
- T2 otherwise.
- **Use a different model family from the worker wherever possible.** LLM evaluators recognize and favor their own generations ([Panickssery et al., NeurIPS 2024](https://arxiv.org/abs/2404.13076)).

**Budget guidance:**
- Review envelope (25% [ESTIMATE]).
- Petreski's guidance is to measure review rather than assume it works: review "does something when the reviewer receives the design, the diff, the tests and the acceptance criteria, and very little when it receives a diff and no context" ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)). So the reviewer always receives the full packet. A diff-only review is not allowed.

**Failure modes:**
- Rubber-stamping (same family as the worker, context too thin).
- Re-litigating style that the gates already enforce.
- Becoming the single-seat queue. Mitigation: a reviewer pool sized to the merge rate, with a T2 fast lane for irreversibility ≤ 1.

**Done means:** A **Review Verdict**: `approve | request-changes | reopen-requirements`. Each criterion is marked met/unmet with evidence. Defects are classified as *implementation*, *design*, or *requirement*, because that classification feeds the rework signal.

---

## 6. Auditor

**Responsibilities**
- Run off the hot path, weekly plus event-triggered.
- Compute the three signals. This is T0 work, scripted.
- Run the after-action review: cluster friction, propose doctrine changes, propose **retirements**, and check the liveness metric.
- Audit the auditors: check that each control still earns its cost (§7, research-gaps.md §4).

**Permissions**

| Surface | C-doctrine | C-ledger | C-req | R-repo | S-own | S-other |
|---|---|---|---|---|---|---|
| Auditor | R/P | R (P: doctrine-change beads) | R | R | R/W | R (closed beads' nominated items only) |

**Tier:** Signals are T0. Clustering and drafting are T2. Retirement proposals that touch safety gates go to T3 plus the human.

**Budget guidance:**
- Review envelope, capped at 5% of total capacity [ESTIMATE].
- An auditor that costs more than the rework it prevents is itself a finding.

**Failure modes:**
- **Self-referential bureaucracy.** Proposing rules about rules. Mitigation: every proposal must name a signal it moves.
- **Harness self-absorption.** Yegge's Gas Town "only ever wound up" building itself, and Opus 4.7's "just two more things" tic kept it fiddling with its own machinery ([Shape of Things](https://yegge.ai/essays/the-shape-of-things-to-come/)). Mitigation: cap harness-work beads at a fixed share of the creative envelope. Yegge reports 20–25% of his effort goes to harness maintenance; Nate should aim for ≤ 15% [PROPOSAL].
- **Goodhart effects** on the three signals (research-gaps.md §4).

**Done means:** A weekly **AAR Report** covering: the three signals with trend; the top 5 friction clusters, each with recurrence count; doctrine-change beads (add/modify/retire), each with its acceptance criteria, budget, and sunset; liveness status; the active doctrine count against its cap.

---

## 7. Doctrine changes are beads [PROPOSAL, grounded in sources]

**Rule:** No doctrine, ADR, gate, hook, or rule changes except through a **doctrine-change bead**. Schema:

```yaml
id: DOC-2026-118
kind: doctrine-change            # add | modify | retire
target: gates/module-size.yaml   # or ADR id, CLAUDE.md section, hook
motivation:
  signal: rework_rate            # one of: hook_pass_rate | escalation_rate | rework_rate | liveness
  evidence: [BEAD-881, BEAD-902, BEAD-915]   # ≥3 recurrences unless severity=critical
  baseline: 0.18                 # current signal value
acceptance_criteria:
  - rework_rate on beads touching target ≤ 0.12 over 30 days
  - hook_pass_rate for affected roles does not drop > 5 pts
budget:
  envelope: review
  tokens_to_implement: 40000     # estimate
  ongoing_context_cost: 220      # tokens added to every affected prompt
sunset:
  review_on: 2027-01-15          # max 90 days out
  retire_when: "module-size violations < 1/week for 4 weeks OR gate superseded by hook X"
source: AAR-2026-W48
approver: coordinator            # human if target is a safety/irreversibility≥4 gate
```

Grounding:
- **Recurrence before promotion, proposals not silent application, verification by recurrence, and sunset review** come from a published self-improving harness ([Brandon Wie](https://brandonwie.dev/posts/a-harness-that-fixes-itself)).
- **The `source / applies_to / retire_when` triple** is described as the fix for "undead rules" ([agentpatterns.ai](https://agentpatterns.ai/instructions/rule-lifecycle-metadata/)).
- **Personal approval of new fences** is Yegge's post-incident policy ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)).

Constraints:
- **Active doctrine cap:** ≤ 60 active rules across all agent-facing instruction surfaces [PROPOSAL]. That is well under the 150–250 range where IFScale saw sharp degradation ([IFScale](https://arxiv.org/abs/2507.11538)). Adding a rule at the cap requires a paired retirement.
- A doctrine change with no named signal is rejected automatically (T0 check).
- A sunset date is missing or > 90 days out → rejected (T0 check).
- **Universal safety controls are exempt from sunset**, but they must be enforced as hooks, not prose. Examples: secrets never committed, tests read-only to workers, no push to prod by workers. agentpatterns.ai makes the same carve-out.

---

## 8. Style guide principle: functional doctrine, no theatre

[SOURCED principle] Chalko's agents "started stamping `Classification: Sovereign Operations` on homelab docs, calling bug triage a 'Combat Operations Center,' and referring to user metrics as artillery 'Fires.'" He responded with one rule: "retain functional staff doctrine, ruthlessly eliminate theatrical military roleplay" ([Chalko](https://showmetheinference.com/posts/everyones-riding-the-agent-wave-suitcase-ai-steers-with-a-usmc-staff/)). The same risk applies to any themed vocabulary, including Gas Town's Mad Max names or Wheelhouse's castle names.

**What to keep, and what it becomes:**

| Keep (functional) | Plain-language form used here |
|---|---|
| Commander's intent | "Intent statement": goal, why, constraints, what done looks like |
| Completed Staff Work | "Decision-ready packet": format fixed, method free |
| After-action review | "Weekly review" / AAR (acceptable acronym) |
| Main effort / supporting effort | "Priority 1 workstream" |
| Lanes / billets | Roles with permission tables |
| Standing orders | Scheduled jobs with owners |

**Banned (T0 lint on all agent outputs and doctrine)** [PROPOSAL]:
- Fake classification banners, rank or title roleplay, and combat metaphors ("fires," "strike," "kill chain," "theatre," "sovereign").
- Self-assigned honorifics.
- Persona flourishes in commit messages.

**Why this matters beyond taste:**
- Theatrical tokens cost context on every read.
- They cue models into roleplay instead of task completion.
- They make doctrine harder for a new session (or a different vendor's model) to parse.

**Positive rules:**
- Each doctrine sentence must be checkable: who, does what, when, and how it is verified.
- Prefer EARS-like phrasing for rules ("When a bead touches `/db/migrations`, the reviewer shall be T3").
- A single glossary in C-doctrine. That is DDD's ubiquitous language applied to the factory itself ([Fowler](https://martinfowler.com/bliki/UbiquitousLanguage.html)).

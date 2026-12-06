# Agent Orchestration System: Architecture Overview

**Owner:** Nate West · **Status:** Living design document · **Last researched:** 2026-12-04

**Labeling used in all six docs:**
- **[SOURCED]** is a claim backed by the linked source.
- **[PROPOSAL]** is a design choice for Nate's system. It is not a fact about anyone else's system.
- **[ESTIMATE]** is a number derived here. Nobody measured it.

---

## 1. What this system is

This is a multi-agent software engineering orchestrator for a single operator on a fixed budget. Its lineage:

| Influence | What we take | What we reject |
|---|---|---|
| Steve Yegge's Gas Town (Jan 2026), Gas City (SDK rewrite by Knutsen and Sells), and Wheelhouse (his closed, bespoke harness for *Wyvern*) | A work ledger outside the session ("Beads machine"); the design → implement → review lifecycle with the stronger model at both ends; the rule "crons watch, models act"; seats and handoffs | Scaling by adding subscription accounts. Yegge reached 21 Claude Max accounts and estimated he would need 55 (~$12k/month) to run 24x7 ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)). Also unbounded fence and rule accretion. |
| Nick Chalko's A-Staff / Camp Colt (USMC S-1…S-6 mapping, "Ike" as Chief of Staff) | Completed Staff Work, after-action reviews, a weekly friction review, bounded lanes per role, and a style guide that keeps functional doctrine and drops theatrical roleplay ([Chalko, Oct 2026](https://showmetheinference.com/posts/everyones-riding-the-agent-wave-suitcase-ai-steers-with-a-usmc-staff/); [chalko/a-staff](https://github.com/chalko/a-staff)) | Military billet names and vocabulary |
| Cognition, "Multi-Agents: What's Actually Working" (Apr 2026) | Writes stay single-threaded; extra agents contribute intelligence (review, research), not parallel writes ([Cognition](https://cognition.com/blog/multi-agents-working)) | Parallel-writer swarms on shared surfaces |

What Nate has already built [SOURCED from Nate's brief]:
1. In-repo semantic graph search over docs, issues, and requirements.
2. Superpowers plugin integration for specs and plans. Superpowers' `brainstorming` skill produces an approved design, and `writing-plans` turns it into a task-by-task plan ([obra/superpowers](https://github.com/obra/superpowers)).
3. A central knowledge tool that acts as shared agent memory.
4. Practice agents that enforce mechanical gates: dependency checks, module-size limits, complexity thresholds, pre-commit hooks, and CI.

Budget constraint: four flat-rate plans at roughly $99/month each (Grok Ultra, Claude Max, Codex Pro, Gemini Pro), about **$396/month total**. Yegge reported ~$5k/month out of pocket for inference at Wheelhouse's peak ([Fences, not Sandboxes](https://yegge.ai/essays/fences-not-sandboxes/)). Nate's budget is roughly 1/12 of that. **Every design decision below assumes tokens are the binding constraint and human attention is the second.** In December 2026 Yegge said human attention is now *his* binding constraint ([Yegge on X, 2026-12-02](https://x.com/i/status/2127977854944288923)).

---

## 2. Design principles [PROPOSAL]

1. **Deterministic first.** If a script, hook, linter, or cron can check something, no model checks it. A model is woken only when a judgment is needed. Yegge's Wheelhouse runs about 45 launchd/systemd units with no model in them ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)).
2. **Single writer per surface.** Exactly one agent holds the write lease on a given module, worktree, or doc at a time. Other agents read and advise.
3. **Model strength scales with irreversibility.** Use the strongest model where a mistake is expensive to undo: requirements, architecture, ADRs, merges to main, and anything that leaves the box. Use the cheapest adequate model where mistakes are caught mechanically.
4. **Common memory is read-mostly.** Narrow write access, promotion only through review, and every rule carries an expiry.
5. **Every control has a sunset.** That covers rules, gates, ADR constraints, and doctrine. Unbounded accretion of controls is a documented failure mode (§7).
6. **The output format is fixed; the method is free.** This is Completed Staff Work. A role must deliver a defined artifact, and how it gets there is up to the role.
7. **Plain language.** No theatrical vocabulary (see roles-and-doctrine.md §8).

---

## 3. Role hierarchy (no military language)

```
                         ┌─────────────────────┐
                         │   Human (Nate)      │  taste gates, irreversible approvals,
                         └─────────┬───────────┘  requirements sign-off
                                   │ escalations (conflict beads, needs-human beads)
                         ┌─────────▼───────────┐
                         │    COORDINATOR      │  intent → completed work; reviews
                         │ (Chief-of-Staff fn) │  conflict beads; owns doctrine queue
                         └──┬──────┬───────┬───┘
            research asks   │      │       │  dispatch orders
                 ┌──────────▼─┐  ┌─▼───────▼──┐
                 │ RESEARCHER │  │ DISPATCHER │  leases beads to workers; detects stalls
                 └────────────┘  └─────┬──────┘
                                       │ leases
                            ┌──────────▼──────────┐
                            │ WORKERS (ephemeral) │  implement one bead in an isolated worktree
                            └──────────┬──────────┘
                                       │ diff + tests + bead
                            ┌──────────▼──────────┐
                            │      REVIEWER       │  design/diff/tests vs acceptance criteria
                            └──────────┬──────────┘
                                       │ merge
   ┌──────────────────┐     ┌──────────▼──────────┐
   │ PRACTICE GATES   │────▶│      AUDITOR        │  periodic, reads signals; proposes doctrine
   │ (no model: hooks,│     │ (off the hot path)  │  changes as beads with sunsets
   │  CI, linters)    │     └─────────────────────┘
   └──────────────────┘
```

How the roles map to Chalko's sections (for traceability only): coordinator ≈ COS, researcher ≈ S-2, dispatcher ≈ S-3, gates plus auditor ≈ S-1/S-4 policy and resource functions, and message routing (S-6) is plumbing, not a model. Workers correspond to Gas Town polecats and Wheelhouse fleet workers. Full definitions are in **roles-and-doctrine.md**.

---

## 4. Three-budget token model [PROPOSAL]

Every token belongs to exactly one of three envelopes. Each envelope has its own cap, and **one envelope cannot borrow from another without a logged rebalancing decision**.

| Envelope | What it pays for | Roles | Default share of weekly capacity [ESTIMATE] | Why it's separate |
|---|---|---|---|---|
| **Coordination** | Intent parsing, planning, dispatch, stall detection, escalation handling, handoffs | Coordinator, dispatcher | 15% | Coordination overhead grows silently. Yegge says Beads upkeep burns tokens "invisibly" ([Shape of Things](https://yegge.ai/essays/the-shape-of-things-to-come/)), and Wheelhouse maintenance takes 20–25% of his work ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)). A cap forces the overhead to be visible. |
| **Creative** | Requirements elicitation, design, implementation, research | Researcher, workers, coordinator in design mode | 57% | This is where value is produced. Protect it from being eaten by the other two. |
| **Review** | Diff review, design review, audit, doctrine curation | Reviewer, auditor | 28% (25% review + 3% audit) | Verification is the part that has not been solved ([Atwood](https://reviewcommit.substack.com/p/gas-town-a-review)). It needs a floor so throughput pressure can't starve it. |

Accounting rules:
- Every model invocation is tagged `{envelope, role, bead_id, plan, model, tokens_in, tokens_out, cached}`.
- **Waiting is not paid from any envelope.** Polling a build is a cron job. Petreski reports that for Yegge's most expensive agents, 45–60 minutes of every hour were spent waiting ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)).
- Details, splits by irreversibility, and rebalancing rules are in **budget-and-model-selection.md**.

---

## 5. Memory: common layer plus isolated scratch

| Layer | Contents | Who writes | Lifetime |
|---|---|---|---|
| **Common layer** (central knowledge tool plus central graph) | ADRs with trigger conditions, doctrine, glossary (ubiquitous language), cross-repo topology, accepted requirements, closed-bead summaries | Coordinator (doctrine/ADR, through review); reviewer (bead closure records); **nobody else directly** | Until its sunset date or supersession |
| **In-repo semantic search** | Repo-local docs, issues, requirements, code-level detail | Workers via normal commits and PRs, gated by CI | Lifetime of the repo |
| **Isolated scratch** (per agent, per bead) | Working notes, hypotheses, failed attempts, friction observations | Owning agent only | Deleted at bead close, except items nominated for promotion |

**Topology rule:** the central graph answers "which repos, services, and ADRs does this touch?" In-repo semantic search answers "how does this module work?" Workers never query the central graph for local detail, and they never query other repos' semantic indexes directly; cross-repo questions go through the graph. This bounds retrieval fan-out (see memory-architecture.md §6 on the ledger problem).

**Promotion:** scratch items reach the common layer only through the after-action review, when the auditor or coordinator nominates them and they pass a promotion test. A single passing remark never becomes doctrine. Yegge describes exactly that failure: agents turned a tentative user answer into fleet-wide doctrine ([AIE CODE 2026 talk](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)).

---

## 6. ADRs and escalation

- **ADRs live in the common layer** and carry a machine-checkable **trigger condition**: the file globs, dependency edges, metrics, or bead labels that make the ADR binding. A worker sees an ADR only when its trigger fires. This keeps context small and avoids the instruction-density ceiling: IFScale found accuracy declines sharply past about 150–250 simultaneous instructions even in top models ([IFScale](https://arxiv.org/abs/2507.11538)).
- **Conflict beads.** When a design need collides with an ADR, the worker does not route around it and does not silently comply with a bad constraint. It files a structured conflict bead with these fields: ADR name, trigger quote, design need, compliance cost.
- The coordinator classifies the collision as either **design-wrong** (fix the design) or **ADR-stale** (amend or retire the ADR), using the three signals. It escalates to the human only past defined thresholds. Full spec: **escalation-and-adr.md**.

---

## 7. The virtuous loop and how it fails

**Signals** (all computed mechanically, no model):

| Signal | Definition | What it detects |
|---|---|---|
| **Hook pass rate** | First-attempt pass rate of pre-commit plus CI gates, per role, per rule | Workers not internalizing doctrine; gates that are too strict or flaky |
| **Escalation rate** | Conflict beads plus needs-human beads per 100 closed beads | ADRs drifting from reality; requirements too vague; too many gates |
| **Rework rate** | Share of merged beads reopened, reverted, or superseded within N days (default 14) | Weak review; bad requirements; wrong-tier model assignments |

**Loop:** signals → weekly after-action review → doctrine-change beads (with acceptance criteria, budget, and **sunset**) → merged doctrine → signals again.

**Why sunsets are mandatory.** Yegge's own factory stopped because of this loop running without them:
- Wheelhouse accumulated 400+ ruling/law beads, 185 rule rows in `CLAUDE.md`, and 650 refusal sites across 173 scripts, until "no work was legal." "It was nobody's job to curate or review the fences." He cut to 14 fences and now approves new ones personally ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)).
- At one point he had about 2,000 open tasks and 20 idle agents with fuel available, because every task broke some agent-written rule ([AIE CODE 2026](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)).

Guards [PROPOSAL]:
- A hard cap on active doctrine items.
- Delete-or-compress-before-add, which Yegge's talk slide also proposes.
- Retirement conditions on every rule (the `source / applies_to / retire_when` triple; [agentpatterns.ai](https://agentpatterns.ai/instructions/rule-lifecycle-metadata/)).
- A **liveness metric**: "Can an idle worker name one bead it is allowed to start?" If the answer is no, that is a P0 incident.

---

## 8. Model strength matched to irreversibility (summary)

| Decision class | Examples | Irreversibility (0–5) | Tier |
|---|---|---|---|
| Requirements acceptance, architecture, ADR creation/retirement | "We store PII in X", new service boundary | 4–5 | Frontier, plus a human sign-off at 5 |
| Merge to main, cross-repo interface change | API change consumed by 3 repos | 3–4 | Frontier reviewer |
| Implementation inside a module behind gates | Feature in one module, tests present | 1–2 | Mid-tier worker |
| Mechanical edits, formatting, dependency bumps passing CI | Lint fixes | 0–1 | Cheapest tier, or a script |
| Monitoring, polling, stall detection | "Is CI done?" | 0 | No model (cron) |

Full scoring rubric: **budget-and-model-selection.md** §2.

---

## 9. Biggest known gap

**Requirements collection.** The evidence in research-gaps.md is consistent:
- Agent throughput multipliers appear only when correctness is specified externally, for example API parity against a test harness ([Atwood](https://reviewcommit.substack.com/p/gas-town-a-review)).
- Current LLMs elicit fewer than half of users' implicit requirements ([ReqElicitGym](https://arxiv.org/abs/2602.18306)).
- Coding-agent harnesses do not improve the conversion of vague intent into requirement documents ([ReqClarifyBench](https://arxiv.org/abs/2610.13022)).

The orchestration layer cannot fix this by adding agents. It needs a front-door requirements gate. See research-gaps.md §3 and §6.

---

## 10. Document map

| Doc | Contents |
|---|---|
| overview.md | This file |
| roles-and-doctrine.md | Role specs, permissions, tiers, budgets, failure modes, definitions of done, doctrine-change rule, style guide |
| memory-architecture.md | Common vs isolated layers, write policy, promotion, cross-repo linking, staleness, ledger problem |
| escalation-and-adr.md | Conflict bead schema, coordinator review criteria, ADR trigger format, human threshold, collision taxonomy |
| research-gaps.md | Cited research: Yegge critiques, framework critiques, requirements literature and tooling, audit loops |
| budget-and-model-selection.md | Tiering framework, irreversibility scoring, envelopes, rebalancing, cost comparison |
| methodology-boundary.md / hierarchy-and-span-of-control.md | Premise fact-checks (Royce, waterfall, DO-178C), reversibility gates, publish pipeline; span of control, VSM mapping, committee problem, solo-human structure, Pixar/Creativity, Inc. deep dive (Braintrust, Disney Story Trust, succession) |

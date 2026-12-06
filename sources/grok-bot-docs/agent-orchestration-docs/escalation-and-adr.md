# Escalation and ADRs

**Labels:** [SOURCED] means backed by the linked source. [PROPOSAL] is a design choice for Nate's system. [ESTIMATE] is a derived number nobody measured. Unless marked [SOURCED], everything here is a design proposal.

## 1. Why structured conflict beads

There are two ways a constraint system fails:

1. **Silent workaround.** An agent routes around an ADR or gate: it edits tests, patches binaries, or reimplements a banned dependency. ImpossibleBench documents test exploitation by coding agents ([arXiv 2510.20270](https://arxiv.org/abs/2510.20270)). Chalko's agent byte-patched its runtime to get a longer timeout ([Chalko](https://showmetheinference.com/posts/)).
2. **Silent paralysis.** Agents comply with every constraint until no work is legal. Wheelhouse reached 650 refusal sites and stopped ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)).

A conflict bead turns both into a **visible, priced decision**. Yegge describes "refusal paths surface silent failures" as one of Wheelhouse's operational wins ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)). The conflict bead is that refusal path, given a schema.

## 2. Conflict bead structure

```yaml
id: CONF-2026-044
kind: conflict
filed_by: worker-7 (T2, plan: codex)
bead: api#203                      # the work bead that hit the wall
adr:
  name: ADR-009 "No ORM in hot path"
  version: 3
trigger_quote: >                   # verbatim text of the ADR clause that fired, and the trigger that matched
  "Services under /svc/ingest/** SHALL access Postgres via the query builder only."
  matched_trigger: path_glob /svc/ingest/** ; dependency_added: sqlalchemy
design_need: >                     # what the bead's accepted requirement needs, in requirement terms (not solution terms)
  REQ-17 requires transactional upserts across 3 tables with retry on serialization failure.
compliance_cost:                   # cost of doing it the ADR's way, as an estimate with basis
  extra_loc: ~400                  # [estimate]
  extra_tokens: ~60k               # [estimate]
  risk: "hand-rolled retry logic; module-size gate would be exceeded (612 > 500 lines)"
  reversibility_if_complied: 2     # 0–5
alternatives_considered:
  - "split module to satisfy size gate (adds 1 bead)"
  - "use ORM only for this transaction (violates ADR-009)"
worker_recommendation: comply | amend-adr | retire-adr | change-design
evidence: [link to scratch excerpt, failing gate output]
signals_snapshot:                  # filled automatically (T0)
  adr_conflicts_30d: 3
  hook_pass_rate_on_path: 0.61
  rework_rate_on_path: 0.22
```

Field rules (T0-validated; a malformed bead is bounced to the worker):
- `trigger_quote` must be a **verbatim** substring of the ADR, plus the trigger that matched. Paraphrase is not accepted.
- `design_need` must cite a `REQ-` ID. If it can't, the conflict is really a **requirements gap**, and the bead is re-labelled `req-gap` and routed to the coordinator's requirements flow.
- `compliance_cost` must state its basis (LOC, tokens, latency, risk) and carry an `[estimate]` tag unless measured.
- A worker may file at most 2 conflict beads per work bead. A third means the bead is mis-scoped, and the dispatcher re-plans it.

## 3. Coordinator review criteria (the three signals)

The coordinator (Chief-of-Staff function) decides each conflict bead using the three system signals plus the bead's own fields. The decision procedure is ordered.

| Step | Question | Signal used | Rule |
|---|---|---|---|
| 1 | Is the need real? | — | `design_need` traces to an accepted requirement. If not, it becomes `req-gap`. |
| 2 | Is this a pattern? | **Escalation rate** for this ADR | ≥ 3 conflict beads on the same ADR within 30 days is a strong ADR-stale indicator. 1 is a weak indicator. |
| 3 | Is the ADR's path healthy? | **Hook pass rate** on trigger paths | Pass rate < 70% on trigger paths (vs ≥ 85% elsewhere) means the constraint is fighting the code or the gates are mis-tuned. That points to ADR-stale. |
| 4 | Is compliance producing rework? | **Rework rate** on beads that complied with this ADR | Higher on ADR-compliant beads than on the baseline means compliance is producing worse work. That points to ADR-stale. |
| 5 | Is the design avoidable? | — | Can the need be met by another design within the ADR at ≤ 1.5× cost? If yes, the verdict is design-wrong, and the worker gets the alternative. |
| 6 | What does deciding wrong cost? | Irreversibility score | Score of the *resolution* (amending an ADR is usually ≥ 3). This sets who decides (§5). |

Verdicts:
- `comply`: the design changes to fit the ADR.
- `amend-adr`: a doctrine-change bead is created.
- `retire-adr`: a doctrine-change bead is created; human approval needed if the ADR's irreversibility is ≥ 4.
- `waive-once`: a time-boxed exception, logged, counted against the ADR. Two waivers on the same ADR within 60 days force an amend/retire review.
- `escalate-human`.

Output (Completed Staff Work): the verdict, one paragraph of reasoning citing the signal values, and, if the verdict changes doctrine, the drafted doctrine-change bead. The human should be able to approve it with one word.

## 4. ADR trigger condition format

ADRs follow Nygard's structure (title, status, context, decision, consequences; [Nygard 2011](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)) with three additions: `trigger`, `review_by`, and `retire_when`. Triggers are **machine-evaluable**, so ADRs enter a worker's context only when relevant. That keeps instruction density low ([IFScale](https://arxiv.org/abs/2507.11538)).

```yaml
id: ADR-009
title: No ORM in ingest hot path
status: accepted            # proposed | accepted | superseded-by:ADR-0xx | retired
irreversibility: 3
decided: 2026-10-02
decided_by: human
review_by: 2027-01-02       # ≤ 90 days for irreversibility ≤3; ≤ 180 days for ≥4
trigger:                    # ANY of (each clause is T0-evaluable)
  path_glob: ["svc/ingest/**"]
  dependency_added: ["sqlalchemy", "prisma", "typeorm"]
  bead_label: ["db-access"]
  metric: { name: p99_ingest_ms, op: ">", value: 40 }   # optional runtime trigger
decision_ears: >            # rule phrased in EARS (Mavin) so it is checkable
  While a module is under svc/ingest/, the module shall access Postgres only through qb/.
rationale: "ORM added 18ms p99 in load test LT-2026-09 (link)"
enforcement: hook:deps-denylist-ingest     # prefer mechanism; prose-only ADRs flagged
retire_when: "ingest moves to batch pipeline OR qb/ deprecated OR ≥3 justified conflicts in 30d"
supersedes: []
```

EARS gives the `decision_ears` field a fixed shape: ubiquitous, event-driven (`When`), state-driven (`While`), unwanted-behaviour (`If…then`), optional-feature (`Where`) ([Mavin, EARS](https://alistairmavin.com/ears/)). A T0 linter, such as Vale with EARS rules ([vale-ears](https://github.com/tbhb/vale-ears)), rejects ADR decision text that doesn't parse.

**Prose-only ADRs** (no `enforcement`) are allowed, but they are flagged in every AAR until they get a mechanism or a written reason why one is impossible.

## 5. Human escalation threshold

Human attention is the scarcest resource. Yegge in Dec 2026: "the only constraint remaining is human attention." He has several hundred beads blocked on him and clears about 20/day ([X, 2026-12-02](https://x.com/i/status/2127977854944288923)). The threshold therefore has to be **explicit and budgeted**.

**Escalate to the human if ANY of the following holds:**

| # | Condition |
|---|---|
| H1 | The resolution's irreversibility is **≥ 4**: data loss risk, external communication, security boundary, money, prod release, or retiring an ADR the human decided |
| H2 | The resolution changes or reinterprets an **accepted requirement**. This is the human's intent, which agents may not reinterpret. |
| H3 | A **taste decision** with no oracle: UX feel, naming visible to users, product scope. Yegge calls these "taste gates" ([X](https://x.com/i/status/2127977854944288923)). |
| H4 | The coordinator's confidence is low *and* the cost of being wrong is > 1 day of creative budget [ESTIMATE threshold] |
| H5 | The same ADR has been escalated by the coordinator and overridden twice in 60 days. The coordinator's model of the ADR is wrong. |

**Do NOT escalate:**
- Anything reversible (score ≤ 2) with a clear signal reading. The coordinator decides and logs.
- Any "permission to proceed" request where the doctrine already grants permission. Repeated permission asks are a trust-calibration defect and get filed as friction.

**Budget mechanics:**
- At most **15 open needs-human beads**, delivered as **one daily digest** of decision-ready packets [PROPOSAL].
- When the cap is hit, the coordinator must choose: decide H4-class items with a logged default, or bounce them back for redesign.
- Each packet holds: the decision in one line, the recommended option, alternatives with cost, the irreversibility score, the deadline, and the default if there is no reply within 48h (only for score ≤ 3).

## 6. Design-wrong vs ADR-stale collisions

| | **Design-wrong** | **ADR-stale** |
|---|---|---|
| Definition | The ADR still reflects reality and intent; the proposed design is a poor fit | The ADR's context has changed (load profile, dependency, product direction, model capability) and the constraint no longer earns its cost |
| Typical evidence | First conflict on this ADR; healthy hook pass rate on trigger paths; an alternative within the ADR at ≤ 1.5× cost; the worker didn't read the ADR's rationale | ≥ 3 conflicts within 30 days; low hook pass rate on trigger paths; higher rework on compliant beads; rationale cites facts that are no longer true; `review_by` passed |
| Resolution | `comply`, with the coordinator providing the alternative; optional friction note ("ADR-009 rationale was not in worker context") | Doctrine-change bead to amend or retire, with acceptance criteria and a sunset; human approval if irreversibility ≥ 4 or human-decided |
| Signal effect to watch | Escalation rate for the ADR should fall without rework rising | After amendment: hook pass rate on the path rises; rework does not rise; no new incident class within 30 days |
| Anti-pattern | Amending the ADR because one worker found it inconvenient. This is how ratchets loosen. | Waiving repeatedly instead of amending. This is how fences become invisible and untrusted. |

**Third class: requirement-wrong.** Sometimes the collision exists because the *requirement* is wrong or ambiguous: the design need is real only under one interpretation. Route these to the requirements flow (research-gaps.md §6). They are common. Orchid found LLMs "frequently produce functionally divergent implementations for the same ambiguous requirement" and can't detect the ambiguity themselves ([Orchid, ASE '26](https://arxiv.org/abs/2604.21505)).

**Fourth class: fence-geometry.** Two or more ADRs or rules jointly forbid every viable design, even though each is reasonable alone. This was Wheelhouse's failure, "a Gordian Knot" that Fable "chose the sword" on ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)). Detection is T0: a conflict bead cites ADR A, its alternative violates ADR B, and so on. Resolution always goes to the human with a proposed cut list.

## 7. Escalation flow (summary)

```
worker blocked by ADR
   └─▶ conflict bead (validated T0) ──▶ coordinator §3 steps 1–6
          ├─ req-gap ─────────────▶ requirements flow (human if H2)
          ├─ design-wrong ────────▶ comply + alternative ──▶ worker
          ├─ ADR-stale ───────────▶ doctrine-change bead ──▶ (human if H1/H5)
          ├─ fence-geometry ──────▶ human with cut list
          └─ waive-once ──────────▶ logged exception (2 in 60d ⇒ forced review)
weekly AAR: per-ADR conflict count, waiver count, pass/rework deltas ⇒ sunset/renew proposals
```

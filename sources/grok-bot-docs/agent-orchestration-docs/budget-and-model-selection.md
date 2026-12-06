# Budget and Model Selection

**Labels:** [SOURCED] means backed by the linked source. [PROPOSAL] is a design choice for Nate's system. **[ESTIMATE]** marks a derived number; every token and usage figure in this doc carries that label unless a source is cited.

## 1. Constraints

- **Fixed spend:** Grok Ultra, Claude Max, Codex Pro, and Gemini Pro at about $99/month each, so **~$396/month**. These prices are as stated by Nate; check current plan pricing and quotas, because vendors change them often.
- **Quota, not dollars, is the unit that binds.** Flat-rate plans meter usage in rolling windows. Spare quota on one plan can't be moved to another.
- **Reference point:** Yegge reported ~$5k/month for inference ([Fences, not Sandboxes](https://yegge.ai/essays/fences-not-sandboxes/)), with 21 Claude Max accounts and an estimated 55 needed (~$12k/month) to run 24x7 ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)). In Dec 2026 he said he is down from 22 to 11 accounts and "still more productive than ever before" ([X](https://x.com/i/status/2127977854944288923)). Even halved, Yegge's spend is still more than 10× Nate's. Nate can't copy the configuration. He can copy the efficiency levers.
- **Terms of service:** Yegge warns that running his multi-account setup inside a multi-person company "is almost certainly a violation" (as reported by [Petreski](https://vanja.io/yegge-agent-city-four-claims/)). Nate's setup is one account per vendor across four vendors, which avoids that issue. Automated or headless use is still governed by each plan's terms; check them per vendor.
- **Multi-agent overhead is real.** Anthropic measured multi-agent systems at about **15× chat token usage**, against about 4× for a single agent ([Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system)). Nate's architecture has to earn that overhead or avoid it.

## 2. Irreversibility scoring

Each bead, and each decision inside a bead, is scored **0–5** by a T0 rubric first. The coordinator can override the score upward but never downward without logging a reason [PROPOSAL].

| Factor | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| **Undo cost** | `git revert`, no side effects | Revert plus rerun CI | Revert touches > 1 module | Revert needs coordinated multi-repo change | Data migration or backfill needed | Can't be undone (data loss, sent message, payment) |
| **Blast radius** | Scratch only | One module behind tests | One repo | Interface consumed by other repos (topology edge) | Production users | External parties or legal/financial exposure |
| **Detection latency** | Caught by T0 gate instantly | Caught by CI | Caught by reviewer | Caught only in staging or by users within days | Caught after weeks (data drift, design debt) | May never be caught |
| **Precedent effect** | None | Local convention | Repo convention | Creates or alters an ADR, doctrine, or accepted requirement | Alters several ADRs | Alters the requirements or intent baseline |

**Score = max(factor scores)** [PROPOSAL]. The worst factor governs, because a mean would hide a single catastrophic dimension.

Worked examples [ESTIMATE]:
- Renaming a private function: 0
- Feature inside one module with tests: 1–2
- New public API field consumed by two repos: 3
- Schema migration on production data: 4
- Accepting a requirement, sending an email, or doing a prod release: 5

## 3. Tier assignment framework

| Irreversibility | Generation tier | Review tier | Human |
|---|---|---|---|
| 0 | T0/T1 | T0 gates only | — |
| 1 | T1/T2 | T0 + T2 (sampled, e.g., 1 in 3) | — |
| 2 | T2 | T2, different family from the worker | — |
| 3 | T2 (T3 for design step) | **T3**, different family | Notified in digest |
| 4 | T3 | T3 plus a second-family T2 cross-check | **Approves** |
| 5 | T3 drafts only | T3 | **Decides** |

Supporting rules:
1. **Design and review get the strongest model, implementation gets the mid tier.** Yegge's fixed lifecycle is Fable designs, Opus implements, Fable reviews ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)). Cognition reports a "smart friend" pattern working, where a weaker primary consults a frontier model ([Cognition](https://cognition.com/blog/multi-agents-working)).
2. **The reviewer should be a different model family from the generator.** LLM evaluators favor their own generations ([Panickssery et al.](https://arxiv.org/abs/2404.13076)). With four vendors, Nate can always meet this rule. Most single-vendor setups can't.
3. **Requirements elicitation is T3, but T3 isn't enough.** Ambiguity hurts the strongest models most, and extra reasoning barely improves ambiguity detection ([Orchid](https://arxiv.org/abs/2604.21505); [ClarifyCodeBench](https://arxiv.org/abs/2607.00711)). Pair it with the structural gate in research-gaps.md §6.
4. **Escalate a tier on evidence, not by default.** A bead moves up one tier after 2 reviewer rejections for *design* reasons. Rejections for style don't count, because gates own style.
5. **Waiting, monitoring, and readiness checks are T0.** "Crons watch, models act" ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)).

## 4. Token envelopes: generation, review, audit (and coordination)

The overview defines three budgets: coordination, creative, and review. For cost accounting the review budget is split into **review** (hot path) and **audit** (off path), which gives the generation/review/audit split requested.

Default shares of weekly *quota-weighted* capacity [ESTIMATE / PROPOSAL]:

| Envelope | Share | Floor | Ceiling | Primary tiers |
|---|---|---|---|---|
| Coordination | 15% | 8% | 20% | T3 (planning), T1 (triage), T0 (dispatch) |
| Creative / generation | 57% | 45% | 70% | T2 bulk, T3 for requirements and design |
| Review | 25% | 15% | 35% | T3 for irreversibility ≥ 3, T2 otherwise |
| Audit | 3% | 1% | 5% | T0 signals, T2 clustering |

**Per-bead envelope** (planning estimate for a medium bead, irreversibility 2) [ESTIMATE]:

| Envelope | Tokens | Tier mix |
|---|---|---|
| Coordination | 30k | 50% T3 / 50% T1 |
| Creative | 200k | 15% T3 (design) / 75% T2 / 10% T1 |
| Review | 60k | 40% T3 / 60% T2 |
| Audit (amortized) | 10k | 20% T3 / 80% T2 |
| **Total** | **300k raw tokens** | |

**Fuel-efficiency levers** that reduce raw tokens before any tiering, from Yegge's list ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)):
- Hand off earlier in context, since price is "quadratic-ish in context length."
- Use smaller tasks.
- Improve startup context so agents search less.
- Load priming context on demand.
- Use lower effort settings.
- Protect the prompt cache.
- Run work off-peak.

Chalko found that a dynamic timestamp at the start of the session prompt broke prefix caching on every new session ([Chalko](https://showmetheinference.com/posts/604649-tokens-and-not-a-single-line-of-code/)). Check this in Nate's prompts.

## 5. Mapping tiers to the four plans [PROPOSAL; re-benchmark monthly]

Which model is strongest changes month to month, and plan quotas change too. Don't hard-code assignments. Run a **monthly bake-off**: about 10 representative closed beads replayed per plan, scored by the cross-family reviewer. Then assign:

| Slot | Selection rule | Notes |
|---|---|---|
| T3 coordinator and requirements | Plan whose strongest model wins the requirements and design portion of the bake-off | Yegge argues one top-tier model is needed "for at least some roles" ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)). Verify which model tier your $99 plan actually includes. |
| T2 workers (bulk) | Plan with the best **closed-beads per quota-hour**, not the best single score | The bulk plan's quota is consumed fastest, so watch its window resets |
| T3 reviewer | **A different plan from the bulk worker plan** | Enforces cross-family review |
| T1 triage and research lookups | Whichever plan has spare quota in the current window (dynamic) | Unused quota on a flat plan is wasted. Route cheap work to it. |
| Fallback | Second-best plan per slot | Yegge keeps Codex workers as a fallback "for when the Max accounts run dry" ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)) |

**Quota-arbitrage rule:** at each dispatch, prefer the plan whose current-window utilization is lowest among those eligible for the bead's tier. This turns four separate quotas into one pool [PROPOSAL].

**Consistency caveat:** routing the same kind of work across vendors raises variance. Underspecified prompts regress about 2× more often across model changes ([Yang et al. 2025](https://arxiv.org/abs/2505.13360), as reported by [Kiro](https://kiro.dev/blog/deep-spec-analysis/)). Pin a bead to one plan for its whole lifetime, and depend on the requirements gate to keep vendors aligned.

## 6. Rebalancing rules driven by the three signals [PROPOSAL]

Signals are computed weekly by T0. Shares move at most **±5 points per week** to damp oscillation, which Yegge calls "a huge theme" ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)). Floors and ceilings in §4 always hold.

| Condition (2 consecutive weeks) | Diagnosis | Action |
|---|---|---|
| **Rework rate > 15%**, reviewer defect class mostly *implementation* | Workers under-powered or under-reviewed | +5 pts review from creative; review irreversibility-2 beads at T3 for 2 weeks |
| Rework > 15%, defect class mostly *requirement* | Front door is leaking | +5 pts creative to the requirements sub-budget (T3 elicitation and example generation); require a second clarification round |
| Rework > 15%, defect class mostly *design* | Design step too cheap | Move bead class's design step to T3; no envelope change |
| **Hook pass rate < 75%** for a role | Workers not seeing doctrine, or gates mis-tuned | First check the trigger-matching context, which is free. If context is fine, promote that bead class one tier. If several rules fail together, open a doctrine-change bead to review the gates. |
| Hook pass rate > 97% and rework < 5% for 4 weeks | Possibly over-provisioned | **Trust ratchet:** demote that bead class one tier, with a 30-day sunset that re-promotes automatically if rework rises |
| **Escalation rate > 10 per 100 closed beads** | ADRs stale, or requirements vague | Classify the conflict beads. If most are ADR-stale, the auditor budget gets a one-week boost for an ADR review sweep. If most are req-gap, apply the requirements action above. |
| Escalation rate < 1 per 100 with rework > 10% | Silent workarounds (agents not escalating) | Audit for test edits and gate bypasses ([ImpossibleBench](https://arxiv.org/abs/2510.20270)); add T0 detection |
| **Liveness alarm** (ready = 0, open > 0) | Fence geometry | All rebalancing is frozen; a P0 fence review runs ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)) |
| Coordination spend above 20% ceiling | Planning overhead or harness self-absorption | Move dispatch logic to T0; cap harness-work beads ([Shape of Things](https://yegge.ai/essays/the-shape-of-things-to-come/): Gas Town "only ever" built itself) |
| Needs-human queue > 15 | Human attention is the bottleneck ([X](https://x.com/i/status/2127977854944288923)) | Throttle dispatch of beads with irreversibility ≥ 4. Don't add tokens. |

Every rebalancing action is logged as a small doctrine-change bead with an automatic sunset of 4 weeks, so temporary shifts don't harden into permanent policy.

## 7. Cost comparison: uniform-max vs tiered

**Setup [ESTIMATE].** Model one medium bead at 300k raw tokens (§4). Express each tier's draw on plan quota relative to the frontier tier.

Cost ratios used (illustrative):
- **Steep:** T3 1.0 · T2 0.20 · T1 0.04
- **Base:** T3 1.0 · T2 0.25 · T1 0.06
- **Flat:** T3 1.0 · T2 0.50 · T1 0.20

These are *assumptions*. They are in the same order of magnitude as the gaps between flagship and mid/small tiers that vendors have historically charged, but they aren't measured quota costs for Nate's plans. Measure the real ratios with the bake-off (§5).

| Approach | Quota units per bead (base) | Steep | Flat | Beads per fixed quota vs uniform-max |
|---|---|---|---|---|
| **Uniform-max** (frontier everywhere, model polls builds) | 360k (300k + ~20% waiting/polling overhead) | 360k | 360k | 1.0× |
| **Uniform-max, polling moved to T0** | 300k | 300k | 300k | 1.2× |
| **Tiered (this design)** | **121.6k** | 111.2k | 175.0k | **2.96× (base)** · 3.24× (steep) · 2.06× (flat) |

Where the tiered quota goes (base case): coordination 15.9k (13%), creative 68.7k (56%), review 33.0k (27%), audit 4.0k (3%). That matches the §4 envelope shares.

**In dollars at Nate's fixed $396/month [ESTIMATE]:**
- With flat-rate plans the dollar spend is fixed, so the comparison is **work per month**.
- If uniform-max finishes N medium beads/month before hitting quota, tiered finishes about **2–3.2 N** for the same $396.
- Put another way, effective cost per bead drops from $396/N to roughly $124–$192/N.
- **Reaching the same throughput with uniform-max** would take about 2–3× the quota: about **$800–$1,300/month** of additional same-tier plans [ESTIMATE], assuming quotas scale linearly per plan. Adding more accounts is the route Yegge took and later partly reversed.

**What the comparison leaves out:**
- **Quality.** Uniform-max might cut rework, which would offset part of the saving. The rework signal (§6) measures this, and the trust ratchet only demotes when rework stays low.
- **Fixed harness cost.** Yegge spends 20–25% of his effort maintaining his harness ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)). Nate's target cap is ≤ 15% of the creative envelope, and it is the same under both approaches.
- **The human-attention ceiling.** Past roughly 15 open needs-human beads, more throughput produces only a longer queue ([X](https://x.com/i/status/2127977854944288923)). Tiering raises the token ceiling and leaves the attention ceiling where it is.
- **Multi-agent overhead.** If a task could be done by one agent in one thread, a single T2 session beats any orchestrated version on tokens ([Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system): ~15× vs ~4×). The dispatcher should send small, self-contained beads to a single agent with no orchestration.

## 8. Monthly checklist [PROPOSAL]

1. Re-run the plan bake-off and update §5 assignments.
2. Re-measure the tier cost ratios from actual quota draw and update the §7 model.
3. Review envelope shares against the signals and confirm the ±5 pt/week damping held.
4. Check the cache hit rate per plan; look for dynamic prefixes ([Chalko](https://showmetheinference.com/posts/604649-tokens-and-not-a-single-line-of-code/)).
5. Report the harness-work share and the needs-human queue length.

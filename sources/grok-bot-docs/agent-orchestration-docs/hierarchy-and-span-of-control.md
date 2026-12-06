# Hierarchy and Span of Control for a Solo Human Running Agent Swarms

*Continues agent-orchestration-docs. Written 2026-12-04 (ET).*
*Companion to methodology-boundary.md (MB) and requirements-engineering-deep-dive.md (RE-DD). Builds on roles-and-doctrine.md and escalation-and-adr.md.*

**Tags:**
- [SOURCED]: backed by the linked source. Links were checked 2026-12-04.
- [PROPOSAL]: a design recommendation.
- [ESTIMATE]: an unmeasured number or judgment.
- [GAP]: no source found.

Quotation marks mean the words were copied from the linked source.

---

## 0. Nate's thesis: verdict

| Claim | Verdict |
|---|---|
| Hierarchy is not inherently bad; agile's anti-hierarchy stance is a category error | **Mostly holds.**<br>• Flat structures tend to regress toward hierarchy (Catmull's own NYIT experience, §7.6; Google 2002; Holacracy adopters). The one study that measured a creativity cost of hierarchy, Lee 2022, is weak evidence (§5.4).<br>• One correction: agile *doctrine* is not anti-hierarchy about decisions. The Scrum Guide says "The Product Owner is one person, not a committee." The committee failure is a practice failure, not a doctrine failure (§3). |
| The Jobs and Huang wide-span models don't fit Nate, even with agents | **Holds, but for a different reason than "attention is finite."**<br>• Huang's ~60 direct reports is confirmed. It works because of many-to-one broadcast, no 1:1s, and a supporting apparatus (§1.4).<br>• **"Jobs had ~60 direct reports" is not supported.** I found no reliable count. This looks like a conflation with Huang.<br>• The deciding variable is not span but **interlock**: how many reports' work depends on each other (Graicunas). Isolated agents are cheap; coupled agents are expensive. |
| Hierarchy provides stopping points (reversibility points where decisions get codified) | **Holds, and it is the strongest part.** It matches Parnas (information hiding around hard-to-change decisions), the Scrum Definition of Done, VSM System 3 resource bargains, and the gates in MB. Caveat: a stopping point is a property of **interfaces and gates**, not of management layers. You can have the stopping points without the layers (§4). |
| Committee delegation is the failure mode | **Holds for humans and LLMs, with an important split.**<br>• *Independent aggregation* (vote or ensemble without talking) is fine.<br>• *Deliberative consensus* (agents talking to agreement) reproduces conformity: 91.6% of initially-correct agents moved toward an incorrect peer majority in one 2026 study (§3.3). |
| "Attention is the one resource that doesn't scale" (attributed to Yegge) | **Not found as Yegge's wording** (see research-gaps.md §1.2). Yegge's verified 2026-12-02 post says what is left is "blocked on me" and he "can only close maybe 20 of them a day." The paraphrase fits his post but should not be quoted as his. |

---

## 1. Span of control

### 1.1 Graicunas and Urwick [SOURCED]

Source: Nickols' reconstruction of Graicunas (1933) and Urwick ([nickols.us/graicunas.htm](https://www.nickols.us/graicunas.htm)).

- **Graicunas counted relationships, not people.** With n subordinates, total relationships = direct single + direct group + cross relationships:
  - f = n(2ⁿ/2 + n − 1).
  - Going from 4 to 5 subordinates takes relationships from 44 to 100, "an increase in complexity of 127 per cent in return for a 20 per cent increase in working capacity."
  - 12 subordinates gives 24,564 relationships.
- **The detail most people miss:** Nickols also gives a formula for subordinates who *don't* interact (f′ = 2ⁿ + n/2(n−1) − 1). It grows far more slowly in practice when cross-relationships don't need managing. *Coupling, not headcount, drives the explosion.*
- Graicunas recommended at most 5, "probably four," for interlocking work. Graicunas (via Nickols): "[O]ne of the surest sources of delay and confusion is to allow any superior to be directly responsible for the control of too many subordinates."
- **Urwick** popularized the rule as roughly five, at most six, subordinates *whose work interlocks*. The exact phrase was seen only in search summaries, so it is paraphrased here. The qualifier is the point. Urwick (HBR 1956, via Nickols): "There is nothing which rots morale more quickly and more completely than poor communication and indecisiveness."

### 1.2 The 5–7 heuristic is a heuristic [SOURCED]

- [Wikipedia: Span of control](https://en.wikipedia.org/wiki/Span_of_control): "no convincing theories have been presented"; the optimum depends on many variables. Davis (1951) cited 3–8 for executives and up to 30 for first-level supervisors of routine work.
- McKinsey's archetypes run from player/coach (about 3–5 reports) to coordinator (15+), where work is standardized ([McKinsey](https://www.mckinsey.com/capabilities/people-and-organization/our-insights/how-to-identify-the-right-spans-of-control-for-your-organization); via summary).
- **Knowledge work vs manufacturing:** wide spans work where work is *standardized and independent*. Narrow spans are needed where work is *novel and interlocking*. This is the same variable as Graicunas' interlock.
- **The trend at the top:** Rajan & Wulf found median CEO span rose from about 4.4 to 7.2 between 1986 and 1999 as firms flattened ([NBER w9633](https://www.nber.org/system/files/working_papers/w9633/revisions/w9633.rev0.pdf); via summary).

### 1.3 2020s research on AI-augmented spans [SOURCED]

| Study | Finding |
|---|---|
| Shan & Zhu 2026, via [HBS AI Institute, "The Future Is Flat"](https://aiinstitute.hbs.edu/the-future-is-flat/) | 7,681 firms, 1990–2020. AI exposure leads to 0.203 fewer ranks (−3.21%) and span +0.0278 (+0.83%).<br>• Effects are **small** and larger near the top.<br>• "AI acts as a managerial augmentation technology."<br>• Flattening "is not an automatic consequence of AI." |
| Xu et al. 2025, [arXiv 2506.00532](https://arxiv.org/abs/2506.00532) | Model result: because GenAI's "intrinsic fallibility" demands oversight, span "initially contracts before eventually expanding." **This is directly relevant:** unreliable agents *narrow* the effective span until verification is cheap. |
| Microsoft Work Trend Index 2025 ([WTI](https://www.microsoft.com/en-us/worklab/work-trend-index/2025-the-year-the-frontier-firm-is-born)) | Introduces the "human-agent ratio" and the "agent boss." It asks "How many agents are needed for which roles and tasks? And how many humans are needed to guide them?"<br>A vendor framing, not evidence. |
| Dell'Acqua et al. 2025, "Cybernetic Teammate" ([NBER w33641](https://www.nber.org/papers/w33641)) | At P&G, an individual with AI matched a two-person team without AI (via summary). AI substitutes for some *lateral* coordination, which reduces the need for cross-relationships. |
| Garicano 2000 ([PDF](https://pdodds.w3.uvm.edu/files/papers/others/2000/garicano2000a.pdf)) | Hierarchy as knowledge organization: routine problems are solved low, and exceptions go up to scarcer, more knowledgeable levels (via summary). **This is management by exception formalized.** It is the right theory for Nate's escalation pipeline. |

**Synthesis** [PROPOSAL]:
- The evidence does **not** support "agents let one human manage 50 direct streams."
- It supports three narrower claims:
  - (a) Spans widen only where verification is cheap and work is decoupled.
  - (b) Unreliable delegates *narrow* span at first (Xu).
  - (c) Exceptions must be filtered by a lower layer before they reach the scarce top (Garicano).
- Yegge's ~20 closes/day ceiling (research-gaps.md §1.2) is the empirical face of (c) with no filter layer.

### 1.4 Huang and Jobs, checked

- **Jensen Huang: about 60 confirmed** [SOURCED].
  - Fortune (2024-11-12): "Huang has 60 direct reports and is known … for 'reaching down into different layers of the organization'"; he avoids one-on-ones ([Fortune](https://fortune.com/2024/11/12/jensen-huang-nvidia-ceo-leadership-mpp/)). He said "60+" at Stripe Sessions 2024.
  - The supporting mechanisms: group settings instead of 1:1s, and "top five things" (T5T) emails from staff that he reads daily. The T5T reading volume (~100/day) is from search summaries only [GAP for exact figure].
  - **Key point:** Huang's span is mostly **one-to-many broadcast plus pull-based sampling of written reports**. It is not 60 managed relationships. In Graicunas terms he declines the cross-relationship and 1:1 terms.
- **Steve Jobs: about 60 not confirmed** [SOURCED / GAP].
  - The best source, Podolny & Hansen (HBR 2020, [PDF via apple.com](https://www.apple.com/careers/pdf/HBR%5FHow%5FApple%5FIs%5FOrganized%5FFor%5FInnovation-4.pdf)), gives **no direct-report count**. It describes:
    - Jobs's switch to a functional organization, with "experts leading experts".
    - "Leaders should know the details of their organization three levels down."
    - VPs growing "from 50 to 96" while revenue and employees grew much faster.
  - Chief Executive magazine says "(he had over 100 direct reports)" without a source ([link](https://chiefexecutive.net/the-real-lessons-from-steve-jobs-career/)). Treat it as unverified.
  - **Correction for Nate:** don't cite "Jobs had 60." The defensible Apple lesson is about *functional expertise at the top and single-point accountability* (DRI, [Lashinsky, Fortune 2011](https://fortune.com/article/how-apple-works-inside-the-worlds-biggest-startup/), via summary), not span width.
- **Why neither model fits Nate** [PROPOSAL]:
  - Huang's model needs:
    - (a) reports who are senior, autonomous managers with their own viable organizations;
    - (b) a culture where writing up top-five lists is enforced;
    - (c) Huang's own exceptional bandwidth.
  - Agents satisfy (b) trivially, since they write status reports cheaply. But they fail (a): agents do not yet hold accountability or taste (research-gaps.md, "accountability gates"). Every one of Nate's "reports" therefore produces *decisions that come back to him*, which is Yegge's situation.
  - Wide span without autonomous, accountable reports is just a wide inbox.

---

## 2. Viable System Model mapping and requisite variety

### 2.1 VSM functions, briefly [SOURCED]

Source: Beer, via the cybernetic-futures wiki.

- **System 1 (operations)** has primacy, because "the purpose of a system is what it does". Each S1 unit is itself viable ([ch07](https://wiki.cybernetic-futures.org/pure-vsm/part-02-the-viable-system-model/ch07-system-one)).
- **System 2 (coordination)** has "the highly specific function of damping oscillations, and nothing else". It is a service to S1, not a command channel ([ch08](https://wiki.cybernetic-futures.org/pure-vsm/part-02-the-viable-system-model/ch08-system-two)).
- **System 3 (inside-and-now control)** runs the enterprise day to day: "with great respect to System Five, for there sits the boss, System Three in practice really runs the enterprise" ([ch11](https://wiki.cybernetic-futures.org/pure-vsm/part-02-the-viable-system-model/ch11-system-five)).
  - **System 3\*** is the sporadic audit channel that bypasses S1's own reporting (RE-DD §5).
- **System 4 (outside-and-then)** must contain a model of the whole system. Beer calls it "the weakest component of the viable system in existing management orthodoxy" ([ch10](https://wiki.cybernetic-futures.org/pure-vsm/part-02-the-viable-system-model/ch10-system-four)).
- **System 5 (identity and policy)** monitors the 3–4 balance and is "the administrator of Ashby's law in the metasystem" ([ch11](https://wiki.cybernetic-futures.org/pure-vsm/part-02-the-viable-system-model/ch11-system-five)).
- Intro paper: Espinosa et al. ([JoST DOI](https://doi.org/10.54120/jost.000004)).

### 2.2 Mapping onto the five-role model [PROPOSAL]

| VSM | Current role (roles-and-doctrine.md) | Gap |
|---|---|---|
| S5 identity/policy | **Nate** (intent, taste, values) | Should only set policy and resolve S3–S4 conflicts. It should not adjudicate operational beads. |
| S4 outside/future | **Researcher**, plus part of Nate | Beer calls S4 the weakest system in most organizations, and it is weak here too. The researcher answers *questions*; nobody owns "what is changing outside" (markets, platform policy such as the KDP rule changes in MB §4.1, model releases). |
| S3 inside/now | **Coordinator** (the COS function) | This is the right home, and it is where requisite variety matters most (below). |
| S3\* audit | **Auditor** | Already designed as sampling. Keep it off the S1 reporting path. |
| S2 anti-oscillation | **Dispatcher** (atomic leases, pacing) + T0 gates | Largely present; name it as such: S2's job is preventing workers from thrashing shared resources (file locks, conflicting edits, retry storms). It is *not* a decision role. |
| S1 operations | **Workers** (+ **Reviewer** as part of each S1 unit's quality loop) | Workers are not viable systems; they are ephemeral. That is acceptable only because S2 and S3 carry the regulation they cannot. |

### 2.3 Does the COS (System 3) need matching variety? [SOURCED → PROPOSAL]

- Ashby's law, in Beer's framing: a regulator must have at least the variety of what it regulates. That variety can be *amplified* (outward, through rules and standards) or *attenuated* (inward, through filters, summaries, exceptions). (Beer's First Axiom equates horizontal and vertical variety; ch07.)
- **Consequences for the design:**
  1. **S3 must be strong.** The coordinator faces the combined variety of all S1 streams. A weak coordinator (low tier, small context) will either rubber-stamp (variety deficit) or escalate everything to Nate (passing the variety up). Both are failure modes already listed in roles-and-doctrine.md §1. The tier of the coordinator should be the last thing cut for budget [PROPOSAL; consistent with budget-and-model-selection.md].
  2. **Attenuation must happen before Nate.** Nate has the least variety of anyone in the system in absolute terms: about 20 decisions a day (Yegge's ceiling, roughly comparable). S3 must attenuate by about two orders of magnitude [ESTIMATE].
     - **RE-DD's desire/factual split is the attenuator.** Factual gaps (indicative statements about the world) are resolvable by S3/S4 agents. Only desire gaps (optative: what Nate *wants*) need S5.
  3. **Amplification flows down as doctrine.** Each of Nate's decisions should become a standing rule (an ADR, a doctrine bead) so that one decision covers many future cases. This is how a low-variety S5 governs a high-variety S1.
- **Does this argue for fewer, stronger agents?**
  - **Yes, in the metasystem** (S3/S4/S5 support). A few strong agents with large context hold more variety than many weak ones, and coordination among them costs Graicunas cross-relationships.
  - **No, in S1.** Many thin, isolated workers are fine *if* they are decoupled (independent case in §1.1) and gated (S2 + reviewer).
  - The design rule is **"strong and few at the top, many and thin at the bottom, with hard interfaces between"** [PROPOSAL]. This matches the MAST finding (research-gaps.md §2) that multi-agent failures are mostly organizational, i.e. metasystem failures.

---

## 3. The committee problem

### 3.1 Human evidence [SOURCED]

- **Brooks** ([Mythical Man-Month ch.4](https://ptgmedia.pearsoncmg.com/images/0201835959/samplechapter/chap4.html)) argues for conceptual integrity through a single architect mind. On the architect's authority: "That is an aristocracy that needs no apology."
- **Bain RAPID** separates Recommend, Agree, Perform, Input, and *Decide*, with one D ([Bain](https://www.bain.com/insights/who-has-d-how-clear-decision-roles-enhance-organizational-performance/); via summary).
  - **RACI** has a similar single-Accountable rule as common practice. I found no authoritative primary source **[GAP]**.
- **Apple DRI** is one directly responsible individual per item (Lashinsky; via summary).
- **Scrum** forbids committee product ownership: "The Product Owner is one person, not a committee" ([Scrum Guide 2020](https://scrumguides.org/scrum-guide.html)).
- **Correction to Nate's premise:** agile *doctrine* agrees with him. The Manifesto's "self-organizing teams" ([principles](https://agilemanifesto.org/principles.html)) is about *how work gets done*, not who decides product direction. Committees arise from practice drift (MB §1.1), which is the same cargo-cult pattern.
- **Social loafing:** Latané, Williams & Harkins (1979) found individual effort drops as group size grows ([PDF](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Group_Dynamics/Latane_et_al_1979_Many_hands_make_light_the_work.pdf)). Diffuse responsibility means less ownership.

### 3.2 LLM multi-agent evidence [SOURCED]

- **Smit et al., "Should we be going MAD?"** ([arXiv 2311.17371](https://arxiv.org/abs/2311.17371)): multi-agent debate does not reliably outperform simpler self-consistency or ensembling, and it is sensitive to hyperparameters.
- **Homogeneous LLM prediction polls** ([REALM 2026](https://aclanthology.org/2026.realm-1.85.pdf)): "91.6% of 226 initially correct agents facing an incorrect peer majority moved toward that majority." That is LLM conformity, the human committee failure reproduced.
- **MAST** (research-gaps.md §2): many failures are inter-agent misalignment and verification gaps.

### 3.3 The split that matters [PROPOSAL]

| Mode | Committee risk | Use |
|---|---|---|
| **Independent aggregation**: N agents answer blind; a decider reads all of them | Low (no conformity channel) | Reviewer cross-family checks, set-based alternatives (MB §3), research triangulation |
| **Deliberation to consensus**: agents read each other and converge | **High** (conformity, loafing, no owner) | Avoid. If used, put the dissent in the packet rather than resolving it |
| **Single decider with inputs (RAPID/DRI)** | Lowest | **Default for every bead:** one owner field; inputs are listed; the decider is named |

**Rule:** "many may advise, one decides, and disagreement is surfaced, not averaged." Conflict beads (escalation-and-adr.md) already implement "surfaced"; add a mandatory `decider:` field on every bead [PROPOSAL].

---

## 4. Stopping points and reversibility

- **Parnas 1972** ([PDF](https://www.cs.colostate.edu/~france/CS314/Readings/Parnas-decomposition.pdf)): decomposition "begins with a list of difficult design decisions or design decisions which are likely to change. Each module is then designed to hide such a decision from the others." [SOURCED]
  - **A module boundary is a stopping point:** decisions behind it can change without disturbing anything outside.
  - Organizationally, a layer of hierarchy can play the same role, absorbing change so that it doesn't propagate up.
- **Scrum Definition of Done:** "a formal description of the state of the Increment when it meets the quality measures required for the product"; "The moment a Product Backlog item meets the Definition of Done, an Increment is born" ([Scrum Guide](https://scrumguides.org/scrum-guide.html)) [SOURCED].
  - DoD is a codified stopping point *without* a management layer. Agile has stopping points; it just puts them in artifacts, not in people.
- **MB §3 gates:** NASA KDPs, ICSM anchor points, and the andon fixed-position stop.
- **Synthesis** [PROPOSAL]: Nate's "hierarchy provides stopping points" is right in function, but the mechanism is **interfaces + gates + codified decisions**, not layers per se. The layers matter because each one is a place where:
  - (a) a decision is **codified** (ADR, doctrine bead, DoD);
  - (b) **variety is attenuated** (§2.3);
  - (c) **reversibility is checked** before crossing (MB gates).

  A layer that does none of these three is pure overhead, which is what agile critics were reacting to. *The category error runs both ways:* anti-hierarchy agile rejected (a)–(c) along with the overhead, and pro-hierarchy advocates sometimes defend the overhead along with (a)–(c).

---

## 5. Design proposal: a solo human with swarms [PROPOSAL]

### 5.1 Structure

```
              NATE  (S5 + desire-gap owner; ≤5 standing channels)
               │  digest ≤15/day; gate packets; andon alarms
      ┌────────┼───────────────┬──────────────┐
  COORDINATOR  RESEARCHER/S4   AUDITOR (S3*)  [optional 5th: PUBLISHER-GATE
  (S3, T3)     (outside-&-then; (sampling,     agent preparing MB evidence packets]
     │          watches platform  reports to
     │          + model changes)  Nate directly)
  DISPATCHER (S2: locks, de-dup, anti-thrash; no decisions)
     │
  WORKERS (S1: many, thin, isolated, per-bead DRI) ──► REVIEWER (blind, cross-family)
```

### 5.2 Rules

1. **Nate's span: at most 5 standing channels** (coordinator, researcher, auditor, the gate queue, and the andon) [ESTIMATE, from Graicunas' "probably four" to five for interlocking work].
   - Nate never talks to workers.
   - Huang-style breadth comes from *reading* sampled reports (S3\*), not from managing them.
2. **Coordinator span:** unbounded for *isolated* workers (the independent-case math), but **at most about 5–7 concurrently interlocking work streams** (epics with shared files or shared decisions) [ESTIMATE]. Above that, spawn a sub-coordinator. That is a recursive viable system, which is Beer's prescription.
3. **Gap routing (RE-DD):**
   - *Desire* gaps (optative: what Nate wants) go to Nate.
   - *Factual* gaps (indicative: what's true) go to the researcher or coordinator, and never to Nate.
   - This is the main variety attenuator.
4. **Every decision becomes a stopping point:**
   - Nate's answer is codified into an ADR or doctrine bead (amplifier).
   - Worker output stops at the bead's DoD.
   - Irreversible actions stop at MB gates (irreversibility ≥ 4).
5. **3\* sampling:** the auditor samples about 5% of auto-decided beads and every gate-approved action weekly, reporting to Nate *directly*, bypassing the coordinator [ESTIMATE rate; mechanism from RE-DD §5]. This gives Nate Huang-style "reach down layers" without 1:1s.
6. **No committees:**
   - one `decider:` per bead;
   - reviewers are blind and independent;
   - dissent is attached, not averaged (§3.3).
7. **Andon/algedonic channel:** any agent can raise a stop-the-line signal that goes straight to Nate, bypassing S3. This is Beer's algedonic signal. The ch12 page could not be retrieved, so the concept is from general VSM literature **[GAP: primary wording]**. It is rate-limited to prevent alarm fatigue (Bainbridge, MB §4.2).
8. **Explicit S4:** the researcher gets a standing "outside-and-then" brief (platform policy, model capability, market), with a weekly S3–S4 tension report that Nate arbitrates as S5.

### 5.3 Assessment against the five-role model

| Role | Verdict |
|---|---|
| Coordinator | **Keep.** It is S3. Add a span limit on interlocking streams and a sub-coordinator spawn rule. Highest model tier. |
| Researcher | **Extend** to the S4 function: it currently only answers questions; it should also watch the environment. |
| Dispatcher | **Mostly S2 already.** Atomic leases ("one writer per surface") and pacing caps are textbook anti-oscillation. Its stall decisions (nudge/reassign/escalate, roles-and-doctrine.md §3) are S3-ish; keep them as mechanical rules and route anything with content judgment to the coordinator. |
| Reviewer | **Keep.** It belongs inside the S1 quality loop. It should be blind and cross-family to avoid the conformity results in §3.2. |
| Auditor | **Keep, and rewire** to report to Nate directly. A 3\* channel that passes through S3 is attenuated by the thing it audits. |
| Missing | (a) an explicit **algedonic/andon** channel; (b) an explicit **gate-packet** function (MB §4.2); (c) a **`decider:`** field. |

**Overall:** the proposal *extends* the five-role model rather than replacing it. Its main changes are adding a span limit (on interlock, not headcount), rewiring the audit line, and making S2 and S4 explicit.

### 5.4 Steelman against the thesis [SOURCED → PROPOSAL]

- **Flat structures that work:**
  - Valve's "flatland" handbook ([PDF](https://cdn.steamstatic.com/apps/valve/Valve_NewEmployeeHandbook.pdf)).
  - **Lee 2022: weak counter-evidence, not a clean result** [SOURCED]. Lee ("Myth of the flat start-up," *Strategic Management Journal* 2022; read here in its dissertation form: Saerom Lee, *Organizing for Entrepreneurship*, U. Michigan 2021, ch. 2: [PDF](https://backend.production.deepblue-documents.lib.umich.edu/server/api/core/bitstreams/acafd1fa-cc61-4762-bcce-7ea2792b624c/content); published abstract: [Wiley](https://sms.onlinelibrary.wiley.com/doi/abs/10.1002/smj.3333), which blocks my fetchers, so I could not re-read it).
    - **Sample and measures:** 6,234 video-game start-ups. Hierarchy is the number of levels derived from *job titles* in MobyGames. "Creative success" is the *average critic review rating* (0–100) from GameRankings; commercial success is estimated units sold (VGChartz). Lee argues the rating "to a large extent, reflects its novelty" because words like "novel" and "unique" appear more often in high-rated reviews.
    - **Lee's own admission:** critics review the published game, so ratings "could reflect the game's overall quality in terms of both its novelty and its execution." Lee suggests a cleaner novelty measure (critics reviewing only the game's description) as future work.
    - **Result:** one extra level goes with "only a small decrease in creative success: that is, 0.07 standard-deviation decrease in average review rating" against "a 10% increase in global sales units." Lee's conclusion is that hierarchy helps commercial success and survival "albeit at a potentially marginal cost of creative success."
    - **Other limits Lee states or implies:** a single industry; hierarchy measured once, at first release; job titles are an imperfect proxy for the org chart; sales are third-party estimates. The effects are statistically significant for small and medium start-ups only, and for large ones the trade-off "seems to flip," with an extra level conducive to creative success.
    - **How to use it:** it does *not* show that hierarchy costs novelty. The most it shows is a small, confounded penalty in review scores for a young studio's first game. It is weak evidence *against* Nate's thesis. On the execution side the same work supports the thesis: the dissertation abstract says flatter structures can improve ideation but risk "haphazard execution and commercial failure," and Lee notes most flat start-up experiments "failed" and drifted into "aimless exploration and dysfunctional conflicts." **Do not cite Lee as proof that hierarchy hurts creativity.**
  - So for **ideation-phase work** (new book concepts, titles, covers), a flat swarm of independent explorers with no layers may beat a hierarchy, *provided* the output goes through a single decider at the commit point. This fits MB's "iterate freely, commit deliberately."
- **Wide spans that work:** Huang (above) and coordinator-archetype spans of 15+ for standardized work (McKinsey). Agents doing standardized, decoupled tasks (formatting, metadata, preflight) fit the coordinator archetype. Do not impose 5–7 there.
- **Hierarchy's documented costs:** Holacracy research (Bernstein et al., [HBR 2016](https://hbr.org/2016/07/beyond-the-holacracy-hype)) finds selective self-management works and hybrids suit reliability-critical functions. Google's 2002 manager-removal experiment was reversed, and Project Oxygen later found managers matter ([HBR 2013](https://hbr.org/2013/12/how-google-sold-its-engineers-on-management); via summary).
  - Net: the evidence supports **hybrid** structures (flat for exploration, hierarchical gates for commitment), not hierarchy everywhere.
- **The strongest counter to Nate:**
  - Shan & Zhu show AI *does* flatten firms, modestly, and mostly at the top.
  - Nate's own position *is* the top, so the prediction for him is a **somewhat wider span over time** as verification gets cheaper (Xu's contraction-then-expansion).
  - The design should therefore treat the ≤5 channel limit as a starting point, revisited when 3\* audit error rates fall [PROPOSAL].

---

## 6. Gaps

1. **Jobs's direct-report count:** no reliable source; the "60" figure is unsupported **[GAP]**.
2. **Huang's T5T volume (~100/day):** search summaries only **[GAP]**.
3. **Exact Urwick wording ("five, or at the most, six … whose work interlocks"):** seen only in summaries; paraphrased **[GAP]**.
4. **RACI primary source:** none found **[GAP]**.
5. **VSM algedonic chapter:** not retrieved **[GAP]**.
6. **Agent span-of-control research:** no empirical study of how many concurrent agent streams one human can supervise at a given error rate. The nearest are Xu's model and the Microsoft framing **[GAP]**. This is the single most important missing number for this design.
7. **McKinsey archetypes (page now read: five archetypes, spans "from three to five to more than 15"), Rajan & Wulf, Dell'Acqua, Garicano, Google 2002:** summaries/abstracts, not full texts **[GAP]**. Lee 2022 was re-read in dissertation form (§5.4); the published abstract could not be loaded.
8. **"Attention is the one resource that doesn't scale":** not found as Yegge's wording; paraphrase only.
9. **Link check, 2026-12-04:** all URLs above load via curl or WebFetch, except the Wiley SMJ abstract for Lee 2022, which bot-blocks both (403 / timeout). The Pixar sections have their own link check (§13).

---

# Part II: Pixar and *Creativity, Inc.* (added 2026-12-04, ET)

*Why this is here:* Pixar is the best-documented case of a creative organization that combines a strong creative center, a peer-review body with no authority, and an explicit split between communication structure and organizational structure. It bears directly on Nate's thesis (hierarchy good, committees the failure mode) and on the reviewer, auditor and coordinator roles.

**Tags:** [SOURCED], [PROPOSAL], [ESTIMATE], [GAP] as before. Quotation marks mean wording copied from a source I read.

## 7. What Pixar actually did

### 7.0 Sources, and how far to trust them [SOURCED / GAP]

- **Primary, by the leader himself:**
  - Ed Catmull, "How Pixar Fosters Collective Creativity," *Harvard Business Review*, Sept 2008 ([hbr.org page](https://hbr.org/2008/09/how-pixar-fosters-collective-creativity), summary only; I read the full reprint via [this mirror](https://stem.elearning.unipd.it/pluginfile.php/197858/mod_folder/content/0/Catmull%20%282008%29%20how%20Pixar%20fosters%20collective%20creativity.pdf)).
  - Catmull with Amy Wallace, *Creativity, Inc.* (Random House, 2014; [Wikipedia entry](https://en.wikipedia.org/wiki/Creativity,_Inc.)). I checked every book quotation below against a full text of the book on the box, and cite chapters. That full-text PDF looks like an unlicensed copy, so I do not link it. Public excerpts that carry some of the same passages: [Forbes/Boynton on the Fast Company excerpt](https://www.forbes.com/sites/andyboynton/2014/03/17/pixar-chief-protect-your-ugly-babies-your-unsightly-ideas/), [reader highlights of chs. 5 and 7](https://arafatm.com/mba/creativity-inc), [reading notes](http://muratbuffalo.blogspot.com/2019/05/book-notes-creativity-inc-overcoming.html).
- **Press:** Variety, Wired, The Hollywood Reporter, Puck, Kidscreen and others, linked where used.
- **Reliability warning:** the Braintrust, postmortem and Notes Day accounts are the leader's own, written after success, with no outside measurement. I found **no peer-reviewed study** that evaluates the Braintrust. The nearest scholarly item is a 2014 commentary by Holliday in *In Media Res*, which I did not read **[GAP]**. Everything below describes what Pixar *said and did*, not proof that it caused Pixar's results.

### 7.1 The Braintrust [SOURCED]

- **Composition and trigger (2008):** John Lasseter plus eight directors. "When a director and producer feel in need of assistance, they convene the group … and show the current version of the work in progress. This is followed by a lively two-hour give-and-take discussion." It is convened *by the film's leaders when they want it*, so it works as a pull, not a mandated audit (HBR 2008). By 2014 the book describes it as meeting "every few months or so to assess each movie we're making" (ch. 5).
- **The authority rule:** "After a session, it's up to the director of the movie and his or her team to decide what to do with the advice; there are no mandatory notes, and the brain trust has no authority. This dynamic is crucial. It liberates the trust members, so they can give their unvarnished expert opinions, and it liberates the director to seek help and fully consider the advice." (HBR 2008)
- **Export failure:** "When we tried to export the brain trust model to our technical area, we found at first that it didn't work. Eventually, I realized why: We had given these other review groups some authority." Once Catmull said, "This is purely peers giving feedback to each other," "the dynamic changed, and the effectiveness of the review sessions dramatically improved" (HBR 2008). This is Pixar's own natural experiment that *authority poisons candor*.
- **Two differences from other feedback (ch. 5):** (1) members are storytellers who have "been through the process themselves"; (2) "the Braintrust has no authority." Notes are meant "to bring the true causes of problems to the surface—not to demand a specific remedy," and Catmull says the group should not solve the director's problem because the director's own solution is likely better. Catmull's analogy: a patient with knee pain that really comes from fallen arches.
- **What a "good note" is (ch. 5):** it "says what is wrong, what is missing, what isn't clear, what makes no sense"; is "offered at a timely moment, not too late to fix the problem"; "doesn't make demands; it doesn't even have to include a proposed fix"; and is specific.
- **"You are not your idea":** "you must remove power dynamics from the equation—you must enable yourself … to focus on the problem, not the person" (ch. 5).
- **Origin:** a crisis during Toy Story and the special relationship that developed among John Lasseter, Andrew Stanton, Lee Unkrich and Joe Ranft, who had "remarkable and complementary skills" and could have "very intense and heated discussions" because "the passion was about the story and wasn't personal" (HBR 2008).
- **Steve Jobs stayed out by agreement:** "That is part of the reason why Steve Jobs didn't come to Braintrust meetings at Pixar—a mutually agreed prohibition, based on my belief that his bigger-than-life presence would make it harder to be candid." Catmull then adds: "That's how much candor matters at Pixar: It overrides hierarchy." (ch. 5)

**Critical point: "no authority" describes the *forum*. Authority exists elsewhere.** [SOURCED → PROPOSAL]
- HBR 2008: "creative vision … comes from one or two people and not from either corporate executives or a development department"; Pixar is "filmmaker led," with two leaders, director and producer.
- Directors must convince "John and our other senior filmmakers" that an idea can be a great film (HBR 2008), so greenlighting sits with the studio's creative leadership.
- That leadership can and does replace directors. "Two of those—Cars 2 and Monsters University—were solved by replacing the films' original directors. Another, a film we spent three years developing, proved so confounding that we shut it down altogether" (ch. 6). If advice does not suffice, leadership will "add reinforcements" such as "a writer or codirector" (HBR 2008).
- Brave's director Brenda Chapman was replaced by Mark Andrews, and Bob Peterson was taken off *Dinosaur* when he "couldn't crack its third act" ([THR](https://www.hollywoodreporter.com/movies/movie-news/pixar-disney-animation-john-lasseters-661752/)). Puck's 2023 piece lists replacing directors "like Brenda Chapman (Brave) or Bob Peterson (Good Dinosaur)" among the Pixar tenets ([Puck](https://puck.news/hollywood/2023/6/the-troubling-pixar-paradox)).
- So the real structure has **three layers**: advisory peers with no authority, a single (or paired) owner who decides, and a leadership layer with greenlight and replacement power. That is a hierarchy with an advice layer attached, not a flat committee.

### 7.2 "Early on, all of our movies suck," ugly babies, and the Beast [SOURCED]

- "early on, all of our movies suck. That's a blunt assessment, I know … Pixar films are not good at first, and our job is to make them so—to go, as I say, 'from suck to not-suck.'" (ch. 5; also in the [Forbes excerpt](https://www.forbes.com/sites/andyboynton/2014/03/17/pixar-chief-protect-your-ugly-babies-your-unsightly-ideas/)).
- **Ugly baby** (ch. 7): "Originality is fragile. And, in its first moments, it's often far from pretty." Early mock-ups are "ugly babies … awkward and unformed, vulnerable and incomplete." The common error is "to hold the new to standards only the mature can meet." "Our job is to protect the new."
- **The Beast** is anything that needs a continuous feed: deadlines, revenue, marketing, distribution. "every company needs its Beast. The Beast's hunger translates into deadlines and urgency. That's a good thing, as long as the Beast is kept in its place." Catmull's warning: "The needs of the Beast seem to trump the needs of the Baby every time" (ch. 7). On cost: "Making the process better, easier, and cheaper is an important aspiration … but it is not the goal. Making something great is the goal."
- **Limits to the metaphor (Catmull's own):**
  - Protection is not automatically good: "production tries to protect processes that are comfortable and familiar but that don't make sense" (ch. 7).
  - "Of course you can't protect the baby forever. At some point, it has to grow up and change into something" (Fast Company excerpt, as quoted by Forbes).
  - Protection is not isolation: allowing someone to "polish a brick" alone "isn't protection" (ch. 7). Pixar protects by "populating story meetings with idea protectors."
  - The "idea protectors" and "paper killers" came from Catmull's SIGGRAPH paper committee: reviewers who looked for the new thing to promote versus reviewers who looked for flaws to show their standards. Negative feedback "is far less brave than endorsing something unproven" (ch. 7).
- **Incubation:** after Toy Story 2, the development department was told to assemble small teams to help directors refine their own ideas. "During this incubation stage, you can't judge teams by the material they're producing because it's so rough … But you can assess whether the teams' social dynamics are healthy and whether the teams are solving problems and making progress." (HBR 2008)
- **Dailies:** unfinished work shown to the whole animation crew. "Although the director makes decisions, everyone is encouraged to comment." Benefits Catmull lists: people get "over the embarrassment of showing work still in progress," so "they become more creative"; leads can brief everyone at once; people inspire each other; and "there are no surprises at the end: When you're done, you're done." Showing early also avoids the habit of polishing before showing, which "increases the possibility that their finished version won't be what the director wants." (HBR 2008) Pixar also staggers who attends viewings "to ensure that there are always fresh eyes" and invites emailed notes.
- **One quality bar:** after Toy Story 2 (a sequel Disney first wanted as a lower-tier release), "There has to be one quality bar for every film we produce." The fix cost "inhumane hours" and repetitive stress injuries, and Catmull says so (HBR 2008).

### 7.3 Postmortems [SOURCED]

- The first was in 1998 after *A Bug's Life*, run with "a fifteen-minute limit" enforced by a rooster-shaped kitchen timer; "no one was defensive." Quality varied afterward: "some were profound" while others were weak (ch. 10).
- HBR 2008 describes what Catmull changed:
  - Vary the format ("if you repeat the same format, you tend to find the same lessons").
  - Ask each group for "the top five things they would do again and the top five things they wouldn't do," whose balance "helps make it a safer environment."
  - "employ lots of data": rates at which things happen, "how often something has to be reworked, whether a piece of work was completely finished or not when it was sent to another department." "Data can show things in a neutral way."
  - His warning: "Left to their own devices, people will game the system to avoid confronting the unpleasant."
  - "Strong leadership is also essential—to make sure people don't pay lip service to the values, tune out the communications, game the processes, and automatically discount newcomers' observations."

### 7.4 Fear, failure, and the production-line cord [SOURCED]

- Starting Points list at the end of the book (a compressed version of ch. 6):
  - "it is not the manager's job to prevent risks. It is the manager's job to make it safe to take them."
  - "Failure isn't a necessary evil. In fact, it isn't evil at all. It is a necessary consequence of doing something new."
  - "Trust doesn't mean that you trust that someone won't screw up—it means you trust them even when they do screw up."
  - "The people ultimately responsible for implementing a plan must be empowered to make decisions when things go wrong, even before getting approval. Finding and fixing problems is everybody's job. Anyone should be able to stop the production line."
- **Fear and culture (ch. 6):** "In a fear-based, failure-averse culture, people will consciously or unconsciously avoid risk … Their work will be derivative, not innovative." Leaders make it safe by talking about their own mistakes. Catmull's stated mechanism is shame learned in school (ch. 6).
- **Deming and Toyota (ch. 3):** Catmull cites the cord anyone could pull to stop the line. "While Toyota was a hierarchical organization, to be sure, it was guided by a democratic central tenet: You don't have to ask permission to take responsibility." He also notes Toyota's later failure to acknowledge brake problems: "Whatever these forces are that make people do dumb things, they are powerful, they are often invisible, and they lurk even in the best of environments."
- **Failure cushion (ch. 3, ch. 9):** Steve Jobs's argument for the 1995 IPO was that Pixar would eventually make a film that failed and needed capital to survive it. Catmull: "The underlying logic of his reasoning shook me: We were going to screw up, it was inevitable. And we didn't know when or how." That led to his "Hidden" doctrine: "making room in my head for the certainty that, like it or not, some problems will always be hidden from me has made me a better manager" (ch. 9).
- **Bounded:** the "stop the line" line is aspirational wording. I did not find a documented Pixar case where a junior employee halted a production this way **[GAP]**.

### 7.5 The Hidden, and Notes Day (2013) [SOURCED]

- **Hidden problems (ch. 3):** after Toy Story, Catmull found staff were not telling him what bothered them "for fear of being labeled complainers." He learned that "Being on the lookout for problems … was not the same as seeing problems." So he held open-ended conversations in people's offices instead of asking for complaint lists.
- **Notes Day (ch. 13):**
  - *Why:* a January 2013 off-site of about 35 leaders named three problems: production costs rising, outside economic pressure, and the culture principle "good ideas can come from anywhere" faltering because "too many of our people … were self-censoring." Pixar had grown from 45 people to about 1,200.
  - *Goal:* a clear target, a 10% cost cut framed around 18,500 person-weeks per film, explicitly not "a call for working faster or doing more overtime."
  - *Mechanics:* an electronic suggestion box produced about 4,000 emails and 1,000 ideas, distilled to 293 topics, then, by senior managers, to 120, and finally 106 topics in 171 sessions with 138 facilitators across 66 spaces on March 11, 2013. 1,059 people had signed up. Executives, directors and producers were deliberately kept out of the sessions. They reserved topics for themselves, including "creative oversight (Are Braintrust sessions as useful as they were ten years ago?)".
  - *Leader modelling:* Lasseter told the company that staff notes about him ran to "two-and-a-half pages," including that he carried emotion from one meeting into the next.
  - *Outcomes Catmull reports:* "four good ideas" implemented, five more committed, about a dozen earmarked; the "biggest payoff" was that "we made it safer for people to say what they thought." He also says: "Notes Day didn't solve anything all by itself."
  - *Why it worked, in his view:* a clear focused goal; championed at the top; led from within.
- **My reading** [PROPOSAL / caveat]: Notes Day was a *managed* candor event. The agenda was curated by hierarchy (manager-winnowed topics, execs excluded, idea advocates pitched to the top three leaders). Its measurable output was modest and self-reported. Its best-evidenced function is as a **sensing channel the leaders did not control**, in Beer's sense an algedonic mass channel (§8.4), run against a stated budget limit.

### 7.6 Communication structure ≠ organizational structure, and Catmull's own path from flat to hierarchical [SOURCED]

- **The principle:** "Everyone must have the freedom to communicate with anyone. This means recognizing that the decision-making hierarchy and communication structure in organizations are two different things. Members of any department should be able to approach anyone in another department to solve problems without having to go through 'proper' channels. It also means that managers need to learn that they don't always have to be the first to know about something going on in their realm, and it's OK to walk into a meeting and be surprised." (HBR 2008)
- **The origin (ch. 3):** during Toy Story, production leaders, under pressure, required everything to flow through managers. Catmull calls it "well-intentioned micromanaging" and says: "Because making a movie involves hundreds of people, a chain of command is essential. But in this case, we had made the mistake of confusing the communication structure with the organizational structure." The fix let "anyone … talk to anyone else, at any level, at any time, without fear of reprimand."
- **Catmull on flatness (ch. 2):** at NYIT he built a flat structure "giving my colleagues a lot of running room and little oversight." The result: "our team there behaved a lot like a collection of grad students—independent thinkers with individual projects—rather than a team with a common goal. A research lab is not a university, and the structure didn't scale well." At Lucasfilm he hired managers: "I knew I had to put some sort of hierarchy in place, but I also worried that hierarchy would lead to problems. So I edged in slowly, feeling suspicious of it at first, yet knowing that some part of it was necessary."
- **This is Nate's thesis as autobiography, with one refinement:** hierarchy of *decision rights and accountability*, flat *information flow*. Note that the same author uses "director- and producer-led meritocracy, which recognizes that talent is not spread equally" and "chain of command is essential" in one breath with "anyone should be able to talk to anyone."

### 7.7 The Steve Jobs relationship [SOURCED]

- Jobs bought the computer division from Lucasfilm in 1986 ([Wikipedia](https://en.wikipedia.org/wiki/Creativity,_Inc.)). In the book that Catmull writes: "Pixar could not have survived without Steve, but more than once in those years, I wasn't sure if we'd survive with him" (ch. 3). Jobs could be "brilliant and inspirational" and also "dismissive, condescending, threatening, even bullying," with "so little empathy." Once, "in a fit of pique, he called me to say that he refused to make payroll," and relented only after Catmull "read him the riot act."
- **How Catmull worked with him:** Jobs's own stated conflict method was to keep explaining "why he was right until I understood." Catmull turned it around: state the case, wait a week, return, repeat until Jobs yielded, Catmull conceded, or the debate was inconclusive, in which case "I'd just go ahead and do what I had proposed in the first place." "Each outcome was equally likely, but when this third option occurred, Steve never questioned me. For all his insistence, he respected passion."
- **Where Jobs did decide:** he took "the reins" in the Katzenberg negotiation and refused to sell Pixar's technology. "When the stakes were highest, Steve could go to what seemed another level of play." He pushed the 1995 IPO against Catmull and Lasseter's advice.
- **Where Jobs stayed out:** the Braintrust (§7.1) by a 1993 agreement. "At Apple, he had the reputation for being deeply involved in the most minute detail of every product, but at Pixar, he didn't believe that his instincts were better than the people here, so he stayed out."
- **He designed the building** to maximize "inadvertent encounters": one atrium holding the cafeteria, meeting rooms, bathrooms and mailboxes (HBR 2008).
- **Read-across:** a very strong center who held capital, deal and structural decisions *and agreed to be excluded from the creative quality loop*. That is a deliberate decision-rights boundary, not abdication.

### 7.8 Disney Animation: the turnaround, and Disney's Story Trust versus Pixar's Braintrust [SOURCED]

- **Before:** per Lasseter in [Variety](https://variety.com/2016/film/features/disney-pixar-acquisition-bob-iger-john-lasseter-1201923719/): "What developed in that second heyday of animation under [Jeffrey] Katzenberg was an executive-led studio." Executives gave notes the directors were "obligated to incorporate." "No longer were they focused on trying to make the best movie. They were negotiating notes." Don Hall (director, *Big Hero 6*) called it "a broken system" ([Wired](https://www.wired.com/2014/10/big-hero-6/)). This is the *committee-with-authority* failure mode in the wild.
- **An oversight group (ch. 10):** previous management had an oversight group whose "sole mandate was to ensure that budget and scheduling goals were met" and which "pored over all of the production reports on all of the films." Production staff said it "nitpicked every decision—even the tiniest decision—to death," and "The oversight group was at war with the production group." Catmull and Lasseter "simply eliminated the oversight group." The limits (overall budget and deadline) stayed; only the continuous second-guessing went: "Within that, they needed all the flexibility they could get."
- **Importing the Braintrust (ch. 12):** a Disney under-the-radar group already called itself the Story Trust, but "the lack of management understanding" kept it from becoming a coherent forum. Pixar's people flew a dozen Disney directors up to watch a Braintrust session (observe only), then watched a Disney session in silence.
- **The anchoring incident (ch. 12):** at a fall 2006 Story Trust meeting on *American Dog*, Lasseter opened with the things he liked and invited the Disney people to take the lead on the problems. "Throughout the meeting the comments stayed at a superficial level, remaining strangely upbeat." A director later confided "many people in the room had major reservations about the film but didn't say what they thought because John had kicked things off so positively. Taking their cues from him, they didn't want to go against what they thought he liked." Catmull and Lasseter met the directors that night and warned that "if they ever resorted to that kind of thinking again, we'd be finished as a studio." Director Byron Howard: "everyone was so afraid of hurting someone's feelings that they held back." Catmull: without "vigilant coaching," "our progress could have easily stalled."
- **Also done at Disney:** the studio dropped employment contracts, on the reasoning that one-sided contracts killed day-to-day feedback; kept Pixar and Disney Animation separate; and refused to lend Pixar staff to rescue *Bolt* (originally *American Dog*): "When they finished the movie, it was theirs" (Variety, quoting Catmull). Catmull to Wired: trust "took two years to fully understand."
- **Results (press):** Wired: *Tangled* (2010) did "better worldwide than Bolt and Princess combined"; *Wreck-It Ralph* "showed that Tangled was no fluke." Frozen's Elsa was reworked in the Story Trust after an evil early version (Wired snippet; the page text was truncated, so I rely on the Wired description only for the fact that the Story Trust pushed back).
- **Pixar's version versus Disney's:**
  - *Pixar:* "movies are typically directed by one person, nearly always one of the original 'brain trust'"; Disney "tends to produce two-director projects" ("It's just a different heritage," Catmull, in Variety). Lasseter told Variety the Braintrust philosophy was "the only thing imported."
  - *Tone:* one THR insider said Disney's Story Trust meetings are "considerably more polite … People are more concerned about ruffling feathers and hurting feelings" ([THR](https://www.hollywoodreporter.com/movies/movie-news/pixar-disney-animation-john-lasseters-661752/); I could not date the piece from my fetch, and it is one anonymous source).
  - *Reading:* the imported practice worked when paired with the actual changes (elimination of the oversight group, director ownership, no contracts), and it nearly failed on an anchoring effect created by the very person who set the tone at Pixar.

### 7.9 Later critiques: succession, dips, and whether it scaled [SOURCED unless tagged]

**Timeline**
- **Nov 21, 2017:** Lasseter takes a leave of absence, acknowledging "missteps" and "an unwanted hug or any other gesture they felt crossed the line," in a memo published by [THR](https://www.hollywoodreporter.com/news/general-news/john-lasseter-taking-leave-absence-pixar-missteps-1057113/). His memo calls the creative culture "built on trust and respect" and "fragile if any members of the team don't feel valued."
- **June 2018:** he steps down; Pete Docter and Jennifer Lee become chief creative officers of Pixar and Disney Animation; Lasseter consults through Dec 31. **Oct 2018:** Catmull announces retirement at year end, advisory through July 2019 ([Kidscreen](https://kidscreen.com/2018/10/24/disneypixar-president-ed-catmull-to-retire/)).
- **Puck, June 2023** ([Belloni](https://puck.news/hollywood/2023/6/the-troubling-pixar-paradox)): the 15-feature run (Toy Story through Inside Out) ended with *The Good Dinosaur* ($334M); *Onward* and *Lightyear* flopped; *Soul*, *Luca* and *Turning Red* went to Disney+. Insiders cited "increased oversight and, according to some, interference from Disney, especially after the Lightyear disaster," budget scrutiny, defections (Unkrich and others), and Pixar's first layoff in a decade (75). On succession: Docter "doesn't have that juice" that "Lasseter and Catmull likely would have had" to resist Disney, and he took the job with "a little bit of dread" (the dread quote is from his 2021 THR interview, as reported by Puck). Puck's two competing explanations: a creative slump, or "original animation is now a smaller business … that can't necessarily support the unique culture and $200 million budgets."
- **Box office** (budget figures from The Numbers, which are estimates):

| Film | Year | Worldwide gross | Budget | Source |
|---|---|---|---|---|
| Lightyear | 2022 | $226.4M | $200M | [The Numbers](https://www.the-numbers.com/movie/Lightyear-%282022%29) |
| Elemental | 2023 | about $496M | $200M | THR (the "nearly $500 million" wording); exact figure from a search summary |
| Inside Out 2 | 2024 | $1.699B | $200M | [The Numbers](https://www.the-numbers.com/movie/Inside-Out-2-%282024%29) |
| Elio | 2025 | $154.3M | $150M | [The Numbers](https://www.the-numbers.com/movie/Elio-%282025%29) |
| Hoppers | 2026 | $389.7M | $150M | [The Numbers](https://www.the-numbers.com/movie/Hoppers-%282026%29) |
| Toy Story 5 | 2026 | $1.150B | $250M | [The Numbers](https://www.the-numbers.com/movie/Toy-Story-5-%282026%29) (directed by Andrew Stanton) |

- **May 21, 2024:** Pixar lays off about 14% (about 175 of about 1,300), "the biggest restructuring in Pixar's history," as it drops streaming series for features ([THR](https://www.hollywoodreporter.com/business/business-news/pixar-layoffs-hit-storied-animation-studio-1235904847/); [Verge](https://www.theverge.com/2024/5/21/24161650/pixar-layoffs-disney-cost-cutting)). Docter (Time interview, June 2024): "So far Pixar has built a business around pretty large budgets. It allows us to make a lot of mistakes and take risks, and if it doesn't work, we can still go back and fix it" ([Time interview](https://time.com/6986308/inside-out-2-peter-docter-interview/); the page carries a sponsored-content banner but includes the interview text). Pixar also leans harder on sequels.
- **Elio (2025):** the original director Adrian Molina left in 2024 and Domee Shi and Madeline Sharafian took over as co-directors ([TheWrap](https://www.thewrap.com/elio-pixar-new-directors-story-cast-changes-pete-docter/); [Cartoon Brew](https://www.cartoonbrew.com/feature-film/adrian-molina-no-longer-directing-pixars-elio-madeline-sharafian-and-domee-shi-take-over-242393.html)). This is the leadership-replacement lever from §7.1 operating again, now with a smaller box office.
- **A film-journal critique** ([Bright Lights, 2022](https://brightlightsfilm.com/after-lasseter-how-pixar-was-transformed-through-disney-covid-and-management-shakeup/)) argues Disney's franchise and streaming strategy, not only Lasseter's exit, reshaped Pixar. It also describes the Braintrust as "a group of aging white men that held creative control," which conflicts with the "no authority" wording and is an opinion piece; I mark its specifics as unverified.

**Did the Braintrust scale or decay?** [mostly GAP]
- **Mixed signals, heavily confounded:** pandemic streaming decisions (Disney+), a Disney-wide cost reset, a theatrical market that shrank for original animation (Puck), and a sequel-heavy slate all move box office independently of any review process. Yet the best two results of the period, *Inside Out 2* and *Toy Story 5*, are sequels, and the original 2025–26 films returned lower multiples of budget (Elio 1.0×, Hoppers 2.6×, against 4.6× and 8.5× for the two sequels). That fits Puck's market explanation as well as any process explanation.
- **Evidence the Braintrust itself continued:** search summaries indicate Stanton described using it on *Toy Story 5* (Indiewire interview, not read **[GAP]**).
- **Evidence for decay worry from inside:** Catmull's own 2013 question, "Are Braintrust sessions as useful as they were ten years ago?", and his warning that streamlining can supplant the goal ("streamlining the process or increasing production supplants the ultimate goal," as quoted by Puck from the book).
- **What the record does support:** the *protective* parts of the model (budget freedom, a creative leader with enough weight to resist the parent, directors insulated from executive notes) depend on a strong center and a protective owner. After the center changed, the parent's oversight rose (Puck). That is the hierarchy side of the thesis, not the committee side.

---

## 8. Mapping Pixar onto Nate's system

### 8.1 Is the Braintrust a committee? [PROPOSAL, built on §3.3]

| Committee property | Braintrust | What it implies |
|---|---|---|
| Decision rights | None. "No mandatory notes." | Not a committee in the decision sense. |
| Owner | Director plus producer: two named leaders. Variety: Disney often uses two directors. | Pixar's owner is a *pair*, not one person. Brooks's single architect and Scrum's single Product Owner are cleaner; the pair is a division of labor (creative versus operating limits), not a split vote. |
| Convening | Pulled by the owner when needed (HBR) | A reviewer panel should be callable by the worker or coordinator, not a standing approver. |
| Composition | Peers who have done the job | Reviewers need real domain depth. |
| Process | Open, live deliberation | **Not independent aggregation.** Conformity risk is real: American Dog (§7.8) is a human version of the 91.6% result in §3.2. |
| Leader behaviour | Lasseter "sets the tone" | A senior voice speaking first anchored the room in a low-trust setting. |
| Escalation | Leadership can replace directors | The no-authority forum sits under an authority structure. |

- **Answer:** the Braintrust is **not a committee in the sense Nate means** (shared decision rights, diffuse accountability). It is "many advise, one decides, disagreement surfaced" (§3.3) with the extra feature that the advice is *non-binding by design* and *sits under* a leadership layer. But it **is** a deliberating group, and its safety depends on norms (trust, and "The film itself—not the filmmaker—is under the microscope") that, per Disney's experience, take about two years to build and can fail when an authority figure anchors it.
- **Agent translation (also see §8.3):** the independent-first protocol in §3.3 is *stricter* than Pixar's human practice, and it removes the failure Pixar had to coach around.

### 8.2 Protecting early drafts: reversible/irreversible split and auto-defaults [PROPOSAL]

- **Ugly baby = the reversible zone in MB §3–§4, but protected from premature quality judgement.** Pixar's rule is that early work is judged against the stage-appropriate bar, not the finished bar. Our current structure already puts no human gate in the reversible zone; Pixar adds that there should be no *final-quality reviewer* there either.
  - **Two definitions of done:** *draft-DoD* (is the central problem identified? is it moving? is the note backlog shrinking?) versus *ship-DoD* (the full acceptance packet). Draft beads are judged on process health: iteration rate, note-resolution rate, rework rate. These are Catmull's own metrics (§7.3) and Pixar's incubation test (§7.2).
  - **Protected-draft status with expiry:** a bead flagged `draft:protected` is exempt from merge-gate review and from cost-driven pruning until a TTL or milestone. Catmull's "you can't protect the baby forever" argues for the TTL; without it, the status becomes a hiding place ("polish a brick").
  - **Protect from the Beast structurally.** Catmull says the Beast wins "every time." In the system the Beast is the throughput pressure, the 15-per-day cap, the token budget and deadlines. Make protection a *budget line*, not goodwill: reserve a fixed share of the exploration envelope [ESTIMATE: 10–20%] that the coordinator may not reallocate to throughput.
- **Auto-defaults (RE-DD §5):**
  - An auto-default for a desire gap is a scaffold, not a commitment. It should be marked as an ugly baby: provisional, with its own review trigger, not frozen into doctrine.
  - **3\* sampling needs two audit modes.** On drafts the auditor should act as an **idea protector** (find the new thing worth keeping, flag fixable problems gently). At gates it should act as a **paper killer** is allowed to be (look for flaws and block). Pixar's SIGGRAPH story shows the same critic can do either, but not both at once; make the mode explicit in the audit packet.
  - **Protection is not isolation:** Pixar's own failed film (the "blue-footed newts" film, ch. 7) was developed in a vacuum. Drafts should still show up in the dailies analog (§8.4), just with a draft bar.

### 8.3 Can candor-without-authority be built into agent reviewers? [PROPOSAL]

Yes in part, and it exposes a flaw in the current Reviewer design.

- **Current state:** roles-and-doctrine.md §5 makes the Reviewer a gatekeeper: it checks closure packets and has "merge right via gate." That is *authority*. Pixar's export failure and Disney's "negotiating notes" suggest that when producers know a reviewer can block, they write to the reviewer rather than to the problem.
- **Split the function:**

| | Candor reviewer (Braintrust analog) | Gate verifier (existing Reviewer) |
|---|---|---|
| Zone | Reversible work | Irreversible boundary (score ≥ 4) and merges |
| Authority | **None.** Output is notes only. | Blocks |
| Output | Problems, gaps, unclear spots; root causes, not fixes ("doesn't have to include a proposed fix") | Pass/fail against acceptance criteria |
| Trigger | **Pulled** by the worker or coordinator | Pushed by the pipeline |
| Disposition | Owner logs accept/reject and a reason; **not** obliged to comply | Mandatory |
| Independence | Blind, cross-family, tiered T2+ | Same |

- **Specific design rules:**
  1. **Notes, not verdicts.** Forbid scores and "approve/reject" in candor output. Ask for what is wrong, missing, unclear, and which upstream cause likely explains it (the knee/fallen-arches rule).
  2. **Blind-first, no anchor.** Reviewers write notes independently before any shared discussion, and a senior or stronger model never speaks first. This directly addresses American Dog and the homogeneous-LLM conformity result (§3.2).
  3. **Notes are logged, not enforced.** The worker records disposition. The log feeds postmortems and 3\* sampling: a high reject-rate on notes that later proved right is a signal about the worker, not a violation.
  4. **No authority on the advice path.** Candor reviewers cannot block, reassign, or close beads. If one needs to raise an alarm, it uses the andon channel (§5.2 rule 7) instead.
  5. **Depth requirement.** Pixar's difference (1) is that reviewers have done the work. A T0 or shallow reviewer produces unfalsifiable notes. This ties to Petreski's point in roles-and-doctrine.md that review works only with the full packet.
  6. **Problem, not person.** For agents, strip producer identity (model, prior record) from the packet shown to candor reviewers where practical, and review the artifact.
- **The oversight-group lesson, for gates:** the Disney oversight group was a *standing blocker on reversible decisions*, i.e. a Type 1 process applied to Type 2 decisions (Bezos, MB §2). Rule: **blocking authority belongs only at the irreversible boundary; on reversible work, the coordinator sets limits once (budget, deadline) and then stays out.** That is Catmull's "Within that, they needed all the flexibility they could get."
- **Limit of the analogy:** Pixar's candor works because members have taste and accountability. research-gaps.md §1.2 says the remaining human-only gates are taste gates and accountability gates. Agent reviewers can supply candor and breadth; whether they can supply *calibrated taste* is untested **[GAP]**.

### 8.4 Pixar practices on Beer's model [PROPOSAL, with Beer terms from §2]

| Pixar practice | VSM function | Notes |
|---|---|---|
| Director and producer ("filmmaker led") | **S1 management** | Operating decisions left to them; "we don't second-guess or micromanage them." |
| Development department, incubation teams | **S2/S3 service to S1** | Assembles teams, checks social dynamics; judges process health, not product (§7.2). |
| Open lateral communication ("anyone to anyone") | **S1–S1 lateral channels (Beer: horizontal variety)** | Permits direct coordination; the manager learns later. In our system: workers can message across beads, while S2 locks stop thrash. |
| Dailies | **Transparency inside S1 + S2-style damping** | Whole crew sees unfinished work; "no surprises." Cheap, continuous, non-authoritative. |
| Braintrust | **S3\*-like, but pulled by S1** | Peers from outside the unit audit work in progress. Beer's S3\* is initiated by S3 and sporadic; here the director invokes it. Partial fit, so treat it as a hybrid. |
| Disney's oversight group | **A broken S3\*: it became S3 command** | Beer's audit channel is sporadic and does not command. The oversight group was continuous and second-guessing every decision, "war with the production group." |
| Greenlight, director replacement, "add reinforcements" | **S3/S5 intervention** | The authority layer under the Braintrust. |
| Budget and deadline set once | **S3 resource bargain** | The coordinator bargain with S1: fixed limits, free interior. |
| Postmortems with data | **S3/S4 learning loop** | Mixed: they audit the past (S3) and update the model (S4). |
| Notes Day | **Algedonic/S4 mass sensing, run on a budget limit** | Staff-wide channel the leaders do not control; leaders excluded from sessions. |
| Catmull's "Hidden" doctrine, outside hires, academic publishing | **S4** | Watch for what you can't see. Catmull's version of the "weakest component" Beer names. |
| Jobs out of the Braintrust, in the capital and deal decisions | **S5 keeps to policy and identity** | S5 does not enter the S1 quality loop. |
| Lasseter as tone-setter, Docter replacing him | **S5/S3 boundary collapse** | The same person set identity and the tone in each room, which is also why removal hurt (§8.5). |

### 8.5 What happens when a strong creative center is removed [SOURCED → PROPOSAL]

- **Pixar's natural experiments:**
  - **Toy Story 2 (1999):** when the first leadership was failing, Lasseter, Stanton, Unkrich and Ranft (freed from *A Bug's Life*) took over creative leadership and "pulled it off" in eight months at heavy human cost (HBR 2008). A strong *bench* could be redeployed.
  - **Cars 2 and Monsters University:** original directors replaced; the film was saved by swapping the owner, not by adding review (ch. 6).
  - **Disney Animation before 2006:** the center was executives issuing mandatory notes (Variety). It produced the "negotiating notes" regime.
  - **Pixar after 2017–19:** the center changed, the parent's oversight rose, and key people left (Puck). The film record is mixed and confounded (§7.9).
- **What is *different* for Nate:** Pixar had a bench (Lasseter, Stanton, Docter, Unkrich, Ranft, Bird, others), a founder-CTO, and a capital-and-deal partner. Nate is one person with agents. Agents can supply candor and breadth but cannot yet supply the *taste* and *accountability* that make Lasseter-type gates (research-gaps.md §1.2). **Nate's removal risk is therefore structurally higher than Pixar's, not lower** [PROPOSAL / ESTIMATE].
- **Design responses:**
  1. **Make the center's taste explicit and durable.** Convert Nate's repeated decisions into ADRs and doctrine beads (§2.3 amplification). In Pixar's terms, the ADR corpus is the nearest thing to a bench of precedent.
  2. **Single explicit quality bar** (Catmull's "one quality bar") written as the ship-DoD.
  3. **Safe mode when Nate is unavailable:** agents may continue *only* in the reversible zone; irreversible gates queue and never auto-approve; the digest pauses at its cap rather than lowering the bar. Test it with an absence drill [PROPOSAL].
  4. **Keep Nate out of the draft loop** (the Jobs agreement). If Nate reviews every draft, his preferences anchor every reviewer and he becomes the single point of failure *and* the source of conformity. He engages at gates and in 3\* samples.
  5. **Notes Day for the system** [PROPOSAL]: a quarterly structured "notes on Nate and on the system," generated by agents from the ledger (decision latency, queue age, reversal rate, contradictory instructions), plus a postmortem per epic using Catmull's metrics (rework rate, finished-when-handed-over rate) and top-five-do-again / top-five-don't. Lasseter's "two-and-a-half pages" are the model: the leader takes the hardest notes first, in public.
  6. **Succession test:** can the system produce an acceptable result on a bead if Nate's last 20 decisions are the *only* guidance? If not, doctrine is too thin.

---

## 9. Does Pixar support, complicate, or contradict Nate's thesis?

| Part of the thesis | Verdict | Evidence |
|---|---|---|
| Hierarchy is not bad | **Supports** | Catmull's NYIT flat structure "didn't scale well"; Lucasfilm managers; "a chain of command is essential"; Toyota "hierarchical … guided by a democratic central tenet"; Disney's executive notes and oversight group show what *bad* authority looks like; a strong, accountable center (Jobs on capital, Lasseter on greenlight) stayed necessary. |
| Agile's anti-hierarchy stance is a category error | **Complicates** | Catmull *agrees* that information must not follow the chain of command: "the decision-making hierarchy and communication structure … are two different things," and candor "overrides hierarchy." So the tidy statement is not "hierarchy good, flat bad" but **hierarchy for decision rights and accountability, flat for information and critique.** Pixar rejects hierarchical *communication*, which is much of what agile practice tries to do. |
| Hierarchy provides stopping points | **Supports (with a twist)** | The stopping points are budget and deadline set once, the one quality bar, greenlight and director replacement, and the postmortem. The Braintrust adds advice, not stopping. But the oversight group shows stopping points placed on *every reversible decision* destroyed flow. |
| Committees are the failure mode | **Partly contradicts, and this is the surprising part** | Pixar's central asset is a ~9-person senior group that reviews every film. What makes it work is that it has **no decision rights**. The failure Catmull documents is the *group with authority* (Disney's executive notes, the export failure, the oversight group), not the group as such. Nate's rule should be sharpened to **"groups may advise but not decide, and no standing body blocks reversible work."** |
| A single decider | **Complicates** | Pixar's owner is a *pair* (director and producer), Toy Story 2 was rescued by four co-leaders, Disney uses two-director films. Single accountability is clear, but a creative/operating pair is the real Pixar unit. For beads, keep one `decider:` and add a named *steward* of the limits [PROPOSAL]. |
| Attention doesn't scale, so avoid wide span | **Neither** | Pixar addressed attention by distributing taste across a peer bench and by limiting what reaches the top. Nate has no bench, so the lesson is to *engineer substitutes* (ADR corpus, independent reviewers) and to protect his attention (§8.5), not to widen his span. |
| The center matters | **Strongly supports, and is the hidden risk** | Pixar's good decisions trace to a few people. When they leave, the evidence points to rising parent control. Nate's version of this risk is sharper. |

**Bottom line:** Pixar supports "hierarchy is good" if hierarchy means *clear decision rights and a strong accountable center*. It contradicts "committee is the failure mode" if committee means any group, since Pixar's best practice is an advisory group. It complicates the anti-agile claim because Catmull's own communication principle sounds like agile. The strongest practical lesson for Nate is the **split of authority from advice**: no authority for candor, authority only at irreversible gates, and a deliberate hole in the hierarchy so the most powerful person stays out of the room where critique happens.

---

## 10. Concrete changes this suggests [PROPOSAL]

1. **Split Reviewer** into candor reviewer (advisory, pulled, notes-only, blind-first) and gate verifier (blocking, irreversible/merge boundary). Update roles-and-doctrine.md §5 when Nate approves.
2. **Draft-DoD versus ship-DoD** and a `draft:protected` bead status with a TTL, a reserved exploration budget, and process-health metrics.
3. **No standing blocker on reversible work.** The coordinator sets budget and deadline once per epic and then limits itself to exceptions.
4. **Anchor rule:** the strongest model or Nate never opens a review round.
5. **Disposition log for notes** feeding postmortems and 3\* samples.
6. **Decider plus steward** per bead (creative owner and limits owner), still with one `decider:`.
7. **Postmortem per epic** with rework rate, finished-on-handoff rate, top-five/top-five.
8. **System Notes Day** quarterly, including notes on Nate's own latency and contradictions.
9. **Leader-absence safe mode** and an absence drill; Nate out of the draft loop.

---

## 11. Gaps and caveats for Part II

1. **No independent evidence** that the Braintrust, Notes Day or Dailies *cause* better films. Accounts are the leaders' own, post-success **[GAP]**.
2. **No peer-reviewed Pixar-Braintrust study found;** Holliday (2014, *In Media Res*) not read **[GAP]**.
3. **Book source:** I verified book quotations against a full-text copy on the box that appears unlicensed, so the chapter citations are mine and the reader should check them in a licensed copy. The 2023 expanded edition was not read **[GAP]**.
4. **Disney Story Trust tone:** one anonymous insider in an undated THR article. **Frozen/Elsa Story Trust detail:** from a truncated Wired passage **[GAP]**.
5. **Post-2015 decline attribution:** confounded (Disney+, market, sequels). I cannot separate Lasseter-and-Catmull's departure from those factors **[GAP]**. Elemental's exact gross and *Toy Story 5* Braintrust use come from search summaries only.
6. **Brave/Chapman:** details from press snippets; I did not read the original coverage **[GAP]**. Lasseter's conduct is cited only as described in his own memo and the press; this doc takes no position on the allegations beyond their effect on leadership.
7. **"Anyone can stop the line"** at Pixar: aspirational wording, no documented case found **[GAP]**.
8. **Bright Lights essay** is opinion with some unchecked specifics (for example "50/50" advisory teams); not relied on for facts.
9. **Time pages** show a "sponsored content" banner and subscription boilerplate; I used only interview text from the Docter piece.
10. **Applicability to agents:** all of Part II assumes people with taste, shame, and careers. Whether blind-first, no-authority LLM reviewers reproduce the *benefits* of candor is untested **[GAP]**.

## 12. Cross-references

- Gate and reversibility structure: methodology-boundary.md §3–§4 (the oversight-group lesson maps onto "don't apply the Type 1 process to Type 2 decisions").
- Desire-versus-factual gap split and 3\* sampling: requirements-engineering-deep-dive.md §5 (auditor modes in §8.2).
- Reviewer, auditor, coordinator roles: roles-and-doctrine.md §1, §5, §6.

## 13. Link check for Part II (2026-12-04)

All 23 URLs in Part II load via curl or WebFetch. Sites that block curl but loaded via WebFetch: forbes.com, puck.news, the Time interview (406 to curl), muratbuffalo.blogspot.com (500 to curl). A Reuters article on the 2024 layoffs refused both fetchers (401), so it is not linked; the figures come from THR and The Verge. The Wiley abstract for Lee 2022 still blocks both (see §5.4).

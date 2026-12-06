# Specifying Your Own Needs, Bounding Ideation, Containing Scope, and Shipping: A Research Brief for a Solo Human with Agent Swarms

*Continuation of the agent-orchestration-docs project (doc 09). Written 2026-12-04 (ET). It is the individual-human, "how do I get my own head onto paper and out the door" companion to `requirements-engineering-deep-dive.md` (RE-DD), `methodology-boundary.md` (MB), `hierarchy-and-span-of-control.md` (HSC) and `memory-architecture.md` (MA). Those docs are cross-referenced by section, not repeated. Note: this file lives under `/workspace/artifacts/agent-orchestration-docs/`; the earlier docs live under `/workspace/agent-orchestration-docs/`.*

**Tags.** **[SOURCED]**: backed by the linked page, which I opened this session unless a caveat says otherwise. **[PROPOSAL]**: a design recommendation for Nate. **[ESTIMATE]**: a number I chose; it is not measured. **[GAP]**: the sources ran out. **(weak)**: pop-psychology, a single study, a failed replication, a retraction, or a secondary summary. Weak evidence is kept in the text but labelled, so Nate can see which parts of "common knowledge" hold weight.
**Quote policy.** Text inside quotation marks was copied from the linked source. Everything else is paraphrase. Where I could not open a primary source and relied on a search-engine summary or an abstract, the line says so.

---

## 0. Summary: the findings that change what Nate should do

Read this section alone if you read nothing else. Sections 1–5 hold the evidence; §6 is the protocol.

1. **Set the time budget before the design, not after.** Shape Up's central move is "fixed time, variable scope": "Estimates start with a design and end with a number. Appetites start with a number and end with a design." [SOURCED, [Shape Up ch. 3](https://basecamp.com/shapeup/1.2-chapter-03)]. This one inversion addresses scope creep (§3), perfectionism ("Without a time limit, there's always a better version") and the specification problem (a pitch is only ready when problem, appetite and solution exist together) at once. It is the highest-leverage idea in this document.
2. **Coding agents are themselves a scope-creep source, measurably.** This is the most useful new finding for Nate. In an Amazon study of 6,790 agent-task pairs from 14 agents, the median patch was 0.67–8.20× the reference size; patches 10× the reference or larger resolved 34.8% of the time against 59.6% for patches 1–1.5×. A one-paragraph "make the minimal change" system prompt cut over-engineering by 40% without a significant change in aggregate resolution [SOURCED, [Desai et al. 2026](https://arxiv.org/abs/2612.04613)]. FeatBench found "regressive implementation" caused 73.6% of analyzed failures, driven by agents extending features "beyond the explicit user intent" [SOURCED, [FeatBench](https://arxiv.org/pdf/2509.22237)]. The human's scope discipline has to be written into the agent's instructions and checked mechanically.
3. **Don't spend Nate's attention on elaborate spec artifacts; spend it on a one-page pitch plus examples.** Two independent practitioners (Böckeler at Thoughtworks; Adzic, author of *Specification by Example*) tried spec-kit and Kiro. Böckeler: "I'd rather review code than all these markdown files." Adzic: the generated spec "lacks a ton of detail," it produced "a ton of tests and code, but it was so overwhelming that the whole 'human in the loop' idea was no longer feasible," and he saw "a scoping phase missing" [SOURCED, [Böckeler](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html), [Adzic](https://www.linkedin.com/pulse/spec-driven-development-revenge-waterfall-bdd-taken-gojko-adzic-imquf)]. The tools do not bound scope; the Shape Up pitch does.
4. **Context files (AGENTS.md / CLAUDE.md) are not a spec and do not reliably raise success.** An ETH Zurich study found context files "[do] not generally improve task success rates, while increasing inference cost by over 20% on average"; they help for "non-standard coding practices" and repository overviews "are not helpful" [SOURCED, [Gloaguen et al. 2026](https://arxiv.org/abs/2602.11988)]. Anthropic's own docs say Claude "treats CLAUDE.md files as context, not enforced configuration" [SOURCED, [memory docs](https://docs.claude.com/en/docs/claude-code/memory)]. Keep them short; put intent in the per-task pitch.
5. **"Fear of shipping" is not one thing, and the part that predicts delay is the part about others' judgment.** Meta-analysis: perfectionistic *concerns* (worry about mistakes, others' evaluation) correlate with trait procrastination at r = .23, while perfectionistic *strivings* (high personal standards) correlate at r = −.22, so high standards alone do not predict delay [SOURCED, [Sirois et al. 2017](https://onlinelibrary.wiley.com/doi/abs/10.1002/per.2098)]. Do not lower the bar; change what it is compared to. Shape Up's version: "Make scope cuts by comparing down to baseline instead of up to some perfect ideal" [SOURCED, [Shape Up ch. 14](https://basecamp.com/shapeup/3.5-chapter-14)].
6. **A famous precommitment result is gone.** Ariely & Wertenbroch (2002), the standard citation that externally imposed deadlines improve performance, failed a replication, was analyzed by Data Colada as showing data tampering, and was retracted; Ariely says the documentary record is "insufficient" to answer the questions raised [SOURCED, [Data Colada 138](https://datacolada.org/138), [Ariely statement](https://danariely.com/dan-ariely-statement-on-2002-procrastination-study/); the SAGE retraction notice turned up in search but blocked my fetch, so I did not read it myself]. Hard deadlines remain well motivated by other evidence (§4.4), but this study should not be cited for them.
7. **Several "force closure" staples are weaker than their reputation.** The Zeigarnik effect (unfinished tasks are remembered better) did not survive a 2025 meta-analysis: "no memory advantage for unfinished tasks"; the related tendency to *resume* them did hold [SOURCED, [Ghibellini & Meier 2025](https://www.nature.com/articles/s41599-025-05000-w)]. What does hold up: making a specific plan quiets the open-loop nagging [SOURCED via search summary, [Masicampo & Baumeister 2011](https://pubmed.ncbi.nlm.nih.gov/21688924)], and "if-then" implementation intentions help goal attainment (d = .65 across 94 tests) [SOURCED via search summary of [Gollwitzer & Sheeran 2006](https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f)]. Use the plan; skip the Zeigarnik folk story.
8. **Announcing your goal publicly may backfire for identity goals.** Gollwitzer et al. (2009): intentions tied to an identity ("becoming a lawyer") that other people noticed "were translated into action less intensively than those that had been ignored" [SOURCED, [abstract](https://www.socmot.uni-konstanz.de/sites/default/files/09_Gollwitzer_Sheeran_Seifert_Michalski_When_Intentions_.pdf)] (single lab, four experiments; replication status not checked (weak)). Publicly committing to a *date and a deliverable* is a different thing from announcing an identity, so this does not condemn deadlines, but it argues for a visible *artifact* commitment (a calendar-dated ship gate) rather than a public statement of ambition.
9. **Nate's review queue is the WIP that matters.** Kanban's discipline is to limit work "started but not finished" [SOURCED, [Kanban Guide](https://kanbanguides.org/the-kanban-guide/2020.12/pdf/kanban-guide.v2020.12.en.pdf)]. For one human supervising many agents, work started by agents but waiting on Nate is the queue that blocks everything; HSC and MA already cap it (about 20 closures a day for Yegge; a needs-human budget of 15) and §6 reuses that cap.
10. **No source I found studies how perfectionism affects software developers' shipping specifically.** The closest evidence is general workplace samples (§4.1). Anything here about *developers* is an inference from general psychology [GAP].

---

## 0.1 Evidence-quality ledger

| Claim family | Evidence grade | Why |
|---|---|---|
| Appetite / fixed time, variable scope; no-gos; rabbit holes | **Practitioner**, one company (Basecamp), strong internal coherence | No outside trial found [GAP]. Adopted widely, but adoption is not measurement. |
| Agents over-build and drift from intent | **Moderate to strong** | Multiple 2026 benchmarks (§3.2); observational; the minimal-change prompt result is an intervention across 14 models. |
| Agent context files help | **Contradicted** on average | Gloaguen et al. 2026 |
| Concerns vs strivings and procrastination | **Strong** | Meta-analysis, k = 43 and 38, N ≈ 10,000 |
| Perfectionism and job performance | **Mixed** | Harari et al. 2018 call it "equivocal"; Bellam et al. 2025 find strivings r = .20 with performance, concerns r = −.03 (n.s.). The two papers disagree about how to carve the dimensions. |
| CBT reduces perfectionism | **Strong, clinical samples** | 15 RCTs; concern over mistakes g = 0.89; mean age 23 |
| Sunk cost shapes software escalation | **Moderate** | Keil et al. 2000: sunk cost significant but the "completion effect" classified better |
| Zeigarnik memory effect | **Not replicated** (weak) | 2025 meta-analysis |
| Self-imposed/external deadline benefit (Ariely & Wertenbroch) | **Retracted** (weak) | Do not cite |
| Public goal announcement helps | **Contested** (weak) | Gollwitzer 2009 shows the opposite for identity goals |
| Premortem "improves identification of reasons by 30%" | **Overstated** (weak) | The original 1989 study counted *number* of reasons, not accuracy |
| "5 users find 85% of problems" | **Heuristic** | A planning rule under stated assumptions (31% per-user detection), not a guarantee |

---

## 1. Specifying your own intent: methods that remove ambiguity before work starts

### 1.1 What is being solved

RE-DD §0 and §4.6 already derive Nate's minimal human artifact (intent, bounds, non-goals, examples, reference system, certainty tags) and argue that only the stakeholder can validate intent. This section asks the narrower question the new brief poses: **which established techniques give a solo founder the cheapest route to that artifact, and which AI-agent practices help or hurt?**

One structural fact organizes the whole section. A solo founder is simultaneously the customer, the product owner and the developer. In a team, ambiguity is surfaced by the *friction* between roles; Three Amigos exists for that reason (RE-DD §3.3). Alone, none of that friction exists. The methods below are, in effect, ways to **manufacture the missing second perspective** (a customer story, a future press release, a hostile reader, a counter-example, an interviewing agent).

### 1.2 The techniques, compared

| Technique | What it forces Nate to commit to | Where it surfaces ambiguity | Cost to Nate | Best for | Source |
|---|---|---|---|---|---|
| **One-page brief** (Intercom) | The problem and opportunity, in a single printable A4 page, with Job Stories | The page limit forces choices | ~30–60 min [ESTIMATE] | Any new initiative | [Intercom](https://www.intercom.com/blog/accidentally-invented-job-stories) |
| **Working backwards PR/FAQ** (Amazon) | The customer experience, described as if already shipped, plus hard questions | The FAQ is where unsolved problems must be written down; a no-go outcome is legitimate: "We are not ready yet to start building" | 2–4 h for a first draft [ESTIMATE] | A new product; an irreversible launch (§6.1, Stage 1) | [Working Backwards](https://workingbackwards.com/resources/working-backwards-pr-faq/) |
| **Job story** | A situation, a motivation and an outcome, with no persona and no solution | The "When…" clause forces the trigger to be named | 5 min per story | A feature whose user is Nate himself, and who therefore tends to skip the "why" | [Intercom](https://www.intercom.com/blog/accidentally-invented-job-stories), [Klement](https://medium.com/the-job-to-be-done/replacing-the-user-story-with-the-job-story-af7cdee10c27) |
| **Shape Up pitch** | Problem, appetite, solution, rabbit holes, no-gos | Rabbit-hole and no-go sections are explicit unknown/out-of-scope registers | 1–3 h [ESTIMATE] | Anything that will take agents more than a day | [Shape Up ch. 6](https://basecamp.com/shapeup/1.5-chapter-06) |
| **Example mapping** | Rules and concrete examples; red cards for unknowns | "When the outcome (Then) is unclear, you don't have an example, you have a question" (RE-DD §3.1) | 25 min per story, per Wynne | A well-bounded story near build | [Cucumber](https://cucumber.io/blog/bdd/example-mapping-introduction/) |
| **Hypothesis statement** | A capability, expected outcome, and the measurable signal that will count as success, stated before the test | The signal must be named in advance, "to reduce the bias of interpretation of results" | 10 min | Work whose value is itself uncertain | [O'Reilly](https://barryoreilly.com/explore/blog/how-to-implement-hypothesis-driven-development/) |
| **"Interview me" prompt** | Whatever the agent finds missing | Claude "comes back with multiple-choice questions about the parts you haven't pinned down: … what happens to requests over the limit, what's out of scope" | 10–20 min of answering [ESTIMATE] | Nate does not yet know what he wants | [Claude Code best practices](https://code.claude.com/docs/en/best-practices) |
| **Clarification markers** (spec-kit) | Nothing up front; the agent must flag, not fill | Templates mandate `[NEEDS CLARIFICATION]`: "Don't guess: If the prompt doesn't specify something, mark it" | Pay-as-you-go | Agent-written first drafts | [spec-driven.md](https://raw.githubusercontent.com/github/spec-kit/main/spec-driven.md) |
| **Requirements analysis** (Kiro) | Answers to generated questions | Detects "logical inconsistencies," "ambiguities," "conflicting constraints," "unstated assumptions," "missing edge cases" | Minutes of Q&A | A spec that already exists | [Kiro docs](https://kiro.dev/docs/specs/analyze-requirements/) |

**What each technique is bad at.**
- **PR/FAQ** is heavy for a solo project, and Amazon's own guidance (written for teams) assumes reviewers. The solo adaptation is to use it only at irreversible launches (§6.1, Stage 1) [PROPOSAL].
- **Job stories** carry no scope information. They say why, not how much. They need an appetite attached.
- **Example mapping** is a conversation technique. The original ritual needs three people, and Wynne's own timebox is 25 minutes per story. The solo/agent version replaces the other two amigos with an agent that builds the map and flags red cards (RE-DD §3.1, §5.3).
- **Spec-kit and Kiro** produce review burden. See §1.3.
- **The interview prompt is the cheapest known technique that produces a spec from a vague intent.** It does not, however, bound scope on its own (no appetite question is built in) [PROPOSAL: add one].

### 1.3 AI-agent spec practices: what the evidence says

**Spec-driven development (SDD) is mostly unmeasured.** Böckeler's survey separates three levels: spec-first, spec-anchored, and spec-as-source, and finds that "All SDD approaches and definitions I've found are spec-first" [SOURCED, [Böckeler](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)]. Her hands-on findings:
- Kiro turned a small bug fix into "4 'user stories' with a total of 16 acceptance criteria," "like using a sledgehammer to crack a nut."
- spec-kit "created a LOT of markdown files for me to review. They were repetitive."
- "The past has shown that the best way for us to stay in control of what we're building are small, iterative steps, so I'm very skeptical that lots of up-front spec design is a good idea."
- She wonders whether the tools amplify "review overload and hallucinations."

Adzic ran spec-kit on a conference voting example and found requirements such as "FR-003: System MUST support concurrent voting by up to 100 attendees" next to "FR-007: System MUST handle up to 100 concurrent users" (a near-duplicate), calls the result "not a spec," and concludes that the real spec ends up in generated tests that only developers can read [SOURCED, [Adzic](https://www.linkedin.com/pulse/spec-driven-development-revenge-waterfall-bdd-taken-gojko-adzic-imquf)]. He also notes that the tool picked bad defaults (an outdated Node.js version) which were easy to fix because they were *explicit in an editable file*. That is the design property worth keeping: **defaults surfaced as editable text, not buried in code**. It is the same property RE-DD §5.3 step 6 asks for with auto-default logging.

**Context files.** AGENTS.md describes itself as a "README for agents" and claims use "by over 60k open-source projects" [SOURCED, [agents.md](https://agents.md/)], but adoption is not efficacy. The ETH Zurich evaluation (SWE-bench tasks with LLM-generated context files, plus a new benchmark of issues from repositories with developer-written ones) found the files do not generally improve success and add more than 20% inference cost, and that "instructions in the context files are well followed by coding agents" while repository overviews "are not helpful" [SOURCED, [Gloaguen et al.](https://arxiv.org/abs/2602.11988)]. In the full text I read, developer-committed files outperformed LLM-generated ones by about 7% on average. A marginal 2.4% gain for developer-written files on one benchmark that was not statistically significant reached me through a search summary and I did not re-locate it in the paper, so treat it as approximate (weak). Anthropic's guidance agrees in spirit: "target under 200 lines per CLAUDE.md file," "Write instructions that are concrete enough to verify," and "'Use 2-space indentation' works better than 'format code nicely'" [SOURCED, [Claude Code memory docs](https://docs.claude.com/en/docs/claude-code/memory)].

**Takeaway for Nate** [PROPOSAL]: put in AGENTS.md/CLAUDE.md only what an agent cannot learn by reading the repo (non-standard commands, house rules, the *scope-discipline clause* in §3.4). Put intent, appetite and examples in a **per-bet pitch** that the agent is pointed at. This is consistent with the ETH finding, with Böckeler's distinction between a "memory bank" (general context) and a spec (task-specific), and with RE-DD's minimal-artifact design.

**Agent run readiness.** The best-supported checklist I found comes from Anthropic's own best-practices page. Before an unattended run: *"Does it know what done looks like? … Can it check its own work? … What's it allowed to touch? … What stops it? … Where does the result go, and who signs off?"* and "The parts that stay with you are starting it, deciding what 'done' means this time, and approving the merge at the end" [SOURCED, [best practices](https://code.claude.com/docs/en/best-practices)]. That is, almost exactly, Nate's minimal-attention division of labor, and it maps onto the fields of the pitch in §1.4.

### 1.4 A pitch template for Nate and agents [PROPOSAL]

Synthesized from Shape Up's five ingredients, Intercom's job story, Wynne's red cards, the hypothesis statement, and the run-readiness questions. One page; every field is either Nate's or marked as an agent proposal Nate can accept in the diff (RE-DD §5.3).

| # | Field | Rule | Origin |
|---|---|---|---|
| 1 | **Problem story** | One specific story: "When ___, I want ___, so I can ___," *plus one real incident* in which the status quo failed. | Shape Up: "The best problem definition consists of a single specific story that shows why the status quo doesn't work." Job story |
| 2 | **Appetite** | A number: calendar days of Nate-time and an agent-budget cap. Not an estimate. | Shape Up |
| 3 | **Done looks like** | 3–7 examples (pass / fail / edge) that can become tests. Anything whose "Then" Nate cannot state is a *question*, not an example. | Wynne; RE-DD §4.6 |
| 4 | **Solution sketch** (agent-proposed unless Nate has one) | Elements at the level of "what the user touches," not design detail. | Shape Up ch. 4 |
| 5 | **Rabbit holes** (agent-proposed, Nate-confirmed) | Ask: "Does this require new technical work we've never done before? Are we making assumptions about how the parts fit together?" | Shape Up ch. 5 |
| 6 | **No-gos** | Things deliberately not done, each with a one-line reason. | Shape Up ch. 6 |
| 7 | **Kill criteria** | State + date: "If X is not true by Y, stop." | Annie Duke (§5.1) |
| 8 | **Irreversibility flag** | Does shipping this commit Nate to something external (money, ISBN, pre-order, public claim)? If yes, route through MB §4.3 gates and use the PR/FAQ. | MB |

The page limit is the point: this is the paper analogue of Intercom's "single printable A4 page." Fields 1, 2, 3, 6 and 7 are Nate's. Fields 4 and 5 are where agents earn their keep. Everything else in a spec-kit/Kiro tree is derivable from this page plus the repo and should not be hand-reviewed unless the diff says it changed intent.

---

## 2. Bounded ideation that produces testable requirements

### 2.1 Shape Up's shaping is the closest match to "bounded and testable"

Shape Up describes shaping as a sequence in which boundaries come first: a raw idea, then an appetite, then a narrowed problem. "Before we all go down the rabbit hole discussing ways we can solve it, we should first set some broad terms on the discussion to make it productive." Its default reaction to a raw idea is "Interesting. Maybe some day," "a very soft 'no' that leaves all our options open," explicitly *not* a backlog entry [SOURCED, [ch. 3](https://basecamp.com/shapeup/1.2-chapter-03)]. The narrowing step converts a solution request into a problem: a customer asked for a calendar, the team asked *when* she wanted one, and learned the real need was "see free spaces," not "do everything a calendar does"; a request for permission rules turned into a one-day warning on the archive action (same chapter). **"What's really going wrong?" is the reframing that makes a requirement testable.** A well-shaped project's risk looks like "a thin-tailed probability distribution," and rabbit holes are what fatten the tail [SOURCED, [ch. 5](https://basecamp.com/shapeup/1.4-chapter-05)].

Shape Up also names the grab-bag: "A tell-tale sign of a grab-bag is the '2.0' label" [SOURCED, ch. 3]. For Nate, any bet titled "redesign X," "refactor Y," or "v2" is unshaped by definition.

### 2.2 Other bounded-ideation frameworks, and what they fix

| Framework | Bounding device | Testable output | What it does *not* give a solo human | Source |
|---|---|---|---|---|
| **Design Sprint** (GV, Knapp) | Five days: map and pick a target (Mon), sketch competing solutions (Tue), decide (Wed), prototype (Thu), test with customers (Fri) | A realistic prototype and customer reactions "before making any expensive commitments" | It is a team process and needs customers. A solo version is an adaptation [GAP: no published evaluation of solo sprints found]. | [GV](https://www.gv.com/sprint/) |
| **Lean Canvas** (Maurya) | One page of boxes, including problem, customer segment, solution and key metrics; "in 5 minutes flat" | A written, falsifiable business model | It checks business shape, not buildable scope | [LEANSTACK](https://leanstack.com/lean-canvas) |
| **Opportunity Solution Tree** (Torres) | An outcome at the top; opportunities, solutions, and "assumption tests" beneath; test "the riskiest assumptions from each of your three ideas" | Assumption tests; compare-and-contrast of options | Assumes weekly customer contact (a continuous-discovery practice); heavy for one person with no customers yet | [Product Talk](https://www.producttalk.org/opportunity-solution-tree/) |
| **Hypothesis statement** | Pre-registered signal: "We believe… Will result in… We will have confidence to proceed when…" | A measurable signal chosen *before* the build | It says nothing about *how big* the build is | [O'Reilly](https://barryoreilly.com/explore/blog/how-to-implement-hypothesis-driven-development/) |
| **Example mapping** | Time-boxed (about 25 min per story), with red cards for unknowns | Examples that become scenarios | It presumes the story is already chosen | [Cucumber](https://cucumber.io/blog/bdd/example-mapping-introduction/) |

**Pattern across the group.** Each one imposes a *finite container* on divergence (a week, a page, five minutes, three ideas, 25 minutes, a six-week appetite) and then demands an output with a built-in test (a prototype reaction, an assumption test, a measurable signal, a scenario). None of them lets the ideation end in "a list of ideas." Several (the Design Sprint, the OST) also assume access to real customers. A solo founder building for himself, or before having customers, is missing exactly that. The proxy is to stand in a **concrete past incident** (Shape Up's problem story) rather than invent a persona [PROPOSAL].

### 2.3 Divergence then convergence: what the evidence supports

- **Individual ideation first, then pool.** Diehl & Stroebe (1987) found that people brainstorming in groups produce fewer ideas than the same number working alone and pooled ("nominal groups"), attributing most of the loss to *production blocking* (waiting to speak). The 1991 meta-analysis by Mullen, Johnson & Salas reached a more social-psychological reading, and Diehl & Stroebe rebutted it [SOURCED via search summary of [Diehl & Stroebe 1987](https://doi.org/10.1037//0022-3514.53.3.497), [Mullen et al. 1991](https://doi.org/10.1207/s15324834basp1201_1), [rebuttal](https://www.tandfonline.com/doi/abs/10.1207/s15324834basp1201_2); I read only summaries (weak)]. **Implication for agents** [PROPOSAL]: ask N agents to ideate *independently* (nominal group; no blocking, no shared context contamination) and merge, instead of a group chat. HSC reaches the same practical conclusion about agent debate from a different study.
- **Constraints help when they are about the product, not the process.** Rosso (2014), studying R&D teams, found that process constraints more often hinder creativity, while product constraints more often help by "providing focus and structure" [SOURCED via search summary of [Rosso 2014](https://journals.sagepub.com/doi/10.1177/0170840613517600); abstract only]. Appetite and no-gos are product constraints. A rule like "agents may not propose more than three options" is a process constraint of the kind the paper warns about; the evidence for it is thin [PROPOSAL, caution].
- **A time limit is itself a creative constraint.** Shape Up: "Anybody can suggest expensive and complicated solutions. It takes work and design insight to get to a simple idea that fits in a small time box" [SOURCED, [ch. 6](https://basecamp.com/shapeup/1.5-chapter-06)]. This is practitioner testimony, not measurement.

### 2.4 From idea to testable requirement: the "testability ladder" [PROPOSAL]

A thing is not ready to build until every rung exists in writing:

1. **Situation** (job story "When…"). Rejects ideas with no trigger.
2. **Incident**: one real past case where it hurt. Rejects ideas nobody wants.
3. **Appetite**: rejects ideas that are worth less than their cost.
4. **Examples**: pass, fail, edge. Each has a stated "Then." Rejects ideas with no observable outcome.
5. **Signal** (hypothesis statement): what Nate will see that tells him it worked. Rejects ideas you cannot know succeeded.
6. **No-gos and kill criteria**: rejects ideas without a stopping rule.

Rungs 4–5 are what RE-DD §3.2 and §5.3 turn into agent-checkable artifacts. The ladder's new content is rungs 1–3, which are **go/no-go filters before a requirement exists**. Kiro says its specs are "not ideal for … Exploratory coding without clear goals" [SOURCED, [Kiro feature specs](https://kiro.dev/docs/specs/feature-specs/)]. The ladder is how to tell whether a goal is clear.

### 2.5 A timeboxed divergence/convergence session for one human and agents [PROPOSAL]

Total Nate time ≈ 60–90 minutes [ESTIMATE]; agent time is cheap.
1. **Diverge, agents only (≈10 min wall clock).** Give 3–5 independent agents the raw idea and the incident. Each returns ≤3 solution sketches at the elements level and a list of rabbit holes. No agent sees another's output.
2. **Merge, T3 agent.** Cluster, deduplicate, tag each cluster with the assumption it rests on.
3. **Nate converges (≤20 min).** He picks one sketch (or none: "Interesting. Maybe some day"), sets the appetite, and writes the no-gos.
4. **Agents red-team the choice** with Shape Up's rabbit-hole questions and a premortem (§5.1).
5. **Nate signs the pitch** (≤10 min). If the pitch can't be signed in this window, the idea goes to the icebox (§6.1), not another session.

---

## 3. Scope creep in solo and personal projects

### 3.1 How big is the problem?

- **Requirements creep is routine in conventional projects.** Capers Jones reports growth in function points from requirements to delivery averaging about 1% per month, ranging from 1.0% (contract/outsourced) through 1.5% (information systems), 2.0% (systems; military), 2.5% (civilian government) to 3.5% (commercial software), with the caveat "there is a high margin of error" [SOURCED, [Jones, from a paper on contract litigation](https://totalmetrics.com/function-points-downloads/Function-Points-Litigation-Capers-Jones.pdf); the figures are from his 1995 book; old, and from team projects, not solo ones].
- **Escalation is common.** Keil, Mann & Rai (2000) found that "between 30% and 40% of all IS projects exhibit some degree of escalation," and that escalated projects had significantly worse outcomes [SOURCED, [MISQ](https://aisel.aisnet.org/misq/vol24/iss4/4/)].
- **For solo projects with AI agents, I found no rigorous data on abandonment or creep.** Blogs report high abandonment (62% of 50 side projects in one LinkedIn post) but these are anecdotes (weak). [GAP]

### 3.2 Agents amplify the most dangerous kind of creep: unrequested implementation

This is new relative to the human-team literature and directly concerns Nate.

| Finding | Number | Source |
|---|---|---|
| Over-engineering is pervasive | Median patch 0.67–8.20× reference size across 14 agents (6,790 agent-task pairs, SWE-bench Verified) | [Desai et al.](https://arxiv.org/abs/2612.04613) |
| Bigger is worse (association, not proof) | Resolution 59.6% for 1–1.5× vs 34.8% for >10× | same |
| A short minimal-change prompt reduces it | Mean over-engineering score −40% across 14 models from 7 providers; input tokens per task down for 13 of 14, by up to 42%; resolution not significantly changed in aggregate. Excluding test files the reduction is 14%, so much of what it removes is unrequested tests | same |
| Feature-level scope creep drives failures | "Regressive implementation is the predominant failure reason, accounting for 73.6% of analyzed failure cases"; agents extend features "beyond the explicit user intent." Highest resolve rate in the benchmark was 29.94% | [FeatBench](https://arxiv.org/pdf/2509.22237) |
| Agents cross boundaries | Misbehaviours such as "unintended modification of user inputs (50.5%)"; a guidelines-plus-tools framework cut misbehaviours by 52% for smolagents and 32% for OpenHands | [SWE-Misbehavior](https://arxiv.org/html/2610.18206) |

The Desai et al. authors suggest the cause may be an RLHF "helpfulness bias" and say explicitly that it is "consistent with our data, though not tested here." They also caution that the size-success relation is observational. The practical reading survives either way: **agents default to doing more than asked, and an instruction to do less works.** The paper's prompt tells the agent "to make the minimal change and not to add tests, documentation, type annotations, error handling or refactoring unless asked." Nate's practice agents (module-size limits, complexity thresholds, dependency checks) are compatible mechanical backstops.

Adzic reports the same dynamic in a spec-driven tool: "With such a spec, the tool tried to do too much and kind of went off the rails" [SOURCED, [Adzic](https://www.linkedin.com/pulse/spec-driven-development-revenge-waterfall-bdd-taken-gojko-adzic-imquf)].

### 3.3 Named mechanisms (so Nate can recognize them)

| Mechanism | Definition from the source | Solo + agent form |
|---|---|---|
| **Second-system effect** | Brooks: "This second is the most dangerous system a man ever designs"; the tendency is to "over-design the second system" with ideas "cautiously sidetracked on the first one" [SOURCED, [quotes page for *The Mythical Man-Month*](https://pages.cs.wisc.edu/~param/quotes/man-month.html); secondary transcription with a typo, check against the book] | After a v1 ships, "v2" accumulates every deferred idea. Shape Up's "2.0" warning is the same thing. With agents, v2 ideas cost nothing to *start*, which makes the trap easier to enter. |
| **Yak shaving** | "doing some stupid, fiddly little task that bears no obvious relationship to what you're supposed to be working on, but yet a chain of twelve causal relations links what you're doing to the original meta-task." Attributed to Carlin Vieri, recorded by Jeremy Brown in a 2000 MIT AI Lab mailing list post [SOURCED, [archive](https://projects.csail.mit.edu/gsb/old-archive/gsb-archive/gsb2000-02-11.html)] | An agent spawns "prerequisite" tasks (upgrade the toolchain, refactor the module, add a test harness). Each is causally linked to the goal, none is in the pitch. |
| **Gold-plating / grab-bag** | Shape Up's "grab-bag" (§2.1) | "Improve the Files section" |
| **Planning fallacy** | Buehler, Griffin & Ross (1994): people underestimate their own task completion times but not others', focusing on plan-based scenarios rather than past experience; instructing them to connect past experiences to their predictions removed the optimism bias [SOURCED via abstract summary, [paper](https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366,_1994.pdf)] | Nate's appetite estimates will be optimistic. A log of past appetite vs actual is the fix (§6, stage 5). |
| **Parkinson's law** | The 1955 *Economist* essay opens, "It is a commonplace observation that work expands so as to fill the time available for its completion" [quote via search-result snippet; the Economist page returned 403 and a mirrored PDF would not load, so I did not read the primary text (weak provenance)] | The reason appetite must be a *ceiling*, since a generous one will fill itself. Note Parkinson's piece is satire about bureaucracy, not an experiment. |
| **Escalation / completion effect** | Keil et al.: the completion effect "provided the best classification of projects" [SOURCED, [MISQ abstract](https://aisel.aisnet.org/misq/vol24/iss4/4/)] | "I'm 80% there; one more week" |

### 3.4 Tactics, with evidence and an agent-era implementation

| Tactic | What the source says | Agent-era implementation [PROPOSAL] |
|---|---|---|
| **Fixed time, variable scope** | "When you have a deadline, all of a sudden you have to make decisions." The author's example: with one week left, "I can choose between fixing typos or adding a new section" (Shape Up ch. 3) | Every bet carries an appetite in days and an agent-token cap. Scope is the only variable. |
| **No-gos** | "if there's anything we're not doing in this concept, it's good to mention it here." Example: no WYSIWYG editing in a payment form, "given the appetite" (ch. 6) | Machine-readable no-go list in the pitch; the reviewer agent diffs every PR against it and flags matches. |
| **Rabbit-hole patching** | Walk the use case "in slow motion"; settle "a hard decision … in advance" (ch. 5) | Agents run the walkthrough *before* the bet. Unresolved items become the first work items. |
| **Scope hammering and nice-to-haves** | "Mark nice-to-haves with ~"; the ~ items "Usually … never get built" ([ch. 12](https://basecamp.com/shapeup/3.3-chapter-12), ch. 14) | The same tag in the task ledger; ~ items auto-expire at the ship gate rather than carry over (see icebox). |
| **Hill chart** | Work has an uphill "figuring out" phase and a downhill execution phase; the manager can check status without interrupting the team ([ch. 13](https://basecamp.com/shapeup/3.4-chapter-13)) | A per-scope "unknowns remaining" count that agents update. Sitting uphill for >50% of the appetite triggers a decision, not more work [ESTIMATE]. |
| **Circuit breaker** | "Teams have to ship the work within the amount of time that we bet. If they don't finish, by default the project doesn't get an extension." Rationale: it removes runaway projects, and "if a project doesn't finish in the six weeks, it means we did something wrong in the shaping" ([ch. 8](https://basecamp.com/shapeup/2.2-chapter-08)) | A hard stop at the appetite. Extension requires a *new pitch* at the next bet, not a verbal "just a few more days." |
| **No backlog; the "icebox"** | "Backlogs are a big weight we don't need to carry"; ideas that matter can be "purposefully revived" ([ch. 7](https://basecamp.com/shapeup/2.1-chapter-07)) | An icebox that is *not* searchable by agents by default, with a TTL (§6.1). This is the same point as MA §7.3's intake state and WIP ceiling. The "backlog" is a ledger problem (Yegge's ~2,000 beads) in miniature. |
| **Stop-doing list** | Jim Collins, *Good to Great* ch. 6, section "Start a 'Stop Doing' List" [SOURCED via search summary; I did not open the book or a primary page (weak)] | `NOT-DOING.md`, read by every agent at session start, kept under about 20 lines [ESTIMATE]. |
| **Minimal-change prompt** | −40% over-engineering across 14 models (Desai et al.) | A standing clause in the agent instructions: "Make the smallest change that satisfies the acceptance examples. Do not add tests, docs, types, error handling or refactors that are not in the pitch. If you believe one is needed, file it as a proposal." |
| **Boundary tools** | Constrained tools plus guidelines cut misbehaviours 32–52% (SWE-Misbehavior) | A file allow-list per bet; edits outside it need a one-line justification the reviewer agent checks. |
| **Outside view for estimates** | Kahneman & Lovallo: reference-class forecasting "bypasses optimism bias"; Flyvbjerg applied it to UK transport projects [SOURCED via search summary of [HBR "Delusions of Success"](https://portal.regenesys.net/course/discussions/editors/kcfinder/upload/files/HBR%20Delusions%20of%20Success%20-%20How%20Optimism%20Undermines%20Executives%E2%80%99%20Decisions.pdf) and [Flyvbjerg](https://doi.org/10.1080/09654310701747936); abstracts only] | A log of Nate's past appetite vs actual by bet type; the planning agent applies the median overrun to any new appetite before Nate accepts it. |

**Brooks's second-system effect and the "you will rebuild it" argument.** Brooks's own advice, per the same quotes page, is that an architect "cannot skip designing a second system, but he can be conscious of" the hazards. A concrete defense is the *appetite on v2*: a v2 gets its own pitch and its own smaller appetite, and cannot import the icebox wholesale [PROPOSAL].

**Where the human version of these tactics is thin.** Most evidence on scope tactics is practitioner testimony from one or two companies (Basecamp, a few agile consultancies). I found no controlled study showing that appetite-style fixed-time shaping reduces overruns [GAP]. Treat the combination as a well-motivated bet that Nate should measure (§6.3).

---

## 4. Perfectionism and fear of shipping

### 4.1 Psychology

**4.1.1 Perfectionism is multidimensional, and the dimension matters.**
- The two main higher-order dimensions come from the major scales (Hewitt & Flett's MPS; Frost et al.'s FMPS 1990; the Almost Perfect Scale). *Perfectionistic concerns* capture "critical and negative self-evaluations, excessive preoccupations with others' evaluations, expectations, and criticism, and an inability to experience satisfaction from even successful performance." *Perfectionistic strivings* means "setting and striving for excessively high personal standards," and "most researchers agree that perfectionistic strivings encompasses the less maladaptive features" [SOURCED, [Sirois et al. 2017](https://eprints.whiterose.ac.uk/id/eprint/112533/1/Sirois%20et%20al%20in%20press%20EJP%20Procrastination%20&%20Perfectionism%20meta-analysis.pdf), quoting definitions (accepted manuscript, from the search snippet); I did not open Frost et al. 1990 or Hewitt & Flett 1991 themselves].
- **Procrastination.** Sirois et al.'s meta-analysis: concerns r = .23 (k = 43, N ≈ 10,000), strivings r = −.22 (k = 38, N = 9,544); it also says the 2007 meta-analysis that treated perfectionism as one dimension had suggested "that perfectionism was unrelated to procrastination" [SOURCED, [abstract](https://onlinelibrary.wiley.com/doi/abs/10.1002/per.2098)]. Steel's 2007 review itself found the strongest procrastination predictors were task aversiveness, task delay, self-efficacy and impulsiveness, and framed them through temporal motivation theory [SOURCED, [Steel 2007](https://pubmed.ncbi.nlm.nih.gov/17201571)]. The theory's form (motivation rises with expectancy and value and falls with delay and impulsiveness) gives a mechanistic reason that **a ship date far in the future motivates less than one next week**, and that **a task that feels aversive (public judgment) loses to nearer rewards** [PROPOSAL: my application of the theory, not a tested claim].
- **Performance.** Evidence is mixed. Harari et al. 2018 find perfectionism has "sizable and consistent relationships with several organizationally relevant factors but an equivocal overall relationship with job performance" [SOURCED, [Harari et al.](https://www.apa.org/pubs/journals/releases/apl-apl0000324.pdf)]. A 2025 meta-analysis with a different dimension carve-up finds strivings r = .20 with performance and concerns r = −.03 (not significant), and both positively linked to hours worked [SOURCED, [Bellam et al. 2025](https://bpspsychub.onlinelibrary.wiley.com/doi/10.1111/joop.70050)]; that paper explicitly criticizes the earlier one's dimensions. Put together: **high standards are not the enemy; the enemy is the part that is about being evaluated**, and more hours are not the same as more shipped [PROPOSAL: my synthesis].
- **Clinical overlap.** Both dimensions relate to psychopathology (284 studies, 2,047 effect sizes), so extreme cases are a mental-health matter rather than a productivity-hacking one [SOURCED, [Limburg et al. 2017](https://onlinelibrary.wiley.com/doi/10.1002/jclp.22435)].
- **Is it getting worse?** Curran & Hill (2019): across 164 samples and 41,641 college students, "self oriented perfectionism, socially prescribed perfectionism, and other-oriented perfectionism have linearly increased" 1989–2016; socially prescribed perfectionism (the perception that others demand perfection) rose most, about 0.40 SD [SOURCED, [Curran & Hill](https://www.apa.org/pubs/journals/releases/bul-bul0000138.pdf)]. College samples in three Anglophone countries; no data on developers (weak transfer).
- **What helps.** A meta-analysis of 15 RCTs of CBT for perfectionism (N = 912, mean pooled age about 23) found large effects on concern over mistakes (g = 0.89) and clinical perfectionism (g = 0.87), a medium effect on personal standards (g = 0.57), and a small-to-medium effect on anxiety (g = 0.42) [SOURCED, [Galloway et al. 2022 accepted manuscript](https://discovery.ucl.ac.uk/id/eprint/10135087/2/Shafran_The%20efficacy%20of%20randomised%20controlled%20trials%20of%20cognitive%20behaviour%20therapy%20for%20perfectionism-%20a%20systematic%20review%20and%20meta-analysis_AAM.pdf)]. Separately, Sirois (2014) found trait procrastination associated with lower self-compassion (r = −.31) and higher stress across four samples (N = 768), with self-compassion mediating the procrastination-stress link [SOURCED via search summary of [Sirois 2014](https://eprints.whiterose.ac.uk/id/eprint/91791/)]. These are correlational. The implication is that **how Nate treats a missed ship date matters**: shame-driven rework loops plausibly feed avoidance (inference, not a tested claim) [PROPOSAL].

**4.1.2 Fear of judgment.** The spotlight effect (Gilovich, Medvec & Savitsky 2000): people overestimate how much others notice their actions and appearance (participants in an embarrassing T-shirt overestimated how many observers would remember it) [SOURCED via search summary of [the study](https://pubmed.ncbi.nlm.nih.gov/10707330/); abstract-level]. Whether this transfers to the launch of a product, where the audience is *looking for* a tool rather than looking at the founder, is untested [GAP]. A related 2024 paper by Yosopov, Saklofske, Smith, Flett and Hewitt links fear of failure and overgeneralization of failure to perfectionism and procrastination as mediators [[SAGE](https://journals.sagepub.com/doi/10.1177/07342829241249784); I could not load the page, so I rely on the title and a search summary (weak)].

**4.1.3 Sunk cost and escalation.** Arkes & Blumer (1985) showed people continue endeavors after investing money, effort or time even when the investment should not affect the decision, linked to wanting not to appear wasteful [SOURCED via search summary of [the paper](https://www.semanticscholar.org/paper/The-Psychology-of-Sunk-Cost-Arkes-Blumer/e4564b88ca2349962a707b76be4c75076ad6bd43)]. In software projects, Keil et al. found sunk cost was a significant predictor of escalation but "the completion effect" classified projects better [SOURCED, [MISQ](https://aisel.aisnet.org/misq/vol24/iss4/4/)]. **Two forms matter for Nate.** (a) *Continue* bias: keep polishing because so much has been spent. (b) *Completion* pull: nearly done, so skip the check. Astro Teller's "monkeys and pedestals" (via Duke) adds a diagnostic: "pedestal-building creates the illusion of progress rather than actual progress itself," and "when you're building pedestals, you are accumulating sunk costs that make it hard to quit" [SOURCED, [Duke](https://behavioralscientist.org/annie-duke-quit-mental-models-to-help-you-cut-your-losses/)]. **Agents shift the sunk-cost equation.** Agent effort is cheap, but Nate's *attention and review time* is not; a polished-looking feature still costs review and maintenance. Only the part of the investment that is Nate's attention is truly sunk [PROPOSAL, reasoning].

**4.1.4 What the literature does not show.** I found no empirical study of perfectionism and *shipping delays* in software developers, nor of solo makers. The closest, a cross-sectional study of software professionals, examines perfectionism, performance pressure, anxiety and self-esteem, not shipping [see [MDPI](https://www.mdpi.com/3034-8269/4/1/51/pdf), found in search, not opened (weak)]. [GAP]

### 4.2 Process fixes for "it's not ready"

| Fix | Primary source | What it actually claims | Caveat |
|---|---|---|---|
| **Earliest Testable / Usable / Lovable** | Kniberg: the skateboard-bike-car image says the point is to find "the cheapest and fastest way we can start learning," and he prefers "Earliest Testable Product" to "MVP" because "MVP" is ambiguous [SOURCED, [Crisp blog](https://blog.crisp.se/2016/01/25/henrikkniberg/making-sense-of-mvp)] | You deliver a *usable end-to-end whole* first, not a front wheel | A metaphor, not evidence |
| **Minimum Lovable Product** | Brian de Haaff (Aha!) argues for "lovable" over "viable" [SOURCED via search summary of [Aha!](https://www.aha.io/blog/the-minimum-lovable-product); I opened the page and confirmed the topic, not each claim] | Raise the quality bar for the first release to a small, delightful scope | A marketing concept from a vendor; no evidence that MLP outperforms MVP (weak) |
| **"Shipping is a feature"** | Spolsky: "A 50%-good solution that people actually have solves more problems and survives longer than a 99% solution that nobody has because it's in your lab where you're endlessly polishing the damn thing. Shipping is a feature. A really important feature. Your product must have it." [SOURCED, [Joel on Software, 2009](https://www.joelonsoftware.com/2009/09/23/the-duct-tape-programmer/)] | Delivery is a requirement, not a reward | An opinion piece about Netscape-era duct-tape programmers; the same essay says the shortcut applies in time-pressed contexts ("A lot of important code is like that") |
| **"If you are not embarrassed…"** | Reid Hoffman: "If you are not embarrassed by the first version of your product, you've launched too late." [SOURCED as attributed on [swissmiss](https://www.swiss-miss.com/2012/04/too-early.html) and [Say Yeah](https://sayyeah.com/digital-insights/if-you-are-not-embarrassed-by-the-first-version-of/); I did not locate Hoffman's original] | The first version should be *embarrassing*, not *humiliating* (the swissmiss commenter's distinction; the author did not say it) | Survivorship-biased aphorism. It says nothing about when the cost of embarrassment is high (§4.3). |
| **Compare to baseline** | Shape Up ch. 14: "If we aim for an ideal perfect design, we'll never get there. At the same time, we don't want to lower our standards"; shift "the point of comparison" to baseline [SOURCED] | Define done as *better than what exists today*, not as ideal | Practitioner testimony |
| **Circuit breaker / hard stop** | Shape Up ch. 8 (§3.4) | Making "no extension" the default converts "not perfect" into "we shaped it wrong" | One firm's policy |
| **Definition of Done** | The Scrum Guide ties the Increment to a commitment: "For the Increment it is the Definition of Done" [SOURCED, [Scrum Guide](https://scrumguides.org/scrum-guide.html)] | An explicit, shared bar for "finished" | The Guide does not say how to write a good one. See RE-DD §4.5 for DoR/DoD critiques. |
| **Walking skeleton / tracer bullets** | The thinnest end-to-end slice that is built, deployed and tested; tracer bullets are the same slice kept and extended [SOURCED via secondary pages: [Code Climate](https://codeclimate.com/legacy/kickstart-your-next-project-with-a-walking-skeleton); I did not locate Cockburn's or Hunt & Thomas's original (weak provenance)] | Deploy something end to end early so polishing happens on a live thing | |
| **A small, real first audience** | Nielsen: five users find about 85% of usability problems in one test, and "After the first study with five participants has found 85% of the usability problems, you will want to fix these problems in a redesign" [SOURCED, [NN/g](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)] | A bounded exposure (five people) is enough to learn most of what a bigger launch would | A planning heuristic that depends on assumptions; individual five-user tests vary widely (search summary) |
| **Staged delivery** | Larman and Boehm (MB §1.4) | Release in increments; harden at irreversibility boundaries | See MB; staged delivery is the formal version of this table |

### 4.3 The irreversibility exception (the nuance Nate's own docs supply)

"Ship embarrassing" and "ship fast" are advice for **reversible** releases. MB §4.1 found that for KDP/IngramSpark print-on-demand titles the print run is mostly *not* the point of no return, and that the genuinely one-way doors are things like pre-order commitments, shipped copies, money and identifiers. Perfectionism at *those* boundaries is rational caution, not pathology [PROPOSAL]. This resolves a tension that most "just ship it" advice ignores:

- **Reversible zone** (drafts, layout, proofs, internal tools, a live POD title that can be re-uploaded): enforce appetite, baseline comparison, and circuit breakers. Perfectionism here has no protective value.
- **Irreversible gates** (MB §4.3 G2: bulk print, pre-order, price, launch email, spend): *suspend* the "embarrassed" heuristic and the timebox; run the PR/FAQ, a premortem and Nate's evidence-packet review.

The practical test for whether polishing is rational: **"Could I fix this after release, at what cost, within what window?"** If yes at low cost, stop polishing. If no, polish until the gate checklist passes, then ship. This is the same test MB uses to place gates; the new point is that it also distinguishes *useful caution* from *avoidance* [PROPOSAL; no study tested this reframe].

### 4.4 Deadlines: what is and isn't known

- **Do not rely on Ariely & Wertenbroch (2002).** It was the headline evidence that deadlines (especially externally imposed ones) improve performance. Per Data Colada, a forthcoming replication in *Psychological Science* failed to reproduce Study 2; they then analyzed the original data files and concluded "the data in Studies 1 and 2 were tampered with" (their words; "Readers can review the evidence and draw their own conclusions"); Ariely and Wertenbroch asked the journal to retract. Ariely's statement: "The documentary record I have at my disposal today about those experiments isn't sufficient to answer the questions that have been raised" [SOURCED, [Data Colada 138, 2026-08-31](https://datacolada.org/138), [Ariely, 2026-08-07](https://danariely.com/dan-ariely-statement-on-2002-procrastination-study/)]. A web search listed a SAGE retraction notice dated September 2026; my fetch of it returned 403, so I have not read it. Data Colada says Wertenbroch "has never had access to any version of the data" (their phrasing: "To the best of our knowledge"), so this is not an accusation against him.
- **What survives.** The theoretical case that delay erodes motivation (Steel's temporal motivation theory), and the Shape Up/Scrum practitioner practice of fixed timeboxes. Bryan, Karlan & Nelson's review of commitment devices distinguishes hard commitments (monetary penalties or restrictions) from soft ones (labels, goals); field results are positive but the authors note the effect of a restrictive savings account may partly reflect the soft goal-labelling [SOURCED via search summary of [Bryan et al. 2010](https://houdekpetr.cz/%21data/public_html/papers/Bryan%20et%20al%202010.pdf); I did not open the paper (weak)]. Evidence on *deadlines for creative/software work specifically* is thin [GAP].
- **Finishing under time pressure.** Leroy (2009) found that switching tasks leaves "attention residue" and that finishing the prior task *under time pressure* helped people disengage; merely finishing it didn't [SOURCED via abstract summary, [Leroy 2009](https://doi.org/10.1016/j.obhdp.2009.04.002)]. This supports ending bets decisively rather than drifting, which matters for a human who context-switches between agents.

---

## 5. Patterns for forcing closure with limited attention

### 5.1 Pattern catalog with evidence grades

| Pattern | Mechanism | Evidence | Grade | Agent-era use |
|---|---|---|---|---|
| **WIP limits (Kanban)** | Cap items "started but not finished"; pull new work only when capacity frees | The Kanban Guide makes WIP control a core practice; Little's Law (average cycle time = average WIP ÷ average throughput) is a queueing identity [SOURCED, [Kanban Guide](https://kanbanguides.org/the-kanban-guide/2020.12/pdf/kanban-guide.v2020.12.en.pdf); Little's Law via a search summary, no primary source opened] | Strong in theory (the identity); practitioner evidence on effects | Limit active bets (stage 2 in §6) and items awaiting Nate |
| **Timeboxing** | A fixed duration forces trade-offs | Scrum Guide's timeboxed events; Shape Up's six-week cycle | Practitioner | Appetite per bet |
| **Parkinson's law** | Work expands to fill the time | An essay, not a study | Weak; useful as a design heuristic | Shorter appetite than feels comfortable |
| **Open-loop capture and next action (GTD)** | Decide the next action and project; clear the mind | The GTD site's workflow: "Is it actionable? If so, decide the next action and project" [SOURCED, [GTD](https://gettingthingsdone.com/what-is-gtd/)] | Practitioner. The *mechanism* is supported by Masicampo & Baumeister (2011): unfulfilled goals stay cognitively active, and specific plan-making eliminated the interference [SOURCED via search summary, [PubMed](https://pubmed.ncbi.nlm.nih.gov/21688924)] | Every bet ends each session with a written *next action* and who owns it |
| **Zeigarnik effect** | Unfinished tasks are remembered better | **2025 meta-analysis: "We found no memory advantage for unfinished tasks but found a general tendency to resume tasks."** [SOURCED, [Ghibellini & Meier](https://www.nature.com/articles/s41599-025-05000-w)] | **Not replicated for memory** (weak); the resumption tendency (Ovsiankina) holds | Don't build process on it. If anything, rely on the resumption tendency: leave an interrupted bet at an obvious next step. |
| **Implementation intentions** | "If situation X, then I will do Y" | d = .65, 94 tests, 8,461 participants [SOURCED via search summary of [Gollwitzer & Sheeran 2006](https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f)] | Strong (meta-analysis; much of the data is on health and academic goals, not creative work) | Pre-written triggers: "If the appetite ends and the pitch examples don't all pass, run the kill criteria; don't extend." |
| **OODA loop** | Observe, orient, decide, act, as a fast adaptive cycle | Osinga's scholarly reading, per a search summary: OODA is not merely a four-step decision cycle or a race to complete it fastest; orientation is the central filter, decisions are hypotheses and actions are tests [SOURCED via search summary of [Osinga](https://hdl.handle.net/1887/4211793); not opened] | Doctrinal, not experimental | Use for the *post-ship loop*, with "orient" as the explicit step in which Nate's priorities get updated |
| **Pre-commitment / commitment devices** | Bind your future self | Bryan et al. 2010 review (above); *Ariely & Wertenbroch retracted* | Moderate (financial commitments), weak for deadlines | Calendar-dated ship gate with a named irreversible consequence (e.g., a booked launch slot, a scheduled email) |
| **Public deadlines / announcing** | Social accountability | Gollwitzer et al. 2009: noticed identity-intentions got *less* subsequent action | Contested (weak) | Prefer a private artifact commitment (see §6) |
| **Kill criteria** | Pre-decide the conditions under which to quit | Duke: "The best quitting criteria combine two things: a state and a date." Form: "If I haven't done X by Y (time), I'll quit." Precommitting makes you "more likely to follow through, even when you are losing" [SOURCED, [Duke](https://behavioralscientist.org/annie-duke-quit-mental-models-to-help-you-cut-your-losses/)] | Practitioner/popular book; relies on pre-commitment and sunk-cost psychology | Field 7 of the pitch |
| **Premortem** | Imagine the failure already happened | Klein (2007) cites Mitchell, Russo & Pennington (1989), who found treating an outcome as certain produced more reasons for it; the "30%" claim overstates a study that counted *reasons*, not accuracy [SOURCED via search summary, [Mitchell et al.](https://onlinelibrary.wiley.com/doi/10.1002/bdm.3960020103)] | Weak as a quantified claim; plausible as a prompt | An agent-run premortem on every pitch (cheap) |
| **Task-switching cost** | Attention residue | Leroy (2009) (above) | Moderate | Batch Nate's interactions into scheduled windows |

### 5.2 What "limited attention" changes

The patterns above were developed for teams or for individuals managing their own work. A solo human directing agents has an unusual profile: *execution capacity is cheap and parallel; judgment capacity is one person's attention*. Three consequences [PROPOSAL, reasoning from the sources above]:

1. **The binding queue is the human's review queue, so WIP limits apply to *waiting on Nate*.** By Little's Law, if agents finish faster than Nate reviews, cycle time (to shipped) rises with queue length, not with agent speed. MA §7.3's needs-human budget (default 15) and the roughly-20-a-day clearing rate in MA §7.1 are the same constraint expressed two ways.
2. **Closure decisions must be cheap for Nate: binary, pre-written, and evidence-attached.** Kill criteria, the DoD checklist and the no-gos are decided *when Nate's attention is fresh and at the start*, then applied mechanically at the end. This is the "decide in advance" logic behind Duke's kill criteria and implementation intentions.
3. **Agents should absorb the "pedestal" work.** Anything that raises sunk-cost pressure without moving the pitch examples (polish, infra, side-refactors) should be refused or iceboxed by default, as a function of the pitch.

### 5.3 Where the patterns conflict

- **Appetite vs. perfectionism-as-quality.** A fixed time-box can force *lower quality* if scope is not also flexible. Shape Up's resolution is to keep quality fixed and cut scope ("I don't want to release a book with embarrassing typos, so I'll choose to reduce the scope"). Nate should do the same: **quality bar fixed per gate, scope variable.** [SOURCED for the practice; ch. 3]
- **Hard commitment vs. flexibility.** The circuit breaker may kill a project that would have succeeded with another week. Shape Up accepts this deliberately ("We intentionally create a risk that the project—as pitched—won't happen"). Nate should choose it explicitly: for *reversible* work, accept the circuit breaker; for work that approaches an irreversible gate, allow a *re-pitch*, not a silent extension.
- **Public deadlines vs. identity-intention backfire.** Resolved in §0 item 8: announce artifacts and dates to a bounded audience, not ambitions.

---

## 6. A solo-plus-agents protocol [PROPOSAL]

Everything in this section is a design proposal assembled from §1–5. None of it has been tested together. §6.3 says how to measure whether it works. Cross-references: RE-DD §5.3 (requirements gate), MB §4.3 (irreversibility gates), MA §7.3 (ledger limits), HSC (attention budget).

### 6.1 Stages

**Stage 0: Capture and icebox.** No commitment.
- Any idea goes into `ICEBOX.md` as one line, a trigger, and a date. Default reply to any raw idea: "Interesting. Maybe some day."
- The icebox is **not** semantically searchable by working agents by default and **expires**: items untouched for 60 days are archived (not deleted) [ESTIMATE: 60 days]. This keeps it out of the MA §7 ledger problem.
- Ideas re-enter only by being written as a pitch.

**Stage 1: Shape** (≤ 90 min of Nate; agents do the rest).
- Nate writes fields 1, 2, 3, 6, 7 of the pitch (§1.4) in ≤ 30 min [ESTIMATE]. If he cannot state a problem as a single incident, the idea goes back to the icebox.
- Agents run: independent solution sketches (§2.5), RE-DD §5.3 gap analysis (factual gaps closed by evidence; desire gaps raised), rabbit-hole scan, premortem, run-readiness check ("what done looks like / how it checks itself / what it may touch / what stops it / where it goes").
- Output to Nate: a **one-page diff** (RE-DD §5.3 step 7). He confirms or edits fields 4, 5, 8.
- **Irreversibility flag (field 8).** If yes: add a PR/FAQ, a physical or staged proof if applicable, and route to the MB §4.3 gates. If no: proceed under the default reversible rules.

**Stage 2: Bet.**
- Appetite is set as a number; the planning agent applies the median historical overrun for that bet type and shows Nate the adjusted figure before he accepts it [outside view, §3.4].
- **WIP cap:** at most 2 open bets at once, one of which is expected to be small [ESTIMATE]; at most 5 items waiting on Nate per bet (the MA §7.3 global ceiling of 15 stays as the outer limit) [ESTIMATE].
- Kill criteria and the no-go list are copied into the agents' task context. The ship date is entered on Nate's calendar with an external consequence where the pipeline has one (a scheduled slot, a printer's lead time).

**Stage 3: Build** (agents; Nate asynchronous).
- Standing clauses for agents [§3.4]: (a) *Make the smallest change that satisfies the acceptance examples; do not add tests, docs, types, error handling or refactors that are not in the pitch; propose them instead.* (b) *Edits outside the file allow-list need a one-line justification.* (c) *Any task you create must trace to a pitch element; otherwise file it to the icebox as a proposal.* This is a mechanical anti-yak-shaving rule.
- Tag must-haves vs nice-to-haves (`~`). Nice-to-haves are never built unless all must-haves pass and appetite remains.
- Agents maintain a **hill-style status**: unknown count per scope. A scope that is still "uphill" after half the appetite triggers a decision for Nate: cut scope, re-pitch, or kill [ESTIMATE: half].
- **Scope drift check, by T0 code, not by a model:** ratio of changed lines (or files) outside the allow-list or pitch-traceable tasks to total. If a change is much larger than the examples plausibly need, flag it rather than merge; Desai et al. found 1–1.5× the reference size had the best resolution rate, but that is an observed association on SWE-bench, so the threshold here is an [ESTIMATE] to tune.

**Stage 4: Close** (at or before the appetite).
- **Definition of done**, written at Stage 1 and checked by agents: all pass/fail/edge examples pass; the reviewer agent reports no no-go violations; the practice-agent gates (size, complexity, dependency) pass; a known-gaps list is written.
- **Compare to baseline, not ideal.** The reviewer agent produces a one-paragraph comparison: what Nate had before, what he has now, and which of the examples improved. The decision question is "Is this better than the baseline?" and not "Is this perfect?"
- **Known-gaps list.** Everything the agents consider imperfect goes onto a list Nate sees. This is the structured version of Hoffman's "embarrassed": it makes the embarrassment explicit and bounded, so the *unknown* flaws do not feel unbounded [PROPOSAL]. It also keeps the ~ items from vanishing silently.
- **Circuit breaker.** If examples don't pass by the appetite: no extension. Nate chooses among: ship what passes (cut scope), re-pitch with a new appetite (a new bet), or kill.
- **Irreversible gates:** apply the MB gate checklist. Timebox pressure is suspended there; the gate checklist, not the appetite, governs.
- **Ship to a real, bounded audience:** five users or a staged release, not a full launch, for any customer-facing change that is reversible (§4.2).

**Stage 5: Retro and calibrate** (≤ 15 min of Nate).
- Log: appetite, actual, scope cut, examples passed, items iceboxed, review minutes. This is the dataset for outside-view estimates (Buehler et al.: tying forecasts to past experience removed the bias).
- Update doctrine only through doctrine beads with sunsets (see roles-and-doctrine.md), not ad-hoc rules, so that this protocol does not itself become a Wheelhouse-style rule accumulation.

### 6.2 Where Nate's attention goes

| Touchpoint | Nate's task | Budget [ESTIMATE] |
|---|---|---|
| Stage 1 | Write the problem incident, appetite, examples, no-gos, kill criteria; read the one-page diff | ≤ 90 min per bet |
| Stage 2 | Accept or adjust the appetite; approve start | ≤ 10 min |
| Stage 3 | Answer only desire-gap questions and "uphill at half appetite" decisions | ≤ 15 min/day, batched |
| Stage 4 | Check the examples, known-gaps list and baseline comparison; make the ship/cut/re-pitch/kill call; review irreversible gates with the evidence packet | ≤ 30 min per bet, plus MB gate time |
| Stage 5 | Skim calibration log | ≤ 15 min |

If actual time exceeds these, the protocol's cost is higher than the evidence for it justifies; re-shape the protocol, not the person.

### 6.3 How to tell whether it works [PROPOSAL; all thresholds are ESTIMATEs]

Track per bet:
- **Appetite overrun ratio** (actual ÷ appetite). Target: median ≤ 1.0 by construction (circuit breaker); the real signal is the proportion that ship scope-cut vs killed vs re-pitched.
- **Scope drift:** share of merged lines/files outside pitch-traceable tasks. Target: below 10%.
- **Ship rate:** bets shipped ÷ bets started. If below about 60%, shaping is too loose, appetite is too small, or ideas are too big.
- **Nate minutes per bet** against §6.2.
- **Post-ship rework:** the share of shipped bets reopened within 30 days. Falling = shaping is working; rising with a high ship rate = the baseline bar is too low.
- **Perfectionism proxy:** count of bets with more than one extension request or more than two re-pitches. If it rises, review whether the bets are in the reversible or irreversible zone before concluding avoidance.

### 6.4 What this protocol deliberately does not do

- It does not claim to cure perfectionism. CBT-based treatment is the evidence-backed route for clinically significant perfectionism (§4.1.1); this protocol only removes the *structural* opportunities for polishing to substitute for shipping.
- It does not use the Zeigarnik effect, public accountability announcements or Ariely-style deadline-choice lessons, for the evidence reasons above.
- It does not require Nate to review specs; it requires him to review one page and a handful of binary decisions.

---

## 7. Relation to the earlier documents

| Earlier doc | Relationship |
|---|---|
| **RE-DD §4.6 and §5.3** (minimal artifact; gap pipeline) | **Extends.** §1.4's pitch adds *appetite*, *no-gos*, *kill criteria* and an *irreversibility flag* to the minimal artifact. RE-DD had non-goals; it lacked a time budget, which is the key lever for scope and perfectionism. |
| **RE-DD §4.5** (Definition of Ready critiques) | **Consistent.** The pitch is a "ready" test that is *bounded by a number*, not a checklist that can grow. |
| **MB §4 / §5** (irreversibility gating; "irreversibility theater") | **Depends on it.** §4.3 uses MB to avoid applying "ship embarrassing" at one-way doors. MB's red-flag checklist for theater should be applied to this protocol's field 8. |
| **MA §7** (ledger problem) | **Same disease, smaller scale.** The icebox TTL and non-default searchability are the solo version of MA §7.3's intake state and WIP ceiling. |
| **HSC** (attention limits; committees) | **Consistent.** The WIP cap on "waiting for Nate," and "independent ideation then Nate decides," follow HSC's single-decider principle. |
| **research-gaps.md §6** (requirements gate) | **Complementary.** The six-step gate there is the *checking* of a pitch; this doc is about producing one cheaply and bounding it. |

---

## 8. Gaps where sources ran out

1. **No controlled evidence for appetite / fixed-time shaping.** Everything about Shape Up is from its authors (Basecamp) and adopters' accounts. [GAP]
2. **Nothing on solo developers with agents.** I found no rigorous study of scope creep, abandonment or shipping among solo builders using AI agents; the "AI makes creep easier" claim is supported by benchmarks of *agent behaviour* (§3.2), not by studies of solo outcomes. Blog posts on "graveyards of vibe-coded projects" appeared in search but are anecdotal (weak) and were not cited. [GAP]
3. **No developer-specific perfectionism-and-shipping research** (§4.1.4). [GAP]
4. **Deadline evidence for creative or software work is thin**, and the best-known study is retracted (§4.4). [GAP]
5. **Solo design sprints and solo PR/FAQs have no published evaluations.** Both are team practices that I adapted. [GAP]
6. **Context-file evidence is early.** The ETH study tests resolution of SWE-bench-style tasks, not solo-founder product work. [GAP]
7. **Primary sources I could not open** (claims kept but weaker): Parkinson (1955), Economist; Collins, *Good to Great*; the SAGE retraction notice for Ariely & Wertenbroch; the Pragmatic Programmer / Cockburn originals for tracer bullets and walking skeleton; PubMed and some journal pages for abstract-only items (Arkes & Blumer, Bryan et al., Diehl & Stroebe, Mullen et al., Rosso, Flyvbjerg, Gilovich et al., Sirois 2014, Leroy 2009, Osinga, Yosopov et al.). Each is flagged where used.
8. **The claims attributed to Hoffman and to Steve Jobs ("real artists ship")** could not be traced to an original; I used the Hoffman quote only as an attributed aphorism and did not use the Jobs quote.
9. **Whether "perfectionistic strivings" is protective for *shipping*, as opposed to for performance and procrastination in general, is not established** [GAP]. §6 therefore keeps standards fixed and changes the comparison point rather than trying to reduce standards.

---

## 9. Source list

Shape Up: [ch. 3 Set Boundaries](https://basecamp.com/shapeup/1.2-chapter-03) · [ch. 5 Risks and Rabbit Holes](https://basecamp.com/shapeup/1.4-chapter-05) · [ch. 6 Write the Pitch](https://basecamp.com/shapeup/1.5-chapter-06) · [ch. 7 Bets, Not Backlogs](https://basecamp.com/shapeup/2.1-chapter-07) · [ch. 8 circuit breaker](https://basecamp.com/shapeup/2.2-chapter-08) · [ch. 12 Map the Scopes](https://basecamp.com/shapeup/3.3-chapter-12) · [ch. 13 Show Progress](https://basecamp.com/shapeup/3.4-chapter-13) · [ch. 14 Decide When to Stop](https://basecamp.com/shapeup/3.5-chapter-14)

Specification and agent practice: [Working Backwards PR/FAQ](https://workingbackwards.com/resources/working-backwards-pr-faq/) · [Intercom, Job Stories](https://www.intercom.com/blog/accidentally-invented-job-stories) · [Klement, Job Story](https://medium.com/the-job-to-be-done/replacing-the-user-story-with-the-job-story-af7cdee10c27) · [Cucumber, Example Mapping](https://cucumber.io/blog/bdd/example-mapping-introduction/) · [Barry O'Reilly, hypothesis-driven development](https://barryoreilly.com/explore/blog/how-to-implement-hypothesis-driven-development/) · [spec-kit spec-driven.md](https://raw.githubusercontent.com/github/spec-kit/main/spec-driven.md) · [Kiro feature specs](https://kiro.dev/docs/specs/feature-specs/) · [Kiro Analyze Requirements](https://kiro.dev/docs/specs/analyze-requirements/) · [Claude Code best practices](https://code.claude.com/docs/en/best-practices) · [Claude Code memory](https://docs.claude.com/en/docs/claude-code/memory) · [agents.md](https://agents.md/) · [Böckeler (Fowler site)](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html) · [Adzic, LinkedIn](https://www.linkedin.com/pulse/spec-driven-development-revenge-waterfall-bdd-taken-gojko-adzic-imquf) · [Gloaguen et al., Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988)

Ideation: [GV Design Sprint](https://www.gv.com/sprint/) · [LEANSTACK Lean Canvas](https://leanstack.com/lean-canvas) · [Product Talk, Opportunity Solution Tree](https://www.producttalk.org/opportunity-solution-tree/) · [Diehl & Stroebe 1987](https://doi.org/10.1037//0022-3514.53.3.497) · [Mullen et al. 1991](https://doi.org/10.1207/s15324834basp1201_1) · [Rosso 2014](https://journals.sagepub.com/doi/10.1177/0170840613517600)

Scope creep and agents: [Desai et al., Don't Over-Engineer It](https://arxiv.org/abs/2612.04613) · [FeatBench](https://arxiv.org/pdf/2509.22237) · [SWE-Misbehavior](https://arxiv.org/html/2610.18206) · [Capers Jones](https://totalmetrics.com/function-points-downloads/Function-Points-Litigation-Capers-Jones.pdf) · [Keil, Mann & Rai 2000](https://aisel.aisnet.org/misq/vol24/iss4/4/) · [Brooks quotes page](https://pages.cs.wisc.edu/~param/quotes/man-month.html) · [Yak shaving, MIT AI Lab 2000](https://projects.csail.mit.edu/gsb/old-archive/gsb-archive/gsb2000-02-11.html) · [Buehler et al. 1994](https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366,_1994.pdf)

Perfectionism and procrastination: [Sirois et al. 2017](https://onlinelibrary.wiley.com/doi/abs/10.1002/per.2098) · [Steel 2007](https://pubmed.ncbi.nlm.nih.gov/17201571) · [Curran & Hill 2019](https://www.apa.org/pubs/journals/releases/bul-bul0000138.pdf) · [Harari et al. 2018](https://www.apa.org/pubs/journals/releases/apl-apl0000324.pdf) · [Bellam et al. 2025](https://bpspsychub.onlinelibrary.wiley.com/doi/10.1111/joop.70050) · [Limburg et al. 2017](https://onlinelibrary.wiley.com/doi/10.1002/jclp.22435) · [Galloway et al. 2022](https://discovery.ucl.ac.uk/id/eprint/10135087/2/Shafran_The%20efficacy%20of%20randomised%20controlled%20trials%20of%20cognitive%20behaviour%20therapy%20for%20perfectionism-%20a%20systematic%20review%20and%20meta-analysis_AAM.pdf) · [Sirois 2014](https://eprints.whiterose.ac.uk/id/eprint/91791/) · [Gilovich et al. 2000](https://pubmed.ncbi.nlm.nih.gov/10707330/) · [Arkes & Blumer 1985](https://www.semanticscholar.org/paper/The-Psychology-of-Sunk-Cost-Arkes-Blumer/e4564b88ca2349962a707b76be4c75076ad6bd43)

Shipping: [Kniberg, Making sense of MVP](https://blog.crisp.se/2016/01/25/henrikkniberg/making-sense-of-mvp) · [Aha!, Minimum Lovable Product](https://www.aha.io/blog/the-minimum-lovable-product) · [Spolsky, The Duct Tape Programmer](https://www.joelonsoftware.com/2009/09/23/the-duct-tape-programmer/) · [swissmiss, Hoffman quote](https://www.swiss-miss.com/2012/04/too-early.html) · [Scrum Guide](https://scrumguides.org/scrum-guide.html) · [NN/g, five users](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/) · [Code Climate, walking skeleton](https://codeclimate.com/legacy/kickstart-your-next-project-with-a-walking-skeleton)

Closure: [Kanban Guide](https://kanbanguides.org/the-kanban-guide/2020.12/pdf/kanban-guide.v2020.12.en.pdf) · [GTD](https://gettingthingsdone.com/what-is-gtd/) · [Ghibellini & Meier 2025](https://www.nature.com/articles/s41599-025-05000-w) · [Masicampo & Baumeister 2011](https://pubmed.ncbi.nlm.nih.gov/21688924) · [Gollwitzer & Sheeran 2006](https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f) · [Gollwitzer et al. 2009](https://www.socmot.uni-konstanz.de/sites/default/files/09_Gollwitzer_Sheeran_Seifert_Michalski_When_Intentions_.pdf) · [Bryan, Karlan & Nelson 2010](https://houdekpetr.cz/%21data/public_html/papers/Bryan%20et%20al%202010.pdf) · [Data Colada 138](https://datacolada.org/138) · [Ariely statement](https://danariely.com/dan-ariely-statement-on-2002-procrastination-study/) · [Duke, Behavioral Scientist](https://behavioralscientist.org/annie-duke-quit-mental-models-to-help-you-cut-your-losses/) · [Leroy 2009](https://doi.org/10.1016/j.obhdp.2009.04.002) · [Mitchell et al. 1989](https://onlinelibrary.wiley.com/doi/10.1002/bdm.3960020103) · [Osinga, Science, Strategy and War](https://hdl.handle.net/1887/4211793) · [Kahneman & Lovallo, HBR](https://portal.regenesys.net/course/discussions/editors/kcfinder/upload/files/HBR%20Delusions%20of%20Success%20-%20How%20Optimism%20Undermines%20Executives%E2%80%99%20Decisions.pdf) · [Flyvbjerg](https://doi.org/10.1080/09654310701747936)

**Link check, 2026-12-04 (ET):** all 73 URLs were requested with curl (browser user-agent). 56 returned 200. Three PubMed links returned 203 with a cookie wall (they load in a browser; I read their abstracts through search results, not the page). The following returned 403 to curl because of publisher or bot blocking, so I did **not** read them directly and every claim from them is marked "via search summary" or "abstract only": Wiley (Sirois 2017, Mitchell et al. 1989, Limburg et al. 2017), Bellam et al. 2025 (Wiley/BPS), SAGE (Rosso 2014, Yosopov et al. 2024), Taylor & Francis (Diehl & Stroebe rebuttal), the MDPI software-professionals study, the doi.org links for Flyvbjerg and Mullen et al., and Medium (Klement). Sirois 2017's definitions were quoted from the open White Rose accepted manuscript, which I could not re-download as a file in this session (the search tool returned its text). Gollwitzer & Sheeran 2006 and Arkes & Blumer 1985 link to a repository record and a Semantic Scholar page rather than the DOI, because DOIs containing parentheses break Markdown links. The SAGE retraction notice for Ariely & Wertenbroch is deliberately not linked because I could not open it.

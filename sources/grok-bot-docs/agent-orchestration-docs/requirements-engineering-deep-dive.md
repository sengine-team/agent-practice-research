# Requirements Engineering Deep Dive: Specifying for Agents When Human Attention Is the Bottleneck

*Continuation of agent-orchestration-docs. Written 2026-12-04 (ET). Builds on research-gaps.md §3 and §6. That material is referenced here, not repeated.*

**Tags.** **[SOURCED]**: a claim backed by the linked source, which loaded when checked on 2026-12-04 unless noted. **[PROPOSAL]**: a design recommendation for Nate. **[ESTIMATE]**: a number I chose; it is not measured. **[GAP]**: the sources ran out.
**Quote policy.** Text inside quotation marks is copied from the linked source. Gall's and Ashby's wording differs between sources, and the variants are shown below. Anything else is paraphrase and is labelled as such.

---

## 0. The problem, restated

Nate is one person. Compute is cheap and his attention is not. A spec process designed for agents therefore has to satisfy three constraints:

1. Minimize what Nate must write.
2. Maximize what agents can find on their own: gaps (something missing), unknowns (something nobody knows yet), and ambiguities (something with more than one reading).
3. Get the answers from Nate's actual understanding, not from the model's view of what a typical user would want.

The literature covers (1) and (2) more thoroughly than I expected, and as far back as 1980. It is weakest on (3) for one structural reason: **no source I found claims that anyone other than the stakeholder can validate intent.** That conclusion runs from Zave & Jackson's 1996 completion criteria to Kiro and Lahiri in 2026 (§4.1; research-gaps.md §3.6 item 6).

---

## 1. Classic requirements engineering (1980s–90s)

### 1.1 What the standards defined as a "good" spec

| Source | Content | Relevance to agents |
|---|---|---|
| **IEEE 830-1998** ([PDF mirror, KU](https://people.eecs.ku.edu/~hossein/Teaching/Stds/0830.pdf)) | Eight SRS qualities: correct, unambiguous, complete, consistent, **ranked for importance and/or stability**, verifiable, modifiable, traceable [SOURCED]. "Unambiguous" means "every requirement stated therein has only one interpretation" and, at minimum, "a single unique term" per product characteristic. This is an early form of ubiquitous language [SOURCED]. | Already covered in research-gaps.md §3.1 via its successor, ISO 29148. Two details from the 830 text matter here and are expanded in §1.2. |
| **Boehm 1984**, "Verifying and validating software requirements and design specifications," *IEEE Software* ([DOI](https://doi.org/10.1109/ms.1984.233702)) | Four criteria. **Completeness**: no TBDs, no undefined references. **Consistency**: including traceability. **Feasibility**: lifecycle benefit exceeds cost, *including risk resolution*. **Testability**: specific, unambiguous, quantitative [SOURCED, from abstracts and secondary summaries; IEEE Xplore blocks fetches]. | Feasibility is defined in risk terms, so Boehm treated "is this spec good enough?" as an economic question as early as 1984. |
| **Boehm 1981**, *Software Engineering Economics* ([flylib excerpt](https://flylib.com/books/en/3.219.1.103/1/); [NASA error-cost-escalation report](https://ntrs.nasa.gov/api/citations/20100036670/downloads/20100036670.pdf?attachment=true)) | On large projects, a requirements error costs roughly 100× more to fix in maintenance than in the requirements phase [SOURCED]. | This curve justified the waterfall front-load. §1.4 shows it is contested. |
| **INCOSE Needs & Requirements Manual / GtWR v4** ([INCOSE webinar 168](https://www.incose.org/wp-content/uploads/2026/01/webinar_168_wheatcraft_guide_to_writing_requirements_version_4.pdf); [INCOSE LA V&V deck](https://www.incose.org/wp-content/uploads/legacy/los-angeles/2024-06_vnv_across_lifecycle.pdf)) | Needs and requirements are separate artifacts. The customer owns an "Integrated Set of Needs," which defines scope. Requirements are developer-facing design inputs transformed from those needs. "Needs are validated against their source or lifecycle concepts"; "Requirements, design, and realized system are validated against the integrated set of needs" [SOURCED, quoted from the LA V&V deck]. Rules R1–R42 are covered in research-gaps.md §3.1. | **This maps directly onto Nate's pipeline.** His intent statement and examples are the Integrated Set of Needs. The agents' expanded spec is the requirements. The one-page diff validates requirements against needs [PROPOSAL]. |

### 1.2 IEEE 830 already had two mechanisms close to Nate's pipeline

**(a) A TBD protocol.** "Any SRS that uses the phrase 'to be determined' (TBD) is not a complete SRS." The standard accepts that a TBD is "occasionally necessary." When used, it should come with "a description of the conditions causing the TBD (e.g., why an answer is not known)" and "a description of what must be done to eliminate the TBD, who is responsible for its elimination, and by when it must be eliminated" ([830 §4.3.3.1](https://people.eecs.ku.edu/~hossein/Teaching/Stds/0830.pdf)) [SOURCED].
→ An *unknown* in Nate's gap list should carry exactly those four fields: why it is unknown, what resolves it, an owner, and a deadline. An auto-default is a TBD whose owner is an agent and whose resolution is "revisit on trigger X" [PROPOSAL].

**(b) Ranking by stability.** Stability "can be expressed in terms of the number of expected changes to any requirement." Necessity has three classes: essential, conditional, optional. The standard says ranking helps "customers give more careful consideration to each requirement, which often clarifies any hidden assumptions they may have" [SOURCED, same PDF §4.3.5].
→ Nate's *irreversibility* ranking has a 1998 precedent. 830's stability axis asks how likely a requirement is to change. Irreversibility asks how much it costs if the guess is wrong. **A single ranking needs both axes** (§5.2) [PROPOSAL].

### 1.3 How waterfall-era practitioners handled ambiguity and unknowns

| Technique | What it does | Can an agent do it? |
|---|---|---|
| **Heninger 1980, A-7E requirements** ([DOI](https://doi.org/10.1109/tse.1980.230208); UMD PDF mirror returned 500 to curl and 403 to fetch) | Kept two lists side by side: *fundamental assumptions*, believed invariant, and *possible changes*. Per a search summary of the paper, reviewers rejected all but a few of the assumptions, and each rejected assumption became a listed possible change [SOURCED via secondary summary; primary text not loaded]. | **Yes.** This is the earliest "assumption ledger" I found. It is also a warning: when the stakeholder actually reviewed the assumption list, most items turned out not to be invariant. Agents' own lists of what they assume will hold should be expected to have a similar error rate [ESTIMATE: no agent data]. |
| **Parnas & Clements 1986**, "A rational design process: how and why to fake it" ([PDF](https://users.ece.utexas.edu/~perry/education/SE-Intro/fakeit.pdf)) | A requirements document exists partly so that "we want to avoid making requirements decisions accidentally while designing the program," because programmers "are very often not familiar with the application." Acceptance criteria for the document include "Where information is not available before development must begin, the areas of incompleteness should be explicitly indicated." On authorship: "users are rarely equipped to write such a document. Instead, the software developers must produce a draft document and get it reviewed and, eventually, approved by the user representatives." The authors also record "all of the design alternatives that we considered and rejected" [SOURCED]. | **Parnas supports Nate's division of labor:** the builders draft and the user approves a diff. Parnas also names the main failure: *accidental requirements decisions made during design*. In an agent system, those are silent gap-fills made mid-implementation. A one-time front door does not catch them (§5.3) [PROPOSAL]. |
| **Gause & Weinberg 1989**, *Exploring Requirements* ([review, exampler.com](http://exampler.com/testing-com/writings/reviews/gause-exploring.html); [Dorset House contents](https://www.dorsethouse.com/books/ercontents.html)) | **"Mary had a little lamb" heuristic**: read a requirement repeatedly, stressing a different word each time, and note each alternative meaning. **Ambiguity poll**: ask several stakeholders the same concrete quantitative question; a spread of answers reveals different interpretations [SOURCED: the heuristic is worked through in Marick's review; the poll comes from secondary summaries, and the book's Part V has a chapter titled "Ambiguity Metrics"]. Marick's review adds: "premature rigor will lead to overlooked requirements" [SOURCED]. | **Both can be mechanized.** The heuristic becomes a T1 prompt that stresses each word and lists alternative readings. The ambiguity poll becomes asking N model samples or families to answer a concrete question about the spec, with variance as the signal. This is the same idea as the divergence probe in research-gaps.md §6 step 5, which therefore has a 1989 precedent [PROPOSAL]. |
| **Zave & Jackson 1996/97**, "Four dark corners of requirements engineering" ([PDF](http://www.pamelazave.com/4dc.pdf); [ACM](https://dl.acm.org/doi/10.1145/237432.237434)) | Statements are sorted into *requirements* R (optative: what we want), *domain knowledge* K (indicative: facts about the environment), and *specifications* S (implementable). The core relation is S, K ⊢ R: the specification plus true domain knowledge must entail the requirements [SOURCED]. The paper also warns about **goal regress**: given only a goal, engineers widen it without limit. Their zoo-turnstile example goes from "deny entrance to people who haven't paid" to the zoo's profitability, and so on. Their remedy is to also give engineers the *subject matter* as designations of observable phenomena, which bound the space of solutions [SOURCED]. | **This is the most useful classical result for this question** (see §4.1). It implies that an intent statement with no subject-matter designations invites goal regress, which for an agent means scope creep and gold-plating [PROPOSAL]. |
| **Volere** (Robertson & Robertson) ([Getting Started PDF](https://www.volere.org/wp-content/uploads/2018/12/VolereGettingStarted.pdf); [Ten Tests](https://www.volere.org/ten-tests-for-requirements/)) | Each requirement has a **fit criterion**: a quantified, objective measure that a tester can apply. The **Quality Gateway** checks completeness, measurability, traceability, consistency, relevance, correctness, ambiguity, viability, solution-boundness, gold-plating, and scope creep before a requirement enters the spec [SOURCED via search summary of both pages]. | Most Quality Gateway tests overlap with the T0/T3 form gate in research-gaps.md §6 step 4. The new tests are **gold-plating and scope creep**. Agents tend to *add* requirements while gap-filling, so these two checks matter more for agents than for humans [PROPOSAL]. |
| **Gilb Planguage** ([Syque summary](https://www.syque.com/quality_tools/tools/Tools104.htm); [Malotaux](https://www.malotaux.eu/nrmc.php?id=planguage)) | Each quality requirement gets Scale (unit), Meter (how it is measured), and Must/Tolerable (the failure threshold) versus Goal (the target) [SOURCED]. | A T3 agent can draft Scale and Meter. **Only Nate can set Must versus Goal**, because the threshold is a statement of value [PROPOSAL]. |
| **Gotel & Finkelstein 1994**, requirements traceability ([PDF](http://www.gotel.net/research/GOTEL94%20An%20Analysis%20of%20the%20Requirements%20Traceability%20Problem.pdf)) | Distinguishes **pre-RS traceability** (where a requirement came from, how it was refined, and who said it) from post-RS traceability (requirement to design, code, and test). From the abstract, based on studies with "over 100 practitioners": "the majority of the problems attributed to poor requirements traceability are due to inadequate pre-RS traceability" [SOURCED, quoted]. | The weak link for agents is pre-RS traceability: *did Nate say this, or did an agent infer it?* Post-RS links (requirement → bead → commit → test) are close to free in a bead system [PROPOSAL: every requirement line carries `origin: nate | agent-default | agent-inferred-from:<evidence>`]. |
| **Brooks 1986/87**, "No Silver Bullet" ([quotation page](https://www.thomasalspaugh.org/pub/fnd/quotationsSWD.html)) | "The hardest single part of building a software system is deciding precisely what to build." Paraphrasing the essay's surrounding argument: clients usually cannot specify fully until they try a version, so Brooks recommends rapid prototyping and incremental growth [SOURCED: quote verified on page; argument is paraphrase]. | Agents make prototypes nearly free. That moves the bottleneck to deciding what Nate wants, which is Brooks's essential difficulty. |

### 1.4 The cost-escalation curve is weaker than its reputation [SOURCED]

- Bossavit's *Leprechauns of Software Engineering* traces how the "100×" figure spread through citation chains without new data ([Leanpub prelude](https://leanpub.com/read/leprechauns/leanpub-auto-prelude-software-engineerings-telephone-game); [Model View Culture](https://modelviewculture.com/pieces/the-making-of-myths)).
- **Menzies et al. 2016/17, "Are delayed issues harder to resolve?"**, studied 171 projects from 2006–2014 and found no consistent "delayed issue effect." The largest increase they observed was about 3×, not exponential. The effect may exist only for some project types, such as very large or high-assurance systems ([arXiv 1609.04886](https://arxiv.org/abs/1609.04886); [EMSE DOI](https://doi.org/10.1007/s10664-016-9469-x)).
- **What follows for Nate.** Cost to fix varies by *kind* of decision, not just by phase. That supports ranking gaps by irreversibility rather than front-loading everything [PROPOSAL]. It also cuts against the instinct that every requirement must be settled before work starts.

### 1.5 Functional vs non-functional requirements

- **Glinz 2007, "On Non-Functional Requirements"** ([PDF](https://files.ifi.uzh.ch/rerg/amadeus/publications/papers/RE07_Glinz.pdf)) identifies definition, classification, and representation problems with the FR/NFR split. Authors disagree on what counts as an NFR and whether constraints are included [SOURCED via search summary].
- **Glinz 2008, "A Risk-Based, Value-Oriented Approach to Quality Requirements,"** *IEEE Software* ([PDF](https://files.ifi.uzh.ch/rerg/amadeus/publications/papers/Glinz_IEEE_Sw_2008.pdf); the host has a TLS certificate issue and loads with `curl -k`; [DOI](https://doi.org/10.1109/ms.2008.31)) **is the closest thing to a formal sufficiency threshold for quality requirements that I found.** [SOURCED, all quotes verified in the PDF]
  - **Value**: "the benefit of reducing development risk … minus the cost of specifying the requirements."
  - **Representation should match risk**, along a five-step ladder:
    1. **Omission**, when there is "implicit shared understanding".
    2. **Qualitative.**
    3. **By example**, when parties "have sufficient shared understanding to generalize properly from examples".
    4. **Partially quantified.**
    5. **Fully quantified**, for "high risk".
  - **Factors that set the risk:**
    - criticality, defined as stakeholder importance × impact
    - quantification effort
    - validity of the measurement
    - **distinctiveness**
    - **shared understanding**
    - **reference systems**: "it might be much cheaper to specify a quality requirement by referring to the reference system's corresponding quality"
    - **length of feedback cycle**: "the shorter the feedback cycle … the less verification and rework costs you can save through upfront requirements engineering"
    - customer–supplier trust
    - certification.
  - **A guard:** risk-based representation "must not be misused as an excuse for treating quality requirements sloppily … you cannot assess quality requirements that haven't been elicited previously." Glinz recommends using a quality model as a checklist to cover areas that stakeholders don't raise on their own.
- **What this means for agents** [PROPOSAL]:
  - **Feedback cycles are minutes, not months.** By Glinz's own factor, the payoff of upfront specification falls for anything that is reversible and quickly observable. That supports auto-defaulting.
  - **"Omission" is only valid with shared understanding, and a fresh agent has none.** Shared understanding with Nate has to be *built*, through a persistent preference and taste memory (memory-architecture.md). Until it exists, the omission rung is not available.
  - **Reference systems are the cheapest spec Nate can write** ("like X's onboarding, but…"). Glinz gives formal backing for "make it like X" as a legitimate requirement form.
  - **Run an ISO 25010 quality-characteristic sweep as a T1 checklist** so that NFRs Nate never mentions still get a ranked line in the gap list.

### 1.6 What still holds for agents (summary)

| Holds | Why |
|---|---|
| The TBD protocol, stability ranking, and assumption ledger (830, Heninger) | These are bookkeeping, and agents can do bookkeeping at near-zero cost [PROPOSAL] |
| Developers draft, the user approves (Parnas) | This matches Nate's role [SOURCED → PROPOSAL] |
| The R/K/S split and S, K ⊢ R (Zave & Jackson) | It shows which gaps agents can close themselves (K) and which they can't (R) (§4.1) [PROPOSAL] |
| Ambiguity polls and stress-reading (Gause & Weinberg) | Both can be mechanized as multi-sample divergence [PROPOSAL] |
| Risk-proportional representation (Glinz) | It is a principled rule for how much Nate must write [PROPOSAL] |
| **Weakened:** "freeze before build" and the 100× curve | Menzies; Boehm's own sweet-spot work (§4.3) |

---

## 2. Systems thinking: why the spec cannot be uniform

### 2.1 Gall (*Systemantics* 1975, later *The Systems Bible*)

**Gall's Law, with wording variance [SOURCED].**
- **Wikiquote** gives the 1975 p.71 text as: "A complex system that works is invariably found to have evolved from a simple system that worked. The inverse proposition also appears to be true: A complex system designed from scratch never works and cannot be made to work. You have to start over, beginning with a working simple system." ([Wikiquote](https://en.wikiquote.org/wiki/John_Gall))
- **Wikipedia's Gall's law article** ends differently: "…cannot be patched up to make it work. You have to start over with a working simple system." It notes that the law is preceded by "A simple system may or may not work." ([Wikipedia](https://en.wikipedia.org/wiki/Gall%27s_law))
- The two wordings likely come from different editions. I could not resolve which is which against a primary text **[GAP]**.

**Other laws, as listed on [Wikipedia: Systemantics](https://en.wikipedia.org/wiki/Systemantics) citing Gall 1978 [SOURCED from that list, not from the book]:**
- "complex systems usually operate in a failure mode"
- "in complex systems, malfunction and even total non-function may not be detectable for long periods, if ever"
- "The crucial variables are discovered by accident"
- "The mode of failure of a complex system cannot ordinarily be predicted from its structure"
- "The real world is what is reported to the system"
- "Loose systems last longer and work better"
- "Control of a system is exercised by the element with the greatest variety of behavioral responses"

Wikipedia also says Gall's law has been called "essentially an argument in favour of underspecification" and notes it has been invoked against AI agents quickly building over-architected systems [SOURCED, Wikipedia's characterization].

**An unverified attribution.** "Systems work because they fail" (or similar) is often attributed to Gall. I found it neither in the Wikipedia list nor in targeted searches. It is **not used here [GAP]**.

**What this means for specs** [PROPOSAL]:
1. **"Crucial variables are discovered by accident"** and **"mode of failure … cannot … be predicted from its structure"** directly undercut *pre-ranking* gaps by irreversibility on a system that does not exist yet. For a new, complex system, an agent's irreversibility estimates are guesses about failure modes, and Gall says those are unpredictable. The safeguard is to build a working simple system first, then rank gaps against observed behavior.
2. **A spec for a new system should describe the *simple working system*, not the target.** That means a walking skeleton (Patton, research-gaps.md §3.1) plus invariants. The full target behavior is discovered by growing it.
3. **"The real world is what is reported to the system"** is a warning about the gap list itself. Nate sees only what the gap analysis reports. Gaps the analysis never finds do not exist from his point of view. This is the main structural risk in his pipeline (§5.3).
4. **"Loose systems last longer"** argues for specifying *interfaces and invariants* tightly and *behavior inside the boundaries* loosely. That is contract-first design (§4.4).

### 2.2 Beer's Viable System Model, and Ashby

**VSM pieces that matter here** [SOURCED]:
- **System 1** is the operational units.
- **System 3** handles control and the "resource bargain": autonomy is granted in return for accountability ([cybernetic-futures, ch. 9](https://wiki.cybernetic-futures.org/pure-vsm/part-02-the-viable-system-model/ch09-system-three-and-three)).
- **System 3\*** is the audit channel. It is "sporadic rather than a perpetual routine" and goes straight to operations by agreement (same source, citing Beer, *Diagnosing the System*, 1985). Metaphorum describes it as: "The Three Star channel represents — sporadic — high-variety intervention in actual operations. Audit is a typical 3* function" ([Metaphorum appendix](https://metaphorum.org/wp-content/uploads/2022/09/Appendix-Diagnosing-the-System.pdf)).
- The Cavendish VSM guide says 3\* spot checks keep System 1 from "pulling the wool over their eyes," and that "All channels must have requisite variety" ([Cavendish PDF](http://www.users.globalnet.co.uk/%7erxv/orgmgt/vsm.pdf)).
- The Beer Memorial Lecture text states the Conant–Ashby theorem as "every good regulator of a system must contain a model of that system," and describes 3\* as able to "delve into detail without taking over and micro managing" ([studylib](https://studylib.net/doc/9031028/the-first-stafford-beer-memorial-lecture)).

**Ashby's law, with wording variance [SOURCED].**
- **cybernetic-futures.org** says Ashby (1956, §11/7, p.207) wrote "only variety in R can force down the variety due to D; variety can destroy variety." It attributes the popular "only variety can absorb variety" to Beer, *Brain of the Firm*, 2nd ed., p.308 ([Ashby's law as written](https://cybernetic-futures.org/tapas/ashbys-law-as-written/); [the law we quote is not the law Ashby wrote](https://cybernetic-futures.org/chapter/the-law-we-quote-is-not-the-law-ashby-wrote/)).
- **theintuitiveself.org** has the excerpt as "…only variety can destroy variety" ([page](https://www.theintuitiveself.org/legacy/website/author/memoir/supplements/requisite_variety.html)). The two sources disagree on that word.
- **The panarchy.org copy of the 1956 text** includes: "R's capacity as a regulator cannot exceed R's capacity as a channel of communication" ([panarchy](https://panarchy.org/ashby/variety.1956.html)).

**What this means for specs** [PROPOSAL]:
1. **Nate is the regulator with the smallest channel.** By Ashby's channel-capacity statement, he cannot regulate more variety than he can take in. Of the ways to manage variety, only two are open to him: *attenuate* what reaches him (the one-page diff, the 15-per-day cap) and *amplify* his variety by giving agents rules and examples that encode his preferences. **The spec artifact is his variety amplifier, and the diff is his attenuator.** Nate's pipeline is a variety-engineering design, and the VSM supports it.
2. **Conant–Ashby applied in both directions.** For agents to fill gaps "from Nate's actual understanding," they have to *contain a model of Nate*: a persistent, versioned preference and taste model. Without it, gap-filling uses the model's population prior, which is exactly what Kobalczyk et al. warn about (§4.2). Building that model is required, not optional.
3. **Auto-defaults are System 1 autonomy under a resource bargain.** The bargain is: you may default anything scoring below threshold, and you are accountable via the defaults ledger. **A 3\* audit of auto-defaults should be sporadic sampling, not routine review.** That fits Beer and the anti-bureaucracy findings in research-gaps.md §4.
4. **Gall's control law echoes Ashby.** "Control … is exercised by the element with the greatest variety of behavioral responses." In an agent system, that element is the agents, not Nate. If his spec does not constrain the *structure* of their choices (per Meadows below), they control the system in practice.

### 2.3 Meadows: leverage points as a gap-severity axis

The list runs from least to most effective: 12 parameters, 11 buffers, 10 stock-and-flow structure, 9 delays, 8 negative feedback, 7 positive feedback gain, 6 information flows, 5 rules, 4 self-organization, 3 goals, 2 paradigm, 1 transcending paradigms ([Solutions Journal](https://thesolutionsjournal.com/leverage-points-places-to-intervene-in-a-system/); [Wikipedia](https://en.wikipedia.org/wiki/Twelve_leverage_points)) [SOURCED].

Verified quotes [SOURCED, Solutions Journal]:
- "Numbers, the sizes of flows, are dead last on my list of powerful interventions"
- "changing these variables rarely changes the behavior"
- "Parameters become leverage points when they go into ranges that kick off one of the items higher on this list"
- Paradigms are "the great big unstated assumptions"
- "Paradigms are the sources of systems"

**What this means for specs** [PROPOSAL]:
- **Classify every gap by leverage level, separately from irreversibility.**
  - A *parameter* gap (timeout, page size, default sort) is the safest kind to auto-default, as long as it is not near a threshold that triggers a higher level.
  - A *rule*, *information-flow*, or *goal* gap ("who can see X", "what counts as done", "optimize for speed or correctness") changes system behavior even when the code is cheap to revert. Downstream work builds on it, which is what escalation-and-adr.md calls the precedent effect.
- **Rule:** gaps at Meadows levels 6–1 are surfaced to Nate regardless of their irreversibility score. Levels 12–7 are auto-defaultable when the score is ≤ 3.
- Paradigm gaps ("the great big unstated assumptions") are the hardest to detect. An agent cannot list an assumption it does not know it holds. This is Gall's F.L.A.W. and the Orchid finding again (research-gaps.md §3.2).

### 2.4 Simple vs complex systems need different specs

| Situation | How to spec it | Sources |
|---|---|---|
| **Clear/Complicated** (Cynefin): cause and effect are knowable in advance | Front-load: EARS requirements, examples, fit criteria. Agents can gap-analyze against domain knowledge (K). | [Snowden & Boone, HBR 2007](https://hbr.org/2007/11/a-leaders-framework-for-decision-making); [Wikipedia: Cynefin](https://en.wikipedia.org/wiki/Cynefin) [SOURCED: clear = sense-categorize-respond, complicated = sense-analyze-respond, complex = probe-sense-respond] |
| **Complex**: cause and effect are clear only in retrospect | Spec **probes and guardrails, not behavior**: the walking skeleton, invariants and must-nots, the interface contract, and what signal decides keep or kill. Rank gaps *after* the first probe runs. | Cynefin; Gall's Law; Brooks' prototyping argument [PROPOSAL] |
| **Large and critical** | More upfront investment is justified (Boehm sweet spot moves past 30%, §4.3) | [Boehm et al. INCOSE 2010](https://web.mst.edu/lib-circ/files/Special%20Collections/INCOSE2010/Architected%20Agile%20Solutions%20for%20Software%20Reliant%20Systems.pdf) [SOURCED] |
| **Requirements and architecture shaping each other** | Twin Peaks: develop both at once. Candidate architectures expose missing requirements. Nuseibeh cites Boehm's IKIWISI ("I'll Know It When I See It"): "Requirements often emerge only after users have had an opportunity to view and provide feedback on models or prototypes." | [Nuseibeh 2001 PDF](https://oro.open.ac.uk/2213/1/00910904.pdf); Swartout & Balzer 1982, "On the inevitable intertwining of specification and implementation" ([DOI](https://doi.org/10.1145/358557.358572)) [SOURCED] |

**Implication** [PROPOSAL]: Nate's pipeline should first classify each initiative by domain. A greenfield product idea is Complex: the spec is a probe, and gap analysis runs again after the skeleton works. A feature on a mature, well-understood codebase is Complicated: the full pipeline runs before building.

---

## 3. Agile-era methods: discovering the spec through examples

research-gaps.md §3.1 gives the basic description of story mapping, BDD, Specification by Example, and ubiquitous language. This section adds what is **new and mechanizable**.

### 3.1 Example Mapping (Wynne, 2015) is the most directly relevant technique

From [cucumber.io, "Introducing Example Mapping"](https://cucumber.io/blog/bdd/example-mapping-introduction/) [SOURCED, all quotes verified]:
- **Four card types**:
  - yellow: the story
  - blue: rules
  - green: examples
  - red: "questions about scenarios where nobody in the conversations knows what the right outcome is. Or assumptions we're making in order to progress."
  - Deferred stories are also captured.
- **Readiness signals that are close to mechanical**:
  - "A table covered in red (question) cards tells us that we still have a lot to learn about this story."
  - "A table covered in blue (rule) cards tells us that this story is big and complicated."
  - "A rule with many examples might be over-complex."
- **The key heuristic**: "When the outcome (Then) is unclear, you don't have an example, you have a question."
- **On unknowns**: "Instead of letting everyone share their opinion about what they think the outcome should be, simply capture the question and move on … You've just turned an unknown unknown into a known unknown."
- **Timebox and readiness vote**: a well-understood story maps in "about 25 minutes." After that, "a quick thumb-vote … Even if there are some questions remaining, you might think they're minor enough that you can resolve them as you go. Let the group decide."
- **On the product owner's time**: Wynne says the product person should spend their energy in the mapping session and let others write the Gherkin, then give feedback with the question "Is that how I would have written it?" He also writes: "Respect their time."

**How to mechanize it** [PROPOSAL]:
1. **Agents build the example map; Nate only resolves the red cards.** A T3 agent extracts rules (blue) from the intent, generates examples (green) under each rule, and whenever it *cannot confidently state the Then*, writes a red card instead of guessing. Wynne's heuristic thus becomes a mechanical rule: **if the agent cannot predict the outcome, it asks rather than defaulting.**
2. **Readiness metrics computed by T0 code**: red cards per rule, rules per story, and examples per rule. Thresholds, all [ESTIMATE]:
   - more than 3 open red cards on any rule means not ready
   - more than 7 rules means split the story
   - more than 6 examples on one rule means split the rule
3. **"Is that how I would have written it?"** is Wynne's own validation step, and it is the same thing as Nate's one-page diff. The product person reviews a spec drafted by others rather than writing one. This is the strongest agile-era support for his pipeline.

### 3.2 Specification by Example (Adzic, 2011): which parts can be mechanized

Adzic's process patterns are: derive scope from goals, specify collaboratively, illustrate using examples, refine the specification, automate validation without changing the specification, validate frequently, and evolve living documentation ([gojko.net](https://gojko.net/books/specification-by-example/); [key process patterns summary](https://docslib.org/doc/3657514/specification-by-example-key-process-patterns)) [SOURCED].

| Pattern | Can agents do it? [PROPOSAL] |
|---|---|
| Derive scope from goals | **Partly.** Agents can propose scope. The goal and its bounds come from Nate (Zave & Jackson's goal regress). |
| Specify collaboratively | This is the *one irreplaceable human step*. In Nate's pipeline it shrinks to writing examples plus reviewing the diff. |
| Illustrate using examples | **Mostly.** Agents can generate boundary and edge examples from Nate's seed examples. Each generated example is a *claim* until Nate or the evidence confirms it. |
| Refine the specification | **Yes.** Strip UI and implementation detail, deduplicate, and normalize to the ubiquitous language. |
| Automate validation without changing the spec | **Yes.** Agents turn examples into tests; T0 checks that the test wording matches the example. |
| Validate frequently / living documentation | **Yes.** CI keeps the spec executable. |

### 3.3 BDD/Cucumber, ATDD, and Three Amigos

- **ATDD** means business, development, and test perspectives write acceptance tests *before* implementation. The Agile Alliance lists it as also known as Story Test-Driven Development, Specification by Example, or BDD, and calls the collaboration "Three Amigos" ([Agile Alliance: ATDD](https://agilealliance.org/glossary/atdd/); [Three Amigos](https://agilealliance.org/glossary/three-amigos/)) [SOURCED].
- **Three Amigos for agents** [PROPOSAL]: the developer and tester roles can be played by agents from *different model families*, which also serves as the divergence probe in research-gaps.md §6 step 5. The product role cannot be delegated. Nate plays it only for red cards.

### 3.4 Ubiquitous language (Evans)

- One precise vocabulary per bounded context, used in conversation, docs, and code. Using it consistently exposes ambiguities and drives the model to evolve ([Fowler: UbiquitousLanguage](https://martinfowler.com/bliki/UbiquitousLanguage.html); [Fowler: BoundedContext](https://martinfowler.com/bliki/BoundedContext.html)) [SOURCED].
- **Mechanizable** [PROPOSAL]:
  - A T0 glossary check: undefined nouns in the spec become red cards. This combines 830's "single unique term" with Zave & Jackson's "each atomic term must be designated or defined."
  - A T1 synonym detector that flags "user/customer/account" drift.
  - When Nate's intent statement uses a term the glossary lacks, that is the highest-value cheap question to ask him. It costs him one line and closes a whole class of ambiguity.

### 3.5 Story mapping (Patton)

research-gaps.md §3.1 and §6 step 2 cover it. The addition here: the walking skeleton is the "working simple system" in Gall's sense, so story mapping and Gall's Law recommend the same first release [PROPOSAL]. ([jpattonassociates](https://jpattonassociates.com/story-mapping/) blocks automated fetches; the page exists.)

### 3.6 What can be mechanized, overall

| Task | Tier | Confidence |
|---|---|---|
| Form lint (EARS, INCOSE rules, glossary) | T0 | High [SOURCED: Paska and Smella numbers in research-gaps.md §3.4] |
| Rule extraction and example generation from seed examples | T3 | Medium [ESTIMATE] |
| Red-card generation when the outcome can't be predicted | T3 | **Low.** It depends on calibrated self-knowledge, which the LLM literature says is weak (§4.2) [SOURCED] |
| Ambiguity detection by multi-sample or multi-family divergence | T2×2 | Medium. This has the best-founded design (EIG, §4.2) but is unvalidated on Nate's workload [PROPOSAL] |
| Resolving optative questions (what Nate wants) | Nate | Cannot be mechanized [SOURCED: Zave & Jackson; Lahiri 2026; Kiro] |
| Resolving indicative questions (facts about code and environment) | T1–T3 plus tools | High if evidence exists [PROPOSAL] |

---

## 4. The design question: minimal human artifact and the sufficiency threshold

### 4.1 Is there a formal "requirements sufficiency threshold"?

**Not under that name [GAP].** I found no standard or paper that defines a numeric "sufficiency threshold" for requirements. I did find six partial formalizations:

| # | Formalization | What it decides | Source |
|---|---|---|---|
| 1 | **Zave & Jackson completion criteria**: "If the five following criteria are satisfied, then requirements engineering, in the strongest sense, is complete." (1) R validated as acceptable to the customer and "as a whole … expressing all the customer's desires"; (2) K validated as true of the environment; (3) S is implementable (it does not constrain the environment, does not use unshared phenomena, and does not refer to the future); (4) a proof that S, K ⊢ R; (5) a proof that S and K are consistent. | Binary: complete or not. Criteria 1–2 need validation; 3–5 can be mechanized. | [4dc.pdf §6.3](http://www.pamelazave.com/4dc.pdf) [SOURCED, quoted] |
| 2 | **Glinz value rule**: represent each quality requirement so that (risk reduction − specification cost) is as large as possible. | *How much* to specify, per requirement | [Glinz 2008](https://files.ifi.uzh.ch/rerg/amadeus/publications/papers/Glinz_IEEE_Sw_2008.pdf) [SOURCED] |
| 3 | **Boehm "how much architecting is enough"**: a COCOMO II RESL sweet spot, calibrated on 161 projects (§4.3) | *How much* upfront effort, per project | [Boehm et al. 2010](https://web.mst.edu/lib-circ/files/Special%20Collections/INCOSE2010/Architected%20Agile%20Solutions%20for%20Software%20Reliant%20Systems.pdf) [SOURCED] |
| 4 | **Value of Information (VoI)** for agents: ask only when the expected utility gain exceeds the user's cognitive cost | *Whether to ask*, per question | Dong et al., ACL 2026 ([PDF](https://aclanthology.org/2026.acl-long.1987.pdf)) [SOURCED] |
| 5 | **Expected information gain (EIG)** question selection: Bayesian experimental design over the space of solutions | *Which question to ask* | Kobalczyk et al. 2025 ([arXiv 2502.04485](https://arxiv.org/abs/2502.04485)) [SOURCED] |
| 6 | **Definition of Ready, the example-mapping thumb-vote, spec-kit's 5-question cap** | Informal or fixed gates | §4.5; research-gaps.md §3.4 |

**The surprising result.** Zave & Jackson's 1996 criteria divide work almost exactly along the line Nate needs. **Domain knowledge K (indicative statements: "the API returns 429 under load," "users log in through SSO") can be validated by agents** against code, docs, logs, and experiments. **Requirements R (optative statements: "it should degrade gracefully," "admins can see X") can be validated only by the customer.** Once those two are validated, the remaining checks are proofs or lint, which are mechanical.

**Implication** [PROPOSAL]: before ranking by irreversibility, the gap analysis should **tag each gap K (indicative) or R (optative).**
- **K-gaps go to agents with tools.** They are resolved by evidence and never reach Nate unless the evidence conflicts or is missing.
- **R-gaps are the only kind that can need Nate.** Even then, only some of them do (§5.2).

This one split probably removes a large share of what would otherwise reach Nate's queue [ESTIMATE: 30–60% of raw gaps are indicative, based on the nature of codebase questions; unmeasured].

### 4.2 What the LLM clarification literature adds (beyond research-gaps.md §3.2)

- **Dong et al. (ACL 2026), "Value of Information: A Framework for Human–Agent Communication"** ([PDF](https://aclanthology.org/2026.acl-long.1987.pdf)) [SOURCED, from the abstract and introduction]:
  - The decision to clarify or commit depends on **three factors: query ambiguity, task risk, and cognitive load on the user.**
  - They criticize confidence-threshold methods as "brittle" and say such methods "fail to account for the varying stakes of different decisions."
  - Their approach is parameter-free and matched or beat the best manually tuned baselines across 20 Questions, medical diagnosis, flight booking, and e-commerce, by "up to 1.36 utility points higher in high-cost settings."
  - They note: "No amount of model capability can resolve this ambiguity without external input; the agent must ask."
- **Kobalczyk et al. 2025, "Active Task Disambiguation with LLMs"** ([arXiv](https://arxiv.org/abs/2502.04485)) [SOURCED]:
  - They frame clarification as Bayesian experimental design.
  - "Generating effective clarifying questions requires LLM agents to engage in a form of meta-cognitive reasoning, an ability LLMs may presently lack."
  - Their method samples *candidate solutions* and picks the question that best splits them, which "shifts the load from implicit to explicit reasoning about the space of viable solutions."
  - In code generation, answers come from *executing* candidate solutions against the question, with no extra LLM calls.
  - The introduction warns that when "user intentions deviate from that of the average population on which the internal LLM preference model has been trained," the agent risks misalignment.
- **Fakhoury, Lahiri et al. (TiCoder), *IEEE TSE* 2024** ([MSR page](https://www.microsoft.com/en-us/research/publication/interactive-code-generation-via-test-driven-user-intent-formalization/); [arXiv 2208.05950](https://arxiv.org/html/2208.05950v2)) [SOURCED via search summary]:
  - The agent proposes tests and the user approves or rejects them. In a 15-programmer study, this significantly improved users' ability to evaluate AI code and lowered cognitive load.
  - With idealized feedback, pass@1 improved by about 38–46% within five interactions.
- **Lahiri, "Intent Formalization: A Grand Challenge…"** (MSR RiSE blog, 2026-03-05) ([blog](https://risemsr.github.io/blog/2026-03-05-shuvendu-intent-formalization/)) [SOURCED]:
  - "since there is no oracle for specification correctness other than the user, we need semi-automated metrics that can assess specification quality."
  - He frames intent formalization as a spectrum: lightweight tests, then full specs, then DSLs.

**What this means for Nate** [PROPOSAL]:
- (a) **Irreversibility is only one of the three VoI factors.** His pipeline ranks by task risk alone. It needs a P(default is wrong) term (ambiguity) and a question-cost term (§5.2).
- (b) **Do not ask the model whether it is unsure.** Sample candidate solutions or tests and measure where they *disagree* (EIG). That is cheaper and better founded than self-reported uncertainty.
- (c) **Have Nate approve or reject agent-proposed tests (TiCoder) rather than write examples from scratch.** Reviewing a concrete test is lower cognitive load than writing one.

### 4.3 How much upfront work Boehm's data justifies [SOURCED]

From [Boehm et al., INCOSE 2010](https://web.mst.edu/lib-circ/files/Special%20Collections/INCOSE2010/Architected%20Agile%20Solutions%20for%20Software%20Reliant%20Systems.pdf):
- The COCOMO II RESL factor is "calibrated along with 22 others to 161 project data points." Rework is "an exponential function of project size."
- A 10-KSLOC project shows a "rework penalty of 14%" between minimal and thorough architecting and risk resolution. A 10,000-KSLOC project shows 91%.
- For 100 KSLOC, the sweet spot is about 20% of effort. Rapid change moves it to about 10%, or 15% after the cost penalty: "high investments in architecture and other documentation do not have a positive return on investment due to the high costs of documentation rework for rapid-change adaptation." High assurance moves it to over 30%.
- The sweet spots are "relatively flat 'sweet regions' extending 5-10%."

**What this means** [PROPOSAL, ESTIMATE]:
- Most of Nate's beads are small units with fast feedback, which puts them in the small, volatile corner. There, thin specs are justified by the data.
- Work that touches the security boundary, data model, money, or external interfaces is in the high-assurance corner. There, more upfront spec pays even on small work.
- The flat sweet region suggests that the *precise* threshold matters less than having *two regimes*.

### 4.4 Contract-first design

- **Design by Contract** (Meyer 1992, [PDF](https://se.inf.ethz.ch/~meyer/publications/computer/contract.pdf)) [SOURCED]:
  - A precondition is what the caller must satisfy.
  - A postcondition is what the routine guarantees.
  - A class invariant holds for every instance and is preserved by every exported routine.
- **Consumer-driven contracts** (Robinson 2006, [martinfowler.com](https://martinfowler.com/articles/consumerDrivenContracts.html)) [SOURCED via summary]:
  - Providers derive contracts from consumers' tested expectations.
  - Each consumer's contract is "non-authoritative" and "incomplete."
  - The combined provider contract is complete for those consumers and changes as their expectations change.
- **What this means** [PROPOSAL]:
  - Contracts are the cheapest place to concentrate Nate's attention, because interfaces carry the most irreversibility (precedent effect, blast radius). This matches Gall's "loose systems last longer."
  - Nate should specify *contracts and invariants*. Agents can fill in behavior inside them.
  - Consumer-driven contracts show how this can be mechanized: each consuming bead states its expectations as tests, and the provider's contract is their union. Agents can maintain that union. Nate reviews only changes that *break* an existing consumer.

### 4.5 Definition of Ready and its critiques

- The Scrum Guide does not include a Definition of Ready. Scrum.org warns it can become a contract and add overhead, and recommends backlog refinement instead ([Scrum.org](https://www.scrum.org/resources/blog/why-isnt-definition-ready-described-scrum-guide)) [SOURCED via summary].
- **Mike Cohn** ([Mountain Goat](https://www.mountaingoatsoftware.com/agile/the-dangers-of-a-definition-of-ready)) [SOURCED, quoted]:
  - He calls a DoR "a big, burly bouncer standing at the door of the iteration."
  - Rules requiring something "be 100 percent finished" make it "a huge step towards a sequential, stage-gate approach."
  - For most teams, "I do not recommend using a definition of ready."
  - If one is used: "Favor guidelines rather than rules." The possible exception is hard external dependencies.
- **INVEST** (Wake 2003: Independent, Negotiable, Valuable, Estimable, Small, Testable; [XP123](https://xp123.com/invest-in-good-stories-and-smart-tasks/)) [SOURCED]. Note the "N": a story is *negotiable* and is not meant to be a complete spec.
- **What this means for agents** [PROPOSAL]:
  - Cohn's objection is that a gate stops activities from overlapping. That cost is mostly a *human* cost (idle people, batching). For agents, a hard gate on *form* (T0 lint) costs almost nothing.
  - His objection does apply to **gates on Nate's attention**. A rule that "every gap must be resolved by Nate before build" would turn the factory into a queue, which is exactly Yegge's few-hundred-beads-blocked-on-him outcome (research-gaps.md §3.6 item 5).
  - So: **hard gates on form, a guideline gate on content.** Work starts with open red cards as long as each one has a default, an owner, and a revisit trigger (830's TBD protocol).

### 4.6 The minimal human artifact [PROPOSAL]

Built from §1–4. Every field earns its place by closing a class of gap that agents cannot close.

| Field | Why only Nate can supply it | Source |
|---|---|---|
| **Intent**: 1–3 sentences on the goal | An optative statement | Zave & Jackson R |
| **Subject-matter bounds**: which users, data, surfaces, and systems are in scope | Prevents goal regress and scope creep | Zave & Jackson (zoo turnstile); Volere gold-plating test |
| **Non-goals and must-nots**: 2–5 lines | Counter-examples resolve more ambiguity than positive examples; also feeds R-gap detection | Adzic; research-gaps.md §6 step 3 |
| **Key examples**: pass, fail, and edge; 3–7 total | "Illustrate using examples"; the clearest carrier of intent | Adzic; Wynne |
| **Reference system** (optional): "like X, except Y" | The cheapest form of a quality requirement | Glinz 2008 |
| **Certainty tag per line**: `tentative` or `decided` | Lets agents weigh confidence; works like 830's stability rank | 830 §4.3.5; existing doc convention |

Excluded: NFR quantification (agents propose Scale and Meter; Nate sets only Must for surfaced items), architecture, and glossary entries (agents propose them and Nate approves in the diff).

[ESTIMATE: 10–20 minutes of Nate's time per initiative-level spec, plus 3–5 minutes per diff review. I have no data, so measure it.]

---

## 5. Assessment of Nate's proposed pipeline

**The pipeline:** (1) Nate writes a thin intent statement plus pass, fail, and edge examples. (2) Agents run a gap analysis listing assumptions, unknowns, and ambiguities, ranked by irreversibility. (3) Low-irreversibility gaps are auto-defaulted. (4) High-irreversibility gaps are surfaced. (5) Nate reviews a one-page diff.

### 5.1 Where the literature supports it

| Pipeline element | Support | Strength |
|---|---|---|
| Thin intent plus examples instead of a full spec | Adzic (examples as the spec); Wynne; Glinz "by example" rung; Boehm sweet spot for small, volatile work; Gall's law as underspecification; Brooks (clients can't fully specify up front) | **Strong** [SOURCED] |
| Agents draft, Nate approves a diff | Parnas & Clements ("developers must produce a draft … approved by the user"); Wynne ("Is that how I would have written it?"); TiCoder (approving tests lowers cognitive load) | **Strong** [SOURCED] |
| Listing assumptions and unknowns explicitly | Heninger's assumption and change lists; 830's TBD protocol; Parnas ("areas of incompleteness should be explicitly indicated"); Wynne's red cards | **Strong; this practice dates to 1980** [SOURCED] |
| Ranking by irreversibility | 830 ranked by stability and necessity; Glinz's criticality = importance × impact; Menzies: cost-to-fix varies by issue, not uniformly by phase; Boehm sweet spot depends on criticality | **Moderate.** The idea of risk-proportional attention is well supported. Irreversibility *as the only key* is not (§5.2). [SOURCED → PROPOSAL] |
| Auto-defaulting low-stakes gaps | Glinz omission and qualitative rungs; Wynne ("minor enough that you can resolve them as you go"); Cohn (guidelines, not gates); VSM resource bargain (System 1 autonomy with accountability) | **Moderate.** Valid only with shared understanding (Glinz) and an audit channel (Beer's 3\*). |
| A one-page diff as the human interface | Ashby (Nate's channel capacity limits his regulation); INCOSE (validate requirements against needs) | **Strong in principle** [SOURCED → PROPOSAL] |

### 5.2 Where the literature contradicts it, with fixes [PROPOSAL unless marked]

**C1. Irreversibility alone is the wrong ranking key.**
- **Problem.** Under VoI, the expected cost of a wrong default is P(wrong) × cost(wrong). The decision to ask also depends on what asking costs Nate (Dong et al. 2026). Ranking by irreversibility alone has two failure modes:
  - It surfaces highly irreversible gaps whose answer is obvious, which wastes Nate's attention.
  - It auto-defaults reversible gaps that are highly ambiguous and recur often. Taste and style decisions are the typical case: each one is cheap to undo, but together they set the product's character. That is Meadows' "parameters … kick off one of the items higher on this list," and Yegge's taste backlog.
- **Fix.** Compute a surface score:

  `surface = P(default wrong) × irreversibility(0–5) × leverage_multiplier × recurrence`

  Then compare it against a per-day attention budget, which is the existing 15/day cap.
  - P(wrong) comes from divergence across samples or families (EIG), not from the model's self-report.
  - leverage_multiplier is 1 for Meadows levels 12–7 and 3 for levels 6–1. [ESTIMATE on the multipliers.]
  - Regardless of score, always surface items at irreversibility ≥ 4 (escalation-and-adr.md H1) and Meadows levels ≤ 3 (goals and paradigms).

**C2. Agents cannot reliably find their own gaps.**
- **Evidence.** Orchid and ReqElicitGym (research-gaps.md §3.2) and Kobalczyk et al. ("meta-cognitive reasoning, an ability LLMs may presently lack") [SOURCED]. Gall: "The real world is what is reported to the system," and crucial variables are "discovered by accident" [SOURCED]. A gap list ranked by its own author has unknown *recall*. Nate's diff validates only what was surfaced, and everything else becomes an implicit approval.
- **Fixes.**
  - (a) Detect gaps by divergence, not introspection: different families draft tests, then compare where their tests disagree (EIG; research-gaps.md §6 step 5).
  - (b) Run an ISO 25010 quality-characteristic sweep so silent NFRs still appear (Glinz's guard).
  - (c) Keep a **defaults ledger**: every auto-default is logged with its origin tag (Gotel & Finkelstein pre-RS traceability) and a revisit trigger.
  - (d) Run a **3\* sporadic audit**: Nate sees a random sample of auto-defaults each week (5–10% [ESTIMATE]), plus any default later reversed by rework. The hit rate calibrates the threshold.

**C3. Irreversibility can't be estimated reliably before a system exists.**
- **Evidence.** Gall: failure mode "cannot ordinarily be predicted from its structure." Cynefin: in the complex domain, cause and effect are clear only in retrospect [SOURCED]. Heninger: when the stakeholder reviewed the assumption list, most supposed invariants turned out not to be [SOURCED via summary].
- **Fix.** For Complex-domain or greenfield work, run the pipeline twice: once on the intent to build the walking skeleton, and again on the skeleton's observed behavior. Ranking is much more reliable once something exists to observe.

**C4. Gap analysis at the front door misses accidental decisions made during implementation.**
- **Evidence.** Parnas ("avoid making requirements decisions accidentally while designing"); Swartout & Balzer and Twin Peaks (specification and implementation intertwine) [SOURCED].
- **Fix.** Every implementing bead that makes a choice not traceable to the spec emits a gap record into the same ledger, a "mid-build red card." The T0 hook enforces this: a diff that touches a public interface, a schema, or auth without a linked requirement is blocked.

**C5. Examples without rules underdetermine intent.**
- **Evidence.** Wynne separates rules (blue) from examples (green), says some rules need no examples, and flags a rule with many examples as "over-complex" [SOURCED]. A few pass/fail/edge examples fit many different rules. That is the same problem as overfitting in program synthesis [PROPOSAL; not specifically sourced].
- **Fix.** Agents infer candidate *rules* from Nate's examples and show them as one line each in the diff ("Inferred rule: refunds only within 30 days. Correct?"). Approving a rule is cheap for Nate and closes a whole family of examples.

**C6. "Auto-default" assumes agents share Nate's understanding, and at first they don't.**
- **Evidence.** Glinz's omission rung requires "implicit shared understanding." Conant–Ashby: a good regulator must contain a model of the system. Kobalczyk et al. warn about population priors [SOURCED].
- **Fix.** Keep a versioned **Nate preference model**: decisions he made in past diffs, indexed by topic, stored in memory-architecture.md's durable tier. Each auto-default must cite either a precedent from that model or an explicit population-prior flag. Defaults flagged as population-prior get a higher P(wrong). The auto-default rate should then rise over time as shared understanding builds. If it doesn't, the memory isn't working.

**C7. The diff omits defaults that were never surfaced.**
- **Evidence.** Zave & Jackson criterion 1: R must be validated "as a whole." A diff of only high-irreversibility items does not validate the whole [SOURCED → PROPOSAL].
- **Fix.** The page has three parts:
  - **(A)** surfaced decisions, with recommended options
  - **(B)** a one-line count, "N auto-defaults applied," with the three most recurrent shown and a link to the ledger
  - **(C)** inferred rules (C5)

  Nate's approval covers (A) and (C) explicitly and (B) by exception.

### 5.3 The resulting pipeline [PROPOSAL]

This complements research-gaps.md §6; it does not replace it.

0. **Classify the domain** as Complicated or Complex (Cynefin). Complex work gets a skeleton-first loop.
1. **Nate writes the minimal artifact** (§4.6).
2. **T0 form gate**: research-gaps.md §6 step 4, plus a glossary check (undefined term → red card) and Volere gold-plating and scope checks against the subject-matter bounds.
3. **T3 example-map build**: infer rules, generate examples per rule, and write a red card wherever the Then can't be predicted.
4. **Divergence probe** (T2 × 2 families, EIG-style): candidate tests and solutions; disagreements become red cards with an estimated P(wrong).
5. **Classify each red card**:
   - **K (indicative)**: resolve with tools and evidence; escalate only if the evidence is missing or contradictory.
   - **R (optative)**: score with the C1 formula.
6. **Auto-default** R-cards below threshold, each citing a preference-model precedent or flagged as population prior. Log them with 830 TBD fields (why unknown, how resolved, owner, revisit trigger).
7. **One-page diff** in three parts (C7). Surfaced items are capped by the daily attention budget.
8. **Build. Mid-build red cards** go into the same ledger (C4).
9. **3\* audit**: a weekly random sample of auto-defaults goes to Nate. Measure the defaults later reversed by rework, the auto-default override rate, and Nate's minutes per spec. Tune the threshold. This produces research-gaps.md §6 step 6's measurement.

**Success signals** [ESTIMATE, to be tuned]:
- Override rate on sampled auto-defaults below 10%.
- Reworked requirements traced to an unsurfaced default below 5% of beads.
- Nate's review time per diff under 5 minutes.
- Auto-default share rising month over month (the preference model is working).

---

## 6. Gaps where the sources ran out

1. **No formal "requirements sufficiency threshold" by that name** in the standards (830, 29148, INCOSE) or the RE literature I could reach. The closest are Zave & Jackson's completion criteria (binary), Glinz's value rule (qualitative), Boehm's RESL sweet spot (project-level), and Dong et al.'s VoI (per question, tested on non-software domains). **[GAP]**
2. **No empirical study of irreversibility-ranked gap triage** for agents or for humans. Nate's ranking key is untested. **[GAP]**
3. **No measured recall for LLM self-identified gaps on real codebases.** The benchmarks (research-gaps.md §3.2) are dialogue or puzzle settings. **[GAP]**
4. **Gall primary text.** The wording differs between Wikiquote and Wikipedia, and I couldn't check it against the book. "Systems work because they fail" could not be verified and is not used. Other laws are cited from Wikipedia's list, not the book. **[GAP]**
5. **Ashby wording.** Two web transcriptions disagree ("variety can destroy variety" vs "only variety can destroy variety"). I did not consult a primary scan of *An Introduction to Cybernetics* p.207. **[GAP]**
6. **Paywalled or bot-blocked primaries**, cited from abstracts or secondary sources:
   - Boehm 1984 (IEEE Xplore)
   - Heninger 1980 (UMD mirror returned 500/403)
   - Gause & Weinberg (book; cited through a review and summaries)
   - Volere template details (search summary)
   - Glinz 2007
   - Snowden & Boone HBR
   - Patton
   - Medium posts **[GAP]**
7. **The IEEE RS newsletter, "The Elusive Definition of Requirements Completeness,"** returned non-PDF content to curl and was not read. **[GAP]**
8. **The 2016 delayed-issue study** was read only at the abstract and summary level. Its per-phase numbers were not checked. **[GAP]**
9. **Link check (2026-12-04).** 61 unique URLs were checked.
   - 45 returned 200 to curl.
   - Of the 16 that didn't, these returned full content to the fetch tool: exampler.com, gotel.net, pamelazave.com, oro.open.ac.uk, Solutions Journal, and the INCOSE LA deck.
   - The uzh.ch Glinz PDFs need `curl -k` (TLS certificate problem) and loaded that way.
   - agilealliance.org returned 202 (a bot challenge).
   - The globalnet VSM PDF and studylib were verified in the prior session.
   - The DOI links (ACM, IEEE, Springer) redirect to publisher pages that block bots. Each paper is also cited through an open copy or abstract wherever one was found.
10. **Nothing in this document makes claims about Yegge's systems** beyond what research-gaps.md already sourced.

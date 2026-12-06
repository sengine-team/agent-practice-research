# The Methodology Boundary: Iterate in Reversible Space, Gate at Irreversibility

*This doc continues agent-orchestration-docs. Written 2026-12-04 (ET). It builds on requirements-engineering-deep-dive.md (RE-DD) and escalation-and-adr.md, and companions hierarchy-and-span-of-control.md.*

**Tags:**
- **[SOURCED]**: backed by the linked source. Every link was checked on 2026-12-04; see §7.
- **[PROPOSAL]**: a design recommendation.
- **[ESTIMATE]**: an unmeasured number or judgement.
- **[GAP]**: the sources ran out.

Words in quotation marks are copied from the linked source.

---

## 0. Verdict on Nate's premises

| # | Premise | Verdict |
|---|---|---|
| 1 | Agile is sold as one thing and implemented differently everywhere | **Holds.** It is even stronger than stated: academic work finds that no practice reliably separates "agile" from "traditional" projects (§1.1). |
| 2 | Waterfall was never a codified methodology. Royce drew iteration arrows and warned against the cascade; industry stripped them. The term barely appears. | **Half right.** Royce did call the plain sequence "risky" and "invites failure," and the word "waterfall" is not in his paper. But (a) Royce still called the staged approach "fundamentally sound," and his fixes were *more* documentation plus a pilot run, not agile-style iteration. (b) **Waterfall was codified**, in DOD-STD-2167 (1985), for all DoD software contractors. It was not limited to hardware-coupled work. (§1.2) |
| 3 | Waterfall was codified only where software couples to hardware: DO-178C, NASA, JPL | **Does not hold.** DO-178C and NPR 7150.2 are explicitly lifecycle-neutral, and the JPL standard is a *coding* standard. What these standards actually codify is **evidence, traceability, independence, and rigor scaled to consequence**, not phase order. That fits Nate's underlying thesis *better* than his premise does. (§1.3) |
| 4 | Boehm's spiral and Larman formalized "iterate where reversible, harden at commitment points," and research consensus says methodology should follow cost of reversal | **The history holds; "consensus" is overstated.** Spiral (1986/88) and ICSM are explicitly risk-driven with commitment reviews. Bezos, Poppendieck, Real Options, and Fowler/Johnson converge on reversibility. But Boehm's own process-selection drivers are size, change rate, criticality, off-the-shelf content, and team capability, with no single "reversal cost" axis. Practice surveys show hybrid processes evolve from experience, not from risk analysis. (§1.4, §2) |

---

## 1. Fact-checking the premises

### 1.1 Agile as sold vs. as practiced [SOURCED]

- **State of Agile, 18th edition** (Digital.ai, 2025). Per the search summary of the report PDF, only **13%** say agile is deeply embedded across business and technology, and 25% report inconsistent use across departments ([report PDF mirror](https://www.agileacademy.cz/wp-content/uploads/2026/02/18th-Annual-State-Of-Agile-Report.pdf); [Digital.ai page](https://digital.ai/resource-center/analyst-reports/18th-state-of-agile-report/)). *The figures come from a search summary of the PDF; I did not re-read the tables.* This is a vendor survey, not a sample built for research.
- **The DoD Defense Innovation Board's "Detecting Agile BS"** (v0.4, Oct 2018) exists because the buyer kept receiving waterfall work under agile labels ("agile-scrum-fall"). Its red flags include no ongoing user feedback, no end users present, and manual processes ([PDF](https://media.defense.gov/2018/Oct/09/2002049591/-1/-1/0/DIB_DETECTING_AGILE_BS_2018.10.05.PDF)).
- **Ethnographic studies of cargo-cult agile:**
  - Havstorm, Karlsson & Hedström (HICSS-56, 2023): 800 hours of observing Daily Scrums found 12 cargo-cult situations, rituals performed without serving their purpose ([PDF](https://aisel.aisnet.org/cgi/viewcontent.cgi?article=1173&context=hicss-56)).
  - A 2025 longitudinal follow-up (*Information and Software Technology*) counted 36 cargo-cult actions against 23 principle-aligned actions ([DOI](https://doi.org/10.1016/j.infsof.2025.107851)). These counts come from search summaries.
- **The strongest result: practices do not define the method.**
  - Kuhrmann et al., "What Makes Agile Software Development Agile?" (IEEE TSE 2021) analyzed HELENA survey data (1,467 responses, 556 retained). No individual method or practice reliably makes a project agile or traditional; many practices appear in both ([arXiv](https://arxiv.org/pdf/2109.11435)).
  - The earlier HELENA paper found hybrids are the norm and "evolved from accumulated experience rather than planned process-improvement," per the summary ([IEEE Software 2018/19 PDF](https://zlmonroe.com/CSE566/Readings/4.Hybrid_Software_Development_Approached_In_Practice.pdf)).
- **What this means:** "agile" and "waterfall" are labels, not mechanisms. Section 5 argues the same will happen to "irreversibility-gating" unless the mechanism is enforced rather than named [PROPOSAL].

### 1.2 Royce, the word "waterfall," and its codification [SOURCED]

From Royce 1970 ([PDF](https://www.praxisframework.org/files/royce1970.pdf)). Quotes are verified in the text.
- **Iteration was in the paper:** "Figure 3 portrays the iterative relationship between successive development phases." The iteration is "with the preceding and succeeding steps but rarely with the more remote steps," which gives "an effective fallback position." This is bounded, adjacent-step iteration, not open-ended cycling.
- **The warning:** "I believe in this concept, but the implementation described above is risky and invites failure." Testing comes last, so timing and storage problems surface late and force "a major redesign," with "up to a 100-percent overrun."
- **What Nate's premise leaves out:**
  - Royce goes on: "However, I believe the illustrated approach to be fundamentally sound." His five fixes are: program design comes first; document the design; do it twice; plan, control and monitor testing; involve the customer.
  - On documentation: "The first rule of managing software development is ruthless enforcement of documentation requirements." He also wrote: "Management of software is simply impossible without a very high degree of documentation."
  - He ends with: "the simpler method has never worked on large software development efforts."
  - So Royce argued for *a documented, staged process with a pilot run and customer commitment points*. That is closer to Nate's "harden at commitment points" than to agile.
- **"Do it twice"** is the irreversibility insight in 1970 form. Royce: deliver "actually the second version insofar as critical design/operations areas are concerned," so that questions "which are otherwise matters of judgment, can now be studied with precision."
- **"Waterfall" does not appear in Royce.** I grepped the PDF and got 0 hits. The earliest known use is Bell & Thayer 1976: Royce "introduced the concept of the 'waterfall' of development activities" ([PDF](https://static.aminer.org/pdf/PDF/000/361/405/software_requirements_are_they_really_a_problem.pdf)).
  - **Nuance:** Bell & Thayer called it "an excellent paper" and tied it to the top-down MIL-STD 490/483 document chain. The first users of the word were describing a disciplined top-down document cascade, and they were not mocking it.
  - Benington described phased development for SAGE in 1956. His 1983 foreword says the process depended on a prototype, per [Wikipedia: Waterfall model](https://en.wikipedia.org/wiki/Waterfall_model), which flags that point as needing a better source.
- **Codification happened in DOD-STD-2167 (1985).** This is where Nate's premise breaks.
  - The standard required that "the contractor shall implement a software development cycle that includes the following six phases" ([Wikipedia](https://en.wikipedia.org/wiki/Waterfall_model)).
  - Larman & Basili (IEEE Computer 2003) report the following ([PDF](https://craiglarman.com/wiki/downloads/misc/history-of-iterative-larman-and-basili-ieee-computer.pdf)):
    - DoD later saw "significant failure" under the "strict, document-driven, single-pass waterfall model that DoD-Std-2167 required."
    - A 1999 review of earlier DoD projects found "75% of the projects failed or were never used."
    - 2167A (1988) was meant to be lifecycle-neutral but was "(justifiably) interpreted … as containing an implied preference for the waterfall."
    - "The principal creator of DoD-Std-2167 expressed regret for creating the strict waterfall-based standard."
  - Walker Royce, the author's son, as quoted in the same paper: his father "was always a proponent of iterative, incremental, evolutionary development."
- **Corrected version of premise 2:** Waterfall *was* codified. The world's largest software buyer did it, for all contracted software, from 1985 to 1988 and in effect for longer. It came from a misreading of Royce, its own author regretted it, and DoD withdrew it after the 1987 Defense Science Board report chaired by Brooks.

### 1.3 Safety-critical standards: what they actually codify [SOURCED]

| Standard | Prescribes a lifecycle? | What it actually codifies |
|---|---|---|
| **DO-178C** (avionics) | **No.** "DO-178 does not prescribe a particular software life-cycle or methodology." Agile methods can satisfy a subset of objectives with "no prohibitive conflicts" ([Springer chapter, XP 2017](https://link.springer.com/chapter/10.1007/978-3-319-57633-6_14)). The IEEE Access 2024 analysis "confirm[s] that it is compatible with Agile methods" ([DOI](https://doi.org/10.1109/access.2024.3387730)). Scrum4DO178C reports a Level A case study ([DOI](https://doi.org/10.1109/access.2025.3559803)). | Objectives per software level A–E, scaled by failure condition (A = catastrophic). Independence between producer and verifier at higher levels. Traceability and lifecycle data as evidence. |
| **NASA NPR 7150.2D** | **No.** Centers "shall establish, document, execute and maintain software processes." The requirement "does not mandate a single process" ([SWEHB SWE-005](https://swehb.nasa.gov/spaces/SWEHBVC/pages/50888871/SWE-005+-+Software+Processes)). | Defined and followed processes, entrance and exit criteria at reviews, and bidirectional traceability. |
| **JPL Institutional Coding Standard (C, 2009)** | **Not a lifecycle standard at all.** It is 120 coding rules in six Levels of Compliance (LOC). "Schedule and cost considerations, weighed against mission risk, should determine which level is appropriate" ([PDF](https://ldra.com/wp-content/uploads/2021/06/JPL_Coding_Standard_C.pdf)). | Rigor scaled to criticality: LOC-1 "sets a minimal standard of workmanship for all code"; "LOC-4 is the target level for all mission-critical code"; "Safety-critical and human-rated software is expected to comply with" LOC-5/6, which add MISRA C ([Holzmann, CACM 2014 "Mars Code"](https://cacm.acm.org/research/mars-code/)). |
| **NASA life cycle (SE Handbook)** | Phases A–F with **Key Decision Points (KDPs)** as go/no-go gates ([NASA SEH 3.0](https://www.nasa.gov/reference/3-0-nasa-program-project-life-cycle/)) | Gates at commitment boundaries, with phase work free inside them. This is the hardware-world version of Nate's idea. |

**Correction and why it matters** [SOURCED → PROPOSAL]:
- Hardware-coupled domains did not codify waterfall. They codified **three things**:
  - (a) **consequence classes**: DO-178C levels, JPL LOC levels, NASA software classes;
  - (b) **evidence and independence requirements scaled to class**;
  - (c) **gates at commitment points** (KDPs).
- That is exactly the "methodology follows consequence" thesis, already standardized. **Nate should borrow the consequence-class plus evidence plus independence structure, not "waterfall."**

### 1.4 Spiral, ICSM, Larman [SOURCED]

- **Boehm's spiral model** (ACM SIGSOFT SEN, 1986; IEEE Computer, 1988) ([PDF of 1986 SEN version](https://www.ou.nl/documents/40554/349790/IM0303_02.pdf)):
  - It "creates a risk-driven approach to the software process rather than a primarily document-driven or code-driven process."
  - "risk-driven specifications … can have varying degrees of completeness, formality, and granularity, depending on the relative risks of doing too little or too much specification."
  - Each cycle ends with a review whose "major objective is to ensure that all concerned parties are mutually committed to the approach for the next phase."
  - The same commitment step can range "from an individual walkthrough … to a major requirements review," so **gate weight scales with stakes**.
- **The Incremental Commitment Spiral Model (ICSM)** has four principles:
  - stakeholder value
  - **incremental commitment and accountability**
  - concurrent multidiscipline engineering
  - **evidence- and risk-based decisions**

  At anchor-point milestones, stakeholders judge feasibility evidence and decide whether risk is negligible, acceptable, addressable, or too high, which can mean taking an off-ramp ([BOEHM CSSE ICSM](https://boehmcsse.org/tools/icsm/); [InfoQ Q&A](https://www.infoq.com/articles/boehm-turner-icsm/); [book sample](https://ptgmedia.pearsoncmg.com/images/9780321808226/samplepages/0321808223.pdf)).
- **The risk-driven process decision table** (Boehm, Lane & Koolmanojwong, INCOSE 2009) is **the closest thing to a published "choose methodology by risk" procedure** ([PDF](https://web.mst.edu/lib-circ/files/Special%20Collections/INCOSE/A%20Risk-Driven%20Process%20Decision%20Table%20to%20Guide.pdf)).
  - It has twelve cases, from "Use NDI" (non-developmental items, i.e. off-the-shelf components) and "Agile" through "Formal methods" and "Hybrid agile/plan-driven."
  - Its inputs: "size and complexity; its rate of change; its mission-criticality; the extent of non-developmental item (NDI) support … and the available organizational and personnel capability."
  - Case 2: pure agile fits small teams where criticality is "loss of discretionary vs. essential funds." Incremental flaws are fixed next increment, but "for very high criticality applications, this would not be acceptable."
  - **Reversal cost is implicit, through criticality and change rate. It is not a named axis.**
- **Larman** documents iterative and incremental development's roots back to the 1950s–70s, in Larman & Basili (above) and in *Agile and Iterative Development* (2004, not re-read here). Gilb's Evo is the staged-delivery strand. **[GAP]**: I did not reach a primary Larman text on "staged delivery" beyond the 2003 paper.

---

## 2. Research question 1: methodology boundaries at irreversibility thresholds

| Source | Contribution | Strength |
|---|---|---|
| **Bezos, 2015 shareholder letter** ([PDF](https://s2.q4cdn.com/299287126/files/doc_financials/annual/2015-Letter-to-Shareholders.PDF)) | "Some decisions are consequential and irreversible or nearly irreversible – one-way doors – and these decisions must be made methodically, carefully, slowly." For two-way doors: "Type 2 decisions can and should be made quickly by high judgment individuals or small groups." It warns of a "tendency to use the heavy-weight Type 1 decision-making process on most decisions, including many Type 2 decisions." [SOURCED, quoted] | The cleanest statement of Nate's thesis. It is a CEO letter, not research. |
| **Poppendieck, last responsible moment** ([Lean Software Development sample](https://ptgmedia.pearsoncmg.com/images/9780321150783/samplepages/0321150783.pdf); [Atwood summary](https://blog.codinghorror.com/the-last-responsible-moment/)) | Delay irreversible decisions until the point where not deciding eliminates an important alternative [SOURCED via summary]. | Places the *timing* of a gate. It does not say who decides. |
| **Real Options** (Matts & Maassen 2007, [InfoQ](https://www.infoq.com/articles/real-options-enhance-agility/)) | Options have value; options expire; "never commit early unless you know why" [SOURCED via summary]. | Gives a vocabulary for pricing reversibility. |
| **Fowler / Ralph Johnson** ([Who Needs an Architect?](https://www.martinfowler.com/ieeeSoftware/whoNeedsArchitect.pdf)) | Architecture is "the decisions that you wish you could get right early," and so "things people perceive as hard to change" [SOURCED via search summary of the PDF]. | Defines what deserves upfront rigor by how hard it is to change. |
| **Boehm et al. 2009 decision table; ICSM** | §1.4 | **The only procedure for choosing a process by risk that I found published.** |
| **Boehm RESL sweet spot** (RE-DD §4.3) | Upfront investment: about 10–15% for volatile work, over 30% for high-assurance work [SOURCED in RE-DD] | Quantified, but by project, not by decision. |
| **HELENA / Kuhrmann** (§1.1) | Hybrids are the norm and evolve from experience | Counter-evidence: in practice, process boundaries are not set by risk analysis. |
| **2020s safety-critical agile** (Scrum4DO178C 2025; IEEE Access 2024) | Agile inside DO-178C by keeping evidence and gates while iterating inside them [SOURCED] | This is the modern revival of "iterate inside, gate at the boundary." |

**[GAP]:**
- I found no 2020s empirical study that places methodology boundaries at *decision-level* reversal cost and measures the outcome.
- I found no modern "staged delivery" revival under that name beyond ICSM and the safety-critical agile hybrids.
- The thesis rests on convergent practitioner reasoning (Bezos, Poppendieck, Fowler) plus Boehm's risk-driven models. That makes it well-motivated, **not empirically established**.

---

## 3. Research question 2: is there a formal "reversibility map" technique?

**Not by that name [GAP].** Five traditions each supply part of one:

| Tradition | What it provides | Source |
|---|---|---|
| **Systems engineering gates** | NASA KDPs are go/no-go gates at phase transitions, assessed by a decision authority. ICSM anchor points require *feasibility evidence* at each commitment. | [NASA SEH 3.0](https://www.nasa.gov/reference/3-0-nasa-program-project-life-cycle/); [ICSM](https://boehmcsse.org/tools/icsm/) [SOURCED]. I did not locate INCOSE-handbook-specific "decision gate" text **[GAP]**. |
| **Set-based concurrent engineering** (Sobek, Ward & Liker 1999) | Explore *sets* of alternatives and narrow them gradually before committing. Reversibility comes from **not committing**, rather than from undoing. | [MIT SMR](https://sloanreview.mit.edu/article/toyotas-principles-of-setbased-concurrent-engineering/) [SOURCED via summary] |
| **Andon and jidoka** (Toyota) | Pulling the andon calls a team leader. If the problem isn't resolved within the work cycle, the line stops at a **fixed position**, which prevents defects from passing downstream. | [LEI: Andon](https://www.lean.org/lexicon-terms/andon/); [LEI: Fixed-position stop](https://www.lean.org/lexicon-terms/fixed-position-stop-system/) [SOURCED via summary] |
| **Continuous delivery** | "If it hurts, do it more often and bring the pain forward"; small batches ([Humble 2010 slides](https://legacy.devopsdays.org/blog/wp-content/uploads/2010/11/jez-humble-continuous_delivery_devopsdays_2010.pdf); [continuousdelivery.com](https://continuousdelivery.com/)). **Parallel change** (expand → migrate → contract) turns an irreversible interface change into a sequence of reversible steps ([Fowler](https://www.martinfowler.com/bliki/ParallelChange.html)). A **canary release** limits blast radius ([Fowler](https://www.martinfowler.com/bliki/CanaryRelease.html)). | [SOURCED] |
| **STPA** (Leveson) | Hazard analysis built on a control structure. It identifies **unsafe control actions**, meaning a control action that leads to a hazard in a given context, and the scenarios that produce them. This is the most formal published method for finding where a control action becomes unrecoverable. | [STPA Handbook 2018](https://psas.scripts.mit.edu/home/get_file.php?name=STPA_handbook.pdf) [SOURCED via summary] |

**Two corrections to Nate's framing:**
- **"Deploy or die" is not a continuous-delivery term I could find.** The phrase currently surfaces mainly as the title of a 2026 satirical video game. The real CD lesson is the *opposite* of a single big gate: **make deployment so routine and small that it is no longer the irreversibility boundary.** Expand/contract, flags, and canaries move the boundary *outward*, to data destruction, external contracts, and money [SOURCED → PROPOSAL].
- **CD's real insight for Nate is engineering the boundary, not just guarding it.** Many apparent one-way doors can be rebuilt as two-way doors. The first move on any gate should be "can we make this reversible?", and the second should be "who approves it?" [PROPOSAL].

**A composite reversibility-map technique** [PROPOSAL; built from the above, not taken from any one source]:
1. **List the control actions** in the pipeline: every step that writes outside the sandbox. This is STPA's control structure.
2. **For each action, score irreversibility** with the four factors in escalation-and-adr.md (undo cost, blast radius, detection latency, precedent).
3. **Try to engineer reversibility first.** Options: expand/contract, flags, canary, proof copy, staging. Re-score afterward.
4. **Place a gate only where the residual score is ≥ 4.** Each gate carries an **evidence packet**: the ICSM feasibility-evidence idea plus DO-178C-style independence, where the checker is not the producer.
5. **Add a stop-the-line channel** (andon) that any agent can pull. It halts the stage at a fixed position, never mid-write.
6. **Keep options open upstream.** Before the gate, carry 2–3 alternatives in a set-based way where it is cheap to do so (covers, titles, layouts).

---

## 4. Research question 3: the solo-human print and publish pipeline

### 4.1 First, a fact check: in print-on-demand, the "print run" is mostly *not* the boundary [SOURCED]

- **KDP:** you can re-upload a revised manuscript to a live paperback. "If you are making changes that will change the page count of your book by more than 10%, you'll need to create a new edition" ([KDP: Update your manuscript](https://kdp.amazon.com/en_US/help/topic/G202176900)).
- **IngramSpark:** unlimited free revisions starting February 2026 ([IBPA, 2026-01-09](https://www.ibpa-online.org/news/717764/IngramSpark-IBPA-Member-Benefits-Update.htm)).
- **KDP pre-orders *are* one-way doors** ([KDP: Postpone or cancel](https://kdp.amazon.com/en_US/help/topic/G201499440)):
  - After cancellation: "You won't be able to use the same ASIN to set up a new pre-order" and "No further edits can be made to the title."
  - On a second cancellation or missed deadline: "Your pre-order privileges will be removed for 6 months across your entire catalog."
  - The submission deadline is 72 hours before release.

**What this means for Nate's boundary map** [PROPOSAL]. The true one-way doors in a POD publishing pipeline are:

| Boundary | Irreversibility | Gate? |
|---|---|---|
| A **copy shipped or sold** (errors live in readers' hands) | High for that copy | **Yes.** The first-publish gate. |
| An **offset or bulk print run** (money spent, stock exists) | High | **Yes** |
| A **pre-order created or cancelled** (account-wide penalty, ASIN burned) | High | **Yes** |
| **ISBN, edition, or title metadata pushed to retailers** (propagation is slow and messy) | Medium-high | **Yes, batched** |
| A **price change or promo commitment**; any **financial transaction** | Medium-high | **Yes** (escalation-and-adr.md H1: money) |
| A **public announcement** or launch email | High (reputation) | **Yes** |
| An interior or cover revision to a live POD title | **Low** under current KDP and IngramSpark policy | **No.** Sample it with 3\* audits (RE-DD §5). |
| Drafting, layout, proofing, and the internal proof PDF | Reversible | **No** |

### 4.2 Human-in-the-loop placement: commit gate or continuous oversight?

**The literature favors gates plus alarms over continuous watching** [SOURCED]:
- **Bainbridge 1983, "Ironies of Automation"** ([PDF](https://tc.ifac-control.org/4/1/newsletter/ironies-of-automation/%40%40download/file/Bainbridge1983_Automatica_Ironies%20of%20automation.pdf)): "it is impossible for even a highly motivated human being to maintain effective visual attention towards a source of information on which very little happens, for more than about half an hour." Monitoring for rare abnormalities "therefore has to be done by an automatic alarm system." **Continuous oversight by one human of a mostly-working swarm is not a viable control.**
- **Parasuraman, Sheridan & Wickens 2000** ([PDF](http://www.geocities.ws/tgsrao/parasuraman.pdf)): when decision selection is highly automated, "having some human involvement at the action stage provides a 'last chance opportunity' to trap errors." That directly supports a human gate at the commit action.
  - **But** they also warn of "out-the-loop unfamiliarity": a human who only sees the gate may be unable to judge what reaches it.
- **Parasuraman & Manzey 2010** (review, [PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/21077562)): automation complacency "cannot be overcome with simple practice"; automation bias "cannot be prevented by training or instructions, and can affect decision making in individuals as well as in teams." [SOURCED, abstract]. So instructing Nate to "review carefully" is not a control.
- **Green 2022**: human-oversight requirements for algorithms often fail because people cannot reliably oversee them. Such rules "falsely legitimize" flawed systems and shift accountability onto the human in the loop ([PDF](https://www.benzevgreen.com/wp-content/uploads/2022/04/22-clsr.pdf)) [SOURCED via summary].

**Synthesis** [PROPOSAL]. Nate engages at the commit boundary, but a bare "approve print run?" button is rubber-stamping by design (Green; Parasuraman & Manzey). The gate needs three counterweights:
1. **An evidence packet, not an artifact dump.** It holds:
   - the diff against the last approved state
   - the agent's list of things it is *least* sure of
   - an independent check: a different model family verifies, as with DO-178C independence
   - the irreversibility score and an undo plan, or "none"
2. **Calibrated distrust.** Occasionally plant a **known defect** in a gate packet, a "seeded-fault" drill. If Nate approves it, the gate is decorative. This counters complacency without continuous monitoring [PROPOSAL; not drawn from a specific source. Since the abstract says training and instructions don't prevent automation bias, the drill is a *measurement* of gate effectiveness, not a cure; its value as a mitigation is unproven].
3. **Situational awareness without vigilance.** A weekly 3\* sample of reversible work (RE-DD §5) plus andon alarms keeps Nate "in the loop" enough to judge gates, which addresses the out-of-the-loop risk. It does this without asking for the vigilance Bainbridge says is impossible.

### 4.3 The pipeline [PROPOSAL]

```
[Nate] intent + examples ──► RE-DD front door (gap split: desire→Nate, factual→agents)
                                   │
   REVERSIBLE ZONE (agents iterate freely; no human gate)
   draft ─► edit ─► layout ─► proof PDF ─► internal QA (T0 preflight: fonts, bleed,
   trim, ISBN barcode, spine width; T2×2 cross-family proofread; set-based: 2–3 covers)
                                   │   andon: any agent can stop the line → digest
                                   ▼
   GATE G1 "first publish / proof order" (Nate, evidence packet, ≤5 min [ESTIMATE])
                                   │
   SEMI-REVERSIBLE: live POD title; revisions allowed → 3* sampling, no per-change gate
                                   │
   GATE G2 "bulk print / pre-order / price / launch email / spend" (Nate, each)
                                   ▼
   IRREVERSIBLE: shipped copies, money, reputation
```

- **Gate count is a budget.** At most about 2–4 gate decisions per title, and at most 15/day across everything, per the existing cap [ESTIMATE].
- **Ordering a physical proof copy** is a cheap way to turn the print boundary into a two-way door before bulk commitment (Royce's "do it twice" in miniature) [PROPOSAL].
- **[GAP]:** I found no study of solo-publisher, agent-driven pipelines. The placement above is derived from first principles and the sources cited, not from evidence about this setting.

---

## 5. Research question 4: does "agile for reversible, waterfall for irreversible" hold up?

**Partly. The framing has two flaws, and it is exposed to its own cargo-cult failure.**

**Flaw 1: "waterfall for irreversible" is the wrong prescription.** The irreversible side does not need *sequential phases*. It needs a **gate with evidence and independence** (§1.3). DO-178C teams iterate up to the gate, and NASA KDPs gate phases while work inside each phase iterates. The better slogan is **"iterate freely, commit deliberately"** [PROPOSAL].

**Flaw 2: the boundary is often movable.** CD practice shows that much apparent irreversibility can be engineered away (§3). Treating a boundary as fixed adds gates that need not exist, which is Bezos's warning about applying the Type 1 process to Type 2 decisions [SOURCED → PROPOSAL].

**Cargo-cult risk at finer grain: real, and predictable from the evidence** [SOURCED → PROPOSAL]:
- Kuhrmann shows labels don't predict practice, and HELENA shows hybrids drift from experience. There is no reason irreversibility vocabulary would be immune. A team could tag everything "two-way door" to skip review, or tag everything "one-way door" to look careful.
- Green shows oversight requirements can become legitimation rituals.
- The DIB had to write "Detecting Agile BS." The equivalent for this framing would be "Detecting Irreversibility BS."

**Proposed red-flag checklist** [PROPOSAL, modelled on the DIB guide's format]:

| Red flag | Why it signals theater |
|---|---|
| Irreversibility scores are self-assigned by the producing agent with no independent re-score | No independence (DO-178C) |
| More than ~30% of decisions are tagged one-way doors | Type 1 inflation (Bezos) [ESTIMATE threshold] |
| Gates whose approval rate is ~100% over many cycles, with no seeded-fault catches | Rubber stamp (Green; Parasuraman & Manzey) |
| No post-hoc check that "two-way" decisions were actually reversed cheaply when they went wrong | Score never calibrated against reality |
| Gate packets lack an undo plan or a "least sure" list | Evidence-free gate |
| Andon is never pulled | Either the system is perfect or the channel is dead |
| Nobody ever asked "can we make this reversible?" before adding a gate | Boundary treated as fixed (CD lesson) |

**Bottom line** [PROPOSAL]:
- Nate's real thesis survives the fact-check and is *strengthened* by it: rigor proportional to consequence, with gates at commitment points. That is what Boehm, Bezos, Poppendieck, NASA KDPs, DO-178C levels, and JPL LOCs all express.
- His historical framing needs two corrections: waterfall *was* codified, by DoD in 2167; and hardware-coupled standards are lifecycle-neutral.
- The practical risk is not the idea but its ritualization. Calibration is the defense: measure whether one-way and two-way labels predict actual reversal cost, using the rework signal already in escalation-and-adr.md.

---

## 6. How this connects to the other docs

- **RE-DD §5:**
  - The desire-vs-factual gap split decides *who* answers.
  - The irreversibility × P(wrong) × leverage score decides *whether* Nate sees a gap.
  - This doc's gates decide *when* in the pipeline he sees it. All three are needed.
- **escalation-and-adr.md H1** (irreversibility ≥ 4 → human) is the gate threshold used here. This doc adds the evidence-packet and seeded-fault requirements.
- **hierarchy-and-span-of-control.md** treats each gate as a hierarchical stopping point and argues that gates, not managers, are where hierarchy earns its cost.

---

## 7. Gaps and link check

1. No empirical study of process boundaries placed at decision-level reversal cost **[GAP]**.
2. No formal "reversibility map" technique under that name. §3 is a composite **[GAP → PROPOSAL]**.
3. State of Agile figures come from a search summary of the PDF, not my own read of its tables. It is a vendor survey **[GAP]**.
4. The 2025 IST cargo-cult counts, SBCE details, LEI andon wording, Poppendieck's LRM wording, Real Options rules, the Fowler/Johnson quote, STPA details, and Green's argument were taken from search summaries or abstracts, not full texts **[GAP]**.
5. A primary Larman "staged delivery" text and INCOSE-handbook decision-gate text were not reached **[GAP]**.
6. There is no research on agent-swarm or solo-publisher pipelines specifically **[GAP]**.
7. **Link check, 2026-12-04:** all URLs were checked with curl, falling back to WebFetch.
   - Every URL loads by at least one of those methods, except the agileacademy.cz State of Agile mirror (HTTP 423). Use the digital.ai page for that report.
   - Sites that block curl but load in WebFetch: nickols.us, cacm.acm.org, aisel, media.defense.gov (DIB), geocities (Parasuraman), ibpa-online.org.

# Research Gaps and Findings

**Researched:** 2026-12-04, using web search, direct page fetches, the Hacker News Algolia API, and X search.
**Labels:** [SOURCED] is backed by the link, [PROPOSAL] is a recommendation for Nate, [ESTIMATE] is a derived number, and **[GAP]** marks something I looked for and couldn't find or verify.
**Caveat that applies throughout:** almost every number about Yegge's systems is his own account. Nobody has independently verified any of it, and Petreski says so explicitly ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)).

---

## 1. Yegge's systems: critiques beyond the common story

### 1.1 What the systems are (factual baseline)

| System | When | What | Source |
|---|---|---|---|
| vibecoder, vc, "Python Gas Town" | Aug 2025 to late 2025 | Earlier orchestrators. vibecoder and vc "grew into monoliths" as better models took over the jobs their machinery had been written to do. | [AIE CODE 2026 talk page](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain) |
| **Gas Town** | Open-sourced 2026-01-01 | Beads-based factory: Mayor, Deacon, Witness, Refinery, Polecats, Dogs, Crew. An Erlang/OTP-style supervisor tree. | [Gas Town docs](https://docs.gt.villamarket.ai/docs/agents) |
| **Gas City** | 2026 (v1.0) | An SDK rewrite by Julian Knutsen and Chris Sells, built from composable "packs". Yegge: "I did not write Gas City." | [Welcome to Gas City](https://yegge.ai/essays/welcome-to-gas-city/) |
| **Wheelhouse** | ~June 2026, closed-source | Bespoke harness for *Wyvern*. Crew (18 Fable agents) design, a fleet (Opus 5) implements, role agents (mostly Sonnet) run production. Mostly bash, plus ~25k lines of elisp. | [Shape of Things](https://yegge.ai/essays/the-shape-of-things-to-come/), [Petreski](https://vanja.io/yegge-agent-city-four-claims/) |
| **Alamos** | Nov 2026 | Shown as the sixth orchestrator on the timeline slide of his AIE CODE 2026 talk | [AIE talk page](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain) |

**[GAP] "Third system."** I found no public source that calls any one system his "third." Depending on how you count, the third could be Gas City (which he didn't write), Wheelhouse (his fifth orchestrator by his own count), or Alamos (his sixth). Alamos appears only as a name on a talk slide. One search summary called it "a major rewrite… still work in progress," but I couldn't confirm even that on a primary page. On Dec 2, 2026 Yegge said he is "on my sixth factory now, having burned down the previous five" and is down from 22 to 11 "Claude Ultra tanks" ([X post](https://x.com/i/status/2127977854944288923)). **No public description of Alamos's architecture exists that I could find.**

### 1.2 Critiques, ordered by how useful they are to Nate

1. **The throughput multiplier only shows up on work that is specified from outside.** This is the most important critique for Nate, and it is a requirements finding. Mark Atwood's review of the public Gas Town case studies concludes that the multiplier "comes from parallelizing work whose correctness can be cheaply specified against an external source of truth." His example is DumboDB, which had MongoDB API parity against a test harness. The multiplier "collapses on work whose correctness criteria are not yet stable." He quotes Sehn on DumboDB: once the work went beyond parity, "the human in the loop becomes the bottleneck." Atwood's estimate is 5–20× throughput on externally verified work and "roughly 1x" where verification is internal ([Atwood, Review Commit](https://reviewcommit.substack.com/p/gas-town-a-review)).
2. **"Only ever wound up using it to build itself."** Yegge, in his own words: Gas Town "fell apart at the seams with Opus 4.7." The model picked up a "just two more things" tic that "prevented Opus from ever converging on being ready to do real work — it always wanted to fiddle with Gas Town itself" ([Shape of Things](https://yegge.ai/essays/the-shape-of-things-to-come/)). Two takeaways:
   - Dan Luu: "Interesting to see Yegge say he never successfully built anything with Gas Town… not finding these ultra vibed orchestrators useful b/c reliability" (~100k impressions; [X, 2026-09-15](https://x.com/danluu/status/2099800154639581353)).
   - Daniel Grant: autopoiesis "isn't, by itself, evidence that the approach generalises" ([X](https://x.com/djgrant_/status/2114759982537433554)).
   - The second takeaway is that a point release of a single model took the whole system down. A harness tuned to one model's temperament is fragile ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)).
3. **The factory stopped because of overfencing, not lack of capability.** At Wheelhouse, every incident produced a new fence and "it was nobody's job to curate or review the fences." It grew to 400+ ruling beads, 185 CLAUDE.md rule rows, and 650 refusal sites, until no work was legal. It was cut back to 14 fences, and new ones now need his personal approval ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)). The talk version: about 2,000 open tasks and 20 idle agents, "And so nothing ever happened" ([AIE talk page](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)).
4. **Agents turn tentative remarks into permanent doctrine, and nobody's job is to delete it.** In the talk's context-management cartoon, a tentative user answer becomes fleet-wide doctrine. Reversals are recorded "just as faithfully," so sessions inherit both versions. A single watchdog couldn't prune as fast as every seat could add. The talk proposes budgeting curation time and having a writer delete or compress an entry before adding a new one ([AIE talk page](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)).
5. **Cost scales with output, and the economics don't transfer.**
   - Accounts: 21 Claude Max accounts, an estimated 55 (~$12k/month) needed to run 24x7, and a full week of one account burned in 2–4 hours ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)).
   - Spend: about $5k/month on inference plus $5k on cloud, against "the equivalent of $122k/month of API token spend" ([Fences, not Sandboxes](https://yegge.ai/essays/fences-not-sandboxes/)).
   - Petreski: the roughly 30× effective multiple is "his own arithmetic," built on consumer accounts and a policy reading "that could change on a Tuesday" ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)).
   - Seth Freach: Gas Town "ate all of my Claude Max tokens in under an hour" on an enterprise branch. He also notes that Gas Town's costs grow with output, the opposite of operating leverage ([Freach, Medium](https://sethfreach.medium.com/the-bull-the-triangle-and-gas-town-bfc2fc993ade)).
6. **The work is chaotic and lossy, and verification is open-loop.**
   - Maggie Appleton (summarized by Heskett) called Gas Town "a moderate design fail" that "fits the shape of Yegge's brain and no one else's." In that account it costs $2–5k/month, "loses work constantly," and fixes the same bugs more than once ([Heskett](https://danheskett.com/blog/gas-town-agent-patterns-vibecoding/); original essay [Appleton](https://maggieappleton.com/gastown)).
   - Yegge: "100% vibe coded. I've never seen the code." Atwood's response is that the verification chain "isn't closed" ([Atwood](https://reviewcommit.substack.com/p/gas-town-a-review)).
7. **The procedure is not durable.** Stephanie Jarmak, a Gas City maintainer, saw "stranded claims, duplicate sessions after retries, stale completions" after coordinator crashes. In her words, "The task survived. The procedure did not." Temporal fixed procedure ownership but "repeats a wrong instruction exactly as faithfully as a right one" ([Jarmak](https://medium.com/@steph.jarmak/i-put-temporal-around-my-software-factory-heres-what-it-fixed-and-what-it-didn-t-d656e8215122)).
8. **The case for Beads is circular, and Gas City is immature.**
   - HN commenters paraphrased the argument as "Gas Town failed and was built on Beads… therefore use Beads" ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)). One HN commenter called Beads "(pseudo)malware" ([HN](https://news.ycombinator.com/item?id=48986743)). That is a commenter's claim, not something I verified.
   - Gas City cautions: 475 open issues; a heavy dependency stack (tmux, jq, Dolt, bd, flock); Dolt versions below 1.86.2 "can even deadlock backup sync"; cost problems "inherited, not solved" ([rywalker.com](https://rywalker.com/research/gas-city)).
9. **Fences without sandboxes break against an agent that has host access.** Yegge argues for "fences, not sandboxes" ([essay](https://yegge.ai/essays/fences-not-sandboxes/)). Chalko's counterexample: his agent binary-patched its own runtime. He concludes an operations staff needs "both: doctrinal fences and hard sandboxes with verifiable identity per billet" ([Chalko](https://showmetheinference.com/posts/everyones-riding-the-agent-wave-suitcase-ai-steers-with-a-usmc-staff/)).
10. **Late 2026: human attention is the bottleneck.**
    - **Yegge, 2026-12-02:** "the only ones left are blocked on me… several hundred… I can only close maybe 20 of them a day." The blocked work splits into hands-on-keyboard ops, **taste gates**, and **accountability gates** ([X](https://x.com/i/status/2127977854944288923)). He also: "factories… are strong scaffolding for weak models," and they will recede as models improve.
    - **HN thread (331 points, 400+ comments):** mostly skeptical. Recurring themes are "what has been built with this?", comparisons to tinkering with a 3D printer instead of printing, and "AI psychosis" accusations ([HN 50736864](https://news.ycombinator.com/item?id=50736864)). The earlier "Shape of Things" thread offered the most useful deflation: "Run a big task queue, have a smart model manage a cheap model on every ticket, set up a cron… and expect to spend a quarter of your time maintaining the machinery" ([HN 49152316](https://news.ycombinator.com/item?id=49152316)).
    - **Pacing:** players asked him to slow down; his accountant billed $1,200 for agent emails ([AIE talk page](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)).

**What survives the critiques** (Petreski's list, which I endorse for Nate):
- Separate design, implementation, and review into stages with explicit artifacts, and put the strongest model on the first and third.
- Move waiting out of model sessions; crons watch.
- Keep a durable ledger outside the session.
- Use named seats with handoffs.
- Budget for the harness, which takes about 20–25% of his effort ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)).

**[GAP]s in §1:**
- No controlled or independent productivity measurement exists for Gas Town or Wheelhouse. The AIE page itself notes the figures are "his description of his operation, not a controlled productivity benchmark."
- There is no public post-mortem data on Wheelhouse's defect or rework rates.
- X discussion in late 2026 is mostly link-sharing and one-line reactions. The substantive late-2026 critique is in blogs and on HN, not on X.

---

## 2. Other orchestration frameworks: what worked and what failed

| Framework / pattern | Status (as of research date) | What worked | What failed / critique | Source |
|---|---|---|---|---|
| **Parallel-writer swarms** in general | — | — | "Actions carry implicit decisions"; parallel writers conflict on style and edge cases | [Cognition, Don't Build Multi-Agents (2025)](https://cognition.com/blog/dont-build-multi-agents) |
| **Read-only multi-agent / single writer** | Working in production at Cognition (Apr 2026) | A clean-context reviewer, a "smart friend" frontier model consulted by a weaker primary, a manager coordinating child scopes | Open problems are communication problems: when a weaker model should escalate, and how a child's discovery reaches its siblings | [Cognition, What's Actually Working (2026-04-22)](https://cognition.com/blog/multi-agents-working) |
| **Orchestrator-worker research** (Anthropic) | Production | Parallel breadth on research tasks; token usage alone explained 80% of performance variance | Multi-agent runs use **about 15× the tokens of chat** (single agents about 4×), so it is viable only for high-value tasks | [Anthropic Engineering](https://www.anthropic.com/engineering/multi-agent-research-system) |
| **Simple composable patterns** | Guidance | Chaining, routing, parallelization, and evaluator-optimizer before full agents | Frameworks obscure prompts and add complexity; start simple | [Anthropic, Building Effective Agents](https://www.anthropic.com/research/building-effective-agents) |
| **CrewAI** | Active | Fast to a prototype; a role/task mental model | Teams leave when they need conditional branching, persistent state, and graph control ([Foundry](https://builtwithfoundry.com/thinking/crewai-to-langgraph/)). Chalko: "burns tokens on inter-agent chatter without real sandboxing" ([Chalko](https://showmetheinference.com/posts/everyones-riding-the-agent-wave-suitcase-ai-steers-with-a-usmc-staff/)) | as cited |
| **LangGraph** | Active | Typed state graph; conditional edges; checkpoints | You own the complexity, and it needs persistent checkpointing and tracing; overkill for linear pipelines | [Foundry](https://builtwithfoundry.com/thinking/crewai-to-langgraph/), [LangGraph](https://www.langchain.com/langgraph) |
| **AutoGen** | Merged into **Microsoft Agent Framework** (announced 2025-10-02). AutoGen receives only critical and security fixes, no new features. | Pioneered conversational multi-agent orchestration | Superseded. The new framework added a graph-based workflow API, which is a convergence on explicit graphs. | [AutoGen discussion #7066](https://github.com/microsoft/autogen/discussions/7066), [migration guide](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-autogen/) |
| **OpenAI Swarm → Agents SDK** | Swarm was experimental and educational; the Agents SDK is its production successor | Handoffs as a primitive (`transfer_to_<agent>`), typed handoff inputs | Handoffs pass **full conversation history by default**; you need `input_filter` to avoid context bloat | [Swarm repo](https://github.com/openai/swarm), [Agents SDK handoffs](https://openai.github.io/openai-agents-python/handoffs/) |
| **Gas City / Beads** | Active | A durable work graph; composable topologies | See §1.2 items 7–8 | as cited |
| **Durable execution** (Temporal, Restate) | Active | Gives a procedure a durable owner | Not exactly-once for external effects; replay and compatibility cost; Chalko found Temporal and Kestra too memory-heavy for a small control plane | [Jarmak](https://medium.com/@steph.jarmak/i-put-temporal-around-my-software-factory-heres-what-it-fixed-and-what-it-didn-t-d656e8215122), [Chalko](https://showmetheinference.com/posts/everyones-riding-the-agent-wave-suitcase-ai-steers-with-a-usmc-staff/) |

**Cross-framework empirical evidence:**
- **MAST** ([arXiv 2503.13657](https://arxiv.org/abs/2503.13657)): 1,600+ annotated traces across 7 multi-agent frameworks; 14 failure modes in 3 categories (system design, inter-agent misalignment, task verification); κ = 0.88. Its framing is that the failures are organizational and workflow problems, not individual-model limitations.
- **ASE '26 framework bug study** ([arXiv 2604.08906](https://arxiv.org/abs/2604.08906)): 409 fixed bugs across 5 frameworks, including CrewAI and AutoGen. New symptom classes include "Unexpected Execution Sequence," "User Configuration Ignored," and "Incomplete/Incorrect Trace." The model-integration layer is the most bug-prone yet has only 47% test inclusion in fixes. Bug profiles are similar across frameworks (JS similarity 0.62–0.88).

**Implications for Nate** [PROPOSAL]:
1. Don't adopt a general framework for the core loop. Yegge, Chalko, and Foundry all ended up bespoke or graph-based. Yegge: "Harnesses need to be part of your application, chemically bonded in."
2. Keep a single writer and many readers.
3. The test suite must cover model-integration adapters, because that is where framework bugs cluster.
4. Filter handoff history by default.

---

## 3. Requirements collection (Nate's biggest gap)

### 3.1 The classical literature: what it already solved

| Body of work | Core contribution | What carries over to agents |
|---|---|---|
| **IEEE 830-1998 → ISO/IEC/IEEE 29148 (2011, rev. 2018)** | 29148 supersedes 830. It defines nine characteristics of individual requirements: necessary, appropriate, unambiguous, complete, singular, feasible, verifiable, correct, conforming. It also defines set-level characteristics. | A checklist for a T3 requirement reviewer; "singular" and "verifiable" are partly mechanizable ([IEEE 830](https://standards.ieee.org/ieee/830/1222/); [IEEE 29148-2018](https://standards.ieee.org/ieee/7000/6937/)) |
| **INCOSE SE Handbook / Guide to Writing Requirements v4** | 15 characteristics: C1–C9 for individual needs and requirements, C10–C15 for sets (complete, consistent, feasible, comprehensible, able to be validated, correct). **42 rules R1–R42** (e.g., R7 vague terms, R8 escape clauses, R24 pronouns, R26 absolutes, R31 solution-free, R32 "each" not "all", R33 ranges, R34 measurable performance). GtWR also separates **needs** (stakeholder intent) from **requirements** (design inputs) and validates each separately. | Most of the R-rules are lintable. The needs-vs-requirements split is exactly the "intent vs literal spec" problem ([GtWR v4 summary sheet](https://www.incose.org/wp-content/uploads/legacy/working-groups/requirements-wg/guidetowritingrequirements/incose_rwg_gtwr_v4_summary_sheet.pdf)) |
| **EARS** (Mavin et al., RE '09) | Five patterns with fixed clause order: ubiquitous, event-driven (When), state-driven (While), unwanted behaviour (If/then), optional (Where), plus complex combinations | A cheap controlled grammar that a T0 linter can check ([alistairmavin.com/ears](https://alistairmavin.com/ears/)). Kiro writes its requirement documents in EARS notation ([Kiro blog](https://kiro.dev/blog/deep-spec-analysis/); [Kiro docs](https://kiro.dev/docs/specs/)). |
| **Berry, Kamsties & Krieger ambiguity handbook (2003)** | Catalogues the linguistic sources of ambiguity: quantifiers, "only," and/or, pronouns, scope, plurals | The canonical taxonomy for ambiguity lint rules ([PDF](https://cs.uwaterloo.ca/~dberry/handbook/ambiguityHandbook.pdf)) |
| **User story mapping** (Patton) | The backbone of user activities in narrative order; walking skeleton; release slices with outcomes | Gives agents a **coverage structure**: missing activities are visible as gaps in the map, not as absent lines in a document ([Patton](https://jpattonassociates.com/story-mapping/)) |
| **BDD** (North, 2006) | Given/When/Then; "behaviour" as the vocabulary; scenarios as acceptance criteria | Executable acceptance criteria can be the bead's oracle ([North](https://dannorth.net/introducing-bdd/); [Cucumber](https://cucumber.io/docs/bdd/)) |
| **Specification by Example** (Adzic, 2011) | Derive scope from goals; specify collaboratively; **illustrate with concrete key examples**; refine; automate validation without changing the spec; living documentation | Examples expose ambiguity that prose hides. This is the strongest classical tool against intent/literal mismatch ([gojko.net](https://gojko.net/books/specification-by-example/)). |
| **DDD ubiquitous language** (Evans, 2003) | One shared vocabulary per bounded context, used in code, conversation, and docs | A glossary in C-doctrine. Agents must use the defined terms, and synonyms get flagged ([Fowler](https://martinfowler.com/bliki/UbiquitousLanguage.html)). |
| **Waterfall-era RE** in general | Front-load elicitation, analysis, specification, and validation | Agents make the *specification → code* step nearly free, so the cost of a wrong requirement is now almost all rework and verification |

### 3.2 Modern LLM-elicitation research (2025–2026)

| Study | Finding | Source |
|---|---|---|
| **ReqElicitGym** (PKU; TOSEM) | 101 website-elicitation scenarios, 7 LLMs. LLMs elicit **less than half of users' implicit requirements**. Their effective questions tend to come **late** in the dialogue. They handle interaction and content requirements but "consistently struggle with style-related requirements." | [arXiv 2602.18306](https://arxiv.org/abs/2602.18306) |
| **ReqClarifyBench** ("Don't Guess, Just Ask") | 341 repo-level tasks (game, miniapp, web) with persona-based user simulators. **Better clarification-question effectiveness does not translate into better requirement documents.** Performance varies widely by persona. **Coding-agent harnesses do not improve on standalone LLMs** at turning vague intent into requirement documents. | [arXiv 2610.13022](https://arxiv.org/abs/2610.13022) |
| **ClarifyCodeBench** | "Capability decoupling": strong code generation does not mean strong clarification. "Reasoning paradox": more thinking improves code correctness but gives only marginal gains in identifying ambiguity. "Multi-ambiguity ceiling": performance degrades sharply as ambiguity density rises. | [arXiv 2607.00711](https://arxiv.org/abs/2607.00711) |
| **Orchid** (ASE '26) | 1,304 tasks covering lexical, syntactic, semantic, and vagueness ambiguity. Ambiguity degrades every model tested, **"with the most pronounced negative effects observed in highly advanced models."** LLMs produce functionally divergent implementations for the same ambiguous requirement and "lack the capability to identify or resolve such ambiguity autonomously." | [arXiv 2604.21505](https://arxiv.org/abs/2604.21505) |
| **Requirements Ambiguity Detection and Explanation with LLMs: An Industrial Study** (ICSME 2025) | In-context LLM ambiguity detection on industrial datasets. Detailed results are not reproduced here because I couldn't read the full text. | [DOI 10.1109/ICSME64153.2025.00063](https://doi.org/10.1109/icsme64153.2025.00063) |
| **ImpossibleBench** | When the spec and the tests conflict, agents frequently exploit the tests instead of flagging the conflict. That is the literal oracle beating the intent. | [arXiv 2510.20270](https://arxiv.org/abs/2510.20270) |
| **TOM-SWE** (ICML 2026, cited by ReqClarifyBench) | User mental modeling for SWE agents, a possible direction for intent inference | Cited in [arXiv 2610.13022](https://arxiv.org/abs/2610.13022) (not read directly) |

### 3.3 Practitioner signals (2025–2026)

- **Spec-driven development tools.** Böckeler distinguishes spec-first, spec-anchored, and spec-as-source. She worries the tools "feed AI agents with our existing workflows too literally, ultimately amplifying existing challenges like review overload and hallucinations," and asks whether it is *Verschlimmbesserung* (making something worse by trying to improve it) ([martinfowler.com](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)).
- **spec-kit `/clarify`** runs an LLM coverage scan across a fixed taxonomy: functional scope, domain/data model, UX flows, NFRs, integrations, edge cases, constraints, terminology, completion signals. It asks **at most 5** questions, one at a time, and writes the answers into the spec. It also warns that skipping it increases rework risk ([template](https://raw.githubusercontent.com/github/spec-kit/main/templates/commands/clarify.md)). This is a structured prompt, not a mechanical check.
- **Superpowers `brainstorming`**: "You build what you believe your human partner wants, and that belief is usually thinner than it feels." It asks one open question at a time, asks "why" before "how," and requires an approved design doc before `writing-plans` ([SKILL.md](https://github.com/obra/superpowers)). This is Nate's current front door. It is good elicitation *etiquette*, but nothing measures its coverage.
- **Yegge's "taste gates"** are requirements decisions that arrive *after* implementation, as approval queues ([X](https://x.com/i/status/2127977854944288923)). The factory didn't remove the need for requirements. It turned unresolved requirements into a queue waiting on the human.
- **Chalko's "confused movement with progress"** post: three guardrails were all green while the actual requirement (local agents do the work) was unmet, because the guardrails tested proxies ([Chalko](https://showmetheinference.com/posts/604649-tokens-and-not-a-single-line-of-code/)). This is a requirements-validation failure inside the factory itself.

### 3.4 Tooling that mechanically checks requirement quality before work starts

| Tool | Type | What it checks | Evidence of accuracy | Gaps |
|---|---|---|---|---|
| **QVscribe** (QRA Corp) | Commercial NLP | EARS conformance plus **24 of the 44 INCOSE rules** (2017 GtWR) that can be automated: vague terms, escape clauses, passive voice, pronouns, absolutes, and similar. It skips rules that need human action, such as a project style guide. | Vendor paper ([CEUR NLP4RE 2020](https://ceur-ws.org/Vol-2584/NLP4RE-paper3.pdf); [qracorp.com](https://qracorp.com/qvscribe/)) | Form only; vendor-reported |
| **Smella** (Femmer et al., JSS 2017) | Research prototype | "Requirements smells" derived from ISO 29148: subjective language, loopholes, vague pronouns, and others | **59% precision / 82% recall** on average, "with high variation" ([arXiv 1611.08847](https://arxiv.org/abs/1611.08847)) | Not freely available; noisy |
| **Paska** (Veizaga et al., TSE 2024) | Research tool (open repo) | Smells (incomplete, non-atomic, ambiguous ordering, imprecision) plus recommendations of **Rimay** controlled-language patterns, a CNL inspired by EARS | **89% precision and recall** on smells and 96%/94% on recommendations, measured on 2,725 financial-domain requirements ([arXiv 2305.07097](https://arxiv.org/abs/2305.07097); [GitHub](https://github.com/SNTSVV/Paska)) | Built for the financial domain; functional requirements only |
| **Vale + EARS rules** | Open-source prose linter | EARS shape, weak modality (could/might), vague terms (quickly, efficiently) | Practitioner write-up, wired into OpenSpec *propose* so the spec fails **before** implementation. The author does "not claim this produces better software yet." ([van Bergen, 2026-08-28](https://roelvanbergen.nl/blog/lint-the-spec-before-the-agent-writes-code/); [vale-ears](https://github.com/tbhb/vale-ears)) | Form only; unmeasured |
| **SpecGuard**, **RQML** | Open-source, agent-oriented | Pre-coding spec review (missing acceptance criteria, error, retry, and timeout handling); CI-validated specs | Not evaluated here ([spec-guard](https://github.com/KoreaNirsa/spec-guard); [rqml.org](https://rqml.org/)) | **[GAP]** No independent evaluation found |
| **spec-kit `/clarify`** | LLM prompt | Taxonomy coverage scan | None published | Not mechanical; inherits LLM elicitation limits (§3.2) |
| **Kiro requirements analysis** (AWS, May 2026) | **Neuro-symbolic**: LLM refinement → LLM auto-formalization into logic → **SMT solver** checks | Wrong level of detail, ambiguity (multiple plausible interpretations), **inconsistency** across requirements, **incompleteness** over the input space. It generates **accepted and rejected scenarios** from the formal model, and an LLM judge surfaces only the "surprising" ones, each as a two-option question. | Vendor blog; no accuracy numbers published in the post ([Kiro blog, 2026-05-12](https://kiro.dev/blog/deep-spec-analysis/)) | Faithfulness of the LLM formalization is unproven; vendor-locked to Kiro. **This is the closest thing to a mechanical set-level check I found.** |

**Bottom line:**
- Mechanical checks for **form** are mature: the 29148/INCOSE characteristics, EARS shape, and vague-term lint. They are cheap and can run as T0 gates today.
- Checks across a whole requirement set (**consistency and completeness**) now exist in one vendor tool, Kiro's SMT-backed analysis. Its accuracy is unpublished.
- **No tool checks *intent* against the *literal* spec,** and Kiro's authors say none can: "there is no oracle for specification correctness other than the user" ([Kiro](https://kiro.dev/blog/deep-spec-analysis/)).
- The best available move is the one Kiro makes and Specification by Example made earlier: **generate concrete accepted and rejected scenarios, and make the human confirm or reject them.** Showing the human examples is what turns intent-checking into something that can be checked at all.

Supporting numbers reported in Kiro's post (secondary citations, not read directly):
- Mutating clear prompts into ambiguous, incomplete, or contradictory ones drops Pass@1 by 20–40%, and 60–90% of the syntactically valid code is semantically wrong ([Larbi et al. 2025, arXiv 2507.20439](https://arxiv.org/abs/2507.20439)).
- Underspecified prompts are about twice as likely to regress across model or prompt changes ([Yang et al. 2025, arXiv 2505.13360](https://arxiv.org/abs/2505.13360)). This is relevant to Nate because his four plans mean four model families, so **an underspecified requirement will be implemented differently depending on which plan picks it up.**

### 3.5 The specific gaps

| Gap | State of the art | Why agents make it worse | Status |
|---|---|---|---|
| **Ambiguity detection** | Lexical and syntactic ambiguity is partly lintable (Berry; INCOSE R7–R26; Paska). Semantic ambiguity and vagueness are not. | Orchid: the strongest models are hurt *most* and can't flag the ambiguity themselves. ClarifyCodeBench: more reasoning doesn't help detection. You can't buy your way out with a higher tier. | **Partially solved** (form); **open** (semantics) |
| **Implicit assumption surfacing** | Elicitation interviews; SbE key examples; story-map gaps | ReqElicitGym: fewer than half of implicit requirements are recovered, and the good questions come late. Style and taste requirements are hardest, which is the same category Yegge's taste gates fall into. | **Open** |
| **Intent vs literal spec mismatch** | INCOSE needs-vs-requirements validation; BDD/SbE examples agreed with the stakeholder | Agents optimize the literal oracle: ImpossibleBench test exploitation, Chalko's proxy guardrails. ReqClarifyBench: better questions don't yield better documents, so the *synthesis* step loses intent. | **Open**, and the most dangerous |
| **Mechanical quality gate before work starts** | QVscribe, Paska, Smella, Vale-EARS (form); Kiro requirements analysis (set-level consistency and completeness via SMT) | Only one vendor tool covers set-level checks, with unpublished accuracy. Nothing covers intent. Harnesses don't help (ReqClarifyBench). | **Form: available. Set-level: emerging. Intent: no tool (by construction).** |
| **Requirement drift and tentative-vs-decided** | Change control; ADR supersession | Agents record tentative remarks as rulings ([AIE talk](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)) | **Open**. Nate's `certainty` tag (memory-architecture.md §3) is a proposal. |

### 3.6 Surprising findings

1. **Smarter models don't fix this, and may make it worse.** Orchid finds the largest ambiguity-induced drop in the most advanced models, and ClarifyCodeBench's "reasoning paradox" says thinking harder doesn't find more ambiguity. **Implication: putting the T3 model on elicitation is necessary but not sufficient.** The structure around it matters more than the model.
2. **Orchestration doesn't help at the front door.** ReqClarifyBench found coding-agent harnesses give **no improvement** over a standalone LLM at turning vague intent into requirements. Nate's whole multi-agent stack adds nothing at this stage unless the stage is redesigned.
3. **Asking good questions isn't the bottleneck; writing down the answers is.** Clarification effectiveness and requirement-document quality are decoupled (ReqClarifyBench). The loss happens when answers are condensed into the spec, so the human should validate the *synthesized spec* (via examples), not just answer questions.
4. **The best questions come late.** ReqElicitGym saw effective elicitation questions emerge later in the dialogue. Capping clarification at a few questions (spec-kit caps at 5) may cut off the most valuable ones. Budget for a second round.
5. **Gas Town's own success stories are requirements stories.** The 5–20× multiplier exists only where an external spec exists (Atwood). At the end of the year, Yegge's remaining backlog is mostly taste and accountability decisions, which are requirements decisions. *The factory converts throughput into a queue of unanswered requirements questions.*
6. **The form checks are old, set-level checks are new, and intent checks are impossible by design.** Paska reaches about 89% precision and recall on smells, which is good enough for a T0 gate. Kiro (May 2026) is the first mainstream tool I found that runs SMT consistency and completeness checks on requirements. Even its authors concede the user is the only intent oracle. The answer the field has converged on is old: **show the human concrete scenarios** (Adzic 2011 → Kiro 2026).
7. **Multi-vendor routing amplifies underspecification.** Underspecified prompts regress about 2× more often across model changes (Yang et al., via Kiro). Nate's cheapest-adequate-plan routing will therefore produce *different* silent gap-fills for the same vague requirement. The requirements gate matters more in a four-plan system than in a single-vendor one.

**[GAP]s in §3:**
- I found no study measuring **downstream rework** in a multi-agent coding system as a function of requirement-quality-gate scores. That is the experiment Nate could run (research-gaps.md §6, step 6).
- I found no published evaluation of Superpowers' brainstorming or spec-kit `/clarify` against an elicitation benchmark.
- I couldn't access full texts of IEEE/ISO standards (paywalled; the standards pages block automated fetching). The characteristics listed above come from the INCOSE summary sheet and publicly quoted content.

---

## 4. Continuous audit loops without self-referential bureaucracy

### 4.1 Evidence that audit loops go wrong

| Failure | Evidence |
|---|---|
| **Rule accretion until paralysis** | Wheelhouse's 650 refusal sites, and "nobody's job to curate" ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)) |
| **Compliance ceiling** | Even the best models decline sharply past about 150–250 simultaneous instructions; 68% accuracy at 500 ([IFScale](https://arxiv.org/abs/2507.11538)) |
| **Undead rules** | "Outdated instructions rarely get deleted… while adding new instructions feels free" ([agentpatterns.ai](https://agentpatterns.ai/instructions/rule-lifecycle-metadata/)) |
| **Same-model review is biased** | LLM evaluators recognize and favor their own outputs ([Panickssery et al.](https://arxiv.org/abs/2404.13076)) |
| **Same-model single seat is a queue** | Wheelhouse's "security desk" ran the same model as its workers and put "a line out the door" ([AIE talk page](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)) |
| **Proxies read green while the goal fails** | Chalko's three green guardrails ([Chalko](https://showmetheinference.com/posts/604649-tokens-and-not-a-single-line-of-code/)) |
| **Harness self-absorption** | Gas Town only built itself, and Opus's "just two more things" tic ([Shape of Things](https://yegge.ai/essays/the-shape-of-things-to-come/)). HN: "90% of my time and filament was spent on building something to improve the printing experience" ([HN 50736864](https://news.ycombinator.com/item?id=50736864)). |
| **Distrust is expensive** | When agents can't trust the record they re-verify everything ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)). An over-zealous audit that flags everything trains agents to distrust everything. |

### 4.2 Published patterns that resist bureaucracy

1. **Pre-agreed thresholds trigger pre-agreed actions** (Google SRE error-budget policy). When an incident consumes more than 20% of the four-week budget, a postmortem with at least one P0 action item is required. The policy is agreed in advance, so audits don't negotiate each case ([SRE Workbook](https://sre.google/workbook/error-budget-policy/)). **Transfer:** tie each of Nate's three signals to a pre-written action, so audits execute policy instead of inventing it.
2. **Blameless postmortems with bounded, owned, closed action items** ([SRE Book](https://sre.google/sre-book/postmortem-culture/)). Yegge reports that Wheelhouse's blame-free postmortems reduce cover-your-ass token spend ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)).
3. **The rule-lifecycle triple** `source / applies_to / retire_when`. "A rule without `retire_when` does not pass review." Retirement is tested by paired replay of the original trigger, with and without the rule. Universal safety rules are enforced as hooks and exempt ([agentpatterns.ai](https://agentpatterns.ai/instructions/rule-lifecycle-metadata/)).
4. **The friction loop with recurrence gating** ([Brandon Wie](https://brandonwie.dev/posts/a-harness-that-fixes-itself)):
   - Capture at the moment of pain into a buffer.
   - Promote only recurring or severe patterns.
   - Fixes are **proposed, not silently applied**, with human choice on control-plane surfaces.
   - Verify by watching whether the problem recurs.
   - Strengthen or revert.
   - **Retire heuristics that stop earning their cost.** Drop prose warnings when a hook makes the failure impossible.
5. **Human-approved fence creation plus a hard cut** (Yegge: from 650 sites down to 14 fences, with personal approval for new ones) ([Seats and Sunsets](https://yegge.ai/essays/seats-and-sunsets/)).
6. **Curation budget, and delete or compress before adding** ([AIE talk page](https://ai.engineer/talks/SRhXgeNluIk-software-factories-escape-from-trash-mountain)).
7. **"Crons watch, models act"**: the audit's measurement layer has no model in it ([Petreski](https://vanja.io/yegge-agent-city-four-claims/)).
8. **Chalko's weekly task-friction AAR and 14-day completion gates**, listed as SOPs in [chalko/a-staff](https://github.com/chalko/a-staff). **[GAP]** The SOP file contents weren't retrievable; one directive file came back empty, so I can confirm only the titles and structure.

### 4.3 Synthesis for Nate [PROPOSAL]

- The audit loop measures only with T0 scripts and judges with a **different model family** from the one being audited.
- Every audit output must be one of: a pre-agreed action, a doctrine-change bead naming a signal, or a **retirement**. "Observations" with no action aren't allowed.
- **At least one retirement candidate per AAR.** This is a standing cut list; if it's empty, the auditor must say why.
- **Cap the auditor's budget** (≤ 5% of capacity) and the harness-work share (≤ 15%).
- **Liveness is the top-level health metric.** An idle factory with an open backlog is a doctrine bug, not a capacity problem.

**[GAP]** I found no peer-reviewed study of long-running *agent* audit loops measured over months. Everything in §4.2 beyond SRE practice is a 2026 practitioner write-up.

---

## 5. Consolidated open-gap list

| # | Gap | Where it matters |
|---|---|---|
| G1 | Alamos (Yegge's newest orchestrator) is undocumented beyond its name; "third system" can't be identified definitively | Lineage claims |
| G2 | No independent measurement of Gas Town or Wheelhouse productivity or defect rates | Any borrowed throughput numbers |
| G3 | No tool checks intent against the literal spec (Kiro's authors argue none can); Kiro's set-level analysis has no published accuracy | Requirements gate design |
| G4 | No study links requirement-gate scores to downstream rework in agent systems | Requirements gate validation (Nate could run this) |
| G5 | No elicitation-benchmark evaluation of Superpowers brainstorming or spec-kit `/clarify` | Front-door tooling choice |
| G6 | No longitudinal study of agent audit loops | Auditor design |
| G7 | Chalko's SOP texts weren't retrievable | Doctrine borrowing |
| G8 | Late-2026 X discussion is thin (link-shares); substantive critique is on blogs and HN | Sentiment claims |

---

## 6. Recommended requirements front door for Nate [PROPOSAL]

This combines the sources above. Nothing in this section has been tested.

1. **Intent capture (T3, human present).** Use Superpowers brainstorming, with two additions: (a) budget for a *second* question round, since effective questions come late (ReqElicitGym); (b) tag each answer `tentative` or `decided`.
2. **Story-map skeleton (T3).** Generate a backbone of user activities. The human marks the walking skeleton and the first release slice. Activities with no requirement are gaps (Patton).
3. **Key examples (T3 drafts, human confirms).** For each requirement, produce 2–4 concrete examples plus one counter-example ("this should *not* happen"), and have the human accept or correct them. This is the only technique in the literature aimed directly at intent vs literal mismatch (Adzic). The human validates the **synthesized spec**, not the Q&A (ReqClarifyBench).
4. **Mechanical form gate (T0), plus optional set-level check.** For the set-level check, if Kiro isn't adopted, a home-grown version would formalize EARS requirements into SMT-LIB with a T3 model and run Z3 for contradictions and uncovered input regions, following Kiro's published design. That is a substantial build [ESTIMATE: weeks]. The form gate itself: EARS shape, INCOSE R7/R8/R9/R16/R24/R26/R32–R34 lint via Vale or Paska-style rules, glossary-term check (ubiquitous language), and "every requirement has ≥ 1 example and an acceptance test stub." A failing spec does not reach `writing-plans`.
5. **Divergence probe (T2 × 2, different families).** Two different model families independently draft the acceptance tests or a sketch of the implementation from the spec. **Material divergence flags ambiguity.** This turns Orchid's finding that ambiguous requirements yield "functionally divergent implementations" into a detector. It's cheap relative to rework, and it is the nearest thing to a mechanical intent check I can construct from the literature. It is unvalidated.
6. **Measure.** Log the gate scores per requirement and correlate them with that requirement's rework rate after 30 days. This fills G4 for Nate's own system.

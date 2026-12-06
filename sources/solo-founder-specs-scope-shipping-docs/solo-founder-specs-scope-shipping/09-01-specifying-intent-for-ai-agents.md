# 09-01 — Specifying your own needs and intent for AI agents

*Part of the [09 — Ideation, Specifying Needs, Scope Control, and Shipping](09-00-index.md) series (research compiled 2026-12-04; split into this set the same day). Every substantive claim carries a bracketed citation `[n]` pointing to this document's References; numbers are series-wide and match the [master list](09-99-references.md). Where advice is my own synthesis rather than something a source says, it is tagged **(synthesis)**. Evidence strength is tagged **[Strong]**, **[Moderate]**, or **[Anecdotal]** (practitioner experience, no controlled evidence).*

**Series:** [Index](09-00-index.md) · [01 Specifying](09-01-specifying-intent-for-ai-agents.md) · [02 Ideation](09-02-bounded-ideation.md) · [03 Scope](09-03-scope-creep.md) · [04 Perfectionism](09-04-perfectionism-and-shipping.md) · [05 Closure](09-05-closure-patterns.md) · [06 Books](09-06-physical-books.md) · [07 Workflows & templates](09-07-solo-workflows-and-templates.md) · [08 Evidence](09-08-evidence-quality.md) · [References](09-99-references.md)

---

<a id="s2"></a>
## 2. Specifying your own needs and intent (reduce ambiguity *before* work starts)

<a id="s2.1"></a>
### 2.1 What the requirements-engineering literature says

- **Ambiguity has known linguistic sources.** Berry, Kamsties & Krieger's handbook catalogs sources such as quantifiers, logical connectives (and/or), pronouns and parallelism problems in requirements and contracts, with inspection guidance [15]. **(synthesis)** These are exactly the traps in prompts: "it should handle users and admins and be fast" contains an ambiguous connective and an unmeasurable adjective.
- **Requirements effort correlates with success.** Hofmann & Lehner's field study of 15 requirements-engineering teams found successful projects devoted a significantly higher share of resources to requirements work (28 percent of project effort, above the averages in earlier field studies) and followed a well-defined process, balancing elicitation, modeling, and validation [16]. **[Moderate–weak]**: small sample, correlational, team projects. **(synthesis)** Don't copy "28%" for a solo project; the transferable point is deliberate time on *what* before *how*.
- **Constrained sentence templates cut ambiguity.** EARS (Easy Approach to Requirements Syntax) restricts natural-language requirements to a handful of patterns (ubiquitous, state-driven, event-driven, optional-feature, unwanted-behavior) [17]. Kiro writes requirements as `WHEN [condition/event] THE SYSTEM SHALL [expected behavior]` to give "structured, testable requirements" [4].

<a id="s2.2"></a>
### 2.2 Behavior-first, example-first specification

- **Given/When/Then** is a style of "specifying a system's behavior using SpecificationByExample," developed by Dan North and Chris Matts within BDD [19]; Gherkin formalizes it as steps matched to executable code [18].
- **Example Mapping** (Cucumber) uses four card colors: **yellow** for the story, **blue** for rules/acceptance criteria, **green** for examples under each rule, **red** for questions that can't be answered now "so we can move on" [18]. It is designed for a group conversation; **(synthesis)** a solo builder can run it alone, or with the agent as skeptic: "list every rule, ≥2 concrete examples per rule (one negative), and flag unanswered questions as red."
- **Working Backwards (Amazon).** Write the press release and FAQ first, "nail" them, then move to documents closer to implementation; the aim is "the minimum set of technology requirements to satisfy what you try to achieve" [20]. **(synthesis)** A half-page press-release-plus-FAQ doubles as your landing-page blurb and your scope boundary.
- **Shape Up pitch.** Work should be specified "not too vague and not too concrete": wireframes are too concrete (over-specify and make estimation worse), words too abstract; shaped work is rough, solved and bounded [21]. Pitch ingredients: Problem, Appetite, Solution, Rabbit holes, No-gos [24]. Anecdotal, but it fits agents well: it gives direction and a boundary, not pixel instructions.
- **Jobs-to-be-Done.** HBR frames JTBD as understanding why customers make the choices they do rather than treating innovation as hit-or-miss [28]. **(synthesis)** Usable solo form, one sentence: *"When ___, I want to ___, so I can ___."* It's the anchor an agent can use to resolve small ambiguities itself.

<a id="s2.3"></a>
### 2.3 Spec-driven development (SDD) and agent context files

| Artifact | What it is | Source |
|---|---|---|
| **Spec Kit** (GitHub, open source) | Process: `constitution` (once per project: principles) → `specify` → `plan` → `tasks` → `implement` → `converge` (repeat implement/converge until "Converged"); also an *idea-assessment* process ending in `go`, `needs-clarification`, or `kill` | [1] |
| **Kiro specs** | Three Markdown files per feature: `requirements.md` (user stories + EARS criteria), `design.md`, `tasks.md`; plus bugfix and quick-spec variants | [3][4] |
| **AGENTS.md** | "A README for agents": setup commands, code style, tests; open format across many coding agents | [6] |
| **CLAUDE.md** | Per-project memory loaded every session; Anthropic advises keeping it short because "every line in it takes a little of Claude's attention on every task" | [7] |

Böckeler's framing: SDD has levels — **spec-first** (write a spec, use it for the task), **spec-anchored** (keep it for maintenance), **spec-as-source** (humans edit only the spec). All current tools are spec-first; maintenance strategy is usually left vague. She also separates *specs* (feature-level, behavior-oriented) from *memory-bank/context files* (rules and product/codebase descriptions applying to every session) [5].

**Critiques to plan around [5]:** the workflow can be "a sledgehammer to crack a nut" (a small bug became 4 user stories with 16 acceptance criteria); artifacts are verbose and repetitive; and there is a risk of a "false sense of control." GitHub itself says the human's role "isn't just to steer. It's to verify" [2]. **(synthesis)** Scale the spec to the task: a one-page brief for a day of work; the full requirements→design→tasks stack only for multi-day or risky features.

<a id="s2.4"></a>
### 2.4 Prompt/spec practices the evidence supports for LLM agents

1. **Tell the agent what it can't see, and give it a check to run.** Anthropic: "tell Claude what it can't see, give it a check to run, and enforce the rules that can't have exceptions" [7]. Put the definition of done in the spec so the agent (or a reviewer subagent) can check against it [7].
2. **Keep standing context short.** In an instruction-density benchmark, the best frontier models reached only 68% accuracy at 500 simultaneous instructions, with a bias toward earlier instructions [10]. Long-context research finds performance is often highest when relevant information is at the beginning or end of the input and "significantly degrades" in the middle [11]. **(synthesis)** Put non-negotiables first (goal, no-gos, verification command); restate critical constraints per task rather than trusting a long standing file. **[Moderate]**: benchmarks, not solo-dev field studies.
3. **Separate non-deterministic from deterministic instructions.** Prompts and CLAUDE.md are read by the model with no guarantee of compliance; hooks, deny rules and managed settings are executed by the harness every time [7]. **(synthesis)** Anything that must never happen (deleting data, touching prod) belongs in a hook/permission rule, not prose.
4. **Use clarification loops.** ClarifyGPT detects ambiguity by sampling multiple implementations, checking whether they disagree on generated test inputs, and asking targeted questions [9]. **(synthesis)** Manual version: ask the agent for two different implementation plans and inspect where they diverge — each divergence is an unspecified requirement.
5. **Fresh context for the build.** Interview → write SPEC.md → new session builds from the file, so the build "begins with a clean context and a written definition of done" [7].

<a id="s2.5"></a>
### 2.5 Templates

The copy/paste templates that accompany this section live in [09-07 — Solo workflows and templates](09-07-solo-workflows-and-templates.md):

- [The "Agent Brief" (one-page spec)](09-07-solo-workflows-and-templates.md#s2.5.1)
- [Interview-the-founder prompt](09-07-solo-workflows-and-templates.md#s2.5.2)
- [Minimal AGENTS.md skeleton](09-07-solo-workflows-and-templates.md#s2.5.3)

**Evidence strength for [§2](#s2):** ambiguity-reduction and example-driven specification are long-standing practice with moderate empirical backing [15][16]; LLM-specific evidence is recent and mostly benchmark-level [8][9][10][11]; SDD toolchains are new and, per their own reviewer, under-evaluated on real codebases [5].

---

## References

*Only the sources cited in this document. Numbers are the series-wide numbers (stable across the 09 set). The complete list is in [09-99-references.md](09-99-references.md). **[vf]** = page opened and the relevant text confirmed during this research; **[meta]** = bibliographic record confirmed via Crossref or search results, full text not opened.*

1. GitHub. *Spec Kit* (README: SDD process; idea assessment `go / needs-clarification / kill`). https://github.com/github/spec-kit [vf]
2. Delimarsky, D. (2025-09-02). "Spec-driven development with AI: Get started with a new open source toolkit." GitHub Blog. https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/ [vf]
3. Kiro. "Specs" docs. https://kiro.dev/docs/specs/ [vf]
4. Kiro. "Feature specs" docs (EARS notation). https://kiro.dev/docs/specs/feature-specs/ [vf]
5. Böckeler, B. (2025-10-15). "Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl." martinfowler.com. https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html [vf]
6. AGENTS.md. "A simple, open format for guiding coding agents." https://agents.md/ [vf]
7. Anthropic. "Best practices for Claude Code." https://code.claude.com/docs/en/best-practices (the older https://www.anthropic.com/engineering/claude-code-best-practices redirects here) [vf]
8. Yang, C. et al. "What Prompts Don't Say: Understanding and Managing Underspecification in LLM Prompts." arXiv:2505.13360. https://arxiv.org/abs/2505.13360 [vf]
9. "ClarifyGPT: Empowering LLM-based Code Generation with Intention Clarification." arXiv:2310.10996. https://arxiv.org/abs/2310.10996 [vf]; published version in *Proc. ACM on Software Engineering* (2024): https://dl.acm.org/doi/10.1145/3660810 [meta]
10. Jaroslawicz, D. et al. (2025). "How Many Instructions Can LLMs Follow at Once?" arXiv:2507.11538. https://arxiv.org/abs/2507.11538 [vf]
11. Liu, N. F. et al. (2023). "Lost in the Middle: How Language Models Use Long Contexts." arXiv:2307.03172. https://arxiv.org/abs/2307.03172 [vf]
15. Berry, D. M., Kamsties, E., Krieger, M. M. (2003). *From Contract Drafting to Software Specification: Linguistic Sources of Ambiguity — A Handbook*, v1.0. https://cs.uwaterloo.ca/~dberry/handbook/ambiguityHandbook.pdf [vf]
16. Hofmann, H. F., Lehner, F. (2001). "Requirements Engineering as a Success Factor in Software Projects." *IEEE Software* 18(4). https://ieeexplore.ieee.org/document/936219 ; open copy: https://ics.uci.edu/~wscacchi/Software-Process/Readings/Req-Engr-SuccessFactors-Software-July01.pdf [vf]
17. Mavin, A., Wilkinson, P., Harwood, A., Novak, M. (2009). "Easy Approach to Requirements Syntax (EARS)." RE'09, pp. 317–322. https://doi.org/10.1109/RE.2009.9 ; guide: https://alistairmavin.com/ears/ [meta]
18. Cucumber. "Example Mapping." https://cucumber.io/docs/bdd/example-mapping/ ; Gherkin reference: https://cucumber.io/docs/gherkin/reference/ [vf]
19. Fowler, M. (2013). "Given When Then." https://martinfowler.com/bliki/GivenWhenThen.html [vf]
20. Vogels, W. (2006). "Working Backwards." All Things Distributed. https://www.allthingsdistributed.com/2006/11/working_backwards.html [vf]
21. Ch. 2 "Principles of Shaping." https://basecamp.com/shapeup/1.1-chapter-02 [vf]
24. Ch. 6 "Write the Pitch" (rabbit holes, no-gos). https://basecamp.com/shapeup/1.5-chapter-06 [vf]
28. Christensen, C. M., Hall, T., Dillon, K., Duncan, D. S. (2016). "Know Your Customers' 'Jobs to Be Done.'" *Harvard Business Review*. https://hbr.org/2016/09/know-your-customers-jobs-to-be-done [vf; paywalled, summary only]

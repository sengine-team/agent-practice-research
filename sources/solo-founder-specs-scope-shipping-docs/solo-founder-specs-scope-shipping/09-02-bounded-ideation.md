# 09-02 — Ideation that yields clear, bounded, testable requirements

*Part of the [09 — Ideation, Specifying Needs, Scope Control, and Shipping](09-00-index.md) series (research compiled 2026-12-04; split into this set the same day). Every substantive claim carries a bracketed citation `[n]` pointing to this document's References; numbers are series-wide and match the [master list](09-99-references.md). Where advice is my own synthesis rather than something a source says, it is tagged **(synthesis)**. Evidence strength is tagged **[Strong]**, **[Moderate]**, or **[Anecdotal]** (practitioner experience, no controlled evidence).*

**Series:** [Index](09-00-index.md) · [01 Specifying](09-01-specifying-intent-for-ai-agents.md) · [02 Ideation](09-02-bounded-ideation.md) · [03 Scope](09-03-scope-creep.md) · [04 Perfectionism](09-04-perfectionism-and-shipping.md) · [05 Closure](09-05-closure-patterns.md) · [06 Books](09-06-physical-books.md) · [07 Workflows & templates](09-07-solo-workflows-and-templates.md) · [08 Evidence](09-08-evidence-quality.md) · [References](09-99-references.md)

---

<a id="s3"></a>
## 3. Ideation that yields clear, bounded, testable requirements

<a id="s3.1"></a>
### 3.1 Diverge, then converge — on a schedule

- Guilford distinguished **convergent** production (seeking one keyed answer) from **divergent** production (searching in many directions: fluency, flexibility, originality, elaboration) [29]. The Design Council's **Double Diamond** operationalizes this: two diamonds of exploring widely or deeply (divergent thinking) and then taking focused action (convergent thinking); Discover and Define form the first diamond — understand the problem rather than assume it, then define the challenge [30].
- **(synthesis)** The failure mode of open-ended ideation is diverging with no scheduled converge step. Make each divergent step time-boxed and end it with a forced-selection artifact (a pitch, a hypothesis, a one-page brief).

<a id="s3.2"></a>
### 3.2 Tools, by how well they produce bounded, testable output

| Tool | What it produces | Solo adaptation | Evidence |
|---|---|---|---|
| **Shape Up shaping** (appetite → elements → rabbit holes/no-gos → pitch) | A bounded concept: "rough, solved, bounded" [21][22][23][24] | Notebook, breadboards, fat-marker sketches, alone or with "a trusted partner" [23] (an agent can play that role) | Anecdotal, widely adopted |
| **Lean Startup hypothesis + MVP** | Build–Measure–Learn: identify the problem, build an MVP "to begin the process of learning as quickly as possible," use "actionable metrics" [31] | Write the falsifiable hypothesis first ([§3.3](#s3.3)) | Practitioner framework; case-based |
| **Opportunity solution tree** (Torres) | Tree from desired outcome → opportunities → solutions → assumption tests [32] | One outcome, ≤3 opportunities, one solution and one assumption test each **(synthesis)** | Practitioner |
| **Impact mapping** (Adzic) | Goals → actors → impacts (behavior changes) → deliverables; helps "expose hidden assumptions" and prioritize "from the goals down to impacts" [33] | A 10-minute map to justify every deliverable | Practitioner |
| **Story mapping** (Patton) | Backbone of user activities with stories sliced into release layers | Cut the first release as a thin end-to-end slice. *(Described from the author's book [34]; I could not open the publisher page to re-verify details.)* | Practitioner |
| **MoSCoW** | Must / Should / Could / Won't-have-*this-time*; created by Dai Clegg at Oracle, used in DSDM for time-boxed projects [35] | Fix the box first, then cap the Musts (e.g., ≤60% of appetite) **(synthesis)** | Practitioner |
| **SMART goals** | Doran's 1981 original: Specific, Measurable, Assignable, Realistic, Time-related [36] | "Assignable" → "owned by me"; every goal needs a number and a date | Management convention |
| **Design sprint** (Google Ventures) | 5 days: map, sketch, decide, prototype, test; "clear data from a realistic prototype" before expensive commitments [37] | Built for teams; a compressed 1–2 day solo version is plausible **(synthesis)** — the point is a *tested prototype*, not a feature list | Practitioner; no RCTs found |
| **Spec Kit idea assessment** | A documented go / needs-clarification / kill decision with evidence [1] | Entry gate for every new idea ([§8.2](09-07-solo-workflows-and-templates.md#s8.2) Phase 0) | New tool |

<a id="s3.3"></a>
### 3.3 Turning an idea into a *falsifiable* requirement **(synthesis, combining [31][19][17][36])**

1. **Hypothesis form:** *"We believe [user] will [behavior] because [reason]. We're right if [metric ≥ threshold] within [window]. We're wrong if [opposite]."* The "wrong if" clause makes it falsifiable and gives you a kill criterion for free.
2. **Acceptance-criteria test:** a criterion passes review only if a stranger (or a script) could say **pass** or **fail** in under five minutes without asking what you meant. Convert adjectives ("fast," "intuitive," "clean") into numbers or observable events ("first result renders in <1 s on a cold load of a 1,000-row dataset"; "a new user completes signup in ≤3 steps unaided").
3. **Counter-example check:** for each rule, write one example that must be *rejected* (green cards should include negatives [18]).
4. **Ban list for requirements:** "etc.," "and/or," "appropriate," "user-friendly," "robust," "support X" without saying what supported means — these map to the ambiguity sources in [15].
5. **Cap:** ≤7 behaviors for a v1 brief; beyond that, split into cycles. (Shape Up similarly says a scope too big for the appetite should be narrowed or have a meaningful part broken off [22].)

<a id="s3.4"></a>
### 3.4 A bounded ideation session (45–90 min) **(synthesis)**

1. *Diverge (15 min, timer):* list problems, not solutions. Optionally ask the agent for ten adjacent problems or counter-ideas.
2. *Pick (5 min):* one problem you have, or can reach users for, within 7 days.
3. *Bound (10 min):* set appetite; find elements via breadboard/fat-marker sketch [23]; list rabbit holes and no-gos [24].
4. *Cheap test (≤1 day):* write the press-release + FAQ [20]; if the customer quote or FAQ answers aren't convincing, kill or re-shape.
5. *Converge (15 min):* write the Agent Brief ([§2.5.1](09-07-solo-workflows-and-templates.md#s2.5.1)). Further ideas go to the parking lot ([§4.2](09-03-scope-creep.md#s4.2)) until v1 ships.

**Evidence strength for [§3](#s3):** the divergent/convergent distinction is long-established psychology [29]; the product frameworks are practitioner-derived. I found no controlled studies comparing these methods for solo founders — treat them as heuristics with good face validity.

---

## References

*Only the sources cited in this document. Numbers are the series-wide numbers (stable across the 09 set). The complete list is in [09-99-references.md](09-99-references.md). **[vf]** = page opened and the relevant text confirmed during this research; **[meta]** = bibliographic record confirmed via Crossref or search results, full text not opened.*

1. GitHub. *Spec Kit* (README: SDD process; idea assessment `go / needs-clarification / kill`). https://github.com/github/spec-kit [vf]
15. Berry, D. M., Kamsties, E., Krieger, M. M. (2003). *From Contract Drafting to Software Specification: Linguistic Sources of Ambiguity — A Handbook*, v1.0. https://cs.uwaterloo.ca/~dberry/handbook/ambiguityHandbook.pdf [vf]
17. Mavin, A., Wilkinson, P., Harwood, A., Novak, M. (2009). "Easy Approach to Requirements Syntax (EARS)." RE'09, pp. 317–322. https://doi.org/10.1109/RE.2009.9 ; guide: https://alistairmavin.com/ears/ [meta]
18. Cucumber. "Example Mapping." https://cucumber.io/docs/bdd/example-mapping/ ; Gherkin reference: https://cucumber.io/docs/gherkin/reference/ [vf]
19. Fowler, M. (2013). "Given When Then." https://martinfowler.com/bliki/GivenWhenThen.html [vf]
20. Vogels, W. (2006). "Working Backwards." All Things Distributed. https://www.allthingsdistributed.com/2006/11/working_backwards.html [vf]
21. Ch. 2 "Principles of Shaping." https://basecamp.com/shapeup/1.1-chapter-02 [vf]
22. Ch. 3 "Set Boundaries" (appetite; fixed time, variable scope). https://basecamp.com/shapeup/1.2-chapter-03 [vf]
23. Ch. 4 "Find the Elements." https://basecamp.com/shapeup/1.3-chapter-04 [vf]
24. Ch. 6 "Write the Pitch" (rabbit holes, no-gos). https://basecamp.com/shapeup/1.5-chapter-06 [vf]
29. Guilford, J. P. (1956). "The structure of intellect." *Psychological Bulletin* 53(4), 267–293. https://doi.org/10.1037/h0040755 [meta]
30. Design Council. "Framework for innovation" (Double Diamond). https://www.designcouncil.org.uk/our-resources/framework-for-innovation/ [vf]
31. The Lean Startup. "Principles." https://theleanstartup.com/principles ; Ries, E. (2011). *The Lean Startup*. Crown Business. [vf]
32. Torres, T. "Opportunity Solution Trees." Product Talk. https://www.producttalk.org/opportunity-solution-tree/ ; Torres, T. (2021). *Continuous Discovery Habits*. Product Talk. [vf]
33. Adzic, G. "Impact Mapping." https://www.impactmapping.org/ ; Adzic, G. (2012). *Impact Mapping*. Provoking Thoughts. [vf]
34. Patton, J. (2014). *User Story Mapping*. O'Reilly. https://www.oreilly.com/library/view/user-story-mapping/9781491904893/ [meta; site blocks automated fetch]
35. ProductPlan. "MoSCoW Prioritization." https://www.productplan.com/glossary/moscow-prioritization/ [vf]
36. Doran, G. T. (1981). "There's a S.M.A.R.T. way to write management's goals and objectives." *Management Review* 70(11), 35–36. https://www.decisionskills.com/uploads/5/1/6/0/5160560/doran_1981_s.m.a.r.t-way-management-review.pdf [meta]
37. Knapp, J., Zeratsky, J., Kowitz, B. (2016). *Sprint*. Simon & Schuster. https://www.gv.com/sprint/ [vf]

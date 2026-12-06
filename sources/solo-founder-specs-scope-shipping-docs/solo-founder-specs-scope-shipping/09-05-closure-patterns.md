# 09-05 — Closure and release patterns

*Part of the [09 — Ideation, Specifying Needs, Scope Control, and Shipping](09-00-index.md) series (research compiled 2026-12-04; split into this set the same day). Every substantive claim carries a bracketed citation `[n]` pointing to this document's References; numbers are series-wide and match the [master list](09-99-references.md). Where advice is my own synthesis rather than something a source says, it is tagged **(synthesis)**. Evidence strength is tagged **[Strong]**, **[Moderate]**, or **[Anecdotal]** (practitioner experience, no controlled evidence).*

**Series:** [Index](09-00-index.md) · [01 Specifying](09-01-specifying-intent-for-ai-agents.md) · [02 Ideation](09-02-bounded-ideation.md) · [03 Scope](09-03-scope-creep.md) · [04 Perfectionism](09-04-perfectionism-and-shipping.md) · [05 Closure](09-05-closure-patterns.md) · [06 Books](09-06-physical-books.md) · [07 Workflows & templates](09-07-solo-workflows-and-templates.md) · [08 Evidence](09-08-evidence-quality.md) · [References](09-99-references.md)

---

<a id="s6"></a>
## 6. Patterns that help an individual with limited attention force closure and release

<a id="s6.1"></a>
### 6.1 Flow: Kanban, WIP limits, Little's Law, Theory of Constraints

- **Little's Law:** L = λW — the long-term average number of items in a stationary system equals the average arrival rate times the average time in the system, regardless of arrival or service distributions [70][71]. **(synthesis)** With throughput fixed (you ship ~X slices a week), average lead time scales with work in progress: five half-done features means each takes ~5× longer to land than doing one at a time.
- Reinertsen argues queues drive long cycle times, smaller batches shorten cycle time and speed feedback, and constraining WIP controls flow [72]. **[Moderate]** (theory plus industrial cases).
- **Theory of Constraints** (Goldratt, *The Goal*, 1984): every system has at least one constraint; identify it and restructure around it [73]. **(synthesis)** With coding agents, typing code is rarely your constraint — your attention (deciding, reviewing, verifying) is. Böckeler's review-burden observation [5] and METR's data that developers spent time reviewing and correcting AI output [12] are consistent with this. Protect that constraint: WIP of 1–2, short specs, automated checks that reduce review load.
- **Practical rules (synthesis):** one active slice plus one bug lane; finish or park before pulling new work; WIP limits apply to *agent sessions* too — don't run five parallel agents you can't review.

<a id="s6.2"></a>
### 6.2 Small batches, trunk-based development, continuous delivery

- DORA: working in small batches lets you "rapidly test hypotheses" and "course correct or revisit assumptions" [65]. Trunk-based development: short-lived branches, merge to trunk at least daily, codebase always releasable on demand [66][68]. Accelerate's survey findings associate small batches, trunk-based work and frequent deploys with better outcomes; in 2017 data, high performers deployed multiple times a day with lead times under an hour, versus weeks to months for low performers [67]. **[Moderate]**: large survey, correlational, organization-level (not solo).
- DORA's 2024 report: AI adoption improves some outcomes but "negatively impacts software delivery stability and throughput," reminding teams that "fundamentals like small batch sizes and robust testing remain crucial" [14]. **[Moderate]** **(synthesis)** The agent hazard is *large, unreviewed diffs*: keep each agent task to a size you can review in ~15 minutes and verify with a command.
- Agile principle: "Deliver working software frequently, from a couple of weeks to a couple of months, with a preference to the shorter timescale" [38].

<a id="s6.3"></a>
### 6.3 OODA and fast feedback

Boyd's OODA loop (observe, orient, decide, act) stresses continuous feedback and "late commitment" as an element of agility [74]. **(synthesis)** A solo builder's loop needs *real observations* — usage, a user's reaction, a failing check — at least weekly; building without observation is just acting.

<a id="s6.4"></a>
### 6.4 Feature flags and staged delivery

Fowler's taxonomy: **release toggles** let in-progress features be merged into trunk while the branch stays deployable ("latent code which may never be turned on"); **ops toggles/kill switches** let operators degrade a feature quickly; release toggles should be short-lived [69]. **(synthesis)** For a solo launch: ship v1 with uncertain features hidden behind a flag, release to 5–10 users, then widen. This shrinks the blast radius (less fear of judgment) and decouples "deploy" from "announce."

<a id="s6.5"></a>
### 6.5 Getting Things Done: the "next action"

GTD's building blocks include capture, Next Actions, Projects and Someday/Maybe lists [75]. **(synthesis)** The usable core for limited attention: every active project always has one physically doable next action written down; vague entries ("work on auth") become "write a failing test for login with a wrong password." It pairs with the finding that a specific plan frees cognitive resources [53].

<a id="s6.6"></a>
### 6.6 Implementation intentions, pre-mortems, kill criteria

- **If-then plans** [76]: "If situation X arises, then I will do Y." The 2006 meta-analysis (94 independent tests, 8,461 participants) found a medium-to-large effect on goal attainment (d = .65, 95% CI .60–.70) [77]. **[Strong]** (meta-analysis; mixed domains, not software-specific). Examples:
  - *If* it's 9:00 on a work day, *then* I open BRIEF.md and run the verification command before anything else.
  - *If* I think of a new feature, *then* I add one line to PARKING_LOT.md and return to the current slice.
  - *If* I catch myself editing styling after the DoD is green, *then* I stop and run the release checklist.
- **Pre-mortem (Klein):** imagine the project has failed, then list why [78]. Klein's article cites research by Mitchell, Russo & Pennington (1989) as finding that prospective hindsight "increases the ability to correctly identify reasons for future outcomes by 30%." **Caution:** the 1989 paper's reported results concern the *certainty* of outcomes (more reasons and more episodic explanations for certain outcomes) and found little effect of temporal perspective; I could not find the 30% figure there [79]. Keep the technique as a cheap heuristic **[Anecdotal–Moderate]**, but don't quote the 30%.
- **Kill criteria / "States and Dates":** Annie Duke's *Quit* has sections titled "Kill Criteria" and "States and Dates" [80]; interview coverage describes setting specific, measurable signals and a date or resource limit before starting [81]. **[Anecdotal]** (popular decision science; builds on sunk-cost research [55][56]).
- **Circuit breaker (Shape Up):** see [§4.2 #3](09-03-scope-creep.md#s4.2) [26]. Spec Kit's idea assessment ends in `go`, `needs-clarification` or `kill`, and the docs say "stopping with a documented reason is also a useful outcome" [1].

<a id="s6.7"></a>
### 6.7 Cost of delay

Fowler's YAGNI includes a **cost of delayed value** (what you could have shipped while building the speculative feature) [39]; Reinertsen's framework stresses quantifying cost of delay to make queues visible [72]. **(synthesis)** Solo version: for each candidate slice, estimate the *value per week* of having it live; ship the highest value-per-effort first; anything with low value-per-week and non-trivial effort is a candidate for the "won't" list.

<a id="s6.8"></a>
### 6.8 Gall's Law as a design constraint

"A complex system designed from scratch never works and cannot be patched up to make it work. You have to start over with a working simple system" (Gall, *Systemantics*, 1975) [82]. **[Anecdotal]**, but consistent with walking-skeleton practice [62]. Use it to justify v0 → v1 → v2 rather than a grand v1.

---

## References

*Only the sources cited in this document. Numbers are the series-wide numbers (stable across the 09 set). The complete list is in [09-99-references.md](09-99-references.md). **[vf]** = page opened and the relevant text confirmed during this research; **[meta]** = bibliographic record confirmed via Crossref or search results, full text not opened.*

1. GitHub. *Spec Kit* (README: SDD process; idea assessment `go / needs-clarification / kill`). https://github.com/github/spec-kit [vf]
5. Böckeler, B. (2025-10-15). "Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl." martinfowler.com. https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html [vf]
12. METR (2025). "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." arXiv:2507.09089. https://arxiv.org/abs/2507.09089 [vf]
14. DORA (2024). 2024 DORA Report summary. https://dora.dev/research/2024/dora-report/ [vf]
26. Ch. 8 "The Betting Table" (circuit breaker). https://basecamp.com/shapeup/2.2-chapter-08 [vf]
38. Agile Manifesto. "Principles behind the Agile Manifesto." https://agilemanifesto.org/principles.html [vf]
39. Fowler, M. "Yagni." https://martinfowler.com/bliki/Yagni.html [vf]
53. Masicampo, E. J., Baumeister, R. F. (2011). "Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals." *JPSP* 101(4), 667–683. https://doi.org/10.1037/a0024192 ; https://pubmed.ncbi.nlm.nih.gov/21688924/ [meta; abstract confirmed via search]
55. Arkes, H. R., Blumer, C. (1985). "The psychology of sunk cost." *Organizational Behavior and Human Decision Processes* 35(1), 124–140. https://doi.org/10.1016/0749-5978(85)90049-4 [meta]
56. Staw, B. M. (1976). "Knee-deep in the big muddy: A study of escalating commitment to a chosen course of action." *Organizational Behavior and Human Performance* 16(1), 27–44. https://doi.org/10.1016/0030-5073(76)90005-2 [meta]
62. Cockburn, A. "Walking skeleton" (definition as quoted on the C2 wiki): https://wiki.c2.com/?WalkingSkeleton ; see also Freeman, S., Pryce, N. (2009), *Growing Object-Oriented Software, Guided by Tests*. [meta]
65. DORA. "Working in small batches." https://dora.dev/capabilities/working-in-small-batches/ [vf]
66. DORA. "Trunk-based development." https://dora.dev/capabilities/trunk-based-development/ [meta]
67. Forsgren, N., Humble, J., Kim, G. (2018). *Accelerate*. IT Revolution. Excerpt: https://itrevolution.com/wp-content/uploads/2022/06/ACC_excerpt.pdf ; summary: https://itrevolution.com/articles/24-key-capabilities-to-drive-improvement-in-software-delivery/ [meta]
68. Trunk Based Development. https://trunkbaseddevelopment.com/ [vf]
69. Hodgson, P. (2017). "Feature Toggles (aka Feature Flags)." martinfowler.com. https://martinfowler.com/articles/feature-toggles.html [vf]
70. Little, J. D. C. (1961). "A proof for the queuing formula: L = λW." *Operations Research* 9(3), 383–387. https://doi.org/10.1287/opre.9.3.383 [meta]
71. "Little's law." Wikipedia. https://en.wikipedia.org/wiki/Little%27s_law [vf]
72. Reinertsen, D. G. (2009). *The Principles of Product Development Flow*. Celeritas. Chapter 1: http://celeritaspublishing.com/wp-content/uploads/2013/07/ReinertsenFLOWChap1.pdf [meta; link intermittently unavailable]
73. "Theory of constraints." Wikipedia (Goldratt, *The Goal*, 1984). https://en.wikipedia.org/wiki/Theory_of_constraints [vf]
74. "OODA loop." Wikipedia (J. Boyd). https://en.wikipedia.org/wiki/OODA_loop [vf]
75. Allen, D. (2001/2015). *Getting Things Done*. Penguin. https://www.penguinrandomhouse.com/books/316003/getting-things-done-by-david-allen/ ; https://gettingthingsdone.com/ [vf]
76. Gollwitzer, P. M. (1999). "Implementation intentions: Strong effects of simple plans." *American Psychologist* 54(7), 493–503. https://doi.org/10.1037/0003-066X.54.7.493 [meta]
77. Gollwitzer, P. M., Sheeran, P. (2006). "Implementation intentions and goal achievement: A meta-analysis of effects and processes." *Advances in Experimental Social Psychology* 38, 69–119. https://doi.org/10.1016/S0065-2601(06)38002-1 ; PDF copy: https://www.onsecondthought.me/8/TIP4_GollwitzerSheeran2016.pdf [meta; figures confirmed via search]
78. Klein, G. (2007). "Performing a Project Premortem." *Harvard Business Review*. https://hbr.org/2007/09/performing-a-project-premortem [vf; the "30%" wording confirmed from a copy of the article via search]
79. Mitchell, D. J., Russo, J. E., Pennington, N. (1989). "Back to the future: Temporal perspective in the explanation of events." *Journal of Behavioral Decision Making* 2(1), 25–38. https://onlinelibrary.wiley.com/doi/10.1002/bdm.3960020103 ; PDF: https://www.onsecondthought.me/8/TIP5_MitchellRussoandPennington1989JBDM.pdf [vf]
80. Duke, A. (2022). *Quit: The Power of Knowing When to Walk Away*. Portfolio/Penguin (table of contents lists "Kill Criteria" and "States and Dates"). Excerpt: https://www.annieduke.com/site/uploads/Quit_designedExcerpt.pdf ; https://www.penguinrandomhouse.com/books/566103/quit-by-annie-duke/ [vf]
81. Freakonomics Radio. "Annie Duke Thinks You Should Quit." https://freakonomics.com/podcast/annie-duke-thinks-you-should-quit/ [meta]
82. Gall, J. (1975). *Systemantics* (Gall's Law). https://en.wikipedia.org/wiki/Gall%27s_law ; https://en.wikipedia.org/wiki/Systemantics [vf]

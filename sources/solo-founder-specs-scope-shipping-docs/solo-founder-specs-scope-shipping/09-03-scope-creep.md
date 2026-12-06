# 09-03 — Scope creep in personal and solo projects

*Part of the [09 — Ideation, Specifying Needs, Scope Control, and Shipping](09-00-index.md) series (research compiled 2026-12-04; split into this set the same day). Every substantive claim carries a bracketed citation `[n]` pointing to this document's References; numbers are series-wide and match the [master list](09-99-references.md). Where advice is my own synthesis rather than something a source says, it is tagged **(synthesis)**. Evidence strength is tagged **[Strong]**, **[Moderate]**, or **[Anecdotal]** (practitioner experience, no controlled evidence).*

**Series:** [Index](09-00-index.md) · [01 Specifying](09-01-specifying-intent-for-ai-agents.md) · [02 Ideation](09-02-bounded-ideation.md) · [03 Scope](09-03-scope-creep.md) · [04 Perfectionism](09-04-perfectionism-and-shipping.md) · [05 Closure](09-05-closure-patterns.md) · [06 Books](09-06-physical-books.md) · [07 Workflows & templates](09-07-solo-workflows-and-templates.md) · [08 Evidence](09-08-evidence-quality.md) · [References](09-99-references.md)

---

<a id="s4"></a>
## 4. Scope creep in personal and solo projects

<a id="s4.1"></a>
### 4.1 Why it happens

- **Structural opacity.** Shape Up: "Scope grows naturally. Scope creep isn't the fault of bad clients, bad managers, or bad programmers. Projects are opaque at the macro scale. You can't see all the little micro-details of a project until you get down into the work. Then you discover not only complexities you didn't anticipate, but all kinds of things that could be fixed or made better" [27]. In a solo project you play client, manager and programmer — nobody says no.
- **Optimistic estimates.** The planning fallacy: people predict from the best-case "inside view" [41]. Kahneman & Tversky's corrective is the "outside view" using a reference class of similar projects, later applied by Flyvbjerg as reference-class forecasting [42]. **[Strong]** for the bias; interventions vary.
- **Extra features aren't free even if the code is.** YAGNI: cost of build, delay, carry and repair [39]. The Agile Manifesto states it positively: "Simplicity—the art of maximizing the amount of work not done—is essential" [38].
- **Backlogs as weight.** Shape Up argues against standing backlogs ("Backlogs are a big weight we don't need to carry"), holding that important ideas come back on their own and keeping decentralized lists instead [25]. **[Anecdotal]** — defensible, but opposite to GTD's capture-everything instinct ([§6.5](09-05-closure-patterns.md#s6.5)); the hybrid in [§4.2 #6](#s4.2) reconciles them.

<a id="s4.2"></a>
### 4.2 Concrete tactics (roughly ranked by leverage)

1. **Appetite — fixed time, variable scope.** "Appetites start with a number and end with a design"; with a deadline "all of a sudden you have to make decisions," trading off time, quality and scope [22]. Shape Up's team cycles are six weeks; it found two weeks too short for teams because of planning overhead [26]. **(synthesis)** For a solo builder: 1–3 weeks for v1, and 1–2 days per agent-delivered slice.
2. **Pitch-level boundaries: no-gos and rabbit holes,** written before the build [24]. Basecamp example: no WYSIWYG editing in v1 — "given the appetite it was important to mark this as a no-go" [24].
3. **Circuit breaker.** "Teams have to ship the work within the amount of time that we bet. If they don't finish, by default the project doesn't get an extension"; a project that doesn't finish means the shaping was wrong, so reframe instead of investing more in a bad approach [26]. **(synthesis)** Solo version: a missed appetite triggers a mandatory 30-minute re-shape session (cut, re-bet, or kill), never a silent extension.
4. **Scope hammering at the end.** Shape Up: "Cutting scope isn't lowering quality," compare to baseline (what users do today, not an ideal), QA is for the edges, and "question any new work that comes up before we accept it as necessary" [27].
5. **Not-doing list.** Keep a visible list of what you've chosen not to do: the pitch's no-gos [24] plus MoSCoW's "won't have this time" [35].
6. **Parking lot with a one-way door.** New ideas go into one file and cannot enter the current cycle; they're reviewed only at cycle boundaries. Shape Up's "Important ideas come back" is the argument that you can afford to forget most of them [25]. **(synthesis)** GTD-compatible: capture is cheap, commitment is expensive.
7. **Change control for one — the swap rule.** *(synthesis from fixed-time/variable-scope [22] and WIP limits [71].)* To add anything, remove something of equal size. Answer in writing: (a) Which brief behavior does this serve? (b) What happens to a user if it's absent at launch? (c) What do I cut? (d) Does it change the definition of done? If (a) is empty, it goes to the parking lot.
8. **WIP limit: one active slice (+ one bug lane).** See [§6.1](09-05-closure-patterns.md#s6.1).
9. **Feature freeze.** **(synthesis from scope hammering [27] and the circuit breaker [26])** At ~75% of the appetite, freeze behaviors: only definition-of-done items, bug fixes and docs. (Distinct from the "no code freezes" integration advice in trunk-based development [67] — that concerns merge cadence, not scope.)
10. **Agent guardrails against creep.** In the brief: "Do not add features or refactors beyond this brief; list suggestions under PARKING LOT" ([§2.5.1](09-07-solo-workflows-and-templates.md#s2.5.1)). For hard rules use harness-level deny rules/hooks [7]. Review diffs for files or dependencies outside the brief.
11. **Tripwires (measure it).** **(synthesis)** Count behaviors at start vs now, commits not traceable to a brief item, and parking-lot growth. If >20% of a week's commits are untraceable, re-read the brief aloud and either re-commit or re-shape.

<a id="s4.3"></a>
### 4.3 Weekly scope-control ritual (15 minutes) **(synthesis)**

1. Read the brief's *Outcome*, *Appetite* and *No-gos* aloud (30 seconds).
2. Burn-up check: behaviors done / total vs days used / appetite. If >50% of days are used and <30% of behaviors are done, cut now.
3. Process the parking lot: delete most entries; promote at most one to the next cycle's candidate list.
4. Re-run the swap rule on anything added this week.
5. Update kill-criteria status: green / yellow / red.

**Evidence strength for [§4](#s4):** the mechanisms (opacity, planning fallacy, carrying costs) are well grounded [27][41][39]; the tactics are practitioner-tested, mostly in teams. Little published evidence exists for solo projects specifically. I deliberately omit the scope-creep "statistics" often quoted online because I could not verify a primary source.

---

## References

*Only the sources cited in this document. Numbers are the series-wide numbers (stable across the 09 set). The complete list is in [09-99-references.md](09-99-references.md). **[vf]** = page opened and the relevant text confirmed during this research; **[meta]** = bibliographic record confirmed via Crossref or search results, full text not opened.*

7. Anthropic. "Best practices for Claude Code." https://code.claude.com/docs/en/best-practices (the older https://www.anthropic.com/engineering/claude-code-best-practices redirects here) [vf]
22. Ch. 3 "Set Boundaries" (appetite; fixed time, variable scope). https://basecamp.com/shapeup/1.2-chapter-03 [vf]
24. Ch. 6 "Write the Pitch" (rabbit holes, no-gos). https://basecamp.com/shapeup/1.5-chapter-06 [vf]
25. Ch. 7 "Bets, Not Backlogs." https://basecamp.com/shapeup/2.1-chapter-07 [vf]
26. Ch. 8 "The Betting Table" (circuit breaker). https://basecamp.com/shapeup/2.2-chapter-08 [vf]
27. Ch. 14 "Decide When to Stop" (scope grows like grass; scope hammering). https://basecamp.com/shapeup/3.5-chapter-14 [vf]
35. ProductPlan. "MoSCoW Prioritization." https://www.productplan.com/glossary/moscow-prioritization/ [vf]
38. Agile Manifesto. "Principles behind the Agile Manifesto." https://agilemanifesto.org/principles.html [vf]
39. Fowler, M. "Yagni." https://martinfowler.com/bliki/Yagni.html [vf]
41. Buehler, R., Griffin, D., Ross, M. (1994). "Exploring the 'planning fallacy': Why people underestimate their task completion times." *JPSP* 67(3), 366–381. https://doi.org/10.1037/0022-3514.67.3.366 ; open PDF: https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366%2C_1994.pdf [meta]; figures also summarized at https://en.wikipedia.org/wiki/Planning_fallacy [vf]
42. Flyvbjerg, B. (2021). "Top Ten Behavioral Biases in Project Management: An Overview." *Project Management Journal*. https://journals.sagepub.com/doi/full/10.1177/87569728211049046 (describes Kahneman & Tversky 1979, "Intuitive prediction: Biases and corrective procedures," and reference-class forecasting) [meta]
67. Forsgren, N., Humble, J., Kim, G. (2018). *Accelerate*. IT Revolution. Excerpt: https://itrevolution.com/wp-content/uploads/2022/06/ACC_excerpt.pdf ; summary: https://itrevolution.com/articles/24-key-capabilities-to-drive-improvement-in-software-delivery/ [meta]
71. "Little's law." Wikipedia. https://en.wikipedia.org/wiki/Little%27s_law [vf]

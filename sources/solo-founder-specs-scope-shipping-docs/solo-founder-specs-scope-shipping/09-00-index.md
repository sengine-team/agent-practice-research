# 09 — Ideation, Specifying Needs, Scope Control, and Shipping (for a solo builder — software built with AI agents, and physical books)

*Research compiled 2026-12-04; extended the same day to cover physical products (books) after the owner clarified they ship physical books, not only software — the book-specific material is [§7](09-06-physical-books.md#s7) and [§8.6](09-07-solo-workflows-and-templates.md#s8.6), with new references 86–116. Split into this set of focused documents the same day. Section numbers (§2, §7.1, etc.) are unchanged. Every substantive claim carries a bracketed citation `[n]` that points to that document's References and to the [series master list](09-99-references.md); numbers are stable across the set. Where advice is my own synthesis rather than something a source says, it is tagged **(synthesis)**. Evidence strength is tagged **[Strong]**, **[Moderate]**, or **[Anecdotal]** (practitioner experience, no controlled evidence).*

This is the index for a set of research documents originally written as one file (`09-ideation-specifying-needs-scope-and-shipping.md`). Nothing was dropped in the split; each section, template, table and caveat lives in exactly one of the files below.

---

<a id="s0"></a>
## 0. TL;DR — the twelve most actionable findings (software *and* physical products), plus six for physical books

1. **Agents are literal-minded; ambiguity is the main failure mode, not coding skill.** GitHub's rationale for spec-driven development is that agents should be treated "like literal-minded pair programmers" who "still need unambiguous instructions" [2]. Anthropic's Claude Code guide says the usual failure is the agent building "something different from what you had in mind," or declaring done with no way to check its work [7].
2. **Let the agent interview you before it writes anything.** Claude Code's docs recommend: "Interview me until you could write the spec, then write it to SPEC.md," then start a *fresh session* to build from it [7]. Research on clarifying questions for code generation supports this (ClarifyGPT raised GPT-4 Pass@1 from 70.96% to 80.80% on one benchmark) [9] **[Moderate]**.
3. **Specify behavior as observable pass/fail statements** (Given/When/Then, EARS "WHEN … THE SYSTEM SHALL …") and concrete *examples*, not adjectives [4][17][18][19].
4. **Fix time, flex scope.** Shape Up's "appetite" starts with a number and ends with a design; estimates do the opposite [22]. This is probably the single most useful anti-creep and anti-perfectionism device in the literature **[Anecdotal but widely adopted]**.
5. **Write the "no-gos" and "rabbit holes" down before building.** A Shape Up pitch has five ingredients: problem, appetite, solution, rabbit holes, no-gos [24].
6. **"Scope grows like grass" — it is not a character flaw.** Projects are opaque at the macro scale; you only see the micro-details once inside the work [27]. So the control must be structural (freeze, parking lot, swap rule), not willpower.
7. **Perfectionism is two things.** *Strivings* (high standards) are neutral-to-positive; *concerns* (fear of mistakes and judgment) drive burnout and distress [45][46][49]. Aim interventions at the concerns: make shipping small, safe, reversible.
8. **Perfectionism is a weak predictor of procrastination; task aversiveness, low self-efficacy, impulsiveness and delay are the strong ones** (Steel's meta-analysis: perfectionism r = −.03) [50]. Corollary **(synthesis)**: don't try to "cure" perfectionism — shrink the task, make the first step winnable, and bring the deadline close.
9. **Underestimating is the default.** Students predicted 33.9 days for a thesis and took 55.5; only ~30% finished by their own prediction [41]. Use the outside view (your own past projects) and cap the budget with a hard stop.
10. **Decide quitting rules in advance.** Annie Duke's *Quit* teaches "kill criteria" and "states and dates" [80]; Shape Up's "circuit breaker" says work that isn't done in the time bet does *not* get an automatic extension [26].
11. **If-then plans work.** Implementation intentions have a medium-to-large effect on goal attainment (d = .65; 94 tests, 8,461 participants) [77]. Making a specific plan also removed the mental intrusion of unfinished goals in lab studies [53].
12. **Small batches + a walking skeleton + a written definition of done.** DORA/Accelerate link small batches, trunk-based development and frequent deploys with better delivery performance [65][66][67] (survey-based, correlational). Gall's Law: complex systems that work evolved from simple systems that worked [82].

**Added for physical books (details in [§7](09-06-physical-books.md#s7) and [§8.6](09-07-solo-workflows-and-templates.md#s8.6)):**

13. **Print is a batch release, not continuous delivery.** A fix to a printed book never reaches copies already in readers' hands; print-on-demand (POD) only lets you fix the *file* for future copies. KDP treats typo fixes as small but a page-count change over 10% as a new edition needing its own ISBN [100][105]. So find errors in *reversible* stages first: beta reader PDF → printed proof → small POD run → only then any large offset run ([§7.0](09-06-physical-books.md#s7.0), [§7.4](09-06-physical-books.md#s7.4)) **(synthesis)**.
14. **Replace "feature freeze" with three dated locks:** manuscript lock → layout lock → print-ready lock. Editors' own guidance puts proofreading on *laid-out* pages to catch errors that slipped through *and errors introduced during layout* [112], so text changes after layout defeat the proof. KDP enforces a hard freeze five days before a scheduled new print release, but offers no print pre-orders [99] ([§7.2.2](09-06-physical-books.md#s7.2.2), [§7.5](09-06-physical-books.md#s7.5)).
15. **Success makes physical projects late.** In Mollick's study of 471 successful Kickstarter design/technology projects, only 24.9% delivered on time, the late ones averaged 2.4 months over, and projects funded at 10× their goal were half as likely to deliver at a given time [86]. A survey of larger projects found a complete schedule *before launch* reduced delays [87]. Treat stretch goals as scope added after commitment ([§7.2](09-06-physical-books.md#s7.2)) **[Moderate; tech/design projects, not books]**.
16. **Book the humans and the printer first; the calendar is mostly queues.** Reedsy's marketplace averages 57 days for an editor and 66 days for a designer from acceptance to delivery [111]; editors can be booked weeks out [112]; IngramSpark says indie bookstores often order 3–4 months before publication and national chains about six [107]; vendor-quoted offset production plus sea freight is roughly 5–11 weeks after proof approval [113]. Schedule *backwards* from the date that matters and add buffer ([§7.5.2](09-06-physical-books.md#s7.5.2)) **[vendor/marketplace sources]**.
17. **Perfectionism in writing has its own levers:** rigid rules, premature editing and unclear evaluative criteria were named causes of writing blocks in Rose's study [93]; regularly scheduled sessions beat waiting for inspiration in Boice's small experiment, with heavy punishment producing more pages but fewer ideas per page [91][92]. Use a **fixed number of revision passes, each at one level (structure → argument → line), with exit criteria and a dated manuscript lock** ([§7.3.1](09-06-physical-books.md#s7.3.1)) **[Moderate–weak, small old studies; the pass table is synthesis]**.
18. **Write the Book Spec before the book:** promise, reader, page/word budget, trim/paper/ink/binding, ISBN per format, metadata, and the "no-gos" list; the physical fields (trim, page count, ink, paper, bleed) determine cost, spine width and cover file, so decide them once before layout [97][103] ([§7.1](09-06-physical-books.md#s7.1), template in [§7.1.5](09-07-solo-workflows-and-templates.md#s7.1.5)).

**Honest caveats up front:** (a) much of this literature is practitioner opinion, not controlled research; (b) several popular "facts" do not hold up (the Zeigarnik memory effect, the "30% pre-mortem" statistic, a retracted deadline study — see [§9](09-08-evidence-quality.md#s9)); (c) AI-assisted-dev evidence moves fast: METR's much-cited 2025 RCT is now flagged by METR itself as out of date [13]; (d) for books I found vendor and platform documentation, a few small writing-process studies and crowdfunding research on physical goods — but **no controlled research** on word-count creep, errata cost, or ARC/beta-reader effectiveness ([§7.7](09-06-physical-books.md#s7.7)).

---


<a id="s1"></a>
## 1. Introduction: the failure loop, and why AI agents amplify it

A solo builder with AI agents faces a recognizable loop **(synthesis)**:

```
vague intent → agent fills gaps with its own guesses → output "kind of right"
→ re-prompt / add features to steer → scope grows → "not good enough yet"
→ polish, rework, new idea → no defined finish line → never ships
```

Three facts make the loop worse with agents:

- **Agents silently resolve ambiguity.** In a study of prompt underspecification, LLMs inferred unspecified requirements by default only 41.1% of the time; underspecified prompts were 2× as likely to regress across model or prompt changes, with accuracy drops sometimes exceeding 20%. Yet "simply specifying all requirements does not consistently help," because models have limited instruction-following ability and requirements can conflict [8]. The goal is therefore *the right* requirements, stated briefly and without contradiction — not exhaustive ones. **[Moderate]** (single study; prompt-level tasks.)
- **Cheaper code increases the pull toward scope.** When a feature costs minutes, "why not add it" is tempting. Fowler's YAGNI analysis lists costs that don't vanish: cost of build, cost of delay (value you could have shipped instead), cost of carry (complexity that makes other features harder), and cost of repair [39]. **(synthesis)** AI lowers only the first.
- **Your attention — reviewing and deciding — becomes the constraint.** Böckeler (Thoughtworks) found spec-driven tools produced "a LOT of markdown files" that were "very verbose and tedious to review," concluding "I'd rather review code than all these markdown files" [5]. In METR's RCT, developers forecast a 24% AI speed-up and afterwards believed AI had sped them up 20%, yet measured completion time rose 19% [12] — felt productivity with agents is unreliable. METR now says those results "no longer reflect the current impact of AI models" and that its follow-up data were an unreliable signal [13]; treat the study as evidence about perception bias, not current tool speed. **[Moderate, dated]**

**The physical-product twist (books):** the same loop exists for a book ("one more chapter," "one more pass"), but the *cost of being wrong* changes shape. Software can be patched after release; a printed book is a batch release, and only print-on-demand narrows the gap ([§7.0](09-06-physical-books.md#s7.0)). That asymmetry is why [§7](09-06-physical-books.md#s7) puts more weight on *reversible stages* (proofs, ARCs, small runs), *dated locks*, and *production lead times* — and why the software workflow in [§8.2](09-07-solo-workflows-and-templates.md#s8.2) has a parallel for books in [§8.6](09-07-solo-workflows-and-templates.md#s8.6).

The sections below cover the five research areas ([§2](09-01-specifying-intent-for-ai-agents.md#s2)–[§6](09-05-closure-patterns.md#s6)), the book-specific extension ([§7](09-06-physical-books.md#s7)), and then merge them into one workflow ([§8](09-07-solo-workflows-and-templates.md#s8)).

---

<a id="s-reading"></a>
## Reading order

Read the [TL;DR](#s0) and [introduction](#s1) below first. Then follow the documents in number order. If you are here mainly to ship a physical book, still skim [01](09-01-specifying-intent-for-ai-agents.md)–[05](09-05-closure-patterns.md) (the same failure loop applies), then spend your time on [06](09-06-physical-books.md) and [07](09-07-solo-workflows-and-templates.md). Use [08](09-08-evidence-quality.md) and the [master references](09-99-references.md) when you need to check a claim.

**Series:** [Index](09-00-index.md) · [01 Specifying](09-01-specifying-intent-for-ai-agents.md) · [02 Ideation](09-02-bounded-ideation.md) · [03 Scope](09-03-scope-creep.md) · [04 Perfectionism](09-04-perfectionism-and-shipping.md) · [05 Closure](09-05-closure-patterns.md) · [06 Books](09-06-physical-books.md) · [07 Workflows & templates](09-07-solo-workflows-and-templates.md) · [08 Evidence](09-08-evidence-quality.md) · [References](09-99-references.md)

| Doc | What it covers |
|---|---|
| [09-00 Index](09-00-index.md) | This page: TL;DR, introduction, and the map of the series. |
| [09-01 Specifying intent](09-01-specifying-intent-for-ai-agents.md) | How a solo builder specifies and communicates intent for work done with AI coding agents, before the work starts. |
| [09-02 Bounded ideation](09-02-bounded-ideation.md) | Ideation methods that produce clear, bounded, testable requirements rather than open-ended exploration. |
| [09-03 Scope creep](09-03-scope-creep.md) | Why personal and solo projects sprawl, and concrete tactics to keep scope still. |
| [09-04 Perfectionism and shipping](09-04-perfectionism-and-shipping.md) | The psychology of refusing to release until the work is “perfect,” and process fixes for shipping anyway. |
| [09-05 Closure patterns](09-05-closure-patterns.md) | Patterns from software engineering, product management, and systems thinking that force closure and release. |
| [09-06 Physical books](09-06-physical-books.md) | Shipping physical books as a solo creator or self-publisher: specifying, scope, revision, production, and fulfillment. |
| [09-07 Workflows and templates](09-07-solo-workflows-and-templates.md) | End-to-end solo workflows for software and for books, plus the copy/paste templates (Agent Brief, interview prompt, AGENTS.md, Book Spec). |
| [09-08 Evidence quality](09-08-evidence-quality.md) | Evidence-strength summary, corrections to common “facts,” and what was left out because it could not be verified. |
| [09-99 References](09-99-references.md) | Master reference list. Citation numbers `[n]` are the same in every document in the set. |

---

## References

*Only the sources cited in this document. Numbers are the series-wide numbers (stable across the 09 set). The complete list is in [09-99-references.md](09-99-references.md). **[vf]** = page opened and the relevant text confirmed during this research; **[meta]** = bibliographic record confirmed via Crossref or search results, full text not opened.*

1. GitHub. *Spec Kit* (README: SDD process; idea assessment `go / needs-clarification / kill`). https://github.com/github/spec-kit [vf]
2. Delimarsky, D. (2025-09-02). "Spec-driven development with AI: Get started with a new open source toolkit." GitHub Blog. https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/ [vf]
4. Kiro. "Feature specs" docs (EARS notation). https://kiro.dev/docs/specs/feature-specs/ [vf]
5. Böckeler, B. (2025-10-15). "Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl." martinfowler.com. https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html [vf]
6. AGENTS.md. "A simple, open format for guiding coding agents." https://agents.md/ [vf]
7. Anthropic. "Best practices for Claude Code." https://code.claude.com/docs/en/best-practices (the older https://www.anthropic.com/engineering/claude-code-best-practices redirects here) [vf]
8. Yang, C. et al. "What Prompts Don't Say: Understanding and Managing Underspecification in LLM Prompts." arXiv:2505.13360. https://arxiv.org/abs/2505.13360 [vf]
9. "ClarifyGPT: Empowering LLM-based Code Generation with Intention Clarification." arXiv:2310.10996. https://arxiv.org/abs/2310.10996 [vf]; published version in *Proc. ACM on Software Engineering* (2024): https://dl.acm.org/doi/10.1145/3660810 [meta]
12. METR (2025). "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity." arXiv:2507.09089. https://arxiv.org/abs/2507.09089 [vf]
13. METR. Study page with "results are out of date" notice: https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ ; "We are Changing our Developer Productivity Experiment Design" (2026-02-24): https://metr.org/blog/2026-02-24-uplift-update/ [vf]
17. Mavin, A., Wilkinson, P., Harwood, A., Novak, M. (2009). "Easy Approach to Requirements Syntax (EARS)." RE'09, pp. 317–322. https://doi.org/10.1109/RE.2009.9 ; guide: https://alistairmavin.com/ears/ [meta]
18. Cucumber. "Example Mapping." https://cucumber.io/docs/bdd/example-mapping/ ; Gherkin reference: https://cucumber.io/docs/gherkin/reference/ [vf]
19. Fowler, M. (2013). "Given When Then." https://martinfowler.com/bliki/GivenWhenThen.html [vf]
22. Ch. 3 "Set Boundaries" (appetite; fixed time, variable scope). https://basecamp.com/shapeup/1.2-chapter-03 [vf]
24. Ch. 6 "Write the Pitch" (rabbit holes, no-gos). https://basecamp.com/shapeup/1.5-chapter-06 [vf]
26. Ch. 8 "The Betting Table" (circuit breaker). https://basecamp.com/shapeup/2.2-chapter-08 [vf]
27. Ch. 14 "Decide When to Stop" (scope grows like grass; scope hammering). https://basecamp.com/shapeup/3.5-chapter-14 [vf]
39. Fowler, M. "Yagni." https://martinfowler.com/bliki/Yagni.html [vf]
41. Buehler, R., Griffin, D., Ross, M. (1994). "Exploring the 'planning fallacy': Why people underestimate their task completion times." *JPSP* 67(3), 366–381. https://doi.org/10.1037/0022-3514.67.3.366 ; open PDF: https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366%2C_1994.pdf [meta]; figures also summarized at https://en.wikipedia.org/wiki/Planning_fallacy [vf]
45. Stoeber, J., Otto, K. (2006). "Positive conceptions of perfectionism: Approaches, evidence, challenges." *Personality and Social Psychology Review* 10(4). https://doi.org/10.1207/s15327957pspr1004_2 ; PDF: https://kar.kent.ac.uk/4481/1/Stoeber_&_Otto_PositiveConceptions_2006.pdf [vf]
46. Hill, A. P., Curran, T. (2016). "Multidimensional perfectionism and burnout: A meta-analysis." *Personality and Social Psychology Review* 20(3), 269–288. https://doi.org/10.1177/1088868315596286 [meta; abstract via Crossref]
49. Bellam et al. (2025). "Perfectionism and work performance: A meta-analysis." *Journal of Occupational and Organizational Psychology*. https://bpspsychub.onlinelibrary.wiley.com/doi/10.1111/joop.70050 [meta; abstract via search]
50. Steel, P. (2007). "The nature of procrastination: A meta-analytic and theoretical review of quintessential self-regulatory failure." *Psychological Bulletin* 133(1), 65–94. https://doi.org/10.1037/0033-2909.133.1.65 [meta]
53. Masicampo, E. J., Baumeister, R. F. (2011). "Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals." *JPSP* 101(4), 667–683. https://doi.org/10.1037/a0024192 ; https://pubmed.ncbi.nlm.nih.gov/21688924/ [meta; abstract confirmed via search]
65. DORA. "Working in small batches." https://dora.dev/capabilities/working-in-small-batches/ [vf]
66. DORA. "Trunk-based development." https://dora.dev/capabilities/trunk-based-development/ [meta]
67. Forsgren, N., Humble, J., Kim, G. (2018). *Accelerate*. IT Revolution. Excerpt: https://itrevolution.com/wp-content/uploads/2022/06/ACC_excerpt.pdf ; summary: https://itrevolution.com/articles/24-key-capabilities-to-drive-improvement-in-software-delivery/ [meta]
77. Gollwitzer, P. M., Sheeran, P. (2006). "Implementation intentions and goal achievement: A meta-analysis of effects and processes." *Advances in Experimental Social Psychology* 38, 69–119. https://doi.org/10.1016/S0065-2601(06)38002-1 ; PDF copy: https://www.onsecondthought.me/8/TIP4_GollwitzerSheeran2016.pdf [meta; figures confirmed via search]
80. Duke, A. (2022). *Quit: The Power of Knowing When to Walk Away*. Portfolio/Penguin (table of contents lists "Kill Criteria" and "States and Dates"). Excerpt: https://www.annieduke.com/site/uploads/Quit_designedExcerpt.pdf ; https://www.penguinrandomhouse.com/books/566103/quit-by-annie-duke/ [vf]
82. Gall, J. (1975). *Systemantics* (Gall's Law). https://en.wikipedia.org/wiki/Gall%27s_law ; https://en.wikipedia.org/wiki/Systemantics [vf]
86. Mollick, E. (2014). "The dynamics of crowdfunding: An exploratory study." *Journal of Business Venturing* 29(1), 1–16. https://doi.org/10.1016/j.jbusvent.2013.06.005 ; open PDF: https://leeds-faculty.colorado.edu/Bhagat/Dynamics-of-Crowdfunding.pdf [vf — 471 projects/381 with outcomes, 24.9% on time, 2.4-month mean delay among 126 delayed, 3.6% direct failure, 23.4% in Film/Food/Theater check, 10× funding = half as likely to deliver at a given time]
87. Mollick, E., Kuppuswamy, V. (2014). "After the Campaign: Outcomes of Crowdfunding." UNC Kenan-Flagler Research Paper (SSRN 2376997). https://doi.org/10.2139/ssrn.2376997 ; PDF: https://leeds-faculty.colorado.edu/bhagat/AfterCampaignCrowdfunding.pdf [vf — 37% over budget; "having a complete project schedule before the launch … helped reduce delays"; survey of Technology, Product Design and Video Games projects >$5,000; 26.5% response frame]
91. Boice, R. (1983). "Contingency management in writing and the appearance of creative ideas: Implications for the treatment of writing blocks." *Behaviour Research and Therapy* 21(5), 537–543. Described and re-analyzed in ref. 92 [meta — original not opened; described via ref. 92]
92. Krashen, S. (2002). "Optimal levels of writing management: A re-analysis of Boice (1983)." *Education* 122(3), 605–608. https://www.sdkrashen.com/content/articles/optimal_levels.pdf [vf — design, pages-per-day results, ideas-per-page, "least pressure sufficient" quote from Boice 1994]
93. Rose, M. (1984). *Writer's Block: The Cognitive Dimension*. Southern Illinois University Press (ERIC ED248527). https://eric.ed.gov/?id=ED248527 ; full text (ERIC PDF) opened. Includes discussion of Rose, M. (1980), "Rigid Rules, Inflexible Plans, and the Stifling of Language: A Cognitivist Analysis of Writer's Block," *College Composition and Communication* [vf — six causes of blocking; 5+5 UCLA interviews; 6 high- and 4 low-blockers in stimulated-recall study; author notes numbers too small for significance tests]
97. Amazon KDP. "Paperback Submission Guidelines" (page count, bleed, cover formula, interior full bleed). https://kdp.amazon.com/en_US/help/topic/G201857950 ; "Set Trim Size, Bleed, and Margins": https://kdp.amazon.com/en_US/help/topic/GVBQ3CMEQW3W2VL6 [vf]
99. Amazon KDP. "Schedule a Release" (five-day freeze; "KDP does not offer pre-orders for print books"; only new print books eligible; page hidden until release). https://kdp.amazon.com/en_US/help/topic/GDTMGBCWHAY35NK4 [vf]
100. Amazon KDP. "Books Titles & Editions" (typo fixes vs. new edition; >10% page-count change; previously manufactured copies may still be sold). https://kdp.amazon.com/en_US/help/topic/GW7J4WEKBVU25YEC [vf]
103. Amazon KDP. "Print Options" (ink/paper/binding availability). https://kdp.amazon.com/en_US/help/topic/G201834180 [vf]
105. Bowker (ISBN agency for US publishers). "Buy ISBNs." https://www.myidentifiers.com/identify-protect-your-book/isbn/buy-isbn [vf via WebFetch — one ISBN per edition and format; ISBNs never expire; a "$295" price is shown without quantity in the text retrieved; block-of-10 vs. single-ISBN prices from search summaries only — unverified]
107. IngramSpark. "Setting a Sale Date for Your Book Marketing Strategy." https://www.ingramspark.com/blog/on-sale-date-for-book-marketing [vf — dates up to 365 days ahead; chains order ~6 months, independents 3–4 months before pub; printing generally begins 30 business days before on-sale and may start once distribution is enabled]
111. Bushell, L. (2026-01-19). "How Long Does It Take to Publish a Book?" Reedsy Blog. https://reedsy.com/blog/how-long-does-it-take-to-publish-a-book/ [vf — vendor/marketplace source: 3–8 months self-publishing after self-edit; editor 57 days, designer 66 days; formatting 0–2 months; ARCs 1–3 months; approval 3–14 days]
112. Editor World. "How Long Does Book Editing Take? Realistic Timelines." https://www.editorworld.com/article/how-long-does-book-editing-take [vf — commercial editing service: 10,000–15,000 words/day proofreading; 5,000–8,000 copy editing; proofreading on formatted manuscripts; editor booking gap]
113. Offset-printer vendor guides (commercial; lead-time claims, not independent evidence): EcoPrinting, "Book Printing in China: Complete Guide (2026)" https://ecobookprinting.com/book-printing-in-china-complete-guide-2026-ecoprinting/ ; QinPrinting, "Book Printing in China" https://www.qinprinting.com/book-printing-china/ [vf]

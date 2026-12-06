# 09-07 — Solo workflows and templates

*Part of the [09 — Ideation, Specifying Needs, Scope Control, and Shipping](09-00-index.md) series (research compiled 2026-12-04; split into this set the same day). Every substantive claim carries a bracketed citation `[n]` pointing to this document's References; numbers are series-wide and match the [master list](09-99-references.md). Where advice is my own synthesis rather than something a source says, it is tagged **(synthesis)**. Evidence strength is tagged **[Strong]**, **[Moderate]**, or **[Anecdotal]** (practitioner experience, no controlled evidence).*

**Series:** [Index](09-00-index.md) · [01 Specifying](09-01-specifying-intent-for-ai-agents.md) · [02 Ideation](09-02-bounded-ideation.md) · [03 Scope](09-03-scope-creep.md) · [04 Perfectionism](09-04-perfectionism-and-shipping.md) · [05 Closure](09-05-closure-patterns.md) · [06 Books](09-06-physical-books.md) · [07 Workflows & templates](09-07-solo-workflows-and-templates.md) · [08 Evidence](09-08-evidence-quality.md) · [References](09-99-references.md)

---

## Templates

These copy/paste templates are the ones originally attached to [§2.5](09-01-specifying-intent-for-ai-agents.md#s2.5) and [§7.1.5](#s7.1.5). Related checklists that stay in the topic docs (so they sit next to the discussion that uses them):

- Revision-pass plan: [§7.3.1](09-06-physical-books.md#s7.3.1)
- Book production / definition-of-done checklists: [§7.5.3](09-06-physical-books.md#s7.5.3)
- Software definition of done and shipping-deadline protocol: [§8.3](#s8.3) and [§8.4](#s8.4) in this document.

<a id="s2.5.1"></a>
#### 2.5.1 The "Agent Brief" (one-page spec) — copy/paste

```markdown
# <Project/feature name> — Agent Brief   (date, owner, version)

## 1. Outcome & job-to-be-done
When <situation>, I want to <motivation>, so I can <outcome>.
Success looks like (observable, one sentence): ...

## 2. Appetite (fixed) and kill criteria
- Appetite: <N days/hours>. Hard stop date: <date>. Time is fixed; scope is the variable.
- Kill/re-shape criteria (written now): If <state> by <date>, I stop or re-shape.

## 3. Behaviors in scope (testable; max ~7 for v1)
- B1: WHEN <event> THE SYSTEM SHALL <observable behavior>.
- B2: Given <state> / When <action> / Then <result>.
Concrete examples (inputs → outputs), including one that must be rejected: ...

## 4. Out of scope (no-gos) — the agent must NOT do these
- ...
## 5. Rabbit holes already decided
- Decision: <ambiguous thing> → <what we do for v1>.

## 6. Constraints
Stack, hosting, data, security/privacy, performance budgets (numbers), accessibility, allowed/forbidden dependencies.

## 7. Verification (how the agent proves it's done)
- Commands: `<test>`, `<typecheck>`, `<lint>`, `<e2e smoke>`
- Manual acceptance script (≤10 steps) that I run before release.

## 8. Definition of done (v1)  → see checklist in [§8.3](#s8.3)

## 9. Open questions (agent: ask, don't guess)
- Q1 ... (default if unanswered: ...)

## 10. Working agreement
- Small increments; one behavior per change; run verification after each.
- If a requirement is ambiguous or conflicts, stop and ask.
- Do not add features, dependencies, or refactors beyond this brief; list ideas under PARKING LOT.
```

*(synthesis, assembled from Shape Up pitch elements [24], EARS/GWT [4][19], kill criteria [80], and Claude Code verification/ask guidance [7]; not itself empirically validated.)*

<a id="s2.5.2"></a>
#### 2.5.2 Interview-the-founder prompt (adapted from [7])

```
I want to build <one-sentence idea> but haven't thought it through.
Interview me, one question at a time (multiple-choice where possible), until you
could write the spec. Cover: the user and situation, the single most important
behavior, what is explicitly out of scope, data/privacy, what "done" looks like,
what would make me abandon this, and the 3 riskiest assumptions.
Then write BRIEF.md using this template: <paste 2.5.1>. Mark anything I didn't
decide as an Open Question with a proposed default.
```

<a id="s2.5.3"></a>
#### 2.5.3 Minimal AGENTS.md skeleton (keep it short)

```markdown
# AGENTS.md
## Commands (exact; the agent can't guess these)
- install / dev / test / typecheck / lint / e2e-smoke
## Boundaries
- Never: <secrets, prod DB, force-push, delete data>
- Ask first: new dependencies, schema changes, auth/payments
## Conventions that aren't obvious from the code
- ...
## Where specs live
- Current feature brief: docs/BRIEF.md (read it before any task)
```
Format and brevity rationale: [6][7].

<a id="s7.1.5"></a>
#### 7.1.5 Template: Book Spec one-pager

```markdown
# <Working title> — Book Spec   (date, version, owner)

## 1. Promise
One sentence: For <reader> who <situation>, this book <promise>, unlike <alternative>.
Reader today (baseline): they currently <do/read/use> ...
Back-cover copy (150–200 words) + 5-question FAQ: (paste)

## 2. Appetite and kill criteria
- Ship date (first copies in hand): <date>   Public launch/on-sale: <date>
- Page budget: <N pages> / word budget: <N words> / illustrations: <N>
- Kill/re-shape rule: If <state> by <date> (e.g., full draft not complete), I cut scope to <X> or stop.

## 3. Content scope
In: chapters/sections (one-line promise each): ...
Out (no-gos): appendices, maps, bonus chapters, extra editions, translations: ...
Parking lot file: <path>   (feeds "Second edition / next book" only)

## 4. Physical spec
Trim: ____  Pages: ____ (even)  Interior: B/W | color   Paper: white | cream | other
Binding: paperback | hardcover | other    Bleed: yes/no    Cover finish: ____
Printer/platform: KDP | IngramSpark | offset vendor ____   Quantities: first run ____
Proof copies planned: ____ (≥1 printed proof before any run)

## 5. Identifiers & metadata
ISBN (per format): ____ (own | platform-assigned)   Imprint: ____
Title/subtitle: ____   BISAC (up to 3): ____   Keywords (≥7): ____
Price/territories: ____   Pub date / on-sale date: ____   Returnable? yes/no

## 6. People and briefs
Editor(s) [type, dates]: ____   Designer(s): ____   Illustrator(s): ____
Beta/ARC readers: ____ (count, deadline, question list)
AI tools & role (assist only vs generate; disclosure plan): ____

## 7. Definition of done (see [§7.5](09-06-physical-books.md#s7.5) checklists) — all three gates must pass
Manuscript lock ✔  Print-ready files ✔  Launch checklist ✔

## 8. Open questions (with default if unanswered)
```
*(synthesis; field list anchored in [97][102][103][105][109].)*

---

<a id="s8"></a>
## 8. Synthesis: a solo-founder workflow with AI agents (software) — and a parallel workflow for books ([§8.6](#s8.6))

<a id="s8.1"></a>
### 8.1 Principles (distilled)

1. **Time is fixed; scope flexes** [22].
2. **Specify the *what* in testable form; let agents propose the *how*** [4][7][21].
3. **Verification before generation:** the agent must have a command that says pass/fail [7].
4. **Small batches, one at a time** [65][71].
5. **Decide stopping rules before emotion enters** [26][80].
6. **Make shipping small, safe and soon** (flags, small audience) **(synthesis)**.
7. **Cut features and polish — never tests or structure** [64].
8. **Park, don't pursue** new ideas [25][53].

<a id="s8.2"></a>
### 8.2 The end-to-end workflow (time budgets are my suggestions, **(synthesis)**, not empirically derived)

**Phase 0 — Gate (≤60 min).** One-sentence JTBD [28]; list the top 3 risky assumptions; press-release + FAQ stub [20]; set appetite and kill criteria [22][80]. Optionally run Spec Kit's assessment [1]. Output: `go / clarify / kill`. *Rule:* only one project in `go` at a time (WIP = 1 [71]).

**Phase 1 — Shape (60–120 min).** Time-boxed divergence → breadboard / fat-marker sketch of the elements [23] → rabbit holes and no-gos [24]. Output: a rough, solved, bounded concept [21].

**Phase 2 — Specify with the agent (30–60 min).** Run the interview prompt ([§2.5.2](#s2.5.2)) [7]; produce BRIEF.md ([§2.5.1](#s2.5.1)), ≤7 behaviors in EARS/GWT [4][19]. *You* read and edit it — spec review is the highest-leverage human step [2][5]. Run a 10-minute pre-mortem and write if-then plans for the top 3 risks [77][78].

**Phase 3 — Walking skeleton (≤1 day).** Fresh agent session from BRIEF.md [7]. Build the thinnest end-to-end path (UI → logic → storage → deploy) with one passing e2e smoke test [62][82]. Deploy somewhere real, behind a flag if public [69].

**Phase 4 — Slice loop (daily).** For each behavior: (1) agent writes the failing test from the acceptance criterion; (2) implements; (3) runs verification; (4) you review the diff (target ≤15 min); (5) merge small and often [66]; (6) update the burn-up. New ideas go to PARKING_LOT.md only. Run the weekly ritual ([§4.3](09-03-scope-creep.md#s4.3)).

**Phase 5 — Freeze (last ~25% of appetite).** Freeze scope; scope-hammer [27]; run the DoD checklist ([§8.3](#s8.3)); compare to baseline — what do users do today? [27]; pre-write known limitations.

**Phase 6 — Ship ([§8.4](#s8.4)).** Release to a small group first; observe (OODA) [74]; collect the answer to the Phase 0 hypothesis.

**Phase 7 — Decide (30 min, within a week of shipping).** Compare results to the hypothesis and kill criteria [31][80]: **continue** (shape the next cycle from parking lot + feedback), **re-shape/pivot**, or **stop** (document why — a legitimate outcome [1]).

<a id="s8.3"></a>
### 8.3 Definition-of-done checklist for a solo v1 **(synthesis, anchored in [40][7][64])**

Write it into the brief on day one. "Done" = all boxes true; nothing else is required to ship.

**Functional**
- [ ] Every v1 behavior (B1…Bn) passes its acceptance criterion (automated where possible).
- [ ] A ≤10-step manual acceptance script was run end-to-end on the *deployed* build by me (ideally also by one other person).
- [ ] The out-of-scope list was re-read and nothing from it slipped in.

**Quality floor (internal quality is non-negotiable [64])**
- [ ] Verification commands green: tests, typecheck, lint, build.
- [ ] No known data-loss, security or privacy defects; no secrets in the repo; auth/payment paths reviewed by me, not just the agent.
- [ ] Errors show a human-readable message; empty/loading states exist for the main flow.
- [ ] A rollback or disable path exists (flag, previous deploy, backup).

**Release hygiene**
- [ ] README/AGENTS.md updated: how to run, deploy, and where the brief lives [6].
- [ ] Known limitations written down (a public "not yet" list).
- [ ] Basic observation in place (logs, analytics or a feedback link) so the Phase 0 hypothesis can be answered.

**Explicitly NOT required for v1:** extra features, visual polish beyond baseline, perfect copy, scale beyond the stated numbers, refactors not needed to pass the above. Cutting these trades scope, not quality [27][64].

<a id="s8.4"></a>
### 8.4 Shipping-deadline protocol **(synthesis; built on [22][26][27][69][77])**

1. **Day 0:** write the ship date in the brief and tell one person (external accountability — evidence is weak; optional).
2. **~T–25%:** scope freeze ([§4.2 #9](09-03-scope-creep.md#s4.2)). Parking lot closes.
3. **T–3 days:** run the DoD; list everything failing; each failing item is either *fix* or *cut/hide behind a flag* — no third option.
4. **T–1 day:** pre-mortem ("it's launch + 1 week and this failed — why?"); fix only the top one or two items.
5. **Release day:** pre-written if-then plan: *if* I feel the urge to "just fix one more thing," *then* I run the release checklist and deploy at the scheduled time.
6. **Release small:** 5–10 real users or a flag-gated cohort; widen after 48–72 hours if nothing severe appears.
7. **If the deadline is missed:** circuit breaker — no automatic extension. Ask: did scope grow (cut), or was the original shaping wrong (re-shape)? Then explicitly choose ship-reduced, re-bet, or kill [26].
8. **After release:** write a five-line retro; move on to the next bet — or rest.

<a id="s8.5"></a>
### 8.5 Roles for agents in the workflow **(synthesis)**

| Stage | Agent role | Human gate |
|---|---|---|
| Ideation | Counter-ideas, devil's advocate, assumption listing | You pick one and set the appetite |
| Spec | Interviewer; converts decisions into EARS/GWT; flags ambiguity and contradictions | You approve the brief |
| Plan | Proposes task slices and relative sizes | You cap the number of slices to the appetite |
| Build | Implements one slice at a time against tests | You review the diff; verification must be green |
| Review | Reviews the diff against BRIEF.md ("check every requirement is implemented and the listed edge cases have tests… skip style" [7]) | You decide on findings |
| Release | Drafts release notes, runs the checklist | You press the button |
| Retro | Summarizes commits vs brief and parking-lot growth | You decide continue / pivot / stop |

<a id="s8.6"></a>
### 8.6 The parallel workflow for a solo author shipping a physical book **(synthesis; durations are illustrative, anchored in [§7.5](09-06-physical-books.md#s7.5))**

**Mapping from the software workflow:**

| Software concept ([§8.2](#s8.2)–[§8.4](#s8.4)) | Physical-book equivalent |
|---|---|
| BRIEF.md / Agent Brief | **Book Spec one-pager** ([§7.1.5](#s7.1.5)) |
| Appetite (fixed time, variable scope) [22] | Fixed on-sale date + **page/word budget**; chapters flex [22] |
| No-gos / parking lot [24] | "Next edition" file; extras (maps, appendices, deluxe edition) are *out* until the second edition |
| Walking skeleton [62] | **One chapter/dummy through the *whole* pipeline** — layout, cover file, ISBN/barcode, upload, **printed proof** |
| Feature freeze ([§4.2 #9](09-03-scope-creep.md#s4.2)) | **Manuscript lock → layout lock → print-ready lock** ([§7.2.2 #4](09-06-physical-books.md#s7.2.2)) |
| Definition of done ([§8.3](#s8.3)) | Three checklists: manuscript, print-ready files, launch ([§7.5.3](09-06-physical-books.md#s7.5.3)) |
| Circuit breaker [26] | Missed lock date → cut scope/format or re-plan once, in writing |
| Feature flags / staged release [69] | Beta PDF → printed proof → ARCs → **small POD first run** before any big offset run ([§7.4](09-06-physical-books.md#s7.4)) |
| Continuous delivery | POD file fixes for *new* copies only; edition rules ([§7.0](09-06-physical-books.md#s7.0)) |
| Pre-mortem [78] | "It's launch week and the book is late/wrong — why?" ([§7.5.3](09-06-physical-books.md#s7.5.3) list is the answer key) |
| Roles for agents ([§8.5](#s8.5)) | See below |

**Phases (illustrative; adjust to your book):**

**Phase 0 — Gate (≤60 min).** One-sentence pitch + reader persona; back-cover copy and a 5-question FAQ (Working Backwards [20]); set the ship date, page/word budget and kill criteria (e.g., "if the full draft isn't done by ___, I cut to ___ or stop") [22][80]. *Rule:* one book in production at a time (WIP = 1 [71]).

**Phase 1 — Shape (1–2 sessions).** Chapter-level outline: one-line *promise* per chapter, a no-gos list, and a rough word budget per chapter. Keep it as a *revisable guide*, not a rigid blueprint [95][93].

**Phase 2 — Spec (60–90 min).** Complete the Book Spec ([§7.1.5](#s7.1.5)): trim/paper/ink/binding, ISBN plan, metadata draft, printer/platform choice, proof plan; draft the editor/designer/illustrator briefs ([§7.1.4](09-06-physical-books.md#s7.1.4)). Run a pre-mortem and write if-then plans for the top 3 risks (e.g., "if the editor's slot slips, then I move the whole schedule once") [77][78].

**Phase 3 — Walking skeleton (1–2 weeks).** Take **one real chapter** (or a 24–48-page dummy) through layout → cover file → upload → **printed proof**. This is when you discover the real constraints of your toolchain and platform [62][97]. Book editor/designer slots now (queues are the long pole [111][112]).

**Phase 4 — Draft loop (daily/weekly).** Scheduled sessions beat waiting for the mood (Boice) [91][92]; draft to the chapter's word budget; log words/session for realistic forecasting [42]; new ideas → "next edition" file only. Weekly 15-minute scope check ([§4.3](09-03-scope-creep.md#s4.3)), counting chapters/word budget/extras versus the spec.

**Phase 5 — Revision with caps ([§7.3.1](09-06-physical-books.md#s7.3.1)).** Passes 1→4 each at its own level (structure → argument → line) with exit criteria; hire or recruit external editing [112]; beta readers get 3–5 questions and a deadline.

**Phase 6 — Locks and production ([§7.5.2](09-06-physical-books.md#s7.5.2)).** Manuscript lock → copyedit → layout → proofread on laid-out pages [112] → layout lock → printed proof → print-ready lock. Use a backwards schedule with buffer [41][86].

**Phase 7 — Staged release ([§7.4](09-06-physical-books.md#s7.4)).** ARCs with a deadline → small POD run or limited offset run → wider distribution; for crowdfunding, schedule and fulfillment plan **before** launch [87][89]; set returnability deliberately [108].

**Phase 8 — Decide (30 min within a week after launch).** Compare to the Phase 0 promise and kill criteria: **second edition / next book / stop** — and move any errata to the triage list ([§7.4](09-06-physical-books.md#s7.4)).

**Roles for agents in the book workflow (synthesis):**

| Stage | AI-agent role (assist, don't author, unless you intend to disclose) | Human gate |
|---|---|---|
| Ideation | Reader-persona critique, counter-pitches, "what would the skeptical reader ask?" | You choose the one-sentence pitch |
| Outline | Checks each chapter against its promise; flags gaps/overlaps | You approve the outline and word budget |
| Draft | Optional: summarizes your own notes; no generated text unless disclosed [104] | You write and decide |
| Revision | Continuity checker (names, dates, terms), consistency vs. spec/style sheet, "cut 10%" suggestions [96] | You accept/reject; one pass per level |
| Production | Converts your decisions to checklists; verifies metadata completeness; drafts briefs to editor/designer | You approve briefs and files |
| Launch | Drafts listing copy and errata notes for your review | You press publish |

**Failure-mode diagnostic for a book (synthesis):** *Word-count creep* → page budget exceeded without a swap; *revision loop* → pass N+1 with no new category of problem; *production procrastination* → proof not ordered because "text isn't perfect"; *logistics avoidance* → no shipping test before launch. Remedy for each is a dated gate from [§7.5.3](09-06-physical-books.md#s7.5.3), not a mood.

---

## References

*Only the sources cited in this document. Numbers are the series-wide numbers (stable across the 09 set). The complete list is in [09-99-references.md](09-99-references.md). **[vf]** = page opened and the relevant text confirmed during this research; **[meta]** = bibliographic record confirmed via Crossref or search results, full text not opened.*

1. GitHub. *Spec Kit* (README: SDD process; idea assessment `go / needs-clarification / kill`). https://github.com/github/spec-kit [vf]
2. Delimarsky, D. (2025-09-02). "Spec-driven development with AI: Get started with a new open source toolkit." GitHub Blog. https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/ [vf]
4. Kiro. "Feature specs" docs (EARS notation). https://kiro.dev/docs/specs/feature-specs/ [vf]
5. Böckeler, B. (2025-10-15). "Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl." martinfowler.com. https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html [vf]
6. AGENTS.md. "A simple, open format for guiding coding agents." https://agents.md/ [vf]
7. Anthropic. "Best practices for Claude Code." https://code.claude.com/docs/en/best-practices (the older https://www.anthropic.com/engineering/claude-code-best-practices redirects here) [vf]
19. Fowler, M. (2013). "Given When Then." https://martinfowler.com/bliki/GivenWhenThen.html [vf]
20. Vogels, W. (2006). "Working Backwards." All Things Distributed. https://www.allthingsdistributed.com/2006/11/working_backwards.html [vf]
21. Ch. 2 "Principles of Shaping." https://basecamp.com/shapeup/1.1-chapter-02 [vf]
22. Ch. 3 "Set Boundaries" (appetite; fixed time, variable scope). https://basecamp.com/shapeup/1.2-chapter-03 [vf]
23. Ch. 4 "Find the Elements." https://basecamp.com/shapeup/1.3-chapter-04 [vf]
24. Ch. 6 "Write the Pitch" (rabbit holes, no-gos). https://basecamp.com/shapeup/1.5-chapter-06 [vf]
25. Ch. 7 "Bets, Not Backlogs." https://basecamp.com/shapeup/2.1-chapter-07 [vf]
26. Ch. 8 "The Betting Table" (circuit breaker). https://basecamp.com/shapeup/2.2-chapter-08 [vf]
27. Ch. 14 "Decide When to Stop" (scope grows like grass; scope hammering). https://basecamp.com/shapeup/3.5-chapter-14 [vf]
28. Christensen, C. M., Hall, T., Dillon, K., Duncan, D. S. (2016). "Know Your Customers' 'Jobs to Be Done.'" *Harvard Business Review*. https://hbr.org/2016/09/know-your-customers-jobs-to-be-done [vf; paywalled, summary only]
31. The Lean Startup. "Principles." https://theleanstartup.com/principles ; Ries, E. (2011). *The Lean Startup*. Crown Business. [vf]
40. Schwaber, K., Sutherland, J. (2020). *The Scrum Guide*. https://scrumguides.org/scrum-guide.html [vf]
41. Buehler, R., Griffin, D., Ross, M. (1994). "Exploring the 'planning fallacy': Why people underestimate their task completion times." *JPSP* 67(3), 366–381. https://doi.org/10.1037/0022-3514.67.3.366 ; open PDF: https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366%2C_1994.pdf [meta]; figures also summarized at https://en.wikipedia.org/wiki/Planning_fallacy [vf]
42. Flyvbjerg, B. (2021). "Top Ten Behavioral Biases in Project Management: An Overview." *Project Management Journal*. https://journals.sagepub.com/doi/full/10.1177/87569728211049046 (describes Kahneman & Tversky 1979, "Intuitive prediction: Biases and corrective procedures," and reference-class forecasting) [meta]
53. Masicampo, E. J., Baumeister, R. F. (2011). "Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals." *JPSP* 101(4), 667–683. https://doi.org/10.1037/a0024192 ; https://pubmed.ncbi.nlm.nih.gov/21688924/ [meta; abstract confirmed via search]
62. Cockburn, A. "Walking skeleton" (definition as quoted on the C2 wiki): https://wiki.c2.com/?WalkingSkeleton ; see also Freeman, S., Pryce, N. (2009), *Growing Object-Oriented Software, Guided by Tests*. [meta]
64. Fowler, M. (2019). "Is High Quality Software Worth the Cost?" https://martinfowler.com/articles/is-quality-worth-cost.html [vf]
65. DORA. "Working in small batches." https://dora.dev/capabilities/working-in-small-batches/ [vf]
66. DORA. "Trunk-based development." https://dora.dev/capabilities/trunk-based-development/ [meta]
69. Hodgson, P. (2017). "Feature Toggles (aka Feature Flags)." martinfowler.com. https://martinfowler.com/articles/feature-toggles.html [vf]
71. "Little's law." Wikipedia. https://en.wikipedia.org/wiki/Little%27s_law [vf]
74. "OODA loop." Wikipedia (J. Boyd). https://en.wikipedia.org/wiki/OODA_loop [vf]
77. Gollwitzer, P. M., Sheeran, P. (2006). "Implementation intentions and goal achievement: A meta-analysis of effects and processes." *Advances in Experimental Social Psychology* 38, 69–119. https://doi.org/10.1016/S0065-2601(06)38002-1 ; PDF copy: https://www.onsecondthought.me/8/TIP4_GollwitzerSheeran2016.pdf [meta; figures confirmed via search]
78. Klein, G. (2007). "Performing a Project Premortem." *Harvard Business Review*. https://hbr.org/2007/09/performing-a-project-premortem [vf; the "30%" wording confirmed from a copy of the article via search]
80. Duke, A. (2022). *Quit: The Power of Knowing When to Walk Away*. Portfolio/Penguin (table of contents lists "Kill Criteria" and "States and Dates"). Excerpt: https://www.annieduke.com/site/uploads/Quit_designedExcerpt.pdf ; https://www.penguinrandomhouse.com/books/566103/quit-by-annie-duke/ [vf]
82. Gall, J. (1975). *Systemantics* (Gall's Law). https://en.wikipedia.org/wiki/Gall%27s_law ; https://en.wikipedia.org/wiki/Systemantics [vf]
86. Mollick, E. (2014). "The dynamics of crowdfunding: An exploratory study." *Journal of Business Venturing* 29(1), 1–16. https://doi.org/10.1016/j.jbusvent.2013.06.005 ; open PDF: https://leeds-faculty.colorado.edu/Bhagat/Dynamics-of-Crowdfunding.pdf [vf — 471 projects/381 with outcomes, 24.9% on time, 2.4-month mean delay among 126 delayed, 3.6% direct failure, 23.4% in Film/Food/Theater check, 10× funding = half as likely to deliver at a given time]
87. Mollick, E., Kuppuswamy, V. (2014). "After the Campaign: Outcomes of Crowdfunding." UNC Kenan-Flagler Research Paper (SSRN 2376997). https://doi.org/10.2139/ssrn.2376997 ; PDF: https://leeds-faculty.colorado.edu/bhagat/AfterCampaignCrowdfunding.pdf [vf — 37% over budget; "having a complete project schedule before the launch … helped reduce delays"; survey of Technology, Product Design and Video Games projects >$5,000; 26.5% response frame]
89. Kickstarter. "Fulfillment" (Creator Handbook). https://www.kickstarter.com/help/handbook/fulfillment [vf via WebFetch — vendor contact before launch, ≤5 reward tiers for a first project, limited shipping regions, prototype shipping test, 3% overage, >500 packages → consider a partner, communication allowances]
91. Boice, R. (1983). "Contingency management in writing and the appearance of creative ideas: Implications for the treatment of writing blocks." *Behaviour Research and Therapy* 21(5), 537–543. Described and re-analyzed in ref. 92 [meta — original not opened; described via ref. 92]
92. Krashen, S. (2002). "Optimal levels of writing management: A re-analysis of Boice (1983)." *Education* 122(3), 605–608. https://www.sdkrashen.com/content/articles/optimal_levels.pdf [vf — design, pages-per-day results, ideas-per-page, "least pressure sufficient" quote from Boice 1994]
93. Rose, M. (1984). *Writer's Block: The Cognitive Dimension*. Southern Illinois University Press (ERIC ED248527). https://eric.ed.gov/?id=ED248527 ; full text (ERIC PDF) opened. Includes discussion of Rose, M. (1980), "Rigid Rules, Inflexible Plans, and the Stifling of Language: A Cognitivist Analysis of Writer's Block," *College Composition and Communication* [vf — six causes of blocking; 5+5 UCLA interviews; 6 high- and 4 low-blockers in stimulated-recall study; author notes numbers too small for significance tests]
95. Kellogg, R. T. (1988). "Attentional overload and writing performance: Effects of rough draft and outline strategies." *Journal of Experimental Psychology: Learning, Memory, and Cognition* 14(2), 355–365. https://doi.org/10.1037/0278-7393.14.2.355 ; https://scholarsmine.mst.edu/psysci_facwork/284/ [meta — abstract-level: written outline ↑ quality, mental outline ≈ written, rough vs polished draft no effect]
96. King, S. (2000). *On Writing: A Memoir of the Craft*. Scribner (the "2nd Draft = 1st Draft − 10%" editor note, as quoted in secondary excerpts). https://annerallen.com/2019/01/stephen-kings-10-rule/ ; https://signalvnoise.com/posts/322-excerpts-from-stephen-kings-on-writing [meta — quoted via secondary pages; book not opened]
97. Amazon KDP. "Paperback Submission Guidelines" (page count, bleed, cover formula, interior full bleed). https://kdp.amazon.com/en_US/help/topic/G201857950 ; "Set Trim Size, Bleed, and Margins": https://kdp.amazon.com/en_US/help/topic/GVBQ3CMEQW3W2VL6 [vf]
102. Amazon KDP. "What is an ISBN and Imprint?" https://kdp.amazon.com/en_US/help/topic/G201834170 [vf — free ISBN shows "Independently published"; own-ISBN imprint must match agency record]
103. Amazon KDP. "Print Options" (ink/paper/binding availability). https://kdp.amazon.com/en_US/help/topic/G201834180 [vf]
104. Amazon KDP. "Content Guidelines" (AI-generated vs. AI-assisted disclosure). https://kdp.amazon.com/en_US/help/topic/G200672390 [vf]
105. Bowker (ISBN agency for US publishers). "Buy ISBNs." https://www.myidentifiers.com/identify-protect-your-book/isbn/buy-isbn [vf via WebFetch — one ISBN per edition and format; ISBNs never expire; a "$295" price is shown without quantity in the text retrieved; block-of-10 vs. single-ISBN prices from search summaries only — unverified]
108. IngramSpark. "Understanding Book Returns with IngramSpark." https://www.ingramspark.com/blog/making-your-book-returnable [vf — return charge-backs at wholesale cost; $3 / $20 return handling for Deliver; 180-day tail]
109. IngramSpark. "Title Metadata Best Practices." https://www.ingramspark.com/hubfs/downloads/title-metadata-guide.pdf [vf — description ≥150–200 words recommended; three BISAC codes as best practice; "enter at least seven keywords and key phrases"; bio 50–150 words. A different Ingram document (Ignite guide) says "up to seven" keyphrases per a search summary, so treat the count as guidance]
111. Bushell, L. (2026-01-19). "How Long Does It Take to Publish a Book?" Reedsy Blog. https://reedsy.com/blog/how-long-does-it-take-to-publish-a-book/ [vf — vendor/marketplace source: 3–8 months self-publishing after self-edit; editor 57 days, designer 66 days; formatting 0–2 months; ARCs 1–3 months; approval 3–14 days]
112. Editor World. "How Long Does Book Editing Take? Realistic Timelines." https://www.editorworld.com/article/how-long-does-book-editing-take [vf — commercial editing service: 10,000–15,000 words/day proofreading; 5,000–8,000 copy editing; proofreading on formatted manuscripts; editor booking gap]

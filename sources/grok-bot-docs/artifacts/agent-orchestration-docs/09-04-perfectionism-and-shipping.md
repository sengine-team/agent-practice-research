# 09-04 — Perfectionism, fear of shipping, and endless polishing

*Part of the [09 — Ideation, Specifying Needs, Scope Control, and Shipping](09-00-index.md) series (research compiled 2026-12-04; split into this set the same day). Every substantive claim carries a bracketed citation `[n]` pointing to this document's References; numbers are series-wide and match the [master list](09-99-references.md). Where advice is my own synthesis rather than something a source says, it is tagged **(synthesis)**. Evidence strength is tagged **[Strong]**, **[Moderate]**, or **[Anecdotal]** (practitioner experience, no controlled evidence).*

**Series:** [Index](09-00-index.md) · [01 Specifying](09-01-specifying-intent-for-ai-agents.md) · [02 Ideation](09-02-bounded-ideation.md) · [03 Scope](09-03-scope-creep.md) · [04 Perfectionism](09-04-perfectionism-and-shipping.md) · [05 Closure](09-05-closure-patterns.md) · [06 Books](09-06-physical-books.md) · [07 Workflows & templates](09-07-solo-workflows-and-templates.md) · [08 Evidence](09-08-evidence-quality.md) · [References](09-99-references.md)

---

<a id="s5"></a>
## 5. Perfectionism, fear of shipping, endless polishing

<a id="s5.1"></a>
### 5.1 Psychology: what the research actually says

**(a) Perfectionism is multidimensional.**
- Frost et al. (1990) measured dimensions including concern over mistakes, doubts about actions, personal standards, parental expectations/criticism, and organization [43]. Hewitt & Flett (1991) proposed three components: **self-oriented** (requiring yourself to be perfect), **other-oriented**, and **socially prescribed** (believing others demand perfection of you) [44].
- Stoeber & Otto (2006) reviewed evidence that perfectionism splits into **strivings** (high standards; positive outcomes when concerns are low) and **concerns** (negative outcomes): "self-oriented perfectionistic strivings are positive, if perfectionists are not overly concerned about" mistakes. They also flag limited longitudinal evidence and possible measurement overlap [45]. **[Strong]** for the two-factor structure; **[Moderate]** for the positive effects.
- Hill & Curran's meta-analysis (43 studies, N = 9,838): strivings had small negative or non-significant links to burnout; concerns had medium-to-large positive links [46]. **[Strong]** (meta-analysis; mostly correlational).
- Work performance: Harari et al.'s meta-analysis found an "equivocal" overall relationship between perfectionism and job performance [48] (a summary of the paper reports r ≈ .02 overall, based on few studies); a later 28-sample meta-analysis found strivings positively related to performance (r = .20) and concerns unrelated (r = −.03), with *both* related to more hours worked, and high heterogeneity (I² > 80%) [49]. **[Moderate]** **(synthesis)** Concerns buy you hours, not output.
- Perfectionism has been rising: self-oriented, other-oriented and socially prescribed perfectionism all increased from 1989 to 2016, with socially prescribed rising most [47]. **(synthesis)** Plausibly relevant to "ship it publicly" anxiety, but the study doesn't test that.

**(b) Procrastination is mostly *not* perfectionism.**
- Steel's 2007 meta-analysis: the strongest predictors are task aversiveness, task delay, low self-efficacy, impulsiveness and low conscientiousness; perfectionism was essentially unrelated (r = −.03, 24 samples, as reported in a summary of the paper) [50]. **[Strong]**.
- **Temporal motivation theory (TMT):** Motivation = (Expectancy × Value) / (1 + Impulsiveness × Delay) [51]. Levers: raise expectancy (make success likely: smaller tasks), raise value (tie work to a real user or outcome), cut delay (nearer deadlines, shorter cycles), reduce impulsiveness (remove distractions). **(synthesis)** Each Shape Up device maps to a lever (table in [§5.2](#s5.2)).
- Solomon & Rothblum (1984), in a student sample, found two main reasons for procrastination: fear of failure (perfectionism, evaluation anxiety, low self-esteem; 49.4% of variance) and task aversiveness (18%) [52]. **[Moderate]**: students, self-report, old. It points to *fear of evaluation*, not perfectionism as a trait, as the engine.
- **Interpretation for shipping (synthesis, not directly tested):** "one more polish pass" is often avoidance of evaluation. The remedy is to make evaluation smaller, safer and sooner.

**(c) Unfinished business and the Zeigarnik effect — handle with care.**
- The textbook claim (unfinished tasks are remembered better) failed in a 2025 meta-analysis: "no memory advantage for unfinished tasks," though there was "a general tendency to resume tasks" (the Ovsiankina effect) [54]. **[Strong]** — so don't cite Zeigarnik to explain why you can't stop thinking about your app.
- The more useful finding is different: unfulfilled goals caused intrusive thoughts and worse performance on unrelated tasks, and **forming a specific plan (how, when, where)** eliminated those effects even before the goal was completed [53]. **[Moderate]** (lab studies). **(synthesis)** Ending each session with a written "next action + time" releases mental load without finishing anything.

**(d) Sunk cost and escalation.** People tend to continue an endeavor once money, effort or time is invested [55]; escalating commitment to a chosen course of action is documented in organizational research [56]. **[Strong]** (classic studies). **(synthesis)** The longer you polish, the more invested you feel in it being perfect — a reason to write kill criteria *before* investing ([§6.6](09-05-closure-patterns.md#s6.6)).

**(e) Planning fallacy.** In a 1994 study, 37 psychology students estimated thesis completion at 33.9 days on average (best case 27.4, worst case 48.6); actual completion averaged 55.5 days, and about 30% finished within their predicted time [41]. **[Strong]** for the effect. Corrective: reference-class forecasting [42] — base estimates on your own past projects' actual durations. **(synthesis)** The study's actual/predicted ratio was ≈1.6; use a 1.5–2× buffer or, better, a fixed appetite that makes the estimate moot (the multiplier is my rule of thumb, not a published constant).

**(f) Maximizing vs. satisficing.** Simon (1956) introduced satisficing as a strategy under bounded rationality [57]. Schwartz et al. (2002): maximizers reported less happiness, optimism, self-esteem and life satisfaction, and more regret, depression and perfectionism than satisficers [58]. **[Moderate]**: correlational self-report. **(synthesis)** "Good enough against a written bar" is a decision rule, not a lowering of standards.

**(g) "If you're not embarrassed by v1…"** Widely attributed to Reid Hoffman ("If you are not embarrassed by the first version of your product, you've launched too late"). I found only secondary attributions and no primary source [59]. **[Anecdotal]** — a heuristic, not a finding.

**(h) Parkinson's Law** ("work expands to fill the time available") comes from a satirical 1955 essay [63] — a folk heuristic, not an established law. **[Anecdotal]**

**(i) Deadlines.** A frequently cited experiment on self-imposed vs external deadlines (Ariely & Wertenbroch, 2002) carries a **RETRACTED** label in its Crossref record [85], so I do not rely on it. The case for hard deadlines here rests on TMT's delay term [51] and practitioner reports such as Shape Up's circuit breaker [26]. **[Moderate–Anecdotal]**

<a id="s5.2"></a>
### 5.2 Process fixes

| Problem | Fix | Source / mechanism |
|---|---|---|
| "It's not good enough to show anyone" | Define v1 as the *earliest testable/usable/lovable* version. Kniberg's skateboard→car: the early version won't please the customer, and "we're not trying to make the customer happy at this point," only to learn [60] | MVP framing [31][60] |
| "A bare MVP is embarrassing" | **Minimum Lovable Product (MLP):** the smallest version delivering enough differentiated value that users love it, not merely tolerate it [61] | Marketing-origin concept; **[Anecdotal]**. Use it to keep a *narrow but delightful* promise rather than a broad, mediocre one |
| "I can't see how to start" | **Walking skeleton:** "a tiny implementation of the system that performs a small end-to-end function" (Cockburn) [62]; Gall's Law [82] | Raises expectancy (TMT [51]) and cuts integration risk |
| Endless polish | **Compare to baseline**, **scope hammering**, "cutting scope isn't lowering quality" [27] | Shape Up |
| Unlimited time | **Hard stop + circuit breaker** [26]; **appetite** [22] | TMT delay term [51] |
| "Is it ready?" has no answer | **Definition of Done**: Scrum's "formal description of the state of the Increment when it meets the quality measures required for the product" [40] | Written release gate ([§8.3](09-07-solo-workflows-and-templates.md#s8.3)) |
| Quality-vs-speed worry | Fowler: *internal* quality (clean, tested code) lowers the cost of future features and shouldn't be traded away; *external* quality such as a carefully crafted UX does trade off [64] | Tells you **what** to cut: features and visual polish, not tests or structure |
| Fear of judgment | Ship to a small, safe audience first (staged delivery, flags — [§6.4](09-05-closure-patterns.md#s6.4)); define the *question* v1 must answer ([§3.3](09-02-bounded-ideation.md#s3.3)) | **(synthesis)** shrinks the evaluation threat suggested by [52] |
| "Build in public" | Public commitment *may* add accountability; I found **no rigorous evidence**, and it may worsen fear of judgment for some | **[Anecdotal / unverified]** |

<a id="s5.3"></a>
### 5.3 Self-diagnostic: perfectionism vs. avoidance vs. creep **(synthesis)**

Ask: *what did I do in my last two work sessions?*
- Added features not in the brief → **scope creep** ([§4](09-03-scope-creep.md#s4) tactics).
- Re-polished things already meeting the DoD → **concerns-driven perfectionism / evaluation avoidance** → make release smaller, safer, sooner; set a ship date.
- Opened the project but did something else, or couldn't start → **task aversiveness / low expectancy** → shrink the first step; if-then plan [77].
- Researched or switched tools/frameworks → **rabbit hole** → decide-and-record, or timebox to an hour.

**Evidence strength for [§5](#s5):** psychology of perfectionism/procrastination — **strong** (meta-analyses [45][46][50]); mapping to shipping software — **inference**; MVP/MLP/walking skeleton — **practitioner**.

---

## References

*Only the sources cited in this document. Numbers are the series-wide numbers (stable across the 09 set). The complete list is in [09-99-references.md](09-99-references.md). **[vf]** = page opened and the relevant text confirmed during this research; **[meta]** = bibliographic record confirmed via Crossref or search results, full text not opened.*

22. Ch. 3 "Set Boundaries" (appetite; fixed time, variable scope). https://basecamp.com/shapeup/1.2-chapter-03 [vf]
26. Ch. 8 "The Betting Table" (circuit breaker). https://basecamp.com/shapeup/2.2-chapter-08 [vf]
27. Ch. 14 "Decide When to Stop" (scope grows like grass; scope hammering). https://basecamp.com/shapeup/3.5-chapter-14 [vf]
31. The Lean Startup. "Principles." https://theleanstartup.com/principles ; Ries, E. (2011). *The Lean Startup*. Crown Business. [vf]
40. Schwaber, K., Sutherland, J. (2020). *The Scrum Guide*. https://scrumguides.org/scrum-guide.html [vf]
41. Buehler, R., Griffin, D., Ross, M. (1994). "Exploring the 'planning fallacy': Why people underestimate their task completion times." *JPSP* 67(3), 366–381. https://doi.org/10.1037/0022-3514.67.3.366 ; open PDF: https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366%2C_1994.pdf [meta]; figures also summarized at https://en.wikipedia.org/wiki/Planning_fallacy [vf]
42. Flyvbjerg, B. (2021). "Top Ten Behavioral Biases in Project Management: An Overview." *Project Management Journal*. https://journals.sagepub.com/doi/full/10.1177/87569728211049046 (describes Kahneman & Tversky 1979, "Intuitive prediction: Biases and corrective procedures," and reference-class forecasting) [meta]
43. Frost, R. O., Marten, P., Lahart, C., Rosenblate, R. (1990). "The dimensions of perfectionism." *Cognitive Therapy and Research* 14, 449–468. https://doi.org/10.1007/BF01172967 [meta]
44. Hewitt, P. L., Flett, G. L. (1991). "Perfectionism in the self and social contexts." *JPSP* 60(3), 456–470. https://doi.org/10.1037/0022-3514.60.3.456 ; PDF: https://hewittlab.sites.olt.ubc.ca/files/2014/11/Hewitt-Flett-1991-Perfectionism-in-the-self-and-social-contexts-conceptualization-assessment-and-association-with-psychopathology.pdf [meta]
45. Stoeber, J., Otto, K. (2006). "Positive conceptions of perfectionism: Approaches, evidence, challenges." *Personality and Social Psychology Review* 10(4). https://doi.org/10.1207/s15327957pspr1004_2 ; PDF: https://kar.kent.ac.uk/4481/1/Stoeber_&_Otto_PositiveConceptions_2006.pdf [vf]
46. Hill, A. P., Curran, T. (2016). "Multidimensional perfectionism and burnout: A meta-analysis." *Personality and Social Psychology Review* 20(3), 269–288. https://doi.org/10.1177/1088868315596286 [meta; abstract via Crossref]
47. Curran, T., Hill, A. P. (2019). "Perfectionism is increasing over time: A meta-analysis of birth cohort differences from 1989 to 2016." *Psychological Bulletin* 145(4), 410–429. https://doi.org/10.1037/bul0000138 ; PDF: https://www.apa.org/pubs/journals/releases/bul-bul0000138.pdf [meta]
48. Harari, D., Swider, B. W., Steed, L. B., Breidenthal, A. P. (2018). "Is perfect good? A meta-analysis of perfectionism in the workplace." *Journal of Applied Psychology*. https://doi.org/10.1037/apl0000324 ; PDF: https://www.apa.org/pubs/journals/releases/apl-apl0000324.pdf [vf abstract]
49. Bellam et al. (2025). "Perfectionism and work performance: A meta-analysis." *Journal of Occupational and Organizational Psychology*. https://bpspsychub.onlinelibrary.wiley.com/doi/10.1111/joop.70050 [meta; abstract via search]
50. Steel, P. (2007). "The nature of procrastination: A meta-analytic and theoretical review of quintessential self-regulatory failure." *Psychological Bulletin* 133(1), 65–94. https://doi.org/10.1037/0033-2909.133.1.65 [meta]
51. Steel, P., König, C. J. (2006). "Integrating theories of motivation." *Academy of Management Review* 31(4), 889–913. https://doi.org/10.5465/amr.2006.22527462 [meta]; formula summary: https://en.wikipedia.org/wiki/Temporal_motivation_theory [vf]
52. Solomon, L. J., Rothblum, E. D. (1984). "Academic procrastination: Frequency and cognitive-behavioral correlates." *Journal of Counseling Psychology* 31(4), 503–509. https://doi.org/10.1037/0022-0167.31.4.503 [meta]
53. Masicampo, E. J., Baumeister, R. F. (2011). "Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals." *JPSP* 101(4), 667–683. https://doi.org/10.1037/a0024192 ; https://pubmed.ncbi.nlm.nih.gov/21688924/ [meta; abstract confirmed via search]
54. Ghibellini, R., Meier, B. (2025). "Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects." *Humanities and Social Sciences Communications* 12, 962. https://www.nature.com/articles/s41599-025-05000-w [vf]
55. Arkes, H. R., Blumer, C. (1985). "The psychology of sunk cost." *Organizational Behavior and Human Decision Processes* 35(1), 124–140. https://doi.org/10.1016/0749-5978(85)90049-4 [meta]
56. Staw, B. M. (1976). "Knee-deep in the big muddy: A study of escalating commitment to a chosen course of action." *Organizational Behavior and Human Performance* 16(1), 27–44. https://doi.org/10.1016/0030-5073(76)90005-2 [meta]
57. Simon, H. A. (1956). "Rational choice and the structure of the environment." *Psychological Review* 63(2), 129–138. https://doi.org/10.1037/h0042769 [meta]
58. Schwartz, B., Ward, A., Monterosso, J., Lyubomirsky, S., White, K., Lehman, D. R. (2002). "Maximizing versus satisficing: Happiness is a matter of choice." *JPSP* 83(5), 1178–1197. https://doi.org/10.1037/0022-3514.83.5.1178 ; https://pubmed.ncbi.nlm.nih.gov/12416921/ [meta; abstract via search]
59. Hoffman, R. — "If you are not embarrassed by the first version of your product, you've launched too late" (secondary attributions only): https://www.swiss-miss.com/2012/04/too-early.html ; https://www.investors.com/news/management/wisdom-to-live-by/hoffman-on-getting-started/ [meta; primary source unverified]
60. Kniberg, H. (2016). "Making sense of MVP (Minimum Viable Product) — and why I prefer Earliest Testable/Usable/Lovable." Crisp's Blog. https://blog.crisp.se/2016/01/25/henrikkniberg/making-sense-of-mvp [vf]
61. Aha! "What is a minimum lovable product (MLP)?" https://www.aha.io/roadmapping/guide/plans/what-is-a-minimum-lovable-product ; de Haaff, B. (2014). *Lovability*. [meta]
62. Cockburn, A. "Walking skeleton" (definition as quoted on the C2 wiki): https://wiki.c2.com/?WalkingSkeleton ; see also Freeman, S., Pryce, N. (2009), *Growing Object-Oriented Software, Guided by Tests*. [meta]
63. "Parkinson's law." Wikipedia (summarizing C. N. Parkinson, *The Economist*, 1955). https://en.wikipedia.org/wiki/Parkinson%27s_law [vf]
64. Fowler, M. (2019). "Is High Quality Software Worth the Cost?" https://martinfowler.com/articles/is-quality-worth-cost.html [vf]
77. Gollwitzer, P. M., Sheeran, P. (2006). "Implementation intentions and goal achievement: A meta-analysis of effects and processes." *Advances in Experimental Social Psychology* 38, 69–119. https://doi.org/10.1016/S0065-2601(06)38002-1 ; PDF copy: https://www.onsecondthought.me/8/TIP4_GollwitzerSheeran2016.pdf [meta; figures confirmed via search]
82. Gall, J. (1975). *Systemantics* (Gall's Law). https://en.wikipedia.org/wiki/Gall%27s_law ; https://en.wikipedia.org/wiki/Systemantics [vf]
85. Ariely, D., Wertenbroch, K. (2002). "RETRACTED: Procrastination, deadlines, and performance: Self-control by precommitment." *Psychological Science* 13(3), 219–224. https://doi.org/10.1111/1467-9280.00441 (retraction label per its Crossref record) [meta]

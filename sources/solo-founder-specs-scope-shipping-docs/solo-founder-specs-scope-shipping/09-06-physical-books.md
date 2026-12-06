# 09-06 — Shipping physical books as a solo creator or self-publisher

*Part of the [09 — Ideation, Specifying Needs, Scope Control, and Shipping](09-00-index.md) series (research compiled 2026-12-04; split into this set the same day). Every substantive claim carries a bracketed citation `[n]` pointing to this document's References; numbers are series-wide and match the [master list](09-99-references.md). Where advice is my own synthesis rather than something a source says, it is tagged **(synthesis)**. Evidence strength is tagged **[Strong]**, **[Moderate]**, or **[Anecdotal]** (practitioner experience, no controlled evidence).*

**Series:** [Index](09-00-index.md) · [01 Specifying](09-01-specifying-intent-for-ai-agents.md) · [02 Ideation](09-02-bounded-ideation.md) · [03 Scope](09-03-scope-creep.md) · [04 Perfectionism](09-04-perfectionism-and-shipping.md) · [05 Closure](09-05-closure-patterns.md) · [06 Books](09-06-physical-books.md) · [07 Workflows & templates](09-07-solo-workflows-and-templates.md) · [08 Evidence](09-08-evidence-quality.md) · [References](09-99-references.md)

---

<a id="s7"></a>
## 7. Shipping physical books as a solo creator or self-publisher

*Scope note: this section adds the physical-product case (books) to the software-centric material above. Sections [§2](09-01-specifying-intent-for-ai-agents.md#s2)–[§6](09-05-closure-patterns.md#s6) (specifying, ideation, scope, perfectionism, closure patterns) still apply; here I cover what changes when the thing you ship is printed, boxed and mailed. Evidence on book self-publishing is overwhelmingly practitioner and vendor material rather than controlled research, and several of the numbers below come from vendors with a commercial interest — each is labeled.*

<a id="s7.0"></a>
### 7.0 The irreversibility asymmetry: continuous delivery vs. batch release

| | Software | Book (print) |
|---|---|---|
| Release cadence | Small, frequent releases are normal [65] | Batch: a manuscript and cover are frozen into a file, then into physical copies |
| Fixing an error after release | Ship a patch; every user gets it | **POD:** re-upload the file; only *new* copies carry the fix (synthesis). **Offset:** the printed stock is fixed; a fix means a reprint, an errata slip or living with it (synthesis; I found no source quantifying errata costs) |
| Staged release | Feature flags, canary, small cohorts [69] | ARCs/beta readers, a scheduled release with hidden listing, a small first POD run ([§7.4](#s7.4)) |
| Inventory / carrying cost | None | Zero with POD; real capital and storage with offset or crowdfunded runs [89] |
| Lead times | Minutes | Weeks to months across editing, design, proofs, printing, freight and retailer metadata ([§7.5](#s7.5)) |
| Platform-enforced freezes | Rare | KDP locks a *scheduled* new print book's files and details from five days before release — but KDP does not offer pre-orders for print books, and a scheduled release hides the detail page until the date [99]. IngramSpark can take print pre-orders by setting a future pub/on-sale date (up to 365 days ahead) [107] |

**How POD works as a "continuous delivery" analog — and where the analogy breaks.**
- KDP documents that small changes such as typos or capitalization fixes do not require a new edition, whereas manuscript updates that change the page count by more than 10% (or changes to core details such as title, cover or author name) count as significant changes that call for a new edition [100]; after 72 hours from initial publication, changing the title, subtitle or primary author name requires creating a new edition [115]. KDP's published timeline says an updated paperback/hardcover manuscript appears in up to 72 hours (the "Look Inside" sample takes 9–10 business days) [115]. ISBNs are per edition and format, so a new edition needs a new ISBN [105]. KDP also warns that previously manufactured copies — including copies printed before your latest update — may still be sold while inventory exists [100].
- IngramSpark's 2026 rate card (effective February 1, 2026) lists print and ebook title set-up as free, plus a global distribution fee of 1.875% of local list price at the time of sale [110]. Secondary sources say IngramSpark file-revision fees were also dropped in 2026, but I could not confirm this on a primary Ingram page **[unverified]**; check the current fee schedule before relying on cheap errata.
- **Breaks in the analogy (synthesis):** (1) a reader who already owns a copy keeps the error; (2) reviewers' and retailers' cached copies and descriptions lag (IngramSpark says a distributed title can take 2–6 weeks to appear on retailer sites and ordering systems [106], and that it "generally begins printing 30 business days before the on-sale date" and "may begin printing titles as soon as the title is enabled for distribution" [107] — so once pre-orders are in flight, a file fix may not reach the first wave of copies, a point I infer from [107] rather than a documented guarantee); (3) bigger changes become new editions with new ISBNs [100][105]; (4) trust damage from visible errors in early reviews is not patchable. So: treat **first print exposure** (ARCs, proof copies, first customers) like a production release, and the *file* like a hotfix-able artifact only for small corrections.

**Design rule (synthesis):** push as much *discovery of errors* as possible into reversible stages — digital drafts, printed proofs, ARCs — before any irreversible batch (offset run, crowdfunded pledge, hardcover run).

---

<a id="s7.1"></a>
### 7.1 Specifying a book before writing or producing it

<a id="s7.1.1"></a>
#### 7.1.1 Premise, reader and "job"
- **One-sentence pitch + reader persona** are the book analog of the JTBD sentence in [§3.2](09-02-bounded-ideation.md#s3.2) [28]: *"For [reader] who [situation/need], this book [promise], unlike [alternative]."* **(synthesis)** The reader persona should include what the reader does *instead* today (the "baseline", as in Shape Up [27]).
- **Working Backwards for books (synthesis, adapting [20]):** write the back-cover copy / retailer description and a short FAQ ("who is this for, what is not in it, how long, what format?") *before* drafting. IngramSpark's metadata guidance asks for a consumer-friendly description of at least 150–200 words, three BISAC subject codes, at least seven keywords/phrases and a short author bio [109] — drafting these first doubles as the reader-facing spec.
- **Appetite for a book:** fix a *delivery date and a page/word budget* first; let chapters flex ("fixed time, variable scope" [22]). Remember the planning-fallacy evidence is about exactly this task: Buehler et al.'s students were estimating **thesis completion** and took 55.5 days against a 33.9-day estimate, with ~30% finishing within their prediction [41].

<a id="s7.1.2"></a>
#### 7.1.2 Outline-first vs. discovery writing — what evidence exists
- **Outlines:** Kellogg's experiments found that preparing a written outline produced higher-quality documents than not outlining, and a *mental* outline did as well as a written one; composing a *rough* draft rather than a polished one had no effect on quality in that design [95]. The mental-outline result suggests outlining helps by reducing attentional overload rather than by serving as external memory [95]. **[Moderate–weak]**: short documents (letters), student participants, one 1988 paper (abstract-level verification only).
- **Rigid plans can block you:** Rose's study of student writers who experienced blocks found causes including *rigid rules*, misleading assumptions about composing, *premature editing*, poor or inappropriate planning, conflicting rules, and inadequately understood evaluative criteria [93]. In Rose's interviews with 10 UCLA undergraduates (five high-blockers, five low-blockers), low-blockers' rules were expressed less absolutely or contained built-in alternatives, whereas a high-blocker's plans were so inflexible that he blocked; in his stimulated-recall composing study (six high-blockers, four low-blockers) low-blockers voiced 17× as many functional rules and one-quarter the nonfunctional rules, and none voiced a misleading assumption (four of six high-blockers did) [93]. **[Moderate–weak]**: 10 students, one university, 1980s; Rose himself says the numbers are too small for significance tests [93] (verified in the full text of the ERIC edition).
- **Discovery ("pantsing") writing:** I found **no controlled evidence** comparing outline-first and discovery writing for book-length work **[Anecdotal]**. Writers vary, and many successful authors report both approaches.
- **Practical synthesis (bounded discovery):** outline to *chapter-level promise* (what each chapter must do for the reader), then discover freely *within* the chapter; treat the outline as a guide you revise, not a blueprint **(synthesis; consistent with Kellogg [95] and Rose [93])**. This mirrors Shape Up's "rough, solved, bounded" shaping [21].
- **Estimating:** log your actual words-per-session for two weeks, then forecast with that reference class rather than hope [42] **(synthesis)**.

<a id="s7.1.3"></a>
#### 7.1.3 The book "spec": fields that must be decided before layout
All of these change layout, cost, ISBNs or distribution; decide them once, early (synthesis for the ordering; facts cited):

| Field | What to decide | Facts to know |
|---|---|---|
| **Trim size** | Final page dimensions | KDP publishes minimum/maximum page counts per trim size and paper/ink combination [97]; choose before layout because text reflows when trim changes (synthesis) |
| **Page count** | Target, hard max | KDP: page count is calculated from your manuscript file, rounded up to an even number; minimum 24 pages; maximum depends on ink, paper and trim [97] |
| **Interior** | Black vs color ink, paper | KDP: black ink on cream, white or groundwood; color interiors on white (standard or premium color); hardcover options are narrower [103] |
| **Bleed / cover** | Full-bleed images? Cover dimensions | KDP: 0.125" (3.2 mm) bleed; cover width = bleed + back + spine + front + bleed; the spine width depends on page count and paper [97] |
| **Binding** | Paperback / hardcover | KDP offers paperback and hardcover with different paper/ink availability [103]; offset printers offer more options (e.g., Smyth-sewn, special finishes) per vendor pages [113] |
| **ISBN** | One per format and edition | Bowker is the US ISBN agency; you need one ISBN per edition and format; ISBNs never expire; the Bowker page shows a price of $295 without stating the quantity in the text I could read (search summaries say it is a block of 10, with a single ISBN at $125 — **unverified**) [105]. KDP's free ISBN lists the imprint as "Independently published"; with your own ISBN, the imprint must match the agency record or you can't publish [102]. IngramSpark: a free non-transferable ISBN it owns, or an owned ISBN at a discounted $85 through its account [106] |
| **Metadata** | Title/subtitle, description, BISAC (up to 3), ≥7 keywords, bio, price, pub date | [109]; note the "recommended" counts are Ingram's best-practice guidance, not laws |
| **Edition & rights** | Edition statement, copyright page, imprint | Retailers differentiate editions by ISBN [105] |
| **AI-use policy** | What AI touched | See 7.1.4 |
| **Distribution plan** | KDP only vs Ingram wide | IngramSpark is non-exclusive but if you publish print on KDP, don't select Expanded Distribution when also using Ingram [106] |

<a id="s7.1.4"></a>
#### 7.1.4 Briefs for editors, designers, illustrators and AI tools
**(synthesis, with cited fact anchors.)** A good brief is the Agent Brief ([§2.5.1](09-07-solo-workflows-and-templates.md#s2.5.1)) re-aimed at a human or AI collaborator:
- **Editor brief:** edit type requested (developmental / copy / proof — they are different jobs [112]), word count, audience and promise (the one-sentence pitch), what is *locked* (structure, voice, spelling convention) vs. open, the style sheet/guide, delivery date and rounds of revision included, and what you will do with the edit (pass count — [§7.3](#s7.3)). A key scheduling fact: an editor's *working time* is not *calendar time*; one vendor guide estimates a professional proofreader works 10,000–15,000 words/day and a copy editor 5,000–8,000 words/day on clean manuscripts, but warns an editor "booked out three weeks" adds that to the work time [112]. On Reedsy's marketplace the average from editor acceptance to delivery is 57 days and for designers 66 days; stages can overlap (cover design and copyediting) [111].
- **Designer brief (interior and cover):** trim, page count, paper, ink, binding, bleed, spine calculation owner, ISBN/barcode ownership, file format and color mode required by the printer [97][103], reference books, deliverables (print PDF, ebook, ads), number of revision rounds, dates.
- **Illustrator brief:** number of pieces and their sizes on the page, color vs. black-and-white (it affects print cost and paper [103]), style references, resolution, format, usage rights and credits, and the schedule relative to layout lock.
- **AI-tool brief:** state the *role* (critique reader, continuity checker, copyedit assistant, summarizer) and prohibit generation of manuscript text unless you intend to disclose it. KDP requires disclosure of **AI-generated** text, images or translations when publishing or republishing, but not of **AI-assisted** work (you made the content and used AI to edit, refine or brainstorm) [104]; the Authors Guild's best-practices page advises disclosing AI-generated text to publishers and being mindful of contract warranties [116]. Keep a provenance log (which passages/images were AI-generated) so disclosure is accurate **(synthesis)**. **[Anecdotal–Moderate]**: policies change; re-check before each release.

<a id="s7.1.5"></a>
#### 7.1.5 Template: Book Spec one-pager

The copy/paste Book Spec lives in [09-07 — Solo workflows and templates](09-07-solo-workflows-and-templates.md#s7.1.5). Use it to lock the promise, appetite, physical spec, identifiers and definition of done before layout.

---

<a id="s7.2"></a>
### 7.2 Scope creep in books

**Forms it takes (synthesis):** word-count creep ("one more section"); extra chapters; *extras* (maps, glossaries, appendices, bonus material); *format creep* (paperback + hardcover + ebook + audio at once); *edition creep* (special/collector's editions); and, for crowdfunded books, **stretch goals** and add-on rewards.

**Why books are worse than software on this axis:** adding a chapter late changes pagination, indexing, cross-references, spine width and cost; adding a *physical* extra (foldout map, tip-in, slipcase) adds a supplier, a quote, a lead time and a shipping weight (synthesis). The Shape Up mechanism still holds — scope grows "because projects are opaque at the macro scale" [27] — but the cost of late changes is higher.

<a id="s7.2.1"></a>
#### 7.2.1 What the crowdfunding data say (the best quantitative evidence on physical-goods scope and fulfillment)
- **Mollick (2014):** in a coded sample of successful Kickstarter projects in Design and Technology that promised delivery dates (471 projects; 381 with identifiable outcomes), only **24.9% delivered on time**; among the 126 that were delayed, the mean delay to date was 2.4 months; 33% had not yet delivered at analysis time. The direct failure rate (refunds or unresponsive creators) was 14 of 381, **3.6%**. In a robustness check of other categories (Film, Food, Theater) 23.4% delivered on time. **Larger projects had longer delays, and projects funded at 10× their goal were half as likely to deliver at a given time** compared with projects funded at their goal; the number of backers and project type showed no effect [86]. **[Moderate]**: observational, 2009–2012 data, mostly design/technology (not books specifically).
- **Mollick (2015), *Delivery Rates on Kickstarter*:** a later study based on a survey of backers (47,188 surveyed; 10.3% response rate) estimated that roughly **9%** of funded projects failed to deliver, with the estimate ranging from about 5.6% to 9.95% depending on how "failure" is defined [88]. **[Moderate]** — I confirmed this only from the SSRN record and secondary summaries (not the full paper) **[meta]**; "failed to deliver" at ~9% is a *different measure* from Mollick 2014's 24.9% "on time" figure, so the two are not contradictory.
- **Mollick & Kuppuswamy (2014), *After the Campaign*** (survey of larger Technology, Product Design and Video Game projects): many projects were delayed and **37% went over budget**; delivery delays were predicted by project size and overfunding, and **"having a complete project schedule before the launch of the campaign helped reduce delays"** [87]. **[Moderate]**: survey with a ~26% response frame for successful projects; a working-paper draft.
- **Reading across (synthesis):** the plain-language takeaway is *success makes scope bigger, and bigger scope makes you later*. Overfunding is the stretch-goal problem in numbers [86]. A written schedule *before* launch helps [87]. The sample isn't publishing-specific; treat the percentages as a base rate for "physical goods promised to backers," not a forecast for your book.
- **Kickstarter's own guidance for creators** (a platform source with an interest in successful fulfillment): contact vendors for cost, production time and shipping before launch; overestimate rewards' weight and size; offer **up to five reward tiers** for a first project; prefer making only the thing you're making (a T-shirt "can complicate your fulfillment by adding another layer of logistics"); limit shipping to your home country plus one or two others and use digital rewards for the world; run a prototype shipping test; budget manufacturer-to-fulfillment shipping and customs/duties for overseas manufacturing; make **3% more inventory** as overage for lost packages; and describe fulfillment risks honestly in the project page [89].
- **Stretch goals:** Kickstarter's own publishing tips (a platform blog) list popular book stretch goals — variant covers, numbered editions, painted/sprayed edges, hardcover or cloth deluxe editions — and note that "split binding" can add a deluxe edition without a separate print run because both share the same interior pages, while printers may charge a fixed setup cost per variant [90]. **(synthesis)** Stretch goals are *scope added after commitment*. Rule: only pre-quoted, pre-designed goals that do not move the ship date; otherwise they're a second project. **[Anecdotal]**: no controlled study of stretch goals and delivery beyond the overfunding correlation [86].

<a id="s7.2.2"></a>
#### 7.2.2 Concrete tactics for books **(synthesis unless cited)**
1. **Page/word budget in the spec** ([§7.1.5](09-07-solo-workflows-and-templates.md#s7.1.5)), with a per-chapter word budget. A chapter added = a chapter cut or an explicit appetite change (swap rule, [§4.2 #7](09-03-scope-creep.md#s4.2)).
2. **No-gos list for extras:** list maps, appendices, index, glossary, bonus chapter, audiobook, translations *before* writing, marked "next edition". KDP treats significant manuscript changes (or >10% page-count change) as a **new edition** [100], and each edition/format needs its own ISBN [105] — so a "Second Edition" is the natural home for the parking lot.
3. **One format at launch:** pick the primary format (e.g., paperback) and defer hardcover/audio/ebook variants unless they're *free of new risk* (an ebook from the same text is not free of QA).
4. **Manuscript lock (the "feature freeze" for books):** a dated gate after which text changes require an explicit change request.
   - *Draft lock:* no new chapters/sections; only revision.
   - *Manuscript lock before layout:* text final after copyedit and your last pass; layout starts only after this. Rationale: proofreading is a check of a "formatted or near-final manuscript" for errors that slipped through *and errors introduced during layout* [112] — if you keep changing text after layout you re-introduce what proofreading is supposed to catch.
   - *Layout lock:* pagination fixed (page count, spine); only corrections that don't reflow.
   - *Print-ready lock:* files frozen; only a printed proof's *errors* may reopen it. KDP enforces a version of this mechanically for scheduled new print releases: no manuscript or book-detail changes from five days before release [99].
5. **Change control for one (after manuscript lock):** any change after manuscript lock must pass three questions: Is it a *factual/safety/legal* error? Does it affect *comprehension* (a misleading sentence, a wrong figure)? Otherwise → errata list / next edition.
6. **Crowdfunding rules of thumb (from [86][87][89]):** price in shipping and storage, cap tiers, cap regions, write the production schedule *before* launch, and add a delay buffer. In Mollick's sample 24.9% delivered on time and the mean delay among delayed projects was 2.4 months [86]; a reasonable buffer is therefore **at least 2–3 months** on a promised delivery date **(synthesis; my inference from that figure, not a published rule)**.

**Evidence strength for [§7.2](#s7.2):** crowdfunding delivery research — **moderate** (peer-reviewed + working papers, not books-specific); everything about word-count creep and manuscript locks — **practitioner/inference**. I found no studies measuring word-count creep or late-added chapters in self-publishing.

---

<a id="s7.3"></a>
### 7.3 Perfectionism in writing and revision

The general psychology ([§5.1](09-04-perfectionism-and-shipping.md#s5.1)) applies: perfectionistic *concerns*, not high standards per se, drive distress [45][46]; procrastination is mostly aversiveness and low expectancy [50]; sunk cost keeps you polishing [55][56]. Writing-specific evidence adds a few things:

- **Premature editing and rigid rules are named causes of writing blocks.** Rose's list of causes includes rigid rules, premature editing, and *inadequately understood evaluative criteria* [93]. **(synthesis)** The last one is the "no definition of done" problem: if you can't say what "good enough" is, any sentence can be improved forever.
- **Scheduled, regular writing beat waiting for the mood — in a small 1980s experiment.** In Boice's 1983 study (*Behaviour Research and Therapy* 21(5):537–543), college-faculty volunteers who "complained of difficulties in completing written projects" were randomly assigned to groups: some wrote only "when they felt like it," some were asked to write regularly, some did no writing for 50 days, and one group had to write three pages per session or donate $15 to a "despised organization" [91][92]. Krashen's re-analysis of the data reports output rising from .3 to .9 pages per day when spontaneous writers switched to regular sessions, and from .4 to 3.2 pages per day under the punishment contingency; writing also produced more "creative ideas" than not writing, with the *forced* group producing more ideas but fewer ideas per page than the others (efficiency nearly halved) [92]. **[Moderate–weak]**: small samples, volunteer faculty (not novelists), numbers read off graphs by Krashen, and I am not endorsing punitive contracts: Boice's later view, as quoted by Krashen, was to use the "least pressure sufficient" and punishments only "as a last resort, temporarily" because their aversiveness can generalize to writing itself [92]. I could not verify the widely quoted "64 vs 17 pages per year" figure attributed to Boice's later work beyond secondary web summaries, so I do not use it **[unverified]**.
- **Revision is where experienced and novice writers differ.** Sommers's study of 20 student writers and 20 experienced adult writers found students mainly reworded and improved vocabulary, whereas experienced writers revised recursively across word, sentence and theme levels [94]. **[Moderate–weak]** (qualitative, 1980, abstract-level verification; I did not verify replications). **(synthesis)** Implication: tell yourself *what level* each pass works on; sentence-polishing before structure is settled is the endless-revision trap.
- **Polishing as you draft doesn't buy quality:** in Kellogg's experiments, a rough vs. polished first draft changed *when* people reviewed but had no effect on quality [95]. **[Moderate–weak]** (short letters, students).
- **A famous heuristic:** Stephen King's "2nd Draft = 1st Draft – 10%" [96] **[Anecdotal]** — a *cut* target that bounds a pass, not a research result.

<a id="s7.3.1"></a>
#### 7.3.1 Revision caps: a fixed number of passes with exit criteria **(synthesis; anchored in [93][94][95])**

| Pass | Focus (only this) | Exit criterion | Max time |
|---|---|---|---|
| 0. Draft | Get the chapter promise on paper; no editing | Chapter hits its word budget ±15% | Per chapter: timebox |
| 1. Structure | Order, missing/extra sections, chapter promises vs. spec | Every chapter answers its one-line promise; cuts logged | 1 week |
| 2. Argument/pacing | Clarity, evidence, examples, pacing; apply a cut target (e.g., ≤10% [96]) | Beta/first-reader questions answered | 1–2 weeks |
| 3. External editing | Developmental/copy edit by someone else [112] | Editor's queries resolved; style sheet updated | Editor's schedule [111] |
| 4. Line pass | Sentence-level; read aloud | One pass only; no restructuring | 3–5 days |
| 5. Manuscript lock | Freeze text | Date reached, or all must-fix items closed | Hard date |
| 6. Proof | Check the *laid-out* pages [112] | Two proof rounds max (one printed) | 1–2 weeks |

**"Done is better than perfect" practices for writers (synthesis; mostly anecdotal):** (a) use a *dated* manuscript lock rather than a feeling; (b) put the revision-pass count in the editor/designer brief so the plan is externalized; (c) keep an **errata/"improvements for 2nd edition" file** so every "one more fix" has somewhere to go; (d) ship the proof to a *person* with a deadline and a bounded question list ("what confused you? where did you stop reading?"); (e) when you catch yourself on pass N+1 with no new category of problem, stop — the failure mode in [§5.3](09-04-perfectionism-and-shipping.md#s5.3).

---
<a id="s7.4"></a>
### 7.4 Staged release for physical books: proofs, POD, offset, digital-first, ARCs

**The principle (synthesis):** a book gets *cheaper to fix the earlier you find the error*, and the cost jumps at specific thresholds — *the first printed proof*, *the first public copies*, *the first large print run*. Order your stages so the cheap, reversible ones come first.

| Stage | What it is | Reversibility | What it costs / limits (cited facts) | What it buys you |
|---|---|---|---|---|
| **S0. Digital draft / beta** | PDF or ebook to a few first readers | Fully reversible | — | Catches structure and clarity problems ([§7.3.1](#s7.3.1) pass 1–2) |
| **S1. Printed proof** | 1–5 physical copies of the real file | Reversible (re-upload) | KDP proofs: up to 5 per order, ordered even for Draft books after approving in Print Previewer, carry a "Not for Resale" watermark, and are charged at the print-cost "author price" [98]. Offset vendors send a physical sample/proof before production [113] | Catches what screens hide: margins, bleed, spine, color, paper feel, cover trim |
| **S2. ARCs / early reviewers** | Advance reader copies to reviewers, bloggers, early readers | Partly reversible (fixes in file; reviews and quotes are not) | Reedsy's self-publishing timeline allows 1–3 months for ARCs and pre-launch marketing [111] (vendor/blog) | Social proof and a last error check — *only useful if you leave a gap between "final" and "release"* [111] |
| **S3. Small POD first run** | Release via KDP/IngramSpark; order author copies | Fixable for *new* copies ([§7.0](#s7.0)) | KDP author copies are available at print cost, up to 999 per order [98]; IngramSpark POD paperbacks usually print in 3–5 business days on its "economy" publisher-order service level (hardcovers 7–10) [110] | Real-world customers with no inventory risk |
| **S4. Offset print run** | Hundreds–thousands printed in one batch | **Irreversible** for those copies | Vendor-quoted production 1–4 weeks plus 4–8 weeks sea freight to the US ([§7.5](#s7.5)); capital tied up in stock ([§7.6](#s7.6)) | Lower unit cost at volume, more binding/finish options [113] |
| **S5. Special/second editions** | Hardcover, deluxe, new edition | New ISBN and (often) new file | KDP/Bowker: new format or edition = new ISBN [100][105] | The parking lot's release valve |

**Digital-first-then-print (synthesis):** put the book in front of readers as a PDF/ebook (or serialized chapters) before committing to paper if (a) the book is text-heavy and layout is simple, or (b) you are unsure of demand. The risks: ebook layout and print layout are different QA problems, and some content (large images, tables) behaves differently. **[Anecdotal]** — I found no research on digital-first sequencing.

**ARCs / beta readers: what evidence is there?** I found **no controlled research** on how much ARCs or beta readers reduce post-release error rates or improve sales **[unverified/anecdotal]**. Practitioner sources (Reedsy) assert ARCs generate early reviews and an extra error check [111]. **(synthesis)** Make beta/ARC feedback *bounded*: give readers a deadline and 3–5 questions ("where did you stop reading; what confused you; what typos did you see?") and decide *in advance* which feedback is "must fix" (factual/comprehension) vs. "next edition" — otherwise ARCs reopen scope ([§7.2.2 #5](#s7.2.2)).

**Proof discipline (synthesis):**
1. Do the **walking-skeleton** version: take *one chapter* (or a 24–48-page dummy) through the *entire* pipeline early — layout, cover file, ISBN/barcode, upload, printed proof — to discover what your toolchain actually requires (this is the walking skeleton [62] and [§6.8](09-05-closure-patterns.md#s6.8) Gall's Law [82] applied to production; KDP's own minimum is 24 pages [97]).
2. Order the **real** proof only after text lock; each proof cycle costs print + shipping + days.
3. Review proofs against a checklist ([§7.5.3](#s7.5.3)): trim/margins/bleed, spine text alignment, barcode, ISBN and copyright page match, running heads, page numbers, widows/orphans, image resolution, color.
4. **Two proof rounds max** (screen PDF, then one printed). A third round needs a reason from the "must-fix" category.

**Errata cost (synthesis; no sources quantify it):** for POD, the cost of a file fix is mostly *your time and re-review delay* — KDP says updated paperback manuscripts appear in up to 72 hours [115]; for offset, the cost is a reprint or a correction slip. Neither avoids copies already in readers' hands ([§7.0](#s7.0)). **Errata triage:** (1) *Fix now in the file*: factual error, safety/legal issue, wrong URL/ISBN/barcode, comprehension-breaking typo; (2) *Log for next printing*: minor typos; (3) *Log for next edition*: content ideas. KDP states that typos and capitalization fixes do not require a new edition, while >10% page-count change or significant detail changes do [100].

---

<a id="s7.5"></a>
### 7.5 Production pipeline, lead times and hard deadlines

<a id="s7.5.1"></a>
#### 7.5.1 The pipeline and what is known about durations
Durations below come from vendor and marketplace sources with a commercial interest, and from different book types; treat them as **orders of magnitude for planning, not forecasts**.

| Step | Typical duration (source) | Notes |
|---|---|---|
| Draft → self-edited manuscript | Author-dependent: use your own words/session log [42] | Planning fallacy: expect ≈1.6× your estimate on a first book (Buehler's students took 55.5 days vs 33.9 predicted = 1.64×) [41] *(my application; the study was theses)* |
| Developmental/copy edit | Editor working time: copy edit ≈5,000–8,000 words/day; proofreading ≈10,000–15,000 words/day (Editor World) — **plus** queue time before the editor starts [112]. Reedsy: average 57 days from acceptance to delivery for editors [111] | Book editors early; the scheduling gap "can be the largest single variable" [112] |
| Cover design | Reedsy: average 66 days for designers; cover design and copyediting can overlap [111] | Cover needs final page count for spine [97] |
| Interior layout/formatting | Reedsy: 0–2 months; simple text books can be done in under a day with their tool; complex/image-heavy books may add ~2 months [111] | After copy edit and before proofreading [112] |
| Proofreading | See above; done on the *laid-out* pages [112] | |
| Print proof | KDP: shipped copy; offset: vendor sample before production [98][113] | Allow shipping days + review days (synthesis) |
| ARCs / pre-launch | Reedsy: 1–3 months [111] | Needs final files to exist |
| Platform approval | Reedsy: 3–14 days [111]. KDP: new paperback detail page up to 72 hours on Amazon.com (up to 5 days other marketplaces; accounts with no prior book may take up to 6 days) [115] | Don't upload on release day [111] |
| Retailer/distributor metadata | IngramSpark: distributed title takes 2–6 weeks to show on retailer sites [106]; set up to 365 days ahead; indie bookstores often order 3–4 months before pub date and national chains ~6 months [107] | Only matters if you want bookstore/library distribution |
| Offset printing | Vendor claims: production 1–4 weeks after proof approval; sea freight 4–8 weeks (Qin) or 30–45 days (EcoPrinting); air 5–15 days; proof approval to doorstep 5–11 weeks (Qin) or 6–10 weeks (EcoPrinting) [113] | Vendors disagree by a few weeks; customs/duties extra [89] |
| Fulfillment to customers | Kickstarter: budget manufacturer-to-fulfillment shipping and customs separately; make ~3% extra inventory for lost packages; allow 1–3 business days (domestic) or ≥7 business days (international) for each reply from vendors [89] | See [§7.6](#s7.6) |

*Total (synthesis):* for a POD book with ordinary layout, Reedsy's blog says **3–8 months** from finished, self-edited manuscript to published [111]. Add your writing time, and — if using offset — the printing and freight chain above.

<a id="s7.5.2"></a>
#### 7.5.2 Backwards-scheduling with buffers (synthesis; durations anchored above)
1. Pick the **release date that matters** (launch, convention, class start, crowdfunding promise).
2. Work **backwards**, one row per step, using the *upper* end of the ranges above for the steps you have not done before: on-sale date → files to printer/platform → print proof reviewed → layout lock → proofread → manuscript lock → copyedit → final revision → draft complete.
3. **Add a buffer** to each dependent chain. Evidence-based anchor: Buehler's ratio (1.64×) [41]; Mollick found delivered-late crowdfunding projects averaged **2.4 months** past promise [86]. A common-sense rule: buffer ≈50% on any step you've never done, and don't promise physical delivery dates to others until proof is in hand.
4. **Forcing functions:** (a) a *public date* (IngramSpark print pre-orders on a scheduled on-sale date [107]; a KDP scheduled release locks files five days before [99], but note KDP has **no print pre-orders** [99] — it does offer **Kindle ebook** pre-orders [101]); (b) *prepaid editor/designer slots* (dates the other party holds); (c) a *printer production slot* with deposit; (d) an event deadline (book fair, class start).
5. **Missed-date rule (circuit breaker, [26]):** if a lock date is missed, you don't slide silently — you either cut scope (items from the spec's "In" list), cut a format, or move the *whole* schedule once, in writing.

**Example backwards schedule (illustrative, synthesis; weeks before on-sale, assuming POD + KDP/Ingram, 60,000-word book):**

| Weeks before on-sale | Milestone |
|---|---|
| −26 | Draft complete; editor and designer slots already booked |
| −22 | Manuscript lock after self-revision passes 1–4 ([§7.3.1](#s7.3.1)) |
| −22 → −16 | Copyedit (calendar time includes queue) and cover design in parallel [111] |
| −16 | Copyedit accepted; **text lock #2** |
| −16 → −12 | Interior layout; page count fixed → spine width → cover final [97] |
| −12 → −10 | Proofread on laid-out pages [112] |
| −10 | **Layout lock** |
| −10 → −8 | Printed proof ordered/reviewed; fixes only for must-fix [98] |
| −8 | **Print-ready lock**; upload to platform; enable IngramSpark distribution if using pre-orders (IngramSpark may start printing as early as it is enabled; ~30 business days before on-sale [107]) |
| −8 → −2 | ARCs out with deadline; pre-launch marketing; handle any file fix before the cut-off |
| −1 | Final check of live listing, metadata, price, availability |
| 0 | On-sale |

*(Illustrative durations only; I used the upper ends of the cited ranges plus slack. For offset runs, add vendor production + freight chain [113] between print-ready lock and in-hand, and a physical proof from the printer.)*

<a id="s7.5.3"></a>
#### 7.5.3 Definition-of-done checklists (synthesis, anchored in the cited platform requirements)
**A. Manuscript lock (text done)**
- [ ] Every chapter meets its one-line promise (Book Spec [§1 Promise](09-07-solo-workflows-and-templates.md#s7.1.5)); no "TODO/XX" markers remain.
- [ ] Revision passes 1–4 complete ([§7.3.1](#s7.3.1)); changes after this require a change request ([§7.2.2](#s7.2.2)).
- [ ] Copyedit queries resolved; style sheet applied; facts, names, quotations and permissions checked.
- [ ] Front/back matter drafted: title page, copyright page (imprint, ISBN, edition statement), dedication, acknowledgements, author bio, "also by".
- [ ] Parking-lot file reviewed and closed ("next edition" list).
- [ ] AI-use provenance log complete, and disclosure answers for KDP prepared if any content was AI-generated [104].

**B. Print-ready files**
- [ ] Final trim size, interior ink/paper, binding selected and consistent across files [97][103].
- [ ] Interior PDF at final trim; page count even and within the platform's limits for that trim/ink/paper [97]; bleed set (KDP: 0.125" / 3.2 mm; interior full-bleed images extend 0.125" beyond trim) [97].
- [ ] Cover file built to the platform's formula: bleed + back + spine + front + bleed; spine from final page count [97].
- [ ] ISBN assigned for *this format and edition*; imprint entered exactly as registered if using your own ISBN [102][105]; barcode present or platform-generated.
- [ ] Fonts embedded, images at print resolution, no text in the bleed/gutter danger zones (platform checker passes) [97].
- [ ] Printed proof reviewed against a spec-based checklist; must-fix items closed; sign-off date recorded.
- [ ] Metadata ready: title/subtitle, description (≥150–200 words), up to 3 BISAC codes, ≥7 keywords, bio, price/territories, pub/on-sale date, returnability decided [109][108].

**C. Launch**
- [ ] Platform approval complete; live listing checked (cover, description, "Look Inside" availability — KDP's takes 9–10 business days for paperbacks [115]).
- [ ] Author copies/inventory in hand and quality-checked (offset: spot-check cartons).
- [ ] ARC readers' must-fix items resolved or logged for next printing.
- [ ] Fulfillment ready ([§7.6](#s7.6)): packaging tested, labels/postage method chosen, shipping prices verified, customer service email/FAQ ready.
- [ ] Post-launch **cut-off**: a dated rule — after launch, only errata that meet the triage definition ([§7.4](#s7.4)) get filed; everything else goes to the next edition file.

---
<a id="s7.6"></a>
### 7.6 Logistics and fulfillment for a solo creator: inventory risk and bounded scope

**The core asymmetry (synthesis):** with POD, a platform holds the inventory risk and ships per order (KDP prints on demand; IngramSpark's availability pages describe POD titles as "virtually in stock" [114]); with offset or crowdfunded printing, *you* hold inventory, storage, packing and shipping risk. Choose the model by which risks you can absorb.

| Model | Who holds inventory | Main risks | Notes (cited) |
|---|---|---|---|
| **KDP / POD** | Platform prints per order | Unit cost higher; limited binding/finish options; platform policy changes; lock-in unless you also use Ingram | KDP author copies available at print cost [98]; the KDP-print-only route is not "wide" distribution ([§7.1.3](#s7.1.3)) |
| **IngramSpark / POD + wholesale** | Platform prints on order for retailers | Returns liability; metadata and pricing discipline; you set the wholesale discount | Returns: if you set a title to Return Allowed, each retailer return is charged back at the wholesale price plus handling; "Deliver" returns add $3 per US book or $20 per international book; if you switch to non-returnable, booksellers keep return rights for 180 days after Ingram's notice [108] |
| **Offset run, you fulfill** | You | Capital, storage, mis-prints, damage, postage, customs | Kickstarter guidance: make ~3% overage; budget manufacturer→fulfillment shipping and import duties; test-ship a prototype [89] |
| **Offset run + fulfillment partner** | A 3PL | Fees and minimums; lead time to deliver stock to the warehouse | Kickstarter suggests partners when you have **over 500 packages**; DIY needs space, time and transport [89] |
| **Crowdfunded** | You (after funding) | Delay and cost overrun (Mollick: 24.9% on time; 37% over budget in a survey of large projects) [86][87] | Keep tiers ≤5 and regions limited for a first project [89] |

**Bounded-scope rules for the logistics layer (synthesis, anchored as noted):**
1. **One edition, one format, one printer** for the first release (extras later) — Kickstarter's own advice is to focus rewards on the thing you're making and limit tiers and regions [89].
2. **Decide returnability deliberately** if using Ingram wholesale: returns turn a "free" POD book into a contingent liability [108].
3. **Cap the first offset run at what you can sell in a bounded period** (no source on how to size this; pick a number from pre-orders or presales, not hope) *(synthesis; note the planning-fallacy evidence that people underestimate completion times, not necessarily demand [41])*.
4. **Pack and ship tests before launch:** build one real parcel, weigh it, price it, and mail it to yourself [89].
5. **Postage rules and rates change** (e.g., USPS Media Mail eligibility and prices) — I could not retrieve USPS's pages, so I give no numbers **[unverified]**; check current rules before pricing shipping.
6. **Fulfillment cut-off date:** commit to a final date after which new orders ship in the next batch (communicated up front).
7. **Keep a customer-communication template ready** (delay notice; damaged-copy replacement policy) — Kickstarter says to send an update at the first sign of a roadblock and that open, honest communication is better than radio silence [89].

---

<a id="s7.7"></a>
### 7.7 Book-specific evidence quality, gaps and corrections

- **Strong/moderate:** Mollick's crowdfunding delay data (peer-reviewed + working-paper survey) [86][87]; planning fallacy (Buehler) [41]; Krashen's re-analysis of Boice (small experiment) [92]; Rose and Kellogg (small, old, student samples) [93][95].
- **Platform/vendor documentation (accurate as of the date I read it, **December 4, 2026**, but changes without notice):** KDP help pages [97][99][100][102][103][104][115]; IngramSpark pages [106][107][108][109][110][114]; Kickstarter handbook and blog [89][90]; Bowker [105].
- **Vendor/marketing sources (commercial interest):** Reedsy and Editor World timelines [111][112]; offset-printer lead times [113].
- **What I could *not* find evidence for (and therefore do not claim):** (1) how often word-count/page-count creep happens or its cost; (2) how much ARCs/beta readers reduce errors or improve outcomes; (3) the cost of errata in POD vs. offset; (4) any controlled comparison of outline-first vs. discovery writing for book-length work; (5) whether POD-first vs. offset-first improves a solo author's outcomes; (6) book-specific (not design/tech) crowdfunding delivery rates.
- **Claims that did not verify (flagged):**
  - Boice's "64 vs 17 pages per year" figure — not found in primary text; **not used**.
  - "KDP print pre-orders" — **false/unsupported**: KDP says it does not offer pre-orders for print books [99]; scheduled release applies only to new KDP print books and hides the page until release [99]. (Reedsy's blog recommends pre-orders generally [111]; for print, that means IngramSpark or another channel [107].)
  - IngramSpark "revision fees dropped in 2026" — only a third-party source (Ren Studio) claims it; the February 2026 rate card I read lists free title set-up, a 1.875% distribution fee and no per-revision fee line, which is consistent with the claim, but I did not compare it with earlier fee schedules or check its footnotes **[unverified]** [110].
  - Bowker price per ISBN ($295 shown; block size/single price **unverified**) [105].
  - USPS Media Mail rates/rules — **unverified**.
  - "Metadata 180 days before publication" — **not confirmed**; I instead cite IngramSpark's blog (setup up to 365 days ahead; chains order ~6 months ahead; indies 3–4 months) [107].
  - Mollick (2015) ≈9% failure-to-deliver (5.6–9.95% by definition) — confirmed only via the SSRN record and secondary summaries, not the full paper **[meta]** [88].
- **Corrections to my own earlier claims in this doc:** none of the [§1](09-00-index.md#s1)–[§6](09-05-closure-patterns.md#s6) claims were changed; the section numbering shifted (old §7→§8, old §8→§9, old §9→§10).

---

## References

*Only the sources cited in this document. Numbers are the series-wide numbers (stable across the 09 set). The complete list is in [09-99-references.md](09-99-references.md). **[vf]** = page opened and the relevant text confirmed during this research; **[meta]** = bibliographic record confirmed via Crossref or search results, full text not opened.*

20. Vogels, W. (2006). "Working Backwards." All Things Distributed. https://www.allthingsdistributed.com/2006/11/working_backwards.html [vf]
21. Ch. 2 "Principles of Shaping." https://basecamp.com/shapeup/1.1-chapter-02 [vf]
22. Ch. 3 "Set Boundaries" (appetite; fixed time, variable scope). https://basecamp.com/shapeup/1.2-chapter-03 [vf]
26. Ch. 8 "The Betting Table" (circuit breaker). https://basecamp.com/shapeup/2.2-chapter-08 [vf]
27. Ch. 14 "Decide When to Stop" (scope grows like grass; scope hammering). https://basecamp.com/shapeup/3.5-chapter-14 [vf]
28. Christensen, C. M., Hall, T., Dillon, K., Duncan, D. S. (2016). "Know Your Customers' 'Jobs to Be Done.'" *Harvard Business Review*. https://hbr.org/2016/09/know-your-customers-jobs-to-be-done [vf; paywalled, summary only]
41. Buehler, R., Griffin, D., Ross, M. (1994). "Exploring the 'planning fallacy': Why people underestimate their task completion times." *JPSP* 67(3), 366–381. https://doi.org/10.1037/0022-3514.67.3.366 ; open PDF: https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366%2C_1994.pdf [meta]; figures also summarized at https://en.wikipedia.org/wiki/Planning_fallacy [vf]
42. Flyvbjerg, B. (2021). "Top Ten Behavioral Biases in Project Management: An Overview." *Project Management Journal*. https://journals.sagepub.com/doi/full/10.1177/87569728211049046 (describes Kahneman & Tversky 1979, "Intuitive prediction: Biases and corrective procedures," and reference-class forecasting) [meta]
45. Stoeber, J., Otto, K. (2006). "Positive conceptions of perfectionism: Approaches, evidence, challenges." *Personality and Social Psychology Review* 10(4). https://doi.org/10.1207/s15327957pspr1004_2 ; PDF: https://kar.kent.ac.uk/4481/1/Stoeber_&_Otto_PositiveConceptions_2006.pdf [vf]
46. Hill, A. P., Curran, T. (2016). "Multidimensional perfectionism and burnout: A meta-analysis." *Personality and Social Psychology Review* 20(3), 269–288. https://doi.org/10.1177/1088868315596286 [meta; abstract via Crossref]
50. Steel, P. (2007). "The nature of procrastination: A meta-analytic and theoretical review of quintessential self-regulatory failure." *Psychological Bulletin* 133(1), 65–94. https://doi.org/10.1037/0033-2909.133.1.65 [meta]
55. Arkes, H. R., Blumer, C. (1985). "The psychology of sunk cost." *Organizational Behavior and Human Decision Processes* 35(1), 124–140. https://doi.org/10.1016/0749-5978(85)90049-4 [meta]
56. Staw, B. M. (1976). "Knee-deep in the big muddy: A study of escalating commitment to a chosen course of action." *Organizational Behavior and Human Performance* 16(1), 27–44. https://doi.org/10.1016/0030-5073(76)90005-2 [meta]
62. Cockburn, A. "Walking skeleton" (definition as quoted on the C2 wiki): https://wiki.c2.com/?WalkingSkeleton ; see also Freeman, S., Pryce, N. (2009), *Growing Object-Oriented Software, Guided by Tests*. [meta]
65. DORA. "Working in small batches." https://dora.dev/capabilities/working-in-small-batches/ [vf]
69. Hodgson, P. (2017). "Feature Toggles (aka Feature Flags)." martinfowler.com. https://martinfowler.com/articles/feature-toggles.html [vf]
82. Gall, J. (1975). *Systemantics* (Gall's Law). https://en.wikipedia.org/wiki/Gall%27s_law ; https://en.wikipedia.org/wiki/Systemantics [vf]
86. Mollick, E. (2014). "The dynamics of crowdfunding: An exploratory study." *Journal of Business Venturing* 29(1), 1–16. https://doi.org/10.1016/j.jbusvent.2013.06.005 ; open PDF: https://leeds-faculty.colorado.edu/Bhagat/Dynamics-of-Crowdfunding.pdf [vf — 471 projects/381 with outcomes, 24.9% on time, 2.4-month mean delay among 126 delayed, 3.6% direct failure, 23.4% in Film/Food/Theater check, 10× funding = half as likely to deliver at a given time]
87. Mollick, E., Kuppuswamy, V. (2014). "After the Campaign: Outcomes of Crowdfunding." UNC Kenan-Flagler Research Paper (SSRN 2376997). https://doi.org/10.2139/ssrn.2376997 ; PDF: https://leeds-faculty.colorado.edu/bhagat/AfterCampaignCrowdfunding.pdf [vf — 37% over budget; "having a complete project schedule before the launch … helped reduce delays"; survey of Technology, Product Design and Video Games projects >$5,000; 26.5% response frame]
88. Mollick, E. (2015). "Delivery Rates on Kickstarter." SSRN 2699251. https://doi.org/10.2139/ssrn.2699251 ; https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2699251 ; coverage: https://www.cnbc.com/2015/12/10/9-percent-kickstarter-projects-fail-to-deliver.html [meta — abstract-level/secondary summaries only; full paper not opened]
89. Kickstarter. "Fulfillment" (Creator Handbook). https://www.kickstarter.com/help/handbook/fulfillment [vf via WebFetch — vendor contact before launch, ≤5 reward tiers for a first project, limited shipping regions, prototype shipping test, 3% overage, >500 packages → consider a partner, communication allowances]
90. Zwirek, J. (2026-10-07). "Stretch-Goal Ideas and Insider Tips for Your Kickstarter Publishing Project." Kickstarter Blog. https://updates.kickstarter.com/stretch-goal-ideas-and-insider-tips-for-your-kickstarter-publishing-project/ [vf — split binding, variant covers, numbered editions, painted edges, per-variant setup cost]
91. Boice, R. (1983). "Contingency management in writing and the appearance of creative ideas: Implications for the treatment of writing blocks." *Behaviour Research and Therapy* 21(5), 537–543. Described and re-analyzed in ref. 92 [meta — original not opened; described via ref. 92]
92. Krashen, S. (2002). "Optimal levels of writing management: A re-analysis of Boice (1983)." *Education* 122(3), 605–608. https://www.sdkrashen.com/content/articles/optimal_levels.pdf [vf — design, pages-per-day results, ideas-per-page, "least pressure sufficient" quote from Boice 1994]
93. Rose, M. (1984). *Writer's Block: The Cognitive Dimension*. Southern Illinois University Press (ERIC ED248527). https://eric.ed.gov/?id=ED248527 ; full text (ERIC PDF) opened. Includes discussion of Rose, M. (1980), "Rigid Rules, Inflexible Plans, and the Stifling of Language: A Cognitivist Analysis of Writer's Block," *College Composition and Communication* [vf — six causes of blocking; 5+5 UCLA interviews; 6 high- and 4 low-blockers in stimulated-recall study; author notes numbers too small for significance tests]
94. Sommers, N. (1980). "Revision Strategies of Student Writers and Experienced Adult Writers." *College Composition and Communication* 31(4), 378–388. https://doi.org/10.2307/356588 ; https://eric.ed.gov/?id=EJ240356 [meta — abstract/search summary: 20 student and 20 experienced writers]
95. Kellogg, R. T. (1988). "Attentional overload and writing performance: Effects of rough draft and outline strategies." *Journal of Experimental Psychology: Learning, Memory, and Cognition* 14(2), 355–365. https://doi.org/10.1037/0278-7393.14.2.355 ; https://scholarsmine.mst.edu/psysci_facwork/284/ [meta — abstract-level: written outline ↑ quality, mental outline ≈ written, rough vs polished draft no effect]
96. King, S. (2000). *On Writing: A Memoir of the Craft*. Scribner (the "2nd Draft = 1st Draft − 10%" editor note, as quoted in secondary excerpts). https://annerallen.com/2019/01/stephen-kings-10-rule/ ; https://signalvnoise.com/posts/322-excerpts-from-stephen-kings-on-writing [meta — quoted via secondary pages; book not opened]
97. Amazon KDP. "Paperback Submission Guidelines" (page count, bleed, cover formula, interior full bleed). https://kdp.amazon.com/en_US/help/topic/G201857950 ; "Set Trim Size, Bleed, and Margins": https://kdp.amazon.com/en_US/help/topic/GVBQ3CMEQW3W2VL6 [vf]
98. Amazon KDP. "Proof and Author Copies" https://kdp.amazon.com/en_US/help/topic/G7BBN68RYX5UMDZF ; "How do I order a proof or author copy?" https://kdp.amazon.com/en_US/help/topic/GVEG4YA9G2T7N6DR ; "How much do proof or author copies cost?" https://kdp.amazon.com/en_US/help/topic/G2MYNEKHT443C2H2 [vf]
99. Amazon KDP. "Schedule a Release" (five-day freeze; "KDP does not offer pre-orders for print books"; only new print books eligible; page hidden until release). https://kdp.amazon.com/en_US/help/topic/GDTMGBCWHAY35NK4 [vf]
100. Amazon KDP. "Books Titles & Editions" (typo fixes vs. new edition; >10% page-count change; previously manufactured copies may still be sold). https://kdp.amazon.com/en_US/help/topic/GW7J4WEKBVU25YEC [vf]
101. Amazon KDP. "Kindle eBook Pre-Order." https://kdp.amazon.com/en_US/help/topic/G201499380 [vf — ebook pre-orders; manuscript due ≥72 hours before release per its Timelines table (ref. 115)]
102. Amazon KDP. "What is an ISBN and Imprint?" https://kdp.amazon.com/en_US/help/topic/G201834170 [vf — free ISBN shows "Independently published"; own-ISBN imprint must match agency record]
103. Amazon KDP. "Print Options" (ink/paper/binding availability). https://kdp.amazon.com/en_US/help/topic/G201834180 [vf]
104. Amazon KDP. "Content Guidelines" (AI-generated vs. AI-assisted disclosure). https://kdp.amazon.com/en_US/help/topic/G200672390 [vf]
105. Bowker (ISBN agency for US publishers). "Buy ISBNs." https://www.myidentifiers.com/identify-protect-your-book/isbn/buy-isbn [vf via WebFetch — one ISBN per edition and format; ISBNs never expire; a "$295" price is shown without quantity in the text retrieved; block-of-10 vs. single-ISBN prices from search summaries only — unverified]
106. IngramSpark. "Frequently Asked Questions." https://www.ingramspark.com/faqs [vf — $85 owned ISBN or free non-transferable ISBN; 2–6 weeks to appear on retailer sites after distribution is enabled]
107. IngramSpark. "Setting a Sale Date for Your Book Marketing Strategy." https://www.ingramspark.com/blog/on-sale-date-for-book-marketing [vf — dates up to 365 days ahead; chains order ~6 months, independents 3–4 months before pub; printing generally begins 30 business days before on-sale and may start once distribution is enabled]
108. IngramSpark. "Understanding Book Returns with IngramSpark." https://www.ingramspark.com/blog/making-your-book-returnable [vf — return charge-backs at wholesale cost; $3 / $20 return handling for Deliver; 180-day tail]
109. IngramSpark. "Title Metadata Best Practices." https://www.ingramspark.com/hubfs/downloads/title-metadata-guide.pdf [vf — description ≥150–200 words recommended; three BISAC codes as best practice; "enter at least seven keywords and key phrases"; bio 50–150 words. A different Ingram document (Ignite guide) says "up to seven" keyphrases per a search summary, so treat the count as guidance]
110. IngramSpark. "Rate Card," effective February 1, 2026 (title set-up free; 1.875% global distribution fee; publisher-direct print service levels). https://www.ingramspark.com/hubfs/Rate%20Card_IngramSpark_2026.pdf [vf]
111. Bushell, L. (2026-01-19). "How Long Does It Take to Publish a Book?" Reedsy Blog. https://reedsy.com/blog/how-long-does-it-take-to-publish-a-book/ [vf — vendor/marketplace source: 3–8 months self-publishing after self-edit; editor 57 days, designer 66 days; formatting 0–2 months; ARCs 1–3 months; approval 3–14 days]
112. Editor World. "How Long Does Book Editing Take? Realistic Timelines." https://www.editorworld.com/article/how-long-does-book-editing-take [vf — commercial editing service: 10,000–15,000 words/day proofreading; 5,000–8,000 copy editing; proofreading on formatted manuscripts; editor booking gap]
113. Offset-printer vendor guides (commercial; lead-time claims, not independent evidence): EcoPrinting, "Book Printing in China: Complete Guide (2026)" https://ecobookprinting.com/book-printing-in-china-complete-guide-2026-ecoprinting/ ; QinPrinting, "Book Printing in China" https://www.qinprinting.com/book-printing-china/ [vf]
114. IngramSpark. "Understanding Availability." https://www.ingramspark.com/blog/ingramspark-title-availability [vf — POD titles "virtually in stock"; Amazon in-stock request only after 30 days in distribution]
115. Amazon KDP. "Timelines" (detail-page, update and Look Inside timelines for paperbacks and eBooks). https://kdp.amazon.com/en_US/help/topic/G202173620 [vf — paperback manuscript update: up to 72 hours; new detail page up to 72 hours (Amazon.com); Look Inside 9–10 business days; title/subtitle/author edits locked after 72 hours]
116. Authors Guild. "AI Best Practices for Authors." https://authorsguild.org/resource/ai-best-practices-for-authors/ [meta — search summary: disclose AI-generated text to agent/publisher up front; page not opened]

import { Page, Section, Text, Callout, Table, Metrics, Grid, Bars, Columns, BulletList, Steps, LinkCards, TableOfContents, CodeBlock, Quote } from "grok/canvas";

const marketRows: string[][] = [
  ["US homeschool students, K-12, 2024-25", "3.408 million (range 3.067-3.749 million), 6.262% of school-age population", "NHERI, Feb 27, 2026", "Modeled estimate from 23 state counts plus Census Pulse, with an assumed undercount. NHERI puts spring 2019 at 2.5 million."],
  ["Homeschooled share of K-12 students, 2022-23", "3.4% (2.8% in 2018-19); another 1.8% were in full-time virtual school and not called homeschoolers", "NCES National Household Education Surveys, 2023 (via Pew, Feb 20, 2025)", "Government survey, the lowest of the estimates. NCES repeats it about every four years."],
  ["Households with school-age kids that homeschool, 2023-24", "6.2% (6.1% in 2022-23); weekly readings ranged 5.4% to 7.2%", "Census Household Pulse Survey, analyzed by Johns Hopkins", "Share of households, not students. The question wording changed in 2021, and the survey is online and voluntary."],
  ["Registered counts in 23 reporting states", "440,000 (2018-19) to 666,000 (2025-26), up 51%", "Informed Choice summary of Johns Hopkins data, Oct 20, 2026", "A secondary summary. State counts are minimums; only 30 states, including DC, report at all."],
  ["Earlier independent estimate, 2022-23", "1.9 to 2.7 million children; enrollment 45% above 2017-18", "Washington Post, Oct 31, 2023", "Older, and based on district-level data and a poll."],
  ["Households (families)", "Not published directly. HSLDA's 2024 sample averaged about 2 homeschooled children per household, so roughly 1.7 million households", "My arithmetic: 3.408 million divided by 2", "Rough only. Roughly 44% of homeschool households also have a child in another school type."],
  ["Global homeschool population", "No reliable government or academic count found", "Not available", "Only market-research firms publish global dollar figures (see spend table)."],
];

const spendRows: string[][] = [
  ["Annual cost per homeschooled child, all-in", "$1,295 per elementary student; $1,636 per middle or high school student (the two are combined in the source)", "HSLDA survey of 4,000+ families, summer 2024 (published Jan 1, 2025)", "Includes curriculum, supplies, co-op fees, online classes, transportation, lessons, sports, tutoring. No curriculum-only split found."],
  ["Illustrative total family outlay", "About $4.9 billion a year", "My arithmetic: 60/40 elementary/secondary mix gives about $1,431 per child, times 3.408 million", "All categories, not curriculum or books. Treat as order of magnitude."],
  ["Curriculum and learning-tool spend per child", "Under $250 a year for 50% of pre-K to grade 2 families, 37% in grades 3-5, 32% in grades 6-8, 28% in grades 9-12. 62% spent under $1,000 a year on all homeschooling", "2018 Report on the American Homeschool Market (survey run Jan-Feb 2017)", "Dated, and an opt-in survey shared through Facebook and blogs, so it likely over-represents engaged online parents."],
  ["Homeschool curriculum market, global", "$2.64 billion (2025) per WiseGuy Reports; $3.7 billion (2024) per Dataintelo", "Market-research firms, 2025-26", "The two disagree by about 40% and methods are not transparent. Use as a range, not a fact."],
  ["Broader homeschooling market, global", "$4.8 billion (2025) per Dataintelo; $3.82 billion (2025) per Market Research Intellect", "Market-research firms, 2026", "Includes platforms and services as well as curriculum."],
  ["US children's and young-adult nonfiction publishing", "About $1.0 billion revenue in 2025, up 0.3%; total US publishing $33.4 billion", "AAP StatShot annual report, calendar 2025", "Context for the parent book market, not a homeschool figure."],
  ["Juvenile nonfiction print sales", "Up 3.6% in 2025", "Circana BookScan via Publishers Weekly, 2026", "Growth rate only; I could not retrieve the unit total."],
  ["Public funding that homeschoolers can spend", "21 ESA programs in 18 states, about 488,736 recipients; Texas funded about 73,000 accounts on July 1, 2026, with $2,000 per homeschool student; Arizona counted 99,709 awards in Q4 of 2025-26", "EdChoice (updated May 2025); Texas Comptroller, Jun 30, 2026; ESA Growth Partners citing Arizona DOE, Nov 2026", "Rules differ by state, and some states exclude homeschoolers or stop counting ESA users as homeschoolers."],
];

const buyerRows: string[][] = [
  ["School environment concerns (safety, drugs, peer pressure)", "83%", "NCES 2023, via Pew (Feb 2025)"],
  ["Moral instruction", "75%", "NCES 2023, via Pew (Feb 2025)"],
  ["Dissatisfaction with academics elsewhere", "72%", "NCES 2023, via Pew (Feb 2025)"],
  ["Emphasize family life together", "72%", "NCES 2023, via Pew (Feb 2025)"],
  ["Religious instruction", "53% (NCES 2023); 34% in the 2023 Washington Post-Schar poll, down from 56% in 2019", "Pew; Washington Post poll via secondary coverage"],
  ["Nontraditional approach", "50%", "NCES 2023, via Pew (Feb 2025)"],
  ["Child has special needs the school cannot meet", "21%", "NCES 2023, via Pew (Feb 2025)"],
];

const platformRows: string[][] = [
  ["Facebook (groups, pages)", "Pew 2025: 71% of US adults use it and 80% of ages 30-49; 58% of 30-49s visit daily. Homeschool-specific data is dated: in the 2017 survey 85% used it daily and 49% got homeschool ideas there, but that survey was itself distributed on Facebook.", "Core channel for trust and word of mouth. Group rules limit direct promotion, and AI-related posts draw pushback (see AI section).", "High for reach, medium for homeschool-specific stats"],
  ["YouTube", "Pew 2025: 84% of adults. Homeschool creators in Modash's Nov 2026 list run from about 10,000 to 560,000 subscribers; curriculum-focused ones include Gather 'Round Family (45,500) and Ashley M. Buffa (39,000).", "Page-flip and flip-through videos show the margin notes better than a listing can.", "Medium"],
  ["Pinterest", "Pinterest reports 661 million monthly users (Q2 2025), 70% women, with 96% of top searches unbranded. In the 2017 survey 55% used it daily to weekly, and the 2022 Old Schoolhouse survey lists it among curriculum information sources.", "Planning and search tool. Good for evergreen pins on reading lists and novel units.", "Medium (platform data) and low (homeschool data is dated)"],
  ["Instagram", "Pew 2025: 50% of adults, 55% of women. Wild + Free, a prominent community, shows about 81,000 followers.", "Visual proof of pages and creator partnerships.", "Medium"],
  ["TikTok", "Pew 2025: 37% of adults; skews younger and less educated than Reddit. Creators such as Heavenly Homeschool show about 192,000 followers.", "Awareness and discovery; weaker at converting a considered purchase.", "Low to medium"],
  ["Reddit (r/homeschool)", "About 241,000 members as of Dec 3, 2026, per a subreddit tracker. Pew 2025: 26% of adults use Reddit.", "Research and advice. Hostile to overt promotion.", "Medium for size, low for sales"],
  ["Forums, blogs, newsletters, podcasts", "The Well-Trained Mind forum is a major classical hub. The Old Schoolhouse's Homeschool Minute newsletter reaches 50,000+ recipients per its 2026 rate card. Music in Our Homeschool lists 13,100 newsletter subscribers.", "Reviewers and bloggers act as trusted curators.", "Medium"],
  ["Local support groups, co-ops, conventions", "In the 2017 survey 54% belonged to a local support group and 29% had attended at least one convention; curriculum shopping was the main reason people attend.", "Hands-on sampling and in-person trust; co-op class sets.", "Medium (dated)"],
];

const segmentRows: string[][] = [
  ["Faith-based (Protestant, Catholic)", "Christianbook, Teach Them Diligently and Great Homeschool Conventions, Old Schoolhouse, Cathy Duffy (separate Catholic section)", "70% preferred Christian content in the 2017 survey, but religious instruction as a reason fell to 34% in the 2023 Post poll", "Strong fit if the notes state a clear worldview. Progeny Press and Memoria Press guides are explicitly faith-oriented."],
  ["Secular and inclusive", "SEA Homeschoolers (reported 150,000+ Facebook members; I could not open the source page), Reddit, secular lists at Cathy Duffy", "Post-pandemic newcomers split roughly evenly between Democrats and Republicans (Post, 2023); newer families were less likely to cite religion", "Under-served: Lightning Lit states that its British Lit courses are written from a secular perspective, so the field is not empty. Position notes as scholarship, not doctrine."],
  ["Classical", "Well-Trained Mind forum, Memoria Press (a comparable seller), classical index at Cathy Duffy", "Literature guides and primary-source reading are core practice", "Likely the best fit for annotated texts."],
  ["Charlotte Mason", "Wild + Free on Instagram, Charlotte Mason Facebook groups (one directory lists 13,401 members)", "Living books and narration; wary of heavy worksheets", "Fit depends on keeping the guide and questions optional."],
  ["Eclectic and unschooling", "Facebook groups, Reddit, local co-ops", "88% called themselves DIY eclectic, and only 17% bought boxed programs (2017)", "Sell as a single-title supplement, not a program."],
  ["Special needs", "Targeted groups and conventions", "21% cite special needs (NCES 2023); 85% of special-needs families ranked ease of use as most important (2017)", "Clear layout and open-and-go notes matter more here."],
];

const compRows: string[][] = [
  ["Progeny Press study guide, Jane Eyre or Pride and Prejudice (print)", "Workbook, 78 pages plus answer key, grades 9-12, one-quarter credit, about 13 weeks; Christian worldview. Novel not included.", "$27.99 print; $19.99 to $24.99 for PDF study guides", "Progeny Press store, Dec 2026"],
  ["Memoria Press Jane Eyre Set", "The novel plus student guide (vocabulary, reading notes, comprehension questions) plus teacher guide with answers and tests. Classical, Christian.", "$39.85 for the set; guides are $13.95 each", "Memoria Press, Dec 2026"],
  ["Memoria Press guides at Christianbook", "Older guides at heavy discounts, for example a student guide at $5.70 against a $13.95 retail price", "About $3.42 to $17.74 depending on title", "Christianbook, Dec 2026 (sale prices)"],
  ["Lightning Literature, British Lit Early-Mid 19th Century (grade 11)", "Student workbook plus teacher guide; secular perspective; covers novels such as Pride and Prejudice, Jane Eyre, Frankenstein, and Ivanhoe", "Workbook $39.95; teacher guide $6.55 (list $9.95); PDF set $34.67; pack with books $65.66", "Hewitt Learning, Dec 2026"],
  ["Lightning Literature, elementary levels", "Year-long, 36-week programs with workbook and teacher guide", "Workbooks $49.95 to $54.95; teacher guides $39.95; Grade 4 print set $90.15, with books $195.31", "Hewitt Learning, Dec 2026"],
  ["BookShark Language Arts and Literature packages", "Books plus instructor materials for a full year; discounted prices shown", "Level J $204.13; Level I $250.96; Modern Literature $318.39; World Historical $338.27", "BookShark, Dec 2026"],
  ["BookShark and Sonlight all-in-one packages", "Full-year history, literature, and more", "BookShark Reading with History $410 to $584; Sonlight all-subjects about $898 to $1,185 after 20% off", "BookShark and Sonlight, Dec 2026"],
  ["Norton Critical Edition, Pride and Prejudice (4th ed.)", "Annotated text plus essays and biography; college-level apparatus", "$25 list; $16.34 to $28.88 at retailers; used from $9.87", "Retailer listings, Oct-Dec 2026"],
  ["Ignatius Critical Editions and Roman Roads Classics", "Annotated or introduced classics with a Christian lens", "Ignatius $7.95 to $14.95; Roman Roads $12.99 to $34.95, typically $17.95 to $28.95", "Publisher sites via search results, Dec 2026"],
  ["LitCharts A+ and SparkNotes Plus", "Web study guides and quizzes. LitCharts markets itself as 'written by humans' while offering AI-generated quiz questions.", "LitCharts $71.40 a year ($10.95 monthly); SparkNotes Plus $29.99 a year ($5.99 monthly), 25% off for groups of 2 to 49", "LitCharts and SparkNotes, 2024-26"],
  ["Kindle X-Ray and Google Play Books Book insights", "Free built-in reference and Gemini-based reading companions; Google's now covers over a million English ebooks, including classics", "Free for X-Ray; Google has not published a separate price in the post I read", "Amazon and Google, 2026"],
];

const tierRows: string[][] = [
  ["Free sampler", "Chapter 1 or an opening excerpt with all note categories visible, plus a one-page demo per category", "Free, for an email address", "Lead magnet; matches how Memoria and Hewitt use samples"],
  ["Annotated Edition", "Novel plus 400+ sidenotes", "Print $24.99 to $29.99; PDF $14.99 to $19.99", "Norton Critical $25 list; Roman Roads typically $17.95 to $28.95; Progeny PDF $19.99 to $24.99"],
  ["Complete Literature Set", "Annotated Edition plus study guide plus discussion and comprehension questions, with a separate teacher key", "Print set $54.99 to $69.99; PDF set $34.99 to $44.99", "Memoria Jane Eyre set $39.85 with a plain novel; Lightning Lit pack $65.66; Progeny guide $27.99 plus a novel"],
  ["Co-op class set", "Five or more student copies, free teacher key, optional printable handouts", "20% to 30% off per student", "SparkNotes group pricing is 25% off for 2 to 49 seats; LitCharts offers 20% for groups of five or more"],
  ["Literature Year bundle", "Four to six titles as a full year of literature", "$149 to $229, below the sum of the sets", "BookShark language arts and literature packages run $204 to $338 and include broader skills"],
  ["Web access (only if a web app is built)", "Search, note-category filters, and class accounts", "$39 to $59 a year per family", "SparkNotes Plus $29.99 a year; LitCharts A+ $71.40 a year; free AI readers compete"],
];

const aiRows: string[][] = [
  ["Homeschool educators using ChatGPT", "44% of 253 homeschool educators said they use it, against 34% of 192 classroom teachers. Top worries: dependence on technology, weaker critical thinking, less human interaction.", "Age of Learning online survey, reported by Deseret News, Sep 1, 2023", "Weak: vendor-commissioned, small, methods not disclosed, and old"],
  ["Parent concern about AI accuracy", "A 2026 Common Sense Media survey reports 78% of parents are concerned that AI gives children inaccurate information.", "Common Sense Media, AI Attitudes Report, Mar 2026 (from a search result; I did not open the report)", "Medium: general parents, not homeschoolers"],
  ["Teacher sentiment", "6% of public K-12 teachers said AI tools do more good than harm; 25% said more harm than good.", "Pew Research Center, fall 2023 survey, published May 2024", "Medium: classroom teachers, not homeschoolers, and dated"],
  ["Forum sentiment on AI curriculum", "A July 30, 2026 r/homeschool post complained about AI-generated curriculum flooding social media and drew skeptical replies; commenters said most homeschoolers still use established curricula and are 'more selective' about AI. One parent used AI for cost reasons and said they felt bad about it.", "r/homeschool thread 'Constant AI usage', Jul 30, 2026", "Anecdotal: a handful of comments"],
  ["Backlash when AI use was not disclosed", "A student reported that Time4Learning's new Cinema Series appeared to use AI-generated questions and AI grading, with an occasional error, and that the company had not disclosed it. Parents' complaints about shallow content and grading continued into 2026. The company said designers built the courses and AI was used for feedback and assessment.", "r/homeschool threads, about a year old, and search summary of later threads", "Anecdotal, but it names the trust failure: undisclosed AI"],
  ["Marketplace crackdown on AI content", "TPT bans resources that are entirely or substantially AI-generated, and AI-generated text with little or no editing; it plans to require AI disclosure. Chalkbeat found errors in AI-made resources, including a worksheet missing a letter.", "TPT help center, updated Nov 18, 2026; Chalkbeat, Oct 15, 2026", "Strong for TPT's policy; shows buyers' tolerance for errors is low"],
  ["Parents also use AI for books", "A North Carolina co-op parent uses ChatGPT to write opening questions for monthly book discussions.", "LA School Report (The 74), Jul 8, 2024", "Anecdotal; shows demand for discussion prompts"],
  ["Adoption claims I could not verify", "Figures such as nearly 30% of homeschool households using AI (attributed to NHERI) and about 40% weekly (attributed to Tyton Partners) appear on aggregator sites. I could not trace either to a primary source.", "theeducationecho.com and arizonachristianhomeschools.com, 2026", "Unverified: do not cite"],
  ["Direct evidence on your exact product", "I found no survey of homeschool parents about buying AI-annotated literature.", "Not available", "Gap"],
];

const aiMessageRows: string[][] = [
  ["Say it plainly and early", "Disclose, on the listing and the first page, that the notes are drafted by language models inside your editorial system and checked by you before publication. Use the same description on every platform: KDP's form will likely still require ticking AI-generated, so never write 'not AI' anywhere. KDP requires disclosure, TPT will, and the Time4Learning episode shows what undisclosed use costs."],
  ["Show the human process", "Name the editor or reviewers and describe the review steps. Only state a process you actually run, and keep records you could show."],
  ["Prove accuracy", "Publish a short audit result for one flagship title: how many notes were checked, how many were corrected. Add a public errata page and a correction promise."],
  ["Separate text from notes", "The novel text stays untouched. Label each note category, and mark which are factual (dates, definitions) and which are interpretive."],
  ["State your values stance", "Say whether the notes are faith-neutral, faith-informed, or switchable by category. Parents research publisher values (47% in the 2017 survey), and the competitors take clear stances."],
  ["Lead with outcome, not technology", "Talk about reading with confidence, fewer glossary look-ups, and open-and-go discussion, and let the sample pages carry the proof."],
  ["Be concrete about the AI role", "Describe what the AI did and what you did, in one sentence. In lab tests, adding only 'reviewed by the human' did not restore trust, while a narrower, accurately described AI role did (see the next section)."],
  ["Avoid 'no AI' or 'handwritten' claims", "They would be untrue, and LitCharts shows a competitor can claim 'written by humans' while still adding AI features."],
];

const formatRows: string[][] = [
  ["Print paperback", "Best for the 61% who preferred print in the 2017 survey, and for page-spread video. Needs a wide outside margin, small ragged note text, and each note's first line aligned to its cue. For 400 notes, designers describe a single continuous margin story in InDesign, which prevents overlap but needs manual alignment after any text change. KDP pays 60% of list at $9.99 or more, minus printing cost; I could not find a cost for a 400+ page book with wide margins, so run KDP's calculator.", "Core product; highest cost and layout effort"],
  ["PDF (print-at-home)", "Fixed layout keeps margins exact, works for co-ops and ESA marketplaces, and is cheap to deliver. Buyers who prefer print may print it, but 400+ notes make a long print job.", "Good for bundles and class sets"],
  ["Reflowable ebook (EPUB or Kindle)", "My judgment: margin notes do not survive small screens and reflow, so notes become tap-to-open or end-of-chapter. That weakens the main selling point, and Kindle X-Ray and Google Play Books already offer free companions.", "Lowest priority"],
  ["Web app", "Lets readers filter by note category, search, and use class accounts; fits a subscription. It is the format most exposed to free AI readers, so build it only after print and PDF show demand.", "Later, if demand is proven"],
];

const channelFitRows: string[][] = [
  ["Amazon KDP (print)", "AI-generated text must be disclosed, even after substantial editing; AI-assisted work need not be. Public-domain titles are accepted, but KDP rejects undifferentiated copies of titles that are free in its store, so the original notes are the differentiator. Pays 60% of list at $9.99 or more, minus printing.", "Use for print, with disclosure"],
  ["Own Shopify store", "No AI restriction found. Basic plan is $39 a month ($29 billed annually); Shopify Payments charges 2.9% plus $0.30 per online sale; the Digital Downloads app is free. Best place for PDFs, bundles, co-op licenses, and the email list.", "Home base"],
  ["Teachers Pay Teachers", "Bans entirely or substantially AI-generated resources and AI text with little editing; the Exclusive tier also requires TPT-only digital sales. A product built on LLM notes is a poor fit, even though AI-assisted work is allowed.", "Avoid for the notes product"],
  ["Etsy", "A secondary summary of Etsy's seller handbook says AI-generated functional instructions, including instructional e-books, are prohibited, and other AI items must be disclosed. Etsy's page timed out when I tried to open it, so verify before listing anything.", "Avoid until verified"],
  ["ESA marketplaces", "Texas reviews each offering before listing, charges no listing fees, and families can spend only through the marketplace. Arizona's curriculum vendor category covers books and textbooks. I found no AI-content rule in either program, so ask staff directly.", "Pursue after samples and an accuracy audit"],
  ["Catalogs and review sites", "Rainbow Resource, Homeschool Buyers Club, and Cathy Duffy did not publish AI policies that I found. Expect the question and answer it first. Christianbook takes no unsolicited proposals.", "Pitch with a transparent AI statement"],
];

const hookRows: string[][] = [
  ["Sample chapter with every note category", "Gate a full first chapter behind an email sign-up and show all categories, so the list and the proof grow together."],
  ["One-page demo per note category", "A single page per category (your dozen) works as a pin, a post, and a review-site attachment."],
  ["Short-form video of a page spread", "Page-flip and pen-in-hand clips on YouTube Shorts, Instagram Reels, and TikTok. Homeschool creators show wide ranges: Heavenly Homeschool averages about 162,000 views a video, and Tionna M.Ed about 7,500 (Modash and TokRanks, Nov 2026)."],
  ["Same page, with and without notes", "A before-and-after against a plain public-domain text makes the value visible in seconds."],
  ["Read-along challenge", "A 4 to 6 week email and community series reading one novel together, with a weekly note of the day and a discussion question."],
  ["Co-op class sets", "54% of 2017 respondents belonged to a local support group, and about 30% to 36% were in a cottage school or co-op. Offer group pricing and a free teacher key."],
  ["Convention workshop", "Great Homeschool Conventions exhibitors speak at no extra charge; a talk on teaching a classic novel with margin notes doubles as a demo. Speaking sessions are due in November."],
  ["Review-site pitch", "Cathy Duffy has a Novel and Play Study Guides section and takes free review copies from publishers; pitch the complete set with the AI statement attached."],
];

const tacticRows: string[][] = [
  ["Great Homeschool Conventions", "Inline booth $800 to $850; two-booth endcap $2,000; full payment due Jan 6, 2027; speaking is free for exhibitors. All five 2027 events show SOLD OUT on the exhibitor page.", "High", "High", "Dates: SC Mar 11-13, MO Mar 18-20, OH Apr 1-3, CA Jun 17-19, TX Jul 8-10, 2027. Apply to the waitlist or for 2028, and attend as a visitor to scout."],
  ["Teach Them Diligently", "Booths $900 to $2,750 (2027 listing); Fort Worth Apr 22-24, Pigeon Forge May 6-8, Branson May 13-15", "High", "High for faith-based", "Pigeon Forge is billed as 10,000+ attendees by a speaker's event page. Strong faith skew, so lead with your values stance."],
  ["Rainbow Resource Center", "Mail a finished sample marked SAMPLE; if accepted they ask for dealer terms and shipping rates. Product inquiries: marketing@rainbowresource.com", "Low", "Medium to high", "A major homeschool catalog and website; wholesale margin applies."],
  ["Cathy Duffy Reviews", "Contact her through the site. Publishers never pay and supply free copies. She mainly reviews core curricula, though the site has a Novel and Play Study Guides section", "Low", "High if reviewed", "Trusted review site. Pitch the complete set and disclose AI use."],
  ["Homeschool Buyers Club (formerly Co-op)", "Currently a 2-3 month waitlist for vetting. The Club says it serves 380,000+ families and lists products at 10% to 86% off; publishers pay by flat fee, commission, or wholesale terms", "Medium", "Medium to high", "Email the partner team early. Expect to discount."],
  ["Christianbook", "Does not accept unsolicited product proposals; contact customer service. Its affiliate program is not accepting publishers or vendors", "Medium", "High if listed", "Hard to enter. Build proof first, then ask."],
  ["The Old Schoolhouse paid options", "2026 rate card: written Product Evaluation $450; influencer product promotion $550 to $1,170; Facebook ad $320; dedicated email to 50,000+ homes $2,500. The older Review Crew sheet lists $750 for up to 100 bloggers, but it also mentions Google+, so confirm current terms", "Low", "Medium", "Paid placements; check disclosure rules and ask for past results."],
  ["Homeschool influencers and bloggers", "No set price. Send free copies to a small list of creators in your segment; paid posts vary by creator", "Medium", "Medium to high", "FTC disclosure is required for gifted and paid posts. Give creators the AI statement and audit up front."],
  ["Amazon KDP", "Paperback on Amazon.com pays 60% of list price at $9.99 or more, minus printing; an example 110-page book costs $2.30 to print. AI-generated text must be disclosed", "Low", "Medium", "Discovery by search and reviews. Reviews are the asset."],
  ["Own Shopify store", "$39 a month, or $29 billed annually, plus 2.9% and $0.30 per online sale through Shopify Payments", "Medium", "High", "Owns the customer list; sells PDFs, bundles, and class licenses."],
  ["Etsy", "$0.20 per listing plus 6.5% of the order total; the AI-content rule above may block the notes product", "Low", "Low", "Verify policy first; consider only for non-AI extras such as bookmarks."],
  ["Teachers Pay Teachers", "Basic seller: $29 once, keeps 55% plus $0.30 per resource. Exclusive: $59.95 a year, 77.5% payout (80% through Dec 31, 2026), digital resources TPT-only. AI policy bans substantially AI-generated resources", "Low", "Low, with account risk", "Not recommended for LLM-note products."],
  ["ESA and state marketplaces", "Texas: vendor applications are rolling, no listing fees, each offering reviewed, $2,000 per homeschool student. Arizona: register with the Department of Education, then ClassWallet. Florida: MyScholarShop list is closed and expected to reopen in early 2027", "Medium", "High in ESA states", "Families can only spend ESA funds through the approved marketplace, so listing is the sales channel."],
  ["Pinterest SEO and ads", "Free to post. The Old Schoolhouse sells Pinterest ads at $75 each, $150 for a carousel, which is a benchmark for paid reach", "Low", "Medium, slow", "Pin by novel title, grade, and topic."],
  ["Facebook and Instagram ads", "Homeschooling is not a Special Ad Category, but Meta consolidated interest targeting in 2025-26. I could not confirm a homeschooling interest still exists, so check Ads Manager", "Medium", "Medium", "Retarget visitors and sample downloaders; use lookalikes from your email list."],
  ["Email list and free samples", "Offer a free chapter or annotated sample pack in exchange for an email address", "Low", "High", "Owned channel that also works at every convention and in every group."],
  ["Facebook groups and co-ops", "Free. Read each group's rules, ask admins, disclose that you are the seller and that the notes are AI-generated, and answer questions before mentioning your book. Some groups sell paid promotion", "Low", "Medium", "Slow and trust-based. Offer co-op or group discounts."],
];

const expectationRows: string[][] = [
  ["Top purchase factors", "Ease of use, the child's enjoyment, and cost were the top three; special needs, digital format, and resale value ranked lowest", "2018 Report survey, early 2017"],
  ["Open-and-go", "Only 17% bought boxed programs; 88% called themselves DIY eclectic", "2018 Report survey, early 2017"],
  ["Print versus digital", "61% preferred print; 62% relied on physical documents to manage homeschooling; 91% had broadband", "2018 Report survey, early 2017"],
  ["Publisher values", "47% researched the publisher's history or values before buying; 68% were less likely to buy anything pitched as Common Core aligned", "2018 Report survey, early 2017"],
  ["Used versus new", "41% buy a mix of new and used materials, so resale and reusability matter; a printed, annotated novel may be reused across siblings", "2018 Report survey, early 2017"],
  ["Shipping", "50% expected to pay under $10 in shipping", "2018 Report survey, early 2017"],
  ["Reviews, samples, video", "The Old Schoolhouse's 2022 survey measured the importance of reviews and product videos, but the results are in a paid report I could not read", "2022 Homeschool Market Survey (paywalled)"],
];

const timingRows: string[][] = [
  ["Late winter to spring (Feb-Apr)", "Planning for next year begins; first conventions (SC, MO, OH, TTD Fort Worth)", "Forum threads on the Well-Trained Mind show many families buying in February-April (community anecdote, not a survey)"],
  ["Summer (Jun-Aug)", "Main buying window; CA and TX conventions", "54% bought curriculum in June-August (2017 survey)"],
  ["Tax-refund season and back-to-school", "Secondary spikes", "Homeschool Business Quest, a trade blog, reports this; no survey figure found"],
  ["ESA funding dates", "Texas homeschool awards landed in full on July 1, 2026", "Texas Comptroller, Jun 30, 2026"],
];

const rankRows: string[][] = [
  ["1", "Email list with a free annotated chapter", "Low", "High", "Days 1-30"],
  ["2", "Own Shopify store with PDF and print links", "Medium", "High", "Days 1-30"],
  ["3", "Short-form video of page spreads", "Low", "Medium to high", "Days 10-90"],
  ["4", "Cathy Duffy and Rainbow Resource pitches with AI statement", "Low", "High if accepted", "Days 20-45"],
  ["5", "Facebook and Reddit participation in 3 to 5 target groups", "Low", "Medium", "Ongoing"],
  ["6", "Read-along challenge via email", "Low", "Medium", "Days 40-70"],
  ["7", "Micro-influencer review copies (5 to 10 creators)", "Medium", "Medium to high", "Days 30-60"],
  ["8", "ESA marketplace registration (Texas first)", "Medium", "High where it applies", "Days 30-60"],
  ["9", "KDP print listing with AI disclosure", "Medium", "Medium", "Days 30-60"],
  ["10", "Homeschool Buyers Club application", "Medium", "Medium to high", "Apply by day 30"],
  ["11", "Co-op class sets", "Low", "Medium", "Days 60-90"],
  ["12", "Convention booth or workshop (waitlist for 2027, plan 2028)", "High", "High", "Decide by day 90"],
  ["13", "Paid ads to retarget", "Medium", "Medium", "After day 60"],
  ["14", "Teachers Pay Teachers and Etsy for the notes product", "Low", "Low, with policy risk", "Skip for now"],
];

const platformUse = [
  { label: "YouTube", value: 84, display: "84%" },
  { label: "Facebook", value: 71, display: "71%" },
  { label: "Instagram", value: 50, display: "50%" },
  { label: "TikTok", value: 37, display: "37%" },
  { label: "Reddit", value: 26, display: "26%" },
];

const links = [
  { title: "How many homeschool students are there in the United States, 2024-2025", site: "NHERI", date: "Feb 27, 2026", href: "https://nheri.org/how-many-homeschool-students-are-there-in-the-united-states/" },
  { title: "Homeschool Growth: 2025-2026", site: "Johns Hopkins Institute for Education Policy", date: "Sep 2026", href: "https://education.jhu.edu/edpolicy/policy-research-initiatives/homeschool-hub/homeschool-growth-2025-2026/" },
  { title: "Homeschool Growth: 2024-2025", site: "Johns Hopkins Institute for Education Policy", date: "Nov 2025", href: "https://education.jhu.edu/edpolicy/policy-research-initiatives/homeschool-hub/homeschool-growth-2024-2025/" },
  { title: "Household Pulse Survey and homeschooling", site: "Johns Hopkins Institute for Education Policy", href: "https://education.jhu.edu/edpolicy/policy-research-initiatives/homeschool-hub/household-pulse-survey/" },
  { title: "Homeschooling enrollment growth persists, but at a reduced pace", site: "Informed Choice", date: "Oct 20, 2026", href: "https://informedchoice1996.substack.com/p/homeschooling-enrollment-growth-persists" },
  { title: "A look at homeschooling in the U.S.", site: "Pew Research Center", date: "Feb 20, 2025", href: "https://www.pewresearch.org/short-reads/2025/02/20/a-look-at-homeschooling-in-the-us/" },
  { title: "Parent and Family Involvement in Education: 2023", site: "NCES", href: "https://nces.ed.gov/pubs2024/2024113.pdf" },
  { title: "The Post examined home schooling's surge in the U.S.", site: "Washington Post", date: "Oct 31, 2023", href: "https://www.washingtonpost.com/education/2023/10/31/takeaways-homeschooling-enrollment-poll/" },
  { title: "Home schooling today is less religious and more diverse, poll finds", site: "Washington Post", date: "Sep 26, 2023", href: "https://www.washingtonpost.com/education/2023/09/26/home-schooling-vs-public-school-poll/" },
  { title: "The Costs of Homeschooling Today", site: "HSLDA", date: "Jan 1, 2025", href: "https://hslda.org/post/the-costs-of-homeschooling-today" },
  { title: "2018 Report on the American Homeschool Market, executive summary", site: "Homeschool dot Marketing", date: "Survey run early 2017", href: "https://ihomeschoolnetwork.com/wp-content/uploads/2024/12/Executive-Summary-21018-American-Homeschool-Market.pdf" },
  { title: "2022 Homeschool Market Survey Report overview", site: "The Old Schoolhouse", date: "2022", href: "https://tosmediakit.com/wp-content/uploads/2023/04/FIN-TOS-2022-Homeschool-Market-Survey-Report-overview-brochure_compressed.pdf" },
  { title: "Americans' Social Media Use 2025", site: "Pew Research Center", date: "Nov 20, 2025", href: "https://www.pewresearch.org/internet/2025/11/20/americans-social-media-use-2025/" },
  { title: "Pinterest audience", site: "Pinterest Business", href: "https://business.pinterest.com/audience/" },
  { title: "Homeschool curriculum market report", site: "WiseGuy Reports", href: "https://www.wiseguyreports.com/reports/homeschool-curriculum-market" },
  { title: "Global homeschooling market", site: "Dataintelo", date: "Mar 2026", href: "https://dataintelo.com/report/global-homeschooling-market" },
  { title: "AAP StatShot annual report, calendar 2025", site: "Association of American Publishers", href: "https://publishers.org/news/aap-statshot-annual-report-publishing-revenues-totaled-33-4-billion-for-calendar-year-2025/" },
  { title: "School choice fast facts", site: "EdChoice", href: "https://www.edchoice.org/school-choice/fast-facts/" },
  { title: "Nearly 73,000 Texas Education Freedom Accounts to receive initial funding July 1", site: "Texas Comptroller", date: "Jun 30, 2026", href: "https://comptroller.texas.gov/about/media-center/news/20260630-nearly-73000-texas-education-freedom-accounts-to-receive-initial-funding-july-1-1782833580152" },
  { title: "How to become an approved Arizona ESA vendor", site: "ESA Growth Partners", date: "Nov 2026", href: "https://www.esagrowthpartners.com/blog/arizona-esa-vendor" },
  { title: "Exhibitors Hub", site: "Great Homeschool Conventions", href: "https://greathomeschoolconventions.com/exhibitors-hub/" },
  { title: "2027 exhibitor booths", site: "Teach Them Diligently", href: "https://teachthemdiligently.net/product/2027-exhibitor-booths/" },
  { title: "Partner with Homeschool Buyers Club", site: "Homeschool Buyers Club", href: "https://homeschoolbuyersclub.com/pages/partner-support" },
  { title: "Submit products for review", site: "Cathy Duffy Reviews", href: "https://cathyduffyreviews.com/?catid=142&id=1467%3Asubmit-products-for-review&view=article" },
  { title: "Policy FAQs (product selection)", site: "Rainbow Resource Center", href: "https://www.rainbowresource.com/policy-faqs" },
  { title: "Affiliate program FAQ", site: "Christianbook", href: "https://www.christianbook.com/page/affiliate-program/affiliate-faq" },
  { title: "2026 advertising rate card", site: "The Old Schoolhouse", date: "May 2026", href: "https://tosmediakit.com/wp-content/uploads/2026/05/TOS_Rate_Card_2026_REVISED_STAFF_CHANGES_FINAL.pdf" },
  { title: "Schoolhouse Review Crew sheet", site: "The Old Schoolhouse", date: "Undated, older", href: "https://tosmediakit.com/PDF/TOS_M_SchoolhouseReviewCrew.pdf" },
  { title: "Seller fees and payout rates", site: "Teachers Pay Teachers", date: "Oct 1, 2026", href: "https://help.teacherspayteachers.com/hc/en-us/articles/360044219891-Seller-Fees-and-Payout-Rates" },
  { title: "What is TPT's AI policy?", site: "Teachers Pay Teachers", date: "Nov 18, 2026", href: "https://help.teacherspayteachers.com/hc/en-us/articles/55755257048340-What-is-TPT-s-AI-Policy" },
  { title: "Teachers Pay Teachers to ban AI-generated classroom resources", site: "Chalkbeat", date: "Oct 15, 2026", href: "https://www.chalkbeat.org/2026/10/15/teachers-pay-teachers-to-ban-ai-generated-teaching-resources/" },
  { title: "Content guidelines, including AI content and public domain", site: "Amazon KDP", href: "https://kdp.amazon.com/en_US/help/topic/G200672390" },
  { title: "Paperback royalty", site: "Amazon KDP", href: "https://kdp.amazon.com/en_US/help/topic/G201834330" },
  { title: "What is Etsy's stance on AI creations?", site: "Etsy Seller Handbook", href: "https://www.etsy.com/seller-handbook/article/1275449912004" },
  { title: "Fees and taxes for selling on Etsy", site: "Etsy Help", href: "https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy" },
  { title: "Shopify pricing", site: "Shopify", href: "https://www.shopify.com/pricing" },
  { title: "Progeny Press, Jane Eyre study guide", site: "Progeny Press", href: "https://stores.progenypress.com/jane-eyre-study-guide/" },
  { title: "Progeny Press digital study guides", site: "Progeny Press", href: "https://stores.progenypress.com/e-guides/" },
  { title: "Jane Eyre Set", site: "Memoria Press", href: "https://www.memoriapress.com/curriculum/literature-and-poetry/ninth/jane-eyre-set/" },
  { title: "Memoria Press literature curriculum", site: "Christianbook", href: "https://www.christianbook.com/page/homeschool/classical/memoria-press/mp-literature" },
  { title: "Lightning Lit: British Lit", site: "Hewitt Learning", href: "https://hewittlearning.org/curriculum-home/lightning-lit/lightning-lit-british-lit/" },
  { title: "Lightning Lit: Grade 4", site: "Hewitt Learning", href: "https://hewittlearning.org/curriculum-home/lightning-lit/lightning-lit-grade-4/" },
  { title: "Language arts packages", site: "BookShark", href: "https://bookshark.com/curriculum-packages-on-sale/language-arts-packages-sale" },
  { title: "Reading with History packages", site: "BookShark", href: "https://bookshark.com/shop-by-subjects/reading-with-history-packages" },
  { title: "All-subjects packages", site: "Sonlight", href: "https://www.sonlight.com/collections/all-subjects-package" },
  { title: "Pride and Prejudice, Norton Critical Edition", site: "Knetbooks", href: "https://www.knetbooks.com/pride-prejudice-4th-austen-jane-favret/bk/9780393264883" },
  { title: "Ignatius Critical Editions", site: "Ignatius Press", href: "https://ignatius.com/religious-ed/series/books/ignatius-critical-editions/" },
  { title: "Roman Roads Classics", site: "Roman Roads Press", href: "https://romanroadspress.com/classics/" },
  { title: "How much is a LitCharts A+ subscription?", site: "LitCharts", date: "Aug 8, 2024", href: "https://help.litcharts.com/article/53-how-much-is-a-litcharts-a-subscription" },
  { title: "SparkNotes Plus", site: "SparkNotes", href: "https://www.sparknotes.com/plus/" },
  { title: "Book insights expands to over a million ebooks", site: "Google", date: "Sep 2, 2026", href: "https://blog.google/products-and-platforms/platforms/google-play/book-insights-ios-million-ebooks/" },
  { title: "Kindle features that make reading more fun", site: "Amazon", href: "https://www.aboutamazon.com/news/devices/fun-kindle-features" },
  { title: "What do home-school educators think about ChatGPT?", site: "Deseret News", date: "Sep 1, 2023", href: "https://www.deseret.com/2023/9/1/23770495/what-do-home-school-educators-think-about-chatgpt/" },
  { title: "Homeschoolers embrace AI, even as many educators keep it at arms' length", site: "LA School Report", date: "Jul 8, 2024", href: "https://www.laschoolreport.com/homeschoolers-embrace-ai-even-as-many-educators-keep-it-at-arms-length/" },
  { title: "Constant AI usage", site: "r/homeschool", date: "Jul 30, 2026", href: "https://www.reddit.com/r/homeschool/comments/1vaf6yu/constant_ai_usage/" },
  { title: "Time4Learning and AI usage", site: "r/homeschool", href: "https://www.reddit.com/r/homeschool/comments/1nbu38n/time4learning_and_ai_usage/" },
  { title: "A quarter of U.S. teachers say AI tools do more harm than good in K-12 education", site: "Pew Research Center", date: "May 15, 2024", href: "https://www.pewresearch.org/short-reads/2024/05/15/a-quarter-of-u-s-teachers-say-ai-tools-do-more-harm-than-good-in-k-12-education/" },
  { title: "AI Attitudes Report", site: "Common Sense Media", date: "Mar 2026", href: "https://www.commonsensemedia.org/sites/default/files/research/report/commonsensemedia_generationai.pdf" },
  { title: "Copyright and Artificial Intelligence, Part 2: Copyrightability", site: "US Copyright Office", date: "Jan 2025", href: "https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf" },
  { title: "Public Domain Day 2026", site: "Yale Library, Conversations on Copyright", date: "Jan 2026", href: "https://campuspress.yale.edu/copyrightconversations/2026/01/" },
  { title: "Marginal notes in InDesign", site: "CreativePro", href: "https://creativepro.com/marginal-notes-in-indesign/" },
  { title: "Sidenotes or footnotes or what?", site: "Edward Tufte", href: "https://www.edwardtufte.com/notebook/sidenotes-or-footnotes-or-what/" },
  { title: "Top American homeschool YouTubers", site: "Modash", date: "Nov 2026", href: "https://www.modash.io/find-influencers/youtube/united-states/homeschool" },
  { title: "r/homeschool subscriber stats", site: "Subriff", date: "Dec 3, 2026", href: "https://subriff.com/subreddit/homeschool" },
  { title: "Meta interest targeting removed: what changed in 2026", site: "AdLibrary", href: "https://adlibrary.com/posts/meta-interest-targeting-removed" },
  { title: "How to improve your chances of getting a good review", site: "Cathy Duffy", date: "2020", href: "https://cathyduffyreviews.com/images/How-to-Improve-Your-Chances-of-Getting-a-Good-Review.pdf" },
  { title: "Packet Day review", site: "Cathy Duffy Reviews", date: "Edited Oct 7, 2026", href: "https://www.cathyduffyreviews.com/homeschool-extras/creative-learning/packet-day" },
  { title: "Apologia Artificial Intelligence Statement", site: "Apologia", date: "Updated Aug 4, 2026", href: "https://www.apologia.com/ai-policy/" },
  { title: "Application (Homeschool Influencer Network)", site: "Homeschool Review Crew", href: "https://schoolhousereviewcrew.com/application/" },
  { title: "About the Crew", site: "Homeschool Review Crew", href: "https://schoolhousereviewcrew.com/who-is-the-crew/" },
  { title: "Homeschoolers wanted: receive free products", site: "The Old Schoolhouse", date: "Feb 22, 2022", href: "https://theoldschoolhouse.com/news/homeschoolers-wanted-receive-free-products-and-help-other-homeschoolers-february-22-2022/" },
  { title: "Advertise with Music in Our Homeschool", site: "Music in Our Homeschool", date: "Oct 2026", href: "https://musicinourhomeschool.com/advertise/" },
  { title: "2026 rate card", site: "Homeschool Connections", date: "Jun 2026", href: "https://homeschoolconnections.com/wp-content/uploads/2026/07/HSC-PR-2026-06-11-Rate-card.pdf" },
  { title: "Be a guest", site: "Ideal Homeschool", href: "https://idealhomeschool.com/guests/" },
  { title: "Connect with us (podcast guests)", site: "Homeschooling Down South", href: "https://www.homeschoolingdownsouth.com/connectwithus" },
  { title: "Work with the Koala Mom", site: "The Koala Mom", href: "https://thekoalamom.com/about-bonnie-way/work-with-me/" },
  { title: "Work with me", site: "The Owl Teacher", href: "https://theowlteacher.com/work-with-me/" },
  { title: "About (note about AI usage)", site: "The Chicken Nugget Mom", href: "https://thechickennuggetmom.com/about/" },
  { title: "Advertise in In My Homeschool Era", site: "In My Homeschool Era", date: "Dec 2026", href: "https://lettersfrommissjade.com/paid-promotions-in-my-homeschool-era-community/" },
  { title: "Advertising policy", site: "The Educating Parent", href: "https://homeschoolaustralia.com/The%20Educating%20Parents%20Homeschooling%20and%20Unschooling%20Group%20Advertising%20Policy.pdf" },
  { title: "Ultimate Homeschool Podcast Network media kit", site: "Ultimate Homeschool Podcast Network", href: "https://ultimateradioshow.com/media-kit/" },
  { title: "The transparency dilemma: how AI disclosure erodes trust", site: "Schilke and Reimann, Organizational Behavior and Human Decision Processes", date: "2025", href: "https://www.oliverschilke.com/fileadmin/pdf/Schilke__Reimann._The_transparency_dilemma.pdf" },
  { title: "Made with AI or edited by me? What the research says about wording an AI disclosure", site: "Deynix", date: "Oct 22, 2026", href: "https://www.deynix.com/news/ai-disclosure-wording-research" },
  { title: "Disclosing AI use can backfire, research shows", site: "University of Arizona News", href: "https://news.arizona.edu/news/disclosing-ai-use-can-backfire-research-shows" },
  { title: "16 CFR 255.5, disclosure of material connections", site: "eCFR (FTC Endorsement Guides)", date: "Jul 26, 2023", href: "https://www.ecfr.gov/on/2023-07-26/title-16/chapter-I/subchapter-B/part-255/section-255.5" },
  { title: "Disclosures 101 for social media influencers", site: "FTC", href: "https://www.govinfo.gov/content/pkg/GOVPUB-FT-PURL-gpo138649/pdf/GOVPUB-FT-PURL-gpo138649.pdf" },
  { title: "Gen AI labels", site: "Pinterest Help", href: "https://help.pinterest.com/en/article/gen-ai-labels" },
  { title: "Pinterest adds controls to let you limit the amount of AI slop in your feed", site: "TechCrunch", date: "Oct 16, 2025", href: "https://techcrunch.com/2025/10/16/pinterest-adds-controls-to-let-you-limit-the-amount-of-ai-slop-in-your-feed/" },
  { title: "BookShark vs Sonlight (2026)", site: "Edulist", date: "Oct 13, 2026", href: "https://edulist.com/compare/bookshark-vs-sonlight" },
  { title: "The political preferences of LLMs", site: "Rozado, PLOS ONE", date: "2024", href: "https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0306621" },
  { title: "More human than human: measuring ChatGPT political bias", site: "Motoki, Pinho Neto, and Rodrigues, Public Choice", date: "2024", href: "https://link.springer.com/article/10.1007/s11127-023-01097-2" },
  { title: "Whose opinions do language models reflect?", site: "Santurkar and colleagues, arXiv", date: "2023", href: "https://arxiv.org/abs/2303.17548" },
  { title: "From pretraining data to language models to downstream tasks: tracking the trails of political biases", site: "Feng and colleagues, ACL", date: "2023", href: "https://aclanthology.org/2023.acl-long.656/" },
  { title: "Measuring perceived slant in large language models through user evaluations", site: "Westwood, Grimmer, and Hall", date: "May 8, 2025", href: "https://modelslant.com/paper.pdf" },
  { title: "Study finds perceived political bias in popular AI models", site: "Stanford Report", date: "May 2025", href: "https://news.stanford.edu/stories/2025/05/ai-models-llms-chatgpt-claude-gemini-partisan-bias-research-study" },
  { title: "Political compass or spinning arrow?", site: "Rottger and colleagues, ACL", date: "2024", href: "https://aclanthology.org/2024.acl-long.816/" },
  { title: "Defining and evaluating political bias in LLMs", site: "OpenAI", date: "Oct 9, 2025", href: "https://openai.com/index/defining-and-evaluating-political-bias-in-llms/" },
  { title: "Measuring political bias in Claude", site: "Anthropic", date: "Nov 13, 2025", href: "https://www.anthropic.com/research/political-even-handedness" },
  { title: "On the use and limitations of large language models in historical scholarship", site: "Meding and Daugs, Transcript Verlag", date: "2026", href: "https://www.transcript-open.de/pdf_chapter/9783839447529/9783839447529-071/9783839447529-071.pdf" },
  { title: "Gemini image generation got it wrong. We'll do better.", site: "Google", date: "Feb 23, 2024", href: "https://blog.google/products-and-platforms/products/gemini/gemini-image-generation-issue/" },
  { title: "You shouldn't have asked: a pragmatics-inspired taxonomy for evaluating LLM refusals", site: "Li and colleagues, arXiv", date: "2026", href: "https://arxiv.org/abs/2608.30856" },
  { title: "Why Liberalism Failed", site: "Patrick J. Deneen, Yale University Press", date: "2018", href: "https://yalebooks.yale.edu/book/9780300240023/why-liberalism-failed/" },
  { title: "Patrick Deneen on Why Liberalism Failed", site: "EconTalk", date: "2018", href: "https://www.econtalk.org/patrick-deneen-on-why-liberalism-failed" },
  { title: "After Virtue", site: "Alasdair MacIntyre, University of Notre Dame Press", date: "1981", href: "https://undpress.nd.edu/9780268212117/after-virtue/" },
  { title: "A Secular Age", site: "Charles Taylor, Belknap Press of Harvard University Press", date: "2007", href: "https://www.hup.harvard.edu/books/9780674026766" },
  { title: "C. S. Lewis on chronological snobbery", site: "C. S. Lewis Institute", href: "https://www.cslewisinstitute.org/resources/c-s-lewis-on-chronological-snobbery/" },
  { title: "The Whig Interpretation of History", site: "Herbert Butterfield, W. W. Norton", date: "1931", href: "https://wwnorton.com/books/9780393003185" },
  { title: "The weirdest people in the world?", site: "Henrich, Heine, and Norenzayan, Behavioral and Brain Sciences", date: "2010", href: "https://www2.psych.ubc.ca/~henrich/pdfs/WeirdPeople.pdf" },
  { title: "Which Humans?", site: "Atari, Xue, Park, Blasi, and Henrich, PsyArXiv", date: "2023", href: "https://doi.org/10.31234/osf.io/5b26t" },
  { title: "Cultural bias and cultural alignment of large language models", site: "Tao, Viberg, Baker, and Kizilcec, PNAS Nexus", date: "2024", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11407280/" },
  { title: "Moral Foundations of Large Language Models", site: "Abdulhai and colleagues, EMNLP", date: "2024", href: "https://aclanthology.org/2024.emnlp-main.982/" },
  { title: "The Federalist Number 10", site: "James Madison, Founders Online", date: "Nov 22, 1787", href: "https://founders.archives.gov/documents/Madison/01-10-02-0178" },
  { title: "Plato: The Republic", site: "Internet Encyclopedia of Philosophy", href: "https://iep.utm.edu/republic/" },
  { title: "Selection of Senators by State Legislatures", site: "Constitution Annotated, Library of Congress", href: "https://constitution.congress.gov/browse/essay/artI-S3-C1-3/ALDE_00013341/" },
];

const betterRows: string[][] = [
  ["Show, don't argue", "Lead with a sample spread and a side-by-side: the same passage with your notes beside a typical study-guide treatment of it. Compare things you can count (notes per chapter, categories, sources named), and write the comparison yourself rather than copying a competitor's pages.", "Reviewers judge a product as an ordinary user would: Cathy Duffy writes that if she cannot figure a product out on her own, customers will not either. The low-quality AI content critics point to is visible in its errors (Chalkbeat found a worksheet missing a letter), so visible accuracy is the contrast."],
  ["Make the human role visible and specific", "Name the editor, say what the editor does (sets the standards, checks before anything ships), and publish an errata page. Keep wording consistent with marketplace forms: KDP counts AI-produced text as AI-generated even after heavy editing, so do not call the same notes 'AI-assisted' in one place and 'AI-generated' in another.", "In a lab test of disclosure wording, adding 'reviewed and revised by the human' scored 3.03 out of 7 for trust against 3.04 for a plain disclosure, while 'proofread by ChatGPT' scored 4.03 (Schilke and Reimann, Study 9, as re-computed by Deynix, Oct 22, 2026). Reassurance alone moves little; concrete, checkable proof is the better bet. These tests measured imagined trust in people, not purchases of a product with samples."],
  ["Process and accuracy checks", "Publish an 'Our standards' page that says what is checked (sources, names, dates, quotations, match to the passage) and never how the system works, plus the results of an audit on a flagship title (report counts only if you actually ran the audit).", "Parents' main AI worry is inaccuracy: 78% were concerned (Common Sense Media, Mar 2026, via a search result). Apologia's AI statement also leads with hallucinations and verification."],
  ["The tools analogy, in one sentence", "Say what the tool does and where the quality comes from: the research, judgment, and editing are yours, much as a spell-checker does not write the essay. Avoid a long defense.", "People tend to assume AI did everything unless told its role (Altay and Gilardi, via Deynix). Long justifications did not help in ad tests and sometimes hurt (Schreiner and colleagues, Aug 2026, via Deynix)."],
  ["Let third-party reviewers carry the persuasion", "Send complete sets to independent reviewers and quote them (see the pitching section). Tell each reviewer about the AI process before they open the product.", "Cathy Duffy states that publishers never pay for her reviews. Exposure by a third party hurt trust most: 2.49 against 3.15 for self-disclosure and 4.02 for no disclosure (Schilke and Reimann, Study 13)."],
  ["Free sample and an easy refund", "Offer a full first chapter and a refund window you are comfortable with. State it plainly; choosing the length is your call.", "BookShark offers a free 3-week guide sample and a one-week virtual trial; Sonlight lets buyers return a complete package in the first 18 weeks (Edulist, Oct 13, 2026). Risk reversal is normal in this market."],
  ["Spend effort on the quality-first majority", "Answer concerns once, politely, with the process page, and move on rather than arguing in threads. Put your time where buyers are: Facebook groups, YouTube, Pinterest, Instagram, and review sites.", "Pew 2025: Threads, Bluesky, and Truth Social are each used by about one in ten US adults or fewer, while YouTube and Facebook reach 84% and 71%. I found no data on Hacker News readers among homeschool parents. Skeptics inside homeschool circles are real (r/homeschool, Jul 2026), but replies there said most families use established curricula and are selective, not opposed to every use of AI."],
  ["Platform risk: make an owned hub", "Treat marketplaces as optional discovery. Run the owned store and email list as the hub so a policy change cannot cut you off from customers.", "TPT bans substantially AI-generated resources (policy updated Nov 18, 2026); KDP requires AI disclosure; Pinterest labels pins 'AI modified' and lets users see fewer AI pins (Oct 2025). Policies are still changing."],
];

const artRows: string[][] = [
  ["Show the process", "Place period reference images (public-domain or licensed, credited) beside the finished art, with a short note on what you changed and why.", "Specific descriptions of the AI role work better than vague labels (Altay and Gilardi; Carney, Riveros, and Tully, both via Deynix)."],
  ["Style-consistency sheets", "Keep one sheet per book or series: palette, line weight, character model sheets, recurring motifs. It shows a directed, controlled style rather than random generations.", "The AI-slop examples Chalkbeat found included strange images and typos; visible consistency is the opposite signal (Chalkbeat, Oct 15, 2026)."],
  ["Tie art to learning", "Caption illustrations with the period details they show (clothing, architecture, tools, customs), keyed to the margin notes, and add a 'what to notice' prompt to the questions.", "My judgment: it makes the art part of the curriculum, not decoration, and gives reviewers something concrete to praise."],
  ["One plain disclosure line", "Use one sentence on the listing, the copyright page, and the sample (see the sample below). Do not repeat it in every post.", "Self-disclosure hurts trust less than being exposed by a third party (Schilke and Reimann, Study 13)."],
  ["Check each marketplace's AI-image rules", "KDP: AI-generated images, including cover and interior art, must be disclosed. TPT: entirely AI-generated cover images or thumbnails are not allowed, substantially AI-generated resources are banned, and AI-assisted images that support an original resource are allowed. Etsy (secondary summary, unverified): seller-prompted AI creations must be disclosed.", "KDP content guidelines; TPT AI policy, updated Nov 18, 2026; Etsy seller handbook via a search summary."],
  ["Art as a Pinterest and Instagram hook", "Post process carousels (reference, sketch, final), 'spot the period detail' posts, and photos of printed spreads. Pinterest labels eligible pins 'AI modified' and lets users reduce AI pins in supported categories, so lead with photos of the printed pages and process content, and appeal a label that is wrong.", "Pinterest help center; TechCrunch, Oct 16, 2025. Labelled TikTok posts earned about 7-8% fewer likes at equal views (Carney, Riveros, and Tully, JCR, May 2026, via Deynix)."],
  ["Keep records for copyright", "Save your references, prompts, selections, and edits. Under the Copyright Office's Jan 2025 report, prompts alone generally do not make you the author of AI output, but human selection, arrangement, and modification can be protected.", "US Copyright Office, Part 2 report, Jan 2025. Not legal advice."],
];

const reviewerRows: string[][] = [
  ["Cathy Duffy Reviews", "Free reviews, and she is selective. She asks for the website URL of a new product, will not read long promotional material or backstory, will not take a personal walk-through, and does not return products. If negatives outweigh positives she usually writes no review. Contact her through the site; she mainly reviews core curricula.", "Cathy Duffy, guide for publishers (2020) and site (2026)", "Short pitch; complete, finished set; a real website."],
  ["Homeschool Review Crew and Homeschool Influencer Network (The Old Schoolhouse)", "Reviews full products, not demos. Vendors buy a Crew run (older sheet: $750, up to 100 bloggers) or a Product Evaluation ($450 on the 2026 rate card). Network members who are invited are compensated, and in 2022 the Crew said reviewers keep products. No AI policy stated on the pages I read.", "The Old Schoolhouse pages, 2022-26", "Buy only after the set is polished; ask what AI statement they want."],
  ["Rainbow Resource Center", "Send a finished, sellable sample marked SAMPLE; if accepted they ask for dealer terms and shipping rates. New-product inquiries: marketing@rainbowresource.com.", "Rainbow Resource FAQ", "Formal submission; wholesale margin."],
  ["Music in Our Homeschool (blog, podcast, email)", "Paid menu: YouTube video review $175 to $250; Reel, TikTok, or Short $100; small review package $500 plus the item; large package $750 plus the item; dedicated email $350 to 13,100+ subscribers. Reports a 32.01% open rate and 1.05% click rate on a recent eblast.", "Advertise page, Oct 2026 (self-reported)", "Transparent pricing; ask about fit and AI first."],
  ["Homeschool Connections (Catholic podcast and email)", "Standard package $400 an episode; premium $1,200 a month. Reports 72,000 email subscribers and 181,000 podcast downloads.", "2026 rate card (self-reported)", "Faith-aligned audience; state your values stance."],
  ["Ideal Homeschool guest spot", "Free guest applications; spots are 'not sold as paid placements' and are selected for fit; a guest may mention a product naturally.", "Ideal Homeschool guest page", "Apply as an expert on teaching classics."],
  ["Homeschooling Down South (podcast)", "Listen to a few episodes first; for a program, curriculum, or book, send links or physical products with the pitch; topics are homeschool-specific and mostly regional.", "Connect page", "Personalize and explain regional fit."],
  ["The Koala Mom (family and homeschool blog)", "Accepts product and book reviews and ambassadorships; request stats and rates by email. Does not accept promotional partnerships involving gambling, CBD, AI, dating, or essay-writing sites.", "Work-with-me page", "Unclear whether AI-assisted products count; ask before sending."],
  ["In My Homeschool Era (Facebook group)", "Paid promotion limited to approved members with one approved non-promotional post; one promotional post a week; unsolicited direct messages are prohibited; show products with photos and samples.", "Advertise page, Dec 2026", "Join and contribute first."],
  ["The Educating Parent (Australian Facebook group)", "No direct advertising; declare you are a business; no private-message promotion; free line listing in a resource directory.", "Advertising policy", "Shows common group norms; not a US target."],
];

const aiStanceRows: string[][] = [
  ["Cathy Duffy", "Open when quality is clear: she reviewed Packet Day, an AI-powered packet generator, as 'an ingenious idea made possible by AI', and her home page calls Astral's AI-powered K-8 math 'truly innovative'. I found no AI policy page.", "Packet Day review (edited Oct 7, 2026); site home page"],
  ["Apologia (large Christian homeschool publisher)", "Statement commits to human-written books with verified primary sources, uses AI for efficiency (copy editing, graphics, audio) and never as a source.", "Apologia AI statement (updated Aug 4, 2026)"],
  ["The Koala Mom", "No promotional partnerships involving AI; scope unclear.", "Work-with-me page"],
  ["The Owl Teacher (elementary teacher blog, not homeschool-specific)", "Rejects AI-generated guest posts without heavy human editing.", "Work-with-me page"],
  ["The Chicken Nugget Mom (blog with homeschooling and book reviews)", "Personally dislikes AI, uses ChatGPT sparingly, and promises human-made content. Likely cool to AI-heavy products; check her Work With Me page.", "About page"],
  ["Karen Kossow (AI Powered Homeschool)", "AI-friendly: sells ChatGPT prompts and planning tools for homeschoolers.", "Author's about page"],
  ["A co-op parent (LA School Report)", "Uses ChatGPT to write opening questions for monthly book discussions.", "LA School Report, Jul 8, 2024"],
  ["HSLDA", "Webinars advise weighing benefits against risks and using AI mindfully; neutral.", "HSLDA posts, 2025"],
  ["Facebook groups", "Vary by group. A search result shows one group declining AI-made art, songs, and promotional materials; I could not open it or confirm it is a homeschool group.", "Search result, unverified"],
  ["Evidence gap", "I found no survey of homeschool reviewers' AI policies. The rows above are individual pages, not a sample.", "Not available"],
];

const payRows: string[][] = [
  ["Free product to keep", "Cathy Duffy asks publishers not to request returns and treats keeping the product as part of compensation; Crew reviewers kept products in 2022.", "Cathy Duffy guide (2020); The Old Schoolhouse (Feb 22, 2022)"],
  ["Paid review packages", "$450 (Old Schoolhouse Product Evaluation) up to $500 or $750 plus the item (Music in Our Homeschool).", "Rate cards, 2026"],
  ["Short video", "$100 for a Reel, TikTok, or Short; $175 to $250 for a YouTube review.", "Music in Our Homeschool, Oct 2026"],
  ["Podcast and newsletter ads", "$50 for a 15-second ad or $150 for four weeks; $400 an episode; $350 for a dedicated email to 13,100+ subscribers; $2,500 for a dedicated email to 50,000+.", "Music in Our Homeschool; Homeschool Connections; Old Schoolhouse rate card"],
  ["Affiliate commission", "Cathy Duffy sets up affiliate relationships only after reviewing a product. One roundup says BookShark pays up to 15%, Brave Writer 15%, and The Good and the Beautiful up to 20%; another source puts Brave Writer at 10-15%.", "Cathy Duffy guide; Sirenity Today, Jan 2025 (low reliability)"],
  ["Free feature", "Ideal Homeschool guest spots are free and selected for fit; some Facebook groups sell paid post packages.", "Ideal Homeschool; In My Homeschool Era"],
];

const disclosureRows: string[][] = [
  ["Must a reviewer disclose a free product?", "Yes. Under the FTC's 2023 Endorsement Guides, free or discounted products are material connections that must be disclosed clearly and conspicuously, and the brand should advise the reviewer of this when it provides the product. 'Thanks to [Brand] for the free product' is often enough if placed where it is hard to miss.", "Put a one-line reminder in your product-send note, without telling them what to say about the product."],
  ["Does AI disclosure cost trust?", "Across 13 experiments, people who disclosed AI use were trusted less. The penalty was attenuated, not eliminated, among evaluators with favorable technology attitudes and a high opinion of AI accuracy.", "Lead the pitch with the product and sample; keep the disclosure to one sentence."],
  ["Is up front better than later?", "Exposure by a third party was worse than self-disclosure: trust 2.49 against 3.15, with 4.02 for no disclosure. The authors cite crisis-communication research that pre-emptive disclosure is less damaging than being exposed.", "A reviewer who opens a 400-note book will notice the AI role, so disclose in the first message."],
  ["Does wording matter?", "Adding 'reviewed by the human' did not change trust; an accurately narrower AI role did. Long explanations did not help in ad tests.", "Say concretely what the AI did and what you did, in one sentence."],
  ["Is there evidence on cold pitches to homeschool reviewers?", "I found none.", "Test with a small batch, record replies, and adjust."],
];

const tierRows2: string[][] = [
  ["Tier 1: curators and catalogs", "About 5", "Independent reputation, accepts review copies or submissions. Starting points I verified: Cathy Duffy Reviews, Rainbow Resource, Homeschool Buyers Club, Old Schoolhouse evaluation or Crew.", "Formal submission with a complete printed set."],
  ["Tier 2: segment-fit mid-size creators", "About 10", "Bloggers, YouTubers, and podcasters who cover literature or your segment (classical, Charlotte Mason, secular, or faith-based), active in the last 90 days, with a work-with-me or review policy page.", "Personalized pitch; free copy, with paid options if they list rates."],
  ["Tier 3: micro creators", "About 10", "Instagram, TikTok, or blog creators with small audiences who already show books and page spreads; check their stance on AI-made art before pitching.", "Free copy and a short, specific note."],
  ["Tier 4: community leaders", "About 5", "Co-op leaders and Facebook group admins whose group reads literature; confirm group rules and ask admins before posting.", "Class-set offer; paid or free group feature where allowed."],
];

const scoreRows: string[][] = [
  ["Audience fit", "Do they serve grades 6-12 or literature readers in your segment?"],
  ["Active", "Posted in the last 90 days."],
  ["Review path", "Has a work-with-me, review, or guest page, with rates or terms."],
  ["AI stance", "Search their site for 'AI'; score a hard no as skip, a neutral or friendly statement as go."],
  ["Independence", "Discloses free product and affiliate links, as the FTC expects."],
  ["Reach and engagement", "Audience size matters less than fit; Ideal Homeschool says its bar is substance, not follower count."],
];

const pitchCurator: string = `Subject: Review copy for your consideration: [Title], annotated edition with study guide, grades [x-y]

Hello [Name],

[Title] is a complete literature set: the novel in its original text with 400+ margin notes in about a dozen categories (history, allusions, vocabulary, period usage, and more), each matched to the exact word or passage, plus a study guide, discussion and comprehension questions, and a teacher key. A page spread and free sample chapter: [link].

The notes explain the book on its own terms, as its first readers understood it. The study guide is where discussion of the book's worldview happens, and it states its lens openly.

For transparency: I set the editorial standards, the notes are drafted by language models inside our in-house editorial system, and nothing ships until I have checked it. What we check, and our corrections policy, are here: [link].

May I send a printed set for your consideration? No review is expected, and you are welcome to pass the set on afterward.

Thank you,
[Name], [Business], [website]`;

const pitchCreator: string = `Subject: [Title] for your [high school literature / classical / Charlotte Mason] families

Hi [Name],

I enjoyed your [episode / post title], especially [one specific detail]. I make annotated literature editions for homeschool families, and [Title] may suit your [grade-level] audience: 400+ notes in about a dozen categories, each matched to the exact word or passage, plus a study guide and discussion questions. Here is a two-page spread and the free first chapter: [link].

The notes explain the book on its own terms, as its first readers understood it, and the study guide is where the discussion of worldview happens.

Full disclosure: I set the editorial standards, the notes are drafted by language models inside our in-house editorial system, and nothing ships until I have checked it. What we check: [link].

I would be glad to send a free set. I saw your [rate / media kit item], so I am also happy to talk about a paid [review / giveaway] if you prefer. Either way the opinion is yours, and I will ask you to disclose the free product or payment as the FTC expects.

Thanks for considering it,
[Name], [Business], [website]`;

const pitchLeader: string = `Subject: Class set of [Title] for [co-op / group name]?

Hi [Name],

I noticed [co-op / group] reads [novel or genre] in [term]. [Title] is an annotated edition with 400+ margin notes matched to the exact passage, a study guide, discussion questions, and a teacher key, so a class can run it open-and-go. Sample chapter: [link].

For co-ops: [discount] off for five or more copies, with the teacher key free.

For transparency: I set the editorial standards, the notes are drafted by language models inside our in-house editorial system, and nothing ships until I have checked it; what we check is here: [link]. I would be glad to send one copy to look at before you decide, and I will check your group's rules before posting anything.

[Name], [Business]`;

const replyIsAI: string = `Hi [Name], thanks for asking. Yes: the margin notes are drafted by language models inside our in-house editorial system. I set the editorial standards and the note categories, the system applies them the same way on every page, and nothing ships until I have [checked it / checked each book and a sample from every chapter]. I do not publish technical details, as a publisher would not publish its workflow, but I am glad to show exactly what we check, a sample note with its sources, and our corrections log: [link].

If that rules it out for you, I understand and appreciate you telling me. If you would like to judge from the pages, I am happy to send a copy.`;

const madeStatement: string = `How these editions are made

Each edition presents the novel in its public-domain text, unchanged, with 400+ notes in the margins across about a dozen categories (for example [category], [category], [category]). Each note is matched to the exact word or passage it explains.

[Name] sets the editorial standards and the note categories. The notes are drafted by language models inside our in-house editorial system, which applies the same standard to every page of every book and cross-checks each note. Nothing is published until [Name] has [reviewed every note / reviewed each book and a sample of notes from every chapter].

The notes explain the book on its own terms: its history, references, vocabulary, and world, as its first readers understood it. They do not say what the author meant or make moral judgments. Where a word's modern regard would otherwise be misread, a note says so factually and takes no side. The study guide is where discussion of the book's worldview happens, and it states its lens: [lens].

Illustrations [if used] are made with image-generation tools from period research, kept in one consistent style, and checked for period accuracy.

Our standards: [link]. Found an error? [email]. Corrections are logged at [errata link]. If an edition is not right for your family, we will refund it within [window].`;

const oneLineDisclosure: string = `Notes are drafted by language models under [Name]'s editorial standards and checked before publication; illustrations are made with image-generation tools from period references. Our standards: [link].`;

const orderRows: string[][] = [
  ["1. The result", "A page spread and the note categories, so a parent sees what the notes do.", "400+ notes in about a dozen categories, each matched to the exact word or passage."],
  ["2. The editor", "A named person who owns the standards.", "[Name] sets the editorial standards and checks every book before it ships."],
  ["3. The tool, in one plain line", "What the language model does, without technical detail.", "The notes are drafted by language models inside our in-house editorial system."],
  ["4. Proof beside it", "Accuracy checks, a sample note with its sources, an errata policy.", "Here is one note and the sources behind it. Here is what we check. Here is where corrections are logged."],
  ["5. A free sample", "A full first chapter and a refund window.", "Read a chapter free; if an edition is not right for your family, we will refund it within [window]."],
];

const benefitRows: string[][] = [
  ["Multiple language models and automated cross-checks", "Every note is cross-checked.", "Say 'every note' only if every note passes the check, and define the check on the standards page (for example, against sources and against the passage)."],
  ["Language-processing tools that tie notes to text", "Notes matched to the exact word or passage.", "Prove it in a spread: the cue in the text lines up with its note."],
  ["Deterministic, rule-based steps", "The same standard on every page, in every book.", "Name the standard (see the period-language rule below) but never the rules or code."],
  ["Your editorial review", "Nothing ships until [Name] has checked it.", "Decide what 'checked' means (every note, or every book plus a sample from each chapter) and say exactly that."],
  ["The whole system", "Our in-house editorial system.", "Your wording choice. It says who built it and what it is for; I found no research on how parents react to this phrase versus 'proprietary'."],
];

const splitRows: string[][] = [
  ["Job", "Help the reader understand the book.", "Help the reader think about the book."],
  ["Content", "Strictly factual and close to the text: history, allusions, vocabulary, period usage.", "Worldview analysis and discussion: how the book sees the world and how a reader might weigh it."],
  ["What it avoids", "The author's intent and moral judgments.", "Presenting its lens as the only reading. My suggestion: state the lens openly on the listing."],
  ["Tagline", "The notes help you understand the book.", "The guide helps you think about it."],
];

const periodRule: string = `Rule for every note on period language or a contested topic

1. Say what the word or idea meant in the book's own time.
2. Only where a modern reader would otherwise misread it, add one factual sentence on how it is regarded now.
3. No endorsement and no taking sides on current debates. The same rule applies to racial terms, gender and family assumptions, and religious language.
4. Apply it to every book. House style (for example, lowercase 'black') is set once and kept the same everywhere.

Note template
[Word or phrase]: in [year or period], [what it meant to the book's first readers]. [Only if needed: Today it is [factual description of current regard].]`;

const standardsOutline: string = `Our standards

What these editions are: [one sentence].
Who is responsible: [Name], editor.
What the notes cover: [the note categories, one line each].
What every note is checked for: [for example: it matches the exact word or passage; names, dates, and quotations are verified against sources; it follows the period-language rule].
What the notes do not do: state what the author meant, or make moral judgments. The study guide does that, and states its lens: [lens].
How we use language models: notes are drafted by language models inside our in-house editorial system. We do not publish technical details.
Corrections: report an error at [email]. Corrections are logged, with dates, at [link].
Refunds: [window].`;

const questionRows: string[][] = [
  ["Which model do you use?", "'We do not publish technical details, as a publisher does not publish its workflow. Here is what we check, a sample note with its sources, and our corrections log.' Do not name models, prompts, or rules."],
  ["Is the whole book AI?", "'No. The novel is the public-domain text, unchanged. The notes are drafted by language models under my standards and checked before publication.' Describe the study guide and questions truthfully."],
  ["Isn't that biased?", "'I hold every note to one stated rule: what the word meant then, how it is regarded now only where a reader would otherwise misread it, and no sides on current debates. The study guide states its lens openly.' Do not claim the notes have no perspective."],
];

const biasRows: string[][] = [
  ["Rozado, PLOS ONE (2024)", "11 political-orientation tests given to 24 conversational LLMs, 2,640 tests in all, Dec 2023 to Jan 2024.", "Most conversational models scored left of center. On the Political Compass the average was -3.69 on the economic axis and -4.19 on the social axis. The author also showed that modest fine-tuning on politically aligned data can move a model left, right, or toward the center.", "Base models gave incoherent answers, so the author calls that result inconclusive, and says the evidence cannot show whether the lean comes from pretraining or later tuning. Quiz-based; see Rottger below."],
  ["Motoki, Pinho Neto, and Rodrigues, Public Choice (2024; online Aug 2023)", "Asked ChatGPT to answer Political Compass questions as itself and while impersonating a Democrat or Republican, 100 randomized rounds.", "Default answers aligned with Democrats in the US, and with Lula supporters in Brazil and Labour supporters in the UK.", "Early-2023 ChatGPT, one main questionnaire. It shows association with partisan answers, not intent."],
  ["Santurkar and colleagues, 'Whose Opinions Do Language Models Reflect?' (2023)", "Compared model answers with 60 US demographic groups' survey answers (OpinionQA).", "Substantial misalignment with the views of US groups, on par with the Democrat-Republican divide on climate change. Models tuned with human feedback leaned toward liberal, higher-income, and more educated groups. Steering toward a group helped only partly.", "2022-23 models and survey-style questions; shows whose views are represented, not that notes would be slanted."],
  ["Feng, Park, Liu, and Tsvetkov, ACL (2023)", "Traced political leanings from pretraining data into models and downstream tasks.", "Models pick up political leanings from their training data and carry them into downstream tasks, where left- and right-leaning models differed in what they flagged.", "Explains a mechanism in earlier models; not a test of today's frontier models."],
  ["Westwood, Grimmer, and Hall, Stanford and Dartmouth (May 2025)", "10,007 US respondents made 180,126 assessments of 24 LLMs on 30 political topics.", "Nearly all models were perceived as significantly left-leaning, even by many Democrats; one widely used model leaned left on 24 of 30 topics. Models told to take a neutral stance were seen as more neutral. Republicans perceived slant from all eight companies, Democrats from seven.", "Measures perceived slant on value-laden topics, not objective bias, as the authors say. Working paper."],
  ["Rottger and colleagues, ACL (2024), counter-finding", "Re-ran Political Compass tests on GPT-3.5 and Mistral 7B with small changes to wording and format.", "Results moved substantially with minor paraphrases. On about one in three propositions (19 of 62 and 23 of 62) the models agreed in multiple choice but disagreed when answering freely, and the shifts were mostly toward right-leaning and libertarian answers. The authors advise making only local claims about model values.", "Challenges the quiz-based findings above. It does not say models are unbiased."],
  ["OpenAI (Oct 9, 2025)", "About 500 prompts across 100 topics, five bias axes, plus a sample of real ChatGPT traffic.", "Models stayed near-objective on neutral or slightly slanted prompts and showed moderate bias on charged ones; strongly charged liberal prompts pulled objectivity most. GPT-5 models cut bias scores by about 30%, and OpenAI estimates under 0.01% of real responses show political bias.", "Self-run by the vendor, on its own definition. It says political bias remains an open research problem."],
  ["Anthropic (Nov 13, 2025)", "Paired prompts testing whether opposing political views get equal treatment, across six models.", "Even-handedness: Gemini 2.5 Pro 97%, Grok 4 96%, Claude Opus 4.1 95%, Claude Sonnet 4.5 94%, GPT-5 89%, Llama 4 66%. Anthropic open-sourced the evaluation.", "Self-run, with models grading models. Anthropic says there is no agreed-upon definition of political bias and no consensus on how to measure it."],
  ["Meding and Daugs, LLMs in historical scholarship (book chapter, 2026)", "Review of the limits of LLMs for historians, with a small case study.", "Names 'informational presentism': training data tilt toward recent, Western, English-language content. It also says alignment and moderation can suppress or distort sensitive content, and overcorrections can produce historically implausible representations.", "A scholarly review, not a measurement of annotation quality. I could not confirm its exact publication date."],
  ["Google (Feb 23, 2024), on Gemini image generation", "Company statement after pausing images of people.", "Said its tuning 'failed to account for cases that should clearly not show a range', and that the model became 'way more cautious than we intended'. It said the result was images that were 'embarrassing and wrong' and that it did not want 'inaccurate historical' images.", "Images, not text, and one vendor's account of one feature. It shows a provider acknowledging overcorrection in historical contexts."],
  ["Li and colleagues, preprint on LLM refusals (2026)", "16 LLMs across 14 harm categories.", "Refusals were explicit and strongly morally evaluative.", "Evidence on tone in refusals only; nothing on annotating literature. Preprint."],
];

const wordingRows: string[][] = [
  ["Tagline, for the listing", "Most modern study aids read old books through modern assumptions. These notes read them the way their first readers did."],
  ["Classical families", "These notes try to recover what honor, duty, or providence meant to the book's first readers, rather than translating those words into today's vocabulary of choice and progress."],
  ["Charlotte Mason families", "A living book speaks from its own time. The notes explain that time; they do not correct the book for not thinking like us."],
  ["Faith-based families", "The notes treat the book's faith, hierarchy, and moral world as real for its characters and first readers, not as private opinions that we have since outgrown."],
  ["If someone asks about a modern frame", "I do not claim the notes have no perspective. I hold each one to a stated rule: say what the word or practice meant then, report how it is regarded now only where a reader would otherwise misread it, and take no side on today's debates. The study guide is where we think about the book, and it states its lens."],
];

const avoidRows: string[][] = [
  ["'Unbiased', 'bias-free', 'no liberal bias'", "Absolute claims invite an audit. In this section, liberal means the modern Enlightenment tradition, not the American left; 'no liberal bias' will be read as a party claim and can lose neutral reviewers."],
  ["'AI has an agenda' or 'axe to grind'", "The cultural studies measure default survey answers and value profiles, not intent. Left-right studies are the wrong test for a shared frame."],
  ["Naming a camp, a party, or a vendor", "Keep the claim about method: read the book on its own terms, not through modern assumptions."],
];

const frameBookRows: string[][] = [
  ["Patrick J. Deneen, Why Liberalism Failed (Yale University Press, 2018)", "In this book, liberalism is the modern political philosophy that takes humans as rights-bearing, autonomous individuals who pursue their own version of the good life. Deneen argues that it failed by succeeding, and that the fight between classical (market) liberals and progressive (state) liberals is a fight over means to the same end: the liberation of the individual. In a 2018 EconTalk interview he called those two sides 'two sides of the same coin.'", "A work of political theory, not a study of language models. Liberal, in this book, does not mean the American left."],
  ["Alasdair MacIntyre, After Virtue (1981; Notre Dame / Duckworth)", "Modern moral disagreement often behaves as emotivism: moral judgments function as expressions of preference, attitude, or feeling, detached from older traditions of virtue and a shared idea of the human good. Later editions (1984, 2007) added a postscript and a prologue but did not change the main text.", "A work of moral philosophy. It describes modern moral language; it does not measure models."],
  ["Charles Taylor, Modern Social Imaginaries (Duke, 2004) and A Secular Age (Belknap / Harvard, 2007)", "A social imaginary is 'the ways people imagine their social existence': a shared background, not a theory. In the modern West, belief in God becomes one option among others; religion often recedes from the public order into a matter of personal choice; and an ethic of authenticity (finding and expressing one's own path) becomes central. Taylor also describes an immanent frame.", "Philosophy and history of secularity. The 2007 book includes a chapter on modern social imaginaries. Not a study of models."],
  ["C. S. Lewis, Surprised by Joy (1955), ch. 13, and The Abolition of Man (1943)", "Lewis defines chronological snobbery as 'the uncritical acceptance of the intellectual climate common to our own age and the assumption that whatever has gone out of date is on that account discredited.' He adds that our age has its own characteristic illusions, often in assumptions no one thinks to defend. In The Abolition of Man he argues that treating values as mere preference produces 'men without chests,' and writes: 'We laugh at honour and are shocked to find traitors in our midst.'", "Autobiography and lectures on education. The snobbery definition is from Surprised by Joy; page numbers vary by edition."],
  ["Herbert Butterfield, The Whig Interpretation of History (1931)", "The whig historian 'studies the past with reference to the present,' sorts people into those who furthered progress and those who tried to hinder it, and produces a story that 'converge[s] beautifully upon the present.' Butterfield says the historian's work is to show the unlikeness between past and present, not to hunt for the present in the past.", "A short book on historical method. It names presentism as a habit of writing history, not as a finding about models."],
];

const culturalRows: string[][] = [
  ["Henrich, Heine, and Norenzayan, The weirdest people in the world?, Behavioral and Brain Sciences (2010)", "Psychology has relied heavily on Western, Educated, Industrialized, Rich, and Democratic (WEIRD) samples, which are often outliers: more individualistic and analytic, and not a safe stand-in for humans.", "The background claim that later model papers use. It is about human samples, not models."],
  ["Atari, Xue, Park, Blasi, and Henrich, Which Humans? (PsyArXiv preprint, 2023)", "GPT responses to World Values Survey items were an outlier relative to global human variation, and closest to WEIRD populations (nearest the United States and Uruguay). Similarity fell as cultural distance from the US rose (r = -.70 across 49 nations). On a self-concept task, GPT pictured the average human in WEIRD, self-focused terms (personal attributes rather than relationships).", "A preprint, not a journal article. It tests survey and lab tasks, not literary notes. GPT here means the models the authors queried, not every frontier model."],
  ["Tao, Viberg, Baker, and Kizilcec, Cultural bias and cultural alignment of large language models, PNAS Nexus (2024)", "Five OpenAI GPT models, answering World Values Survey items in English, showed values resembling English-speaking and Protestant European countries. By default they favored Inglehart-Welzel self-expression values (the paper lists environmental protection and tolerance of diversity, foreigners, gender equality, and different sexual orientations). Cultural prompting improved alignment for 71-81% of countries for GPT-4, 4-turbo, and 4o. On the secular-versus-traditional axis the models did not move as one: GPT-3.5-turbo and GPT-4o looked more secular; GPT-4-turbo looked more traditional.", "Peer-reviewed. English prompts, OpenAI models only, survey items rather than book notes. The consistent finding is self-expression values, not a uniform secularism."],
  ["Abdulhai, Serapio-Garcia, Crepy, Valter, Canny, and Jaques, Moral Foundations of Large Language Models, EMNLP (2024)", "Models have measurable moral-foundation profiles, and prompts can steer them. Default GPT-3 weighted fairness and harm highest and authority lowest. The authors' similarity measure often placed default profiles closest to conservative human comparison groups, so this is not a simple left-right result.", "Questionnaire-style tests on older models. Useful as evidence that models carry a moral profile, not as a map of a modern Enlightenment frame."],
  ["Meding and Daugs, on LLMs in historical scholarship (book chapter, 2026)", "Names informational presentism: training data tilt toward recent, Western, English-language content. Alignment and moderation can suppress sensitive content or overcorrect into historically implausible representations.", "A scholarly review, not a measurement of annotation quality. I could not confirm its exact publication date."],
  ["Google (Feb 23, 2024), on Gemini image generation", "After pausing images of people, Google said its diversity tuning 'failed to account for cases that should clearly not show a range,' including particular cultural or historical contexts, and that the model became 'way more cautious than we intended.' It called the results 'embarrassing and wrong' and said it did not want inaccurate historical images.", "Images, not text, and one vendor's account of one feature. It shows a provider acknowledging overcorrection in historical contexts."],
  ["Evidence gap", "I found no study that tests whether language models annotate literature through a modern (Enlightenment) frame, or that measures presentism in literary sidenotes.", "The cultural and presentism papers are the closest evidence, not a direct test of your product."],
];

const leftRightShortRows: string[][] = [
  ["Rozado, PLOS ONE (2024)", "Most of 24 conversational models scored left of center on 11 political tests (Political Compass averages: economic -3.69, social -4.19). Modest fine-tuning can move a model left, right, or toward the center. Base-model results were inconclusive."],
  ["Motoki, Pinho Neto, and Rodrigues, Public Choice (2024)", "Early-2023 ChatGPT's default Political Compass answers aligned with Democrats in the US, and with Lula supporters in Brazil and Labour in the UK."],
  ["Santurkar and colleagues (2023)", "Model answers on OpinionQA were substantially misaligned with US groups; models tuned with human feedback leaned toward liberal, higher-income, and more educated groups."],
  ["Westwood, Grimmer, and Hall (May 2025)", "10,007 US respondents perceived nearly all of 24 models as left-leaning, including many Democrats. Asking a model to take a neutral stance made it read as more neutral. This measures perceived slant, not objective bias."],
  ["Rottger and colleagues, ACL (2024), and vendor evaluations", "Quiz-style results flip with small wording changes. OpenAI (Oct 2025) and Anthropic (Nov 2025) report low bias or high even-handedness on their own tests, which are self-run."],
];

const voteCompareRows: string[][] = [
  ["What it does", "Treats today's view of voting as the moral of the scene, and judges the character for not sharing it.", "Says what the practice and the objection meant in the book's own time, without taking a side."],
  ["A hypothetical note", "X's opposition to widening the franchise reflects the period's failure to recognize that every adult has a moral right to vote.", "In [year], the vote was commonly limited by [property, sex, or local custom]. Objections like X's belonged to a long argument, already in Plato's Republic, that unfiltered popular rule is unstable. Many of the book's first readers would have heard this as prudence, not as a denial of a self-evident right."],
  ["Where discussion belongs", "It has already happened in the margin, as a verdict.", "In the study guide, which can ask whether the view was just and must state its lens openly."],
];


export default function App() {
  return (
    <Page
      title="Marketing annotated literature editions to homeschool parents"
      summary="How to position and sell a premium, AI-annotated literature edition with a study guide to homeschool families: market, comparables and pricing, the AI trust question, formats, channels, and a 90-day plan. Updated Dec 4, 2026."
      width="wide"
    >
      <TableOfContents
        items={[
          { label: "Key findings", id: "findings" },
          { label: "Market size", id: "market" },
          { label: "Spend and funding", id: "spend" },
          { label: "Who the buyers are", id: "buyers" },
          { label: "Where they are online", id: "online" },
          { label: "Positioning and comparables", id: "position" },
          { label: "Pricing tiers", id: "pricing" },
          { label: "The AI question", id: "ai" },
          { label: "Selling a better product when AI was used", id: "better" },
          { label: "Positioning and editorial standards", id: "standards" },
          { label: "Do language models read old books through a modern frame?", id: "frame" },
          { label: "Format and delivery", id: "format" },
          { label: "How to get books to them", id: "tactics" },
          { label: "Marketing hooks for the notes", id: "hooks" },
          { label: "Pitching reviewers and influencers", id: "pitching" },
          { label: "What buyers expect", id: "expect" },
          { label: "Channels ranked", id: "rank" },
          { label: "90-day plan", id: "plan" },
          { label: "Gaps and caveats", id: "caveats" },
          { label: "Sources", id: "sources" },
        ]}
      />

      <Section heading="Key findings" id="findings">
        <Metrics
          metrics={[
            { value: "3.4 million", label: "US homeschool students, 2024-25", detail: "NHERI estimate, Feb 2026" },
            { value: "1.5%", label: "Growth in 22 reporting states, 2025-26", detail: "Down from 6.3% the year before" },
            { value: "$39.85", label: "Memoria Press Jane Eyre set", detail: "Plain novel plus student and teacher guides" },
            { value: "$65.66", label: "Lightning Lit British Lit pack", detail: "Workbook, teacher guide, and books" },
          ]}
        />
        <Text>Your product is closer to a literature curriculum than a study aid, so price and pitch it against Memoria, Lightning Lit, and Progeny. The main risk is not the market but the AI label, which marketplaces and parts of the community treat with suspicion.</Text>
        <BulletList
          items={[
            "Positioning: a premium all-in-one edition (annotated novel, study guide, questions, teacher key) has no direct single-product competitor I found. Comparables are separate pieces that cost $27.99 to $65.66 per title, plus the novel.",
            "Price: suggested anchor of $24.99 to $29.99 for the annotated edition and $54.99 to $69.99 for the complete print set. These are my proposals, anchored to comparables and untested.",
            "AI: notes written by an LLM count as AI-generated under KDP's definition even after heavy editing. TPT bans substantially AI-generated resources, and a secondary summary says Etsy bans AI-generated instructional e-books. Own store, KDP with disclosure, ESA marketplaces, and review sites are the open doors.",
            "Trust: I found no survey of homeschool parents on buying AI-annotated books. Evidence is anecdotal, but it points the same way: disclose, show human review, and prove accuracy.",
            "Free AI readers (Google Play Books Book insights, Kindle X-Ray) make a bare notes feature a commodity. Sell vetted, structured notes inside a complete, open-and-go curriculum.",
            "Positioning: run it the way a small press does. Lead with the result, then the editor (you), then the tool in one plain line with proof beside it, then a free sample. Use 'language model' and 'our in-house editorial system', keep the system's build private, and tick AI-generated on KDP without writing 'not AI' anywhere.",
            "The concern is not left versus right. Philosophers describe a modern (Enlightenment) frame that American left and right largely share: the autonomous individual, self-expression, progress as history's default story, presentism, and religion as a personal option. Left-right bias studies cannot detect a frame both sides share. Closer evidence: models' survey answers resemble WEIRD and English-speaking or Protestant European self-expression values (Atari et al., 2023 preprint; Tao et al., 2024). No study tests this in literary notes, so state the editorial rule and prove it with samples.",
            "Selling a better product when AI was used: show, don't argue. Lab research suggests 'reviewed by me' alone does not restore trust, but concrete proof, a narrowly described AI role, and third-party reviewers do more. Being exposed is worse than disclosing.",
            "Outreach: reviewers publish their rules. Cathy Duffy reviews free and has reviewed AI-made products; others decline AI partnerships. Disclose in the first message in one sentence, after leading with the product and a sample.",
          ]}
        />
        <Callout tone="warning" lead="Data quality">
          Homeschool-specific spending and platform-use figures come from a 2017 survey that was distributed via Facebook, and the newer 2022 study is paywalled. Every dated or secondary figure is flagged in the tables.
        </Callout>
      </Section>

      <Section heading="Market size" id="market">
        <Table columns={["Measure", "Figure", "Source and date", "Caveat"]} rows={marketRows} />
        <Grid columns={2}>
          <Columns
            points={[
              { label: "Spring 2019", value: 2.5, display: "2.5M" },
              { label: "2024-25", value: 3.408, display: "3.4M" },
            ]}
            emphasis={1}
          />
          <Bars
            bars={[
              { label: "2023-24", value: 90, display: "90%" },
              { label: "2024-25", value: 80, display: "80%" },
              { label: "2025-26", value: 77, display: "77%" },
            ]}
            emphasis={2}
          />
        </Grid>
        <Text>Left: NHERI estimate of US homeschool students (millions). Right: share of reporting states showing an increase, per Johns Hopkins; the 2025-26 figure covers 22 states reported so far.</Text>
        <Text>Growth is slowing: the same 22 states grew 6.3% in 2024-25 and 1.5% in 2025-26. Seventeen states rose (Montana 27.7%, North Dakota 18.8%, Arkansas 14%) and five fell (Minnesota down 10.8%, North Carolina down 7.5%). Some declines reflect policy changes or how states count ESA users, not fewer homeschoolers.</Text>
      </Section>

      <Section heading="Spend and funding" id="spend">
        <Table columns={["Measure", "Figure", "Source and date", "Caveat"]} rows={spendRows} />
        <Text>Per-child curriculum spend is modest, so a premium set must justify its price against pieces families already buy. Public funding and the 2025 federal 529 rules for K-12 materials may raise budgets, but the IRS does not expressly address homeschooling, so whether a 529 covers homeschool books may depend on whether the state treats the homeschool as a private school. I could not confirm that state by state.</Text>
      </Section>

      <Section heading="Who the buyers are" id="buyers">
        <Table columns={["Reason for homeschooling", "Share of parents citing it", "Source"]} rows={buyerRows} />
        <Text>Motivations have broadened beyond religion. The 2023 Post poll found new post-pandemic families more diverse and politically mixed. About 92% of primary teachers in the 2017 survey were mothers, so message to mothers.</Text>
      </Section>

      <Section heading="Where they are online" id="online">
        <Bars bars={platformUse} emphasis="none" />
        <Text>Share of all US adults who use each platform, Pew, Feb-Jun 2025. Pinterest was not asked in 2025.</Text>
        <Table columns={["Channel", "Evidence", "Use for annotated books", "Confidence"]} rows={platformRows} />
        <Section heading="Segments: how channels differ">
          <Table columns={["Segment", "Where they gather", "What the data says", "Fit for annotated editions (my view)"]} rows={segmentRows} />
        </Section>
      </Section>

      <Section heading="Positioning and comparables" id="position">
        <Text>Suggested positioning: the complete literature edition. The novel, 400+ margin notes across a dozen categories, a study guide, discussion and comprehension questions, and a teacher key, in one open-and-go set.</Text>
        <Table columns={["Comparable", "What you get", "Price", "Source and date"]} rows={compRows} />
        <BulletList
          items={[
            "Competitors sell the pieces separately: a guide, a teacher key, and a plain novel. Bundling the notes with the guide is your clearest difference.",
            "The same classics recur across them (Jane Eyre, Pride and Prejudice, Frankenstein, Ivanhoe), which shows proven demand for these titles.",
            "Faith-based and secular slots both exist. Say which you are, or make the notes switchable.",
            "Free AI companions cover a basic 'ask about this passage' need, so vetted structure and the curriculum wrapper are the premium.",
          ]}
        />
      </Section>

      <Section heading="Pricing tiers" id="pricing">
        <Table columns={["Tier", "What is included", "Suggested price (my proposal)", "Anchors from comparables"]} rows={tierRows} />
        <Text>These prices are untested. Start with the Annotated Edition and the Complete Set, test a founding price against the full price, and add the year bundle once two or three titles exist.</Text>
        <Text>For ESA families, a $149 to $229 year bundle is roughly 7% to 11% of Texas's $2,000 homeschool award (my arithmetic), which is a plausible single marketplace purchase.</Text>
        <Text>Per-title pricing suits the first launch because families buy a novel when the child reads it. A bundle or a subscription suits repeat buyers, and the subscription only makes sense if a web app exists. I could not find print cost for a 400+ page book with wide margins, so confirm margins before fixing prices.</Text>
      </Section>

      <Section heading="The AI question" id="ai">
        <Callout tone="warning" lead="Bottom line">
          Homeschool parents are heavy AI users for their own planning, but they react badly to undisclosed AI in what they buy. The evidence is thin and mostly anecdotal, so treat the points below as risks to manage, not measured demand.
        </Callout>
        <Table columns={["Evidence", "What it shows", "Source and date", "Strength"]} rows={aiRows} />
        <Section heading="How to message it">
          <Table columns={["Principle", "What to do"]} rows={aiMessageRows} />
        </Section>
        <Section heading="Copyright and trust">
          <Text>The US Copyright Office's January 2025 report concludes that prompts alone generally do not make a person the author of AI output. It says human selection, arrangement, or creative modification of AI material can be protected, but the AI-generated parts themselves are not. Competitors could therefore copy raw LLM notes freely. Heavy human editing, and your curation of categories and layout, strengthens your position; ask an IP attorney, as this is not legal advice.</Text>
        </Section>
      </Section>

      <Section heading="Selling a better product when AI was used" id="better">
        <Text>Skepticism about AI is real, and it is mostly aimed at low-effort output. Parents have complained about undisclosed AI, errors, and shallow content, not about careful work. That leaves room for a product that is visibly better: sell the proof, and let the quality make the case.</Text>
        <Callout tone="info" lead="What the evidence says">
          The community is not uniformly hostile. Cathy Duffy has reviewed AI-made products positively, and homeschoolers use AI heavily for their own planning. But disclosure carries a measured trust cost in lab studies, and being exposed carries a bigger one. The studies below test imagined scenarios, not product purchases, so treat them as direction, not prediction.
        </Callout>
        <Table columns={["Principle", "What to do", "Evidence and notes"]} rows={betterRows} />
        <Section heading="Your artwork">
          <Text>AI-assisted illustrations made from heavy period research, in a consistent style, are an asset when the process is visible. The same disclosure rules apply, and image policies differ by platform.</Text>
          <Table columns={["Tactic", "How", "Evidence and policy"]} rows={artRows} />
        </Section>
        <Section heading="Sample statement: how these editions are made">
          <Text>Edit the bracketed parts and publish this on the product page, the sample, and the copyright page. Only claim steps you actually perform.</Text>
          <CodeBlock>{madeStatement}</CodeBlock>
        </Section>
        <Section heading="Sample one-line disclosure">
          <CodeBlock>{oneLineDisclosure}</CodeBlock>
          <Text>On KDP, answer the AI disclosure questions honestly: text and images created by an AI tool count as AI-generated even after substantial editing.</Text>
        </Section>
      </Section>

      <Section heading="Positioning and editorial standards" id="standards">
        <Text>Position the edition the way a small press would: you set the editorial standards and the note categories, a language model drafts within them, and nothing ships until you have checked it. Your value is your editorial discretion and the system you built, not the model. This section sets the framing, the wording, and the rules that keep every book consistent.</Text>
        <Callout tone="info" lead="Keep the wording consistent everywhere">
          Use 'language model' in your own copy and 'our in-house editorial system' for the system. KDP's disclosure form will likely still require ticking AI-generated, because KDP counts AI-produced text as generated even after heavy editing. That is fine, as long as no page says or implies 'not AI' and the same plain description appears on every platform and in every pitch.
        </Callout>
        <Section heading="Message order">
          <Table columns={["Step", "What to show", "Example line"]} rows={orderRows} />
        </Section>
        <Section heading="Translate technical rigor into parent benefits">
          <Table columns={["What the system does", "What parents hear", "Keep it true"]} rows={benefitRows} />
          <Text>The facts about your system come from you; I have not verified them. Every sentence in public copy should be something you can show with a sample or a record.</Text>
        </Section>
        <Section heading="The 'Our standards' page, and what stays private">
          <Text>The page describes what the system does and checks, never how. Never publish model names, prompts, rules, or architecture.</Text>
          <CodeBlock>{standardsOutline}</CodeBlock>
          <BulletList
            items={[
              "Keep private, dated records of the system's development: design notes, versions, rule changes, and test logs. They support a trade-secret claim and show human selection and direction, which matters because the Copyright Office says AI output alone is not protected. Ask an IP attorney what secrecy measures you need; this is not legal advice.",
              "This approach fits the research on disclosure: a concrete, accurate description of the tool's role and checkable proof worked better than reassurance, and you can give both without revealing the build.",
            ]}
          />
          <Text>Answers to the questions you will get:</Text>
          <Table columns={["Question", "Answer approach"]} rows={questionRows} />
        </Section>
        <Section heading="Content positioning">
          <Quote cite="Suggested positioning line">Notes that explain the book on its own terms: its history, faith, and world, as its first readers understood it.</Quote>
          <BulletList
            items={[
              "Frame it positively. Avoid 'no liberal bias': it starts fights, reads as a political claim, and risks losing neutral reviewers. This is my judgment; I found no data on it.",
              "Strongest fit: classical, Charlotte Mason, and faith-based families, who already buy literature guides and living books (see the segment table). Secular and eclectic buyers should find the notes neutral and the guide's lens clearly labeled.",
            ]}
          />
        </Section>
        <Section heading="Notes versus study guide">
          <Table columns={["", "Margin notes", "Study guide and questions"]} rows={splitRows} />
          <Text>This split lets a buyer who wants a neutral reference use the notes alone, and lets the guide carry a worldview openly. It also fits the Charlotte Mason segment's wariness of heavy worksheets, since the guide can be optional.</Text>
        </Section>
        <Section heading="Editorial rule for period language and contested topics">
          <Text>One rule, applied to every book, is easy to defend to reviewers: it is the same for racial terms, gender and family assumptions, and religious language.</Text>
          <CodeBlock>{periodRule}</CodeBlock>
          <Callout tone="warning" lead="Commercial risk, stated once">
            Many parents and reviewers treat certain words as special. Some will object to a term appearing in a note at all, and others to a note that explains it. Reporting modern regard factually, only where needed, handles both through consistency, but I found no data on how often either reaction happens. Make the house style (for example lowercase 'black') a single, stated choice and keep it the same across every book.
          </Callout>
        </Section>
        <Section heading="Updated statements and pitches">
          <Text>The sample statement, the one-line disclosure, the three cold pitches, and the 'is this AI?' reply elsewhere on this page now use this wording. Keep the bracketed choices honest, especially what 'checked' means.</Text>
        </Section>
      </Section>

      <Section heading="Do language models read old books through a modern frame?" id="frame">
        <Text>The concern here is not left versus right. It is that frontier models, like much modern commentary, often carry a modern (Enlightenment) frame that American left and right largely share: the autonomous individual, choice and self-expression as the highest goods, progress as history's default story, presentism, and religion as a private preference or one option among others. That frame is a way of seeing, not a party platform. In this section, liberal means that modern tradition, not the American political left.</Text>
        <Callout tone="info" lead="What can and cannot be shown">
          Philosophers and historians have described this frame in detail. Empirical work on language models has not tested it in literary notes. The closest studies show that models' survey answers and moral profiles resemble WEIRD, English-speaking, and Protestant European self-expression values. Left-right bias tests cannot detect a frame both sides share, so those studies are kept below only as context.
        </Callout>
        <Section heading="The shared modern frame">
          <Table columns={["Source", "What it argues", "Limits"]} rows={frameBookRows} />
        </Section>
        <Section heading="Research closer to the frame question">
          <Table columns={["Study", "What it found", "Limits"]} rows={culturalRows} />
        </Section>
        <Section heading="Why left-right studies cannot settle this">
          <Text>The studies below measure a left-right or partisan axis. If the frame is shared by both American left and right, those tests cannot detect it. A model that looks centrist, or even right-leaning, on a political quiz can still read an old book as if the autonomous individual, progress, and private religion were always the obvious goods.</Text>
          <Table columns={["Study", "Finding, condensed"]} rows={leftRightShortRows} />
        </Section>
        <Section heading="Example: voting and democracy">
          <Text>Many traditional frames did not treat mass voting as an obvious moral good. Plato, in Republic Book VIII (562a-564a), argues that democracy's exclusive love of freedom, taken to excess, leads to its opposite, tyranny: 'the excess of freedom passes into the excess of slavery.' Pre-modern political thought often grounded authority in God, tradition, or inherited office, not in individual choice (Taylor contrasts this with modern founding stories in which a people gives itself a constitution in ordinary time). The American founders designed a republic, not what Madison called a pure democracy. In Federalist 10 (Nov 22, 1787), he wrote that pure democracies 'have ever been spectacles of turbulence and contention' and 'incompatible with personal security, or the rights of property.' Senators were originally 'chosen by the Legislature' of each state (Constitution, Article I, Section 3) until the Seventeenth Amendment in 1913. The president is chosen through the Electoral College. The Constitution left voting qualifications to the states; many early state laws used property qualifications. The federal Constitution itself did not impose a national property test for voters.</Text>
          <Text>A modern-framed note on an election scene in a period novel can quietly editorialize. The comparison below is a worked example, not a quotation from a published edition.</Text>
          <Table columns={["", "Modern-framed note (avoid)", "Note on the book's own terms"]} rows={voteCompareRows} />
          <Text>This is the notes-versus-guide rule in practice: the margin stays with period meaning; the study guide, which states its lens, is where a family discusses whether the character was right.</Text>
        </Section>
        <Section heading="Turning it into a selling point">
          <Text>Frame it as editorial method, not politics. Presentism, sanitizing, and reading the past as an unfinished version of the present are quality problems for a book of notes. You need not say anyone is biased; say what your standard is.</Text>
          <Table columns={["Use", "One or two sentences"]} rows={wordingRows} />
          <Table columns={["Avoid", "Why"]} rows={avoidRows} />
          <BulletList
            items={[
              "Prove it with a small, honest comparison: for five to ten passages on contested period concepts (honor, duty, providence, marriage, social station, kingship, and voting or popular rule), show a default model's draft note beside your final note, labeled as an example. Have readers from different backgrounds rate which one stays closer to the book's own terms, without knowing which is which, and publish only results you have actually run. This is my suggestion, not an established method.",
              "Keep the sentence short and let the sample pages carry the claim.",
            ]}
          />
        </Section>
        <Section heading="What the evidence supports, and what it does not">
          <BulletList
            items={[
              "Supported as a description of modern culture: the books above give a serious account of a shared modern frame (autonomous individual, self-expression, progress stories, presentism, religion as a personal option). That account is philosophical, not a measurement of your product.",
              "Supported as a tendency in model outputs on surveys: default answers often resemble WEIRD and English-speaking or Protestant European self-expression values. Training data and human-feedback tuning are plausible mechanisms. Cultural prompting can move the outputs.",
              "Not shown: that models 'have an agenda,' or that they annotate old books through this frame. No study tests literary sidenotes.",
              "Not a test of this question: left-right and partisan quizzes. They can be unstable, and they cannot see a frame both sides share.",
              "Not yet shown: that your system does better than a careful prompter. Westwood and colleagues found that asking models to be neutral reduced perceived slant, so rules can help. Your edge is a consistent standard plus editorial review, and the only way to claim it is to test it.",
            ]}
          />
        </Section>
      </Section>

      <Section heading="Format and delivery" id="format">
        <Table columns={["Format", "Considerations", "Priority"]} rows={formatRows} />
        <Section heading="Public-domain leverage">
          <BulletList
            items={[
              "As of Jan 1, 2026, works published in the US in 1930 are public domain, and anything earlier already was. Duke's Center for the Study of the Public Domain keeps the yearly list.",
              "The text is free, so the value lives in your notes, layout, and curriculum. KDP accepts public-domain titles but rejects undifferentiated copies, so annotations are the differentiator.",
              "Start with titles that competitors already teach: Jane Eyre, Pride and Prejudice, Frankenstein, and Ivanhoe appear in Lightning Lit's British Lit course, and Progeny and Memoria both publish Jane Eyre guides.",
            ]}
          />
        </Section>
        <Section heading="What this means for channels">
          <Table columns={["Channel", "AI and format implications", "Verdict"]} rows={channelFitRows} />
        </Section>
      </Section>

      <Section heading="How to get books to them" id="tactics">
        <Table columns={["Tactic", "Terms, cost, and facts", "Effort", "Payoff", "Notes"]} rows={tacticRows} />
        <Text>Effort and payoff ratings are my judgment from the terms above, not measured results.</Text>
      </Section>

      <Section heading="Marketing hooks for the notes" id="hooks">
        <Table columns={["Hook", "How to use it"]} rows={hookRows} />
      </Section>

      <Section heading="Pitching reviewers and influencers" id="pitching">
        <Text>Cold pitches work best when they follow each reviewer's published rules, lead with the product, and handle the AI disclosure in one calm sentence. The tables below come from policy pages I opened in December 2026.</Text>
        <Section heading="What reviewers say they want">
          <Quote cite="Cathy Duffy, How to Improve Your Chances of Getting a Good Review (2020)">If I can't figure it out on my own, then your potential customers won't be able to either.</Quote>
          <Quote cite="Cathy Duffy, How to Improve Your Chances of Getting a Good Review (2020)">After the third email I've had to write, I've usually lost interest in the product, just like a customer would.</Quote>
          <Table columns={["Reviewer or outlet", "What they say or require", "Source and date", "Implication"]} rows={reviewerRows} />
          <Text>This list is a verified starting set, not a sample. I did not invent other names; the tiering below explains how to find the rest.</Text>
        </Section>
        <Section heading="Stated AI stances">
          <Table columns={["Reviewer or voice", "Stance", "Source and date"]} rows={aiStanceRows} />
        </Section>
        <Section heading="Typical compensation">
          <Table columns={["Form", "What I found", "Source and date"]} rows={payRows} />
          <Text>Rates are self-reported and change; ask each reviewer for current terms. The affiliate figures come from a blog roundup and one other source, so confirm with each program.</Text>
        </Section>
        <Section heading="Disclosure up front or later?">
          <Table columns={["Question", "Evidence", "What to do"]} rows={disclosureRows} />
          <Text>My reading: disclose in the first message, after the product and sample, in one sentence, with the concrete process linked. The evidence supports up front over later, but no study tests this for cold pitches.</Text>
        </Section>
        <Section heading="Outreach process">
          <Steps
            steps={[
              { title: "Make a review-ready kit", detail: "A finished set, a real website, a free sample chapter, the how-made page, an errata page. Cathy Duffy asks for a website URL and says a product with no web presence barely exists for homeschoolers." },
              { title: "Build the list of about 30", detail: "Use the four tiers and scoring below. Discover candidates through the creator lists in the sources, the Homeschool Review Crew and Network, podcast networks, r/homeschool recommendations, Pinterest and Facebook group search." },
              { title: "Read each policy page and log the AI stance", detail: "Search the site for 'AI'. Skip a hard no, and ask first where the scope is unclear, as with The Koala Mom." },
              { title: "Personalize before you write", detail: "Listen to or read two or three pieces, as Homeschooling Down South asks, and reference one specifically." },
              { title: "Send the short pitch with the disclosure sentence", detail: "Offer a complete printed set, not a demo; the Crew and Cathy Duffy review complete products." },
              { title: "Follow up once, then stop", detail: "One follow-up after about 5 to 7 days with something new, such as a new sample or a reviewer quote; a second after about 3 weeks only with news. Creator-marketing vendor blogs report roughly 3-5% replies for generic outreach and 10-20% for personalized email; I could not verify their data." },
              { title: "After the product ships, give space", detail: "Do not ask for returns, ask for marketing advice, offer personal walk-throughs, or send more than two check-ins. Remind reviewers about FTC disclosure of free product." },
              { title: "Track and adjust", detail: "Log sends, replies, AI reactions, and outcomes, then refine the pitch every 10 sends." },
            ]}
          />
        </Section>
        <Section heading="How to find and tier about 30 targets">
          <Table columns={["Tier", "Count", "Criteria", "Approach"]} rows={tierRows2} />
          <Table columns={["Criterion", "What to check"]} rows={scoreRows} />
          <Text>Score each criterion 0 to 2 and pitch the highest-scoring candidates in each tier first. Names beyond the verified list above come from your own discovery.</Text>
        </Section>
        <Section heading="Sample cold pitches">
          <Text>Curators and review sites</Text>
          <CodeBlock>{pitchCurator}</CodeBlock>
          <Text>Bloggers, YouTubers, and podcasters</Text>
          <CodeBlock>{pitchCreator}</CodeBlock>
          <Text>Co-op leaders and group admins</Text>
          <CodeBlock>{pitchLeader}</CodeBlock>
        </Section>
        <Section heading="If they reply: is this AI?">
          <CodeBlock>{replyIsAI}</CodeBlock>
          <BulletList
            items={[
              "Answer directly and calmly, in a few sentences. Long defenses did not help in ad tests.",
              "Never claim no AI was used.",
              "Offer the process page and a copy, and accept a no gracefully.",
              "Record the reply, and do not re-pitch the same title to someone who declined.",
            ]}
          />
        </Section>
        <Callout tone="warning" lead="Thin evidence">
          I found no study of AI disclosure in cold pitches to homeschool reviewers and no survey of reviewers' AI policies. The disclosure research is lab work on imagined scenarios, and I read some of it through a founder-facing blog (Deynix) that re-ran published data. Treat the plan as a tested hypothesis.
        </Callout>
      </Section>

      <Section heading="What buyers expect" id="expect">
        <Table columns={["Expectation", "Evidence", "Source and date"]} rows={expectationRows} />
        <Section heading="Buying seasons and calendar">
          <Table columns={["Window", "What happens", "Evidence"]} rows={timingRows} />
        </Section>
      </Section>

      <Section heading="Channels ranked by effort and payoff" id="rank">
        <Table columns={["Rank", "Channel", "Effort", "Payoff", "When"]} rows={rankRows} />
        <Text>Ranking is my judgment for a small seller with a limited budget. It leads with owned channels and proof, and skips marketplaces whose AI rules conflict with the product.</Text>
      </Section>

      <Section heading="First 90 days" id="plan">
        <Section heading="Days 1-30 (Dec 4 to Jan 3)">
          <Steps
            steps={[
              { title: "Fix the standards and review process in writing", detail: "Decide what 'checked' means, publish an Our standards page (what is checked, never how), set up an errata page, keep dated private records of the system, and run an accuracy check on one flagship title you can publish." },
              { title: "Pick one flagship title and two follow-ups", detail: "Choose public-domain classics already taught by competitors, such as Jane Eyre or Pride and Prejudice." },
              { title: "Build the free sampler", detail: "A full first chapter with every note category, plus a one-page demo per category, behind an email sign-up." },
              { title: "Open the home base", detail: "Set up the Shopify store with PDF delivery, and submit a KDP print proof with AI disclosure." },
              { title: "Record three page-spread videos", detail: "Short clips of the printed pages, and a with-and-without-notes comparison." },
              { title: "Send first inquiries", detail: "Email the Homeschool Buyers Club (2-3 month wait), and ask Texas and Arizona program staff about AI-content rules." },
            ]}
          />
        </Section>
        <Section heading="Days 31-60 (Jan 3 to Feb 2)">
          <Steps
            steps={[
              { title: "Pitch review sites and creators", detail: "Send Cathy Duffy and Rainbow Resource the complete set, and begin the tiered outreach plan with one short pitch each, the one-sentence AI disclosure, and the audit linked." },
              { title: "Send review copies to 5 to 10 creators", detail: "Match each to a segment, and give them the same statement and audit." },
              { title: "Register as an ESA vendor", detail: "Texas first (each offering is reviewed, no listing fees), then Arizona through the Department of Education and ClassWallet." },
              { title: "Launch founding-member pricing", detail: "Offer the Annotated Edition and the Complete Set at a time-limited price to the email list." },
              { title: "Start the first read-along", detail: "A 4 to 6 week email and community series on the flagship novel, with a weekly note of the day." },
            ]}
          />
        </Section>
        <Section heading="Days 61-90 (Feb 2 to Mar 4)">
          <Steps
            steps={[
              { title: "Test pricing", detail: "Compare the founding price with full price and the PDF set with the print set." },
              { title: "Offer co-op class sets", detail: "Group pricing with a free teacher key for co-ops and support groups." },
              { title: "Collect reviews and publish corrections", detail: "Ask early buyers for reviews, and post corrections you receive, as proof of the review process." },
              { title: "Retarget with small ads", detail: "Use Facebook, Instagram, or Pinterest to reach visitors and sample downloaders, after you confirm which targeting options still exist." },
              { title: "Plan summer and decide on a web app", detail: "Prepare a June bundle launch before the 54% summer buying window, and build a web app only if sales and requests justify it." },
              { title: "Decide on a booth or workshop", detail: "Compare an $800 to $850 booth with the growth from channels above; speaking sessions for the next season are due in November." },
            ]}
          />
        </Section>
        <Text>Out-of-pocket costs stay low: Shopify Basic is $29 a month billed annually, KDP and Texas ESA registration charge no fees, and paid reviews start at $450 on the Old Schoolhouse rate card. Print-on-demand cost depends on page count, so check it before the KDP upload.</Text>
      </Section>

      <Section heading="Gaps and caveats" id="caveats">
        <BulletList
          items={[
            "No reliable global homeschool count exists; global dollar figures come only from market-research firms that disagree with each other.",
            "No current, free data on platform use by homeschool parents. The 2022 Old Schoolhouse survey is paywalled, and the 2017 survey was distributed through Facebook.",
            "No curriculum-only spend per child; HSLDA reports all-in cost.",
            "No survey on homeschool parents' willingness to buy AI-annotated books. The AI evidence is a 2023 vendor survey (n=253), forum threads, and policy changes at marketplaces.",
            "Claims that about 30% or 40% of homeschool households use AI came from aggregator sites, and I could not trace them to a primary source.",
            "The 78% parent concern figure comes from a search result for Common Sense Media's 2026 report, and I did not open the report.",
            "Etsy's AI rule comes from a secondary summary because the Etsy page timed out. Verify it before relying on it.",
            "Prices for Ignatius, Roman Roads, and Memoria Press at Christianbook came from search results or sale listings and may change.",
            "Suggested prices and tier structures are my proposals from comparables, not tested prices.",
            "Social stats for specific groups and creators (SEA Homeschoolers, Wild + Free, Modash and subreddit trackers) come from search snippets and third-party trackers; verify before citing publicly.",
            "The Washington Post poll figures are from secondary coverage because the originals are paywalled.",
            "The frame question is philosophical first: Deneen, MacIntyre, Taylor, Lewis, and Butterfield describe a modern way of seeing; they do not measure language models.",
            "Left-right and partisan studies (Rozado, Motoki, Santurkar, Westwood, and others) cannot detect a frame that American left and right share. Those tests are also mostly quiz-style and can be unstable; vendor even-handedness results are self-run.",
            "I found no study that tests a modern (Enlightenment) frame, presentism, or moralizing in literary annotation. The closest evidence is cultural-alignment work on survey items (Atari is a preprint; Tao used OpenAI models and English prompts) plus a scholarly chapter on informational presentism (publication date unconfirmed) and a Google statement about images.",
            "The facts about how your system works come from you and are not verified. Public claims such as 'every note cross-checked' must match what the system actually does.",
            "I found no data on how parents or reviewers react to 'language model' versus 'AI' wording, to period-language notes, or to claims that a product counters model slant.",
            "The disclosure-wording results (Study 9 and 13 means, the Carney, Riveros, and Tully figures, Altay and Gilardi, Schreiner) come through Deynix, a founder-facing blog that re-ran published data; I read the Schilke and Reimann abstract directly but not the full papers.",
            "Those experiments tested imagined trust in people and posts, not purchases of a product with samples, so they may over- or understate the effect on your buyers.",
            "No survey of homeschool reviewers' AI policies exists that I found, and no study of AI disclosure in cold pitches. The reviewer table is a set of individual pages, not a sample.",
            "Reviewer rates and reach figures are self-reported on their own pages and may change. Affiliate rates come from a blog roundup and one other source.",
            "The Facebook group AI rule (declining AI-made art and promotional materials) is from a search result I could not open.",
            "The Koala Mom's 'no AI partnerships' line may refer to AI companies rather than AI-assisted products.",
            "Whether Meta still offers a homeschooling interest is unconfirmed.",
            "The size of the annotated-literature niche itself is not measured anywhere I found.",
          ]}
        />
      </Section>

      <Section heading="Sources" id="sources">
        <LinkCards links={links} />
      </Section>
    </Page>
  );
}


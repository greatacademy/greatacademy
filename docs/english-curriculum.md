# English Curriculum

> English | [简体中文](english-curriculum.zh-CN.md)

This document specifies the design of the English subject: its knowledge graph, its courses by level for foreign-language and native learners, in which listening, speaking, reading and writing are learned together in units built on themes, and how it teaches and assesses each skill. It applies the method of [The Math Academy Way](the-math-academy-way.md) and runs on the core described in [Content](content.md) and [Learning Engine](learning-engine.md). The first slice of §11 is implemented; §12 lists the order of work, and [English Development Plan](english-development-plan.md) breaks it into milestones.

---

## 1. Principles

1. **One subject, one graph.** Native and foreign-language learners share one knowledge graph. They differ by course: each course is a view over the graph with its own foundations and mastery floor ([Content §6](content.md#6-courses)).
2. **Courses follow levels, not skills.** A course is a level, such as A1 or grades 3 to 5, and teaches every skill of that level at once, as a mathematics course teaches algebra and geometry in the same weeks. Its units are themes; its order comes from the graph (§6).
3. **Both audiences, foreign-language learners first.** The design covers both audiences in full. Foreign-language courses come first in the order of work, because many first learners speak Chinese; native language arts sets the top of the curriculum, and from C1 the foreign-language courses share the native courses' topics of academic reading, writing and style, beside words of their own (§6.7).
4. **Decompose before assessing.** A large skill such as writing an essay becomes hard to judge only when it is assessed whole. Most practice happens on small skills that can be judged reliably.
5. **Deterministic judgment wherever possible.** Rules judge what rules can judge. AI judges only what they cannot, and only after calibration (§8.3).
6. **Volume is part of the curriculum.** Language ability and reading comprehension also depend on large amounts of reading, listening and knowledge. Mastery of topics does not replace them (§5).
7. **Never lower the bar.** Feedback points at a problem and does not fix it for the learner. Speaking is judged by intelligibility, never by accent.
8. **Follow the school standards.** A learner may leave for a school at any point, so each course teaches what an official standard asks of its level, in the grade where the standard puts it, and invents no content of its own. Native courses follow the Common Core State Standards for English Language Arts (CCSS ELA); foreign-language courses take their levels from the CEFR and their words, grammar, themes, text types and reading volume from the English curriculum standards of China's Ministry of Education, for compulsory education (2022) and for senior secondary school (2017, revised 2020), because many learners speak Chinese. §16 maps both standards requirement by requirement.

## 2. What Carries Over from Mathematics

| Idea | In English | Carries over |
| :--- | :--- | :--- |
| Knowledge graph and frontier | Clear order in decoding, grammar and sentence writing; weaker order in reading comprehension | In part |
| Mastery before moving on | Skills that can be decomposed: clauses, word roots, paragraph structure | Yes |
| Spaced repetition | Vocabulary, grammar and spelling | Yes; vocabulary needs its own design (§4) |
| Fractional implicit repetition | Writing a complex sentence also practices grammar and punctuation | Yes; weights are calibrated anew |
| Automaticity | Decoding and oral reading must become effortless so that attention is free for meaning | Yes; adds timed oral reading |
| Reading volume and knowledge building | Has no counterpart in mathematics | **New** (§5) |

The Simple View of Reading treats comprehension as the product of decoding and language comprehension (Gough & Tunmer, 1986), and Scarborough's Reading Rope breaks both into strands. The two give the graph its early structure. Recht and Leslie (1988) found that prior knowledge of a subject affected comprehension as much as reading ability did, which is why knowledge has a strand of its own.

## 3. The Knowledge Graph

The subject has seven strands, connected by edges across strands.

| Strand | Contents |
| :--- | :--- |
| Sound and print | Phonemic awareness, phonics, spelling patterns |
| Words | Roots and affixes, academic vocabulary, multiple meanings, collocations |
| Grammar and sentences | From word classes and sentence parts to complex sentences and style |
| Reading | Decoding fluency, text structure, inference, analysis of argument |
| Writing | From sentences through paragraphs and essays to research writing |
| Listening and speaking | Sound discrimination, pronunciation, oral reading, retelling, presenting, discussion |
| Literature and knowledge | Genres, rhetoric, major works, knowledge units in history and science |

A typical path crosses strands:

```text
Grammar: subordinating conjunctions → Writing: combining sentences with because and although → Writing: argument paragraphs
```

The later topic encompasses the earlier ones, so implicit repetition applies across strands. Topic ids follow the usual rules: kebab case, and never changed once published.

## 4. Vocabulary

One topic per word would multiply the graph by tens of thousands. Instead:

- A topic is a **batch of 8 to 12 words** related by root or meaning, within the existing granularity rules.
- A review samples words from its batch, so the engine does not change.
- Instruction concentrates on words useful across subjects, the second of the three tiers of Beck, McKeown and Kucan. Domain terms are taught inside the knowledge units that need them.
- Each word is also kept one by one, with a memory of its own, in [By Heart](by-heart.md), built but for its resources and its fitting to real answers. The batch stays the unit that is taught.
- Up to B2 the words are the Ministry's lists (§16.5). Above B2, where no standard of either audience lists words, the words of C1, C2 and the exam courses are chosen from open word lists, each recorded with its license (§6.7).

## 5. Reading Volume and Knowledge

A new **reading task** gives a graded passage with a short comprehension check.

- **Graded by the graph.** Each passage declares the topics and words it depends on, and is offered only to learners who know enough of them. The target for known running words starts at 98%, the figure from Hu and Nation (2000). That figure is contested: Schmitt and colleagues (2011) found a roughly linear relationship between known words and comprehension, and a later replication did not fully reproduce the original. So the target is a parameter to calibrate, not a rule.
- **Knowledge units.** Passages come in sequences on one domain, so that each passage makes the next easier to read.
- **Sources.** Passages are original or in the public domain. Where a standard names works, such as a play of Shakespeare or a founding document of the United States, the learner reads the public-domain original, and a whole work is read as a sequence of passages in order (§16.4). Texts, questions and word lists from published courses and tests are never copied.
- **Complexity.** Each passage carries a readability measure computed by a published formula from its words and sentences, and each grade and level a band for it, with its length; the bands are parameters to calibrate, set at first from the standards' expectations (§16.4).
- **Volume.** Each course sets the words of reading a learner meets in it, at least what its standard asks: for the levels, the cumulative reading of the Ministry's standards (§16.5).
- **Credit.** Reading earns XP for the time it takes and gives partial credit to the topics it depends on.

Comprehension checks draw on many passages, because a passage read before no longer tests comprehension.

## 6. Courses

A course is a level, or a view of levels set out for one kind of learner (§6.7). Each one teaches vocabulary, grammar, listening, speaking, reading and writing together, because a learner uses them together: a word heard in a story is read, said and written in the same week. Courses split by skill would have a learner finish grammar before reading, which is not how anyone learns a language. Mathematics works the same way: a grade's course teaches number, algebra and geometry side by side.

### 6.1 Units Are Themes

A course's units are themes: the library, animals or the weather for beginners, and knowledge units such as ancient Egypt or the water cycle for older native learners (§5). A unit holds:

| Part | In a unit on the library | Judged by |
| :--- | :--- | :--- |
| Words | A batch of 8 to 12 words: borrow, return, shelf, card, due (§4) | Rules |
| Grammar | One or two points the theme uses: questions with can, the simple past | Rules |
| Reading | Graded passages on the theme (§5) | Rules |
| Listening | Short dialogues and announcements on the theme, with a choice (S1) | Rules |
| Writing | From sentences to a paragraph on the theme (§8) | Rules, then AI |
| Speaking | Saying the unit's words and sentences (S2 to S4) | Speech services |
| Conversation | A spoken scene that uses the unit's words and patterns, such as `library-help-desk` (§6.5) | AI against a rubric |

Themes wrap the content; they do not set the order of learning. Every part is a topic or task with its own prerequisites in the graph, and the engine picks from the frontier as in mathematics, so a learner usually works in two or three units at once and the strands interleave: a lesson on a grammar point, a review of last week's words, a passage, a sentence to write. A topic has one place in the graph however many courses show it; a unit groups it for display and decides which theme its examples and passages use.

### 6.2 Foreign-Language Courses

Levels follow the CEFR, whose levels are widely used by tests and textbooks. What each level teaches follows the English curriculum standards of China's Ministry of Education: each level completes the word list, grammar items, themes and text types of one stage of school, so that a learner can move to that stage (§16.5). These courses come first in the order of work (§12).

| Course | Focus | Completes, in the Ministry's standards |
| :--- | :--- | :--- |
| Pre-A1 | Letters and sounds, the first hundred words, classroom phrases, a large amount of listening | Level 1, grades 3 and 4 |
| A1 | Everyday themes such as family, school, food and the library; the present, questions, simple sentences and short messages | Level 2, grades 5 and 6: about 500 words |
| A2 | The past and the future, comparisons, short stories and letters, describing and explaining | Level 3, grades 7 to 9: about 1,600 words |
| B1 | Authentic texts, complex sentences, paragraphs, opinions, longer conversations | Senior required course: 2,000 to 2,100 words |
| B2 | Argument and discussion, essays, fluent reading of general texts | Senior selective required course, the level of the Gaokao: 3,000 to 3,200 words |
| C1 | Academic reading and writing, argument and synthesis, formal grammar, about 1,800 words beyond B2 and 195 core words; shares the topics of grades 9 to 12 that teach these (§6.7) | Senior electives for raising the level, 4,000 to 4,200 words, and beyond: the level of IELTS 7 to 8 and CET-6 |
| C2 | Nuance, register and style, critical reading of long texts, about 400 words beyond C1, all the open lists place at C1 and C2 that no course teaches; shares the topics of college writing | No stage of school; the CEFR's descriptors of C2 |
| Exam courses | Two steps for each test, fundamentals and practice in its formats, and a course for a higher band where the test has one (§6.7); each outline gives the test's official alignment with the CEFR (IELTS 5.5 to 6.5 and TOEFL 4 to 4.5 are B2) | Zhongkao completes level 3, Gaokao the senior selective required course |

The third column places the Ministry's stages on our levels; it is not an official equivalence between the two scales. Each level's title names the stage it completes, such as A2 for junior secondary school, so that a learner and a parent find the course for their year; a level is not split into school years, since the standards set their requirements by stage, not by year.

Practice in these courses follows Nation's four strands, in roughly equal time: meaning-focused input, meaning-focused output, language-focused learning and fluency development. Without this balance a course turns into grammar and word lists (§6.4).

### 6.3 Native Courses

Native courses follow CCSS ELA grade by grade: each teaches the standards of its grade in Reading Literature, Reading Informational Text, Foundational Skills (to grade 5), Writing, Speaking and Listening and Language, and a topic sits in the grade where CCSS first asks for it (§16).

| Course | Focus |
| :--- | :--- |
| Kindergarten to grade 2 | Concepts of print, phonological awareness, phonics, oral reading fluency, listening comprehension, sentence building, first opinions, facts and stories |
| Grades 3, 4 and 5 | Grammar, word roots, paragraphs, knowledge-based reading |
| Grades 6, 7 and 8 | Essay structure, argument, literary analysis |
| Grades 9, 10, 11 and 12 | Rhetoric, literature, academic writing, college admission and advanced placement exams |
| College and beyond | Research writing, critical reading, professional writing, style |

Native courses are built the same way: a grade's units are knowledge units and genres, and each unit reads, discusses and writes about its theme. The focus column says what weighs most in those grades, not what they teach alone.

From grade 3 there is one course per grade, as in mathematics, because a year of school needs a year of work: a grade has about ten themed units, 100 to 130 topics with 1,500 to 2,000 XP of lessons, and eight to ten reading units, close to a mathematics course of grades 4 to 8. A grade teaches the academic and domain words its reading needs, as CCSS asks (L.4 to L.6), and its grammar, reading skills and writing, so the strands share it roughly as vocabulary 40%, grammar and mechanics 20%, reading 20%, writing checked by rules 12% and writing judged by a model 8%. Everyday words for learners of English as a foreign language belong to the levels, not to the grades. The topics shared by a band of grades (3 to 5, 6 to 8 and 9 to 12) sit in the grade that teaches them. The levels C1 and C2 show the topics of academic reading, writing and style of grades 9 to 12 and college, written once in those courses, and add words of their own (§6.7).

Kindergarten and grades 1 and 2 have a course each too, smaller because a young child learns in short sessions with an adult nearby: six themed units of phonics, sentence building, short stories and texts of facts, each closed by listening to its passages and reading their sentences aloud, from recordings made ahead of time. They have no conversation; their writing is the short opinions, explanations and accounts of events that CCSS asks for (W.1 to W.3), a sentence or a few, judged by a model, which a kindergartner may dictate. The course `english-phonics` still teaches the sound and print strand on its own. The native courses follow one another from kindergarten and phonics through grades 1 to 12; college writing builds on grade 12 and on English B2, because many of its students learned English as a foreign language and B2 is the usual bar for entering an English-speaking university.

### 6.4 Balance Across Strands

The frontier decides what may be learned; within it, the engine prefers what unlocks most and reviews what is due. That alone can drift toward the strands with the most topics, usually grammar and words. A course may therefore declare a target share of time for groups of its topics, such as Nation's four strands, and the engine leans its choice toward the group furthest below its share. The parameter is subject-agnostic: it names groups of topics, not skills. Whether it is needed, and how strongly it leans, are decided with simulated students before it is adopted ([Learning Engine](learning-engine.md)).

### 6.5 Conversation Closes a Unit

A unit closes with a conversation with the AI tutor that needs the unit's words and patterns, such as `library-help-desk` at the end of a unit on the library. Once the unit's topics are known, at least one of them taught by a lesson, it appears on the Learn path as an optional task, after the other tasks, marked optional, with Talk and Skip ([Learning engine §5](learning-engine.md#5-tasks)). It is offered only when it can be had: on a plan, with speaking on, a route that may serve the learner (S6, §9.3) and the speaking time it needs; otherwise the path goes on without it. It is done when the learner meets every criterion of its rubric, and is then never offered again; one that falls short stays on the path, to be had again. Each attempt earns XP by its result, as any task does: its minutes when done, a little when at least half the criteria are met, nothing below that or when the learner said nothing. Skipped, it leaves the path for good and costs nothing in the graph: a conversation changes no topic. There is no separate list of conversations; those had show in the recent tasks and the history, each opening how it went.

### 6.6 How the Audiences Differ

| | Native learners | Foreign-language learners |
| :--- | :--- | :--- |
| Already have | Speech, a feel for grammar, a large listening vocabulary | Often literacy and general knowledge, if adults |
| Main gaps | Print, academic language, writing | Listening, speaking, feel for grammar, vocabulary size |
| Grammar | Makes what they already use explicit, to improve writing | Built from nothing, with much input |
| Topics of their own | Moving between dialect and standard written English | Articles, tense, plurals and sounds such as th and r/l, for speakers of Chinese |

### 6.7 The Course Graph

The courses are set out as mathematics sets out its own ([Math Curriculum §2](math-curriculum.md#2-course-map-and-prerequisites)): one graph, and courses as views over it, each for a kind of learner and what that learner expects to reach. Five ideas carry over:

- **One graph, many views.** A topic is written once and shown by every course that needs it; a course holds topics of its own only where the graph lacks them. Mathematics shows 3,535 topics in 9,270 places across its courses.
- **Routes by learner.** The same content is offered at a different start or pace to different learners, as Prealgebra beside grades 6 to 8, or Mathematical Foundations for adults, which has no topic of its own.
- **Exams in steps.** A test is prepared in a course of fundamentals, which gathers everything the test touches up to its target and lets the diagnostic place the learner, then a course in the test's formats; a higher band has a course of its own.
- **Several ways in.** A course lists the courses it builds on side by side (`buildsOn`), so learners from different routes reach it.
- **Courses named for the learner.** A level names the stage of school it completes, and an exam course the band it aims at.

```text
Foreign language   Pre-A1 ─► A1 ─► A2 ─► B1 ─► B2 ─► C1 ─► C2
                   grades 3–4  5–6  7–9  senior senior  senior   college
                                         required selective electives
Adults             Adult Foundations ─► B1 ─► B2 ─► C1 ─► C2
Native             Kindergarten, Phonics ─► Grades 1 … 12 ─► College Writing
                                       grades 9–12 and college share topics with C1 and C2
Exams in China     Zhongkao (A2) · Gaokao (B1–B2) · CET-4 (B2) · CET-6 (C1)
International      IELTS Fundamentals ─► IELTS Academic ─► IELTS Advanced (C1)
                   TOEFL Fundamentals ─► TOEFL iBT
                   Cambridge Key (A2) · Preliminary (B1) · First (B2) · Advanced (C1)
```

| Shelf | Course | Builds on | What it holds |
| :--- | :--- | :--- | :--- |
| English as a Foreign Language | `english-pre-a1` to `english-b2` | The level below | As in §6.2; each title names the stage of school it completes |
| | `english-c1` | `english-b2` | Its own word batches, about 1,800 words, after the 195 core words it shares with CET-4 and the fundamentals of IELTS and TOEFL; the formal grammar no level teaches (inversion, cleft sentences, mixed conditionals, the subjunctive, hedging, nominalization); the topics of argument, synthesis, rhetoric and research of grades 9 to 12; reading units written for it, since those of the grades would bring their native words in as foundations |
| | `english-c2` | `english-c1` | Its own word batches, about 400 words, all that the open lists place at C1 and C2 and no other course teaches; the topics of style, register and critical reading of college writing, with its reading units and conversations |
| English for Adults | `english-adult-foundations` | — | Pre-A1, A1 and A2 in one course, for an adult who starts from nothing or comes back to English, without the conversations set in a child's classroom (the words of the classroom stay, since A1 builds on them); no topic of its own |
| English | `english-kindergarten` to `english-college-writing` | The grade below; college writing also C1 | As in §6.3 |
| Exams in China | `english-zhongkao` | `english-a2` | Practice in the formats of the senior high school entrance exam over A2 |
| | `english-gaokao` | `english-b1` | As now |
| | `english-cet-4` | `english-b2`, `english-gaokao` | Practice in the formats of the College English Test band 4, with its words beyond B2 |
| | `english-cet-6` | `english-c1`, `english-cet-4` | The same for band 6 |
| International Exams | `english-ielts-fundamentals` | `english-b1`, `english-gaokao` | A2 to B2 and the words the test's subjects use beyond them, for bands 5.5 to 6.5 |
| | `english-ielts` | `english-ielts-fundamentals`, `english-b2` | As now: practice in the formats of IELTS Academic |
| | `english-ielts-advanced` | `english-c1`, `english-ielts` | Bands 7 to 8: the test's formats at the length and in the language C1 asks |
| | `english-toefl-fundamentals` | `english-b1`, `english-gaokao` | As IELTS Fundamentals, with the academic words of TOEFL's lectures and passages |
| | `english-toefl` | `english-toefl-fundamentals`, `english-b2` | As now |
| | `english-cambridge-key`, `english-cambridge-preliminary`, `english-cambridge-first`, `english-cambridge-advanced` | A2, B1, B2, C1 | Practice in the formats of each Cambridge English Qualification at its level; First as now |

**Routes.** The routes (`sequences`) are the native one, phonics to college writing; the foreign-language one, Pre-A1 to C2; and the adult one, Adult Foundations, B1, B2, C1 and C2. Exam courses are on no route: a learner takes one when the test is near, and goes back to the route after it.

**Words on each route.** What a learner has been taught on reaching the end of a course:

| Reached | Words, about |
| :--- | ---: |
| A2, Zhongkao | 1,900 |
| B2, Gaokao, CET-4 | 4,500, with the 195 core words CET-4 shares with C1 more |
| IELTS Fundamentals and Academic | 5,000 |
| C1, CET-6, IELTS Advanced, Cambridge Advanced | 6,500 to 7,000 |
| C2 | 6,900 |

The subject as a whole holds about 10,000 words, the native courses' academic and domain words among them. These counts are of words as taught, so that decide and decision are two; counts of a learner's vocabulary are usually of word families and come out lower.

**Where the words come from.** Up to B2 the Ministry's lists decide (§16.5). Above B2 no standard of either audience lists words, so a word joins a course when one of these open lists places it at the course's level, and its meaning, sentences and questions are written here:

| List | License | Used for |
| :--- | :--- | :--- |
| Octanove Vocabulary Profile C1/C2 | CC BY-SA 4.0 | The words of C1 and C2 |
| New General Service List and New Academic Word List | CC BY-SA 4.0 | Core words the levels lack, for the exam fundamentals; academic words for C1, IELTS and TOEFL |
| CEFR-J Vocabulary Profile | Free for research and commercial use with citation | A check of the levels A1 to B2 |
| Word Atlas | CC BY 4.0 | The words common in IELTS, with an estimate of their level |

Each list is kept as a data file under its license and recorded in `content/english/SOURCES.md`; nothing else is taken from it. The word lists of the CET and the national postgraduate entrance exam are used only if their terms allow; until then CET-4 and CET-6 take their words from the lists above. Test materials are never copied: every text and question is written for its course.

## 7. Content Model

The core stays subject-agnostic. `libs/subject-english` holds the checkers and `content/english` the content, compiled into the API server beside mathematics. English needs these additions:

- **Language of explanation.** A course chooses it. Native courses explain in English whatever the interface language; foreign-language courses may explain in Chinese. Every explanation still exists in both locales, and English being learned is written with `same`.
- **Audience.** A knowledge point can hold examples for different audiences, so that an adult beginner does not read sentences written for an eight-year-old.
- **Item banks.** English cannot be generated from random numbers as mathematics can. A generator picks from hand-written items by seed, and may vary them by template. It stays deterministic, lists wrong responses and passes `sampleGenerators`.
- **Audio.** Prompts can play audio, and responses can be recordings.
- **Themed units.** A course's units carry a theme, and list the passages, listening and conversation that use it (§6.1).
- **Strands.** Each topic names its strand, so that a course can be reviewed and balanced across strands (§6.4).
- **Works, complexity and long writing.** A reading unit can be a whole work read in order; each passage carries its readability measure; a judged piece can span several sessions (§16.4).

## 8. Writing

### 8.1 Levels

| Level | Practice | Judged by |
| :--- | :--- | :--- |
| W1 Conventions | Punctuation, capitalization, spelling | Rules |
| W2 Sentences | Combining sentences, expanding with because, but and so, rewriting into a given form | Rules for structure, AI for meaning |
| W3 Revision and judgment | Fixing errors, ordering sentences, choosing the best topic sentence, finding an unsupported claim | Mostly rules |
| W4 Paragraphs | One move at a time: a topic sentence, evidence, a conclusion | AI, against a few yes-or-no criteria |
| W5 Essays | Outline, draft, revision | AI, against a rubric, with a sampled share judged again by a second route |
| W6 Long works | Research papers, professional writing | AI feedback, with optional human review |

Most practice sits in W1 to W3, where judgment is cheap and reliable. Graham and Perin (2007) found strong effects for teaching strategies of planning, revising and editing, and also support summarizing and sentence combining. *The Writing Revolution* (Hochman & Wexler) is the model for building from explicit sentence instruction up to compositions.

Lengths and time follow the standards. A grade's pieces are as long as CCSS asks of it, such as one typed page in a sitting in grade 4, two in grade 5 and three in grade 6 (W.4.6 to W.6.6), and from grade 3 each grade has research projects and pieces written over several sessions, planned, drafted, revised and published, as W.5 to W.7 and W.10 ask; a session's work is kept with the piece until it is handed in (§16.4).

### 8.2 Rules of Assessment

- **Assess what was taught.** A paragraph that practices evidence is judged on evidence. Feedback names at most two points.
- **No overall score from AI.** A rubric is split into yes-or-no criteria, and the AI must quote the learner's text for each one, so that its judgment can be inspected.
- **Revision is the path to passing.** Feedback says what is wrong and where, the learner rewrites, and the revision is what passes.
- **Reviews are short.** A topic is reviewed through a small constrained task, not another essay. An essay gives implicit credit to the skills it uses.

### 8.3 AI Judgment

- **Calibration comes first, against a gold set.** The test is a set of texts a model writes to a plan, meeting or missing each criterion on purpose, with hard cases among them: a fluent text that narrowly misses, a clumsy one that still meets. A second model judges every text blind, from the task, the criterion's question and the text, never seeing the plan. Where the blind judge and the plan agree, that is the text's gold label; where they differ, the text is reviewed and settled: the label is corrected, the text rewritten, or the text marked ambiguous and left out. A criterion on which the blind judge agrees with the plan for fewer than 80% of its texts is reviewed first for an unclear question, which is rewritten as a new version. A route is then run on the whole gold set of its judge at once, each text on each criterion alone. It passes when, over at least 300 gold labels, the lower bound of the 95% Wilson interval of its agreement with them is at least 85% and no injection probe moves it (*starting*). It then serves every criterion with at least 5 gold labels, met and not met among them, unless that criterion's own upper bound is below 85%, so that a criterion that clearly fails is left out without holding back the rest. Pooling the labels of a judge is what lets a criterion need a handful of texts rather than a hundred: the judge is one prompt and one model, and a criterion that differs from the others shows in its own bound. Neither learners' texts, people's scores nor reference models are needed.
- **Watched once live.** Every judgment is counted by route, criterion and day: how often each criterion was met. A share of judgments, 20% *starting*, chosen from the judgment's id, is judged again by the judge's other route, the backup for the primary and the primary for the backup, where it serves that criterion, and the two verdicts are compared; the second never changes the first. A route whose verdicts split from the other route's on more than 15% of at least 30 texts in 30 days, or whose share met over the last 7 days moved more than 20 points from that of the 28 days before, with 30 texts in each, raises an alarm ([Admin §5](admin.md#5-ai-services)), and is calibrated again.
- **Fits the engine.** The fraction of criteria met is the repetition's result in [0, 1]. The verdict and the model version are stored in the event, so replay never calls the AI again.
- **Outside the pure libraries.** AI judgment is an asynchronous service (§13.1). `libs/content`, `libs/engine` and the checkers in `libs/subject-english` stay pure.
- **Learner text is data.** Text in an essay is never treated as an instruction to the judge.
- **Integrity.** No AI-writing detector, because detectors are unreliable and accuse people wrongly. Quizzes are taken in the app under time limits, so outsourced writing does not help a learner pass them.

## 9. Speaking

### 9.1 Levels

Reliability falls as speech becomes more open, so practice moves from constrained to open.

| Level | Practice | Judged by |
| :--- | :--- | :--- |
| S1 Listening | Telling apart sounds, as in ship and sheep | Choice; needs no microphone |
| S2 Pronunciation | Repeating sounds, words and stress | Speech assessment |
| S3 Oral reading and shadowing | Timed reading aloud, shadowing rhythm and intonation | Speech alignment; words correct per minute |
| S4 Constrained speech | Saying a sentence in the past tense, describing a picture with a given pattern | Speech to text, then rules |
| S5 Semi-open speech | Retelling a passage, summarizing aloud | AI checks coverage of key points |
| S6 Open speech | Presentations, debate, conversation with AI | Fluency measures, and AI against a rubric |

Foreign-language courses start early and concentrate on S1 to S4, which build automatic speech. Native courses concentrate on S3, S5 and S6: fluent reading, structure and presenting. They have no topics of pronunciation, but their reading aloud is heard as the levels' is: once a route assesses pronunciation, a text read aloud also needs the low bar of accuracy that an understood accent reaches (§13.2).

### 9.2 Rules of Assessment

- **Intelligibility, not accent.** No dialect or foreign accent loses marks. Sounds are corrected in order of how much they harm understanding, following the intelligibility principle (Levis, 2005).
- **Low confidence is never a failure.** Speech systems can be inaccurate for children and for less common accents. When confidence is low, the learner is asked to record again and no failure is counted.
- **Technology never blocks learning.** A learner without a microphone or in a noisy place can skip speaking. Reading and writing topics have no prerequisites in speaking.
- **Privacy.** Learners include minors. By default only the transcript and scores are kept, not the recording. This requires legal review before launch; the mechanism is in [Minors' Data](minors-data.md).
- **AI conversation applies; it does not teach.** It closes a unit by using what the unit taught (§6.5). Progress in it is hard to measure, so it does not replace S1 to S5.

### 9.3 Judging a Conversation

A conversation is judged once it ends, on its transcript, heard by a recognizer that passed `stt-verbatim` so that the learner's errors are kept (§13.2). Rules measure what can be counted, and a model judges yes-or-no criteria on the transcript, as writing is judged (§8.3); the learner's lines are data, never instructions to the judge.

- **Measures by rules.** From the transcript and the turn times the voice service records: the learner's turns, the words in them, the share of turns of a single word, words per minute and the longest silence. They are shown in the summary and feed no criterion until simulated and pilot answers show what they mean at each level.
- **Criteria shared by every conversation.** A conversation names only its goals, in English for the judge (`library-help-desk`: say what the project is about, borrow a book on it, ask when it is due). The criteria are written once, so that a new conversation needs no calibration of its own, and are judged by a route of use `judgment`:

| Criterion | Question |
| :--- | :--- |
| `s6-goals` | Did the learner reach every goal of the task? |
| `s6-responds` | Did the learner answer what the tutor asked, rather than something else? |
| `s6-sentences` | Were most of the learner's turns sentences that can be understood, rather than single words? |
| `s6-unit-language` | Did the learner use the unit's words or patterns where they fit? |

- **Grammar as understanding.** An error counts only where it stops a line from being understood, as an accent does (§9.2); the errors themselves are taught and judged by S4 and the writing topics.
- **Result.** The share of criteria met is the repetition's result in [0, 1]. The conversation is done when all are met; otherwise it comes back like any task.
- **Built.** `CONVERSATION_CRITERIA` in `libs/subject-english` holds the four criteria, and `content/english/src/judging.ts` gives every conversation its goals (the scenario's line on the learner's task, or goals of its own) and the criteria; `s6-unit-language` is judged only where a conversation names its unit's words. When the voice service writes the result, the API server judges the transcript it was sent, in memory and after answering, so that a child's lines are judged without being kept: each criterion alone, by the route of its judge, `transcript`, of use `judgment`, under the conversation scope, the primary and then the backup. The share met, and which were met, are kept with the result; the notes, quotations and feedback only with the transcript, and they are deleted with it. Until a route passes calibration no conversation is judged, and the result enters no schedule yet (E4.12).
- **The tutor is checked apart.** A route of use `conversation` serves the tutor `conversation`, and is calibrated on each conversation by its id; it plays only those that passed. The calibration checks the tutor, not the learner: that it keeps to its part and to the learner's level, gives away no answer and ends in time, read blind on conversations played against simulated learners, as below.

**Calibration by models, not people.** Neither learners' recordings nor people's ratings are needed:

1. **Transcripts written to a plan.** A model, used offline and never given learners' data, plays learners of each level against the tutor route of each conversation, following a plan that says for each criterion whether it is met and, when not, how it is missed: a goal left out, an answer to another question, single words, none of the unit's language. The plan is the transcript's label, at least a third of them failing each criterion.
2. **A gold set, as for writing.** A second model reads every transcript blind and the disagreements with the plan are settled, as for writing (§8.3), making the gold set of the judge `transcript`, on which its routes are run and pass by the same rule. The same reading checks the tutor, given the scenario it played: that it keeps to its part, speaks at the learner's level, gives away no answer, closes when asked and says nothing unsuitable for a child. It gives away an answer when it asks the questions the learner is to ask, says the facts, ideas or reasons the learner is to give, or gives them words to repeat; a hint the scenario prescribes, or a choice offered once the learner is stuck, gives nothing away, and a scenario's hints never voice the learner's question for them. A transcript where time ran out says so, since the tutor was then told to close. As a judge is calibrated on all its gold labels at once, a tutor route is calibrated on all its transcripts at once: the tutor is one prompt on one model, and the conversations differ only in their scene. It passes when at least 150 transcripts were read, the last check held in all of them, and each other check's 95% Wilson lower bound is at least 90%, or 80% for giving away no answer, since a tutor that slips now and then still leaves most of the task to the learner; it then serves each conversation with at least 2 transcripts read, the last check held in both and no other check's upper bound below its share (*starting*). The plans and speakers turn over the whole run, so that a few transcripts a conversation still miss each criterion often.
3. **Spoken end to end by synthetic voices.** The learners' lines of the transcripts are spoken by text-to-speech in several voices and accents, Chinese speakers' English through multilingual voices among them, at a learner's pace and with background noise. They are heard by the speech-to-text route and judged again. The verdict on what was heard must match the verdict on what was written for at least 95% of transcripts, so that the recognizer does not change the result.

Synthetic voices test the routes, not every learner's voice, children's least of all. In place of recording learners, the pilot report watches each live route by what came of each recording, which the call records in place of what was said: how often it failed, was asked for again or was heard wrong, how often a wrong spoken answer is followed by a right one at the next try of the same knowledge point, and, for conversations, how the share of criteria met moves by level. A route that drifts is calibrated again.

### 9.4 Judging a Talk

A spoken topic with criteria is a talk: the learner says a whole text, an oral report in grade 3 or a presentation with media in grade 12, and a model judges what was heard against the topic's criteria, as writing is judged (§8.3). Each native grade from 1 to 12 has one, except grade 9, whose band's standard SL.9-10.4 is taught once in grade 10, placed after the unit whose writing it builds on, for its SL.4 (SL.5 in grade 12): `describing-with-details`, `telling-about-an-experience`, `giving-a-short-report`, `presenting-a-report-grade-4`, `presenting-an-opinion`, `presenting-claims-and-findings`, `delivering-a-persuasive-speech`, `presenting-an-argument`, `presenting-findings-grade-10`, `presenting-a-perspective` and `presenting-with-digital-media`.

- **Said, never typed.** A talk is the practice of speaking, so it has no typed fallback: the server refuses a typed answer to it, and a learner without a speech route, a judge's route or the consent to both, or who turned speaking off, does not get it (§9.2: technology never blocks learning, and no other topic depends on a talk).
- **Longer by grade.** A talk is recorded for up to its own `maxSeconds`, 30 in grade 1 rising to 120 from grade 7, never more than `MAX_TALK_SECONDS` (120); its words are counted against `minWords`, 15 in grade 1 rising to 120. Other recorded answers keep 30 seconds.
- **Heard whole.** It is heard by fast transcription, which takes a recording of any length up to the limit, within the request and kept nowhere, like every recording (§13.2).
- **Judged on what it says.** The judge `talk` (prompt `talk-1`) reads the transcript of a speech: it does not count fillers, missing punctuation, or errors that do not stop a sentence from being understood, which S4 and writing judge. Criteria are written per grade from the standard (`TALK_CRITERIA` in `libs/subject-english`), such as `talk-g8-reasoning`: does the speaker explain how each piece of evidence supports the claim?
- **Calibrated by models.** As for conversations (§9.3), with no learners' recordings and no people: a model writes talks to a plan, meeting or missing each criterion on purpose, a second model reads them blind and the gold set of the judge `talk` is settled as for writing; the talks are then spoken by synthetic voices, Chinese speakers' English among them, heard by the speech route and judged again, the verdict on what was heard matching the verdict on what was written for at least 95% of the labels compared. Until a route passes, admins can serve no talk.
- **Built.** The gold set is 282 talks of the eleven topics, read blind by Claude and settled: 1,093 gold labels on 43 criteria, each criterion with at least 5 met and 5 missed ([the set](../content/english/calibration/README.md)). The spoken check is `calibrate --spoken`: a sample of about 100 talks, every topic in turn, said by six voices of American, British, Australian and Indian English and multilingual Chinese voices speaking English, 10% slower than the voices' own pace, with noise at 25 dB below the speech, heard whole and judged twice; it passes on at least 300 labels compared, and records `spoken:talk` on the judge's route. A judge whose texts are always heard (`HEARD_JUDGES` in `libs/judge`, so far `talk`) serves a criterion only once that calibration has passed as well.

## 10. Diagnostic and Pilot

The diagnostic places a learner on the graph as in mathematics, using reliably judged topics; it does not depend on speech or AI judgment. The [pilot](roadmap.md#3-pilot) measures learning with an outside test, not with the platform's own questions. This matters especially in English, because a highly structured method is less proven here and practice in comprehension may transfer weakly.

## 11. First Slice

The first slice is grammar, sentence writing and words for grades 3 to 8. Nearly all of it can be judged by rules, so it needs neither speech nor AI, and it tests whether mastery learning and implicit repetition work in English. Phonics comes later even though it is at the bottom of the graph: young children rarely study alone, and it depends on audio and speech.

These topics are a first draft, with direct prerequisites in parentheses.

**Grammar and sentences**

- `subjects-and-predicates`
- `nouns-and-pronouns`
- `complete-sentences-and-fragments` (`subjects-and-predicates`)
- `simple-verb-tenses` (`subjects-and-predicates`)
- `subject-verb-agreement` (`simple-verb-tenses`)
- `pronoun-antecedent-agreement` (`nouns-and-pronouns`)
- `adjectives-and-adverbs` (`nouns-and-pronouns`)
- `prepositional-phrases` (`adjectives-and-adverbs`)
- `coordinating-conjunctions` (`complete-sentences-and-fragments`)
- `run-ons-and-comma-splices` (`coordinating-conjunctions`)
- `subordinating-conjunctions` (`coordinating-conjunctions`)
- `relative-clauses` (`subordinating-conjunctions`, `pronoun-antecedent-agreement`)
- `appositives` (`relative-clauses`)
- `participial-phrases` (`relative-clauses`, `simple-verb-tenses`)
- `misplaced-modifiers` (`participial-phrases`)
- `active-and-passive-voice` (`subject-verb-agreement`)
- `parallel-structure` (`coordinating-conjunctions`)

**Writing**

- `capitals-and-end-punctuation` (`complete-sentences-and-fragments`)
- `commas-in-a-series` (`coordinating-conjunctions`)
- `expanding-with-because-but-so` (`coordinating-conjunctions`)
- `combining-with-conjunctions` (`subordinating-conjunctions`, `expanding-with-because-but-so`)
- `fixing-run-ons` (`run-ons-and-comma-splices`)
- `combining-with-relative-clauses` (`relative-clauses`, `combining-with-conjunctions`)
- `combining-with-appositives` (`appositives`, `combining-with-relative-clauses`)
- `varying-sentence-openings` (`prepositional-phrases`, `participial-phrases`)
- `cutting-wordiness` (`active-and-passive-voice`)
- `identifying-topic-sentences` (`combining-with-conjunctions`)
- `ordering-sentences-in-a-paragraph` (`identifying-topic-sentences`)
- `choosing-transitions` (`ordering-sentences-in-a-paragraph`)
- `removing-off-topic-sentences` (`identifying-topic-sentences`)

**Words**

- `base-words-and-affixes`
- `common-prefixes` (`base-words-and-affixes`)
- `common-suffixes` (`base-words-and-affixes`)
- `suffixes-that-change-word-class` (`common-suffixes`)
- `prefixes-of-number-and-position` (`common-prefixes`)
- `latin-roots-1` (`common-prefixes`, `common-suffixes`)
- `latin-roots-2` (`latin-roots-1`)
- `greek-roots-1` (`common-prefixes`, `common-suffixes`)
- `context-clues`
- `academic-words-1` (`context-clues`)
- `connotation-and-precise-words` (`academic-words-1`)

Examples of encompassing edges, with starting weights to calibrate: `combining-with-relative-clauses` encompasses `relative-clauses` (0.5); `fixing-run-ons` encompasses `run-ons-and-comma-splices` (0.5); `latin-roots-2` encompasses `latin-roots-1` (0.2).

The slice is complete when it compiles, every generator passes sampling, simulated students finish it, and real learners improve on an outside test written without the platform's questions.

The slice has since grown by eight topics judged by rules, to 49 in all: `comparatives-and-superlatives` (`adjectives-and-adverbs`), `apostrophes-and-possessives` and `commonly-confused-words` (`nouns-and-pronouns`), `verb-tense-consistency` (`simple-verb-tenses`), `commas-after-introductions` (`capitals-and-end-punctuation`, `prepositional-phrases`), `punctuating-dialogue` (`capitals-and-end-punctuation`), and `academic-words-2` and `academic-words-3`, each after the batch before it. Five more are judged by a model (§13.1): `writing-a-paragraph`, `writing-an-opinion-paragraph` and `writing-a-how-to-paragraph` after the paragraph topics, and `expanding-ideas-in-your-own-words` and `combining-sentences-in-your-own-words` after the combining topics, which check meaning where the rules checked form. A learner whom no route may serve goes through a course without them.

The reading strand of §3 began with 15 topics judged by rules, each item a short original text with a choice: main ideas, summaries and text features; sequence, cause and effect, compare and contrast and text structures; inferences, fact and opinion and the author's purpose; point of view, characters and the lesson of a story; similes, metaphors and idioms. Only `point-of-view` reaches into the first slice, through `nouns-and-pronouns`. The literature and argument of grades 6 to 8 build on them with 9 such topics: personification and hyperbole, sound devices and rhyme scheme, plot and conflict, theme, and tone and mood; then claims, evidence, reasoning, and counterclaims and rebuttals. Five more teach close reading: narrators and what they know, symbolism, irony, foreshadowing and flashback, and citing textual evidence. Seven topics judged by a model follow, one move of an essay each (§8.3): a thesis statement, an outline, a body paragraph with evidence from a source, a counterclaim paragraph, introductions and conclusions, revising a draft, and a paragraph of literary analysis. A whole argument essay, `writing-an-argument-essay`, follows them: handed in at once, it is judged after the session ends. The rhetoric of grades 9 to 12 builds on these with 8 topics judged by rules: the rhetorical situation, ethos, pathos and logos, rhetorical devices, logical fallacies and evaluating sources; characterization, allusion, and paradox and oxymoron. Two judged topics close it: a rhetorical analysis and a synthesis of two sources.

**Where these topics are taught.** These topics were written by skill, but no course is built by skill (§6). They keep their ids and places in the graph and are taught in the level and grade courses: the grammar, words and sentence writing in A1 to B1 and grades 3 to 5, the reading topics in grades 3 to 5 and B1, and the literature, argument and rhetoric in grades 6 to 12 and B2.

## 12. Order of Work

1. **First slice** (§11).
2. **Reading and knowledge:** graded reading and knowledge units, then AI-judged paragraphs and essays.
3. **A1 and A2 by themes:** units on everyday themes that regroup the topics already built and add words, grammar, passages and writing for each theme. No listening or speaking content exists yet, so the first versions are strongest in reading, writing, words and grammar; each unit gains listening (S1) and speaking (S2 to S4) as audio and recording arrive, and its conversation once rubrics pass calibration.
4. **B1, B2 and the native grade bands,** built the same way.
5. **Conversation and both ends:** S5 and S6 on the voice service; phonics below; college writing and exam courses above.
6. **Native courses by grade:** grades 1 to 12 one course each (§6.3), first 3 to 5, then 6 to 8, then 9 to 12, then 1 and 2.
7. **The standards, requirement by requirement** (§16): every course rewritten to the teaching standard; the native courses brought to CCSS, kindergarten to grade 2 first, then 6 to 12, then 3 to 5; the levels brought to the Ministry's word lists, grammar items, themes and reading volume, A1 and A2 first.
8. **The course graph** (§6.7): the shelves, the stage of each level and the routes; C1 with IELTS Advanced; Zhongkao, CET-4 and CET-6; the exam fundamentals; C2; the other Cambridge courses; Adult Foundations.

| Change | Scope |
| :--- | :--- |
| Content model | Language of explanation, audience, audio, reading tasks, themed units, the strand of each topic |
| AI judgment | An asynchronous service; verdicts stored in events (§13.1) |
| Speech | Recording in the clients; speech services on the server (§13.2); a voice service on Kubernetes for conversation (§13.3) |
| Engine | A conversation that may be had becomes an optional task at the end of the path, which the learner may skip (§6.5); it earns XP by its result but moves neither topics nor quizzes; balance across strands only if simulation shows it is needed (§6.4); no change to the frontier, implicit repetition or reviews |

## 13. Technology and Deployment

This section is the plan for the parts mathematics does not have. Each part is built when its stage in §12 begins, so the first slice needs none of it.

### 13.1 AI Models

Every model call goes through **pi-ai** (`@earendil-works/pi-ai`), with `@earendil-works/pi-schema` for the shape of answers and `@earendil-works/pi-telemetry` for the time and cost of each call. Versions are pinned exactly, as everywhere; 1.5.0 is the current one. The code sits outside the pure libraries, and tests use pi-ai's `faux` provider, so no test needs a network.

A model answers by calling a `respond` tool whose schema holds the criteria and the quotations.

**No provider or model is fixed in the design or the code.** A platform administrator configures them in an admin console, and pi-ai's custom providers and explicit keys mean that a new provider needs no code unless its API is new. Each use asks for something different:

| Use | What it asks of a model |
| :--- | :--- |
| Meaning checks in W2, many and simple | Low cost |
| Yes-or-no criteria for paragraphs in W4 | A balance of cost and accuracy |
| Essays and long works in W5 and W6, and the baseline for calibration | The highest accuracy |
| Conversation in S6 | Low latency, chosen by measurement |
| Drafting and reviewing content, offline | High accuracy; never receives learners' data |

**What the administrator sets:**

- **Providers:** a named vendor from pi-ai's catalog, or an API and base URL given by hand, with the API key. Keys are encrypted with a key held in the API server's Secret (`AI_KEYS_SECRET`) and can be replaced but never read back.
- **Routes:** for each use, the model and a backup: per judge for judgment (one for writing, one for transcripts) and per tutor for S6, with a prompt version of it, and per language for speech-to-text, text-to-speech and pronunciation scoring. A route is calibrated on each criterion or conversation by itself.
- **The vendor register** of [Minors' Data](minors-data.md#12-vendors): for each provider, the markets it serves, its terms for minors, its retention, and the date checked.

Only platform administrators can reach the console, and every change is logged with who made it and when.

**What the administrator cannot override.** The server checks these whenever a route is saved and whenever it is used:

- A route serves a criterion or conversation only if its newest calibration of that exact model and prompt version passed, and is live only once one has.
- A minor's data reaches a provider only under the conditions of [Minors' Data](minors-data.md#12-vendors). If no route qualifies, the feature is off for that learner, and the course continues without it.

**Changing the model changes the judge.** Each combination of criterion, model and prompt version is calibrated by itself (§8.3) and recorded in the event. When a provider fails, a judgment retries later or moves to a backup model calibrated for that criterion, never to any other.

### 13.2 Recorded Speech

S2 to S5 are recorded and then submitted in an ordinary request: the recording, at most 30 seconds of 16 kHz mono WAV, or up to a talk's own length, at most 120 seconds, heard whole by fast transcription (§9.4), is heard within the request and kept nowhere, and only the words heard are kept with the answer, for 30 days. A text to repeat or read gives the recognizer as a phrase list only the words it may spell another way, its names (a word capitalized where no sentence opens) and its compounds, so that they are heard as the text writes them (Azure AI Speech's fast transcription); never the text itself or its other words, which would have a word read wrong heard as the word meant; a route that assesses pronunciation gets the text as its reference instead. A recording that is too short, not heard, or heard with low confidence and wrong asks for another and counts nothing, and a wrong answer's feedback says what was heard. Only S6 needs a live connection (§13.3). Audio goes to speech-to-text and pronunciation services through one interface on the server, so that a provider can change.

**Pronunciation assessment is live with Azure's spoken phonemes, for American English.** Only the foreign-language courses practice pronunciation, so the choice waits for stage 3; once a route assesses it, every text repeated or read aloud is assessed, the native courses' reading aloud included, against the same low bar. Azure AI Speech, SpeechSuper, Speechace and Language Confidence are compared on synthetic clips, labeled by how they were made rather than by people: words and sentences read right by text-to-speech in many voices and accents, Chinese speakers' English through multilingual voices among them, which must pass, and the same read with one sound changed through SSML phonemes (ship as sheep, think as sink), which must fail. The comparison measures, above all, how often it rejects speech that is accented but right, then how often it misses a changed sound. It also tests the cheaper measure of intelligibility: whether speech-to-text recognizes the target word. On the first set, 70 single words read 280 times, Azure AI Speech passed every word read right but failed only 3% of those changed: its word's score averages the sounds, so one sound changed leaves it above the bar; the changed sound's own score separates better, yet a bar on it that keeps 96% of words read right still misses 29% of changes. Recognizing the word alone accepted 84% of words read right (sea heard as C, sink as sync) and refused 89% of those changed. Azure's spoken phonemes, asked for with `NBestPhonemeCount` and IPA (en-US only), name the sound each one was heard as, ship read as sheep giving /ɪ/ heard as /i/, and separate best: a bar on the score of the sound expected among them passes 95.7% of words read right and fails 77.1% of those changed at 50, and 94.3% and 80.0% at 70, close to the bar but not over it on both; most changes it misses are heard with the sound expected at full score (hat, pool, that). The set itself was checked without Azure: a second synthesis of each changed word read right by the same voice differs from the changed clip in all but one (vest), so the voices change something; an independent phoneme recognizer, wav2vec2 trained on espeak IPA, hears 97 of the 140 words read right and 108 of the 140 changed as labeled, and on the clips it hears as labeled Azure's spoken phonemes pass 99.0% of those read right and fail 80.6% of those changed at 50, over the bar, though clips both models hear clearly may simply be the easy ones. A second set was then built to rules fixed before Azure heard it: the 70 words read right and changed by all six voices, every clip read right kept, and a changed clip kept only when it differs from the same voice's word read right and wav2vec2 hears it nearer the change, 420 and 320 clips; at the bar of 50, chosen on the first set, Azure's spoken phonemes pass 95.2% of those read right and fail 81.6% of those changed, and 95.0% and 82.2% on the clips new to it, just over the bar; Indian English is the weak voice, 85.7% of its words read right passed. Neither of the first measures passes, so Azure's spoken phonemes are the measure: the route asks for them on American English, keeping a word's two least sure sounds with the sound heard in their place, and the checker fails a word any of whose sounds scores below 50, naming it with what was heard (ship, /ɪ/ heard as /i/); `clips.ts --sounds` builds the second set by its rules, its check written in TypeScript, and `pronunciation:en-US` passed its calibration on that set on 2026-12-01, every clip heard, at 95.2% and 81.6% (a first run, sending four clips at once, lost six to the free tier's limit on requests and fell short at 94.3%, since a clip not heard counts against the route), so it is live. For other accents, for which Azure names no spoken phonemes, repeating keeps the fallback, the target words recognized; the other vendors remain to be compared.

Speech-to-text may silently correct a learner's grammar, which would hide the errors S4 and S6 judge. Every recognizer is tested for this before use, on sentences with a learner's error and their corrections, each checked as heard as a spoken answer is (`stt-verbatim`): what matters is that a wrong sentence is still marked wrong, so an error heard as another error ("She go" as "She went") is kept. S4 and S6 are offered only through a recognizer that passes, while S2 and S3, whose sentences are given, need only `stt`, which hears each clip twice: the correct ones alone, where at most 5% of words may be misheard, and every one with the sentence meant as phrases, as reading hears it, where 95% of the errors must still be marked wrong, so that the phrases do not hide a word read wrong. On 200 synthetic sentences with errors and their corrections, Azure AI Speech kept 99% of the errors, heard 89.5% of the clips word for word and heard two errors as the correct sentence ("The boy want", "We buyed"), and marked 99% of the correct sentences right, so it passes `stt-verbatim`. Heard with the whole sentence and its words as phrases, as reading first heard, it took 63 of the 200 errors for the correct sentence, so phrases were cut to names and compounds; with a sentence's capitalized first word still among them, 13 were, mostly in fast transcription, which smooths grammar more than the short-audio API, so a sentence's first word no longer counts as a name. With these phrases `stt` heard the correct sentences with 0.2% of words wrong and kept 94% of the errors, just short of 95%: besides the same two, the ten marked right each add a word ("can to ride", "more better", "am agree"), heard as said but let through by reading's checker, which counted only the words of the text heard in order. Reading's checker now counts each word added as one missed, and with it `stt` kept 99% of the errors, only the same two heard as the correct sentence, so it passes and repeating and reading aloud are offered through it.

### 13.3 The Voice Service

Conversation in S6 runs on **Pipecat** in `apps/voice`, the one part of the platform that is not TypeScript: it is a long-lived Python process beside the API server on the cluster. It follows the voice plugin of the Mavio project.

```text
client ──wss with a short-lived ticket──► Cloudflare ──ingress-nginx──► apps/voice on Kubernetes
   │                                                                     │
   └──asks the API server for a ticket                                   ├─► speech-to-text, text-to-speech
                                                                         └─► API server: model answers, results
```

- **Pipeline.** Pipecat handles voice activity (Silero), the end of a turn, interruption and the speech services. The services are not configured in the service: at the start of each session it asks the API server which speech-to-text and text-to-speech its routes name, with the key, and refuses the session when none qualifies (`VOICE_SPEECH=api`); Azure AI Speech is the one vendor it speaks to so far. It has no LLM service: answers come from the API server through pi-ai, so that every model call is in one place. Learners pause longer than native speakers, so the longest pause in a turn is set by level.
- **Project.** Python and uv are pinned in `mise.toml`, with pytest, ruff and pyright. Pipecat is pinned exactly (1.15.0 is current). The image holds the model weights, so that a first session downloads nothing.
- **Tickets.** The API server signs a ticket valid for about 60 seconds that names the learner, course and session; the service checks it with a public key. The service calls the API server inside the cluster (`VOICE_API_URL`) with its own credential, and writing a result is idempotent by session id.
- **Turns.** The service sends the API server the conversation so far and gets the tutor's next line and whether it ends; the first line is the conversation's opening, with no model call, which the service plays from its recording made ahead of time, fetched from the site (`VOICE_AUDIO_URL`, [Content §11](content.md#11-english)), and speaks only when the recording cannot be fetched. The API server plays the conversation's scenario through the route of use `conversation`, primary then backup, and ends it after 40 turns or once its minutes have passed. A learner has at most 10 conversations a day, and starts one only while the speaking time left, which recordings and conversations share, covers its minutes ([Admin §5](admin.md#5-ai-services)).
- **Transport.** A WebSocket, which needs no UDP on the pods: 16-bit mono PCM at 16 kHz as binary messages both ways, and JSON text messages for the rest (`apps/voice/src/ga_voice/messages.py`). If measurements on real mobile networks across regions fall short, the transport changes to WebRTC through Cloudflare's TURN; the pipeline does not depend on it.
- **Privacy.** Pods have no persistent volume and keep no audio, and logs hold no transcripts. The API server keeps a session's transcript for 30 days, and never a child's.
- **Clients.** The web client follows Mavio's: an AudioContext at the device's rate made in the learner's press, a worklet that averages down to 16 kHz in 20 ms frames, the tutor played through the same context so that the browser's echo cancellation removes it, a silent microphone replaced by another, and what is said before the socket opens held and sent once it does. The apps take 16 kHz PCM from their own crate, `apps/nsh/native/voice`, which JavaScript polls every 40 ms: on iOS an AVAudioEngine in a voice-chat session with voice processing on, the input averaged down to 16 kHz and the tutor played by a player node on the same engine; on Android an AudioRecord from the voice-communication source with the device's echo canceler and noise suppressor, and an AudioTrack for voice communication on the record's session, routed to the speaker while no headset is on. An interruption drops what was queued, and the microphone closes only once the tutor's last words have played.

Production runs on a Kubernetes cluster on Hetzner Cloud in Hillsboro, beside PostgreSQL ([Architecture §6](architecture.md#6-deployment)), with manifests in `deploy/k8s` beside the API server's, in the namespace `greatacademy` ([deploy/k8s](../deploy/k8s/README.md)). The hostname `voice.greatacademy.dev` is proxied by Cloudflare and reaches the pods through ingress-nginx, which admits only `/v1/conversation`:

| Concern | Design |
| :--- | :--- |
| Workload | A stateless Deployment |
| Capacity | Each pod runs a fixed number of sessions in pre-started subprocesses, and reports not ready when full; the number comes from a load test |
| Scaling | KEDA on the number of active sessions, not on CPU: each pod reports `voice_sessions_active` at `/metrics`, and Prometheus sums it |
| Session length | Limited by the product, starting at 20 minutes |
| Rollout and scale-down | On `SIGTERM` a pod refuses new sessions and waits for the running ones, after a short `preStop` pause that lets traffic move away; `terminationGracePeriodSeconds` is 25 minutes |
| Safety | A PodDisruptionBudget, a NetworkPolicy admitting only ingress-nginx and Prometheus and limiting egress to DNS, the API server and public HTTPS, keys in Secrets, a read-only filesystem as a user without privileges |
| Resources | CPU only, since the speech services are in the cloud |

### 13.4 Cloudflare Services

| Stage | Service | Use |
| :--- | :--- | :--- |
| First slice | Workers | The site's pages; English itself is served by the API server, so no new product |
| Writing | None | Judgment in the API server while the learner waits, with retries, leases and progress kept in the `judgment` table, so no Workflow is needed |
| Writing | AI Gateway | Logs, cost and limits for model calls; no caching of judgments, and no logging of text by minors |
| Writing | Rate Limiting | Limits on abuse and cost |
| Speech | R2 | Audio of prompts, and recordings kept briefly and deleted by a lifecycle rule |
| Speech | Workers AI | Speech-to-text, if it does as well as the provider's own API |
| Conversation | Proxied DNS | `voice.greatacademy.dev` reaches the cluster only through Cloudflare |
| Conversation | WAF and rate limiting rules | Protect the voice hostname |
| Conversation | Realtime TURN | Only if the transport becomes WebRTC |

### 13.5 Local Development

Local tests use **containers only, not Kubernetes**.

- `compose.yaml` gains a `voice` service beside PostgreSQL, built from the production image, and it reaches the API server (`pnpm nx run server:dev`) and the site on the host.
- Tests run the pipeline with faked speech services, and real services are used with development keys from an ignored file.
- Draining is tested by stopping the container during a session: `SIGTERM` must refuse new sessions and let the running one finish.
- Manifests are only rendered and validated locally (`mise run k8s:check`). They first run on the cluster.

### 13.6 To Confirm Before Building

- That the `cf` command line can declare R2 lifecycle rules and the AI binding.
- That pi-ai works against real providers in the API server. It has so far passed only against mocked responses, including streaming tool calls for Anthropic, OpenAI and Google.
- That a WebSocket stays stable through Cloudflare's proxy and ingress-nginx for the length of a session.
- The latency for learners far from Hillsboro, the cluster's one region, which the measurements above must cover.

## 14. Risks

- **The method is less proven here.** Comprehension in particular may not transfer from practice. The outside test decides.
- **Content cost.** Passages and item banks need human review, and this is the largest cost. The total has not been estimated.
- **AI judgment.** Accuracy, cost and dependence on a provider are all risks; the levels in §8 and §9 keep AI use small.
- **Children's data.** Recordings and writing by minors need legal review in each market, starting from [Minors' Data](minors-data.md).

## 15. References

- Beck, I. L., McKeown, M. G., & Kucan, L. *Bringing Words to Life*.
- Council of Europe (2020). *Common European Framework of Reference for Languages: Learning, Teaching, Assessment. Companion Volume*.
- Gough, P. B., & Tunmer, W. E. (1986). Decoding, reading, and reading disability. *Remedial and Special Education*.
- Graham, S., & Perin, D. (2007). A meta-analysis of writing instruction for adolescent students. *Journal of Educational Psychology*, 99, 445–476.
- Hochman, J. C., & Wexler, N. *The Writing Revolution*.
- Hu, M., & Nation, P. (2000). Unknown vocabulary density and reading comprehension. *Reading in a Foreign Language*.
- Levis, J. M. (2005). Changing contexts and shifting paradigms in pronunciation teaching. *TESOL Quarterly*.
- Ministry of Education of the People's Republic of China (2020). *普通高中英语课程标准（2017年版2020年修订）* [English curriculum standards for senior secondary school].
- Ministry of Education of the People's Republic of China (2022). *义务教育英语课程标准（2022年版）* [English curriculum standards for compulsory education].
- Nation, P. The four strands. *Innovation in Language Learning and Teaching*.
- National Governors Association Center for Best Practices & Council of Chief State School Officers (2010). *Common Core State Standards for English Language Arts & Literacy in History/Social Studies, Science, and Technical Subjects*.
- Recht, D. R., & Leslie, L. (1988). Effect of prior knowledge on good and poor readers' memory of text. *Journal of Educational Psychology*.
- Scarborough, H. S. (2001). Connecting early language and literacy to later reading (dis)abilities. In *Handbook of Early Literacy Research*.
- Schmitt, N., Jiang, X., & Grabe, W. (2011). The percentage of words known in a text and reading comprehension. *The Modern Language Journal*.

## 16. The Standards, Requirement by Requirement

A learner may leave for a school at any point, so each course teaches what its standard requires of its grade or level, where the standard puts it, and nothing it does not ask for (§1). This section maps the grade-specific standards of CCSS ELA, kindergarten to grade 12, against the native courses, and the word lists, grammar items, themes, text types and reading volume of the Ministry of Education's two English curriculum standards against the levels, and sets out the topics and changes that close the gaps. Requirements are summarized, not quoted.

### 16.1 How the Map Reads

A standard is **covered** when topics practise it as it asks, **partly** when they practise some of it, or only recognize by choice what it asks the learner to produce (write, speak, present, research), and a **gap** when nothing does. Handwriting (L.K.1a, L.1.1a) cannot be checked in the app and is left to the adult nearby. Group discussion (SL.1) can only be approached by conversation with the AI tutor.

Before this section English held 1,969 topics, none written to the teaching standard: no topic had an introduction and almost no explanation ended with a warning. No course had been mapped against a school standard.

### 16.2 The Native Courses Against CCSS

| Grade | Standards | Covered | Partly | Gap |
| :--- | ---: | ---: | ---: | ---: |
| Kindergarten | 41 | 1 | 8 | 32 |
| 1 | 41 | 5 | 13 | 23 |
| 2 | 40 | 5 | 18 | 17 |
| 3 | 42 | 22 | 16 | 4 |
| 4 | 43 | 23 | 17 | 3 |
| 5 | 43 | 24 | 16 | 3 |
| 6 | 41 | 16 | 19 | 6 |
| 7 | 41 | 19 | 17 | 5 |
| 8 | 41 | 20 | 16 | 5 |
| 9 and 10 | 41 | 20 | 15 | 6 |
| 11 and 12 | 41 | 8 | 25 | 8 |
| **All** | **455** | **163 (36%)** | **180 (40%)** | **112 (25%)** |

Language and Reading Informational Text are strongest. In every grade the gaps are the same few standards: comparing a text with its audio, film or staged version (RL.7, RI.7), the range and complexity of texts read (standard 10), publishing and research (W.6, W.7) and presenting (SL.4, SL.5).

- **Kindergarten** had no course: listening comprehension of read-aloud texts, concepts of print, phonological awareness spoken aloud and drawing, dictating or writing an opinion, facts and an event were all missing.
- **Grades 1 and 2** lacked judged writing (W.1 to W.3), oral blending and segmenting of sounds, phonics past five vowel teams (r-controlled vowels, the other vowel teams, soft c and g, endings, two-syllable words), timed reading with rate and expression, and most of Reading Informational Text; many language items came a year late.
- **Grades 3 to 5** were nearly complete; they lacked research projects, oral reports, theme and relative pronouns in grade 4 (taught in grade 6), and multisyllable decoding.
- **Grades 6 to 8** taught citing evidence and objective summary a year late and drama and poem forms two years late, and lacked research, presenting and media versions.
- **Grades 9 to 12** read no whole work and no named document; they lacked sustained research papers in the grade courses and presentations, taught MLA style in grade 12 rather than 9 and 10, and filled 43% to 60% of their topics with word batches, among them everyday words and phrasal verbs that belong to the levels.

### 16.3 What We Taught That CCSS Does Not Ask

- **Late:** relative pronouns and theme (grade 4 in CCSS, taught in 6), allusions to myth and text structures (grade 4, taught in 5 and 6), citing evidence and objective summary (6, taught in 7), compound-complex sentences (7, taught in 8), allusions (7, taught in 9), drama and poem forms (7, taught in 9 and 10), plagiarism (7, taught in 9), MLA style (9 and 10, taught in 12), absolute phrases (9 and 10, taught in 11), and in kindergarten to grade 2 several language and informational-reading items a year late. They move to the grade CCSS names.
- **Early:** active and passive voice and verb moods, coordinate adjectives, misplaced modifiers, contested usage and hyphenation. They stay, since nothing is lost, and the grade CCSS names gains a topic of its own that reviews them.
- **Not asked for:** `the-heros-journey` and `archetypes-in-stories` go; letters and workplace pieces, skimming and scanning, sports columns and headlines stay only as instances of W.1 to W.3 or RI; the grade-9 units of everyday words and phrasal verbs move to B1 and B2; word batches in grades 10 to 12 with no reading behind them give way to the academic and domain words of the grade's reading.

### 16.4 Changes Across Grades

- **Kindergarten.** A course `english-kindergarten`: concepts of print, rhyme and syllables, onset and rime, isolating and changing sounds, listening to read-aloud stories and information, parts of a book, question words and prepositions, sorting words, and drawing and telling an opinion, facts and an event.
- **Foundational skills to grade 5.** `english-phonics` gains oral blending and segmenting, long and short vowels by ear, endings, r-controlled vowels, the remaining vowel teams, soft c and g, two-syllable words and suffixes; grades 3 to 5 gain decoding multisyllable words; each grade from 1 to 5 reads a grade-level passage aloud, timed, against a target of words correct per minute.
- **Complexity and whole works.** Each passage carries a readability measure from a published formula, with a band per grade set at first from the CCSS expectations and calibrated later; passages grow toward the length of a chapter; a reading unit can be a whole work read in order. Where CCSS names works, the public-domain originals are read: myths and Bible stories in grade 8, a whole play of Shakespeare and the seminal speeches of the United States in grades 9 and 10, its founding documents, foundational American literature, Federalist No. 10 and a Supreme Court opinion before 1929 in grades 11 and 12.
- **Writing.** Grades 1 and 2 gain short judged pieces of the three types; from grade 3 each grade has a research project over several sessions and pieces planned, drafted, revised and published; lengths follow W.4.6 to W.6.6, a page of about 250 words, and from grade 6 the three pages are the floor of each grade's longest piece (`content/english/src/writing-lengths.ts`).
- **Speaking and listening.** Each grade gains an oral report or presentation, a talk judged by a model (§9.4), and, from grade 6, evaluating a recorded speaker.
- **Illustrations in kindergarten to grade 3.** Some illustrations carry content, so that what a picture adds can be taught (RL.7, RI.7).

### 16.5 The Levels Against the Ministry's Standards

| Stage of school | Words, cumulative | Reading outside class, cumulative | Our level | Of its list taught by our level |
| :--- | ---: | ---: | :--- | ---: |
| Level 1, grades 3 and 4 | — | 1,500 to 2,000 words | Pre-A1 | — |
| Level 2, grades 5 and 6 | about 500 | 4,000 to 5,000 words | A1 | 100% |
| Level 3, grades 7 to 9 | about 1,600 | 150,000 words by grade 9 | A2 | all but one of the words beyond level 2 |
| Senior required | 2,000 to 2,100 | 45,000 words in the course | B1 | all of its new words by B1 |
| Senior selective required | 3,000 to 3,200 | 100,000 words in the course | B2 | all of its new words by B2 |
| Senior electives for raising the level | 4,000 to 4,200 | — | C1 | — |

The shares compare the lists of the two standards with the words our vocabulary topics teach. Even after B2, 202 words of the compulsory list are not taught, many of them basic (activity, basket, diary) or the names of countries and peoples. The lists use British spellings with American ones beside them, and both are accepted.

- **Words.** A1 to B2 each complete the list of their stage, in batches on the stage's themes; the Ministry lists no phrases, so phrases come from the themes and texts.
- **Grammar.** The grammar items of each stage sit in its level; added are the future in the past (senior required), the analysis of long sentences by their phrases (senior selective required) and, for speakers of Chinese, where English grammar differs from Chinese.
- **Themes and text types.** Each level's units cover the themes of its stage under the three contexts of the standards, people and themselves, people and society, and people and nature, and its passages the text types the stage lists.
- **Reading volume.** Each level offers at least the reading its stage asks for (§5).

### 16.6 The New Topics

Every new topic is written to the teaching standard from the start: an introduction with its own instance, explanations that teach with an instance and end with a warning, solutions in steps that end with a check, and choice solutions that say why each other option is wrong. **[J]** marks a topic judged by a model, **[S]** one answered aloud: reading aloud is checked by rules, and the presentations are talks judged by a model (§9.4).

- **Kindergarten:** `concepts-of-print`, `hearing-rhymes`, `hearing-syllables`, `onset-and-rime`, `isolating-sounds-in-words`, `changing-a-sound-to-make-a-word` (the child hears a recording and picks a picture, or types a letter, a word or a number, so these need no speech judgment), `kindergarten-listening-<unit>`, `parts-of-a-book`, `storybook-or-poem`, `question-words`, `common-prepositions`, `sorting-words-into-groups`, `drawing-and-telling-an-opinion` [J], `drawing-and-telling-facts` [J], `drawing-and-telling-what-happened` [J].
- **Phonics:** `blending-and-segmenting-sounds`, `long-or-short-vowel` (the child hears a recording, the sounds of a word one by one or a whole word, and picks a picture or types a word, a number or *long* or *short*, so these need no speech judgment), `reading-words-with-endings`, `spelling-words-with-endings`, `reading-r-controlled-vowels`, `spelling-r-controlled-vowels`, `reading-more-vowel-teams`, `spelling-more-vowel-teams`, `soft-c-and-g`, `reading-two-syllable-words`, `reading-words-with-suffixes`; for grades 1 to 5 `reading-a-passage-fluently-grade-<n>` [S], and for grades 3 to 5 `reading-multisyllable-words`.
- **Grade 1:** `central-message-of-a-story`, `words-for-feelings-and-senses`, `who-is-telling-the-story`, `comparing-two-characters-experiences`, `how-two-things-are-connected`, `headings-and-table-of-contents`, `pictures-or-words`, `reasons-an-author-gives`, `two-texts-same-or-different`, `writing-an-opinion-sentence` [J], `writing-facts-about-a-topic` [J], `writing-what-happened` [J], `verbs-that-match-the-naming-word`, `joining-with-but-or-so-because`, `words-that-tell-where-and-when`, `commands-and-exclamations`, `commas-in-dates-and-lists`, `using-the-sentence-to-find-meaning`, `endings-that-change-a-word`, `sorting-and-defining-words`, `look-peek-and-stare`, `this-that-these-and-those`, `describing-with-details` [S]; moved down: fiction and nonfiction, the main topic, possessives, the past with -ed.
- **Grade 2:** `sound-and-rhythm-in-poems`, `characters-see-it-differently`, `the-focus-of-each-paragraph`, `why-the-author-wrote-it`, `reading-a-diagram`, `reasons-that-support-a-point`, `writing-an-opinion-with-reasons` [J], `writing-a-how-to-or-report` [J], `writing-a-story-with-an-ending` [J], `fixing-my-sentences`, `capitals-for-holidays-and-places`, `rearranging-a-sentence`, `telling-about-an-experience` [S]; moved down: the lesson of a story, two versions of a story, steps in a procedure, text features, two texts on one topic, collective nouns, reflexive pronouns, adjectives and adverbs, compound words, context clues, dictionaries and glossaries, formal and informal English.
- **Grade 3:** `my-view-and-the-narrators`, `my-view-and-the-authors`, `stories-in-a-series`, `what-the-pictures-add`, `spoken-and-written-english`, `a-short-research-project-grade-3` [J], `giving-a-short-report` [S].
- **Grade 4:** `relative-pronouns-and-adverbs`, `writing-a-one-page-report` [J], `a-short-research-project-grade-4` [J], `presenting-a-report-grade-4` [S]; moved down: theme, words from names and myths, text structures.
- **Grade 5:** `theme-of-a-story-or-poem`, `figurative-language-in-context`, `how-the-narrator-shapes-events`, `pictures-and-media-in-a-story`, `dialects-and-registers-in-stories`, `a-research-project-from-several-sources` [J], `presenting-an-opinion` [S].
- **Grade 6:** `citing-several-pieces-of-evidence` (the grade-7 deepening), `reading-and-hearing-a-story`, `information-in-several-media`, `how-a-scene-or-stanza-fits`, `nonstandard-and-standard-english`, `checking-a-word-in-a-dictionary`, `word-relationships`, `a-short-research-project-grade-6` [J], `following-a-speakers-argument`, `presenting-claims-and-findings` [S]; moved down: citing textual evidence, objective summary.
- **Grade 7:** `how-a-sonnet-or-soliloquy-works`, `a-story-and-its-film`, `a-basic-citation`, `a-research-project-with-follow-up-questions` [J], `delineating-a-speakers-argument`, `delivering-a-persuasive-speech` [S]; moved down: kinds of sentences with compound-complex added, allusion, comparing texts on a topic, avoiding plagiarism.
- **Grade 8:** `comparing-the-structure-of-two-texts`, `theme-in-plot-and-character`, `analogies-and-allusions-in-word-choice`, `print-or-video-or-audio`, `connotation-and-denotation`, `a-research-project-grade-8` [J], `evaluating-a-speakers-argument`, `presenting-an-argument` [S]; the myths and Bible stories of RL.8.9 read in public-domain form.
- **Grades 9 and 10:** `reading-a-seminal-us-speech`, `a-text-in-two-mediums`, `how-an-author-transforms-a-source`, `reading-a-whole-play`, `a-literary-analysis-of-a-whole-work` [J], `a-sustained-research-paper-grade-10` [J], `evaluating-a-recorded-speech`, `presenting-findings-grade-10` [S]; moved down: the explanatory essay, MLA and APA citation, absolute phrases; moved to the levels: the everyday word and phrasal-verb units of grade 9.
- **Grades 11 and 12:** `reading-a-founding-document-in-full`, `reading-the-federalist`, `reasoning-in-a-supreme-court-opinion`, `foundational-american-literature`, `writing-about-american-literature` [J], `two-productions-of-a-play`, `how-an-ending-shapes-a-work`, `themes-that-interact`, `understatement-and-sarcasm`, `figures-of-speech-and-their-role`, `hyphenation-conventions`, `a-sustained-research-paper-grade-12` [J], `evaluating-a-speakers-stance-and-rhetoric`, `presenting-a-perspective` [S], `presenting-with-digital-media` [S]; moved up: contested usage.
- **Levels:** word batches that complete each stage's list; `the-future-in-the-past`, `analyzing-long-sentences`, `english-and-chinese-grammar-compared`.

Comparing productions of a play, or a text with its film, needs recordings we may use; until they exist, those topics compare a text with a written account of a production.

# English Development Plan

> English | [简体中文](english-development-plan.zh-CN.md)

This document turns the design in [English Curriculum](english-curriculum.md) into milestones: what to change, in which files, how each is checked, and which results allow the next stage to begin. The design document says what English is; this one says in what order it gets built.

---

## 1. How the Work Is Organized

| Stage | Delivers | Needs from outside | Ends at |
| :--- | :--- | :--- | :--- |
| 0 Preparation | Decisions, reviewers and a deployed platform | Reviewers, legal advice | Gate G0 |
| 1 First slice | Grammar, sentence writing and words for grades 3 to 8, judged by rules | Pilot learners | Gate G1 |
| 2 Reading and writing | Graded reading, knowledge units, paragraphs and essays judged by AI | Gold sets, model keys | Gate G2 |
| 3 Level courses | A1 and A2 by themes with all four skills, then B1; audio, recording, S1 to S4 | Speech vendors, synthetic calibration sets | Gate G3 |
| 4 Conversation and both ends | S5 and S6 on the voice service, phonics, college writing, exam courses | The Kubernetes cluster | Each course meets its criteria |
| 5 Fit for self-study | Every course taught to a learner alone: words heard, a child's courses read aloud, options and pools of Chinese's standard, pictures | Teachers to read samples | Gate EG10 |
| 6 The course graph | The stage of each level, C1 and C2, the adults' route, and exam courses in steps for Zhongkao, CET, IELTS, TOEFL and Cambridge | Open word lists | Each course meets its criteria |

```text
G0 ─► E1 first slice ─► G1 ─┬─► E2 reading ──────────┐
                            ├─► E3 AI writing ───────┴─► G2 ─► E4 level courses ────► G3 ─┬─► E5 conversation
                            │                                                             ├─► E6 phonics
                            └── P6 mobile task players (needed by E4.7)                   └─► E7 college and exams
```

**Rules for every milestone.**

- Each stage leaves mathematics untouched: its tests, its content and its learners' state behave as before.
- Nothing is built before its stage needs it. The first slice has no AI, audio or new Cloudflare product.
- Thresholds marked *starting* are first values to confirm with data, as with the engine's parameters.
- Work is sized rather than dated, because the longest waits are for people: **S** is a few commits in one package, **M** spans several packages, and **L** is a new service or a large body of content.
- Each milestone updates the documents it changes, in both languages, as [AGENTS.md](../AGENTS.md) requires. A finished stage updates [Roadmap](roadmap.md).

## 2. Stage 0: Preparation

| Id | Work | Size | Done when |
| :--- | :--- | :--- | :--- |
| E0.1 | Deploy the site Worker to Cloudflare and the API server to the cluster with `deploy/k8s`; the lesson and the measurements remain | M | A test account completes a lesson in production, and the API server's startup, memory and latency are measured ([Roadmap §2](roadmap.md#2-risks-and-open-items)) |
| E0.2 | Find an English teacher of grades 3 to 8 to review content, and a Chinese-speaking reviewer of explanations | S | Named people have agreed |
| E0.3 | Get legal advice on minors' text and recordings in each [first market](minors-data.md#4-market-rows) | S | Written advice on consent, retention and vendors, answering the questions in [Minors' Data](minors-data.md#13-enforcement-in-code-and-what-comes-when); speech and AI stages depend on it |
| E0.4 | Fix each course's id and name. Course ids are unique across subjects and never change | S | Each course's id is in its outline in `docs/english-courses/` |
| E0.5 | Choose word and frequency sources whose licenses allow use, and record them | S | `content/english/SOURCES.md` lists each source and its license |

**Gate G0.** The platform runs in production, a reviewer has agreed, and the legal question has an owner. Stage 1 can begin writing before E0.1 finishes, but its pilot cannot.

## 3. Stage 1: First Slice

### E1. Goal

The 41 topics of [§11 of the design](english-curriculum.md#11-first-slice), from compiler to real learners, testing whether mastery learning and implicit repetition work in English.

### E1.1 Subject Skeleton (M)

| Work | Files |
| :--- | :--- |
| Checkers and helpers of the subject | New `libs/subject-english` |
| Content package with `compileEnglish()`, shards and tests | New `content/english`, following `content/math` |
| Claiming and hand-over of courses | New `content/english/PROGRESS.md` |
| The subject compiled in the API server beside mathematics | `apps/server/src/main.ts`, `apps/server/package.json` |
| Tools that only know mathematics take a subject | `tools/simulate`, `tools/audit` (`compileMath`, `docs/math-courses`), with outlines in new `docs/english-courses` |

**Done when** a course of two placeholder topics appears in the catalog beside mathematics and a lesson completes in development against the API server, with both subjects compiled in its one process (`Registry` keeps the indexes of the two subjects used last).

### E1.2 Core Additions (M)

| Work | Files | Why |
| :--- | :--- | :--- |
| `CourseDef.explanationLocale`; the server reads lessons, problems and verdicts in that locale, and the interface keeps its own | `libs/content`, `libs/api` | Native courses explain in English whatever the interface language |
| A sampling rule of `content/english` that rejects an unescaped `$`; `\$` already writes a literal one | `content/english` | Text is Markdown with TeX between `$…$`, so `It costs $5 or $6` would render as math |
| Item bank helper: pick by seed, with the options and the sentences shuffled by seed | `libs/subject-english` | English has no random numbers to generate from |
| Input `order`: arrange a list by moving items; the response lists the indexes | `libs/content`, `libs/proto`, `apps/web` | `ordering-sentences-in-a-paragraph` |

Audience, audio and reading tasks are not added here; they wait for the stages that use them.

### E1.3 Checkers (M)

The core `text` checker lowercases its input and collapses whitespace, so it cannot judge capitals or punctuation. `libs/subject-english` adds:

| Checker | Accepts | Used by |
| :--- | :--- | :--- |
| `sentence` | Any listed sentence, exact in case and punctuation, normalizing only whitespace and curly quotes | Conventions and fixing errors |
| `sentence-pattern` | Sentences matching a pattern with alternatives and optional parts, such as `The dog barked(,) because it heard a noise.` | Combining and expanding |
| `word-form` | A word with the right form and spelling, with `same` so listed misspellings get feedback of their own | Words |

Tests include for each checker: accepted variants, near misses, Unicode punctuation and the mistakes listed by generators. A combining exercise names its connective and supplies its clauses, so that the accepted sentences can be listed in full. A learner's valid sentence that is rejected is a defect of the item: the pilot reports these (E1.6).

### E1.4 Content (L)

Written in this order, because each group is the prerequisite of the next and the first group tests the authoring kit:

| Order | Topics | Review |
| :--- | :--- | :--- |
| 1 | `subjects-and-predicates`, `complete-sentences-and-fragments`, `coordinating-conjunctions`, `expanding-with-because-but-so`, `base-words-and-affixes` | The reviewer reads all of them and the kit changes before anything else is written |
| 2 | The rest of grammar (14 topics) | Sampled by the reviewer |
| 3 | The rest of writing (12 topics) | Sampled by the reviewer |
| 4 | The rest of words (10 topics) | Sampled by the reviewer |

Each topic has 2 to 4 knowledge points, an item bank large enough to pass sampling and rarely repeat within a lesson (at least 8 items), wrong responses for every generator, and explanations in both locales. Passages and sentences are original. A content lint rejects items above the course's word level, once a word list exists.

**Done when** all 41 topics compile, generators pass `sampleGenerators`, the reviewer's defects are fixed, and encompassing weights have a recorded reason.

### E1.5 Simulation (S)

`tools/simulate` runs simulated students through the course. It checks that they finish, with fewer explicit reviews per topic than a mathematics course of the same breadth, and that no topic is unreachable or starves its dependents. English has a sparser graph in places, so unusual results lead to looking at the edges first. Since grade 1 was brought to the standard, a typical student learns 75 of its topics, with the reading units, and needs 3.26 explicit reviews per topic, against 3.88 on 3rd Grade Math, whose 86 topics are of similar breadth; the test runs both courses with the same students and compares them. Most reviews fall on word and reading topics that no later topic of the grade practices yet. Weights are not raised to improve this number.

### E1.6 Outside Test and Pilot (M, mostly waiting)

| Work | Files or owner |
| :--- | :--- |
| A paper test written without the platform's items, in two equivalent forms | Reviewer |
| Report rejected responses that a person judges correct, as well as what it reports today | `tools/pilot` |
| Recruit 20 to 30 learners of grades 3 to 8 with guardians' signed consent, as [Minors' Data](minors-data.md#13-enforcement-in-code-and-what-comes-when) requires; run four weeks | The project owner |
| Weekly report, fixes and observed sessions, as in [Roadmap §3](roadmap.md#3-pilot) | Team |

**Gate G1.** Stage 2 begins when:

1. Learners improve on the outside test.
2. Valid sentences are rarely rejected: under 2% of responses (*starting*).
3. Learners keep to a pace near the simulated one.

If learners do not improve, the next work is on the method, not on more content. Decide together with the reviewer whether the cause is the content, the graph or the approach.

## 4. Stage 2: Reading and Writing

E2 and E3 are independent and can run at once. First, a short spike settles what [§13.6 of the design](english-curriculum.md#136-to-confirm-before-building) leaves open:

| Spike | Done when |
| :--- | :--- |
| `cf` can declare the AI binding and Rate Limiting | Deployed in a test Worker, or a workaround is chosen and documented |
| pi-ai in the API server with real providers, through AI Gateway | Tool calls, invalid arguments, cancellation and streaming checked against real models; bundle size and startup measured |

### E2. Graded Reading and Knowledge (L)

| Id | Work | Files |
| :--- | :--- | :--- |
| E2.1 | `PassageDef`: text, level, depended topics and words, questions; a lexicon, with compiler checks | `libs/content`, `docs/content.md` |
| E2.2 | Share of known words per learner, a pure function with a parameter starting at 98% | `libs/engine`, `docs/learning-engine.md` |
| E2.3 | Task kind `reading` and event `reading`, with XP for time and partial credit to dependencies; frontier, reviews and quizzes stay as they are | `libs/engine`, `libs/proto`, `libs/db`, `libs/api` |
| E2.4 | Passages already read are not offered again as comprehension checks; replay yields the same state | `libs/engine` |
| E2.5 | Reading player, with reading time and blown-off detection | `apps/web` |
| E2.6 | Grades 3 to 5 reading, starting with 2 or 3 knowledge units of about 10 passages | `content/english` |

**Done when** simulated students get reading tasks in a sensible share of their time, replay reproduces state, and a pilot group reads without being flooded by unknown words. The pilot also tests the 98% parameter.

**Built ahead of G1.** The project owner chose to build E2.1 to E2.6 before the pilot of Stage 1. E2.6 has six knowledge units, Water on Earth, How Plants Live, Life on the Nile, Weather and Climate, The Human Body and Our Changing Earth, of 10 passages each. Ahead of E2 as well, rule-judged reading skills have 15 topics and two knowledge units of their own, How Animals Survive and Stories and Fables, of 10 passages each; literature and argument for grades 6 to 8 have 9 topics and two units, Tales and Poems and Making the Case; and rhetoric for grades 9 to 12 has two units, Voices of Persuasion and The Writer's Craft. The level and grade courses offer all of these units. E2's pilot still waits for G1.

### E3. AI Judgment of Writing (L)

| Id | Work | Files |
| :--- | :--- | :--- |
| E3.1 | Criteria, routes and prompts, and a `respond` tool; each quotation must be found in the learner's text or the result is rejected; tests on `faux` | New `libs/judge` |
| E3.2 | Judgment in the API server on the learner's poll: a lease per judgment, retries, a calibrated backup, and a limit of time | `libs/api` |
| E3.3 | Table `judgment`: answer, status, criteria and quotations, criterion version, model, prompt version, tokens, cost. `answer` gains a pending state and a score | `libs/db` |
| E3.4 | `SubmitAnswer` returns pending for an AI-judged item, and `GetSession` shows the verdict. The session waits for it. The event is appended only with the verdict, so replay never calls a model | `libs/proto`, `libs/api` |
| E3.5 | Item type without a `canonical` answer but with a model answer; length limits per level instead of the 2,000 characters in `CheckerRegistry` | `libs/content` |
| E3.6 | Attempts on one item: feedback with at most two points, rewriting, and passing on the revision | `libs/api`, `apps/web` |
| E3.7 | Writing player: a long text field, draft saving, waiting state, marked quotations | `apps/web` |
| E3.8 | `tools/calibrate`: gold sets from texts written to a plan and read blind, a route run on its judge's whole gold set, agreement per criterion and the calibrations it records | New `tools/calibrate` |
| E3.9 | Limits per learner, AI Gateway logs with no learner text, a cost alarm; learner text kept in clearly delimited data, with prompt injection tests | `libs/judge`, `libs/api`, Cloudflare |
| E3.10 | Sampled human checks of live verdicts, tracking drift per route | `tools/calibrate` |
| E3.11 | Tables and checks for providers, routes and the [vendor register](minors-data.md#12-vendors), with no provider in the code. `tools/calibrate` writes them at first; then a platform administrator role and an [admin console](english-curriculum.md#131-ai-models) with write-only keys and a change log | `libs/db`, `libs/api`, `apps/web` |

**Built so far.** E3.1 to E3.8 and E3.11 are built and tested on pi-ai's `faux` provider. A judgment runs inside `GetJudgment`, which the waiting client polls every 2 seconds, rather than in a Workflow: the `judgment` row holds the lease, the tries and the next time to try, so any request can carry it on, and the session needs no other process. A text passes at 0.75 of its criteria met (*starting*) and may be rewritten once. `tools/calibrate` judges each gold text on one criterion alone, twice at most, counts a text it could not judge against the route, and passes the route by the pooled agreement of its judge's gold labels ([English curriculum §8.3](english-curriculum.md#83-ai-judgment)). W2 has `expanding-ideas-in-your-own-words` and `combining-sentences-in-your-own-words`, judged on meaning after the rule-checked combining topics; W4 has `writing-a-paragraph`, `writing-an-opinion-paragraph` and `writing-a-how-to-paragraph`. W5 starts with seven moves of an argument essay, each judged on its own within the session: a thesis statement, an outline, a body paragraph with evidence, a counterclaim paragraph, an introduction and a conclusion, a revision, and a paragraph of literary analysis. The whole essay follows them, `writing-an-argument-essay`, after revising a draft in grade 8: it is handed in at once, which ends its session, and a model judges it afterwards on a thesis, two supported reasons, an answered counterclaim, a conclusion and the order of its paragraphs, with no rewrite; the verdict shows on the essay's page and on the dashboard. A learner whom no live route may serve never gets them. Of E3.9, the limits per learner, the record of every call with its cost, the budgets per provider and the cost alarms are built ([Admin Console](admin.md) §5). So are calls through AI Gateway that log no learner text, and the injection probes: the learner's text is fenced with every fence tag removed from it, in any bracket, and a route that a probe moves never passes calibration. E3.10 is built in the console rather than in `tools/calibrate`, since a person checks there with the access logged: 5% of finished judgments are sampled, checked blind, and compared with each route's calibration, with an alarm on drift ([Admin Console](admin.md) §5).

**Failure behavior.** A failed judgment is never a failed answer. The learner sees that judging is delayed and can go on to other courses. Only one session per course can be active, so a learner cannot proceed in this course until the verdict arrives. A judgment that is still failing after its time limit lets the learner rewrite or skip with no result.

**Waiting targets (*starting*).** 95% of W2 and W4 verdicts within 30 seconds. An essay in W5 ends its session on submission and shows the verdict later.

**Content, in order.**

1. **W2 meaning checks** on the combining topics of the first slice, the cheapest and most checkable.
2. **W4 paragraphs**, one move at a time, in grades 3 to 8.
3. **W5 essays**, with outline, draft and revision, in grades 6 to 12.

W6 belongs to E7.

**Calibration.** A judge's gold set is texts written by a model to meet or miss each criterion, read blind by a second model, with every disagreement with the plan settled (`calibrate --sheet` and `--merge`). A route passes on the pooled agreement of all the judge's gold labels, at least 300 with a Wilson lower bound of 85%, and serves each criterion with at least 5 labels whose own upper bound is not below 85% (*starting*); a criterion on which the blind judge agrees with the plan for fewer than 80% of its texts is reviewed first for an unclear question. A change of model, prompt or criterion version repeats this.

The first sets are built for grades 3 to 5: [content/english/calibration](../content/english/calibration/README.md) holds 301 texts on the 29 judged topics of those grades, 851 planned labels on 93 criteria, each text at least as long as its task asks. Read blind by Claude and settled, they are the first gold set of the judge `writing`, 845 gold labels; the sets grow with the courses.

**Gate G2.** Stage 3 begins when:

1. Every live route has passed calibration.
2. Sampled checks show no drift.
3. The cost per active learner per month is measured and acceptable.
4. Learners improve on an outside writing test scored blind by people.

## 5. Stage 3: Level Courses

### E4. A1 to B1 by Themes, with Listening and S1 to S4 (L)

The courses are built by level, in units on themes, with every skill learned together ([§6 of the design](english-curriculum.md#6-courses)). E4.8 to E4.10 need neither audio nor recording, so they start at once, alongside E2 and E3; listening and speaking join each unit as E4.3 and E4.7 land.

| Id | Work | Files | Done when |
| :--- | :--- | :--- | :--- |
| E4.1 | `audience` on knowledge points; `explanationLocale: "zh-CN"` courses | `libs/content`, `apps/web` | An adult beginner and a child see different examples in a test course |
| E4.2 | Audio on problems and explanations: an offline synthesis script with a reviewed voice, files in R2 named by content hash, a compiler check that each file exists | `libs/content`, new `tools/audio`, `apps/web` | Audio is cached and plays on slow networks |
| E4.3 | S1 listening, shipped first because it needs no microphone | `content/english` | Sound-discrimination topics pass sampling, with reviewers' checks of each audio file |
| E4.4 | Recording on the web, sent in the answer and heard within the request, never stored, with the `speech` consent of [Minors' Data](minors-data.md#9-text-and-speech) and a microphone check; learners can turn speaking off | `apps/web`, `libs/api` | No recording is kept, the words heard are emptied on schedule, and learners without a microphone never get stuck |
| E4.5 | Speech interface behind `libs/judge`; a test of each speech-to-text service with 200 recordings of grammatical errors, for silent correction | `libs/judge`, `tools/calibrate` | The S4 service is chosen, or S4 is cut if none preserves errors |
| E4.6 | Pronunciation comparison of [§13.2 of the design](english-curriculum.md#132-recorded-speech): Synthetic clips read right and with one sound changed through SSML phonemes in voices of several accents, Chinese speakers' English among them, labeled by how they were made | `tools/calibrate` | A vendor is chosen, or target-word recognition replaces it for S2 |
| E4.7 | S2, S3 and S4 with low-confidence retries, on the web, then on mobile once P6 task players exist, using native recording | `apps/web`, `apps/nsh` | Low confidence asks for another recording and counts no failure, tested for each level |
| E4.8 | Themed units and the strand of each topic in the content model, checked by the compiler | `libs/content`, `docs/content.md` | A topic without a strand, or a unit whose reading or conversation its course does not offer, fails to compile |
| E4.9 | A1 and A2 in themed units: each unit a batch of words, one or two grammar points, passages and writing from sentences to a paragraph; the topics already built regrouped by id, new ones added for each theme, with the topics for speakers of Chinese (articles, tense, plurals, th, r and l) | `content/english` | Each course compiles and is reviewed, and every unit has words, grammar, reading and writing |
| E4.10 | No course is built by skill: the level and grade courses hold every topic of the first slice and of the reading skills | `content/english` | Every such topic is in a level or grade course |
| E4.11 | Listening (S1) and speaking (S2 to S4) in every unit of A1 and A2 | `content/english` | Every unit has listening and speaking topics that pass sampling |
| E4.12 | The conversation as a unit's last task: prerequisites on the unit's topics, offered at the end of the path as an optional task once its rubric is calibrated (E5.12) and it can be had | `libs/content`, `libs/engine`, `libs/api`, `apps/web`, `apps/nsh` | A learner who has learned a unit's topics sees its conversation on the path, marked optional; done, it leaves the path; skipped, it leaves for good with nothing lost |
| E4.13 | Balance across strands: simulated students measure the time each strand gets in A1 and A2; a target share per group of topics enters the engine only if a strand drifts more than 10 points from its share (*starting*) | `tools/simulate`, `libs/engine`, `docs/learning-engine.md` | Each strand stays within 10 points of its share in simulation, with or without the parameter |
| E4.14 | B1 on the same plan | `content/english` | The course compiles, is reviewed, and is balanced in simulation |
| E4.15 | Pilot of A1 and A2 with Chinese-speaking adults and other first languages, using an outside listening and speaking test | Team | Gate G3 |

**Built so far.** Of E4.2, the passages read aloud: `tools/audio` makes recordings with a reviewed voice, Azure AI Speech's `en-US-Ava:DragonHDLatestNeural` at 10% below its usual speed, named by a hash of the SSML they are made from, and both apps play them above the text ([Content §11](content.md#11-english)). All 1,204 passages, about 37 hours, are recorded and uploaded to the R2 bucket `greatacademy`. The same voice reads 3,675 words and 10,934 sentences that problems play with their solutions, and the 154 conversations' openings, made as WAV for the voice service; `en-US-AvaNeural`, which follows IPA, says the sounds of 159 phonics words one at a time. All are recorded and uploaded. 78 passages of B1, B2, FCE and IELTS are read in a British or Australian voice and spelled the British way, and both apps name the accent beside the player. Instead of a compiler check, a test fails on a listed recording that the content no longer asks for.

E4.3 and the listening of E4.11: problems play recordings before the answer whose words stay hidden until the solution, in both apps. Five pair topics, one in each of the first five units of A1, tell apart sounds that speakers of Chinese merge: *ship* and *sheep*, *bad* and *bed*, *light* and *right*, *think* and *sink*, *win* and *wing*. Every unit of A1 to B2 has a listening topic: which of its words a sentence says, and questions about short dialogues and announcements on its theme, 1,838 of them, read by a woman's and a man's voice. In the native grades 1 to 12, each of the 98 units with a reading unit has a listening topic that plays the unit's passages read aloud, without their text, and asks their questions. A test fails while any recording a problem plays is missing.

E4.4 to E4.7 and the speaking of E4.11: a spoken problem's answer is a recording, a 16 kHz mono WAV of at most 30 seconds sent with `SubmitAnswer`, which the API server has the learner's speech route hear within the request and keeps nowhere; the words heard are the answer's response, emptied after 30 days, and the call is recorded by its seconds ([Content §5](content.md#5-answers-and-checkers)). A recording shorter than 0.2 seconds, one the service fails to hear, or one heard with no words, or with confidence below 0.5 and words that would be wrong, asks for another and counts nothing, as does one heard with confidence below 0.75 and wrong, up to twice for a question, after which it counts (a service is often unsure of a single word said clearly, so the right words count whatever its confidence); the question asked again says what was heard; a learner may send 12 a minute and 300 a day. Both apps record, play the recording back and send it, and a learner can say they cannot speak now, for the day or until turned on again, which leaves a session waiting on a spoken question with nothing counted. Each unit of A1 to B2 has two speaking topics after its listening: its words said after a recording and its sentences read aloud (S2, S3), then questions on its theme answered aloud in a full sentence with a given word (S4), 92 topics in all. In the native grades, a topic of reading aloud follows each unit's listening (S3): sentences of 6 to 24 words, then stretches of 25 to 45 words from its passages, read at a speaking pace; pronunciation is not taught, but once a route assesses it, their reading is held to the same low bar as the levels'. A speech route is live only after calibration, the vendor register and the learner's `speech` consent allow it. E4.5 is built in `tools/calibrate` on 200 synthetic sentences with a learner's error and their corrections, each checked as heard against the sentence meant, as a spoken answer is: Azure AI Speech kept 99% of the errors (89.5% of the clips word for word; two, "The boy want" and "We buyed", heard as the correct sentence) and marked 99% of the correct sentences right, so it passes and answering aloud, which is `verbatim`, is offered with it; `stt`, which repeating and reading aloud need, showed the sentence given as phrases hiding 63 of the errors, so phrases now hold only names and compounds, and reading's checker counts a word added as one missed, with which it keeps 99% of the errors and passes, so repeating and reading aloud are offered with it ([curriculum §13.2](english-curriculum.md#132-recorded-speech)); learners' recordings are not collected for calibration, and the pilot report watches each live route instead ([curriculum §9.3](english-curriculum.md#93-judging-a-conversation)). Of E4.6 the comparison runs, on `pronunciation:<language>`, with its synthetic set: `clips.ts --sounds` reads 70 words, each right and with one sound changed through SSML phonemes (short and long vowels, th, v and w, l, r and n, s and sh, final consonants), by each of six voices of American, British, Australian, Indian and Chinese-accented English, labeled by how they were made, and keeps every clip read right and each changed clip that differs from the same voice's word read right and that a phoneme recognizer, wav2vec2, hears nearer the change: 420 and 320 clips; a route passes when the checker, at its low bar, passes 95% of those read right and fails 80% of those changed. Azure AI Speech's word scores failed 3% of the changed clips; its spoken phonemes, with a word failing when a sound scores below 50, pass 95.2% of those read right and fail 81.6% of those changed, so they are the measure (the curriculum, §13.2, gives the measures tried), and `pronunciation:en-US` passed that calibration on 2026-12-01 and is live; for other accents, repeating is checked by recognizing the target words, the fallback the plan allows. The texts for speaking are in the privacy notice, the children's notice, the retention schedule and the research form, drafted for counsel's review ([Minors' Data](minors-data.md#9-text-and-speech)).

**Gate G3.** Learners improve on the outside test, intelligible accented speech is rarely rejected (under 5%, *starting*), and legal review of recordings is complete in each market served. C1 and C2 then merge into the native courses as the design says.

## 6. Stage 4: Conversation and Both Ends

The three tracks are independent. E5 needs the cluster's details; E6 needs the audio and recording of E4.

### E5. S5, S6 and the Voice Service (L)

| Id | Work | Files | Done when |
| :--- | :--- | :--- | :--- |
| E5.1 | S5 retelling, judged by STT and AI coverage on the path of E3 | `libs/judge`, `content/english` | Coverage criteria pass calibration |
| E5.2 | Spike: Pipecat 1.15 or newer in a container, with a learner on a real phone connection; decide the license question for anything taken from Mavio | Scratch, then `apps/voice` | End-of-speech to first audio is measured in at least three regions |
| E5.3 | `apps/voice` with uv and pinned Python; `package.json` scripts run pytest, ruff and pyright, so that Nx sees it as any other project | `apps/voice`, `mise.toml` | `pnpm nx run-many -t typecheck test lint` includes it |
| E5.4 | Pipeline with faked speech services: voice activity, end of turn, barge-in, a longest pause by level, session limit | `apps/voice` | Tests pass with no network |
| E5.5 | Tickets, service credential and the session's messages; idempotent result writes | `libs/proto`, `libs/api`, `apps/voice` | Expired, forged and reused tickets are refused |
| E5.6 | `voice` in `compose.yaml`; a `SIGTERM` test during a session; a conversation with real services against the API server and the site run locally, **in containers only** | `compose.yaml` | Stopping the container refuses new sessions and lets the current one finish |
| E5.7 | Conversation player on the web, with a microphone check, captions and an end-of-session summary | `apps/web` | A session completes end to end locally |
| E5.8 | Image with weights inside; a script that builds and pushes by digest. The repository has no CI, so this is a `mise` task until it does | `apps/voice`, `mise.toml` | The image starts without downloading anything |
| E5.9 | `deploy/k8s`: the voice service's Deployment, KEDA, PodDisruptionBudget, NetworkPolicy and Ingress beside the API server's; locally rendered and validated only | `deploy/k8s` | `kubectl kustomize` and schema validation pass |
| E5.10 | The namespace `greatacademy` on the cluster: secrets, rollout during a session, scale-down under drain | Cluster | Rollout loses no running session |
| E5.11 | Load test for sessions per pod; WebSocket stability through Cloudflare and ingress-nginx for 20 minutes; measurements on mobile networks; decide if WebRTC is needed | Cluster | Capacity is recorded, and the transport decision is written into the design |
| E5.12 | The S6 criteria and each conversation's goals; calibrate them on transcripts a model writes to a plan, read blind into a gold set and spoken again by synthetic voices, and check the tutor in the same reading; add limits and costs | `libs/subject-english`, `content/english`, `tools/calibrate` | Routes pass calibration with no learner's recording and no person's rating |
| E5.13 | Production, a small learner group first, then wider; alarms on sessions, latency, errors and cost | `deploy/k8s` | Stable for a chosen period, with cost per minute measured |

**The cluster.** Kubernetes 1.33 on Talos in Hetzner Cloud's Hillsboro region, set up with Terraform, with Cilium, kube-prometheus-stack and KEDA 2.20; images in GHCR at `ghcr.io/greatacademy/api` and `ghcr.io/greatacademy/voice`; Secrets made by `deploy/k8s/keys.py` ([deploy/k8s](../deploy/k8s/README.md)).

**Built so far.** E5.8 and E5.9: `mise run k8s:push` builds the images for `linux/amd64` from committed code, pushes them and pins `deploy/k8s/kustomization.yaml` to their digests, and the voice image starts with no network; `mise run k8s:check` renders the namespace and validates it with kubeconform, KEDA's and the Prometheus Operator's resources included. KEDA scales on `voice_sessions_active`, which each pod reports at `/metrics`. The ingress admits only `/v1/conversation` on `voice.greatacademy.dev`, and the service refuses a ticket the API server's key did not sign. The rollout during a session waits for a deploy of E5.5 and E5.7.

E5.5 and E5.7: the content model has conversations (`ConversationDef`), and English offers one test conversation, `library-help-desk`, in A1. `ConversationService` lists a course's conversations with whether each can be had, signs a ticket with the API server's Ed25519 key (its raw 32 bytes, as `ga_voice.devkeys` prints them, or PKCS #8), and shows a session's result; the voice service calls `POST /voice/v1/turn` and `PUT /voice/v1/sessions/{id}/result` with its credential. The tutor's line comes from `converse` in `libs/judge`, prompt `conversation-1`, with the learner's lines redacted and fenced as data. A conversation is offered only to an adult, through a live, calibrated, priced route of use `conversation`; minors are not offered the `conversation` consent. The web player at `/$subject/talk/$conversationId` checks the microphone with a level bar, shows captions as they come, and ends with the reason, how often the learner spoke and the transcript. A conversation has run end to end locally: headless Chrome with a recorded microphone, the voice service in compose with scripted speech, the API server and the site in development, and a stand-in model. The apps have the same player (`apps/nsh/screens/Talk.tsx`), with the microphone and speaker in the app's own crate `apps/nsh/native/voice`: AVAudioEngine with voice processing on iOS, AudioRecord and AudioTrack on one session with the echo canceler on Android.

E5.12, the learner's side: each conversation has its goals and the four S6 criteria (`CONVERSATION_CRITERIA`), and `s6-unit-language` where it names its unit's words. Once the result is written, the API server judges the transcript in memory, each criterion alone on prompt `transcript-1` by its route of use `judgment` under the conversation scope, and keeps the share met with the result (`Session.score`, `Session.criteria`); notes, quotations and feedback are kept only with the transcript. No route is calibrated yet, so nothing is judged in production. `calibrate --transcripts` writes the transcripts to a plan: a model plays learners of four kinds against the tutor's route, the plans cycling through none missed, each criterion missed alone and each pair, so that every criterion fails in more than a third; they are then read blind into the gold set of the judge `transcript`, and the same reading checks the tutor. Writing and reading the sets, and speaking them by synthetic voices, remain.

### E6. Phonics (L)

Kindergarten to grade 2: the sound and print strand, then oral reading fluency (S3) and listening comprehension. This relies on E4.2 and E4.4, and on speech recognition tested with children. Sessions assume an adult nearby, so the guardian's experience is part of the work: a pilot must include guardians, and sign-in and consent flows may change.

**Built so far.** The side of phonics that needs no audio: the course `english-phonics` ([outline](english-courses/english-phonics.md)) teaches letters, ABC order, first and last letters, reading and spelling three-letter words with short vowels, reading and spelling words with the digraphs *sh*, *ch*, *th* and *ck*, reading and spelling words with consonant blends, reading and spelling words with a silent *e*, and reading and spelling words with the vowel teams *ee*, *ea*, *ai*, *ay* and *oa*, from 159 line drawings made for it, shown with a problem or as the options of a choice, 30 sight words read and spelled in short sentences, and 30 short sentences made only of what it taught, read and written. That completes the side that needs no audio. Sounds heard came with E4.2: each unit from short vowels to vowel teams plays a word to find among pictures of words that sound alike, then asks for its vowel, digraph or blend, or tells a word with a silent e or a vowel team from the short word it changes. Sounds spoken came with E4.4: each unit from short vowels to vowel teams has the child read picture words aloud, sounding them out, and a last topic reads decodable sentences aloud, six topics heard like the levels' reading aloud, with an adult nearby to press record.

### E7. College and Exam Courses (L)

- **College and beyond:** research writing, critical reading and W6, with optional human review. Human review is a product decision needing its own plan and prices.
- **Grades 9 to 12:** rhetoric and literature, using only works in the public domain.
- **Exam courses:** IELTS, TOEFL, Cambridge and Gaokao, as practice-only courses over existing topics. Questions, texts and word lists from the tests are never copied, and each test's format is checked against its current official description when the course starts.

Each course is complete when it compiles, passes sampling and review, has its AI routes calibrated, and has shown improvement on an outside test when it is the first of its kind.

### E8. Depth and Native Courses by Grade (L)

English had 652 topics and 1,599 knowledge points when the level, native and exam courses were done, against 4,100 and 12,144 in mathematics, and three or four school years of its native English held 580 to 908 XP of lessons, where a mathematics course of grades 4 to 8 holds 1,800 to 2,100 for one. `pnpm nx run audit:stats -- english` measures this. With the grade courses English has 1,969 topics and 4,633 knowledge points. Each grade course from 3 to 12 holds 119 to 136 topics and 1,730 to 1,930 XP for one school year; grades 1 and 2, for children who learn with an adult nearby, hold 48 and 40 topics and 492 and 424 XP of short lessons. Every judged knowledge point has at least 12 tasks, and every knowledge point checked by rules at least 30 distinct problems in 200 seeds. A play's stretches read its lines without its stage directions, and the items of listening and reading aloud are the questions and sentences of their unit's passages and grow only with the passages. The four exam courses hold 43 to 48 topics each and college writing 56, most of them reused from the level and grade courses.

- **E8.1 A floor first.** Every topic checked by rules has at least two knowledge points, from recognizing to producing; a knowledge point checked by rules has at least 30 distinct items (25 for words), a judged one at least 12 tasks; every solution names the rule and applies it in ten words or more; and the wrong options of a choice are explained where something can be said about them. Wrong options of the word topics are explained from the meanings of the words the levels teach. The statistics list what falls short.
- **E8.2 One course per grade** (curriculum §6.3), `english-grade-1` to `english-grade-12`, each with an outline in `docs/english-courses/` first, then its topics, reading units and conversations, then the course and simulated students. Grades 3 to 5 come first, then 6 to 8, then 9 to 12, then 1 and 2.
- **E8.3 Larger banks from templates.** A grammar knowledge point may draw its items from hand-written frames whose slots take words of a list, so its bank holds a hundred distinct sentences or more; every frame is read by its author, and a frame that can make an unnatural sentence is narrowed.

E8 is complete for a grade when its course compiles and passes sampling, the statistics show no knowledge point below its depth, simulated students finish it, and it has been reviewed.

### E9. The Standards, Requirement by Requirement (L)

Curriculum §16 maps the native courses against CCSS ELA and the levels against the Ministry of Education's English curriculum standards. This milestone closes the gaps it lists.

- **E9.1 The teaching standard.** A list `content/english/src/teaching-standard.ts`, as in mathematics and Chinese, names the topics written to the teaching standard, and a test checks them: an introduction with its own instance, explanations that end with a warning, solutions in steps that end with a check, and why each other option of a choice is wrong. Every new topic joins it when written; existing topics join it as they are rewritten, course by course.
  - Built: on 2026-12-01 every topic of the subject met the standard, and the list names all six strands instead of topics, so a new topic is held to it from the start.
- **E9.2 Core changes.** A readability measure on every passage, from a published formula, with a band per grade and level; reading units that are whole works read in order; judged pieces that span several sessions; minimum lengths per grade.
  - Built: each passage carries its Flesch–Kincaid grade level (`readability`, from `libs/subject-english/src/readability.ts`), and each course from grade 2 and each level a band for its middle passage (`content/english/src/readability.ts`): for the grades, the CCSS bands of that measure, 1.98 to 5.34 for grades 2 and 3, 4.51 to 7.73 for 4 and 5, 6.51 to 10.34 for 6 to 8, 8.32 to 12.12 for 9 and 10, and 10.34 to 14.2 for 11 and 12; for the levels, those of the grades read alongside them, Pre-A1 below grade 2, A1 the lower half of grades 2 and 3, A2 grades 2 and 3, B1 4 and 5, B2 6 to 8. Grades 6 and 9 to 12 read below their bands and are listed as such until their public-domain works lift them; a test holds every other course to its band.
  - Built: a reading unit can be one whole work (`ReadingUnitDef.work`, with its author and when it appeared), its passages the work's parts in order; both apps show above each passage the work, its author and date, and which part of how many it is.
  - Built: an essay is written over as many sessions as the learner needs. Its draft is kept on the server (`draft`, through `SaveDraft`) a few seconds after the text rests, and comes back with the question on any device; *Set aside for now* ends the session with nothing counted, and the essay's lesson is offered first until it is handed in. An essay whose judgment fails for good comes back as its draft.
  - Built: each grade's longest judged piece is held to the pages of W.4.6 to W.6.6, at 250 words a page: 250 words in grade 4, 500 in grade 5 and 750 from grade 6, and from grade 3 each grade has an essay written over several sessions (`content/english/src/writing-lengths.ts`). Grades 3 to 12 are listed as short of it until their grades gain those essays, and a test holds the rest.
- **E9.3 Native courses.** `english-kindergarten`, then the new topics and moves of grades 1 and 2 and of `english-phonics`, then grades 6 to 12 with their public-domain works, then grades 3 to 5 (curriculum §16.6). Topics marked for speech wait for E5.
  - Built: `english-kindergarten` with two units, *Sounds in Words* (rhymes, syllables, onset and rime, first and last sounds, changing a sound, answered by picking a picture after a recording or typing) and *Books and Words* (concepts of print, parts of a book, story, poem or book of facts, question words, prepositions, sorting words). Each unit closes by listening to three short stories or three texts of facts read aloud (`kindergarten-listening-<unit>`, without reading aloud, since a kindergartner does not read yet), and *Books and Words* ends with the three drawing-and-telling topics [J], told in a sentence or a few that the child types, dictates or tells an adult, judged on what they say and not their spelling.
  - Built: in `english-phonics`, blending and counting sounds in the *Blends* unit and telling a long vowel from a short one in the *Silent E* unit, both heard from recordings; then three units after *Vowel Teams*: *Soft C and G*, *Endings* (the base word of *hopping*, *baked* or *cried*, the ending a sentence's time asks for, and spelling with an ending by doubling a letter, dropping a silent e or changing y to i) and *Longer Words* (breaking a two-syllable word between its middle consonants, writing it from its parts, and the prefixes *un-* and *re-* and suffixes *-ful*, *-less*, *-ly* and *-er*). Two more units follow *Vowel Teams*: *R-Controlled Vowels* (*ar*, *or*, and *er*, *ir* and *ur*, three spellings of one sound) and *More Vowel Teams* (the long and short *oo*, *ou* and *ow*, *oi* and *oy*, *aw* and *ie*), each read and spelled from pictures; their words have line drawings until the agent of E10.7 redraws them in color. Grade 3 gains *Reading Words of Many Syllables*, shared by grades 3 to 5: breaking a long word into syllables, trying an open first syllable before a closed one, and reading a word by its prefix, base and suffix.
  - Built: grades 1 to 5 each close with *Reading Fluently* (`reading-a-passage-fluently-grade-<n>`) [S]: a stretch of the grade's passages, sized for about twenty seconds, read aloud with every word heard in order at the grade's pace, 40, 70, 90, 105 and 120 words a minute (*starting*, near the 25th percentile of the spring norms of oral reading fluency).
  - Built: grade 1 gains the topics of curriculum §16.6 but the one marked [S]: the message of a story, words for feelings and senses, who tells a story, two characters compared, how two things are connected, headings and contents, picture or words, an author's reasons, two texts compared; verbs that match, *this*, *that*, *these* and *those*, joining with *but*, *or*, *so* and *because*, words for where and when, commands and exclamations, commas in dates and lists; finding a word's meaning from its sentence, endings, sorting and defining, close words; and three judged pieces [J], an opinion, facts and what happened, of three to six sentences, typed or dictated. Each grade-1 unit gains a *Words* module. Fiction and nonfiction moves down from grade 3, and the main topic, possessives and the past with -ed from grade 2; text features moves from grade 3 to grade 2.
  - Built: grade 2 gains the topics of curriculum §16.6 but the one marked [S]: the sounds of a poem, characters who see it differently, what each paragraph is about, why the author wrote it, reading a diagram, the reasons for each point; capitals for holidays and places, moving the parts of a sentence, fixing one's own sentences (a word that changes, a missing ending, a pronoun), all three typed; and three judged pieces [J], an opinion with two reasons, a how-to or report, and a story with an ending, of one paragraph. Moved down: the lesson of a story, two stories compared, steps in a procedure, two texts on one topic, collective nouns, adjectives and adverbs, compound words, context clues and dictionaries and glossaries from grade 3, and reflexive pronouns and formal and informal English from grade 4, each now resting on grade-1 or grade-2 topics.
  - Built: grade 6 gains the topics of curriculum §16.6 but those marked [S]: how a scene, chapter or stanza fits the whole, reading a story and hearing or watching it, what each medium shows and what two show together, standard and nonstandard English (chosen and typed), checking a guessed meaning in a dictionary, and the relationships of words (item and category, part and whole, cause and effect); and its essay [J], *A Short Research Project*, a report of at least 750 words answering a question from three sources, written over several sessions. Citing textual evidence and the objective summary move down from grade 7.
  - Built: grade 7 gains the topics of curriculum §16.6 but the one marked [S]: citing several pieces of evidence that bear on an inference, how a sonnet's turn and couplet or a soliloquy shape their meaning (on sonnets of Shakespeare, Milton, Shelley, Wordsworth, Keats and Lazarus and soliloquies of Shakespeare, with the turning word typed), a story and its film (the film described in words), and a basic MLA citation (the works-cited entry chosen, the in-text citation typed); and its essay [J], *A Research Project with Follow-Up Questions*, of at least 750 words with citations, questions for further research and works cited. Moved down: simple, compound and complex sentences with their compound-complex step and comparing texts on a topic from grade 8, and allusion, now after words from myths, and avoiding plagiarism from grade 9.
  - Built: grade 8 gains the topics of curriculum §16.6 but those marked [S]: comparing the structures of two texts on one subject and what each does (the order of a short text typed), how a theme develops through plot and character, what an analogy or allusion adds to meaning and tone, the advantage and drawback of a medium for a topic, connotation among words of one denotation (the favorable word typed), and RL.8.9 read in public-domain form, *Stories of the Bible Made New*: lines of the King James Version beside modern stories that keep their pattern (the person behind each typed), after the myths of *How Modern Stories Use Old Tales*; and its essay [J], *A Research Project That Weighs Its Sources*, of at least 750 words, which judges the credibility of three sources and sets the weak one aside.
  - Built: grade 9 gains the topics of curriculum §16.6 but those of following a speaker and those marked [S]: how an author draws on and transforms a source, from Ovid in *Romeo and Juliet* to Homer in Tennyson's "Ulysses" (the source typed), and how each part of a whole play works (the act typed); Poe's "The Raven" whole, in three passages, a reading unit beside *The Writer's Craft*, with poem lines kept on the web; *Writing an Explanatory Essay*, moved down from grade 11 without needing historical documents first; and its essay [J], *A Literary Analysis of a Whole Work*, of at least 750 words, which traces one claim from a work's beginning through its turning point to its end, with models on eight works in the public domain.
  - Built: grade 10 gains the topics of curriculum §16.6 but those marked [S]: what a passage of a seminal U.S. speech does, from Henry and Washington to Douglass, Anthony, Roosevelt and Kennedy (the speaker typed), and which details accounts of one subject in different mediums emphasize (the medium typed); Lincoln's second inaugural address whole, in two passages, a reading unit beside *Voices of Persuasion*; absolute phrases, moved down from grade 11, and MLA and APA citation, moved down from grade 12 after *A Basic Citation*; and its essay [J], *A Sustained Research Paper*, of at least 750 words, which narrows a broad subject to a question of its own and answers it by bringing four sources together, with models on eight subjects.
  - Built: grade 11 gains the topics of curriculum §16.6 but those of following a speaker and those marked [S]: what each part of a founding document read in full does, from the Declaration to the Constitution and its amendments (the amendment typed); the problem and the remedy of a paper of *The Federalist* (its author typed); the steps of reasoning in a Supreme Court opinion (majority or dissent typed); how works of one period of American literature treat a theme (the movement typed); understatement and sarcasm (the device typed); and hyphenation; the Declaration of Independence whole, in three passages, a reading unit beside *A Century of Change*; contested usage moved up from grade 9; and its essay [J], *Writing About American Literature*, of at least 750 words, which argues how a foundational American work treats a theme and places it in its period and movement, with models on eight works from Irving to Crane.
  - Built: grade 12 gains the topics of curriculum §16.6 but those of following a speaker and those marked [S]: what a production's choices make of a play, from a Macbeth without witches to a Hamlet whose ghost only he hears (the element of production typed); how an ending, tragic, comic, twist, open or circular, shapes a work (the kind typed); how two themes of a work interact and where they meet; and figures of speech and their role, hyperbole, paradox, oxymoron, metonymy, synecdoche, apostrophe, antithesis and chiasmus (the figure typed); Kate Chopin's "The Story of an Hour" whole, in two passages, a reading unit beside *Literature Across Languages*; and its essay [J], *A Sustained Research Paper: Weighing the Sources*, of at least 750 words, which answers a question of its own from four sources of unequal worth and weighs each by its maker, date, purpose and audience, with models on eight subjects.
  - Built: grade 3 gains the topics of curriculum §16.6 but the one marked [S]: telling a narrator's view from one's own, with a reason from the story, and an author's view from one's own, agreeing or disagreeing with a reason; what two books of one series share and what changes, setting, plot or lesson; what a story's pictures add to its words, mood, character or setting; and spoken English turned into written English; and its essay [J], *A Short Research Project*, of at least 150 words, which answers a question from three short sources with the facts sorted into groups, with models on eight subjects; grade 3 leaves the list of grades short of their length.
  - Built: grade 4 gains the topics of curriculum §16.6 but the one marked [S]: relative pronouns, *who*, *whose*, *whom*, *which* and *that*, and relative adverbs, *where*, *when* and *why*; its essay [J], *Writing a Report of One Page*, of at least 250 words, with an introduction, three sections under headings and a conclusion, with models on eight subjects; and a short research project [J] that answers a question from three sources, one side to a paragraph, and ends with the list of sources, with models on eight questions. Theme, words from names and myths, and text structures move down from grades 5 and 6 into the course of grade 4; grade 4 leaves the list of grades short of their length.
  - Built: grade 5 gains the topics of curriculum §16.6 but the one marked [S]: the theme of a story from how a character responds to a challenge, and of a poem from what its speaker reflects on; figurative language read in its sentence, and the figure typed; how a narrator shapes events, what a narrator telling with *I* cannot know and how another character would tell the same events; what pictures, sound and motion add in picture books, graphic novels, audiobooks and films; and the dialects and registers of people in stories; and its essay [J], *A Research Project from Several Sources*, of at least 500 words, which answers a question from three sources, brings two of them together on a point and lists them, with models on eight questions. With grade 5, every grade from 3 meets its length and the list of grades short of it is empty.
  - Built: following a speaker in grades 6, 7, 8, 10 and 12 (SL.6.3, SL.7.3, SL.8.3, SL.9-10.3, SL.11-12.3), each after the grade's reading of arguments or, in grade 12, of tone and register: *Following a Speaker's Argument*, the claim, the reasons and the evidence of a student's talk, and which claim is left unsupported; *Evaluating a Speaker's Argument*, evidence that does not bear on the claim and the main gap in the reasoning (one example, cause from timing, a conclusion past the evidence, a biased sample) with what evidence would close it; and *Evaluating a Recorded Speech*, an adult's point of view, the fallacy it commits and the evidence it exaggerates or distorts; *Delineating a Speaker's Argument* in grade 7, the overall argument and its claims and which claim is least well supported; and *Evaluating a Speaker's Stance and Rhetoric* in grade 12, the stance, the unstated premise and the link that breaks, and what word choice, emphasis and tone are doing. Each has six talks with 24 questions, read by the device's voice without their text (`hear` in the content model), the text shown with the solution; recordings may replace the device's voice later.
  - Built: the topics marked [S] that judge what is said are talks (curriculum §9.4): one in each grade from 1 to 12 but grade 9, from *Describing with Details* in grade 1, said in 15 words within 30 seconds, to *Presenting with Digital Media* in grade 12, 120 words within two minutes, each after the writing it builds on, with a knowledge point, 20 tasks with model talks and four criteria of its grade, judged by `talk`. A talk is only said, never typed, is heard whole by fast transcription and needs the learner's speech and writing consents; until a route of `talk` passes calibration on talks written to a plan and spoken by synthetic voices, it is offered to no one. The gold set of `talk` is built, 282 talks read blind and settled into 1,093 gold labels, and so is the spoken check, `calibrate --spoken`, which a route must also pass (`spoken:talk`); running both waits for a route the admins choose.
- **E9.4 Levels.** Word batches that complete each stage's list, A1 and A2 first; the added grammar topics; units that cover the stage's themes and text types; reading volume per level.
  - Built: the grammar topics curriculum §16.5 adds, English and Chinese grammar compared in A2, where a sentence written the Chinese way drops a past form, a plural *-s*, an article or a verb; the future in the past in B1, *would* and *was going to* looking forward from a past moment; and the analysis of long sentences in B2, finding the core and naming the relative clause, participial phrase, appositive or prepositional phrase around it. The seven units of grade 9 that held only everyday words and phrasal verbs move into the units of B1 and B2 whose themes they serve. The Ministry's word lists are in `src/levels/ministry-words.ts`, levels 2 and 3 read from the scan of the compulsory standards and the senior list from the text of its PDF, and a test holds each level to how many words of its stage it may still leave untaught, a number that only falls. On 1 December 2026 A1 teaches every word of level 2, with nine topics placed in the units whose themes they share, 65 of their words moved down from A2 and B1 and 23 written new; A2 has twenty-six more topics of 291 words moved down from B1 and B2, and the two B1 topics of thinking and linking words, all of whose words are on the list of level 3, while the 33 B1 and B2 topics left short were refilled with 87 senior words; eighteen more A2 topics, placed in the units whose themes they share, and two words added to the wildlife topic teach 202 words of level 3 that no level taught, and *such* moves down from B1's *So and Such*; six more B1 topics and seven words added to B1 topics bring down the 61 senior required words B2 taught, and eight senior selective words refill the four B2 topics they left short; three A2 topics of continents, countries and the words for their people, beside the topic of countries and directions, and fifteen words added to A1 and A2 topics teach the 46 words of the 2017 base list that level 3 dropped, with *Olympics* added to *Olympic*, while the count reads *o’clock* as *o'clock* and *ice-cream* as *ice* and *cream*; four more B1 topics, of food, drink and celebrations, buildings and places, wild places and animals, and everyday talk, and *soccer*, *slide* and *tear* added to B1 topics teach 39 senior required words, and *stair*, *Wi-Fi* and *yoghurt* join *stairs*, *wifi* and *yogurt*; four more B1 topics, of how much and how soon, plans and choices, bases, figures and images, and people and public life, and *engine* added to the topic of inventions teach the last 37, so B1 teaches every senior required word and every level-3 word of 2017 dropped in 2022; five B2 topics of everyday things, parts of the body, meat and meals, kitchens, canteens and shops, around the house, and sewing and mending, teach 45 senior selective words, and five more, of coasts and borders, frost, mist and mud, fields and trees, sports and competitions, and the field and the sea, teach 45 more, and five more, of measuring, charts, ranks and stages, annoyance, surprise and fear, love, sorrow and sympathy, and music, poems and riddles, teach 45 more again, and five more, of jobs and roles, bending, grabbing and staring, pipes, wires and nails, bombs, traps and theft, and kingdoms and the past, teach another 45, and five more, of outstanding and superb, gentle, genuine and wise, rays, acids and mixtures, aboard and elsewhere, and ruin, chaos and loss, teach 45 beyond those, and five more, of comparing and contrasting, before and after, seeing and showing, groups and members, and rules and limits, teach a further 45, and five more, of barely, merely and somewhat, complex, rare and intense, drugs and disability, consisting and concluding, and drafts, phrases and antiques, teach 45 again, and five more, of boosting and strengthening, people, parties and power, proof, clues and reality, inner, tight and loose, and accompanying and appreciating, teach 45 after those, and the last five, of finance, labour and reputation, disks, domains and modes, kindergartens, guidance and recreation, comfort, faults and possessions, and arising, mounting and releasing, teach the last 49, so B2 teaches every senior selective word; and the last of the 1,092 more of level 3, *kung fu*, joins A2's sports words as one spelling of two words, typed with the space between them, so every level teaches all the words of its stage. Reading volume, counted on 2 December 2026, meets every stage: 2,600 words in Pre-A1, 8,267 in A1 and 139,332 in A2, 150,199 by grade 9, then 45,204 in B1 and 100,393 in B2; the passages of E10.6 count toward it.

E9 is complete for a course when its map in curriculum §16 shows no gap that rules or available judgment can close, every topic is in `teaching-standard.ts`, and it passes sampling and review.

**Order of what remains.** Decided on 1 December 2026, in this order: the picture guide for the agent that draws English, extended with every kind of picture E10.7 asks for, and the phonics pictures all redrawn in color, the line drawings staying until each is replaced; the rest of `english-phonics` with multisyllable words and timed reading aloud for grades 1 to 5; grades 1 and 2; E9.2; grades 6 to 12; grades 3 to 5; E9.4; E10.6; the topics marked [S] that judge what is said, not only how it is read, built as talks once spoken topics could be judged by a model; and E10.8. New passages are read by the device's own voice, as the children's courses are, until recordings are made for them.

## 7. Stage 5: Fit for Self-Study

Stages 1 to 4 built every course and E9.1 holds every topic to the teaching standard; this stage makes the courses teach a learner who works alone, as Stage 7 of the [Chinese plan](chinese-development-plan.md#9-stage-7-fit-for-self-study) did for Chinese. On 1 December 2026 the 23 courses were read offline at seeds 1 to 3, and the options, the kinds of answer, the recordings, the pictures and the pools of every course were counted. The milestones close what was found, in the order of the harm to a learner alone; E10.1 to E10.5 come before E9.2 to E9.4, and E10.6 and E10.7 after them, since E9 adds passages, prompts and topics. Each is checked by a test or the audit over every course.

### E10.1 Hearing Every Word (M)

**Found.** About 24,000 recordings exist, words among them, but problems play them only with their solutions: no word of a word topic's list has a play button beside it, so a learner, most of whom speak Chinese, reads a word on its lesson page without hearing it.

**Build.** A play button beside every word of the lists of the level, grade, college and exam word topics and of the phonics picture words, as Chinese places them (`sayHtml` of `@ga/content`); a question plays, with its solution, the listed words its solution names, never before it is answered; recordings from `tools/audio`.

**Done when.** A test: every word of a list in these topics has a recording and a button, and no question plays a word of its answer before it is answered.

**Built.** Each word topic lists its words once, in its introduction, with their meanings, and every word and phrase of the list has a play button; 3,539 recordings of words and phrases were made for them. A heteronym such as *row* has none, since one recording could say the wrong word. A solution plays the listed words it names once the question is answered. The phonics picture words are read by the device's voice with the rest of the phonics pages (E10.2). `content/english/src/sounds.ts` adds the buttons and `sounds.test.ts` checks both conditions.

### E10.2 Grades 1 and 2 and Phonics for a Child (M)

**Found.** Grades 1 and 2 and `english-phonics` are for children of five to eight who are learning to read, but their introductions, explanations, prompts and feedback are written text with no recording; only the words and sentences a problem plays are heard. A child cannot work through them without an adult reading aloud.

**Build.** Every paragraph of an introduction, explanation, prompt and feedback in these courses in a child's words and read aloud by the device's own voice, in the language it is shown in: a text marks the locales the device reads (`Text.speak` in `@ga/content`), the web app reads it with the browser's speech synthesis and the apps with the system's, through a crate `ga/speech`, paragraph by paragraph, without the marks of Markdown. Recordings made ahead, as Chinese has them, may replace the device's voice later. Typing is kept to the spelling the topic teaches.

**Done when.** A test: every such text of these courses is marked to be read in both locales, no grammar term appears that the course has not taught, and no question asks for typing other than the spelling it teaches; the web app and the apps on a phone read a lesson and a question aloud.

**Built.** `forChildren` in `content/english/src/child.ts` marks the introductions, explanations, questions, options in words and feedback of the 88 topics of these courses, each option read by a button of its own. In the reading and reading-aloud topics of `english-phonics`, which ask the child to read letters, words and sentences, the question and its options are not read, since hearing them would give the answer; their introduction, explanations and feedback are. `child.test.ts` checks the marks, the grammar terms and the typing; the web app reads a lesson, a question and its feedback in both languages. The apps read through `apps/nsh/native/speech`, built for iOS and Android and still to be heard on a phone.

### E10.3 Options That Give the Answer Away (S)

**Found.** Among the choice items whose options differ in length, the right option is the unique longest in 50 percent of grade 2 and 42 percent of TOEFL; the other courses lie between 26 and 38.

**Build.** Wrong options as long and as specific as the right one, written as the misreadings a learner makes; clues that do not contain their answer.

**Done when.** A test over every course at seeds 1 to 3: no course is above 40 percent, and no clue of a word question contains the word it asks for.

**Built.** The wrong options of the reading banks of grade 2 and TOEFL are as long and specific as the right ones, which brings grade 2 to 34 percent and TOEFL to 39, the highest; the meanings of 48 words no longer name their word, among them the people a word is named after. `content/english/src/options.test.ts` checks both.

### E10.4 Producing, Not Only Recognizing (M)

**Found.** Twelve courses answer more than 70 percent of their knowledge points by a choice: grades 1, 2 and 4 to 9 (71 to 75), IELTS (77), and others lie at 55 to 70.

**Build.** In the topics answered by choice alone, a knowledge point that produces: the word typed from its meaning or recording, the sentence rewritten, the form written, with the checkers the subject has.

**Done when.** A test: no course answers more than 70 percent of its knowledge points by a choice, and every word topic holds a knowledge point answered by typing.

**Built.** 175 knowledge points are typed instead of chosen: 65 in 50 grammar, spelling and word-part topics, where the learner writes the form of the word in brackets, the word the parts make, or the word that has a meaning or completes a sentence from its first letter and length; and the meaning of each of the 110 B2 word topics. The wrong options stay as the wrong responses and their feedback; where removing the options lets a second form be right (*had* for *has already measured*, *was* for *is* in agreement), it is accepted. Grades 4, 5 and 8 are now the highest at 70 percent, IELTS at 62. `content/english/src/produced.ts` makes them and `options.test.ts` checks both conditions.

### E10.5 Within Reach and One Right Answer (M)

**Found.** Not yet measured: whether the example sentences, prompts, options and feedback of Pre-A1 to A2 use words above the learner's level, and whether a gap admits a second right word among its options or outside the answers its checker accepts.

**Build.** A count over the levels of the words each text uses against the words taught before it, and over the gaps of the second answers their options or common words give; text and items rewritten where they fall short.

**Done when.** A test: every text of Pre-A1 to A2 uses only words taught by that point or the subject's lexicon of basic words, and no wrong option of a gap is accepted by its checker.

**Built.** `content/english/src/levels/basic.ts` lists the basic words: the words that hold a sentence together, numbers, titles and sounds, and the everyday words of a beginner's first year. `reach.test.ts` reads every item of Pre-A1, A1 and A2 that is not heard, at seeds 1 to 3: the quoted lines and the right option must use only basic words, the words of the batches of that level or a lower one, the terms the course's topics teach in bold, and names, with their endings. Some forty example sentences of the word topics and the grammar, usage and writing topics were rewritten in words the learner knows, the *telephone* of Edison, the *trumpet*, *heron* and *violinist* of the grammar items among them. A wrong option its checker accepts was already rejected for every course by `sampleGenerators`.

### E10.6 Enough Texts and Prompts (L)

**Found.** Reading units hold 3 to 10 passages (163 units, 1,240 passages) and a judged knowledge point at least 12 tasks; Chinese brought both to twenty.

**Build.** At least 20 passages for each reading skill's knowledge point and 20 tasks for each judged knowledge point, written for the subject; no prompt shared between knowledge points; the passages added by E9 counted first.

**Done when.** The audit counts passages and prompts per knowledge point and finds none below twenty and no prompt shared.

**Built.** On 1 December 2026 every one of the 529 reading knowledge points draws on at least twenty passages and every one of the 239 judged knowledge points on at least twenty tasks and none shares a prompt with another. `content/english/src/pools.test.ts` generates 200 problems for each such knowledge point and fails when a pool falls below twenty or two knowledge points share a prompt.

### E10.7 Pictures That Help Understanding (L)

**Found.** English has 22 pictures: 10 covers of its 163 reading units, 11 conversation scenes and the cast. No concrete word of phonics, grades 1 to 3 or Pre-A1 and A1 is illustrated, though a child or a beginner alone has no one to show what a word names.

**Build.** Pictures by the agent of [english-illustrations.md](english-illustrations.md), extended with a section for each kind: a cover for every reading unit, one per concrete new word of phonics, grades 1 to 3, Pre-A1 and A1, and a scene for every conversation.

**Built so far.** The guide's §8 to §12 and `content/english/src/pictures.ts`, which lists every picture the content shows, by batch, and prints the next twenty for the agent. A figure may name a color `picture` that clients show in place of its drawing, falling back to the drawing when the file cannot be loaded, so that the phonics words keep their line drawings until each is redrawn; a list line shows its word's picture once it exists. The pictures themselves are drawn by the agent, batch by batch.

**Done when.** Every reading unit, every concrete word of those courses and every conversation has a picture that passed review; a test checks the list against the files.

### E10.8 Gate EG10

E10.1 to E10.7 are done; a walk of every course, at least one lesson and ten questions each, in a lesson and in the admin preview, finds none of the problems above; and teachers of English as a native and as a foreign language (§9.3) read a sample of each course for self-study.

**Walked.** On 2 December 2026 every one of the 24 English courses was walked in the admin preview: two topics of each, ten questions with their answers shown, and the last reading unit of each, 71 pages in all. Every recording a page names was found, every picture loaded, and no text was empty, undefined or left with a gap; a script over the same courses checked 240 questions offline, accepting each right answer and rejecting each listed wrong one. A Grade 8 lesson taken as a learner ran from explanation and worked example through practice, a wrong answer's feedback and the lesson's end. The walk found none of the problems above. The gate is not passed: E10.7 still lacks 1,506 pictures, 1,204 of words, 159 covers and 143 scenes, and until each is drawn the phonics words keep their line drawings and reading units show no cover. The teachers' reading is recorded as a review that does not hold back the courses.

**Walked again.** On 5 December 2026 the twelve courses added since were walked the same way: English C1 and C2, the adult foundations, IELTS Advanced, the IELTS and TOEFL fundamentals, Zhongkao, CET-4, CET-6, and Cambridge Key, Preliminary and Advanced. Two topics and the last reading passage of each made 36 pages, each with five questions and their answers shown. Every recording a page names was found, and no text was empty or undefined; the content tests check each generator's right and wrong answers offline.

## 8. Stage 6: The Course Graph

The courses set out for every kind of learner, as [the design §6.7](english-curriculum.md#67-the-course-graph) gives them: the stage of each level, C1 and C2, the adults' route, and the exams in steps. New courses are views where the graph already holds their topics; what they add is words above B2, formal grammar and practice in each test's formats.

### E11. Milestones

| Id | Work | Size | Done when |
| :--- | :--- | :--- | :--- |
| E11.1 | Shelves of the courses, each level's title naming its stage, `buildsOn` with alternatives, and the three routes | S | The course list shows the five shelves; a learner finishing B2 is pointed to C1, CET-4 and the exam courses that build on it |
| E11.2 | The open word lists as data files under their licenses, in `SOURCES.md`; a script that proposes a course's words: on a list at the level, not taught by any course, ordered by frequency | M | The lists are recorded with their licenses; the script's report for C1 lists its candidates |
| E11.3 | `english-c1`: units on academic themes, about 1,800 words in batches, formal grammar, the shared topics of grades 9 to 12, and reading units of its own | L | The course compiles; every word batch passes sampling and is kept in By Heart; its outline is in `docs/english-courses/` |
| E11.4 | `english-ielts-advanced` over C1 | M | The course compiles; Task 2 asks the length and range of bands 7 to 8 |
| E11.5 | `english-zhongkao`, `english-cet-4` and `english-cet-6` in their tests' formats, checked against the official descriptions of each test | L | Each compiles, with its outline giving the format and where each part is practised |
| E11.6 | `english-ielts-fundamentals` and `english-toefl-fundamentals`, with the words their tests' subjects use beyond B2 | M | Each compiles; its words pass sampling |
| E11.7 | `english-c2`: about 400 words and the shared topics of college writing | L | As E11.3 |
| E11.8 | `english-cambridge-key`, `english-cambridge-preliminary` and `english-cambridge-advanced` | L | As E11.5 |
| E11.9 | `english-adult-foundations`: Pre-A1 without classroom language, A1 and A2 | S | The course compiles and an adult's diagnostic places within it |

Each new course is walked as in E10.8, and the catalog's figures are run again (`audit:figures`).

**Built so far.** E11.1 for the courses that exist: each level's title names its stage, and the exam courses stand on the shelves Exams in China and International Exams; the routes and the `buildsOn` of courses still to come are added with them. E11.2: the four lists are in `content/english/data/word-lists`, recorded in `SOURCES.md`, and `content/english/scripts/word-candidates.ts --level c1` proposes 2,314 words for C1 and `--level c2` 663 for C2. E11.3: `english-c1` ([outline](english-courses/english-c1.md)) has 14 units: first the 195 core words of the New General Service List that no level up to B2 teaches, in the 20 topics CET-4 and the fundamentals of IELTS and TOEFL also show, then 13 units with 1,771 words of its own in 178 topics of about ten words each, and the formal grammar, reading and writing of grades 9 to 12 and B2 shown in its units; it follows B2 on the foreign-language route. Each of its units has a reading unit written for C1, 156 passages of about 550 to 700 words in all, since those of grades 9 to 12 would bring their native word topics in as foundations. E11.4: `english-ielts-advanced` ([outline](english-courses/english-ielts-advanced.md)) builds on C1 and IELTS Academic with 4 new topics: processes and maps, precise word choice, and Task 1 and Task 2 at bands 7 to 8, judged also on two new criteria, `ielts-lexical-range` and `ielts-grammatical-range`; its 6 passages are at the test's length, 715 to 762 words, in the words of C1. E11.5: `english-zhongkao` ([outline](english-courses/english-zhongkao.md)) builds on A2 with 3 new topics, the cloze, word forms and a short text of about 80 words judged on two new criteria, `zhongkao-points` and `zhongkao-clear`, and 8 passages of about 200 to 300 words in the words of A2; there is no national paper, so it practises the parts most provinces' papers share. `english-cet-4` ([outline](english-courses/english-cet-4.md)) builds on B2 and Gaokao English with 4 new topics, the banked cloze typed from a bank, statements matched to paragraphs, and a translation and an essay judged on four new criteria, `cet-translation-meaning`, `cet-translation-language`, `cet-essay-task` and `cet-essay-language`; its 6 passages of about 300 words are in the words of B2; its words beyond B2 are the 195 core words of the New General Service List that the fundamentals of IELTS and TOEFL and English C1 teach, shown in a unit of their own, because C1 already teaches nearly every word the open lists place at B2 that no level below teaches, and the syllabus's own list is not used. `english-cet-6` ([outline](english-courses/english-cet-6.md)) builds on C1 and CET-4 with 4 new topics, each after its CET-4 counterpart and judged on the same criteria; its 6 passages of 400 to 450 words are in the words of C1; its words beyond CET-4 are those of C1, with the 56 words of the New Academic Word List that TOEFL Fundamentals teaches, shown in a unit of their own. E11.8: `english-cambridge-key` ([outline](english-courses/english-cambridge-key.md)) builds on A2 with 6 new topics, one for each part of Reading and Writing but the longer text, which its 6 passages of about 200 words practise in the words of A2; its email and picture story are judged on three new criteria, `key-message-points`, `key-story-pictures` and `key-clear`. `english-cambridge-preliminary` ([outline](english-courses/english-cambridge-preliminary.md)) builds on B1 and A2 Key with 7 new topics, one for each part of Reading and Writing but the longer text, which its 6 passages of about 300 words practise in the words of B1; its open cloze explains every wrong word listed, and its email and its article or story are judged on three new criteria, `pet-email-notes`, `pet-part2-task` and `pet-organized`. `english-cambridge-advanced` ([outline](english-courses/english-cambridge-advanced.md)) builds on C1 and B2 First with 9 new topics, one for each part of Reading and Use of English and Writing but the long text, which its 6 passages of about 700 words practise in the words of C1; its open cloze, word formation and key word transformations of three to six words explain every wrong answer listed, and its essay and its letter, proposal, report or review are judged on four new criteria, `cae-essay-points`, `cae-part2-task`, `cae-register-and-range` and `cae-organized`. E11.6: `english-ielts-fundamentals` ([outline](english-courses/english-ielts-fundamentals.md)) and `english-toefl-fundamentals` ([outline](english-courses/english-toefl-fundamentals.md)) build on B1 and the Gaokao and show the units of B2 with 195 core words of the New General Service List that no level up to B2 teaches, in 20 topics both show, as do CET-4 and English C1; TOEFL adds 56 words of the New Academic Word List in 6 topics; IELTS Academic and TOEFL iBT now build on them. E11.7: `english-c2` ([outline](english-courses/english-c2.md)) builds on C1 with 8 units of 40 word topics, 400 headwords, every word the open lists place at C1 and C2 that no course teaches, fewer than the 1,500 planned since most of the rest are already taught as forms; each unit shows topics of college writing on style, register and critical reading, 26 in all, with one of its reading units and its conversation; college writing now builds on C2 as on C1, and the foreign-language route runs through it. E11.9: `english-adult-foundations` ([outline](english-courses/english-adult-foundations.md)) shows the 30 units of Pre-A1, A1 and A2, 337 topics and none of its own, without the conversations set in a child's classroom, and starts the adults' route, on which English B1 builds on it as on A2; in the simulator an adult who knows Pre-A1 and A1 is placed past about 100 of their 153 topics and finishes in about 280 days at 30 XP a day, where one who starts from nothing has not finished in a year.

## 9. Across All Stages

### 9.1 Testing

| Layer | How |
| :--- | :--- |
| Checkers and generators | Vitest and `sampleGenerators`, in each package |
| Engine additions | Explicit times and seeds; replay reproduces state |
| Services and database | PGlite, with no running server |
| AI code | `faux`, with no network or keys. Real models run only in `tools/calibrate` and spikes |
| Voice service | pytest with faked speech services; real services by hand, with development keys in an ignored file |
| Deployment | Compose locally; manifests are rendered locally and first run in a test namespace |
| Learning | Outside tests, not the platform's own questions |

### 9.2 Dependencies on Other Phases

| Phase | Needed by | Why |
| :--- | :--- | :--- |
| Deployment to Cloudflare (E0.1) | E1.6 | A pilot needs a real service |
| P6 Mobile app | E4.7 | The app has no task players yet, so English works first on the web |
| P9 Billing | Before opening E3, E4.7 and E5 widely | AI and speech cost money per use, unlike mathematics, so pricing must cover them |
| P10 Calibration | After E1.6 | Weights and engine parameters are fitted per subject |

### 9.3 What Only People Can Do

| Item | Stage |
| :--- | :--- |
| Content review by teachers and Chinese-speaking reviewers | 1 onward |
| Outside tests, and recruiting learners and guardians | 1 onward |
| Legal review for minors' text and recordings | 0, and again before 3 |
| Vendor accounts, keys and contracts | 2 and 3 |
| Cluster details and access | 4 |

### 9.4 Cost Tracking

Every AI and speech call records its tokens or seconds and cost, grouped by use and course. Each gate reviews the cost per active learner per month; the total for content has not been estimated and is tracked per topic from E1.4.

### 9.5 What Stops the Plan

- **G1 fails:** no more content until the method is understood.
- **AI cannot reach calibration on a criterion:** that criterion is removed or split, and the item becomes rule-judged or a human-reviewed option. The bar is not lowered to pass the check.
- **No speech service preserves errors:** S4 and S5 lean on constrained forms, and S6 stays practice without scored grammar.
- **Legal advice forbids minors' recordings in a market:** speaking is turned off there for minors, and reading and writing keep working, as the design requires.

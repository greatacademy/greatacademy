# Learning Engine

> English | [简体中文](learning-engine.zh-CN.md)

This document specifies the learning engine: how Great Academy decides what a learner does next and how every answer changes what it knows about them. The engine lives in `libs/engine`. It is pure (no clock, no randomness except a seeded `Rng`, no I/O) and subject-agnostic: it sees only the compiled knowledge graph ([Content](content.md)) and the learner's event log.

The pedagogy it implements is described in [The Math Academy Way](the-math-academy-way.md). Where the book leaves a choice open, this document records our choice and its reason; the numbers are collected in [§8](#8-parameters).

---

## 1. State and Events

The engine is **event-sourced**. The database stores completed tasks, and the supervisor's decisions to start over, as events; the learner state is a fold over them:

```ts
state = replay(ctx, events, initialState);   // applyEvent, one event at a time
```

| Event | Recorded when | Data |
| :--- | :--- | :--- |
| `placed` | A course's diagnostic ends (or is skipped) | The course; topics placed as known; which of them were asked directly; the topics it was about; whether it was supplemental |
| `lesson` | A lesson ends | Topic, passed or failed, questions asked and answered correctly, the knowledge point a failed lesson stopped at, whether it was blown off (§10) |
| `review` | A review ends | Topic, correct answers, questions, whether it passed, the correct answers given after the reference, whether it was blown off; whether By Heart made it, at the end of a session ([By Heart §5](by-heart.md#5-with-the-rest-of-the-engine)) |
| `quiz` | A quiz ends | One result per question, by topic, and whether it was late; whether it was a retake, whether it was blown off |
| `reading` | A passage's check ends | Passage, correct answers, questions, whether it was blown off |
| `recall` | A By Heart session ends ([By Heart](by-heart.md)) | Each item's first answer: the face asked and the grade read from it; whether it was blown off |
| `conversation` | A spoken conversation has been judged (§5) | The conversation, its minutes, the criteria met and their number, whether the learner said nothing |
| `skip` | The learner skips a conversation offered on the path (§5) | The conversation |
| `retake` | The supervisor retakes a course's diagnostic (§9) | The course; the topics forgotten |
| `reset` | The supervisor resets the subject's knowledge profile (§9) | — |

Because state is derived, a change of parameters or of a rule applies to every learner by replaying, and the event log is the audit trail of every decision.

Per topic the state holds `TopicState`:

| Field | Meaning |
| :--- | :--- |
| `learned` | The lesson was passed, or the diagnostic placed the topic |
| `placedIn` | The course whose diagnostic placed the topic |
| `repNum` | Number of successful spaced repetitions, fractional |
| `last` | Effective time of the last repetition |
| `speed` | How quickly this learner masters this topic, in [0.5, 1.5]; 1 is typical |
| `failedAt` | When the lesson was last failed |
| `explicitReviews` | Reviews done, for analysis |

## 2. Memory

Retention follows an exponential forgetting curve whose interval grows with each successful repetition:

```
interval(repNum) = min(1 day · 2.5^repNum, 365 days)
memory(now)      = 2^(−(now − last) / interval(repNum))
```

A topic is **due** when its memory falls to 0.5, that is one interval after its last repetition: 1 day after the lesson, then about 2.5, 6, 16, 39 days and so on. `repNum` is fractional, so partial credit lengthens the interval smoothly.

## 3. The Frontier

A course is a view over the subject's graph ([Content §6](content.md#6-courses)). Its **scope** is its topics plus its foundations; the mastery floor and its ancestors are **assumed** known and never taught or reviewed.

The **frontier** is the set of topics the learner can learn next: in scope, not learned, and with every prerequisite known. It is listed with the course's own topics first, in the course order, then its foundations still open, in theirs. As Math Academy does, a learner with gaps below the course starts with the course topics that do not depend on them, and a gap is filled when it is all that is left to learn, which is when it blocks the course: the learner meets the course they were placed in first. In simulation this costs nothing: a typical learner placed in Algebra I finishes in 205 days rather than 210.

**Failed lessons.** A topic whose lesson was failed leaves the frontier until each of its key prerequisites has had a repetition (explicit or implicit) after the failure. A failure usually means a weak prerequisite, so the engine repairs it first instead of retrying the same lesson immediately. Key prerequisites are those of the knowledge point the lesson failed at; when it declares none, the union of the knowledge points' `keyPrerequisites`, or the direct prerequisites when none are declared at all. The engine offers these **remedial reviews** itself, first among the reviews, whether the prerequisites are due or not (§5). Otherwise a learner whose remaining lessons had all failed would have nothing to learn until those prerequisites happened to come due: one simulated struggling learner spent months on due reviews alone. A key prerequisite passed in a review, or answered right on a quiz, since the run of failures at the knowledge point began (`failingSince`) is held and needs no remedial review again: reviewing it once more would not mend a gap that lies in the knowledge point itself.

**Teaching again.** Remediation escalates when reviews are not enough. Two remedial reviews of a prerequisite that fail in a row show that it is not held, and so do two lessons in a row that fail at the same knowledge point, its key prerequisites reviewed in between (`reteachAfterFailures`): the prerequisite, or the knowledge point's key prerequisites, are then marked `reteach`, once per run of failures. A key prerequisite passed in a review or answered right on a quiz since the run of failures began is held, and is not taught again: the gap is in the knowledge point itself, and when every key prerequisite is held nothing is taught again and the lesson goes on to setting aside, below. In simulation, not teaching again and not reviewing again what was passed meanwhile saved struggling learners 0.75 days and 4.7 reviews on average, with as many failed lessons. A single miss is not enough: in simulation, teaching again after every failed remedial review cost struggling learners a third more days. Such a topic stays learned, so what builds on it keeps its place, but its lesson is offered again, first on the frontier, with its explanations and worked examples, and the failed lesson waits for it. Passing it is a full repetition and clears the mark; failing it is a failed repetition and clears the mark too, so that the waiting lesson is tried again rather than the learner held on the prerequisite. Only topics of the course that are not assumed are taught again.

**Setting aside.** Reviews of prerequisites cannot mend every gap: a hand not yet steady enough to write a character from memory is no prerequisite. A lesson failed three times in a row at the same knowledge point (`setAsideAfterFailures`) is set aside: it stays on the frontier, but after every other lesson, until two other lessons are learned since it last failed (`setAsideLessons`). The learner moves on rather than coming back to it after each round of reviews, and it is still offered when nothing else is left. Failing it again sets it aside again; passing it ends the run.

## 4. Repetitions and FIRe

Every explicit repetition (a lesson, a review, a quiz answer) has a **result** in [0, 1] and is propagated through the encompassing edges. This is **Fractional Implicit Repetition** (FIRe).

**Encompassing closure.** If A encompasses B with weight w₁ and B encompasses C with weight w₂, A encompasses C with weight w₁·w₂. When several paths exist, the largest product is used.

**Credit (result > 0).** The topic receives credit `result`, and every learned topic it encompasses receives `result · w`. A credit f:

- adds `f · early · speed` to `repNum`;
- moves `last` the fraction f of the way to now, so memory is restored in proportion to the credit.

`early` discounts repetitions made before the topic is due: 0 right after a repetition (memory 1), 1 once due (memory ≤ 0.5), linear in between. Reviewing something that is still fresh barely strengthens it, which matches the spacing effect.

Topics on which the learner is **slow** (speed < 1) receive **no implicit credit**. A learner who struggled with a topic needs to practice it explicitly; credit from harder topics would hide the weakness.

**Penalty (result 0).** The topic loses one repetition and its memory is reset (`last` = now), so it becomes due again after a short interval. Every learned topic that encompasses it loses `w · 0.5` repetitions, without the reset: they depend on the failed skill and should come back sooner, but they were not themselves shown to be forgotten.

## 5. Tasks

`nextTasks` offers up to six tasks:

1. Until the learner is placed in the course, the **diagnostic**, alone (§9); after that, first, a **supplemental diagnostic** when one is due (§9).
2. A **quiz**, when one is due (§7).
3. A **passage to read**, when reading is below its share of the XP (below).
4. **Reviews** and **lessons** from the frontier, alternating, reviews first; after four reviews in a row, a lesson first. The reviews are the remedial reviews, of the topics missed on the last quiz (§7) and of the key prerequisites that failed lessons wait for (§3), then the compressed reviews of the other due topics.
5. Last, the optional **retake** of the last quiz, when one is offered (§7).
6. Beyond the six, an optional **conversation** that closes a unit, when one may be had (below).

**Conversations.** A unit may close with a spoken conversation with the AI tutor ([English §6.5](english-curriculum.md#65-conversation-closes-a-unit)). It is a candidate once every topic of its unit that is in the learner's scope is known and at least one of them was taught by a lesson, so a unit the diagnostic placed whole offers none; never during the diagnostic. Only the earliest candidate that may be had now is offered, after every other task and beyond the limit, so it never takes the place of a lesson or a review. Whether it may be had is decided outside the engine, which is given the set: not on the free part, speaking not turned off, a voice service configured, fewer than ten conversations today, criteria to judge it by, a route that qualifies for the learner, and speaking time left for its minutes and ten more. A conversation in which every criterion is met is done and never offered again; one that falls short stays on the path. The learner may skip it, which removes it for good. A conversation changes no topic and no repetition, and does not end a run of reviews. Its XP counts toward goals and leagues but not toward the cadence of quizzes, the share of reading: these are measured on the XP without conversations (`studyXp`), so speaking neither brings a quiz closer nor crowds out reading.

**Reading.** A course offers reading only if it lists reading units. The next passage is the first of the course that the learner has not read, whose predecessor in its unit has been read, whose topics are all known, and whose known running words reach `readingKnownShare`. A word counts as unknown only when a topic not yet known teaches it. A passage is offered while `readingXp` is below `readingXpShare` of all XP, so that a learner who always takes the first task reads too. A passage read once is never offered again, passed or not, because it no longer tests comprehension. Frontier, reviews and quizzes do not depend on reading.

A check that shows understanding (at least half right) gives each topic of the passage implicit credit of `readingCredit × weight`, under the same condition as other implicit credit. A failed check neither credits nor penalizes, since the passage may simply be hard.

**Spoken topics.** A topic answered aloud is in scope only while a speech route may hear the learner and the learner has not turned speaking off, for the day or until turned on again ([Content §3](content.md#3-topics)). Turning it off leaves a session waiting on a spoken question with nothing counted, and a course whose spoken topics wait only for speaking to come back is not finished. Spoken topics are never quizzed or asked by the diagnostic, since a quiz or a placement must not depend on a microphone.

**Lesson share.** When lessons are available, at least 25% of the offered tasks are lessons. Reviews never crowd out new learning; new learning is also the cheapest way to review, as the next point explains. The order matters too, since many learners take the first task: the state counts the reviews since the last lesson, and after four in a row a lesson comes first. Without this, a learner whose reviews keep failing and coming due could spend weeks on reviews alone.

**Repetition compression.** Due topics are not reviewed one by one:

1. Due topics that the guaranteed lessons will repair implicitly (they are encompassed with weight ≥ 0.5) are dropped.
2. The rest are covered greedily, as a set cover: each step chooses the learned topic whose repetition repairs the most uncovered due topics (itself and the due topics it encompasses with weight ≥ 0.5), preferring a topic that is itself due, then the more advanced one.

One review of an advanced topic thereby replaces several reviews of the simpler topics inside it.

**Reviews by By Heart.** A By Heart session whose answers cover enough of the items of a topic due for review, and get enough of them right, reviews the topic: it ends with a `review` event marked as by By Heart, folded and earning XP as any passed review ([By Heart §5](by-heart.md#5-with-the-rest-of-the-engine)). Short of that it does nothing to topics. The `recall` event itself changes no topic and earns no XP; it folds into the memory of the items, a second state beside the learner's. The topics of the task in progress are left out of a session, so that the two never ask the same thing at once.

## 6. Lessons and Reviews

**Lessons.** A lesson walks through the topic's knowledge points in order. For each, the learner reads the explanation and a worked example, then answers practice problems from the knowledge point's generator:

- the knowledge point **passes** once at least two answers on it are correct and the correct ones outnumber the wrong ones: two right in a row, or three after two slips; when a model judges its answers, each a whole text such as a paragraph or a talk, one is enough, or two after a slip, since writing a second text proves little more for a long time;
- the lesson **fails** at the third wrong answer on one knowledge point.

A **practice-only** topic ([Content §3](content.md#3-topics)) starts directly with the practice problems. A learner who failed its lesson gets the explanations and worked examples when they come back to it.

**Difficulty.** A tiered knowledge point ([Content §4](content.md#4-knowledge-points-and-generators)) is practiced at three tiers. In a lesson its first question is easy and the last correct answer it needs is hard, with medium between; a wrong answer asks the same tier again. A review asks its first question at medium and the other planned ones hard, since it checks that the whole step holds, and the extra questions after slips at medium. A quiz starts at medium and steers toward `quizTargetAccuracy` correct: hard while the share of correct answers is above it, easy once it is more than 0.2 below. The problem shows its tier. A knowledge point that is not tiered ignores the tier.

**Multistep problems.** A multistep problem ([Content §4](content.md#4-knowledge-points-and-generators)) is asked part by part, each part after the answers to the ones before it, and counts as one question wherever questions are counted: it is correct only when every part is, and its time is the time of all its parts. Skipping a part, or a quiz's time running out during the problem, ends it with the parts answered, and it counts wrong.

Requiring more correct answers after each slip means a lucky guess is not enough, and stopping at the third slip, after at most five questions, keeps a struggling learner from grinding: the engine reroutes them to the prerequisites instead (§3). While a knowledge point is practiced, the session shows how many correct answers it has and how many it needs.

A passed lesson:

- learns the topic with `repNum` 0;
- estimates `speed = 0.5 + fewest / asked`, where `fewest` = knowledge points × 2 (a perfect lesson gives 1.5);
- counts as a full repetition of the topics it encompasses.

**Essays.** The lesson of an essay ([Content §5](content.md#5-answers-and-checkers)) asks once and passes or fails on that one text's verdict. A passed essay learns the topic with `speed` 1, since one text says nothing about pace, and counts as a repetition of the topics it encompasses. An essay is never reviewed, quizzed or asked by the diagnostic, so it never falls due: the topics it encompasses carry its practice on. While its verdict is awaited, its lesson is not offered again; while it is set aside half written, its lesson is offered before every other task.

**Reviews.** A review needs three correct answers and asks up to five questions: three when every answer is right, one more after each wrong one. It starts from the topic's last (most complete) knowledge points, shuffled, and asks the further questions from the last ones again. It passes at the third correct answer, with result `correct / asked`, and fails (result 0) as soon as three correct within five has become impossible. The event records whether it passed. Each review also moves the topic's speed: `speed ← 0.8 · speed + 0.2 · (0.5 + correct / total)`.

**Reference.** Before answering a review question, the learner may look at the lesson of the knowledge point it asks. The server marks the question when the reference is opened, so the mark does not depend on the client. A correct answer after it counts fully toward passing, but earns `referenceCredit` of a correct answer's share of the repetition's result and of the XP, and the review earns no perfect bonus; the event counts these answers as `referenced`. Looking something up is better than guessing, and costs less than a failed review.

**"I don't know".** A question of a lesson, a review or a reading may be answered "I don't know". It counts as a wrong answer, with the same consequences, and shows the answer and its solution at once; in a multistep problem it ends the problem. It spares a learner who cannot answer from making one up, such as drawing every stroke of a character not remembered before the answer can be checked, and keeps guesses out of the record: the answer is stored as skipped. A quiz has none, since its questions may be left unanswered, and neither has an essay, which is set aside instead.

## 7. Quizzes

After every 150 XP, once at least four topics are learned, the learner is offered a quiz: eight questions, one per topic, with no hints and no feedback until the end. Three quarters of the topics are the most recently taught in lessons, and the rest are sampled from older topics, the course's own before its foundations. Topics a diagnostic placed are never counted as recent: they were placed together, the lowest first, so counting them would fill the first quiz after a diagnostic with the earliest school topics (one learner of Algebra I was asked to tell the time four times); their early reviews check them (§9), and they are sampled with the older topics. Topics the last quiz asked are left out while there are enough others, and so is a topic that another chosen topic encompasses with weight at least `minCoverWeight`, since that question already tests it.

**Time limit.** A quiz has `quizSecondsPerQuestion` seconds per question, two minutes, shown counting down. An answer that arrives more than `quizGraceSeconds` after the limit counts wrong; once the time is up the quiz ends, and the questions not answered count wrong and are marked late. Being slow is a miss as being wrong is: a topic that takes too long to recall has not been learned to fluency.

**As an exam.** The questions may be opened in any order, and each answer is saved, not judged, so it may be changed until the quiz is handed in. A multistep problem's parts are asked in order, and once one is saved its answers are final; so is an answer a model judged. Handing in, or the time running out, judges every answer saved; a question without one counts wrong, and one never opened is drawn then, so that the result shows it with its solution.

Each correct answer is an explicit repetition with result 0.5, and each wrong answer is a failure (§4). The quiz is a retrieval test: it catches what reviews scheduled by the model would miss.

**Follow-up reviews.** The topics missed on a quiz are kept in the state (`lastQuiz.followUps`) and offered at once as remedial reviews, first among the reviews, due or not. A review of such a topic, passed or not, is its follow-up.

**Retake.** Once the follow-up reviews are done, a quiz that was not perfect may be taken once more, as an optional last task: the same topics with new questions. A retake earns a question's XP, 2, for each answer it improves on, correct − correct the first time, and nothing for doing worse. Its answers are repetitions as a quiz's are, but it does not count as a quiz: the next one still comes 150 XP after the first, and a new quiz due replaces the offer.

## 8. Parameters

| Parameter | Value | Rationale |
| :--- | :--- | :--- |
| `baseIntervalDays` | 1 | The first review the day after a lesson, as in the book |
| `intervalGrowth` | 2.5 | The usual ease factor of spaced repetition systems (SM-2 starts at 2.5) |
| `maxIntervalDays` | 365 | A topic is reviewed at least once a year |
| `dueMemory` | 0.5 | Due after exactly one interval; reviews at about 50% retention are both efficient and hard enough to be desirable |
| `failPenalty` | 1 | A failure undoes one successful repetition |
| `implicitPenaltyScale` | 0.5 | Encompassing topics share the blame, but only half, since they were not themselves tested |
| `minCoverWeight` | 0.5 | A repetition repairs a due topic only if it practices at least half of it |
| `minSpeed`, `maxSpeed` | 0.5, 1.5 | Speed scales credit; the bounds keep one lesson from dominating |
| `placedRepNum` | 1 (+0.5 if asked) | Placed topics are known but not recently practiced; a direct correct answer is stronger evidence |
| `placedDeepRepNum` | 3 | The earliest topic a placement places firmly starts here, so a placement's reviews are spread over about two weeks rather than due on one day |
| `diagnosticReach` | 3 | Math Academy's compression: a question within three prerequisite edges says enough of a topic |
| `diagnosticMinQuestions`, `diagnosticMaxQuestions` | 20, 60 | Math Academy's 20 to 40 questions for lower grades and 40 to 60 for higher ones; the pool sets the length between them |
| `inferFoundationsMinAnswers` | 8 | Fewer answers say too little about the foundations as a whole |
| `supplementalMinTopics` | 2 | One gap is cheaper to teach than to ask about |
| `inferFoundationsRate` | 0.85 | Admits a learner who knows the foundations and slips now and then; a learner missing half of them scores about 0.5 |
| `inferFoundationsMoreQuestions` | 12 | Enough to lift 20 right of 25 (80%) to 85%, with three to spare; more would turn the diagnostic into a test of the earlier grades |
| `adviceMinTopics` | 5 | Fewer topics of an earlier course say too little to send a learner back to it |
| `adviceWeakShare` | 0.3 | Missing almost a third of an earlier course's part in the foundations is more than lessons on the way can fill comfortably |
| `adviceAheadShare` | 0.8 | A learner who knows four fifths of a course learns more in the next one |
| `standingLessons`, `standingMinLessons` | 20, 10 | About a week of lessons: recent enough to follow a change, long enough that one bad day does not change the route |
| `fastMinSpeed`, `fastMaxFailRate` | 1.1, 0.1 | A fast sequence is for a learner who takes in new material quickly; failing more than one lesson in ten is Math Academy's warning sign |
| `slowSpeed`, `slowFailRate` | 1, 0.2 | Clearly short of the pace: slower than typical, or failing one lesson in five; between these and the fast bar the courses taken decide |
| `kpPass` | 2 | Two right is unlikely by chance yet quick for a learner who understands; each slip asks for one more |
| `kpMaxWrong` | 3 | Enough room for two slips; beyond that, a prerequisite is the likelier problem |
| `reteachAfterFailures` | 2 | One failure may be a bad day; two at the same step show its prerequisites, unless just passed in a review or on a quiz, need more than a review |
| `setAsideAfterFailures` | 3 | By the third failure at one step, reviews and teaching again have had their turn; more of the same only repeats the same items |
| `setAsideLessons` | 2 | Long enough to come back fresh, short enough not to lose the lesson |
| `reviewQuestions`, `reviewPass`, `reviewMaxQuestions` | 3, 3, 5 | A short review when it goes well; a slip costs a question, not the review, and two slips still pass |
| `referenceCredit` | 0.5 | A correct review answer after the reference shows the step is partly held: half the credit of one without it |
| `quizEveryXp` | 150 | About every three to four days of 40 XP |
| `readingKnownShare` | 0.98 | The starting target for known running words; to be tuned by the pilot |
| `readingXpShare` | 0.2 | Volume matters, but must not crowd out the frontier; to be tuned by the pilot |
| `readingCredit` | 0.25 | Reading practices its topics lightly, far less than a review |
| `readingFailedXpShare` | 0.5 | The time was spent even when the check failed |
| `readingRushWpm` | 600 | Faster than anyone reads with understanding |
| `quizQuestions`, `quizMinTopics` | 8, 4 | Long enough to sample broadly, short enough for one sitting |
| `quizCredit` | 0.5 | One question is half a review |
| `quizSecondsPerQuestion`, `quizGraceSeconds` | 120, 5 | Enough to work a problem that is known; the grace covers the answer's way to the server |
| `quizTargetAccuracy` | 0.8 | Hard enough to find the edge of what is known, easy enough not to discourage, as in Math Academy |
| `minLessonShare` | 0.25 | At least one task in four is new learning |
| `maxReviewStreak` | 4 | About half a study day; no day passes on reviews alone. Three slowed typical learners by putting lessons before the reviews of their prerequisites |
| `xpPerfectBonusShare` | 0.15 | A reward for all correct, as in Math Academy, in proportion to the task: 2 on a lesson of 13, 1 on a short review |
| `xpNearlyPerfect` | 0.8 | One slip in five costs nothing |
| `xpNearlyPassable`, `xpNearlyPassableShare` | 0.5, 0.15 | A failed lesson with half right was real work, so it earns a little |
| `rushSeconds`, `rushMinAnswers` | 6, 2 | Six seconds is too short to read a problem and the feedback before it and think; two such answers are not chance |
| `blowOffStep`, `blowOffMaxPenalty` | 3, 10 | Three warnings at 0 XP, then 1 XP more for every three more, up to 10 |
| `blowOffDecay` | 0.2 | Five passed tasks forgive one blown-off task, so that alternating with passed tasks does not escape the penalty |
| `forecastOverhead` | 1 | Simulated typical students earn 0.6 XP in reviews and quizzes per XP of lessons on a short course and about 1.3 on a long one |

These values come from the book's description and our judgment, not from data. Roadmap P10 recalibrates them against real learners' event logs, and replaying makes the change retroactive.

**Simulation.** `tools/simulate` runs simulated students through a course with the real content and the engine. A student answers correctly with probability `ability · (0.6 + 0.4 · memory)` and studies a fixed XP per day. Results on Foundations of Algebra (20 topics), 20 seeds each:

| Student | Ability, XP/day | Days | Explicit reviews per topic | Failed lessons |
| :--- | :--- | ---: | ---: | ---: |
| Strong | 0.95, 40 | 8.1 | 0.43 | 0 |
| Typical | 0.85, 30 | 9.8 | 0.69 | 0.95 |
| Struggling | 0.70, 20 | 15.8 | 2.08 | 8.5 |

Typical learners need fewer than one explicit review per topic, because lessons on later topics review earlier ones implicitly. Struggling learners get more explicit practice: their low speeds withhold implicit credit. The simulator's tests keep these properties from regressing. It also runs students as learners are, weak at some steps, careless in the diagnostic, retaking it or away for a while, and counts what a learner should never meet; [Field Notes §4](engine-field-notes.md#4-what-the-simulator-sees) lists the counts and what they find.

On Prealgebra (218 topics, plus the arithmetic topics they build on) the same students need more explicit reviews: typical 347.1 days and 4.16 reviews per topic, strong 3.80, and struggling 6.24. Within the simulator's 365 days the typical student finishes in 18 of 20 runs and the struggling student in none; placed after the diagnostic, knowing what the course builds on, the typical student needs 162.3 days and the struggling one finishes in 19 of 20 runs. The course is broad rather than deep: many of its units (ratios and percentages, scientific notation, radicals, statistics, geometry) are practiced by few later topics in the course, so less of their review comes implicitly. Their encompassing topics come with Algebra I and Geometry. The weights record what each topic actually practices and are not raised to improve these numbers. Topics without authored encompassings use the inferred ones described in [content.md](content.md), which help strong students most: on 4th Grade Math reviews per topic fell from 3.14 to 2.30 for strong, 3.84 to 3.38 for typical and 5.13 to 5.11 for struggling students; on Linear Algebra from 3.41 to 3.27 for strong students, with typical and struggling students about unchanged.

On Algebra I (234 topics, plus the Prealgebra topics they build on, since the simulated students start from nothing) a typical student needs 324.9 days and 4.16 reviews per topic, a strong one 3.75, and a struggling one 6.20; the typical student finishes within 365 days in all 20 runs and the struggling one in none, and placed after the diagnostic they need 213.6 and 305.7 days. A review of the encompassings, recording every prerequisite that a topic's problems genuinely practice, lowered the typical count by about 3%. Most remaining reviews fall on topics that no later topic practices yet, such as work and mixture problems, coin problems, perpendicular lines, Vieta's formulas, radical equations and the profit models; they are reviewed explicitly until later units build on them.

```bash
pnpm nx run simulate:simulate                  # Foundations of Algebra
pnpm nx run simulate:simulate -- prealgebra    # Another course
```

## 9. Diagnostic

A learner new to a course is placed by an adaptive diagnostic over the topics of the course's scope not yet known, as Math Academy places its learners. Each course has its own diagnostic, taken or skipped once (the state lists the diagnosed courses); topics learned in another course of the subject are not asked again, and a course with nothing left to place has no diagnostic. Every answer is evidence on more than the topic asked:

- **correct**: for the topic and all its ancestors;
- **wrong** or "I don't know": against the topic and all its descendants.

A topic answered directly is what its answer says. Another is known when the answers for it outnumber those against it, and not known when those against it are at least as many; a topic with no evidence is unresolved. A known topic with any evidence against it, as when a harder topic was answered right and an easier one below it wrong, is placed **conditionally** (below).

**The pool.** A course is broad rather than deep: Algebra I has 234 topics in strands that start side by side from the foundations (equations, units, linear functions, systems, polynomials, radicals, exponentials, quadratics, functions, sequences, statistics), its longest chain of prerequisites is 15 topics long, and each level of it holds 20 to 30 topics none of which needs another. A binary search over the whole graph follows a few chains and leaves the other strands unasked: a learner placed in Algebra I with 21 questions had 112 of its topics never asked, and was to be taught them all. So the diagnostic first compresses the candidates into a **pool** (`diagnosticPool`), as Math Academy compresses its graph: a topic is covered when a topic of the pool at most `diagnosticReach` prerequisite edges below it, or the topic itself, can show it is not known, and one at most that far above it, or itself, can show it is known. A side with no candidate within reach needs nothing, except above a leaf of a module, a topic no other topic of its module builds on, which another leaf of its module in the pool covers. The pool is chosen greedily, each step taking the candidate that covers the most still uncovered.

The next question is the unresolved topic of the pool, or once the pool is resolved of the candidates, that maximizes min(topics resolved if correct, topics resolved if wrong), a binary search over what is still open: whichever the answer it resolves much, and a question halfway up what is open is answered right about half the time, whatever the learner's level. The diagnostic asks as many questions as the pool has topics, between `diagnosticMinQuestions` and `diagnosticMaxQuestions` and never more than its n topics, plus the questions on foundations below; propagation resolves many topics of the pool without asking them, and the questions left go to the topics still open. Each question uses the topic's diagnostic knowledge point ([Content §3](content.md#3-topics)). On Algebra I, Prealgebra, 4th Grade Math and Calculus I, simulated learners who know the foundations and a random share of the course are asked 46 to 60 questions, and the topics they know but are to be taught fall from 68 to 23 (knowing 30% of Algebra I) and from 104 to 26 (knowing 60%); the other courses fall alike.

**No feedback.** The diagnostic measures, it does not teach. It says nothing about an answer while it runs, and its result, unlike a lesson's or a review's, does not list its questions, answers and solutions to the learner: only how many topics it placed as known. A guardian, who opens it from the learner's history, sees the list ([Experience §6](experience.md#6-guardians)). Searching for the edge of what the learner knows, it asks many questions they cannot answer yet; those topics are taught in order by lessons, and a list of mostly wrong answers would only discourage.

**Leaves of a module.** As in Math Academy, a leaf of a module answered correctly credits the other leaves of its module that are still unresolved, and their unresolved ancestors among the candidates: a learner who solves the hardest problem of a module most likely solves its other hardest ones. The credit is conditional.

Course topics still unresolved count as **not known**: placement errs on the side of teaching, since a lesson on something already known costs minutes, while a gap costs much more later. Foundations are different: a broad course has hundreds, and no affordable number of questions resolves them, so a learner who knows them all would sit through hundreds of lessons they do not need. Foundations left unresolved are therefore placed as known when the evidence on foundations shows the learner has them: at least `inferFoundationsMinAnswers` pieces of evidence, of which at least `inferFoundationsRate` are right. Every right answer counts for every foundation; a wrong one counts only against the foundations at or after its own in teaching order, since a gap in a later year says nothing against an earlier one. So the foundations are not placed or taught all together: a learner who misses radicals in the eighth grade is still placed past the fractions of the fourth. The evidence is the answers on foundations together with what the learner's state showed when the diagnostic began: each foundation of the course already known, learned in a lesson or placed, counts as right, and each whose lesson failed and is not learned counts as wrong. The search seldom picks foundations, which sit at the bottom of the graph, so answers alone rarely reach the threshold: a learner coming to Algebra I from Algebra Foundations, who knew 110 of its foundations and was asked about two, was to be taught 22 others first, from comparing lengths in the first grade up. When the state holds less evidence than the threshold, as for a learner new to the subject, the diagnostic adds the questions on foundations still needed, asked last among the foundations still open, so that the inference can be made. When the questions run out and the evidence falls short of the threshold but would reach it were every question left answered right, up to `inferFoundationsMoreQuestions` more questions on foundations follow, one at a time, until the inference holds or can no longer be reached: evidence just short of the rate is decided by more answers, not by a slip or two. A learner whose evidence on foundations stood at 20 right of 25, 80%, was otherwise to be taught 47 foundations never asked, from the third grade up; nine more right answers place them. The most questions a diagnostic announces counts these. Otherwise they count as not known. A foundation answered wrongly is never placed. One that an answer spoke against only through a topic below it, a descendant of a foundation answered wrongly, is placed when the inference holds for it, but conditionally (below): its first review decides, at the cost of three questions rather than a lesson. One learner's diagnostic, 20 of 25 right on foundations, left 52 foundations to teach under the single rate; under these rules it leaves 10, with 29 placed conditionally. Simulated learners who know part of a course are placed on up to two more topics that they do not know, conditionally, and taught up to seven fewer that they do. A mastery floor that assumes the earlier grades is not used for this: what it assumes is never taught, and a learner with a real gap there could not close it.

Placed topics come back for review soon, so a lucky placement is corrected by the first review. They do not all come back at once: the topics a placement places firmly start, in teaching order, from `placedRepNum` for the latest to `placedDeepRepNum` for the earliest, with first intervals evenly between, 2.5 to 15.6 days (half a repetition more for a topic asked directly), and a topic placed conditionally starts at `placedRepNum`, since its first review decides it. A topic far below the latest placed ones was answered for, or inferred from, every topic above it, and its review can wait longest. With one starting repetition for all, a learner placed in Chinese Grade 2 had 143 topics due on the same day two and a half days later, and their path was nothing but reviews: Chinese topics seldom encompass each other, so none of those reviews could be compressed. In simulation the totals hardly move: placed students of Chinese Grade 2 and Algebra I finish within a day or two of before, with up to 3% fewer reviews. A topic placed **conditionally**, on evidence partly against it or credited from another leaf of its module, holds once a review of it passes, and falls back to a lesson when its first review fails: it is marked to be taught again and comes first among the lessons. Math Academy calls these topics conditionally completed. In the simulations above, most topics placed though not known are conditional ones, credited from a leaf of a module where the simulated learner knows topics at random; a learner who knows a module knows its leaves together, and the first review corrects the rest.

**Supplemental diagnostic.** A course or the graph can change under a placed learner: a course gains foundations, or a topic gains a prerequisite. The learner then has gaps: topics in scope not known and never attempted, below a topic they know. Each `placed` event lists the topics its diagnostic was about (`checked`), and the state keeps them (`supplemented`). When at least `supplementalMinTopics` gaps were never part of a diagnostic, the first task is a **supplemental diagnostic** over just them, with the same questions and rules; its `placed` event is marked `supplemental`. Skipping it places nothing and marks the gaps as asked, so they are taught. It does not replace the course's diagnostic report.

**Starting over.** The supervisor can start a subject over in two ways ([Experience §5](experience.md#5-supervision)), each recorded as an event so that replaying gives the same state:

- **Retake the diagnostic** (`retake`) forgets the topics of the course's scope that its own diagnostic placed (`placedIn`) and removes the course from the diagnosed list, so the next task is the course's diagnostic again. Topics taught in lessons stay: they were shown, not inferred, and their reviews correct them. So do topics another course's diagnostic placed: retaking one course measures that course again, not the earlier ones, whose placements keep counting as evidence on the foundations. A topic placed before the placing course was recorded counts as the course's own. The event names the topics it forgets (`retakeEvent`), so a later change of the course's scope does not change what was forgotten. The report waits for an answer again once the new diagnostic ends.
- **Reset the knowledge profile** (`reset`) forgets every topic of the subject and every diagnostic, and clears the count of blown-off tasks and reviews since a lesson, as for a new learner.

Both keep the XP, the quizzes taken and the passages read: they change what the engine believes is known, not the record of work. A task in progress in the course is abandoned.

**Current course.** As in Math Academy, a learner has one current course per subject. It is chosen and changed only by the learner's supervisor ([Experience §5](experience.md#5-supervision)): an adult or a teen no guardian follows for themselves, else a guardian. It changes by a deliberate choice, on the subject's Course page or in answer to the report below, and by promotion when the course is finished (below). Course pages introduce a course and do not enroll. Progress belongs to the subject, so a topic learned in one course counts in every course that has it, and changing course loses nothing. Past courses are kept as history.

**Starting earlier.** While a course's diagnostic is still due and the course needs more topics of earlier courses than it has of its own, counting only the foundations the learner has not shown they know and, on both sides, only the topics the learner can be taught (a topic judged by a model that no route may judge for them is left out, as in the course's own count of topics), the dashboard offers its supervisor to start with an earlier course instead: the one before it on the learner's route, else the first it builds on. The diagnostic would find the foundations already known; skipped, it leaves every one of them to be taught first, which a learner new to the subject is better served by in the earlier course. A learner who already learned those foundations in another course of the subject is not offered it.

**Report.** After a diagnostic that asked something, the dashboard of whoever chooses the course shows a report until they keep the course or take the one recommended; a learner who does not choose their course does not see it. A report that recommends no other course (**stay**) asks nothing: it is answered as soon as it is read, the course kept, and is never shown. The report gives the course's topics placed as known, the foundations still to learn, the dates the course would be finished at several daily paces, and `placementAdvice` (`libs/engine/src/courses.ts`):

- **later**, when at least `adviceAheadShare` of the XP of the course's topics the learner can be taught is known (leaving out, as the course's progress does, those judged by a model or spoken that no route serves for them) and a course follows it: the course the learner would be promoted into (below);
- **earlier**, when the answers showed gaps in an earlier course: the lowest such course. Each course declares the courses it builds on ([Content §6](content.md#6-courses)), and the earlier courses are searched from the nearest. For each, the topics counted are its topics among the course's foundations that the answers resolved: those placed as known, and those shown not known, which are the topics answered wrongly and everything that depends on them. It is weak when at least `adviceMinTopics` are counted and the gaps make up at least `adviceWeakShare` of their XP;
- **stay** otherwise, and always after a skipped diagnostic.

Unresolved topics are not counted as gaps, although placement teaches them: counting them would send every learner to the first course. The `placed` event records the topics answered wrongly for this reason.

**Waiting for an answer.** While a report that recommends another course waits, the learner is held: the path offers only the reviews that are due, and no lesson, quiz or conversation starts, since a lesson taken now might belong to a course the answer leaves. A learner who chooses their own course answers it on their Learn page, where the report says so. For a learner who does not, the Learn page says the guardian decides, the guardian's list of learners marks the report, and the learner's page shows it to answer.

**Labels.** A foundation offered as a lesson or review names the course it comes from: the nearest earlier course that teaches it, else the first course of the catalog that does.

**Routes.** A subject declares sequences, routes through its courses such as Math Academy's traditional, integrated and honors high-school sequences ([Content §6](content.md#6-courses)). The learner's route is picked from their courses and from how they are doing now, never asked for, and never shown (`courseRoute`). How they are doing is the course's **standing** (`courseStanding`), read as Math Academy reads it, from lessons rather than answers: the mean learning speed (§1) of the topics learned in the latest `standingLessons` lessons of the current course, and the share of those lessons failed, known once there are `standingMinLessons` of them. Quizzes do not count, since they are kept near 80% right whoever takes them. A fast sequence (`fast`, [Content §6](content.md#6-courses)) covers the courses in less time than another, such as Prealgebra, which covers grades 6 to 8 in one course, or an honors sequence, which covers four years in three. A learner keeps its pace (`keepsPace`) when the topics are learned at `fastMinSpeed` or faster and at most `fastMaxFailRate` of the lessons are failed, falls clearly short of it below `slowSpeed` or above `slowFailRate`, and is not judged in between or while the standing is unknown. Among the sequences through the current course, a fast one is left out for a learner who falls short when its fallback, or the fallback's own where that is left out too, goes through the course; what it holds counts toward that fallback, as if the fallback led where it does and listed the courses it does. Of the rest the route is the one that leads on to the course the learner set out for, if they moved back from one; else the one that lists most of the courses they took; on a tie, the fastest when the learner keeps pace, else one that is not fast; else the first the subject lists. So a learner finishing 5th Grade Math goes on to Prealgebra only while keeping its pace, else to 6th Grade Math, the grade-by-grade route that the traditional and integrated routes fall back to. A learner of Prealgebra who came from Integrated Math I (Honors) heads back to it while keeping pace, and moves to the integrated route, the honors route's fallback, once they fall clearly short, which also drops the honors course as the one set out for; keeping pace again leads back to it. A learner already in Prealgebra or an honors course stays on a route through it, since no fallback goes through it. The university directions, such as probability and statistics or analysis, follow Math Academy's prerequisites and are a learner's choice, so they are picked from the courses taken and the course set out for, never from the pace. A course on no sequence has no route.

**The course set out for.** Choosing a course that comes before the current one, directly or not, as when the report recommends an earlier course, keeps the current one as the course set out for (`targetCourseId` of the learner's subject settings), or the one set out for before if it is still ahead. Choosing any other course forgets it, and so does promotion along a route that no longer leads to it.

**Promotion.** When every topic of the current course is learned, and no spoken topic waits for speaking to be turned back on, the learner is promoted into the next course (`nextCourse`), as Math Academy does: the one that follows on their route, else the first course that builds on the finished one; and when they moved back to fill gaps and that course does not lead back to the course set out for, that course itself, which is then forgotten once reached. Promotion happens when the profile or the dashboard is read, ends the finished course into the history, answers its report and clears the end date. It waits while the course's diagnostic report waits for an answer, since the report may recommend the next course itself, and does not happen into a retired course. The new course has its own diagnostic, as any course, and the dashboard says where the learner came from until they start a task in it. Only a finished course that nothing follows stays current, and the dashboard then congratulates and points to the catalog; a finished course whose report waits is not congratulated, since the learner is promoted once it is answered. The course sequence lists the courses after the current one the same way.

## 10. XP

XP is minutes of focused work by a serious learner at the task's level, credited when the work is done well, as in Math Academy, and is computed from events. Progress is measured apart from it. A task has a **full XP**: the topic's price for a lesson, its standard minutes ([Content §3](content.md#3-topics)); max(3, round(price / 3)) for a review; the time limit in minutes for a quiz, 2 for each question (`quizXp`), and for its retake 2 for each question the first time missed, which is all it can earn; the passage's price for reading, its standard minutes ([Content §3](content.md#3-topics)); its minutes for a conversation. The diagnostic earns none: it measures what is known, and teaches nothing. What a task earns depends on how it went, and the **perfect bonus** is max(1, round(full × 0.15)):

| Task | XP |
| :--- | :--- |
| Lesson with every answer correct | Full + bonus |
| Passed lesson, at least 80% correct | Full |
| Passed lesson, under 80% correct | Full × fraction correct |
| Failed lesson, at least 50% correct | max(1, round(full × 0.15)) |
| Failed lesson, under 50% correct | 0 |
| Passed review, every answer correct | Full + bonus |
| Passed review, some wrong | Full × fraction correct |
| Failed review | 0 |
| Quiz | Full × fraction correct, with no bonus |
| Quiz retake | 2 × (correct − correct the first time), at least 0 |
| Reading, at least half right | Full |
| Reading, under half right | Full × 0.5 |
| Conversation with every criterion met | Full, its minutes |
| Conversation, at least half the criteria met | max(1, round(full × 0.15)) |
| Conversation, under half met | 0 |
| Blown-off task | 0, or less after repeated ones (below) |

So XP rewards results and still credits honest effort: a poor lesson earns nothing, and the time it costs shows in the calendar, as the struggling student's extra days in §8 do.

**Blown-off tasks.** A task counts as blown off when it was not passed and at least two wrong answers, making up at least half of its wrong answers, arrived within six seconds of the question being served. The time is the server's, recorded per question, so the client cannot affect it. A task left open and opened again more than ten minutes after its question was served starts that question's clock anew, so the time away is not counted as time on it; a quiz's clock runs on to its deadline. Failing slowly is never blowing off, nor is passing quickly, and the diagnostic is exempt. The event carries the verdict as `blownOff`, so a replay does not need the times.

A conversation counts as blown off when the learner said nothing in it.

A reading task counts as blown off when its check failed and the passage's words went by faster than `readingRushWpm`, since a learner reads before answering and the answers alone say little about the time spent.

The state counts recent blown-off tasks in `blowOffs`. The penalty for one is floor(blowOffs / 3) XP before counting it, capped at 10 and at the task's full XP: the first three cost nothing and serve as warnings, the next three cost 1 XP, and so on. Each passed task lowers the count by 0.2. A subject's XP total never falls below zero. A learner sees the warning on the result page, with what it means. The penalty's shape is set by `blowOffStep`, `blowOffMaxPenalty` and `blowOffDecay`, and calibrated on real learners: the pilot report (`tools/pilot`) counts the blown-off tasks and their share of all tasks, the learners with any and with three or more, and the XP the penalties took.

## 11. Goals and Forecast

Each subject has its own XP goal for each weekday, which the learner's supervisor sets or pauses. The week's goal is their sum; the dashboard compares today's and this week's XP in the subject with them, in the learner's time zone. Where XP of all subjects is shown, its goals are the sums of the subjects' goals. A subject may also have an end date for its current course, which changing course clears.

The forecast of a course is the lessons' XP not yet learned × (1 + `forecastOverhead`), divided by a pace in XP per day: the learner's average over the last 14 days and fixed paces to compare. It is an estimate, shown as a date, and changes with what the learner does.

## 12. Leagues

Leagues are optional, for every age band. A learner joins by turning them on; others see only the account's username and the weekly XP, never the name.

- **Week.** A league week starts on Monday 00:00 UTC, so it is one week for everyone. Total XP is unaffected; each week's standings start at zero.
- **Tiers.** Nine tiers: Iron, Bronze, Silver, Gold, Platinum, Sapphire, Ruby, Emerald, Diamond. A new member starts in Iron.
- **Groups.** The first XP earned in a week puts the learner in a group of at most 30 in their tier, the one with their pace band if one is open. The band comes from the XP of the last four weeks (under 100, 250, 500 per week, or more), so members can keep up with each other; a smaller platform has fewer full groups, so the band is a preference.
- **The end of a week.** Ranks go by XP, then by who joined first. The top third (rounded up) moves up and the bottom third (rounded down) moves down, none past the ends. A member with no XP at the end does not move up, and moves down unless in Iron.
- **Absence.** Each whole week missed lowers the tier by one. Pausing goals does not protect it.

There is no scheduled job: the outcome follows from the group's members and the immutable event log, so it is computed when needed.


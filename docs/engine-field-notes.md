# Learning Engine: Field Notes

> English | [简体中文](engine-field-notes.zh-CN.md)

This document records what real learners met in the learning engine ([Learning Engine](learning-engine.md)): what they saw, why the engine did it, what was changed, and what the change leaves open. It names no learner and quotes none. Each entry is a case to test the engine against: a rule that passes every simulation and still produces one of these has failed.

## 1. What a learner should never meet

The cases below share a shape: every rule did what it was written to do, and the learner still met something a good tutor would never do. They give the engine these standards, beside the pedagogy of [The Math Academy Way](the-math-academy-way.md):

1. **Nothing shown to be known is taught again.** A topic passed with every answer right, or answered right since, is not offered as a lesson because of a rule about another topic.
2. **A placement is believed.** After a diagnostic for a course, the path starts near that course. Lessons of years far below it need evidence of a gap, not the absence of evidence.
3. **A failure changes what comes next.** The same lesson, from its first step, minutes after it failed, is not a remedy.
4. **A decision about many topics does not hang on one answer.** Where one answer more or less moves tens of lessons, the engine asks more or decides in parts.

## 2. Cases

| # | What the learner met | Cause | Change |
| :--- | :--- | :--- | :--- |
| 1 | Coming to a course from the course before it, with 110 of its foundations known, 22 other foundations were to be taught first, from the first grade up | The diagnostic's search seldom asks foundations, so the answers on them never reached the threshold that infers the rest | The state's known and failed foundations count as evidence, and the questions still needed are asked ([§9](learning-engine.md#9-diagnostic)) |
| 2 | After a diagnostic of 21 questions, 112 topics of the course had never been asked about and were all to be taught | A binary search over a broad graph follows a few chains of prerequisites | The questions come from a pool that covers every topic within three prerequisite edges ([§9](learning-engine.md#9-diagnostic)) |
| 3 | The first quiz after a diagnostic asked the earliest school topics, one of them four times over | Placed topics counted as recently learned, the lowest first | Only topics taught in lessons count as recent ([§7](learning-engine.md#7-quizzes)) |
| 4 | A lesson that asks for writing from memory failed at the same step again and again, and came back after every round of reviews | The engine read each failure as a weak prerequisite; the gap was in the step itself | A lesson failed three times at one step is set aside until two others are learned; a key prerequisite passed in a review since the failures began is neither reviewed nor taught again ([§3](learning-engine.md#3-the-frontier)) |
| 5 | A group of characters learned with every answer right, and answered right on a quiz since, was offered as a lesson again | The lesson after it failed twice at one step, which teaches its key prerequisite again unless a review passed it; the quiz in between had counted as the repetition the lesson waited for, so no review was ever offered | A right answer on a quiz counts as holding the topic ([§3](learning-engine.md#3-the-frontier)) |
| 6 | After retaking a course's diagnostic, the path held 52 lessons of grades three to eight, 47 of them on topics never asked, all before the first lesson of the course | The retake forgot the placements of every earlier diagnostic, and with them the evidence on foundations; the evidence left stood at 80% against a threshold of 85%, the inference was all or nothing, and the frontier listed foundations first | A retake forgets only its own course's placements; evidence just short of the threshold is followed by up to 12 more questions on foundations; a wrong answer counts only against the foundations at or after its own, and a foundation doubted only through one below it is placed conditionally; the course's own topics come before its open foundations ([§3](learning-engine.md#3-the-frontier), [§9](learning-engine.md#9-diagnostic)). The same answers now leave 10 foundations to teach |
| 7 | One lesson failed five times at the same step within two days, about half its answers right each time, every attempt starting again from the first step | The retry waits only for a repetition of the key prerequisites, which took a minute or two; setting aside begins at the third failure and ends after two other lessons | Open (§3) |

## 3. What the changes leave open

These are facts about the engine as it stands, each a way one of the standards of §1 can still be broken.

- **Two tests of the same thing.** A failed lesson stops waiting for a key prerequisite once that prerequisite has had any repetition since, implicit credit from another topic included (`last`). Teaching it again is spared only by a passed review or a right quiz answer (`passedAt`). A prerequisite repeated in a way that does not set `passedAt` is still taught again without a review of it ever being offered. Case 5 was one instance; the change closed that instance, not the gap between the two tests.
- **How well a prerequisite was learned is not weighed.** A prerequisite learned minutes ago with every answer right is treated as one learned long ago with slips.
- **Edges that order are read as edges that explain.** Each group of characters to write names the group before it as its key prerequisite, to fix the order. A failure to write one group from memory says nothing about the group before, yet remediation goes there.
- **One careless answer still costs its descendants.** A foundation answered wrongly is taught, and the course topics that build on it wait for it; over a whole course a careless learner is still taught up to 17 foundations no answer spoke against.
- **Course topics a diagnostic leaves unresolved are all taught.** The rules for foundations do not apply to the course's own topics, where a careless learner is taught tens they know.
- **A retry is immediate and whole.** Nothing spaces a second attempt from the first in time, and every attempt begins at the first knowledge point, those just passed included.
- **Placements before `placedIn` was recorded** count as the retaken course's own, so a retake by a learner placed earlier still forgets them.

## 4. What the simulator sees

`tools/simulate` ([Learning Engine §8](learning-engine.md#8-parameters)) first measured only days, reviews per topic and failed lessons, for students whose every answer was an independent draw at one ability. None of the cases of §2 could arise in it, and none was found by it before a learner met it. It now has students as learners are, and counts what §1 says a learner should never meet.

**Students.** Beside ability and pace, a student may be weak at a share of the steps whatever their prerequisites, as at writing a character from memory, and better with each attempt; careless in the diagnostic, right on what they know less often than 95%; have the diagnostic taken again on a given day; and be away for a stretch of days.

**Counts** (`Experience`), each 0 for an engine that never does it:

| Count | Standard | What it counts |
| :--- | :--- | :--- |
| `retaughtHeld` | 1 | Lessons on a topic already learned whose latest evidence was in its favor: its lesson passed with every answer right, a review of it passed, or a quiz answer on it right |
| `unfoundedFoundationLessons` | 2 | Lessons after a diagnostic on foundations no answer of it spoke against |
| `foundationLessons` | 2 | Lessons on foundations before the first lesson of the course |
| `sameLessonInADay` | 3 | The most attempts at one lesson within a day |
| `failuresAtOneStep` | 3 | The most failures in a row of one lesson at the same knowledge point |
| `reviewsInARow` | — | The most reviews in a row while a lesson could be learned |

**What it finds today**, six students each; the simulator's tests hold the engine to these as bounds, to be lowered as each is mended:

| Student | Finding |
| :--- | :--- |
| Typical, Foundations of Algebra | Nothing held is taught again; the same lesson up to three times in a day |
| Weak at some steps, Foundations of Algebra | Nothing held is taught again; the same lesson up to four times in a day, for one student in six since lessons are priced by their minutes and quizzes by their questions, which moved when quizzes come |
| Weak at some steps, Chinese grade 1 | A group of characters held is taught again for one student in six (the gap between the two tests of §3); a lesson up to five times in a day and four failures in a row at one step, for one student in six since lessons are priced by their minutes and quizzes by their questions |
| Knows the foundations of Algebra I, 95% right on them | No foundation is taught that no answer spoke against, and the first lesson is of the course (before: up to 18 lessons on foundations first) |
| The same, 80% right on them | In the first month the same (before: up to 14 unfounded lessons and 42 lessons on foundations first, case 6); over the whole course up to 17 unfounded lessons |
| The same, the diagnostic taken again on the third day | In the first month the same (before: up to 10 unfounded lessons) |

**What it still does not see.** A sequence of courses with promotion; rushed answers and the reference; a session's own rules, which live in the API's runner; and standard 4, which needs the same student run twice with one answer changed. A student away for two months is run, but nothing counts what they meet on coming back.

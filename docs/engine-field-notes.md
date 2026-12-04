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
| 6 | After retaking a course's diagnostic, the path held 52 lessons of grades three to eight, 47 of them on topics never asked | The retake forgot the placements of every earlier diagnostic, and with them the evidence on foundations; the evidence left stood at 80% against a threshold of 85%, and the inference is all or nothing | A retake forgets only its own course's placements; evidence just short of the threshold is followed by up to 12 more questions on foundations ([§9](learning-engine.md#9-diagnostic)) |
| 7 | One lesson failed five times at the same step within two days, about half its answers right each time, every attempt starting again from the first step | The retry waits only for a repetition of the key prerequisites, which took a minute or two; setting aside begins at the third failure and ends after two other lessons | Open (§3) |

## 3. What the changes leave open

These are facts about the engine as it stands, each a way one of the standards of §1 can still be broken.

- **Two tests of the same thing.** A failed lesson stops waiting for a key prerequisite once that prerequisite has had any repetition since, implicit credit from another topic included (`last`). Teaching it again is spared only by a passed review or a right quiz answer (`passedAt`). A prerequisite repeated in a way that does not set `passedAt` is still taught again without a review of it ever being offered. Case 5 was one instance; the change closed that instance, not the gap between the two tests.
- **How well a prerequisite was learned is not weighed.** A prerequisite learned minutes ago with every answer right is treated as one learned long ago with slips.
- **Edges that order are read as edges that explain.** Each group of characters to write names the group before it as its key prerequisite, to fix the order. A failure to write one group from memory says nothing about the group before, yet remediation goes there.
- **Foundations are inferred together.** Evidence on fractions in the fourth grade and on radicals in the eighth is one rate, and one decision places or teaches the foundations of every grade.
- **Foundations come first.** The frontier lists a course's open foundations before its own topics, so a learner with gaps meets the earlier grades before anything of the course they were placed in.
- **A retry is immediate and whole.** Nothing spaces a second attempt from the first in time, and every attempt begins at the first knowledge point, those just passed included.
- **Placements before `placedIn` was recorded** count as the retaken course's own, so a retake by a learner placed earlier still forgets them.

## 4. What the simulator does not see

`tools/simulate` ([Learning Engine §8](learning-engine.md#8-parameters)) measures days, reviews per topic and failed lessons for students whose every answer is an independent draw at one ability. None of the cases of §2 can arise in it:

- A lesson's answers do not depend on the knowledge point, the topic or its prerequisites, so no student fails one step repeatedly while passing the rest (cases 4, 5 and 7).
- A diagnostic is answered right 95% of the time on what is known and 5% on what is not, with no "I don't know", no careless answers on easy questions, and no retake (case 6).
- A student takes one course, from nothing or with exactly its foundations, never a sequence of courses with promotion (cases 1 and 6).
- A student studies every day and takes the first task; none is absent for weeks, rushes, or looks at the reference.
- Its tests assert totals. None asserts what a learner must never meet: a topic taught again though passed, lessons far below the placed course, the same lesson many times in a day.

Cases 1 and 3 have a measure in the simulator now (the lessons on foundations before the first of the course, and the placed topics on the first quiz), added after a learner met them. No case was found by it first.

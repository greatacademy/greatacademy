# Calibration Seed Sets of English Writing and Talks

> English | [简体中文](README.zh-CN.md)

These files are the gold sets of the judges `writing` and `talk`: a model route may judge criteria of English writing or of a talk only once it agrees with them ([English curriculum](../../../docs/english-curriculum.md) §8.3, `tools/calibrate`). There is one file per judged topic, and each line is a learner's text, or the transcript of a talk, against one of the topic's tasks, taken from the topic's own generators.

The texts are written for this package by a model as a pupil of the grade would write them. None is a real learner's text, and none is copied from a textbook, a test or a published work. Each text was written to meet or miss each criterion of its task on purpose. Good, middling and poor texts are mixed, with hard cases: a fluent text that narrowly misses one criterion, and a clumsy text that still meets one. Every text is at least as long as its task asks, since a shorter one is refused before any model judges it.

Each line carries the fields `tools/calibrate` reads, `id`, `task`, `text`, `intended`, `blind`, `blindBy` and `settled`, and two that it ignores, `quality` and `note`:

- `quality`: good, middling or poor.
- `intended`: for each criterion `id@version` of the task, whether the text was written to meet it.
- `note`: what the text does, and why each missed criterion is missed.
- `blind`, `blindBy`: for each criterion, whether a second model found it met reading the text blind, from the task and the criterion's question alone, never the plan, and who read it.
- `settled`: for each criterion where `blind` and `intended` differ, the label decided on review, or `null` when the text is ambiguous on it and left out.

A text's gold label on a criterion is the plan's where the blind reading agrees with it, and the settled label where they differ; `tools/calibrate` refuses to run a route while a disagreement is unsettled. `calibrate --sheet` writes what the blind judge reads and `calibrate --merge` puts its answers back, listing per criterion its agreement with the plan and the disagreements to settle: a criterion where they agree on fewer than 80% of its texts is reviewed first for an unclear question.

## Size and Blind Reading

The 29 files cover the judged topics of grades 3 to 5: 301 texts and 851 planned labels on 93 criteria. A test of this package checks that every file names a judged topic and every planned key is one of its criteria.

Every line was read blind by Claude. It agreed with the plan on 802 labels (94.2%). Of the 49 disagreements, review settled 40 as the blind judge read them, 3 as planned, and 6 as ambiguous: the plan had often labeled the criterion the text was written to miss rather than the question as worded. That leaves 845 gold labels, and 88 of the 93 criteria have at least 5 of both kinds. The questions to reword first, as new versions, are `w4-answers-prompt@1` (on topic, or every requirement of the task?) and `w4-gives-detail@1` (must the detail support the point?).

## Talks

11 of the files are the talks of grades 1 to 12, judged by `talk`: 282 transcripts and 1,104 planned labels on 43 criteria, from the first-grade description to the twelfth-grade findings with media. They were written to a plan the same way, as a pupil of the grade would say them, fillers, false starts and wandering included, and each is at least as long as its talk asks.

Every line was read blind by Claude. It agreed with the plan on 1,028 labels (93.1%). Of the 76 disagreements, review settled 60 as the blind judge read them, 5 as planned, and 11 as ambiguous. Most came from texts with no claim, opinion or finding: the plan marked the criteria that depend on one, such as reasons for the opinion or evidence for the claim, as met, and the blind reading, following the questions as worded, did not. That leaves 1,093 gold labels, and all 43 criteria have at least 5 of both kinds. The question to reword first is `talk-g5-sequence@1` (77%): whether reasons in order can be met when there are no reasons.

A route that passes on transcripts is then checked on speech: `calibrate --spoken` voices a sample of the talks with synthetic voices, transcribes them with the speech service the learner's talk goes through, and judges the transcripts again; the route keeps its place only if it gives the same answers on at least 95% of the labels.

## What Is Left

- More texts written to a plan, so that every criterion has at least 5 gold labels of both kinds and the judge many more in all.
- Sets for the judged written topics of grades 6 to 12, the levels and the exams.

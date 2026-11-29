# Calibration Seed Sets of English Writing

> English | [简体中文](README.zh-CN.md)

Before a model route may judge a criterion of English writing, it must agree with two reference models on at least 100 scored texts ([English curriculum](../../../docs/english-curriculum.md) §8.3, `tools/calibrate`). These files are the sets they score. There is one file per judged topic, and each line is a learner's text against one of the topic's tasks, taken from the topic's own generators.

The texts are written for this package by a model as a pupil of the grade would write them. None is a real learner's text, and none is copied from a textbook, a test or a published work. Each text was written to meet or miss each criterion of its task on purpose. Good, middling and poor texts are mixed, with hard cases: a fluent text that narrowly misses one criterion, and a clumsy text that still meets one. Every text is at least as long as its task asks, since a shorter one is refused before any model judges it.

Each line carries the fields `tools/calibrate` reads, `id`, `task`, `text`, `intended` and `scores`, and two that it ignores, `quality` and `note`:

- `quality`: good, middling or poor.
- `intended`: for each criterion `id@version` of the task, whether the text was written to meet it.
- `note`: what the text does, and why each missed criterion is missed.

`scores` is empty until `calibrate --score` has two reference models, from different vendors, add a yes or no for each criterion, as `{"<id@version>": [first, second]}`, with their providers in `raters`. `intended` is the plan they are checked against: a criterion on which both agree with it for fewer than 80% of its texts has an unclear question.

## Size

The 29 files cover the judged topics of grades 3 to 5: 301 texts and 851 planned labels on 93 criteria. A test of this package checks that every file names a judged topic and every planned key is one of its criteria.

## What Is Left

- Two reference models score every line with `calibrate --score`.
- More texts written to a plan, until each criterion has 100; criteria shared by several topics, such as `w4-topic-sentence@1`, get there first.
- Sets for the judged topics of grades 6 to 12, the levels and the exams.

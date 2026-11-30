# Calibration Seed Sets of Chinese Writing

> English | [简体中文](README.zh-CN.md)

These files are the gold sets of the judges `writing-zh` and `writing-zh-l2`: a model route may judge criteria of Chinese writing only once it agrees with them ([English curriculum](../../../docs/english-curriculum.md) §8.3, `tools/calibrate`). There is one file per judged topic, and each line is a learner's text against one of the topic's tasks.

The texts are written for this package by a model as a learner would write them: a Chinese pupil of the grade for the native courses and the Gaokao, and a foreign learner of the level for the levels and the HSK. None is a real learner's text, and none is copied from a textbook, a test or a published work. Each text was written to meet or miss each of its criteria on purpose. About a third are good, a third middling and a third poor, with hard cases: a fluent text that narrowly misses one criterion, and a clumsy text that still meets one.

Each line carries the fields `tools/calibrate` reads, `id`, `task`, `text`, `intended`, `blind`, `blindBy` and `settled`, and two that it ignores, `quality` and `note`:

- `quality`: good, middling or poor.
- `intended`: for each criterion `id@version`, whether the text was written to meet it.
- `note`: what the text does, and why each missed criterion is missed.
- `blind`, `blindBy`: for each criterion, whether a second model found it met reading the text blind, from the task and the criterion's question alone, never the plan, and who read it.
- `settled`: for each criterion where `blind` and `intended` differ, the label decided on review, or `null` when the text is ambiguous on it and left out.

A text's gold label on a criterion is the plan's where the blind reading agrees with it, and the settled label where they differ; `tools/calibrate` refuses to run a route while a disagreement is unsettled. `calibrate --sheet` writes what the blind judge reads and `calibrate --merge` puts its answers back, listing per criterion its agreement with the plan and the disagreements to settle: a criterion where they agree on fewer than 80% of its texts is reviewed first for an unclear question.

## Size and First Agreement

The 47 files hold 432 texts and 1,008 labels on 126 criteria. The blind model agreed with the intended label on 974 of them (96.6%). The criteria where they disagreed most, with Cohen's kappa over that criterion's labels, are the first to check for an unclear question:

| Criterion | Labels | Agreed | Kappa |
| :--- | ---: | ---: | ---: |
| `zh10-comment-event@1` | 3 | 2 | 0.40 |
| `zh6-argue-evidence@1` | 3 | 2 | 0.40 |
| `zh9-story-thread@1` | 3 | 2 | 0.40 |
| `zhl3-opinion-language@1` | 18 | 14 | 0.48 |
| `zhl2-day-language@1` | 12 | 9 | 0.50 |
| `zhl7-review-work@1` | 5 | 4 | 0.62 |
| `zhl4-explain-language@1` | 18 | 15 | 0.62 |
| `zh10-comment-view@1`, `zh8-explain-feature@1`, `zhl2-day-details@1` | 6 each | 5 each | 0.67 |
| `zhgk-info-points@1` | 12 | 10 | 0.68 |

The criteria of language at the lower levels ("uses 了 often enough", "places the place after the verb") have no stated threshold. Criteria that join two tests in one question are hard to miss by one test alone: `zhl4-trip-order@1`, `zhl5-letter-language@1`, `zhl7-review-work@1` and `zhl8-problem-proposals@1`. `hsk-word-use@1` overlaps `hsk-word-grammar@1`, and `zhgk-fill-content@1` overlaps `zhgk-fill-fit@1`. Such a question may need rewording, as a new version, before a route is calibrated on it.

Review settled the 34 disagreements: 22 as the blind judge read them, 3 as planned, and 9 as ambiguous, most of them criteria of language with no stated threshold. That leaves 999 gold labels, 405 for `writing-zh` and 594 for `writing-zh-l2`.

## What Is Left

- More texts written to a plan, so that every criterion has at least 5 gold labels of both kinds. Long topics have six texts here and 32 criteria only three labels.
- `hsk-7-9-writing` has two tasks per criterion, so each criterion is met once and missed once.
- The nine criteria of the HSK 7–9 chart, essay and translation have no seed set yet.

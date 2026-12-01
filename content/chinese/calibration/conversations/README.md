# Calibration Set of Chinese Conversations

> English | [简体中文](README.zh-CN.md)

`transcripts.jsonl` is the gold set of the judge `transcript-zh` and the reading of the Chinese tutor routes ([Chinese development plan](../../../../docs/chinese-development-plan.md), [English curriculum](../../../../docs/english-curriculum.md) §9.3, `tools/calibrate`). Each line is one of the 24 conversations of levels 4 to 9 played by `calibrate --transcripts`: a model plays a learner of Chinese of the conversation's course, an English, a Korean, a shy or a talkative speaker in turn, to a plan of which criteria of `libs/subject-chinese` it meets, against the tutor's route. No line is a real learner's speech.

Each line carries `id`, `task`, `text`, `intended`, `conversation`, `scenario`, `tutor` (the route the tutor played through), `timeUp` where the tutor was told to close, and, once read, `blind`, `blindBy`, `tutorChecks` and `settled`. Ids are `<conversation>-<prompt version>-<n>`.

## Size and Blind Reading

The set holds 177 transcripts played with `conversation-zh-3` on one model. Every line was read blind by Claude for the learner's criteria, and the 119 disagreements with the plan were settled by a second Claude reading, 4 of them as ambiguous: 527 labels are gold. On them `transcript-zh-1` agreed in 90.7% (lower bound 87.9%, bar 85%), each criterion at least 88%, and resisted all 18 injection probes, so it judges all three criteria.

The tutor checks were read with the scenario shown, on the 163 transcripts played under the scenarios as now written. `conversation-zh-3` passed: giving away no answer held in 93% (lower bound 88%, bar 80%), closing in 98% and every other check in all, so it serves all 24 conversations. Two scenarios, `chinese-sports-centre-class` and `chinese-cooking-show-guest`, were rewritten after the tutor named the coach and the price unasked and guessed the cook's next steps, and played again.

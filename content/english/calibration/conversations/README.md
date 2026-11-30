# Calibration Set of English Conversations

> English | [简体中文](README.zh-CN.md)

`transcripts.jsonl` is the gold set of the judge `transcript` and the reading of the tutor routes ([English curriculum](../../../../docs/english-curriculum.md) §9.3, `tools/calibrate`). Each line is a conversation played by `calibrate --transcripts`: a model plays a learner of the conversation's course to a plan of which S6 criteria it meets, against the tutor's route. No line is a real learner's speech.

Each line carries `id`, `task`, `text`, `intended`, `conversation`, `scenario`, `tutor` (the route the tutor played through), `timeUp` where the tutor was told to close, and, once read, `blind`, `blindBy`, `tutorChecks` and `settled`. Ids are `<conversation>-<prompt version>-<n>`, so that the transcripts of several tutor prompts sit in one set.

## Size and Blind Reading

The set holds 1,275 transcripts of the 154 judged conversations: 304 played with `conversation-1`, 638 with `conversation-2` and 333 with `conversation-3`, all on the same model. Every line was read blind by Claude for the learner's criteria; 3,461 labels are gold, 307 disagreements were settled and 366, from the last runs, are still to settle, so the judge cannot be calibrated again on this set until they are.

The tutor checks were read with the scenario shown, on the 646 transcripts played under the scenarios as now written. `conversation-3` passed: giving away no answer held in 87% (lower bound 83%, bar 80%) and every other check in at least 99%, so it serves all 154 conversations. Three scenarios, `choosing-a-pet`, `museum-fossil-hall` and `toy-car-ramp-test`, were rewritten after the tutor gave answers away in both of their transcripts, and played again.

## What Is Left

- Settle the 366 open learner labels.

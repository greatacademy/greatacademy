# 英语对话校准集

> [English](README.md) | 简体中文

`transcripts.jsonl` 是评分者 `transcript` 的标准答案，也是对导师路由的盲读（[英语课程设计](../../../../docs/english-curriculum.zh-CN.md) §9.3，`tools/calibrate`）。每行是 `calibrate --transcripts` 演出的一段对话：一个模型扮演该对话所属课程的学习者，按计划达成或错过 S6 标准，与导师路由对话。没有一行是真实学习者说的话。

每行带有 `id`、`task`、`text`、`intended`、`conversation`、`scenario`、`tutor`（导师所走的路由）、导师被要求结束时的 `timeUp`，读过之后还有 `blind`、`blindBy`、`tutorChecks` 和 `settled`。id 的形式是 `<对话>-<提示词版本>-<n>`，几个导师提示词的记录可以放在同一个集里。

## 规模与盲读

这个集有 154 段被评判对话的 1,275 份记录：用 `conversation-1` 演出 304 份，`conversation-2` 638 份，`conversation-3` 333 份，模型都相同。每行都由 Claude 盲读了学习者标准；3,461 个标签是标准答案，307 处分歧已定案，最近几轮还有 366 处待定案，定案之前不能在这个集上重新校准评分者。

导师检查在给出场景的情况下盲读，覆盖按现行场景演出的 646 份记录。`conversation-3` 通过：不泄露答案成立 87%（下限 83%，门槛 80%），其余各项都至少 99%，因此服务全部 154 段对话。`choosing-a-pet`、`museum-fossil-hall` 和 `toy-car-ramp-test` 三段的两份记录里导师都泄露了答案，场景改写后重新演出。

## 尚待完成

- 为 366 个未定案的学习者标签定案。

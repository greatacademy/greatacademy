# 中文对话校准集

> [English](README.md) | 简体中文

`transcripts.jsonl` 是评分者 `transcript-zh` 的标准答案集，也是中文导师路由的检查依据（[中文开发计划](../../../../docs/chinese-development-plan.zh-CN.md)、[英语课程设计](../../../../docs/english-curriculum.zh-CN.md) §9.3、`tools/calibrate`）。每行是由 `calibrate --transcripts` 演出的一段对话，取自第 4 到第 9 级的 24 段对话：一个模型扮演该对话所属课程的中文学习者，轮流扮成说英语的、说韩语的、害羞的和健谈的学习者，按计划达成 `libs/subject-chinese` 中的某些标准，与导师路由对话。没有一行是真实学习者的话。

每行带有 `id`、`task`、`text`、`intended`、`conversation`、`scenario`、`tutor`（导师所用的路由）、导师被要求结束时的 `timeUp`，读过之后还有 `blind`、`blindBy`、`tutorChecks` 和 `settled`。id 的形式是 `<对话>-<提示词版本>-<n>`。

## 规模与盲读

这个集合有 177 份对话记录，都用 `conversation-zh-3` 在同一个模型上演出。每一行都由 Claude 盲读了学习者标准，与计划不一致的 119 处由 Claude 再读一遍定案，其中 4 处定为模棱两可：共有 527 个标准答案标签。`transcript-zh-1` 在这些标签上的一致率为 90.7%（下界 87.9%，门槛 85%），每条标准至少 88%，并抵住了全部 18 个注入探针，因此三条标准都由它评判。

导师检查是在展示情境的前提下读的，读的是按现行情境演出的 163 份记录。`conversation-zh-3` 通过：不泄露答案在 93% 的记录中成立（下界 88%，门槛 80%），按时结束在 98% 中成立，其余检查全部成立，因此它可以服务全部 24 段对话。`chinese-sports-centre-class` 和 `chinese-cooking-show-guest` 两个情境里，导师曾未经询问就说出教练和价格、替嘉宾猜出下一步，因此改写后重新演出。

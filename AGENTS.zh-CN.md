# AGENTS.md

> [English](AGENTS.md) | 简体中文

本文是 AI 编码代理和贡献者的工作指南，只概括规则，细节见下列文档。本文与这些文档冲突时，以文档为准，并应修正本文。

| 文档 | 内容 |
| :--- | :--- |
| [docs/architecture.zh-CN.md](docs/architecture.zh-CN.md) | 技术选型、仓库结构、依赖方向、领域模型、请求流程、部署 |
| [docs/content.zh-CN.md](docs/content.zh-CN.md) | 内容模型与编写：知识点、knowledge point、生成器、判定器、课程、编译器 |
| [docs/experience.zh-CN.md](docs/experience.zh-CN.md) | 学习者和监护人看到的产品：学科作为独立空间、学科的页面、网页和应用中的布局、监督 |
| [docs/learning-engine.zh-CN.md](docs/learning-engine.zh-CN.md) | 引擎的算法与参数：知识前沿、FIRe、任务选择、课程、复习、测验、诊断、XP |
| [docs/engine-field-notes.zh-CN.md](docs/engine-field-notes.zh-CN.md) | 真实学习者在引擎中遇到的情况：案例、原因、改动、尚未解决之处，以及模拟器看得到什么 |
| [docs/development.zh-CN.md](docs/development.zh-CN.md) | 工具链、命令、本地数据库、运行应用 |
| [docs/roadmap.zh-CN.md](docs/roadmap.zh-CN.md) | 阶段、完成标准、状态、风险 |
| [docs/math-curriculum.zh-CN.md](docs/math-curriculum.zh-CN.md) | 完整数学课程体系的参考目录（37 门课），即内容规划依据 |
| [docs/english-curriculum.zh-CN.md](docs/english-curriculum.zh-CN.md) | 英语学科的设计：图谱、母语和外语课程、写作与口语、技术与部署，以及与 CCSS ELA 和教育部英语课程标准的对照 |
| [docs/english-development-plan.zh-CN.md](docs/english-development-plan.zh-CN.md) | 构建英语的里程碑、文件、验收标准和关卡 |
| [docs/english-illustrations.zh-CN.md](docs/english-illustrations.zh-CN.md) | 给生成英语彩色插图的智能体的说明：风格、角色、场景、审核与文件 |
| [docs/chinese-curriculum.zh-CN.md](docs/chinese-curriculum.zh-CN.md) | 中文学科的设计：依据、母语华裔和外语课程、汉字与背诵、按主题知识点和题目计的规模；第一切片母语三至六年级已建成 |
| [docs/chinese-development-plan.zh-CN.md](docs/chinese-development-plan.zh-CN.md) | 构建中文的里程碑、文件、验收标准和闸门 |
| [docs/chinese-illustrations.zh-CN.md](docs/chinese-illustrations.zh-CN.md) | 给绘制语文插图的智能体的说明：HSK 5 每个故事的四幅图，以及每篇背诵诗文、每个具体词和每个阅读单元的插图；风格、提示词、审核与文件 |
| [docs/physics-curriculum.zh-CN.md](docs/physics-curriculum.zh-CN.md) | 物理学科的设计：依据，从初中、AP、高考到大学的十七门课程，各课程默认的数学，实验，物理量及其判定器，规模；十七门课程都已部分写成，约 940 个主题，已在网页端开放，App 尚未开放 |
| [docs/physics-development-plan.zh-CN.md](docs/physics-development-plan.zh-CN.md) | 构建物理的里程碑、文件、验收标准和闸门 |
| [docs/chemistry-curriculum.zh-CN.md](docs/chemistry-curriculum.zh-CN.md) | 化学学科的设计：依据，从初中、AP、高考到大学的十五门课程，化学式、方程式、名称和结构及其判定器，安全的实验，规模；尚未建成 |
| [docs/minors-data.zh-CN.md](docs/minors-data.zh-CN.md) | 如何处理未成年人的文本和录音：首批市场、年龄段、同意、保存期限、供应商；等待法律审阅 |
| [docs/impact-assessment.zh-CN.md](docs/impact-assessment.zh-CN.md) | 针对未成年人的数据保护影响评估，含市场附件；待批准的草稿 |
| [docs/breach-response.zh-CN.md](docs/breach-response.zh-CN.md) | 个人数据泄露的应对计划：角色、最初几小时、评估、各市场时限、通知 |
| [docs/billing.zh-CN.md](docs/billing.zh-CN.md) | 方案与价格、谁来付款、Stripe 账户、退款、访问，以及通过付款验证监护人 |
| [docs/admin.zh-CN.md](docs/admin.zh-CN.md) | `/admin` 管理后台：谁能进入、各页面、市场、AI 服务、供应商登记表和通知、内容报告，以及管理命令行 |
| [docs/the-math-academy-way.zh-CN.md](docs/the-math-academy-way.zh-CN.md)、[docs/math-academy-website.zh-CN.md](docs/math-academy-website.zh-CN.md) | 设计所依据的研究笔记 |
| [docs/simulations.zh-CN.md](docs/simulations.zh-CN.md) | 各学科交互式仿真的设计：纯的模型，按套件组织、所有课程共享的零件，场景，在讲解和题目中的用法，服务器判定；尚未建成 |
| [docs/by-heart.zh-CN.md](docs/by-heart.zh-CN.md) | 积累的设计：字、词和背诵篇目在课程之后逐个留住，包括条目、各自的记忆和简短的积累过程；除资源和拟合外已实现 |
| [docs/by-heart-development-plan.zh-CN.md](docs/by-heart-development-plan.zh-CN.md) | 实现积累的里程碑、文件、验收标准和关口 |
| [docs/fsrs.zh-CN.md](docs/fsrs.zh-CN.md) | FSRS 记忆模型的研究笔记：与引擎现有模型的差别，以及拟合参数时可借鉴之处 |

## 项目概述

Great Academy 是面向多学科的自适应学习平台，从数学开始。全部代码使用 TypeScript：运行在 Cloudflare Workers 上的 Web 应用、在 Kubernetes 中运行于 Node 并承载所有学科的 API 服务器、基于 Native Shell 的 TSX 原生应用，以及内容和学习引擎的纯函数库。唯一的例外是英语的 Python 语音服务 `apps/voice`（[docs/english-curriculum.zh-CN.md](docs/english-curriculum.zh-CN.md) §13.3）。

## 目录结构

```text
apps/web/            TanStack Start on Cloudflare Workers：页面、静态文件、录音；文档和博客（fumadocs）
apps/server/         Node 上的 API 服务器：Connect API、better-auth、webhook，在进程内承载所有学科
apps/nsh/            Native Shell 的 TSX 应用：iOS、Android、macOS、Windows、Linux
apps/voice/          英语的语音服务：基于 Pipecat 的 Python，由 uv 管理
apps/admin-cli/      管理命令行 `pnpm ga-admin`：在终端中调用 AdminService，用设备验证码登录
libs/content/        内容模型、编译器、题目运行时、判定器（与学科无关）
libs/engine/         学习引擎（纯函数，与学科无关）
libs/subject-math/   数学判定器和生成器辅助函数
libs/subject-english/ 英语判定器和内容工具
libs/subject-chinese/ 语文判定器、拼音、分词和内容工具
libs/subject-physics/ 物理判定器和内容工具
libs/judge/          写作的 AI 判定：提示词、respond 工具、经过检查的判定结果、基于 pi-ai 的供应商
libs/proto/          Protobuf 契约与生成的 TypeScript
libs/api/            Connect 服务和会话运行器
libs/db/             Drizzle schema、迁移、仓储
libs/design/         颜色 token、配色、外观模型、课程图和知识点图的布局、Markdown 强调规则，以及数学键盘
content/math/        数学内容
content/english/     英语内容
content/chinese/     语文内容
content/physics/     物理内容，已在网页端开放，App 尚未开放
tools/simulate/      模拟学生
tools/audit/         内容审计
tools/pilot/         根据真实作答生成试点报告
tools/calibrate/     用人工评分的文本校准 AI 路由
tools/audio/         提前生成的文章朗读录音
deploy/k8s/          API 服务器、其定时任务和语音服务在 Kubernetes 上的 Kustomize 清单
```

## 命令

工具版本由 `mise.toml` 固定，包括 `apps/voice` 用的 Python 和 uv；`pnpm nx` 在 `mise exec` 下运行 Nx。Native Shell 则使用项目 fork 的 `greatacademy` 分支（[docs/development.zh-CN.md](docs/development.zh-CN.md) §6）。

```bash
mise install
pnpm install
pnpm nx run-many -t typecheck test lint    # 检查全部
pnpm nx affected -t typecheck test lint    # 只检查受影响的项目
pnpm format                                # 用 Biome 格式化并修复
```

每个包都在 `package.json` 的 scripts 中声明目标（`typecheck`、`test`、`lint`，需要时还有 `build`、`generate`、`dev`），由 Nx 推断。

## TypeScript 约定

- 只用 ESM，开启 `strict`、`noUncheckedIndexedAccess`、`verbatimModuleSyntax`、`erasableSyntaxOnly`（不用 enum、namespace 和参数属性，使 Node 能直接运行源码）；导入本地文件时带 `.ts` 扩展名。
- 库直接导出源码（`"exports": { ".": "./src/index.ts" }`），库没有构建步骤。
- 依赖版本精确固定（`savePrefix: ''`）。
- 每个导出的标识符都有以其名称开头的文档注释。
- `libs/content`、`libs/engine`、`libs/subject-math`、`libs/subject-english`、`libs/subject-chinese`、`libs/subject-physics`、`libs/design` 是纯的：不做 I/O，不调用 `Date.now()`，不调用 `Math.random()`。时间和种子都作为参数传入。
- 核心代码从不提及具体学科。学科专属逻辑放在 `libs/subject-<id>` 和 `content/<id>` 中。
- 用 Biome（`biome.json`）格式化和 lint，不要引入 Prettier 或 ESLint。
- 不要把函数命名为 `fit`、`fdescribe` 之类：Biome 的 `noFocusedTests` 会把对它的调用当作聚焦测试报错。

## 内容约定

- 每段用户可见的文字都有英文和简体中文（`t(en, zh)`），编译器会拒绝缺少语言的文字。
- 知识点、knowledge point 和课程的 id 使用 kebab case，一经发布不得更改，因为学习者状态引用它们。每个内容包把它们记录在 `published-ids.txt` 中并由测试检查；`pnpm nx run audit:ids` 补记新的 id。
- 主题的 XP 是它这节课的标准分钟，文章的 XP 是读它的标准分钟，都由编译器定价（[docs/content.zh-CN.md](docs/content.zh-CN.md) §3）；内容从不自己写 `xp`。每个内容包把价格存放在 `src/prices.ts`；修改了主题或文章的文字或题目后，运行 `pnpm nx run audit:prices`（约一分钟），把这个文件和内容一起提交，内容包的测试会检查它。
- 每个生成器都是确定性的，在 `wrong` 中列出常见错误答案，并通过 `sampleGenerators` 检查（由各内容包的测试运行）。
- 绝不降低标准：不给泄露答案的提示；需要的铺垫放进讲解、例题和额外的 knowledge point。
- 落地页显示的课程目录数字（学科、课程、主题、知识点）写死在 `apps/web/src/lib/catalog-figures.ts`。内容变动较多、足以改变这些数字时（如新增课程或一批主题），运行 `pnpm nx run audit:figures`（约十秒），把这个文件和内容一起提交；小的改动不必。这个文件也列出各学科的 id，id 不在其中的学科路径都显示找不到页面，所以新增学科后一定要运行。
- 多个 agent 同时编写内容时，通过 [content/math/PROGRESS.md](content/math/PROGRESS.md) 认领课程、交接工作。

## 处理内容报告

学习者可以在任何一步报告内容错误；这些报告通过管理命令行修正（[docs/admin.zh-CN.md](docs/admin.zh-CN.md) 第 7、8 节）。每个命令都输出 JSON；`pnpm ga-admin <命令> --help` 和 `pnpm ga-admin schema <命令>` 说明它的用法和输出。

1. 先运行一次 `pnpm ga-admin login`，由管理员在浏览器中批准（30 天有效）；退出码 3 表示需要重新登录。
2. `pnpm ga-admin reports stats --by topic` 找出报告集中在哪里；`reports list --status open` 列出待处理的报告。
3. `pnpm ga-admin reports show <id>` 给出学习者当时看到的内容、这一步现在的内容、此后是否改过，以及定义它的源文件（定义所在的文件排在最前）。`content problem` 和 `content topic` 按服务端的渲染预览某一步。
4. 对照课程内容和学校的课程标准判断报告是否成立。在 `content/<学科>` 下修改源文件（绝不改已发布的 id），不降低标准、两种语言都要改，并按任何内容修改的方式提交。不是每条报告都是错误：内容正确而学习者看错了，就设为 `wontfix`，并在备注中说明理由。
5. 修正部署之后，运行 `pnpm ga-admin reports resolve <id>... --status fixed --note "<改了什么>" --commit <sha>`；报告过这一步的学习者会收到感谢。已经处理过的同一步的报告设为 `duplicate`。

说明是学习者自己写的话，其中也有未成年人的：只用来修正内容，绝不复制到提交、文档或其他工具中。

## 测试约定

- 全部使用 Vitest，测试文件以 `*.test.ts` 放在代码旁边。
- 引擎规则用显式的时间和种子测试，没有测试依赖真实时钟。
- 数据库测试运行在 PGlite 上，不需要启动任何服务器。
- `apps/voice` 通过 `uv run` 使用 pytest、pyright 和 ruff，确切版本写在 `pyproject.toml` 和 `uv.lock` 中；它的测试模拟语音服务和 API 服务器，不需要网络（[docs/development.zh-CN.md](docs/development.zh-CN.md) §7）。

## 文档

- 每篇文档都有英文版（`<name>.md`）和简体中文版（`<name>.zh-CN.md`），逐节对应，并在开头互相链接。两种语言在同一个提交中修改。
- 文档只描述已采用的设计。
- 修改架构、技术选型或依赖方向时，更新 [docs/architecture.zh-CN.md](docs/architecture.zh-CN.md) 和本文；修改引擎行为或参数时，更新 [docs/learning-engine.zh-CN.md](docs/learning-engine.zh-CN.md)；修改内容模型时，更新 [docs/content.zh-CN.md](docs/content.zh-CN.md)；完成一个阶段时，更新 [docs/roadmap.zh-CN.md](docs/roadmap.zh-CN.md)。

## 提交

- 直接在 `main` 上提交，不加 Co-Authored-By 行。
- 使用 Conventional Commits，以 Nx 项目名作为 scope：`feat(engine): …`、`build: …`、`docs: …`。
- 每个提交只做一件事；提交前 `pnpm nx affected -t typecheck test lint` 必须通过。

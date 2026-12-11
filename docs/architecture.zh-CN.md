# Great Academy 架构

> [English](architecture.md) | 简体中文

Great Academy 是一个自适应学习平台，基于 [The Math Academy Way](the-math-academy-way.zh-CN.md) 所描述的机制：
- 由细粒度知识点构成的知识图谱；
- 掌握学习；
- 层级间隔重复系统（FIRe）；
- 自适应诊断；
- XP 激励机制。

平台为多学科设计，第一个实现的学科是数学。

本文描述已实现的系统：技术选型、仓库结构、依赖方向，以及各部分如何协作。算法规格见[学习引擎](learning-engine.zh-CN.md)，内容格式见[内容](content.zh-CN.md)。

---

## 1. 原则

1. **每个学科一张知识图谱，课程只是视图。**
   - 知识点（topic）、边和 knowledge point 只编写一次。
   - 课程是知识点的有序选取，按单元、模块分组展示，并附带掌握下限（mastery floor）。
   - 引擎只在图谱上运行，从不在课程上运行（[数学课程体系 §4](math-curriculum.zh-CN.md#4-结构与复用分析)）。
2. **核心与学科无关。** 引擎、存储和 API 中没有任何数学专属逻辑。
   - 一个学科提供三样东西：内容（知识点、课程）、答案判定器和渲染器。
   - 数学是第一个学科包。
3. **绝不降低标准。** 以下是书中的教学法规则，由引擎强制执行，而不是交给界面决定：
   - knowledge point 只能通过实际表现来通过；
   - 学生不能编辑自己的知识画像；
   - 诊断之外，"我不会"按答错计，不会让学习者少做一道题。
4. **事件日志优先。** 每次作答、每个任务、每次诊断应答，都追加写入不可变的事件日志。
   - 学生模型（重复状态、能力、XP）是派生状态，可以用引擎重放日志来重建。
   - 因此修改引擎参数只需重放，不需要数据迁移。
5. **一种语言，处处共享。**
   - 全部代码使用 TypeScript。唯一的例外是英语的 Python 语音服务 `apps/voice`（[英语课程体系 §13.3](english-curriculum.zh-CN.md#133-语音服务)）。
   - 引擎和内容运行时都是没有 I/O 的纯函数，同一份代码运行在 API 服务器、浏览器、原生应用、测试和离线模拟中。
6. **内容即代码。**
   - 知识点、knowledge point 和题目生成器都是 TypeScript 模块，通过 git 评审。
   - 发布前由编译器校验图谱。

## 2. 技术选型

| 领域 | 选型 | 说明 |
| :--- | :--- | :--- |
| 语言 | **TypeScript 7**（原生 `tsc`）、ES2024、仅 ESM | 全部开启严格模式 |
| Monorepo | **pnpm workspaces + Nx**（推断目标、本地缓存） | 工具版本由 **mise** 固定 |
| Lint / 格式化 | **Biome** | 一个工具，根目录一份配置 |
| 测试 | **Vitest** | 每个库都有单元测试；集成测试使用 PGlite |
| 契约 / RPC | **Protobuf + buf + Connect**（`protobuf-es` v2、`connect-es` v2）、`protovalidate` | Web 与原生应用共用一份契约；原生应用走 JSON 传输 |
| Web 应用 | **TanStack Start**（Router、Query、Form），运行于 **Cloudflare Workers**；**React 19** | 用 Cloudflare 的 **`cf`** 命令行构建、运行和部署，不用 wrangler；它渲染页面、提供静态文件和录音，不持有 secret；文档和博客是由 **fumadocs**（fumadocs-mdx、fumadocs-ui）编译的 MDX |
| API 服务器 | **Node.js 26**、`node:http`，由 **rolldown** 打包成一个文件；镜像 `ghcr.io/greatacademy/api` | 提供 Connect API、better-auth、Stripe 和 Apple 的通知以及语音服务的调用，每个学科在自己的 Pod 中编译（§6.1） |
| UI | **Base UI**、**Tailwind CSS v4**、Phosphor 图标 | 设计 token 来自 `libs/design` |
| 数学渲染 / 输入 | **KaTeX**（渲染）、**MathLive**（输入）、**Compute Engine**（解析学生答案） | 组件在 `apps/web`；原生应用由应用自身渲染，再显示在 Native Shell 的 `WebView` 中，样式表、字体和 MathLive 从 Web Worker 的 `/embed` 加载 |
| 账户 | **better-auth**（邮箱或用户名加密码、通行密钥、邮箱验证码、Google 和 Apple），运行在 API 服务器中，地址为 `https://greatacademy.dev/api/auth`，以网站（`SITE_URL`）为基础 URL | Web（`greatacademy.dev` 的仅限主机的 cookie，Web Worker 也能看到）与原生应用（bearer token）共享会话 |
| 邮件 | **Cloudflare Email Service**，通过它的 REST API，使用 `CLOUDFLARE_ACCOUNT_ID` 和 `CLOUDFLARE_EMAIL_TOKEN`；或 **Resend**，通过 HTTP 调用，使用 `RESEND_API_KEY`。设置 `EMAIL_PROVIDER` 按顺序列出要用的服务，`EMAIL_FROM` 是发件人 | 密码重置、邮箱验证、通知、提醒和告警，每封都有 HTML 和纯文本两部分，且只用一种语言：本人请求的邮件使用请求的语言（网页的 `ga-locale` cookie，否则为 `Accept-Language`，原生应用会把它设为应用自己的语言），定时发送的邮件使用 `user.locale`，即此人最近使用的语言，每次 API 请求都会更新它；都不知道时用英语（`apps/server/src/templates.ts`）。两者都是 HTTP 调用，所以服务器不需要 SMTP 客户端。两者都列出时，只有第一个因暂时性原因（限流、每日上限、投递失败或故障）失败时才由第二个发送，配置或邮件本身有误时不切换（`apps/server/src/email.ts`） |
| 支付 | **Stripe**，美国公司的一个账户，在 API 服务器中使用 `stripe`（其 fetch 客户端和 Web Crypto） | 自动续费的银行卡方案，以及不续费的支付宝和微信支付方案（[计费](billing.zh-CN.md)）；Checkout 和客户门户都是 Stripe 的页面，银行卡信息不会经过我们 |
| 数据库 | **PostgreSQL 18**，运行在 **CloudNativePG** 上，API 服务器通过 **postgres.js** 访问；**Drizzle ORM** + drizzle-kit 迁移 | 测试中用 **PGlite**；开发时用 OrbStack 中的 `postgres:18-alpine` 容器 |
| 移动端和桌面端 | **[Native Shell](https://nsh.dev)**（`nsh`，来自项目 fork 的 `greatacademy` 分支），内购用的 StoreKit 在应用自己的 Rust crate 中，应用用 TSX 编写，运行在它的 QuickJS 运行时上 | 一个应用，在 iOS、Android、macOS、Windows 和 Linux 上使用各平台自己的视图；与 Web 共用契约和 token |
| 语音服务 | 由 **uv** 管理的 **Python 3.14**，**Pipecat** 1.15.0 及其 FastAPI WebSocket 传输，运行在 **uvicorn** 上；**pytest**、**ruff**、**pyright** | 英语实时对话，是长驻进程；内部没有 LLM 服务，导师的回合由 API 服务器通过 HTTP 给出；票据用 Ed25519 校验（`cryptography`） |
| 集群 | **Kubernetes** 1.33，运行在 Hetzner Cloud 的 Talos 上，**ingress-nginx**、**cert-manager**、**external-dns**、**CloudNativePG**、**KEDA** | API 服务器、其定时任务、语音服务和 PostgreSQL，在同一个命名空间 `greatacademy` 中；清单在 `deploy/k8s`（§6） |
| 对象存储 | **R2** | 内容中的图片，生成的图形是内嵌 SVG（[内容 §4](content.zh-CN.md#4-knowledge-point-与生成器)）；朗读录音，存放在网站公开文件的存储桶 `greatacademy` 中的 `audio/<subject>/<name>.mp3`，供语音服务用的为 `.wav`，由 Web Worker 在同一路径提供，支持范围请求并缓存一年，因为一个名字所指的内容从不改变（[内容 §11](content.zh-CN.md#11-英语)）；监护人的签字表格，存放在单独的存储桶 `ga-guardian-forms` 中，API 服务器通过 R2 的 S3 API 访问，决定后删除（[未成年人数据 §6](minors-data.zh-CN.md#6-账号与同意)） |

## 3. 仓库结构

```text
apps/web/             TanStack Start on Workers：页面、静态文件和录音；调用 API 服务器
apps/server/          Node 上的 API 服务器：libs/api、better-auth、通知；以及每个学科的进程（§6.1）
apps/nsh/             Native Shell 的 TSX 应用（iOS、Android、macOS、Windows、Linux）
apps/voice/           英语的语音服务，用 Python 基于 Pipecat 编写：轮流说话、打断、票据、排空
apps/admin-cli/       管理命令行：在终端中调用 AdminService，供管理员和智能体使用，用设备验证码登录
libs/proto/           契约：proto/ga/<domain>/v1/*.proto、buf 配置、gen/（生成代码，提交入库）
libs/api/             Connect 服务实现与会话执行器；与传输方式和宿主无关
libs/engine/          学习引擎：图谱、知识前沿、FIRe、任务选择、诊断、XP、测验（纯函数）
libs/content/         内容模型：知识点/课程定义、编译器与校验器、题目运行时、答案判定
libs/subject-math/    数学学科：数学答案判定器、数学题目生成器的辅助函数
libs/subject-english/ 英语学科：句子和单词判定器、题库工具
libs/subject-chinese/ 语文学科：汉字和拼音判定器、拼音转换、分词、题库工具
libs/subject-physics/ 物理学科：判定器（含 libs/subject-math 的物理量判定器）、物理量题和选择题的工具
libs/judge/           写作的 AI 判定：提示词、respond 工具、引用经过原文核对的判定结果、经 pi-ai 连接的供应商
libs/db/              Drizzle schema、迁移和仓储（PostgreSQL）
libs/design/          颜色 token、配色和外观模型（§8），以及为 Web 和原生应用生成的形式，还有课程图和知识点图的布局，两个渲染器共用的 Markdown 强调规则，以及屏幕数学键盘的各层和空格键输入的内容
content/math/         编写的数学内容：知识点、课程
content/english/      编写的英语内容：知识点、课程
content/chinese/      编写的语文内容：知识点、课程
content/physics/      编写的物理内容：知识点、课程；App 具备它的输入方式之前，只列给网页端
tools/simulate/       模拟学生，用于调参和检验引擎
tools/audit/          内容审计：大纲覆盖和启发式质量检查
tools/pilot/          试点报告：根据作答和事件日志，找出真实学习者卡住的地方
tools/calibrate/      校准：经盲评的标准答案，路由在所属评分者的标准答案上运行，并记录校准
tools/audio/          录音：提前朗读文章、单词、句子、发音、音节和开场白，列出已生成的录音并上传
deploy/k8s/           集群的清单：API 服务器、其定时任务、语音服务、ingress 和网络策略，以及推送和校验的 mise 任务
docs/                 文档（英文 + 简体中文）
```

### 3.1 依赖方向

```text
apps/server ──► libs/api ──► libs/db ──► libs/engine ──► libs/content
   │              │                                       ▲
   │              ├──► libs/judge ──► libs/content         │
   │              └──► libs/proto                         │
   │                                               libs/subject-math ◄── content/math
   │                                                      ▲
   │                                               libs/subject-physics ◄── content/physics
   └──► content/math, content/english, content/chinese
apps/web ──► libs/proto, libs/design
apps/web ╌╌► apps/server，经 HTTP（没有包依赖）
apps/nsh ──► libs/proto, libs/design
tools/simulate ──► libs/engine, content/math, content/english
tools/audit ──► libs/content, content/math, content/english, content/chinese, content/physics
tools/pilot ──► libs/db, libs/engine, content/math, content/english
tools/calibrate ──► libs/judge, libs/db, libs/api, libs/subject-english, libs/subject-chinese
tools/audio ──► libs/content, content/english, content/chinese
apps/voice ╌╌► apps/server，经 HTTP（没有包依赖）
apps/admin-cli ──► libs/proto；╌╌► apps/server，经 HTTP
```

- `libs/content` 不依赖仓库内任何库，它定义所有学科都要实现的类型。
- `libs/engine` 只依赖 `libs/content` 的类型。它没有 I/O、没有时钟（时间作为参数传入），也没有随机性（种子作为参数传入）。
- `libs/subject-math`、`libs/subject-english` 和 `libs/subject-chinese` 只依赖 `libs/content`。`libs/subject-physics` 依赖 `libs/content` 和 `libs/subject-math`，用它的精确运算和 `quantity` 判定器，化学也会共用后者。
- `libs/design` 不依赖仓库内任何库，也没有 I/O，因此 Web 和原生应用可以共用。
- `content/<subject>` 依赖 `libs/content` 和对应的学科库。
- `libs/api` 基于 `libs/db` 和引擎实现服务，但不知道宿主：请求的用户和数据库客户端以 Connect context value 传入，时钟和种子通过注入提供。它的测试在 PGlite 上端到端地运行服务。
- `libs/judge` 依赖 `libs/content` 的类型和 pi-ai。它不知道任何学科，也不接触数据库：`libs/api` 把标准、文本和模型客户端交给它，再保存它返回的结果。
- `apps/voice` 用 Python 编写，不引入仓库内任何代码。它用自己的凭据在集群内经 HTTP 访问 API 服务器，获取每个会话的语音服务和导师的回合，并写入结果；它与客户端共用的 WebSocket 以二进制消息传输 PCM，其余是在 `apps/voice` 中定义的 JSON 文本消息。
- 只有 `apps/*` 负责把存储、传输、认证和内容装配到一起。`apps/server` 是唯一引入内容和数据库的应用；Web Worker 两者都不引入，经 HTTP 访问 API。

## 4. 领域模型

| 实体 | 含义 |
| :--- | :--- |
| Subject（学科） | 拥有自己知识图谱的一个学习领域：先是 `math`，之后扩展其他学科 |
| Topic（知识点） | 一个可教的概念，一节约 10–30 分钟的课；图谱中的节点 |
| Knowledge point（KP） | 知识点中的一步：讲解、例题、题目生成器；每个知识点 2–4 个 |
| 先修边 | 知识点 → 它所需要的知识点；决定知识前沿 |
| 关键先修 | KP → 知识点：该 KP 最直接依赖的早期技能；驱动补救 |
| 包含边 | 知识点 → 更简单的知识点，权重 0–1：高级知识点隐式练习了多少简单知识点；驱动 FIRe |
| Course（课程） | 按单元和模块分组的有序知识点，附带掌握下限 |
| Learner（学习者） | 学习的人，有一个用户账户 |
| Guardian（监护人） | 受学习者邀请关注学习者的用户，监督未成年人：为其选择课程、设定目标 |
| League group（联赛小组） | 同一段位中一周内竞争的最多 30 名学习者 |
| Enrollment（选课） | 学习者在某学科的课程：一门当前，其余为历史 |
| Topic state（知识点状态） | 学习者在某知识点上的重复状态（派生数据） |
| Task（任务） | 学习者任务面板上的课程、复习、阅读、测验或诊断 |
| Event（事件） | 不可变记录：任务开始、提交答案、任务完成、诊断作答 |

内容的完整模型见[内容](content.zh-CN.md)，派生的学习者状态定义见[学习引擎](learning-engine.zh-CN.md)。

## 5. 请求流程

1. 客户端调用 `/api/rpc/ga.<domain>.v1.*` 下的 Connect 服务。Web 端携带会话 cookie，原生应用携带签名的 bearer token，由 better-auth 的 `bearer` 插件在登录时通过 `set-auth-token` 响应头签发。better-auth 本身位于 `/api/auth/*`。管理命令行用设备验证码登录（better-auth 的 `deviceAuthorization` 插件，在网站的 `/device` 上批准），携带同样的签名 bearer token；它的会话标明了客户端，只能访问 `AdminService`，从登录起 30 天后结束（[管理后台第 8 节](admin.zh-CN.md#8-管理命令行)）。
2. API 服务器用 better-auth 完成认证，再从 PostgreSQL 读取学习者状态，所用的连接池由进程内的请求共用。
3. 服务调用引擎，传入：
   - 学科图谱（从学科的 manifest 读取，并在进程内缓存）；
   - 学习者状态；
   - 当前时间。
4. 引擎返回新状态和需要记录的事件。服务在同一个事务中写入两者，然后返回响应。

任务以**会话**的方式进行，每个请求一道题（先 `StartTask`，再反复 `SubmitAnswer` 直到得出结果）。会话执行器（`libs/api/src/runner.ts`）是建立在引擎的课程、复习、测验和诊断规则之上的纯状态机。它的状态只保存题目引用（知识点、学习点、种子），从不保存题目本身。 已结束的会话仍可阅读：`ListSessions` 列出学习者在一门课程中已结束的会话，`GetSession` 重新打开其中一个，显示题目、作答和解答。`GetTopic` 返回课程中任一主题的课文、由种子生成的新例题，以及它依赖和通向的主题，学习者可以随时重读课文；阅读不改变学习者状态。

题目实例在服务端由种子生成，也在服务端判分，都在 API 服务器所调用的该学科自己的进程中进行（§6.1）。答案在提交之前绝不发送给客户端。

API 服务器（`apps/server`）用 `src/handler.ts` 应答 `/api` 和 `/voice/v1` 下的一切请求。浏览器、原生应用和 webhook 在网站自己的源上访问 `/api`，即 `https://greatacademy.dev/api/...`：Web Worker（`apps/web/src/server.ts`）把 `/api/` 下的每个请求原样转发到 API 服务器的源站主机 `https://api.greatacademy.dev`，请求体以流传递，重定向原样返回。这个主机在同一个 Cloudflare 区域中，所以 Worker 的子请求在 `CF-Connecting-IP` 中保留学习者的地址。Web 应用的页面在服务端渲染时不含学习者数据，在浏览器中通过 Connect 客户端和 TanStack Query 从自己源上的 `/api` 获取，因此页面在服务端从不需要会话。展示课程目录的公开页面，包括落地页、学科介绍页、`/courses` 和每门课程的页面，在服务端渲染时就带上目录，以便搜索引擎读到课程：Worker 从 API 服务器取课程目录、方案和单门课程的大纲，每样保留五分钟，既存在自己的内存中，也存在同一数据中心所有 Worker 共用的缓存中，随页面一起发出（`src/lib/catalog-seed.ts`）；不存在的课程返回 404。没有跨源的调用，所以没有 CORS，也没有预检请求。每个公开页面在每种语言下各有一个地址：英文不带前缀，中文在 `/zh` 下（`/zh/pricing`、`/zh/courses/algebra-i`）；路由器去掉和加上这个前缀（`src/lib/locale-path.ts`），每个公开页面用 `hreflang` 列出两个地址，规范地址是它自己语言的那个。`ga-locale` cookie（否则看 `Accept-Language`）要中文的访问者，从英文地址被转到中文地址；在公开页面上切换语言会去往另一个地址并设置 cookie。其他页面的语言取自 cookie，否则看 `Accept-Language`，只有一个地址。无论哪种，语言都在服务端决定，所以首屏即为该语言。

`/` 取决于访问者。未登录时是落地页，落地页也可通过 `/home` 供所有人访问，并在服务端渲染。登录后，打开最近学习的课程的下一个任务；没有课程但有监护学习者的账号转到 `/guardian`，其他没有课程的账号会被问到谁来学习。服务端只凭会话 cookie 就能在两者之间选择，所以已登录的学习者不会看到落地页闪现。课程目录是单独的公开页面 `/courses`，每个学科还有公开介绍页 `/subjects/{subject}`；理念、价格、博客和文档各有公开页面 `/approach`、`/pricing`、`/blog` 和 `/docs`；`robots.txt` 把搜索引擎指向 `sitemap.xml`，它由 Worker 根据课程目录、博客文章和文档生成，列出每个公开页面的两种语言（`src/routes/sitemap[.]xml.ts`）；`llms.txt` 为语言模型做同样的事，并写明每个页面的内容（`src/routes/llms[.]txt.ts`）。页面用结构化数据描述自己，内容取自页面上显示的文字和数字：每个页面都有机构信息，每门课程是一个 `Course`，套餐是一个 `Product`，每个套餐和计费周期各有一个按服务器价格的 `Offer`，常见问题页是 `FAQPage`，每篇文章是 `BlogPosting`。首页和每个学科介绍页在每种语言下各有一张 1200×630 的分享图（`public/og`）。文档和博客是 `apps/web/content/docs` 和 `apps/web/content/blog` 中的 MDX 文件，英文为 `<name>.mdx`，中文为 `<name>.zh-CN.mdx`，由 fumadocs-mdx 的 Vite 插件编译进 Worker（`src/lib/docs.ts`）；它们的语言取自页面的地址。文档由 fumadocs-ui 排版，使用网站的配色；它的搜索是 fumadocs 自带的、覆盖两种语言的搜索，在 `/api/` 之外的 `/docs-search` 应答。

`apps/web/src/server.ts` 是 Worker 的入口，TanStack Start 在这里提供页面、静态文件和录音。`apps/server/src/main.ts` 是 API 服务器的入口：`job daily` 运行 `libs/api/src/retention.ts` 中的保存期限规则和方案提醒，`job quarter` 每 15 分钟运行一次 `libs/api/src/costs.ts` 中的费用检查，把告警用电子邮件发给管理员，并判定已交上的文章（§6）。`PrivacyService` 负责年龄问题、同意、验证和删除（[未成年人数据](minors-data.zh-CN.md)），`libs/api/src/capabilities.ts` 中的 `requireStudy` 是 `StartTask` 之前的关口；账号要先验证邮箱才能学习，这一条排在年龄规则之后；儿童账号没有邮箱，算作已验证。注册时拒绝临时邮箱（以 `mailchecker` 包的名单为准），也拒绝已有账号的 Gmail 邮箱的另一种写法（Gmail 忽略点号和 `+` 之后的部分），这种写法登录和重设密码时都对应到那个账号（`apps/server/src/addresses.ts`）。账号服务在回复之后才发送邮件，这样注册或重设密码用了多长时间，不会透露某个邮箱有没有账号；重设密码的令牌以哈希保存。除了密码，还可以用通行密钥登录（`@better-auth/passkey`，表 `passkey`），邮箱验证后在设置中添加；可以用发到邮箱的六位验证码登录（better-auth 的 email OTP，以哈希保存，十分钟有效，可试三次），验证码只用于登录，同时也验证了邮箱；也可以用 Google 或 Apple 登录，各自只在 Secret `api` 中有其密钥时开启，页面通过 `GET /api/auth/sign-in-methods` 得知。这些方式都不会创建账号，只有注册页在年龄问题之后用 Google 或 Apple 注册时才会（`requestSignUp`）；这样的账号用户名是 `learner` 加六位随机数字，本人可以修改，邮箱已由提供方验证。用提供方登录时，找到已验证的同一邮箱的账号；在设置中可以关联任意邮箱的提供方账号（`apps/server/src/sign-in.ts`）。`AdminService` 为 `/admin` 的后台和管理命令行提供服务（[管理后台](admin.zh-CN.md)），并拒绝没有该角色的人。`ReportContent` 记录学习者对某一步的报告，按课程内容重建这一步，并记下服务端的构建版本 `GA_VERSION`；`deploy/k8s/push.sh` 把镜像标签作为这个版本写进镜像（[管理后台第 7 节](admin.zh-CN.md#7-内容报告)）。`BillingService` 出售并管理方案（[计费](billing.zh-CN.md)）；计费开启时，没有某学科方案的学习者学习其免费部分，由 `libs/api/src/billing.ts` 中的 `planCovers` 判断、`forLearner` 把课程缩小到免费部分，`requirePlan` 拒绝没有方案覆盖的学科中的对话。Stripe 的事件到达 `/api/stripe`；处理程序校验每个签名，把事件读成 `BillingEvent`（`apps/server/src/stripe.ts`），再由 `applyBillingEvent` 记录，重复或迟到的事件不会造成改变。App Store Server Notifications 到达 `/api/apple`（[计费](billing.zh-CN.md) §8）。

监护人读取学习者数据时，使用与学习者相同的只读调用：`GetDashboard`、`GetCourseProgress`、`ListCourseProgress` 和 `ListSessions` 接受可选的 `learner_id`，只有调用者关注了该学习者才生效。监督人的决定 `ChooseCourse`、`KeepCourse`、`SetGoals` 和 `SetEndDate` 也接受它；由监护人监督的学习者自己调用这些会被拒绝（[体验 §5](experience.zh-CN.md#5-监督)）。其他会改变数据的调用不接受 `learner_id`。`GetSession` 接受它来只读地打开已完成的任务：显示与学习者看到的相同的结果；诊断还会逐题列出，而学习者自己的结果不列。进行中的任务不能打开。

## 6. 部署

- **生产：**
  - Web Worker（`apps/web`，`ga-web`），对外地址为 `greatacademy.dev`，用 `cf deploy` 部署。它渲染页面、提供静态文件，通过它唯一的绑定，即公开文件的 R2 存储桶（`BUCKET`），提供录音，并把 `/api/` 下的每个请求转发到 API 服务器。它没有 secret，也不访问数据库；页面在浏览器中从自己的源调用 API。
  - API 服务器（`apps/server`），它的源站主机 `api.greatacademy.dev` 只有 Web Worker 使用。`pnpm nx run server:build` 用 rolldown 把它打包成 `dist/server.mjs` 以及命令需要时才导入的分块，使 `migrate` 和 daily 任务从不加载学科；镜像 `ghcr.io/greatacademy/api` 只含 Node、这些文件和迁移。镜像的命令有：`node server.mjs` 提供 HTTP 服务，`subject <id>` 为 API 服务器提供一个学科，`job daily` 和 `job quarter` 是定时任务，`migrate` 执行迁移，以及 `grant-admin <email>`。它在集群中以 Deployment `api` 运行：按 CPU 在二到六个副本之间伸缩，有 PodDisruptionBudget，每个 Pod 在服务器启动前于 init 容器中、持 PostgreSQL 咨询锁执行迁移，以无特权用户在只读文件系统上运行，读完每个学科的 manifest 后 `/healthz` 才就绪（§6.1）。每个学科以一个副本的 Deployment `subject-<id>` 运行，前面是同名的 Service（`deploy/k8s/subjects.yaml`）。
  - 服务器从环境变量读取设置（`apps/server/src/config.ts`）：由 `deploy/k8s/api.env` 生成的 ConfigMap，以及由 `deploy/k8s/keys.py` 写入、不打印任何值的 Secret `api`。Secret 中有 `DATABASE_URL`、`BETTER_AUTH_SECRET`、加密 AI 供应商 API 密钥的 `AI_KEYS_SECRET`、语音服务的密钥，以及各供应商的密钥，其中包括[计费](billing.zh-CN.md) §10 中的 Stripe 密钥，以及 Google 登录（`GOOGLE_CLIENT_ID`、`GOOGLE_CLIENT_SECRET`）和 Apple 登录（`APPLE_SIGN_IN_*`，其客户端密钥由服务器在启动时签发）的 OAuth 客户端。
  - CronJob `daily`（UTC 03:00）和 `quarter`（每 15 分钟）运行同一个镜像。daily 任务，以及没有 `AI_KEYS_SECRET` 时的 quarter 任务，不编译任何学科。
  - ingress-nginx 把 API 服务器的源站主机 `api.greatacademy.dev/api/` 路由到 API 服务器，把 `voice.greatacademy.dev/v1/conversation` 路由到语音服务，证书来自 cert-manager。external-dns 把两条记录写为经 Cloudflare 代理。Cloudflare 向源站出示我们的客户端证书，nginx 只接受出示了它的连接（回源认证，区域为 Full (strict)），所以每个请求都经过 Cloudflare，服务器从 `CF-Connecting-IP` 取得客户端地址。语音服务在 `/voice/v1` 下的调用只在命名空间内部进行。NetworkPolicy 允许 ingress-nginx 访问 API 服务器和语音服务、语音服务访问 API 服务器、Prometheus 访问指标，出站只允许 DNS、PostgreSQL 和公网 HTTPS。
  - `mise run k8s:push` 打包服务器，构建并推送两个镜像，再把 `deploy/k8s` 固定到它们的 digest；`mise run k8s:check` 校验清单，不接触集群。[deploy/k8s](../deploy/k8s/README.zh-CN.md) 说明集群、Secret 和每一步。
  - 监护人的签字表格存放在 R2 存储桶 `ga-guardian-forms` 中，服务器通过 R2 的 S3 API（aws4fetch）、用只限于该存储桶的账户令牌访问。邮件经 Cloudflare Email Service 的 REST API 或 Resend 发送。
  - **Cloudflare 边缘**，区域 `greatacademy.dev`，免费方案：一条限流规则在某个地址 10 秒内向登录、注册或重置密码发出超过 8 个请求时，封锁它 10 秒，在 better-auth 自己的限制之前生效；为训练 AI 模型收集文本的爬虫被拦截；Smart Tiered Cache 从离源站最近的数据中心取静态文件；根域名的 DMARC 报告发给 Cloudflare。Cloudflare Turnstile 保护登录、注册和重置密码：账号服务在这四个路径上要求 `x-captcha-response` 中的令牌（`apps/server/src/auth.ts` 的 `TURNSTILE_ENDPOINTS`，配合 `TURNSTILE_SECRET_KEY`），并连同学习者的地址交给 Cloudflare 核验；网页在表单中显示验证组件，应用在网站源上的 web view 中显示它（`apps/nsh/screens/Turnstile.tsx`），脚本无法绕过。只有正式网站要求验证：开发服务器没有密钥，客户端只在连接 `greatacademy.dev` 时显示验证组件。Cloudflare Access 保护 `greatacademy.dev/admin` 和两个主机上的 `AdminService`（`greatacademy.dev/api/rpc/ga.admin.v1.AdminService` 以及 `api.greatacademy.dev` 上的同一路径），其他人在服务器检查角色之前就被边缘拒绝（[管理后台](admin.zh-CN.md) 第 2 节）。
  - **API 服务器中的限流**，计数存在 PostgreSQL 中，让每个 Pod 数的是同一批请求。正式环境中，账号服务按地址和路径使用 better-auth 的限制，计数在它的表 `rate_limit` 中（`apps/server/src/auth.ts` 的 `AUTH_RATE_LIMIT`）：登录、注册以及修改密码或邮箱 10 秒内 3 次，发送邮件每分钟 3 次，其他路径 10 秒内 100 次；读取会话不计数。Connect 服务允许每个已登录的学习者、或登录前的每个地址每分钟 300 个请求，由 rate-limiter-flexible 的 `RateLimiterDrizzle` 在表 `request_limit` 中计数，超出时返回 429 `resource_exhausted` 和 `Retry-After`（`apps/server/src/limits.ts`）；没有地址的请求只会到达 Cloudflare 之外的服务器（如开发环境），不计数。这个库导入 drizzle-orm 却没有声明它，而且模块名在运行时才拼出来，打包时看不到：`pnpm-workspace.yaml` 把它声明为 peer 依赖（`packageExtensions`），`patches/rate-limiter-flexible@11.6.2.patch` 改为按字面名导入，于是 rolldown 会把它打包进去。文本评判和口语时长仍各有按学习者计的配额（[管理后台](admin.zh-CN.md) 第 5 节）。
- **区域。** 无论学习者在哪个市场，数据都留在美国西部：
  - PostgreSQL、API 服务器和语音服务运行在 Hetzner Cloud 位于俄勒冈州 Hillsboro 的机房（`hil`）的同一个 Kubernetes 集群上，备份也留在美国。
  - PostgreSQL 是 `cnpg-system` 中共享的 CloudNativePG 集群 `pg-cluster` 里的数据库 `greatacademy`。API 服务器在集群内部用 postgres.js 直接连接它，因此数据库没有公网端口。每个 API pod 维持一个最多 10 个连接、由其请求共用的连接池，每个任务最多 2 个，因为集群由其他项目共用。
  - Web Worker 不查询数据库，在边缘运行。
  - R2 存储桶在首次使用前手动创建，位置提示设为 `wnam`，因为存储桶的位置之后不能更改。
  - 数据只存放在一个国家，对其他每个市场都构成跨境传输，所以 `/legal/privacy` 的隐私声明写明数据存放在美国（[未成年人数据 §12](minors-data.zh-CN.md#12-供应商)）。
- **开发：**
  - `pnpm nx run server:dev` 在 Node 下运行 API 服务器，改动后自动重启，地址为 `http://localhost:4701`。它读取从 `.env.example` 复制而来的 `apps/server/.env.local`，连接 OrbStack 中 `postgres:18-alpine` 容器里的 PostgreSQL。
  - `cf dev` 通过 Vite 在 workerd 中运行 Web Worker，Vite 把 `/api` 代理到 API 服务器（`apps/web/vite.config.ts` 中的 `API_URL`，否则为 `http://localhost:4701`），所以页面和生产环境一样调用自己的源。详见[开发指南](development.zh-CN.md)。
  - 语音服务用它的生产镜像在 PostgreSQL 旁边的容器中运行，访问主机上的 API 服务器和网站（[开发指南](development.zh-CN.md) §7）。
- **移动端和桌面端：** 用 `nsh package` 构建各平台的安装包，在网站自己的 `/api` 上调用同一个 API（`apps/nsh/lib/rpc.ts` 中的 `SITE_URL`）。
- **英语**增加了通过 pi-ai 使用、由平台管理员配置供应商的 AI 模型，以及运行在同一集群上的语音服务（[英语课程体系 §13](english-curriculum.zh-CN.md#13-技术与部署)）。

### 6.1 各自进程中的学科

生成器是代码，所以内容不能当作数据加载：学科的内容包在进程启动时编译。在集群中，每个学科有自己的进程和 Pod：`node server.mjs subject <id>` 编译一个学科（`apps/server/src/main.ts` 中的 `SUBJECTS`），之后才开始监听，并通过 HTTP 提供它的网关，因此没有哪个 Pod 装着所有学科的内容。单独编译时，物理约占 0.3 GB、用时一秒，数学 0.65 GB，英语 0.85 GB，中文 1.1 GB、用时十五秒；`deploy/k8s/subjects.yaml` 按学科确定每个 Pod 的大小。API 服务器通过 `SUBJECT_URLS`（`deploy/k8s/api.env`）找到它们，只持有它们的 manifest，约 0.6 GB。开发时没有 `SUBJECT_URLS`，API 服务器在自己的进程中编译所有学科，测试也是如此。

```text
客户端 ──► API 服务器：Registry ──► 每个学科一个远程网关 ──HTTP──► 学科的进程：本地网关 ──► topic 定义
                       listing、manifest                                                  生成器、判定器
```

- **`localGateway`**（`libs/api`）把编译好的学科包装成 `libs/content` 的 `SubjectGateway`：`manifest`（不含代码的学科），由 `subjectManifest` 一次生成；以及 `SubjectSource` 的 `problems`、`lesson`、`judge` 和 `passage`，由 `topicSource` 基于学科的 topic 定义提供。`SubjectSource` 是异步的，所以学科可以由另一个进程提供。新增学科需要把它的内容包加入 `apps/server`，在 `SUBJECTS` 中加一项，在 `deploy/k8s/subjects.yaml` 中加一个 Deployment，并把它的地址加入 `SUBJECT_URLS`。
- **`gatewayHandler`** 和 **`remoteGateway`**（`libs/api`）通过 HTTP 传递网关：每个方法是向 `/gateway/<method>` 发送的 JSON POST，失败时带回它的 Connect 代码。每个学科的 manifest、题目、课程、判定和篇章都是纯 JSON，`libs/api` 的测试把它与本地网关对照。API 服务器只读一次每个 manifest，所以启动时它等到每个学科的进程在 `/version` 上答出与自己相同的提交：学科的 Pod 与 API 的 Pod 来自同一镜像，一起滚动更新。跨学科的要求（如物理对数学的要求）由内容包的测试检查，API 服务器自己编译所有学科时也会检查。
- **`Registry`**（`libs/api`）在服务器启动时为每个学科的 manifest 建立索引：引擎图、每门课程的 scope 以及课程之间的关系，三个学科约 100 MB、半秒，使任何请求都不必等待索引。某个学科的学习者多了，它的 Deployment 可以增加副本。
- 题库很大的 topic 通过 `slimmed` 或 `slimTopics` 构建，保存时不带生成器，生成器在第一次使用时重新构建题库（[内容](content.zh-CN.md) §4），使进程不必同时持有所有题库。

每个内容包把它的 topic 分组放在 `content/<id>/src/shards/` 中，由 `index.ts` 合在一起：数学有五组，各对应课程体系的一段；英语一组，`core`；语文三组，`core`（母语年级、华裔课程、高考和阅读单元）、`levels`（国际中文的九个等级及其书写）和 `hsk`（HSK 考试 topic）。这些分组只用来组织内容；测试检查每个 topic 恰好属于一组。学习者状态不记录 topic 属于哪一组。

## 7. 存储

| 表 | 内容 |
| :--- | :--- |
| `user`、`session`、`account`、`verification` | better-auth 的核心 schema；`user` 保存名字（只有本人及其监护人能看到）和用户名（用于登录，也是学习者在联赛中的名称） |
| `learner` | 学习的人，每个用户一个：是否参加联赛、年龄段及其结束日期、国家或地区、账号是否由监护人管理、每日上限 |
| `learner_subject` | 学习者对某个学科除课程之外的决定：每周各天的目标、是否暂停，以及当前课程的截止日期 |
| `enrollment` | 学习者的课程：每个学科至多一门当前课程（`ended_at` 为空）、选定时间，以及诊断报告得到回应的时间 |
| `event` | 每位学习者每个学科的引擎事件日志，用 `seq` 连续编号；保留 `xp` 用于报表 |
| `learner_state` | 日志折叠到 `seq` 为止的快照；可通过重放重建 |
| `task_session` | 会话及其执行器状态；每位学习者每门课程最多一个进行中 |
| `answer` | 每个判定过的作答：题目引用、作答、判定 |
| `league_group`、`league_member` | 一周内按段位划分的小组及其成员；每周 XP 和结果都由 `event` 计算 |
| `guardian`、`guardian_invite` | 谁在关注哪位学习者；一次性且 7 天后过期的邀请码 |
| `consent`、`guardian_verification` | 按学习者和范围只追加的同意记录；谁证明了自己是监护人，表格的键只在等待决定时保留 |
| `content_report` | 学习者对内容某一步的报告：这一步的地址、问题种类、说明、当时显示的内容、构建版本，以及处理结果；账号删除后保留，但不再关联学习者 |
| `passkey` | 账号的通行密钥（better-auth 的 passkey 插件）：凭据的公钥和签名计数 |
| `device_code` | 等待批准的管理命令行登录验证码（better-auth）；由它创建的会话用 `session.client` 标明 |
| `rate_limit`、`request_limit` | 请求计数，让 API 服务器的每个 Pod 数的是同一批请求：`rate_limit` 属于 better-auth，按地址和路径计数；`request_limit` 属于 rate-limiter-flexible，按学习者或地址为 Connect 服务计数（第 6 节） |
| `platform_admin`、`market_launch`、`admin_log` | 后台角色、各市场的开关及签字人、只追加的修改日志 |
| `judgment` | 每篇交给模型的文本：按键（`id@version`）列出的标准、状态、带引用的判定结果、分数、模型、提示词版本、token、成本、尝试次数和最近一次失败的原因，从不保存供应商的报错内容 |
| `ai_provider`、`ai_route`、`calibration`、`vendor_check`、`notice` | 带加密密钥和预算的 AI 供应商、按用途和对象的路由、通过的校准、供应商登记表和通知版本 |
| `ai_price`、`ai_call` | 每个模型每百万 token 的价格，以及对模型的每次调用及其 token、费用和学习者；听取录音的调用还记下结果（请重录、判对或判错），绝不记下说了什么 |
| `verdict_check` | 抽样供人工检查的线上判定标准：路由、它的判定和人工的判定；文本仍留在 `judgment` 中 |
| `route_tally` | 按 UTC 日、标准和路由计数：判定的文本数、判为满足的数、由同一评分者的另一条路由再判的数，以及与之不同的数；只有计数，没有文本 |

**一致性。**
- 完成一个会话时，追加事件、替换快照、关闭会话在同一个事务中完成。
- 为写入而读取快照行和会话行时会加锁（`SELECT … FOR UPDATE`）；`(learner, subject, seq)` 唯一索引拒绝任何漏网的写入者。
- `SubmitAnswer` 携带所回答题目的序号，重复的请求会被拒绝，而不是被判两次。
- **由模型判定的作答。** `SubmitAnswer` 只检查长度，保存一条待判定的 `judgment`，把它记在执行器状态里，并返回 `pending`。客户端轮询 `GetJudgment`，它在请求内运行到期的判定。同一时间只有一个调用方通过 30 秒的租约持有一次判定；一次失败的尝试等待 10 秒，每次加倍，最多 2 分钟，尝试两次后改用备用路由，10 分钟后彻底失败，这时学习者可以跳过这道题，会话结束且不追加事件。达到标准的比例至少为 0.75 时算答对；低于此值时文本退回一次让学习者重写，不显示范文，第二次的结果无论如何都计入。只有这时才追加事件，因此回放不会调用模型。
- **整篇文章。** 整篇文章（[内容 §5](content.zh-CN.md#5-答案与判定器)）交上即结束会话：`SubmitAnswer` 把会话存为 `submitted`，判定待运行，学习者可以离开。学习者停在文章页面上轮询 `GetJudgment` 时运行判定，否则由每刻钟一次的定时任务（`runEssays`）运行，最长有 6 小时完成。判定结束后，下一次对学习主页、会话或判定的请求会结算它：得到判定结果时追加课程的事件，以结果作为反馈完成会话，不能重写；判定失败时放弃会话且不追加事件，这节课以后还会再来，并从作为草稿保存的这篇文章开始。学习主页列出仍在评判中以及 7 天内评判完的文章。交上之前，一篇文章可以分任意多次会话来写：文字停下几秒后，应用通过 `SaveDraft` 把它存进 `draft` 表，每个学习者、课程和主题一份草稿，会话再把它作为题目的 `saved` 文本带回来，在哪台设备上都一样。带 `set_aside` 的 `SaveDraft` 把会话结束为 `abandoned`，不追加事件，学习者就可以去做别的任务；这篇文章的课程只要还在前沿上，就排在提供的任务最前面。交上文章即删除它的草稿。
- **由模型判定的主题需要路由。** 对每位学习者，课程会去掉这样的主题：它由模型判定，而它的标准并非都有其评分者的、在其上校准通过且可以接收该学习者文本的线上路由（[管理后台 §5](admin.zh-CN.md#5-ai-服务)）；编译器不允许由规则判定的主题依赖或包含这样的主题。

**迁移**由 drizzle-kit 从 `libs/db/src/schema` 生成到 `libs/db/drizzle` 并提交入库。测试把迁移应用到 PGlite；部署时由 CronJob `migrate` 运行 API 镜像的 `migrate` 命令应用（§6），开发时用 `pnpm nx run db:migrate`。

## 8. 外观

外观属于客户端而不是账户：每个浏览器或设备各存各的设置，不会发送到服务器，未登录时也能用。`libs/design` 存放所有客户端共用的部分，并且是纯代码，原生应用可以直接使用。

| 设置 | 可选值 | 默认值 |
| :--- | :--- | :--- |
| `theme` | `system`、`light`、`dark` | `system` |
| `light` | 浅色下的配色：`academy`、`iris`、`plum`、`rose`、`linen`、`terracotta`、`walnut`、`honey`、`olive`、`paper`、`sepia`、`pine`、`lake`、`sky`、`midnight`、`slate` 或某套自定义配色 | `academy` |
| `dark` | 深色下的配色，可选值相同 | `academy` |
| `contrast` | `standard`、`high` | `standard` |
| `text` | `small`、`default`、`large` | `default` |
| `motion` | `system`、`reduced`、`full` | `system` |

**颜色。** `colorTokens(palette, scheme, contrast)` 是内置颜色的唯一来源，按角色划分（`ink`、`surface`、`accent` 等）。配色改变中性色和强调色；`good`、`bad`、`warn` 在所有配色中都相同，因为对错的含义不能随配色变化。内置配色一半偏暖、一半偏冷。测试要求每种配色、每种明暗下的所有文字组合达到对比度等级的目标：`standard` 为 4.5:1，`high` 为 7:1（`high` 还会加强 `line`）；并要求饱和的强调色与对错颜色的色相至少相差 20 度。新的颜色角色或配色都加在这里，不加在客户端。

**Logo。** `LOGO` 保存标志：沿酒红色盾牌轮廓走笔的白色 G。它的颜色固定，不跟随配色变化，应用图标则放在固定的浅色底上。

**学科。** `subjectColors(hue, scheme, contrast)` 根据学科声明的色相给出标识学科的颜色（[体验 §2](experience.zh-CN.md#2-学科)）：`strong` 及其上的 `onStrong`，以及 `soft` 及其上的 `onSoft`，后者在页面和卡片上也清晰可读。`awayFromVerdicts` 先把色相移到与判定色相距至少 20 度。测试在每个色相、两种配色方案和两种对比度级别下，都要求这两组颜色达到对比度目标。

**自定义配色。** 每种明暗方案各有一个列表，最多保存 `MAX_CUSTOM_PALETTES` 套带名称的配色，id 形如 `custom-3`。自定义配色由三种颜色（`accent`、`page`、`ink`）构成，其余颜色由 `customTokens` 推导。背景保持其明暗方案要求的亮度范围，文字按需调整亮度，所以测试要求任意三种颜色都达到相同的对比度目标。新建配色时取当前配色的颜色。内置配色本身不会改变：修改它只产生一份草稿，仅在预览中显示，可以保存为新的自定义配色。删除正在显示的配色后，该方案回到默认配色。

**分享。** `sharePalette` 把自定义或内置配色写成文本 `great-academy-palette-v1:{"scheme","name","accent","page","ink"}`，`parseSharedPalette` 严格读取。导入会新增一套自定义配色，且只能导入到它所属的明暗方案，因为它的颜色只适用于该方案。

**存储。** `serializeAppearance` 和 `parseAppearance` 定义统一的格式，例如 `theme=dark&dark=custom-1&custom-dark=1.rrggbb.rrggbb.rrggbb.name`，每套配色一条 `custom-light` 或 `custom-dark`，名称经过百分号编码，保存在 `APPEARANCE_STORAGE_KEY` 下。默认值不写入，缺失或无效的内容都按默认值读取。

**Web。**
- `libs/design/theme.css` 用 `pnpm nx run design:generate` 从 token 生成并提交入库；文件过期时测试会失败。`apps/web` 导入它，组件只使用 `bg-surface` 这样的 Tailwind 类名。
- 设置保存在 `localStorage` 中，并体现为 `<html>` 的属性：`data-theme`、`data-light`、`data-dark`、`data-contrast`、`data-text`、`data-motion`。默认值没有对应属性。
- 两种明暗方案的规则放在有序的级联层 `ga-light` 和 `ga-dark` 中，所以无论特异性如何，深色规则总是优先于浅色规则。
- 自定义配色无法放进静态文件：`customPaletteCss` 生成它们的样式表，保存在 `CUSTOM_PALETTE_CSS_KEY` 下，并通过 `CUSTOM_PALETTE_STYLE_ID` 元素加入 `<head>`。
- 没有 `data-theme` 时，CSS 通过 `prefers-color-scheme` 跟随设备，不需要脚本。
- 服务器不知道这些设置，所以 `<head>` 中有一段由 `appearanceScript()` 生成的短脚本，在首次绘制前设置属性并加入已保存的样式表。测试会检查它与 `parseAppearance` 一致。
- 这些属性可用于任何元素，设置页的缩略图和预览就是这样绘制的。

**原生应用。** 原生应用用 `resolveColors(appearance, device)` 取十六进制颜色。之后会把同样的格式存到 `Storage`，按 `TEXT_SCALE` 缩放文字，并用 `resolveColorScheme` 和 `resolveReducedMotion` 解析 `system`。目前它们使用默认外观，并跟随设备的配色方案。

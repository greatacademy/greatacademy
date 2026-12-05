# 开发

> [English](development.md) | 简体中文

本文说明如何准备仓库、运行检查和在本地运行应用。代码、内容、测试和提交的约定见 [AGENTS.zh-CN.md](../AGENTS.zh-CN.md)。

---

## 1. 工具链

工具版本由 `mise.toml` 固定（Node.js、pnpm、buf，以及语音服务用的 Python 和 uv）。安装 [mise](https://mise.jdx.dev) 后执行下面的命令。原生应用需要 Native Shell 的 main 分支，mise 不提供它（§6）。

```bash
mise install
pnpm install
```

`pnpm nx …` 通过 `mise exec` 运行 Nx，因此即使 shell 没有激活 mise，也会使用固定的版本。

## 2. 检查

```bash
pnpm nx run-many -t typecheck test lint    # 所有项目
pnpm nx affected -t typecheck test lint    # 受工作区改动影响的项目
pnpm nx run content:test                   # 单个项目的单个目标
pnpm format                                # Biome：格式化并应用安全修复
```

| 目标 | 工具 | 说明 |
| :--- | :--- | :--- |
| `typecheck` | `tsc`（TypeScript 7） | 不产出文件；库以源码形式被使用 |
| `test` | Vitest | 测试以 `*.test.ts` 放在代码旁边 |
| `lint` | Biome | 只在 `biome.json` 中配置一次 |

语音服务（`apps/voice`）是唯一的 Python 项目：它的 `typecheck`、`test` 和 `lint` 脚本通过 `uv run` 运行 pyright、pytest，以及 `ruff check` 和 `ruff format --check`，配置在它的 `pyproject.toml` 中（§7）。

Nx 把这些目标的结果缓存在 `.nx/`（被 git 忽略）中；只有输入改变时目标才会重新运行。

## 3. 项目

| 项目 | 路径 | 用途 |
| :--- | :--- | :--- |
| `content` | `libs/content` | 内容模型、编译器、题目运行时、核心判定器（[内容](content.zh-CN.md)） |
| `subject-math` | `libs/subject-math` | 数学判定器：LaTeX 解析、精确有理数、多项式形式（[内容 §10](content.zh-CN.md#10-数学)） |
| `content-math` | `content/math` | 数学知识点与课程 |
| `subject-english` | `libs/subject-english` | 英语判定器和题库工具（[内容 §11](content.zh-CN.md#11-英语)） |
| `content-english` | `content/english` | 英语知识点与课程 |
| `engine` | `libs/engine` | 学习引擎：前沿、FIRe、任务选择、课程、复习、测验、诊断（[学习引擎](learning-engine.zh-CN.md)） |
| `proto` | `libs/proto` | 契约；修改 `.proto` 文件后执行 `pnpm nx run proto:generate` |
| `db` | `libs/db` | Drizzle schema、迁移、数据访问；修改 schema 后执行 `pnpm nx run db:generate -- --name <change>` |
| `api` | `libs/api` | Connect 服务与会话执行器，在 PGlite 上端到端测试 |
| `web` | `apps/web` | Web 应用：Workers 上的 TanStack Start，渲染页面、提供静态文件和录音，并调用 API 服务器（§5） |
| `server` | `apps/server` | Node 上的 API 服务器：Connect 服务、better-auth、Stripe 和 Apple 的通知、语音服务的调用和定时任务，所有学科在进程内编译（[架构](architecture.zh-CN.md) §6.1）；用 `pnpm nx run server:dev` 运行（§5） |
| `nsh` | `apps/nsh` | Native Shell 应用：欢迎页、登录、注册和年龄问题；学习、进度、课程、我的四个标签页；账号设置（个人资料、每周目标、联赛、密码、监护人）；课程大纲、进度地图、历史记录和任务播放器；隐私、同意和监护人页面；连接 Web 应用的 API（§6） |
| `simulate` | `tools/simulate` | 用于调校引擎的模拟学生：`pnpm nx run simulate:simulate`（[学习引擎 §8](learning-engine.zh-CN.md#8-参数)） |
| `audit` | `tools/audit` | 内容审计：课程相对大纲缺少的知识点，以及启发式检查（讲解过短、解答过简、缺少 `wrong`、缺少图形、正确选项总是最长等）。`pnpm nx run audit:audit -- <绝对路径>` 生成 Markdown 报告；结果是待复核的线索，不一定是错误。`pnpm nx run audit:stats -- <学科> [路径] [种子数]` 统计一个学科的课程、topic、知识点、文章和对话，按种子采样每个知识点的不同题目数，并列出低于 content/english/PROGRESS.md 所要求深度的知识点和只有一个知识点的 topic。`pnpm nx run audit:ids` 把各学科已定义但尚未记录的 id 补记到其 `published-ids.txt`，从不删除 id |
| `admin-cli` | `apps/admin-cli` | 管理命令行，`pnpm ga-admin <命令>`：以 JSON 输出内容报告、主题和题目预览、修改日志、费用和路由，供管理员和智能体使用（[管理后台第 8 节](admin.zh-CN.md#8-管理命令行)） |
| `voice` | `apps/voice` | 英语实时对话的语音服务，用 Python 基于 Pipecat 编写；用模拟的语音服务和模拟的 API 服务器测试（§7） |
| `pilot` | `tools/pilot` | 根据数据库生成某门课程的试点报告：`DATABASE_URL=… pnpm nx run pilot:report -- --course algebra-i`（[路线图 §3](roadmap.zh-CN.md#3-试点)）；对口语课程，它按每条语音路由统计录音失败、请重录和听出判错的比例 |
| `calibrate` | `tools/calibrate` | 在判定路由所属评分者的标准答案上校准它（[英语课程设计 §8.3](english-curriculum.zh-CN.md#83-ai-判定)）：`DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --provider <id> --model <model> --prompt writing-1 --set content/english/calibration`，`--set` 指向 JSON Lines 文件或目录，可重复。每行是 `{id, task: {prompt, modelAnswer, source?}, text, intended, blind?, blindBy?, settled?}`：文本写作时的计划、盲评者对每条标准的是或否及盲评者，以及每处分歧定案后的标签（`null` 表示模棱两可，不计入）。尚有分歧未定案时拒绝运行；否则跑这个提示词所属评分者每条有标准答案的标准，每篇文本单独判断，再跑注入探针，为每条标准记录一次校准，无论是否通过，并输出只用 id 指称文本的报告。`--sheet --set … --out sheet.jsonl` 写出盲评者要读的内容，不含计划：`{id, task, text, questions: {"<id@version>": 问题}}`，对话记录另有导师的 `checks`；`--merge answers.jsonl --by <盲评者> --set …` 把它的回答（每行 `{id, labels: {键: 是或否}}`）作为 `blind`（以及 `tutorChecks`）写回数据集，并按标准输出它与计划的一致率和待定案的分歧。改用 `--speech stt:<语言>` 或 `--speech pronunciation:<语言>` 和 `--set clips.jsonl` 时，它校准语音路由：每行是 `{id, audio, said, reference?, source, label?, ratings?}`，即评分集旁边的 WAV、实际说的话、含错误时本应说的句子，以及发音校准所需的合成片段的制作方式（`label`：读对，或改了一个音）或两人评分。按制作方式标注的发音校准，要求检查器在它的低门槛下通过 95% 读对的片段，并判错 80% 改了音的片段；中文按产品负责人的决定，要求每组说话人和长度（两个字以内、三个字以上）中读对的片段通过 97%，每种长度中改了音的片段判错 25%，报告列出每一组。语音转文字同时记录 `stt:<语言>` 和 `stt-verbatim:<语言>`：前者像朗读那样，以本应说的句子作短语列表把每个片段再听一遍，要求正确片段听错的词少、错误仍被判为读错；后者把每个片段单独听，像判口语答案那样对照本应说的句子判题。`node src/clips.ts --out <目录>` 用 `AZURE_SPEECH_KEY` 和 `AZURE_SPEECH_REGION`，以几种 Azure 音色朗读 200 个带有学习者错误的句子及其改正，写出一个合成评分集：它测试的是路由，而不是学习者的声音；加上 `--language zh-CN` 时，改用 `src/errors-zh.ts` 中的 211 个中文句子，以六个普通话音色写出同样的评分集，按字计分；加上 `--sounds` 时改为写出 `sounds.jsonl`：`src/sounds.ts` 中的 70 个词各读对一次、用 SSML 音素改一个音读一次，由六个神经音色各朗读一遍，其中有一个多语种的中文音色；读对的片段全部保留，改了音的片段只在与同一音色读对的词不同、且音素识别模型 wav2vec2 听得更接近改动时保留。wav2vec2 用 ONNX 运行，首次使用时下载到 `~/.cache/greatacademy/models`（1.2 GB）；每段片段的核查结果写入 `sound-checks.json`。`--sounds --language zh-CN` 时改为写出 `src/sounds-zh.ts` 中的 72 个词，各读对一次、用 SAPI 拼音改一个声调、声母或韵母读一次，由四个普通话音色和两个英语的多语种音色朗读；改了音的片段由与讯飞无关的 Azure zh-CN 语音识别核查，识别出的字由 pinyin-pro 按全部读音连同声调转成拼音，更接近改动时保留。识别模型会把改了声母的音拉回真词（把 cīfàn 听成“吃饭”），所以评分集保留的多是听得清楚的改动。`--sentences --language zh-CN` 时改为写出 `sentences.jsonl`：这些词各放进 `src/sentences-zh.ts` 中的两个短句，由四个普通话音色读对一次、把这个词改一个音读一次，只有这个词用 SAPI 拼音读，改了音的句子用同样的方法核查保留。`--transcripts --writer <provider id>/<model> --tutor <provider id>/<model>/<prompt> --per <n> [--after <n>] --out transcripts.jsonl [--conversation <id>]…` 则按计划写出对话：由一个模型扮演几类学习者，与导师路由对话，每份对话记录都按计划达成某些 S6 标准、以指定方式错过其余标准，每行写明导师路由和它所演的场景，导师被要求结束的记录带有 `timeUp`，给已有数据集补充时，编号接在每段对话的前 `--after` 份之后；经 `--sheet` 和 `--merge` 盲读后，它们就是评分者 `transcript` 的标准答案，`--tutors --set transcripts.jsonl` 再依据对导师的盲读检查，用全部记录一起判定导师路由，并记录它在每段对话上的校准。`--spoken talks.jsonl --hear <provider id>/<model> [--language en-US] --provider <id> --model <model> --prompt talk-1 --set content/english/calibration` 端到端检查文本经语音得到的评分者：每个片段 `{id, text, audio, voice}` 指明它说的是哪篇金标准文本，由语音路由整段听取，再在该文本每条有标准答案的标准上分别按写下的和听到的内容评判；至少 300 个标签中至少 95% 一致才通过，记为 `spoken:talk`。`node src/clips.ts --out <目录> --talks <金标准集>… [--per 100]` 写出这些片段：按课题轮流抽取演讲，由六个音色说出，其中有多语种的中文音色，语速慢 10%，叠加比语音低 25 dB 的噪声 |
| `audio` | `tools/audio` | 朗读录音：`pnpm nx run audio:make -- --unit water-on-earth` 生成一个或多个阅读单元的文章录音，`--kind word`（或 `sentence`、`sounds`、`opening`、`passage`，可重复）生成某几类录音，`--all --limit 50` 生成尚未生成的录音；`--workers 8` 同时生成更多条（默认 3 条）。它从仓库根目录的 `.env.local`（被 git 忽略）读取 `AZURE_SPEECH_KEY` 和 `AZURE_SPEECH_REGION`，把文件写入 `content/english/audio/files`，并列在 `content/english/src/recordings.ts` 中；`--subject chinese` 改为生成中文的录音，写入 `content/chinese/audio/files` 并列在 `content/chinese/src/recordings.ts` 中，类别为 `syllable`、`word` 和 `sentence`；`pnpm nx run audio:upload` 通过用 `cf auth login` 登录的 Cloudflare CLI，把已列出而 R2 存储桶 `greatacademy` 缺少的英语录音上传，`-- --subject chinese` 改为上传中文录音，`--workers 16` 同时上传更多条（默认 4 条）（[内容 §11](content.zh-CN.md#11-英语)） |

此表随仓库增长；[架构 §3](architecture.zh-CN.md#3-仓库结构) 给出目标结构。

## 4. 添加一个包

1. 在 `apps/`、`libs/`、`content/` 或 `tools/` 下创建目录。
2. 添加 `package.json`：包名为 `@ga/<name>`，`"type": "module"`，`"private": true`，依赖版本精确固定，包含 `typecheck`、`test`、`lint` 脚本，以及 `"nx": { "name": "<name>" }`。
3. 添加继承 `../../tsconfig.base.json` 的 `tsconfig.json`。
4. 库导出源码：`"exports": { ".": "./src/index.ts" }`。
5. 执行 `pnpm install`，然后运行检查。

## 5. 运行 Web 应用

Web 应用通过 Vite 在 workerd 中运行（`cf dev`），它调用的 API 服务器在 Node 下运行，连接容器中的 PostgreSQL。在 macOS 上用 [OrbStack](https://orbstack.dev) 提供 `docker`。

```bash
docker compose up -d                  # PostgreSQL 18，localhost:54329（compose.yaml）
pnpm nx run db:migrate                # 执行 libs/db/drizzle 中的迁移
cp apps/server/.env.example apps/server/.env.local
pnpm nx run server:dev                # API 服务器，http://localhost:4701
pnpm nx run web:dev                   # http://localhost:4700
```

- 本地开发使用四个端口，选得避开其他项目的默认端口：网站在 4700，是浏览器、桌面应用和手机唯一调用的源；API 服务器在 4701，经由网站访问；语音服务在 4702；PostgreSQL 在 54329。网站的端口是严格的，第二个开发服务器会直接失败，而不是换到别的端口。

- `apps/server/src/config.ts` 从环境变量读取服务器的设置，`server:dev` 从 `apps/server/.env.local`（已被 git 忽略）加载它们：`PORT`；`SITE_URL`，即网站，它是 better-auth 的基础 URL，也是邮件中链接指向的地方；`OTHER_ORIGINS`，除它之外也信任的源，用逗号分隔，例如给手机打包的应用所用的本机地址（localhost 上的网站也以 127.0.0.1 受信任，反之亦然）；指向容器的 `DATABASE_URL`；`BETTER_AUTH_SECRET` 和 `AI_KEYS_SECRET`；`EMAIL_PROVIDER`、`RESEND_API_KEY`、`CLOUDFLARE_ACCOUNT_ID`、`CLOUDFLARE_EMAIL_TOKEN` 和 `EMAIL_FROM`；签字表格存储桶的 `R2_ACCESS_KEY_ID` 和 `R2_SECRET_ACCESS_KEY`，没有它们时表格保存在内存中；Stripe 和 App Store 的密钥；以及语音服务的设置（§7）。文件改动时 `server:dev` 会重启服务器。
- 网站和 API 共用一个源。开发时 `apps/web/vite.config.ts` 把 `/api` 代理到 API 服务器（`API_URL`，即代理的目标，否则为 `http://localhost:4701`）。构建后由 Web Worker 把 `/api/` 转发到 API 服务器的源站主机 `https://api.greatacademy.dev`（`apps/web/src/server.ts`）。
- 没有 `STRIPE_SECRET_KEY` 时计费关闭，所有人都可以学习；要试用计费，把 Stripe 测试账户的密钥放进 `apps/server/.env.local`，并用 `stripe listen --forward-to localhost:4701/api/stripe` 转发事件，它给出的签名密钥就是 `STRIPE_WEBHOOK_SECRET`（[计费](billing.zh-CN.md) §10）。
- `EMAIL_PROVIDER` 取 `resend`、`cloudflare` 或 `cloudflare,resend`；它和 `RESEND_API_KEY` 都留空时，密码重置和验证邮件不会发出，而是写到服务器输出中，可以从那里打开其中的链接。取 `cloudflare` 时本地服务器会通过 Cloudflare Email Service 的 REST API 真实发信；发信子域 `mail.greatacademy.dev` 已用 `cf email-sending subdomains create` 接入，它写入了退信 MX、SPF、DKIM 和 DMARC 记录，可用 `cf email-sending subdomains dns status` 检查。`EMAIL_FROM` 用该域名下已被 `EMAIL_PROVIDER` 所列每个服务验证的地址：用 `cloudflare` 时把域名接入 Cloudflare Email Service，用 `resend` 时在 Resend 验证域名；两者都用时，保留一条同时包含两家服务的 SPF 记录。
- `apps/web/cloudflare.config.ts` 声明 Web Worker：唯一的绑定是公开文件的 R2 存储桶 `BUCKET`，开发时在本地；没有 secret。`pnpm nx run web:typecheck` 会先运行 `cf workers types`，把 `Env` 类型声明写入 `.cloudflare/types`。
- `pnpm nx run web:build` 把 Worker 构建到 `.cloudflare/output`；`cf deploy` 负责部署。Worker 对外提供 `greatacademy.dev`，同样声明在这个文件里。首次部署前需把该域名作为 zone 加入 Cloudflare 账号，并创建 R2 存储桶 `ga-guardian-forms` 和 `greatacademy`。
- `pnpm nx run server:build` 用 rolldown 把 API 服务器打包成 `apps/server/dist/server.mjs`，旁边附一份迁移。服务器从 `deploy/k8s` 部署到集群（[架构](architecture.zh-CN.md) §6、[它的 README](../deploy/k8s/README.zh-CN.md)）：`mise run k8s:push` 构建并推送镜像，`kubectl apply -k deploy/k8s` 应用清单，每个 API pod 在服务器启动前于 init 容器中执行迁移。

`/dev/audio` 只在开发服务器上存在，用真实内容列出英语和语文里所有播放或录制声音的控件及其各种状态：朗读按钮、录音按钮行、文中的播放按钮、阅读文章、熟记卡片、录音器及其问题、口语题和口头写作，以及口语对话的麦克风检查。它用的是本机上的录音，只在云端的录音在这里会进入失败状态。

管理后台位于 `/admin`。先在账号上以成年人身份回答年龄问题，再用 `pnpm nx run db:grant-admin -- <email>` 授予角色；在集群中用 `kubectl -n greatacademy exec deploy/api -- node server.mjs grant-admin <email>`。每个市场一开始都不向未成年人开放，所以试用儿童账号之前要先在后台开放一个市场。管理命令行用 `pnpm ga-admin login --api http://localhost:4700` 登录本地网站，由这位管理员在 `/device` 上批准；用 `XDG_CONFIG_HOME` 可以让本地登录与线上网站的登录分开保存。要运行一次每日的保存期限规则，或每刻钟一次的费用检查和文章判定：

```bash
cd apps/server && mise exec -- node --env-file=.env.local src/main.ts job daily    # 或：job quarter
```

试用方法：注册账号，回答年龄问题，选择“我自己学”，选择「代数基础」，然后参加诊断或跳过；问过题的诊断最后会给出报告，可以保留这门课或换到推荐的课。首页给出接下来的任务；进度图显示每个知识点的状态和估计的记忆程度。

## 6. 运行原生应用

Native Shell 应用调用与 Web 应用相同的 Connect 服务，因此先启动 API 服务器和 Web 应用（§5）。它使用项目 fork [greatacademy/nsh](https://github.com/greatacademy/nsh) 的 `greatacademy` 分支上的 Native Shell：上游的 main 加上应用自己的修复。应用的 Rust crate `apps/nsh/native/store`（内购用的 StoreKit，以 `ga/store` 导入）固定了这个分支的一个提交，`nsh` 用它构建各平台的宿主，需要 Git、Rust 和 Xcode。用同一个提交构建 `nsh` 命令：

```bash
git clone --branch greatacademy https://github.com/greatacademy/nsh.git ~/Code/frameworks/nsh
```

```bash
cd ~/Code/frameworks/nsh && cargo build --release --locked -p nsh-cli && mkdir -p ~/.nsh/bin ~/.local/bin && ln -sf ~/Code/frameworks/nsh/target/release/nsh ~/.nsh/bin/nsh && ln -sf ~/.nsh/bin/nsh ~/.local/bin/nsh
```

这个分支始终把项目自己的提交放在上游 main 之上。更新时在那里把它们变基到上游 main 上，去掉上游已经取代的提交，用 `--force-with-lease` 推送分支，重新构建，并把应用的 crate（`apps/nsh/native/store/Cargo.toml` 和 `apps/nsh/native/voice/Cargo.toml`）中的 `rev` 改为同一个提交。每个平台第一次运行或打包时都要连同应用的 crate 编译宿主，需要几分钟；之后会复用。一次只构建一个平台，因为这些构建共用一个目录，会互相等待。

```bash
pnpm nx run nsh:dev                   # 在本机打开窗口
```

```bash
pnpm nx run nsh:ios                   # iOS 模拟器；需要 Xcode
```

```bash
pnpm nx run nsh:android               # 模拟器或真机；需要 Android SDK 和 JDK
```

- `apps/nsh/lib/rpc.ts` 中的 `SITE_URL` 在 `nsh run` 下是 `http://localhost:4700`，桌面端和 iOS 模拟器可以直接访问。应用也在网站的 `/api` 下调用 API：使用 HTTPS 时由 Web Worker 转发，使用明文 HTTP 时由 Vite 服务器代理到 API 服务器。Android 需要先运行 `adb reverse tcp:4700 tcp:4700`。如果要给 iPhone 打包，用 `DEV_HOST=0.0.0.0` 启动 Web 应用，传入 `--site-url http://<本机地址>:4700`，并把这个源加入 `OTHER_ORIGINS`，API 服务器才会接受它的登录。Android 也一样：Native Shell 只在开发构建中允许明文 HTTP，所以当 `--site-url` 以 `http://` 开头时，打包脚本会允许它。
- 页面位于 `apps/nsh/screens`。`nsh:test` 以无头方式运行应用，不需要模拟器；`nsh:typecheck` 运行 `nsh check`，它也会生成 `.nsh/types`。
- 应用用 bearer token 登录，并把它保存在 `Storage` 中。
- 应用启动时显示标志（`screens/Launch.tsx`），直到第一页能完整画出（已登录时是「学习」标签页的第一次应答），最多两秒，然后标志放大并淡出到页面；系统标签栏在它离开时出现。
- 登录后的账号看到四个标签页：学习、进度、课程和我的（`screens/Home.tsx`）。「学习」像网页的学习页一样显示每周目标，窗口宽 1024 点及以上时放在任务旁边的一栏；「我的」打开账号自己的页面（`screens/Account.tsx`：个人资料和邮箱验证、每周目标、联赛用户名和是否参加、修改密码），列出监护人并可移除，也能删除账号，不需要网页。监护人看到的学习者也与网页相同（`screens/Learners.tsx`、`screens/Learner.tsx`）：列表显示每个学习者的各学科，带课程、进度条以及今天和本周相对目标的 XP；学习者的页面有学科切换，打开时是最近学习的学科，下面是该学习者的学习、进度和课程页，除了由监护人做的决定外都只读，权限和数据是第四页。列表下方，成年人用签字表格验证监护人身份，表格从文件中选取，手机上也可从照片中选取（`screens/GuardianTools.tsx`），开启计费时也可以为孩子购买方案；验证通过后即可添加孩子；监护人创建的孩子账号可在其权限页输入孩子名字后删除。「导出」把学习者自己或所关注学习者的数据副本交给系统的分享面板（`lib/export.ts`，即 nsh-extra 的 `Share`，由 `native/store` 依赖），副本先写在应用的数据目录里，`nsh.json` 的 `capabilities` 除了未声明能力的应用可做的一切，还准许读写这个目录；在分享面板里存到文件或发送出去；Windows 和 Linux 没有分享面板，应用改为打开网页的下载。手机上它们在标签栏里，标签栏只在标签页显示时出现：iOS 上是系统标签栏（iOS 26 及以后是 Liquid Glass），Android 上是应用自己绘制的玻璃胶囊（`screens/Home.tsx` 的 `GlassTabs`）；桌面上它们在侧边栏里，布局与网页的相同，只是没有标志：学科标签，接着是学习、进度和课程带图标，用 ⌘1 到 ⌘3（其他系统用 Ctrl）切换，鼠标悬停时显示快捷键，按住 ⌘ 时只显示数字；「更多」里是联赛和你关注的学习者；底部是登录的名字，点击打开账号菜单，其中的「设置」把「我的」作为「设置」打开，⌘, 也一样。侧边栏总是完整显示，拖动边缘可在 160 到 320 点之间调整宽度。窗口没有系统标题栏（`nsh.json` 的 `window`）：这一行是侧边栏的顶部，窗口按钮在其中，也是标签页的顶部，标签页像网页一样没有页头，从 56 点处开始；这一行可以拖动窗口，语言选择在它右端（`lib/chrome.ts`）。窗口像网页一样左右布局：侧边栏的边缘从窗口顶部延伸到底部，在标签页之上打开的页面把返回按钮和标题放在这一行，背景就是页面自己的背景，没有顶栏或分隔线；做题页面的顶栏也在这一行，进度在红黄绿按钮右侧，关闭按钮在最右端（手机上在左侧）。做任务时，1 到 9 或 a 到 i 选择选项，Enter 提交，Escape 离开。
- 设备上选择的配色也会成为 nsh 的 `primary`（`lib/ui.tsx` 的 `followPalette`，通过 `setTheme`），因此系统自带的控件，即 iOS 的标签栏和 Android 对话框的按钮，也会用它的强调色。
- 在手机上，页面向下滚动时标签栏和标签页的顶栏一起滑出屏幕，向上滚动、回到顶部或打开新页面时重新出现（`lib/ui.tsx` 的 `followScroll`、`barStyle` 和 `TopBar`）。顶栏在状态栏下留着它的毛玻璃，页面不会压到时间上。
- 在手机上，标签页没有系统标题栏，而是用自己的顶栏（`lib/ui.tsx` 的 `TopBar`），带标志和标签页名称，向上延伸到状态栏下方；页面从它下面滚过，透过一层玻璃（`glass`）：iOS 上是系统的 Liquid Glass，与标签栏一样；Android 上是轻微模糊加一层淡淡的页面底色，顶栏下方有一条细线。Android 的标签栏也是同样的玻璃，不带阴影，因为 Android 会把阴影透过玻璃画出来。顶栏下方底色渐隐，与 iOS 26 的滚动边缘效果一样。从标签页打开的页面保留系统标题栏。
- 从页面顶部下拉会重新读取（`PullScroll`）：一个配色强调色的指示器随下拉出现，转动到读取结束，至少 0.6 秒，这样系统总能收到刷新的开始和结束。只有页面静止在顶部时开始的拖动才算下拉：越过顶部的滚动或快速滑动，以及在它回弹途中接着的一划，回弹时都不显示指示器。
- 页面通过 `query`（`lib/query.ts`）读取服务器，它像网页版一样把回答保存在 TanStack Query 的 `query-core` 里：再次打开的页面立即显示之前读到的内容，超过 30 秒后在后台重新读取。改变数据的调用会把所有回答标为过期，学习者离开任务后，栈上的页面会重新读取；登录或退出时全部清空。长页面（课程列表、课程大纲和进度图）把各行放在滚动视图里的 `List`（`viewport="parent"`）中，它只绑定可见的行，其余的在随后几帧绑定，因此在 Android 上打开页面不会卡顿。
- 桌面上应用会在系统托盘放一个图标（`lib/tray.ts`、`assets/tray.svg`），它的菜单可以打开窗口或某个标签页，也可以退出。
- `nsh test` 在无界面模式下按 iOS 运行，系统标签栏在那里不接受点按，所以切换标签页的测试用 `platform: "macos"` 打开应用，并使用侧边栏。
- 含公式和配图的文本显示在 Web 视图中，它们从 Web 应用的 `/embed` 加载 KaTeX 和 MathLive。`apps/web/vite.config.ts` 把它们复制到 `public/embed`，该目录被 git 忽略。纯文本使用原生视图。
- 插图是 `content/<subject>/illustrations` 中的 WebP 文件。`apps/web/vite.config.ts` 把它们复制到 `public/illustrations/<subject>`（同样被 git 忽略），由 Worker 提供。API 给有插图的阅读单元的文章和有插图的对话附上图片的路径，网页从自己的源加载，原生应用从 `SITE_URL` 加载。
- 在本机生成的录音位于 `content/<subject>/audio/files`。开发时 `apps/web/vite.config.ts` 把它们链接到 `public/audio/<subject>`（被 git 忽略），由 Vite 按范围提供；构建时不包含它们，因为 Worker 从 R2 存储桶 `greatacademy` 提供录音。
- `nsh test` 不运行 Web 视图，所以作图题和数学输入框没有无头测试。
- Web 视图中的页面如果加载不到 KaTeX 样式表，就改为显示每个公式的 MathML。在 `--target web` 下，页面是没有来源的沙箱框架，所以 `/embed` 允许任意来源。有些内嵌浏览器（例如 Claude 桌面应用的浏览器面板）会拒绝沙箱框架的所有请求，所以要在普通浏览器或原生目标上检查公式。
- 桌面窗口不能缩小到 420×600 点以下（`nsh.json` 的 `window`）。
- `pnpm nx run nsh:package -- --target <target>` 构建安装包，应用标识符是 `dev.greatacademy.app`，图标来自 `assets/`。它默认使用网站 `https://greatacademy.dev`，网站也在 `/api` 下提供 API，可用 `--site-url` 指定其他网站；其他参数（如 `--sign` 和 `--profile`）会传给 `nsh package`。Nx 通过 shell 传递参数，所以当参数值含有括号时（签名身份就是这样），请在 `apps/nsh` 下通过 `mise exec` 用同样的参数运行 `node scripts/package.ts`。
- 图标跟随系统的浅色或深色外观：背景是白色或深色的 surface 令牌。`nsh package` 只接受一个图标，所以脚本随后用 `actool` 为 iOS 和 macOS 编译 `assets/AppIcon.icon`（macOS 保留 `.icns` 给旧系统），把 `assets/icon-dark.png` 作为 Android 夜间模式的启动器图标，然后重新签名。Windows 和 Linux 仍用浅色图标。如果 iOS 宿主链接的 SDK 早于 iOS 26（Native Shell 0.4.0 发布版就是这样），脚本会在签名前让它报告 iOS 26，因为 UIKit 只给这样的应用绘制 Liquid Glass。

## 7. 运行语音服务

语音服务（`apps/voice`，[英语课程 §13.3](english-curriculum.zh-CN.md#133-语音服务)）是由 uv 管理的 Python 项目；`mise install` 会安装两者。`uv run` 第一次使用时按 `uv.lock` 创建 `apps/voice/.venv`，Nx 目标也是如此。

```bash
pnpm nx run-many -t typecheck test lint -p voice   # pyright、pytest、ruff
cd apps/voice && uv run python -m ga_voice.devkeys # 生成用于票据的开发密钥对
```

- 测试不需要网络：语音服务、语音活动检测和 API 服务器都是模拟的；一个端到端测试在进程内用真实的 WebSocket 运行服务器，包括会话进行中的 `SIGTERM`。
- 服务读取 `VOICE_*` 变量：`VOICE_TICKET_PUBLIC_KEY`（API 服务器签发票据所用密钥的公钥）、`VOICE_API_URL` 和 `VOICE_API_CREDENTIAL`（访问 API 服务器的地址和凭据），以及 `VOICE_AUDIO_URL`（获取录音的网站）是必需的；`VOICE_SPEECH` 为 `api`（默认值：每个会话开始时，服务向 API 服务器的 `POST /voice/v1/speech` 询问其路由所指定的语音识别与语音合成服务，没有时以 `speech_unavailable` 拒绝会话）、`unconfigured`（拒绝所有会话）或 `fake`（脚本化的语音，仅用于本地开发）。代码中不选定任何语音服务商；生产环境使用 `api`。
- 像生产环境一样在容器中运行：把 `apps/voice/.env.example` 复制为 `apps/voice/.env.local`（被 git 忽略）并填入公钥，然后：

```bash
docker compose build voice
docker compose up -d voice          # ws://localhost:4702/v1/conversation；/healthz 和 /readyz
docker compose stop voice           # SIGTERM：拒绝新会话，等待进行中的会话结束（最长 25 分钟）
```

- `voice` 服务属于 `voice` profile，所以普通的 `docker compose up -d` 仍然只启动 PostgreSQL。它通过 `http://host.docker.internal:4701` 访问主机上的 API 服务器，通过 `http://host.docker.internal:4700` 访问网站；要指向别处，设置 `VOICE_API_URL` 或 `VOICE_AUDIO_URL`。如果容器访问不到 Web 应用，用 `DEV_HOST=0.0.0.0` 启动 Web 应用。
- 要端到端运行一次对话，把密钥对的私钥写入 `apps/server/.env.local` 的 `VOICE_TICKET_PRIVATE_KEY`，并设置 `VOICE_URL=ws://localhost:4702/v1/conversation`，以及与容器的 `VOICE_API_CREDENTIAL` 相同的 `VOICE_SERVICE_CREDENTIAL`。只有当某段对话有用途为 `conversation` 的、已上线、已校准、有价格的路由时，学习者才能使用它；在本地数据库中，在管理后台添加供应商、价格和路由，再手动插入一行该对话 id 的通过的校准记录。
- 在 `VOICE_SPEECH=fake` 下，学习者每一轮中的第一段声音被识别为四句脚本台词中的下一句，台词用完后从头开始，导师的话则是一段提示音。无头 Chrome 可以用 `--use-fake-ui-for-media-stream`、`--use-fake-device-for-media-stream` 和 `--use-file-for-fake-audio-capture=<file.wav>` 播放录音；在 macOS 上还需要 `--disable-features=AudioServiceSandbox`，否则假麦克风只有静音。
- 在 `VOICE_SPEECH=api` 下，会话只通过这样的路由获得语音服务：对话所用语言的一条生效的语音识别路由，且其服务商还通过了 `stt-verbatim:<语言>`（对话要按原样听出错误），以及一条带有音色的生效语音合成路由；否则 API 服务器回答 503 `no-route`。服务随后以 Silero 检测说话，用 Azure AI Speech 的识别与合成，所用密钥由 API 服务器为该会话解密；结果送达时，API 服务器把听取的秒数和说出的字符数记为用途为 `speech` 的调用。
- 容器没有卷，文件系统只读，`/tmp` 在内存中。日志中没有音频或转写文本：Pipecat 自己的日志只保留警告及以上级别，调试输出从不打开。
- `/metrics` 以 Prometheus 文本格式报告 `voice_sessions_active`、`voice_sessions_capacity` 和 `voice_draining`，用于扩缩容。

集群的清单（包括语音服务的）在 `deploy/k8s`（[它的 README](../deploy/k8s/README.zh-CN.md)）；`mise install` 会安装 kustomize 和 kubeconform：

```bash
mise run k8s:check                  # 渲染命名空间并校验；不接触任何集群
mise run k8s:push                   # 构建两个镜像、推送到 GHCR，并把 deploy/k8s 固定到它们的 digest
mise run k8s:push voice             # 只推送语音服务的镜像
```

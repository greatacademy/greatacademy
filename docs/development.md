# Development

> English | [简体中文](development.zh-CN.md)

This document explains how to set up the repository, run the checks, and run the applications locally. Conventions for code, content, tests and commits are in [AGENTS.md](../AGENTS.md).

---

## 1. Toolchain

Tool versions are pinned in `mise.toml` (Node.js, pnpm, buf, and Python and uv for the voice service). Install [mise](https://mise.jdx.dev), then the commands below. The native app needs Native Shell from its main branch, which mise does not provide (§6).

```bash
mise install
pnpm install
```

`pnpm nx …` runs Nx through `mise exec`, so the pinned versions are used even when the shell has not activated mise.

## 2. Checks

```bash
pnpm nx run-many -t typecheck test lint    # Every project
pnpm nx affected -t typecheck test lint    # Projects affected by the working tree
pnpm nx run content:test                   # One target of one project
pnpm format                                # Biome: format and apply safe fixes
```

| Target | Tool | Notes |
| :--- | :--- | :--- |
| `typecheck` | `tsc` (TypeScript 7) | No emit; libraries are consumed as source |
| `test` | Vitest | Tests sit next to the code as `*.test.ts` |
| `lint` | Biome | Configured once in `biome.json` |

The voice service (`apps/voice`) is the one Python project: its `typecheck`, `test` and `lint` scripts run pyright, pytest, and `ruff check` with `ruff format --check` through `uv run`, configured in its `pyproject.toml` (§7).

Nx caches the results of these targets in `.nx/` (ignored by git); a target reruns only when its inputs change.

## 3. Projects

| Project | Path | Purpose |
| :--- | :--- | :--- |
| `content` | `libs/content` | Content model, compiler, problem runtime, core checkers ([Content](content.md)) |
| `subject-math` | `libs/subject-math` | Mathematics checkers: LaTeX parser, exact rationals, polynomial forms ([Content §10](content.md#10-mathematics)) |
| `content-math` | `content/math` | Mathematics topics and courses |
| `subject-english` | `libs/subject-english` | English checkers and the kit for item banks ([Content §11](content.md#11-english)) |
| `content-english` | `content/english` | English topics and courses |
| `engine` | `libs/engine` | Learning engine: frontier, FIRe, task selection, lessons, reviews, quizzes, diagnostic ([Learning Engine](learning-engine.md)) |
| `proto` | `libs/proto` | Contracts; `pnpm nx run proto:generate` after editing a `.proto` file |
| `db` | `libs/db` | Drizzle schema, migrations, data access; `pnpm nx run db:generate -- --name <change>` after editing the schema |
| `api` | `libs/api` | Connect services and the session runner, tested end to end on PGlite |
| `web` | `apps/web` | The web app: TanStack Start on Workers, which renders pages and serves static files and recordings, and calls the API server (§5) |
| `server` | `apps/server` | The API server on Node: the Connect services, better-auth, Stripe's and Apple's notifications, the voice service's calls and the scheduled jobs, with every subject compiled in the process ([Architecture](architecture.md) §6.1); `pnpm nx run server:dev` runs it (§5) |
| `nsh` | `apps/nsh` | The Native Shell app: the welcome page, sign-in, sign-up and the age question; the Learn, Progress, Courses and Me tabs; account settings (profile, weekly goals, leagues, password, guardians); course outlines, the progress map, the history and the task player; privacy, consent and the guardian pages; against the API server (§6) |
| `simulate` | `tools/simulate` | Simulated students for tuning the engine: `pnpm nx run simulate:simulate` ([Learning Engine §8](learning-engine.md#8-parameters)) |
| `audit` | `tools/audit` | Content audit: outline topics missing from courses and heuristic checks (short explanations, terse solutions, missing `wrong`, missing figures, a right option that is usually the longest and more). `pnpm nx run audit:audit -- <absolute path>` writes a Markdown report; findings are leads to review, not errors. `pnpm nx run audit:stats -- <subject> [path] [seeds]` counts a subject's courses, topics, knowledge points, passages and conversations, samples each knowledge point for its distinct problems, and lists the knowledge points below the depth content/english/PROGRESS.md asks and the topics of one knowledge point. `pnpm nx run audit:ids` records in each subject's `published-ids.txt` the ids it defines that are not there yet, and never removes one |
| `admin-cli` | `apps/admin-cli` | The admin command line, `pnpm ga-admin <command>`: content reports, previews of topics and problems, the change log, costs and routes as JSON, for administrators and agents ([Admin Console §8](admin.md#8-admin-command-line)) |
| `voice` | `apps/voice` | The voice service for live conversation in English, in Python on Pipecat; tested with faked speech services and a faked API server (§7) |
| `pilot` | `tools/pilot` | Pilot report for a course from a database: `DATABASE_URL=… pnpm nx run pilot:report -- --course algebra-i` ([Roadmap §3](roadmap.md#3-pilot)); for spoken courses it watches each speech route by the share of recordings failed, asked again and heard wrong |
| `calibrate` | `tools/calibrate` | Calibration of a judgment route on the gold set of its judge ([English curriculum §8.3](english-curriculum.md#83-ai-judgment)): `DATABASE_URL=… AI_KEYS_SECRET=… pnpm nx run calibrate:calibrate -- --provider <id> --model <model> --prompt writing-1 --set content/english/calibration`, where `--set` names files or folders of JSON Lines and may be repeated. Each line is `{id, task: {prompt, modelAnswer, source?}, text, intended, blind?, blindBy?, settled?}`: what the text was written to do, a blind judge's yes or no for each criterion and who judged, and the settled label of each disagreement (`null` for ambiguous, left out). A run refuses while a disagreement is unsettled, runs every criterion of the prompt's judge with a gold label, each text alone, and the injection probes, records a calibration for each criterion, passed or not, and prints a report naming texts by id. `--sheet --set … --out sheet.jsonl` writes what the blind judge reads, without the plan: `{id, task, text, questions: {"<id@version>": question}}`, with `checks` of the tutor for transcripts; `--merge answers.jsonl --by <judge> --set …` puts its answers, lines of `{id, labels: {key: yes or no}}`, into the set as `blind` (and `tutorChecks`) and prints, per criterion, its agreement with the plan and the disagreements to settle. With `--speech stt:<language>` or `--speech pronunciation:<language>` and `--set clips.jsonl` it calibrates a speech route instead: each line is `{id, audio, said, reference?, source, label?, ratings?}`, the WAV beside the set, what was said, the sentence it should have been when it holds an error, and for pronunciation how a synthetic clip was made (`label`: read right, or with one sound changed) or two people's ratings. Labeled pronunciation passes when the checker, at its low bar, passes 95% of the clips read right and fails 80% of those changed; in Chinese, by the owner's choice, 97% of those read right in each group of speakers and lengths (two characters or fewer, three or more) and 25% of those changed in each length, each group in the report. Speech-to-text records both `stt:<language>` and `stt-verbatim:<language>`: the first hears each clip a second time with the sentence meant as a phrase list, as reading aloud does, and needs the correct clips heard with few word errors and the errors still read as wrong; the second checks every clip, heard alone, as a spoken answer against the sentence meant. `node src/clips.ts --out <folder>` writes a synthetic set from 200 sentences with a learner's error and their corrections, spoken in several Azure voices with `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION`: a test of the route, not of learners' voices; with `--language zh-CN` it writes the same set from the 211 Chinese sentences of `src/errors-zh.ts` in six Mandarin voices, heard character by character; with `--sounds` it writes `sounds.jsonl` instead, the 70 words of `src/sounds.ts` each read right and with one sound changed through SSML phonemes, by each of six neural voices, a multilingual Chinese voice among them, keeping every clip read right and each changed clip that differs from the same voice's word read right and that wav2vec2, a phoneme recognizer run with ONNX and fetched once into `~/.cache/greatacademy/models` (1.2 GB), hears nearer the change, with each clip's check in `sound-checks.json`. With `--sounds --language zh-CN` it writes the 72 words of `src/sounds-zh.ts` instead, each read right and with one tone, initial or final changed through SAPI pinyin, by four Mandarin voices and two multilingual voices of English, and checks a changed clip by Azure's speech-to-text for zh-CN, which knows nothing of iFlytek, its characters read as pinyin with every tone by pinyin-pro: kept when nearer the change. The recognizer pulls a changed initial back to a real word (吃饭 for cīfàn), so the set keeps mostly changes heard clearly. `--sentences --language zh-CN` writes `sentences.jsonl` instead: each of those words in two short sentences of `src/sentences-zh.ts`, read by the four Mandarin voices right and with the word changed, only the word through SAPI pinyin, a changed sentence kept by the same check. `--transcripts --writer <provider id>/<model> --tutor <provider id>/<model>/<prompt> --per <n> [--after <n>] --out transcripts.jsonl [--conversation <id>]…` writes conversations to a plan instead: a model plays learners of several kinds against the tutor's route, each transcript to a plan of which S6 criteria it meets and how it misses the others, and each line names the tutor's route and the scenario it played, with `timeUp` where the tutor was told to close, numbered after the first `--after` of each conversation when a set is added to; read blind through `--sheet` and `--merge`, they are the gold set of the judge `transcript`, and `--tutors --set transcripts.jsonl` judges the tutor route on all its transcripts at once from the blind checks of the tutor and records its calibration on each conversation. `--spoken talks.jsonl --hear <provider id>/<model> [--language en-US] --provider <id> --model <model> --prompt talk-1 --set content/english/calibration` checks a judge whose texts are heard end to end: each clip, `{id, text, audio, voice}` naming the gold text it says, is heard whole by the speech route and the text judged as written and as heard on each of its gold criteria; at least 95% of at least 300 labels must agree, recorded as `spoken:talk`. `node src/clips.ts --out <folder> --talks <gold set>… [--per 100]` writes those clips: a sample of the talks, every topic in turn, said by six voices, multilingual Chinese voices among them, 10% slower, with noise 25 dB below the speech |
| `audio` | `tools/audio` | Recordings read aloud: `pnpm nx run audio:make -- --unit water-on-earth` for the passages of one or more reading units, `--kind word` (or `sentence`, `sounds`, `opening`, `passage`, repeatable) for those of some kinds, or `--all --limit 50` for any not yet made; `--workers 8` makes more at once than the usual 3. It reads `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION` from `.env.local` at the repository's root, which git ignores, writes the files to `content/english/audio/files` and lists them in `content/english/src/recordings.ts`; `--subject chinese` makes those of Chinese instead, into `content/chinese/audio/files` and `content/chinese/src/recordings.ts`, with the kinds `syllable`, `word` and `sentence`; `pnpm nx run audio:upload` uploads the listed recordings of English that the R2 bucket `greatacademy` lacks, `-- --subject chinese` those of Chinese, and `--workers 16` puts more at once than the usual 4, through the Cloudflare CLI signed in with `cf auth login` ([Content §11](content.md#11-english)) |

The table grows with the repository; [Architecture §3](architecture.md#3-repository-structure) shows the target structure.

## 4. Adding a Package

1. Create the directory under `apps/`, `libs/`, `content/` or `tools/`.
2. Add `package.json` with a `@ga/<name>` package name, `"type": "module"`, `"private": true`, exact dependency versions, the `typecheck`, `test` and `lint` scripts, and `"nx": { "name": "<name>" }`.
3. Add `tsconfig.json` extending `../../tsconfig.base.json`.
4. For a library, export the source: `"exports": { ".": "./src/index.ts" }`.
5. Run `pnpm install`, then the checks.

## 5. Running the Web App

The web app runs in workerd through Vite (`cf dev`), and the API server it calls runs under Node against PostgreSQL in a container. On macOS, [OrbStack](https://orbstack.dev) provides `docker`.

```bash
docker compose up -d                  # PostgreSQL 18 on localhost:54329 (compose.yaml)
pnpm nx run db:migrate                # Apply the migrations in libs/db/drizzle
cp apps/server/.env.example apps/server/.env.local
pnpm nx run server:dev                # The API server on http://localhost:4701
pnpm nx run web:dev                   # http://localhost:4700
```

- Local work uses four ports, chosen to stay clear of other projects' defaults: the site on 4700, the one origin the browser, the desktop apps and the phones call; the API server on 4701, reached through the site; the voice service on 4702; and PostgreSQL on 54329. The site's port is strict, so a second dev server fails instead of moving to another port.

- `apps/server/src/config.ts` reads the server's settings from its environment, which `server:dev` loads from `apps/server/.env.local` (git-ignored): `PORT`; `SITE_URL`, the site, which is better-auth's base URL and where the links in emails point; `OTHER_ORIGINS`, origins trusted besides it, separated by commas, such as this machine's address for an app packaged to a phone (a site on localhost is trusted under 127.0.0.1 too, and the reverse); `DATABASE_URL`, which points at the container; `BETTER_AUTH_SECRET` and `AI_KEYS_SECRET`; `EMAIL_PROVIDER`, `RESEND_API_KEY`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_EMAIL_TOKEN` and `EMAIL_FROM`; `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY` for the bucket of signed forms, without which forms are kept in memory; the Stripe and App Store keys; and the voice service's (§7). `server:dev` restarts the server when a file changes.
- The site and the API share one origin. In development `apps/web/vite.config.ts` proxies `/api` to the API server (`API_URL`, the proxy's target, else `http://localhost:4701`). In a build the web Worker forwards `/api/` to the API server's origin host `https://api.greatacademy.dev` (`apps/web/src/server.ts`).
- Without `STRIPE_SECRET_KEY` billing is off and anyone can study; to try it, put a Stripe test account's keys in `apps/server/.env.local` and forward its events with `stripe listen --forward-to localhost:4701/api/stripe`, whose signing secret is `STRIPE_WEBHOOK_SECRET` ([Billing](billing.md) §10).
- `EMAIL_PROVIDER` is `resend`, `cloudflare` or `cloudflare,resend`; with it and `RESEND_API_KEY` both empty, password-reset and verification emails are written to the server's output instead of sent, so the links can be opened from there. With `cloudflare` the local server sends real email through Cloudflare Email Service's REST API; the sending subdomain `mail.greatacademy.dev` is onboarded with `cf email-sending subdomains create`, which wrote its bounce MX, SPF, DKIM and DMARC records, and `cf email-sending subdomains dns status` checks them. `EMAIL_FROM` is an address on the domain that each service `EMAIL_PROVIDER` lists has verified: onboard the domain to Cloudflare Email Service for `cloudflare`, verify it in Resend for `resend`, and with both, keep one SPF record that names both services.
- `apps/web/cloudflare.config.ts` declares the web Worker: its one binding, the R2 bucket `BUCKET` of public files, local in development, and no secrets. `pnpm nx run web:typecheck` first runs `cf workers types`, which writes the `Env` declarations to `.cloudflare/types`.
- `pnpm nx run web:build` builds the Worker into `.cloudflare/output`; `cf deploy` deploys it. The Worker serves `greatacademy.dev`, declared in the same file. Before its first deployment, add that domain to the Cloudflare account as a zone and create the R2 buckets `ga-guardian-forms` and `greatacademy`.
- `pnpm nx run server:build` bundles the API server with rolldown into `apps/server/dist/server.mjs`, beside a copy of the migrations. The server is deployed to the cluster from `deploy/k8s` ([Architecture](architecture.md) §6, [its README](../deploy/k8s/README.md)): `mise run k8s:push` builds and pushes the images, `kubectl apply -k deploy/k8s` applies the manifests, and each API pod applies the migrations in its init container before the server starts.

`/dev/audio`, only under the dev server, shows every control that plays or records sound in English and Chinese in each of its states, with real content: read-aloud buttons, rows of recordings, play buttons inside a text, passages, By Heart cards, the recorder and its problems, spoken questions and writing, and a conversation's microphone check. Its recordings are the ones on this machine, so one only in the cloud falls into the failure state there.

The admin console is at `/admin`. Answer the age question as an adult on an account, then grant it the role with `pnpm nx run db:grant-admin -- <email>`; in the cluster, `kubectl -n greatacademy exec deploy/api -- node server.mjs grant-admin <email>`. Every market starts closed to minors, so open one there before trying a child's account. The admin command line signs in against the local site with `pnpm ga-admin login --api http://localhost:4700`, approved at `/device` by that administrator; `XDG_CONFIG_HOME` keeps a local sign-in apart from the one for the live site. To run the daily retention rules once, or the quarter-hourly cost check and essays:

```bash
cd apps/server && mise exec -- node --env-file=.env.local src/main.ts job daily    # or: job quarter
```

To try it: create an account, answer the age question, choose "I'm learning myself", choose *Foundations of Algebra*, then take the diagnostic or skip it; a diagnostic that asked something ends with a report to keep the course or take the one recommended. The home page offers the next tasks; the progress map shows every topic's status and estimated memory.

## 6. Running the Native App

The Native Shell app calls the same Connect services as the web app, so start the API server and the web app first (§5). It uses Native Shell from the `greatacademy` branch of the project's fork, [greatacademy/nsh](https://github.com/greatacademy/nsh): upstream's main and the app's own fixes. The app's Rust crate, `apps/nsh/native/store` (StoreKit for in-app purchases, imported as `ga/store`), pins a commit of that branch, and `nsh` builds each platform's host from it, which needs Git, Rust and Xcode. Build the `nsh` command from the same commit:

```bash
git clone --branch greatacademy https://github.com/greatacademy/nsh.git ~/Code/frameworks/nsh
```

```bash
cd ~/Code/frameworks/nsh && cargo build --release --locked -p nsh-cli && mkdir -p ~/.nsh/bin ~/.local/bin && ln -sf ~/Code/frameworks/nsh/target/release/nsh ~/.nsh/bin/nsh && ln -sf ~/.nsh/bin/nsh ~/.local/bin/nsh
```

The branch keeps the project's own commits on top of upstream's main. To update, rebase them there onto upstream's main, dropping those upstream has taken over, push the branch with `--force-with-lease`, build again, and move `rev` in the app's crates, `apps/nsh/native/store/Cargo.toml` and `apps/nsh/native/voice/Cargo.toml`, to the same commit. The first run or package for each platform compiles that host with the app's crates, which takes several minutes; later ones reuse it. Build one platform at a time, since the builds share one directory and wait for each other.

```bash
pnpm nx run nsh:dev                   # A window on this machine
```

```bash
pnpm nx run nsh:ios                   # The iOS simulator; needs Xcode
```

```bash
pnpm nx run nsh:android               # An emulator or device; needs the Android SDK and a JDK
```

- `SITE_URL` in `apps/nsh/lib/rpc.ts` is `http://localhost:4700` under `nsh run`, which the desktops and the iOS simulator reach directly. The app calls the API under the site's `/api` too: on HTTPS the web Worker forwards it, and on plain HTTP the Vite server proxies it to the API server. Android reaches it after `adb reverse tcp:4700 tcp:4700`. For an app packaged to an iPhone, start the web app with `DEV_HOST=0.0.0.0`, pass `--site-url http://<this machine's address>:4700`, and add that origin to `OTHER_ORIGINS` so the API server accepts its sign-in. The same works for Android: Native Shell allows plain HTTP only in development builds, so the packaging script allows it when `--site-url` starts with `http://`.
- Screens live in `apps/nsh/screens`. `nsh:test` runs the app headless, with no simulator, and `nsh:typecheck` runs `nsh check`, which also generates `.nsh/types`.
- The app signs in with a bearer token and keeps it in `Storage`.
- The app opens on its mark (`screens/Launch.tsx`), kept until the first page can be drawn whole (for someone signed in, the Learn tab's first answer) or for at most two seconds, then the mark grows as it fades into the page; the system tab bar comes as it leaves.
- A signed-in account sees four tabs, Learn, Progress, Courses and Me (`screens/Home.tsx`). Learn shows the weekly goals as the web's learn page does, in a column beside the tasks in a window 1024 points wide or more; Me opens the account's own pages (`screens/Account.tsx`: profile and email verification, weekly goals, league username and taking part, changing the password), lists the guardians with a way to remove them, and deletes the account, so nothing needs the web. A guardian's learners are as on the web too (`screens/Learners.tsx`, `screens/Learner.tsx`): the list shows each learner's subjects with their course, its bar and the XP of today and this week against the goals, and a learner's page has the switcher of subjects, opening on the one most recently worked in, over the learner's Learn, Progress and Course pages, read-only but for the decisions the guardian makes, with the permissions and data as a fourth page. Below the list an adult verifies as a guardian with the signed form, picked from the files or, on a phone, the photos (`screens/GuardianTools.tsx`), or buys a plan for a child where billing is on, and once verified adds a child; a managed child's account is deleted from its permissions after typing the child's name. Export hands a copy of a learner's data, theirs or a followed learner's, to the system's share sheet (`lib/export.ts`, nsh-extra's `Share`, which `native/store` depends on), written first in the app's data directory, which `nsh.json`'s `capabilities` grant it to read and write besides what an app declaring none may do; there it is saved to the files or sent on; on Windows and Linux, which have no share sheet, the app opens the web's download instead. The tabs sit in a tab bar on phones, which shows only while the tabs do: the system's on iOS (Liquid Glass on iOS 26 and later), and on Android a pill of glass the app draws (`GlassTabs` in `screens/Home.tsx`), and in a sidebar on desktops, laid out as the web's without its logo: the subject chip, then Learn, Progress and Courses with their icons, which ⌘1 to ⌘3 (Ctrl elsewhere) switch, each showing its key on hover, or the number alone while ⌘ is held; More, with the league and the learners followed; and at its foot the name signed in, which opens the account menu, where the settings open Me as Settings, as ⌘, does. The sidebar always shows in full, its edge resizing it between 160 and 320 points. The window has no title bar of the system's (`nsh.json`'s `window`): its row is the sidebar's top, where the window controls sit, and the tabs' top, which have no header as on the web and start 56 points down; it drags the window, and the language sits at its right end (`lib/chrome.ts`). Beside the sidebar the window is laid out left and right as the web's: the sidebar's edge runs from the window's top to its foot, and a page opened over the tabs has its back button and title in that row on the page's own background, with no bar or line; a task's bar sits in the same row, its progress right of the traffic lights and its close button at the right end (at the left on phones). In a task, 1 to 9 or a to i pick a choice, Enter submits and Escape leaves.
- The palette chosen on the device is nsh's `primary` too (`followPalette` in `lib/ui.tsx`, through `setTheme`), so the system's own controls, iOS's tab bar and Android's dialog buttons, take its accent.
- On phones the tab bar and a tab's top bar slide out of sight together while a page scrolls down and come back as it scrolls up, at the top and on every new page (`followScroll`, `barStyle` and `TopBar` in `lib/ui.tsx`). The top bar leaves its glass under the status bar, so the page never runs under the clock.
- On phones a tab has no system header: its own top bar (`TopBar` in `lib/ui.tsx`), with the logo and the tab's name, reaches up under the status bar, and the page scrolls under it, under glass (`glass`): on iOS the system's Liquid Glass, as the tab bar's; on Android a light blur under a thin tint of the page's color, with a hairline below the top bar. Android's tab bar is the same glass, with no shadow, which Android would draw through the glass. Below the bar the tint fades out, as iOS 26's scroll edge effect does. Pages opened from a tab keep the system header.
- A pull from the top of a page reads it again (`PullScroll`): an indicator in the palette's accent comes in with the pull and spins until the read ends, at least 0.6 seconds, so the system always hears the refresh both start and end. Only a drag that begins with the page at rest at its top is a pull: a scroll or a fling that runs past the top, and a swipe that catches the page still bouncing from one, bounce back without the indicator.
- Pages read the server through `query` (`lib/query.ts`), which keeps answers in TanStack Query's `query-core`, as the web app does: a page opened again shows what it read before at once and reads again in the background once that is 30 seconds old. A call that changes something marks every answer as old, and the pages on the stack read again once the learner leaves a task; signing in or out drops them all. Long pages (the course list, a course's outline and its progress map) lay their rows out in a `List` in the scroll view (`viewport="parent"`), which binds the rows that show and the rest over the next frames, so a page opens without a pause on Android.
- On desktops the app puts an icon in the system tray (`lib/tray.ts`, `assets/tray.svg`) whose menu opens the window or a tab and quits.
- `nsh test` runs headless as iOS, where the system tab bar takes no presses, so tests that switch tabs open the app with `platform: "macos"` and use the sidebar.
- Text with math and figures shows in web views, which load KaTeX and MathLive from the web app under `/embed`. `apps/web/vite.config.ts` copies them into `public/embed`, which is ignored by git. Plain text uses native views.
- Illustrations are WebP files in `content/<subject>/illustrations`. `apps/web/vite.config.ts` copies them into `public/illustrations/<subject>`, also ignored by git, so the Worker serves them. The API gives each illustrated reading unit's passages and each illustrated conversation the path of its picture, which the web pages load from their own origin and the native app from `SITE_URL`.
- Recordings made on this machine are in `content/<subject>/audio/files`. In development `apps/web/vite.config.ts` links them into `public/audio/<subject>`, ignored by git, so Vite serves them with ranges; a build leaves them out, since the Worker serves them from the R2 bucket `greatacademy`.
- `nsh test` does not run web views, so plots and the math field have no headless test.
- A page in a web view that cannot load the KaTeX stylesheet shows each formula's MathML instead. On `--target web` the page is a sandboxed frame without an origin, so `/embed` allows any origin. Some embedded browsers, such as the Claude desktop app's browser pane, refuse every request from a sandboxed frame, so check math in a regular browser or on a native target.
- A desktop window cannot be made smaller than 420 by 600 points (`nsh.json`'s `window`).
- `pnpm nx run nsh:package -- --target <target>` builds an installable app, whose identifier is `dev.greatacademy.app`, with its icon from `assets/`. It uses the site `https://greatacademy.dev`, which also serves the API under `/api`, unless `--site-url` names another site, and passes other flags, such as `--sign` and `--profile`, on to `nsh package`. Nx runs its arguments through a shell, so when a value holds parentheses, as a signing identity does, run `node scripts/package.ts` with the same flags from `apps/nsh` under `mise exec`.
- The icon follows the system's light or dark appearance: the background is white or the dark surface token. `nsh package` takes one icon, so the script then compiles `assets/AppIcon.icon` with `actool` for iOS and macOS (macOS keeps the `.icns` for older systems), adds `assets/icon-dark.png` as Android's night launcher icon, and signs the app again. Windows and Linux keep the light icon. An iOS host linked against an SDK older than iOS 26, as Native Shell's 0.4.0 release was, is made to report iOS 26 before signing, since UIKit draws Liquid Glass only for apps that do.

## 7. Running the Voice Service

The voice service (`apps/voice`, [English curriculum §13.3](english-curriculum.md#133-the-voice-service)) is a Python project managed by uv; `mise install` provides both. `uv run` creates `apps/voice/.venv` from `uv.lock` on first use, which the Nx targets do too.

```bash
pnpm nx run-many -t typecheck test lint -p voice   # pyright, pytest, ruff
cd apps/voice && uv run python -m ga_voice.devkeys # A development key pair for tickets
```

- The tests need no network: speech services, voice activity and the API server are faked, and an end-to-end test runs the server in the process with real WebSockets, including a `SIGTERM` during a session.
- The service reads `VOICE_*` variables: `VOICE_TICKET_PUBLIC_KEY` (the public half of the key the API server signs tickets with), `VOICE_API_URL` and `VOICE_API_CREDENTIAL` (where it reaches the API server, and with what), and `VOICE_AUDIO_URL` (the site, from which it fetches recordings) are required; `VOICE_SPEECH` is `api` (the default: for each session the service asks the API server at `POST /voice/v1/speech` for the speech-to-text and text-to-speech services its routes name, and refuses the session with `speech_unavailable` when there is none), `unconfigured` (every session is refused) or `fake` (scripted speech, for local development only). No speech provider is chosen in code; production runs `api`.
- In a container, as in production: copy `apps/voice/.env.example` to `apps/voice/.env.local` (ignored by git) and fill in the public key, then:

```bash
docker compose build voice
docker compose up -d voice          # ws://localhost:4702/v1/conversation; /healthz and /readyz
docker compose stop voice           # SIGTERM: refuses new sessions, waits for running ones (up to 25 minutes)
```

- The `voice` service is in the `voice` profile, so a plain `docker compose up -d` still starts only PostgreSQL. It reaches the API server on the host at `http://host.docker.internal:4701` and the site at `http://host.docker.internal:4700`; set `VOICE_API_URL` or `VOICE_AUDIO_URL` to point elsewhere. Start the web app with `DEV_HOST=0.0.0.0` if the container cannot reach it.
- To run a conversation end to end, put the private half of the key pair in `apps/server/.env.local` as `VOICE_TICKET_PRIVATE_KEY`, with `VOICE_URL=ws://localhost:4702/v1/conversation` and `VOICE_SERVICE_CREDENTIAL` equal to the container's `VOICE_API_CREDENTIAL`. A learner is offered a conversation only through a live, calibrated, priced route of use `conversation` for it; in a local database, add the provider, price and route in the admin console and a passing calibration row for the conversation's id by hand.
- With `VOICE_SPEECH=fake`, the learner's first stretch of sound in each turn is recognized as the next of four scripted lines, which start over when they run out, and the tutor speaks as a tone. Headless Chrome speaks a recording with `--use-fake-ui-for-media-stream`, `--use-fake-device-for-media-stream` and `--use-file-for-fake-audio-capture=<file.wav>`; on macOS it also needs `--disable-features=AudioServiceSandbox`, or the fake microphone gives silence.
- With `VOICE_SPEECH=api`, a session gets speech only through a live speech-to-text route for the conversation's language whose provider also passed `stt-verbatim:<language>` (a conversation hears errors as they were said) and a live text-to-speech route with a voice; the API server answers 503 `no-route` otherwise. The service then runs Silero voice activity detection with Azure AI Speech's recognizer and synthesizer, on the key the API server decrypts for that session, and the API server records the seconds heard and the characters spoken as calls of use `speech` when the result arrives.
- The container has no volume and a read-only filesystem with `/tmp` in memory. Logs hold no audio or transcripts: Pipecat's own records are kept only from warnings up, and debug output is never turned on.
- `/metrics` reports `voice_sessions_active`, `voice_sessions_capacity` and `voice_draining` in Prometheus's text format, for scaling.

The cluster's manifests, the voice service's among them, are in `deploy/k8s` ([its README](../deploy/k8s/README.md)); `mise install` provides kustomize and kubeconform:

```bash
mise run k8s:check                  # Render the namespace and validate it; touches no cluster
mise run k8s:push                   # Build both images, push them to GHCR and pin deploy/k8s to their digests
mise run k8s:push voice             # Only the voice service's image
```

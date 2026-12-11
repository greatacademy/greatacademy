# Great Academy Architecture

> English | [简体中文](architecture.zh-CN.md)

Great Academy is an adaptive learning platform built on the mechanisms described in [The Math Academy Way](the-math-academy-way.md):
- a knowledge graph of small topics,
- mastery learning,
- a hierarchical spaced-repetition system (FIRe),
- an adaptive diagnostic,
- an XP economy.

It is designed for many subjects. Mathematics is the first one implemented.

This document describes the system as built: technology choices, repository structure, dependency direction, and how the parts fit together. The algorithms are specified in [Learning Engine](learning-engine.md) and the content format in [Content](content.md).

---

## 1. Principles

1. **One knowledge graph per subject; courses are views.**
   - Topics, their edges and their knowledge points are authored once.
   - A course is an ordered selection of topics grouped into units and modules for display, plus a mastery floor.
   - The engine runs on the graph, never on a course ([Math Curriculum §4](math-curriculum.md#4-structure-and-reuse-analysis)).
2. **Subject-agnostic core.** Nothing in the engine, storage or API knows about mathematics.
   - A subject contributes three things: content (topics, courses), answer checkers, and renderers.
   - Mathematics is the first subject package.
3. **Never lower the bar.** These are pedagogical rules from the book, enforced by the engine, not left to UI choices:
   - a knowledge point is passed only by demonstrated performance;
   - students cannot edit their knowledge profile;
   - "I don't know" counts as a wrong answer everywhere but the diagnostic, so it never spares the learner a question.
4. **Event log first.** Every answer, task and diagnostic response is appended to an immutable event log.
   - The student model (repetition state, ability, XP) is derived state that can be rebuilt by replaying the log through the engine.
   - Changing a parameter of the engine is therefore a replay, not a data migration.
5. **One language, shared everywhere.**
   - All code is TypeScript. The one exception is the Python voice service of English, `apps/voice` ([English Curriculum §13.3](english-curriculum.md#133-the-voice-service)).
   - The engine and the content runtime are pure functions with no I/O. The same code runs in the API server, the browser, the native apps, tests and offline simulations.
6. **Content is code.**
   - Topics, knowledge points and problem generators are TypeScript modules reviewed through git.
   - A compiler validates the graph before anything is published.

## 2. Technology Choices

| Area | Choice | Notes |
| :--- | :--- | :--- |
| Language | **TypeScript 7** (native `tsc`), ES2024, ESM only | Strict mode everywhere |
| Monorepo | **pnpm workspaces + Nx** (inferred targets, local cache) | Tool versions pinned by **mise** |
| Lint / format | **Biome** | One tool, one config at the root |
| Tests | **Vitest** | Unit tests in every library; integration tests against PGlite |
| Contracts / RPC | **Protobuf + buf + Connect** (`protobuf-es` v2, `connect-es` v2), `protovalidate` | One contract for the web and native clients; JSON on the wire for native |
| Web app | **TanStack Start** (Router, Query, Form) on **Cloudflare Workers**; **React 19** | Built, run and deployed with Cloudflare's **`cf`** command line, not wrangler; it renders pages and serves static files and recordings, and holds no secrets; the documentation and the blog are MDX compiled by **fumadocs** (fumadocs-mdx, fumadocs-ui) |
| API server | **Node.js 26**, `node:http`, bundled by **rolldown** into one file; image `ghcr.io/greatacademy/api` | Serves the Connect API, better-auth, Stripe's and Apple's notifications and the voice service's calls, with each subject compiled in a pod of its own (§6.1) |
| UI | **Base UI**, **Tailwind CSS v4**, Phosphor icons | Design tokens from `libs/design` |
| Math rendering / input | **KaTeX** (rendering), **MathLive** (input), **Compute Engine** (parsing student answers) | Components in `apps/web`; in the native apps, rendered by the app and shown in Native Shell's `WebView`, which loads the stylesheet, fonts and MathLive from the web Worker under `/embed` |
| Accounts | **better-auth** (email or username and password, passkeys, codes by email, Google and Apple), in the API server under `https://greatacademy.dev/api/auth`, with the site (`SITE_URL`) as its base URL | Sessions shared by the web app (host-only cookies of `greatacademy.dev`, which the web Worker sees too) and the native apps (bearer tokens) |
| Email | **Cloudflare Email Service** through its REST API with `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_EMAIL_TOKEN`, or **Resend** over HTTP with `RESEND_API_KEY`; the setting `EMAIL_PROVIDER` lists the ones to use in order, and `EMAIL_FROM` is the sender | Password resets, address verification, notices, reminders and alarms, each as HTML with a plain-text part and in one language only: an email a person asks for is in the language of the request (the web's `ga-locale` cookie, else `Accept-Language`, which the native apps set to their own language), and a scheduled one is in `user.locale`, the language the person last used, which every API request keeps current; English when nothing is known (`apps/server/src/templates.ts`). Both are HTTP calls, so the server needs no SMTP client. With both listed, the second sends only when the first fails for a passing reason (a rate limit, a daily limit, a failed delivery or an outage), never for a mistake of setup or of the message (`apps/server/src/email.ts`) |
| Payments | **Stripe**, one account of the US company, through `stripe` in the API server (its fetch client and Web Crypto) | Plans by card that renew, and by Alipay and WeChat Pay that do not ([Billing](billing.md)); Checkout and the customer portal are Stripe's pages, so no card data reaches us |
| Database | **PostgreSQL 18** on **CloudNativePG**, reached from the API server with **postgres.js**; **Drizzle ORM** + drizzle-kit migrations | **PGlite** in tests; a `postgres:18-alpine` container (OrbStack) in development |
| Mobile and desktop | **[Native Shell](https://nsh.dev)** (`nsh`, from the `greatacademy` branch of the project's fork), with StoreKit for in-app purchases in the app's own Rust crate, with the app in TSX on its QuickJS runtime | One app with each platform's own views on iOS, Android, macOS, Windows and Linux; same contracts and tokens as the web app |
| Voice service | **Python 3.14** managed by **uv**, **Pipecat** 1.15.0 with its FastAPI WebSocket transport on **uvicorn**; **pytest**, **ruff**, **pyright** | Live conversation in English, a long-lived process; no LLM service inside, since the tutor's turns come from the API server over HTTP; tickets verified with Ed25519 (`cryptography`) |
| Cluster | **Kubernetes** 1.33 on Talos in Hetzner Cloud, **ingress-nginx**, **cert-manager**, **external-dns**, **CloudNativePG**, **KEDA** | The API server, its jobs, the voice service and PostgreSQL, in one namespace, `greatacademy`; manifests in `deploy/k8s` (§6) |
| Object storage | **R2** | Images of content, generated figures being inline SVG ([Content §4](content.md#4-knowledge-points-and-generators)); recordings read aloud, in the bucket `greatacademy` of the site's public files under `audio/<subject>/<name>.mp3`, or `.wav` for the voice service, served by the web Worker at the same path with ranges and cached for a year, since a name never changes what it holds ([Content §11](content.md#11-english)); guardians' signed forms, in their own bucket, `ga-guardian-forms`, which the API server reaches through R2's S3 API, until decided ([Minors' Data §6](minors-data.md#6-accounts-and-consent)) |

## 3. Repository Structure

```text
apps/web/             TanStack Start on Workers: pages, static files and recordings; calls the API server
apps/server/          The API server on Node: libs/api, better-auth, notifications; and each subject's process (§6.1)
apps/nsh/             Native Shell app in TSX (iOS, Android, macOS, Windows, Linux)
apps/voice/           The voice service of English in Python on Pipecat: turn taking, barge-in, tickets, drain
apps/admin-cli/       The admin command line: AdminService from a terminal, for administrators and agents, signed in by device code
libs/proto/           Contracts: proto/ga/<domain>/v1/*.proto, buf config, gen/ (generated, committed)
libs/api/             Connect service implementations and the session runner; transport- and host-agnostic
libs/engine/          Learning engine: graph, frontier, FIRe, task selection, diagnostic, XP, quizzes (pure)
libs/content/         Content model: topic/course definitions, compiler and validator, problem runtime, answer checking
libs/subject-math/    The mathematics subject: math answer checkers and helpers for math problem generators
libs/subject-english/ The English subject: sentence and word checkers and the kit for item banks
libs/subject-chinese/ The Chinese subject: character and pinyin checkers, pinyin conversion, word segmentation and the kit for item banks
libs/subject-physics/ The physics subject: its checkers, with the quantity checker of libs/subject-math, and the kit for quantity and choice problems
libs/judge/           AI judgment of writing: the prompt, the respond tool, verdicts whose quotations are checked against the text, providers through pi-ai
libs/db/              Drizzle schema, migrations and repositories (PostgreSQL)
libs/design/          Color tokens, palettes and the appearance model (§8), with their generated forms for web and native, the layout of course and topic graphs, the Markdown emphasis rule both renderers share, and the layers of the on-screen math keyboard with what its space bar types
content/math/         Authored mathematics content: topics, courses
content/english/      Authored English content: topics, courses
content/chinese/      Authored Chinese content: topics, courses
content/physics/      Authored physics content: topics, courses; listed to the web app alone until the apps have its inputs
tools/simulate/       Simulated students for tuning and checking the engine
tools/audit/          Content audit: outline coverage and heuristic quality checks
tools/pilot/          Pilot report: where real learners fail, from the answer and event logs
tools/calibrate/      Calibration: gold sets read blind, a route run on its judge's gold set, and the calibrations it records
tools/audio/          Recordings: reads passages, words, sentences, sounds, syllables and openings aloud ahead of time, lists what it made and uploads it
deploy/k8s/           The cluster's manifests: the API server, its jobs, the voice service, ingress and network policies, with mise tasks to push and check
docs/                 Documents (English + Simplified Chinese)
```

### 3.1 Dependency Direction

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
apps/web ╌╌► apps/server over HTTP (no package dependency)
apps/nsh ──► libs/proto, libs/design
tools/simulate ──► libs/engine, content/math, content/english
tools/audit ──► libs/content, content/math, content/english, content/chinese, content/physics
tools/pilot ──► libs/db, libs/engine, content/math, content/english
tools/calibrate ──► libs/judge, libs/db, libs/api, libs/subject-english, libs/subject-chinese
tools/audio ──► libs/content, content/english, content/chinese
apps/voice ╌╌► apps/server over HTTP (no package dependency)
apps/admin-cli ──► libs/proto; ╌╌► apps/server over HTTP
```

- `libs/content` depends on nothing in the repository. It defines the types every subject implements.
- `libs/engine` depends only on `libs/content`'s types. It has no I/O, no clock (time is a parameter) and no randomness (seeds are parameters).
- `libs/subject-math`, `libs/subject-english` and `libs/subject-chinese` depend only on `libs/content`. `libs/subject-physics` depends on `libs/content` and on `libs/subject-math`, for its exact arithmetic and the `quantity` checker, which chemistry will share.
- `libs/design` depends on nothing in the repository and has no I/O, so web and native share it.
- `content/<subject>` depends on `libs/content` and its subject library.
- `libs/api` implements the services against `libs/db` and the engine, but knows no host: the request's user and database client arrive as Connect context values, and the clock and seeds are injected. Its tests run the services end to end over PGlite.
- `libs/judge` depends on `libs/content`'s types and on pi-ai. It knows no subject and no database: `libs/api` hands it the criteria, the text and a model client, and stores what it returns.
- `apps/voice` is Python and imports nothing from the repository. It reaches the API server over HTTP inside the cluster with its own credential, for each session's speech services, the tutor's turns and to write results; the WebSocket it shares with clients carries PCM as binary messages and JSON text messages defined in `apps/voice`.
- Only `apps/*` wire storage, transport, authentication and content together. `apps/server` is the one app that imports content and the database; the web Worker imports neither and reaches the API over HTTP.

## 4. Domain Model

| Entity | Meaning |
| :--- | :--- |
| Subject | A field of study with its own knowledge graph: `math`, later others |
| Topic | One teachable idea, a lesson of about 10–30 minutes; the node of the graph |
| Knowledge point (KP) | A step of a topic: explanation, worked example, problem generator; 2–4 per topic |
| Prerequisite edge | Topic → topic it requires; defines the knowledge frontier |
| Key prerequisite | KP → topic: the earlier skill a KP depends on most; drives remediation |
| Encompassing edge | Topic → simpler topic, weight 0–1: how much of the simpler topic the advanced one practices; drives FIRe |
| Course | Ordered topics grouped into units and modules, with a mastery floor |
| Learner | A person who studies, with one user account |
| Guardian | A user who follows a learner by the learner's invitation, and supervises a minor: chooses their courses and sets their goals |
| League group | Up to 30 learners in a tier competing for a week |
| Enrollment | A learner's course in a subject: one current, the rest history |
| Topic state | A learner's repetition state on a topic (derived) |
| Task | A lesson, review, quiz or diagnostic offered on a learner's dashboard |
| Event | An immutable record: task started, answer submitted, task completed, diagnostic answered |

The full model of content is in [Content](content.md). The derived learner state is defined in [Learning Engine](learning-engine.md).

## 5. Request Flow

1. The client calls a Connect service under `/api/rpc/ga.<domain>.v1.*` with the session cookie on the web, or a signed bearer token in the native apps, which better-auth's `bearer` plugin issues in the `set-auth-token` header at sign-in. better-auth itself is served under `/api/auth/*`. The admin command line signs in by device code (better-auth's `deviceAuthorization` plugin, approved at `/device` on the site) and carries the same signed bearer token; its session, marked with its client, reaches `AdminService` alone and ends 30 days after the sign-in ([Admin Console §8](admin.md#8-admin-command-line)).
2. The API server authenticates with better-auth and loads the learner's state from PostgreSQL, through a pool of connections that the process's requests share.
3. The service calls the engine with:
   - the subject graph, read from the subject's manifest and cached in the process;
   - the learner state;
   - the current time.
4. The engine returns new state and the events to record. The service writes both in one transaction and returns the response.

A task is carried out as a **session**, one question per request (`StartTask`, then `SubmitAnswer` until a result). The session runner (`libs/api/src/runner.ts`) is a pure state machine over the engine's lesson, review, reading, quiz and diagnostic rules. Its state holds problem references (topic, knowledge point, seed), never problems. A finished session stays readable: `ListSessions` lists a learner's finished sessions for a course, and `GetSession` reopens one with its questions, answers and solutions. `GetTopic` returns any topic of a course with its lesson, fresh examples from a seed, and the topics it builds on and leads to, so a learner can reread a lesson at any time; reading changes no learner state.

Problem instances are generated on the server from a seed and graded on the server, in the subject's own process, which the API server calls (§6.1). The answer is never sent to the client before submission.

The API server (`apps/server`) answers everything under `/api` and `/voice/v1` with `src/handler.ts`. Browsers, the native apps and webhooks reach `/api` at the site's own origin, `https://greatacademy.dev/api/...`: the web Worker (`apps/web/src/server.ts`) forwards every request under `/api/` as it came, body streamed and redirects passed back, to the API server's origin host `https://api.greatacademy.dev`. That host is in the same Cloudflare zone, so the Worker's subrequest keeps the learner's address in `CF-Connecting-IP`. The web app's pages are rendered on the server without learner data and fetch it in the browser with the Connect client and TanStack Query from `/api` on their own origin, so a page never needs the session on the server. The public pages that show the catalog, the landing page, the subject pages, `/courses` and each course's page among them, are rendered with it, so that search engines read the courses: the Worker fetches the catalog, the plans and a course's outline from the API server and keeps each five minutes, in its own memory and in the data center's cache, which every Worker there shares and sends them in the page (`src/lib/catalog-seed.ts`), and a course that does not exist is a 404. No call crosses origins, so there is no CORS and no preflight. Each public page has an address in each language: English without a prefix, Chinese under `/zh` (`/zh/pricing`, `/zh/courses/algebra-i`); the router strips and adds the prefix (`src/lib/locale-path.ts`), every public page names both addresses with `hreflang`, and its canonical address is its own language's. A visitor whose `ga-locale` cookie, else `Accept-Language`, asks for Chinese is sent from an English address to the Chinese one; switching language on a public page goes to the other address and sets the cookie. The other pages take their language from the cookie, else `Accept-Language`, and have one address. Either way the language is decided on the server, so the first render is already in it.

`/` depends on who is asking. Signed out, it is the landing page, also at `/home` for everyone, and rendered on the server. Signed in, it opens on the next task of the course most recently worked on; an account with no course and a guarded learner goes to `/guardian`, and any other account with no course is asked who will be learning. A session cookie is enough to choose between the two on the server, so a signed-in learner never sees the landing page flash. The catalog is its own public page, `/courses`, and each subject has a public page, `/subjects/{subject}`; the approach, the prices, the blog and the documentation have their own public pages, `/approach`, `/pricing`, `/blog` and `/docs`; `robots.txt` points search engines to `sitemap.xml`, which the Worker writes from the catalog, the posts and the documents: every public page in both languages (`src/routes/sitemap[.]xml.ts`); `llms.txt` is the same for language models, with what each page holds (`src/routes/llms[.]txt.ts`). Pages describe themselves as structured data, from the texts and figures they show: the organization on every page, each course as a `Course`, the plans as a `Product` with an `Offer` per plan and period at the server's prices, the questions page as an `FAQPage`, and each post as a `BlogPosting`. The home page and each subject's page have a share picture of 1200 by 630 in each language (`public/og`). The documentation and the blog are MDX files in `apps/web/content/docs` and `apps/web/content/blog`, `<name>.mdx` in English and `<name>.zh-CN.mdx` in Chinese, compiled into the Worker by fumadocs-mdx's Vite plugin (`src/lib/docs.ts`); their language is the page's, from its address. The documentation is laid out by fumadocs-ui in the site's colors, and its search, fumadocs' own over both languages, answers at `/docs-search`, outside `/api/`.

`apps/web/src/server.ts` is the Worker's entry, where TanStack Start serves pages, static files and recordings. `apps/server/src/main.ts` is the API server's: `job daily` runs the retention rules of `libs/api/src/retention.ts` and the plans' reminders, and `job quarter`, every 15 minutes, runs the cost check of `libs/api/src/costs.ts`, which emails alarms to administrators, and judges submitted essays (§6). `PrivacyService` carries the age question, consent, verification and deletion ([Minors' Data](minors-data.md)), and `requireStudy` in `libs/api/src/capabilities.ts` is the gate in front of `StartTask`; it lets an account study only once its email address is verified, after the rules of age, and a child's account, which has no address, counts as verified. Sign-up refuses a throwaway mailbox, on the list of the `mailchecker` package, and a Gmail mailbox that already has an account under another spelling (Gmail ignores dots and what follows a `+`), which signs in to that account and resets its password instead (`apps/server/src/addresses.ts`). The account service sends its emails after it answers, so that the time a sign-up or a password reset takes does not tell whether an address has an account, and keeps the tokens of password resets hashed. Besides a password, a person signs in with a passkey (`@better-auth/passkey`, table `passkey`), added in settings once the address is verified; with a six-digit code emailed to the address (better-auth's email OTP, kept hashed, ten minutes, three tries), which only signs in and also verifies the address; or with Google or Apple, each on only when its keys are in the Secret `api`, which `GET /api/auth/sign-in-methods` tells the pages. None of these makes an account but Google or Apple on the sign-up page, after the age question (`requestSignUp`); that account's username is `learner` and six random digits, which the person may change, and the provider has verified its address. Signing in with a provider finds the account of the same verified address, and settings link one of any address (`apps/server/src/sign-in.ts`). `AdminService` serves the console at `/admin` ([Admin Console](admin.md)) and the admin command line, and refuses anyone without the role. `ReportContent` records a learner's report of a step, rebuilt from the content with the server's build, `GA_VERSION`, which `deploy/k8s/push.sh` bakes into the image as the image's tag ([Admin Console §7](admin.md#7-content-reports)). `BillingService` sells plans and manages them ([Billing](billing.md)); while billing is on, a learner without a plan for a subject studies its free part, which `planCovers` in `libs/api/src/billing.ts` decides and `forLearner` narrows the course to, and `requirePlan` refuses a conversation in a subject no plan covers. Stripe's events arrive at `/api/stripe`; the handler checks each signature, reads the event into a `BillingEvent` (`apps/server/src/stripe.ts`), and `applyBillingEvent` records it, so that a repeated or late event changes nothing. App Store Server Notifications arrive at `/api/apple` ([Billing](billing.md) §8).

A guardian reads a learner through the same read-only calls a learner uses: `GetDashboard`, `GetCourseProgress`, `ListCourseProgress` and `ListSessions` take an optional `learner_id`, which is honored only for a learner the caller follows. The supervisor's decisions, `ChooseCourse`, `KeepCourse`, `SetGoals` and `SetEndDate`, take one too, and are refused to a learner whom a guardian supervises ([Experience §5](experience.md#5-supervision)). Other calls that change anything take no `learner_id`. `GetSession` takes one to open a finished task, read-only: its result, as the learner sees it, and for a diagnostic its questions listed besides, which the learner's own result does not list. A task in progress does not open.

## 6. Deployment

- **Production:**
  - The web Worker (`apps/web`, `ga-web`), served at `greatacademy.dev` and deployed with `cf deploy`. It renders pages, serves the static files, serves the recordings from its one binding, the R2 bucket of public files (`BUCKET`), and forwards every request under `/api/` to the API server. It has no secrets and reaches no database; pages call the API in the browser at their own origin.
  - The API server (`apps/server`), whose origin host `api.greatacademy.dev` only the web Worker uses. `pnpm nx run server:build` bundles it with rolldown into `dist/server.mjs` and the chunks it imports when a command needs them, so that `migrate` and the daily job never load the subjects, and the image `ghcr.io/greatacademy/api` holds them and the migrations on Node alone. The image's commands are `node server.mjs`, which serves HTTP, `subject <id>`, which serves one subject to the API servers, `job daily` and `job quarter`, the scheduled jobs, `migrate`, which applies the migrations, and `grant-admin <email>`. In the cluster it runs as the Deployment `api`: two to six replicas scaled on CPU, behind a PodDisruptionBudget, each applying the migrations in an init container under a PostgreSQL advisory lock before the server starts, as an unprivileged user on a read-only filesystem, ready on `/healthz` once it has read every subject's manifest (§6.1). Each subject runs as the Deployment `subject-<id>` with one replica, behind a Service of the same name (`deploy/k8s/subjects.yaml`).
  - The server reads its settings from its environment (`apps/server/src/config.ts`): a ConfigMap made from `deploy/k8s/api.env`, and the Secret `api`, which `deploy/k8s/keys.py` writes without printing a value. The Secret holds `DATABASE_URL`, `BETTER_AUTH_SECRET`, `AI_KEYS_SECRET`, which encrypts AI vendors' API keys, the voice service's keys, and the vendors' keys, among them the Stripe secrets of [Billing](billing.md) §10 and the OAuth clients of Sign in with Google (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`) and with Apple (`APPLE_SIGN_IN_*`, whose client secret the server signs at start).
  - The CronJobs `daily`, at 03:00 UTC, and `quarter`, every 15 minutes, run the same image. The daily job, and the quarter-hourly one without `AI_KEYS_SECRET`, compile no subject.
  - ingress-nginx routes `api.greatacademy.dev/api/`, the API server's origin host, to the API server and `voice.greatacademy.dev/v1/conversation` to the voice service, with certificates from cert-manager. external-dns writes both records proxied by Cloudflare. Cloudflare presents a client certificate of ours to the origin and nginx admits only connections that present it (authenticated origin pulls, with the zone in Full (strict)), so every request comes through Cloudflare and the server takes the client's address from `CF-Connecting-IP`. The voice service's calls under `/voice/v1` stay inside the namespace. NetworkPolicies admit ingress-nginx to the API server and the voice service, the voice service to the API server, and Prometheus to the metrics, and limit egress to DNS, PostgreSQL and public HTTPS.
  - `mise run k8s:push` bundles the server, builds and pushes both images and pins `deploy/k8s` to their digests; `mise run k8s:check` validates the manifests without touching the cluster. [deploy/k8s](../deploy/k8s/README.md) describes the cluster, the Secrets and each step.
  - Guardians' signed forms are kept in the R2 bucket `ga-guardian-forms`, which the server reaches through R2's S3 API (aws4fetch) with an account token limited to that bucket. Emails go through Cloudflare Email Service's REST API or Resend.
  - **Cloudflare at the edge** of the zone `greatacademy.dev`, on its free plan: a rate-limiting rule blocks for 10 seconds an address that sends more than 8 requests in 10 seconds to sign-in, sign-up or password reset, ahead of better-auth's own limits; the crawlers that gather text for training AI models are blocked; Smart Tiered Cache fetches the static files from the data center nearest the origin; DMARC reports for the root domain go to Cloudflare. Cloudflare Turnstile guards sign-in, sign-up and password reset: the account service asks for a token in `x-captcha-response` on those four paths (`TURNSTILE_ENDPOINTS` in `apps/server/src/auth.ts`, with `TURNSTILE_SECRET_KEY`) and checks it with Cloudflare along with the learner's address; the web shows the widget in its forms, and the apps show it in a web view on the site's origin (`apps/nsh/screens/Turnstile.tsx`), so a script has no way around it. Only the site asks: a development server has no secret, and the clients show the widget only when they talk to `greatacademy.dev`. Cloudflare Access guards `greatacademy.dev/admin` and `AdminService` on both hosts (`greatacademy.dev/api/rpc/ga.admin.v1.AdminService` and the same path on `api.greatacademy.dev`), so that the edge refuses anyone else before the server checks the role ([Admin Console](admin.md) §2).
  - **Rate limits in the API server**, counted in PostgreSQL so that every pod counts the same requests. In production the account service has better-auth's limits by address and path, in its table `rate_limit` (`AUTH_RATE_LIMIT` in `apps/server/src/auth.ts`): sign-in, sign-up and changing a password or email 3 in 10 seconds, sending an email 3 a minute, any other path 100 in 10 seconds; reading the session is not counted. The Connect services allow each learner signed in, or each address before signing in, 300 requests a minute, counted by rate-limiter-flexible's `RateLimiterDrizzle` in the table `request_limit`, and answer more with 429 `resource_exhausted` and `Retry-After` (`apps/server/src/limits.ts`); a request with no address, which reaches only a server outside Cloudflare such as development, is not counted. The library imports drizzle-orm without declaring it, under a name built at run time that the bundle cannot see: `pnpm-workspace.yaml` declares it as a peer dependency (`packageExtensions`) and `patches/rate-limiter-flexible@11.6.2.patch` imports it by its literal name, so rolldown bundles it. The judging of texts and speaking time keep their own quotas per learner ([Admin Console](admin.md) §5).
- **Region.** Every learner's data stays in the western United States, whatever their market:
  - PostgreSQL, the API server and the voice service run on one Kubernetes cluster on Hetzner Cloud in Hillsboro, Oregon (`hil`), and their backups stay in the United States.
  - PostgreSQL is the database `greatacademy` on the shared CloudNativePG cluster `pg-cluster` in `cnpg-system`. The API server reaches it directly inside the cluster with postgres.js, so the database has no public port. Each API pod keeps a pool of at most 10 connections, shared by its requests, and each job at most 2, since other projects share the cluster.
  - The web Worker queries nothing and runs at the edge.
  - R2 buckets are created by hand with the location hint `wnam` before their first use, since a bucket's location cannot change.
  - Holding data in one country is a transfer for every other market, so the privacy notice at `/legal/privacy` says the data is kept in the United States ([Minors' Data §12](minors-data.md#12-vendors)).
- **Development:**
  - `pnpm nx run server:dev` runs the API server under Node, restarting on changes, on `http://localhost:4701`. It reads `apps/server/.env.local`, copied from `.env.example`, and connects to PostgreSQL in a `postgres:18-alpine` container under OrbStack.
  - `cf dev` runs the web Worker in workerd through Vite, which proxies `/api` to the API server (`API_URL` in `apps/web/vite.config.ts`, else `http://localhost:4701`), so pages call their own origin as in production. See [Development](development.md).
  - The voice service runs in a container from its production image beside PostgreSQL, reaching the API server and the site on the host ([Development](development.md) §7).
- **Mobile and desktop:** `nsh package` builds each platform's installable app. The app calls the same API at the site's own `/api` (`SITE_URL` in `apps/nsh/lib/rpc.ts`).
- **English** adds AI models through pi-ai, with providers configured by platform administrators, and the voice service on the same cluster ([English Curriculum §13](english-curriculum.md#13-technology-and-deployment)).

### 6.1 Subjects in Their Own Processes

Generators are code, so content cannot be loaded as data: a subject's content package is compiled in a process when it starts. In the cluster each subject has a process, and a pod, of its own: `node server.mjs subject <id>` compiles one subject (`SUBJECTS` in `apps/server/src/main.ts`), listens only then, and serves its gateway over HTTP, so that no pod holds every subject's content. Compiled alone, physics takes about 0.3 GB and a second, mathematics 0.65 GB, English 0.85 GB and Chinese 1.1 GB and fifteen seconds; `deploy/k8s/subjects.yaml` sizes each pod to its subject. The API server reaches them through `SUBJECT_URLS` (`deploy/k8s/api.env`) and holds only their manifests, in about 0.6 GB. In development, without `SUBJECT_URLS`, the API server compiles every subject in its own process, as the tests do.

```text
client ──► API server: Registry ──► a remote gateway per subject ──HTTP──► subject's process: local gateway ──► topic definitions
                       listing, manifest                                                                       generators, checkers
```

- **`localGateway`** (`libs/api`) makes a compiled subject a `SubjectGateway` (`libs/content`): `manifest` (the subject without its code), made once by `subjectManifest`, and the `SubjectSource` methods `problems`, `lesson`, `judge` and `passage`, served by `topicSource` over the subject's topic definitions. `SubjectSource` is asynchronous, so that a subject can be served from another process. Adding a subject adds its content package to `apps/server`, one entry to `SUBJECTS`, one Deployment to `deploy/k8s/subjects.yaml` and its URL to `SUBJECT_URLS`.
- **`gatewayHandler`** and **`remoteGateway`** (`libs/api`) carry a gateway over HTTP: each method is a POST of JSON to `/gateway/<method>`, and a failure comes back with its Connect code. Every subject's manifest, problems, lessons, verdicts and passages are plain JSON, which a test of `libs/api` checks against the local gateway. The API server reads each manifest once, so when it starts it waits until each subject's process answers `/version` with the commit it runs itself: the subjects' pods roll out from the same image with the API's. Requirements across subjects, such as physics on mathematics, are checked by the content packages' tests and when the API server compiles every subject itself.
- **`Registry`** (`libs/api`) indexes every subject's manifest when the server starts: the engine graph, each course's scope and how the courses relate, about 100 MB and half a second for the three subjects, so that no request waits for an index. When a subject has many learners, its Deployment can have more replicas.
- Topics whose problem banks are large are built through `slimmed` or `slimTopics` and kept without their generators, which build the banks again on first use ([Content](content.md) §4), so that the process does not hold every bank at once.

Each content package groups its topics in `content/<id>/src/shards/`, and `index.ts` puts the groups together: mathematics has five, one for each stretch of the curriculum, English one, `core`, and Chinese three, `core` (the native grades, heritage, the Gaokao and the reading units), `levels` (the nine levels of Chinese as a foreign language and their handwriting) and `hsk` (the HSK exam topics). The groups only organize the content; tests check that every topic is in exactly one. Which group holds a topic is not stored in learner state.

## 7. Storage

| Table | Contents |
| :--- | :--- |
| `user`, `session`, `account`, `verification` | better-auth's core schema; `user` holds the name, private to the person and their guardians, and the username, which signs in and is the learner's name in leagues |
| `learner` | A person who studies, one per user: league choice, age band and its end, country, whether a guardian runs the account, daily limit |
| `learner_subject` | A learner's decisions about a subject besides its course: weekday goals, whether they are paused, and the end date of the current course |
| `enrollment` | A learner's courses: at most one current per subject (`ended_at` empty), when it was chosen, and when its diagnostic's report was answered |
| `event` | The engine's event log per learner and subject, numbered by `seq` without gaps; `xp` kept for reporting |
| `learner_state` | Snapshot of the fold of the log up to `seq`; rebuildable by replay |
| `task_session` | Sessions and their runner state; at most one active per learner and course |
| `answer` | Every judged response: problem reference, response, verdict, and the score of a text judged by a model |
| `judgment` | Each text sent to a model: the criteria by key (`id@version`), status, verdict with quotations, score, model, prompt version, tokens, cost, tries and the reason of the last failure, never the provider's message |
| `league_group`, `league_member` | A week's groups by tier and who is in them; weekly XP and outcomes are computed from `event` |
| `guardian`, `guardian_invite` | Who follows which learner; single-use invitation codes that expire after 7 days |
| `consent`, `guardian_verification` | Append-only consents per learner and scope; who proved they are a guardian, with the form's key only while it awaits a decision |
| `content_report` | Learners' reports of steps of the content: the step's address, the kind, the comment, the step as shown, the build, and how it was resolved; kept without the learner once their account is gone |
| `passkey` | Passkeys of accounts (better-auth's passkey plugin): the credential's public key and signature counter |
| `device_code` | Codes of the admin command line's sign-ins awaiting approval (better-auth); `session.client` marks the sessions they create |
| `rate_limit`, `request_limit` | Counts of requests, so that every pod of the API server counts the same ones: `rate_limit` is better-auth's, by address and path; `request_limit` is rate-limiter-flexible's, by learner or address, for the Connect services (§6) |
| `platform_admin`, `market_launch`, `admin_log` | The console's role, each market's switch with who signed off, and the append-only log of changes |
| `ai_provider`, `ai_route`, `calibration`, `vendor_check`, `notice` | AI vendors with encrypted keys and budgets, routes per use and target, passing calibrations, the vendor register, and notice versions |
| `ai_price`, `ai_call` | The price of each model per million tokens, and every call to a model with its tokens, cost and learner, and for a recording heard what came of it (asked again, right or wrong), never what was said |
| `verdict_check` | Criteria of live judgments sampled for people to check: the route, its verdict and the person's; the text stays in `judgment` |
| `route_tally` | Per UTC day, criterion and route: texts judged, found met, judged again by the judge's other route, and split from it; counts only, no text |

**Consistency.**
- Completing a session appends the event, replaces the snapshot and closes the session in one transaction.
- The snapshot row and the session row are locked (`SELECT … FOR UPDATE`) while they are read for writing. The unique `(learner, subject, seq)` index rejects any writer that slips past.
- `SubmitAnswer` carries the index of the question it answers, so a repeated request is rejected instead of being judged twice.
- **Answers judged by a model.** `SubmitAnswer` checks only the length, stores a pending `judgment`, keeps it in the runner state and returns `pending`. The client polls `GetJudgment`, which runs a judgment that is due inside the request. One caller at a time holds a judgment by a lease of 30 seconds; a failed try waits 10 seconds, doubling up to 2 minutes, moves to the backup route after two tries, and fails for good after 10 minutes, when the learner may skip the question and the session ends with no event. A verdict of at least 0.75 of the criteria met counts as correct; a lower one sends the text back once for a rewrite with no model answer shown, and the second verdict counts either way. Only then is the event appended, so replay never calls a model.
- **Essays.** A whole essay ([Content §5](content.md#5-answers-and-checkers)) ends its session when handed in: `SubmitAnswer` stores the session as `submitted` with the judgment pending, and the learner may leave. The judgment runs when `GetJudgment` is polled from the essay's page, and otherwise in the quarter-hour scheduled run (`runEssays`), with up to 6 hours to succeed. Once it ends, the next request to the dashboard, the session or the judgment settles it: a verdict appends the lesson's event and completes the session with the verdict as its feedback, with no rewrite; a judgment that failed abandons the session with no event, and the lesson comes again, starting from the essay kept as a draft. The dashboard lists essays still being judged and those judged in the last 7 days. Until it is handed in, an essay is written over as many sessions as the learner needs: the apps keep its text in the `draft` table through `SaveDraft` once it rests for a few seconds, one draft per learner, course and topic, and the session carries it back as the question's `saved` text, on any device. `SaveDraft` with `set_aside` ends the session as `abandoned` with no event, so the learner can do other tasks, and the essay's lesson is offered first while it is still on the frontier. Handing the essay in drops its draft.
- **A judged topic needs a route.** A course leaves out, for each learner, every topic judged by a model whose criteria do not all have a live route of their judge, calibrated on them, that may receive that learner's text ([Admin §5](admin.md#5-ai-services)); the compiler keeps any topic judged by rules from depending on or encompassing one.

**Migrations** are generated by drizzle-kit from `libs/db/src/schema` into `libs/db/drizzle` and committed. Tests apply them to PGlite; deployments apply them with the API image's `migrate` command, from the CronJob `migrate` (§6), and development with `pnpm nx run db:migrate`.

## 8. Appearance

Appearance belongs to the client, not the account: each browser or device keeps its own settings, nothing reaches the server, and they work signed out. `libs/design` holds what all clients share and is pure, so the native apps can use it unchanged.

| Setting | Choices | Default |
| :--- | :--- | :--- |
| `theme` | `system`, `light`, `dark` | `system` |
| `light` | The palette in light: `academy`, `iris`, `plum`, `rose`, `linen`, `terracotta`, `walnut`, `honey`, `olive`, `paper`, `sepia`, `pine`, `lake`, `sky`, `midnight`, `slate`, or a custom palette | `academy` |
| `dark` | The palette in dark, with the same choices | `academy` |
| `contrast` | `standard`, `high` | `standard` |
| `text` | `small`, `default`, `large` | `default` |
| `motion` | `system`, `reduced`, `full` | `system` |

**Colors.** `colorTokens(palette, scheme, contrast)` is the only source of built-in colors, by role (`ink`, `surface`, `accent`, …). A palette changes the neutrals and the accent; `good`, `bad` and `warn` are the same in every palette because a verdict must read the same. Half of the built-in palettes are warm and half cool. Tests hold every text pair to the target of the contrast level in every palette and scheme, 4.5:1 for `standard` and 7:1 for `high`, which also strengthens `line`; they keep any saturated accent at least 20 degrees of hue from the verdict colors. A new color role or palette is added here, never in a client.

**Logo.** `LOGO` holds the mark, a white G that follows the outline of a burgundy shield. Its colors are fixed and never follow a palette, and the app icons sit on a fixed light tile.

**Subjects.** `subjectColors(hue, scheme, contrast)` gives the colors that mark a subject ([Experience §2](experience.md#2-subjects)) from the hue the subject declares: `strong` with `onStrong` on it, and `soft` with `onSoft`, which also reads on the page and surfaces. `awayFromVerdicts` first moves the hue at least 20 degrees from the verdict hues. Tests hold both pairs to the contrast target at every hue, in both schemes and both contrast levels.

**Custom palettes.** Each scheme keeps its own list of up to `MAX_CUSTOM_PALETTES` named palettes, with ids such as `custom-3`. A custom palette is three colors (`accent`, `page`, `ink`); `customTokens` derives the rest. The page stays as light or dark as its scheme requires and text moves in lightness as far as needed, so tests hold any three colors to the same contrast targets. A new palette starts from the colors of the one in use. Built-in palettes never change: editing one makes a draft, shown only in the preview, that can be saved as a new custom palette. Deleting a palette that is showing returns the scheme to the default.

**Sharing.** `sharePalette` writes a custom or built-in palette as text, `great-academy-palette-v1:{"scheme","name","accent","page","ink"}`, and `parseSharedPalette` reads it strictly. Importing adds a new custom palette, only to the scheme it was made for, because its colors only work there.

**Storage.** `serializeAppearance` and `parseAppearance` define one format, for example `theme=dark&dark=custom-1&custom-dark=1.rrggbb.rrggbb.rrggbb.name`, with one `custom-light` or `custom-dark` entry per palette and the name percent-encoded, stored under `APPEARANCE_STORAGE_KEY`. Defaults are left out, and whatever is missing or invalid reads as the default.

**Web.**
- `libs/design/theme.css` is generated from the tokens with `pnpm nx run design:generate` and committed; a test fails if it is stale. `apps/web` imports it, so components only use Tailwind classes such as `bg-surface`.
- Settings live in `localStorage` and show as attributes of `<html>`: `data-theme`, `data-light`, `data-dark`, `data-contrast`, `data-text`, `data-motion`. A default has no attribute.
- Rules of the two schemes sit in the ordered cascade layers `ga-light` and `ga-dark`, so a dark rule beats a light one whatever its specificity.
- Custom palettes cannot be in a static file: `customPaletteCss` builds their stylesheet, stored under `CUSTOM_PALETTE_CSS_KEY` and added to the head in the element `CUSTOM_PALETTE_STYLE_ID`.
- With no `data-theme`, CSS follows the device through `prefers-color-scheme`, without any script.
- The server never knows the settings, so a short script from `appearanceScript()` runs in the head and sets the attributes and adds the stored stylesheet before the first paint. A test checks that it agrees with `parseAppearance`.
- These attributes work on any element, which is how the settings page draws its miniatures and preview.

**Native.** The native apps get colors from `resolveColors(appearance, device)` in hex. They will store the same format in `Storage`, scale text by `TEXT_SCALE`, and resolve `system` with `resolveColorScheme` and `resolveReducedMotion`. Today they use the default appearance and follow the device's color scheme.

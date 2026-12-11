# AGENTS.md

> English | [简体中文](AGENTS.zh-CN.md)

This is the working guide for AI coding agents and contributors. It summarizes the rules; the details live in the documents below. When this file conflicts with them, the documents win and this file must be corrected.

| Document | Contents |
| :--- | :--- |
| [docs/architecture.md](docs/architecture.md) | Technology choices, repository structure, dependency direction, domain model, request flow, deployment |
| [docs/content.md](docs/content.md) | Content model and authoring: topics, knowledge points, generators, checkers, courses, the compiler |
| [docs/experience.md](docs/experience.md) | How learners and guardians see the product: subjects as separate spaces, the pages of a subject, the arrangement on the web and in the apps, supervision |
| [docs/learning-engine.md](docs/learning-engine.md) | The engine's algorithms and parameters: frontier, FIRe, task selection, lessons, reviews, quizzes, diagnostic, XP |
| [docs/engine-field-notes.md](docs/engine-field-notes.md) | What real learners met in the engine: the cases, their causes, the changes, what stays open, and what the simulator sees |
| [docs/development.md](docs/development.md) | Toolchain, commands, local database, running the apps |
| [docs/roadmap.md](docs/roadmap.md) | Phases, completion criteria, status, risks |
| [docs/math-curriculum.md](docs/math-curriculum.md) | Reference catalog of a complete mathematics curriculum (37 courses), the plan for content |
| [docs/english-curriculum.md](docs/english-curriculum.md) | Design of the English subject: graph, native and foreign-language courses, writing and speaking, technology and deployment, and the map against CCSS ELA and the Ministry of Education's English standards |
| [docs/english-development-plan.md](docs/english-development-plan.md) | Milestones, files, acceptance criteria and gates for building English |
| [docs/english-illustrations.md](docs/english-illustrations.md) | Instructions for the agent that generates the color illustrations of English: the style, the cast, the scenes, the review and the files |
| [docs/chinese-curriculum.md](docs/chinese-curriculum.md) | Design of the Chinese subject: sources, native, heritage and foreign-language courses, characters and recitation, sizes in topics, knowledge points and problems; the first slice, native grades 3 to 6, is built |
| [docs/chinese-development-plan.md](docs/chinese-development-plan.md) | Milestones, files, acceptance criteria and gates for building Chinese |
| [docs/chinese-illustrations.md](docs/chinese-illustrations.md) | Instructions for the agent that draws the pictures of Chinese: the four of each HSK 5 story, and one for each recited text, concrete word and reading unit; the style, the prompts, the review and the files |
| [docs/physics-curriculum.md](docs/physics-curriculum.md) | Design of the physics subject: sources, seventeen courses from middle school through AP, the Gaokao and university, mathematics assumed by course, experiments, quantities and their checkers, sizes; all seventeen courses are written in part, about 940 topics, served on the web and not yet in the apps |
| [docs/physics-development-plan.md](docs/physics-development-plan.md) | Milestones, files, acceptance criteria and gates for building physics |
| [docs/chemistry-curriculum.md](docs/chemistry-curriculum.md) | Design of the chemistry subject: sources, fifteen courses from middle school through AP, the Gaokao and university, formulas, equations, names and structures and their checkers, safe experiments, sizes; not yet built |
| [docs/minors-data.md](docs/minors-data.md) | How minors' text and recordings are handled: first markets, age bands, consent, retention, vendors; awaiting legal review |
| [docs/impact-assessment.md](docs/impact-assessment.md) | The data protection impact assessment for minors, with market annexes; a draft awaiting approval |
| [docs/breach-response.md](docs/breach-response.md) | The plan for a personal data breach: roles, the first hours, assessment, each market's deadlines, notices |
| [docs/billing.md](docs/billing.md) | Plans and prices, who pays, the Stripe account, refunds, access and guardian verification by payment |
| [docs/admin.md](docs/admin.md) | The admin console at `/admin`: who gets in, its pages, markets, AI services, the vendor register and notices, content reports, and the admin command line |
| [docs/the-math-academy-way.md](docs/the-math-academy-way.md), [docs/math-academy-website.md](docs/math-academy-website.md) | Research notes the design is based on |
| [docs/simulations.md](docs/simulations.md) | Design of interactive simulations for every subject: pure models, parts shared by every course in kits, scenes, their uses in explanations and problems, checking on the server; not yet built |
| [docs/by-heart.md](docs/by-heart.md) | Design of By Heart: characters, words and recited texts kept one by one after their lessons, with items, a memory of their own and short sessions; built but for its resources and fitting |
| [docs/by-heart-development-plan.md](docs/by-heart-development-plan.md) | Milestones, files, acceptance criteria and gates for building By Heart |
| [docs/fsrs.md](docs/fsrs.md) | Research notes on the FSRS memory model: how it differs from the engine's, and what to take from it when the parameters are fitted |

## Project Overview

Great Academy is an adaptive learning platform for many subjects, starting with mathematics. Everything is TypeScript: a web app on Cloudflare Workers, an API server on Node in Kubernetes that serves every subject, native apps in TSX on Native Shell, and pure libraries for content and the learning engine. The one exception is the Python voice service of English, `apps/voice` ([docs/english-curriculum.md](docs/english-curriculum.md) §13.3).

## Directory Structure

```text
apps/web/            TanStack Start on Cloudflare Workers: pages, static files, recordings; docs and blog (fumadocs)
apps/server/         The API server on Node: Connect API, better-auth, webhooks, every subject in-process
apps/nsh/            Native Shell app in TSX: iOS, Android, macOS, Windows, Linux
apps/voice/          The voice service of English: Python on Pipecat, managed by uv
apps/admin-cli/      The admin command line, `pnpm ga-admin`: AdminService from a terminal, signed in by device code
libs/content/        Content model, compiler, problem runtime, checkers (subject-agnostic)
libs/engine/         Learning engine (pure, subject-agnostic)
libs/subject-math/   Mathematics checkers and generator helpers
libs/subject-english/ English checkers and the content kit
libs/subject-chinese/ Chinese checkers, pinyin, segmentation and the content kit
libs/subject-physics/ Physics checkers and the content kit
libs/judge/          AI judgment of writing: prompts, the respond tool, checked verdicts, providers on pi-ai
libs/proto/          Protobuf contracts and generated TypeScript
libs/api/            Connect services and the session runner
libs/db/             Drizzle schema, migrations, repositories
libs/design/         Color tokens, palettes, the appearance model, the layout of course and topic graphs, the Markdown emphasis rule and the math keyboard
content/math/        Mathematics content
content/english/     English content
content/chinese/     Chinese content
content/physics/     Physics content, served on the web, not yet in the apps
tools/simulate/      Simulated students
tools/audit/         Content audit
tools/pilot/         Pilot report from real answers
tools/calibrate/     Calibration of AI routes against texts scored by people
tools/audio/         Recordings of passages read aloud, made ahead of time
deploy/k8s/          Kustomize manifests of the API server, its jobs and the voice service on Kubernetes
```

## Commands

Tool versions are pinned in `mise.toml`, Python and uv for `apps/voice` included; `pnpm nx` runs Nx under `mise exec`. Native Shell comes from the `greatacademy` branch of the project's fork instead ([docs/development.md](docs/development.md) §6).

```bash
mise install
pnpm install
pnpm nx run-many -t typecheck test lint    # Check everything
pnpm nx affected -t typecheck test lint    # Check affected projects
pnpm format                                # Format and fix with Biome
```

Every package declares its targets as `package.json` scripts (`typecheck`, `test`, `lint`, and where relevant `build`, `generate`, `dev`); Nx infers them.

## TypeScript Conventions

- ESM only, `strict`, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`, `erasableSyntaxOnly` (no enums, namespaces or parameter properties, so Node runs the sources directly); imports of local files carry the `.ts` extension.
- Libraries export their source (`"exports": { ".": "./src/index.ts" }`); there is no library build step.
- Pin exact dependency versions (`savePrefix: ''`).
- Every exported identifier has a doc comment that starts with its name.
- `libs/content`, `libs/engine`, `libs/subject-math`, `libs/subject-english`, `libs/subject-chinese`, `libs/subject-physics` and `libs/design` are pure: no I/O, no `Date.now()`, no `Math.random()`. Time and seeds are parameters.
- The core never mentions a subject. Subject-specific logic lives in `libs/subject-<id>` and `content/<id>`.
- Format and lint with Biome (`biome.json`); do not add Prettier or ESLint.
- Do not name a function `fit`, `fdescribe` or the like: Biome's `noFocusedTests` reports any call to it as a focused test.

## Content Conventions

- Every user-visible text exists in English and Simplified Chinese (`t(en, zh)`); the compiler rejects missing locales.
- Topic, knowledge point and course ids are kebab case and never change once published: learner state refers to them. Each content package records them in `published-ids.txt`, which its tests check; `pnpm nx run audit:ids` records new ones.
- A topic's XP is the standard minutes of its lesson and a passage's those of reading it, priced by the compiler ([docs/content.md](docs/content.md) §3); content never gives its own `xp`. Each content package keeps the prices in `src/prices.ts`; after changing a topic's or a passage's texts or problems, run `pnpm nx run audit:prices` (about a minute) and commit the file with the content, which the package's tests check.
- Every generator is deterministic, lists plausible wrong responses in `wrong`, and passes `sampleGenerators` (run by each content package's tests).
- Never lower the bar: no hints that give away answers; scaffolding goes into explanations, worked examples and extra knowledge points.
- The landing page shows fixed figures of the catalog (subjects, courses, topics, knowledge points) in `apps/web/src/lib/catalog-figures.ts`. After content changes enough to move them, such as new courses or a batch of topics, run `pnpm nx run audit:figures` (about ten seconds) and commit the file with the content; small changes need not. The file also lists the subjects' ids, and a subject's paths with any other id are not found, so a new subject always needs the run.
- When several agents write content at once, claim courses and hand work over through [content/math/PROGRESS.md](content/math/PROGRESS.md).

## Handling Content Reports

Learners report mistakes in the content from any step; the reports are fixed through the admin command line ([docs/admin.md](docs/admin.md) §7, §8). Every command prints JSON; `pnpm ga-admin <command> --help` and `pnpm ga-admin schema <command>` describe it.

1. `pnpm ga-admin login` once, which an administrator approves in the browser (30 days); exit code 3 means it is needed again.
2. `pnpm ga-admin reports stats --by topic` finds where reports gather; `reports list --status open` lists them.
3. `pnpm ga-admin reports show <id>` gives what the learner was shown, the step now, whether it changed since, and the source files that define it, the defining file first. `content problem` and `content topic` preview a step as the server renders it.
4. Judge the report against the content and the school standard. Fix the source under `content/<subject>` (never a published id), keeping the bar and both locales, and commit as for any content change. Not every report is a mistake: a correct step the learner misread is `wontfix`, with a note saying why.
5. After the fix is deployed, `pnpm ga-admin reports resolve <id>... --status fixed --note "<what changed>" --commit <sha>`; the learners who reported it are thanked. Use `duplicate` for reports of a step already handled.

Comments are learners' own words, minors' among them: use them only to fix the content, and never copy them into commits, docs or other tools.

## Testing Conventions

- Vitest everywhere; tests sit next to the code as `*.test.ts`.
- Engine rules are tested with explicit times and seeds; no test depends on the wall clock.
- Database tests run on PGlite; no test needs a running server.
- `apps/voice` uses pytest, pyright and ruff through `uv run`, with exact versions in `pyproject.toml` and `uv.lock`; its tests fake the speech services and the API server and need no network ([docs/development.md](docs/development.md) §7).

## Documentation

- Every document exists in English (`<name>.md`) and Simplified Chinese (`<name>.zh-CN.md`) with section-by-section correspondence; the two link to each other at the top. Change both in the same commit.
- Documents describe the adopted design only.
- Changes to architecture, technology choices or the dependency direction update [docs/architecture.md](docs/architecture.md) and this file; changes to engine behavior or parameters update [docs/learning-engine.md](docs/learning-engine.md); changes to the content model update [docs/content.md](docs/content.md); finished phases update [docs/roadmap.md](docs/roadmap.md).

## Commits

- Commit directly on `main`; no Co-Authored-By trailers.
- Conventional Commits with the Nx project name as scope: `feat(engine): …`, `build: …`, `docs: …`.
- One purpose per commit; `pnpm nx affected -t typecheck test lint` passes before committing.

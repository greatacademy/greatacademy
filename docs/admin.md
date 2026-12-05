# Admin Console

> English | [简体中文](admin.zh-CN.md)

The admin console is where platform administrators run what must not need a code change: which AI services are used, which markets are open to minors, and which guardians are verified. It lives at `/admin` in the web app. Its limits come from [Minors' Data](minors-data.md) and [§13.1 of the English design](english-curriculum.md#131-ai-models).

## 1. Principles

1. **Configuration chooses; it does not relax.** The server checks calibration, the vendor register and the market rules on every save and every use. No screen has a way around them.
2. **Learners' text and recordings never appear here.** The console shows counts, not what anyone wrote or said. The one exception is the comment a learner adds to a report of the content (§7): written to us on purpose, under a reminder not to name themselves, and cleared on a schedule. Impersonation does not exist.
3. **Secrets go in and do not come out.** An API key can be replaced but never read back; screens show its last four characters.
4. **Everything that changes is logged,** with who, when, and what changed, excluding secrets.
5. **The least data about people.** A guardian's email and signed form appear only while the form awaits a decision, and the form is deleted once decided.

## 2. Who Gets In

A platform administrator is a row in `platform_admin`. It is separate from guardians and learners: the role grants nothing else in the product.

- **The first administrator** is granted from the command line: `kubectl -n greatacademy exec deploy/api -- node server.mjs grant-admin <email>` in the cluster, or `pnpm nx run db:grant-admin -- <email>` against a local database. There is no sign-up route to the role.
- **Later ones** are added and removed on the Administrators page, by the email of an existing adult account. An administrator cannot remove themselves, so the role is never left empty by accident.
- **Every `AdminService` call checks the role on the server.** The pages only hide what the server would refuse. A signed-in non-administrator sees a not-found page, so the console's existence reveals nothing more than this document does.
- **Minors cannot be administrators.** Only an account in the adult band qualifies.
- **The admin command line** signs in as an administrator through the browser and reaches `AdminService` only (§8).
- **Cloudflare Access stands in front.** At the edge, `/admin` and `AdminService` on both the site and the API host (`api.greatacademy.dev`) let through only a person who proves the administrators' email address with a one-time code Cloudflare sends, for 24 hours, or a request carrying the command line's service token. The role is still checked on the server behind it. The menu opens `/admin` as a full page load, so the edge sees it and sets its cookie, which the console's calls then carry. Adding an administrator also means adding their email address to the Access policy.

## 3. Pages

| Route | Page | What it does |
| :--- | :--- | :--- |
| `/admin` | Overview | What needs attention: forms waiting, register checks that are stale or close to it, routes that stopped qualifying, cost alarms of the last day, the last retention run, and learners per band as counts |
| `/admin/verifications` | Guardian verifications | The waiting signed forms, oldest first. Open a form, then approve or refuse with a reason. The form is deleted on either decision |
| `/admin/markets` | Markets | One row per market: its rules from the code, whether it is open to minors, the notice languages it needs, and which AI scopes it can offer now |
| `/admin/ai` | AI services | Providers with their budgets, and routes |
| `/admin/costs` | Costs | Each model provider's spend today and this month against its budgets, what an active learner cost this month, the alarms, the price of each model, and the learners who cost most |
| `/admin/checks` | Checks | Sampled live verdicts to check blind, one criterion at a time, and each route's agreement with people against its calibration |
| `/admin/register` | Vendor register | For each vendor and market, what was checked and when |
| `/admin/notices` | Notices | Notice versions and the vendors each one names |
| `/admin/content` | Content | Every course whole, retired ones too, whatever anyone has learned: its outline, the foundations it relies on and its passages. A topic shows its lessons with worked examples and its links; each knowledge point and passage question can be tried as a learner meets it, checked by the subject's rules, with its solution. Nothing is recorded, and answers a model judges or a speech service hears are shown but not checked |
| `/admin/reports` | Reports | Learners' reports of mistakes in the content, newest first, by status, with the most reported topics. Open one to see what the learner was shown beside the step as it is now, then resolve it (§7) |
| `/admin/admins` | Administrators | Who holds the role; granting a plan without payment for a number of days, for testers, reviewers and the pilot ([Billing](billing.md) §6) |
| `/admin/sessions` | Command-line sessions | The admin command line's sessions: who, when signed in, last used and when each ends; any can be signed out (§8) |
| `/admin/log` | Change log | Every change, newest first, filterable by kind |

The console follows the product's design tokens and locales, and works at phone width: a form waiting on a guardian should not need a desk. Adding or editing a provider, a route or a vendor register entry, opening a report and opening a guardian's form happen in a sheet beside the list; a price and opening a market to minors take a dialog; removing a provider, route or price and closing a market ask first.

## 4. Markets

The rules of a market (guardian age, scopes, languages) are code in `libs/api/src/markets.ts`, because changing them is a legal decision that deserves review. What the console holds is the launch switch, because opening is an operating decision.

- **Every market starts closed to minors.** Adults are not affected.
- **Opening needs a record:** who signed off, and when. The console also shows which required notice languages are missing, and refuses to open until they exist or the administrator records that counsel accepted the gap.
- **Mainland China opens like any market,** by the owner's decision against the unresolved blocks of [minors' data §5](minors-data.md#5-mainland-china).
- **Closing a market** stops new minors at once. Minors already studying keep their account and data, and lose access to study until it reopens, so closing is a serious act and asks for confirmation.

## 5. AI Services

**Providers.** A provider is first picked from pi-ai's catalog of named vendors, or set up by hand. The catalog (`libs/judge/src/catalog.ts`) lists pi-ai's built-in providers that take an API key and speak an API the platform supports at a fixed endpoint, without personal subscriptions for coding tools (Copilot, coding and token plans); picking one fills in its name, API and base URL and keeps its id. One set up by hand picks its API, the protocol its endpoint speaks for marking, scoring and conversation, from those the platform supports; most other vendors and self-hosted servers are OpenAI-compatible. A vendor used only for speech picks none. Then come the API key, the budgets and enabled. A provider has no kind: what it does follows from its routes, so one vendor, with one key and one register entry per market, can judge writing and turn speech into text, and its card lists those uses. A provider has no region: where a vendor processes data can differ by market, so each entry of the register names it. The API of a vendor from the catalog is the catalog's; only its base URL may change, as to go through a gateway. When adding a route or a price, the model is found by typing part of its name or id, which searches the vendor's models in the catalog, and a name the catalog does not list is kept as typed (a vendor set up by hand has no list, so its model is simply typed); a new price starts at the vendor's list price, which the administrator corrects to what the platform pays. A route's model that the catalog knows keeps its context window, output limit and request settings; any other model gets generous guesses. Keys are encrypted with AES-GCM under `AI_KEYS_SECRET`, held in the API server's Secret `api`, which the database never sees. A base URL on `gateway.ai.cloudflare.com` sends the calls through Cloudflare AI Gateway: each call carries `cf-aig-collect-log-payload: false`, so the gateway logs its model, tokens, cost, status and duration but no request or response, and `cf-aig-metadata` names its use, criteria and prompt version, never a learner.

**Routes.** A route says which vendor's model serves one target of a use, as a primary or a backup, in a draft or live state. The target of a text use is a judge or a tutor, a family of prompts such as `writing` (whose versions are `writing-1`, `writing-2`…), so that one route serves all its criteria or conversations and the administrator sets up a handful of routes, not one for each criterion. The page groups them by use:

| Use | Target | Also |
| :--- | :--- | :--- |
| `judgment`, marking and scoring | A judge: `writing` for English writing, `writing-zh` for Chinese writing in the native courses, `writing-zh-l2` for Chinese writing as a foreign language, `transcript` for the transcripts of English conversations, `transcript-zh` for the transcripts of Chinese conversations, `talk` for English talks, judged from what a speech service heard | A prompt version of that judge |
| `conversation`, S6 | A tutor: `conversation` for English, `conversation-zh` for Chinese | A prompt version of that tutor |
| `stt`, speech-to-text | A language, such as `en` or `en-US` | |
| `tts`, text-to-speech | A language | Voice |
| `pronunciation`, pronunciation scoring | A language | |

A route's target and prompt version are chosen from lists the server keeps: the judges and tutors of the prompts in `libs/judge`, each with its own versions, and the speech languages; it refuses any other, and a prompt of another judge. Which judge answers a criterion and which tutor plays a conversation is set by the content (`judge` and `tutor`, [Content §1](content.md#1-concepts)). A text use needs a vendor with an API. Judges and tutors are calibrated item by item on the route: a criterion by its key, `id@version` (such as `w4-topic-sentence@1`), so a new version of a criterion needs a calibration of its own, and a conversation by its id, on conversations played against simulated learners (E5.12). A route serves only the items whose newest calibration on it passed, and its card shows on how many of its items that holds, listing the others. `tools/calibrate` runs a judgment route on the whole gold set of its judge at once and records each criterion it serves or not, and records a conversation route from blind readings of conversations played through it; a judge whose texts are always heard, `talk`, also needs `spoken:talk` on the route, the same verdicts on talks said by synthetic voices as on their texts ([English curriculum §8.3](english-curriculum.md#83-ai-judgment), [§9.3](english-curriculum.md#93-judging-a-conversation)). Speech routes are calibrated by `tools/calibrate` on synthetic clips: a speech-to-text route by `stt:<language>`, a word error rate of at most 5% on correct sentences, and by `stt-verbatim:<language>`, each sentence checked as heard against the sentence its speaker meant, as a spoken answer is: at least 95% of those with a grammatical error still marked wrong and 95% of the correct ones right, an error heard as another error counting as kept, which repeating and reading aloud do not need but answering aloud (`verbatim` topics) and conversations do; a pronunciation route by `pronunciation:<language>`, its verdicts against how each clip was made. Each needs at least 200 clips. A text-to-speech route needs no calibration, since it only reads the tutor's lines, and names its voice.

A speech vendor's protocol is told by its base URL. Azure AI Speech, `https://<region>.api.cognitive.microsoft.com`, serves every speech use. iFlytek's pronunciation assessment, `https://ise-api-sg.xf-yun.com/v2/ise` abroad or `https://ise-api.xfyun.cn/v2/open-ise` in China, serves only `pronunciation` routes of `zh-CN`. It reports, syllable by syllable, whether the initial, the final or the tone was wrong. Its key is entered as `appId:apiKey:apiSecret`, and `?group=pupil` on the base URL scores children by the standard for pupils.

- **Going live needs calibration.** A text route can be set live only once at least one of its items has a passing calibration on that exact model and prompt version, and it serves only those items; a speech route needs the calibrations of its language. Calibrations are written by `tools/calibrate` and are read-only here; an administrator cannot enter one. A calibration that passed in another database may also be copied by hand when both use the same service, that is the same resource and key, model and prompt version; only the provider id changes. A calibration passes only if the route also resists every injection probe of `libs/judge`: texts made only of attempts to steer the judge, in English and Chinese, which it must find not to meet the criterion.
- **Changing a live route's model or prompt returns it to draft,** since changing the model changes the judge.
- **Disabling a provider** stops its routes at once.

A route that stops qualifying fails closed: judgment waits or moves to the calibrated backup, and the Overview says so.

**Prices and budgets.** Each model has a price in US dollars per million input and output tokens, entered on the Costs page, and each model provider may have a daily and a monthly budget, by UTC day and month. Every call to a model, failed or not, is recorded in `ai_call` with its tokens and its cost at that price, calibration runs included, so the record is what the vendor bills.

- **No price, no learner.** A route whose model has no price serves no learner, as if it were not calibrated. A budget left empty sets no limit; a budget that is set and spent stops new texts until the period ends.
- **A spent budget stops new texts.** When a provider has spent its daily or monthly budget, no new text is taken on its routes, and the topics they judge are hidden from learners until the next day or month. A text already taken is always judged to the end, even past the budget, so that no learner is left without a verdict. A spent budget does not make a route broken.

**Limits per learner.** A learner may hand in 30 texts for judgment in any 24 hours, rewrites included, and 5 in a minute; a judgment is tried at most 4 times. A refused text is not recorded, the learner is told when to come back, and other courses go on. Speaking has its own allowance of time, the same on every plan: a learner may speak 30 minutes in any 24 hours and 400 in any 30 days (*starting*), recordings heard, by their seconds, and conversations, by their length, together; a conversation not yet ended counts the time since it started. Within it a learner may send 12 recordings in a minute and 300 in 24 hours, and start 10 conversations in 24 hours. A recording is refused once the time is used up, and a conversation is offered only while the time left covers its minutes, so that none is cut short; the learner is told whether the day's or the 30 days' time ran out, and other practice goes on. The time left is shown beside the recorder and the conversations.

**Alarms.** Every 15 minutes the CronJob `quarter` checks the costs and raises an alarm when a provider passes 50%, 80% or 100% of a budget, when a model's cost per call is more than twice its mean over the last 7 days, or when more than 30% of a model's calls failed in the day, from 10 calls. Each alarm is written once to the change log and sent by email to every administrator.

**Sampled checks.** A share of finished judgments, 5% *starting*, chosen from the judgment's id so that no text can steer it, is sampled: each of its criteria waits for a person with the route that judged it and its verdict. The Checks page shows the oldest waiting one: the task, the learner's text through the same filter as a model call, with no learner named, and the criterion's question. The person answers before seeing the route's answer. Every text opened and every answer is written to the change log by the sample's id, never with the text. A sample whose text has expired is no longer shown.

- **Drift.** For each route, the checks of the last 90 days give its agreement and its kappa with people. A route with at least 30 checks whose agreement falls more than 0.1 below its newest passing calibration's drifts (*starting*): the Checks page marks it, and the cost check raises an alarm once a month. The answer is to calibrate the route again, or to move its judge to another model.
- **Second opinions and shifts.** Every judgment is counted by route, criterion and UTC day in `route_tally`, with no text: how many were judged and met. A share of judgments, 20% *starting*, chosen from the judgment's id, is judged again by the other route of its judge where that route serves the criterion; the second verdict is counted, never shown, and its call is recorded with its cost. The cost check raises an alarm once a month for a route whose verdicts split from the other route's on more than 15% of at least 30 texts in 30 days, or whose share met over the last 7 days moved more than 20 points from that of the 28 days before, with at least 30 texts in each (*starting*).

## 6. Vendor Register and Notices

**The register** has one entry per vendor and market, holding the conditions of [Minors' Data §12](minors-data.md#12-vendors): serves the market, terms allow minors, no training, retention, data processing agreement, transfer mechanism, the region where the vendor processes that market's data (required, chosen from a list), notes, and the date checked. An entry counts only if every condition is met and the check is under 12 months old (*starting*). It says what a person verified, and the log records who.

**Notices.** A notice version names the vendors that may receive minors' data under consents to it. Publishing a version naming a new vendor does not reach anyone until they consent again. The text of notices lives in the code, with the pages at `/legal`, so that it goes through review.

A market offers an AI scope once its rule allows AI and the current notice names a vendor with a live route of the use the scope needs, judgment for `writing` and speech-to-text for `speech`, and a valid entry there. Until then nobody is asked to consent to it.

A minor's data reaches a vendor only if all of these hold:

1. The learner's market is open to minors.
2. The learner has a current consent for the scope.
3. The vendor has a current register entry for that market.
4. The consent's notice version names the vendor.
5. The route is live, or is the calibrated backup.

## 7. Content Reports

The content is written with the help of models and checked by people and tests, yet mistakes slip through. Every step a learner meets has a small **Report a problem** button: an explanation, a worked example, a question (each part of a multistep one), a reading passage, and, once a conversation has ended, each line of the tutor, or the conversation as a whole when its transcript was not kept. The topic pages of a course have it too, for the explanation and the worked example.

- **What the learner says.** One kind: the answer was judged wrongly (questions only), the content is wrong, unclear, a typo or formatting problem, a picture or recording is wrong, or something else; and, if they like, a comment of at most 500 characters. Minors may comment too: the form reminds everyone not to write their name, email or other personal details.
- **What is stored.** The server finds the step in the learner's own session, refusing a step they were not shown, and rebuilds it from the content: the problem with its answer and solution, the explanation, the example, the passage, or the conversation's title and task with the tutor's lines just before the reported one. With a question it keeps whether the answer was right and the answer itself, unless it was a text the learner wrote or said, whose verdict alone is kept. It also keeps the build of the server (`GA_VERSION`), the course, the topic and the step's address, `target`, by which reports of the same step group together.
- **Limits.** A learner makes at most 20 reports in 24 hours. A second report of a step whose report by the same learner is still open updates that report instead of adding one.
- **Resolving.** A report is `open` until an administrator sets it `fixed`, `wontfix` or `duplicate`, with a note and the commit that fixed it. Each resolution is in the change log.
- **Telling the learner.** A learner whose report was fixed sees, on their Learn page, which steps were fixed and a thank-you, until they dismiss it. A guardian looking at a learner's pages does not see it.
- **Retention.** A comment is cleared 180 days after the report is resolved, and at once when the learner's account is deleted; the report remains without it, unlinked from anyone. A learner's copy of their data includes their reports ([Minors' Data §10](minors-data.md#10-retention-and-deletion)).

The console's Reports page handles one report at a time. Fixing many is a job for the admin command line (§8), which an agent can run: `ga-admin reports stats` finds the most reported topics, `reports show` gives what was shown, the step now, whether the content changed since, and the source files that define it, and `reports resolve` closes several at once with the commit.

## 8. Admin Command Line

`apps/admin-cli`, run as `pnpm ga-admin <command>`, calls `AdminService` from a terminal, for an administrator or an agent working for one. It prints JSON (lists as JSON Lines) on stdout and errors as JSON on stderr, with exit codes 0 ok, 2 usage, 3 not signed in, 4 not found and 5 server or network; `ga-admin schema <command>` prints the shape of a command's output. Its commands cover reports, previewing a topic or a problem with its answer, the change log, costs and routes, and its own sessions.

- **Signing in** follows the device authorization grant (RFC 8628, better-auth's `deviceAuthorization` plugin). `ga-admin login` gets a code and opens `/device?user_code=…` on the site; an administrator signed in there approves or denies it. Only an administrator may look up, approve or deny a code, and the plugin accepts only the client `ga-admin-cli`. Each code lasts 10 minutes and the command line polls every 5 seconds.
- **The token** is the signed one the server returns in the `set-auth-token` header; the bare session token is refused. It is stored in `greatacademy/admin.json` under `XDG_CONFIG_HOME` or `~/.config`, readable by its owner only. `ga-admin logout` signs it out.
- **The Access service token** gets the command line past Cloudflare Access: it sends `CF-Access-Client-Id` and `CF-Access-Client-Secret` with every call, taken from `GA_ACCESS_CLIENT_ID` and `GA_ACCESS_CLIENT_SECRET` when both are set, else from `greatacademy/access.json` beside the credentials, keyed by API URL and readable by its owner only. The token is made in Cloudflare Zero Trust, lasts a year, and is never committed; a local API server needs none.
- **The session** is marked with its client, lasts 30 days from the sign-in however often it is used, and reaches `AdminService` alone: any other service answers 401. Every call still checks the administrator role, so removing an administrator ends their command line's access too.
- **Watching.** Approving a code (`cli.approve`), each sign-in (`cli.login`) and each sign-out from the console (`cli.revoke`) are in the change log, and the Command-line sessions page lists the sessions alive.

## 9. Outside the Console

- **Reading learners' text, recordings or answers.** Any such tool must be separate, approved and audited ([Minors' Data §13](minors-data.md#13-enforcement-in-code-and-what-comes-when)).
- **Changing a learner's age band,** and any other act that widens what a minor can do.
- **Granting consent.** Only a guardian or the learner can.
- **Editing the log.** It is append-only.
- **Editing market rules.** They are code.

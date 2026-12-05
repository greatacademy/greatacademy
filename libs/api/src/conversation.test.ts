import { generateKeyPairSync, verify } from "node:crypto";

import { Code, ConnectError, createClient, createRouterTransport, type Interceptor } from "@connectrpc/connect";
import { createModels, fauxAssistantMessage, fauxProvider, fauxText, fauxToolCall, type JsonObject } from "@earendil-works/pi-ai";
import { compileSubject, type SubjectDef, same, t } from "@ga/content";
import {
  createProvider,
  type Db,
  endConversation,
  getConversation,
  learnerFor,
  recordCalibration,
  schema,
  setMarketLaunch,
  setPrice,
  setRoute,
} from "@ga/db";
import { createTestDb, createUser } from "@ga/db/testing";
import { ConversationService } from "@ga/proto/conversation/v1/conversation_pb";
import { LearningService } from "@ga/proto/learning/v1/learning_pb";
import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { dbKey, userIdKey } from "./context.ts";
import { type ConversationDeps, conversationService, DAILY_CONVERSATIONS, handleVoice, MAX_TURNS, signTicket } from "./conversation.ts";
import { judgeEndedConversation } from "./conversation-judging.ts";
import { learningService } from "./learning.ts";
import { localGateway, Registry } from "./registry.ts";
import { encryptSecret } from "./secrets.ts";
import { appendTo } from "./sessions.ts";
import { DAILY_SPEECH_MINUTES, MONTHLY_SPEECH_MINUTES } from "./speaking-time.ts";

const SECRET = "test-secret-for-keys-0123456789";
const CREDENTIAL = "voice-credential";
const keys = generateKeyPairSync("ed25519");
const PRIVATE = keys.privateKey.export({ type: "pkcs8", format: "der" }).toString("base64url");

const def: SubjectDef = {
  id: "talk",
  title: t("Talk", "对话"),
  mark: "T",
  hue: 10,
  checkers: [],
  topics: [
    {
      id: "basics",
      title: t("Basics", "基础"),
      summary: t("Basics", "基础"),
      prerequisites: [],
      encompasses: [],
      xp: 10,
      knowledgePoints: [
        {
          id: "kp",
          title: t("Step", "步骤"),
          explanation: t("Explain", "讲解"),
          generate: () => ({
            prompt: same("1?"),
            answer: { checker: "text", expected: ["1"], input: { kind: "text" } },
            solution: same("1"),
            canonical: "1",
            wrong: ["2"],
          }),
        },
      ],
    },
  ],
  conversations: [
    {
      id: "at-the-desk",
      title: t("At the desk", "在服务台"),
      task: t("Ask for a book.", "借一本书。"),
      scenario: "You are a librarian.",
      opening: "Hello! How can I help?",
      spoken: "en-US",
      tutor: "conversation",
      minutes: 3,
      goals: ["Ask for a book.", "Find out when it is due."],
      language: ["due"],
      criteria: [
        {
          id: "s6-goals",
          version: "1",
          question: "Did the learner reach every goal of the task?",
          quoteWhenMet: false,
          judge: "transcript",
        },
        {
          id: "s6-unit-language",
          version: "1",
          question: "Did the learner use the unit's words or patterns where they fit?",
          quoteWhenMet: true,
          judge: "transcript",
        },
      ],
    },
  ],
  courses: [
    {
      id: "talk-course",
      title: t("Talk", "对话"),
      description: t("Talk", "对话"),
      units: [{ title: t("Unit", "单元"), modules: [{ title: t("Module", "模块"), topics: ["basics"] }], conversation: "at-the-desk" }],
      conversations: ["at-the-desk"],
    },
  ],
};
const registry = await Registry.open([localGateway(compileSubject(def))]);
const COURSE = "talk-course";

let db: Db & { close(): Promise<void> };
let now: number;
let faux: ReturnType<typeof fauxProvider>;
let deps: ConversationDeps;
/** work is the judgments of ended conversations, run after the result is answered. */
let work: Promise<void>[];
let client: ReturnType<typeof createClient<typeof ConversationService>>;
let learning: ReturnType<typeof createClient<typeof LearningService>>;

const reply = (text: string, end = false) => fauxAssistantMessage([fauxToolCall("reply", { text, end })], { stopReason: "toolUse" });

async function addRoute(calibrated = true): Promise<string> {
  const at = new Date(now);
  const providerId = await createProvider(db, {
    name: "Vendor",
    api: "openai-completions",
    keyCipher: await encryptSecret(SECRET, "test-key"),
    enabled: true,
    createdAt: at,
    updatedAt: at,
  });
  await setPrice(db, { providerId, model: "m1", inputPerMillion: 2, outputPerMillion: 8, updatedAt: at });
  if (calibrated)
    await recordCalibration(db, {
      criterion: "at-the-desk",
      providerId,
      model: "m1",
      promptVersion: "conversation-1",
      measured: 0.8,
      bar: 0.8,
      passed: true,
      at,
    });
  await setRoute(db, {
    use: "conversation",
    target: "conversation",
    position: "primary",
    providerId,
    model: "m1",
    promptVersion: "conversation-1",
    live: true,
    updatedAt: at,
  });
  return providerId;
}

const verdict = (id: string, met: boolean, quotation = "") =>
  fauxAssistantMessage(
    [
      fauxToolCall("respond", {
        criteria: [{ id, met, quotation, note: `A note on ${id}.` }],
        feedback: [{ point: `Work on ${id}.`, quotation: "" }],
      } as JsonObject),
    ],
    { stopReason: "toolUse" },
  );

/** addJudge sets a calibrated route of use judgment, on the transcript prompt, for each criterion of the conversation. */
async function addJudge(providerId: string): Promise<void> {
  const at = new Date(now);
  for (const criterion of ["s6-goals@1", "s6-unit-language@1"]) {
    await recordCalibration(db, {
      criterion,
      providerId,
      model: "m1",
      promptVersion: "transcript-1",
      measured: 0.8,
      bar: 0.8,
      passed: true,
      at,
    });
    await setRoute(db, {
      use: "judgment",
      target: "transcript",
      position: "primary",
      providerId,
      model: "m1",
      promptVersion: "transcript-1",
      live: true,
      updatedAt: at,
    });
  }
}

const voice = (path: string, method: string, body: unknown, credential = CREDENTIAL) =>
  handleVoice(
    new Request(`https://greatacademy.dev/voice/v1/${path}`, {
      method,
      headers: { authorization: `Bearer ${credential}`, "content-type": "application/json" },
      body: JSON.stringify(body),
    }),
    db,
    deps,
  );

beforeEach(async () => {
  db = await createTestDb();
  await createUser(db, "u1");
  now = Date.UTC(2026, 10, 10, 8);
  faux = fauxProvider();
  work = [];
  deps = {
    registry,
    now: () => now,
    background: (w) => work.push(w),
    voice: { url: "wss://voice.test/v1/conversation", privateKey: PRIVATE, credential: CREDENTIAL },
    judging: {
      aiKeysSecret: SECRET,
      connect: () => {
        const models = createModels();
        models.setProvider(faux.provider);
        return { models, model: faux.getModel(), gateway: false };
      },
    },
  };
  const auth: Interceptor = (next) => (req) => {
    req.contextValues.set(dbKey, db);
    req.contextValues.set(userIdKey, "u1");
    return next(req);
  };
  const transport = createRouterTransport(
    (router) => {
      router.service(ConversationService, conversationService(deps));
      router.service(LearningService, learningService({ registry, now: () => now, seed: () => 1, voice: true }));
    },
    { router: { interceptors: [auth] } },
  );
  client = createClient(ConversationService, transport);
  learning = createClient(LearningService, transport);
  await learning.chooseCourse({ courseId: COURSE });
});

afterEach(async () => {
  await Promise.all(work);
  await db.close();
});

describe("conversations", () => {
  it("offers nothing without a calibrated route, and refuses to start", async () => {
    await addRoute(false);
    const list = await client.listConversations({ courseId: COURSE });
    expect(list.conversations.map((c) => [c.id, c.available])).toEqual([["at-the-desk", false]]);
    const e = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" }).catch((x: unknown) => x);
    expect(ConnectError.from(e).code).toBe(Code.FailedPrecondition);
  });

  it("offers nothing to a minor, who has no conversation consent", async () => {
    await addRoute();
    // A teen in a market open to minors studies, but is never offered the conversation consent.
    await setMarketLaunch(db, { country: "US", minorsOpen: true, updatedAt: new Date(now), updatedBy: "root" });
    await db.update(schema.learner).set({ band: "teen", country: "US" }).where(eq(schema.learner.userId, "u1"));
    const list = await client.listConversations({ courseId: COURSE });
    expect(list.conversations.every((c) => !c.available)).toBe(true);
  });

  it("signs a ticket the voice service can verify", async () => {
    await addRoute();
    const list = await client.listConversations({ courseId: COURSE });
    expect(list.conversations[0]?.available).toBe(true);
    const started = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    expect(started.url).toBe("wss://voice.test/v1/conversation");
    const [payload, signature] = started.ticket.split(".") as [string, string];
    expect(verify(null, Buffer.from(payload), keys.publicKey, Buffer.from(signature, "base64url"))).toBe(true);
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString());
    expect(claims).toMatchObject({ v: 1, course: COURSE, session: started.sessionId, level: {} });
    expect(claims.exp - claims.iat).toBe(60);
  });

  it("signs with a raw key as the voice service's devkeys print it", async () => {
    const raw = keys.privateKey.export({ type: "pkcs8", format: "der" }).subarray(-32).toString("base64url");
    const payload = { v: 1 as const, id: "t", learner: "l", course: "c", session: "s", level: {}, iat: 0, exp: 60 };
    const [body, signature] = (await signTicket(raw, payload)).split(".") as [string, string];
    expect(verify(null, Buffer.from(body), keys.publicKey, Buffer.from(signature, "base64url"))).toBe(true);
  });

  it("plays a conversation: opening, model turns, closing, and an idempotent result", async () => {
    await addRoute();
    const started = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    const learner = JSON.parse(Buffer.from(started.ticket.split(".")[0]!, "base64url").toString()).learner as string;
    const base = { session: started.sessionId, learner, course: COURSE };

    expect(await (await voice("turn", "POST", { ...base, lines: [] })).json()).toEqual({ text: "Hello! How can I help?", end: false });
    expect(faux.state.callCount).toBe(0);

    faux.setResponses([reply("Here is a book on volcanoes.")]);
    const lines = [
      { speaker: "tutor", text: "Hello! How can I help?" },
      { speaker: "learner", text: "A book about volcanoes, please." },
    ];
    expect(await (await voice("turn", "POST", { ...base, lines })).json()).toEqual({ text: "Here is a book on volcanoes.", end: false });

    // A turn the model fumbles is asked of it once more.
    faux.setResponses([fauxAssistantMessage([fauxText("Sure!")]), reply("Which one would you like?")]);
    expect(await (await voice("turn", "POST", { ...base, lines })).json()).toEqual({ text: "Which one would you like?", end: false });

    now += 4 * 60_000;
    faux.setResponses([reply("Good luck!")]);
    expect(await (await voice("turn", "POST", { ...base, lines })).json()).toEqual({ text: "Good luck!", end: true });
    const calls = await db.select().from(schema.aiCall);
    expect(calls.map((c) => [c.use, c.ok])).toEqual([
      ["conversation", true],
      ["conversation", false],
      ["conversation", true],
      ["conversation", true],
    ]);

    const result = { ...base, lines, reason: "tutor_ended", duration_secs: 250 };
    expect((await voice(`sessions/${started.sessionId}/result`, "PUT", result)).status).toBe(204);
    expect((await voice(`sessions/${started.sessionId}/result`, "PUT", { ...result, reason: "error" })).status).toBe(204);
    const got = await client.getConversation({ sessionId: started.sessionId });
    expect(got.session).toMatchObject({ status: "ended", reason: "tutor_ended", durationSecs: 250, learnerLines: 1 });
    expect(got.lines.map((l) => l.text)).toEqual(["Hello! How can I help?", "A book about volcanoes, please."]);
    expect((await voice("turn", "POST", { ...base, lines })).status).toBe(409);
  });

  it("judges an ended conversation once, from its transcript, and shows the share of criteria met", async () => {
    await addJudge(await addRoute());
    const started = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    const learner = JSON.parse(Buffer.from(started.ticket.split(".")[0]!, "base64url").toString()).learner as string;
    const lines = [
      { speaker: "tutor", text: "Hello! How can I help?" },
      { speaker: "learner", text: "I want a book about volcanoes. When is it due?" },
    ];
    faux.setResponses([verdict("s6-goals", true), verdict("s6-unit-language", true, "When is it due?")]);
    const result = { session: started.sessionId, learner, course: COURSE, lines, reason: "tutor_ended", duration_secs: 120 };
    await voice(`sessions/${started.sessionId}/result`, "PUT", result);
    await voice(`sessions/${started.sessionId}/result`, "PUT", result);
    await Promise.all(work);
    expect(work).toHaveLength(1);
    const got = await client.getConversation({ sessionId: started.sessionId });
    expect(got.session).toMatchObject({ judgment: "judged", score: 1 });
    expect(got.session!.criteria.map((c) => [c.id, c.met, c.quotation])).toEqual([
      ["s6-goals", true, ""],
      ["s6-unit-language", true, "When is it due?"],
    ]);
    expect(got.session!.feedback).toEqual(["Work on s6-goals.", "Work on s6-unit-language."]);
    const calls = await db.select().from(schema.aiCall);
    expect(calls.filter((c) => c.use === "judgment").map((c) => c.ok)).toEqual([true, true]);
    const tallies = await db.select().from(schema.routeTally);
    expect(tallies.map((r) => [r.criterion, r.judged, r.met]).sort()).toEqual([
      ["s6-goals@1", 1, 1],
      ["s6-unit-language@1", 1, 1],
    ]);
  });

  it("keeps no notes or quotations where the transcript is not kept, and records a judgment that could not be made", async () => {
    await addJudge(await addRoute());
    const play = async (lines: { speaker: string; text: string }[]) => {
      const started = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
      const learner = JSON.parse(Buffer.from(started.ticket.split(".")[0]!, "base64url").toString()).learner as string;
      const result = { session: started.sessionId, learner, course: COURSE, lines, reason: "learner_ended", duration_secs: 30 };
      await voice(`sessions/${started.sessionId}/result`, "PUT", result);
      await Promise.all(work.splice(0));
      return started.sessionId;
    };
    const said = [{ speaker: "learner" as const, text: "Book. Due?" }];

    // A child's transcript is judged from memory, as the result path does, and only what was met is kept.
    const started = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    const ended = { reason: "learner_ended", durationSecs: 30, learnerLines: 1, lines: null, at: new Date(now) };
    await endConversation(db, started.sessionId, ended);
    const row = (await getConversation(db, started.sessionId))!;
    const conversation = (await registry.course(COURSE))!.subject.conversations.get("at-the-desk")!;
    faux.setResponses([verdict("s6-goals", false), verdict("s6-unit-language", true, "Due?")]);
    await judgeEndedConversation(db, deps.judging, (await registry.course(COURSE))!, row, conversation, said, false, now);
    const child = (await getConversation(db, started.sessionId))!;
    expect(child).toMatchObject({
      judgment: "judged",
      score: 0.5,
      met: { "s6-goals@1": false, "s6-unit-language@1": true },
      verdict: null,
    });

    // A model that never answers with the respond tool leaves the conversation not judged.
    faux.setResponses([reply("Hi"), reply("Hi")]);
    const failed = await client.getConversation({ sessionId: await play(said) });
    expect(failed.session).toMatchObject({ judgment: "failed", score: 0, criteria: [] });

    // A learner who said nothing has met nothing, with no call to a model.
    const calls = faux.state.callCount;
    const silent = await client.getConversation({ sessionId: await play([{ speaker: "tutor", text: "Hello?" }]) });
    expect(silent.session).toMatchObject({ judgment: "judged", score: 0 });
    expect(faux.state.callCount).toBe(calls);
  });

  it("names a session's speech services only through routes that keep errors, and records their use", async () => {
    await addRoute();
    const started = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    const learner = JSON.parse(Buffer.from(started.ticket.split(".")[0]!, "base64url").toString()).learner as string;
    const base = { session: started.sessionId, learner, course: COURSE };
    expect((await voice("speech", "POST", base)).status).toBe(503);

    const at = new Date(now);
    const providerId = await createProvider(db, {
      name: "Speech",
      api: "",
      baseUrl: "https://eastus.api.cognitive.microsoft.com",
      keyCipher: await encryptSecret(SECRET, "speech-key"),
      enabled: true,
      createdAt: at,
      updatedAt: at,
    });
    await setPrice(db, { providerId, model: "default", inputPerMillion: 277.78, outputPerMillion: 0, updatedAt: at });
    await setPrice(db, { providerId, model: "neural", inputPerMillion: 15, outputPerMillion: 0, updatedAt: at });
    const calibration = { providerId, model: "default", promptVersion: "", measured: 0.95, bar: 0.9, passed: true, at };
    await recordCalibration(db, { ...calibration, criterion: "stt:en" });
    const route = { position: "primary" as const, providerId, promptVersion: "", live: true, updatedAt: at };
    await setRoute(db, { ...route, use: "stt", target: "en", model: "default" });
    await setRoute(db, { ...route, use: "tts", target: "en-US", model: "neural", voice: "en-US-AvaNeural" });
    // Speech-to-text that has not been shown to keep errors would hide what the tutor's rubric judges.
    expect((await voice("speech", "POST", base)).status).toBe(503);

    await recordCalibration(db, { ...calibration, criterion: "stt-verbatim:en" });
    const speech = await voice("speech", "POST", base);
    expect(await speech.json()).toEqual({
      stt: { vendor: "azure", region: "eastus", key: "speech-key", language: "en-US", voice: "" },
      tts: { vendor: "azure", region: "eastus", key: "speech-key", language: "en-US", voice: "en-US-AvaNeural" },
    });

    const lines = [
      { speaker: "tutor", text: "Hello! How can I help?" },
      { speaker: "learner", text: "A book, please." },
    ];
    await voice(`sessions/${started.sessionId}/result`, "PUT", { ...base, lines, reason: "learner_ended", duration_secs: 61.5 });
    await voice(`sessions/${started.sessionId}/result`, "PUT", { ...base, lines, reason: "learner_ended", duration_secs: 61.5 });
    const calls = (await db.select().from(schema.aiCall)).filter((c) => c.use === "speech");
    expect(calls.map((c) => [c.model, c.inputTokens])).toEqual([
      ["default", 62],
      ["neural", 22],
    ]);
    expect((await voice("speech", "POST", base)).status).toBe(409);
  });

  it("refuses calls without the credential, or for another learner's session", async () => {
    await addRoute();
    const started = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    const base = { session: started.sessionId, learner: crypto.randomUUID(), course: COURSE, lines: [] };
    expect((await voice("turn", "POST", base, "wrong")).status).toBe(401);
    expect((await voice("turn", "POST", base)).status).toBe(404);
  });

  it("starts a conversation only when the speaking time left covers it, an open one counting the time so far", async () => {
    await addRoute();
    const first = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    const learner = JSON.parse(Buffer.from(first.ticket.split(".")[0]!, "base64url").toString()).learner as string;
    expect((await client.listConversations({ courseId: COURSE })).speechMinutesLeft).toBe(DAILY_SPEECH_MINUTES);
    // Still open ten minutes on, the conversation counts those ten minutes.
    now += 10 * 60_000;
    expect((await client.listConversations({ courseId: COURSE })).speechMinutesLeft).toBe(DAILY_SPEECH_MINUTES - 10);
    await endConversation(db, first.sessionId, {
      reason: "learner_ended",
      durationSecs: (DAILY_SPEECH_MINUTES - 2) * 60,
      learnerLines: 1,
      lines: null,
      at: new Date(now),
    });
    const list = await client.listConversations({ courseId: COURSE });
    expect(list).toMatchObject({ unavailable: "speech-daily", speechMinutesLeft: 2 });
    expect(list.conversations[0]?.available).toBe(false);
    const e = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" }).catch((x: unknown) => x);
    expect(ConnectError.from(e)).toMatchObject({
      code: Code.ResourceExhausted,
      rawMessage: "conversations are not available: speech-daily",
    });

    // A day later the day's time is back, until the 30 days' is used up too.
    now += 25 * 3600_000;
    expect((await client.listConversations({ courseId: COURSE })).unavailable).toBe("");
    const left = MONTHLY_SPEECH_MINUTES - (DAILY_SPEECH_MINUTES - 2) - 2;
    await db.insert(schema.conversationSession).values({
      learnerId: learner,
      subjectId: "talk",
      courseId: COURSE,
      conversationId: "at-the-desk",
      status: "ended",
      durationSecs: left * 60,
      startedAt: new Date(now - 5 * 24 * 3600_000),
      endedAt: new Date(now - 5 * 24 * 3600_000),
    });
    expect(await client.listConversations({ courseId: COURSE })).toMatchObject({ unavailable: "speech-monthly", speechMinutesLeft: 2 });
  });

  it("closes a conversation at MAX_TURNS and limits starts per day", async () => {
    await addRoute();
    const started = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    const learner = JSON.parse(Buffer.from(started.ticket.split(".")[0]!, "base64url").toString()).learner as string;
    const turn = { session: started.sessionId, learner, course: COURSE, lines: [{ speaker: "learner", text: "Hi" }] };
    faux.setResponses(Array.from({ length: MAX_TURNS }, () => reply("Go on.")));
    let last: unknown;
    for (let i = 0; i < MAX_TURNS; i++) last = await (await voice("turn", "POST", turn)).json();
    expect(last).toEqual({ text: "Go on.", end: true });

    for (let i = 1; i < DAILY_CONVERSATIONS; i++) await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    expect((await client.listConversations({ courseId: COURSE })).unavailable).toBe("daily-limit");
    const e = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" }).catch((x: unknown) => x);
    expect(ConnectError.from(e).code).toBe(Code.ResourceExhausted);
  });
});

describe("conversations on the path", () => {
  /** learned has the learner skip the diagnostic and pass the lesson of the unit's topic, so that its conversation closes it. */
  async function learned(): Promise<void> {
    await learning.skipDiagnostic({ courseId: COURSE });
    const learnerId = await learnerFor(db, "u1");
    const c = (await registry.course(COURSE))!;
    await db.transaction((tx) =>
      appendTo(tx, learnerId, c, { type: "lesson", at: now, topic: "basics", passed: true, asked: 2, correct: 2 }),
    );
  }
  const offered = async () =>
    (await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" })).tasks.flatMap((t) =>
      t.kind.case === "conversation" ? [t.kind.value.conversationId] : [],
    );

  it("comes once the unit's topics are learned, and only when it can be had", async () => {
    expect(await offered()).toEqual([]);
    await learned();
    // Without a calibrated route it cannot be had, and is not offered.
    expect(await offered()).toEqual([]);
    await addRoute();
    const tasks = (await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" })).tasks;
    expect(tasks.at(-1)?.kind).toMatchObject({
      case: "conversation",
      value: { conversationId: "at-the-desk", minutes: 3, xp: 3, criteria: 2 },
    });
    // Speaking turned off takes it off the path.
    await learning.setSpeaking({ on: false, todayOnly: true, timeZone: "UTC" });
    expect(await offered()).toEqual([]);
  });

  it("is skipped for good", async () => {
    await addRoute();
    await learned();
    expect(await offered()).toEqual(["at-the-desk"]);
    await learning.skipConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    expect(await offered()).toEqual([]);
    const again = await learning.skipConversation({ courseId: COURSE, conversationId: "at-the-desk" }).catch((x: unknown) => x);
    expect(ConnectError.from(again).code).toBe(Code.FailedPrecondition);
  });

  it("earns its minutes once judged done, leaves the path and joins the history", async () => {
    await addJudge(await addRoute());
    await learned();
    const before = (await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" })).xp!.total;
    const started = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    const learner = JSON.parse(Buffer.from(started.ticket.split(".")[0]!, "base64url").toString()).learner as string;
    const lines = [
      { speaker: "tutor", text: "Hello! How can I help?" },
      { speaker: "learner", text: "I want a book about volcanoes. When is it due?" },
    ];
    faux.setResponses([verdict("s6-goals", true), verdict("s6-unit-language", true, "When is it due?")]);
    const result = { session: started.sessionId, learner, course: COURSE, lines, reason: "tutor_ended", duration_secs: 120 };
    await voice(`sessions/${started.sessionId}/result`, "PUT", result);
    await Promise.all(work);
    const got = await client.getConversation({ sessionId: started.sessionId });
    expect(got.session).toMatchObject({ xp: 3, fullXp: 3, done: true, blownOff: false });
    expect(got.conversation?.id).toBe("at-the-desk");
    const dash = await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" });
    expect(dash.xp!.total).toBe(before + 3);
    expect(dash.tasks.some((t) => t.kind.case === "conversation")).toBe(false);
    const history = await learning.listSessions({ courseId: COURSE });
    expect(history.sessions[0]).toMatchObject({ id: started.sessionId, passed: true, correct: 2, asked: 2, xp: 3, fullXp: 3 });
    expect(history.sessions[0]!.task?.kind.case).toBe("conversation");
  });

  it("stays on the path when a criterion is missed, and is blown off when the learner says nothing", async () => {
    await addJudge(await addRoute());
    await learned();
    const started = await client.startConversation({ courseId: COURSE, conversationId: "at-the-desk" });
    const learner = JSON.parse(Buffer.from(started.ticket.split(".")[0]!, "base64url").toString()).learner as string;
    const lines = [{ speaker: "tutor", text: "Hello! How can I help?" }];
    const result = { session: started.sessionId, learner, course: COURSE, lines, reason: "learner_ended", duration_secs: 20 };
    await voice(`sessions/${started.sessionId}/result`, "PUT", result);
    await Promise.all(work);
    const got = await client.getConversation({ sessionId: started.sessionId });
    expect(got.session).toMatchObject({ xp: 0, done: false, blownOff: true });
    expect(await offered()).toEqual(["at-the-desk"]);
  });
});

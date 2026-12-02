import { Code, ConnectError, createClient, createRouterTransport, type Interceptor } from "@connectrpc/connect";
import { compileSubject, type Heard, heardResponse, MAX_UNCLEAR, type SubjectDef, same, type TopicDef, t } from "@ga/content";
import { createProvider, type Db, recordCalibration, schema, setPrice, setRoute } from "@ga/db";
import { createTestDb, createUser } from "@ga/db/testing";
import { type HearRequest, writeWav } from "@ga/judge";
import { LearningService, type Session } from "@ga/proto/learning/v1/learning_pb";
import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { speechRoute } from "./capabilities.ts";
import { dbKey, userIdKey } from "./context.ts";
import { learningService } from "./learning.ts";
import { localGateway, Registry } from "./registry.ts";
import { RETENTION, runRetention } from "./retention.ts";
import { encryptSecret } from "./secrets.ts";
import { DAILY_SPEECH_MINUTES, MONTHLY_SPEECH_MINUTES } from "./speaking-time.ts";

const SECRET = "test-secret-for-keys-0123456789";

const topic = (id: string, extra: Partial<TopicDef> = {}): TopicDef => ({
  id,
  title: t(id, id),
  summary: t(`About ${id}`, `关于 ${id}`),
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
        wrong: ["x"],
      }),
    },
  ],
  ...extra,
});

const def: SubjectDef = {
  id: "speech-test",
  title: t("Speaking", "口语"),
  mark: "S",
  hue: 30,
  checkers: [],
  topics: [
    topic("basics"),
    topic("say-sheep", {
      spoken: "en-US",
      knowledgePoints: [
        {
          id: "say",
          title: t("Say", "说"),
          explanation: t("Explain", "讲解"),
          generate: () => ({
            prompt: t("Listen, then say the word.", "听一听，然后说出这个词。"),
            answer: {
              checker: "speech",
              expected: { mode: "repeat", reference: "sheep" },
              input: { kind: "speech", language: "en-US", mode: "repeat", text: "sheep", maxSeconds: 5 },
            },
            solution: same("sheep"),
            canonical: heardResponse({ text: "sheep", confidence: 1, seconds: 1 }),
          }),
        },
      ],
    }),
  ],
  courses: [
    {
      id: "speech-course",
      title: t("Speaking", "口语"),
      description: t("Speaking", "口语"),
      units: [{ title: t("Unit", "单元"), modules: [{ title: t("Module", "模块"), topics: ["basics", "say-sheep"] }] }],
    },
  ],
};
const registry = await Registry.open([localGateway(compileSubject(def))]);
const COURSE = "speech-course";

let db: Db & { close(): Promise<void> };
let now: number;
let heard: (r: HearRequest) => Heard;
let sent: HearRequest[];
let learning: ReturnType<typeof createClient<typeof LearningService>>;

const second = writeWav(new Uint8Array(32_000));

async function addSpeech(use: "stt" | "pronunciation" = "stt", target = "en"): Promise<string> {
  const at = new Date(now);
  const providerId = await createProvider(db, {
    name: `Speech ${use} ${target}`,
    api: "",
    baseUrl: "https://eastus.api.cognitive.microsoft.com",
    keyCipher: await encryptSecret(SECRET, "speech-key"),
    enabled: true,
    createdAt: at,
    updatedAt: at,
  });
  await setPrice(db, { providerId, model: "default", inputPerMillion: 277.78, outputPerMillion: 0, updatedAt: at });
  const criterion = `${use}:${target}`;
  await recordCalibration(db, {
    criterion,
    providerId,
    model: "default",
    promptVersion: "",
    measured: 0.98,
    bar: 0.95,
    passed: true,
    at,
  });
  await setRoute(db, { use, target, position: "primary", providerId, model: "default", promptVersion: "", live: true, updatedAt: at });
  return providerId;
}

beforeEach(async () => {
  db = await createTestDb();
  await createUser(db, "u1");
  now = Date.UTC(2026, 9, 1, 8);
  sent = [];
  heard = () => ({ text: "Sheep.", confidence: 0.9, seconds: 1 });
  let seed = 1;
  const auth: Interceptor = (next) => (req) => {
    req.contextValues.set(dbKey, db);
    req.contextValues.set(userIdKey, "u1");
    return next(req);
  };
  const transport = createRouterTransport(
    (router) => {
      router.service(
        LearningService,
        learningService({
          registry,
          now: () => now,
          seed: () => seed++,
          judging: {
            aiKeysSecret: SECRET,
            hear: (config) => {
              expect(config.apiKey).toBe("speech-key");
              return {
                hear: async (r) => {
                  sent.push(r);
                  return heard(r);
                },
              };
            },
          },
        }),
      );
    },
    { router: { interceptors: [auth] } },
  );
  learning = createClient(LearningService, transport);
  await learning.chooseCourse({ courseId: COURSE });
  await learning.skipDiagnostic({ courseId: COURSE });
});
afterEach(() => db.close());

const topics = async () => (await learning.getCourseProgress({ courseId: COURSE })).topics.map((x) => x.topicId);

async function startSpeaking(): Promise<Session> {
  const { tasks } = await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" });
  const task = tasks.find((x) => x.kind.case === "lesson" && x.kind.value.topicId === "say-sheep");
  if (!task) throw new Error("no speaking lesson");
  return (await learning.startTask({ courseId: COURSE, task })).session!;
}

const code = async (p: Promise<unknown>) => {
  try {
    await p;
  } catch (e) {
    return ConnectError.from(e).code;
  }
  return undefined;
};

describe("speaking", () => {
  it("is taught only once a speech route may hear the learner, by the language's base too", async () => {
    expect(await topics()).toEqual(["basics"]);
    expect(await learning.getProfile({ timeZone: "UTC" })).toMatchObject({ speaking: false, speakingAvailable: false });
    await addSpeech();
    expect(await topics()).toEqual(["basics", "say-sheep"]);
    expect(await learning.getProfile({ timeZone: "UTC" })).toMatchObject({ speaking: true, speakingAvailable: true });
  });

  it("refuses recordings once the speaking time of the day or of 30 days is used up, and shows what is left", async () => {
    const providerId = await addSpeech();
    const [me] = await db.select().from(schema.learner).where(eq(schema.learner.userId, "u1"));
    const spoke = (minutes: number, at: number) =>
      db.insert(schema.aiCall).values({
        providerId,
        model: "default",
        use: "speech",
        learnerId: me!.id,
        inputTokens: minutes * 60,
        outputTokens: 0,
        cost: 0,
        ok: true,
        outcome: "right",
        at: new Date(at),
      });
    const refused = async () => {
      const session = await startSpeaking();
      return learning.submitAnswer({ sessionId: session.id, index: 0, audio: second }).catch((e: unknown) => ConnectError.from(e));
    };
    // A call that failed records no outcome and costs the learner no time.
    await db.insert(schema.aiCall).values({
      providerId,
      model: "default",
      use: "speech",
      learnerId: me!.id,
      inputTokens: 1800,
      outputTokens: 0,
      cost: 0,
      ok: false,
      at: new Date(now),
    });
    await spoke(DAILY_SPEECH_MINUTES - 2, now - 3600_000);
    const session = await startSpeaking();
    expect(session.speechMinutesLeft).toBe(2);
    await spoke(2, now - 60_000);
    expect(await refused()).toMatchObject({
      code: Code.ResourceExhausted,
      rawMessage: "today's speaking time is used up; come back tomorrow",
    });

    // A day later the day's time is back, until the 30 days' is used up too.
    now += 25 * 3600_000;
    await spoke(MONTHLY_SPEECH_MINUTES - DAILY_SPEECH_MINUTES - 5, now - 10 * 24 * 3600_000);
    expect((await startSpeaking()).speechMinutesLeft).toBe(5);
    await spoke(5, now - 60_000);
    expect(await refused()).toMatchObject({
      code: Code.ResourceExhausted,
      rawMessage: "this month's speaking time is used up; it comes back day by day",
    });
  });

  it("hears a recording, checks what was heard, and records the call by its seconds", async () => {
    await addSpeech();
    const session = await startSpeaking();
    if (session.step.case !== "question") throw new Error("expected a question");
    expect(session.step.value.problem?.input?.kind).toMatchObject({ case: "speech", value: { mode: "repeat", text: "sheep" } });
    const res = await learning.submitAnswer({ sessionId: session.id, index: 0, audio: second });
    expect(res.feedback).toMatchObject({ correct: true, heard: "Sheep." });
    expect(sent[0]).toMatchObject({ language: "en-US", seconds: 1 });
    // Only transcribed, a text to repeat with no names or compounds is heard with no phrases, which would hide a word
    // said wrong.
    expect(sent[0]?.reference).toBeUndefined();
    expect(sent[0]?.phrases).toBeUndefined();
    const [call] = await db.select().from(schema.aiCall);
    expect(call).toMatchObject({ use: "speech", inputTokens: 1, ok: true, outcome: "right" });
    expect(call?.cost).toBeCloseTo(277.78 / 1e6);
  });

  it("assesses pronunciation against the text when a route does, and says what was heard when wrong", async () => {
    await addSpeech("pronunciation", "en-US");
    await addSpeech("stt", "en-US");
    heard = () => ({ text: "Ship.", confidence: 0.9, seconds: 1, accuracy: 80 });
    const session = await startSpeaking();
    const res = await learning.submitAnswer({ sessionId: session.id, index: 0, audio: second });
    expect(sent[0]?.reference).toBe("sheep");
    expect(sent[0]?.phrases).toBeUndefined();
    expect(res.feedback?.correct).toBe(false);
    expect(res.feedback).toMatchObject({ heard: "Ship." });
    expect(res.feedback?.message?.values.en).toBe("We heard “Ship”. Listen again for: sheep.");
    expect((await db.select().from(schema.aiCall)).map((c) => c.outcome)).toEqual(["wrong"]);
  });

  it("keeps the words heard for 30 days, then empties them, keeping whether they were right", async () => {
    await addSpeech();
    const session = await startSpeaking();
    await learning.submitAnswer({ sessionId: session.id, index: 0, audio: second });
    const deps = { forms: { put: async () => {}, get: async () => undefined, delete: async () => {} }, notify: async () => {} };
    expect((await runRetention(db, now + RETENTION.heard - 24 * 3600_000, deps)).heard).toBe(0);
    expect((await runRetention(db, now + RETENTION.heard + 24 * 3600_000, deps)).heard).toBe(1);
    const [row] = await db.select().from(schema.answer);
    expect(row).toMatchObject({ response: "", correct: true });
  });

  it("asks again for a recording not understood, counting nothing, but takes the right words heard with low confidence", async () => {
    await addSpeech();
    heard = () => ({ text: "", confidence: 0, seconds: 1 });
    const session = await startSpeaking();
    const res = await learning.submitAnswer({ sessionId: session.id, index: 0, audio: second });
    expect(res.recordAgain?.values.en).toMatch(/could not make out/);
    expect(res.feedback).toBeUndefined();
    const again = await learning.submitAnswer({ sessionId: session.id, index: 0, audio: writeWav(new Uint8Array(1000)) });
    expect(again.recordAgain?.values.en).toMatch(/could not hear/);
    heard = () => ({ text: "Ship.", confidence: 0.3, seconds: 1 });
    expect((await learning.submitAnswer({ sessionId: session.id, index: 0, audio: second })).recordAgain?.values.en).toMatch(
      /We heard “Ship”, but not clearly/,
    );
    heard = () => ({ text: "Sheep.", confidence: 0.3, seconds: 1 });
    expect((await learning.submitAnswer({ sessionId: session.id, index: 0, audio: second })).feedback?.correct).toBe(true);
  });

  it("asks again, saying what was heard, for wrong words heard with some confidence, twice a question and then counts them", async () => {
    await addSpeech();
    heard = () => ({ text: "Ship.", confidence: 0.6, seconds: 1 });
    const session = await startSpeaking();
    const submit = () => learning.submitAnswer({ sessionId: session.id, index: 0, audio: second });
    for (let i = 0; i < MAX_UNCLEAR; i++)
      expect((await submit()).recordAgain?.values["zh-CN"]).toBe(
        "我们听到的是“Ship”，但没听清。请到安静的地方，把设备靠近一些，再试一次。",
      );
    const counted = await submit();
    expect(counted.recordAgain).toBeUndefined();
    expect(counted.feedback?.correct).toBe(false);
  });

  it("takes no typed answer to a spoken question, and no recording that is not a WAV", async () => {
    await addSpeech();
    const session = await startSpeaking();
    const forged = heardResponse({ text: "sheep", confidence: 1, seconds: 1 });
    expect(await code(learning.submitAnswer({ sessionId: session.id, index: 0, response: forged }))).toBe(Code.InvalidArgument);
    expect(await code(learning.submitAnswer({ sessionId: session.id, index: 0, audio: new Uint8Array(100) }))).toBe(Code.InvalidArgument);
  });

  it("turns off for the day, leaving a spoken lesson with nothing counted, and comes back the next day", async () => {
    await addSpeech();
    const session = await startSpeaking();
    await learning.setSpeaking({ on: false, todayOnly: true, timeZone: "UTC" });
    const [row] = await db.select().from(schema.taskSession).where(eq(schema.taskSession.id, session.id));
    expect(row?.status).toBe("abandoned");
    expect(await topics()).toEqual(["basics"]);
    expect(await learning.getProfile({ timeZone: "UTC" })).toMatchObject({
      speaking: false,
      speakingAvailable: true,
      speakingBackTomorrow: true,
    });
    now += 24 * 3600_000;
    expect(await topics()).toEqual(["basics", "say-sheep"]);
    await learning.setSpeaking({ on: false });
    expect(await learning.getProfile({ timeZone: "UTC" })).toMatchObject({ speaking: false, speakingBackTomorrow: false });
    now += 400 * 24 * 3600_000;
    expect(await topics()).toEqual(["basics"]);
    await learning.setSpeaking({ on: true });
    expect(await topics()).toEqual(["basics", "say-sheep"]);
  });
});

describe("a course with speaking turned off", () => {
  it("is not finished while spoken topics wait for speaking to come back", async () => {
    await addSpeech();
    const [row] = await db.select().from(schema.learnerState);
    const known = { learned: true, placed: true, repNum: 1, last: now, speed: 1, explicitReviews: 0 };
    await db
      .update(schema.learnerState)
      .set({ state: { ...row!.state, topics: { basics: known } } })
      .where(eq(schema.learnerState.learnerId, row!.learnerId));
    const finished = async () => (await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" })).finished;
    expect(await finished()).toBe(false);
    await learning.setSpeaking({ on: false, todayOnly: true, timeZone: "UTC" });
    expect(await topics()).toEqual(["basics"]);
    expect(await finished()).toBe(false);
    await db
      .update(schema.learnerState)
      .set({ state: { ...row!.state, topics: { basics: known, "say-sheep": known } } })
      .where(eq(schema.learnerState.learnerId, row!.learnerId));
    expect(await finished()).toBe(true);
  });
});

describe("verbatim speech routes", () => {
  it("hear answers given aloud only through a route tested for keeping errors", async () => {
    const providerId = await addSpeech();
    await learning.getProfile({ timeZone: "UTC" });
    const id = (await db.select().from(schema.learner)).find((l) => l.userId === "u1")!.id;
    expect(await speechRoute(db, "stt", "en-US", id, now)).toBeDefined();
    expect(await speechRoute(db, "stt", "en-US", id, now, true)).toBeUndefined();
    const at = new Date(now);
    const verbatim = { criterion: "stt-verbatim:en", providerId, model: "default", promptVersion: "", bar: 0.9, at };
    await recordCalibration(db, { ...verbatim, measured: 0.77, passed: false });
    expect(await speechRoute(db, "stt", "en-US", id, now, true)).toBeUndefined();
    await recordCalibration(db, { ...verbatim, measured: 0.95, passed: true, at: new Date(now + 1) });
    expect(await speechRoute(db, "stt", "en-US", id, now + 2, true)).toMatchObject({ providerId });
  });
});

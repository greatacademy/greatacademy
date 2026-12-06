import { type Client, Code, ConnectError, createClient, createRouterTransport, type Interceptor } from "@connectrpc/connect";
import { compileSubject, generateProblem, type ItemDef, same, t } from "@ga/content";
import { type Db, events, getSession, learnerFor, loadState } from "@ga/db";
import { createTestDb, createUser } from "@ga/db/testing";
import { DAY, initialState } from "@ga/engine";
import { ItemFace, ItemKind, ItemStanding, LearningService, type Session } from "@ga/proto/learning/v1/learning_pb";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { dbKey, userIdKey } from "./context.ts";
import { learningService } from "./learning.ts";
import { localGateway, Registry } from "./registry.ts";
import type { RunState } from "./runner.ts";

// A subject of two topics, each a set of four words its one knowledge point walks through by seed, and an item a word.
const WORDS = ["sun", "moon", "star", "sky"];
const MORE = ["rain", "snow", "wind", "fog"];
const set = (id: string, words: readonly string[], prerequisites: string[]) => ({
  id,
  title: t(id, id),
  summary: t(id, id),
  prerequisites,
  encompasses: [],
  xp: 8,
  knowledgePoints: [
    {
      id: "spell",
      title: same("Spell"),
      explanation: same("Spell each word."),
      generate: (rng: { cycle<T>(items: readonly T[]): T }) => {
        const word = rng.cycle(words);
        return {
          prompt: same(`Spell the word that means ${word.toUpperCase()}.`),
          answer: { checker: "text", expected: [word], input: { kind: "text" as const } },
          solution: same(word),
          canonical: word,
          wrong: [`${word}x`],
        };
      },
    },
  ],
});
const items = (topic: string, words: readonly string[]): ItemDef[] =>
  words.map((word, i) => ({
    id: `word-${word}`,
    kind: "word",
    card: { text: word, gloss: t(`means ${word}`, `意思是 ${word}`), say: word },
    faces: [{ face: "recall", topic, kp: "spell", seeds: [i], period: words.length }],
  }));
const compiled = compileSubject({
  id: "words",
  title: same("Words"),
  mark: "W",
  hue: 100,
  topics: [set("first", WORDS, []), set("second", MORE, ["first"])],
  courses: [
    {
      id: "course",
      title: same("Course"),
      description: same("Course"),
      units: [{ title: same("U"), modules: [{ title: same("M"), topics: ["first", "second"] }] }],
    },
  ],
  checkers: [],
  items: () => [...items("first", WORDS), ...items("second", MORE)],
});
const registry = await Registry.open([localGateway(compiled)]);
const COURSE = "course";

let db: Db & { close(): Promise<void> };
let now: number;
let seed: number;
let learning: Client<typeof LearningService>;

beforeEach(async () => {
  db = await createTestDb();
  await createUser(db, "u1");
  now = Date.UTC(2026, 9, 1, 8);
  seed = 1;
  const auth: Interceptor = (next) => (req) => {
    req.contextValues.set(dbKey, db);
    req.contextValues.set(userIdKey, "u1");
    return next(req);
  };
  learning = createClient(
    LearningService,
    createRouterTransport((router) => router.service(LearningService, learningService({ registry, now: () => now, seed: () => seed++ })), {
      router: { interceptors: [auth] },
    }),
  );
});
afterEach(() => db.close());

const learner = () => learnerFor(db, "u1");
async function canonical(session: Session): Promise<string> {
  const run = (await getSession(db, await learner(), session.id))!.state as RunState;
  return generateProblem(compiled, run.current!).canonical;
}
function question(session: Session | undefined) {
  if (session?.step.case !== "question") throw new Error(`expected a question, got ${session?.step.case}`);
  return session.step.value;
}
/** answer answers the session's question, rightly or not, a few seconds after it was served. */
async function answer(session: Session, right = true) {
  now += 4000;
  return learning.submitAnswer({
    sessionId: session.id,
    index: question(session).index,
    response: right ? await canonical(session) : "nope",
  });
}
async function finish(session: Session): Promise<Session> {
  let s = session;
  while (s.step.case === "question") s = (await answer(s)).session!;
  return s;
}
async function expectCode(p: Promise<unknown>, code: Code) {
  const err = await p.then(
    () => undefined,
    (e: unknown) => e,
  );
  expect(ConnectError.from(err).code).toBe(code);
}
/** learnFirst takes the course's first lesson, which opens the four words of its set. */
async function learnFirst() {
  await learning.chooseCourse({ courseId: COURSE });
  await learning.skipDiagnostic({ courseId: COURSE });
  const { tasks } = await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" });
  await finish((await learning.startTask({ courseId: COURSE, task: tasks.find((x) => x.kind.case === "lesson") })).session!);
}

describe("By Heart", () => {
  it("shows only the items of what was learned", async () => {
    await learning.chooseCourse({ courseId: COURSE });
    await learning.skipDiagnostic({ courseId: COURSE });
    expect((await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" })).byHeart).toMatchObject({ due: 0, fresh: 0, session: 0 });
    await expectCode(learning.startByHeart({ courseId: COURSE, timeZone: "UTC" }), Code.FailedPrecondition);
    await expectCode(learning.getItem({ courseId: COURSE, itemId: "word-sun" }), Code.NotFound);
    await learnFirst();
    const { summary, items: open } = await learning.getByHeart({ courseId: COURSE });
    expect(summary).toMatchObject({ due: 0, fresh: 4, kept: 0, held: 0, session: 4, offered: false });
    expect(open.map((i) => [i.id, i.kind, i.standing])).toEqual(WORDS.map((w) => [`word-${w}`, ItemKind.WORD, ItemStanding.FRESH]));
    const { item } = await learning.getItem({ courseId: COURSE, itemId: "word-sun" });
    expect(item).toMatchObject({ text: "sun", say: "sun", standing: ItemStanding.FRESH });
    expect(item?.gloss?.values.en).toBe("means sun");
    await expectCode(learning.getItem({ courseId: COURSE, itemId: "word-rain" }), Code.NotFound);
  });

  it("asks each item, brings a miss back ungraded, and keeps the first answers", async () => {
    await learnFirst();
    now += DAY;
    let { session } = await learning.startByHeart({ courseId: COURSE, timeZone: "UTC" });
    expect(session?.task?.kind).toEqual(expect.objectContaining({ case: "recall" }));
    expect(question(session).recall).toMatchObject({ step: 0, steps: 4, kind: ItemKind.WORD, face: ItemFace.RECALL, again: false });
    expect(question(session).problem?.prompt?.values.en).toContain("SUN");
    // The first is missed: its item is shown whole, and it comes back after the others.
    const missed = await answer(session!, false);
    expect(missed.feedback?.correct).toBe(false);
    expect(missed.item).toMatchObject({ id: "word-sun", text: "sun" });
    session = missed.session;
    expect(question(session).recall).toMatchObject({ step: 1, steps: 5 });
    for (let i = 0; i < 3; i++) session = (await answer(session!)).session;
    expect(question(session).recall).toMatchObject({ step: 4, steps: 5, again: true });
    expect(question(session).problem?.prompt?.values.en).toContain("SUN");
    const last = await answer(session!);
    expect(last.item?.id).toBe("word-sun");
    const result = last.session?.step;
    expect(result?.case === "result" && [result.value.passed, result.value.asked, result.value.correct]).toEqual([true, 5, 4]);
    // The end counts items, not their returns, names the miss, and says when the next falls due.
    const outcome = result?.case === "result" ? result.value.recall : undefined;
    expect(outcome).toMatchObject({ right: 3, graded: 4, due: 0, session: 0 });
    expect(outcome?.missed.map((i) => i.id)).toEqual(["word-sun"]);
    expect(Number(outcome?.nextDueAt)).toBeGreaterThan(now);
    // The event holds each item's first answer; the memory keeps the miss.
    const id = await learner();
    const log = await events(db, id, "words");
    expect(log.at(-1)).toMatchObject({
      type: "recall",
      results: [
        { item: "word-sun", face: "recall", grade: 1 },
        { item: "word-moon", face: "recall", grade: 3 },
        { item: "word-star", face: "recall", grade: 3 },
        { item: "word-sky", face: "recall", grade: 3 },
      ],
    });
    const stored = await loadState(db, id, "words", initialState);
    expect(Object.keys(stored.items.items).sort()).toEqual(WORDS.map((w) => `word-${w}`).sort());
    expect(stored.items.items["word-sun"]).toMatchObject({ lapses: 0, reps: 1, stability: 0.212 });
    const { summary, items: open } = await learning.getByHeart({ courseId: COURSE });
    expect(summary).toMatchObject({ due: 0, fresh: 0, kept: 4, session: 0 });
    expect(open.every((i) => i.standing === ItemStanding.KEPT && Number(i.dueAt) > now)).toBe(true);
    // Half a day later the missed word is due again, and asked first.
    now += DAY / 2;
    expect((await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" })).byHeart).toMatchObject({ due: 1, session: 1 });
  });

  it("keeps a topic's reviews away while its items are kept", async () => {
    await learnFirst();
    now += DAY;
    const reviews = async () =>
      (await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" })).tasks.filter((x) => x.kind.case === "review");
    expect((await reviews()).length).toBe(1);
    await finish((await learning.startByHeart({ courseId: COURSE, timeZone: "UTC" })).session!);
    expect(await reviews()).toEqual([]);
    // Left alone for a month, the items fall due and the topic's review returns.
    now += 30 * DAY;
    expect((await reviews()).length).toBe(1);
  });

  it("gives way to a task with the answers it has, and is refused while a task is in progress", async () => {
    await learnFirst();
    now += DAY;
    // Two of the session's items are answered, then a lesson is started instead.
    let { session } = await learning.startByHeart({ courseId: COURSE, timeZone: "UTC" });
    expect(question(session).recall?.steps).toBe(4);
    expect((await learning.startByHeart({ courseId: COURSE, timeZone: "UTC" })).session?.id).toBe(session?.id);
    session = (await answer(session!)).session;
    session = (await answer(session!)).session;
    const { tasks, active } = await learning.getDashboard({ courseId: COURSE, timeZone: "UTC" });
    expect(active?.task?.kind.case).toBe("recall");
    const lesson = await learning.startTask({ courseId: COURSE, task: tasks.find((x) => x.kind.case === "lesson") });
    expect(lesson.session?.id).not.toBe(session?.id);
    expect(lesson.session?.task?.kind.case).toBe("lesson");
    const kept = (await events(db, await learner(), "words")).filter((e) => e.type === "recall");
    expect(kept.length).toBe(1);
    expect(kept[0]?.type === "recall" && kept[0].results.map((r) => r.item)).toEqual(["word-sun", "word-moon"]);
    expect((await learning.getSession({ id: session!.id })).session?.step.case).toBe("result");
    await expectCode(learning.startByHeart({ courseId: COURSE, timeZone: "UTC" }), Code.FailedPrecondition);
  });
});

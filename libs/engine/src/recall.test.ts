import { describe, expect, it } from "vitest";

import { byHeartPlan, byHeartReviews } from "./byheart.ts";
import { applyEvent, applyRecallEvent, type EngineEvent, replay, replayRecall } from "./events.ts";
import { ctx as base, planner } from "./fixture.test-util.ts";
import { DAY, defaultParams as p } from "./params.ts";
import {
  applyRecall,
  chanceNow,
  daysUntil,
  dueItems,
  type EngineItem,
  type EngineItems,
  faceFor,
  faceTopic,
  freshItems,
  graded,
  initialRecall,
  isRecallDue,
  openFaces,
  otherFace,
  recallChance,
  recallGrade,
  recallPlan,
  recallSummary,
} from "./recall.ts";
import { initialState, type LearnerState, newTopicState } from "./state.ts";

const T0 = Date.UTC(2026, 0, 1);

// Items of the fixture's topics: x1 to x4 are read in topic a and written in topic c; y1 and y2 belong to topic b; the
// text belongs to topic s.
const item = (id: string, faces: EngineItem["faces"], kind: EngineItem["kind"] = "character"): EngineItem => ({ id, kind, faces });
const both = (id: string) =>
  item(id, [
    { face: "recognize", topic: "a" },
    { face: "recall", topic: "a" },
    { face: "produce", topic: "c" },
  ]);
const order: EngineItem[] = [
  both("x1"),
  both("x2"),
  both("x3"),
  both("x4"),
  item("y1", [{ face: "recall", topic: "b" }], "word"),
  item("y2", [{ face: "recall", topic: "b" }], "word"),
  item("text", [{ face: "recall", topic: "s" }], "text"),
];
const items: EngineItems = {
  order,
  byId: new Map(order.map((i) => [i.id, i])),
  of: new Map([
    ["a", order.slice(0, 4)],
    ["c", order.slice(0, 4)],
    ["b", order.slice(4, 6)],
    ["s", order.slice(6)],
  ]),
};
const ctx = { ...base, items };
const rc = { params: p, items };
const learned = (topics: string[], at = T0, placed = false): LearnerState => ({
  ...initialState,
  topics: Object.fromEntries(topics.map((t) => [t, newTopicState(at, 0, 1, placed)])),
});

describe("item memory", () => {
  it("falls to 90% after one stability, by a power curve", () => {
    expect(recallChance(p, 2.3065, 2.3065)).toBeCloseTo(0.9, 10);
    expect(recallChance(p, 10, 30)).toBeCloseTo(0.8094, 4);
    expect(recallChance(p, 10, 0)).toBe(1);
    expect(daysUntil(p, 13.8269, 0.9)).toBeCloseTo(13.8269, 4);
    expect(daysUntil(p, 13.8269, 0.8)).toBeCloseTo(45.8495, 3);
  });

  // The values are FSRS-6's formulas, as ts-fsrs implements them, worked out apart from this code.
  it("starts from the first grade and grows when recalled", () => {
    expect(graded(p, undefined, 1, T0)).toMatchObject({ stability: 0.212, difficulty: 6.4133, reps: 1, lapses: 0 });
    expect(graded(p, undefined, 4, T0)).toMatchObject({ stability: 8.2956, difficulty: 1 });
    const first = graded(p, undefined, 3, T0);
    expect(first.stability).toBeCloseTo(2.3065, 4);
    expect(first.difficulty).toBeCloseTo(2.1181, 4);
    const second = graded(p, first, 3, T0 + 3 * DAY);
    expect(second.stability).toBeCloseTo(13.8269, 4);
    expect(second.difficulty).toBeCloseTo(2.1112, 4);
    expect(second).toMatchObject({ last: T0 + 3 * DAY, reps: 2, lapses: 0 });
    const hard = graded(p, second, 2, T0 + 13 * DAY);
    expect([hard.stability, hard.difficulty].map((x) => x.toFixed(4))).toEqual(["34.0491", "4.7483"]);
    const easy = graded(p, second, 4, T0 + 13 * DAY);
    expect([easy.stability, easy.difficulty].map((x) => x.toFixed(4))).toEqual(["76.8034", "1.0000"]);
  });

  it("falls when forgotten, and counts the lapse", () => {
    const held = graded(p, graded(p, undefined, 3, T0), 3, T0 + 3 * DAY);
    const again = graded(p, held, 1, T0 + 13 * DAY);
    expect(again.stability).toBeCloseTo(1.6661, 4);
    expect(again.difficulty).toBeCloseTo(7.3922, 4);
    expect(again.lapses).toBe(1);
    expect(again.stability).toBeLessThan(held.stability);
  });

  it("is due when the chance of recall falls to the retention, and never within the gap", () => {
    const m = graded(p, undefined, 3, T0);
    // At a retention of 0.85 an item of stability 2.3 days falls due after 4.4.
    expect(isRecallDue(p, m, T0 + 4.3 * DAY)).toBe(false);
    expect(isRecallDue(p, m, T0 + 4.5 * DAY)).toBe(true);
    expect(chanceNow(p, m, T0 + 4.5 * DAY)).toBeLessThan(0.85);
    // Forgotten at once, an item's stability is hours, but it is not asked again within half a day.
    const again = graded(p, undefined, 1, T0);
    expect(isRecallDue(p, again, T0 + 11 * (DAY / 24))).toBe(false);
    expect(isRecallDue(p, again, T0 + 12 * (DAY / 24))).toBe(true);
  });
});

describe("the grade read from an answer", () => {
  const a = (over: Partial<Parameters<typeof recallGrade>[1]>) => recallGrade(p, { face: "recall", right: 1, total: 1, ms: 5000, ...over });
  it("is again when wrong, hard when hinted or slow, easy when given whole and fast, good otherwise", () => {
    expect(a({ right: 0 })).toBe(1);
    expect(a({})).toBe(3);
    expect(a({ hinted: true })).toBe(2);
    expect(a({ ms: 10_000 })).toBe(3);
    expect(a({ ms: 10_001 })).toBe(2);
    expect(a({ face: "produce", ms: 8000 })).toBe(4);
    expect(a({ face: "produce", ms: 8001 })).toBe(3);
    expect(a({ face: "produce", ms: 25_001 })).toBe(2);
    expect(a({ face: "recognize", ms: 1000 })).toBe(3);
  });
  it("weighs the lines of a text: again under half right, hard when not all are", () => {
    expect(a({ right: 1, total: 4, ms: 20_000 })).toBe(1);
    expect(a({ right: 2, total: 4, ms: 20_000 })).toBe(2);
    expect(a({ right: 4, total: 4, ms: 20_000 })).toBe(3);
    expect(a({ right: 4, total: 4, ms: 44_000 })).toBe(2);
  });
});

describe("the face asked", () => {
  it("is open once its topic is learned", () => {
    expect(openFaces(learned([]), order[0]!)).toEqual([]);
    expect(openFaces(learned(["a"]), order[0]!)).toEqual(["recognize", "recall"]);
    expect(openFaces(learned(["a", "c"]), order[0]!)).toEqual(["recognize", "recall", "produce"]);
    expect(openFaces(learned(["c"]), order[0]!)).toEqual(["produce"]);
  });
  it("follows the memory: recognized when new, recalled while settling, given whole once held", () => {
    const all = ["recognize", "recall", "produce"] as const;
    const at = (stability: number) => ({ stability, difficulty: 5, last: T0, reps: 1, lapses: 0 });
    expect(faceFor(p, undefined, all)).toBe("recognize");
    expect(faceFor(p, at(1.99), all)).toBe("recognize");
    expect(faceFor(p, at(2), all)).toBe("recall");
    expect(faceFor(p, at(20.9), all)).toBe("recall");
    expect(faceFor(p, at(21), all)).toBe("produce");
    // A harder face not yet open leaves the hardest open one; an easier one never open leaves the easiest open.
    expect(faceFor(p, at(21), ["recognize", "recall"])).toBe("recall");
    expect(faceFor(p, undefined, ["produce"])).toBe("produce");
    expect(faceFor(p, undefined, [])).toBeUndefined();
  });
  it("asks an item two topics teach from the one learned", () => {
    const twice = item("w", [
      { face: "recall", topic: "b" },
      { face: "recall", topic: "s" },
    ]);
    expect(openFaces(learned(["s"]), twice)).toEqual(["recall"]);
    expect(faceTopic(learned(["s"]), twice, "recall")).toBe("s");
    expect(faceTopic(learned(["b", "s"]), twice, "recall")).toBe("b");
    expect(faceTopic(learned([]), twice, "recall")).toBeUndefined();
  });
  it("gives a missed item another open face, the nearest", () => {
    expect(otherFace("recall", ["recognize", "recall", "produce"])).toBe("recognize");
    expect(otherFace("produce", ["recognize", "recall", "produce"])).toBe("recall");
    expect(otherFace("recall", ["recall"])).toBe("recall");
  });
});

describe("a session", () => {
  it("holds the due items, the likeliest forgotten first, then a few never asked", () => {
    const state = learned(["a", "b"]);
    const recall = applyRecall(p, initialRecall, T0, [
      { item: "x1", face: "recognize", grade: 3 },
      { item: "x2", face: "recognize", grade: 1 },
      { item: "y1", face: "recall", grade: 4 },
    ]);
    const now = T0 + 5 * DAY;
    expect(dueItems(rc, state, recall, now).map((i) => i.id)).toEqual(["x2", "x1"]);
    expect(freshItems(rc, state, recall).map((i) => i.id)).toEqual(["x3", "x4", "y2"]);
    expect(recallPlan(rc, state, recall, now)).toEqual([
      { item: "x2", face: "recognize", topic: "a", n: 1 },
      { item: "x1", face: "recall", topic: "a", n: 1 },
      { item: "x3", face: "recognize", topic: "a", n: 0 },
      { item: "x4", face: "recognize", topic: "a", n: 0 },
      { item: "y2", face: "recall", topic: "b", n: 0 },
    ]);
    const few = { ...rc, params: { ...p, recallSessionItems: 3, recallNewPerSession: 2 } };
    expect(recallPlan(few, state, recall, now).map((a) => a.item)).toEqual(["x2", "x1", "x3"]);
    expect(recallSummary(rc, state, recall, now)).toMatchObject({ due: 2, fresh: 3, kept: 3, held: 0 });
  });
  it("has no cap over a day, and grades no item twice within the gap", () => {
    const state = learned(["a", "b"]);
    const met = applyRecall(p, initialRecall, T0, [
      { item: "x1", face: "recognize", grade: 1 },
      { item: "x2", face: "recognize", grade: 3 },
    ]);
    // x1 was forgotten and is due by its memory, but it was graded within recallMinGapHours.
    expect(recallPlan(rc, state, met, T0 + DAY / 4).map((a) => a.item)).toEqual(["x3", "x4", "y1", "y2"]);
    expect(recallPlan(rc, state, met, T0 + DAY).map((a) => a.item)).toEqual(["x1", "x3", "x4", "y1", "y2"]);
  });
  it("leaves out the items of the task's topics", () => {
    const state = learned(["a", "b"]);
    expect(recallPlan(rc, state, initialRecall, T0, { busy: new Set(["a"]) }).map((a) => a.item)).toEqual(["y1", "y2"]);
    // An item taught by a busy topic is left out even when asked from another topic's face.
    expect(recallPlan(rc, learned(["a", "c"]), initialRecall, T0, { busy: new Set(["c"]) })).toEqual([]);
  });
  it("holds a chosen set, due or not, the due first, then the new, then the likeliest forgotten", () => {
    const state = learned(["a", "b"]);
    const recall = applyRecall(p, initialRecall, T0, [
      { item: "x1", face: "recognize", grade: 4 },
      { item: "x2", face: "recognize", grade: 1 },
      { item: "y1", face: "recall", grade: 3 },
    ]);
    const now = T0 + DAY;
    const characters = (i: EngineItem) => i.kind === "character";
    expect(recallPlan(rc, state, recall, now, { chosen: characters }).map((a) => a.item)).toEqual(["x2", "x3", "x4", "x1"]);
    const asked = (i: EngineItem) => !!recall.items[i.id];
    expect(recallPlan(rc, state, recall, now, { chosen: asked }).map((a) => a.item)).toEqual(["x2", "y1", "x1"]);
  });
  it("never asks an item whose topics are not learned, and asks what lessons taught before what was placed", () => {
    const placed = learned(["a"], T0, true);
    const state: LearnerState = { ...placed, topics: { ...placed.topics, b: newTopicState(T0 + DAY, 0, 1, false) } };
    expect(freshItems(rc, state, initialRecall).map((i) => i.id)).toEqual(["y1", "y2", "x1", "x2", "x3", "x4"]);
    expect(recallPlan(rc, learned([]), initialRecall, T0)).toEqual([]);
    const kept = applyRecall(p, initialRecall, T0, [{ item: "text", face: "recall", grade: 3 }]);
    expect(dueItems(rc, learned(["a"]), kept, T0 + 30 * DAY)).toEqual([]);
  });
  it("counts what falls due in the week ahead", () => {
    const recall = applyRecall(p, initialRecall, T0, [{ item: "x1", face: "recognize", grade: 3 }]);
    expect(recallSummary(rc, learned(["a"]), recall, T0).week).toEqual([0, 0, 0, 0, 1, 0, 0]);
  });
  it("grades an item once, by its first answer", () => {
    const twice = applyRecall(p, initialRecall, T0, [
      { item: "x1", face: "recognize", grade: 1 },
      { item: "x1", face: "recall", grade: 4 },
    ]);
    expect(twice.items.x1).toMatchObject({ stability: 0.212, reps: 1 });
  });
});

describe("the recall event", () => {
  const start = (() => {
    const s = learned(["a", "b"]);
    return { ...s, xp: 100 };
  })();
  const event: EngineEvent = {
    type: "recall",
    at: T0 + DAY,
    results: [
      { item: "x1", face: "recognize", grade: 3 },
      { item: "x2", face: "recognize", grade: 3 },
      { item: "x3", face: "recognize", grade: 1 },
      { item: "y1", face: "recall", grade: 2 },
      { item: "y2", face: "recall", grade: 3 },
    ],
  };
  it("changes no topic and earns nothing, blown off or not", () => {
    expect(applyEvent(ctx, start, event)).toEqual(start);
    const blowing = { ...start, blowOffs: 2 };
    expect(applyEvent(ctx, blowing, { ...event, blownOff: true })).toEqual(blowing);
  });
  it("folds into the item state, and replays to the same states", () => {
    const events: EngineEvent[] = [event, { type: "reset", at: T0 + 2 * DAY }, { ...event, at: T0 + 5 * DAY }];
    let recall = initialRecall;
    let state = start;
    for (const e of events) {
      recall = applyRecallEvent(ctx, recall, e);
      state = applyEvent(ctx, state, e);
    }
    expect(replayRecall(ctx, events, initialRecall)).toEqual(recall);
    expect(replay(ctx, events, start)).toEqual(state);
    // Starting over forgets the topics and keeps the memory of the items.
    expect(recall.items.x1!.reps).toBe(2);
    expect(state.topics).toEqual({});
    expect(recallPlan(rc, state, recall, T0 + 30 * DAY)).toEqual([]);
  });
});

describe("reviews by By Heart", () => {
  // Topics a and b, learned at T0, are due for review a day later; a has four items, b two, too few to review it.
  const state = learned(["a", "b"]);
  const at = T0 + DAY;
  const answers = (grades: readonly (1 | 2 | 3 | 4)[]) =>
    grades.map((grade, i) => ({ item: `x${i + 1}`, face: "recognize" as const, grade, topic: "a" }));
  it("asks the items of the topics due for review first, from their own faces", () => {
    const recall = applyRecall(p, initialRecall, T0 - DAY, [{ item: "y1", face: "recall", grade: 1 }]);
    expect(byHeartPlan(planner, items, state, recall, at)).toEqual([
      { item: "x1", face: "recognize", topic: "a", n: 0 },
      { item: "x2", face: "recognize", topic: "a", n: 0 },
      { item: "x3", face: "recognize", topic: "a", n: 0 },
      { item: "x4", face: "recognize", topic: "a", n: 0 },
      { item: "y1", face: "recall", topic: "b", n: 1 },
      { item: "y2", face: "recall", topic: "b", n: 0 },
    ]);
    // Not before the topic is due, nor while a task asks it.
    expect(byHeartPlan(planner, items, state, recall, T0).map((a) => a.item)).toEqual(["y1", "x1", "x2", "x3", "x4", "y2"]);
    expect(byHeartPlan(planner, items, state, recall, at, { busy: new Set(["a"]) }).map((a) => a.item)).toEqual(["y1", "y2"]);
  });
  it("reviews only in the room the due items leave, its new items counted among the session's", () => {
    const recall = applyRecall(p, initialRecall, T0 - DAY, [{ item: "y1", face: "recall", grade: 1 }]);
    const with_ = (o: Partial<typeof p>) => ({ ...planner, params: { ...p, ...o } });
    // a needs three answers: two places beside the due y1 are too few, and so are two new items; a waits for the path.
    expect(byHeartPlan(with_({ recallSessionItems: 4 }), items, state, recall, at).map((a) => a.item)).toEqual(["x1", "x2", "x3", "y1"]);
    expect(byHeartPlan(with_({ recallSessionItems: 3 }), items, state, recall, at).map((a) => a.item)).toEqual(["y1", "x1", "x2"]);
    expect(byHeartPlan(with_({ recallNewPerSession: 2 }), items, state, recall, at).map((a) => a.item)).toEqual(["y1", "x1", "x2"]);
  });
  it("reviews a due topic whose items are covered and mostly right, as a passed review that earns its XP", () => {
    const [review, ...none] = byHeartReviews(planner, items, state, { at, results: answers([3, 4, 2, 3]) });
    expect(none).toEqual([]);
    expect(review).toEqual({ type: "review", at, topic: "a", correct: 4, total: 4, passed: true, byHeart: true });
    const after = applyEvent(ctx, { ...state, xp: 100 }, review!);
    expect(after.topics.a!.repNum).toBeGreaterThan(0);
    expect(after.topics.a!.explicitReviews).toBe(1);
    expect(after.xp).toBeGreaterThan(100);
  });
  it("makes nothing of a topic short of the bar, not due, too thinly covered, or of a session blown off", () => {
    expect(byHeartReviews(planner, items, state, { at, results: answers([3, 3, 3, 1]) })).toEqual([]);
    expect(byHeartReviews(planner, items, state, { at: T0, results: answers([3, 3, 3, 3]) })).toEqual([]);
    expect(byHeartReviews(planner, items, state, { at, results: answers([3, 3]) })).toEqual([]);
    expect(byHeartReviews(planner, items, state, { at, results: answers([3, 3, 3, 3]), blownOff: true })).toEqual([]);
    const words = [
      { item: "y1", face: "recall" as const, grade: 3 as const },
      { item: "y2", face: "recall" as const, grade: 3 as const },
    ];
    expect(byHeartReviews(planner, items, state, { at, results: words })).toEqual([]);
  });
});

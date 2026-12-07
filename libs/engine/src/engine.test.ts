import { createRng } from "@ga/content";
import { describe, expect, it } from "vitest";

import {
  answerDiagnostic,
  diagnosticBound,
  diagnosticLength,
  diagnosticPool,
  finishDiagnostic,
  nextDiagnosticTopic,
  startDiagnostic,
} from "./diagnostic.ts";
import { applyEvent, type EngineEvent, replay } from "./events.ts";
import { applyRepetition, credited, earlyFactor } from "./fire.ts";
import { ctx, graph, planner } from "./fixture.test-util.ts";
import { answerLesson, type LessonProgress, lessonKind, lessonSpeed, startLesson } from "./lesson.ts";
import { DAY, defaultParams as p } from "./params.ts";
import { creditedCorrect, reviewOutcome, reviewPlan, reviewResult } from "./review.ts";
import { dueAt, initialState, intervalMs, isDue, type LearnerState, memory, newTopicState } from "./state.ts";
import {
  compressReviews,
  diagnosticCandidates,
  diagnosticDue,
  diagnosticStart,
  dueTopics,
  frontier,
  nextTasks,
  quizDue,
  quizPlan,
  remedialTopics,
  retakeEvent,
  setAside,
  supplementalCandidates,
  supplementalDue,
} from "./tasks.ts";

const T0 = Date.UTC(2026, 0, 1);

function learnedState(topics: string[], at = T0, repNum = 0): LearnerState {
  return {
    ...initialState,
    diagnosed: ["course"],
    topics: Object.fromEntries(topics.map((t) => [t, newTopicState(at, repNum, 1, false)])),
  };
}

describe("graph closures", () => {
  it("multiplies weights along paths and keeps the largest", () => {
    expect(graph.encompassed.get("g")).toEqual(
      new Map([
        ["f", 1],
        ["e", 1],
        ["d", 0.4],
        ["c", 0.4],
        ["b", 0.4],
        ["a", 0.2],
      ]),
    );
    expect(graph.encompassers.get("a")!.get("c")).toBe(0.5);
    expect([...graph.descendants.get("e")!].sort()).toEqual(["f", "g"]);
  });
});

describe("memory", () => {
  const s = newTopicState(T0, 0, 1, false);
  it("halves every interval and is due at the halfway point", () => {
    expect(memory(p, s, T0)).toBe(1);
    expect(memory(p, s, T0 + DAY)).toBeCloseTo(0.5);
    expect(isDue(p, s, T0 + DAY - 1)).toBe(false);
    expect(isDue(p, s, T0 + DAY)).toBe(true);
    expect(dueAt(p, { ...s, repNum: 2 })).toBe(T0 + 6.25 * DAY);
  });
  it("grows the interval geometrically with repetitions", () => {
    expect(memory(p, { ...s, repNum: 1 }, T0 + 2.5 * DAY)).toBeCloseTo(0.5);
  });
});

describe("FIRe credit", () => {
  it("discounts early repetitions", () => {
    expect(earlyFactor(p, 1)).toBe(0);
    expect(earlyFactor(p, 0.75)).toBe(0.5);
    expect(earlyFactor(p, 0.5)).toBe(1);
    expect(earlyFactor(p, 0.1)).toBe(1);
  });
  it("gives a full repetition when due, scaled by speed", () => {
    const s = newTopicState(T0, 0, 1.2, false);
    const after = credited(p, s, 1, T0 + DAY);
    expect(after.repNum).toBeCloseTo(1.2);
    expect(after.last).toBe(T0 + DAY);
    expect(credited(p, s, 1, T0).repNum).toBe(0);
  });
  it("moves memory partway for a partial credit", () => {
    const after = credited(p, newTopicState(T0, 0, 1, false), 0.5, T0 + 2 * DAY);
    expect(after.repNum).toBeCloseTo(0.5);
    expect(after.last).toBe(T0 + DAY);
  });
  it("credits encompassed topics in proportion to their weights", () => {
    const state = learnedState(["a", "b", "c", "d"]);
    const after = applyRepetition(p, graph, state, "d", 1, T0 + 10 * DAY);
    expect(after.topics.d!.repNum).toBeCloseTo(1);
    expect(after.topics.c!.repNum).toBeCloseTo(1);
    expect(after.topics.b!.repNum).toBeCloseTo(1);
    expect(after.topics.a!.repNum).toBeCloseTo(0.5);
  });
  it("gives no implicit credit to topics the learner is slow on", () => {
    const state = learnedState(["c", "d"]);
    const slow = { ...state, topics: { ...state.topics, c: { ...state.topics.c!, speed: 0.8 } } };
    expect(applyRepetition(p, graph, slow, "d", 1, T0 + 10 * DAY).topics.c!.repNum).toBe(0);
  });
  it("penalizes a failed topic and, scaled, the topics that encompass it", () => {
    const state = learnedState(["b", "c", "d", "e"], T0, 3);
    const after = applyRepetition(p, graph, state, "c", 0, T0 + DAY);
    expect(after.topics.c!.repNum).toBe(2);
    expect(after.topics.c!.last).toBe(T0 + DAY);
    expect(after.topics.d!.repNum).toBe(2.5);
    expect(after.topics.e!.repNum).toBeCloseTo(3 - 0.4 * 0.5);
    expect(after.topics.d!.last).toBe(T0);
    expect(after.topics.b!.repNum).toBe(3);
  });
});

describe("lessons", () => {
  const run = (answers: boolean[], kps = 2) => answers.reduce<LessonProgress>((l, a) => answerLesson(p, l, a), startLesson("t", kps));
  it("passes a knowledge point with two correct answers that outnumber the wrong ones", () => {
    expect(run([true, true]).kp).toBe(1);
    expect(run([true, false, true]).kp).toBe(1);
    expect(run([false, true, true]).kp).toBe(1);
    expect(run([false, false, true, true]).kp).toBe(0);
    expect(run([false, false, true, true, true]).kp).toBe(1);
    expect(run([true, true, true, true]).outcome).toBe("passed");
  });
  it("fails at the third wrong answer on a knowledge point", () => {
    expect(run([false, false]).outcome).toBeUndefined();
    expect(run([false, false, false]).outcome).toBe("failed");
    expect(run([false, true, false, true, false]).outcome).toBe("failed");
    expect(run([true, true, false, false, false]).outcome).toBe("failed");
  });
  it("continues a lesson begun before the answers of a knowledge point were counted", () => {
    const old: LessonProgress = { topic: "t", kpCount: 2, kp: 0, streak: 1, kpAsked: 2, asked: 2, correct: 1 };
    expect(answerLesson(p, old, true).kp).toBe(1);
  });
  it("passes a knowledge point judged by a model with one text that outnumbers the wrong ones", () => {
    const judged = (answers: boolean[]) => answers.reduce<LessonProgress>((l, a) => answerLesson(p, l, a), startLesson("t", 2, "judged"));
    expect(judged([true]).kp).toBe(1);
    expect(judged([true, true]).outcome).toBe("passed");
    expect(judged([false, true]).kp).toBe(0);
    expect(judged([false, true, true]).kp).toBe(1);
    expect(judged([false, false, false]).outcome).toBe("failed");
    expect(lessonKind({ judged: true })).toBe("judged");
    expect(lessonKind({ judged: true, essay: true })).toBe("essay");
    expect(lessonKind(undefined)).toBe("checked");
    // A judged lesson begun before keeps two texts.
    const before: LessonProgress = { topic: "t", kpCount: 1, kp: 0, streak: 0, kpAsked: 0, kpCorrect: 0, kpWrong: 0, asked: 0, correct: 0 };
    expect(answerLesson(p, before, true).outcome).toBeUndefined();
  });
  it("estimates speed from the questions needed", () => {
    expect(lessonSpeed(p, 2, 4)).toBe(1.5);
    expect(lessonSpeed(p, 2, 8)).toBe(1);
    expect(lessonSpeed(p, 2, 2, 1)).toBe(1.5);
  });
});

describe("reviews", () => {
  it("asks every knowledge point, the last ones most, then more after wrong answers", () => {
    expect(reviewPlan(p, 2, createRng(1)).slice(0, 3).sort()).toEqual([0, 1, 1]);
    expect(reviewPlan(p, 5, createRng(1)).slice(0, 3).sort()).toEqual([2, 3, 4]);
    expect(reviewPlan(p, 5, createRng(1)).slice(3)).toEqual([4, 3]);
    expect(reviewPlan(p, 1, createRng(1))).toEqual([0, 0, 0, 0, 0]);
  });
  it("passes with three correct, adding a question for each wrong answer up to five", () => {
    expect(reviewOutcome(p, 3, 3)).toBe("passed");
    expect(reviewOutcome(p, 2, 3)).toBeUndefined();
    expect(reviewOutcome(p, 3, 5)).toBe("passed");
    expect(reviewOutcome(p, 1, 4)).toBe("failed");
    expect(reviewOutcome(p, 0, 3)).toBe("failed");
    expect(reviewOutcome(p, 2, 4)).toBeUndefined();
    expect(reviewResult({ correct: 3, total: 5, passed: true })).toBeCloseTo(0.6);
    expect(reviewResult({ correct: 2, total: 5, passed: false })).toBe(0);
    expect(creditedCorrect(p, { correct: 3, referenced: 2 })).toBeCloseTo(2);
    expect(creditedCorrect(p, { correct: 1, referenced: 3 })).toBeCloseTo(0.5);
  });
  it("reads reviews recorded without a verdict as passed with two of three", () => {
    expect(reviewResult({ correct: 1, total: 3 })).toBe(0);
    expect(reviewResult({ correct: 2, total: 3 })).toBeCloseTo(2 / 3);
  });
});

describe("supplemental diagnostic", () => {
  it("asks about the gaps below what a diagnosed learner knows, once", () => {
    // The course gained a and b below c and d, which the learner was placed in.
    const s = learnedState(["c", "d"]);
    expect(supplementalCandidates(planner, s)).toEqual(["a", "b"]);
    expect(nextTasks(planner, s, T0)[0]).toEqual({ kind: "diagnostic", supplemental: true });
    const placed = applyEvent(ctx, s, {
      type: "placed",
      at: T0,
      course: "course",
      known: ["a"],
      tested: ["a"],
      missed: ["b"],
      supplemental: true,
      checked: ["a", "b"],
    });
    expect(placed.topics.a?.learned).toBe(true);
    expect(placed.topics.b).toBeUndefined();
    expect(supplementalCandidates(planner, placed)).toEqual([]);
    expect(nextTasks(planner, placed, T0)[0]).toMatchObject({ kind: "lesson", topic: "b" });
  });
  it("leaves alone the topics a diagnostic was about, a single gap and learners not yet diagnosed", () => {
    expect(supplementalCandidates(planner, { ...learnedState(["c", "d"]), supplemented: ["a", "b"] })).toEqual([]);
    expect(supplementalDue(planner, learnedState(["b"]))).toBe(false);
    expect(supplementalCandidates(planner, { ...learnedState(["c"]), diagnosed: [] })).toEqual([]);
  });
});

describe("diagnostic", () => {
  const candidates = ["a", "b", "c", "d", "e", "f", "g", "s"];
  const place = (knows: Set<string>) => {
    let d = startDiagnostic(planner, candidates);
    for (let t = nextDiagnosticTopic(graph, d); t; t = nextDiagnosticTopic(graph, d)) d = answerDiagnostic(graph, d, t, knows.has(t));
    return { d, placement: finishDiagnostic(planner, d) };
  };
  it("places a learner with fewer questions than topics by searching the chain", () => {
    const { d, placement } = place(new Set(["a", "b", "c", "d"]));
    expect(placement.known).toEqual(["a", "b", "c", "d"]);
    expect(d.asked.length).toBeLessThanOrEqual(6);
  });
  it("places a beginner and an expert", () => {
    expect(place(new Set()).placement.known).toEqual([]);
    expect(place(new Set(candidates)).placement.known).toEqual(candidates);
  });
  it("records which known topics were tested directly", () => {
    const { d, placement } = place(new Set(["a", "b"]));
    const correct = d.asked.filter((x) => x.correct).map((x) => x.topic);
    expect(placement.tested).toEqual(placement.known.filter((t) => correct.includes(t)));
  });

  it("asks from a pool that covers every topic within reach", () => {
    // On the chain a to g, a, d and g leave no topic more than three edges from a question on each side.
    expect(diagnosticPool(graph, candidates, 3, planner.scope.modules)).toEqual(["a", "d", "g"]);
    expect(diagnosticPool(graph, candidates, 1, planner.scope.modules).length).toBeGreaterThan(3);
    const d = startDiagnostic(planner, candidates);
    expect(d.pool).toEqual(["a", "d", "g"]);
    expect(d.maxQuestions).toBe(candidates.length);
  });
  it("lasts as long as the pool, within the bounds", () => {
    expect(diagnosticLength(p, 500, 45)).toBe(45);
    expect(diagnosticLength(p, 500, 5)).toBe(p.diagnosticMinQuestions);
    expect(diagnosticLength(p, 500, 200)).toBe(p.diagnosticMaxQuestions);
    expect(diagnosticLength(p, 8, 3)).toBe(8);
  });
  it("weighs the answers, and places conditionally what some answer was against", () => {
    let d = startDiagnostic(planner, candidates);
    d = answerDiagnostic(graph, d, "e", false);
    expect(d.unknown).toEqual(["e", "f", "g"]);
    // g right conflicts with e wrong: g keeps its own answer, but conditionally; f, between them, has one answer for and
    // one against, and stays to teach.
    d = answerDiagnostic(graph, d, "g", true);
    expect(d.known).toEqual(["a", "b", "c", "d", "g"]);
    expect(d.unknown).toEqual(["e", "f"]);
    expect(d.conditional).toEqual(["g"]);
    expect(finishDiagnostic(planner, d).conditional).toEqual(["g", "s"]);
  });
  it("credits the other leaves of a module from a leaf answered correctly, conditionally", () => {
    // g and s are the leaves of the fixture's one module; s is not below g, so g says nothing of it directly.
    const d = answerDiagnostic(graph, startDiagnostic(planner, candidates), "g", true);
    expect(d.known).not.toContain("s");
    const placement = finishDiagnostic(planner, d);
    expect(placement.known).toContain("s");
    expect(placement.conditional).toEqual(["s"]);
    const wrong = answerDiagnostic(graph, d, "s", false);
    expect(finishDiagnostic(planner, wrong).known).not.toContain("s");
  });
  it("teaches a conditional topic again when its first review fails, and keeps it when it passes", () => {
    const placed = applyEvent(ctx, initialState, {
      type: "placed",
      at: T0,
      course: "course",
      known: ["a", "s"],
      tested: ["a"],
      conditional: ["s"],
    });
    expect(placed.topics.s).toMatchObject({ learned: true, placed: true, conditional: true });
    const failed = applyEvent(ctx, placed, { type: "review", at: T0 + DAY, topic: "s", correct: 1, total: 4, passed: false });
    expect(failed.topics.s).toMatchObject({ learned: true, reteach: true });
    expect(failed.topics.s?.conditional).toBeUndefined();
    expect(frontier(planner, failed)[0]).toBe("s");
    const passed = applyEvent(ctx, placed, { type: "review", at: T0 + DAY, topic: "s", correct: 3, total: 3, passed: true });
    expect(passed.topics.s?.conditional).toBeUndefined();
    expect(passed.topics.s?.reteach).toBeUndefined();
  });

  describe("foundations left unresolved", () => {
    // a to e are foundations and f, g and s the course; the answers are given directly, as a broad graph leaves many topics
    // open. The course has no modules here, so that no leaf credits another.
    const scoped = { ...planner, scope: { ...planner.scope, inCourse: new Set(["f", "g", "s"]), modules: [] } };
    const finish = (answers: boolean[], known: string[] = [], unknown: string[] = []) => {
      const asked = answers.map((correct) => ({ topic: "a", correct }));
      return finishDiagnostic(scoped, { candidates, known, unknown, asked, maxQuestions: 30 });
    };
    const right = (n: number) => Array.from({ length: n }, () => true);

    it("are placed when the answers on foundations are mostly correct", () => {
      // The one wrong answer was on a, which is therefore taught.
      expect(finish([...right(6), ...right(6), false]).known).toEqual(["b", "c", "d", "e"]);
    });
    it("stay to teach below the rate", () => {
      expect(finish([...right(5), false, false, false, false, false]).known).toEqual([]);
    });
    it("stay to teach on too few answers", () => {
      expect(finish(right(7)).known).toEqual([]);
    });
    it("are placed conditionally when an answer spoke against them only through a topic below, never when answered wrongly", () => {
      const doubted = finish(right(8), [], ["d", "e"]);
      expect(doubted.known).toEqual(["a", "b", "c", "d", "e"]);
      expect(doubted.conditional).toEqual(["d", "e"]);
      const asked = [...right(11).map((correct) => ({ topic: "a", correct })), { topic: "d", correct: false }];
      const missed = finishDiagnostic(scoped, { candidates, known: [], unknown: ["d", "e"], asked, maxQuestions: 30 });
      expect(missed.known).toEqual(["a", "b", "c", "e"]);
      expect(missed.conditional).toEqual(["e"]);
    });
    it("count a wrong answer only against the foundations at or after its own", () => {
      // Eight right and two wrong on d: 8 of 10 is short of the rate for d and e, while a to c, before d, have eight
      // right and nothing against them.
      const asked = [
        ...right(8).map((correct) => ({ topic: "a", correct })),
        { topic: "d", correct: false },
        { topic: "d", correct: false },
      ];
      const placement = finishDiagnostic(scoped, { candidates, known: [], unknown: [], asked, maxQuestions: 30 });
      expect(placement.known).toEqual(["a", "b", "c"]);
    });
    it("never include course topics, and do not count as tested", () => {
      const placement = finish(right(8), ["f"]);
      expect(placement.known).toEqual(["a", "b", "c", "d", "e", "f"]);
      expect(finish(right(8)).known).not.toContain("g");
      expect(finish(right(8)).tested).toEqual([]);
    });
    it("count what the state shows of the foundations with the answers", () => {
      const asked = [{ topic: "a", correct: true }];
      const finishWith = (known: number, missed: number) =>
        finishDiagnostic(scoped, { candidates, known: [], unknown: [], asked, maxQuestions: 30, evidence: { known, missed } }).known;
      expect(finishWith(7, 0)).toEqual(["a", "b", "c", "d", "e"]);
      expect(finishWith(6, 2)).toEqual([]);
    });
    it("are asked about at the end, as many times as the evidence falls short", () => {
      const s = {
        ...initialState,
        topics: { a: newTopicState(T0, 0, 1, false), b: { ...newTopicState(T0, 0, 1, false), learned: false, failedAt: T0 } },
      };
      const d = diagnosticStart(scoped, s, ["b", "c", "d", "e", "f", "g", "s"]);
      expect(d).toMatchObject({ foundations: ["b", "c", "d", "e"], foundationQuestions: 4, evidence: { known: 1, missed: 1 } });
      const late = { ...d, maxQuestions: 3, foundationQuestions: 2, asked: [{ topic: "g", correct: false }] };
      expect(["b", "c", "d", "e"]).toContain(nextDiagnosticTopic(graph, late));
      const plenty = diagnosticStart(
        scoped,
        { ...initialState, topics: Object.fromEntries(["a", "b", "c", "d", "e"].map((t) => [t, newTopicState(T0, 0, 1, false)])) },
        ["f", "g", "s"],
      );
      expect(plenty.foundationQuestions).toBeUndefined();
    });
    it("are asked about after the other questions while the evidence falls short but could still reach the rate", () => {
      const infer = { minAnswers: 8, rate: 0.85, more: 4 };
      const foundations = ["a", "b", "c", "d", "e"];
      // The one question of its length goes to a course topic, answered wrongly.
      const at = (evidence: { known: number; missed: number }) =>
        answerDiagnostic(
          graph,
          { candidates, known: [], unknown: [], asked: [], maxQuestions: 1, foundations, evidence, infer },
          "g",
          false,
        );
      // Six of seven right, short of the eight pieces needed: one more question, and the next right answer infers them.
      const short = at({ known: 6, missed: 1 });
      const more = nextDiagnosticTopic(graph, short);
      expect(foundations).toContain(more);
      expect(diagnosticBound(short)).toBe(5);
      expect(nextDiagnosticTopic(graph, answerDiagnostic(graph, short, "a", true))).toBeUndefined();
      // Two of five right cannot reach the rate in four more questions.
      expect(nextDiagnosticTopic(graph, at({ known: 2, missed: 3 }))).toBeUndefined();
      // A diagnostic begun before stops at its length.
      const { infer: _, ...before } = short;
      expect(nextDiagnosticTopic(graph, before)).toBeUndefined();
    });
    it("do not count answers on course topics", () => {
      const asked = right(8).map((correct) => ({ topic: "g", correct }));
      expect(finishDiagnostic(scoped, { candidates, known: [], unknown: [], asked, maxQuestions: 30 }).known).toEqual([]);
    });
  });
});

describe("events", () => {
  it("places known topics and marks the course diagnosed", () => {
    const s = applyEvent(ctx, initialState, { type: "placed", at: T0, course: "course", known: ["a", "b"], tested: ["b"] });
    expect(s.diagnosed).toEqual(["course"]);
    // b, the later, is placed at placedRepNum, half a repetition more for being asked; a, the earlier, at placedDeepRepNum.
    expect(s.topics.a).toMatchObject({ learned: true, placed: true });
    expect(s.topics.a!.repNum).toBeCloseTo(3);
    expect(s.topics.b!.repNum).toBeCloseTo(1.5);
  });
  it("spreads the first reviews of a placement evenly, the earliest topics last, and checks conditional ones first", () => {
    const known = ["a", "b", "c", "d", "e"];
    const s = applyEvent(ctx, initialState, { type: "placed", at: T0, course: "course", known, tested: [], conditional: ["e"] });
    // a to d are placed firmly: their first intervals run evenly from 2.5 days (d) to 15.625 days (a).
    const days = known.map((t) => intervalMs(p, s.topics[t]!.repNum) / DAY);
    expect(days[3]).toBeCloseTo(2.5);
    expect(days[2]! - days[3]!).toBeCloseTo(days[0]! - days[1]!);
    expect(days[0]).toBeCloseTo(15.625);
    expect(s.topics.e!.repNum).toBeCloseTo(1);
  });
  it("learns a topic on a passed lesson and credits what it encompasses", () => {
    const s0 = learnedState(["a", "b"]);
    const s = applyEvent(ctx, s0, { type: "lesson", at: T0 + 5 * DAY, topic: "c", passed: true, asked: 4, correct: 4 });
    expect(s.topics.c).toMatchObject({ learned: true, repNum: 0, speed: 1.5, last: T0 + 5 * DAY });
    expect(s.topics.b!.repNum).toBeCloseTo(1);
    expect(s.xp).toBe(14);
  });
  it("lists the course's own topics before its foundations still open", () => {
    // With a to e as foundations and a to c known, d is an open foundation and s, which needs only a, is of the course.
    const scoped = { ...planner, scope: { ...planner.scope, inCourse: new Set(["f", "g", "s"]) } };
    expect(frontier(scoped, learnedState(["a", "b", "c"]))).toEqual(["s", "d"]);
    expect(frontier(planner, learnedState(["a", "b", "c"]))).toEqual(["d", "s"]);
  });
  it("blocks a failed lesson until its key prerequisites are reviewed", () => {
    const s0 = learnedState(["a", "b"]);
    const failed = applyEvent(ctx, s0, { type: "lesson", at: T0 + DAY, topic: "c", passed: false, asked: 4, correct: 1 });
    expect(failed.topics.c!.learned).toBe(false);
    expect(failed.xp).toBe(0);
    expect(frontier(planner, failed)).toEqual(["s"]);
    // The failed lesson waits for its key prerequisite b, so b is reviewed first, due or not.
    expect(remedialTopics(planner, failed)).toEqual(["b"]);
    expect(nextTasks(planner, failed, T0 + DAY)[0]).toMatchObject({ kind: "review", topic: "b" });
    const reviewed = applyEvent(ctx, failed, { type: "review", at: T0 + 2 * DAY, topic: "b", correct: 3, total: 3 });
    expect(frontier(planner, reviewed)).toEqual(["c", "s"]);
    expect(remedialTopics(planner, reviewed)).toEqual([]);
  });
  it("teaches a key prerequisite again when its remedial reviews fail twice in a row", () => {
    const s0 = learnedState(["a", "b"]);
    const failed = applyEvent(ctx, s0, { type: "lesson", at: T0 + DAY, topic: "c", passed: false, asked: 4, correct: 1, kp: 1 });
    expect(failed.topics.c).toMatchObject({ failedKp: 1, failures: 1 });
    const review = (at: number): EngineEvent => ({ type: "review", at, topic: "b", correct: 1, total: 3, passed: false });
    const once = applyEvent(ctx, failed, review(T0 + 2 * DAY));
    expect(once.topics.b).toMatchObject({ remedialMisses: 1 });
    expect(once.topics.b!.reteach).toBeUndefined();
    // The failed review was a repetition, so c is tried again; it fails elsewhere and b's review fails again.
    expect(frontier(planner, once)).toEqual(["c", "s"]);
    const failedAgain = applyEvent(ctx, once, { type: "lesson", at: T0 + 3 * DAY, topic: "c", passed: false, asked: 4, correct: 1, kp: 0 });
    const missed = applyEvent(ctx, failedAgain, review(T0 + 4 * DAY));
    expect(missed.topics.b).toMatchObject({ learned: true, reteach: true, remedialMisses: 2 });
    // b is taught again first; c waits for it, and b is no longer offered as a review.
    expect(frontier(planner, missed)).toEqual(["b", "s"]);
    expect(remedialTopics(planner, missed)).toEqual([]);
    expect(nextTasks(planner, missed, T0 + 2 * DAY).find((x) => x.kind === "lesson")).toEqual({ kind: "lesson", topic: "b" });
    // Failing it again is a failed repetition; c is then tried again.
    const again = applyEvent(ctx, missed, { type: "lesson", at: T0 + 5 * DAY, topic: "b", passed: false, asked: 5, correct: 2, kp: 0 });
    expect(again.topics.b).toMatchObject({ learned: true, repNum: 0, last: T0 + 5 * DAY });
    expect(again.topics.b!.reteach).toBeUndefined();
    expect(frontier(planner, again)).toEqual(["c", "s"]);
    const taught = applyEvent(ctx, missed, { type: "lesson", at: T0 + 5 * DAY, topic: "b", passed: true, asked: 4, correct: 4 });
    expect(taught.topics.b!.reteach).toBeUndefined();
    expect(taught.topics.b!.remedialMisses).toBeUndefined();
    expect(frontier(planner, taught)).toEqual(["c", "s"]);
  });
  it("teaches key prerequisites again after a second failure at the same knowledge point", () => {
    const s0 = learnedState(["a", "b"]);
    const lesson = (at: number, kp: number): EngineEvent => ({ type: "lesson", at, topic: "c", passed: false, asked: 4, correct: 1, kp });
    const once = applyEvent(ctx, s0, lesson(T0 + DAY, 0));
    const reviewed = applyEvent(ctx, once, { type: "review", at: T0 + 2 * DAY, topic: "b", correct: 3, total: 3, passed: true });
    expect(reviewed.topics.b!.reteach).toBeUndefined();
    // Failing at another knowledge point starts the count again.
    const elsewhere = applyEvent(ctx, reviewed, lesson(T0 + 3 * DAY, 1));
    expect(elsewhere.topics.c!.failures).toBe(1);
    expect(elsewhere.topics.b!.reteach).toBeUndefined();
    // A key prerequisite whose review failed since the run began is not shown to be held: it is taught again.
    const missedAgain = applyEvent(ctx, elsewhere, { type: "review", at: T0 + 4 * DAY, topic: "b", correct: 1, total: 3, passed: false });
    const twice = applyEvent(ctx, missedAgain, lesson(T0 + 5 * DAY, 1));
    expect(twice.topics.c!.failures).toBe(2);
    expect(twice.topics.b!.reteach).toBe(true);
    expect(frontier(planner, twice)[0]).toBe("b");
  });
  it("does not teach again a key prerequisite passed in a review since the run of failures began", () => {
    const s0 = learnedState(["a", "b"]);
    const lesson = (at: number): EngineEvent => ({ type: "lesson", at, topic: "c", passed: false, asked: 4, correct: 1, kp: 1 });
    const once = applyEvent(ctx, s0, lesson(T0 + DAY));
    const reviewed = applyEvent(ctx, once, { type: "review", at: T0 + 2 * DAY, topic: "b", correct: 3, total: 3, passed: true });
    expect(reviewed.topics.b!.passedAt).toBe(T0 + 2 * DAY);
    // The gap is in the knowledge point itself: nothing is taught again, and c is tried once more, at once, since b
    // was passed in a review since the run began and needs no remedial review again.
    const twice = applyEvent(ctx, reviewed, lesson(T0 + 3 * DAY));
    expect(twice.topics.c).toMatchObject({ failures: 2, failingSince: T0 + DAY });
    expect(twice.topics.b!.reteach).toBeUndefined();
    expect(remedialTopics(planner, twice)).toEqual([]);
    expect(frontier(planner, twice)).toContain("c");
    // A review passed before the run began does not count.
    const before = applyEvent(ctx, s0, { type: "review", at: T0, topic: "b", correct: 3, total: 3, passed: true });
    const missed = applyEvent(ctx, applyEvent(ctx, before, lesson(T0 + DAY)), {
      type: "review",
      at: T0 + 2 * DAY,
      topic: "b",
      correct: 1,
      total: 3,
      passed: false,
    });
    expect(applyEvent(ctx, missed, lesson(T0 + 3 * DAY)).topics.b!.reteach).toBe(true);
  });
  it("does not teach again a key prerequisite answered right on a quiz since the run of failures began", () => {
    const s0 = learnedState(["a", "b"]);
    const lesson = (at: number): EngineEvent => ({ type: "lesson", at, topic: "c", passed: false, asked: 5, correct: 2, kp: 1 });
    const once = applyEvent(ctx, s0, lesson(T0 + DAY));
    const quizzed = applyEvent(ctx, once, { type: "quiz", at: T0 + 2 * DAY, results: [{ topic: "b", correct: true }] });
    expect(quizzed.topics.b!.passedAt).toBe(T0 + 2 * DAY);
    const twice = applyEvent(ctx, quizzed, lesson(T0 + 3 * DAY));
    expect(twice.topics.b!.reteach).toBeUndefined();
    // A quiz answer missed shows nothing held: b is taught again.
    const missed = applyEvent(ctx, once, { type: "quiz", at: T0 + 2 * DAY, results: [{ topic: "b", correct: false }] });
    expect(applyEvent(ctx, missed, lesson(T0 + 3 * DAY)).topics.b!.reteach).toBe(true);
  });
  it("sets a lesson failed three times at one knowledge point aside until two other lessons are learned", () => {
    const s0 = learnedState(["a", "b"]);
    const failedAt = T0 + 3 * DAY;
    const c = { learned: false, repNum: 0, last: failedAt, speed: 1, explicitReviews: 0, failedAt, failedKp: 1 };
    // b was reviewed since the failure, so c no longer waits for it.
    const b = { ...s0.topics.b!, last: failedAt + DAY };
    const twice: LearnerState = { ...s0, topics: { ...s0.topics, b, c: { ...c, failures: 2 } } };
    expect(frontier(planner, twice)).toEqual(["c", "s"]);
    const thrice: LearnerState = { ...twice, topics: { ...twice.topics, c: { ...c, failures: 3 } } };
    expect(setAside(planner, thrice, "c")).toBe(true);
    expect(frontier(planner, thrice)).toEqual(["s", "c"]);
    expect(nextTasks(planner, thrice, failedAt + DAY, 2).filter((x) => x.kind === "lesson")[0]).toEqual({ kind: "lesson", topic: "s" });
    // With no other lesson left, it is still offered; once two others are learned since it failed, it is back in its place.
    const one = applyEvent(ctx, thrice, { type: "lesson", at: failedAt + 2 * DAY, topic: "s", passed: true, asked: 4, correct: 4 });
    expect(frontier(planner, one)).toEqual(["c"]);
    expect(setAside(planner, one, "c")).toBe(true);
    const two: LearnerState = { ...one, topics: { ...one.topics, z: { ...one.topics.a!, learnedAt: failedAt + 3 * DAY } } };
    expect(setAside(planner, two, "c")).toBe(false);
  });
  it("updates speed and counts reviews", () => {
    const s = applyEvent(ctx, learnedState(["a"]), { type: "review", at: T0 + DAY, topic: "a", correct: 1, total: 3 });
    expect(s.topics.a!.explicitReviews).toBe(1);
    expect(s.topics.a!.speed).toBeCloseTo(0.8 + 0.2 * (0.5 + 1 / 3));
    expect(s.topics.a!.repNum).toBe(0);
    expect(s.xp).toBe(0);
  });
  it("replays to the same state", () => {
    const events: EngineEvent[] = [
      { type: "placed", at: T0, course: "course", known: ["a"], tested: ["a"] },
      { type: "lesson", at: T0 + DAY, topic: "b", passed: true, asked: 6, correct: 5 },
      { type: "review", at: T0 + 3 * DAY, topic: "a", correct: 2, total: 3 },
      {
        type: "quiz",
        at: T0 + 4 * DAY,
        results: [
          { topic: "a", correct: true },
          { topic: "b", correct: false },
        ],
      },
    ];
    let s = initialState;
    for (const e of events) s = applyEvent(ctx, s, e);
    expect(replay(ctx, events, initialState)).toEqual(s);
    expect(s.quizzes).toBe(1);
    expect(s.xpAtLastQuiz).toBe(s.xp);
  });
});

describe("starting over", () => {
  const placed = applyEvent(ctx, initialState, { type: "placed", at: T0, course: "course", known: ["a", "b"], tested: ["b"] });
  const worked = [
    { type: "lesson", at: T0 + DAY, topic: "c", passed: true, asked: 4, correct: 4 },
    { type: "quiz", at: T0 + 2 * DAY, results: [{ topic: "a", correct: true }] },
    { type: "reading", at: T0 + 2 * DAY, passage: "p", correct: 1, total: 1 },
  ] as const satisfies readonly EngineEvent[];
  const before = replay(ctx, worked, placed);

  it("retakes a diagnostic by forgetting only what it placed", () => {
    const e = retakeEvent(planner, before, T0 + 3 * DAY);
    expect(e).toEqual({ type: "retake", at: T0 + 3 * DAY, course: "course", forgotten: ["a", "b"] });
    const s = applyEvent(ctx, before, e);
    expect(Object.keys(s.topics)).toEqual(["c"]);
    expect(s.diagnosed).toEqual([]);
    expect(diagnosticDue(planner, s)).toBe(true);
    expect(nextTasks(planner, s, T0 + 3 * DAY)).toEqual([{ kind: "diagnostic" }]);
    expect([s.xp, s.xpAtLastQuiz, s.quizzes, s.read]).toEqual([before.xp, before.xpAtLastQuiz, before.quizzes, before.read]);
  });
  it("keeps on a retake what another course's diagnostic placed", () => {
    const earlier = applyEvent(ctx, before, { type: "placed", at: T0 + 2 * DAY, course: "earlier", known: ["d"], tested: [] });
    expect(earlier.topics.d).toMatchObject({ placed: true, placedIn: "earlier" });
    expect(retakeEvent(planner, earlier, T0 + 3 * DAY).forgotten).toEqual(["a", "b"]);
    // A topic placed before the course was recorded counts as the course's own.
    const { placedIn: _, ...unrecorded } = earlier.topics.d!;
    const legacy = { ...earlier, topics: { ...earlier.topics, d: unrecorded } };
    expect(retakeEvent(planner, legacy, T0 + 3 * DAY).forgotten).toEqual(["a", "b", "d"]);
  });
  it("resets the subject's knowledge and keeps the record of work", () => {
    const s = applyEvent(ctx, { ...before, blowOffs: 2 }, { type: "reset", at: T0 + 3 * DAY });
    expect(s.topics).toEqual({});
    expect(s.diagnosed).toEqual([]);
    expect(s.blowOffs).toBe(0);
    expect(s.reviewsSinceLesson).toBe(0);
    expect([s.xp, s.xpAtLastQuiz, s.quizzes, s.read, s.readingXp]).toEqual([
      before.xp,
      before.xpAtLastQuiz,
      before.quizzes,
      before.read,
      before.readingXp,
    ]);
    expect(nextTasks(planner, s, T0 + 3 * DAY)).toEqual([{ kind: "diagnostic" }]);
  });
});

describe("tasks", () => {
  it("starts with the diagnostic", () => {
    expect(nextTasks(planner, initialState, T0)).toEqual([{ kind: "diagnostic" }]);
  });
  it("offers each course's diagnostic once, over the topics not yet known", () => {
    const other = { ...learnedState(["a", "b"]), diagnosed: ["other-course"] };
    expect(nextTasks(planner, other, T0)).toEqual([{ kind: "diagnostic" }]);
    expect(diagnosticCandidates(planner, other)).toEqual(planner.scope.topics.filter((t) => t !== "a" && t !== "b"));
    const all = { ...learnedState(planner.scope.topics.filter((t) => !planner.scope.assumed.has(t))), diagnosed: [] };
    expect(diagnosticDue(planner, all)).toBe(false);
  });
  it("offers the frontier, treating the mastery floor as known", () => {
    const s = { ...initialState, diagnosed: ["course"] };
    expect(frontier(planner, s)).toEqual(["a"]);
    expect(frontier(planner, learnedState(["a"]))).toEqual(["b", "s"]);
  });
  it("compresses due reviews into one review of an encompassing topic", () => {
    const s = learnedState(["a", "b", "c", "d"]);
    const now = T0 + 3 * DAY;
    const due = dueTopics(planner, s, now);
    expect(new Set(due)).toEqual(new Set(["a", "b", "c", "d"]));
    const reviews = compressReviews(planner, s, due, new Set());
    // Through d, a is encompassed with weight 1 · 1 · 0.5, enough to count as covered.
    expect(reviews).toEqual([{ kind: "review", topic: "d", covers: ["d", "c", "b", "a"] }]);
    const lowered = { ...planner, params: { ...planner.params, minCoverWeight: 0.6 } };
    expect(compressReviews(lowered, s, due, new Set()).map((r) => r.kind === "review" && r.topic)).toEqual(["d", "a"]);
  });
  it("lets lessons repair the due topics they encompass", () => {
    const s = learnedState(["a", "b", "c"]);
    const tasks = nextTasks(planner, s, T0 + 3 * DAY);
    expect(tasks).toEqual([
      { kind: "lesson", topic: "d" },
      { kind: "lesson", topic: "s" },
    ]);
  });
  it("keeps a share of lessons when many reviews are due", () => {
    const s = learnedState(["a", "b", "c", "d", "e", "f"]);
    const tasks = nextTasks(planner, s, T0 + 30 * DAY, 4);
    expect(tasks.filter((t) => t.kind === "lesson").length).toBeGreaterThanOrEqual(1);
    expect(tasks.length).toBeLessThanOrEqual(4);
  });
  it("puts a lesson first after four reviews in a row", () => {
    const s = learnedState(["a", "b", "c", "d", "e", "f"]);
    const now = T0 + 30 * DAY;
    expect(nextTasks(planner, s, now)[0]?.kind).toBe("review");
    let after = s;
    for (let i = 0; i < 4; i++) after = applyEvent(ctx, after, { type: "review", at: now, topic: "a", correct: 1, total: 3 });
    expect(after.reviewsSinceLesson).toBe(4);
    expect(nextTasks(planner, after, now)[0]?.kind).toBe("lesson");
    const lesson = applyEvent(ctx, after, { type: "lesson", at: now, topic: "g", passed: false, asked: 5, correct: 1 });
    expect(lesson.reviewsSinceLesson).toBe(0);
  });
  it("offers a quiz every 150 XP once enough topics are learned", () => {
    const s = learnedState(["a", "b", "c", "d"]);
    expect(quizDue(planner, { ...s, xp: 149 })).toBe(false);
    expect(quizDue(planner, { ...s, xp: 150 })).toBe(true);
    expect(nextTasks(planner, { ...s, xp: 150 }, T0)[0]).toEqual({ kind: "quiz" });
  });
  it("quizzes recent topics first", () => {
    const s = learnedState(["a", "b", "c", "d", "e"]);
    const topics = { ...s.topics, e: { ...s.topics.e!, learnedAt: T0 + DAY } };
    const plan = quizPlan(planner, { ...s, topics }, createRng(3));
    expect(plan).toHaveLength(5);
    expect(plan).toContain("e");
  });
  it("counts as recent only topics taught in lessons, not those a diagnostic placed together", () => {
    const placed = { ...newTopicState(T0 + DAY, 1, 1, false), placed: true };
    const topics = {
      a: newTopicState(T0, 0, 1, false),
      s: newTopicState(T0, 0, 1, false),
      b: placed,
      c: placed,
      d: placed,
      e: placed,
    };
    const four = { ...planner, params: { ...p, quizQuestions: 4 } };
    for (let seed = 1; seed <= 5; seed++) {
      const plan = quizPlan(four, { ...initialState, diagnosed: ["course"], topics }, createRng(seed));
      expect(plan).toHaveLength(4);
      expect(plan).toEqual(expect.arrayContaining(["a", "s"]));
    }
  });
  it("samples the older topics from the course's own before its foundations", () => {
    const scoped = { ...planner, params: { ...p, quizQuestions: 2 }, scope: { ...planner.scope, inCourse: new Set(["f", "g", "s"]) } };
    const placed = { ...newTopicState(T0 + DAY, 1, 1, false), placed: true };
    const topics = { a: newTopicState(T0, 0, 1, false), b: placed, c: placed, s: placed };
    for (let seed = 1; seed <= 5; seed++)
      expect([...quizPlan(scoped, { ...initialState, diagnosed: ["course"], topics }, createRng(seed))].sort()).toEqual(["a", "s"]);
  });
  it("leaves the topics of the last quiz and the topics a chosen one tests for later", () => {
    const s = learnedState(["a", "b", "c", "d", "e", "f", "g"]);
    const recent = (t: string, days: number) => ({ ...s.topics[t]!, learnedAt: T0 + days * DAY });
    const topics = { ...s.topics, g: recent("g", 3), f: recent("f", 2) };
    // g encompasses f fully, so a quiz of four asks g but not f.
    const four = { ...planner, params: { ...p, quizQuestions: 4 } };
    const plan = quizPlan(four, { ...s, topics }, createRng(1));
    expect(plan).toContain("g");
    expect(plan).not.toContain("f");
    const lastQuiz = { at: T0, topics: ["g", "a"], correct: 2, followUps: [] };
    const next = quizPlan(four, { ...s, topics, lastQuiz }, createRng(1));
    expect(next).not.toContain("g");
    expect(next).not.toContain("a");
  });
  it("reviews the topics missed on a quiz at once, then offers a retake that pays for what it improves", () => {
    const s = learnedState(["a", "b", "c", "d"]);
    const results = ["a", "b", "c", "d"].map((topic) => ({ topic, correct: topic !== "b" }));
    const quizzed = applyEvent(ctx, { ...s, xp: 150 }, { type: "quiz", at: T0, results });
    expect(quizzed.lastQuiz).toMatchObject({ topics: ["a", "b", "c", "d"], correct: 3, followUps: ["b"] });
    const tasks = nextTasks(planner, quizzed, T0);
    expect(tasks[0]).toMatchObject({ kind: "review", topic: "b" });
    expect(tasks.some((t) => t.kind === "quiz")).toBe(false);
    const reviewed = applyEvent(ctx, quizzed, { type: "review", at: T0, topic: "b", correct: 3, total: 3, passed: true });
    expect(reviewed.lastQuiz?.followUps).toEqual([]);
    const offered = nextTasks(planner, reviewed, T0);
    expect(offered.at(-1)).toEqual({ kind: "quiz", retake: true });
    expect([...quizPlan(planner, reviewed, createRng(2), true)].sort()).toEqual(["a", "b", "c", "d"]);
    const retaken = applyEvent(ctx, reviewed, {
      type: "quiz",
      at: T0,
      results: results.map((r) => ({ ...r, correct: true })),
      retake: true,
    });
    expect(retaken.lastQuiz?.retaken).toBe(true);
    expect(retaken.quizzes).toBe(quizzed.quizzes);
    expect(retaken.xpAtLastQuiz).toBe(quizzed.xpAtLastQuiz);
    expect(nextTasks(planner, retaken, T0).some((t) => t.kind === "quiz")).toBe(false);
  });
});

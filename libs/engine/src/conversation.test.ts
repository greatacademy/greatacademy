import { compileSubject, same, type TopicDef, t } from "@ga/content";
import { describe, expect, it } from "vitest";

import { applyEvent, type EngineContext, type EngineEvent, replay } from "./events.ts";
import { courseScope, engineGraph } from "./graph.ts";
import { defaultParams } from "./params.ts";
import { initialState, type LearnerState, newTopicState, studyXp } from "./state.ts";
import { conversationCandidates, nextTasks, type Planner, quizDue, readingDue, xpSinceQuiz } from "./tasks.ts";
import { eventXp } from "./xp.ts";

const T0 = Date.UTC(2026, 0, 1);
const DAY = 24 * 3600_000;

function topic(id: string, prerequisites: string[]): TopicDef {
  return {
    id,
    title: t(id, id),
    summary: t(id, id),
    prerequisites,
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      {
        id: "kp",
        title: same("k"),
        explanation: same("e"),
        generate: () => ({
          prompt: same("Type it."),
          answer: { checker: "text", expected: ["hello"], input: { kind: "text" } },
          solution: same("s"),
          canonical: "hello",
        }),
      },
    ],
  };
}

function talk(id: string) {
  return {
    id,
    tutor: "conversation",
    title: same(id),
    task: same("Ask for a book."),
    scenario: "You are a librarian.",
    opening: "Hello!",
    minutes: 5,
    goals: ["Ask for a book."],
    criteria: [{ id: "asks", version: "1", question: "Does the learner ask for a book?", judge: "conversation", quoteWhenMet: false }],
  };
}

// Unit 1 (a, b) closes with talk-1; unit 2 (c, d) with talk-2.
const subject = compileSubject({
  id: "test",
  title: same("Test"),
  topics: [topic("a", []), topic("b", ["a"]), topic("c", ["b"]), topic("d", ["c"])],
  conversations: [talk("talk-1"), talk("talk-2")],
  courses: [
    {
      id: "course",
      title: same("Course"),
      description: same("Course"),
      masteryFloor: [],
      conversations: ["talk-1", "talk-2"],
      units: [
        { title: same("U1"), modules: [{ title: same("M1"), topics: ["a", "b"] }], conversation: "talk-1" },
        { title: same("U2"), modules: [{ title: same("M2"), topics: ["c", "d"] }], conversation: "talk-2" },
      ],
    },
  ],
  mark: "T",
  hue: 200,
  checkers: [],
});
const graph = engineGraph(subject.graph);
const ctx: EngineContext = { params: defaultParams, graph };
const planner: Planner = { params: defaultParams, graph, scope: courseScope(graph, subject.courses.get("course")!) };

/** taught is a diagnosed learner who learned the given topics in lessons and was placed in the placed ones. */
function taught(lessons: string[], placed: string[] = []): LearnerState {
  const topics = Object.fromEntries([
    ...lessons.map((id) => [id, newTopicState(T0, 1, 1, false)] as const),
    ...placed.map((id) => [id, newTopicState(T0, 1, 1, true)] as const),
  ]);
  return { ...initialState, diagnosed: ["course"], topics };
}

const ended = (conversation: string, met: number, extra: Partial<Extract<EngineEvent, { type: "conversation" }>> = {}): EngineEvent => ({
  type: "conversation",
  at: T0 + DAY,
  conversation,
  minutes: 5,
  met,
  criteria: 4,
  ...extra,
});

describe("conversations", () => {
  it("close a unit once its topics are learned, at least one in a lesson", () => {
    expect(conversationCandidates(planner, taught(["a"]))).toEqual([]);
    expect(conversationCandidates(planner, taught(["a", "b"]))).toEqual(["talk-1"]);
    expect(conversationCandidates(planner, taught(["a", "b", "c", "d"]))).toEqual(["talk-1", "talk-2"]);
    // A unit placed whole by the diagnostic does not offer its conversation.
    expect(conversationCandidates(planner, taught(["c", "d"], ["a", "b"]))).toEqual(["talk-2"]);
  });

  it("come last, beyond the limit, and only when playable", () => {
    const s = taught(["a", "b"]);
    const without = nextTasks(planner, s, T0, 2);
    expect(without.some((x) => x.kind === "conversation")).toBe(false);
    const offered = nextTasks(planner, s, T0, 2, undefined, new Set(["talk-1"]));
    expect(offered.slice(0, -1)).toEqual(without);
    expect(offered.at(-1)).toEqual({ kind: "conversation", conversation: "talk-1" });
    // The first playable candidate: one that cannot be had now gives way to the next.
    const both = taught(["a", "b", "c", "d"]);
    expect(nextTasks(planner, both, T0, 6, undefined, new Set(["talk-2"])).at(-1)).toEqual({
      kind: "conversation",
      conversation: "talk-2",
    });
  });

  it("are never offered during the diagnostic", () => {
    const s = { ...taught(["a", "b"]), diagnosed: [] };
    expect(nextTasks(planner, s, T0, 6, undefined, new Set(["talk-1", "talk-2"]))).toEqual([{ kind: "diagnostic" }]);
  });

  it("earn the minutes they last when done, a little when half the criteria are met, and nothing below", () => {
    const s = taught(["a", "b"]);
    expect(eventXp(ctx, s, ended("talk-1", 4))).toBe(5);
    expect(eventXp(ctx, s, ended("talk-1", 2))).toBe(1);
    expect(eventXp(ctx, s, ended("talk-1", 1))).toBe(0);
  });

  it("are done once every criterion is met, and come back until then", () => {
    const s = taught(["a", "b"]);
    const tried = applyEvent(ctx, s, ended("talk-1", 3));
    expect(tried.talked).toBeUndefined();
    expect(conversationCandidates(planner, tried)).toEqual(["talk-1"]);
    const done = applyEvent(ctx, tried, ended("talk-1", 4));
    expect(done.talked).toEqual(["talk-1"]);
    expect(conversationCandidates(planner, done)).toEqual([]);
    expect(done.xp).toBe(s.xp + 1 + 5);
  });

  it("are skipped for good, with nothing earned or lost", () => {
    const s = taught(["a", "b"]);
    const skipped = applyEvent(ctx, s, { type: "skip", at: T0, conversation: "talk-1" });
    expect(skipped.skipped).toEqual(["talk-1"]);
    expect(conversationCandidates(planner, skipped)).toEqual([]);
    expect([skipped.xp, skipped.blowOffs, skipped.topics]).toEqual([s.xp, s.blowOffs, s.topics]);
  });

  it("change neither the topics, the run of reviews, the next quiz nor the share of reading", () => {
    const s = { ...taught(["a", "b"]), xp: 100, xpAtLastQuiz: 60, reviewsSinceLesson: 2, readingXp: 19 };
    const after = replay(ctx, [ended("talk-1", 4), ended("talk-2", 4)], s);
    expect(after.topics).toEqual(s.topics);
    expect(after.reviewsSinceLesson).toBe(2);
    expect(after.xp).toBe(110);
    expect(after.conversationXp).toBe(10);
    expect(studyXp(after)).toBe(100);
    expect(xpSinceQuiz(after)).toBe(40);
    expect(quizDue(planner, after)).toBe(quizDue(planner, s));
    expect(readingDue(planner, after)).toBe(readingDue(planner, s));
  });

  it("set the next quiz from the XP without them", () => {
    const s = applyEvent(ctx, { ...taught(["a", "b"]), xp: 100 }, ended("talk-1", 4));
    const quizzed = applyEvent(ctx, s, { type: "quiz", at: T0 + 2 * DAY, results: [{ topic: "a", correct: true }] });
    expect(quizzed.xpAtLastQuiz).toBe(studyXp(quizzed));
    expect(xpSinceQuiz(quizzed)).toBe(0);
  });

  it("in which the learner said nothing are blown off", () => {
    const s = { ...taught(["a", "b"]), xp: 50, blowOffs: 6 };
    const after = applyEvent(ctx, s, ended("talk-1", 0, { blownOff: true }));
    expect(after.xp).toBe(48);
    expect(after.blowOffs).toBe(7);
    expect(after.conversationXp).toBe(0);
  });
});

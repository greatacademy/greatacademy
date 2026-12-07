import { compileSubject, type PassageDef, t } from "@ga/content";
import { compileChinese } from "@ga/content-chinese";
import { compileEnglish, english } from "@ga/content-english";
import { compileMath } from "@ga/content-math";
import { engineGraph } from "@ga/engine";
import { describe, expect, it } from "vitest";

import { type Experience, simulate } from "./simulate.ts";

const subject = compileMath();
const runs = (ability: number, xpPerDay: number) =>
  Array.from({ length: 10 }, (_, i) => simulate(subject, "algebra-foundations", { ability, xpPerDay }, i + 1));
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

describe("simulated students of English", () => {
  const english = compileEnglish();
  const course = (ability: number, xpPerDay: number) =>
    Array.from({ length: 5 }, (_, i) => simulate(english, "english-grade-1", { ability, xpPerDay }, i + 1));

  it("finish the broad course with fewer explicit reviews than a math course of its breadth", { timeout: 240_000 }, () => {
    const typical = course(0.85, 30);
    expect(typical.every((r) => r.finished)).toBe(true);
    const math = Array.from({ length: 5 }, (_, i) => simulate(subject, "3rd-grade-math", { ability: 0.85, xpPerDay: 30 }, i + 1));
    expect(mean(typical.map((r) => r.reviewsPerTopic))).toBeLessThan(mean(math.map((r) => r.reviewsPerTopic)));
  });

  it("let struggling students finish", { timeout: 120_000 }, () => {
    expect(course(0.7, 20).every((r) => r.finished)).toBe(true);
  });
});

describe("simulated students with passages to read", () => {
  const courseId = "english-grade-1";
  const passage = (i: number): PassageDef => ({
    id: `story-${i}`,
    title: t(`Story ${i}`, `故事 ${i}`),
    body: "The dog ran to the park and the cat sat on the wall.",
    topics: [],
    xp: 5,
    questions: [
      {
        prompt: t("Who ran?", "谁跑了？"),
        right: t("The dog", "狗"),
        wrong: [t("The cat", "猫")],
        solution: t("The dog ran.", "狗跑了。"),
      },
    ],
  });
  const reading = compileSubject({
    ...english,
    lexicon: ["the", "dog", "ran", "to", "park", "and", "cat", "sat", "on", "wall"].map((word) => ({ word })),
    reading: [{ id: "stories", title: t("Stories", "故事"), passages: Array.from({ length: 200 }, (_, i) => passage(i)) }],
    courses: english.courses.map((c) => ({
      ...c,
      reading: c.id === courseId ? ["stories"] : [],
      // The units' own reading units are replaced by the stories too.
      units: c.units.map(({ reading: _, ...unit }) => unit),
    })),
  });
  const run = (seed: number) => simulate(reading, courseId, { ability: 0.85, xpPerDay: 30 }, seed);

  it("give reading about its share of the XP and still finish the course", { timeout: 120_000 }, () => {
    const r = run(1);
    expect(r.finished).toBe(true);
    expect(r.passages).toBeGreaterThan(0);
    expect(r.readingXp / r.xp).toBeGreaterThan(0.1);
    expect(r.readingXp / r.xp).toBeLessThan(0.25);
  });

  it("are deterministic for a seed", { timeout: 120_000 }, () => {
    expect(run(2)).toEqual(run(2));
  });
});

describe("a student placed after an earlier course", () => {
  // The student learned Algebra Foundations in lessons and knows the foundations of Algebra I but for one branch,
  // feet and meters and what follows from it. The diagnostic seldom asks about foundations; what the state shows of
  // them lets it infer the rest, so the student is taught the gap and not years of school they already know.
  const graph = engineGraph(subject.graph);
  const algebra = subject.courses.get("algebra-i")!;
  const before = subject.courses.get("algebra-foundations")!;
  const gap = new Set(["feet-and-meters", ...(graph.descendants.get("feet-and-meters") ?? [])]);
  const student = {
    ability: 0.85,
    xpPerDay: 30,
    learned: before.topics.filter((t) => algebra.foundations.includes(t)),
    knows: algebra.foundations.filter((t) => !gap.has(t)),
  };

  it("starts the course after a few lessons on foundations", { timeout: 120_000 }, () => {
    const runs = Array.from({ length: 8 }, (_, i) => simulate(subject, "algebra-i", student, i + 1, 10));
    expect(Math.max(...runs.map((r) => r.foundationLessons))).toBeLessThanOrEqual(10);
  });
});

describe("simulated students", () => {
  it("are deterministic for a seed", () => {
    expect(simulate(subject, "algebra-foundations", { ability: 0.85, xpPerDay: 30 }, 7)).toEqual(
      simulate(subject, "algebra-foundations", { ability: 0.85, xpPerDay: 30 }, 7),
    );
  });

  it("finish the course with about one explicit review per topic or fewer", () => {
    const typical = runs(0.85, 30);
    expect(typical.every((r) => r.finished)).toBe(true);
    expect(mean(typical.map((r) => r.reviewsPerTopic))).toBeLessThanOrEqual(1);
  });

  it("let struggling students finish, with more practice", () => {
    const struggling = runs(0.7, 20);
    expect(struggling.every((r) => r.finished)).toBe(true);
    expect(mean(struggling.map((r) => r.reviewsPerTopic))).toBeGreaterThan(mean(runs(0.85, 30).map((r) => r.reviewsPerTopic)));
  });

  it("let struggling students finish a broad course, without being held in reviews", { timeout: 180_000 }, () => {
    // The students are placed: they know what the course builds on, as after the diagnostic.
    const knows = [...(subject.courses.get("prealgebra")?.foundations ?? [])];
    const prealgebra = Array.from({ length: 3 }, (_, i) => simulate(subject, "prealgebra", { ability: 0.7, xpPerDay: 20, knows }, i + 1));
    expect(prealgebra.every((r) => r.finished)).toBe(true);
    expect(Math.max(...prealgebra.map((r) => r.reviewsPerTopic))).toBeLessThan(7);
  });

  it("skip what the diagnostic finds the student knows", () => {
    const knows = ["integers-and-opposites", "absolute-value", "adding-integers", "subtracting-integers"];
    const placed = mean(
      Array.from({ length: 10 }, (_, i) => simulate(subject, "algebra-foundations", { ability: 0.85, xpPerDay: 30, knows }, i + 1).lessons),
    );
    expect(placed).toBeLessThan(mean(runs(0.85, 30).map((r) => r.lessons)));
  });
});

// What a learner should never meet (docs/engine-field-notes.md §1). The bounds marked open are what the engine does
// today, not what it should: they keep it from getting worse, and are lowered to 0 as each is mended.
describe("what a learner meets", () => {
  const most = (runs: { experience: Experience }[], k: keyof Experience) => Math.max(...runs.map((r) => r.experience[k]));
  const all = (runs: { experience: Experience }[], k: keyof Experience) => runs.reduce((n, r) => n + r.experience[k], 0);
  const foundations = [...(subject.courses.get("algebra-i")?.foundations ?? [])];
  // Weak at some steps whatever their prerequisites, as at writing a character from memory, and better with each attempt.
  const weak = { share: 0.15, ability: 0.4, gain: 0.08 };

  it("a typical student is never taught again what they hold, nor held in reviews", () => {
    const typical = runs(0.85, 30);
    expect(all(typical, "retaughtHeld")).toBe(0);
    expect(most(typical, "reviewsInARow")).toBeLessThanOrEqual(4);
    // Open: the same lesson up to three times in a day.
    expect(most(typical, "sameLessonInADay")).toBeLessThanOrEqual(3);
  });

  it("a student weak at some steps of mathematics is not taught again what they hold", { timeout: 120_000 }, () => {
    const students = Array.from({ length: 6 }, (_, i) =>
      simulate(subject, "algebra-foundations", { ability: 0.85, xpPerDay: 30, weak }, i + 1, 120),
    );
    expect(students.every((r) => r.finished)).toBe(true);
    expect(all(students, "retaughtHeld")).toBe(0);
    // Open: the same lesson up to four times in a day, for one student in six.
    expect(most(students, "sameLessonInADay")).toBeLessThanOrEqual(4);
  });

  it("a student weak at some steps of Chinese meets a lesson at most as often as today", { timeout: 300_000 }, () => {
    const chinese = compileChinese();
    const students = Array.from({ length: 6 }, (_, i) =>
      simulate(chinese, "chinese-grade-1", { ability: 0.9, xpPerDay: 30, weak }, i + 1, 60),
    );
    // Open: a group of characters held is taught again once in six students, a lesson comes up to five times in a day,
    // and fails four times in a row at one step before it is set aside.
    expect(all(students, "retaughtHeld")).toBeLessThanOrEqual(1);
    expect(most(students, "sameLessonInADay")).toBeLessThanOrEqual(5);
    expect(most(students, "failuresAtOneStep")).toBeLessThanOrEqual(4);
  });

  it("a student who knows the foundations is taught none the diagnostic did not speak against", { timeout: 120_000 }, () => {
    const placed = Array.from({ length: 6 }, (_, i) =>
      simulate(subject, "algebra-i", { ability: 0.85, xpPerDay: 30, knows: foundations }, i + 1, 30),
    );
    expect(all(placed, "unfoundedFoundationLessons")).toBe(0);
  });

  it("a careless student who knows the foundations starts with the course, not with foundations", { timeout: 240_000 }, () => {
    // Four answers in five right on what is known, in the diagnostic, with and without a retake on the third day.
    const careless = { ability: 0.85, xpPerDay: 30, knows: foundations, diagnostic: { known: 0.8, unknown: 0.05 } };
    const once = Array.from({ length: 6 }, (_, i) => simulate(subject, "algebra-i", careless, i + 1, 30));
    const again = Array.from({ length: 6 }, (_, i) => simulate(subject, "algebra-i", { ...careless, retakeOn: 2 }, i + 1, 30));
    // In the first month none is taught a foundation no answer spoke against, and each starts with the course itself.
    for (const students of [once, again]) {
      expect(most(students, "unfoundedFoundationLessons")).toBe(0);
      expect(Math.max(...students.map((r) => r.foundationLessons))).toBe(0);
    }
  });
});

// By Heart (docs/by-heart.md §9): what a learner should never meet in it, and what it does to the reviews of batches.
describe("students who keep their items by heart", () => {
  it("are asked nothing untaught and nothing twice in a day, and review fewer batches", { timeout: 600_000 }, () => {
    const chinese = compileChinese();
    const student = { ability: 0.85, xpPerDay: 30 };
    const run = (byHeart?: number) => simulate(chinese, "chinese-grade-1", { ...student, ...(byHeart && { byHeart }) }, 1, 60);
    const without = run();
    const twice = run(2);
    expect(without.byHeart).toBeUndefined();
    expect(twice.byHeart).toMatchObject({ untaught: 0, twice: 0 });
    // Two sessions a day hold what falls due, but for a day now and then.
    expect(twice.byHeart!.beyond).toBeLessThanOrEqual(2);
    expect(twice.byHeart!.kept).toBeGreaterThan(300);
    // Its answers review topics, and the path asks fewer reviews of its own.
    expect(twice.byHeart!.reviews).toBeGreaterThan(0);
    // Its minutes come out of the day, so fewer lessons are learned in the same days, with fewer reviews for each.
    expect(twice.reviewsPerTopic).toBeLessThan(without.reviewsPerTopic);
    const once = run(1);
    expect(once.byHeart).toMatchObject({ untaught: 0, twice: 0 });
  });
});

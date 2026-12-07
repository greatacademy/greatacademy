import { describe, expect, it } from "vitest";

import { compileSubject } from "./compile.ts";
import { handPriced, priceTopics, readingWords, renderPrices, stalePrices, standardMinutes, standardXp } from "./pricing.ts";
import { same, t } from "./text.ts";
import type { CourseDef, Problem, SubjectDef, TopicDef } from "./types.ts";

const problem = (words: string): Problem => ({
  prompt: same(words),
  answer: { checker: "text", expected: ["1"], input: { kind: "text" } },
  solution: same(words),
  canonical: "1",
  wrong: ["2"],
});

function topic(id: string, extra: Partial<TopicDef> = {}): TopicDef {
  return {
    id,
    title: t(id, id),
    summary: t(id, id),
    prerequisites: [],
    encompasses: [],
    knowledgePoints: [
      {
        id: `${id}-kp`,
        title: t("K", "K"),
        explanation: same(Array(120).fill("w").join(" ")),
        generate: () => problem(Array(50).fill("w").join(" ")),
      },
    ],
    ...extra,
  };
}

const course = (topics: string[], extra: Partial<CourseDef> = {}): CourseDef => ({
  id: "c",
  title: t("C", "C"),
  description: t("C", "C"),
  units: [{ title: t("U", "U"), modules: [{ title: t("M", "M"), topics }] }],
  ...extra,
});

const subject = (topics: TopicDef[], courses: CourseDef[] = [course(topics.map((x) => x.id))]): SubjectDef => ({
  id: "test",
  title: t("T", "T"),
  mark: "T",
  hue: 200,
  topics,
  courses,
  checkers: [],
});

describe("pricing a topic", () => {
  it("counts a formula as one word, a Chinese character as half, and leaves out markup and pinyin", () => {
    expect(readingWords("Solve $x^2 + 1 = 5$ now.")).toBe(3);
    expect(readingWords("<ruby>第<rt>dì</rt>一<rt>yī</rt></ruby>步")).toBe(1.5);
    expect(readingWords("See ![a cat](cat.webp) here")).toBe(2);
  });

  it("adds the reading of the lesson to the working of the fewest problems that pass it", () => {
    // 120 words of explanation and a 100-word example read at 120 a minute, then two problems of 100 words worked at
    // 100 a minute, each answered in half a minute.
    expect(standardMinutes(topic("a"), { locale: "en", pace: 1 })).toBeCloseTo(1 + 100 / 120 + 2 * (1 + 0.5));
    expect(standardMinutes(topic("a", { practiceOnly: true }), { locale: "en", pace: 1 })).toBeCloseTo(3);
    expect(standardMinutes(topic("a"), { locale: "en", pace: 1.5 })).toBeCloseTo(1.5 * (1 + 100 / 120 + 3));
    expect(standardXp(topic("a"), { locale: "en", pace: 1 })).toBe(5);
  });

  it("prices each topic by the first course that has it, and the compiler takes the subject's prices", () => {
    const def = subject([topic("a"), topic("b")], [course(["a"], { pace: 2 }), course(["a", "b"], { id: "d" })]);
    expect(priceTopics(def)).toEqual({ a: 10, b: 5 });
    expect(compileSubject({ ...def, prices: { a: 7, b: 5 } }).topics.get("a")!.xp).toBe(7);
    expect(compileSubject(def).topics.get("a")!.xp).toBe(10);
  });

  it("finds prices gone stale and topics priced by hand that are not judged", () => {
    const def = subject([topic("a"), topic("b", { xp: 9 })]);
    expect(handPriced(def)).toEqual(["b"]);
    expect(stalePrices({ ...def, prices: { a: 5 } })).toEqual([]);
    expect(stalePrices({ ...def, prices: { a: 4, c: 1 } })).toEqual(["a", "c"]);
    expect(renderPrices({ a: 5 })).toContain(`  "a": 5,`);
  });
});

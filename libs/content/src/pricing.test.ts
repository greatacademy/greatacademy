import { describe, expect, it } from "vitest";

import { compileSubject } from "./compile.ts";
import {
  handPriced,
  passageMinutes,
  readingWords,
  renderPrices,
  stalePrices,
  standardMinutes,
  standardPrices,
  standardXp,
} from "./pricing.ts";
import { same, t } from "./text.ts";
import type { CourseDef, InputSpec, PassageDef, Problem, SubjectDef, TopicDef } from "./types.ts";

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

  it("gives a text a model judges the time of composing its fewest words, a talk its preparing and saying, and an essay one text", () => {
    const writing = (input: InputSpec, canonical: string): TopicDef =>
      topic("w", {
        practiceOnly: true,
        criteria: [],
        knowledgePoints: [
          {
            id: "w-kp",
            title: t("K", "K"),
            explanation: same("e"),
            generate: () => ({
              prompt: same(""),
              answer: { checker: "writing", expected: {}, input, judged: { criteria: [] } },
              solution: same(""),
              canonical,
            }),
          },
        ],
      });
    const options = { locale: "en", pace: 1 } as const;
    // 60 words at 6 a minute, twice; 60 characters count as 30 words; a talk of 90 seconds takes 4.5 minutes.
    expect(standardMinutes(writing({ kind: "writing", minWords: 60, maxChars: 900 }, "a b c"), options)).toBeCloseTo(20);
    expect(standardMinutes(writing({ kind: "writing", minWords: 60, maxChars: 900 }, "我们今天去公园"), options)).toBeCloseTo(10);
    expect(standardMinutes(writing({ kind: "writing", minWords: 2, maxChars: 900 }, "a b"), options)).toBeCloseTo(2);
    const talk: InputSpec = { kind: "writing", minWords: 60, maxChars: 900, spoken: "en-US", maxSeconds: 90 };
    expect(standardMinutes(writing(talk, "a"), options)).toBeCloseTo(9);
    expect(standardMinutes({ ...writing({ kind: "writing", minWords: 60, maxChars: 900 }, "a"), essay: true }, options)).toBeCloseTo(10);
  });

  it("prices a passage by reading its body and choosing an answer to each question", () => {
    const passage: PassageDef = {
      id: "p",
      title: t("P", "P"),
      body: Array(240).fill("w").join(" "),
      topics: [],
      questions: [{ prompt: same("w w w w w"), right: same("w w"), wrong: [same("w w w")], solution: same("w") }],
    };
    // 240 words at 120 a minute, then 10 words of question and options at 100 a minute and a quarter minute to choose.
    expect(passageMinutes(passage, { locale: "en", pace: 1 })).toBeCloseTo(2 + 0.1 + 0.25);
    const def: SubjectDef = {
      ...subject([topic("a")], [course(["a"], { reading: ["r"], pace: 2 })]),
      reading: [{ id: "r", title: t("R", "R"), passages: [passage, { ...passage, id: "q", xp: 3 }] }],
    };
    expect(standardPrices(def)).toEqual({ a: 10, p: 5 });
    expect(handPriced(def)).toEqual(["q"]);
  });

  it("prices each topic by the first course that has it, and the compiler takes the subject's prices", () => {
    const def = subject([topic("a"), topic("b")], [course(["a"], { pace: 2 }), course(["a", "b"], { id: "d" })]);
    expect(standardPrices(def)).toEqual({ a: 10, b: 5 });
    expect(compileSubject({ ...def, prices: { a: 7, b: 5 } }).topics.get("a")!.xp).toBe(7);
    expect(compileSubject(def).topics.get("a")!.xp).toBe(10);
  });

  it("finds prices gone stale and topics priced by hand", () => {
    const def = subject([topic("a"), topic("b", { xp: 9 })]);
    expect(handPriced(def)).toEqual(["b"]);
    expect(stalePrices({ ...def, prices: { a: 5 } })).toEqual([]);
    expect(stalePrices({ ...def, prices: { a: 4, c: 1 } })).toEqual(["a", "c"]);
    expect(renderPrices({ a: 5 })).toContain(`  "a": 5,`);
  });
});

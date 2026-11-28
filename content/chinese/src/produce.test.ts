import { createRng } from "@ga/content";
import { describe, expect, it } from "vitest";

import { chinese } from "./index.ts";

/** typedBy tells whether a knowledge point's problems are answered by typing characters or pinyin. */
const typedBy = (p: { answer: { checker: string; input?: unknown } }): boolean =>
  (p.answer.checker === "hanzi" || p.answer.checker === "pinyin") && (p.answer.input as { kind?: string } | undefined)?.kind === "text";

describe("producing, not only recognizing", () => {
  const defs = new Map(chinese.topics.map((t) => [t.id, t]));
  const topicsOf = (id: string) => {
    const course = chinese.courses.find((c) => c.id === id)!;
    return [...new Set(course.units.flatMap((u) => u.modules.flatMap((m) => m.topics)))].map((t) => defs.get(t)!);
  };

  it("answers at least one knowledge point of every word topic of the levels by typing", () => {
    const words = chinese.topics.filter((t) => /^level-\d-words-\d\d$/.test(t.id));
    expect(words.length).toBeGreaterThan(800);
    const untyped = words.filter((t) => !t.knowledgePoints.some((kp) => typedBy(kp.generate(createRng(1)))));
    expect(untyped.map((t) => t.id)).toEqual([]);
  });

  it("answers no more than 70 percent of the knowledge points of a level by a choice", () => {
    for (let level = 1; level <= 9; level++) {
      const kps = topicsOf(`chinese-level-${level}`).flatMap((t) => t.knowledgePoints);
      const choice = kps.filter((kp) => kp.generate(createRng(1)).answer.checker === "choice").length;
      expect(choice / kps.length, `level ${level}: ${choice} of ${kps.length}`).toBeLessThanOrEqual(0.7);
    }
  }, 120_000);

  it("types pinyin in the pinyin course and teaches the neutral tone and the tone pairs", () => {
    const topics = topicsOf("chinese-pinyin");
    expect(topics.map((t) => t.id)).toEqual(expect.arrayContaining(["pinyin-neutral-tone", "pinyin-tone-pairs"]));
    const typed = topics
      .flatMap((t) => t.knowledgePoints)
      .filter((kp) => {
        const p = kp.generate(createRng(1));
        return p.answer.checker === "pinyin" && typedBy(p) && (p.listen?.length ?? 0) > 0;
      });
    expect(typed.length).toBeGreaterThanOrEqual(2);
  });
});

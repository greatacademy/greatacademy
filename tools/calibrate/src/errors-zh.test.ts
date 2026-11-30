import { describe, expect, it } from "vitest";

import { zhErrorSentences } from "./errors-zh.ts";

describe("zhErrorSentences", () => {
  const sentences = zhErrorSentences();

  it("hold at least two hundred sentences, as a speech route needs, each with a distinct id and an error that is said", () => {
    expect(sentences.length).toBeGreaterThanOrEqual(200);
    expect(new Set(sentences.map((s) => s.id)).size).toBe(sentences.length);
    expect(new Set(sentences.map((s) => s.said)).size).toBe(sentences.length);
    for (const s of sentences) {
      expect(s.said).not.toBe(s.correct);
      // The error is in characters that are said, not in punctuation.
      const han = (x: string) => x.replace(/\P{Script=Han}/gu, "");
      expect(han(s.said)).not.toBe(han(s.correct));
      expect(s.said).toMatch(/^[\p{Script=Han}，]+。$/u);
      expect(s.correct).toMatch(/^[\p{Script=Han}，]+。$/u);
    }
  });
});

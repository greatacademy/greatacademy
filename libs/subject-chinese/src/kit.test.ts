import { createRng, same, t } from "@ga/content";
import { describe, expect, test } from "vitest";

import { nestQuotes, PINYIN_HINT, typed, typedGenerator } from "./kit.ts";

describe("typedGenerator", () => {
  const why = (answer: string) => same(answer);
  const bank = [typed("绿色", "lǜ sè", ["lù sè"])];

  test("says under a pinyin field how tones are typed", () => {
    const problem = typedGenerator("pinyin", t("Write the pinyin.", "写出拼音。"), bank, why)(createRng(1));
    expect(problem.answer.input).toEqual({ kind: "text", hint: PINYIN_HINT });
  });

  test("leaves a field of characters without a hint", () => {
    const problem = typedGenerator("hanzi", t("Write the characters.", "写出汉字。"), bank, why)(createRng(1));
    expect(problem.answer.input).toEqual({ kind: "text" });
  });
});

describe("nestQuotes", () => {
  test("turns quotation marks inside quotation marks into single ones, and inside those into double ones again", () => {
    expect(nestQuotes("比如“他说：“好的。””")).toBe("比如“他说：‘好的。’”");
    expect(nestQuotes("“甲“乙“丙”乙”甲”")).toBe("“甲‘乙“丙”乙’甲”");
  });

  test("keeps quotation marks side by side, a closing mark with nothing open, and each line apart", () => {
    expect(nestQuotes("“倒”和“到”同音")).toBe("“倒”和“到”同音");
    expect(nestQuotes("好的。”")).toBe("好的。”");
    expect(nestQuotes("“没有关上\n“新的一段”")).toBe("“没有关上\n“新的一段”");
  });
});

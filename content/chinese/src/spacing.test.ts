import { describe, expect, it } from "vitest";

import { levelData } from "./hsk/data.ts";
import { idiomPinyin } from "./idioms/idioms.ts";

/**
 * WHOLE are the entries of four characters or more written as one word of pinyin by GB/T 16159: names of people,
 * places, languages and organisations, single terms, and idioms that do not divide into two halves.
 */
const WHOLE = new Set(
  "不好意思 二氧化碳 澳大利亚 西班牙语 意大利语 红十字会 心理学家 莎士比亚 诺贝尔奖 天文学家 无与伦比 伊斯兰教 手足口病 流行病学 二氧化硫 奥林匹亚 苏格拉底 亚里士多德 赫拉克利特 毕达哥拉斯 第欧根尼 维特根斯坦 不可知论 形而上学 乱七八糟".split(
    " ",
  ),
);

/** letters strips a pinyin's breaks, leaving its syllables' letters. */
const letters = (pinyin: string): string => pinyin.replace(/[ '-]/gu, "");

describe("pinyin of phrases", () => {
  const words = levelData.flatMap((l) => l.words.flat().map((w) => ({ level: l.level, w })));

  it("writes every entry of four characters or more in its words, unless it is one word", () => {
    const joined: string[] = [];
    const unlisted: string[] = [];
    for (const { level, w } of words) {
      if ([...w.word].length < 4) continue;
      const parted = w.breaks.some((b) => b !== "");
      if (!parted && !WHOLE.has(w.word)) joined.push(`level ${level}: ${w.word} ${w.written}`);
      if (parted && WHOLE.has(w.word)) unlisted.push(`level ${level}: ${w.word} ${w.written}`);
    }
    expect(joined).toEqual([]);
    expect(unlisted).toEqual([]);
  });

  it("writes words of three characters or fewer as one word", () => {
    const parted = words.filter(({ w }) => [...w.word].length < 4 && w.breaks.some((b) => b !== ""));
    expect(parted.map(({ w }) => w.word)).toEqual([]);
  });

  it("keeps the syllables of every entry and hyphens only the halves of a four-character idiom", () => {
    const wrong: string[] = [];
    for (const { level, w } of words) {
      if (letters(w.written) !== w.syllables.join("")) wrong.push(`level ${level}: ${w.word} ${w.written}`);
      const hyphens = w.breaks.filter((b) => b === "-").length;
      if (hyphens > 0 && (hyphens !== 1 || w.breaks.length !== 3 || w.breaks[1] !== "-" || w.breaks.includes(" ")))
        wrong.push(`level ${level}: ${w.word} ${w.written}`);
    }
    expect(wrong).toEqual([]);
  });

  it("writes an idiom of the word lists as the idiom courses write it", () => {
    const differ: string[] = [];
    for (const { w } of words) {
      if (!w.breaks.includes("-")) continue;
      const own = idiomPinyin(w.word, w.syllables);
      if (own !== w.written) differ.push(`${w.word} ${w.written} ≠ ${own}`);
    }
    expect(differ).toEqual([]);
  });
});

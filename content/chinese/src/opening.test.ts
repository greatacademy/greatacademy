import { readingFits } from "@ga/subject-chinese";
import { describe, expect, it } from "vitest";

import { isRecorded } from "./audio.ts";
import { readingsOf } from "./characters/readings.ts";
import { childTopicIds } from "./child.ts";
import { chinese } from "./index.ts";
import { checkedReading, isRecited, openedTexts, openText, taughtInOrder, wholeSsml } from "./opening.ts";
import { WHOLE_TEXT } from "./recitation/poems.ts";
import {
  gradeFiveSayings,
  gradeFourSayings,
  gradeOneSayings,
  gradeSixSayings,
  gradeThreeSayings,
  gradeTwoSayings,
} from "./recitation/sayings.ts";

const HAN = /\p{Script=Han}/u;
const recited = chinese.topics.filter(isRecited);
const taught = taughtInOrder(chinese.courses);
const childTopics = childTopicIds(chinese.courses);
/** sayings are the groups of sayings, some of which the textbook gives as three lines. */
const sayings = new Set(
  [gradeOneSayings, gradeTwoSayings, gradeThreeSayings, gradeFourSayings, gradeFiveSayings, gradeSixSayings].flat().map((p) => p.id),
);

/** bare is a whole text without the pinyin over it, as its characters read. */
const bare = (block: string) => block.replace(/<rt>[^<]*<\/rt>/gu, "").replace(/<[^>]*>/gu, "");

describe("the whole text that opens a recited text", () => {
  it("opens every recited poem and passage, in both locales, before any guidance", () => {
    expect(recited.length).toBeGreaterThan(250);
    for (const topic of recited) {
      for (const locale of ["en", "zh-CN"] as const) {
        const intro = topic.intro?.[locale] ?? "";
        expect(intro.search(WHOLE_TEXT), `${topic.id} ${locale}`).toBe(0);
      }
      const block = WHOLE_TEXT.exec(topic.intro!["zh-CN"])![0];
      // The block holds the title, then every line of the text the explanations quote, in order.
      const text = bare(block).replace(/\s+/gu, "");
      expect(text.startsWith(topic.title["zh-CN"]), topic.id).toBe(true);
      const lines = bare(topic.knowledgePoints[1]!.explanation["zh-CN"]).match(/^- (.+?)：/gmu) ?? [];
      expect(lines.length, topic.id).toBeGreaterThanOrEqual(sayings.has(topic.id) ? 3 : 4);
      let at = 0;
      for (const l of lines) {
        const line = l.slice(2, -1).replace(/[“”‘’《》，。？！；、：]/gu, "");
        const found = text.replace(/[“”‘’《》，。？！；、：]/gu, "").indexOf(line, at);
        expect(found, `${topic.id}: ${line}`).toBeGreaterThanOrEqual(0);
        at = found;
      }
    }
  });

  it("writes a checked reading over every character the native courses have not taught by then", () => {
    for (const topic of recited) {
      const known = taught.get(topic.id);
      expect(known, topic.id).toBeDefined();
      const o = openedTexts().get(topic.id)!;
      const plain = o.block.replace(/<ruby>[\s\S]*?<\/ruby>/gu, "").replace(/<[^>]*>/gu, "");
      const bareUntaught = [...plain].filter((c) => HAN.test(c) && !known!.has(c));
      expect(bareUntaught.join(""), topic.id).toBe("");
      for (const [char, reading] of o.readings)
        expect(readingFits(char, reading, readingsOf.get(char) ?? []), `${topic.id} ${char} ${reading}`).toBe(true);
      expect([...o.block.matchAll(/<rt>/gu)].length, topic.id).toBe(o.readings.length);
    }
  });

  it("refuses a reading the dictionary does not give", () => {
    expect(checkedReading("长", "chǎng")).toBeUndefined();
    expect(checkedReading("长", "zhǎng")).toBe("zhǎng");
    expect(checkedReading("浥", undefined)).toBe("yì");
    expect(() => openText('<div class="whole-text poem">\n<p>龘</p>\n</div>', new Set(), "test")).toThrow(/龘/u);
  });

  it("reads the whole text aloud, saying each untaught character as written over it", () => {
    const ssml = wholeSsml('<div class="whole-text poem">\n<p>题</p>\n<p>春<ruby>浥<rt>yì</rt></ruby>尘</p>\n</div>');
    expect(ssml).toContain('ph="yi 4">浥</phoneme>');
    expect(ssml).toContain('<break time="700ms"/>');
    for (const topic of recited) {
      const o = openedTexts().get(topic.id)!;
      // Grades 1 and 2 read the rest of the introduction aloud too, the whole text first.
      const zh = topic.intro?.audio?.["zh-CN"] ?? [];
      if (!childTopics.has(topic.id)) expect(zh, topic.id).toEqual([o.audio]);
      expect(topic.intro?.audio?.en, topic.id).toEqual([o.audio]);
      for (const path of [o.audio, ...zh]) expect(isRecorded(path), `${topic.id} ${path}`).toBe(true);
      expect(zh.length, topic.id).toBeGreaterThan(0);
    }
  });
});

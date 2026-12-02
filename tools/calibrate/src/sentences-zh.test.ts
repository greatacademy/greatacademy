import { describe, expect, it } from "vitest";

import { CARRIERS, sentenceChanges } from "./sentences-zh.ts";
import { syllableKeys } from "./sound-check.ts";
import { ZH_SOUND_CHANGES } from "./sounds-zh.ts";

describe("sentences of the comparison in Chinese", () => {
  it("gives every word two sentences of Han characters, each read with one syllable changed", () => {
    expect(Object.keys(CARRIERS).sort()).toEqual(ZH_SOUND_CHANGES.map((c) => c.word).sort());
    const all = sentenceChanges();
    expect(all).toHaveLength(2 * ZH_SOUND_CHANGES.length);
    for (const { change, word } of all) {
      expect(change.word).toMatch(/^\p{Script=Han}{3,}$/u);
      const right = syllableKeys(change.right);
      const changed = syllableKeys(change.changed);
      expect(right).toHaveLength([...change.word].length);
      expect(changed.filter((s, i) => s !== right[i])).toHaveLength(1);
      expect(change.right).toContain(word.right);
    }
  });

  it("reads the word's syllables in place", () => {
    const s = sentenceChanges().find((c) => c.change.word === "下午我们去买书")!;
    expect(s.change.right).toBe("xia 4 wu 3 wo 3 men 5 qu 4 mai 3 shu 1");
    expect(s.change.changed).toBe("xia 4 wu 3 wo 3 men 5 qu 4 mai 4 shu 1");
  });
});

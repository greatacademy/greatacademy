import { describe, expect, it } from "vitest";

import { SOUND_CHANGES } from "./sounds.ts";

describe("SOUND_CHANGES", () => {
  it("changes each word once, enough for a set of at least 200 clips", () => {
    expect(SOUND_CHANGES.length * 4).toBeGreaterThanOrEqual(200);
    expect(new Set(SOUND_CHANGES.map((s) => s.word)).size).toBe(SOUND_CHANGES.length);
    for (const s of SOUND_CHANGES) {
      expect(s.changed, s.word).not.toBe(s.right);
      expect(s.word, s.word).toMatch(/^[a-z]+$/u);
      // One sound changed, added or dropped: the two differ by one IPA symbol, an affricate one symbol and a length mark going with its vowel.
      const symbols = (ipa: string) => ipa.replace(/ˈ/gu, "").match(/tʃ|dʒ|.ː?/gu) ?? [];
      const [a, b] = [symbols(s.right), symbols(s.changed)];
      const differ =
        a.length === b.length
          ? a.filter((x, i) => x !== b[i]).length
          : Math.abs(a.length - b.length) === 1 &&
              (a.length > b.length ? a : b).some(
                (_, i, long) => long.filter((__, j) => j !== i).join("") === (a.length > b.length ? b : a).join(""),
              )
            ? 1
            : 2;
      expect(differ, s.word).toBe(1);
    }
  });
});

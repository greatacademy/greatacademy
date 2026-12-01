import { describe, expect, it } from "vitest";

import {
  checkSounds,
  ctcPhonemes,
  difference,
  editDistance,
  heardAsChanged,
  ipaKey,
  MIN_DIFFERENCE,
  pinyinDistance,
  pinyinHeardAsChanged,
  type SoundTake,
  samplesOf,
  syllableKeys,
} from "./sound-check.ts";

const ship = { word: "ship", right: "ʃɪp", changed: "ʃiːp" };

/** wav writes samples as a WAV of 16 kHz mono 16-bit PCM, with a chunk before the data as some writers add. */
const wav = (samples: readonly number[]) => {
  const extra = 6;
  const b = new Uint8Array(12 + 8 + 16 + 8 + extra + 8 + samples.length * 2);
  const v = new DataView(b.buffer);
  const text = (at: number, s: string) => {
    for (const [i, c] of [...s].entries()) v.setUint8(at + i, c.charCodeAt(0));
  };
  text(0, "RIFF");
  v.setUint32(4, b.length - 8, true);
  text(8, "WAVE");
  text(12, "fmt ");
  v.setUint32(16, 16, true);
  text(36, "LIST");
  v.setUint32(40, extra, true);
  text(44 + extra, "data");
  v.setUint32(48 + extra, samples.length * 2, true);
  for (const [i, s] of samples.entries()) v.setInt16(52 + extra + 2 * i, s, true);
  return b;
};

describe("sound check", () => {
  it("reads the samples of a WAV and measures how far two clips differ", () => {
    expect([...samplesOf(wav([1, -2, 300]))]).toEqual([1, -2, 300]);
    expect(difference(Int16Array.from([10, 10]), Int16Array.from([10, 10, 40]))).toBe(40 / 3);
    expect(() => samplesOf(new Uint8Array(20))).toThrow();
  });

  it("compares IPA as the recognizer writes it", () => {
    expect(ipaKey("ˈɡɝl")).toBe(ipaKey("g ɚ l"));
    expect(ipaKey("raɪt")).toBe("ɹaɪt");
    expect(editDistance("ʃiːp", "ʃɪp")).toBe(2);
    expect(editDistance("", "ab")).toBe(2);
    expect(heardAsChanged("ʃ iː p", ship)).toBe(true);
    expect(heardAsChanged("ʃ ɪ p", ship)).toBe(false);
    // Equally far from both is not heard as changed.
    expect(heardAsChanged("ʃ i p", ship)).toBe(false);
  });

  it("compares the characters heard with the syllables of a reading, tones and all", () => {
    expect(syllableKeys("lv 4 se 4")).toEqual(["lü4", "se4"]);
    const buy = { word: "买书", right: "mai 3 shu 1", changed: "mai 4 shu 1" };
    expect(pinyinHeardAsChanged("卖 书", buy)).toBe(true);
    expect(pinyinHeardAsChanged("买书。", buy)).toBe(false);
    // A character is matched by any of its readings: 行 is háng in 银行.
    expect(pinyinDistance("银行", syllableKeys("yin 2 hang 2"))).toBe(0);
    expect(pinyinHeardAsChanged("赢行", { word: "银行", right: "yin 2 hang 2", changed: "ying 2 hang 2" })).toBe(true);
    // Words in another script, or nothing heard, are no closer to either.
    expect(pinyinHeardAsChanged("tree font", { word: "吃饭", right: "chi 1 fan 4", changed: "ci 1 fan 4" })).toBe(false);
  });

  it("reads phonemes from a recognizer's scores", () => {
    const vocab = { "<pad>": 0, "|": 1, ʃ: 2, ɪ: 3, p: 4 };
    const frames = [0, 2, 2, 0, 3, 3, 4, 1, 4, 0];
    const scores = frames.flatMap((best) => Array.from({ length: 5 }, (_, v) => (v === best ? 1 : 0)));
    expect(ctcPhonemes(scores, frames.length, 5, vocab)).toBe("ʃɪp p");
  });

  it("keeps every clip read right, and a changed one only when it differs and is heard changed", async () => {
    const take = (id: string, label: boolean, samples: number[]): SoundTake => ({
      id,
      change: ship,
      label,
      twin: id.replace(/-(right|changed)-/, "-right-"),
      samples: Int16Array.from(samples),
    });
    const heard: string[] = [];
    const checks = await checkSounds(
      [
        take("ship-right-v0", true, [0, 0, 0]),
        take("ship-changed-v0", false, [0, 0, MIN_DIFFERENCE * 3 - 1]),
        take("ship-right-v1", true, [0, 0, 0]),
        take("ship-changed-v1", false, [500, 500, 500]),
        take("ship-right-v2", true, [0, 0, 0]),
        take("ship-changed-v2", false, [-500, 500, 0]),
      ],
      async (samples) => {
        heard.push(String(samples[0]));
        return samples[0] === 500 ? "ʃiːp" : "ʃɪp";
      },
    );
    expect(checks.map((c) => [c.id, c.kept])).toEqual([
      ["ship-right-v0", true],
      ["ship-changed-v0", false],
      ["ship-right-v1", true],
      ["ship-changed-v1", true],
      ["ship-right-v2", true],
      ["ship-changed-v2", false],
    ]);
    // A clip the voice did not change is never heard.
    expect(heard).toEqual(["500", "-500"]);
    await expect(checkSounds([take("ship-changed-v9", false, [1])], async () => "")).rejects.toThrow("ship-right-v9");
  });
});

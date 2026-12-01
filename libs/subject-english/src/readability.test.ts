import { describe, expect, it } from "vitest";
import { readability, syllables } from "./readability.ts";

describe("syllables", () => {
  it("counts the syllables of common words", () => {
    const cases: [string, number][] = [
      ["cat", 1],
      ["the", 1],
      ["make", 1],
      ["baked", 1],
      ["wanted", 2],
      ["boxes", 2],
      ["makes", 1],
      ["table", 2],
      ["yellow", 2],
      ["butterfly", 3],
      ["beautiful", 3],
      ["information", 4],
      ["ice-cream", 2],
      ["dog's", 1],
    ];
    for (const [word, n] of cases) expect(syllables(word), word).toBe(n);
  });
});

describe("readability", () => {
  it("gives a short, plain text a low grade and a long, dense one a high grade", () => {
    const plain = readability("The cat sat on the mat. The dog ran to the cat. They had fun.");
    expect(plain.sentences).toBe(3);
    expect(plain.words).toBe(15);
    expect(plain.grade).toBeLessThan(1);
    const dense = readability(
      "The constitutional convention deliberated extensively regarding the appropriate distribution of governmental authority among the legislative, executive and judicial institutions.",
    );
    expect(dense.sentences).toBe(1);
    expect(dense.grade).toBeGreaterThan(16);
  });

  it("follows the formula", () => {
    const r = readability("I like my red ball. It is big and round. We play with it every day.");
    expect(r.grade).toBe(Math.round((0.39 * (r.words / r.sentences) + 11.8 * (r.syllables / r.words) - 15.59) * 10) / 10);
  });

  it("counts a last sentence without its mark, and a text with no words as grade 0", () => {
    expect(readability("Up the hill we go").sentences).toBe(1);
    expect(readability("Up the hill. We go").sentences).toBe(2);
    expect(readability("").grade).toBe(0);
  });
});

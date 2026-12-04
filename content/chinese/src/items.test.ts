import { generateProblem, type ItemDef, itemProblems, type Problem } from "@ga/content";
import { describe, expect, it } from "vitest";

import { classicalPassages } from "./classical/index.ts";
import { compileChinese } from "./index.ts";
import { characterItemId } from "./items.ts";
import { recitedPoems } from "./recitation/index.ts";
import { strokeCount } from "./strokes/hand.ts";

// The items kept by heart (docs/by-heart.md §2): every face of an item asks that item and no other of its batch.
describe("items", { timeout: 300_000 }, () => {
  const subject = compileChinese();
  const items = [...subject.items.values()];
  const asked = (item: ItemDef, face: "recognize" | "recall" | "produce", n: number): Problem[] =>
    itemProblems(subject, { item: item.id, face, n }).map((ref) => generateProblem(subject, ref));
  // A text of grades 1 and 2 carries pinyin over its characters.
  const plain = (text: string): string => text.replace(/<rt>.*?<\/rt>/gu, "").replace(/<[^>]+>/gu, "");
  const chosen = (p: Problem): string => {
    const { input } = p.answer;
    if (input.kind !== "choice") throw new Error("not a choice");
    return input.options[Number(p.canonical)]!["zh-CN"];
  };

  it("holds every character of the native grades and every recited text, once", () => {
    const characters = items.filter((i) => i.kind === "character");
    const texts = items.filter((i) => i.kind === "text");
    expect(characters.length).toBeGreaterThan(3400);
    expect(characters.filter((i) => i.faces.some((f) => f.face === "produce")).length).toBe(3000);
    expect(texts.length).toBe(recitedPoems.length + classicalPassages.length);
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
  });

  it("asks a character, and no other of its batch, from each of its faces", () => {
    const characters = items.filter((i) => i.kind === "character");
    // Every seventh character, which reaches every place of a batch of 12 and of 10, at seven askings each.
    for (const item of characters.filter((_, i) => i % 7 === 0)) {
      const char = item.card.text;
      expect(item.id).toBe(characterItemId(char));
      for (let n = 0; n < 7; n++) {
        const [reading] = asked(item, "recognize", n);
        expect(reading!.prompt["zh-CN"], `${char} recognize ${n}`).toContain(`**${char}**`);
        const [apart] = asked(item, "recall", n);
        expect(chosen(apart!), `${char} recall ${n}`).toBe(char);
        if (!item.faces.some((f) => f.face === "produce")) continue;
        const [written] = asked(item, "produce", n);
        const { input } = written!.answer;
        expect(input.kind === "strokes" && input.strokes, `${char} produce ${n}`).toBe(strokeCount(char));
        expect(input.kind === "strokes" && input.trace, `${char} is written from memory`).toBeUndefined();
        expect(written!.solution["zh-CN"], `${char} produce ${n}`).toContain(char);
      }
    }
  });

  it("asks a text's lines, and all of them in order when it is asked whole", () => {
    const poems = new Map([...recitedPoems, ...classicalPassages].map((p) => [p.topic.id, p.poem]));
    for (const item of items.filter((i) => i.kind === "text")) {
      const poem = poems.get(item.id)!;
      const lines = new Set(poem.lines.map((l) => l.text));
      for (let n = 0; n < 3; n++) {
        const [meaning] = asked(item, "recognize", n);
        expect(lines.has(chosen(meaning!)), `${item.id} recognize ${n}`).toBe(true);
        const recalled = asked(item, "recall", n);
        expect(recalled.length).toBe(Math.min(3, poem.lines.length));
        for (const p of recalled) expect(plain(p.prompt["zh-CN"]), `${item.id} recall ${n}`).toContain(`《${poem.title["zh-CN"]}》`);
      }
      if (!item.faces.some((f) => f.face === "produce")) continue;
      for (const n of [0, 2]) {
        const whole = asked(item, "produce", n);
        expect(
          whole.map((p) => p.canonical),
          `${item.id} whole ${n}`,
        ).toEqual(poem.lines.map((l) => l.text));
        expect(whole[0]!.prompt["zh-CN"]).toContain("第一句");
        for (const p of whole.slice(1)) expect(p.prompt["zh-CN"]).toContain("的下一句");
      }
    }
  });
});

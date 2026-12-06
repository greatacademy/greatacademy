import { generateProblem, type ItemDef, itemProblems, type Problem } from "@ga/content";
import { describe, expect, it } from "vitest";

import { isRecorded } from "./audio.ts";
import { classicalPassages } from "./classical/index.ts";
import { idiomsByGrade } from "./idioms/index.ts";
import { compileChinese } from "./index.ts";
import { characterItemId, wordItemId } from "./items.ts";
import { levelOneWordBatches } from "./level-1/plan.ts";
import { levelTwoPlan } from "./level-2/plan.ts";
import { levelThreePlan } from "./level-3/plan.ts";
import { levelFourPlan } from "./level-4/plan.ts";
import { levelFivePlan } from "./level-5/plan.ts";
import { levelSixPlan } from "./level-6/plan.ts";
import { levelSevenPlan } from "./level-7/plan.ts";
import { levelEightPlan } from "./level-8/plan.ts";
import { levelNinePlan } from "./level-9/plan.ts";
import { recitedPoems } from "./recitation/index.ts";
import { strokeCount } from "./strokes/hand.ts";
import { wordBatches } from "./words/index.ts";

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

  it("plays a recording made of every word and character", () => {
    const unheard = items
      .filter((i) => i.kind !== "text")
      .filter((i) => !i.card.audio?.length || !i.card.audio.every(isRecorded))
      .map((i) => i.card.text);
    expect(unheard).toEqual([]);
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

  it("asks a word, and no other of its batch, from each of its faces", () => {
    const words = items.filter((i) => i.kind === "word");
    expect(new Set(words.map((i) => i.id)).size).toBe(words.length);
    for (const item of words) {
      expect(item.id).toBe(wordItemId(item.card.text));
      // A topic gives an item at most one of each face.
      expect(new Set(item.faces.map((f) => `${f.face} ${f.topic}`)).size, item.id).toBe(item.faces.length);
    }
    // A word a native batch and a level both teach has the faces of both: two of the batch, three of the level.
    const shared = words.filter((i) => new Set(i.faces.map((f) => f.topic)).size > 1);
    expect(shared.length).toBeGreaterThan(300);
    for (const item of shared) {
      const level = item.faces.filter((f) => f.topic.startsWith("level-"));
      expect(new Set(item.faces.map((f) => f.topic)).size, item.id).toBe(2);
      expect(
        level.map((f) => f.face),
        item.id,
      ).toEqual(["recognize", "recall", "produce"]);
      expect(
        item.faces.filter((f) => !f.topic.startsWith("level-")).map((f) => f.face),
        item.id,
      ).toEqual(["recognize", "recall"]);
    }
    // Each source's batches, by the prefix of their topics' ids: the words of each, in order.
    const levels = [
      levelOneWordBatches,
      ...[levelTwoPlan, levelThreePlan, levelFourPlan, levelFivePlan, levelSixPlan, levelSevenPlan, levelEightPlan, levelNinePlan].map(
        (p) => p.wordBatches,
      ),
    ];
    const sources: readonly (readonly [string, readonly (readonly string[])[]])[] = [
      ["words-", wordBatches.map((b) => b.words.map((w) => w.text))],
      ["idioms-", idiomsByGrade.flatMap((g) => g.batches.map((b) => b.idioms.map((i) => i.text)))],
      ...levels.map((batches, l) => [`level-${l + 1}-words-`, batches.map((b) => b.map((w) => w.word))] as const),
    ];
    const sentencesOf = new Map<string, readonly string[]>([
      ...wordBatches.flatMap((b) => b.words.map((w) => [w.text, w.sentences] as const)),
      ...idiomsByGrade.flatMap((g) => g.batches.flatMap((b) => b.idioms.map((i) => [i.text, i.sentences] as const))),
    ]);
    const meaningOf = new Map<string, string>([
      ...wordBatches.flatMap((b) => b.words.map((w) => [`${b.topic.id} ${w.text}`, w.meaning["zh-CN"]] as const)),
      ...idiomsByGrade.flatMap((g) =>
        g.batches.flatMap((b) => b.idioms.map((i) => [`${b.topic.id} ${i.text}`, i.meaning["zh-CN"]] as const)),
      ),
      ...levels.flatMap((batches, l) =>
        batches.flatMap((batch, b) =>
          batch.map((w) => [`level-${l + 1}-words-${String(b + 1).padStart(2, "0")} ${w.word}`, w.meaning["zh-CN"]] as const),
        ),
      ),
    ]);
    const readingOf = new Map(levels.flatMap((batches) => batches.flatMap((b) => b.map((w) => [w.word, w.written] as const))));
    for (const [prefix, batches] of sources) {
      const total = batches.flat().length;
      expect(total, prefix).toBeGreaterThan(0);
      // Every word of the source has its item.
      for (const word of batches.flat()) expect(subject.items.has(wordItemId(word)), word).toBe(true);
      // One word of each batch, its place moving on by one from batch to batch, so that every place of a batch is reached.
      const places = new Set<number>();
      for (const [b, batch] of batches.entries()) {
        const place = b % batch.length;
        const word = batch[place]!;
        const item = subject.items.get(wordItemId(word))!;
        expect(item.kind).toBe("word");
        expect(item.card.text).toBe(word);
        // A word other topics teach too has their faces as well; here it is asked from the faces of this source's topic.
        const faces = item.faces.filter((f) => f.topic.startsWith(prefix));
        expect(
          faces.map((f) => f.face),
          word,
        ).toEqual(prefix.startsWith("level-") ? ["recognize", "recall", "produce"] : ["recognize", "recall"]);
        expect(new Set(faces.map((f) => f.topic)).size, word).toBe(1);
        places.add(place);
        for (const face of faces) {
          // Five askings pass through every round of a bank of four rounds and come back to the first.
          for (let n = 0; n < 5; n++) {
            const [p, ...rest] = itemProblems(subject, { item: item.id, face: face.face, topic: face.topic, n }).map((ref) =>
              generateProblem(subject, ref),
            );
            const at = `${word} ${face.kp} ${n}`;
            expect(rest.length, at).toBe(0);
            if (face.kp.endsWith("-reading")) {
              expect(plain(p!.prompt["zh-CN"]).split("\n"), at).toContain(`> ${word}`);
              expect(chosen(p!), at).toBe(readingOf.get(word));
            } else if (face.kp.endsWith("-meaning")) {
              // The meaning shown is the one this topic gives the word, which another topic may word differently.
              const meaning = meaningOf.get(`${face.topic} ${word}`);
              expect(meaning, at).toBeDefined();
              expect(plain(p!.prompt["zh-CN"]), at).toContain(meaning);
              expect(chosen(p!), at).toBe(word);
            } else if (face.kp.endsWith("-use")) {
              expect(
                sentencesOf.get(word)!.some((s) => plain(p!.prompt["zh-CN"]).includes(s)),
                at,
              ).toBe(true);
              expect(chosen(p!), at).toBe(word);
            } else {
              expect(face.kp.endsWith("-writing"), at).toBe(true);
              expect(face.face).toBe("produce");
              expect(p!.answer.checker, at).toBe("hanzi");
              expect(p!.answer.expected, at).toEqual([word]);
              expect(p!.listen, at).toEqual(item.card.audio);
              expect(p!.prompt["zh-CN"], at).not.toContain(word);
            }
          }
        }
      }
      expect(places.size, prefix).toBe(Math.max(...batches.map((b) => b.length)));
    }
  });
});

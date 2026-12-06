import { generateProblem, type ItemDef, type ItemFaceDef, itemProblems, type Problem } from "@ga/content";
import { describe, expect, it } from "vitest";

import { compileEnglish } from "./index.ts";
import { englishItems, wordItemId } from "./items.ts";
import { banksOf, wordsOf } from "./levels/words.ts";
import { batchSpecOf } from "./native/batch.ts";
import { nativePacks } from "./native/index.ts";
import type { Pack } from "./pack.ts";
import { englishPacks, levelPacks } from "./packs.ts";

// The items kept by heart (docs/by-heart.md §2): every face of a word's item asks that word and no other of its batch.
describe("items", { timeout: 300_000 }, () => {
  const subject = compileEnglish();
  const items = [...subject.items.values()];
  const ASKINGS = 5;
  const chosen = (p: Problem): string => {
    const { input } = p.answer;
    if (input.kind !== "choice") throw new Error("not a choice");
    return input.options[Number(p.canonical)]!.en;
  };
  const typed = (p: Problem): string => {
    if (p.answer.input.kind !== "text") throw new Error("not typed");
    return p.canonical;
  };
  const isTyped = (p: Problem): boolean => p.answer.input.kind === "text";

  /** expectAsked checks that a problem of a face is about the item, by the builder of the face's topic. */
  const expectAsked = (item: ItemDef, f: ItemFaceDef, p: Problem, at: string) => {
    const point = f.kp.startsWith(`${f.topic}-`) ? f.kp.slice(f.topic.length + 1) : f.kp;
    const spec = batchSpecOf(f.topic);
    if (banksOf(f.topic)) {
      const word = wordsOf(f.topic).find((w) => wordItemId(w.head) === item.id)!;
      const spellings = word.spellings.map((s) => s.toLowerCase());
      if (point === "meaning") {
        // The word for a meaning is chosen, or from B2 on typed from its first letter, which is the harder face.
        expect(isTyped(p) ? typed(p) : chosen(p), at).toBe(word.head);
        expect(p.prompt["zh-CN"], at).toContain(`> ${word.meaning["zh-CN"]}`);
        expect(f.face, at).toBe(isTyped(p) ? "recall" : "recognize");
        expect(isTyped(p), at).toBe(/^(b2|c1|c2)-/.test(f.topic));
      } else if (point === "complete") {
        expect(spellings, at).toContain(chosen(p).toLowerCase());
        expect(f.face, at).toBe(/^(b2|c1|c2)-/.test(f.topic) ? "recognize" : "recall");
      } else {
        expect(point, at).toBe("spell");
        expect(spellings, at).toContain(typed(p).toLowerCase());
        expect(p.prompt.en, at).toContain(`It means: ${word.meaning.en}.`);
      }
    } else if (spec) {
      const word = spec.words.find((w) => wordItemId(w.word) === item.id)!;
      if (point === "meanings") {
        expect(p.prompt.en, at).toContain(`**${word.word}**`);
        expect(chosen(p), at).toBe(word.meaning[0]);
      } else if (point === "use") expect(chosen(p), at).toBe(word.word);
      else {
        expect(point, at).toBe("spelling");
        expect(typed(p), at).toBe(word.word);
        expect(p.answer.expected, at).toEqual([word.word]);
      }
    } else throw new Error(`${at}: ${f.topic} is no batch of words`);
  };

  /** facesOf are the faces a vocabulary topic gives each of its words, as `face kp`, easiest first. */
  const facesOf = (topic: string): readonly string[] =>
    batchSpecOf(topic)
      ? [`recognize ${topic}-meanings`, `recall ${topic}-use`, `produce ${topic}-spelling`]
      : /^(b2|c1|c2)-/.test(topic)
        ? ["recognize complete", "recall meaning", "produce spell"]
        : ["recognize meaning", "recall complete", "produce spell"];

  /**
   * expectItem checks the item of a word a topic teaches: its faces from that topic are the topic's three, and every
   * face, from this topic and from any other that teaches the word, asks the word as its own topic does, at several
   * askings. It gives the item.
   */
  const expectItem = (head: string, topic: string): ItemDef => {
    const item = subject.items.get(wordItemId(head));
    expect(item, `${topic}: ${head}`).toBeDefined();
    expect(item!.kind).toBe("word");
    expect(item!.card.text).toBe(head);
    expect(
      item!.faces.filter((f) => f.topic === topic).map((f) => `${f.face} ${f.kp}`),
      `${topic}: ${head}`,
    ).toEqual(facesOf(topic));
    for (const f of item!.faces)
      for (let n = 0; n < ASKINGS; n++) {
        const refs = itemProblems(subject, { item: item!.id, face: f.face, topic: f.topic, n });
        expect(refs.length).toBe(1);
        expect(refs[0]!.topic).toBe(f.topic);
        expectAsked(item!, f, generateProblem(subject, refs[0]!), `${item!.id} ${f.face} of ${f.topic} ${n}`);
      }
    return item!;
  };

  /**
   * sampled are words of the batches given, as places in their batches: one of each batch, the place moving on by one
   * from batch to batch, and every word of the first batch of each size, so that every place of every size is reached.
   */
  const sampled = (batches: readonly (readonly [topic: string, heads: readonly string[]])[]): (readonly [string, string])[] => {
    const sizes = new Set<number>();
    return batches.flatMap(([topic, heads], b) => {
      const whole = !sizes.has(heads.length);
      sizes.add(heads.length);
      return (whole ? heads : [heads[b % heads.length]!]).map((head) => [topic, head] as const);
    });
  };
  const topicsOf = (pack: Pack): readonly string[] => [...new Set(pack.vocabulary.map((b) => b.topic))];
  const headsOf = (topic: string): readonly string[] =>
    banksOf(topic) ? wordsOf(topic).map((w) => w.head) : (batchSpecOf(topic)?.words.map((w) => w.word) ?? []);
  const wordTopics = [...new Set(englishPacks.flatMap(topicsOf))].filter((topic) => headsOf(topic).length > 0);

  it("has one item for each id, in kebab case, each with a meaning", () => {
    const listed = englishItems();
    expect(listed.length).toBeGreaterThan(7000);
    expect(new Set(listed.map((i) => i.id)).size).toBe(listed.length);
    expect(items.length).toBe(listed.length);
    for (const item of listed) {
      expect(item.id).toMatch(/^word-[a-z0-9]+(?:-[a-z0-9]+)*$/u);
      expect(item.id).toBe(wordItemId(item.card.text));
      expect(item.kind).toBe("word");
      expect(item.card.gloss, item.id).toBeDefined();
      expect(item.card.sayLang).toBe("en-US");
      expect(item.faces.length, item.id).toBeGreaterThan(0);
      // At most one face of a kind from a topic.
      expect(new Set(item.faces.map((f) => `${f.face} ${f.topic}`)).size, item.id).toBe(item.faces.length);
    }
  });

  it("gives every word taught an item of its own, with the three faces of every topic that teaches it", () => {
    const taughtBy = new Map<string, string[]>();
    for (const topic of wordTopics) for (const head of headsOf(topic)) taughtBy.set(head, [...(taughtBy.get(head) ?? []), topic]);
    // Head words that differ, even by a capital, a hyphen or an accent, never share an item.
    expect(new Set([...taughtBy.keys()].map(wordItemId)).size).toBe(taughtBy.size);
    expect(items.length).toBe(taughtBy.size);
    let shared = 0;
    for (const [head, topics] of taughtBy) {
      const item = subject.items.get(wordItemId(head));
      expect(item?.card.text, head).toBe(head);
      expect(
        item!.faces.map((f) => `${f.topic} ${f.face} ${f.kp}`),
        head,
      ).toEqual(topics.flatMap((topic) => facesOf(topic).map((face) => `${topic} ${face}`)));
      if (topics.length > 1) shared++;
    }
    expect(shared).toBeGreaterThan(1000);
  });

  for (const [level, pack] of levelPacks)
    it(`asks a word of ${level}, and no other of its batch, from each of its faces`, () => {
      const batches = topicsOf(pack)
        .filter((topic) => banksOf(topic))
        .map((topic) => [topic, wordsOf(topic).map((w) => w.head)] as const);
      expect(batches.length).toBeGreaterThan(10);
      let whole = 0;
      for (const [topic, head] of sampled(batches)) {
        const item = expectItem(head, topic);
        expect(item.card.gloss!["zh-CN"]).not.toBe(item.card.gloss!.en);
        whole++;
      }
      expect(whole).toBeGreaterThan(10);
    });

  it("asks a word of a batch of a native course, and no other of its batch, from each of its faces", () => {
    const batches = nativePacks
      .flatMap(topicsOf)
      .filter((topic) => batchSpecOf(topic))
      .map((topic) => [topic, batchSpecOf(topic)!.words.map((w) => w.word)] as const);
    expect(batches.length).toBeGreaterThan(400);
    let whole = 0;
    let shared = 0;
    for (const [topic, head] of sampled(batches)) {
      // A word a level teaches too has that level's faces as well, each asked from its own topic.
      if (expectItem(head, topic).faces.some((f) => f.topic !== topic)) shared++;
      whole++;
    }
    expect(whole).toBeGreaterThan(400);
    expect(shared).toBeGreaterThan(50);
  });

  it("asks every word of the batches of academic words of the native courses from each of its faces", () => {
    const topics = nativePacks.flatMap(topicsOf).filter((topic) => topic.startsWith("academic-words-") && batchSpecOf(topic));
    expect(topics.length).toBeGreaterThan(5);
    let asked = 0;
    for (const topic of topics)
      for (const w of batchSpecOf(topic)!.words) {
        expectItem(w.word, topic);
        asked++;
      }
    expect(asked).toBe(10 * topics.length);
  });

  it("keeps apart words that differ by a capital, a hyphen or an accent", () => {
    expect(wordItemId("March")).toBe("word-4d-arch");
    expect(wordItemId("march")).toBe("word-march");
    expect(wordItemId("check-in")).toBe("word-check-2d-in");
    expect(wordItemId("check in")).toBe("word-check-in");
    expect(wordItemId("attaché")).toBe("word-attach-e9");
    for (const head of ["March", "march", "check-in", "check in", "attach", "attaché"])
      expect(subject.items.get(wordItemId(head))?.card.text).toBe(head);
  });

  it("asks a word two topics teach from the topic named, and from the first without one", () => {
    const item = items.find((i) => new Set(i.faces.map((f) => f.topic)).size > 1)!;
    const topics = [...new Set(item.faces.map((f) => f.topic))];
    for (const topic of topics) expect(itemProblems(subject, { item: item.id, face: "produce", topic, n: 0 })[0]!.topic).toBe(topic);
    expect(itemProblems(subject, { item: item.id, face: "produce", n: 0 })[0]!.topic).toBe(topics[0]);
  });

  it("gives every word an American and a British reading, each with a recording where the word has one", () => {
    const words = items.filter((i) => i.kind === "word");
    const unread = words.filter(
      (i) => i.card.accents?.map((a) => a.lang).join() !== "en-US,en-GB" || i.card.accents.some((a) => !/^\/.+\/$/u.test(a.reading)),
    );
    expect(unread.map((i) => i.card.text)).toEqual([]);
    const unheard = words.filter((i) => i.card.audio?.length && i.card.accents?.some((a) => !a.audio?.length));
    expect(unheard.map((i) => i.card.text)).toEqual([]);
  });
});

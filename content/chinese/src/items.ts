// The items of Chinese kept by heart (docs/by-heart.md §8): each character of the native grades, asked from its
// recognition batch and, once written, from its writing batch; and each recited text. A face is a knowledge point's
// generator held to the item: the banks of these topics go item by item within each round, so an item's place in its
// batch gives the seeds that ask it.

import { type ItemDef, type ItemFaceDef, t } from "@ga/content";

import { recognitionByGrade } from "./characters/index.ts";
import type { CharacterEntry } from "./characters/recognition.ts";
import { CHILD_SEEDS, childTopicIds } from "./child.ts";
import { classicalPassages } from "./classical/index.ts";
import { chineseCourses } from "./courses.ts";
import { illustrations } from "./illustrations.ts";
import { openedTexts } from "./opening.ts";
import { textPicture } from "./pictures.ts";
import { recitedPoems } from "./recitation/index.ts";
import type { Poem } from "./recitation/poems.ts";
import { handwritingByGrade } from "./strokes/writing.ts";

/** ROUNDS is how often a character batch's banks go through its characters: once for each of a character's three words. */
const ROUNDS = 3;

/** characterItemId is the id of a character's item, from its code point, which never changes. */
export const characterItemId = (char: string): string => `char-${char.codePointAt(0)!.toString(16)}`;

/** children are the topics of grades 1 and 2, whose generators draw from a bounded run of seeds (child.ts). */
const children: ReadonlySet<string> = childTopicIds(chineseCourses);

/**
 * inBatch is the face of the item at place i of a batch of n, asked by a knowledge point of the batch's topic. A topic of
 * grades 1 and 2 turns a seed s into the seed (s mod CHILD_SEEDS) + 1 before its bank is walked, so its seeds are those
 * of its bounded run that land on the item.
 */
const inBatch = (face: ItemFaceDef["face"], topic: string, kp: string, i: number, n: number): ItemFaceDef => {
  const places = Array.from({ length: ROUNDS }, (_, r) => r * n + i);
  const period = ROUNDS * n;
  if (!children.has(topic)) return { face, topic, kp: `${topic}-${kp}`, seeds: places, period };
  const seeds = Array.from({ length: CHILD_SEEDS }, (_, s) => s).filter((s) => places.includes((s + 1) % period));
  return { face, topic, kp: `${topic}-${kp}`, seeds, period: CHILD_SEEDS };
};

/** characterItems are the characters of the native grades: read and told apart in their recognition batch, written from memory in their writing batch. */
function characterItems(): readonly ItemDef[] {
  const written = new Map<string, ItemFaceDef>();
  for (const g of handwritingByGrade)
    for (const b of g.batches)
      b.entries.forEach((e, i) => {
        written.set(e.char, inBatch("produce", b.topic.id, "writing", i, b.entries.length));
      });
  const seen = new Set<string>();
  const out: ItemDef[] = [];
  for (const g of recognitionByGrade)
    for (const b of g.batches)
      b.entries.forEach((e: CharacterEntry, i) => {
        if (seen.has(e.char)) return;
        seen.add(e.char);
        const n = b.entries.length;
        const words = e.words.map((w) => (w.reading === e.reading ? w.text : `${w.text}（${w.reading}）`)).join("、");
        const produce = written.get(e.char);
        out.push({
          id: characterItemId(e.char),
          kind: "character",
          card: { text: e.char, reading: e.reading, details: t(words, words), say: e.words[0].text, sayLang: "zh-CN" },
          faces: [
            inBatch("recognize", b.topic.id, "reading", i, n),
            inBatch("recall", b.topic.id, "writing", i, n),
            ...(produce ? [produce] : []),
          ],
        });
      });
  return out;
}

/** RECALL_LINES is how many lines one asking of a text's recall holds. */
const RECALL_LINES = 3;

/**
 * textItem is a recited text: its lines' meanings recognized, a few lines recalled from their neighbors, and every line
 * given in order, the first from the title and each next from the one before. A text of grades 1 and 2 is put together
 * from tiles, whose bank leaves out some cues, so it is not asked whole.
 */
function textItem(poem: Poem, topic: string, tiles: boolean, drawn: ReadonlySet<string>): ItemDef {
  const n = poem.lines.length;
  // The typed bank (poemTopic): n − 1 next lines, n − 1 lines before, the first, the last, then n half lines.
  const first = 2 * (n - 1);
  const whole: ItemFaceDef = {
    face: "produce",
    topic,
    kp: `${topic}-lines`,
    seeds: [first, ...Array.from({ length: n - 1 }, (_, i) => i)],
    period: 3 * n,
    questions: n,
    inOrder: true,
  };
  const title = poem.title["zh-CN"];
  const lines = poem.lines.map((l) => `${l.text}${l.mark}`).join("\n\n");
  const audio = openedTexts().get(topic)?.audio;
  const picture = textPicture(topic);
  return {
    id: topic,
    kind: "text",
    card: {
      text: title,
      gloss: t(`${poem.author.en}, ${poem.dynasty.en} dynasty`, `${poem.author["zh-CN"]}〔${poem.dynasty["zh-CN"]}〕`),
      details: t(lines, lines),
      ...(drawn.has(picture) && { picture: `illustrations/chinese/${picture}` }),
      ...(audio && { audio: [audio] }),
    },
    faces: [
      { face: "recognize", topic, kp: `${topic}-meaning` },
      { face: "recall", topic, kp: `${topic}-lines`, questions: Math.min(RECALL_LINES, n) },
      ...(tiles ? [] : [whole]),
    ],
  };
}

/** textItems are the recited poems and classical passages, in the order taught. */
function textItems(): readonly ItemDef[] {
  const drawn = new Set(illustrations);
  return [
    ...recitedPoems.map((p) => textItem(p.poem, p.topic.id, p.grade <= 2, drawn)),
    ...classicalPassages.map((p) => textItem(p.poem, p.topic.id, false, drawn)),
  ];
}

/** chineseItems are the items of Chinese. */
export const chineseItems = (): readonly ItemDef[] => [...characterItems(), ...textItems()];

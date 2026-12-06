// The items of Chinese kept by heart (docs/by-heart.md §8): each character of the native grades, asked from its
// recognition batch and, once written, from its writing batch; each recited text; and each word of the native word and
// idiom batches and of the levels of Chinese as a foreign language. A face is a knowledge point's generator held to the
// item: the banks of these topics go item by item within each round, so an item's place in its batch gives the seeds
// that ask it.

import { type ItemDef, type ItemFaceDef, type Text, t } from "@ga/content";

import { heard } from "./audio.ts";
import { recognitionByGrade } from "./characters/index.ts";
import type { CharacterEntry } from "./characters/recognition.ts";
import { CHILD_SEEDS, childTopicIds } from "./child.ts";
import { classicalPassages } from "./classical/index.ts";
import { chineseCourses } from "./courses.ts";
import { idiomsByGrade } from "./idioms/index.ts";
import { illustrations } from "./illustrations.ts";
import { levelOneWordBatches } from "./level-1/plan.ts";
import type { LevelOneWord } from "./level-1/words.ts";
import { levelWordId } from "./level-2/level.ts";
import { levelTwoPlan } from "./level-2/plan.ts";
import { levelThreePlan } from "./level-3/plan.ts";
import { levelFourPlan } from "./level-4/plan.ts";
import { levelFivePlan } from "./level-5/plan.ts";
import { levelSixPlan } from "./level-6/plan.ts";
import { levelSevenPlan } from "./level-7/plan.ts";
import { levelEightPlan } from "./level-8/plan.ts";
import { levelNinePlan } from "./level-9/plan.ts";
import { openedTexts } from "./opening.ts";
import { textPicture, wordPicture } from "./pictures.ts";
import { recitedPoems } from "./recitation/index.ts";
import type { Poem } from "./recitation/poems.ts";
import { handwritingByGrade } from "./strokes/writing.ts";
import { wordBatches } from "./words/index.ts";

/** ROUNDS is how often a character batch's banks go through its characters: once for each of a character's three words. */
const ROUNDS = 3;

/** characterItemId is the id of a character's item, from its code point, which never changes. */
export const characterItemId = (char: string): string => `char-${char.codePointAt(0)!.toString(16)}`;

/** children are the topics of grades 1 and 2, whose generators draw from a bounded run of seeds (child.ts). */
const children: ReadonlySet<string> = childTopicIds(chineseCourses);

/**
 * inBatch is the face of the item at place i of a batch of n, asked by a knowledge point of the batch's topic whose bank
 * goes through the batch `rounds` times. A topic of grades 1 and 2 turns a seed s into the seed (s mod CHILD_SEEDS) + 1
 * before its bank is walked, so its seeds are those of its bounded run that land on the item.
 */
const inBatch = (face: ItemFaceDef["face"], topic: string, kp: string, i: number, n: number, rounds = ROUNDS): ItemFaceDef => {
  const places = Array.from({ length: rounds }, (_, r) => r * n + i);
  const period = rounds * n;
  if (!children.has(topic)) return { face, topic, kp: `${topic}-${kp}`, seeds: places, period };
  const seeds = Array.from({ length: CHILD_SEEDS }, (_, s) => s).filter((s) => places.includes((s + 1) % period));
  return { face, topic, kp: `${topic}-${kp}`, seeds, period: CHILD_SEEDS };
};

/**
 * characterItems are the characters of the native grades: read and told apart in their recognition batch, written from
 * memory in their writing batch. The card plays the first word that uses the character, which is the one its device voice says.
 */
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
          card: {
            text: e.char,
            reading: e.reading,
            details: t(words, words),
            audio: [heard(e.words[0].text)],
            say: e.words[0].text,
            sayLang: "zh-CN",
          },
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

/** wordItemId is the id of a word's item, from its code points, which never change. */
export const wordItemId = (word: string): string => wordPicture(word);

/** SETS is how often the banks of a native word or idiom batch go through it: once for each set of wrong options. */
const SETS = 4;

/** PAIRS is how often the choices of a level's word batch go through it: once for each pair of wrong options. */
const PAIRS = 3;

/** GAP is where a sentence of a word puts it. */
const GAP = "＿＿";

/** Taught is a word as one batch teaches it: what it shows and the faces its topic gives it. */
interface Taught {
  readonly word: string;
  readonly reading: string;
  readonly meaning: Text;
  readonly sentences: readonly string[];
  readonly audio?: string;
  readonly faces: readonly ItemFaceDef[];
}

/**
 * nativeWords are the words and idioms of the native batches. Every knowledge point of these topics is a choice whose
 * bank goes through the batch four times: the word is recognized as the one a meaning describes and recalled into the
 * gap of a sentence. Nothing asks it written, so it has no third face of its own. The card plays the word said alone.
 */
function nativeWords(): readonly Taught[] {
  const batches = [
    ...wordBatches.map((b) => ({ topic: b.topic.id, words: b.words })),
    ...idiomsByGrade.flatMap((g) => g.batches.map((b) => ({ topic: b.topic.id, words: b.idioms }))),
  ];
  return batches.flatMap((b) =>
    b.words.map((w, i) => ({
      word: w.text,
      reading: w.pinyin,
      meaning: w.meaning,
      sentences: w.sentences,
      audio: heard(w.text),
      faces: [
        inBatch("recognize", b.topic, "meaning", i, b.words.length, SETS),
        inBatch("recall", b.topic, "use", i, b.words.length, SETS),
      ],
    })),
  );
}

/**
 * levelWords are the words of the levels of Chinese as a foreign language: read in pinyin on meeting them, found by
 * their meaning among the batch's words, and typed in characters from their sound and meaning with nothing shown. The
 * choices go through the batch three times and the typing once. The recording is the one the typing plays.
 */
function levelWords(): readonly Taught[] {
  const levels: readonly (readonly (readonly LevelOneWord[])[])[] = [
    levelOneWordBatches,
    ...[levelTwoPlan, levelThreePlan, levelFourPlan, levelFivePlan, levelSixPlan, levelSevenPlan, levelEightPlan, levelNinePlan].map(
      (p) => p.wordBatches,
    ),
  ];
  return levels.flatMap((batches, l) =>
    batches.flatMap((batch, b) => {
      const topic = levelWordId(l + 1, b + 1);
      const n = batch.length;
      return batch.map((w, i) => ({
        word: w.word,
        reading: w.written,
        meaning: w.meaning,
        sentences: [w.sentence],
        audio: heard(w.word),
        faces: [
          inBatch("recognize", topic, "reading", i, n, PAIRS),
          inBatch("recall", topic, "meaning", i, n, PAIRS),
          inBatch("produce", topic, "writing", i, n, 1),
        ],
      }));
    }),
  );
}

/**
 * wordItems are the words of the native word and idiom batches and of the levels, one item a word: a word taught by
 * more than one topic keeps what its first topic shows, has the faces of every topic that teaches it, and takes from
 * the later ones the recording it lacks.
 */
function wordItems(): readonly ItemDef[] {
  const drawn = new Set(illustrations);
  const out = new Map<string, ItemDef>();
  for (const w of [...nativeWords(), ...levelWords()]) {
    const id = wordItemId(w.word);
    const before = out.get(id);
    if (before) {
      // A word two topics teach has a face from each, and a learner is asked from the one they have learned.
      const more = w.faces.filter((f) => !before.faces.some((x) => x.face === f.face && x.topic === f.topic));
      const audio = before.card.audio ?? (w.audio ? [w.audio] : undefined);
      out.set(id, { ...before, card: { ...before.card, ...(audio && { audio }) }, faces: [...before.faces, ...more] });
      continue;
    }
    const sentences = w.sentences.map((s) => s.replace(GAP, `**${w.word}**`)).join("\n\n");
    const picture = wordPicture(w.word);
    out.set(id, {
      id,
      kind: "word",
      card: {
        text: w.word,
        reading: w.reading,
        gloss: w.meaning,
        details: t(sentences, sentences),
        ...(drawn.has(picture) && { picture: `illustrations/chinese/${picture}` }),
        ...(w.audio && { audio: [w.audio] }),
        say: w.word,
        sayLang: "zh-CN",
      },
      faces: w.faces,
    });
  }
  return [...out.values()];
}

/** chineseItems are the items of Chinese. */
export const chineseItems = (): readonly ItemDef[] => [...characterItems(), ...textItems(), ...wordItems()];

// The items of English kept by heart (docs/by-heart.md §2): each word a vocabulary topic teaches, from the batches of the
// levels and the batches of the native courses, those of academic words among them. A face is a knowledge point's
// generator held to the word: every one of these generators walks through its bank by seed, so the word's places in a
// bank are the seeds that ask it. A knowledge point of choices that the subject has answered by typing instead
// (produced.ts) keeps its bank and its seeds, and is a harder face.

import { type Face, type ItemDef, type ItemFaceDef, type Text, t } from "@ga/content";

import { saidBritish } from "./audio.ts";
import { illustrations, wordPicture } from "./illustrations.ts";
import { banksOf, wordsOf } from "./levels/words.ts";
import { batchSpecOf } from "./native/batch.ts";
import { englishPacks } from "./packs.ts";
import { phonetics } from "./phonetics.ts";
import { producedByPrefix, producedPoints } from "./produced.ts";
import { heardListsOf } from "./sounds.ts";

/**
 * wordItemId is the id of a word's item: `word-` and the word, its small letters and digits as they are, a space as a
 * hyphen, and every other character, a capital, a hyphen or an accented letter, as its code point in hex between
 * hyphens. Words that differ only so, as March and march, check-in and check in, or attaché and attach, stay apart.
 */
export const wordItemId = (word: string): string =>
  `word-${[...word]
    .map((c) => (/[a-z0-9]/u.test(c) ? c : c === " " ? "-" : `-${c.codePointAt(0)!.toString(16)}-`))
    .join("")
    .replace(/-+/gu, "-")
    .replace(/^-|-$/gu, "")}`;

/** ROUNDS is how often a bank of sentences goes through the words of a batch: once for each of a word's three sentences. */
const ROUNDS = 3;

/** WordItem is a word's item before the pictures and recordings of its card are looked up, with the topic that lists it. */
interface WordItem {
  readonly head: string;
  readonly topic: string;
  readonly gloss: Text;
  readonly sentences: readonly string[];
  readonly faces: readonly ItemFaceDef[];
}

/** placesOf are the places of a bank, given as the words its items ask, that ask a word. */
const placesOf = (bank: readonly string[], word: string): readonly number[] => bank.flatMap((w, p) => (w === word ? [p] : []));

/** held is the face of a word asked at some places of a bank of a knowledge point, or none when the bank never asks it. */
const held = (face: Face, topic: string, kp: string, places: readonly number[], period: number): readonly ItemFaceDef[] =>
  places.length > 0 ? [{ face, topic, kp, seeds: places, period }] : [];

/** typedInstead says whether a knowledge point written as choices is answered by typing its right option (produced.ts). */
const typedInstead = (topic: string, kp: string): boolean =>
  producedPoints[topic]?.[kp] !== undefined ||
  Object.entries(producedByPrefix).some(([prefix, kps]) => topic.startsWith(prefix) && kps[kp] !== undefined);

/**
 * levelWords are the words of a vocabulary topic of a level (levels/words.ts): the word chosen for its meaning, the form
 * of it chosen for a sentence with a gap, and that form typed for the sentence and the meaning. Where the word for a
 * meaning is typed from its first letter, as at B2, that is the recall and the choice for a sentence the recognition.
 */
function levelWords(topic: string): readonly WordItem[] {
  const banks = banksOf(topic);
  if (!banks) return [];
  const [easy, hard] = typedInstead(topic, "meaning") ? (["complete", "meaning"] as const) : (["meaning", "complete"] as const);
  return wordsOf(topic).map((w) => ({
    head: w.head,
    topic,
    gloss: w.meaning,
    sentences: w.sentences.map((s) => s.full),
    faces: [
      ...held("recognize", topic, easy, placesOf(banks[easy], w.head), banks[easy].length),
      ...held("recall", topic, hard, placesOf(banks[hard], w.head), banks[hard].length),
      ...held("produce", topic, "spell", placesOf(banks.spell, w.head), banks.spell.length),
    ],
  }));
}

/**
 * batchWords are the words of a batch of a native course (native/batch.ts): the word's meaning chosen on meeting it in a
 * sentence, the word chosen for a sentence with a gap, and the word typed for the sentence and the meaning. Each bank
 * goes word by word through three rounds of sentences.
 */
function batchWords(topic: string): readonly WordItem[] {
  const spec = batchSpecOf(topic);
  if (!spec) return [];
  const n = spec.words.length;
  return spec.words.map((w, i) => {
    const places = Array.from({ length: ROUNDS }, (_, r) => r * n + i);
    return {
      head: w.word,
      topic,
      gloss: t(w.meaning[0], w.meaning[1]),
      sentences: w.sentences.map((s) => s.replace("___", `**${w.word}**`)),
      faces: [
        ...held("recognize", topic, `${topic}-meanings`, places, ROUNDS * n),
        ...held("recall", topic, `${topic}-use`, places, ROUNDS * n),
        ...held("produce", topic, `${topic}-spelling`, places, ROUNDS * n),
      ],
    };
  });
}

/** taughtWords are the words the vocabulary topics teach, in the order of the packs: the levels, then the native courses. */
function taughtWords(): readonly WordItem[] {
  const topics = new Set(englishPacks.flatMap((pack) => pack.vocabulary.map((batch) => batch.topic)));
  return [...topics].flatMap((topic) => [...levelWords(topic), ...batchWords(topic)]);
}

/**
 * englishItems are the items of English: one for each word taught. A word taught by several topics is one item: it
 * shows what its first topic shows, and has the faces of every topic that teaches it. Its recording is the one the
 * list of its topic plays, which is known once the subject's topics are built (sounds.ts), and its picture the one drawn.
 * Its card gives an American and a British phonetic spelling (phonetics.ts), each with its recording: the American one
 * its list plays, the British one taken from Word Atlas or made in a British voice (audio.ts).
 */
export const englishItems = (): readonly ItemDef[] => {
  const drawn = new Set(illustrations);
  const heard = heardListsOf();
  const items = new Map<string, ItemDef>();
  for (const w of taughtWords()) {
    if (w.faces.length === 0) continue;
    const id = wordItemId(w.head);
    const first = items.get(id);
    if (first) {
      // A word two topics teach has a face from each, and a learner is asked from the one they have learned.
      const added = w.faces.filter((f) => !first.faces.some((g) => g.face === f.face && g.topic === f.topic));
      if (added.length > 0) items.set(id, { ...first, faces: [...first.faces, ...added] });
      continue;
    }
    const details = w.sentences.map((s) => `- ${s}`).join("\n");
    const picture = wordPicture(w.head);
    const audio = heard.get(w.topic)?.get(w.head)?.audio;
    // A word read two ways has no recording of it alone, nor then a British one.
    const british = audio !== undefined ? saidBritish(w.head) : undefined;
    const said = phonetics.get(w.head);
    items.set(id, {
      id,
      kind: "word",
      card: {
        text: w.head,
        gloss: w.gloss,
        ...(details !== "" && { details: t(details, details) }),
        ...(drawn.has(picture) && { picture: `illustrations/english/${picture}` }),
        ...(audio !== undefined && { audio: [audio] }),
        say: w.head,
        sayLang: "en-US",
        ...(said && {
          accents: [
            { name: t("American", "美式"), lang: "en-US", reading: said[0], ...(audio !== undefined && { audio: [audio] }) },
            { name: t("British", "英式"), lang: "en-GB", reading: said[1], ...(british !== undefined && { audio: [british] }) },
          ],
        }),
      },
      faces: w.faces,
    });
  }
  return [...items.values()];
};

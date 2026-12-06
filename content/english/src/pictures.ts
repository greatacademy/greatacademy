// The pictures that help a learner understand (docs/english-development-plan.md E10.7), made by the agent of
// docs/english-illustrations.md: one for each word a phonics or kindergarten problem shows, in color in place of its line
// drawing; one beside each concrete word of the lists of grades 1 to 3, Pre-A1 and A1; one on the By Heart card of each
// concrete word of the later courses; one cover for each reading unit; and one scene for each conversation. Each has a name from what it shows, so that it is matched without a list; until
// its file exists, its content is shown as before.

import {
  type ConversationDraft,
  type CourseDef,
  type ItemDef,
  pictureHtml,
  type ReadingUnitDef,
  type Text,
  type TopicDef,
} from "@ga/content";

import { illustrations, wordPicture } from "./illustrations.ts";
import { phonicsPictureWords, pictureName } from "./native/phonics/pictures.ts";
import { finishedBatches, notDrawn } from "./pictures-data.ts";

/**
 * PICTURE_BATCHES are the courses whose pictures are made together, in the order of the learners who most need them: the
 * youngest readers and the first level first. A picture belongs to the first batch with a course that shows it.
 */
export const PICTURE_BATCHES: readonly (readonly string[])[] = [
  ["english-phonics", "english-kindergarten", "english-grade-1", "english-grade-2", "english-pre-a1"],
  ["english-grade-3", "english-a1"],
  ["english-grade-4", "english-grade-5", "english-a2"],
  ["english-grade-6", "english-grade-7", "english-grade-8", "english-b1"],
  [
    "english-grade-9",
    "english-grade-10",
    "english-grade-11",
    "english-grade-12",
    "english-b2",
    "english-college-writing",
    "english-cambridge-first",
    "english-ielts",
    "english-toefl",
    "english-gaokao",
  ],
  [
    "english-c1",
    "english-c2",
    "english-adult-foundations",
    "english-and-chinese-grammar-compared",
    "english-zhongkao",
    "english-cet-4",
    "english-cet-6",
    "english-ielts-fundamentals",
    "english-ielts-advanced",
    "english-toefl-fundamentals",
    "english-cambridge-key",
    "english-cambridge-preliminary",
    "english-cambridge-advanced",
  ],
];

/**
 * CARD_WORD_BATCHES are the courses whose words get a picture on their By Heart card, after PICTURE_BATCHES and in the
 * order learners meet them: a word's picture belongs to the first of these batches with a course that teaches it. The
 * words of the earlier courses have theirs from their lists.
 */
export const CARD_WORD_BATCHES: readonly (readonly string[])[] = [
  ["english-a2", "english-grade-4", "english-grade-5", "english-adult-foundations"],
  ["english-b1", "english-grade-6", "english-grade-7", "english-grade-8", "english-zhongkao"],
  [
    "english-b2",
    "english-grade-9",
    "english-grade-10",
    "english-gaokao",
    "english-cet-4",
    "english-ielts-fundamentals",
    "english-toefl-fundamentals",
    "english-ielts",
    "english-toefl",
    "english-cambridge-key",
    "english-cambridge-preliminary",
    "english-cambridge-first",
  ],
  [
    "english-c1",
    "english-grade-11",
    "english-grade-12",
    "english-college-writing",
    "english-cet-6",
    "english-ielts-advanced",
    "english-cambridge-advanced",
  ],
  ["english-c2", "english-and-chinese-grammar-compared"],
];

/** pictureBatches is how many batches there are: PICTURE_BATCHES, then CARD_WORD_BATCHES. */
export const pictureBatches = PICTURE_BATCHES.length + CARD_WORD_BATCHES.length;

/** PICTURE_WORD_COURSES are the courses whose problems show a word's picture, phonics and kindergarten. */
const PICTURE_WORD_COURSES = new Set(["english-phonics", "english-kindergarten"]);

/** LIST_WORD_COURSES are the courses whose lists of words have a picture beside each concrete word. */
const LIST_WORD_COURSES = new Set(["english-grade-1", "english-grade-2", "english-grade-3", "english-pre-a1", "english-a1"]);

/** PictureKind is what a picture shows: a word, the cover of a reading unit, or the scene of a conversation. */
export type PictureKind = "word" | "cover" | "scene";

/** WantedPicture is a picture the content shows once its file exists. */
export interface WantedPicture {
  /** name is the file's name: `word-<word>`, `reading-<unit>` or `conversation-<id>`. */
  readonly name: string;
  readonly kind: PictureKind;
  /** batch is the place of its batch, from 0: in PICTURE_BATCHES, then in CARD_WORD_BATCHES after them. */
  readonly batch: number;
  /** word is the word a word's picture shows. */
  readonly word?: string;
  /** about is what the content says the picture shows, for the agent's prompt. */
  readonly about: string;
}

/** LIST_LINE is a line of a list that teaches a word: the bold word, then its meaning, as `- **apple**: a round fruit`. */
const LIST_LINE = /^- \*\*([^*\n]+)\*\*([^\n]*)$/gmu;

/** WORD is a word or a phrase a picture can name, without affixes such as *-ful*. */
const WORD = /^[A-Za-z]+(?:[-' ][A-Za-z]+)*$/u;

/** plain is a line's text without its HTML. */
const plain = (s: string) =>
  s
    .replace(/<[^>]*>/gu, "")
    .replace(/[*_`]/gu, "")
    .trim();

/** listWords are the words of a text's lists, each with what its line says about it. */
function listWords(text: string): readonly (readonly [word: string, gloss: string])[] {
  return [...text.matchAll(LIST_LINE)]
    .map((m) => [m[1]!.trim(), plain(m[2]!).replace(/^[:：—-]\s*/u, "")] as const)
    .filter(([word]) => WORD.test(word));
}

/** topicsOf are the topics of a course, in its order. */
const topicsOf = (course: CourseDef): readonly string[] => course.units.flatMap((u) => u.modules.flatMap((m) => m.topics));

/** texts are a topic's introduction and explanations, where its lists stand. */
const texts = (topic: TopicDef): readonly Text[] => [
  ...(topic.intro ? [topic.intro] : []),
  ...topic.knowledgePoints.map((kp) => kp.explanation),
];

/** coverPicture is the name of the cover of a reading unit. */
export const coverPicture = (unit: string): string => `reading-${unit}`;

/** scenePicture is the name of the scene of a conversation. */
export const scenePicture = (conversation: string): string => `conversation-${conversation}`;

/**
 * wantedPictures are the pictures the content shows once their files exist, by batch and in course order: each word a
 * phonics or kindergarten problem shows, each word of the lists of LIST_WORD_COURSES not in notDrawn, each reading unit's
 * cover and each conversation's scene; then the word of each card of `items` that the courses of CARD_WORD_BATCHES teach,
 * not in notDrawn.
 */
export function wantedPictures(
  topics: readonly TopicDef[],
  courses: readonly CourseDef[],
  reading: readonly ReadingUnitDef[],
  conversations: readonly ConversationDraft[],
  items: readonly ItemDef[],
  skipped: ReadonlySet<string> = new Set(notDrawn),
): readonly WantedPicture[] {
  const byId = new Map(topics.map((t) => [t.id, t]));
  const units = new Map(reading.map((u) => [u.id, u]));
  const talks = new Map(conversations.map((c) => [c.id, c]));
  const out: WantedPicture[] = [];
  const seen = new Set<string>();
  const want = (picture: WantedPicture) => {
    if (seen.has(picture.name)) return;
    seen.add(picture.name);
    out.push(picture);
  };
  PICTURE_BATCHES.forEach((batch, place) => {
    for (const course of batch.flatMap((id) => courses.filter((c) => c.id === id))) {
      if (PICTURE_WORD_COURSES.has(course.id))
        for (const word of phonicsPictureWords())
          want({ name: wordPicture(word), kind: "word", batch: place, word, about: `${word}: ${pictureName(word).en}` });
      if (LIST_WORD_COURSES.has(course.id))
        for (const id of topicsOf(course)) {
          const topic = byId.get(id);
          if (topic?.strand !== "vocabulary") continue;
          for (const text of texts(topic))
            for (const [word, gloss] of listWords(text.en))
              if (!skipped.has(word.toLowerCase()))
                want({ name: wordPicture(word), kind: "word", batch: place, word, about: `${word}: ${gloss}` });
        }
      for (const id of course.reading ?? []) {
        const unit = units.get(id);
        if (!unit) continue;
        const passages = unit.passages.map((p) => `- ${p.title.en}: ${plain(p.body).replace(/\s+/gu, " ").slice(0, 160)}`);
        want({ name: coverPicture(id), kind: "cover", batch: place, about: [unit.title.en, ...passages].join("\n") });
      }
      for (const id of course.conversations ?? []) {
        const talk = talks.get(id);
        if (!talk) continue;
        want({
          name: scenePicture(id),
          kind: "scene",
          batch: place,
          about: [talk.title.en, plain(talk.task.en), talk.scenario].join("\n"),
        });
      }
    }
  });
  const teaching = new Map<string, ItemDef[]>();
  for (const item of items)
    if (item.kind === "word")
      for (const topic of new Set(item.faces.map((f) => f.topic))) teaching.set(topic, [...(teaching.get(topic) ?? []), item]);
  CARD_WORD_BATCHES.forEach((batch, place) => {
    for (const course of batch.flatMap((id) => courses.filter((c) => c.id === id)))
      for (const topic of topicsOf(course))
        for (const item of teaching.get(topic) ?? []) {
          const word = item.card.text;
          if (!WORD.test(word) || skipped.has(word.toLowerCase())) continue;
          const gloss = item.card.gloss ? `: ${plain(item.card.gloss.en)}` : "";
          want({ name: wordPicture(word), kind: "word", batch: PICTURE_BATCHES.length + place, word, about: `${word}${gloss}` });
        }
  });
  return out;
}

/** ALT is the text of a word's picture for a screen reader: none, since its line says the word and what it means. */
const ALT = "";

/** withWordPictures gives each line of a list whose word has a picture that picture, at the end of the line. */
function withWordPictures(text: Text, drawn: ReadonlySet<string>): Text {
  const mark = (locale: "en" | "zh-CN") =>
    text[locale].replace(LIST_LINE, (line, inner: string) => {
      const name = wordPicture(inner.trim());
      return WORD.test(inner.trim()) && drawn.has(name) ? `${line}${pictureHtml(`illustrations/english/${name}`, ALT, "word")}` : line;
    });
  return { ...text, en: mark("en"), "zh-CN": mark("zh-CN") };
}

/**
 * withListPictures shows the picture of each concrete word of the lists of the vocabulary topics of LIST_WORD_COURSES at
 * the end of its line, once the picture exists.
 */
export function withListPictures(
  topics: readonly TopicDef[],
  courses: readonly CourseDef[],
  names: readonly string[] = illustrations,
): readonly TopicDef[] {
  const drawn = new Set(names.filter((n) => n.startsWith("word-")));
  if (drawn.size === 0) return topics;
  const listed = new Set(courses.filter((c) => LIST_WORD_COURSES.has(c.id)).flatMap(topicsOf));
  return topics.map((topic) =>
    listed.has(topic.id) && topic.strand === "vocabulary"
      ? {
          ...topic,
          ...(topic.intro && { intro: withWordPictures(topic.intro, drawn) }),
          knowledgePoints: topic.knowledgePoints.map((kp) => ({ ...kp, explanation: withWordPictures(kp.explanation, drawn) })),
        }
      : topic,
  );
}

/** finished are the batches whose every picture is made, which a test checks. */
export const finished = finishedBatches;

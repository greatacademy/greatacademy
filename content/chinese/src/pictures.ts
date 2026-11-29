// The pictures that help a learner understand (docs/chinese-development-plan.md C7.15), drawn by the agent of
// docs/chinese-illustrations.md: one above each recited poem and passage, as a textbook shows it; one beside each
// concrete word or character of the lists of grades 1 and 2, the levels and the HSK; one cover for each reading
// unit; and one scene for each task of writing about a picture in grade 2. Each has a name from what it shows, so that it is matched without a list; until its file exists, its text is
// shown alone.

import { type CourseDef, pictureHtml, type ReadingUnitDef, type Text, type TopicDef } from "@ga/content";
import { plainOf } from "@ga/subject-chinese";

import { illustrations } from "./illustrations.ts";
import { isRecited } from "./opening.ts";
import { notDrawn } from "./pictures-data.ts";
import { WHOLE_TEXT } from "./recitation/poems.ts";
import { pictureBank } from "./writing/early-judged.ts";
import { scenePicture } from "./writing/scenes.ts";

/**
 * PICTURE_BATCHES are the courses whose pictures are drawn together, in the order of the learners who most need them:
 * grades 1 and 2, level 1 and HSK 1 first. A picture belongs to the first batch with a course that teaches it.
 */
export const PICTURE_BATCHES: readonly (readonly string[])[] = [
  ["chinese-grade-1", "chinese-grade-2", "chinese-level-1", "chinese-hsk-1", "chinese-pinyin", "chinese-heritage-1"],
  ["chinese-grade-3", "chinese-level-2", "chinese-hsk-2", "chinese-heritage-2"],
  ["chinese-grade-4", "chinese-level-3", "chinese-hsk-3", "chinese-heritage-3"],
  ["chinese-grade-5", "chinese-level-4", "chinese-hsk-4"],
  ["chinese-grade-6", "chinese-level-5", "chinese-hsk-5"],
  ["chinese-grade-7", "chinese-grade-8", "chinese-grade-9", "chinese-level-6", "chinese-hsk-6"],
  [
    "chinese-hs-required",
    "chinese-hs-selective",
    "chinese-gaokao",
    "chinese-level-7",
    "chinese-level-8",
    "chinese-level-9",
    "chinese-hsk-7-9",
  ],
];

/** WORD_COURSES are the courses whose concrete words and characters have pictures: the lower grades, the levels and the HSK. */
const WORD_COURSES = /^chinese-(?:grade-[12]|level-\d|hsk-[\d-]+)$/u;

/** WORD_STRANDS are the strands whose lists teach words and characters. */
const WORD_STRANDS = new Set(["characters", "words"]);

/** PictureKind is what a picture illustrates: a recited text, a word or character of a list, a reading unit, or a task of writing about a picture. */
export type PictureKind = "text" | "word" | "cover" | "scene";

/** PICTURE_WRITING is the topic whose tasks each show a scene to write about. */
const PICTURE_WRITING = "writing-2-picture";

/** WantedPicture is a picture the content shows once its file exists. */
export interface WantedPicture {
  /** name is the file's name: `text-<topic>`, `word-<code points>`, `cover-<unit>` or `scene-grade-2-<place>`. */
  readonly name: string;
  readonly kind: PictureKind;
  /** batch is the place of its batch in PICTURE_BATCHES, from 0. */
  readonly batch: number;
  /** word is the word or character a word's picture shows. */
  readonly word?: string;
  /** about is what the text says that the picture shows, for the agent's prompt: the text and its meaning, the word and its gloss, the unit and its passages, or the task's words. */
  readonly about: string;
}

/** wordPicture is the name of the picture of a word or character, from its code points, which never change. */
export const wordPicture = (word: string): string => `word-${[...word].map((c) => c.codePointAt(0)!.toString(16)).join("-")}`;

/** textPicture is the name of the picture above a recited text. */
export const textPicture = (topic: string): string => `text-${topic}`;

/** coverPicture is the name of the cover of a reading unit. */
export const coverPicture = (unit: string): string => `cover-${unit}`;

/** LIST_LINE is a line of a list that teaches a word or a character, its bold term first. */
const LIST_LINE = /^- \*\*([^*\n]+)\*\*([^\n]*)$/gmu;

/** HAN is a run of characters alone. */
const HAN = /^\p{Script=Han}+$/u;

/** soundHint is a gloss of the lists of components, which says what a component means, not the character. */
const SOUND_HINT = /gives its sound|hints at its sound|once gave its sound/u;

/** listTerms are the words and characters of a text's lists, each with what its line says after it. */
function listTerms(text: string): readonly (readonly [string, string])[] {
  return [...text.matchAll(LIST_LINE)]
    .map(
      (m) =>
        [
          plainOf(m[1]!).trim(),
          plainOf(m[2]!)
            .replace(/<[^>]*>/gu, "")
            .trim(),
        ] as const,
    )
    .filter(([term]) => HAN.test(term));
}

/** glossOf is what a line says a term means: after its reading and colon. */
const glossOf = (rest: string): string => rest.replace(/^[^:：]*[:：]\s*/u, "").trim();

/** topicsOf are the topics of a course, in its order. */
const topicsOf = (course: CourseDef): readonly string[] => course.units.flatMap((u) => u.modules.flatMap((m) => m.topics));

/** aboutText is what a recited text says, for its picture: its title, author and lines, and what each line means. */
function aboutText(topic: TopicDef): string {
  const block = WHOLE_TEXT.exec(topic.intro?.["zh-CN"] ?? "")?.[0] ?? "";
  const lines = [...block.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gu)].map((m) =>
    m[1]!.replace(/<rt>[^<]*<\/rt>/gu, "").replace(/<[^>]*>/gu, ""),
  );
  // The explanations pair each line with what it means: “- line：meaning”.
  const meanings = topic.knowledgePoints
    .flatMap((kp) => [...kp.explanation["zh-CN"].matchAll(/^- ([^*：\n]+)：([^\n]+)$/gmu)])
    .map((m) => `${plainOf(m[1]!)}：${plainOf(m[2]!)}`)
    // The characters easy to miswrite are listed the same way; they say nothing the picture shows.
    .filter((line) => !line.includes("写成"));
  return [`${topic.title.en} (${topic.title["zh-CN"]})`, ...lines, ...(meanings.length > 0 ? ["", ...new Set(meanings)] : [])].join("\n");
}

/**
 * wantedPictures are the pictures the content shows once their files exist, by batch and in course order: each recited
 * text, each word and character of the lists of WORD_COURSES not in notDrawn, each reading unit's cover, and each scene of
 * writing about a picture.
 */
export function wantedPictures(
  topics: readonly TopicDef[],
  courses: readonly CourseDef[],
  reading: readonly ReadingUnitDef[],
  skipped: ReadonlySet<string> = new Set(notDrawn),
): readonly WantedPicture[] {
  const byId = new Map(topics.map((t) => [t.id, t]));
  const units = new Map(reading.map((u) => [u.id, u]));
  // A word's gloss in English, from the lists of the levels and the HSK, which give one; the grades give its words.
  const glosses = new Map<string, string>();
  for (const topic of topics)
    if (WORD_STRANDS.has(topic.strand ?? "") && /^(?:level|hsk)-/u.test(topic.id))
      for (const text of [topic.intro, ...topic.knowledgePoints.map((kp) => kp.explanation)])
        for (const [term, rest] of listTerms(text?.en ?? "")) {
          const gloss = glossOf(rest);
          if (!glosses.has(term) && /[a-z]/u.test(gloss) && !SOUND_HINT.test(gloss)) glosses.set(term, gloss);
        }
  const out: WantedPicture[] = [];
  const seen = new Set<string>();
  const want = (picture: WantedPicture) => {
    if (seen.has(picture.name)) return;
    seen.add(picture.name);
    out.push(picture);
  };
  PICTURE_BATCHES.forEach((batch, place) => {
    for (const course of courses.filter((c) => batch.includes(c.id))) {
      for (const id of topicsOf(course)) {
        const topic = byId.get(id);
        if (!topic) continue;
        if (isRecited(topic)) want({ name: textPicture(id), kind: "text", batch: place, about: aboutText(topic) });
        if (id === PICTURE_WRITING)
          pictureBank.forEach((task, i) => {
            want({ name: scenePicture(i), kind: "scene", batch: place, about: task.task });
          });
        if (!WORD_COURSES.test(course.id) || !WORD_STRANDS.has(topic.strand ?? "")) continue;
        for (const text of [topic.intro, ...topic.knowledgePoints.map((kp) => kp.explanation)])
          for (const [term, rest] of listTerms(text?.["zh-CN"] ?? "")) {
            // A line that teaches a word gives its reading and, after a colon, its meaning or its words; one that takes a
            // character apart, or says where its sound comes from, does not teach the word.
            if (skipped.has(term) || SOUND_HINT.test(rest) || !/[:：]/u.test(rest)) continue;
            const gloss = glosses.get(term) ?? glossOf(rest);
            want({ name: wordPicture(term), kind: "word", batch: place, word: term, about: `${term}: ${gloss}` });
          }
      }
      for (const id of course.reading ?? []) {
        const unit = units.get(id);
        if (!unit) continue;
        const passages = unit.passages.map(
          (p) => `- ${p.title.en} (${p.title["zh-CN"]}): ${plainOf(p.body).replace(/\s+/gu, "").slice(0, 120)}`,
        );
        want({
          name: coverPicture(id),
          kind: "cover",
          batch: place,
          about: [`${unit.title.en} (${unit.title["zh-CN"]})`, ...passages].join("\n"),
        });
      }
    }
  });
  return out;
}

/** ALT is the text of a picture for a screen reader: none, since the text beside it says all it shows. */
const ALT = "";

/** withWordPictures gives each line of a list whose word has a picture that picture, at the end of the line. */
function withWordPictures(text: Text, drawn: ReadonlySet<string>): Text {
  const mark = (locale: "en" | "zh-CN") =>
    text[locale].replace(LIST_LINE, (line, inner: string) => {
      const name = wordPicture(plainOf(inner).trim());
      return drawn.has(name) ? `${line}${pictureHtml(`illustrations/chinese/${name}`, ALT, "word")}` : line;
    });
  return { ...text, en: mark("en"), "zh-CN": mark("zh-CN") };
}

/** withTextPicture puts a recited text's picture at the top of its whole text, as a textbook shows it. */
function withTextPicture(text: Text, name: string): Text {
  const mark = (locale: "en" | "zh-CN") =>
    text[locale].replace(WHOLE_TEXT, (block) =>
      block.replace(/^(<div[^>]*>\n)/u, `$1${pictureHtml(`illustrations/chinese/${name}`, ALT, "text")}\n`),
    );
  return { ...text, en: mark("en"), "zh-CN": mark("zh-CN") };
}

/**
 * withTopicPictures shows the pictures among names: each recited text's above it, each word's at the end of its line
 * in every list of its topic; the rest of the content stays as it is.
 */
export function withTopicPictures(topics: readonly TopicDef[], names: readonly string[] = illustrations): readonly TopicDef[] {
  const drawn = new Set(names);
  const words = [...drawn].some((n) => n.startsWith("word-"));
  return topics.map((topic) => {
    let out = topic;
    const text = textPicture(topic.id);
    if (isRecited(topic) && drawn.has(text) && out.intro) out = { ...out, intro: withTextPicture(out.intro, text) };
    if (words && WORD_STRANDS.has(topic.strand ?? ""))
      out = {
        ...out,
        ...(out.intro && { intro: withWordPictures(out.intro, drawn) }),
        knowledgePoints: out.knowledgePoints.map((kp) => ({ ...kp, explanation: withWordPictures(kp.explanation, drawn) })),
      };
    return out;
  });
}

/** withCovers gives each reading unit whose cover is among names its cover. */
export function withCovers(units: readonly ReadingUnitDef[], names: readonly string[] = illustrations): ReadingUnitDef[] {
  const drawn = new Set(names);
  return units.map((u) => (drawn.has(coverPicture(u.id)) ? { ...u, illustration: coverPicture(u.id) } : u));
}

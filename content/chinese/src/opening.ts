// The whole text that opens each recited poem and passage (docs/chinese-development-plan.md C7.14): a character the
// native courses have not taught by the topic's place carries its pinyin above it, in the reading its word gives it,
// checked against the dictionary of the recited texts, and the whole text is read aloud, the voice saying each such
// character in the reading written over it.

import { type CourseDef, type Text, type TopicDef, withAudio } from "@ga/content";
import { pinyinKey, readingFits, toneless, withPinyin } from "@ga/subject-chinese";

import { heardSsml, readAs, saidSsml, speak } from "./audio.ts";
import { readingsOf, saidIn } from "./characters/readings.ts";
import { ownCharacters, readRun } from "./reach.ts";
import { WHOLE_TEXT } from "./recitation/poems.ts";

/** NATIVE_ORDER are the native courses in the order a learner takes them, by which a text's characters count as taught. */
export const NATIVE_ORDER: readonly string[] = [
  ...Array.from({ length: 9 }, (_, i) => `chinese-grade-${i + 1}`),
  "chinese-hs-required",
  "chinese-hs-selective",
];

/** isRecited tells whether a topic teaches a recited poem or passage, which opens with its whole text. */
export const isRecited = (topic: TopicDef): boolean => topic.strand === "recitation" && topic.id.startsWith("recite-");

/**
 * taughtInOrder gives, for each topic of the native courses, the characters their character topics have taught by its
 * place: every one of the courses before it and of its own course up to it, where it first appears.
 */
export function taughtInOrder(courses: readonly CourseDef[]): ReadonlyMap<string, ReadonlySet<string>> {
  const seen = new Set<string>();
  const out = new Map<string, ReadonlySet<string>>();
  for (const id of NATIVE_ORDER) {
    const course = courses.find((c) => c.id === id);
    if (!course) throw new Error(`opening: no course ${id}`);
    for (const topic of course.units.flatMap((u) => u.modules.flatMap((m) => m.topics))) {
      for (const c of ownCharacters.get(topic) ?? []) seen.add(c);
      if (!out.has(topic)) out.set(topic, new Set(seen));
    }
  }
  return out;
}

/**
 * checkedReading is the reading written over a character of a recited text: its word's, if the dictionary gives the
 * character that reading; for a character the subject gives no reading, the dictionary's only one. A reading the
 * dictionary does not give, or a choice among its readings, is undefined: a person settles it.
 */
export function checkedReading(char: string, reading: string | undefined): string | undefined {
  const readings = readingsOf.get(char) ?? [];
  if (reading !== undefined) return readingFits(char, reading, readings) ? reading : undefined;
  return readings.length === 1 ? readings[0] : undefined;
}

/** syllableOf is a reading as a syllable and its tone, 5 for the neutral tone. */
function syllableOf(reading: string): { readonly plain: string; readonly tone: number } {
  const tone = /\d/u.exec(pinyinKey(reading))?.[0];
  return { plain: toneless(reading).replaceAll("v", "ü"), tone: tone ? Number(tone) : 5 };
}

/** RUBY is a run of characters with their pinyin over them, as withPinyin writes it. */
const RUBY = /<ruby>([\s\S]*?)<\/ruby>/gu;

/** rowSsml is a row of a whole text read aloud: its characters with pinyin over them said in that reading. */
function rowSsml(row: string): string {
  let out = "";
  let at = 0;
  for (const m of row.matchAll(RUBY)) {
    out += readAs(row.slice(at, m.index).replace(/<[^>]*>/gu, ""));
    at = m.index + m[0].length;
    for (const [, char, reading] of m[1]!.matchAll(/(.)<rt>([^<]*)<\/rt>/gu)) {
      const s = syllableOf(reading!);
      out += saidSsml(char!, s.plain, s.tone);
    }
  }
  return out + readAs(row.slice(at).replace(/<[^>]*>/gu, ""));
}

/** ROW_BREAK is the pause between the rows of a whole text read aloud: its title, its author, its lines. */
const ROW_BREAK = "700ms";

/** wholeSsml is the SSML that reads a whole text aloud, its title, its author and dynasty, then its rows in turn. */
export function wholeSsml(block: string): string {
  const rows = [...block.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gu)].map((m) => rowSsml(m[1]!));
  return speak(rows.join(`<break time="${ROW_BREAK}"/>`));
}

/** Opened is a recited text's whole text: its characters with pinyin, each with the reading written, and its recording. */
export interface Opened {
  readonly block: string;
  readonly readings: readonly (readonly [char: string, reading: string])[];
  readonly audio: string;
}

/**
 * openText writes pinyin over the untaught characters of a whole text and asks for its recording; a reading it cannot
 * settle goes into `unsettled`, or, without it, throws.
 */
export function openText(block: string, known: ReadonlySet<string>, where: string, unsettledOut?: string[]): Opened {
  const readings: [string, string][] = [];
  const unsettled: string[] = [];
  const read = (run: string): readonly (string | undefined)[] => {
    const given = readRun(run);
    return [...run].map((c, i) => {
      if (known.has(c)) return given[i];
      const reading = checkedReading(c, saidIn(run, i) ?? given[i]);
      if (reading === undefined)
        unsettled.push(`${c} (${given[i] ?? "no reading"}; ${(readingsOf.get(c) ?? []).join(" ") || "not in the dictionary"})`);
      else readings.push([c, reading]);
      return reading;
    });
  };
  const annotated = withPinyin(block, (c) => known.has(c), read);
  if (unsettled.length > 0) {
    const message = `${where}: no checked reading for ${unsettled.join(", ")}`;
    if (!unsettledOut) throw new Error(`opening: ${message}`);
    unsettledOut.push(message);
  }
  return { block: annotated, readings, audio: heardSsml(wholeSsml(annotated)) };
}

/** opened remembers each recited topic's whole text as opened, for the tests. */
const opened = new Map<string, Opened>();

/** openedTexts are the whole texts of the recited topics, by topic, as the content opens them. */
export const openedTexts = (): ReadonlyMap<string, Opened> => opened;

/** openIntro opens the whole text of an introduction in both locales and gives it the whole text's recording. */
function openIntro(intro: Text, known: ReadonlySet<string>, id: string, unsettled: string[]): Text {
  const block = WHOLE_TEXT.exec(intro["zh-CN"])?.[0];
  if (!block) throw new Error(`opening: ${id} does not open with its whole text`);
  const o = openText(block, known, id, unsettled);
  opened.set(id, o);
  const text: Text = { ...intro, en: intro.en.replace(WHOLE_TEXT, o.block), "zh-CN": intro["zh-CN"].replace(WHOLE_TEXT, o.block) };
  return withAudio(withAudio(text, "en", [o.audio]), "zh-CN", [o.audio]);
}

/** withOpenings opens the whole text of every recited poem and passage; other topics stay as they are. */
export function withOpenings(topics: readonly TopicDef[], courses: readonly CourseDef[]): readonly TopicDef[] {
  const taught = taughtInOrder(courses);
  const unsettled: string[] = [];
  const out = topics.map((topic) => {
    if (!isRecited(topic) || !topic.intro) return topic;
    return { ...topic, intro: openIntro(topic.intro, taught.get(topic.id) ?? new Set(), topic.id, unsettled) };
  });
  if (unsettled.length > 0) throw new Error(`opening: readings to settle:\n${unsettled.join("\n")}`);
  return out;
}

// The components of the characters a character topic teaches (docs/chinese-curriculum.md §8.3): each character's
// components, and how they make its meaning or its sound, written below the first explanation of the topic.

import { type Text, type TopicDef, t } from "@ga/content";
import { toneless } from "@ga/subject-chinese";

import { namedComponent } from "../strokes/index.ts";
import { componentsData } from "./components-data.ts";

/** Kind is how a character's components work: p one gives its meaning or its sound, i together they give its meaning, g it began as a picture. */
type Kind = "p" | "i" | "g" | "-";

/** Components are a character's components, whether it has strokes besides them, and what they give it. */
export interface Components {
  readonly parts: readonly string[];
  readonly partial: boolean;
  readonly kind: Kind;
  readonly semantic?: string;
  readonly phonetic?: string;
}

const [rowsText = "", readingsText = ""] = componentsData.trim().split("\n--\n");

/** componentsOf are the components of each character the character topics teach. */
export const componentsOf: ReadonlyMap<string, Components> = new Map(
  rowsText.split("\n").map((line) => {
    const [char, parts, partial, kind, semantic, phonetic] = line.split(" ");
    if (!char || !parts || !partial || !kind || !semantic || !phonetic) throw new Error(`components: ${line}`);
    return [
      char,
      {
        parts: parts === "-" ? [] : [...parts],
        partial: partial === "1",
        kind: kind as Kind,
        ...(semantic !== "-" && { semantic }),
        ...(phonetic !== "-" && { phonetic }),
      },
    ] as const;
  }),
);

/** componentReadings are the reading of each component, such as shuǐ for 氵. */
export const componentReadings: ReadonlyMap<string, string> = new Map(
  readingsText.split("\n").map((line) => {
    const [form, reading] = line.split(" ");
    if (!form || !reading) throw new Error(`component readings: ${line}`);
    return [form, reading] as const;
  }),
);

/** finalOf is a syllable without its tone and its initial. */
const finalOf = (syllable: string): string => toneless(syllable).replace(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])/u, "");

const listEn = (xs: readonly string[]): string => (xs.length < 2 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);
const listZh = (xs: readonly string[]): string => {
  const q = xs.map((x) => `“${x}”`);
  return q.length < 2 ? (q[0] ?? "") : `${q.slice(0, -1).join("")}和${q.at(-1)}`;
};

/**
 * shownComponents are the components a note names for a character: those with a reading, so that pinyin can be written
 * over one not yet taught; a component without one counts among the strokes that are no component of their own.
 */
export function shownComponents(char: string, readingOf: (c: string) => string | undefined): Components | undefined {
  const c = componentsOf.get(char);
  if (!c) return undefined;
  const parts = c.parts.filter((p) => readingOf(p) !== undefined);
  const keep = (p: string | undefined) => (p !== undefined && parts.includes(p) ? p : undefined);
  const semantic = keep(c.semantic);
  const phonetic = keep(c.phonetic);
  const kind: Kind = c.kind === "p" && !semantic && !phonetic ? (parts.length > 1 ? "i" : "-") : c.kind;
  return {
    parts,
    partial: c.partial || parts.length < c.parts.length,
    kind,
    ...(semantic && { semantic }),
    ...(phonetic && { phonetic }),
  };
}

/** componentNote tells a character's components and how they make its meaning or its sound. */
export function componentNote(char: string, reading: string, readingOf: (c: string) => string | undefined): Text | undefined {
  const c = shownComponents(char, readingOf);
  if (!c) return undefined;
  const picture = t(" It began as a picture of what it means.", "它最初是照着事物的样子画出来的。");
  if (c.parts.length === 0) {
    const whole = t(`**${char}** is a single component, not made of smaller ones.`, `“**${char}**”本身是一个部件，不再分成更小的部件。`);
    return c.kind === "g" ? t(whole.en + picture.en, whole["zh-CN"] + picture["zh-CN"]) : whole;
  }
  let en = `**${char}** is made of ${listEn(c.parts)}${c.partial ? " and strokes that are no component of their own" : ""}.`;
  let zh = `“**${char}**”由${listZh(c.parts)}${c.partial ? "和几笔不成部件的笔画" : ""}组成。`;
  if (c.semantic) {
    const named = namedComponent(c.semantic);
    en += ` ${c.semantic} points to its meaning${named ? `: ${named.en}` : ""}.`;
    zh += `“${c.semantic}”${named ? `（${named.name}）` : ""}表示意思${named ? `，和${named.meaning}有关` : ""}。`;
  }
  if (c.phonetic) {
    const sound = readingOf(c.phonetic) ?? "";
    if (toneless(sound) === toneless(reading)) {
      en += ` ${c.phonetic} gives its sound.`;
      zh += `“${c.phonetic}”（${sound}）表示读音。`;
    } else if (finalOf(sound) === finalOf(reading)) {
      en += ` ${c.phonetic} hints at its sound.`;
      zh += `“${c.phonetic}”（${sound}）提示读音。`;
    } else {
      en += ` ${c.phonetic} once gave its sound; the two read differently now.`;
      zh += `“${c.phonetic}”（${sound}）原来表示读音，现在读音已经不同。`;
    }
  }
  if (c.kind === "i" && c.parts.length > 1) {
    en += " Together they make its meaning.";
    zh += "这些部件合起来表示意思。";
  }
  if (c.kind === "g") {
    en += picture.en;
    zh += picture["zh-CN"];
  }
  return t(en, zh);
}

/**
 * withComponents writes, below the first explanation of each character topic, the components of the characters it
 * teaches; `owned` gives each character topic's characters and `readingOf` a character's or a component's reading.
 */
export function withComponents(
  topics: readonly TopicDef[],
  owned: ReadonlyMap<string, ReadonlySet<string>>,
  readingOf: (c: string) => string | undefined,
): readonly TopicDef[] {
  return topics.map((topic) => {
    const chars = owned.get(topic.id);
    const [first, ...rest] = topic.knowledgePoints;
    if (!chars || !first || topic.id.startsWith("strokes-")) return topic;
    const notes = [...chars].flatMap((c) => {
      const note = componentNote(c, readingOf(c) ?? "", readingOf);
      return note ? [note] : [];
    });
    if (notes.length === 0) return topic;
    const explanation = t(
      `${first.explanation.en}\n\n**Components**\n\n${notes.map((n) => `- ${n.en}`).join("\n")}`,
      `${first.explanation["zh-CN"]}\n\n**部件**\n\n${notes.map((n) => `- ${n["zh-CN"]}`).join("\n")}`,
    );
    return { ...topic, knowledgePoints: [{ ...first, explanation: { ...first.explanation, ...explanation } }, ...rest] };
  });
}

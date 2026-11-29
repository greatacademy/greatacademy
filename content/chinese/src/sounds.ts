// Every word, character and syllable a learner of the levels, the HSK courses, pinyin and the heritage bridges is
// taught can be heard (docs/chinese-development-plan.md C7.5): a play button beside each word and character of a
// topic's lists and each toned syllable of the pinyin lessons, and the words of a question played with its solution,
// once it is answered, never before, so that hearing never gives an answer away.

import { type CourseDef, type Generator, type Problem, type Sound, sayHtml, type Text, type TopicDef } from "@ga/content";
import { plainOf } from "@ga/subject-chinese";

import { heard, heardSsml, heardSyllable, saidSsml, speak } from "./audio.ts";
import { carrierOf, isSyllable, toneLast } from "./reach.ts";

/** HEARD_COURSES are the courses whose lists and pinyin lessons can be heard. */
export const HEARD_COURSES: readonly string[] = [
  ...Array.from({ length: 9 }, (_, i) => `chinese-level-${i + 1}`),
  ...["1", "2", "3", "4", "5", "6", "7-9"].map((n) => `chinese-hsk-${n}`),
  "chinese-pinyin",
  ...Array.from({ length: 3 }, (_, i) => `chinese-heritage-${i + 1}`),
];

/** NATIVE_LISTENING are the listening topics of the native grades, whose questions play what is said and show it only with the solution. */
export const NATIVE_LISTENING: readonly string[] = [
  "speaking-1-listening",
  "speaking-2-messages",
  "speaking-3-listening",
  "speaking-3-relaying",
  "speaking-5-key-points",
  "speaking-7-intent",
  "speaking-7-retelling",
  "speaking-9-listening-argument",
];

/** HEARD_STRANDS are the strands whose lists are heard: characters and words; pinyin has its syllables heard. */
const HEARD_STRANDS = new Set(["characters", "words"]);

/** heardTopicIds are the topics of the courses whose lists and pinyin lessons can be heard. */
export function heardTopicIds(courses: readonly CourseDef[]): ReadonlySet<string> {
  return new Set(
    courses.filter((c) => HEARD_COURSES.includes(c.id)).flatMap((c) => c.units.flatMap((u) => u.modules.flatMap((m) => m.topics))),
  );
}

/** HAN is a run of characters alone. */
const HAN = /^\p{Script=Han}+$/u;

/** syllableOf is a written reading as a syllable and its tone, 5 for the neutral tone, if it is one syllable. */
function syllableOf(reading: string): { readonly plain: string; readonly tone: number } | undefined {
  const m = /^([a-zü]+)([1-5])?$/u.exec(toneLast(reading.normalize("NFC").toLowerCase()).replaceAll("v", "ü"));
  if (!m || !isSyllable(m[1]!)) return undefined;
  return { plain: m[1]!, tone: m[2] ? Number(m[2]) : 5 };
}

/** Said is a word or character of a list as it is heard: what its button says and the recording it plays. */
interface Said {
  readonly text: string;
  readonly audio: string;
}

/** button is the play button of a recording in a locale, named by what it says. */
const button = (said: Said, locale: "en" | "zh-CN"): string =>
  sayHtml(said.audio, locale === "en" ? `Listen: ${said.text}` : `听：${said.text}`);

/**
 * LIST_ITEM is a line of a list that teaches a word or a character: the bold word, then its reading and the rest, such
 * as `- **你好** nǐhǎo：…`, `- **好** hǎo, hào：…`, `- **凉** liáng：凉快、冰凉、凉水` or `- **强壮**（qiángzhuàng）：…`.
 */
const LIST_ITEM = /^(- \*\*)([^*\n]+)(\*\*)([^\n]*)$/gmu;

/** heardItem is what a line of a list is heard as: the word or each reading of the character, and the words after it. */
function heardItem(term: string, rest: string): { readonly term: readonly Said[]; readonly words?: Said } {
  const colon = rest.search(/[：:]/u);
  const reading = (colon < 0 ? rest : rest.slice(0, colon)).replace(/[（）()]/gu, " ").trim();
  if ([...term].length > 1) return { term: [{ text: term, audio: heard(term) }] };
  const readings = reading
    .split(/[,，、\s]+/u)
    .filter((r) => r !== "")
    .map((r) => [r, syllableOf(r)] as const)
    .filter((r): r is readonly [string, { readonly plain: string; readonly tone: number }] => r[1] !== undefined);
  const said: readonly Said[] =
    readings.length > 0
      ? readings.map(([r, s]) => ({ text: `${term} ${r}`, audio: heardSyllable(term, s.plain, s.tone) }))
      : [{ text: term, audio: heard(term) }];
  const after = colon < 0 ? "" : plainOf(rest.slice(colon + 1)).trim();
  // The words a character is taught in each hold it; a definition, which may also list with 、, does not.
  const listed = /^\p{Script=Han}+(?:、\p{Script=Han}+)+$/u.test(after) && after.split("、").every((w) => w.includes(term));
  const words = listed ? { text: after, audio: heard(after) } : undefined;
  return words ? { term: said, words } : { term: said };
}

/** heardList gives a text's lists of words and characters their play buttons, and gathers what each says. */
function heardList(text: Text, found: Map<string, readonly Said[]>): Text {
  const mark = (locale: "en" | "zh-CN") =>
    text[locale].replace(LIST_ITEM, (line, open: string, inner: string, close: string, rest: string) => {
      const term = plainOf(inner).trim();
      if (!HAN.test(term)) return line;
      const item = heardItem(term, rest);
      // A word is heard as its first list says it, which a later list in an explanation repeats.
      if (!found.has(term)) found.set(term, item.term);
      const words = item.words ? button(item.words, locale) : "";
      return `${open}${inner}${close}${item.term.map((s) => button(s, locale)).join("")}${rest}${words}`;
    });
  return { ...text, en: mark("en"), "zh-CN": mark("zh-CN") };
}

/** MARKED are the vowels with a tone mark. */
const MARKED = "āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ";

/** TONED is a word of pinyin with at least one tone mark, alone in its text: mā, māma, péngyou, xī'ān. */
const TONED = new RegExp(`(?<![A-Za-zÀ-ɏ<"=/'])([a-zü${MARKED}']*[${MARKED}][a-zü${MARKED}']*)(?![A-Za-zÀ-ɏ>"'])`, "gu");

/**
 * syllablesOf splits a word of pinyin into its syllables, each with its tone, the neutral tone where it has no mark:
 * the longest syllable first, a shorter one where the rest would not split, and at each apostrophe; undefined if it
 * does not split.
 */
export function syllablesOf(
  word: string,
): readonly { readonly written: string; readonly plain: string; readonly tone: number }[] | undefined {
  const chars = [...word.normalize("NFC")];
  const split = (at: number): { readonly written: string; readonly plain: string; readonly tone: number }[] | undefined => {
    if (at === chars.length) return [];
    if (chars[at] === "'") return at > 0 ? split(at + 1) : undefined;
    for (let end = Math.min(chars.length, at + 6); end > at; end--) {
      const written = chars.slice(at, end).join("");
      if (written.includes("'") || [...written].filter((c) => MARKED.includes(c)).length > 1) continue;
      const s = syllableOf(written);
      if (!s) continue;
      const rest = split(end);
      if (rest) return [{ written, ...s }, ...rest];
    }
    return undefined;
  };
  return split(0);
}

/** heardSyllables gives each toned word of pinyin of a pinyin lesson's text a play button after it, outside its tags. */
function heardSyllables(text: Text): Text {
  const mark = (locale: "en" | "zh-CN") =>
    text[locale]
      .split(/(<[^>]*>|\$[^$]*\$)/u)
      .map((part, i) =>
        i % 2 === 1
          ? part
          : part.replace(TONED, (word: string) => {
              const syllables = syllablesOf(word);
              if (!syllables) return word;
              const [one] = syllables;
              const audio =
                syllables.length === 1 && one
                  ? heardSyllable(carrierOf(one.plain, one.tone), one.plain, one.tone)
                  : heardSsml(speak(syllables.map((s) => saidSsml(carrierOf(s.plain, s.tone), s.plain, s.tone)).join("")));
              return `${word}${button({ text: word, audio }, locale)}`;
            }),
      )
      .join("");
  return { ...text, en: mark("en"), "zh-CN": mark("zh-CN") };
}

/** SOLUTION_SOUNDS is how many words of its lists a question plays with its solution, at most. */
const SOLUTION_SOUNDS = 3;

/** soundsOf are the words of a topic's lists a solution names, in bold or in quotation marks, in the order it names them. */
function soundsOf(problem: Problem, found: ReadonlyMap<string, readonly Said[]>): readonly Sound[] {
  const solution = plainOf(problem.solution["zh-CN"]);
  const named = [...solution.matchAll(/\*\*([^*]+)\*\*|“([^”]+)”/gu)].map((m) => (m[1] ?? m[2]!).trim());
  const out: Sound[] = [];
  for (const term of new Set(named)) {
    const said = found.get(term);
    if (!said) continue;
    // A character of several readings is heard in the one the solution writes, else in its first.
    out.push(said.find((s) => solution.includes(s.text.slice(term.length + 1))) ?? said[0]!);
    if (out.length === SOLUTION_SOUNDS) break;
  }
  return out;
}

/** withSolutionSounds plays the words of a topic's lists that a solution names, once its question is answered. */
const withSolutionSounds =
  (generate: Generator, found: ReadonlyMap<string, readonly Said[]>): Generator =>
  (rng, difficulty) => {
    const problem = generate(rng, difficulty);
    if (problem.solutionSounds) return problem;
    const sounds = soundsOf(problem, found);
    return sounds.length > 0 ? { ...problem, solutionSounds: sounds } : problem;
  };

/** heardWords remembers what the lists of each heard topic say, for the tests. */
const heardWords = new Map<string, ReadonlyMap<string, readonly Said[]>>();

/** heardListsOf are, by topic, the words and characters of its lists and what each is heard as. */
export const heardListsOf = (): ReadonlyMap<string, ReadonlyMap<string, readonly Said[]>> => heardWords;

/**
 * withSounds lets every word and character of the lists of the heard courses be heard beside it, with the words a
 * question's solution names, and every toned syllable of their pinyin lessons; other topics stay as they are.
 */
export function withSounds(topics: readonly TopicDef[], courses: readonly CourseDef[]): readonly TopicDef[] {
  const ids = heardTopicIds(courses);
  return topics.map((topic) => {
    if (!ids.has(topic.id)) return topic;
    if (topic.strand === "pinyin")
      return {
        ...topic,
        ...(topic.intro && { intro: heardSyllables(topic.intro) }),
        knowledgePoints: topic.knowledgePoints.map((kp) => ({ ...kp, explanation: heardSyllables(kp.explanation) })),
      };
    if (!HEARD_STRANDS.has(topic.strand ?? "")) return topic;
    const found = new Map<string, readonly Said[]>();
    const intro = topic.intro && heardList(topic.intro, found);
    const points = topic.knowledgePoints.map((kp) => ({ ...kp, explanation: heardList(kp.explanation, found) }));
    heardWords.set(topic.id, found);
    if (found.size === 0) return topic;
    return {
      ...topic,
      ...(intro && { intro }),
      knowledgePoints: points.map((kp) => ({ ...kp, generate: withSolutionSounds(kp.generate, found) })),
    };
  });
}

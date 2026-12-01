// Every word a word topic teaches can be heard (docs/english-development-plan.md E10.1): a play button beside each word
// of a topic's list, and the listed words a question's solution names played with that solution, once it is answered,
// never before, so that hearing never gives an answer away.

import { type Generator, type Problem, type Sound, sayHtml, type Text, type TopicDef } from "@ga/content";

import { heard } from "./audio.ts";
import { heteronyms } from "./levels/words.ts";

/** LIST_ITEM is a line of a list that teaches a word: the bold word, then its meaning, as `- **thirteen**: the number 13`. */
const LIST_ITEM = /^(- \*\*)([^*\n]+)(\*\*)([^\n]*)$/gmu;

/** WORD is a word or a phrase of words, with the hyphens and apostrophes inside them, but no affix such as *-ful*. */
const WORD = /^[A-Za-z]+(?:[-' ][A-Za-z]+)*$/u;

/** Said is a word of a list as it is heard: what its button says and the recording it plays. */
interface Said {
  readonly text: string;
  readonly audio: string;
}

/** button is the play button of a word in a locale, named by what it says. */
const button = (said: Said, locale: "en" | "zh-CN"): string =>
  sayHtml(said.audio, locale === "en" ? `Listen: ${said.text}` : `听：${said.text}`);

/** heardList gives the words of a text's lists their play buttons, and gathers what each says. */
function heardList(text: Text, found: Map<string, Said>): Text {
  const mark = (locale: "en" | "zh-CN") =>
    text[locale].replace(LIST_ITEM, (line, open: string, inner: string, close: string, rest: string) => {
      const word = inner.trim();
      // A heteronym said alone is said one way whatever its meaning, so it is heard only in its sentences.
      if (!WORD.test(word) || heteronyms.has(word.toLowerCase())) return line;
      const said = found.get(word) ?? { text: word, audio: heard(word) };
      found.set(word, said);
      return `${open}${inner}${close}${button(said, locale)}${rest}`;
    });
  return { ...text, en: mark("en"), "zh-CN": mark("zh-CN") };
}

/** SOLUTION_SOUNDS is how many words of its list a question plays with its solution, at most. */
const SOLUTION_SOUNDS = 3;

/** soundsOf are the words of a topic's list a solution names in bold, in the order it names them. */
function soundsOf(problem: Problem, found: ReadonlyMap<string, Said>): readonly Sound[] {
  const named = [...problem.solution.en.matchAll(/\*\*([^*]+)\*\*/gu)].map((m) => m[1]!.trim());
  const out: Sound[] = [];
  for (const word of new Set(named)) {
    const said = found.get(word);
    if (!said) continue;
    out.push(said);
    if (out.length === SOLUTION_SOUNDS) break;
  }
  return out;
}

/** withSolutionSounds plays the words of a topic's list that a solution names, once its question is answered. */
const withSolutionSounds =
  (generate: Generator, found: ReadonlyMap<string, Said>): Generator =>
  (rng, difficulty) => {
    const problem = generate(rng, difficulty);
    if (problem.solutionSounds) return problem;
    const sounds = soundsOf(problem, found);
    return sounds.length > 0 ? { ...problem, solutionSounds: sounds } : problem;
  };

/** heardWords remembers what the list of each word topic says, for the tests. */
const heardWords = new Map<string, ReadonlyMap<string, Said>>();

/** heardListsOf are, by topic, the words of its list and what each is heard as. */
export const heardListsOf = (): ReadonlyMap<string, ReadonlyMap<string, Said>> => heardWords;

/** withWordSounds lets every word of the lists of the vocabulary topics be heard beside it, and with the solutions that name it. */
export function withWordSounds(topics: readonly TopicDef[]): readonly TopicDef[] {
  return topics.map((topic) => {
    if (topic.strand !== "vocabulary") return topic;
    const found = new Map<string, Said>();
    const intro = topic.intro && heardList(topic.intro, found);
    const points = topic.knowledgePoints.map((kp) => ({ ...kp, explanation: heardList(kp.explanation, found) }));
    if (found.size === 0) return topic;
    heardWords.set(topic.id, found);
    return {
      ...topic,
      ...(intro && { intro }),
      knowledgePoints: points.map((kp) => ({ ...kp, generate: withSolutionSounds(kp.generate, found) })),
    };
  });
}

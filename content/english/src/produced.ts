// Producing, not only recognizing (docs/english-development-plan.md E10.4): knowledge points first written as choices
// whose sentences ask for one form of one word are answered by typing that form instead. The bank, the explanation, the
// solution and the feedback on each wrong option stay; the options become the wrong responses the feedback answers, and
// a word in brackets after the sentence names the word to put in the right form where the sentence does not already.

import { type KnowledgePointDef, type Problem, type Text, type TopicDef, t } from "@ga/content";

/**
 * Cue names the word a typed form is made from: "base" is the option the others are made from, "verb" the plain form of
 * the verb the options are forms of, "pronoun" the subject pronoun of the right one (or the
 * noun every option starts with), "shared" the word every option is
 * made from, "initial" the first letter and the length of the right word,
 * and a word the same word every time.
 */
export type Cue = "base" | "verb" | "pronoun" | "shared" | "initial" | { readonly word: string };

/** Produced describes a choice made typed: the question it asks, if not its own, and the cue its sentences lack. */
export interface Produced {
  readonly question?: Text;
  readonly cue?: Cue;
  /** also are the other responses that are right once the options are gone, unless an option already marked them wrong. */
  readonly also?: (right: string) => readonly string[];
}

/** stem is a word without the final e or y that an ending may drop or change. */
const stem = (word: string): string => word.replace(/[ey]$/u, "");

/**
 * baseOf is the option the other one-word options are made from, as *cost* in *cost, costs, costing* or *multiply* in
 * *multiply, multiplies, multiplying*, or undefined if there is none.
 */
export function baseOf(options: readonly string[]): string | undefined {
  const single = options.filter((o) => !o.includes(" "));
  if (single.length < 2) return undefined;
  return (
    single.find((b) => single.every((o) => o === b || o.toLowerCase().startsWith(stem(b.toLowerCase())))) ??
    single.find((b) => single.every((o) => o === b || COMPARED[o.toLowerCase()] === b.toLowerCase()))
  );
}

/** COMPARED is the plain adjective of each irregular comparative and superlative, as *bad* for *worse* and *worst*. */
const COMPARED: Readonly<Record<string, string>> = { worse: "bad", worst: "bad", better: "good", best: "good" };

/** BE are the forms of *be*. */
const BE = new Set(["be", "am", "is", "are", "was", "were", "being", "been"]);

/** HELPERS is the plain form of each form of the helping verbs *have* and *do*. */
const HELPERS: Readonly<Record<string, string>> = { has: "have", have: "have", had: "have", do: "do", does: "do", did: "do" };

/**
 * verbOf is the plain verb the right option is a form of: *be*, *have* or *do* for their forms, else the option whose -s
 * form is another option; options that share their words after the verb, as *took place* and *takes place*, keep them.
 */
export function verbOf(options: readonly string[], right: string): string | undefined {
  const tail = right.includes(" ") ? right.slice(right.indexOf(" ")) : "";
  if (tail && options.every((o) => o.endsWith(tail) && !o.slice(0, -tail.length).includes(" "))) {
    const verb = verbOf(
      options.map((o) => o.slice(0, -tail.length)),
      right.slice(0, -tail.length),
    );
    return verb === undefined ? undefined : `${verb}${tail}`;
  }
  const single = options.filter((o) => !o.includes(" ")).map((o) => o.toLowerCase());
  const lower = right.toLowerCase();
  if (BE.has(lower)) return "be";
  if (HELPERS[lower]) return HELPERS[lower];
  const third = (v: string) => [`${v}s`, `${v}es`, `${v.slice(0, -1)}ies`];
  return single.find((v) => third(v).some((s) => single.includes(s)));
}

/** TWIN is the form of *be* of the same number in the other tense. */
const TWIN: Readonly<Record<string, string>> = { is: "was", was: "is", are: "were", were: "are" };

/** SUBJECT is the subject pronoun of each form of a personal pronoun. */
const SUBJECT: Readonly<Record<string, string>> = Object.fromEntries(
  [
    ["I", "i me my mine myself"],
    ["we", "we us our ours ourselves"],
    ["you", "you your yours yourself yourselves"],
    ["he", "he him his himself"],
    ["she", "she her hers herself"],
    ["it", "it its itself"],
    ["they", "they them their theirs themselves"],
  ].flatMap(([subject, forms]) => forms!.split(" ").map((form) => [form, subject!])),
);

/** sharedOf is the longest word of an option that every option contains, as *careful* in *more careful, most careful*. */
export function sharedOf(options: readonly string[]): string | undefined {
  const words = options.flatMap((o) => o.toLowerCase().split(/\s+/u)).sort((a, b) => b.length - a.length);
  return words.find((w) => w.length > 2 && options.every((o) => o.toLowerCase().includes(w)));
}

/** lettersOf is the first letter of a word and how many letters it has, as *a…, 13 letters* for *approximately*. */
export const lettersOf = (word: string): string => `${word.charAt(0)}…, ${word.replace(/[^\p{L}]/gu, "").length} letters`;

/** cueOf is the word a cue names for a problem's options and right option, or undefined if it names none. */
export function cueOf(cue: Cue, options: readonly string[], right: string): string | undefined {
  if (cue === "base") return baseOf(options);
  if (cue === "verb") return verbOf(options, right);
  if (cue === "initial") return lettersOf(right);
  if (cue === "pronoun")
    return SUBJECT[right.toLowerCase()] ?? options.find((b) => options.every((o) => o.toLowerCase().startsWith(stem(b.toLowerCase()))));
  if (cue === "shared") return sharedOf(options);
  return cue.word;
}

/** withLastLine adds text to the end of the last line of a text, in every locale. */
const withLastLine = (text: Text, add: string): Text => ({ ...text, en: `${text.en} ${add}`, "zh-CN": `${text["zh-CN"]} ${add}` });

/** withQuestion puts a question in place of the first paragraph of a prompt, in every locale. */
const withQuestion = (prompt: Text, question: Text): Text => {
  const rest = (s: string) => s.slice(s.indexOf("\n\n") < 0 ? s.length : s.indexOf("\n\n"));
  return { ...prompt, en: `${question.en}${rest(prompt.en)}`, "zh-CN": `${question["zh-CN"]}${rest(prompt["zh-CN"])}` };
};

/** typedProblem is a choice problem answered by typing its right option, its other options the wrong responses. */
export function typedProblem(problem: Problem, produced: Produced, where: string): Problem {
  const input = problem.answer.input;
  if (input.kind !== "choice") throw new Error(`${where}: not a choice`);
  const options = input.options.map((o) => o.en);
  const right = options[Number(problem.canonical)];
  if (right === undefined) throw new Error(`${where}: no right option`);
  const wrong = options.filter((_, i) => i !== Number(problem.canonical));
  const cue = produced.cue === undefined ? undefined : cueOf(produced.cue, options, right);
  if (produced.cue !== undefined && cue === undefined) throw new Error(`${where}: no cue among ${options.join(", ")}`);
  const also = (produced.also?.(right) ?? []).filter((a) => !wrong.some((w) => w.toLowerCase() === a));
  const prompt = produced.question ? withQuestion(problem.prompt, produced.question) : problem.prompt;
  return {
    ...problem,
    prompt: cue === undefined ? prompt : withLastLine(prompt, `(${cue})`),
    answer: { checker: "word-form", expected: [right, ...also], input: { kind: "text" } },
    canonical: right,
    wrong,
    ...(problem.mistakes && {
      mistakes: problem.mistakes.map((m) => ({ ...m, response: options[Number(m.response)] ?? m.response })),
    }),
  };
}

/** typedPoint is a knowledge point of choices answered by typing instead. */
export const typedPoint = (kp: KnowledgePointDef, produced: Produced, where: string): KnowledgePointDef => ({
  ...kp,
  generate: (rng, difficulty) => typedProblem(kp.generate(rng, difficulty), produced, where),
});

/** form asks for the form of the word in brackets, the word the cue names. */
const form = (cue?: Cue): Produced => ({
  question: t("Type the form of the word in brackets that completes the sentence.", "输入括号中词语的正确形式，补全句子。"),
  ...(cue && { cue }),
});

/** meant asks for the word that has a meaning, its first letter and length given. */
const meant: Produced = {
  question: t(
    "Type the word that has this meaning. Its first letter and its number of letters are given.",
    "输入具有这个意思的词，已给出首字母和字母数。",
  ),
  cue: "initial",
};

/** filled asks for the word that completes a sentence, its first letter and length given. */
const filled: Produced = {
  question: t(
    "Type the word that completes the sentence. Its first letter and its number of letters are given.",
    "输入能补全句子的词，已给出首字母和字母数。",
  ),
  cue: "initial",
};

/** spelled asks for a word made of parts, spelled correctly. */
const spelled: Produced = { question: t("Type the word the parts make, spelled correctly.", "输入这些部分组成的词，拼写要正确。") };

/** producedPoints are the knowledge points answered by typing, by topic id and knowledge point id. */
export const producedPoints: Readonly<Record<string, Readonly<Record<string, Produced>>>> = {
  // Grades 1 and 2.
  "one-and-more-than-one": { "adding-s": form("base"), "adding-es": form("base") },
  "a-or-an": { "a-or-an-before-a-word": form("base"), "a-or-an-with-a-describing-word": form("base") },
  "clapping-syllables": { "putting-parts-together": spelled },
  "past-tense-with-ed": { "now-or-already": form("base") },
  "adjectives-that-compare": { "er-or-est": form("base"), "spelling-er-and-est": spelled },
  // Grades 4 and 5.
  "progressive-verb-tenses": { "forming-progressive": form("shared") },
  "reflexive-pronouns": { "choosing-reflexive-pronouns": form("pronoun") },
  "between-among-in-and-into": { "choosing-in-or-into": form("base") },
  "future-perfect-tense": { "choosing-the-future-perfect": form("shared") },
  // *has already measured* is as right as *had already measured* once the options are gone.
  "helping-verbs": { "choosing-helping-verbs": { ...form("verb"), also: (right) => (/^ha(s|ve)$/iu.test(right) ? ["had"] : []) } },
  "prefixes-in-im-il-and-ir": { "choosing-the-form-of-the-prefix": { cue: "initial" } },
  "blended-and-shortened-words": { "the-full-word-of-a-short-one": { cue: "initial" } },
  "academic-words-2": { "academic-2-use": filled },
  "academic-words-3": { "academic-3-use": filled },
  "using-a-thesaurus": { "choosing-a-synonym-that-fits": filled, "rejecting-the-wrong-shade": filled },
  "greek-roots-of-science": { "word-from-the-root": meant },
  "latin-roots-of-earth-and-sky": { "word-from-the-root": meant },
  // Grade 6.
  "who-and-whom": {
    "who-or-whom-in-questions": form("base"),
    "who-or-whom-in-clauses": form("base"),
    "whom-after-a-preposition": form("base"),
  },
  "participial-phrases": { "ing-or-ed-participles": form("base") },
  "who-which-and-that": { "whose-or-whos": form("base") },
  "subject-verb-agreement-with-phrases-between": { "verb-after-a-phrase": form("verb") },
  "good-and-well-bad-and-badly": { "bad-or-badly": form("base") },
  "irregular-past-participles": { "participle-after-have": form(), "past-or-participle": form() },
  "possessives-of-plural-and-compound-nouns": { "plural-possessives": form() },
  "spelling-doubling-final-consonants": {
    "doubling-in-short-words": spelled,
    "doubling-in-longer-words": spelled,
    "when-not-to-double": spelled,
  },
  "spelling-words-with-prefixes": {
    "double-letters-at-the-seam": spelled,
    "keeping-the-base-word": spelled,
    "prefixes-that-take-a-hyphen": spelled,
  },
  // Grades 7 to 9.
  "spelling-words-with-suffixes": {
    "dropping-or-keeping-e": spelled,
    "changing-y-to-i": spelled,
    "keeping-e-after-c-and-g": spelled,
  },
  "pronouns-in-compound-subjects-and-objects": { "pronouns-after-prepositions": form("pronoun") },
  // Agreement is what is asked: the past form of the same number is as right as the present.
  "agreement-with-tricky-subjects": {
    "groups-and-amounts": { ...form("verb"), also: (right) => [TWIN[right.toLowerCase()] ?? []].flat() },
  },
  "verb-moods": { "the-subjunctive": form("verb") },
  "the-subjunctive-in-demands-and-proposals": { "the-base-form-after-that": form("verb"), "it-is-essential-that": form("verb") },
  "the-subjunctive-in-wishes-and-conditions": { "were-for-the-unreal": form("verb") },
  "plurals-from-latin-and-greek": {
    "making-the-plural": { question: t("Type the plural that completes the phrase.", "输入补全短语的复数形式。") },
  },
  ...Object.fromEntries(
    [
      "latin-roots-4",
      "greek-roots-3",
      "suffixes-of-science-and-medicine",
      "suffixes-that-form-adjectives",
      "latin-roots-5",
      "greek-roots-4",
      "latin-roots-6",
      "suffixes-that-form-nouns",
      "greek-roots-5",
      "latin-roots-7",
      "greek-roots-6",
      "word-parts-that-form-verbs",
    ].map((id) => [id, { "word-from-the-part": meant }]),
  ),
  "gerund-and-infinitive-phrases": { "gerund-or-infinitive-after-a-verb": form("base") },
  "modal-perfects-in-writing": { "the-past-if-clause": form("shared") },
  "possessives-before-gerunds": {
    "the-possessive-before-the-gerund": form("pronoun"),
    "gerund-or-participle": form("pronoun"),
  },
  // IELTS: the sentence is completed with a word of the text, as in the test; a summary keeps its box of words.
  "ielts-sentence-and-summary-completion": { "ielts-sentence-completion": {} },
  "comparatives-and-superlatives": { "more-and-most": form("shared") },
};

/** producedByPrefix are the knowledge points answered by typing in every topic whose id starts with a prefix. */
export const producedByPrefix: Readonly<Record<string, Readonly<Record<string, Produced>>>> = {
  // The words of B2 and above, those of IELTS among them, are typed from their meaning as well as from a sentence.
  "b2-words-": { meaning: meant },
  "c1-words-": { meaning: meant },
  "c2-words-": { meaning: meant },
};

/** produce answers the listed knowledge points by typing, failing loudly if an id names no topic or knowledge point. */
export function produce(topics: readonly TopicDef[], points: typeof producedPoints, byPrefix: typeof producedByPrefix = {}): TopicDef[] {
  const byId = new Map(topics.map((topic) => [topic.id, topic]));
  for (const [id, kps] of Object.entries(points)) {
    const topic = byId.get(id);
    if (!topic) throw new Error(`produce: no topic ${id}`);
    for (const kp of Object.keys(kps))
      if (!topic.knowledgePoints.some((k) => k.id === kp)) throw new Error(`produce: no knowledge point ${id}/${kp}`);
  }
  for (const [prefix, kps] of Object.entries(byPrefix))
    for (const kp of Object.keys(kps))
      if (!topics.some((topic) => topic.id.startsWith(prefix) && topic.knowledgePoints.some((k) => k.id === kp)))
        throw new Error(`produce: no topic ${prefix}… with ${kp}`);
  const forTopic = (id: string) => {
    const prefixed = Object.entries(byPrefix).filter(([prefix]) => id.startsWith(prefix));
    return prefixed.length === 0 ? points[id] : Object.assign({}, ...prefixed.map(([, kps]) => kps), points[id]);
  };
  return topics.map((topic) => {
    const kps: Readonly<Record<string, Produced>> | undefined = forTopic(topic.id);
    if (!kps) return topic;
    return {
      ...topic,
      knowledgePoints: topic.knowledgePoints.map((kp) => {
        const produced = kps[kp.id];
        return produced ? typedPoint(kp, produced, `${topic.id}/${kp.id}`) : kp;
      }),
    };
  });
}

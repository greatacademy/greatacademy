// Grade 2: the course. Each unit is a theme and teaches phonics, sentence building, words, reading and writing
// together, with a reading unit on the theme, whose passages the unit's listening plays and whose sentences its speaking
// reads aloud. The phonics topics are those of the phonics course and keep their ids.

import { type CourseDef, type Text, t, type UnitDef, YOUNG_PACE } from "@ga/content";

const phonics = t("Phonics", "自然拼读");
const grammar = t("Grammar", "语法");
const words = t("Words", "词汇");
const reading = t("Reading", "阅读");
const writing = t("Writing", "写作");

/** unit builds a unit of five modules on a theme, leaving out a module with no topics. */
const unit = (
  title: Text,
  parts: { phonics: string[]; grammar: string[]; words: string[]; reading: string[]; writing: string[] },
  readingUnit: string,
): UnitDef => ({
  title,
  modules: [
    { title: phonics, topics: parts.phonics },
    { title: grammar, topics: parts.grammar },
    { title: words, topics: parts.words },
    { title: reading, topics: parts.reading },
    { title: writing, topics: parts.writing },
  ].filter((m) => m.topics.length > 0),
  reading: [readingUnit],
});

const units: readonly UnitDef[] = [
  unit(
    t("Long Ago and Today", "过去和现在"),
    {
      phonics: ["reading-words-with-silent-e", "spelling-words-with-silent-e", "hearing-words-with-silent-e", "saying-words-with-silent-e"],
      grammar: ["irregular-past-verbs", "capitals-for-holidays-and-places"],
      words: ["context-clues"],
      reading: ["beginning-middle-and-end", "why-the-author-wrote-it"],
      writing: [],
    },
    "long-ago-and-today",
  ),
  unit(
    t("Our Neighborhood", "我们的社区"),
    {
      phonics: [
        "reading-words-with-vowel-teams",
        "spelling-words-with-vowel-teams",
        "hearing-words-with-vowel-teams",
        "saying-words-with-vowel-teams",
      ],
      grammar: ["is-are-was-were", "reflexive-pronouns"],
      words: ["using-a-dictionary-and-glossary"],
      reading: ["text-features", "the-focus-of-each-paragraph"],
      writing: [],
    },
    "our-neighborhood",
  ),
  unit(
    t("Animals Big and Small", "大大小小的动物"),
    {
      phonics: [],
      grammar: ["adjectives-that-compare", "irregular-plurals", "collective-nouns", "adjectives-and-adverbs"],
      words: ["stronger-and-weaker-words", "compound-words"],
      reading: ["two-texts-on-one-topic", "reasons-that-support-a-point"],
      writing: ["facts-that-belong-together", "writing-an-opinion-with-reasons"],
    },
    "animals-big-and-small",
  ),
  unit(
    t("Tales to Tell", "讲故事"),
    {
      phonics: [],
      grammar: ["making-contractions"],
      words: [],
      reading: ["how-characters-feel", "characters-see-it-differently", "lesson-of-a-story", "comparing-two-stories"],
      writing: ["telling-a-story-in-order", "writing-a-story-with-an-ending"],
    },
    "tales-to-tell",
  ),
  unit(
    t("How Things Work", "东西是怎样工作的"),
    {
      phonics: [],
      grammar: ["and-but-and-or", "rearranging-a-sentence"],
      words: ["prefixes-un-and-re"],
      reading: ["steps-in-a-procedure", "reading-a-diagram"],
      writing: ["writing-a-how-to-or-report", "fixing-my-sentences"],
    },
    "how-things-work",
  ),
  unit(
    t("Letters and Celebrations", "书信和庆祝"),
    {
      phonics: ["reading-decodable-sentences", "saying-decodable-sentences", "writing-decodable-sentences"],
      grammar: ["commas-in-letters", "formal-and-informal-english"],
      words: [],
      reading: ["sound-and-rhythm-in-poems"],
      writing: ["writing-a-thank-you-note"],
    },
    "letters-and-celebrations",
  ),
];

/** courseGrade2 is the English course of grade 2. */
export const courseGrade2: CourseDef = {
  id: "english-grade-2",
  pace: YOUNG_PACE,
  title: t("English, Grade 2", "英语：二年级"),
  description: t(
    "Grade 2 English for native speakers, in six themes from *Long Ago and Today* to *Letters and Celebrations*. Each theme teaches phonics, from words with a silent e and vowel teams to whole short sentences; grammar, with past verbs that change, *is*, *are*, *was* and *were*, reflexive pronouns, comparing with *-er* and *-est*, plurals that change, collective nouns, adjectives and adverbs, contractions, *and*, *but* and *or*, moving the parts of a sentence, capitals for holidays and places, the commas of a letter, and formal and informal English; words, with clues in the sentence, the dictionary and glossary, compound words, the prefixes *un-* and *re-* and shades of meaning; reading stories, fables and poems for their beginning, middle and end, their lesson, how characters feel and see things differently, and the sounds of a poem; and reading texts of facts for what each paragraph is about, why the author wrote them, their features and diagrams, the steps of a procedure, the reasons for each point, and two texts on one topic. In writing, children fix their own sentences, and write an opinion with reasons, a how-to or a report, and a story with an ending, which a model judges. Each theme closes by listening to its passages read aloud and reading its sentences aloud.",
    "面向母语学习者的二年级英语，分六个主题，从《过去和现在》到《书信和庆祝》。每个主题都教自然拼读，从含不发音 e 的词和元音组合到完整的短句；教语法，包括不规则的过去式、*is*、*are*、*was* 和 *were*、反身代词、用 *-er* 和 *-est* 比较、不规则复数、集合名词、形容词和副词、缩写形式、*and*、*but* 和 *or*、调换句子成分的位置、节日和地名的大写、书信中的逗号，以及正式和非正式英语；教词汇，包括借助句中线索理解词义、使用词典和词汇表、复合词、前缀 *un-* 和 *re-* 以及词义的细微差别；教读故事、寓言和诗，理解它们的开头、中间和结尾、道理、人物的感受和不同看法，以及诗的声音；教读讲事实的短文，理解每段讲什么、作者为什么写它、文章的版式特征和图解、操作步骤、每个观点的理由，以及同一话题的两篇文章。写作方面，孩子学习修改自己的句子，并写有理由的看法、操作说明或小报告，以及有结尾的故事，由模型评判。每个主题最后都要听本主题篇章的朗读，并大声朗读其中的句子。",
  ),
  group: t("English", "英语"),
  buildsOn: ["english-grade-1"],
  units,
  reading: units.flatMap((u) => u.reading ?? []),
};

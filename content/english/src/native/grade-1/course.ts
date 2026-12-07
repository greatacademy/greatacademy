// Grade 1: the course. Each unit is a theme and teaches phonics, sentence building, reading and writing together, with a
// reading unit on the theme, whose passages the unit's listening plays and whose sentences its speaking reads aloud.
// The phonics topics are those of the phonics course and keep their ids.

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
    t("All About Me", "关于我"),
    {
      phonics: ["capital-and-small-letters", "alphabetical-order", "first-and-last-letters"],
      grammar: ["starting-a-sentence-with-a-capital", "capitals-for-names"],
      words: [],
      reading: ["who-and-where-in-a-story", "who-is-telling-the-story"],
      writing: [],
    },
    "all-about-me",
  ),
  unit(
    t("Pets and Animals", "宠物和动物"),
    {
      phonics: ["reading-short-vowel-words", "spelling-short-vowel-words", "hearing-short-vowel-words", "saying-short-vowel-words"],
      grammar: ["naming-words", "one-and-more-than-one", "this-that-these-and-those", "owning-with-apostrophe-s"],
      words: ["sorting-and-defining-words"],
      reading: ["rhyming-words", "words-for-feelings-and-senses", "fiction-and-nonfiction"],
      writing: [],
    },
    "pets-and-animals",
  ),
  unit(
    t("Home and School", "家和学校"),
    {
      phonics: ["reading-words-with-digraphs", "spelling-words-with-digraphs", "hearing-words-with-digraphs", "saying-words-with-digraphs"],
      grammar: [
        "telling-and-asking-sentences",
        "word-order-in-a-sentence",
        "action-words",
        "verbs-that-match-the-naming-word",
        "commands-and-exclamations",
      ],
      words: [],
      reading: ["what-happens-first-next-and-last", "central-message-of-a-story"],
      writing: ["a-sentence-tells-a-whole-idea"],
    },
    "home-and-school",
  ),
  unit(
    t("Weather and Seasons", "天气和季节"),
    {
      phonics: ["reading-words-with-blends", "spelling-words-with-blends", "hearing-words-with-blends", "saying-words-with-blends"],
      grammar: ["describing-words", "a-or-an", "words-that-tell-where-and-when", "commas-in-dates-and-lists"],
      words: ["using-the-sentence-to-find-meaning", "look-peek-and-stare"],
      reading: ["clapping-syllables", "comparing-two-characters-experiences"],
      writing: ["adding-a-describing-word"],
    },
    "weather-and-seasons",
  ),
  unit(
    t("Food and Friends", "食物和朋友"),
    {
      phonics: ["reading-sight-words", "spelling-sight-words"],
      grammar: ["he-she-it-and-they", "joining-with-and", "joining-with-but-or-so-because", "past-tense-with-ed"],
      words: ["endings-that-change-a-word"],
      reading: [
        "finding-facts-in-a-text",
        "the-main-topic-of-a-text",
        "headings-and-table-of-contents",
        "pictures-or-words",
        "reasons-an-author-gives",
      ],
      writing: ["writing-an-opinion-sentence", "writing-facts-about-a-topic"],
    },
    "food-and-friends",
  ),
  unit(
    t("Bugs and Growing Things", "小虫和生长的东西"),
    {
      phonics: [],
      grammar: [],
      words: [],
      reading: ["how-two-things-are-connected", "two-texts-same-or-different"],
      writing: ["writing-steps-with-first-and-next", "writing-what-happened"],
    },
    "bugs-and-growing-things",
  ),
];

/** courseGrade1 is the English course of grade 1. */
export const courseGrade1: CourseDef = {
  id: "english-grade-1",
  pace: YOUNG_PACE,
  title: t("English, Grade 1", "英语：一年级"),
  description: t(
    "Grade 1 English for native speakers, with an adult nearby, in six themes from *All About Me* to *Bugs and Growing Things*. Each theme teaches phonics, from letters and short vowels to digraphs, blends and sight words; building sentences, with capitals, end marks and commas, word order, naming, action and describing words, plurals, owning with *'s*, verbs that match, the past with *-ed*, *this* and *that*, *he*, *she*, *it* and *they*, words for where and when, commands and exclamations, and joining with *and*, *but*, *or*, *so* and *because*; words, by their sentence, their endings, their group and their strength; reading short stories and texts of facts, for who and where, who tells it, the order of events, the message, feelings and senses, two characters compared, fiction or facts, the main topic, headings, pictures, reasons, links and two texts compared; and writing whole sentences, adding detail and telling steps in order, then an opinion, facts and what happened, judged on what they say. Each theme closes by listening to its passages read aloud and reading its sentences aloud.",
    "面向母语学习者的一年级英语，需要大人在旁陪伴，分六个主题，从《关于我》到《小虫和生长的东西》。每个主题都教自然拼读，从字母和短元音到二合字母、辅音连缀和常见词；教造句，包括大写、句末标点和逗号、词序、名称词、动作词、描述词、复数、用 *'s* 表示所属、搭配的动词、用 *-ed* 表示过去、*this* 和 *that*、*he*、*she*、*it*、*they*、表示地点和时间的词、祈使句和感叹句，以及用 *and*、*but*、*or*、*so*、*because* 连接；教词汇，借助句子、词尾、类别和程度理解词义；教读短故事和讲事实的短文，找出人物和地点、讲述者、事情的顺序、道理、感受和感官、两个人物的比较、故事还是知识、主要话题、小标题、图片、理由、联系和两篇短文的比较；还教写完整的句子、添加细节和按顺序写步骤，再写看法、知识和发生的事，按内容评判。每个主题最后都要听本主题篇章的朗读，并大声朗读其中的句子。",
  ),
  group: t("English", "英语"),
  buildsOn: ["english-phonics"],
  units,
  reading: units.flatMap((u) => u.reading ?? []),
};

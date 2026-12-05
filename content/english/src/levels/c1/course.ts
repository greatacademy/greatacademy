// The course of C1, in units on academic themes. Each unit teaches its own words, and shows the topics of formal grammar,
// academic reading and writing that the graph already holds, from B2 and the native grades 9 to 12
// (docs/english-curriculum.md §6.7). Topics whose prerequisites run back through American founding documents or long
// chains of literary analysis stay out: a learner from B2 would meet a wall of native foundations before them.

import { type CourseDef, type Text, t, type UnitDef } from "@ga/content";
import { wordModules } from "../../exams/kit.ts";
import { coreTopicIds } from "../../exams/words/index.ts";
import { type UnitKey, wordTopicsOf } from "./topics.ts";

const modules = {
  words: t("Words", "词汇"),
  grammar: t("Grammar", "语法"),
  reading: t("Reading", "阅读"),
  writing: t("Writing", "写作"),
} as const;

/** Shared are the topics of a unit that the graph already holds, by strand. */
interface Shared {
  readonly grammar?: readonly string[];
  readonly reading?: readonly string[];
  readonly writing?: readonly string[];
}

/**
 * unit builds a unit of C1: its words, then the shared topics, with a module for each strand that has any, and its
 * reading unit when it has one.
 */
function unit(key: UnitKey, title: Text, shared: Shared, readingUnit?: string): UnitDef {
  const parts = { words: wordTopicsOf(key), ...shared };
  return {
    title,
    modules: (["words", "grammar", "reading", "writing"] as const)
      .map((strand) => ({ title: modules[strand], topics: parts[strand] ?? [] }))
      .filter((m) => m.topics.length > 0),
    ...(readingUnit !== undefined && { reading: [readingUnit] }),
  };
}

const units: readonly UnitDef[] = [
  // The core words of the New General Service List that no level up to B2 teaches, shared with CET-4 and the
  // fundamentals of IELTS and TOEFL, come first: they are commoner than any word of C1's own.
  {
    title: t("Core Words", "核心词汇"),
    modules: wordModules((n) => t(`Core Words, ${n}`, `核心词汇（${n}）`), coreTopicIds),
  },
  unit(
    "argument",
    t("Argument and Reasoning", "论证与推理"),
    {
      grammar: [
        "subordination-for-emphasis",
        "clauses-and-phrases-of-concession",
        "the-subjunctive-in-demands-and-proposals",
        "the-subjunctive-in-wishes-and-conditions",
        "inverted-conditionals",
      ],
      reading: ["unstated-assumptions", "comparing-arguments-on-one-issue"],
      writing: [
        "hedging-and-qualification",
        "summarizing-an-opposing-view-fairly",
        "writing-a-critique-of-an-argument",
        "writing-an-argumentative-essay",
      ],
    },
    "c1-reading-argument",
  ),
  unit(
    "research",
    t("Research and Numbers", "研究与数字"),
    {
      grammar: ["reducing-nominalizations", "jargon-and-plain-language", "stacks-of-nouns"],
      reading: ["reading-charts-and-statistics", "how-numbers-can-mislead"],
      writing: ["synthesizing-sources", "quoting-and-paraphrasing", "verbs-for-citing-sources", "signposting-in-academic-writing"],
    },
    "c1-reading-research",
  ),
  unit(
    "language",
    t("Language and Communication", "语言与交流"),
    {
      grammar: ["cleft-sentences", "word-order-for-emphasis"],
      reading: ["comparing-translations"],
      writing: ["choosing-precise-diction", "replacing-cliches"],
    },
    "c1-reading-language",
  ),
  unit(
    "life",
    t("Life Sciences and Medicine", "生命科学与医学"),
    {
      grammar: ["the-passive-and-agency"],
      reading: ["weighing-health-claims", "reading-risk-and-probability"],
      writing: ["keeping-an-objective-tone"],
    },
    "c1-reading-life",
  ),
  unit(
    "matter",
    t("Physical Sciences and Technology", "物质科学与技术"),
    {
      grammar: ["faulty-predication"],
      reading: ["following-a-thought-experiment"],
      writing: ["writing-an-explanatory-essay"],
    },
    "c1-reading-matter",
  ),
  unit(
    "society",
    t("Society, Politics and Law", "社会、政治与法律"),
    {
      grammar: ["agreement-in-hard-cases"],
      reading: ["identifying-bias-in-the-news"],
    },
    "c1-reading-society",
  ),
  unit(
    "economy",
    t("Economy, Business and Work", "经济、商业与工作"),
    {
      grammar: ["tone-and-register-at-work"],
    },
    "c1-reading-economy",
  ),
  unit(
    "arts",
    t("Arts, Media and Culture", "艺术、媒体与文化"),
    {
      grammar: ["inversion-for-effect"],
      reading: ["evaluating-a-review"],
      writing: ["writing-a-review-of-a-work-of-art"],
    },
    "c1-reading-arts",
  ),
  unit(
    "mind",
    t("Character and Feeling", "性格与情感"),
    {
      grammar: ["mixed-conditionals"],
      writing: ["writing-a-personal-essay"],
    },
    "c1-reading-mind",
  ),
  unit(
    "nature",
    t("Nature and Environment", "自然与环境"),
    {
      grammar: ["absolute-phrases"],
    },
    "c1-reading-nature",
  ),
  unit(
    "daily",
    t("Home and Daily Life", "家庭与日常生活"),
    {
      grammar: ["periodic-and-cumulative-sentences"],
    },
    "c1-reading-daily",
  ),
  unit(
    "action",
    t("Action and Movement", "动作与移动"),
    {
      grammar: ["parallelism-and-antithesis"],
      writing: ["writing-a-rhetorical-analysis"],
    },
    "c1-reading-action",
  ),
  unit(
    "manner",
    t("Ways and Qualities", "方式与性质"),
    {
      grammar: ["illogical-comparisons"],
      writing: ["revising-for-clarity"],
    },
    "c1-reading-manner",
  ),
];

/** courses are the course of C1. */
export const courses: readonly CourseDef[] = [
  {
    id: "english-c1",
    title: t("English C1: Senior Electives and Beyond", "英语 C1：高中选修及以上"),
    description: t(
      "The sixth course for learners of English as a foreign language, after B2: the level of IELTS 7 to 8 and CET-6. It first teaches 195 core words of English that no level up to B2 teaches; then thirteen units on academic themes, from argument and research to the sciences, society, the economy, the arts and daily life, teach about 1,800 more words beyond the school lists, with the formal grammar, academic reading and writing of grades 9 to 12: concession, inversion, cleft sentences and the subjunctive; reading charts, claims and opinions; synthesis, citation, critique and argument.",
      "面向把英语作为外语学习者的第六门课程，接在 B2 之后，相当于雅思 7 到 8 分和大学英语六级的水平。先教 B2 及以下各级都没教的 195 个英语核心词；然后是十三个学术主题单元，从论证与研究到科学、社会、经济、艺术和日常生活，教授课程标准词表之外约 1,800 个词，以及 9 到 12 年级的正式语法、学术阅读和写作：让步、倒装、强调句和虚拟语气；读图表、主张和观点；综合、引用、评论和论证。",
    ),
    group: t("English as a Foreign Language", "英语（外语）"),
    buildsOn: ["english-b2"],
    units,
    reading: units.flatMap((u) => u.reading ?? []),
  },
];

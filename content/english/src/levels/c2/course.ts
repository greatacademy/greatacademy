// The course of C2, in units on themes. Each unit teaches its own words, and shows topics of college writing that the
// graph already holds: its words of academic and working life, and its topics of style, register and critical reading,
// with one of its reading units and its conversations (docs/english-curriculum.md §6.7). The research paper and the long
// summaries stay in college writing, whose chains run back through the native grades' summaries.

import { type CourseDef, type Text, t, type UnitDef } from "@ga/content";
import { type UnitKey, wordTopicsOf } from "./topics.ts";

const modules = {
  words: t("Words", "词汇"),
  college: t("Words of College and Work", "大学与职场词汇"),
  style: t("Sentences and Style", "句子与文风"),
  reading: t("Reading", "阅读"),
  writing: t("Writing", "写作"),
} as const;

/** Shared are the topics of a unit that college writing already holds, by strand. */
interface Shared {
  readonly college?: readonly string[];
  readonly style?: readonly string[];
  readonly reading?: readonly string[];
  readonly writing?: readonly string[];
}

/**
 * unit builds a unit of C2: its words, then the shared topics, with a module for each strand that has any, the reading
 * unit of college writing it shows and that unit's conversation.
 */
function unit(key: UnitKey, title: Text, shared: Shared, readingUnit: string, conversation: string): UnitDef {
  const parts = { words: wordTopicsOf(key), ...shared };
  return {
    title,
    modules: (["words", "college", "style", "reading", "writing"] as const)
      .map((strand) => ({ title: modules[strand], topics: parts[strand] ?? [] }))
      .filter((m) => m.topics.length > 0),
    reading: [readingUnit],
    conversation,
  };
}

const units: readonly UnitDef[] = [
  unit(
    "thought",
    t("Thought and Argument", "思维与论证"),
    { college: ["words-of-academic-discourse"], reading: ["reading-academic-arguments"] },
    "academic-prose",
    "professor-office-hours",
  ),
  unit(
    "science",
    t("Science and Technology", "科学与技术"),
    {
      college: ["words-of-research"],
      reading: ["finding-scholarly-sources"],
      writing: ["judging-research-questions", "forming-a-research-question"],
    },
    "research-in-practice",
    "librarian-research-consultation",
  ),
  unit(
    "society",
    t("Society and Power", "社会与权力"),
    { college: ["words-of-evidence-and-inference"], style: ["citing-in-mla-and-apa"], writing: ["writing-a-paraphrase"] },
    "the-ethics-of-knowledge",
    "writing-center-citation-help",
  ),
  unit(
    "body",
    t("The Body and Health", "身体与健康"),
    { college: ["words-of-scholarly-argument"], reading: ["reading-a-research-paper", "the-moves-of-an-abstract"] },
    "inside-a-research-paper",
    "peer-review-workshop",
  ),
  unit(
    "mind",
    t("Character and Feeling", "性格与情感"),
    {
      college: ["words-often-misused"],
      style: ["clear-sentences-characters-and-actions"],
      reading: ["analyzing-prose-style"],
    },
    "essays-on-writing",
    "editor-style-review",
  ),
  unit(
    "arts",
    t("Arts, Leisure and Style", "艺术、休闲与风格"),
    {
      college: ["words-of-the-workplace"],
      reading: ["reading-workplace-documents"],
      writing: ["writing-a-professional-email", "writing-a-memo", "writing-a-cover-letter"],
    },
    "writing-at-work",
    "job-interview-practice",
  ),
  unit(
    "nature",
    t("Nature", "自然"),
    { college: ["words-of-statistics"], style: ["numbers-in-writing"], writing: ["writing-about-data"] },
    "numbers-in-the-news",
    "presenting-findings-to-a-panel",
  ),
  unit(
    "action",
    t("Action and Movement", "动作与移动"),
    {
      college: ["words-of-planning-and-proposals"],
      style: ["parallel-lists-and-headings"],
      reading: ["reading-requests-for-proposals"],
    },
    "plans-that-worked",
    "client-project-meeting",
  ),
];

/** courses are the course of C2. */
export const courses: readonly CourseDef[] = [
  {
    id: "english-c2",
    title: t("English C2: Beyond School", "英语 C2：学校之外"),
    description: t(
      "The last course for learners of English as a foreign language, after C1: the level of mastery. Eight units on themes, from thought and argument to science, society, the body, character, the arts, nature and action, teach about 400 words that the open lists place at C1 and C2 and no other course teaches, with the topics of college writing on style, register and critical reading: the words of academic and working life, clear sentences and prose style, research articles and their abstracts, citation and paraphrase, writing about data, and the email, memo and cover letter, with long readings and conversations on each theme.",
      "面向把英语作为外语学习者的最后一门课程，接在 C1 之后，达到精通水平。八个主题单元，从思维与论证到科学、社会、身体、性格、艺术、自然和动作，教授开放词表列为 C1 和 C2 级而其他课程都没教的约 400 个词，以及大学写作中关于文风、语域和批判性阅读的主题：学术和职场词汇、清晰的句子和文章风格、研究论文及其摘要、引用和转述、用数据写作，以及电子邮件、备忘录和求职信，每个主题都配有长篇阅读和对话。",
    ),
    group: t("English as a Foreign Language", "英语（外语）"),
    buildsOn: ["english-c1"],
    units,
    reading: units.flatMap((u) => u.reading ?? []),
    conversations: units.flatMap((u) => (u.conversation === undefined ? [] : [u.conversation])),
  },
];

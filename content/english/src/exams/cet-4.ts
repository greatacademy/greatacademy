// The CET-4 course: the core words of the New General Service List that no level up to B2 teaches, which English C1
// and the fundamentals of IELTS and TOEFL teach too, then reading, translation and writing practice in the formats of the College English Test,
// Band 4, over topics already in the graph. See docs/english-courses/english-cet-4.md.

import { type CourseDef, type TopicDef, t } from "@ga/content";
import { cet4Matching } from "./cet-4-matching.ts";
import { cet4Reading } from "./cet-4-reading.ts";
import { cet4Translation } from "./cet-4-translation.ts";
import { cet4Writing } from "./cet-4-writing.ts";
import { cetBankedCloze } from "./cet-banked-cloze.ts";
import { chinaExamGroup, wordModules } from "./kit.ts";
import { coreTopicIds } from "./words/index.ts";

/** topics are the new topics of the CET-4 course, all practice-only. */
export const topics: readonly TopicDef[] = [cetBankedCloze, cet4Matching, cet4Translation, cet4Writing];

/** reading are the reading units of the CET-4 course. */
export const reading = [cet4Reading];

/** course is the CET-4 course. */
export const course: CourseDef = {
  id: "english-cet-4",
  title: t("CET-4", "大学英语四级"),
  description: t(
    "Practice for the College English Test, Band 4, after English B2 and Gaokao English. It first teaches 195 core words of English that no level up to B2 teaches, the words of CET-4 beyond B2 that the open word lists give, shared with English C1 and the fundamentals of IELTS and TOEFL; then the banked cloze, the long reading with statements matched to paragraphs, and careful reading of texts of about 300 words; the translation of a Chinese passage on Chinese culture and society; and an essay of 120 to 180 words. Its exam topics start with practice, and every text is written for this course in the words of B2 and below. Listening will follow with audio.",
    "学完英语 B2 和高考英语之后的大学英语四级练习。先教 B2 及以下各级都没教的 195 个英语核心词，即开放词表给出的、超出 B2 的四级词汇，与英语 C1 以及雅思和托福基础课程共用；然后是选词填空、段落信息匹配的长篇阅读，以及约 300 词短文的仔细阅读；把一段关于中国文化和社会的汉语短文译成英语；写一篇 120 到 180 词的短文。它的考试主题一开始就是练习，所有文章都是用 B2 及以下的词为本课程原创的。听力将在有了音频之后加入。",
  ),
  group: chinaExamGroup,
  buildsOn: ["english-b2", "english-gaokao"],
  units: [
    {
      title: t("Core Words", "核心词汇"),
      modules: wordModules((n) => t(`Core Words, ${n}`, `核心词汇（${n}）`), coreTopicIds),
    },
    {
      title: t("Reading", "阅读"),
      modules: [
        {
          title: t("Banked Cloze", "选词填空"),
          topics: ["suffixes-that-change-word-class", "choosing-transitions", "fce-word-formation", "cet-4-banked-cloze"],
        },
        {
          title: t("Long Reading", "长篇阅读"),
          topics: ["main-idea", "supporting-details", "ielts-matching-headings", "cet-4-paragraph-matching"],
        },
        {
          title: t("Careful Reading", "仔细阅读"),
          topics: ["making-inferences", "authors-purpose"],
        },
      ],
      reading: ["cet-4-reading"],
    },
    {
      title: t("Translation", "翻译"),
      modules: [
        {
          title: t("Chinese into English", "汉译英"),
          topics: [
            "english-and-chinese-grammar-compared",
            "active-and-passive-voice",
            "relative-clauses",
            "combining-with-relative-clauses",
            "gaokao-grammar-filling",
            "cet-4-translation",
          ],
        },
      ],
    },
    {
      title: t("Writing", "写作"),
      modules: [
        {
          title: t("A Short Essay", "短文写作"),
          topics: ["writing-an-opinion-essay", "writing-a-for-and-against-essay", "cet-4-writing"],
        },
      ],
    },
  ],
  reading: ["cet-4-reading"],
};

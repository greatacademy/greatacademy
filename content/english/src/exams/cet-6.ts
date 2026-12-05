// The CET-6 course: the academic words of the New Academic Word List that TOEFL Fundamentals teaches, then reading,
// translation and writing practice in the formats of the College English Test, Band 6, over topics already in the graph. See docs/english-courses/english-cet-6.md.

import { type CourseDef, type TopicDef, t } from "@ga/content";
import { cet6BankedCloze } from "./cet-6-banked-cloze.ts";
import { cet6Matching } from "./cet-6-matching.ts";
import { cet6Reading } from "./cet-6-reading.ts";
import { cet6Translation } from "./cet-6-translation.ts";
import { cet6Writing } from "./cet-6-writing.ts";
import { chinaExamGroup, wordModules } from "./kit.ts";
import { toeflTopicIds } from "./words/index.ts";

/** topics are the new topics of the CET-6 course, all practice-only. */
export const topics: readonly TopicDef[] = [cet6BankedCloze, cet6Matching, cet6Translation, cet6Writing];

/** reading are the reading units of the CET-6 course. */
export const reading = [cet6Reading];

/** course is the CET-6 course. */
export const course: CourseDef = {
  id: "english-cet-6",
  title: t("CET-6", "大学英语六级"),
  description: t(
    "Practice for the College English Test, Band 6, after English C1 and CET-4. Its words beyond CET-4 are those of C1; it adds 56 academic words of the New Academic Word List, shared with TOEFL Fundamentals; then the banked cloze, the long reading with statements matched to paragraphs, and careful reading of texts of about 400 words; the translation of a longer Chinese passage on Chinese culture, history and society; and an essay of 150 to 200 words that weighs a question. Its exam topics start with practice, and every text is written for this course in the words of C1 and below. Listening will follow with audio.",
    "学完英语 C1 和大学英语四级之后的大学英语六级练习。超出四级的词汇就是 C1 的词汇；本课程再加上新学术词表中的 56 个学术词，与托福基础课程共用；然后是选词填空、段落信息匹配的长篇阅读，以及约 400 词短文的仔细阅读；把一段较长的关于中国文化、历史和社会的汉语短文译成英语；写一篇 150 到 200 词、对问题有所权衡的短文。它的考试主题一开始就是练习，所有文章都是用 C1 及以下的词为本课程原创的。听力将在有了音频之后加入。",
  ),
  group: chinaExamGroup,
  buildsOn: ["english-c1", "english-cet-4"],
  units: [
    {
      title: t("Academic Words", "学术词汇"),
      modules: wordModules((n) => t(`Academic Words, ${n}`, `学术词汇（${n}）`), toeflTopicIds),
    },
    {
      title: t("Reading", "阅读"),
      modules: [
        {
          title: t("Banked Cloze", "选词填空"),
          topics: ["fce-word-formation", "cet-4-banked-cloze", "cet-6-banked-cloze"],
        },
        {
          title: t("Long Reading", "长篇阅读"),
          topics: ["cet-4-paragraph-matching", "cet-6-paragraph-matching"],
        },
        {
          title: t("Careful Reading", "仔细阅读"),
          topics: ["main-idea", "supporting-details", "making-inferences", "authors-purpose"],
        },
      ],
      reading: ["cet-6-reading"],
    },
    {
      title: t("Translation", "翻译"),
      modules: [
        {
          title: t("Chinese into English", "汉译英"),
          topics: ["combining-with-relative-clauses", "cet-4-translation", "cet-6-translation"],
        },
      ],
    },
    {
      title: t("Writing", "写作"),
      modules: [
        {
          title: t("An Essay That Weighs", "有权衡的短文"),
          topics: ["cet-4-writing", "cet-6-writing"],
        },
      ],
    },
  ],
  reading: ["cet-6-reading"],
};

// The Cambridge C1 Advanced course: Reading and Use of English and Writing practice in the formats of the test, over
// topics already in the graph. See docs/english-courses/english-cambridge-advanced.md.

import { type CourseDef, type TopicDef, t } from "@ga/content";
import { caeCrossText } from "./cambridge-advanced-cross-text.ts";
import { caeGappedText } from "./cambridge-advanced-gapped.ts";
import { caeMultipleMatching } from "./cambridge-advanced-matching.ts";
import { caeReading } from "./cambridge-advanced-reading.ts";
import { caeKeyWordTransformations, caeMultipleChoiceCloze, caeOpenCloze, caeWordFormation } from "./cambridge-advanced-use-of-english.ts";
import { caeEssay, caePart2 } from "./cambridge-advanced-writing.ts";
import { internationalExamGroup } from "./kit.ts";

/** topics are the new topics of the Cambridge C1 Advanced course, all practice-only. */
export const topics: readonly TopicDef[] = [
  caeMultipleChoiceCloze,
  caeOpenCloze,
  caeWordFormation,
  caeKeyWordTransformations,
  caeCrossText,
  caeGappedText,
  caeMultipleMatching,
  caeEssay,
  caePart2,
];

/** reading are the reading units of the Cambridge C1 Advanced course. */
export const reading = [caeReading];

/** course is the Cambridge C1 Advanced course. */
export const course: CourseDef = {
  id: "english-cambridge-advanced",
  title: t("Cambridge C1 Advanced", "剑桥 C1 Advanced"),
  description: t(
    "Practice for C1 Advanced Reading and Use of English and Writing after English C1 and B2 First: the multiple-choice cloze, the open cloze, word formation and key word transformations of three to six words, with the inversion, concession and precise words they test; long texts with multiple choice, four writers compared on one subject, paragraphs taken out of a text and multiple matching; the essay of Part 1, which weighs two points, and the letter or email, proposal, report and review of Part 2. It teaches nothing new: its own topics start with practice, and every text is written for this course. Listening and Speaking will follow with audio.",
    "学完英语 C1 和 B2 First 之后的 C1 Advanced 阅读与英语运用及写作练习：多项选择完形填空、开放式完形填空、构词和三到六个词的关键词句型转换，以及它们考查的倒装、让步和精确用词；长篇文章的多项选择、四位作者就同一话题的观点比较、段落还原和多项匹配；第 1 部分比较两点的议论文，以及第 2 部分的信件或电子邮件、提案、报告和评论。本课程不教新知识：它自己的主题一开始就是练习，所有文章都是为本课程原创的。听力和口语将在有了音频之后加入。",
  ),
  group: internationalExamGroup,
  buildsOn: ["english-c1", "english-cambridge-first"],
  units: [
    {
      title: t("Use of English", "英语运用"),
      modules: [
        {
          title: t("Words in Context: Parts 1 and 3", "语境中的词汇：第 1 和第 3 部分"),
          topics: [
            "c1-words-weighing-ideas-1",
            "c1-words-weighing-ideas-2",
            "c1-words-agreeing-and-objecting-1",
            "c1-words-agreeing-and-objecting-2",
            "c1-words-in-and-im-words-1",
            "c1-words-in-and-im-words-2",
            "fce-multiple-choice-cloze",
            "cae-multiple-choice-cloze",
            "fce-word-formation",
            "cae-word-formation",
          ],
        },
        {
          title: t("Grammar Words: Part 2", "语法功能词：第 2 部分"),
          topics: ["inversion-after-negative-adverbs", "clauses-and-phrases-of-concession", "fce-open-cloze", "cae-open-cloze"],
        },
        {
          title: t("Key Word Transformations: Part 4", "关键词句型转换：第 4 部分"),
          topics: [
            "cleft-sentences",
            "inverted-conditionals",
            "the-subjunctive-in-demands-and-proposals",
            "fce-key-word-transformations",
            "cae-key-word-transformations",
          ],
        },
      ],
    },
    {
      title: t("Reading", "阅读"),
      modules: [
        {
          title: t("Writers and Their Views", "作者及其观点"),
          topics: [
            "unstated-assumptions",
            "comparing-arguments-on-one-issue",
            "fce-reading-closely",
            "fce-multiple-matching",
            "cae-cross-text",
            "cae-multiple-matching",
          ],
        },
        {
          title: t("Paragraphs Taken Out", "段落还原"),
          topics: ["ordering-paragraphs", "cohesion-old-before-new", "fce-gapped-text", "cae-gapped-text"],
        },
      ],
      reading: ["cae-reading"],
    },
    {
      title: t("Writing", "写作"),
      modules: [
        {
          title: t("Part 1: the Essay", "第 1 部分：议论文"),
          topics: ["hedging-and-qualification", "summarizing-an-opposing-view-fairly", "fce-writing-an-essay", "cae-writing-an-essay"],
        },
        {
          title: t("Part 2: Four Kinds of Text", "第 2 部分：四种文本"),
          topics: ["writing-a-proposal", "choosing-precise-diction", "fce-writing-part-2", "cae-writing-part-2"],
        },
      ],
    },
  ],
  reading: ["cae-reading"],
};

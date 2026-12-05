// The IELTS Academic course: reading and writing practice in the formats of the test, over topics already in the
// graph. See docs/english-courses/english-ielts.md.

import { type CourseDef, type TopicDef, t } from "@ga/content";
import { sentenceAndSummaryCompletion } from "./ielts-completion.ts";
import { describingData } from "./ielts-data.ts";
import { matchingFeaturesAndChoice } from "./ielts-features.ts";
import { matchingHeadings } from "./ielts-matching.ts";
import { notesAndShortAnswers } from "./ielts-notes-and-short-answers.ts";
import { ieltsReading } from "./ielts-reading.ts";
import { sentenceEndings } from "./ielts-sentence-endings.ts";
import { trueFalseNotGiven } from "./ielts-true-false.ts";
import { writingTask1, writingTask2 } from "./ielts-writing.ts";
import { internationalExamGroup } from "./kit.ts";

/** topics are the new topics of the IELTS course, all practice-only. */
export const topics: readonly TopicDef[] = [
  trueFalseNotGiven,
  matchingHeadings,
  sentenceAndSummaryCompletion,
  matchingFeaturesAndChoice,
  notesAndShortAnswers,
  sentenceEndings,
  describingData,
  writingTask1,
  writingTask2,
];

/** reading are the reading units of the IELTS course. */
export const reading = [ieltsReading];

/** course is the IELTS Academic course. */
export const course: CourseDef = {
  id: "english-ielts",
  title: t("IELTS Academic", "雅思学术类"),
  description: t(
    "Practice for IELTS Academic Reading and Writing after English B2: True/False/Not given, matching headings and information, sentence and summary completion, matching features and multiple choice, note completion and short answers, matching sentence endings, the academic words of the test's subjects, academic passages in the formats of the test, describing data for Task 1 and the essay of Task 2. It teaches nothing new: its own topics start with practice, and every text is written for this course. Listening and Speaking will follow with audio.",
    "学完英语 B2 之后的雅思学术类阅读与写作练习：判断题、段落标题与信息匹配、句子与摘要填空、人物观点匹配与单项选择、笔记填空与简答题、句子结尾匹配、考试常见话题的学术词汇、按考试题型出题的学术文章、Task 1 的数据描述和 Task 2 的议论文。本课程不教新知识：它自己的主题一开始就是练习，所有文章都是为本课程原创的。听力和口语将在有了音频之后加入。",
  ),
  group: internationalExamGroup,
  buildsOn: ["english-ielts-fundamentals", "english-b2"],
  units: [
    {
      title: t("Academic Reading", "学术阅读"),
      modules: [
        {
          title: t("Reading Skills", "阅读技能"),
          topics: [
            "main-idea",
            "supporting-details",
            "making-inferences",
            "fact-and-opinion",
            "claims",
            "authors-purpose",
            "rhetorical-situation",
            "rhetorical-appeals",
            "logical-fallacies",
            "evaluating-sources",
            "reading-charts-and-statistics",
          ],
        },
        {
          title: t("IELTS Question Types", "雅思题型"),
          topics: [
            "ielts-true-false-not-given",
            "ielts-matching-headings",
            "ielts-sentence-and-summary-completion",
            "ielts-matching-features-and-multiple-choice",
            "ielts-notes-and-short-answers",
            "ielts-matching-sentence-endings",
          ],
        },
        {
          title: t("Academic Words", "学术词汇"),
          topics: [
            "b2-words-research-2",
            "b2-words-scientific-adjectives",
            "b2-words-abstract-nouns",
            "b2-words-society",
            "b2-words-higher-education",
            "b2-words-climate-change",
            "b2-words-globalization",
            "b2-words-innovation",
          ],
        },
      ],
      reading: ["ielts-reading"],
    },
    {
      title: t("Writing Task 1", "写作 Task 1"),
      modules: [
        {
          title: t("The Language of Data", "数据的语言"),
          topics: [
            "b2-words-trends",
            "b2-words-quantity",
            "b2-words-population",
            "b2-words-change-verbs",
            "comparatives-and-superlatives",
            "numbers-in-writing",
            "cause-and-effect-in-texts",
            "reading-a-table",
            "comparing-data-in-a-table",
            "reading-graphs-in-science",
            "correlation-or-cause",
            "reporting-numbers-from-a-graph",
            "how-numbers-can-mislead",
            "passive-with-modals-and-perfect-forms",
            "ielts-describing-data",
          ],
        },
        { title: t("The Report", "报告"), topics: ["writing-a-report", "ielts-writing-task-1"] },
      ],
    },
    {
      title: t("Writing Task 2", "写作 Task 2"),
      modules: [
        {
          title: t("Building an Argument", "构建论证"),
          topics: [
            "b2-words-linking-1",
            "b2-words-linking-2",
            "b2-words-linking-3",
            "b2-words-cause-and-effect",
            "b2-words-opinion-verbs",
            "noun-clauses",
            "hedging-and-qualification",
            "writing-a-thesis-statement",
            "introductions-and-conclusions",
          ],
        },
        {
          title: t("Clear Sentences", "清楚的句子"),
          topics: [
            "simple-compound-and-complex-sentences",
            "word-order-for-emphasis",
            "cohesion-old-before-new",
            "parallel-structure",
            "cutting-wordiness",
          ],
        },
        {
          title: t("The Essay", "议论文"),
          topics: [
            "writing-an-opinion-essay",
            "writing-a-for-and-against-essay",
            "writing-a-problem-solution-essay",
            "ielts-writing-task-2",
          ],
        },
      ],
    },
  ],
  reading: ["ielts-reading"],
};

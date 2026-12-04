// The IELTS Advanced course: reading and writing practice in the formats of IELTS Academic at bands 7 to 8, over C1 and
// the IELTS course. See docs/english-courses/english-ielts-advanced.md.

import { type CourseDef, type TopicDef, t } from "@ga/content";
import { ieltsAdvancedReading } from "./ielts-advanced-reading.ts";
import { advancedWritingTask1, advancedWritingTask2 } from "./ielts-advanced-writing.ts";
import { preciseWordChoice } from "./ielts-precise-words.ts";
import { describingProcessesAndMaps } from "./ielts-processes-and-maps.ts";
import { internationalExamGroup } from "./kit.ts";

/** topics are the new topics of the IELTS Advanced course, all practice-only. */
export const topics: readonly TopicDef[] = [describingProcessesAndMaps, preciseWordChoice, advancedWritingTask1, advancedWritingTask2];

/** reading are the reading units of the IELTS Advanced course. */
export const reading = [ieltsAdvancedReading];

/** course is the IELTS Advanced course. */
export const course: CourseDef = {
  id: "english-ielts-advanced",
  title: t("IELTS Academic: Bands 7 to 8", "雅思学术类：7 到 8 分"),
  description: t(
    "Practice for IELTS Academic Reading and Writing at bands 7 to 8, after English C1 and IELTS Academic: passages at the length of the test in the words of C1, read critically and answered in the test's question types; Task 1 on processes, maps and two charts together; Task 2 essays of about 300 words with the range and precision of a high band. It teaches nothing new: its own topics start with practice, and every text is written for this course.",
    "学完英语 C1 和雅思学术类之后的雅思学术类阅读与写作 7 到 8 分练习：用 C1 词汇写成、长度与考试相同的文章，带着批判的眼光阅读，并按考试题型作答；Task 1 写流程、地图和两张图表的组合；Task 2 写约 300 词、用词和句式达到高分段要求的议论文。本课程不教新知识：它自己的主题一开始就是练习，所有文章都是为本课程原创的。",
  ),
  group: internationalExamGroup,
  buildsOn: ["english-c1", "english-ielts"],
  units: [
    {
      title: t("Academic Reading at Bands 7 to 8", "学术阅读：7 到 8 分"),
      modules: [
        {
          title: t("Reading Critically", "批判性阅读"),
          topics: [
            "unstated-assumptions",
            "comparing-arguments-on-one-issue",
            "weighing-health-claims",
            "how-numbers-can-mislead",
            "reading-risk-and-probability",
            "following-a-thought-experiment",
            "identifying-bias-in-the-news",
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
            "c1-words-claims-and-proof-1",
            "c1-words-claims-and-proof-2",
            "c1-words-reasoning-1",
            "c1-words-reasoning-2",
            "c1-words-research-methods-1",
            "c1-words-research-methods-2",
            "c1-words-statistics-1",
            "c1-words-statistics-2",
            "c1-words-change-and-stability-1",
            "c1-words-change-and-stability-2",
            "c1-words-processes-1",
            "c1-words-processes-2",
            "c1-words-qualities-of-data-1",
            "c1-words-qualities-of-data-2",
          ],
        },
      ],
      reading: ["ielts-advanced-reading"],
    },
    {
      title: t("Writing Task 1 at Bands 7 to 8", "写作 Task 1：7 到 8 分"),
      modules: [
        {
          title: t("Processes, Maps and Charts", "流程、地图和图表"),
          topics: ["passive-with-modals-and-perfect-forms", "ielts-describing-data", "ielts-describing-processes-and-maps"],
        },
        { title: t("The Report", "报告"), topics: ["ielts-writing-task-1", "ielts-advanced-writing-task-1"] },
      ],
    },
    {
      title: t("Writing Task 2 at Bands 7 to 8", "写作 Task 2：7 到 8 分"),
      modules: [
        {
          title: t("Range and Precision", "丰富与精确"),
          topics: [
            "c1-words-degree-and-weight-1",
            "c1-words-degree-and-weight-2",
            "choosing-precise-diction",
            "hedging-and-qualification",
            "ielts-precise-word-choice",
            "clauses-and-phrases-of-concession",
            "inverted-conditionals",
            "cleft-sentences",
            "reducing-nominalizations",
          ],
        },
        {
          title: t("The Argument", "论证"),
          topics: ["summarizing-an-opposing-view-fairly", "writing-a-critique-of-an-argument", "writing-an-argumentative-essay"],
        },
        { title: t("The Essay", "议论文"), topics: ["ielts-writing-task-2", "ielts-advanced-writing-task-2"] },
      ],
    },
  ],
  reading: ["ielts-advanced-reading"],
};

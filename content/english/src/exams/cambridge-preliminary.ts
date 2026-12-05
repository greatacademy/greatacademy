// The Cambridge B1 Preliminary course: Reading and Writing practice in the formats of the test, over topics already in
// the graph. See docs/english-courses/english-cambridge-preliminary.md.

import { type CourseDef, type TopicDef, t } from "@ga/content";
import { petGappedText } from "./cambridge-preliminary-gapped.ts";
import { petOpenCloze, petVocabularyCloze } from "./cambridge-preliminary-language.ts";
import { petMatching } from "./cambridge-preliminary-matching.ts";
import { petReading } from "./cambridge-preliminary-reading.ts";
import { petShortTexts } from "./cambridge-preliminary-short-texts.ts";
import { petEmail, petPart2 } from "./cambridge-preliminary-writing.ts";
import { internationalExamGroup } from "./kit.ts";

/** topics are the new topics of the Cambridge B1 Preliminary course, all practice-only. */
export const topics: readonly TopicDef[] = [
  petShortTexts,
  petMatching,
  petGappedText,
  petVocabularyCloze,
  petOpenCloze,
  petEmail,
  petPart2,
];

/** reading are the reading units of the Cambridge B1 Preliminary course. */
export const reading = [petReading];

/** course is the Cambridge B1 Preliminary course. */
export const course: CourseDef = {
  id: "english-cambridge-preliminary",
  title: t("Cambridge B1 Preliminary", "剑桥 B1 Preliminary"),
  description: t(
    "Practice for B1 Preliminary Reading and Writing after English B1 and A2 Key: notices and messages, people matched to eight texts, longer texts with four options, a text with sentences taken out, a word to choose from four and a word to type in each gap, an email that answers four notes, and an article or a story. It teaches nothing new: its own topics start with practice, and every text is written for this course in the words of B1 and below. Listening and Speaking will follow with audio.",
    "学完英语 B1 和 A2 Key 之后的 B1 Preliminary 阅读与写作练习：通知和留言、把人物与八篇短文匹配、带四个选项的较长文章、抽去句子的短文、每空四选一和每空填一个词、根据四条批注回复邮件，以及写一篇文章或一个故事。本课程不教新知识：它自己的主题一开始就是练习，所有文章都是用 B1 及以下的词为本课程原创的。听力和口语将在有了音频之后加入。",
  ),
  group: internationalExamGroup,
  buildsOn: ["english-b1", "english-cambridge-key"],
  units: [
    {
      title: t("Reading", "阅读"),
      modules: [
        {
          title: t("Short Texts and Matching: Parts 1 and 2", "短文与匹配：第 1 和第 2 部分"),
          topics: ["making-inferences", "key-short-texts", "key-matching", "pet-short-texts", "pet-matching"],
        },
        {
          title: t("A Text with Gaps: Part 4", "抽句填空：第 4 部分"),
          topics: ["ordering-sentences-in-a-paragraph", "choosing-transitions", "pet-gapped-text"],
        },
        {
          title: t("Words of the Themes", "话题词汇"),
          topics: [
            "b1-words-learning",
            "b1-words-going-out",
            "b1-words-getting-around",
            "b1-words-entertainment",
            "b1-words-fitness",
            "b1-words-food-culture",
            "b1-words-environment",
            "b1-words-digital",
          ],
        },
      ],
      reading: ["pet-reading"],
    },
    {
      title: t("Language", "语言"),
      modules: [
        {
          title: t("Choosing the Word from Four: Part 5", "四选一填空：第 5 部分"),
          topics: ["b1-words-common-words", "key-vocabulary-cloze", "pet-vocabulary-cloze"],
        },
        {
          title: t("One Word for Each Gap: Part 6", "每空填一个词：第 6 部分"),
          topics: [
            "past-perfect",
            "relative-clauses",
            "so-and-such",
            "second-conditional",
            "gerunds-and-infinitives",
            "key-open-cloze",
            "pet-open-cloze",
          ],
        },
      ],
    },
    {
      title: t("Writing", "写作"),
      modules: [
        {
          title: t("An Email with Notes: Part 1", "根据批注回复邮件：第 1 部分"),
          topics: ["writing-an-informal-email", "key-writing-message", "pet-writing-email"],
        },
        {
          title: t("An Article or a Story: Part 2", "文章或故事：第 2 部分"),
          topics: ["writing-an-article", "writing-a-story", "pet-writing-article-or-story"],
        },
      ],
    },
  ],
  reading: ["pet-reading"],
};

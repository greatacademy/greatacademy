// The Cambridge A2 Key course: Reading and Writing practice in the formats of the test, over topics already in the
// graph. See docs/english-courses/english-cambridge-key.md.

import { type CourseDef, type TopicDef, t } from "@ga/content";
import { keyOpenCloze, keyVocabularyCloze } from "./cambridge-key-language.ts";
import { keyMatching } from "./cambridge-key-matching.ts";
import { keyReading } from "./cambridge-key-reading.ts";
import { keyShortTexts } from "./cambridge-key-short-texts.ts";
import { keyMessage, keyStory } from "./cambridge-key-writing.ts";
import { internationalExamGroup } from "./kit.ts";

/** topics are the new topics of the Cambridge A2 Key course, all practice-only. */
export const topics: readonly TopicDef[] = [keyShortTexts, keyMatching, keyVocabularyCloze, keyOpenCloze, keyMessage, keyStory];

/** reading are the reading units of the Cambridge A2 Key course. */
export const reading = [keyReading];

/** course is the Cambridge A2 Key course. */
export const course: CourseDef = {
  id: "english-cambridge-key",
  title: t("Cambridge A2 Key", "剑桥 A2 Key"),
  description: t(
    "Practice for A2 Key Reading and Writing after English A2: notices and messages, three short texts to match, longer texts with three options, a word to choose and a word to type in each gap, a short email on three points and a story about three pictures. It teaches nothing new: its own topics start with practice, and every text is written for this course in the words of A2 and below. Listening and Speaking will follow with audio.",
    "学完英语 A2 之后的 A2 Key 阅读与写作练习：通知和留言、三篇短文匹配、带三个选项的较长文章、每空选一个词和填一个词，按三个要点写一封短邮件，以及根据三幅图写一个故事。本课程不教新知识：它自己的主题一开始就是练习，所有文章都是用 A2 及以下的词为本课程原创的。听力和口语将在有了音频之后加入。",
  ),
  group: internationalExamGroup,
  buildsOn: ["english-a2"],
  units: [
    {
      title: t("Reading", "阅读"),
      modules: [
        {
          title: t("Short Texts: Parts 1 and 2", "短文：第 1 和第 2 部分"),
          topics: ["main-idea", "supporting-details", "making-inferences", "key-short-texts", "key-matching"],
        },
        {
          title: t("Words of the Themes", "话题词汇"),
          topics: [
            "a2-words-subjects-and-exams",
            "a2-words-in-class",
            "a2-words-feelings-and-character",
            "a2-words-holidays",
            "a2-words-transport",
            "a2-words-shops",
            "a2-words-sports",
            "a2-words-phones-and-screens",
          ],
        },
      ],
      reading: ["key-reading"],
    },
    {
      title: t("Language", "语言"),
      modules: [
        {
          title: t("Choosing the Word: Part 4", "选词填空：第 4 部分"),
          topics: ["a2-words-common-words", "a2-words-little-words", "adjectives-and-adverbs", "too-and-enough", "key-vocabulary-cloze"],
        },
        {
          title: t("One Word for Each Gap: Part 5", "每空填一个词：第 5 部分"),
          topics: [
            "past-simple-irregular",
            "past-continuous",
            "present-perfect-with-ever-and-never",
            "possessive-pronouns",
            "quantifiers-a-few-and-a-little",
            "coordinating-conjunctions",
            "subordinating-conjunctions",
            "key-open-cloze",
          ],
        },
      ],
    },
    {
      title: t("Writing", "写作"),
      modules: [
        {
          title: t("A Short Email: Part 6", "短邮件：第 6 部分"),
          topics: [
            "writing-an-email-to-a-friend",
            "writing-an-invitation-and-a-reply",
            "writing-a-message-to-a-shop",
            "key-writing-message",
          ],
        },
        {
          title: t("A Picture Story: Part 7", "看图写故事：第 7 部分"),
          topics: ["writing-about-a-past-event", "key-writing-story"],
        },
      ],
    },
  ],
  reading: ["key-reading"],
};

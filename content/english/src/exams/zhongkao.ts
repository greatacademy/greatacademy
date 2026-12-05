// The Zhongkao English course: reading, language use and writing practice in the formats of the English papers of
// China's senior high school entrance examination, over topics already in the graph. See
// docs/english-courses/english-zhongkao.md.

import { type CourseDef, type TopicDef, t } from "@ga/content";
import { chinaExamGroup } from "./kit.ts";
import { zhongkaoCloze, zhongkaoWordForms } from "./zhongkao-language.ts";
import { zhongkaoReading } from "./zhongkao-reading.ts";
import { zhongkaoWriting } from "./zhongkao-writing.ts";

/** topics are the new topics of the Zhongkao English course, all practice-only. */
export const topics: readonly TopicDef[] = [zhongkaoCloze, zhongkaoWordForms, zhongkaoWriting];

/** reading are the reading units of the Zhongkao English course. */
export const reading = [zhongkaoReading];

/** course is the Zhongkao English course. */
export const course: CourseDef = {
  id: "english-zhongkao",
  title: t("Zhongkao English", "中考英语"),
  description: t(
    "Practice for the English papers of China's senior high school entrance examination after English A2, which completes level three of the national English standard for compulsory education: reading comprehension of notices, emails, stories and texts on school life, nature and science; cloze and word forms, with the tenses and forms they test; and a short text of about 80 words on points the task gives. Each province sets its own paper, so the course practices the formats most papers share. It teaches nothing new: its own topics start with practice, and every text is written for this course in the words of A2 and below. Listening and speaking will follow with audio.",
    "学完英语 A2 之后的中考英语练习，A2 学完即达到义务教育英语课程标准的三级：阅读理解（通知、邮件、故事以及学校生活、自然和科学方面的短文）；完形填空和词形变换，以及它们考查的时态和词形；按题目要点写一篇约 80 词的短文。中考英语由各省自行命题，本课程练习多数试卷共有的题型。本课程不教新知识：它自己的主题一开始就是练习，所有文章都是用 A2 及以下的词为本课程原创的。听力和口语将在有了音频之后加入。",
  ),
  group: chinaExamGroup,
  buildsOn: ["english-a2"],
  units: [
    {
      title: t("Reading", "阅读"),
      modules: [
        {
          title: t("Reading Comprehension", "阅读理解"),
          topics: ["main-idea", "supporting-details", "making-inferences"],
        },
        {
          title: t("Words of the Themes", "话题词汇"),
          topics: [
            "a2-words-subjects-and-exams",
            "a2-words-in-class",
            "a2-words-feelings-and-character",
            "a2-words-health",
            "a2-words-staying-well",
            "a2-words-festivals",
            "a2-words-science-and-the-planet",
            "a2-words-wildlife",
            "a2-words-holidays",
            "a2-words-phones-and-screens",
          ],
        },
      ],
      reading: ["zhongkao-reading"],
    },
    {
      title: t("Language Use", "语言运用"),
      modules: [
        {
          title: t("Cloze", "完形填空"),
          topics: ["coordinating-conjunctions", "subordinating-conjunctions", "expanding-with-because-but-so", "zhongkao-cloze"],
        },
        {
          title: t("Word Forms", "词形变换"),
          topics: [
            "past-simple-irregular",
            "past-continuous",
            "present-perfect-with-just-already-and-yet",
            "be-going-to",
            "will-for-the-future",
            "verbs-followed-by-to",
            "adjectives-and-adverbs",
            "comparatives-and-superlatives",
            "possessive-pronouns",
            "zhongkao-word-forms",
          ],
        },
      ],
    },
    {
      title: t("Writing", "写作"),
      modules: [
        {
          title: t("A Short Text", "短文写作"),
          topics: ["writing-about-a-past-event", "writing-about-future-plans", "writing-an-email-to-a-friend", "zhongkao-writing"],
        },
      ],
    },
  ],
  reading: ["zhongkao-reading"],
};

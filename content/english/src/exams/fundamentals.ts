// The fundamentals of IELTS and TOEFL: the first step of each test (docs/english-curriculum.md §6.7). Each gathers B2,
// the level the test's middle bands stand at, with the core words of the New General Service List that no level
// teaches; TOEFL adds the academic words of the New Academic Word List that its lectures and passages use. The words
// are taught here, once, and both courses show the core ones. See docs/english-courses/english-ielts-fundamentals.md
// and docs/english-courses/english-toefl-fundamentals.md.

import { type CourseDef, type ModuleDef, type Text, type TopicDef, t, type UnitDef } from "@ga/content";
import { courses as b2Courses } from "../levels/b2/course.ts";
import type { WordBatch } from "../pack.ts";
import { internationalExamGroup } from "./kit.ts";
import * as words from "./words/index.ts";

/** topics are the word topics of the fundamentals courses. */
export const topics: readonly TopicDef[] = words.topics;

/** vocabulary are the words the fundamentals courses teach. */
export const vocabulary: readonly WordBatch[] = words.vocabulary;

const b2 = b2Courses.find((c) => c.id === "english-b2");
if (b2 === undefined) throw new Error("fundamentals: english-b2 is missing");

/** modulesOf splits word topics into modules of four, numbered from one. */
function modulesOf(title: (n: number) => Text, ids: readonly string[]): readonly ModuleDef[] {
  const modules: ModuleDef[] = [];
  for (let i = 0; i < ids.length; i += 4) modules.push({ title: title(modules.length + 1), topics: ids.slice(i, i + 4) });
  return modules;
}

const coreUnit: UnitDef = {
  title: t("Core Words of the Test", "考试核心词汇"),
  modules: modulesOf((n) => t(`Core Words, ${n}`, `核心词汇（${n}）`), words.coreTopicIds),
};

const academicUnit: UnitDef = {
  title: t("Academic Words of TOEFL", "托福学术词汇"),
  modules: modulesOf((n) => t(`Academic Words, ${n}`, `学术词汇（${n}）`), words.toeflTopicIds),
};

/** fundamentals builds a course of fundamentals from B2's units and units of words of its own. */
function fundamentals(id: string, title: Text, description: Text, extra: readonly UnitDef[]): CourseDef {
  return {
    id,
    title,
    description,
    group: internationalExamGroup,
    buildsOn: ["english-b1", "english-gaokao"],
    units: [...(b2?.units ?? []), ...extra],
    reading: b2?.reading ?? [],
    conversations: b2?.conversations ?? [],
  };
}

/** courses are IELTS Fundamentals and TOEFL Fundamentals. */
export const courses: readonly CourseDef[] = [
  fundamentals(
    "english-ielts-fundamentals",
    t("IELTS Fundamentals: Bands 5.5 to 6.5", "雅思基础：5.5 到 6.5 分"),
    t(
      "The first step towards IELTS Academic, after English B1 or the Gaokao: the words, grammar, reading, writing, listening and speaking of B2, where bands 5.5 to 6.5 stand, with the core words of English that the test's subjects use and no level teaches. The diagnostic places a learner within it, so what is already known is skipped. IELTS Academic then practices the test's formats.",
      "迈向雅思学术类的第一步，接在英语 B1 或高考之后：B2 的词汇、语法、阅读、写作、听力和口语（雅思 5.5 到 6.5 分对应 B2），再加上考试话题常用而各级课程都没教的英语核心词。诊断测试会把学习者放到课程中合适的位置，已经掌握的内容直接跳过。之后由雅思学术类练习考试题型。",
    ),
    [coreUnit],
  ),
  fundamentals(
    "english-toefl-fundamentals",
    t("TOEFL Fundamentals: Bands 4 to 4.5", "托福基础：4 到 4.5 分"),
    t(
      "The first step towards the TOEFL iBT, after English B1 or the Gaokao: the words, grammar, reading, writing, listening and speaking of B2, where bands 4 to 4.5 stand, with the core words of English that the test's subjects use and no level teaches, and the academic words of its lectures and passages. The diagnostic places a learner within it, so what is already known is skipped. TOEFL iBT then practices the test's formats.",
      "迈向托福 iBT 的第一步，接在英语 B1 或高考之后：B2 的词汇、语法、阅读、写作、听力和口语（托福 4 到 4.5 分对应 B2），再加上考试话题常用而各级课程都没教的英语核心词，以及托福讲座和文章中的学术词汇。诊断测试会把学习者放到课程中合适的位置，已经掌握的内容直接跳过。之后由托福 iBT 练习考试题型。",
    ),
    [coreUnit, academicUnit],
  ),
];

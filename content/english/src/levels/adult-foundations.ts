// English Adult Foundations: Pre-A1, A1 and A2 in one course, for an adult who starts from nothing or comes back to
// English (docs/english-curriculum.md §6.7). It has no topic of its own: it shows the units of the three levels in
// order, and leaves out what is set in a child's classroom, the conversations with classmates and teachers. The words
// of the classroom stay, since A1 builds on them, in a unit named for the things around us. The diagnostic places an
// adult within it, so what is already known is skipped. See docs/english-courses/english-adult-foundations.md.

import { type CourseDef, t, type UnitDef } from "@ga/content";
import { courses as a1Courses } from "./a1/course.ts";
import { courses as a2Courses } from "./a2/course.ts";
import { courses as preA1Courses } from "./pre-a1/course.ts";

/** unitsOf are the units of a level's course, which must exist. */
function unitsOf(courses: readonly CourseDef[], id: string): readonly UnitDef[] {
  const course = courses.find((c) => c.id === id);
  if (course === undefined) throw new Error(`adult foundations: ${id} is missing`);
  return course.units;
}

/** CHILD_CONVERSATIONS are the conversations set among classmates or in a classroom, which an adult does not have. */
const CHILD_CONVERSATIONS: ReadonlySet<string> = new Set([
  "meeting-a-new-classmate",
  "counting-and-colors",
  "talking-about-my-family",
  "finding-things-in-the-classroom",
  "my-favorite-animal",
  "drawing-a-monster",
  "asking-about-school",
]);

/** forAdults drops a unit's conversation when it is set among children, and renames the unit of the classroom. */
function forAdults(unit: UnitDef): UnitDef {
  const { conversation, ...rest } = unit;
  const kept = conversation !== undefined && !CHILD_CONVERSATIONS.has(conversation) ? { conversation } : {};
  const title = unit.title.en === "My Classroom" ? t("Things Around Us", "身边的事物") : unit.title;
  return { ...rest, title, ...kept };
}

const units: readonly UnitDef[] = [
  ...unitsOf(preA1Courses, "english-pre-a1"),
  ...unitsOf(a1Courses, "english-a1"),
  ...unitsOf(a2Courses, "english-a2"),
].map(forAdults);

/** adultFoundations is the course of English for adults up to A2. */
export const adultFoundations: CourseDef = {
  id: "english-adult-foundations",
  title: t("English Adult Foundations: Beginner to A2", "成人英语基础：零基础到 A2"),
  description: t(
    "English for an adult who starts from nothing or comes back to it after years: the words, grammar, reading, writing, listening and speaking of Pre-A1, A1 and A2 in one course, about 1,900 words, from hello to telling what happened last weekend, at the doctor's, in a hotel or at a job interview. The diagnostic places a learner within it, so what is already known is skipped. B1 follows.",
    "面向零基础或多年后重新学英语的成年人：把 Pre-A1、A1 和 A2 的词汇、语法、阅读、写作、听力和口语合为一门课程，约 1,900 个词，从打招呼到讲述上周末的经历、看医生、住酒店和参加工作面试。诊断测试会把学习者放到课程中合适的位置，已经掌握的内容直接跳过。之后是 B1。",
  ),
  group: t("English for Adults", "成人英语"),
  units,
  reading: units.flatMap((u) => u.reading ?? []),
  conversations: units.flatMap((u) => (u.conversation === undefined ? [] : [u.conversation])),
};

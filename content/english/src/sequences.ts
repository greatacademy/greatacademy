import type { SequenceDef } from "@ga/content";
import { t } from "@ga/content";

/** grades lists the native grade courses from `from` to `to`. */
const grades = (from: number, to: number): string[] => Array.from({ length: to - from + 1 }, (_, i) => `english-grade-${from + i}`);

/**
 * englishSequences are the routes through the courses of English (docs/english-curriculum.md §6): the native courses
 * from phonics through grades 1 to 12 and college writing; the foreign-language levels of the CEFR from Pre-A1 to C2,
 * then college writing; and the adult one, Adult Foundations, then B1 to C2. The exam courses are single courses, on
 * no route.
 */
export const englishSequences: readonly SequenceDef[] = [
  {
    id: "native",
    title: t("English for Native Speakers", "母语英语"),
    courses: ["english-phonics", ...grades(1, 12), "english-college-writing"],
  },
  {
    id: "foreign-language",
    title: t("English as a Foreign Language", "英语作为外语"),
    courses: [
      "english-pre-a1",
      "english-a1",
      "english-a2",
      "english-b1",
      "english-b2",
      "english-c1",
      "english-c2",
      "english-college-writing",
    ],
  },
  {
    id: "adult",
    title: t("English for Adults", "成人英语"),
    courses: ["english-adult-foundations", "english-b1", "english-b2", "english-c1", "english-c2"],
  },
];

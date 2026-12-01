// Kindergarten: the content of the kindergarten course.

import { emptyPack, type Pack } from "../../pack.ts";
import { courseKindergarten } from "./course.ts";
import { lexiconK } from "./lexicon.ts";
import { printTopicsK } from "./print.ts";
import { readingUnitsK } from "./reading.ts";
import { soundTopicsK } from "./sounds.ts";
import { tellingTopicsK } from "./telling.ts";

/** kindergarten is the content of the kindergarten course, with passages of 50 to 100 words. */
export const kindergarten: Pack = {
  ...emptyPack,
  topics: [...soundTopicsK, ...printTopicsK, ...tellingTopicsK],
  courses: [courseKindergarten],
  reading: readingUnitsK,
  lexicon: lexiconK,
  passageWords: [50, 100],
};

// Kindergarten: the content of the kindergarten course.

import { emptyPack, type Pack } from "../../pack.ts";
import { courseKindergarten } from "./course.ts";
import { printTopicsK } from "./print.ts";
import { soundTopicsK } from "./sounds.ts";

/** kindergarten is the content of the kindergarten course. */
export const kindergarten: Pack = {
  ...emptyPack,
  topics: [...soundTopicsK, ...printTopicsK],
  courses: [courseKindergarten],
};

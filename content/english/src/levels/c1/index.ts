// C1: the pack of the level, gathered from its files.

import type { Pack } from "../../pack.ts";
import { courses } from "./course.ts";
import { reading } from "./reading.ts";
import { topics, vocabulary } from "./topics.ts";

/** pack is the content of C1. */
export const pack: Pack = {
  topics,
  courses,
  reading,
  conversations: [],
  lexicon: [],
  vocabulary,
  passageWords: [350, 700],
};

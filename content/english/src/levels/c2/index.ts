// C2: the pack of the level, gathered from its files. Its reading units and conversations are those of college writing,
// which its course shows.

import type { Pack } from "../../pack.ts";
import { courses } from "./course.ts";
import { topics, vocabulary } from "./topics.ts";

/** pack is the content of C2. */
export const pack: Pack = {
  topics,
  courses,
  reading: [],
  conversations: [],
  lexicon: [],
  vocabulary,
  passageWords: [350, 700],
};

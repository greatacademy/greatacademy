// The topics of B2: words, grammar and writing, by theme. See docs/english-courses/english-b2.md.

import type { TopicDef } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import * as climate from "./climate.ts";
import * as culture from "./culture.ts";
import * as economy from "./economy.ts";
import * as education from "./education.ts";
import * as law from "./law.ts";
import * as media from "./media.ts";
import * as mind from "./mind.ts";
import * as moreWords1 from "./more-words-1.ts";
import * as moreWords2 from "./more-words-2.ts";
import * as moreWords3 from "./more-words-3.ts";
import * as moreWords4 from "./more-words-4.ts";
import * as moreWords5 from "./more-words-5.ts";
import * as moreWords6 from "./more-words-6.ts";
import * as moreWords7 from "./more-words-7.ts";
import * as moreWords8 from "./more-words-8.ts";
import * as moreWords9 from "./more-words-9.ts";
import * as science from "./science.ts";
import * as society from "./society.ts";
import * as technology from "./technology.ts";

const units = [
  society,
  economy,
  science,
  climate,
  media,
  education,
  culture,
  technology,
  law,
  mind,
  moreWords1,
  moreWords2,
  moreWords3,
  moreWords4,
  moreWords5,
  moreWords6,
  moreWords7,
  moreWords8,
  moreWords9,
];

/** topics are the topics of B2. */
export const topics: readonly TopicDef[] = units.flatMap((unit) => unit.topics);

/** vocabulary are the words that the vocabulary topics of B2 teach. */
export const vocabulary: readonly WordBatch[] = units.flatMap((unit) => unit.vocabulary);

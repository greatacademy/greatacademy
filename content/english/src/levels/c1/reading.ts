// The reading units of C1, one on each academic theme: articles, essays, histories, profiles and reports of 350 to 700
// words in the words of Pre-A1 to C1.

import type { ReadingUnitDef } from "@ga/content";
import { readingArgument } from "./reading-argument.ts";
import { readingLanguage } from "./reading-language.ts";
import { readingLife } from "./reading-life.ts";
import { readingMatter } from "./reading-matter.ts";
import { readingResearch } from "./reading-research.ts";
import { readingSociety } from "./reading-society.ts";

/** reading are the reading units of C1, in the order of the units. */
export const reading: readonly ReadingUnitDef[] = [
  readingArgument,
  readingResearch,
  readingLanguage,
  readingLife,
  readingMatter,
  readingSociety,
];

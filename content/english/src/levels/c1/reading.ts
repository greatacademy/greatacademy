// The reading units of C1, one on each academic theme: articles, essays, histories, profiles and reports of 350 to 700
// words in the words of Pre-A1 to C1.

import type { ReadingUnitDef } from "@ga/content";
import { readingAction } from "./reading-action.ts";
import { readingArgument } from "./reading-argument.ts";
import { readingArts } from "./reading-arts.ts";
import { readingDaily } from "./reading-daily.ts";
import { readingEconomy } from "./reading-economy.ts";
import { readingLanguage } from "./reading-language.ts";
import { readingLife } from "./reading-life.ts";
import { readingManner } from "./reading-manner.ts";
import { readingMatter } from "./reading-matter.ts";
import { readingMind } from "./reading-mind.ts";
import { readingNature } from "./reading-nature.ts";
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
  readingEconomy,
  readingArts,
  readingMind,
  readingNature,
  readingDaily,
  readingAction,
  readingManner,
];

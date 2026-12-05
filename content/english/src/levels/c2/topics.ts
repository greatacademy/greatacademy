// The word topics of C2, by unit: each file holds the topics of one batch of the plan, two of about ten words each.
// The words are those the open lists place at C1 and C2 that no course of English teaches yet (docs/english-curriculum.md §6.7).

import type { TopicDef } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import * as artAndPerformance from "./words-art-and-performance.ts";
import * as beliefAndRitual from "./words-belief-and-ritual.ts";
import * as bodyAndSenses from "./words-body-and-senses.ts";
import * as creatures from "./words-creatures.ts";
import * as fireAndLight from "./words-fire-and-light.ts";
import * as foodAndComfort from "./words-food-and-comfort.ts";
import * as gettingAround from "./words-getting-around.ts";
import * as judgingClaims from "./words-judging-claims.ts";
import * as labAndEarth from "./words-lab-and-earth.ts";
import * as linksAndLeanings from "./words-links-and-leanings.ts";
import * as looksAndStyle from "./words-looks-and-style.ts";
import * as makingALiving from "./words-making-a-living.ts";
import * as praiseAndBlame from "./words-praise-and-blame.ts";
import * as ruleAndOrder from "./words-rule-and-order.ts";
import * as screensAndSignals from "./words-screens-and-signals.ts";
import * as shapingIdeas from "./words-shaping-ideas.ts";
import * as sicknessAndCare from "./words-sickness-and-care.ts";
import * as temperament from "./words-temperament.ts";
import * as twistingAndTearing from "./words-twisting-and-tearing.ts";
import * as wordsAndTexts from "./words-words-and-texts.ts";

/** WordFile is what each file of C2 words exports. */
interface WordFile {
  readonly topics: readonly TopicDef[];
  readonly vocabulary: readonly WordBatch[];
}

/** UnitKey names a unit of C2. */
export type UnitKey = "thought" | "science" | "society" | "body" | "mind" | "arts" | "nature" | "action";

/** wordFiles are the files of C2 words of each unit, in teaching order. */
const wordFiles: Readonly<Record<UnitKey, readonly WordFile[]>> = {
  thought: [judgingClaims, shapingIdeas, wordsAndTexts, linksAndLeanings],
  science: [labAndEarth, screensAndSignals],
  society: [ruleAndOrder, beliefAndRitual, makingALiving],
  body: [bodyAndSenses, sicknessAndCare],
  mind: [temperament, praiseAndBlame],
  arts: [artAndPerformance, looksAndStyle, foodAndComfort],
  nature: [creatures, fireAndLight],
  action: [twistingAndTearing, gettingAround],
};

/** wordTopicsOf are the ids of the word topics of a unit, in teaching order. */
export const wordTopicsOf = (unit: UnitKey): readonly string[] => wordFiles[unit].flatMap((f) => f.topics.map((topic) => topic.id));

/** topics are the word topics of C2. */
export const topics: readonly TopicDef[] = Object.values(wordFiles).flatMap((files) => files.flatMap((f) => f.topics));

/** vocabulary are the words that the word topics of C2 teach. */
export const vocabulary: readonly WordBatch[] = Object.values(wordFiles).flatMap((files) => files.flatMap((f) => f.vocabulary));

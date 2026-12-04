// The word topics of C1, by unit: each file holds the topics of one batch of the plan, two of about ten words each.
// See docs/english-courses/english-c1.md.

import type { TopicDef } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import * as agreeingAndObjecting from "./words-agreeing-and-objecting.ts";
import * as angerAndContempt from "./words-anger-and-contempt.ts";
import * as animals from "./words-animals.ts";
import * as aroundTheHouse from "./words-around-the-house.ts";
import * as artAndDesign from "./words-art-and-design.ts";
import * as atomsAndEnergy from "./words-atoms-and-energy.ts";
import * as badCharacter from "./words-bad-character.ts";
import * as belief from "./words-belief.ts";
import * as businessWords from "./words-business-words.ts";
import * as buyingAndOwning from "./words-buying-and-owning.ts";
import * as cellsAndGenes from "./words-cells-and-genes.ts";
import * as changeAndStability from "./words-change-and-stability.ts";
import * as character from "./words-character.ts";
import * as chemicals from "./words-chemicals.ts";
import * as claimsAndProof from "./words-claims-and-proof.ts";
import * as clothesAndLooks from "./words-clothes-and-looks.ts";
import * as companiesAndTrade from "./words-companies-and-trade.ts";
import * as computersAndTheNet from "./words-computers-and-the-net.ts";
import * as degreeAndWeight from "./words-degree-and-weight.ts";
import * as engineering from "./words-engineering.ts";
import * as everydayHappenings from "./words-everyday-happenings.ts";
import * as familyAndHome from "./words-family-and-home.ts";
import * as farmAndGarden from "./words-farm-and-garden.ts";
import * as firmAndLoose from "./words-firm-and-loose.ts";
import * as forceAndDamage from "./words-force-and-damage.ts";
import * as fruitAndFood from "./words-fruit-and-food.ts";
import * as goingAndComing from "./words-going-and-coming.ts";
import * as goodAndBadQualities from "./words-good-and-bad-qualities.ts";
import * as government from "./words-government.ts";
import * as groupsAndPeople from "./words-groups-and-people.ts";
import * as hands from "./words-hands.ts";
import * as hardAndEasy from "./words-hard-and-easy.ts";
import * as howThingsLook from "./words-how-things-look.ts";
import * as illness from "./words-illness.ts";
import * as inAndImWords from "./words-in-and-im-words.ts";
import * as joyAndWonder from "./words-joy-and-wonder.ts";
import * as landAndWater from "./words-land-and-water.ts";
import * as languageStudy from "./words-language-study.ts";
import * as lawAndCrime from "./words-law-and-crime.ts";
import * as learningAndSchool from "./words-learning-and-school.ts";
import * as lightSoundAndFire from "./words-light-sound-and-fire.ts";
import * as livingThings from "./words-living-things.ts";
import * as machines from "./words-machines.ts";
import * as managing from "./words-managing.ts";
import * as marketsAndMoney from "./words-markets-and-money.ts";
import * as materialsAndStates from "./words-materials-and-states.ts";
import * as mathematics from "./words-mathematics.ts";
import * as meaningAndSymbols from "./words-meaning-and-symbols.ts";
import * as media from "./words-media.ts";
import * as mindAndBrain from "./words-mind-and-brain.ts";
import * as moods from "./words-moods.ts";
import * as moreActions from "./words-more-actions.ts";
import * as moreCharacter from "./words-more-character.ts";
import * as moreNature from "./words-more-nature.ts";
import * as moreUnWords from "./words-more-un-words.ts";
import * as music from "./words-music.ts";
import * as orderAndSequence from "./words-order-and-sequence.ts";
import * as outAndOver from "./words-out-and-over.ts";
import * as powerAndControl from "./words-power-and-control.ts";
import * as processes from "./words-processes.ts";
import * as publicLife from "./words-public-life.ts";
import * as punctuationAndForms from "./words-punctuation-and-forms.ts";
import * as qualitiesOfData from "./words-qualities-of-data.ts";
import * as reasoning from "./words-reasoning.ts";
import * as researchMethods from "./words-research-methods.ts";
import * as rightsAndJustice from "./words-rights-and-justice.ts";
import * as risingAndFalling from "./words-rising-and-falling.ts";
import * as shapesAndSpace from "./words-shapes-and-space.ts";
import * as sorrowAndUnease from "./words-sorrow-and-unease.ts";
import * as speakingAndManner from "./words-speaking-and-manner.ts";
import * as sportAndLeisure from "./words-sport-and-leisure.ts";
import * as statistics from "./words-statistics.ts";
import * as storiesAndDrama from "./words-stories-and-drama.ts";
import * as systemsAndParts from "./words-systems-and-parts.ts";
import * as tasteAndStyle from "./words-taste-and-style.ts";
import * as textsAndPublishing from "./words-texts-and-publishing.ts";
import * as theBody from "./words-the-body.ts";
import * as theBodyMoving from "./words-the-body-moving.ts";
import * as theEnvironment from "./words-the-environment.ts";
import * as thingsAtHome from "./words-things-at-home.ts";
import * as thinkingAndKnowing from "./words-thinking-and-knowing.ts";
import * as timesAndRoutines from "./words-times-and-routines.ts";
import * as townAndTravel from "./words-town-and-travel.ts";
import * as treatmentAndCare from "./words-treatment-and-care.ts";
import * as unWords from "./words-un-words.ts";
import * as war from "./words-war.ts";
import * as warmthAndCare from "./words-warmth-and-care.ts";
import * as weighingIdeas from "./words-weighing-ideas.ts";
import * as workAndJobs from "./words-work-and-jobs.ts";

/** WordFile is what each file of C1 words exports. */
interface WordFile {
  readonly topics: readonly TopicDef[];
  readonly vocabulary: readonly WordBatch[];
}

/** UnitKey names a unit of C1. */
export type UnitKey =
  | "argument"
  | "research"
  | "language"
  | "life"
  | "matter"
  | "society"
  | "economy"
  | "arts"
  | "mind"
  | "nature"
  | "daily"
  | "action"
  | "manner";

/** wordFiles are the files of C1 words of each unit, in teaching order. */
const wordFiles: Readonly<Record<UnitKey, readonly WordFile[]>> = {
  argument: [claimsAndProof, reasoning, agreeingAndObjecting, degreeAndWeight, orderAndSequence, weighingIdeas, thinkingAndKnowing],
  research: [researchMethods, statistics, mathematics, shapesAndSpace, systemsAndParts, changeAndStability, processes, qualitiesOfData],
  language: [languageStudy, punctuationAndForms, textsAndPublishing, speakingAndManner, meaningAndSymbols, learningAndSchool],
  life: [cellsAndGenes, theBody, illness, treatmentAndCare, mindAndBrain, livingThings],
  matter: [atomsAndEnergy, chemicals, machines, computersAndTheNet, engineering, materialsAndStates],
  society: [government, lawAndCrime, rightsAndJustice, war, groupsAndPeople, belief, publicLife, powerAndControl],
  economy: [marketsAndMoney, companiesAndTrade, workAndJobs, managing, buyingAndOwning, businessWords],
  arts: [music, artAndDesign, storiesAndDrama, media, sportAndLeisure, tasteAndStyle],
  mind: [character, badCharacter, joyAndWonder, sorrowAndUnease, angerAndContempt, warmthAndCare, moods, moreCharacter, hardAndEasy],
  nature: [theEnvironment, landAndWater, animals, farmAndGarden, fruitAndFood, moreNature],
  daily: [familyAndHome, thingsAtHome, clothesAndLooks, townAndTravel, timesAndRoutines, aroundTheHouse, everydayHappenings],
  action: [hands, theBodyMoving, forceAndDamage, lightSoundAndFire, goingAndComing, moreActions, risingAndFalling],
  manner: [outAndOver, unWords, inAndImWords, goodAndBadQualities, firmAndLoose, moreUnWords, howThingsLook],
};

/** wordTopicsOf are the ids of the word topics of a unit, in teaching order. */
export const wordTopicsOf = (unit: UnitKey): readonly string[] => wordFiles[unit].flatMap((f) => f.topics.map((topic) => topic.id));

/** topics are the word topics of C1. */
export const topics: readonly TopicDef[] = Object.values(wordFiles).flatMap((files) => files.flatMap((f) => f.topics));

/** vocabulary are the words that the word topics of C1 teach. */
export const vocabulary: readonly WordBatch[] = Object.values(wordFiles).flatMap((files) => files.flatMap((f) => f.vocabulary));

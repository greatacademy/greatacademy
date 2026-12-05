// A2: the pack of the level, gathered from its files.

import type { Pack } from "../../pack.ts";
import { adultFoundations } from "../adult-foundations.ts";
import { a2GrammarAdded } from "../grammar-added.ts";
import { conversations } from "./conversations.ts";
import { courses } from "./course.ts";
import { topics as listening } from "./listening.ts";
import { reading } from "./reading.ts";
import { topics as speaking } from "./speaking.ts";
import { topics, vocabulary } from "./topics.ts";

/** pack is the content of A2, with English Adult Foundations, which ends at A2. */
export const pack: Pack = {
  topics: [...topics, ...a2GrammarAdded, ...listening, ...speaking],
  courses: [...courses, adultFoundations],
  reading,
  conversations,
  lexicon: [],
  vocabulary,
  passageWords: [100, 220],
};

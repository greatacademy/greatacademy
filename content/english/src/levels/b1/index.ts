// B1: the pack of the level, gathered from its files.

import type { Pack } from "../../pack.ts";
import { b1GrammarAdded } from "../grammar-added.ts";
import { conversations } from "./conversations.ts";
import { courses } from "./course.ts";
import { topics as listening } from "./listening.ts";
import { reading } from "./reading.ts";
import { topics as speaking } from "./speaking.ts";
import { topics, vocabulary } from "./topics.ts";

/** pack is the content of B1. */
export const pack: Pack = {
  topics: [...topics, ...b1GrammarAdded, ...listening, ...speaking],
  courses,
  reading,
  conversations,
  lexicon: [],
  vocabulary,
  passageWords: [180, 350],
};

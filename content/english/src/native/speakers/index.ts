// The speaker topics of the native grades, by the grade whose course teaches each.

import { speakerGrade6 } from "./grade-6.ts";
import { speakerGrade7 } from "./grade-7.ts";
import { speakerGrade8 } from "./grade-8.ts";
import { speakerGrade10 } from "./grade-10.ts";
import { speakerGrade12 } from "./grade-12.ts";
import type { SpeakerSpec } from "./kit.ts";

export { withSpeaker } from "./kit.ts";

/** SPEAKERS are the topics of listening to a speaker's argument, by grade. */
export const SPEAKERS: ReadonlyMap<string, SpeakerSpec> = new Map([
  ["grade-6", speakerGrade6],
  ["grade-7", speakerGrade7],
  ["grade-8", speakerGrade8],
  ["grade-10", speakerGrade10],
  ["grade-12", speakerGrade12],
]);

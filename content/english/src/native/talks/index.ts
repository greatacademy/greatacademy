// The talks of the native grades, by the grade whose course teaches each.

import { talkGrade1 } from "./grade-1.ts";
import { talkGrade2 } from "./grade-2.ts";
import { talkGrade3 } from "./grade-3.ts";
import { talkGrade4 } from "./grade-4.ts";
import { talkGrade5 } from "./grade-5.ts";
import { talkGrade6 } from "./grade-6.ts";
import { talkGrade7 } from "./grade-7.ts";
import { talkGrade8 } from "./grade-8.ts";
import { talkGrade10 } from "./grade-10.ts";
import { talkGrade11 } from "./grade-11.ts";
import { talkGrade12 } from "./grade-12.ts";
import type { TalkSpec } from "./kit.ts";

export { withTalk } from "./kit.ts";

/** TALKS are the talks of the native grades, by grade. */
export const TALKS: ReadonlyMap<string, TalkSpec> = new Map([
  ["grade-1", talkGrade1],
  ["grade-2", talkGrade2],
  ["grade-3", talkGrade3],
  ["grade-4", talkGrade4],
  ["grade-5", talkGrade5],
  ["grade-6", talkGrade6],
  ["grade-7", talkGrade7],
  ["grade-8", talkGrade8],
  ["grade-10", talkGrade10],
  ["grade-11", talkGrade11],
  ["grade-12", talkGrade12],
]);

// The exam words: the New General Service List words that IELTS Fundamentals, TOEFL Fundamentals, CET-4 and English C1
// teach, and the New Academic Word List words that TOEFL Fundamentals and CET-6 teach, none of them taught by a level up
// to B2.

import type { TopicDef } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import * as actions from "./core-actions.ts";
import * as change from "./core-change.ts";
import * as degree from "./core-degree-and-frequency.ts";
import * as feelings from "./core-feelings.ts";
import * as ideas from "./core-ideas.ts";
import * as manner from "./core-manner-and-comment.ts";
import * as people from "./core-people.ts";
import * as qualities from "./core-qualities.ts";
import * as study from "./core-study.ts";
import * as things from "./core-things.ts";
import * as toeflFields from "./toefl-fields.ts";
import * as toeflManner from "./toefl-manner.ts";
import * as toeflScience from "./toefl-science.ts";

const core = [degree, manner, qualities, feelings, people, things, actions, change, study, ideas];
const toefl = [toeflManner, toeflScience, toeflFields];

/** topics are the exam word topics in teaching order, the core words first and then those of TOEFL. */
export const topics: readonly TopicDef[] = [...core, ...toefl].flatMap((file) => file.topics);

/** vocabulary are the words the exam word topics teach, in the same order. */
export const vocabulary: readonly WordBatch[] = [...core, ...toefl].flatMap((file) => file.vocabulary);

/** coreTopicIds are the ids of the core word topics, which IELTS and TOEFL Fundamentals, CET-4 and C1 teach, in order. */
export const coreTopicIds: readonly string[] = core.flatMap((file) => file.topics.map((topic) => topic.id));

/** toeflTopicIds are the ids of the academic word topics, which TOEFL Fundamentals and CET-6 teach, in teaching order. */
export const toeflTopicIds: readonly string[] = toefl.flatMap((file) => file.topics.map((topic) => topic.id));

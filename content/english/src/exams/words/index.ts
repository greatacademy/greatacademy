// The exam words: the New General Service List words that both IELTS Fundamentals and TOEFL Fundamentals teach, and the
// New Academic Word List words that only TOEFL Fundamentals teaches, none of them taught by a level up to B2.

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

/** coreTopicIds are the ids of the topics both IELTS Fundamentals and TOEFL Fundamentals teach, in teaching order. */
export const coreTopicIds: readonly string[] = core.flatMap((file) => file.topics.map((topic) => topic.id));

/** toeflTopicIds are the ids of the topics only TOEFL Fundamentals teaches, in teaching order. */
export const toeflTopicIds: readonly string[] = toefl.flatMap((file) => file.topics.map((topic) => topic.id));

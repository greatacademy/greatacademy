// The words the passages of C1 may use: those of the vocabulary batches of Pre-A1 to C1.

import type { WordBatch } from "../../pack.ts";
import { vocabulary as a1 } from "../a1/topics.ts";
import { vocabulary as a2 } from "../a2/topics.ts";
import { vocabulary as b1 } from "../b1/topics.ts";
import { vocabulary as b2 } from "../b2/topics.ts";
import { vocabulary as preA1 } from "../pre-a1/topics.ts";
import { vocabulary as c1 } from "./topics.ts";

/** readingWords are the batches whose words the passages of C1 may use. */
export const readingWords: readonly WordBatch[] = [...preA1, ...a1, ...a2, ...b1, ...b2, ...c1];

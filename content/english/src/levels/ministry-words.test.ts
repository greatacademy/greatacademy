import { describe, expect, it } from "vitest";
import type { Pack } from "../pack.ts";
import { pack as a1 } from "./a1/index.ts";
import { pack as a2 } from "./a2/index.ts";
import { pack as b1 } from "./b1/index.ts";
import { pack as b2 } from "./b2/index.ts";
import {
  entryForms,
  LEVEL_2_WORDS,
  LEVEL_3_WORDS,
  SENIOR_BASE_WORDS,
  SENIOR_REQUIRED_WORDS,
  SENIOR_SELECTIVE_WORDS,
} from "./ministry-words.ts";
import { pack as preA1 } from "./pre-a1/index.ts";

/** taughtBy is every spelling the vocabulary topics of the levels up to a pack teach, in lower case. */
const taughtBy = (packs: readonly Pack[]) =>
  new Set(packs.flatMap((p) => p.vocabulary.flatMap((b) => b.words.map((w) => w.toLowerCase()))));

/** untaught are the entries of a list none of whose spellings the packs teach; an entry of several words, such as "ice cream" or "ice-cream", is taught by teaching each word. */
const untaught = (list: readonly string[], packs: readonly Pack[]) => {
  const taught = taughtBy(packs);
  return list.filter(
    (entry) => !entryForms(entry).some((f) => taught.has(f) || (/[ -]/u.test(f) && f.split(/[ -]/u).every((w) => taught.has(w)))),
  );
};

const known = (lists: readonly (readonly string[])[]) => new Set(lists.flatMap((l) => l.flatMap(entryForms)));
const beyond = (list: readonly string[], before: ReadonlySet<string>) =>
  list.filter((entry) => !entryForms(entry).some((f) => before.has(f)));

/**
 * The words each stage adds, against the level that completes the stage (curriculum §16.5): A1 level 2, A2 the rest of
 * level 3, B1 the senior required words and the senior base words that level 3 dropped, B2 the senior selective words.
 * `most` is how many may still be untaught; it only falls, batch by batch, until it is 0.
 */
const STAGES = [
  { stage: "level 2", level: "A1", list: LEVEL_2_WORDS, packs: [preA1, a1], most: 0 },
  { stage: "level 3", level: "A2", list: beyond(LEVEL_3_WORDS, known([LEVEL_2_WORDS])), packs: [preA1, a1, a2], most: 1 },
  {
    stage: "senior required",
    level: "B1",
    list: [...SENIOR_REQUIRED_WORDS, ...beyond(SENIOR_BASE_WORDS, known([LEVEL_3_WORDS]))],
    packs: [preA1, a1, a2, b1],
    most: 79,
  },
  { stage: "senior selective", level: "B2", list: SENIOR_SELECTIVE_WORDS, packs: [preA1, a1, a2, b1, b2], most: 410 },
] as const;

describe("the Ministry's word lists", () => {
  it("hold the entries the standards print", () => {
    expect(LEVEL_2_WORDS).toHaveLength(505);
    expect(LEVEL_3_WORDS).toHaveLength(1599);
    expect(SENIOR_BASE_WORDS.length + SENIOR_REQUIRED_WORDS.length + SENIOR_SELECTIVE_WORDS.length).toBe(2999);
    expect(new Set(LEVEL_2_WORDS.flatMap(entryForms)).size).toBeGreaterThan(500);
  });

  it("put every word of level 2 in level 3", () => {
    const three = known([LEVEL_3_WORDS]);
    expect(LEVEL_2_WORDS.filter((e) => !entryForms(e).some((f) => three.has(f)))).toEqual([]);
  });

  it("read entries into their spellings", () => {
    expect(entryForms("a / an")).toEqual(["a", "an"]);
    expect(entryForms("colour (AmE color)")).toEqual(["colour", "color"]);
    expect(entryForms("until (till)")).toEqual(["until", "till"]);
    expect(entryForms("child (pl. children)")).toEqual(["child"]);
  });

  for (const { stage, level, list, packs, most } of STAGES) {
    it(`are taught, the words of ${stage} by ${level}, with no more than ${most} left`, () => {
      expect(untaught(list, packs).length).toBeLessThanOrEqual(most);
    });
  }
});

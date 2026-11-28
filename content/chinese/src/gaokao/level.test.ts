// The test of milestone C7.10 (docs/chinese-development-plan.md): every choice question of the Gaokao's own topics offers
// four options, each knowledge point draws on at least twenty items, and no sentence or option of them is asked in a
// lower course. Recitation is the one exception: the paper asks the lines of the required texts, which the recitation
// topics teach.

import { createRng, type Problem } from "@ga/content";
import { describe, expect, it } from "vitest";

import { chinese } from "../index.ts";

/** SEEDS is how many problems are drawn from each Gaokao knowledge point, enough to go round a pool of thirty several times. */
const SEEDS = 200;
/** LOWER is how many problems are drawn from each knowledge point of the lower courses. */
const LOWER = 120;
/** LEAST is the fewest items of a Gaokao knowledge point. */
const LEAST = 20;
/** SHORTEST is the length below which a paragraph of a prompt is a phrase, not a sentence asked about. */
const SHORTEST = 6;
/** OPTION is the length below which an option is a meaning or a name, which a lower course may well share, not a sentence. */
const OPTION = 10;
/** EXEMPT are the Gaokao topics that ask what lower courses teach, as the paper does. */
const EXEMPT = new Set(["gaokao-recitation"]);

/** plain drops the ruby and the quotation marks of a block, leaving the text a learner reads. */
const plain = (text: string): string =>
  text
    .replace(/<rt>[^<]*<\/rt>|<\/?ruby>/gu, "")
    .replace(/^> ?/gmu, "")
    .trim();

/** optionsOf are the options of a choice problem, in Chinese. */
const optionsOf = (p: Problem): readonly string[] =>
  ((p.answer.input as { options?: readonly { "zh-CN": string }[] }).options ?? []).map((o) => plain(o["zh-CN"]));

/** piecesOf are the sentences a problem asks: the paragraphs of its prompt after the question, and its options that are sentences. */
const piecesOf = (p: Problem, withQuestion: boolean): readonly string[] => [
  ...plain(p.prompt["zh-CN"])
    .split(/\n\s*\n/u)
    .slice(withQuestion ? 0 : 1)
    .map(plain)
    .filter((s) => [...s].length >= SHORTEST),
  ...optionsOf(p).filter((s) => [...s].length >= OPTION),
];

const gaokao = chinese.courses.find((c) => c.id === "chinese-gaokao");
const own = new Set(gaokao?.units.at(-1)?.modules.flatMap((m) => m.topics) ?? []);
const gaokaoIds = new Set(gaokao?.units.flatMap((u) => u.modules.flatMap((m) => m.topics)) ?? []);
const ownTopics = chinese.topics.filter((t) => own.has(t.id));

describe("the Gaokao at the level of the exam", () => {
  it("has topics of its own", () => {
    expect(ownTopics.length).toBeGreaterThan(5);
  });

  const lower = new Map<string, string>();
  for (const topic of chinese.topics) {
    if (gaokaoIds.has(topic.id)) continue;
    for (const kp of topic.knowledgePoints)
      for (let seed = 1; seed <= LOWER; seed++) for (const piece of piecesOf(kp.generate(createRng(seed)), true)) lower.set(piece, kp.id);
  }

  for (const topic of ownTopics)
    for (const kp of topic.knowledgePoints) {
      const problems = Array.from({ length: SEEDS }, (_, i) => kp.generate(createRng(i + 1)));
      it(`${kp.id} draws on at least ${LEAST} items`, () => {
        expect(new Set(problems.map((p) => p.prompt["zh-CN"] + optionsOf(p).toSorted().join("|"))).size).toBeGreaterThanOrEqual(LEAST);
      });
      const choices = problems.filter((p) => p.answer.input.kind === "choice");
      if (choices.length > 0)
        it(`${kp.id} offers four options`, () => {
          expect(choices.filter((p) => optionsOf(p).length !== 4)).toEqual([]);
        });
      if (!EXEMPT.has(topic.id))
        it(`${kp.id} asks nothing of a lower course`, () => {
          const shared = problems.flatMap((p) =>
            piecesOf(p, false)
              .filter((s) => lower.has(s))
              .map((s) => `${s} = ${lower.get(s)}`),
          );
          expect([...new Set(shared)]).toEqual([]);
        });
    }
});

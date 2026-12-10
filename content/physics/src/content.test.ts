import { CompileError, createRng, formatIssue, handPriced, locales, requirementIssues, sampleGenerators, stalePrices } from "@ga/content";
import { compileMath } from "@ga/content-math";
import { describe, expect, it } from "vitest";

import { compilePhysics, physics } from "./index.ts";

const callout = { en: /^> \*\*Watch out\.\*\*/m, "zh-CN": /^> \*\*注意。\*\*/m } as const;
const check = { en: /\*\*Check[.:]?\*\*/, "zh-CN": /\*\*检验[。：]?\*\*/ } as const;

describe("physics content", () => {
  it("compiles without warnings", () => {
    try {
      expect(compilePhysics().warnings.map(formatIssue)).toEqual([]);
    } catch (e) {
      if (e instanceof CompileError) throw new Error(e.issues.map(formatIssue).join("\n"));
      throw e;
    }
  });

  it("requires only courses of mathematics that exist", () => {
    expect(requirementIssues([compilePhysics(), compileMath()]).map(formatIssue)).toEqual([]);
  }, 120_000);

  it("prices no topic by hand, and keeps the prices current", () => {
    expect(handPriced(physics)).toEqual([]);
    // After a change to a topic's texts or problems, `pnpm nx run audit:prices` writes its new price.
    expect(stalePrices(physics)).toEqual([]);
  });

  it("passes the generator samples", () => {
    const issues = sampleGenerators(compilePhysics(), { samples: 120, minDistinct: 10, maxPositionShare: 0.6 });
    expect(issues.map(formatIssue)).toEqual([]);
  }, 120_000);

  it("never repeats a problem between consecutive seeds", () => {
    for (const topic of compilePhysics().topics.values()) {
      topic.knowledgePoints.forEach((kp, index) => {
        const prompts = [1, 2, 3, 4].map((seed) => kp.generate(createRng(seed + index)));
        const distinct = new Set(prompts.map((p) => JSON.stringify([p.prompt, p.canonical])));
        expect(distinct.size, `${topic.id} ${kp.id}`).toBe(4);
      });
    }
  });

  // The teaching standard of mathematics (content/math/src/teaching-standard.test.ts) holds for every physics topic.
  for (const topic of physics.topics) {
    it(`writes ${topic.id} to the teaching standard`, () => {
      expect(topic.intro, "has an introduction").toBeDefined();
      for (const kp of topic.knowledgePoints) {
        for (const locale of locales) expect(kp.explanation[locale], `${kp.id} has a callout in ${locale}`).toMatch(callout[locale]);
        for (let seed = 1; seed <= 12; seed++) {
          const problem = kp.generate(createRng(seed));
          for (const locale of locales) {
            const paragraphs = problem.solution[locale].split(/\n\s*\n/).filter((p) => p.trim()).length;
            expect(paragraphs, `${kp.id} seed ${seed} works in steps in ${locale}`).toBeGreaterThanOrEqual(2);
            expect(problem.solution[locale], `${kp.id} seed ${seed} checks its answer in ${locale}`).toMatch(check[locale]);
          }
        }
      }
    });
  }
});

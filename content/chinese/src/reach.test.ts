import { createRng, type Problem, type Text } from "@ga/content";
import { describe, expect, it } from "vitest";

import { childTopicIds } from "./child.ts";
import { chinese } from "./index.ts";
import { glossCourses, reachCourses, taughtBy } from "./reach.ts";

const HAN = /\p{Script=Han}/gu;
const SEEDS = 3;

/** bare removes what has pinyin written over it, and the glosses' attributes, leaving what a learner reads unaided. */
const bare = (text: string): string => text.replace(/<ruby>[\s\S]*?<\/ruby>/gu, "").replace(/<[^>]*>/gu, "");

/** optionsOf are a problem's options. */
const optionsOf = (problem: Problem): readonly Text[] => (problem.answer.input as { options?: readonly Text[] } | undefined)?.options ?? [];

const topicsOf = (ids: readonly string[]) =>
  new Set(chinese.courses.filter((c) => ids.includes(c.id)).flatMap((c) => c.units.flatMap((u) => u.modules.flatMap((m) => m.topics))));

describe("within the learner's reach", () => {
  const defs = new Map(chinese.topics.map((t) => [t.id, t]));
  const taught = taughtBy(chinese.topics);
  const reached = topicsOf(reachCourses(chinese.courses).map((c) => c.id));

  it("covers the levels and the HSK courses", () => {
    expect(reachCourses(chinese.courses).map((c) => c.id)).toContain("chinese-level-1");
    expect(reachCourses(chinese.courses).map((c) => c.id)).toContain("chinese-hsk-7-9");
    expect(reached.size).toBeGreaterThan(2000);
  });

  it("writes in English only characters taught by that point, or shows their pinyin", () => {
    const bad = new Map<string, string>();
    for (const id of reached) {
      const topic = defs.get(id)!;
      const known = taught(id);
      const look = (where: string, text: string) => {
        for (const c of bare(text).match(HAN) ?? []) if (!known.has(c) && !bad.has(`${id} ${c}`)) bad.set(`${id} ${c}`, where);
      };
      look("intro", topic.intro?.en ?? "");
      topic.knowledgePoints.forEach((kp) => {
        look(`${kp.id} explanation`, kp.explanation.en);
        for (let seed = 1; seed <= SEEDS; seed++) {
          const problem = kp.generate(createRng(seed));
          for (const p of [problem, ...(problem.parts ?? [])]) {
            look(`${kp.id} prompt`, p.prompt.en);
            look(`${kp.id} solution`, p.solution.en);
            for (const m of p.mistakes ?? []) look(`${kp.id} feedback`, m.feedback.en);
          }
          // An option in Chinese is never given pinyin, which would mark it as untaught: only a character offered for
          // its shape, against one that looks like it, may be one not yet taught.
          for (const o of optionsOf(problem)) {
            if (/[A-Za-z]/u.test(o.en)) look(`${kp.id} option`, o.en);
            else if ([...bare(o.en).matchAll(HAN)].length > 1) look(`${kp.id} option`, o.en);
          }
        }
      });
    }
    expect([...bad].map(([k, where]) => `${k} (${where})`)).toEqual([]);
  }, 900_000);

  it("glosses words of the questions of levels 1 to 3, never a word among the options or the answer", () => {
    const glossed = topicsOf(glossCourses(chinese.courses).map((c) => c.id));
    const children = childTopicIds(chinese.courses);
    let glosses = 0;
    const leaks: string[] = [];
    for (const id of glossed) {
      for (const kp of defs.get(id)!.knowledgePoints) {
        for (let seed = 1; seed <= SEEDS; seed++) {
          const problem = kp.generate(createRng(seed));
          const shown = [...optionsOf(problem).map((o) => bare(o.en)), problem.canonical];
          for (const m of problem.prompt.en.matchAll(/<span class="gloss"[^>]*>((?:(?!<\/span>)[\s\S])*)<\/span>/gu)) {
            glosses++;
            const word = m[1]!.replace(/<rt>[^<]*<\/rt>/gu, "").replace(/<[^>]*>/gu, "");
            if (shown.some((s) => s.includes(word))) leaks.push(`${id} ${kp.id}: ${word}`);
          }
          // The topics of grades 1 and 2 write pinyin over their Chinese for a child.
          if (!children.has(id))
            expect(problem.prompt["zh-CN"], `${id} keeps its Chinese text as it is`).not.toMatch(/<ruby>|class="gloss"/u);
        }
      }
    }
    expect(glosses).toBeGreaterThan(1000);
    expect(leaks).toEqual([]);
  }, 900_000);
});

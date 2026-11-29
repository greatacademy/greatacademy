import { createRng, type Problem, type Text } from "@ga/content";
import { describe, expect, it } from "vitest";

import { knownCharacters, recognitionByGrade } from "./characters/index.ts";
import { readingsOf } from "./characters/readings.ts";
import { childTopicIds } from "./child.ts";
import { levelData } from "./hsk/data.ts";
import { chinese } from "./index.ts";
import { glossCourses, reachCourses, readRun, spokenReadings, taughtBy } from "./reach.ts";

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

  it("counts the characters of the grades before as taught from a grade's first set on", () => {
    const first = recognitionByGrade.find((g) => g.grade === 1)?.batches[0]?.entries[0]?.char ?? "";
    expect(taught("recognizing-characters-2-01").has(first)).toBe(true);
    expect(taught("recognizing-characters-2-17").has("是")).toBe(true);
  });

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

  it("reads each word of the subject's own sentences as written, every syllable one its character has", () => {
    const toneless = (r: string) => r.normalize("NFD").replace(/\p{M}/gu, "").replace(/ü/gu, "v");
    const readings = new Map<string, Set<string>>();
    const add = (c: string, r: string | undefined) => {
      if (r) readings.set(c, (readings.get(c) ?? new Set()).add(r.normalize("NFC")));
    };
    for (const l of levelData) {
      for (const c of l.characters.flat()) add(c.char, c.reading);
      for (const w of l.words.flat())
        [...w.word].forEach((c, i) => {
          add(c, w.syllables[i]);
        });
    }
    for (const [char, e] of knownCharacters) {
      add(char, e.reading);
      for (const w of e.words) add(char, w.reading);
    }
    for (const [char, rs] of readingsOf) for (const r of rs) add(char, r);
    const unknown: string[] = [];
    for (const [word, syllables] of spokenReadings) {
      expect(readRun(word)).toEqual(syllables);
      [...word].forEach((c, i) => {
        const s = syllables[i]!.normalize("NFC");
        const has = readings.get(c) ?? new Set();
        // A syllable in the neutral tone is one of the character's readings without its tone mark.
        if (!has.has(s) && ![...has].some((r) => toneless(r) === s)) unknown.push(`${word}: ${c} ${s}`);
      });
    }
    expect(unknown).toEqual([]);
    expect(readRun("去掉调号")).toEqual(["qù", "diào", "diào", "hào"]);
  });
});

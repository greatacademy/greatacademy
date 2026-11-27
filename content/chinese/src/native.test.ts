import { describe, expect, it } from "vitest";

import { compileChinese } from "./index.ts";

/** NATIVE are the courses for native speakers: the grades, the two senior courses and Gaokao. */
const NATIVE = /^chinese-(grade-\d+|hs-required|hs-selective|gaokao)$/u;

/** bare is a text without spaces or punctuation, so a repeated sentence is found however it is spaced. */
const bare = (text: string): string => text.replace(/[\s\p{P}]/gu, "");

describe("native courses", () => {
  const subject = compileChinese();
  const native = [...subject.courses.values()].filter((c) => NATIVE.test(c.def.id));

  it("are all found", () => {
    expect(native.map((c) => c.def.id)).toHaveLength(12);
  });

  it("explain and ask in Chinese whatever the interface language", () => {
    expect(native.filter((c) => c.def.explanationLocale !== "zh-CN").map((c) => c.def.id)).toEqual([]);
  });

  it("give every topic an introduction that says more than its description", () => {
    const repeated = new Set<string>();
    for (const course of native) {
      for (const id of course.topics) {
        const topic = subject.topics.get(id);
        const intro = bare(topic?.intro?.["zh-CN"] ?? "");
        const summary = bare(topic?.summary["zh-CN"] ?? "");
        if (intro.length <= summary.length || intro.includes(summary)) repeated.add(id);
      }
    }
    expect([...repeated]).toEqual([]);
  });
});

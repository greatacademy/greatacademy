import { plainOf } from "@ga/subject-chinese";
import { describe, expect, it } from "vitest";

import { chinese } from "../index.ts";
import { ownCharacters, readingOf } from "../reach.ts";
import { componentNote, componentsOf, shownComponents } from "./components.ts";

describe("components of the characters taught", () => {
  const defs = new Map(chinese.topics.map((t) => [t.id, t]));
  const topics = [...ownCharacters].filter(([id]) => !id.startsWith("strokes-"));

  it("knows the components of every character a character topic teaches", () => {
    expect(topics.length).toBeGreaterThan(300);
    const missing = topics.flatMap(([, chars]) => [...chars].filter((c) => !componentsOf.has(c)));
    expect(missing).toEqual([]);
  });

  it("names, in every character topic, the components of each of its characters, in English and in Chinese", () => {
    const bad: string[] = [];
    for (const [id, chars] of topics) {
      const topic = defs.get(id);
      if (!topic) {
        bad.push(`${id}: no topic`);
        continue;
      }
      const en = plainOf(topic.knowledgePoints.map((kp) => kp.explanation.en).join("\n"));
      const zh = topic.knowledgePoints.map((kp) => kp.explanation["zh-CN"]).join("\n");
      for (const c of chars) {
        const shown = shownComponents(c, readingOf)!;
        for (const text of [en, zh]) {
          if (!text.includes(`**${c}**`)) bad.push(`${id} ${c}: not named`);
          for (const p of shown.parts) if (!text.includes(p)) bad.push(`${id} ${c}: ${p} not named`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("tells how the components make the meaning or the sound", () => {
    const he = componentNote("河", "hé", readingOf)!;
    expect(he.en).toContain("氵 points to its meaning: water");
    expect(he["zh-CN"]).toContain("“可”（kě）提示读音");
    expect(componentNote("人", "rén", readingOf)!.en).toContain("single component");
    expect(componentNote("明", "míng", readingOf)!.en).toContain("Together they make its meaning");
    expect(componentNote("们", "men", readingOf)!["zh-CN"]).toContain("“门”（mén）");
  });
});

import { describe, expect, it } from "vitest";

import { dictionaryTopics } from "../characters/dictionary.ts";
import { type DrillPoint, drillItem, drillTopic } from "./drill.ts";

const t = (text: string) => ({ en: text, "zh-CN": text });

const drillPoint = (suffix: string, items: number): DrillPoint => ({
  suffix,
  title: t(suffix),
  explanation: t(suffix),
  question: t(suffix),
  items: Array.from({ length: items }, (_, i) => drillItem(`${i}`, `r${i}`, [`a${i}`, `b${i}`, `c${i}`])),
  why: () => t(suffix),
});

describe("drillTopic", () => {
  it("gives a drill the same XP however many items its banks hold", () => {
    const drill = (items: number) =>
      drillTopic({ id: "d", title: t("d"), summary: t("d"), prerequisites: [], points: [drillPoint("a", items), drillPoint("b", 10)] });
    expect(drill(120).xp).toBe(drill(10).xp);
    expect(drill(10).xp).toBe(10);
  });

  it("gives the dictionary drills, of over a hundred items, the XP of a lesson", () => {
    for (const topic of dictionaryTopics) expect(topic.xp, topic.id).toBe(10);
  });
});

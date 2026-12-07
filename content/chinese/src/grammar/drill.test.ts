import { standardXp } from "@ga/content";
import { describe, expect, it } from "vitest";
import { dictionaryTopics } from "../characters/dictionary.ts";
import { compileChinese } from "../index.ts";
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
  it("prices a drill the same however many items its banks hold, since a lesson asks as many questions", () => {
    const drill = (items: number) =>
      drillTopic({ id: "d", title: t("d"), summary: t("d"), prerequisites: [], points: [drillPoint("a", items), drillPoint("b", 10)] });
    const options = { locale: "zh-CN", pace: 1 } as const;
    expect(standardXp(drill(120), options)).toBe(standardXp(drill(10), options));
  });

  it("prices the dictionary drills, of over a hundred items, as a lesson", () => {
    const { topics } = compileChinese();
    for (const topic of dictionaryTopics) expect(topics.get(topic.id)!.xp, topic.id).toBeLessThanOrEqual(25);
  });
});

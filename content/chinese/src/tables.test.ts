import { createRng } from "@ga/content";
import { describe, expect, it } from "vitest";

import { paragraphsOf, speakable } from "./aloud.ts";
import { chinese } from "./index.ts";
import { tableOf } from "./reading/topic-kit.ts";

const promptsOf = (topicId: string) =>
  chinese.topics
    .find((t) => t.id === topicId)!
    .knowledgePoints.flatMap((kp) => Array.from({ length: 40 }, (_, seed) => kp.generate(createRng(seed + 1), "easy").prompt));

describe("tables of the words around us", () => {
  it("sets a timetable as a table, a line of one column spanning its row", () => {
    expect(tableOf("第一班车　早上六点\n最后一班车　晚上九点\n每十分钟一班")).toBe(
      '<table class="lines"><tr><td>第一班车</td><td>早上六点</td></tr><tr><td>最后一班车</td><td>晚上九点</td></tr>' +
        '<tr><td colspan="2">每十分钟一班</td></tr></table>',
    );
  });

  it("heads the columns with a first line without digits over lines that all have them", () => {
    const table = tableOf("车次　开车时间　票价\nG101　7:00　60元\nD205　9:15　35元");
    expect(table).toMatch(/^<table class="lines"><tr><th>车次<\/th><th>开车时间<\/th><th>票价<\/th><\/tr><tr><td>G101<\/td>/u);
    expect(tableOf("第一节　语文\n第二节　数学\n第三节　音乐")).not.toContain("<th>");
  });

  it("leaves a sign as it is, even when a line of it holds two notices", () => {
    expect(tableOf("请安静\n不能在这里吃东西")).toBeUndefined();
    expect(tableOf("5路 公交车\n首班车：早上6:00　末班车：晚上8:30\n每10分钟一班　票价：1元")).toBeUndefined();
    expect(tableOf("第一节　语文")).toBeUndefined();
  });

  it("shows a timetable as a table under its title, read aloud as its lines were", () => {
    const prompts = promptsOf("reading-1-signs").filter((p) => p["zh-CN"].includes("<table"));
    expect(prompts.length).toBeGreaterThan(0);
    for (const p of prompts) {
      expect(p["zh-CN"]).toMatch(/^[^\n]+\n\n> \*\*[^\n]+\*\*\n>\n> <table class="lines">/u);
      expect(p.audio?.["zh-CN"]?.length).toBe(2);
    }
    const said = paragraphsOf(prompts.find((p) => p["zh-CN"].includes("下午第一节"))!["zh-CN"]).map(speakable);
    expect(said[1]).toMatch(/^星期.的课程表 第一节 \S+ 第二节 \S+ /u);
  });
});

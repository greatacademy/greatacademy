// Part of the test of milestone C7.11 (docs/chinese-development-plan.md): a recited text is cut at the ends of its lines
// and sense units, never into a fragment such as 更那堪 that means nothing without what follows it.

import { describe, expect, it } from "vitest";

import { recitedPoems } from "./index.ts";

/**
 * SHORT_LINES are the lines of three characters or fewer that go on with a comma or a colon and still say something
 * whole, as the metre of a ci or a folk song cuts them: 青箬笠，绿蓑衣 name a thing each, 鬓微霜 tells one.
 */
const SHORT_LINES = new Set(
  `江南好 青箬笠 绿蓑衣 山一程 水一程 风一更 雪一更 鹅，鹅，鹅 敕勒川 天苍苍 野茫茫 卖炭翁 一车炭 千余斤 转朱阁 低绮户 人不寐
左牵黄 右擎苍 亲射虎 鬓微霜 西北望 多歧路 剪不断 理还乱 闻天语 风休住 望西都 雁过也 燎沉香 故乡遥 谈笑起 快投笔
不思量 尘满面 小轩窗 明月夜 碧云天 黄花地 西风紧`.split(/\s+/u),
);

describe("recited lines", () => {
  it("cuts every recited text at the ends of its lines and sense units", () => {
    const fragments: string[] = [];
    for (const { poem } of recitedPoems) {
      for (const line of poem.lines) {
        const han = line.text.match(/\p{Script=Han}/gu) ?? [];
        if (han.length <= 3 && /[，：、]$/u.test(line.shown) && !SHORT_LINES.has(line.text)) fragments.push(`${poem.id}: ${line.shown}`);
      }
    }
    expect(fragments).toEqual([]);
  });
});

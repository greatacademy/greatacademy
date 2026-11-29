import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { breakableTex, playSay, renderMarkdown, Tex } from "./Markdown.tsx";

describe("breakableTex", () => {
  it("breaks only after top-level commas", () => {
    expect(breakableTex("\\{(A, B), (C, D)\\}")).toBe("\\{(A, B),\\allowbreak  (C, D)\\}");
    expect(breakableTex("\\left\\{ 1, 2 \\right\\}")).toBe("\\left\\{ 1, 2 \\right\\}");
    expect(breakableTex("\\frac{1, 2}{3}")).toBe("\\frac{1, 2}{3}");
  });
});

describe("renderMarkdown", () => {
  it("lets a long inline formula wrap or scroll, and leaves short ones alone", () => {
    const list = Array.from({ length: 20 }, (_, i) => `a_{${i}}`).join(", ");
    expect(renderMarkdown(`$${list}$`, true)).toContain("katex-wide");
    expect(renderMarkdown("$x + 1$", true)).not.toContain("katex-wide");
  });

  it("typesets inline and display math", () => {
    const html = renderMarkdown("Solve $x + 7 = -2$:\n\n$$x = -9.$$");
    expect(html).toContain('class="katex"');
    expect(html).toContain("katex-display");
    expect(html).not.toContain("$");
  });

  it("typesets math touching CJK text and punctuation", () => {
    const html = renderMarkdown("解方程 $x+1=2$。", true);
    expect(html).toContain('class="katex"');
    expect(html).not.toContain("$");
  });
});

describe("cjkEmphasis", () => {
  it("closes bold next to Chinese text and punctuation", () => {
    expect(renderMarkdown("**第一步。**文字", true)).toBe("<strong>第一步。</strong>文字");
    expect(renderMarkdown("**检验。** 文字", true)).toBe("<strong>检验。</strong> 文字");
    expect(renderMarkdown("**第一步：找到调号。**kuì 的调号", true)).toBe("<strong>第一步：找到调号。</strong>kuì 的调号");
    expect(renderMarkdown("文字**「引号」**文字", true)).toBe("文字<strong>「引号」</strong>文字");
    expect(renderMarkdown("**哇****哇**叫", true)).toBe("<strong>哇</strong><strong>哇</strong>叫");
    expect(renderMarkdown("**注意。***because* 在前", true)).toBe("<strong>注意。</strong><em>because</em> 在前");
    expect(renderMarkdown("**设 $x=1$。**再代入", true)).toContain('<strong>设 <span class="katex">');
  });

  it("closes italics next to Chinese text", () => {
    expect(renderMarkdown("问*谁？*或*什么？*：", true)).toBe("问<em>谁？</em>或<em>什么？</em>：");
    expect(renderMarkdown("*谁？**什么？*两项", true)).toBe("<em>谁？</em><em>什么？</em>两项");
  });

  it("bolds a lone punctuation mark and bold inside italics", () => {
    expect(renderMarkdown("at noon**.** Ask", true)).toBe("at noon<strong>.</strong> Ask");
    expect(renderMarkdown("*A dog is big**ger** than a cat.*", true)).toBe("<em>A dog is big<strong>ger</strong> than a cat.</em>");
    expect(renderMarkdown("*Is the cat wet**?***", true)).toBe("<em>Is the cat wet<strong>?</strong></em>");
  });

  it("leaves bold and italics in English as CommonMark has them", () => {
    expect(renderMarkdown("a **b** c", true)).toBe("a <strong>b</strong> c");
    expect(renderMarkdown("**Check.** Then", true)).toBe("<strong>Check.</strong> Then");
    expect(renderMarkdown("an *em* word", true)).toBe("an <em>em</em> word");
    expect(renderMarkdown("2 ** 3 and 2 * 3", true)).toBe("2 ** 3 and 2 * 3");
  });
});

describe("Tex", () => {
  it("escapes a learner's response instead of rendering it as HTML", () => {
    const html = renderToStaticMarkup(<Tex tex={"$<img src=x onerror=alert(1)>$"} />);
    expect(html).not.toContain("<img");
  });
});

describe("play buttons", () => {
  it("renders a play button of a list as written, and plays nothing for a press elsewhere", () => {
    const button = '<button type="button" class="say" data-audio="audio/chinese/0123456789abcdef" aria-label="听：你好"></button>';
    expect(renderMarkdown(`- **你好**${button} nǐhǎo：见面时打招呼的话`)).toContain(button);
    expect(playSay(null)).toBe(false);
  });
});

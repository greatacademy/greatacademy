import { Marked, type Token } from "marked";
import markedKatex from "marked-katex-extension";
import { describe, expect, it } from "vitest";

import { cjkEmphasis } from "./markdown.ts";

// Set up as on the web and in the apps.
const marked = new Marked(markedKatex({ throwOnError: false, nonStandard: true }), {
  extensions: [cjkEmphasis<Token>()],
});
const plain = new Marked(markedKatex({ throwOnError: false, nonStandard: true }));
const inline = (source: string) => marked.parseInline(source) as string;

describe("cjkEmphasis", () => {
  it("closes a strong run that ends in Chinese punctuation before a character", () => {
    expect(inline("**第二步：利用这一列。**现在只剩一个空格")).toBe("<strong>第二步：利用这一列。</strong>现在只剩一个空格");
    expect(inline("**注意。**速度按小时计")).toBe("<strong>注意。</strong>速度按小时计");
  });

  it("closes a strong run before a digit, a Latin letter or math", () => {
    expect(inline("**第一步：找出数位。**8 在百位上")).toBe("<strong>第一步：找出数位。</strong>8 在百位上");
    expect(inline("**第一步：找到调号。**áo 的调号")).toBe("<strong>第一步：找到调号。</strong>áo 的调号");
    expect(inline("**第三步：相除。**$x = 2$")).toMatch(/^<strong>第三步：相除。<\/strong><span class="katex">/);
  });

  it("closes Chinese emphasis the same way, also when two runs touch", () => {
    expect(inline("问两个问题：*谁发出的动作？*在")).toBe("问两个问题：<em>谁发出的动作？</em>在");
    expect(inline("*谁发出的动作？**什么时候发生的？*在")).toBe("<em>谁发出的动作？</em><em>什么时候发生的？</em>在");
    expect(inline("**茫****茫**")).toBe("<strong>茫</strong><strong>茫</strong>");
    expect(inline("注意*-er*：雇人的一方")).toBe("注意<em>-er</em>：雇人的一方");
  });

  it("reads math inside a run", () => {
    expect(inline("**用 $a^2$ 代入。**得")).toMatch(/^<strong>用 <span class="katex">.*<\/span> 代入。<\/strong>得$/);
  });

  it("sets a mark in bold against a word", () => {
    expect(inline("leaves at noon**.** Ask")).toBe("leaves at noon<strong>.</strong> Ask");
    expect(inline("_I was hungry**,** and I ate._")).toBe("<em>I was hungry<strong>,</strong> and I ate.</em>");
  });

  it("reads bold inside italics and emphasis inside Chinese bold, where CommonMark leaves asterisks", () => {
    expect(inline("*A dog is big**ger** than a cat.*")).toBe("<em>A dog is big<strong>ger</strong> than a cat.</em>");
    expect(inline("**强调*很*重要。**下面")).toBe("<strong>强调<em>很</em>重要。</strong>下面");
  });

  it("leaves other English to CommonMark", () => {
    for (const source of [
      "a **Step 3: divide.** then",
      "2**3 and x**y",
      "**bold *em* text** after",
      "the **Step 2:**word",
      "5 * 3 * 2",
      'For example, *"**humanism** taught that people did."* describes',
      "*one cat*、*two cat**s***；*a pig*",
      "押韵：*c**at***、*h**at***。",
    ])
      expect(inline(source)).toBe(plain.parseInline(source));
  });

  it("leaves runs with spaces at the edges or line breaks to CommonMark", () => {
    for (const source of ["** 注意。**速度", "**注意\n。**速度"])
      expect(inline(source)).toBe(plain.parseInline(source));
  });
});

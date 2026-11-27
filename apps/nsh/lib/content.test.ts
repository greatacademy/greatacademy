import { expect, test } from "nsh/test";
import { contentHtml } from "./content.ts";

test("content closes bold and italics next to Chinese text and punctuation", () => {
  expect(contentHtml("**第一步。**文字", [], true)).toBe("<strong>第一步。</strong>文字");
  expect(contentHtml("**检验。** 文字", [], true)).toBe("<strong>检验。</strong> 文字");
  expect(contentHtml("**第一步：找到调号。**kuì 的调号", [], true)).toBe("<strong>第一步：找到调号。</strong>kuì 的调号");
  expect(contentHtml("文字**「引号」**文字", [], true)).toBe("文字<strong>「引号」</strong>文字");
  expect(contentHtml("**哇****哇**叫", [], true)).toBe("<strong>哇</strong><strong>哇</strong>叫");
  expect(contentHtml("*谁？**什么？*两项", [], true)).toBe("<em>谁？</em><em>什么？</em>两项");
});
test("content bolds a lone punctuation mark and bold inside italics", () => {
  expect(contentHtml("at noon**.** Ask", [], true)).toBe("at noon<strong>.</strong> Ask");
  expect(contentHtml("*A dog is big**ger** than a cat.*", [], true)).toBe("<em>A dog is big<strong>ger</strong> than a cat.</em>");
});
test("content leaves bold and italics in English as CommonMark has them", () => {
  expect(contentHtml("a **b** c", [], true)).toBe("a <strong>b</strong> c");
  expect(contentHtml("**Check.** Then", [], true)).toBe("<strong>Check.</strong> Then");
  expect(contentHtml("2 ** 3 and 2 * 3", [], true)).toBe("2 ** 3 and 2 * 3");
});

import { describe, expect, it } from "vitest";

import { spokenParagraphs } from "./spoken.ts";

describe("spokenParagraphs", () => {
  it("says each paragraph without the marks of Markdown, lists, quotes or play buttons", () => {
    const text = [
      "Choose the word for **one** cat.",
      '- **cat**<button type="button" class="say" data-audio="audio/english/0123456789abcdef" aria-label="Listen: cat"></button>: a small pet',
      "> **Watch out.** Read *every* word.",
    ].join("\n\n");
    expect(spokenParagraphs(text, "en-US")).toEqual(["Choose the word for one cat.", "cat: a small pet", "Watch out. Read every word."]);
  });

  it("says a gap as a blank in the text's language, and leaves out ruby's readings and empty paragraphs", () => {
    expect(spokenParagraphs("The ___ is red.\n\n---", "en-US")).toEqual(["The blank is red."]);
    expect(spokenParagraphs("<ruby>猫<rt>māo</rt></ruby>在＿＿。", "zh-CN")).toEqual(["猫在 空格 。"]);
  });
});

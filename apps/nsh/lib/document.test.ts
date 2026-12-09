import { expect, test } from "nsh/test";
import { contentDocument, texDocument } from "./document.ts";

test("a content text reads as blocks with its math, emphasis and lists", () => {
  expect(contentDocument("A **b** $x^2$.\n\n- one\n- *two*")).toEqual({
    blocks: [
      {
        type: "paragraph",
        content: [
          { type: "text", text: "A " },
          { type: "strong", content: [{ type: "text", text: "b" }] },
          { type: "text", text: " " },
          { type: "math", tex: "x^2" },
          { type: "text", text: "." },
        ],
      },
      {
        type: "list",
        ordered: false,
        loose: false,
        items: [
          { children: [{ type: "paragraph", content: [{ type: "text", text: "one" }] }] },
          { children: [{ type: "paragraph", content: [{ type: "emphasis", content: [{ type: "text", text: "two" }] }] }] },
        ],
      },
    ],
  });
});

test("a formula alone in display style is a formula block", () => {
  expect(contentDocument("Then\n\n$$y = 1$$")?.blocks.at(-1)).toEqual({ type: "math", tex: "y = 1" });
});

test("bold next to Chinese closes as on the web", () => {
  expect(contentDocument("**第一步。**文字", true)?.blocks[0]).toEqual({
    type: "paragraph",
    content: [
      { type: "strong", content: [{ type: "text", text: "第一步。" }] },
      { type: "text", text: "文字" },
    ],
  });
});

test("figures, play buttons and pictures become custom nodes", () => {
  const doc = contentDocument(
    'Look:\n\n{{figure 0}}\n\nSay <button type="button" class="say" data-audio="en/a" aria-label="Play"></button> <img class="picture word" src="/p/cat.webp" alt="a cat" loading="lazy">',
  );
  expect(doc?.blocks[1]).toEqual({ type: "custom", name: "figure", attributes: { index: "0" } });
  expect(doc?.blocks[2]).toEqual({
    type: "paragraph",
    content: [
      { type: "text", text: "Say " },
      { type: "custom", name: "say", attributes: { audio: "en/a", label: "Play" } },
      { type: "text", text: " " },
      { type: "custom", name: "picture", attributes: { src: "/p/cat.webp", alt: "a cat", kind: "word" } },
    ],
  });
});

test("quote lines keep their breaks and tables keep their cells", () => {
  const doc = contentDocument("> one\n> two\n\n| a | b |\n|---|--:|\n| 1 | $2$ |");
  expect(doc?.blocks[0]).toEqual({
    type: "blockquote",
    children: [{ type: "paragraph", content: [{ type: "text", text: "one" }, { type: "break" }, { type: "text", text: "two" }] }],
  });
  expect(doc?.blocks[1]).toEqual({
    type: "table",
    align: ["none", "right"],
    head: [{ content: [{ type: "text", text: "a" }] }, { content: [{ type: "text", text: "b" }] }],
    rows: [[{ content: [{ type: "text", text: "1" }] }, { content: [{ type: "math", tex: "2" }] }]],
  });
});

test("a text with other HTML is left to a web view", () => {
  expect(contentDocument("<ruby>字<rt>zì</rt></ruby>")).toBeUndefined();
  expect(contentDocument('<span class="gloss" data-gloss="x">词</span>')).toBeUndefined();
});

test("character references read as their characters", () => {
  expect(contentDocument("a &amp; b &lt; c", true)?.blocks[0]).toEqual({
    type: "paragraph",
    content: [{ type: "text", text: "a & b < c" }],
  });
});

test("a formula is a paragraph of it", () => {
  expect(texDocument("\\frac12")).toEqual({ blocks: [{ type: "paragraph", content: [{ type: "math", tex: "\\frac12" }] }] });
});

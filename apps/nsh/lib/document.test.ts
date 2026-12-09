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

test("pinyin over characters reads as rubies, one a character", () => {
  expect(contentDocument("写<ruby>汉<rt>hàn</rt>字<rt>zì</rt></ruby>。")?.blocks[0]).toEqual({
    type: "paragraph",
    content: [
      { type: "text", text: "写" },
      { type: "ruby", content: [{ type: "text", text: "汉" }], text: "hàn" },
      { type: "ruby", content: [{ type: "text", text: "字" }], text: "zì" },
      { type: "text", text: "。" },
    ],
  });
});

test("a gloss reads as a custom node with its word and gloss", () => {
  expect(contentDocument('读<span class="gloss" tabindex="0" data-gloss="dú shū · to read">读书</span>', true)?.blocks[0]).toEqual({
    type: "paragraph",
    content: [
      { type: "text", text: "读" },
      { type: "custom", name: "gloss", attributes: { gloss: "dú shū · to read" }, content: [{ type: "text", text: "读书" }] },
    ],
  });
});

test("a recited text's whole text reads as a custom block of its rows", () => {
  const source = [
    '<div class="whole-text poem">',
    '<p class="whole-title">静夜思</p>',
    '<p class="whole-by">唐 · 李白</p>',
    "<p>床前<ruby>明<rt>míng</rt></ruby>月光，</p>",
    "</div>",
    "",
    "After.",
  ].join("\n");
  expect(contentDocument(source)?.blocks).toEqual([
    {
      type: "custom",
      name: "wholeText",
      attributes: { kind: "poem" },
      data: [
        { role: "title", content: [{ type: "text", text: "静夜思" }] },
        { role: "by", content: [{ type: "text", text: "唐 · 李白" }] },
        {
          role: "line",
          content: [
            { type: "text", text: "床前" },
            { type: "ruby", content: [{ type: "text", text: "明" }], text: "míng" },
            { type: "text", text: "月光，" },
          ],
        },
      ],
    },
    { type: "paragraph", content: [{ type: "text", text: "After." }] },
  ]);
});

test("a text with other HTML is left to a web view", () => {
  expect(contentDocument("<video src=x></video>")).toBeUndefined();
  expect(contentDocument("<ruby>字<rt>zì</rt>")).toBeUndefined();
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

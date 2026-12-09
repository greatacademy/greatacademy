import { quoteLineBreaks } from "@ga/design";
import type { Token, Tokens } from "marked";
import type { TextViewBlock, TextViewDocument, TextViewInline } from "nsh/base";

import { marked } from "./content.ts";

// A content text read as the web reads it (the same Markdown, emphasis and TeX), as the blocks a native text view shows.
// The HTML content writes is of a few kinds: play buttons, pictures, breaks. A text with other HTML is left to a web view.

/** Unsupported is thrown for a content text a native text view cannot show as the web does. */
class Unsupported extends Error {}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'" };

/** decodeEntities reads the character references of HTML a text may hold. */
function decodeEntities(text: string): string {
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+\d*);/giu, (whole, name: string) => {
    if (name.startsWith("#x") || name.startsWith("#X")) return String.fromCodePoint(Number.parseInt(name.slice(2), 16));
    if (name.startsWith("#")) return String.fromCodePoint(Number(name.slice(1)));
    return ENTITIES[name.toLowerCase()] ?? whole;
  });
}

/** attributes reads the attributes of an HTML start tag. */
function attributes(tag: string): Record<string, string> {
  const found: Record<string, string> = {};
  for (const m of tag.matchAll(/([\w-]+)="([^"]*)"/gu)) found[m[1] as string] = decodeEntities(m[2] as string);
  return found;
}

/** html reads a piece of HTML a content text writes: a play button, a picture or a break. */
function html(raw: string): TextViewInline | undefined {
  const tag = raw.trim();
  if (/^<\/button>$/iu.test(tag) || tag === "") return undefined;
  if (/^<br\s*\/?>$/iu.test(tag)) return { type: "break" };
  const attrs = attributes(tag);
  if (/^<button\b/iu.test(tag) && /\bsay\b/u.test(attrs.class ?? "") && attrs["data-audio"])
    return { type: "custom", name: "say", attributes: { audio: attrs["data-audio"], label: attrs["aria-label"] ?? "" } };
  if (/^<img\b/iu.test(tag) && /\bpicture\b/u.test(attrs.class ?? "") && attrs.src)
    return {
      type: "custom",
      name: "picture",
      attributes: { src: attrs.src, alt: attrs.alt ?? "", kind: /\btext\b/u.test(attrs.class ?? "") ? "text" : "word" },
    };
  throw new Unsupported(tag);
}

/** inlines reads the inline tokens of a block. */
function inlines(tokens: readonly Token[] | undefined): TextViewInline[] {
  const out: TextViewInline[] = [];
  for (const token of tokens ?? []) {
    const t = token as Tokens.Generic;
    switch (t.type) {
      case "text":
        if (t.tokens?.length) out.push(...inlines(t.tokens));
        else out.push({ type: "text", text: decodeEntities(t.text as string) });
        break;
      case "escape":
        out.push({ type: "text", text: decodeEntities(t.text as string) });
        break;
      case "strong":
        out.push({ type: "strong", content: inlines(t.tokens) });
        break;
      case "em":
        out.push({ type: "emphasis", content: inlines(t.tokens) });
        break;
      case "del":
        out.push({ type: "strikethrough", content: inlines(t.tokens) });
        break;
      case "codespan":
        out.push({ type: "code", code: decodeEntities(t.text as string) });
        break;
      case "br":
        out.push({ type: "break" });
        break;
      case "link":
        out.push({ type: "link", url: t.href as string, content: inlines(t.tokens) });
        break;
      case "image":
        out.push({ type: "image", src: t.href as string, alt: t.text as string });
        break;
      case "inlineKatex":
        out.push({ type: "math", tex: t.text as string });
        break;
      case "html": {
        const node = html(t.raw);
        if (node) out.push(node);
        break;
      }
      default:
        throw new Unsupported(t.type);
    }
  }
  return out;
}

/** paragraph is a paragraph of inline content, or a formula block where a formula in display style is all it holds. */
function paragraph(tokens: readonly Token[] | undefined): TextViewBlock {
  const shown = (tokens ?? []).filter((t) => !(t.type === "text" && !(t as Tokens.Text).tokens && t.raw.trim() === ""));
  const only = shown[0] as Tokens.Generic | undefined;
  if (shown.length === 1 && only?.type === "inlineKatex" && only.displayMode) return { type: "math", tex: only.text as string };
  return { type: "paragraph", content: inlines(tokens) };
}

/** blocks reads block tokens. */
function blocks(tokens: readonly Token[]): TextViewBlock[] {
  const out: TextViewBlock[] = [];
  for (const token of tokens) {
    const t = token as Tokens.Generic;
    switch (t.type) {
      case "space":
        break;
      case "paragraph":
      case "text":
        out.push(paragraph(t.tokens ?? [{ type: "text", raw: t.raw, text: t.text as string }]));
        break;
      case "heading":
        out.push({ type: "heading", level: t.depth as 1, content: inlines(t.tokens) });
        break;
      case "blockquote":
        out.push({ type: "blockquote", children: blocks(t.tokens ?? []) });
        break;
      case "list": {
        const list = t as Tokens.List;
        out.push({
          type: "list",
          ordered: list.ordered,
          ...(list.ordered && typeof list.start === "number" && { start: list.start }),
          loose: list.loose,
          items: list.items.map((item) => ({ children: blocks(item.tokens) })),
        });
        break;
      }
      case "table": {
        const table = t as Tokens.Table;
        out.push({
          type: "table",
          align: table.align.map((a) => a ?? "none"),
          head: table.header.map((cell) => ({ content: inlines(cell.tokens) })),
          rows: table.rows.map((row) => row.map((cell) => ({ content: inlines(cell.tokens) }))),
        });
        break;
      }
      case "hr":
        out.push({ type: "rule" });
        break;
      case "code":
        out.push({ type: "codeBlock", code: t.text as string, ...(t.lang && { language: t.lang as string }) });
        break;
      case "blockKatex":
        out.push({ type: "math", tex: t.text as string });
        break;
      case "html": {
        // HTML on lines of its own: its tags read as those in a line.
        const pieces = (t.raw as string).split(/(<[^>]+>)/u).filter((piece) => piece.trim() !== "");
        const content = pieces.flatMap((piece) =>
          piece.startsWith("<") ? (html(piece) ?? []) : [{ type: "text", text: decodeEntities(piece) } as const],
        );
        if (content.length) out.push({ type: "paragraph", content });
        break;
      }
      default:
        throw new Unsupported(t.type);
    }
  }
  return out;
}

/**
 * contentDocument reads a content text as a native text view's document, with a custom block `figure` (its attribute
 * `index`) where a line "{{figure N}}" puts a figure; a text read inline is one paragraph. It is undefined for a text
 * whose HTML a native text view cannot show, which a web view shows instead.
 */
export function contentDocument(source: string, inline = false): TextViewDocument | undefined {
  try {
    if (inline) return { blocks: [{ type: "paragraph", content: inlines(marked.Lexer.lexInline(source, marked.defaults)) }] };
    const parts = source.split(/\{\{figure (\d+)\}\}/u);
    return {
      blocks: parts.flatMap((part, i): TextViewBlock[] =>
        i % 2 === 0 ? blocks(marked.lexer(quoteLineBreaks(part))) : [{ type: "custom", name: "figure", attributes: { index: part } }],
      ),
    };
  } catch (error) {
    if (error instanceof Unsupported) return undefined;
    throw error;
  }
}

/** texDocument is a formula as a native text view's document. */
export function texDocument(tex: string): TextViewDocument {
  return { blocks: [{ type: "paragraph", content: [{ type: "math", tex }] }] };
}

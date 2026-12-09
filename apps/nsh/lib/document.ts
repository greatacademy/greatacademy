import { quoteLineBreaks } from "@ga/design";
import type { Token, Tokens } from "marked";
import type { TextViewBlock, TextViewDocument, TextViewInline } from "nsh/base";

import { marked } from "./content.ts";

// A content text read as the web reads it (the same Markdown, emphasis and TeX), as the blocks a native text view shows.
// The HTML content writes is of a few kinds: play buttons, pictures, breaks, pinyin over characters (ruby), glosses a
// learner may open and the whole text of a recited poem or passage. A text with other HTML is left to a web view.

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

/** RT marks the annotation of a ruby while its tokens are read, until the ruby is put together. */
const RT = "\u0000rt";

/** plain is the text of inline content. */
function plain(content: readonly TextViewInline[]): string {
  return content
    .map((c) => ("text" in c && typeof c.text === "string" ? c.text : "content" in c && c.content ? plain(c.content) : ""))
    .join("");
}

/** rubies puts a ruby's content together: each base with the annotation after it, a base with none as it is. */
function rubies(content: readonly TextViewInline[]): TextViewInline[] {
  const out: TextViewInline[] = [];
  let base: TextViewInline[] = [];
  for (const c of content) {
    if (c.type === "custom" && c.name === RT) {
      if (base.length && c.text) out.push({ type: "ruby", content: base, text: c.text });
      else out.push(...base);
      base = [];
    } else base.push(c);
  }
  return [...out, ...base];
}

/** inline reads one inline token that is not HTML. */
function inline(t: Tokens.Generic): TextViewInline[] {
  switch (t.type) {
    case "text":
      return t.tokens?.length ? inlines(t.tokens) : [{ type: "text", text: decodeEntities(t.text as string) }];
    case "escape":
      return [{ type: "text", text: decodeEntities(t.text as string) }];
    case "strong":
      return [{ type: "strong", content: inlines(t.tokens) }];
    case "em":
      return [{ type: "emphasis", content: inlines(t.tokens) }];
    case "del":
      return [{ type: "strikethrough", content: inlines(t.tokens) }];
    case "codespan":
      return [{ type: "code", code: decodeEntities(t.text as string) }];
    case "br":
      return [{ type: "break" }];
    case "link":
      return [{ type: "link", url: t.href as string, content: inlines(t.tokens) }];
    case "image":
      return [{ type: "image", src: t.href as string, alt: t.text as string }];
    case "inlineKatex":
      return [{ type: "math", tex: t.text as string }];
    default:
      throw new Unsupported(t.type);
  }
}

/**
 * inlines reads the inline tokens of a block. Markdown passes HTML in a line through a tag at a time: a ruby's tags, an
 * annotation's and a gloss's are read with what they hold up to their end tags.
 */
function inlines(tokens: readonly Token[] | undefined): TextViewInline[] {
  const list = tokens ?? [];
  let i = 0;
  const read = (end?: RegExp): TextViewInline[] => {
    const out: TextViewInline[] = [];
    while (i < list.length) {
      const t = list[i++] as Tokens.Generic;
      if (t.type !== "html") {
        out.push(...inline(t));
        continue;
      }
      const tag = (t.raw as string).trim();
      if (end?.test(tag)) return out;
      if (/^<ruby>$/iu.test(tag)) out.push(...rubies(read(/^<\/ruby>$/iu)));
      else if (/^<rt>$/iu.test(tag)) out.push({ type: "custom", name: RT, text: plain(read(/^<\/rt>$/iu)).trim() });
      else if (/^<span\b/iu.test(tag) && /\bgloss\b/u.test(attributes(tag).class ?? "")) {
        out.push({
          type: "custom",
          name: "gloss",
          attributes: { gloss: attributes(tag)["data-gloss"] ?? "" },
          content: read(/^<\/span>$/iu),
        });
      } else {
        const node = html(t.raw as string);
        if (node) out.push(node);
      }
    }
    if (end) throw new Unsupported(`no ${end.source}`);
    return out;
  };
  return read();
}

/** tagged reads HTML written on lines of its own, its tags as Markdown passes them in a line. */
function tagged(raw: string): TextViewInline[] {
  const tokens = raw
    .split(/(<[^>]+>)/u)
    .filter((piece) => piece.trim() !== "")
    .map((piece) =>
      piece.startsWith("<")
        ? { type: "html", raw: piece, text: piece }
        : { type: "text", raw: piece, text: piece.replace(/\s*\n\s*/gu, "") },
    );
  return inlines(tokens as Token[]);
}

/** table reads a table content writes in HTML (a timetable, a schedule): its first row is its header when of `<th>` cells. */
function table(raw: string): TextViewBlock | undefined {
  if (!/^<table\b[^>]*>[\s\S]*<\/table>$/u.test(raw.trim())) return undefined;
  const rows = [...raw.matchAll(/<tr>([\s\S]*?)<\/tr>/gu)].map((row) =>
    [...(row[1] as string).matchAll(/<(t[hd])>([\s\S]*?)<\/t[hd]>/gu)].map((cell) => ({
      head: cell[1] === "th",
      content: tagged(cell[2] as string),
    })),
  );
  const head = rows[0]?.every((cell) => cell.head) ? (rows.shift() ?? []) : [];
  const strip = (cells: { content: TextViewInline[] }[]) => cells.map((cell) => ({ content: cell.content }));
  return { type: "table", head: strip(head), rows: rows.map(strip) };
}

/** WholeTextRow is a line of a recited text's whole text: its title, its byline, or a line of the text. */
export interface WholeTextRow {
  /** role is what the line is. */
  role: "title" | "by" | "line";
  /** content is what it says. */
  content: TextViewInline[];
}

/**
 * wholeText reads the whole text of a recited poem or passage (`wholeText` of content-chinese) as a custom block: its kind,
 * the picture over it if it has one (`src`, `alt`) and its rows as its data.
 */
function wholeText(raw: string): TextViewBlock | undefined {
  const kind = /^<div class="whole-text (poem|prose)">/u.exec(raw.trim())?.[1];
  if (!kind) return undefined;
  const rows: WholeTextRow[] = [...raw.matchAll(/<p(?: class="whole-(title|by)")?>([\s\S]*?)<\/p>/gu)].map((m) => ({
    role: (m[1] as "title" | "by" | undefined) ?? "line",
    content: tagged(m[2] as string),
  }));
  // A picture of the text, over it.
  const picture = /<img\b[^>]*>/u.exec(raw)?.[0];
  const shown = picture ? html(picture) : undefined;
  const at = shown?.type === "custom" && shown.name === "picture" ? shown.attributes : undefined;
  return { type: "custom", name: "wholeText", attributes: { kind, ...(at && { src: at.src ?? "", alt: at.alt ?? "" }) }, data: rows };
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
        // HTML on lines of its own: a recited text's whole text, a table, or tags read as those in a line.
        const whole = wholeText(t.raw as string) ?? table(t.raw as string);
        if (whole) {
          out.push(whole);
          break;
        }
        const content = tagged(t.raw as string);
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

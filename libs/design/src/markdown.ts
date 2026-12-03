// Content is Markdown (docs/content.md §2), rendered by marked on the web and in the apps.
// CommonMark closes *emphasis* and **strong** only on a right-flanking run: after a punctuation
// mark the run must be followed by space or punctuation. Chinese puts no space there, so
// "**第二步：列式。**由…" or "*谁发出的动作？*在…" would show their asterisks, and so would a mark
// set in bold against a word, as in "noon**.**". cjkEmphasis closes such runs as a reader expects.

// CJK radicals to unified ideographs, Hangul, compatibility ideographs, vertical forms and full-width forms.
const cjk = /[\u{2e80}-\u{9fff}\u{ac00}-\u{d7af}\u{f900}-\u{faff}\u{fe30}-\u{fe4f}\u{ff00}-\u{ffef}]/u;
const marksOnly = /^[\p{P}\p{S}]+$/u;
// Bold, **…**, whose text holds no further **; its closing may touch more asterisks, as in **哇****哇** or **注意。***because*.
const strongRule = /^\*\*(?![\s*])((?:[^*\n]|\*(?!\*))*?[^\s*\\])\*\*/;
// Italics, *…*, which may hold bold, as in *Is the cat wet**?***; then italics that touch further asterisks, as in *谁？**什么？*.
const bold = String.raw`\*\*[^\s*](?:[^*\n]*?[^\s*])?\*\*`;
const emRule = new RegExp(String.raw`^\*(?![\s*])((?:[^*\n]|${bold})*?(?:[^\s*\\]|${bold}))\*(?!\*)`);
const emTouching = /^\*(?![\s*])([^*\n]*?[^\s*\\])\*/;

/** InlineLexer is the part of marked's lexer that cjkEmphasis uses: it lexes the text inside a run. */
export interface InlineLexer<T extends { type: string; raw: string }> {
  inlineTokens(src: string): T[];
}

/** EmphasisToken is the token cjkEmphasis produces, the same as marked's own em and strong tokens. */
export interface EmphasisToken<T extends { type: string; raw: string }> {
  type: "em" | "strong";
  raw: string;
  text: string;
  tokens: T[];
}

/** CjkEmphasisExtension is a marked inline extension; pass it in `extensions`. */
export interface CjkEmphasisExtension<T extends { type: string; raw: string }> {
  name: "cjkEmphasis";
  level: "inline";
  start(src: string): number | undefined;
  tokenizer(this: { lexer: InlineLexer<T> }, src: string, tokens: readonly T[]): EmphasisToken<T> | undefined;
}

/**
 * cjkEmphasis is a marked extension that reads `*…*` and `**…**` as emphasis and strong wherever
 * they stand when they hold or touch Chinese, Japanese or Korean text, such as "**第二步：列式。**由",
 * "*谁发出的动作？*在" or "注意*-er*：", `**…**` around punctuation alone, such as "noon**.**", and
 * bold inside italics, such as "*big**ger** than*". Other runs, runs across a line break, and runs
 * right after a `*` that CommonMark left as text are left to marked.
 */
export function cjkEmphasis<T extends { type: string; raw: string }>(): CjkEmphasisExtension<T> {
  return {
    name: "cjkEmphasis",
    level: "inline",
    start(src) {
      const i = src.indexOf("*");
      return i < 0 ? undefined : i;
    },
    tokenizer(src, tokens) {
      const last = tokens.at(-1);
      const before = last?.raw ?? "";
      if (last?.type === "text" && before.endsWith("*")) return undefined;
      const touches = (match: RegExpExecArray, text: string) =>
        cjk.test(text) || cjk.test(before.slice(-1)) || cjk.test(src.charAt(match[0].length));
      const lex = (type: "em" | "strong", raw: string, text: string): EmphasisToken<T> => ({
        type,
        raw,
        text,
        tokens: this.lexer.inlineTokens(text),
      });
      const strong = strongRule.exec(src);
      const strongText = strong?.[1];
      if (strong && strongText !== undefined && (touches(strong, strongText) || marksOnly.test(strongText)))
        return lex("strong", strong[0], strongText);
      if (src.startsWith("**")) return undefined;
      const em = emRule.exec(src);
      const emText = em?.[1];
      if (em && emText !== undefined && (touches(em, emText) || emText.includes("**"))) return lex("em", em[0], emText);
      const near = emTouching.exec(src);
      const nearText = near?.[1];
      if (near && nearText !== undefined && touches(near, nearText)) return lex("em", near[0], nearText);
      return undefined;
    },
  };
}

// A quoted text keeps its lines: a verse, a timetable, a notice, a letter's closing, or a title above its text. CommonMark
// joins the lines of a paragraph into one, so each line of a block quote that another line of its paragraph follows is
// ended with a hard break. Lists, tables and headings in a quote are blocks of their own and keep their lines already.
const quoteLine = /^ {0,3}>.*\S/u;
// A line of a quote that starts a block, or a row of a table, which a hard break would not join.
const quoteBlock = /^ {0,3}> ?\s*(?:[-*+]\s|\d+[.)]\s|\||#)/u;

/** quoteLineBreaks ends each line of a block quote that another line of it follows with a hard break, so that it keeps its lines. */
export function quoteLineBreaks(markdown: string): string {
  if (!markdown.includes(">")) return markdown;
  const lines = markdown.split("\n");
  return lines
    .map((line, i) => {
      const next = lines[i + 1];
      const joined = quoteLine.test(line) && next !== undefined && quoteLine.test(next) && !quoteBlock.test(next);
      return joined && !line.trimEnd().endsWith("|") ? `${line.trimEnd()}  ` : line;
    })
    .join("\n");
}

/** QuoteLinesExtension is a marked extension of hooks alone; pass it to `new Marked` or `marked.use`. */
export interface QuoteLinesExtension {
  hooks: { preprocess(markdown: string): string };
}

/** quoteLines is a marked extension that keeps the lines of a block quote, with quoteLineBreaks. */
export function quoteLines(): QuoteLinesExtension {
  return { hooks: { preprocess: quoteLineBreaks } };
}

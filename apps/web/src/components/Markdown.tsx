import katex from "katex";
import { Marked, type TokenizerAndRendererExtension } from "marked";
import markedKatex from "marked-katex-extension";
import { memo, useEffect, useRef } from "react";

// An inline formula of about this many TeX characters may not fit a phone's line:
// it may then wrap at its commas, and scrolls if it still is too wide.
const wideInlineTex = 40;

/**
 * breakableTex lets a long inline formula wrap after its top-level commas, which
 * KaTeX never does by itself, so that a list of edges or pairs reads on a phone.
 * Commas inside braces, parentheses, brackets, \left…\right and environments stay.
 */
export function breakableTex(tex: string): string {
  let depth = 0;
  return tex.replace(/\\[a-zA-Z]+|\\.|[{}()[\],]/g, (token) => {
    if (token === "\\left" || token === "\\begin" || "{([".includes(token)) depth++;
    else if (token === "\\right" || token === "\\end" || "})]".includes(token)) depth--;
    return token === "," && depth === 0 ? ",\\allowbreak " : token;
  });
}

// Han, kana and Hangul, CJK punctuation and the fullwidth forms.
const cjk = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303f\uff00-\uffef]/u;

// Bold, **…**, whose text holds no further **; its closing may touch more asterisks, as in **哇****哇** or **注意。***because*.
const strongRule = /^\*\*(?![\s*])((?:[^*]|\*(?!\*))*?[^\s*\\])\*\*/;
// Italics, *…*, which may hold bold, as in *Is the cat wet**?***; then italics that touch further asterisks, as in *谁？**什么？*.
const bold = String.raw`\*\*[^\s*](?:[^*]*?[^\s*])?\*\*`;
const emRule = new RegExp(String.raw`^\*(?![\s*])((?:[^*]|${bold})*?(?:[^\s*\\]|${bold}))\*(?!\*)`);
const emTouching = /^\*(?![\s*])([^*]*?[^\s*\\])\*/;
const punctuation = /^[\p{P}\p{S}]+$/u;

/**
 * cjkEmphasis closes bold and italics next to CJK text, as in `**第一步。**文字`, where
 * CommonMark's rule, written for languages with spaces, leaves the asterisks showing;
 * and bold that marks only a punctuation mark, as in `noon**.**`, or that sits in
 * italics, as in `*big**ger** than*`. The rest is left to the standard rule. The web
 * and the apps render with the same rule (apps/web/src/components/Markdown.tsx and
 * apps/nsh/lib/content.ts).
 */
export const cjkEmphasis: TokenizerAndRendererExtension = {
  name: "cjkEmphasis",
  level: "inline",
  start(src) {
    const at = src.indexOf("*");
    return at < 0 ? undefined : at;
  },
  tokenizer(src) {
    const touches = (match: RegExpExecArray, text: string) => cjk.test(text) || cjk.test(src.charAt(match[0].length));
    const strong = strongRule.exec(src);
    const strongText = strong?.[1];
    if (strong && strongText !== undefined && (touches(strong, strongText) || punctuation.test(strongText)))
      return { type: "strong", raw: strong[0], text: strongText, tokens: this.lexer.inlineTokens(strongText) };
    if (src.startsWith("**")) return undefined;
    const em = emRule.exec(src);
    const emText = em?.[1];
    if (em && emText !== undefined && (touches(em, emText) || emText.includes("**")))
      return { type: "em", raw: em[0], text: emText, tokens: this.lexer.inlineTokens(emText) };
    const near = emTouching.exec(src);
    const nearText = near?.[1];
    if (near && nearText !== undefined && touches(near, nearText))
      return { type: "em", raw: near[0], text: nearText, tokens: this.lexer.inlineTokens(nearText) };
    return undefined;
  },
};

// Content is Markdown with TeX between $…$ and $$…$$ (docs/content.md §2).
// nonStandard lets inline math touch CJK text and punctuation without spaces.
const marked = new Marked(markedKatex({ throwOnError: false, nonStandard: true }), {
  extensions: [
    cjkEmphasis,
    {
      name: "inlineKatex",
      level: "inline",
      renderer(token) {
        const tex = token.text as string;
        if (token.displayMode || tex.length < wideInlineTex) return false;
        const html = katex.renderToString(breakableTex(tex), { throwOnError: false });
        return `<span class="katex-wide">${html}</span>`;
      },
    },
  ],
});

/** renderMarkdown renders authored content; it is trusted, so HTML is not sanitized. */
export function renderMarkdown(source: string, inline = false): string {
  return (inline ? marked.parseInline(source) : marked.parse(source)) as string;
}

/** saying is the recording a play button of a text is playing, with its button, so that one plays at a time. */
let saying: { readonly audio: HTMLAudioElement; readonly button: Element } | undefined;

/** stopSaying stops the recording a play button is playing, if any. */
function stopSaying(): void {
  if (!saying) return;
  saying.audio.pause();
  saying.button.classList.remove("playing");
  saying = undefined;
}

/**
 * playSay plays the recording of a play button of a text (sayHtml of @ga/content), when a press lands on one: pressed
 * while it plays, it stops; another button stops it and plays its own.
 */
export function playSay(target: EventTarget | null): boolean {
  const button = target && "closest" in target ? (target as Element).closest("button.say[data-audio]") : null;
  if (!button) return false;
  const again = saying?.button === button;
  stopSaying();
  if (again) return true;
  const audio = new Audio(`/${button.getAttribute("data-audio")}.mp3`);
  const playing = { audio, button };
  saying = playing;
  button.classList.add("playing");
  const end = () => {
    if (saying === playing) stopSaying();
  };
  audio.onended = end;
  audio.play().catch(end);
  return true;
}

/** Markdown shows a content text (or a TeX answer, with tex) as rendered HTML; its play buttons play their recordings. */
export const Markdown = memo(function Markdown({
  source,
  inline = false,
  className,
}: {
  source: string;
  inline?: boolean;
  className?: string;
}) {
  const html = renderMarkdown(source, inline);
  const ref = useRef<HTMLElement | null>(null);
  const says = html.includes('class="say"');
  useEffect(() => {
    const node = ref.current;
    if (!node || !says) return;
    const press = (event: Event) => {
      if (playSay(event.target)) event.stopPropagation();
    };
    node.addEventListener("click", press);
    return () => {
      node.removeEventListener("click", press);
      if (saying && node.contains(saying.button)) stopSaying();
    };
  }, [says]);
  const attach = (node: HTMLElement | null) => {
    ref.current = node;
  };
  return inline ? (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: authored content rendered by marked and KaTeX
    <span ref={attach} className={className} dangerouslySetInnerHTML={{ __html: html }} />
  ) : (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: authored content rendered by marked and KaTeX
    <div ref={attach} className={`prose-ga ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: html }} />
  );
});

/**
 * Tex shows a LaTeX string, such as an answer, as inline math. It goes to
 * KaTeX directly, never through Markdown: a learner's response is not
 * trusted, and KaTeX escapes whatever it cannot typeset.
 */
export function Tex({ tex, className }: { tex: string; className?: string }) {
  const html = katex.renderToString(tex, { throwOnError: false, output: "html" });
  const classes = tex.length < wideInlineTex ? className : `katex-wide ${className ?? ""}`;
  // biome-ignore lint/security/noDangerouslySetInnerHtml: KaTeX output, which escapes its input
  return <span className={classes} dangerouslySetInnerHTML={{ __html: html }} />;
}

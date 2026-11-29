import type { Figure } from "@ga/proto/common/v1/figure_pb";
import katex from "katex";
import { Marked, type TokenizerAndRendererExtension } from "marked";
import markedKatex from "marked-katex-extension";

import { tx } from "./i18n.ts";
import { SITE_URL } from "./rpc.ts";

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

// Content is Markdown with TeX between $…$ and $$…$$ (docs/content.md §2), set up as on the web.
const marked = new Marked(markedKatex({ throwOnError: false, nonStandard: true }), {
  extensions: [cjkEmphasis],
});

/** isPlain tells whether a content text needs nothing but a native text view: no math and no Markdown. */
export function isPlain(source: string): boolean {
  return !/[$*_`\\#<>|~[\]{}]|^\s*(?:[-+]|\d+[.)])\s/m.test(source);
}

/** figureHtml is a figure as HTML; its SVG is authored content, which the compiler limits to drawing elements. */
export function figureHtml(figure: Figure, caption = false): string {
  const text = tx(figure.alt);
  const below = caption ? `<figcaption>${escapeHtml(text)}</figcaption>` : "";
  return `<figure role="img" aria-label="${escapeHtml(text)}"><div class="figure-ga">${figure.svg}</div>${below}</figure>`;
}

/**
 * contentHtml renders a content text, with its figures in the places its lines
 * "{{figure N}}" give them. Content is authored, so its HTML is not sanitized.
 */
export function contentHtml(source: string, figures: readonly Figure[] = [], inline = false): string {
  if (inline) return marked.parseInline(source) as string;
  return source
    .split(/\{\{figure (\d+)\}\}/)
    .map((part, i) => {
      if (i % 2 === 0) return marked.parse(part) as string;
      const figure = figures[Number(part)];
      return figure ? figureHtml(figure, true) : "";
    })
    .join("");
}

/** texHtml renders a LaTeX string that may come from a learner: KaTeX escapes what it cannot typeset. */
export function texHtml(tex: string): string {
  return katex.renderToString(tex, { throwOnError: false });
}

/** escapeHtml makes a text safe to place in HTML. */
export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

/** scriptValue writes a value into an inline script, where it cannot close the script tag. */
export function scriptValue(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/** Palette is the design tokens a web view needs. */
export interface Palette {
  readonly ink: string;
  readonly muted: string;
  readonly accent: string;
  readonly warn: string;
  readonly good: string;
  /** surface is the color of a raised panel, such as an opened gloss. */
  readonly surface?: string;
}

/**
 * pageHtml wraps content in a page for a web view, styled like the app. The page
 * reports where its body ends, since the web view takes the height of what it
 * shows; the body's own height leaves out a first child's margin. KaTeX
 * writes each formula twice, as HTML that needs its stylesheet and as MathML that
 * the stylesheet hides, so a page that cannot load the stylesheet keeps the MathML.
 */
export function pageHtml(body: string, palette: Palette, options: { fontSize?: number; script?: string; head?: string } = {}): string {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="${SITE_URL}/embed/katex.min.css" onerror="document.documentElement.className='no-katex'">
<style>
.no-katex .katex-html{display:none}
html,body{margin:0;padding:0;background:transparent;color:${palette.ink};font:${options.fontSize ?? 16}px/1.6 -apple-system,system-ui,Roboto,"Segoe UI","Noto Sans SC",sans-serif;overflow-wrap:anywhere}
p{margin:0}*+p,ul,ol{margin-top:.75em}ul,ol{margin-bottom:0;padding-left:1.25em}strong{font-weight:600}
blockquote{margin:.75em 0 0;padding-left:.75em;border-left:3px solid ${palette.muted}}blockquote:first-child{margin-top:0}
.katex-display{margin:.75em 0;overflow-x:auto;overflow-y:hidden}.katex{white-space:normal}
figure{margin:.75em 0 0}figcaption{margin-top:.5em;color:${palette.muted};font-size:.875em}
.figure-ga{display:flex;justify-content:center}.figure-ga svg{width:100%;max-width:28rem;height:auto;max-height:18rem;overflow:visible}
.figure-ga svg text{fill:currentColor;stroke:none;font-family:inherit}
rt{font-size:.6em;font-weight:400}.gloss{position:relative;border-bottom:1px dotted currentColor}.gloss:focus{outline:none}
.gloss:hover::after,.gloss:focus::after{content:attr(data-gloss);position:absolute;top:100%;left:0;z-index:10;width:max-content;max-width:16rem;margin-top:.25em;padding:.25em .5em;border:1px solid ${palette.muted};border-radius:6px;background:${palette.surface ?? "Canvas"};color:${palette.ink};font-size:.875em;font-weight:400;line-height:1.4;white-space:normal}
.whole-text{margin:.5em 0 1.25em;font-size:1.25em;line-height:2.1;letter-spacing:.05em}.whole-text p+p{margin-top:.25em}.whole-text.poem{text-align:center}
.whole-text.prose p:not(.whole-title,.whole-by){text-indent:2em}.whole-text .whole-title{text-align:center;font-weight:600}.whole-text .whole-by{text-align:center;margin-bottom:.5em;color:${palette.muted};font-size:.8em}
img.picture{border-radius:.75rem;background:${palette.surface}}img.picture.text{display:block;width:100%;max-width:32rem;aspect-ratio:3/2;margin:0 auto .75em}img.picture.word{display:inline-block;width:3.5em;height:3.5em;margin-left:.5em;border-radius:.5rem;vertical-align:middle}
button.say{display:inline-flex;align-items:center;justify-content:center;width:1.6em;height:1.6em;margin:0 .25em;padding:0;border:1px solid ${palette.muted};border-radius:999px;background:transparent;color:inherit;vertical-align:-.3em;font-size:.8em;line-height:1}button.say::before{content:"▶";font-size:.75em}button.say.playing{border-color:${palette.accent};color:${palette.accent}}button.say.playing::before{content:"■"}
.figure-ga .accent{color:${palette.accent}}.figure-ga .action{color:${palette.warn}}.figure-ga .result{color:${palette.good}}
</style>${options.head ?? ""}</head><body>${body}<script>
function post(m){if(window.nsh)window.nsh.postMessage(JSON.stringify(m))}
function report(){post({height:Math.ceil(document.body.getBoundingClientRect().bottom)})}
var saying;
function said(b){if(saying)saying.classList.remove("playing");saying=b;if(b)b.classList.add("playing")}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("button.say[data-audio]");if(!b)return;e.stopPropagation();e.preventDefault();var again=saying===b;said(again?undefined:b);post({say:again?"":b.getAttribute("data-audio")})});
window.saidEnd=function(a){if(saying&&saying.getAttribute("data-audio")===a)said(undefined)};
addEventListener("load",report);
if(window.ResizeObserver)new ResizeObserver(report).observe(document.body);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(report);
${options.script ?? ""}
</script></body></html>`;
}

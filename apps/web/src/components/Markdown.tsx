import { cjkEmphasis, quoteLines } from "@ga/design";
import katex from "katex";
import { Marked, type Token } from "marked";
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

// Content is Markdown with TeX between $…$ and $$…$$ (docs/content.md §2).
// nonStandard lets inline math touch CJK text and punctuation without spaces, and
// cjkEmphasis reads *emphasis* and **strong** in Chinese, or around a lone mark, wherever they stand; quoteLines keeps
// the lines of a quoted verse, timetable or notice.
const marked = new Marked(markedKatex({ throwOnError: false, nonStandard: true }), quoteLines(), {
  extensions: [
    cjkEmphasis<Token>(),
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

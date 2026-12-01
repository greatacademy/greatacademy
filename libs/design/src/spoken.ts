// What the device says when it reads a text aloud (docs/content.md §2): the paragraphs of its Markdown in order, as a
// reader would say them, without the marks of Markdown, the tags of play buttons and ruby, or what ruby writes over
// a character. A gap, ___, is said as "blank" in English and 空格 in Chinese, so that a child hears where it is.

/** BLANK is what a gap is said as, by the language the text is written in. */
const BLANK: Readonly<Record<string, string>> = { en: "blank", zh: "空格" };

/** spokenParagraphs are the paragraphs of a text of Markdown as the device says them, in order, none of them empty. */
export function spokenParagraphs(markdown: string, lang: string): readonly string[] {
  const blank = BLANK[lang.slice(0, 2)] ?? BLANK.en!;
  return markdown
    .replace(/<rt>[^<]*<\/rt>|<rp>[^<]*<\/rp>/gu, "")
    .replace(/<button[^>]*><\/button>/gu, "")
    .replace(/<[^>]+>/gu, "")
    .split(/\n\s*\n/u)
    .map((p) =>
      p
        .split("\n")
        .map((line) =>
          line
            .replace(/^\s*(?:>\s*)+/u, "")
            .replace(/^\s*(?:[-*+]|\d+[.)])\s+/u, "")
            .replace(/^#+\s+/u, ""),
        )
        .filter((line) => !/^\s*\|?\s*:?-{3,}/u.test(line))
        .join(" ")
        .replace(/!\[([^\]]*)\]\([^)]*\)/gu, "$1")
        .replace(/\[([^\]]*)\]\([^)]*\)/gu, "$1")
        .replace(/_{3,}|＿+/gu, ` ${blank} `)
        .replace(/[*`~]/gu, "")
        .replace(/\|/gu, " ")
        .replace(/(^|\s)_+|_+(?=\s|$|[.,;:!?])/gu, "$1")
        .replace(/\s+/gu, " ")
        .trim(),
    )
    .filter((p) => /[\p{L}\p{N}]/u.test(p));
}

// Pinyin over the characters a learner has not been taught, and glosses a learner may open, written into a content text
// as HTML that Markdown passes through (Chinese Curriculum §8.3). Only the text between Markdown's own markup is touched:
// math, code, HTML tags and their contents' markup, link targets and figure lines stay as they are.

const HAN = /\p{Script=Han}/u;
const HAN_RUN = /\p{Script=Han}+/gu;

// Math, inline code, a ruby already written, any other HTML tag, a link's target and a figure line.
const KEPT = /(\$\$[\s\S]*?\$\$|\$[^$\n]*\$|`[^`\n]*`|<ruby>[\s\S]*?<\/ruby>|<[^>\n]*>|\]\([^)\n]*\)|\{\{figure \d+\}\})/u;

/** eachText rewrites the plain text of a Markdown string, leaving its markup, math and HTML as they are. */
function eachText(markdown: string, rewrite: (text: string) => string): string {
  return markdown
    .split(KEPT)
    .map((part, i) => (i % 2 === 1 ? part : rewrite(part)))
    .join("");
}

/** escapeAttribute makes a text safe inside a double-quoted HTML attribute. */
export function escapeAttribute(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

/** ruby writes characters with their pinyin above them, one syllable each. */
export const ruby = (chars: string, syllables: readonly string[]): string =>
  `<ruby>${[...chars].map((c, i) => `${c}<rt>${syllables[i] ?? ""}</rt>`).join("")}</ruby>`;

/**
 * withPinyin writes the pinyin over each character of a Markdown text that `known` does not accept, with the reading
 * `read` gives each character of the run of characters it stands in, so that a character that reads differently in a
 * word gets the word's reading. A character `read` gives no reading keeps no pinyin; `unread` collects it.
 */
export function withPinyin(
  markdown: string,
  known: (char: string) => boolean,
  read: (run: string) => readonly (string | undefined)[],
  unread?: Set<string>,
): string {
  return eachText(markdown, (text) =>
    text.replace(HAN_RUN, (run) => {
      const chars = [...run];
      if (chars.every(known)) return run;
      const readings = read(run);
      let out = "";
      let i = 0;
      while (i < chars.length) {
        const c = chars[i]!;
        const reading = readings[i];
        if (known(c)) {
          out += c;
          i++;
          continue;
        }
        if (reading === undefined) {
          unread?.add(c);
          out += c;
          i++;
          continue;
        }
        // Untaught characters side by side share one ruby.
        let j = i;
        while (j < chars.length && !known(chars[j]!) && readings[j] !== undefined) j++;
        out += ruby(chars.slice(i, j).join(""), readings.slice(i, j) as string[]);
        i = j;
      }
      return out;
    }),
  );
}

/** Glossed is a word of a text and what opening it shows, or a stretch of text with none. */
export interface Glossed {
  readonly text: string;
  readonly gloss?: string;
}

/**
 * withGlosses marks each word of a Markdown text's runs of characters that `split` glosses, so that a learner may open
 * the word and see its pinyin and meaning: a span the renderers show as a word with a dotted line under it, its gloss
 * when it is tapped, focused or pointed at.
 */
export function withGlosses(markdown: string, split: (run: string) => readonly Glossed[]): string {
  return eachText(markdown, (text) =>
    text.replace(HAN_RUN, (run) =>
      split(run)
        .map((w) => (w.gloss ? `<span class="gloss" tabindex="0" data-gloss="${escapeAttribute(w.gloss)}">${w.text}</span>` : w.text))
        .join(""),
    ),
  );
}

/**
 * longestWords splits a run of characters into the longest words `has` accepts, of at most `most` characters, a
 * character alone where none matches.
 */
export function longestWords(run: string, has: (word: string) => boolean, most: number): readonly string[] {
  const chars = [...run];
  const out: string[] = [];
  let i = 0;
  while (i < chars.length) {
    let n = Math.min(most, chars.length - i);
    while (n > 1 && !has(chars.slice(i, i + n).join(""))) n--;
    out.push(chars.slice(i, i + n).join(""));
    i += n;
  }
  return out;
}

/** plainOf removes the pinyin and glosses withPinyin and withGlosses write, leaving the text as it was. */
export function plainOf(markdown: string): string {
  return markdown
    .replace(/<rt>[^<]*<\/rt>/gu, "")
    .replace(/<\/?ruby>/gu, "")
    .replace(/<span class="gloss"[^>]*>((?:(?!<\/span>)[\s\S])*)<\/span>/gu, "$1");
}

/** hanOf are the characters of a text outside the pinyin written over it. */
export const hanOf = (markdown: string): readonly string[] => [...plainOf(markdown)].filter((c) => HAN.test(c));

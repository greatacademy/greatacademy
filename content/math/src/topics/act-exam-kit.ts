import type { Figure, Problem, Rng, Text } from "@ga/content";
import { t } from "@ga/content";

import { mc, mcExact, type Option, type Worked, words } from "../exam.ts";

// The short forms of ACT Math Prep questions, from English and Chinese strings, with a solution worked in steps.

/** ask builds a four-option question from English and Chinese strings and a worked solution; see mc in exam.ts. */
export function ask(
  rng: Rng,
  en: string,
  zh: string,
  correct: Option,
  wrong: readonly Option[],
  solution: Worked,
  figure?: Figure,
): Problem {
  return mc(rng, t(en, zh), correct, wrong, solution, figure);
}

/** askExact is ask for a question whose distractors must stay exactly as given; see mcExact in exam.ts. */
export function askExact(
  rng: Rng,
  en: string,
  zh: string,
  correct: Option,
  wrong: readonly Option[],
  solution: Worked,
  figure?: Figure,
): Problem {
  return mcExact(rng, t(en, zh), correct, wrong, solution, figure);
}

/**
 * opt writes an option whose LaTeX joins values with words, such as "\\text{ and }", with the words in Chinese for the Chinese text.
 * The English is the same string mc would show, so an option written with opt keeps its place and its explanation.
 */
export function opt(latex: string): Text {
  const only = /^(.*) \\text\{ only\}$/.exec(latex);
  const zh = only
    ? `\\text{仅 }${only[1]}`
    : latex
        .replaceAll("\\text{ and }", "\\text{ 和 }")
        .replaceAll("\\text{ or }", "\\text{ 或 }")
        .replaceAll("\\text{ to }", "\\text{ 到 }");
  return t(`$${latex}$`, `$${zh}$`);
}

/** askText is ask for options written as texts, such as those from opt; for options that are not numbers it lists them in the same order as ask. */
export function askText(
  rng: Rng,
  en: string,
  zh: string,
  correct: Text,
  wrong: readonly Text[],
  solution: Worked,
  figure?: Figure,
): Problem {
  return words(rng, t(en, zh), correct, wrong, solution, figure);
}

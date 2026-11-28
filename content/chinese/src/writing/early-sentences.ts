// The sentence building of native grades 1 and 2 (docs/chinese-curriculum.md §8.1): putting the words of a sentence in
// order, the first writing a child does, checked by rules. Each grade has four topics, after the sixteenth, thirty-third
// and fiftieth recognition batches and its last, and each uses only the characters taught by then. The heritage bridges
// take them with the batches they follow.

import { t } from "@ga/content";

import { recognitionByGrade, recognitionId } from "../characters/index.ts";
import type { GradeTopic } from "../grammar/index.ts";
import { type LevelSentences, sentenceTopic } from "../level-1/sentences.ts";
import { earlySentenceData } from "./early-sentence-data.ts";

const NUMBERS = ["", "一", "二"];

/** earlySentenceId is the id of the nth sentence-building topic of grade 1 or 2, counting from 1. */
export const earlySentenceId = (grade: number, n: number): string => `sentences-${grade}-${String(n).padStart(2, "0")}`;

/** EarlySentences are a grade's sentence topics as written in their data: unit is the recognition batch each follows. */
export interface EarlySentences {
  readonly grade: number;
  readonly topics: readonly LevelSentences[];
}

/** taughtBy are the characters of grades 1 and 2 taught by the end of a grade's nth batch. */
function taughtBy(grade: number, batch: number): ReadonlySet<string> {
  const taught = new Set<string>();
  for (const g of recognitionByGrade.filter((x) => x.grade <= grade)) {
    const batches = g.grade < grade ? g.batches : g.batches.slice(0, batch);
    if (g.grade === grade && batches.length < batch) throw new Error(`grade ${grade} has no batch ${batch}`);
    for (const b of batches) for (const e of b.entries) taught.add(e.char);
  }
  return taught;
}

/**
 * CHILD_EXPLANATIONS teach a child the order of a sentence in the questions a sentence answers, who, when, where, does
 * what, and what, with no grammar terms, in the words of the first sentences a child reads.
 */
const CHILD_EXPLANATIONS = {
  short: t(
    [
      "A sentence answers questions in order: first **who**, then **when** and **where**, then **does what**, last **what**.",
      "",
      "- 我 / 去 / 上学。 — *I / go / to school.*",
      "- 小鸟 / 在树上 / 唱歌。 — *The little bird / in the tree / sings.*",
      "",
      "When it is may also open the sentence: 今天我去上学. Where it is, with 在, always comes before what is done.",
      "",
      "> **Watch out.** Read it aloud once it is in order: if it sounds odd, a part is in the wrong place. Say 小鸟在树上唱歌, not 小鸟唱歌在树上.",
    ].join("\n"),
    [
      "一句话，要按顺序说清楚：先说**谁**，再说**什么时候**、**在哪里**，然后说**做什么**，最后说**什么**。",
      "",
      "- 我 / 去 / 上学。",
      "- 小鸟 / 在树上 / 唱歌。",
      "",
      "说时候的词也可以放在最前面：“今天我去上学。”说在哪里的“在……”，要放在做什么的前面。",
      "",
      "> **注意。** 排好以后从头读一遍：读着别扭，就是哪一块放错了。说“小鸟在树上唱歌”，不说“小鸟唱歌在树上”。",
    ].join("\n"),
  ),
  long: t(
    [
      "A longer sentence adds more in the same order: who, when, where or with whom, does what, and what.",
      "",
      "**who — when — where, with whom — does what — what**",
      "",
      "- 我 / 星期天 / 和妈妈 / 在公园里 / 看 / 花。",
      "",
      "Words that tell what something is like come before it with 的: 红红的花. When two orders are both right, either is accepted.",
      "",
      "> **Watch out.** When, where and with whom all come before what is done; only what is done to follows it. Say 我和妈妈在公园里看花, not 我看花和妈妈在公园里.",
    ].join("\n"),
    [
      "长一点的句子，也是按这个顺序一块一块接起来：",
      "",
      "**谁 — 什么时候 — 在哪里、和谁 — 做什么 — 什么**",
      "",
      "- 我 / 星期天 / 和妈妈 / 在公园里 / 看 / 花。",
      "",
      "说东西是什么样子的词，带着“的”放在它前面：“红红的花”。两种顺序都对的时候，哪一种都算对。",
      "",
      "> **注意。** 什么时候、在哪里、和谁，都放在做什么的前面；做什么的后面只接做的是什么。说“我和妈妈在公园里看花”，不说“我看花和妈妈在公园里”。",
    ].join("\n"),
  ),
};

/** earlySentenceTopics are the sentence-building topics of grades 1 and 2. */
export const earlySentenceTopics: readonly GradeTopic[] = earlySentenceData.flatMap(({ grade, topics }) =>
  topics.map((sentences, k) => {
    const from = k === 0 ? 1 : (topics[k - 1]?.unit ?? 0) + 1;
    const theme = t(
      `Grade ${grade} Characters, Sets ${from} to ${sentences.unit}`,
      `${NUMBERS[grade]}年级识字第${from}至${sentences.unit}组`,
    );
    return {
      grade,
      topic: sentenceTopic({
        level: grade,
        n: k + 1,
        sentences,
        themes: [theme],
        taught: taughtBy(grade, sentences.unit),
        after: recognitionId(grade, sentences.unit),
        id: earlySentenceId(grade, k + 1),
        explanations: CHILD_EXPLANATIONS,
        ...(k > 0 ? { previous: earlySentenceId(grade, k) } : grade === 2 ? { previous: earlySentenceId(1, 4) } : {}),
        summary: t(
          `Putting the words of sentences in order, with the characters taught by set ${sentences.unit} of grade ${grade}.`,
          `用${NUMBERS[grade]}年级第${sentences.unit}组以前学过的字，把词语排成句子。`,
        ),
      }),
    };
  }),
);

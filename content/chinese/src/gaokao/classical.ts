// The words of classical Chinese the Gaokao asks (docs/chinese-curriculum.md §8.5): the meaning or usage of a character in
// a sentence the learner has not met, among four options, the three wrong ones its other meanings or a modern word it
// resembles. The sentences are of the course's own choosing (classical-data.ts).

import { same, type Text, t } from "@ga/content";
import type { Ask } from "../hsk/exam.ts";
import { gaokaoClassicalData } from "./classical-data.ts";

/** MIN_ITEMS is the fewest sentences each knowledge point needs. */
const MIN_ITEMS = 20;

/** BRACKETED is a sentence with the character asked about in brackets after it. */
const BRACKETED = /^(.*)（(.{1,2})）$/u;

/** parseGaokaoClassical reads the items of a knowledge point, failing on a character its sentence does not hold or on repeated options. */
export function parseGaokaoClassical(data: string): readonly Ask[] {
  const items = data
    .trim()
    .split("\n")
    .map((line): Ask => {
      const f = line.split(" | ").map((x) => x.trim());
      if (f.length !== 6) throw new Error(`gaokao classical: ${f[0]} has ${f.length} fields, not 6`);
      const [shown, right, others, zh, en, rightEn] = f as [string, string, string, string, string, string];
      const m = BRACKETED.exec(shown);
      if (!m || !m[1]!.includes(m[2]!)) throw new Error(`gaokao classical: ${shown} does not hold the character in brackets`);
      const word = m[2]!;
      const wrong = others.split("／");
      if (wrong.length !== 3 || new Set([right, ...wrong]).size !== 4) throw new Error(`gaokao classical: the options of ${shown}`);
      const solution: Text = t(
        `**Step 1: put the whole sentence into modern speech.** It says: ${en}\n\n**Step 2: fix the character by its place.** Here ${word} means ${rightEn}: ${right}.\n\n**Check.** Put each other option back into the sentence: none of them lets it say this.`,
        `**第一步：把整句译成现代汉语。**句意是：${zh}\n\n**第二步：按字在句中的位置定义。**这里的“${word}”是${right}。\n\n**检验。** 把其他选项一一代回句子，都讲不出这个意思。`,
      );
      const reasons = wrong.map((w) =>
        t(
          `${w} does not fit: put back, the sentence no longer makes sense, since here ${word} means ${rightEn}.`,
          `“${w}”代回句子讲不通：这里的“${word}”是${right}。`,
        ),
      );
      return { shown: same(shown), right: same(right), wrong: wrong.map(same), solution, reasons };
    });
  if (items.length < MIN_ITEMS) throw new Error(`gaokao classical: ${items.length}, at least ${MIN_ITEMS} needed`);
  if (new Set(items.map((i) => i.shown.en)).size !== items.length) throw new Error("gaokao classical: a sentence twice");
  return items;
}

/** juniorClassical are the sentences of fables and anecdotes, at the level of the texts before senior school. */
export const juniorClassical = parseGaokaoClassical(gaokaoClassicalData.junior);

/** seniorClassical are the sentences of the histories, at the level of the paper's passage. */
export const seniorClassical = parseGaokaoClassical(gaokaoClassicalData.senior);

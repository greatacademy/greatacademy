import type { KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { same, t } from "@ga/content";
import { Q } from "@ga/subject-math";

import { numberProblem, steps, why } from "../problems.ts";
import { type Reason, reasoned } from "../wrong-reasons.ts";
import { pickChoice } from "./grade-4-fractions.ts";

// ACT Math Fundamentals, reasoning with data and quantities: completed two-way tables, tracked data changes, sample
// spaces, Venn counts, stated probability relationships, ratios and rates, chosen models, multi-leg travel, multi-stage
// percentages, and quantities measured after a unit conversion.

/** topic builds a TopicDef with the common fields filled in. */
function topic(
  id: string,
  title: Text,
  summary: Text,
  prerequisites: string[],
  standards: string[],
  knowledgePoints: KnowledgePointDef[],
): TopicDef {
  return {
    id,
    title,
    summary,
    prerequisites,
    encompasses: [],
    xp: 10,
    standards: standards.map((s) => `CCSS.${s}`),
    knowledgePoints,
  };
}

/** kp builds a KnowledgePointDef. */
function kp(id: string, title: Text, explanation: Text, generate: (rng: Rng) => Problem): KnowledgePointDef {
  return { id, title, explanation, generate };
}

/** fr writes a reduced fraction in LaTeX. */
const fr = (n: number, d: number) => Q.of(n, d).toLatex();

/** money writes an amount of cents as dollars with two decimals. */
const money = (cents: number) => `\\$${(cents / 100).toFixed(2)}`;

/** Mistake is a wrong value with what to say about it. */
type Mistake = ReturnType<typeof why>;

/** key writes a mistake's value so that equal values, whole or fractional, compare equal. */
const key = (m: Mistake) => (typeof m.value === "number" ? Q.of(m.value, 1) : m.value).toLatex();

/** firsts keeps the first mistake of each value. */
const firsts = (m: Mistake, i: number, all: readonly Mistake[]): boolean => all.findIndex((n) => key(n) === key(m)) === i;

// ---------------------------------------------------------------------------
// Two-way tables

/** Survey names the two variables of a two-way table. */
interface Survey {
  readonly who: Text;
  readonly rows: readonly [Text, Text];
  readonly cols: readonly [Text, Text];
}

const surveys: readonly Survey[] = [
  {
    who: t("students", "学生"),
    rows: [t("Grade 10", "十年级"), t("Grade 11", "十一年级")],
    cols: [t("Bus", "乘校车"), t("Car", "乘汽车")],
  },
  {
    who: t("club members", "俱乐部成员"),
    rows: [t("Adults", "成人"), t("Teens", "青少年")],
    cols: [t("Swim", "游泳"), t("Tennis", "网球")],
  },
  { who: t("customers", "顾客"), rows: [t("Weekday", "工作日"), t("Weekend", "周末")], cols: [t("Tea", "茶"), t("Coffee", "咖啡")] },
  { who: t("voters", "选民"), rows: [t("Urban", "城市"), t("Rural", "乡村")], cols: [t("Yes", "赞成"), t("No", "反对")] },
];

/** twoWay writes a completed two-way table with totals, in one language. */
function twoWay(s: Survey, lang: "en" | "zh-CN", cells: readonly [number, number, number, number]): string {
  const [a, b, c, d] = cells;
  const total = lang === "en" ? "Total" : "合计";
  const label = (x: Text) => `\\text{${x[lang]}}`;
  return `$$\\begin{array}{c|cc|c} & ${label(s.cols[0])} & ${label(s.cols[1])} & \\text{${total}} \\\\ \\hline ${label(s.rows[0])} & ${a} & ${b} & ${a + b} \\\\ ${label(s.rows[1])} & ${c} & ${d} & ${c + d} \\\\ \\hline \\text{${total}} & ${a + c} & ${b + d} & ${a + b + c + d} \\end{array}$$`;
}

/** interpretingCompletedTwoWayTables turns the entries of a completed table into fractions and percents. */
export const interpretingCompletedTwoWayTables: TopicDef = {
  ...topic(
    "interpreting-completed-two-way-tables",
    t("Interpreting Completed Two-Way Tables", "解读完整的双向表"),
    t(
      "Read a completed two-way table by choosing the right whole for a fraction: the grand total, a row total or a column total.",
      "解读完整的双向表：为分数选对整体，即总计、行合计或列合计。",
    ),
    ["two-way-frequency-tables"],
    ["8.SP.A.4", "HSS.ID.B.5"],
    [
      kp(
        "a-fraction-of-everyone",
        t("A fraction of everyone", "占全体的分数"),
        t(
          'A question about the fraction of all those surveyed uses the bottom-right grand total as the whole. The part may be a single cell, when both conditions hold at once, or a row or column total, when only one condition is named. Read the question for how many conditions it states before picking the entry.\n\n> **Watch out.** "Of all those surveyed" uses the grand total: with $30$ in a cell, $50$ in its row and $120$ in all, the fraction of everyone in that cell is $\\frac{30}{120}$, not $\\frac{30}{50}$.',
          "问占全部被调查者的几分之几时，整体是右下角的总计。部分可以是一个单元格（两个条件同时成立时），也可以是一个行合计或列合计（只提到一个条件时）。选数之前，先看题目给出了几个条件。\n\n> **注意。** “占全部被调查者”用的是总计：某单元格为 $30$，它所在的行合计为 $50$，总计为 $120$，则这一格占全体的 $\\frac{30}{120}$，不是 $\\frac{30}{50}$。",
        ),
        (rng) => {
          const s = rng.pick(surveys);
          const cells = [rng.int(8, 40), rng.int(8, 40), rng.int(8, 40), rng.int(8, 40)] as const;
          const [a, b, c, d] = cells;
          const total = a + b + c + d;
          const both = rng.bool();
          const r = rng.int(0, 1);
          const col = rng.int(0, 1);
          const cell = cells[r * 2 + col] as number;
          const rowTotal = r === 0 ? a + b : c + d;
          const colTotal = col === 0 ? a + c : b + d;
          const part = both ? cell : colTotal;
          return numberProblem({
            prompt: both
              ? t(
                  `The table shows ${s.who.en} grouped two ways.${twoWay(s, "en", cells)}What fraction of all these ${s.who.en} are in both the group "${s.rows[r]?.en}" and the group "${s.cols[col]?.en}"?`,
                  `表格按两种方式对${s.who["zh-CN"]}分组。${twoWay(s, "zh-CN", cells)}在所有这些${s.who["zh-CN"]}中，同时属于“${s.rows[r]?.["zh-CN"]}”和“${s.cols[col]?.["zh-CN"]}”的占几分之几？`,
                )
              : t(
                  `The table shows ${s.who.en} grouped two ways.${twoWay(s, "en", cells)}What fraction of all these ${s.who.en} are in the group "${s.cols[col]?.en}"?`,
                  `表格按两种方式对${s.who["zh-CN"]}分组。${twoWay(s, "zh-CN", cells)}在所有这些${s.who["zh-CN"]}中，属于“${s.cols[col]?.["zh-CN"]}”的占几分之几？`,
                ),
            answer: Q.of(part, total),
            mistakes: [
              why(
                Q.of(cell, rowTotal),
                `This divides by the row total $${rowTotal}$; the question is about all of them, so divide by $${total}$.`,
                `这里除以了行合计 $${rowTotal}$；问的是全体，应除以 $${total}$。`,
              ),
              both
                ? why(
                    Q.of(cell, colTotal),
                    `This divides by the column total $${colTotal}$; the question is about all of them, so divide by $${total}$.`,
                    `这里除以了列合计 $${colTotal}$；问的是全体，应除以 $${total}$。`,
                  )
                : why(
                    Q.of(cell, colTotal),
                    `This is the share of the column that is also in one row; the question names only the column.`,
                    `这是这一列中又属于某一行的份额；题目只提到了这一列。`,
                  ),
              both
                ? why(
                    Q.of(rowTotal, total),
                    `This is the share in the row "${s.rows[r]?.en}" alone; the question also names the column "${s.cols[col]?.en}".`,
                    `这只是“${s.rows[r]?.["zh-CN"]}”这一行的份额；题目还提到了“${s.cols[col]?.["zh-CN"]}”这一列。`,
                  )
                : why(
                    Q.of(rowTotal, total),
                    `This uses a row total; the group "${s.cols[col]?.en}" is a column.`,
                    `这里用的是行合计；“${s.cols[col]?.["zh-CN"]}”这一组是一列。`,
                  ),
              why(
                Q.of(part, total - part),
                `This compares the part with the rest; the whole is the grand total $${total}$.`,
                `这是部分与其余部分之比；整体应是总计 $${total}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the whole.** The question is about all of them, so the whole is the grand total, $${total}$.\n\n**Step 2: the part.** The part is the entry for ${both ? "both groups" : "that column"}, $${part}$, which gives $${fr(part, total)}$.\n\n**Check.** The grand total is $${a} + ${b} + ${c} + ${d} = ${total}$.`,
              `**第一步：整体。** 问的是全体，所以整体是总计 $${total}$。\n\n**第二步：部分。** 部分是${both ? "同时属于两组" : "这一列"}的数 $${part}$，所以结果是 $${fr(part, total)}$。\n\n**检验。** 总计是 $${a} + ${b} + ${c} + ${d} = ${total}$。`,
            ),
          });
        },
      ),
      kp(
        "a-fraction-within-a-group",
        t("A fraction within a group", "组内的分数"),
        t(
          'Words like "of those in Grade 10" narrow the whole to one row or column, so the denominator is that row or column total and not the grand total. The numerator is the cell inside that group that also meets the other condition. Swapping the two conditions gives a different question with a different denominator.\n\n> **Watch out.** "Of the Grade 10 students, what fraction ride the bus" divides by the Grade 10 total, while "of the bus riders, what fraction are in Grade 10" divides by the bus total: the same cell over two different wholes.',
          "“在十年级学生中”这样的词把整体缩小到一行或一列，所以分母是这一行或一列的合计，而不是总计。分子是该组中同时满足另一条件的单元格。交换两个条件就成了另一个问题，分母也不同。\n\n> **注意。** “在十年级学生中，乘校车的占几分之几”除以十年级的合计；“在乘校车的学生中，十年级的占几分之几”除以乘校车的合计：同一个单元格，整体却不同。",
        ),
        (rng) => {
          const s = rng.pick(surveys);
          const cells = [rng.int(8, 40), rng.int(8, 40), rng.int(8, 40), rng.int(8, 40)] as const;
          const [a, b, c, d] = cells;
          const total = a + b + c + d;
          const r = rng.int(0, 1);
          const col = rng.int(0, 1);
          const cell = cells[r * 2 + col] as number;
          const rowTotal = r === 0 ? a + b : c + d;
          const colTotal = col === 0 ? a + c : b + d;
          const byRow = rng.bool();
          const whole = byRow ? rowTotal : colTotal;
          const inGroup = byRow ? s.rows[r] : s.cols[col];
          const other = byRow ? s.cols[col] : s.rows[r];
          return numberProblem({
            prompt: t(
              `The table shows ${s.who.en} grouped two ways.${twoWay(s, "en", cells)}Of the ${s.who.en} in the group "${inGroup?.en}", what fraction are in the group "${other?.en}"?`,
              `表格按两种方式对${s.who["zh-CN"]}分组。${twoWay(s, "zh-CN", cells)}在属于“${inGroup?.["zh-CN"]}”的${s.who["zh-CN"]}中，属于“${other?.["zh-CN"]}”的占几分之几？`,
            ),
            answer: Q.of(cell, whole),
            mistakes: [
              why(
                Q.of(cell, total),
                `This divides by the grand total; the group "${inGroup?.en}" is the whole, with total $${whole}$.`,
                `这里除以了总计；整体是“${inGroup?.["zh-CN"]}”这一组，合计 $${whole}$。`,
              ),
              why(
                Q.of(cell, byRow ? colTotal : rowTotal),
                `This divides by the total of the group "${other?.en}"; the whole is the group "${inGroup?.en}".`,
                `这里除以了“${other?.["zh-CN"]}”这一组的合计；整体是“${inGroup?.["zh-CN"]}”这一组。`,
              ),
              why(
                Q.of(whole, total),
                `This is the share of everyone who is in the group "${inGroup?.en}", not a share within it.`,
                `这是“${inGroup?.["zh-CN"]}”这一组占全体的份额，不是组内的份额。`,
              ),
              why(
                Q.of(cell, whole - cell),
                `This compares the cell with the rest of the group; the denominator is the whole group, $${whole}$.`,
                `这是该单元格与组内其余部分之比；分母应是整组 $${whole}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the whole.** The words "of the ${s.who.en} in the group" make that group the whole, so the denominator is its total, $${whole}$.\n\n**Step 2: the part.** The cell in both groups is $${cell}$, which gives $${fr(cell, whole)}$.\n\n**Check.** The group "${inGroup?.en}" splits into $${cell}$ and $${whole - cell}$, which add to $${whole}$.`,
              `**第一步：整体。** “在属于……的${s.who["zh-CN"]}中”使这一组成为整体，所以分母是它的合计 $${whole}$。\n\n**第二步：部分。** 同时属于两组的单元格是 $${cell}$，所以结果是 $${fr(cell, whole)}$。\n\n**检验。** “${inGroup?.["zh-CN"]}”这一组分成 $${cell}$ 和 $${whole - cell}$，合起来是 $${whole}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "In a survey of $100$ students, $60$ are in Grade 10, and $24$ of those ride the bus. Of all the students, $\\frac{24}{100} = \\frac{6}{25}$ are Grade 10 bus riders; of the Grade 10 students, $\\frac{24}{60} = \\frac{2}{5}$ ride the bus.\n\nCheck: the same cell, $24$, sits over two different wholes, $100$ and $60$, so the two fractions differ, and $\\frac{2}{5}$ is larger because its whole is smaller.\n\nIn this lesson we read a completed two-way table by choosing the right whole for a fraction: the grand total, a row total or a column total.",
    "调查了 $100$ 名学生，其中 $60$ 名是十年级，他们中有 $24$ 名乘校车。在全体学生中，十年级乘校车的占 $\\frac{24}{100} = \\frac{6}{25}$；在十年级学生中，乘校车的占 $\\frac{24}{60} = \\frac{2}{5}$。\n\n检验：同一个单元格 $24$ 分别除以两个不同的整体 $100$ 和 $60$，所以两个分数不同；$\\frac{2}{5}$ 较大，因为它的整体较小。\n\n本课我们解读完整的双向表：为分数选对整体，即总计、行合计或列合计。",
  ),
};

// ---------------------------------------------------------------------------
// Data changes

/** trackingADataChange follows the mean through additions and corrections. */
export const trackingADataChange: TopicDef = {
  ...topic(
    "tracking-a-data-change",
    t("Tracking a Data Change", "跟踪数据的变化"),
    t(
      "Track the sum of a data set through added, removed or corrected values to find a new mean, or the value that produced a given new mean.",
      "通过添加、删除或更正数值来跟踪数据的总和，求新的平均数，或求产生给定新平均数的数值。",
    ),
    ["effects-of-data-change-on-the-mean"],
    ["6.SP.B.5"],
    [
      kp(
        "the-new-mean-after-a-change",
        t("The new mean after a change", "变化后的新平均数"),
        t(
          "The sum of a data set is its mean times its count, and it is the sum that changes in a simple way. Adding a value adds to the sum and to the count. Correcting a value changes the sum by the difference and leaves the count alone. So find the old sum, apply the change, and divide by the new count.\n\n> **Watch out.** Adding a score of $90$ to $4$ scores with mean $80$ gives $\\frac{320 + 90}{5} = 82$, not $\\frac{80 + 90}{2} = 85$: the old mean stands for four scores, not one.",
          "数据的总和等于平均数乘个数，而变化时总和的变化很简单。添加一个数，总和和个数都增加。更正一个数，总和变化两者之差，个数不变。所以先求原来的总和，进行变化，再除以新的个数。\n\n> **注意。** 平均数为 $80$ 的 $4$ 个分数再加一个 $90$，新平均数是 $\\frac{320 + 90}{5} = 82$，不是 $\\frac{80 + 90}{2} = 85$：原来的平均数代表四个分数，而不是一个。",
        ),
        (rng) => {
          const n = rng.int(4, 12);
          const mean = rng.int(50, 90);
          const sum = n * mean;
          if (rng.bool()) {
            const d = rng.pick([-3, -2, -1, 1, 2, 3, 4]);
            const newMean = mean + d;
            const added = newMean * (n + 1) - sum;
            return numberProblem({
              prompt: t(
                `The mean of $${n}$ test scores is $${mean}$. One more score of $${added}$ is added. What is the new mean?`,
                `$${n}$ 个考试分数的平均数是 $${mean}$。再加入一个分数 $${added}$。新的平均数是多少？`,
              ),
              answer: newMean,
              mistakes: [
                why(
                  Q.of(mean + added, 2),
                  `This averages the old mean with the new score as if the mean were one value; it stands for $${n}$ scores.`,
                  `这是把原平均数与新分数再平均，好像平均数只是一个数；它代表 $${n}$ 个分数。`,
                ),
                why(
                  Q.of(sum + added, n),
                  `This adds the score to the sum but keeps the count at $${n}$; there are now $${n + 1}$ scores.`,
                  `这里把新分数加进了总和，个数却仍是 $${n}$；现在有 $${n + 1}$ 个分数。`,
                ),
                why(
                  mean,
                  `A score of $${added}$ is ${added > mean ? "above" : "below"} the mean $${mean}$, so the mean ${added > mean ? "rises" : "falls"}.`,
                  `分数 $${added}$ ${added > mean ? "高于" : "低于"}平均数 $${mean}$，所以平均数会${added > mean ? "上升" : "下降"}。`,
                ),
                why(
                  Q.of(sum, n + 1),
                  `This divides by the new count but leaves the new score out of the sum.`,
                  `这里除以了新的个数，却没有把新分数加进总和。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the old sum.** The mean alone does not combine with a new value, so use the sum: $${n} \\cdot ${mean} = ${sum}$.\n\n**Step 2: add the score and divide by the new count.**${steps(`\\frac{${sum} + ${added}}{${n + 1}} = \\frac{${sum + added}}{${n + 1}} = ${newMean}`)}**Check.** $${newMean} \\cdot ${n + 1} = ${newMean * (n + 1)}$, which is $${sum} + ${added}$.`,
                `**第一步：原来的总和。** 平均数不能直接与新数合并，所以要用总和：$${n} \\cdot ${mean} = ${sum}$。\n\n**第二步：加入新分数，再除以新的个数。**${steps(`\\frac{${sum} + ${added}}{${n + 1}} = \\frac{${sum + added}}{${n + 1}} = ${newMean}`)}**检验。** $${newMean} \\cdot ${n + 1} = ${newMean * (n + 1)}$，正是 $${sum} + ${added}$。`,
              ),
            });
          }
          const k = rng.pick([-2, -1, 1, 2, 3]);
          const change = k * n;
          const recorded = rng.int(55, 85);
          const correct = recorded + change;
          return numberProblem({
            prompt: t(
              `The mean of $${n}$ scores is $${mean}$. Then one score, recorded as $${recorded}$, is corrected to $${correct}$. What is the new mean?`,
              `$${n}$ 个分数的平均数是 $${mean}$。其中一个记录为 $${recorded}$ 的分数被更正为 $${correct}$。新的平均数是多少？`,
            ),
            answer: mean + k,
            mistakes: [
              why(
                mean + change,
                `This adds the whole change $${change}$ to the mean; spread over $${n}$ scores it moves the mean by $\\frac{${change}}{${n}} = ${k}$.`,
                `这里把整个变化量 $${change}$ 加到了平均数上；分摊到 $${n}$ 个分数上，平均数只变化 $\\frac{${change}}{${n}} = ${k}$。`,
              ),
              why(mean, `The sum changes by $${change}$, so the mean cannot stay the same.`, `总和变化了 $${change}$，平均数不可能不变。`),
              why(
                Q.of(sum + correct, n + 1),
                `This adds the corrected score as a new one; a correction replaces a score, so the count stays $${n}$.`,
                `这里把更正后的分数当成了新加的分数；更正是替换，个数仍是 $${n}$。`,
              ),
              why(
                mean - k,
                `The sign is wrong: the score went ${change > 0 ? "up" : "down"}, so the mean goes ${change > 0 ? "up" : "down"} too.`,
                `符号错了：分数${change > 0 ? "提高" : "降低"}了，平均数也应${change > 0 ? "上升" : "下降"}。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the change in the sum.** The count stays the same and the sum changes by the difference, $${correct} - ${recorded} = ${change}$.\n\n**Step 2: the new mean.**${steps(`\\frac{${sum} ${change < 0 ? "-" : "+"} ${Math.abs(change)}}{${n}} = ${mean + k}`)}**Check.** $${mean + k} \\cdot ${n} = ${(mean + k) * n}$, which is the old sum $${sum}$ ${change < 0 ? "minus" : "plus"} $${Math.abs(change)}$.`,
              `**第一步：总和的变化。** 个数不变，总和变化两数之差 $${correct} - ${recorded} = ${change}$。\n\n**第二步：新的平均数。**${steps(`\\frac{${sum} ${change < 0 ? "-" : "+"} ${Math.abs(change)}}{${n}} = ${mean + k}`)}**检验。** $${mean + k} \\cdot ${n} = ${(mean + k) * n}$，正是原来的总和 $${sum}$ ${change < 0 ? "减去" : "加上"} $${Math.abs(change)}$。`,
            ),
          });
        },
      ),
      kp(
        "the-value-behind-a-new-mean",
        t("The value behind a new mean", "新平均数背后的数值"),
        t(
          "To find the value that moved a mean, compare two sums. The new mean times the new count is the new sum, and the old mean times the old count is the old sum. Their difference is the value added or removed. Averaging the two means, or using the means alone, ignores how many values each one covers.\n\n> **Watch out.** To raise a mean of $80$ on $4$ quizzes to $82$, the next score must be $82 \\cdot 5 - 80 \\cdot 4 = 90$, not $82$ or $84$.",
          "要求使平均数变化的那个数，就比较两个总和。新平均数乘新个数是新总和，旧平均数乘旧个数是旧总和。两者之差就是加入或删除的数。把两个平均数再平均，或只用平均数，都忽略了各自涵盖多少个数值。\n\n> **注意。** 要把 $4$ 次小测的平均分 $80$ 提高到 $82$，下一次要得 $82 \\cdot 5 - 80 \\cdot 4 = 90$ 分，不是 $82$ 或 $84$ 分。",
        ),
        (rng) => {
          const n = rng.int(4, 12);
          const mean = rng.int(50, 80);
          // The score behind the new mean stays at or below 100.
          const d = rng.int(1, Math.min(4, Math.floor((100 - mean) / (n + 1))));
          const sum = n * mean;
          if (rng.bool()) {
            const newMean = mean + d;
            const x = newMean * (n + 1) - sum;
            return numberProblem({
              prompt: t(
                `A student has a mean of $${mean}$ on $${n}$ quizzes. What score on the next quiz raises the mean to exactly $${newMean}$?`,
                `一名学生 $${n}$ 次小测的平均分是 $${mean}$。下一次小测得多少分，才能使平均分恰好升到 $${newMean}$？`,
              ),
              answer: x,
              mistakes: [
                why(
                  newMean,
                  `A score of $${newMean}$ raises the mean by less than $${d}$; the new score must also lift the $${n}$ old scores.`,
                  `得 $${newMean}$ 分只能使平均分提高不到 $${d}$；新分数还要把原来 $${n}$ 次的平均拉上来。`,
                ),
                why(
                  newMean + d,
                  `This adds the rise only once more; the new score must make up $${d}$ for each of the $${n}$ old scores as well.`,
                  `这里只多加了一次提高量；新分数还要为原来 $${n}$ 次中的每一次补上 $${d}$ 分。`,
                ),
                why(
                  2 * newMean - mean,
                  `This treats the two means as if each covered one score; the old mean covers $${n}$.`,
                  `这是把两个平均数都当作只代表一个分数；原平均数代表 $${n}$ 个分数。`,
                ),
                why(
                  x + 1,
                  `With $${x + 1}$ the new mean would be $${fr(sum + x + 1, n + 1)}$, just above $${newMean}$.`,
                  `得 $${x + 1}$ 分时新平均分是 $${fr(sum + x + 1, n + 1)}$，略高于 $${newMean}$。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the two sums.** The new score is exactly what separates them.${steps(`${newMean} \\cdot ${n + 1} = ${newMean * (n + 1)}`, `${mean} \\cdot ${n} = ${sum}`)}**Step 2: their difference.**${steps(`${newMean * (n + 1)} - ${sum} = ${x}`)}**Check.** $\\frac{${sum} + ${x}}{${n + 1}} = \\frac{${sum + x}}{${n + 1}} = ${newMean}$.`,
                `**第一步：两个总和。** 新分数恰好是它们的差。${steps(`${newMean} \\cdot ${n + 1} = ${newMean * (n + 1)}`, `${mean} \\cdot ${n} = ${sum}`)}**第二步：两者之差。**${steps(`${newMean * (n + 1)} - ${sum} = ${x}`)}**检验。** $\\frac{${sum} + ${x}}{${n + 1}} = \\frac{${sum + x}}{${n + 1}} = ${newMean}$。`,
              ),
            });
          }
          const newMean = mean - d;
          const m = n + 2;
          const big = m * mean;
          const x = big - (m - 1) * newMean;
          return numberProblem({
            prompt: t(
              `The mean of $${m}$ numbers is $${mean}$. When one number is removed, the mean of the rest is $${newMean}$. What number was removed?`,
              `$${m}$ 个数的平均数是 $${mean}$。去掉一个数后，其余数的平均数是 $${newMean}$。去掉的数是多少？`,
            ),
            answer: x,
            mistakes: [
              why(
                mean + d,
                `This guesses from the means alone; the removed number is the difference of the sums, $${big} - ${(m - 1) * newMean}$.`,
                `这是只凭平均数猜的；去掉的数是两个总和之差 $${big} - ${(m - 1) * newMean}$。`,
              ),
              why(
                mean,
                `Removing a number equal to the mean leaves the mean unchanged, but it fell to $${newMean}$.`,
                `去掉一个等于平均数的数，平均数不变，但它降到了 $${newMean}$。`,
              ),
              why(
                big - m * newMean,
                `This uses $${m}$ numbers for the new sum; after the removal there are $${m - 1}$.`,
                `这里新总和用了 $${m}$ 个数；去掉一个后只剩 $${m - 1}$ 个。`,
              ),
              why(
                x - 1,
                `Removing $${x - 1}$ would leave a sum of $${big - x + 1}$, whose mean is not $${newMean}$.`,
                `去掉 $${x - 1}$ 后其余的和是 $${big - x + 1}$，平均数不是 $${newMean}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the two sums.** The removed number is exactly what separates them.${steps(`${mean} \\cdot ${m} = ${big}`, `${newMean} \\cdot ${m - 1} = ${(m - 1) * newMean}`)}**Step 2: their difference.**${steps(`${big} - ${(m - 1) * newMean} = ${x}`)}**Check.** $\\frac{${big} - ${x}}{${m - 1}} = \\frac{${(m - 1) * newMean}}{${m - 1}} = ${newMean}$.`,
              `**第一步：两个总和。** 去掉的数恰好是它们的差。${steps(`${mean} \\cdot ${m} = ${big}`, `${newMean} \\cdot ${m - 1} = ${(m - 1) * newMean}`)}**第二步：两者之差。**${steps(`${big} - ${(m - 1) * newMean} = ${x}`)}**检验。** $\\frac{${big} - ${x}}{${m - 1}} = \\frac{${(m - 1) * newMean}}{${m - 1}} = ${newMean}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "The mean of $5$ scores is $70$, and one more score of $82$ is added. Work with the sum: the old sum is $5 \\cdot 70 = 350$, the new sum is $350 + 82 = 432$, and the new mean is $\\frac{432}{6} = 72$.\n\nCheck: $72 \\cdot 6 = 432$, which is $350 + 82$.\n\nIn this lesson we track the sum of a data set through added, removed or corrected values to find a new mean, or the value that produced a given new mean.",
    "$5$ 个分数的平均数是 $70$，再加入一个分数 $82$。用总和来算：原来的总和是 $5 \\cdot 70 = 350$，新的总和是 $350 + 82 = 432$，新平均数是 $\\frac{432}{6} = 72$。\n\n检验：$72 \\cdot 6 = 432$，正是 $350 + 82$。\n\n本课我们通过添加、删除或更正数值来跟踪数据的总和，求新的平均数，或求产生给定新平均数的数值。",
  ),
};

// ---------------------------------------------------------------------------
// Sample spaces

/** range lists the whole numbers from 1 to n. */
const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

/** countingFavorableOutcomesInAConstructedSampleSpace lists the outcomes of two independent stages and counts those wanted. */
export const countingFavorableOutcomesInAConstructedSampleSpace: TopicDef = {
  ...topic(
    "counting-favorable-outcomes-in-a-constructed-sample-space",
    t("Counting Favorable Outcomes in a Constructed Sample Space", "在构造的样本空间中数有利结果"),
    t(
      "Build the sample space of two stages as a grid, count the outcomes meeting a condition, and find a probability from the count.",
      "把两个阶段的样本空间写成网格，数出满足条件的结果，并由此求概率。",
    ),
    ["sample-spaces-and-events-in-probability"],
    ["7.SP.C.8b"],
    [
      kp(
        "counting-in-a-grid-of-two-stages",
        t("Counting in a grid of two stages", "在两阶段的网格中计数"),
        t(
          "When an experiment has two stages, its outcomes are ordered pairs: a die showing $a$ and a spinner showing $b$ give the pair $(a, b)$. Writing them as a grid gives every outcome exactly once, so $(2, 3)$ and $(3, 2)$ count separately. To count those meeting a condition, go through the rows one at a time.\n\n> **Watch out.** $(1, 3)$ and $(3, 1)$ are different pairs: with two spinners from $1$ to $4$, a sum of $4$ comes from $(1, 3)$, $(2, 2)$ and $(3, 1)$, three pairs, not two.",
          "试验有两个阶段时，结果是有序数对：骰子显示 $a$、转盘显示 $b$，就得到 $(a, b)$。写成网格能使每个结果恰好出现一次，所以 $(2, 3)$ 和 $(3, 2)$ 要分开算。数满足条件的结果时，一行一行地数。\n\n> **注意。** $(1, 3)$ 和 $(3, 1)$ 是不同的数对：两个 $1$ 到 $4$ 的转盘，和为 $4$ 的有 $(1, 3)$、$(2, 2)$、$(3, 1)$ 三对，而不是两对。",
        ),
        (rng) => {
          const m = rng.pick([4, 5, 6, 8]);
          const n = rng.pick([3, 4, 5, 6]);
          const form = rng.int(0, 3);
          const target =
            form === 0
              ? rng.int(4, m + n - 2)
              : form === 1
                ? rng.int(3, m + n - 3)
                : form === 2
                  ? rng.pick([2, 3, 4, 5])
                  : rng.pick([6, 8, 10, 12]);
          const test = (a: number, b: number) =>
            form === 0 ? a + b === target : form === 1 ? a + b > target : form === 2 ? (a * b) % target === 0 : a * b >= target;
          const cond: Text =
            form === 0
              ? t(`the sum of the two numbers is $${target}$`, `两数之和是 $${target}$`)
              : form === 1
                ? t(`the sum of the two numbers is greater than $${target}$`, `两数之和大于 $${target}$`)
                : form === 2
                  ? t(`the product of the two numbers is a multiple of $${target}$`, `两数之积是 $${target}$ 的倍数`)
                  : t(`the product of the two numbers is at least $${target}$`, `两数之积至少是 $${target}$`);
          const perRow = range(m).map((a) => range(n).filter((b) => test(a, b)).length);
          const answer = perRow.reduce((x, y) => x + y, 0);
          return numberProblem({
            prompt: t(
              `A spinner shows a whole number from $1$ to $${m}$, and a second spinner shows a whole number from $1$ to $${n}$. For how many of the possible pairs of results is it true that ${cond.en}?`,
              `一个转盘显示 $1$ 到 $${m}$ 的整数，另一个转盘显示 $1$ 到 $${n}$ 的整数。在所有可能的结果对中，有多少对满足${cond["zh-CN"]}？`,
            ),
            answer,
            mistakes: [
              why(
                m * n,
                `This counts all $${m * n}$ pairs, not only those for which ${cond.en}.`,
                `这是全部 $${m * n}$ 对，不只是满足${cond["zh-CN"]}的那些。`,
              ),
              why(
                m + n,
                `This adds the numbers of results; there are $${m} \\cdot ${n}$ pairs, and only some of them meet the condition.`,
                `这是把结果的个数相加了；数对共有 $${m} \\cdot ${n}$ 个，其中只有一部分满足条件。`,
              ),
              why(m * n - answer, `This counts the pairs for which the condition fails.`, `这是不满足条件的数对个数。`),
              why(
                answer + 1,
                `The rows give ${perRow.map((v) => `$${v}$`).join(" + ")} $= ${answer}$; this counts one pair too many.`,
                `各行给出 ${perRow.map((v) => `$${v}$`).join(" + ")} $= ${answer}$；这里多数了一对。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the grid.** There are $${m} \\cdot ${n} = ${m * n}$ pairs, one for each first number and each second number.\n\n**Step 2: count row by row.** Going through the first number from $1$ to $${m}$ and counting the second numbers that work gives ${perRow.map((v) => `$${v}$`).join(", ")}, for a total of $${answer}$.\n\n**Check.** The pairs that fail number $${m * n - answer}$, and $${answer} + ${m * n - answer} = ${m * n}$, every pair once.`,
              `**第一步：网格。** 第一个数与第二个数各取一个，共有 $${m} \\cdot ${n} = ${m * n}$ 对。\n\n**第二步：逐行计数。** 第一个数从 $1$ 取到 $${m}$，逐个数出满足条件的第二个数，依次是 ${perRow.map((v) => `$${v}$`).join("、")}，总共 $${answer}$ 对。\n\n**检验。** 不满足条件的有 $${m * n - answer}$ 对，$${answer} + ${m * n - answer} = ${m * n}$，每一对都恰好数了一次。`,
            ),
          });
        },
      ),
      kp(
        "a-probability-from-the-grid",
        t("A probability from the grid", "由网格求概率"),
        t(
          "If all pairs are equally likely, the probability of an event is the count of favorable pairs over the count of all pairs. With two number cubes there are $36$ pairs, not $11$ sums, because the sums are not equally likely: a sum of $7$ comes from six pairs and a sum of $2$ from only one.\n\n> **Watch out.** A sum of $2$ is not $\\frac{1}{11}$ likely: only $(1, 1)$ gives it, so its probability is $\\frac{1}{36}$.",
          "如果所有数对的可能性相等，事件的概率就是有利数对的个数除以全部数对的个数。两个骰子有 $36$ 个数对，而不是 $11$ 种和，因为各种和的可能性并不相等：和为 $7$ 有六个数对，和为 $2$ 只有一个数对。\n\n> **注意。** 和为 $2$ 的概率不是 $\\frac{1}{11}$：只有 $(1, 1)$ 给出这个和，所以概率是 $\\frac{1}{36}$。",
        ),
        (rng) => {
          const form = rng.int(0, 2);
          const target = form === 0 ? rng.int(3, 11) : form === 1 ? rng.int(4, 9) : rng.pick([2, 3, 4, 5, 6]);
          const test = (a: number, b: number) =>
            form === 0 ? a + b === target : form === 1 ? a + b >= target : Math.abs(a - b) === target - 1;
          const cond: Text =
            form === 0
              ? t(`the sum is $${target}$`, `和是 $${target}$`)
              : form === 1
                ? t(`the sum is at least $${target}$`, `和至少是 $${target}$`)
                : t(`the two numbers differ by exactly $${target - 1}$`, `两数恰好相差 $${target - 1}$`);
          const count = range(6)
            .flatMap((a) => range(6).map((b) => test(a, b)))
            .filter(Boolean).length;
          const sidesShown = rng.pick([t("number cubes", "骰子"), t("six-sided dice", "六面骰子")]);
          const favorable = range(6)
            .flatMap((a) => range(6).map((b) => [a, b] as const))
            .filter(([a, b]) => test(a, b))
            .map(([a, b]) => `(${a}, ${b})`);
          const checkEn =
            count <= 10
              ? `The favorable pairs are $${favorable.join(", ")}$, which is $${count}$ pairs.`
              : `The pairs that fail number $${36 - count}$, and $${count} + ${36 - count} = 36$.`;
          const checkZh =
            count <= 10
              ? `有利数对是 $${favorable.join(", ")}$，共 $${count}$ 对。`
              : `不满足条件的有 $${36 - count}$ 对，$${count} + ${36 - count} = 36$。`;
          return numberProblem({
            prompt: t(
              `Two fair ${sidesShown.en}, numbered $1$ to $6$, are rolled. What is the probability that ${cond.en}?`,
              `掷两枚均匀的${sidesShown["zh-CN"]}，点数为 $1$ 到 $6$。${cond["zh-CN"]}的概率是多少？`,
            ),
            answer: Q.of(count, 36),
            mistakes: [
              ...(count < 11
                ? [
                    why(
                      Q.of(count, 11),
                      "This treats the $11$ possible sums as equally likely; it is the $36$ ordered pairs that are.",
                      "这是把 $11$ 种可能的和当成了等可能；等可能的是 $36$ 个有序数对。",
                    ),
                  ]
                : []),
              ...(count < 21
                ? [
                    why(
                      Q.of(count, 21),
                      "This counts unordered pairs; $(1, 2)$ and $(2, 1)$ are different outcomes, so there are $36$.",
                      "这是按无序数对计数；$(1, 2)$ 和 $(2, 1)$ 是不同的结果，所以共有 $36$ 个。",
                    ),
                  ]
                : []),
              why(Q.of(36 - count, 36), "This is the probability that the event does not happen.", "这是事件不发生的概率。"),
              why(
                Q.of(count + 1, 36),
                `The grid has $${count}$ favorable pairs, not $${count + 1}$.`,
                `网格中有 $${count}$ 个有利数对，不是 $${count + 1}$ 个。`,
              ),
              why(
                Q.of(count - 1, 36),
                `The grid has $${count}$ favorable pairs, not $${count - 1}$.`,
                `网格中有 $${count}$ 个有利数对，不是 $${count - 1}$ 个。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: count the favorable pairs.** All $36$ ordered pairs are equally likely, and going through the grid row by row finds $${count}$ favorable pairs.\n\n**Step 2: the probability.** $\\frac{${count}}{36} = ${fr(count, 36)}$.\n\n**Check.** ${checkEn}`,
              `**第一步：数有利数对。** 全部 $36$ 个有序数对的可能性相等，一行一行地数，得到 $${count}$ 个有利数对。\n\n**第二步：概率。** $\\frac{${count}}{36} = ${fr(count, 36)}$。\n\n**检验。** ${checkZh}`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Two spinners each show $1$, $2$ or $3$. The grid of pairs has $3 \\cdot 3 = 9$ outcomes. A sum of $4$ comes from $(1, 3)$, $(2, 2)$ and $(3, 1)$, so its probability is $\\frac{3}{9} = \\frac{1}{3}$.\n\nCheck: the sums $2, 3, 4, 5, 6$ come from $1, 2, 3, 2, 1$ pairs, which add to $9$.\n\nIn this lesson we build the sample space of two stages as a grid, count the outcomes meeting a condition, and find a probability from the count.",
    "两个转盘各显示 $1$、$2$ 或 $3$。数对网格共有 $3 \\cdot 3 = 9$ 个结果。和为 $4$ 的有 $(1, 3)$、$(2, 2)$、$(3, 1)$，所以概率是 $\\frac{3}{9} = \\frac{1}{3}$。\n\n检验：和 $2, 3, 4, 5, 6$ 分别来自 $1, 2, 3, 2, 1$ 个数对，合计 $9$。\n\n本课我们把两个阶段的样本空间写成网格，数出满足条件的结果，并由此求概率。",
  ),
};

// ---------------------------------------------------------------------------
// Venn data

/** Pair names two overlapping groups. */
interface Pair {
  readonly who: Text;
  readonly a: Text;
  readonly b: Text;
}

const pairs: readonly Pair[] = [
  { who: t("students", "学生"), a: t("take art", "选美术"), b: t("take music", "选音乐") },
  { who: t("employees", "员工"), a: t("drive to work", "开车上班"), b: t("work from home on Fridays", "周五在家办公") },
  { who: t("members", "会员"), a: t("use the pool", "使用泳池"), b: t("use the gym", "使用健身房") },
  { who: t("readers", "读者"), a: t("subscribe to the magazine", "订阅杂志"), b: t("subscribe to the newsletter", "订阅简报") },
  { who: t("campers", "露营者"), a: t("went hiking", "去徒步"), b: t("went canoeing", "去划独木舟") },
];

/** countingMembersFromVennData counts the regions of two overlapping groups. */
export const countingMembersFromVennData: TopicDef = {
  ...topic(
    "counting-members-from-venn-data",
    t("Counting Members From Venn Data", "由韦恩图数据数成员"),
    t(
      "Count those in exactly one group, in both, or in neither from the totals of two overlapping groups.",
      "由两个重叠组的总数，数出恰好属于一组、属于两组或都不属于的成员。",
    ),
    ["venn-diagrams-in-probability"],
    ["HSS.CP.A.1"],
    [
      kp(
        "exactly-one-group",
        t("Exactly one group", "恰好属于一组"),
        t(
          'A group\'s total includes the overlap, so those in that group only are the total minus the overlap. If $30$ take art, $20$ take music and $8$ take both, then $30 - 8 = 22$ take art only. To count those in exactly one group, add both "only" regions and leave the overlap out.\n\n> **Watch out.** With $30$ in art, $20$ in music and $8$ in both, exactly one group holds $22 + 12 = 34$, not $30 + 20 - 8 = 42$: that count still includes the $8$.',
          "一组的总数包含重叠部分，所以只属于这一组的是总数减去重叠部分。若 $30$ 人选美术，$20$ 人选音乐，$8$ 人两者都选，则只选美术的有 $30 - 8 = 22$ 人。要数恰好属于一组的人，把两个“只属于”的区域相加，不算重叠部分。\n\n> **注意。** $30$ 人选美术、$20$ 人选音乐、$8$ 人两者都选时，恰好选一门的是 $22 + 12 = 34$ 人，不是 $30 + 20 - 8 = 42$ 人：后者仍包含那 $8$ 人。",
        ),
        (rng) => {
          const s = rng.pick(pairs);
          const both = rng.int(3, 20);
          const aOnly = rng.int(4, 30);
          const bOnly = rng.int(4, 30);
          const A = aOnly + both;
          const B = bOnly + both;
          const one = rng.bool();
          const answer = one ? aOnly + bOnly : aOnly;
          return numberProblem({
            prompt: t(
              `Among some ${s.who.en}, $${A}$ ${s.a.en}, $${B}$ ${s.b.en}, and $${both}$ do both. How many ${one ? "do exactly one of the two" : `${s.a.en} and not the other`}?`,
              `在一些${s.who["zh-CN"]}中，$${A}$ 人${s.a["zh-CN"]}，$${B}$ 人${s.b["zh-CN"]}，$${both}$ 人两者都做。${one ? "恰好只做其中一项的" : `${s.a["zh-CN"]}而不做另一项的`}有多少人？`,
            ),
            answer,
            mistakes: [
              why(
                A + B,
                `This adds the two totals, which counts the $${both}$ who do both twice.`,
                `这是把两个总数相加，两者都做的 $${both}$ 人被算了两次。`,
              ),
              why(
                A + B - both,
                `This is the number in at least one group; it still includes the $${both}$ who do both.`,
                `这是至少做一项的人数；其中仍包含两者都做的 $${both}$ 人。`,
              ),
              why(
                A,
                `This is everyone who ${s.a.en}, including the $${both}$ who do both.`,
                `这是所有${s.a["zh-CN"]}的人，包括两者都做的 $${both}$ 人。`,
              ),
              why(
                A + B - 3 * both,
                `This takes the overlap out three times; it is inside each total once, so take it out twice.`,
                `这里把重叠部分减了三次；它在每个总数中各出现一次，所以只减两次。`,
              ),
              why(both, `This is the number who do both, not the number in only one group.`, `这是两者都做的人数，不是只做一项的人数。`),
            ].filter(firsts),
            solution: t(
              one
                ? `**Step 1: the "only" regions.** Each total includes the $${both}$ who do both, so take them out of each: $${A} - ${both} = ${aOnly}$ and $${B} - ${both} = ${bOnly}$.\n\n**Step 2: add them.** Together that makes $${aOnly} + ${bOnly} = ${answer}$.\n\n**Check.** $${aOnly} + ${both} = ${A}$ and $${bOnly} + ${both} = ${B}$, the given totals.`
                : `**Step 1: what the total includes.** The total $${A}$ includes the $${both}$ who do both.\n\n**Step 2: take them out.** $${A} - ${both} = ${aOnly}$.\n\n**Check.** $${aOnly} + ${both} = ${A}$, the given total.`,
              one
                ? `**第一步：“只属于”的区域。** 每个总数都包含两者都做的 $${both}$ 人，所以各减去它们：$${A} - ${both} = ${aOnly}$，$${B} - ${both} = ${bOnly}$。\n\n**第二步：相加。** 合起来是 $${aOnly} + ${bOnly} = ${answer}$ 人。\n\n**检验。** $${aOnly} + ${both} = ${A}$，$${bOnly} + ${both} = ${B}$，与已知总数相符。`
                : `**第一步：总数包含什么。** 总数 $${A}$ 包含两者都做的 $${both}$ 人。\n\n**第二步：减去它们。** $${A} - ${both} = ${aOnly}$。\n\n**检验。** $${aOnly} + ${both} = ${A}$，与已知总数相符。`,
            ),
          });
        },
      ),
      kp(
        "neither-or-both-from-the-totals",
        t("Neither or both from the totals", "由总数求都不属于或两者都属于"),
        t(
          "Adding two group totals counts the overlap twice, so the number in at least one group is $A + B - \\text{both}$. Those in neither group are the rest of the whole. The same relation can run backward: when the whole, the two totals and the number in neither are known, it gives the number in both.\n\n> **Watch out.** With $30$ and $20$ in two groups and $8$ in both, $30 + 20 = 50$ counts the $8$ twice; at least one group holds $50 - 8 = 42$.",
          "两个组的总数相加时，重叠部分被算了两次，所以至少属于一组的人数是 $A + B - \\text{both}$（两者都属于的人数）。都不属于的是整体中其余的人。这个关系也可以反过来用：已知整体、两组总数和都不属于的人数，可以求两者都属于的人数。\n\n> **注意。** 两组分别有 $30$ 人和 $20$ 人、$8$ 人两者都属于时，$30 + 20 = 50$ 把这 $8$ 人算了两次；至少属于一组的是 $50 - 8 = 42$ 人。",
        ),
        (rng) => {
          const s = rng.pick(pairs);
          const both = rng.int(3, 20);
          const aOnly = rng.int(4, 30);
          const bOnly = rng.int(4, 30);
          const neither = rng.int(2, 25);
          const A = aOnly + both;
          const B = bOnly + both;
          const whole = aOnly + bOnly + both + neither;
          if (rng.bool()) {
            return numberProblem({
              prompt: t(
                `Of $${whole}$ ${s.who.en}, $${A}$ ${s.a.en}, $${B}$ ${s.b.en}, and $${both}$ do both. How many do neither?`,
                `在 $${whole}$ 名${s.who["zh-CN"]}中，$${A}$ 人${s.a["zh-CN"]}，$${B}$ 人${s.b["zh-CN"]}，$${both}$ 人两者都做。两者都不做的有多少人？`,
              ),
              answer: neither,
              mistakes: [
                why(
                  neither + both,
                  `This leaves the overlap counted once too few; those in at least one group are $${A} + ${B} - ${both}$.`,
                  `这里重叠部分少算了一次；至少属于一组的是 $${A} + ${B} - ${both}$ 人。`,
                ),
                neither !== both
                  ? why(
                      Math.abs(neither - both),
                      `This mishandles the overlap: it is counted twice in $${A} + ${B}$, so subtract it once, not twice or not at all.`,
                      `这里对重叠部分处理错了：它在 $${A} + ${B}$ 中被算了两次，所以要减去一次，不能减两次或不减。`,
                    )
                  : why(
                      neither + 1,
                      `$${whole} - ${A + B - both} = ${neither}$; this is one more.`,
                      `$${whole} - ${A + B - both} = ${neither}$；这个数多了 $1$。`,
                    ),
                why(
                  A + B - both,
                  `This is the number in at least one group; those in neither are the rest of the $${whole}$.`,
                  `这是至少属于一组的人数；都不属于的是 $${whole}$ 人中其余的人。`,
                ),
                why(
                  whole - both,
                  `This takes only the overlap from the whole; take away everyone in at least one group.`,
                  `这里只从整体中减去了重叠部分；应减去至少属于一组的所有人。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: at least one group.** Adding the two totals counts the overlap twice, so subtract it once.${steps(`${A} + ${B} - ${both} = ${A + B - both}`)}**Step 2: the rest.**${steps(`${whole} - ${A + B - both} = ${neither}`)}**Check.** $${aOnly} + ${bOnly} + ${both} + ${neither} = ${whole}$, where $${aOnly} = ${A} - ${both}$ and $${bOnly} = ${B} - ${both}$.`,
                `**第一步：至少属于一组。** 两个总数相加时重叠部分被算了两次，所以减去一次。${steps(`${A} + ${B} - ${both} = ${A + B - both}`)}**第二步：其余的人。**${steps(`${whole} - ${A + B - both} = ${neither}`)}**检验。** $${aOnly} + ${bOnly} + ${both} + ${neither} = ${whole}$，其中 $${aOnly} = ${A} - ${both}$，$${bOnly} = ${B} - ${both}$。`,
              ),
            });
          }
          return numberProblem({
            prompt: t(
              `Of $${whole}$ ${s.who.en}, $${A}$ ${s.a.en}, $${B}$ ${s.b.en}, and $${neither}$ do neither. How many do both?`,
              `在 $${whole}$ 名${s.who["zh-CN"]}中，$${A}$ 人${s.a["zh-CN"]}，$${B}$ 人${s.b["zh-CN"]}，$${neither}$ 人两者都不做。两者都做的有多少人？`,
            ),
            answer: both,
            mistakes: [
              why(aOnly, `This is the number who ${s.a.en} but not the other.`, `这是${s.a["zh-CN"]}而不做另一项的人数。`),
              why(bOnly, `This is the number who ${s.b.en} but not the other.`, `这是${s.b["zh-CN"]}而不做另一项的人数。`),
              why(
                A + B - neither,
                `This subtracts those in neither from the two totals; subtract the number in at least one group, $${whole - neither}$.`,
                `这是从两个总数中减去都不做的人数；应减去至少做一项的人数 $${whole - neither}$。`,
              ),
              why(
                both + 1,
                `$${A} + ${B} - ${whole - neither} = ${both}$; this is one more.`,
                `$${A} + ${B} - ${whole - neither} = ${both}$；这个数多了 $1$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: at least one group.** The number in at least one group is $${whole} - ${neither} = ${whole - neither}$.\n\n**Step 2: the overlap.** The two totals add to more than that, and the excess is the overlap counted twice.${steps(`${A} + ${B} - ${whole - neither} = ${both}`)}**Check.** $${A} + ${B} - ${both} = ${whole - neither}$, and $${whole - neither} + ${neither} = ${whole}$.`,
              `**第一步：至少属于一组。** 至少属于一组的人数是 $${whole} - ${neither} = ${whole - neither}$。\n\n**第二步：重叠部分。** 两个总数之和比它大，多出的部分就是被算了两次的重叠部分。${steps(`${A} + ${B} - ${whole - neither} = ${both}`)}**检验。** $${A} + ${B} - ${both} = ${whole - neither}$，且 $${whole - neither} + ${neither} = ${whole}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Of $50$ students, $30$ take art, $20$ take music and $8$ take both. In at least one subject: $30 + 20 - 8 = 42$, so $50 - 42 = 8$ take neither. Art only: $30 - 8 = 22$; music only: $20 - 8 = 12$.\n\nCheck: $22 + 12 + 8 + 8 = 50$, every student counted once.\n\nIn this lesson we count those in exactly one group, in both, or in neither from the totals of two overlapping groups.",
    "$50$ 名学生中，$30$ 人选美术，$20$ 人选音乐，$8$ 人两者都选。至少选一门的有 $30 + 20 - 8 = 42$ 人，所以 $50 - 42 = 8$ 人都不选。只选美术的有 $30 - 8 = 22$ 人，只选音乐的有 $20 - 8 = 12$ 人。\n\n检验：$22 + 12 + 8 + 8 = 50$，每名学生恰好算了一次。\n\n本课我们由两个重叠组的总数，数出恰好属于一组、属于两组或都不属于的成员。",
  ),
};

// ---------------------------------------------------------------------------
// Probability relationships

const colors: readonly (readonly [Text, Text, Text])[] = [
  [t("red", "红色"), t("blue", "蓝色"), t("green", "绿色")],
  [t("yellow", "黄色"), t("white", "白色"), t("black", "黑色")],
  [t("purple", "紫色"), t("orange", "橙色"), t("gray", "灰色")],
];

/** reasoningFromStatedProbabilityRelationships uses relations between probabilities that add to one. */
export const reasoningFromStatedProbabilityRelationships: TopicDef = {
  ...topic(
    "reasoning-from-stated-probability-relationships",
    t("Reasoning From Stated Probability Relationships", "由陈述的概率关系推理"),
    t(
      "Use the facts that the probabilities of all outcomes add to one and that a probability is a share of the total, together with a stated relation between outcomes.",
      "利用所有结果的概率之和为一、概率是占总数的份额，以及结果之间给定的关系进行推理。",
    ),
    ["the-complement-of-an-event"],
    ["7.SP.C.7"],
    [
      kp(
        "probabilities-related-to-each-other",
        t("Probabilities related to each other", "彼此相关的概率"),
        t(
          'If outcomes are the only ones possible, their probabilities add to $1$. A statement such as "red is three times as likely as blue" lets all be written with one letter: with $P(\\text{blue}) = p$ and $P(\\text{red}) = 3p$, adding gives an equation for $p$. Solve it and then substitute to find the probability wanted.\n\n> **Watch out.** If red is $3$ times as likely as blue and these are the only colors, $P(\\text{red})$ is $\\frac{3}{4}$, not $\\frac{1}{3}$: the shares $3p + p = 1$ give $p = \\frac{1}{4}$.',
          "如果这些结果是全部可能的结果，它们的概率之和就是 $1$。“红色的可能性是蓝色的三倍”这样的陈述，使所有概率都能用一个字母表示：设 $P(\\text{蓝}) = p$，$P(\\text{红}) = 3p$，相加就得到关于 $p$ 的方程。解出后代入，就得到所求的概率。\n\n> **注意。** 若只有红、蓝两色且红色的可能性是蓝色的 $3$ 倍，则 $P(\\text{红})$ 是 $\\frac{3}{4}$，不是 $\\frac{1}{3}$：由 $3p + p = 1$ 得 $p = \\frac{1}{4}$。",
        ),
        (rng) => {
          const [c1, c2, c3] = rng.pick(colors) as readonly [Text, Text, Text];
          const k = rng.int(2, 5);
          const third = rng.bool();
          const m = rng.int(1, 3);
          const parts = third ? k + 1 + m : k + 1;
          const askBig = rng.bool();
          const answer = Q.of(askBig ? k : 1, parts);
          return numberProblem({
            prompt: third
              ? t(
                  `A marble drawn from a bag is ${c1.en}, ${c2.en} or ${c3.en}. Drawing ${c1.en} is $${k}$ times as likely as drawing ${c2.en}, and drawing ${c3.en} is $${m}$ time${m === 1 ? "" : "s"} as likely as drawing ${c2.en}. What is the probability of drawing ${askBig ? c1.en : c2.en}?`,
                  `从袋中摸出的弹珠是${c1["zh-CN"]}、${c2["zh-CN"]}或${c3["zh-CN"]}。摸到${c1["zh-CN"]}的可能性是摸到${c2["zh-CN"]}的 $${k}$ 倍，摸到${c3["zh-CN"]}的可能性是摸到${c2["zh-CN"]}的 $${m}$ 倍。摸到${askBig ? c1["zh-CN"] : c2["zh-CN"]}的概率是多少？`,
                )
              : t(
                  `A marble drawn from a bag is either ${c1.en} or ${c2.en}. Drawing ${c1.en} is $${k}$ times as likely as drawing ${c2.en}. What is the probability of drawing ${askBig ? c1.en : c2.en}?`,
                  `从袋中摸出的弹珠是${c1["zh-CN"]}或${c2["zh-CN"]}。摸到${c1["zh-CN"]}的可能性是摸到${c2["zh-CN"]}的 $${k}$ 倍。摸到${askBig ? c1["zh-CN"] : c2["zh-CN"]}的概率是多少？`,
                ),
            answer,
            mistakes: [
              why(
                Q.of(1, k),
                `This is the ratio of two probabilities, not a probability; all the probabilities must add to $1$.`,
                `这是两个概率之比，不是概率；所有概率之和必须为 $1$。`,
              ),
              why(
                Q.of(askBig ? 1 : k, parts),
                `This is the probability of ${askBig ? c2.en : c1.en}, not of ${askBig ? c1.en : c2.en}.`,
                `这是摸到${askBig ? c2["zh-CN"] : c1["zh-CN"]}的概率，不是摸到${askBig ? c1["zh-CN"] : c2["zh-CN"]}的概率。`,
              ),
              why(
                Q.of(askBig ? k : 1, parts + 1),
                `This counts one share too many: the shares add to $${third ? `${k} + 1 + ${m}` : `${k} + 1`} = ${parts}$.`,
                `这里多算了一份：份数之和是 $${third ? `${k} + 1 + ${m}` : `${k} + 1`} = ${parts}$。`,
              ),
              why(Q.of(k, k + 2 + m), `The shares add to $${parts}$, not $${k + 2 + m}$.`, `份数之和是 $${parts}$，不是 $${k + 2 + m}$。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: write every probability with one letter.** Let $p$ be the probability of ${c2.en}. All the probabilities add to $1$ because no other outcome is possible.${steps(third ? `${k}p + p + ${m}p = 1` : `${k}p + p = 1`, `p = ${fr(1, parts)}`)}**Step 2: substitute.** So the probability of ${askBig ? c1.en : c2.en} is $${answer.toLatex()}$.\n\n**Check.** $${[k, 1, ...(third ? [m] : [])].map((v) => fr(v, parts)).join(" + ")} = 1$, and $${fr(k, parts)}$ is $${k}$ times $${fr(1, parts)}$.`,
              `**第一步：用一个字母表示所有概率。** 设摸到${c2["zh-CN"]}的概率为 $p$。因为没有其他结果，所有概率之和为 $1$。${steps(third ? `${k}p + p + ${m}p = 1` : `${k}p + p = 1`, `p = ${fr(1, parts)}`)}**第二步：代入。** 所以摸到${askBig ? c1["zh-CN"] : c2["zh-CN"]}的概率是 $${answer.toLatex()}$。\n\n**检验。** $${[k, 1, ...(third ? [m] : [])].map((v) => fr(v, parts)).join(" + ")} = 1$，且 $${fr(k, parts)}$ 是 $${fr(1, parts)}$ 的 $${k}$ 倍。`,
            ),
          });
        },
      ),
      kp(
        "from-a-probability-to-a-count",
        t("From a probability to a count", "由概率到个数"),
        t(
          "A probability is a share of the total, so the count of an outcome is its probability times the total. Adding more of one kind changes both the count and the total, so a new probability needs a new denominator. With $5$ red among $20$, adding $5$ red gives $\\frac{10}{25}$, not $\\frac{10}{20}$.\n\n> **Watch out.** A probability is a share of the whole bag: if red has probability $\\frac{1}{4}$ and $30$ marbles are blue, blue is $\\frac{3}{4}$ of the bag, so the bag holds $40$ and $10$ are red, not $\\frac{1}{4} \\cdot 30$.",
          "概率是占总数的份额，所以某结果的个数等于概率乘总数。增加某一种时，它的个数和总数都会变，所以新概率的分母也要变。$20$ 个中有 $5$ 个红色，再加 $5$ 个红色，概率是 $\\frac{10}{25}$，而不是 $\\frac{10}{20}$。\n\n> **注意。** 概率是占整袋的份额：若摸到红色的概率是 $\\frac{1}{4}$，蓝色有 $30$ 颗，则蓝色占整袋的 $\\frac{3}{4}$，整袋有 $40$ 颗，红色是 $10$ 颗，而不是 $\\frac{1}{4} \\cdot 30$。",
        ),
        (rng) => {
          const [c1, c2] = rng.pick(colors) as readonly [Text, Text, Text];
          const [p, q] = rng.pick([
            [1, 2],
            [1, 3],
            [2, 3],
            [1, 4],
            [3, 4],
            [2, 5],
            [3, 5],
            [1, 5],
          ] as const);
          const m = rng.int(2, 8);
          const total = q * m;
          const count = p * m;
          if (rng.bool()) {
            const other = total - count;
            return numberProblem({
              prompt: t(
                `A bag holds only ${c1.en} and ${c2.en} marbles. There are $${other}$ ${c2.en} marbles, and the probability of drawing a ${c1.en} marble is $${fr(p, q)}$. How many ${c1.en} marbles are there?`,
                `袋中只有${c1["zh-CN"]}和${c2["zh-CN"]}弹珠。${c2["zh-CN"]}弹珠有 $${other}$ 颗，摸到${c1["zh-CN"]}弹珠的概率是 $${fr(p, q)}$。${c1["zh-CN"]}弹珠有多少颗？`,
              ),
              answer: count,
              mistakes: [
                why(
                  Q.of(other * p, q),
                  `This takes $${fr(p, q)}$ of the ${c2.en} marbles; the probability is a share of the whole bag.`,
                  `这里取的是${c2["zh-CN"]}弹珠的 $${fr(p, q)}$；概率是占整袋的份额。`,
                ),
                why(total, `This is the number of marbles in the whole bag.`, `这是整袋弹珠的颗数。`),
                why(other, `This is the number of ${c2.en} marbles.`, `这是${c2["zh-CN"]}弹珠的颗数。`),
                why(
                  Q.of(other * q, p),
                  `This divides by the ${c1.en} share; the ${c2.en} marbles are the share $${fr(q - p, q)}$.`,
                  `这里除以了${c1["zh-CN"]}的份额；${c2["zh-CN"]}弹珠占的份额是 $${fr(q - p, q)}$。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the whole bag.** The ${c2.en} marbles make up the remaining share of the bag, $1 - ${fr(p, q)} = ${fr(q - p, q)}$, so the total is $${other} \\div ${fr(q - p, q)} = ${total}$.\n\n**Step 2: the ${c1.en} marbles.** There are $${total} - ${other} = ${count}$ ${c1.en} marbles.\n\n**Check.** $\\frac{${count}}{${count} + ${other}} = \\frac{${count}}{${total}} = ${fr(p, q)}$.`,
                `**第一步：整袋。** ${c2["zh-CN"]}弹珠占袋中其余的份额 $1 - ${fr(p, q)} = ${fr(q - p, q)}$，所以总数是 $${other} \\div ${fr(q - p, q)} = ${total}$。\n\n**第二步：${c1["zh-CN"]}弹珠。** ${c1["zh-CN"]}弹珠有 $${total} - ${other} = ${count}$ 颗。\n\n**检验。** $\\frac{${count}}{${count} + ${other}} = \\frac{${count}}{${total}} = ${fr(p, q)}$。`,
              ),
            });
          }
          const add = rng.int(1, 6);
          return numberProblem({
            prompt: t(
              `A bag holds $${total}$ marbles, and the probability of drawing a ${c1.en} one is $${fr(p, q)}$. If $${add}$ more ${c1.en} marbles are added, what is the new probability of drawing a ${c1.en} marble?`,
              `袋中有 $${total}$ 颗弹珠，摸到${c1["zh-CN"]}弹珠的概率是 $${fr(p, q)}$。如果再放入 $${add}$ 颗${c1["zh-CN"]}弹珠，摸到${c1["zh-CN"]}弹珠的新概率是多少？`,
            ),
            answer: Q.of(count + add, total + add),
            mistakes: [
              why(
                Q.of(count + add, total),
                `This adds to the ${c1.en} count but not to the total; the bag now holds $${total + add}$.`,
                `这里只增加了${c1["zh-CN"]}的个数，没有增加总数；袋中现在有 $${total + add}$ 颗。`,
              ),
              why(
                Q.of(count, total + add),
                `This adds to the total but not to the ${c1.en} count.`,
                `这里只增加了总数，没有增加${c1["zh-CN"]}的个数。`,
              ),
              why(
                Q.of(p + add, q + add),
                `This adds to the top and bottom of the fraction $${fr(p, q)}$; add to the actual counts, $${count}$ and $${total}$.`,
                `这里加在了分数 $${fr(p, q)}$ 的分子分母上；应加在实际个数 $${count}$ 和 $${total}$ 上。`,
              ),
              why(Q.of(add, total + add), `This counts only the added ${c1.en} marbles.`, `这里只算了新放入的${c1["zh-CN"]}弹珠。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: the ${c1.en} count.** $${fr(p, q)} \\cdot ${total} = ${count}$.\n\n**Step 2: the new probability.** Adding marbles changes both the count and the total.${steps(`\\frac{${count} + ${add}}{${total} + ${add}} = ${fr(count + add, total + add)}`)}**Check.** The bag now holds $${count + add}$ ${c1.en} and $${total - count}$ ${c2.en} marbles, $${total + add}$ in all.`,
              `**第一步：${c1["zh-CN"]}弹珠的个数。** $${fr(p, q)} \\cdot ${total} = ${count}$。\n\n**第二步：新的概率。** 放入弹珠后，个数和总数都变了。${steps(`\\frac{${count} + ${add}}{${total} + ${add}} = ${fr(count + add, total + add)}`)}**检验。** 袋中现在有 $${count + add}$ 颗${c1["zh-CN"]}弹珠和 $${total - count}$ 颗${c2["zh-CN"]}弹珠，共 $${total + add}$ 颗。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A bag holds only red and blue marbles, and red is $4$ times as likely as blue. With $P(\\text{blue}) = p$, $4p + p = 1$, so $p = \\frac{1}{5}$ and $P(\\text{red}) = \\frac{4}{5}$.\n\nCheck: $\\frac{4}{5} + \\frac{1}{5} = 1$, and $\\frac{4}{5}$ is $4$ times $\\frac{1}{5}$.\n\nIn this lesson we use the facts that the probabilities of all outcomes add to one and that a probability is a share of the total, together with a stated relation between outcomes.",
    "袋中只有红色和蓝色弹珠，红色的可能性是蓝色的 $4$ 倍。设 $P(\\text{蓝}) = p$，则 $4p + p = 1$，所以 $p = \\frac{1}{5}$，$P(\\text{红}) = \\frac{4}{5}$。\n\n检验：$\\frac{4}{5} + \\frac{1}{5} = 1$，且 $\\frac{4}{5}$ 是 $\\frac{1}{5}$ 的 $4$ 倍。\n\n本课我们利用所有结果的概率之和为一、概率是占总数的份额，以及结果之间给定的关系进行推理。",
  ),
};

// ---------------------------------------------------------------------------
// Ratios and rates

/** Shares names three people or items sharing a total. */
const shareContexts: readonly (readonly [Text, Text])[] = [
  [t("A prize", "一笔奖金"), t("dollars", "美元")],
  [t("A batch of flour", "一批面粉"), t("kilograms", "千克")],
  [t("A rope", "一根绳子"), t("feet", "英尺")],
  [t("A bonus fund", "一笔奖金基金"), t("dollars", "美元")],
  [t("A shipment", "一批货物"), t("boxes", "箱")],
];

/** partitioningTotalsUsingRatios splits a total in a ratio and recovers a total from a difference of shares. */
export const partitioningTotalsUsingRatios: TopicDef = {
  ...topic(
    "partitioning-totals-using-ratios",
    t("Partitioning Totals Using Ratios", "按比例分配总量"),
    t(
      "Split a total according to a ratio by counting equal parts, and recover the total from one share or from the difference between two shares.",
      "数相等的份数，按比例分配总量；并由一份或两份之差还原总量。",
    ),
    ["equivalent-ratios"],
    ["6.RP.A.3", "7.RP.A.3"],
    [
      kp(
        "splitting-a-total-in-a-ratio",
        t("Splitting a total in a ratio", "按比例分配总量"),
        t(
          "A ratio $2 : 3 : 5$ splits a total into $2 + 3 + 5 = 10$ equal parts. Dividing the total by the number of parts gives the size of one part, and each share is its ratio number times that size. Dividing the total by a ratio number directly is the usual mistake.\n\n> **Watch out.** Splitting $60$ in the ratio $2 : 3$, the first share is $2 \\cdot \\frac{60}{5} = 24$, not $\\frac{60}{2} = 30$: divide by the $5$ parts, not by the ratio number.",
          "比 $2 : 3 : 5$ 把总量分成 $2 + 3 + 5 = 10$ 个相等的份。总量除以份数得到一份的大小，每个人的份额等于他的比数乘这个大小。直接用总量除以某个比数是常见错误。\n\n> **注意。** 把 $60$ 按 $2 : 3$ 分配，第一份是 $2 \\cdot \\frac{60}{5} = 24$，不是 $\\frac{60}{2} = 30$：要除以份数 $5$，而不是除以比数。",
        ),
        (rng) => {
          const [ctx, unit] = rng.pick(shareContexts) as readonly [Text, Text];
          const three = rng.bool();
          const a = rng.int(1, 5);
          const b = rng.pick([2, 3, 4, 5, 6, 7].filter((v) => v !== a));
          const c = three ? rng.pick([1, 2, 3, 4, 5, 6].filter((v) => v !== a && v !== b)) : 0;
          const parts = a + b + c;
          const size = rng.int(3, 40);
          const total = parts * size;
          const ratio = three ? `${a} : ${b} : ${c}` : `${a} : ${b}`;
          const ask = rng.pick(three ? [a, b, c] : [a, b]);
          const place = (three ? [a, b, c] : [a, b]).indexOf(ask);
          const names = [t("first", "第一"), t("second", "第二"), t("third", "第三")];
          return numberProblem({
            prompt: t(
              `${ctx.en} of $${total}$ ${unit.en} is split in the ratio $${ratio}$. How many ${unit.en} does the ${names[place]?.en} share contain?`,
              `${ctx["zh-CN"]}共 $${total}$ ${unit["zh-CN"]}，按 $${ratio}$ 分配。${names[place]?.["zh-CN"]}份有多少${unit["zh-CN"]}？`,
            ),
            answer: ask * size,
            mistakes: [
              why(
                Q.of(total, ask),
                `This divides the total by the ratio number $${ask}$; divide by the number of parts, $${parts}$, then multiply.`,
                `这里用总量除以了比数 $${ask}$；应除以份数 $${parts}$，再相乘。`,
              ),
              why(size, `This is one part; the share has $${ask}$ parts.`, `这是一份的大小；这一份含 $${ask}$ 个部分。`),
              why(
                ask * size + size,
                `This counts $${ask + 1}$ parts; the share has $${ask}$.`,
                `这里算了 $${ask + 1}$ 个部分；这一份只有 $${ask}$ 个。`,
              ),
              why(
                total - ask * size,
                `This is the rest of the total, the other share${three ? "s" : ""} together.`,
                `这是总量的其余部分，即其他份额的和。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: one part.** The ratio makes $${parts}$ equal parts, each of $\\frac{${total}}{${parts}} = ${size}$ ${unit.en}.\n\n**Step 2: the share.** That share has $${ask}$ parts: $${ask} \\cdot ${size} = ${ask * size}$.\n\n**Check.** The shares are $${(three ? [a, b, c] : [a, b]).map((v) => v * size).join(", ")}$, which add to $${total}$.`,
              `**第一步：一份。** 这个比把总量分成 $${parts}$ 个相等的份，每份是 $\\frac{${total}}{${parts}} = ${size}$ ${unit["zh-CN"]}。\n\n**第二步：这一份。** 这一份含 $${ask}$ 个部分：$${ask} \\cdot ${size} = ${ask * size}$。\n\n**检验。** 各份分别是 $${(three ? [a, b, c] : [a, b]).map((v) => v * size).join(", ")}$，合起来是 $${total}$。`,
            ),
          });
        },
      ),
      kp(
        "a-total-from-a-share-or-difference",
        t("A total from a share or difference", "由一份或差还原总量"),
        t(
          "Any known amount tied to the ratio gives the size of one part. If the ratio is $3 : 5$ and the larger share exceeds the smaller by $14$, then $5 - 3 = 2$ parts make $14$, so one part is $7$. The total is then the number of parts, $8$, times $7$, which is $56$.\n\n> **Watch out.** If the smaller share in a $3 : 5$ split is $21$, one part is $\\frac{21}{3} = 7$ and the total is $8 \\cdot 7 = 56$, not $21 \\cdot 8 = 168$: the share is three parts, not one.",
          "任何与比相联系的已知量都能给出一份的大小。如果比是 $3 : 5$，较大的份比较小的份多 $14$，那么 $5 - 3 = 2$ 个部分是 $14$，所以一份是 $7$。总量就是份数 $8$ 乘 $7$，等于 $56$。\n\n> **注意。** 若按 $3 : 5$ 分配时较小的份是 $21$，则一份是 $\\frac{21}{3} = 7$，总量是 $8 \\cdot 7 = 56$，不是 $21 \\cdot 8 = 168$：这一份是三个部分，不是一个。",
        ),
        (rng) => {
          const [ctx, unit] = rng.pick(shareContexts) as readonly [Text, Text];
          const a = rng.int(1, 6);
          const b = a + rng.int(1, 5);
          const size = rng.int(2, 30);
          const total = (a + b) * size;
          if (rng.bool()) {
            const diff = (b - a) * size;
            return numberProblem({
              prompt: t(
                `${ctx.en} is split in the ratio $${a} : ${b}$. The larger share is $${diff}$ ${unit.en} more than the smaller one. How many ${unit.en} are there in all?`,
                `${ctx["zh-CN"]}按 $${a} : ${b}$ 分配。较大的份比较小的份多 $${diff}$ ${unit["zh-CN"]}。总共有多少${unit["zh-CN"]}？`,
              ),
              answer: total,
              mistakes: [
                why(
                  diff * (a + b),
                  `This treats the difference as one part; it is $${b - a}$ part${b - a === 1 ? "" : "s"}, so one part is $${size}$.`,
                  `这里把差当成了一份；差是 $${b - a}$ 个部分，所以一份是 $${size}$。`,
                ),
                why(diff, `This is the difference between the shares, not the total.`, `这是两份之差，不是总量。`),
                why(a * size, `This is the smaller share alone.`, `这只是较小的份。`),
                why(b * size, `This is the larger share alone.`, `这只是较大的份。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: one part.** The difference of $${diff}$ is $${b} - ${a} = ${b - a}$ parts, so one part is $${size}$ ${unit.en}.\n\n**Step 2: the total.** There are $${a + b}$ parts in all: $${a + b} \\cdot ${size} = ${total}$.\n\n**Check.** The shares are $${a * size}$ and $${b * size}$, which differ by $${diff}$ and add to $${total}$.`,
                `**第一步：一份。** 差 $${diff}$ 相当于 $${b} - ${a} = ${b - a}$ 个部分，所以一份是 $${size}$ ${unit["zh-CN"]}。\n\n**第二步：总量。** 总共 $${a + b}$ 个部分：$${a + b} \\cdot ${size} = ${total}$。\n\n**检验。** 两份分别是 $${a * size}$ 和 $${b * size}$，相差 $${diff}$，合起来是 $${total}$。`,
              ),
            });
          }
          return numberProblem({
            prompt: t(
              `${ctx.en} is split in the ratio $${a} : ${b}$. The smaller share is $${a * size}$ ${unit.en}. How many ${unit.en} are there in all?`,
              `${ctx["zh-CN"]}按 $${a} : ${b}$ 分配。较小的份是 $${a * size}$ ${unit["zh-CN"]}。总共有多少${unit["zh-CN"]}？`,
            ),
            answer: total,
            mistakes: [
              why(b * size, `This is the larger share alone, not the total.`, `这只是较大的份，不是总量。`),
              why(
                a * size * (a + b),
                `This multiplies the whole share by the number of parts; the share is $${a}$ part${a === 1 ? "" : "s"}, so first find one part, $${size}$.`,
                `这里用整份乘份数；这一份是 $${a}$ 个部分，应先求一份 $${size}$。`,
              ),
              why(
                a * size + b,
                `This adds the ratio number $${b}$ to the share; the larger share is $${b}$ parts of $${size}$.`,
                `这里把比数 $${b}$ 加到了这一份上；较大的份是 $${b}$ 个 $${size}$。`,
              ),
              why(
                Q.of(a * size * b, a + b),
                `This scales the share by $\\frac{${b}}{${a + b}}$; the total is the share times $\\frac{${a + b}}{${a}}$.`,
                `这里把这一份乘了 $\\frac{${b}}{${a + b}}$；总量应是这一份乘 $\\frac{${a + b}}{${a}}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: one part.** The smaller share is $${a}$ part${a === 1 ? "" : "s"}, so one part is $${size}$ ${unit.en}.\n\n**Step 2: the total.** There are $${a + b}$ parts in all: $${a + b} \\cdot ${size} = ${total}$.\n\n**Check.** The larger share is $${b} \\cdot ${size} = ${b * size}$, and $${a * size} + ${b * size} = ${total}$.`,
              `**第一步：一份。** 较小的份是 $${a}$ 个部分，所以一份是 $${size}$ ${unit["zh-CN"]}。\n\n**第二步：总量。** 总共 $${a + b}$ 个部分：$${a + b} \\cdot ${size} = ${total}$。\n\n**检验。** 较大的份是 $${b} \\cdot ${size} = ${b * size}$，且 $${a * size} + ${b * size} = ${total}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A prize of $\\$90$ is split in the ratio $4 : 5$. That makes $4 + 5 = 9$ equal parts of $\\frac{90}{9} = 10$ dollars each, so the shares are $4 \\cdot 10 = 40$ and $5 \\cdot 10 = 50$ dollars.\n\nCheck: $40 + 50 = 90$, and $40 : 50$ simplifies to $4 : 5$.\n\nIn this lesson we split a total in a ratio by finding the size of one part, and recover a total from one share or from the difference of two shares.",
    "一笔 $\\$90$ 的奖金按 $4 : 5$ 分配。总共 $4 + 5 = 9$ 个相等的份，每份 $\\frac{90}{9} = 10$ 美元，所以两份分别是 $4 \\cdot 10 = 40$ 美元和 $5 \\cdot 10 = 50$ 美元。\n\n检验：$40 + 50 = 90$，且 $40 : 50$ 化简为 $4 : 5$。\n\n本课我们先求一份的大小，按比例分配总量；并由一份或两份之差还原总量。",
  ),
};

/** computingTotalsFromStatedRates multiplies rates by amounts, with a fixed part or a second rate. */
export const computingTotalsFromStatedRates: TopicDef = {
  ...topic(
    "computing-totals-from-stated-rates",
    t("Computing Totals From Stated Rates", "由给定的比率计算总量"),
    t(
      "Compute a total from a stated rate, including totals with a second rate past some amount or several workers at the same rate.",
      "由给定的比率计算总量，包括超过某数量后用第二个比率，或多名工人以相同比率工作的情形。",
    ),
    ["unit-rates"],
    ["6.RP.A.3b", "7.RP.A.3"],
    [
      kp(
        "a-total-with-two-rates",
        t("A total with two rates", "两种比率下的总量"),
        t(
          "When a rate changes past some point, split the amount there and treat each part at its own rate. For pay of $\\$20$ an hour up to $40$ hours and $\\$30$ an hour beyond, $45$ hours earn $40 \\cdot 20 + 5 \\cdot 30$. Applying the higher rate to all the hours is the common slip.\n\n> **Watch out.** For those $45$ hours, $45 \\cdot 30 = 1350$ pays the higher rate for all of them; only $5$ hours earn it, so the pay is $800 + 150 = 950$.",
          "比率在某个点之后改变时，就在那里把数量分开，每部分用各自的比率。每小时 $\\$20$（$40$ 小时以内），超出部分每小时 $\\$30$，那么 $45$ 小时的收入是 $40 \\cdot 20 + 5 \\cdot 30$。把较高比率用于全部时间是常见错误。\n\n> **注意。** 这 $45$ 小时若按 $45 \\cdot 30 = 1350$ 计算，就是全部按较高比率付钱；只有 $5$ 小时按较高比率，所以收入是 $800 + 150 = 950$。",
        ),
        (rng) => {
          const r1 = rng.pick([12, 14, 15, 16, 18, 20, 22, 24]);
          const r2 = r1 + rng.pick([4, 6, 8, 10]);
          const base = rng.pick([30, 35, 38, 40]);
          const extra = rng.int(2, 12);
          const n = base + extra;
          const answer = base * r1 + extra * r2;
          return numberProblem({
            prompt: t(
              `A worker earns $\\$${r1}$ per hour for the first $${base}$ hours in a week and $\\$${r2}$ per hour for any further hours. How many dollars does the worker earn in a week of $${n}$ hours?`,
              `一名工人每周前 $${base}$ 小时每小时挣 $\\$${r1}$，超出的部分每小时挣 $\\$${r2}$。一周工作 $${n}$ 小时，这名工人挣多少美元？`,
            ),
            answer,
            mistakes: [
              why(
                n * r2,
                `This pays all $${n}$ hours at $\\$${r2}$; only the $${extra}$ hours past $${base}$ earn that rate.`,
                `这里 $${n}$ 小时全按 $\\$${r2}$ 计算；只有超过 $${base}$ 小时的 $${extra}$ 小时才按这个比率。`,
              ),
              why(
                n * r1,
                `This pays all $${n}$ hours at $\\$${r1}$; the $${extra}$ hours past $${base}$ earn $\\$${r2}$.`,
                `这里 $${n}$ 小时全按 $\\$${r1}$ 计算；超过 $${base}$ 小时的 $${extra}$ 小时按 $\\$${r2}$。`,
              ),
              why(
                extra * r2,
                `This is the pay for the extra hours alone; add the $${base} \\cdot ${r1}$ for the first hours.`,
                `这只是超出部分的收入；还要加上前面时间的 $${base} \\cdot ${r1}$。`,
              ),
              why(
                base * r2 + extra * r1,
                `This swaps the rates: the first $${base}$ hours earn $\\$${r1}$ and the rest $\\$${r2}$.`,
                `这里把两个比率弄反了：前 $${base}$ 小时每小时 $\\$${r1}$，其余每小时 $\\$${r2}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: split the hours.** The rate changes after $${base}$ hours, so $${base}$ hours are at the first rate and $${n} - ${base} = ${extra}$ at the second.\n\n**Step 2: add the two parts.**${steps(`${base} \\cdot ${r1} + ${extra} \\cdot ${r2} = ${base * r1} + ${extra * r2} = ${answer}`)}**Check.** $${answer} - ${base * r1} = ${extra * r2}$, which is $${extra}$ hours at $\\$${r2}$.`,
              `**第一步：把时间分开。** 比率在 $${base}$ 小时后改变，所以 $${base}$ 小时用第一个比率，$${n} - ${base} = ${extra}$ 小时用第二个比率。\n\n**第二步：两部分相加。**${steps(`${base} \\cdot ${r1} + ${extra} \\cdot ${r2} = ${base * r1} + ${extra * r2} = ${answer}`)}**检验。** $${answer} - ${base * r1} = ${extra * r2}$，正是 $${extra}$ 小时每小时 $\\$${r2}$。`,
            ),
          });
        },
      ),
      kp(
        "scaling-a-rate-by-workers-and-time",
        t("Scaling a rate by workers and time", "按工人数和时间缩放比率"),
        t(
          "A stated rate can be scaled in more than one direction. If $3$ machines fill $240$ bottles in $2$ hours, one machine fills $40$ bottles an hour, found by dividing by both the machines and the hours. Then multiply that unit rate by any new number of machines and hours to get the total.\n\n> **Watch out.** Doubling the machines and halving the hours leaves the total the same: $6$ machines for $1$ hour fill $40 \\cdot 6 \\cdot 1 = 240$ bottles, just as $3$ machines do in $2$ hours.",
          "给定的比率可以从多个方向缩放。若 $3$ 台机器 $2$ 小时灌装 $240$ 瓶，把机器数和小时数都除掉，得一台机器每小时灌装 $40$ 瓶。再用这个单位比率乘新的机器数和小时数，就得到总量。\n\n> **注意。** 机器数加倍、时间减半，总量不变：$6$ 台机器 $1$ 小时灌装 $40 \\cdot 6 \\cdot 1 = 240$ 瓶，与 $3$ 台机器 $2$ 小时相同。",
        ),
        (rng) => {
          const unit = rng.pick([5, 8, 10, 12, 15, 20, 25, 30, 40]);
          const m = rng.int(2, 6);
          const h = rng.int(2, 5);
          const m2 = rng.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== m));
          const h2 = rng.pick([1, 2, 3, 4, 6, 8].filter((v) => v !== h));
          const given = unit * m * h;
          const answer = unit * m2 * h2;
          const [thing, group] = rng.pick([
            [t("bottles", "个瓶子"), t("machines", "台机器")],
            [t("forms", "份表格"), t("clerks", "名职员")],
            [t("parts", "个零件"), t("workers", "名工人")],
            [t("pages", "页"), t("printers", "台打印机")],
          ] as const);
          return numberProblem({
            prompt: t(
              `$${m}$ ${group.en}, working at the same rate, handle $${given}$ ${thing.en} in $${h}$ hours. At that rate, how many ${thing.en} do $${m2}$ ${group.en} handle in $${h2}$ hours?`,
              `$${m}$ ${group["zh-CN"]}以相同的速度工作，$${h}$ 小时处理 $${given}$ ${thing["zh-CN"]}。按这个速度，$${m2}$ ${group["zh-CN"]} $${h2}$ 小时处理多少${thing["zh-CN"]}？`,
            ),
            answer,
            mistakes: [
              why(
                Q.of(given * m2, m),
                `This scales for the new number of ${group.en} but keeps $${h}$ hours; the time changes to $${h2}$ hours too.`,
                `这里按新的${group["zh-CN"]}数缩放了，时间却仍是 $${h}$ 小时；时间也变成了 $${h2}$ 小时。`,
              ),
              why(
                Q.of(given * h2, h),
                `This scales for the new time but keeps $${m}$ ${group.en}; there are now $${m2}$.`,
                `这里按新的时间缩放了，却仍是 $${m}$ ${group["zh-CN"]}；现在是 $${m2}$。`,
              ),
              why(
                given,
                `This is the amount for $${m}$ ${group.en} in $${h}$ hours; both numbers have changed.`,
                `这是 $${m}$ ${group["zh-CN"]} $${h}$ 小时的量；两个数都变了。`,
              ),
              why(
                unit * (m2 + h2),
                `This adds the number of ${group.en} and the hours; the unit rate is multiplied by both.`,
                `这里把${group["zh-CN"]}数和小时数相加了；单位比率应乘这两个数。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the rate for one in one hour.** Divide by both the number and the hours, because that rate is the same for all of them.${steps(`\\frac{${given}}{${m} \\cdot ${h}} = ${unit}`)}**Step 2: scale up.**${steps(`${unit} \\cdot ${m2} \\cdot ${h2} = ${answer}`)}**Check.** $\\frac{${answer}}{${m2} \\cdot ${h2}} = ${unit}$, the same rate as $\\frac{${given}}{${m} \\cdot ${h}}$.`,
              `**第一步：单个每小时的速度。** 除以人数（台数）和小时数，因为这个速度对所有人都相同。${steps(`\\frac{${given}}{${m} \\cdot ${h}} = ${unit}`)}**第二步：放大。**${steps(`${unit} \\cdot ${m2} \\cdot ${h2} = ${answer}`)}**检验。** $\\frac{${answer}}{${m2} \\cdot ${h2}} = ${unit}$，与 $\\frac{${given}}{${m} \\cdot ${h}}$ 的速度相同。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A worker earns $\\$15$ an hour for the first $40$ hours of a week and $\\$22$ an hour after that. For $43$ hours, split at $40$: $40 \\cdot 15 + 3 \\cdot 22 = 600 + 66 = 666$ dollars.\n\nCheck: $666 - 600 = 66$, which is $3$ hours at $\\$22$.\n\nIn this lesson we compute totals from stated rates: splitting an amount where the rate changes, and scaling a unit rate by the number of workers and the time.",
    "一名工人每周前 $40$ 小时每小时挣 $\\$15$，之后每小时挣 $\\$22$。工作 $43$ 小时，在 $40$ 处分开：$40 \\cdot 15 + 3 \\cdot 22 = 600 + 66 = 666$ 美元。\n\n检验：$666 - 600 = 66$，正是 $3$ 小时每小时 $\\$22$。\n\n本课我们由给定的比率计算总量：在比率改变处把数量分开，并按工人数和时间缩放单位比率。",
  ),
};

// ---------------------------------------------------------------------------
// Models

/** selectingFunctionModelsAndOutputs chooses a function for a description and uses it. */
export const selectingFunctionModelsAndOutputs: TopicDef = {
  ...topic(
    "selecting-function-models-and-outputs",
    t("Selecting Function Models and Outputs", "选择函数模型并求输出"),
    t(
      "Choose the linear or exponential function that matches a description, and use it to compute an output at a given input.",
      "选择与描述相符的线性或指数函数，并用它求给定输入的输出。",
    ),
    ["modeling-with-linear-functions", "modeling-exponential-growth-with-functions"],
    ["HSF.LE.A.1", "HSF.LE.A.2"],
    [
      kp(
        "choosing-the-model-for-a-description",
        t("Choosing the model for a description", "选择符合描述的模型"),
        t(
          'A quantity changing by the same amount each step is linear, $f(t) = a + dt$. A quantity changing by the same factor each step is exponential, $f(t) = a \\cdot r^{t}$. So "grows by $20$ each year" has $20t$ added, while "grows by $20\\%$ each year" has the factor $1.2^{t}$. A percent loss uses a factor below $1$.\n\n> **Watch out.** Growing $500$ by $20\\%$ a year for $2$ years gives $500 \\cdot 1.2^{2} = 720$, not $500 + 2 \\cdot 100 = 700$: the second $20\\%$ is taken of $600$, not of $500$.',
          "每一步变化相同的量是线性的，$f(t) = a + dt$。每一步变化相同的倍数是指数的，$f(t) = a \\cdot r^{t}$。所以“每年增长 $20$”是加 $20t$，“每年增长 $20\\%$”是乘 $1.2^{t}$。按百分比减少时，倍数小于 $1$。\n\n> **注意。** $500$ 每年增长 $20\\%$，$2$ 年后是 $500 \\cdot 1.2^{2} = 720$，不是 $500 + 2 \\cdot 100 = 700$：第二个 $20\\%$ 是 $600$ 的，而不是 $500$ 的。",
        ),
        (rng) => {
          const a = rng.pick([100, 200, 300, 400, 500, 800, 1000, 1500, 2000]);
          const p = rng.pick([5, 10, 15, 20, 25, 30, 40, 50]);
          const up = rng.bool();
          const percent = rng.bool();
          const factor = (100 + (up ? p : -p)) / 100;
          const other = (100 + (up ? -p : p)) / 100;
          const m = (s: string) => same(`$f(t) = ${s}$`);
          const sign = up ? "+" : "-";
          const lin = `${a} ${sign} ${p}t`;
          const linBack = `${a} ${up ? "-" : "+"} ${p}t`;
          const expo = `${a}(${factor})^{t}`;
          const expoBack = `${a}(${other})^{t}`;
          const correct = percent ? m(expo) : m(lin);
          const wrong = percent ? [m(lin), m(expoBack), m(`${a}(${p})^{t}`)] : [m(expo), m(linBack), m(`${p}(${a})^{t}`)];
          const after = (a / 100) * (100 + (up ? p : -p));
          const because = (s: string, en: string, zh: string): Reason => [`$f(t) = ${s}$`, en, zh];
          const reasons: Reason[] = percent
            ? [
                because(
                  lin,
                  `This adds a fixed $${p}$ each year; a percent change multiplies by the same factor.`,
                  `这是每年加减固定的 $${p}$；百分比变化是每年乘同一个倍数。`,
                ),
                because(
                  expoBack,
                  `The factor $${other}$ ${up ? "shrinks" : "grows"} the quantity, but it ${up ? "grows" : "shrinks"}.`,
                  `倍数 $${other}$ 会使数量${up ? "减少" : "增长"}，但它在${up ? "增长" : "减少"}。`,
                ),
                because(
                  `${a}(${p})^{t}`,
                  `The factor is $1 ${sign} ${p / 100} = ${factor}$, not the percent $${p}$ itself.`,
                  `倍数是 $1 ${sign} ${p / 100} = ${factor}$，不是百分数 $${p}$ 本身。`,
                ),
              ]
            : [
                because(
                  expo,
                  `This multiplies by $${factor}$ each year, a change of $${p}\\%$; the change is a fixed $${p}$.`,
                  `这是每年乘 $${factor}$，即变化 $${p}\\%$；而变化是固定的 $${p}$。`,
                ),
                because(
                  linBack,
                  `This ${up ? "subtracts" : "adds"} $${p}$ each year, but the quantity ${up ? "grows" : "shrinks"}.`,
                  `这是每年${up ? "减少" : "增加"} $${p}$，但数量在${up ? "增长" : "减少"}。`,
                ),
                because(
                  `${p}(${a})^{t}`,
                  `This starts at $${p}$ and multiplies by $${a}$ each year; it starts at $${a}$ and changes by $${p}$.`,
                  `这是从 $${p}$ 开始、每年乘 $${a}$；实际是从 $${a}$ 开始、每年变化 $${p}$。`,
                ),
              ];
          const thing = rng.pick([
            t("A town's population", "一个城镇的人口"),
            t("A colony of bacteria", "一群细菌"),
            t("The value of an account", "一个账户的价值"),
            t("The number of members of a club", "一个俱乐部的成员数"),
          ]);
          return reasoned(
            pickChoice(
              rng,
              percent
                ? t(
                    `${thing.en} starts at $${a}$ and ${up ? "grows" : "shrinks"} by $${p}\\%$ each year. Which function gives its size after $t$ years?`,
                    `${thing["zh-CN"]}起初是 $${a}$，每年${up ? "增长" : "减少"} $${p}\\%$。哪个函数给出 $t$ 年后的大小？`,
                  )
                : t(
                    `${thing.en} starts at $${a}$ and ${up ? "grows" : "shrinks"} by $${p}$ each year. Which function gives its size after $t$ years?`,
                    `${thing["zh-CN"]}起初是 $${a}$，每年${up ? "增长" : "减少"} $${p}$。哪个函数给出 $t$ 年后的大小？`,
                  ),
              correct,
              wrong,
              percent
                ? t(
                    `**Step 1: the kind of change.** A fixed percent change multiplies by the same factor each year, so the function is exponential.\n\n**Step 2: the factor.** $1 ${sign} ${p / 100} = ${factor}$, so $f(t) = ${expo}$.\n\n**Check.** After one year, $f(1) = ${a} \\cdot ${factor} = ${after}$, which is $${a}$ ${up ? "plus" : "minus"} $${p}\\%$ of $${a}$, or $${(a / 100) * p}$.`,
                    `**第一步：变化的类型。** 固定的百分比变化意味着每年乘同一个倍数，所以函数是指数的。\n\n**第二步：倍数。** $1 ${sign} ${p / 100} = ${factor}$，所以 $f(t) = ${expo}$。\n\n**检验。** 一年后 $f(1) = ${a} \\cdot ${factor} = ${after}$，正是 $${a}$ ${up ? "加上" : "减去"}它的 $${p}\\%$，即 $${(a / 100) * p}$。`,
                  )
                : t(
                    `**Step 1: the kind of change.** A fixed amount of change each year means equal steps, so the function is linear.\n\n**Step 2: the start and the step.** It starts at $${a}$ and changes by $${sign}${p}$ each year: $f(t) = ${lin}$.\n\n**Check.** $f(0) = ${a}$ and $f(1) = ${up ? a + p : a - p}$, a change of $${p}$.`,
                    `**第一步：变化的类型。** 每年变化固定的量意味着步长相等，所以函数是线性的。\n\n**第二步：起点和步长。** 起点是 $${a}$，每年变化 $${sign}${p}$：$f(t) = ${lin}$。\n\n**检验。** $f(0) = ${a}$，$f(1) = ${up ? a + p : a - p}$，变化了 $${p}$。`,
                  ),
            ),
            reasons,
          );
        },
      ),
      kp(
        "an-output-from-the-right-model",
        t("An output from the right model", "由正确的模型求输出"),
        t(
          "Decide the kind of change first, then compute. Equal additions need the linear form, so multiply the change by the number of steps. Equal factors need the exponential form, so raise the factor to the number of steps. Doubling $50$ three times gives $50 \\cdot 2^{3} = 400$, not $50 \\cdot 2 \\cdot 3 = 300$.\n\n> **Watch out.** Tripling $10$ for $2$ hours gives $10 \\cdot 3^{2} = 90$, not $10 \\cdot 2^{3} = 80$: the factor is the base and the number of hours is the exponent.",
          "先判断变化的类型，再计算。每次加相同的量用线性形式，把变化量乘步数。每次乘相同的倍数用指数形式，把倍数乘方。把 $50$ 翻倍三次得 $50 \\cdot 2^{3} = 400$，而不是 $50 \\cdot 2 \\cdot 3 = 300$。\n\n> **注意。** $10$ 每小时变为 $3$ 倍，$2$ 小时后是 $10 \\cdot 3^{2} = 90$，不是 $10 \\cdot 2^{3} = 80$：倍数是底数，小时数是指数。",
        ),
        (rng) => {
          const a = rng.pick([20, 25, 40, 50, 60, 80, 100, 150, 200]);
          const n = rng.int(2, 5);
          if (rng.bool()) {
            const f = rng.pick([2, 3]);
            const answer = a * f ** n;
            return numberProblem({
              prompt: t(
                `A culture has $${a}$ cells and ${f === 2 ? "doubles" : "triples"} every hour. How many cells does it have after $${n}$ hours?`,
                `一个培养物有 $${a}$ 个细胞，每小时变为原来的 $${f}$ 倍。$${n}$ 小时后有多少个细胞？`,
              ),
              answer,
              mistakes: [
                why(
                  a * f * n,
                  `This multiplies by $${f}$ and by $${n}$; ${f === 2 ? "doubling" : "tripling"} each hour multiplies by $${f}$ once per hour, $${f}^{${n}}$ in all.`,
                  `这里乘了 $${f}$ 再乘 $${n}$；每小时变为 $${f}$ 倍，就要每小时乘一次 $${f}$，共乘 $${f}^{${n}}$。`,
                ),
                why(
                  a + f * n,
                  `This adds $${f}$ each hour; the number of cells is multiplied by $${f}$.`,
                  `这是每小时加 $${f}$；细胞数应乘 $${f}$。`,
                ),
                why(
                  a * n ** f,
                  `This swaps the base and the exponent: the factor $${f}$ is raised to the $${n}$ hours.`,
                  `这里把底数和指数弄反了：应是倍数 $${f}$ 的 $${n}$ 次方。`,
                ),
                why(
                  a * f ** (n - 1),
                  `This multiplies $${n - 1}$ times; after $${n}$ hours the factor has been applied $${n}$ times.`,
                  `这里只乘了 $${n - 1}$ 次；$${n}$ 小时后应乘 $${n}$ 次。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the model.** Each hour multiplies by the same factor, so the model is exponential, not linear.${steps(`f(n) = ${a} \\cdot ${f}^{n}`)}**Step 2: the output.**${steps(`f(${n}) = ${a} \\cdot ${f ** n} = ${answer}`)}**Check.** Hour by hour: $${range(
                  n + 1,
                )
                  .map((i) => a * f ** i)
                  .join(" \\to ")}$.`,
                `**第一步：模型。** 每小时都乘同一个倍数，所以模型是指数的，不是线性的。${steps(`f(n) = ${a} \\cdot ${f}^{n}`)}**第二步：输出。**${steps(`f(${n}) = ${a} \\cdot ${f ** n} = ${answer}`)}**检验。** 逐小时计算：$${range(
                  n + 1,
                )
                  .map((i) => a * f ** i)
                  .join(" \\to ")}$。`,
              ),
            });
          }
          const d = rng.pick([5, 8, 10, 12, 15, 20, 25, 30]);
          const answer = a + d * n;
          return numberProblem({
            prompt: t(
              `A tank holds $${a}$ gallons, and $${d}$ gallons are added every hour. How many gallons does it hold after $${n}$ hours?`,
              `水箱中有 $${a}$ 加仑水，每小时加入 $${d}$ 加仑。$${n}$ 小时后水箱中有多少加仑？`,
            ),
            answer,
            mistakes: [
              why(
                a * d * n,
                `This multiplies the starting amount; the $${d}$ gallons are added each hour, not multiplied.`,
                `这里把起始量相乘了；每小时是加入 $${d}$ 加仑，不是乘。`,
              ),
              why(a + d, `This adds water for one hour only; there are $${n}$ hours.`, `这里只加了一小时的水；共有 $${n}$ 小时。`),
              why(
                d * n,
                `This is only the water added; the tank started with $${a}$ gallons.`,
                `这只是加入的水；水箱起初就有 $${a}$ 加仑。`,
              ),
              why(
                (a + d) * n,
                `This counts the starting $${a}$ gallons once per hour; it is there only once.`,
                `这里每小时都算了一次起始的 $${a}$ 加仑；它只应算一次。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the model.** The same amount is added each hour, so the model is linear, not exponential.${steps(`f(n) = ${a} + ${d}n`)}**Step 2: the output.**${steps(`f(${n}) = ${a} + ${d * n} = ${answer}`)}**Check.** Hour by hour: $${range(
                n + 1,
              )
                .map((i) => a + d * i)
                .join(" \\to ")}$.`,
              `**第一步：模型。** 每小时加入相同的量，所以模型是线性的，不是指数的。${steps(`f(n) = ${a} + ${d}n`)}**第二步：输出。**${steps(`f(${n}) = ${a} + ${d * n} = ${answer}`)}**检验。** 逐小时计算：$${range(
                n + 1,
              )
                .map((i) => a + d * i)
                .join(" \\to ")}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A town of $1000$ grows by $10\\%$ a year, so $f(t) = 1000(1.1)^{t}$ and $f(2) = 1210$. Another town of $1000$ grows by $100$ a year, so $g(t) = 1000 + 100t$ and $g(2) = 1200$.\n\nCheck: $1000 \\to 1100 \\to 1210$ multiplies by $1.1$ each year, while $1000 \\to 1100 \\to 1200$ adds $100$ each year.\n\nIn this lesson we choose between a linear and an exponential model from the description of a change, and use the chosen model to compute outputs.",
    "一个城镇有 $1000$ 人，每年增长 $10\\%$，所以 $f(t) = 1000(1.1)^{t}$，$f(2) = 1210$。另一个城镇有 $1000$ 人，每年增加 $100$ 人，所以 $g(t) = 1000 + 100t$，$g(2) = 1200$。\n\n检验：$1000 \\to 1100 \\to 1210$ 每年乘 $1.1$，而 $1000 \\to 1100 \\to 1200$ 每年加 $100$。\n\n本课我们根据变化的描述在线性模型和指数模型之间作出选择，并用所选模型求输出。",
  ),
};

// ---------------------------------------------------------------------------
// Travel

/** reasoningAboutMultiLegTravel totals the legs of a trip and finds the speed a remaining leg needs. */
export const reasoningAboutMultiLegTravel: TopicDef = {
  ...topic(
    "reasoning-about-multi-leg-travel",
    t("Reasoning About Multi-Leg Travel", "关于多段行程的推理"),
    t(
      "Find total time and average speed of a trip with legs at different speeds, and the speed a remaining leg needs.",
      "求各段速度不同的行程的总时间和平均速度，以及剩余路段所需的速度。",
    ),
    ["further-speed-distance-time"],
    ["6.RP.A.3b"],
    [
      kp(
        "average-speed-over-the-whole-trip",
        t("Average speed over the whole trip", "全程的平均速度"),
        t(
          "Each leg has its own distance, speed and time, related by $d = rt$. The average speed of the trip is the total distance over the total time, and not the average of the two speeds, because the slower leg lasts longer. So find each leg's missing quantity first, then add distances and add times.\n\n> **Watch out.** Driving $60$ miles at $30$ miles per hour and $60$ miles at $60$ miles per hour takes $2 + 1 = 3$ hours, so the average speed is $\\frac{120}{3} = 40$, not $\\frac{30 + 60}{2} = 45$.",
          "每一段都有自己的路程、速度和时间，满足 $d = rt$。全程的平均速度是总路程除以总时间，而不是两个速度的平均，因为较慢的一段用时更长。所以先求每段缺少的量，再把路程相加、时间相加。\n\n> **注意。** 以 $30$ 英里/时行驶 $60$ 英里，再以 $60$ 英里/时行驶 $60$ 英里，共用 $2 + 1 = 3$ 小时，所以平均速度是 $\\frac{120}{3} = 40$，不是 $\\frac{30 + 60}{2} = 45$。",
        ),
        (rng) => {
          const r1 = rng.pick([20, 30, 40, 45, 50, 60]);
          const r2 = rng.pick([20, 30, 40, 45, 50, 60, 70].filter((v) => v !== r1));
          const t1 = rng.int(1, 5);
          const t2 = rng.int(1, 5);
          const d1 = r1 * t1;
          const d2 = r2 * t2;
          const form = rng.int(0, 1);
          if (form === 0) {
            return numberProblem({
              prompt: t(
                `A driver goes $${d1}$ miles at $${r1}$ miles per hour and then $${d2}$ miles at $${r2}$ miles per hour. What is the average speed for the whole trip, in miles per hour?`,
                `一名司机以 $${r1}$ 英里/时行驶 $${d1}$ 英里，再以 $${r2}$ 英里/时行驶 $${d2}$ 英里。全程的平均速度是多少英里/时？`,
              ),
              answer: Q.of(d1 + d2, t1 + t2),
              mistakes: [
                why(
                  Q.of(r1 + r2, 2),
                  `This averages the two speeds; the legs last $${t1}$ and $${t2}$ hours, so divide the total distance by the total time.`,
                  `这是两个速度的平均；两段分别用 $${t1}$ 和 $${t2}$ 小时，应以总路程除以总时间。`,
                ),
                why(d1 + d2, `This is the total distance, not a speed.`, `这是总路程，不是速度。`),
                why(t1 + t2, `This is the total time, not a speed.`, `这是总时间，不是速度。`),
                why(
                  Q.of(d1 + d2, 2),
                  `This divides the distance by the $2$ legs; divide by the $${t1 + t2}$ hours.`,
                  `这里用路程除以了 $2$ 段；应除以 $${t1 + t2}$ 小时。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: the time of each leg.** The average speed is total distance over total time. The legs take $\\frac{${d1}}{${r1}} = ${t1}$ and $\\frac{${d2}}{${r2}} = ${t2}$ hours.\n\n**Step 2: total distance over total time.**${steps(`\\frac{${d1} + ${d2}}{${t1} + ${t2}} = ${fr(d1 + d2, t1 + t2)}`)}**Check.** $${fr(d1 + d2, t1 + t2)} \\cdot ${t1 + t2} = ${d1 + d2}$, the whole distance.`,
                `**第一步：每段的时间。** 平均速度是总路程除以总时间。两段分别用 $\\frac{${d1}}{${r1}} = ${t1}$ 和 $\\frac{${d2}}{${r2}} = ${t2}$ 小时。\n\n**第二步：总路程除以总时间。**${steps(`\\frac{${d1} + ${d2}}{${t1} + ${t2}} = ${fr(d1 + d2, t1 + t2)}`)}**检验。** $${fr(d1 + d2, t1 + t2)} \\cdot ${t1 + t2} = ${d1 + d2}$，正是全程。`,
              ),
            });
          }
          return numberProblem({
            prompt: t(
              `A driver's trip has two legs: $${t1}$ hours at $${r1}$ kilometers per hour, then $${d2}$ kilometers at $${r2}$ kilometers per hour. How many hours does the whole trip take?`,
              `一名司机的行程分两段：以 $${r1}$ 千米/时开 $${t1}$ 小时，再以 $${r2}$ 千米/时开 $${d2}$ 千米。全程用多少小时？`,
            ),
            answer: t1 + t2,
            mistakes: [
              why(
                t1 + d2,
                `This adds the second leg's distance as if it were hours; its time is $\\frac{${d2}}{${r2}}$.`,
                `这里把第二段的路程当成小时加了进去；它的时间是 $\\frac{${d2}}{${r2}}$。`,
              ),
              why(
                Q.of(d1 + d2, r1 + r2),
                `This divides the total distance by the sum of the speeds; find each leg's time separately.`,
                `这里用总路程除以两个速度之和；应分别求每段的时间。`,
              ),
              why(t2, `This is the second leg alone; add the $${t1}$ hours of the first.`, `这只是第二段；还要加上第一段的 $${t1}$ 小时。`),
              why(
                Q.of(d1 + d2, r1),
                `This drives the whole way at $${r1}$; the second leg is at $${r2}$.`,
                `这是全程都按 $${r1}$ 行驶；第二段的速度是 $${r2}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the second leg's time.** The first leg's time is given, and the second's comes from distance over speed: $\\frac{${d2}}{${r2}} = ${t2}$.\n\n**Step 2: add.** $${t1} + ${t2} = ${t1 + t2}$ hours.\n\n**Check.** $${r2} \\cdot ${t2} = ${d2}$, the second leg's distance.`,
              `**第一步：第二段的时间。** 第一段的时间已知，第二段的时间等于路程除以速度：$\\frac{${d2}}{${r2}} = ${t2}$。\n\n**第二步：相加。** $${t1} + ${t2} = ${t1 + t2}$ 小时。\n\n**检验。** $${r2} \\cdot ${t2} = ${d2}$，正是第二段的路程。`,
            ),
          });
        },
      ),
      kp(
        "the-speed-a-remaining-leg-needs",
        t("The speed a remaining leg needs", "剩余路段所需的速度"),
        t(
          "A goal for the whole trip fixes what is left for the rest. Subtract the distance already covered from the total distance, and the time already used from the time allowed. The speed needed is what remains of the distance over what remains of the time, which may be well above the planned average.\n\n> **Watch out.** To cover $200$ miles in $4$ hours after $2$ hours at $40$ miles per hour, $120$ miles remain for $2$ hours, so the speed needed is $60$, not the average $\\frac{200}{4} = 50$.",
          "全程的目标决定了剩余路段的要求。从总路程中减去已走的路程，从允许的时间中减去已用的时间。所需速度就是剩余路程除以剩余时间，它可能比计划的平均速度高得多。\n\n> **注意。** 要在 $4$ 小时内走完 $200$ 英里，已以 $40$ 英里/时走了 $2$ 小时，剩下 $120$ 英里要在 $2$ 小时内走完，所需速度是 $60$，不是平均速度 $\\frac{200}{4} = 50$。",
        ),
        (rng) => {
          const r1 = rng.pick([30, 40, 45, 50, 55, 60]);
          const t1 = rng.int(1, 3);
          const left = rng.int(1, 4);
          const r2 = rng.pick([30, 40, 50, 55, 60, 65, 70, 75]);
          const total = r1 * t1 + r2 * left;
          const hours = t1 + left;
          return numberProblem({
            prompt: t(
              `A trip of $${total}$ miles must take $${hours}$ hours. The first $${t1}$ hour${t1 === 1 ? "" : "s"} are driven at $${r1}$ miles per hour. What speed, in miles per hour, is needed for the rest of the trip?`,
              `一段 $${total}$ 英里的行程必须在 $${hours}$ 小时内完成。前 $${t1}$ 小时以 $${r1}$ 英里/时行驶。其余路程需要多少英里/时的速度？`,
            ),
            answer: r2,
            mistakes: [
              why(
                Q.of(total, hours),
                `This is the average speed for the whole trip; the first $${t1}$ hour${t1 === 1 ? " was" : "s were"} slower or faster, so the rest needs its own speed.`,
                `这是全程的平均速度；前 $${t1}$ 小时的速度不同，所以剩余路程需要单独计算速度。`,
              ),
              why(
                Q.of(2 * total - r1 * hours, hours),
                `This treats the planned average as the average of the two speeds; the legs last different times.`,
                `这是把计划的平均速度当作两个速度的平均；两段用时不同。`,
              ),
              why(
                r2 + r1,
                `This adds the first speed; the speed needed is the remaining distance over the remaining time.`,
                `这里加上了第一段的速度；所需速度是剩余路程除以剩余时间。`,
              ),
              why(
                total - r1 * t1,
                `This is the remaining distance, not a speed; divide it by the $${left}$ hour${left === 1 ? "" : "s"} left.`,
                `这是剩余路程，不是速度；还要除以剩下的 $${left}$ 小时。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: what remains.** Only the rest of the trip is at the unknown speed.${steps(`${total} - ${r1} \\cdot ${t1} = ${total - r1 * t1}`, `${hours} - ${t1} = ${left}`)}**Step 2: the speed.**${steps(left === 1 ? `${total - r1 * t1} \\div 1 = ${r2}` : `\\frac{${total - r1 * t1}}{${left}} = ${r2}`)}**Check.** $${r1} \\cdot ${t1} + ${r2} \\cdot ${left} = ${r1 * t1} + ${r2 * left} = ${total}$ miles in $${hours}$ hours.`,
              `**第一步：剩余部分。** 只有剩余路程才用未知的速度。${steps(`${total} - ${r1} \\cdot ${t1} = ${total - r1 * t1}`, `${hours} - ${t1} = ${left}`)}**第二步：速度。**${steps(left === 1 ? `${total - r1 * t1} \\div 1 = ${r2}` : `\\frac{${total - r1 * t1}}{${left}} = ${r2}`)}**检验。** $${r1} \\cdot ${t1} + ${r2} \\cdot ${left} = ${r1 * t1} + ${r2 * left} = ${total}$ 英里，用时 $${hours}$ 小时。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A driver goes $120$ miles at $40$ miles per hour, then $100$ miles at $50$ miles per hour. The legs take $\\frac{120}{40} = 3$ and $\\frac{100}{50} = 2$ hours, so the average speed is $\\frac{220}{5} = 44$ miles per hour, not $\\frac{40 + 50}{2} = 45$.\n\nCheck: $44 \\cdot 5 = 220 = 120 + 100$.\n\nIn this lesson we find each leg's distance, speed or time from $d = rt$, total the legs for the time or the average speed of a trip, and find the speed a remaining leg needs.",
    "一名司机以 $40$ 英里/时行驶 $120$ 英里，再以 $50$ 英里/时行驶 $100$ 英里。两段分别用 $\\frac{120}{40} = 3$ 和 $\\frac{100}{50} = 2$ 小时，所以平均速度是 $\\frac{220}{5} = 44$ 英里/时，不是 $\\frac{40 + 50}{2} = 45$。\n\n检验：$44 \\cdot 5 = 220 = 120 + 100$。\n\n本课我们由 $d = rt$ 求每段的路程、速度或时间，把各段合起来求行程的时间或平均速度，并求剩余路段所需的速度。",
  ),
};

// ---------------------------------------------------------------------------
// Percentages

/** reasoningFromMultiStagePercentages applies percent changes in sequence and works back from a final amount. */
export const reasoningFromMultiStagePercentages: TopicDef = {
  ...topic(
    "reasoning-from-multi-stage-percentages",
    t("Reasoning From Multi-Stage Percentages", "由多阶段百分比推理"),
    t(
      "Apply percent changes one after another, each to the amount left by the one before, and work back from a final amount to the original.",
      "依次进行百分比变化，每次都作用在上一步的结果上；并由最终金额反推原值。",
    ),
    ["applying-percentages-in-succession"],
    ["7.RP.A.3"],
    [
      kp(
        "changes-applied-in-order",
        t("Changes applied in order", "依次进行的变化"),
        t(
          "A second percent applies to the amount after the first, not to the original. So a $20\\%$ rise followed by a $20\\%$ fall does not return to the start: $100 \\to 120 \\to 96$. Each change is one multiplication, by $1 + p$ for a rise and $1 - p$ for a fall, so simply adding the percentages gives the wrong answer.\n\n> **Watch out.** A $10\\%$ discount and then a $10\\%$ tax on $\\$200$ give $200 \\cdot 0.9 = 180$ and $180 \\cdot 1.1 = 198$, not $\\$200$: the tax is $10\\%$ of $180$, not of $200$.",
          "第二个百分比作用在第一步之后的金额上，而不是原值。所以先涨 $20\\%$ 再跌 $20\\%$ 并不会回到起点：$100 \\to 120 \\to 96$。每次变化就是一次乘法，上涨乘 $1 + p$，下跌乘 $1 - p$，所以简单地把百分比相加会得到错误答案。\n\n> **注意。** $\\$200$ 先打 $10\\%$ 的折，再加 $10\\%$ 的税，得 $200 \\cdot 0.9 = 180$，$180 \\cdot 1.1 = 198$，不是 $\\$200$：税是 $180$ 的 $10\\%$，而不是 $200$ 的。",
        ),
        (rng) => {
          const a = rng.pick([10, 20, 25, 50]);
          const b = rng.pick([10, 20, 25, 50].filter((v) => v !== a));
          const base = 400 * rng.int(1, 5);
          const riseFirst = rng.bool();
          const first = base + (base * (riseFirst ? a : -a)) / 100;
          const final = first + (first * (riseFirst ? -b : b)) / 100;
          const context = rng.pick([
            t("A jacket", "一件夹克"),
            t("A bicycle", "一辆自行车"),
            t("A television", "一台电视机"),
            t("A sofa", "一张沙发"),
          ]);
          return numberProblem({
            prompt: t(
              `${context.en} priced at $\\$${base}$ is ${riseFirst ? `marked up $${a}\\%$` : `discounted $${a}\\%$`}, and the new price is then ${riseFirst ? `discounted $${b}\\%$` : `marked up $${b}\\%$`}. What is the final price, in dollars?`,
              `${context["zh-CN"]}原价 $\\$${base}$，先${riseFirst ? `涨价 $${a}\\%$` : `打折降价 $${a}\\%$`}，然后在新价格上再${riseFirst ? `降价 $${b}\\%$` : `涨价 $${b}\\%$`}。最终价格是多少美元？`,
            ),
            answer: Q.of(Math.round(final * 100), 100),
            mistakes: [
              why(
                Q.of(base * (100 + (riseFirst ? a - b : b - a)), 100),
                `This combines the percents into one change on the original price; the second percent applies to $\\$${first}$.`,
                `这是把两个百分比合并成对原价的一次变化；第二个百分比作用在 $\\$${first}$ 上。`,
              ),
              why(
                base,
                `This assumes the two changes cancel; the second is a percent of $\\$${first}$, not of $\\$${base}$.`,
                `这是认为两次变化互相抵消；第二次是 $\\$${first}$ 的百分比，而不是 $\\$${base}$ 的。`,
              ),
              why(first, `This is the price after the first change only.`, `这只是第一次变化后的价格。`),
              why(
                Q.of(base * (riseFirst ? b : a), 100),
                `This is the amount of the $${riseFirst ? b : a}\\%$ discount on the original price, not a price.`,
                `这是按原价计算的 $${riseFirst ? b : a}\\%$ 折扣金额，不是价格。`,
              ),
            ].filter(firsts),
            form: "decimal",
            solution: t(
              `**Step 1: the first change.**${steps(`${base} \\cdot ${(100 + (riseFirst ? a : -a)) / 100} = ${first}`)}**Step 2: the second change, on the new price.**${steps(`${first} \\cdot ${(100 + (riseFirst ? -b : b)) / 100} = ${final}`)}**Check.** $${b}\\%$ of $${first}$ is $${(first * b) / 100}$, and $${first} ${riseFirst ? "-" : "+"} ${(first * b) / 100} = ${final}$.`,
              `**第一步：第一次变化。**${steps(`${base} \\cdot ${(100 + (riseFirst ? a : -a)) / 100} = ${first}`)}**第二步：在新价格上进行第二次变化。**${steps(`${first} \\cdot ${(100 + (riseFirst ? -b : b)) / 100} = ${final}`)}**检验。** $${first}$ 的 $${b}\\%$ 是 $${(first * b) / 100}$，$${first} ${riseFirst ? "-" : "+"} ${(first * b) / 100} = ${final}$。`,
            ),
          });
        },
      ),
      kp(
        "back-from-a-final-amount",
        t("Back from a final amount", "由最终金额反推"),
        t(
          "To undo a percent change, divide by its factor instead of reversing the percent. If a price after a $25\\%$ discount is $\\$60$, the original was $\\frac{60}{0.75} = 80$, while adding back $25\\%$ of $60$ gives $75$. With several stages, divide by each factor in turn, in any order, since multiplying is commutative.\n\n> **Watch out.** After a $20\\%$ rise a price is $\\$96$; the original is $\\frac{96}{1.2} = 80$, not $96 - 0.2 \\cdot 96 = 76.80$, because the $20\\%$ was taken of $80$.",
          "要还原百分比变化，应除以它的倍数，而不是把百分比反过来用。打 $25\\%$ 折后价格是 $\\$60$，原价是 $\\frac{60}{0.75} = 80$，而把 $60$ 加上它的 $25\\%$ 得到的是 $75$。有多个阶段时，依次除以各个倍数，顺序不限，因为乘法可交换。\n\n> **注意。** 上涨 $20\\%$ 后价格是 $\\$96$，原价是 $\\frac{96}{1.2} = 80$，不是 $96 - 0.2 \\cdot 96 = 76.80$，因为那 $20\\%$ 是按 $80$ 计算的。",
        ),
        (rng) => {
          const a = rng.pick([10, 20, 25, 50]);
          const b = rng.pick([5, 8, 10, 20, 25]);
          const base = 100 * rng.int(1, 12);
          const after = (base * (100 - a)) / 100;
          const final = (after * (100 + b)) / 100;
          const tax = rng.bool();
          if (tax) {
            return numberProblem({
              prompt: t(
                `After a $${a}\\%$ discount and then a $${b}\\%$ sales tax on the discounted price, a customer pays $${money(Math.round(final * 100))}$. What was the original price, in dollars?`,
                `先打折 $${a}\\%$，再按折后价加收 $${b}\\%$ 的销售税，顾客支付 $${money(Math.round(final * 100))}$。原价是多少美元？`,
              ),
              answer: base,
              mistakes: [
                why(
                  Q.of(Math.round(final * (100 + a - b)), 100),
                  `This reverses the percents on the final price; the discount and the tax were percents of other amounts, so divide by each factor.`,
                  `这是把百分比反过来作用在最终价格上；折扣和税是按其他金额计算的，应依次除以各个倍数。`,
                ),
                why(
                  Q.of(Math.round(final * 10000), 100 * (100 + a - b)),
                  `This divides by one combined factor; the stages multiply by $${(100 - a) / 100}$ and $${(100 + b) / 100}$, not by $${(100 + b - a) / 100}$.`,
                  `这是除以一个合并的倍数；两个阶段分别乘 $${(100 - a) / 100}$ 和 $${(100 + b) / 100}$，而不是乘 $${(100 + b - a) / 100}$。`,
                ),
                why(
                  after,
                  `This undoes the tax only; the discounted price still has to be divided by $${(100 - a) / 100}$.`,
                  `这只还原了税；折后价还要除以 $${(100 - a) / 100}$。`,
                ),
                why(Math.round(final), `This is about the amount paid, not the original price.`, `这大约是支付的金额，不是原价。`),
              ].filter(firsts),
              form: "decimal",
              solution: t(
                `**Step 1: undo the tax.** Each stage multiplied by a factor, so undo each by dividing by it.${steps(`\\frac{${final}}{${(100 + b) / 100}} = ${after}`)}**Step 2: undo the discount.**${steps(`\\frac{${after}}{${(100 - a) / 100}} = ${base}`)}**Check.** $${base} \\cdot ${(100 - a) / 100} = ${after}$ and $${after} \\cdot ${(100 + b) / 100} = ${final}$.`,
                `**第一步：还原税。** 每个阶段都乘了一个倍数，所以用除以倍数来还原。${steps(`\\frac{${final}}{${(100 + b) / 100}} = ${after}`)}**第二步：还原折扣。**${steps(`\\frac{${after}}{${(100 - a) / 100}} = ${base}`)}**检验。** $${base} \\cdot ${(100 - a) / 100} = ${after}$，$${after} \\cdot ${(100 + b) / 100} = ${final}$。`,
              ),
            });
          }
          return numberProblem({
            prompt: t(
              `A price falls by $${a}\\%$, to $${money(Math.round(after * 100))}$. What was the price before the fall, in dollars?`,
              `价格下跌 $${a}\\%$，变为 $${money(Math.round(after * 100))}$。下跌前的价格是多少美元？`,
            ),
            answer: base,
            mistakes: [
              why(
                Q.of(Math.round(after * (100 + a)), 100),
                `This adds back $${a}\\%$ of the new price; the $${a}\\%$ was taken of the old price, so divide by $${(100 - a) / 100}$.`,
                `这是把新价格的 $${a}\\%$ 加回去；那 $${a}\\%$ 是按旧价格计算的，应除以 $${(100 - a) / 100}$。`,
              ),
              why(
                Q.of(Math.round(after * (100 - a)), 100),
                `This takes another $${a}\\%$ off; going back raises the price.`,
                `这里又减去了 $${a}\\%$；反推时价格应变高。`,
              ),
              why(
                after + a,
                `This adds $${a}$ dollars; $${a}\\%$ is a share of the old price, not a number of dollars.`,
                `这里加的是 $${a}$ 美元；$${a}\\%$ 是旧价格的一部分，不是美元数。`,
              ),
              why(after, `This is the price after the fall.`, `这是下跌后的价格。`),
            ].filter(firsts),
            form: "decimal",
            solution: t(
              `**Step 1: the factor.** The new price is $1 - ${a / 100} = ${(100 - a) / 100}$ of the old; adding $${a}\\%$ of the new price would use the wrong base.\n\n**Step 2: divide by it.**${steps(`\\frac{${after}}{${(100 - a) / 100}} = ${base}`)}**Check.** $${a}\\%$ of $${base}$ is $${(base * a) / 100}$, and $${base} - ${(base * a) / 100} = ${after}$.`,
              `**第一步：倍数。** 新价格是旧价格的 $1 - ${a / 100} = ${(100 - a) / 100}$；加上新价格的 $${a}\\%$ 用错了基准。\n\n**第二步：除以倍数。**${steps(`\\frac{${after}}{${(100 - a) / 100}} = ${base}`)}**检验。** $${base}$ 的 $${a}\\%$ 是 $${(base * a) / 100}$，$${base} - ${(base * a) / 100} = ${after}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A price of $\\$200$ rises $10\\%$ and then falls $10\\%$: $200 \\cdot 1.1 = 220$ and $220 \\cdot 0.9 = 198$, so the price ends at $\\$198$, below the start.\n\nCheck: working back, $\\frac{198}{0.9} = 220$ and $\\frac{220}{1.1} = 200$, the original price.\n\nIn this lesson we apply percent changes one after another, each to the amount left by the one before, and divide by the factors to work back from a final amount.",
    "价格 $\\$200$ 先涨 $10\\%$ 再跌 $10\\%$：$200 \\cdot 1.1 = 220$，$220 \\cdot 0.9 = 198$，所以最终价格是 $\\$198$，低于起点。\n\n检验：反推，$\\frac{198}{0.9} = 220$，$\\frac{220}{1.1} = 200$，正是原价。\n\n本课我们依次进行百分比变化，每次作用在上一步的结果上；并除以各个倍数，由最终金额反推。",
  ),
};

// ---------------------------------------------------------------------------
// Converted units

/** applyingConvertedLengths uses a converted length to count pieces or find a cost. */
export const applyingConvertedLengths: TopicDef = {
  ...topic(
    "applying-converted-lengths",
    t("Applying Converted Lengths", "运用换算后的长度"),
    t(
      "Convert a length to the unit of the question, then count how many pieces it makes or how much it costs.",
      "把长度换算成题目所用的单位，再算能分成几段或要花多少钱。",
    ),
    ["unit-conversions-using-base-units-of-length"],
    ["5.MD.A.1", "6.RP.A.3d"],
    [
      kp(
        "pieces-cut-from-a-converted-length",
        t("Pieces cut from a converted length", "由换算后的长度裁成几段"),
        t(
          "A length and a piece given in different units cannot be divided directly. Convert one to match the other: $1$ foot is $12$ inches, $1$ yard is $3$ feet and $1$ meter is $100$ centimeters. Then divide, and if there is a remainder, keep only the whole pieces, because a leftover shorter than one piece is not a piece.\n\n> **Watch out.** A cord $5$ feet long makes $60 \\div 8 = 7.5$ pieces of $8$ inches, so only $7$ whole pieces: the last $4$ inches are not a piece.",
          "单位不同的总长和每段长度不能直接相除。把其中一个换算成另一个的单位：$1$ 英尺是 $12$ 英寸，$1$ 码是 $3$ 英尺，$1$ 米是 $100$ 厘米。然后相除；如果有余数，只算完整的段，因为比一段短的余料不算一段。\n\n> **注意。** $5$ 英尺长的绳子按每段 $8$ 英寸裁，$60 \\div 8 = 7.5$，所以只有 $7$ 段完整的：最后的 $4$ 英寸不算一段。",
        ),
        (rng) => {
          const [big, small, factor] = rng.pick([
            [t("feet", "英尺"), t("inches", "英寸"), 12],
            [t("yards", "码"), t("feet", "英尺"), 3],
            [t("meters", "米"), t("centimeters", "厘米"), 100],
            [t("yards", "码"), t("inches", "英寸"), 36],
          ] as const);
          const piece = factor === 3 ? rng.int(2, 5) : factor === 100 ? rng.pick([15, 20, 30, 40, 60]) : rng.pick([4, 5, 7, 8, 9, 10]);
          const L = rng.int(3, 15);
          const total = L * factor;
          const answer = Math.floor(total / piece);
          const left = total - answer * piece;
          return numberProblem({
            prompt: t(
              `A cord is $${L}$ ${big.en} long. How many whole pieces, each $${piece}$ ${small.en} long, can be cut from it?`,
              `一根绳长 $${L}$ ${big["zh-CN"]}。可以从中裁出多少段长为 $${piece}$ ${small["zh-CN"]}的完整绳段？`,
            ),
            answer,
            mistakes: [
              Math.floor(L / piece)
                ? why(
                    Math.floor(L / piece),
                    `This divides $${L}$ by $${piece}$ without converting; the cord is $${total}$ ${small.en}.`,
                    `这里没有换算就用 $${L}$ 除以 $${piece}$；绳长是 $${total}$ ${small["zh-CN"]}。`,
                  )
                : why(L, `This is the length in ${big.en}, not a number of pieces.`, `这是以${big["zh-CN"]}为单位的长度，不是段数。`),
              why(
                L * piece,
                `This multiplies the length by the piece size; the number of pieces comes from dividing.`,
                `这里用长度乘每段长度；段数要用除法求。`,
              ),
              why(
                answer + 1,
                `$${answer + 1}$ pieces need $${(answer + 1) * piece}$ ${small.en}, more than the $${total}$ in the cord.`,
                `$${answer + 1}$ 段需要 $${(answer + 1) * piece}$ ${small["zh-CN"]}，超过了绳长 $${total}$。`,
              ),
              why(
                total,
                `This is the length of the cord in ${small.en}, not a number of pieces.`,
                `这是以${small["zh-CN"]}为单位的绳长，不是段数。`,
              ),
              why(
                Math.max(1, answer - 1),
                `$${answer - 1}$ pieces leave $${total - (answer - 1) * piece}$ ${small.en}, enough for one more piece.`,
                `$${answer - 1}$ 段后还剩 $${total - (answer - 1) * piece}$ ${small["zh-CN"]}，还能再裁一段。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: convert.** Put both lengths in ${small.en}: $${L} \\cdot ${factor} = ${total}$.\n\n**Step 2: divide and keep whole pieces.** $${total} \\div ${piece}$ gives $${answer}$ whole pieces${left ? `, with $${left}$ ${small.en} left over` : ""}.\n\n**Check.** $${answer} \\cdot ${piece}${left ? ` + ${left}` : ""} = ${total}$${left ? `, and the leftover $${left}$ is shorter than one piece` : ""}.`,
              `**第一步：换算。** 使两个长度都以${small["zh-CN"]}为单位：$${L} \\cdot ${factor} = ${total}$。\n\n**第二步：相除，只算完整的段。** $${total} \\div ${piece}$ 得 $${answer}$ 段完整的绳段${left ? `，余下 $${left}$ ${small["zh-CN"]}` : ""}。\n\n**检验。** $${answer} \\cdot ${piece}${left ? ` + ${left}` : ""} = ${total}$${left ? `，余下的 $${left}$ 比一段短` : ""}。`,
            ),
          });
        },
      ),
      kp(
        "a-cost-priced-in-another-unit",
        t("A cost priced in another unit", "用另一单位计价的费用"),
        t(
          "When a length is measured in one unit and priced in another, convert the length to the priced unit before multiplying. If fence sells by the yard, a run of $48$ feet is $\\frac{48}{3} = 16$ yards. At $\\$5$ a yard it costs $\\$80$. Multiplying $48$ by $5$ prices each foot as if it were a yard.\n\n> **Watch out.** Ribbon at $\\$2$ per foot: $36$ inches is $\\frac{36}{12} = 3$ feet and costs $\\$6$, not $36 \\cdot 2 = 72$ dollars.",
          "长度用一种单位测量、却用另一种单位计价时，要先把长度换算成计价单位再相乘。如果栅栏按码出售，$48$ 英尺是 $\\frac{48}{3} = 16$ 码。每码 $\\$5$，共 $\\$80$。用 $48$ 乘 $5$ 就是把每英尺当成一码来计价了。\n\n> **注意。** 丝带每英尺 $\\$2$：$36$ 英寸是 $\\frac{36}{12} = 3$ 英尺，要 $\\$6$，不是 $36 \\cdot 2 = 72$ 美元。",
        ),
        (rng) => {
          const [big, small, factor] = rng.pick([
            [t("yard", "码"), t("feet", "英尺"), 3],
            [t("foot", "英尺"), t("inches", "英寸"), 12],
            [t("meter", "米"), t("centimeters", "厘米"), 100],
          ] as const);
          const units = rng.int(4, 30);
          const price = rng.int(2, 15);
          const total = units * factor;
          const answer = units * price;
          const thing = rng.pick([t("Fencing", "栅栏"), t("Ribbon", "丝带"), t("Fabric trim", "布边"), t("Cable", "电缆")]);
          return numberProblem({
            prompt: t(
              `${thing.en} costs $\\$${price}$ per ${big.en}. What is the cost, in dollars, of $${total}$ ${small.en} of it?`,
              `${thing["zh-CN"]}每${big["zh-CN"]} $\\$${price}$。$${total}$ ${small["zh-CN"]}要多少美元？`,
            ),
            answer,
            mistakes: [
              why(
                total * price,
                `This prices each of the $${total}$ ${small.en} as if it were a ${big.en}.`,
                `这是把 $${total}$ ${small["zh-CN"]}中的每一个都按一${big["zh-CN"]}计价了。`,
              ),
              why(
                units,
                `This is the length in ${big.en === "foot" ? "feet" : `${big.en}s`}, not the cost; multiply it by the price.`,
                `这是以${big["zh-CN"]}为单位的长度，不是费用；还要乘单价。`,
              ),
              why(
                Q.of(price * 100, factor),
                `This does not use the length $${total}$; the cost is the converted length times the price.`,
                `这里没有用到长度 $${total}$；费用是换算后的长度乘单价。`,
              ),
              why(total + price, `This adds the length and the price; the cost is a product.`, `这里把长度和单价相加了；费用是乘积。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: convert to the priced unit.** The price is per ${big.en}: $\\frac{${total}}{${factor}} = ${units}$.\n\n**Step 2: the cost.** $${units} \\cdot ${price} = ${answer}$ dollars.\n\n**Check.** $\\frac{${answer}}{${price}} = ${units}$, and $${units} \\cdot ${factor} = ${total}$ ${small.en}.`,
              `**第一步：换算成计价单位。** 价格按每${big["zh-CN"]}计：$\\frac{${total}}{${factor}} = ${units}$。\n\n**第二步：费用。** $${units} \\cdot ${price} = ${answer}$ 美元。\n\n**检验。** $\\frac{${answer}}{${price}} = ${units}$，且 $${units} \\cdot ${factor} = ${total}$ ${small["zh-CN"]}。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A rope $4$ yards long is cut into pieces $5$ feet long. In feet the rope is $4 \\cdot 3 = 12$, and $12 \\div 5$ gives $2$ whole pieces with $2$ feet left over.\n\nCheck: $2 \\cdot 5 + 2 = 12$, and the $2$ feet left are shorter than a piece.\n\nIn this lesson we convert a length to the unit of the question, then count the whole pieces it makes or find its cost at a price per unit.",
    "一根 $4$ 码长的绳子裁成每段 $5$ 英尺。以英尺计绳长 $4 \\cdot 3 = 12$，$12 \\div 5$ 得 $2$ 段完整的，余下 $2$ 英尺。\n\n检验：$2 \\cdot 5 + 2 = 12$，余下的 $2$ 英尺比一段短。\n\n本课我们把长度换算成题目所用的单位，再数出能裁成的完整段数，或按单价求费用。",
  ),
};

/** reasoningWithDerivedTravelRates derives a speed from a trip, converts it, and uses it for another trip. */
export const reasoningWithDerivedTravelRates: TopicDef = {
  ...topic(
    "reasoning-with-derived-travel-rates",
    t("Reasoning With Derived Travel Rates", "运用推导出的行进速度推理"),
    t(
      "Derive a speed from one trip, convert its units where needed, and use it to find the distance or time of another trip.",
      "由一段行程推导出速度，必要时换算单位，再用它求另一段行程的路程或时间。",
    ),
    ["speed-distance-time"],
    ["6.RP.A.3b", "6.RP.A.3d"],
    [
      kp(
        "a-rate-from-one-trip-used-on-another",
        t("A rate from one trip used on another", "把一段行程的速度用于另一段"),
        t(
          "Often the rate is not given but follows from a first trip: speed is distance over time. Find that rate, keeping the time in a single unit, and then use it for the second trip. A walker covering $3$ miles in $45$ minutes goes $\\frac{3}{45} = \\frac{1}{15}$ of a mile per minute, so $5$ miles takes $75$ minutes.\n\n> **Watch out.** At $2$ miles in $30$ minutes, the pace is $15$ minutes per mile, so $6$ miles take $6 \\cdot 15 = 90$ minutes, not $30 + 4 = 34$.",
          "速度常常不直接给出，而要从第一段行程算出：速度等于路程除以时间。求出这个速度（时间用同一单位），再用于第二段行程。步行者 $45$ 分钟走 $3$ 英里，每分钟走 $\\frac{3}{45} = \\frac{1}{15}$ 英里，所以走 $5$ 英里要 $75$ 分钟。\n\n> **注意。** $30$ 分钟走 $2$ 英里，每英里 $15$ 分钟，所以 $6$ 英里要 $6 \\cdot 15 = 90$ 分钟，不是 $30 + 4 = 34$ 分钟。",
        ),
        (rng) => {
          const per = rng.pick([5, 6, 8, 10, 12, 15, 20]);
          const d1 = rng.int(2, 9);
          const t1 = d1 * per;
          const d2 = rng.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12].filter((v) => v !== d1));
          const t2 = d2 * per;
          const thing = rng.pick([
            t("A walker", "一名步行者"),
            t("A runner", "一名跑步者"),
            t("A cyclist", "一名骑手"),
            t("A rowing crew", "一支赛艇队"),
          ]);
          if (rng.bool()) {
            return numberProblem({
              prompt: t(
                `${thing.en} covers $${d1}$ miles in $${t1}$ minutes. At the same rate, how many minutes does it take to cover $${d2}$ miles?`,
                `${thing["zh-CN"]} $${t1}$ 分钟行进 $${d1}$ 英里。按同样的速度，行进 $${d2}$ 英里要多少分钟？`,
              ),
              answer: t2,
              mistakes: [
                why(
                  Q.of(t1 * d1, d2),
                  `This scales the time the wrong way: more miles take more time, so multiply by $\\frac{${d2}}{${d1}}$.`,
                  `这里时间缩放的方向反了：路程越长用时越多，应乘 $\\frac{${d2}}{${d1}}$。`,
                ),
                why(
                  t1 + d2 - d1,
                  `This adds the extra miles as minutes; each mile takes $${per}$ minutes.`,
                  `这里把多出的英里数当成分钟加上了；每英里要 $${per}$ 分钟。`,
                ),
                why(per, `This is the time for one mile, not for $${d2}$.`, `这是走一英里的时间，不是 $${d2}$ 英里的。`),
                why(t2 + per, `This is the time for $${d2 + 1}$ miles.`, `这是走 $${d2 + 1}$ 英里的时间。`),
              ].filter(firsts),
              solution: t(
                `**Step 1: the rate.** The first trip gives it: $\\frac{${t1}}{${d1}} = ${per}$ minutes per mile.\n\n**Step 2: the second trip.** $${d2}$ miles take $${d2} \\cdot ${per} = ${t2}$ minutes.\n\n**Check.** $\\frac{${t2}}{${d2}} = ${per}$, the same pace as the first trip.`,
                `**第一步：速度。** 由第一段行程得：每英里 $\\frac{${t1}}{${d1}} = ${per}$ 分钟。\n\n**第二步：第二段行程。** $${d2}$ 英里要 $${d2} \\cdot ${per} = ${t2}$ 分钟。\n\n**检验。** $\\frac{${t2}}{${d2}} = ${per}$，与第一段的速度相同。`,
              ),
            });
          }
          return numberProblem({
            prompt: t(
              `${thing.en} covers $${d1}$ miles in $${t1}$ minutes. At the same rate, how many miles are covered in $${t2}$ minutes?`,
              `${thing["zh-CN"]} $${t1}$ 分钟行进 $${d1}$ 英里。按同样的速度，$${t2}$ 分钟行进多少英里？`,
            ),
            answer: d2,
            mistakes: [
              why(
                Q.of(t2, d1),
                `This divides the time by the first trip's miles; divide it by the pace, $${per}$ minutes per mile.`,
                `这里用时间除以第一段的英里数；应除以每英里的用时 $${per}$ 分钟。`,
              ),
              why(
                t2 - t1 + d1,
                `This adds the extra minutes as miles; each mile takes $${per}$ minutes.`,
                `这里把多出的分钟数当成英里加上了；每英里要 $${per}$ 分钟。`,
              ),
              why(per, `This is the pace in minutes per mile, not a distance.`, `这是每英里的用时，不是路程。`),
              why(
                d2 + 1,
                `$${d2 + 1}$ miles would take $${(d2 + 1) * per}$ minutes, not $${t2}$.`,
                `$${d2 + 1}$ 英里要 $${(d2 + 1) * per}$ 分钟，不是 $${t2}$ 分钟。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the rate.** The first trip gives it: $\\frac{${t1}}{${d1}} = ${per}$ minutes per mile.\n\n**Step 2: the second trip.** $${t2}$ minutes cover $\\frac{${t2}}{${per}} = ${d2}$ miles.\n\n**Check.** $${d2} \\cdot ${per} = ${t2}$ minutes.`,
              `**第一步：速度。** 由第一段行程得：每英里 $\\frac{${t1}}{${d1}} = ${per}$ 分钟。\n\n**第二步：第二段行程。** $${t2}$ 分钟行进 $\\frac{${t2}}{${per}} = ${d2}$ 英里。\n\n**检验。** $${d2} \\cdot ${per} = ${t2}$ 分钟。`,
            ),
          });
        },
      ),
      kp(
        "converting-a-derived-rate",
        t("Converting a derived rate", "换算推导出的速度"),
        t(
          "A rate per minute becomes a rate per hour by multiplying by $60$, since an hour holds $60$ minutes and so covers $60$ times as much. A rate per hour becomes a rate per minute by dividing by $60$. Check by asking whether the answer should be bigger or smaller: a longer time covers more distance.\n\n> **Watch out.** $4$ miles in $10$ minutes is $4 \\cdot 6 = 24$ miles per hour, since an hour holds six $10$-minute intervals; $4 \\cdot 10 = 40$ multiplies by the minutes instead.",
          "每分钟的速度乘 $60$ 就是每小时的速度，因为一小时有 $60$ 分钟，走的路程是 $60$ 倍。每小时的速度除以 $60$ 就是每分钟的速度。可以这样检验：答案应该更大还是更小？时间越长，路程越多。\n\n> **注意。** $10$ 分钟行驶 $4$ 英里，速度是 $4 \\cdot 6 = 24$ 英里/时，因为一小时有六个 $10$ 分钟；$4 \\cdot 10 = 40$ 乘的是分钟数。",
        ),
        (rng) => {
          const m = rng.pick([10, 12, 15, 20, 30]);
          const j = rng.int(Math.ceil(m / 2), Math.floor((m * 3) / 2));
          const d = j;
          const mph = (j * 60) / m;
          if (rng.bool()) {
            return numberProblem({
              prompt: t(
                `A train goes $${d}$ miles in $${m}$ minutes at a steady speed. What is its speed in miles per hour?`,
                `一列火车匀速行驶，$${m}$ 分钟行驶 $${d}$ 英里。它的速度是多少英里/时？`,
              ),
              answer: mph,
              mistakes: [
                why(
                  Q.of(d, m),
                  `This is the speed in miles per minute; an hour is $60$ minutes, so multiply by $60$.`,
                  `这是每分钟的英里数；一小时是 $60$ 分钟，还要乘 $60$。`,
                ),
                why(
                  d * m,
                  `This multiplies by the minutes; multiply by the number of $${m}$-minute intervals in an hour, $${60 / m}$.`,
                  `这里乘的是分钟数；应乘一小时中 $${m}$ 分钟的个数 $${60 / m}$。`,
                ),
                why(
                  Q.of(d * m, 60),
                  `This converts the wrong way: an hour is longer than $${m}$ minutes, so the train goes farther in it.`,
                  `这里换算方向反了：一小时比 $${m}$ 分钟长，火车在一小时内走得更远。`,
                ),
                why(
                  mph + d,
                  `An hour covers $${60 / m}$ times $${d}$ miles, not one interval more.`,
                  `一小时行驶的是 $${d}$ 英里的 $${60 / m}$ 倍，不是多加一段。`,
                ),
              ].filter(firsts),
              solution: t(
                `**Step 1: intervals in an hour.** An hour holds $\\frac{60}{${m}} = ${60 / m}$ intervals of $${m}$ minutes.\n\n**Step 2: the distance in an hour.** It covers that many times the distance: $${d} \\cdot ${60 / m} = ${mph}$ miles per hour.\n\n**Check.** $${mph} \\cdot ${fr(m, 60)} = ${d}$ miles in $${m}$ minutes.`,
                `**第一步：一小时中的段数。** 一小时包含 $\\frac{60}{${m}} = ${60 / m}$ 个 $${m}$ 分钟。\n\n**第二步：一小时的路程。** 路程是这个倍数：$${d} \\cdot ${60 / m} = ${mph}$ 英里/时。\n\n**检验。** $${mph} \\cdot ${fr(m, 60)} = ${d}$，正是 $${m}$ 分钟的路程。`,
              ),
            });
          }
          const speed = mph;
          const minutes = m;
          const answer = (speed * minutes) / 60;
          return numberProblem({
            prompt: t(
              `A train travels at $${speed}$ miles per hour. How many miles does it go in $${minutes}$ minutes?`,
              `一列火车以 $${speed}$ 英里/时的速度行驶。$${minutes}$ 分钟行驶多少英里？`,
            ),
            answer,
            mistakes: [
              why(speed * minutes, `This treats the $${minutes}$ minutes as hours.`, `这是把 $${minutes}$ 分钟当成小时了。`),
              why(
                Q.of(speed, minutes),
                `This divides the speed by the minutes; multiply by the time in hours, $${fr(minutes, 60)}$.`,
                `这里用速度除以分钟数；应乘以小时为单位的时间 $${fr(minutes, 60)}$。`,
              ),
              why(
                speed,
                `This is the distance in a whole hour; $${minutes}$ minutes is only $${fr(minutes, 60)}$ of an hour.`,
                `这是一整小时的路程；$${minutes}$ 分钟只是 $${fr(minutes, 60)}$ 小时。`,
              ),
              why(
                answer + minutes,
                `This adds the minutes to the distance; the distance is the speed times the time.`,
                `这里把分钟数加到了路程上；路程是速度乘时间。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: convert the time.** The rate is per hour and the time is in minutes: $${minutes}$ minutes is $${fr(minutes, 60)}$ of an hour.\n\n**Step 2: the distance.** $${speed} \\cdot ${fr(minutes, 60)} = ${answer}$ miles.\n\n**Check.** An hour holds $${60 / minutes}$ such intervals, and $${answer} \\cdot ${60 / minutes} = ${speed}$ miles.`,
              `**第一步：换算时间。** 速度以小时计，时间以分钟计：$${minutes}$ 分钟是 $${fr(minutes, 60)}$ 小时。\n\n**第二步：路程。** $${speed} \\cdot ${fr(minutes, 60)} = ${answer}$ 英里。\n\n**检验。** 一小时有 $${60 / minutes}$ 个这样的时段，$${answer} \\cdot ${60 / minutes} = ${speed}$ 英里。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A cyclist rides $6$ miles in $24$ minutes, a pace of $\\frac{24}{6} = 4$ minutes per mile. At that pace $15$ miles take $15 \\cdot 4 = 60$ minutes, so the speed is $15$ miles per hour.\n\nCheck: an hour holds $\\frac{60}{24} = 2.5$ intervals of $24$ minutes, and $6 \\cdot 2.5 = 15$ miles.\n\nIn this lesson we derive a rate from one trip, convert it between minutes and hours, and use it to find the distance or time of another trip.",
    "一名骑手 $24$ 分钟骑 $6$ 英里，每英里 $\\frac{24}{6} = 4$ 分钟。按这个速度，$15$ 英里要 $15 \\cdot 4 = 60$ 分钟，所以速度是 $15$ 英里/时。\n\n检验：一小时包含 $\\frac{60}{24} = 2.5$ 个 $24$ 分钟，$6 \\cdot 2.5 = 15$ 英里。\n\n本课我们由一段行程推导出速度，在分钟和小时之间换算，并用它求另一段行程的路程或时间。",
  ),
};

/** usingConvertedUnitsOfArea prices or covers an area measured in another unit. */
export const usingConvertedUnitsOfArea: TopicDef = {
  ...topic(
    "using-converted-units-of-area",
    t("Using Converted Units of Area", "运用换算后的面积单位"),
    t(
      "Find the cost or the number of tiles for a region when its area is measured in one unit and sold or covered in another.",
      "面积用一种单位测量、却用另一种单位出售或铺设时，求费用或地砖的块数。",
    ),
    ["converting-units-of-area-to-larger-units"],
    ["5.MD.A.1", "6.G.A.1"],
    [
      kp(
        "pricing-an-area-in-another-unit",
        t("Pricing an area in another unit", "用另一单位为面积计价"),
        t(
          "Area units convert by the square of the length factor: $1$ yard is $3$ feet, so $1$ square yard is $3 \\cdot 3 = 9$ square feet. A floor of $18$ feet by $12$ feet has an area of $216$ square feet, which is $\\frac{216}{9} = 24$ square yards. Dividing by $3$ is the common mistake, since it uses the length factor.\n\n> **Watch out.** $27$ square feet is $\\frac{27}{9} = 3$ square yards, not $\\frac{27}{3} = 9$: a square yard is $3$ feet by $3$ feet.",
          "面积单位按长度换算系数的平方换算：$1$ 码是 $3$ 英尺，所以 $1$ 平方码是 $3 \\cdot 3 = 9$ 平方英尺。$18$ 英尺乘 $12$ 英尺的地面面积是 $216$ 平方英尺，即 $\\frac{216}{9} = 24$ 平方码。除以 $3$ 是常见错误，因为它用的是长度系数。\n\n> **注意。** $27$ 平方英尺是 $\\frac{27}{9} = 3$ 平方码，不是 $\\frac{27}{3} = 9$：$1$ 平方码是 $3$ 英尺乘 $3$ 英尺。",
        ),
        (rng) => {
          const yl = rng.int(2, 10);
          const yw = rng.int(2, 8);
          const price = rng.int(3, 25);
          const L = 3 * yl;
          const W = 3 * yw;
          const area = L * W;
          const yards = yl * yw;
          const answer = yards * price;
          const thing = rng.pick([t("Carpet", "地毯"), t("Sod", "草皮"), t("Flooring", "地板")]);
          return numberProblem({
            prompt: t(
              `A room measures $${L}$ feet by $${W}$ feet. ${thing.en} costs $\\$${price}$ per square yard. What is the cost, in dollars, of covering the whole room?`,
              `一个房间长 $${L}$ 英尺，宽 $${W}$ 英尺。${thing["zh-CN"]}每平方码 $\\$${price}$。铺满整个房间要多少美元？`,
            ),
            answer,
            mistakes: [
              why(
                area * price,
                `This prices each square foot as a square yard; convert the $${area}$ square feet first.`,
                `这是把每平方英尺按一平方码计价了；应先换算 $${area}$ 平方英尺。`,
              ),
              why(
                Q.of(area * price, 3),
                `This divides by $3$, the length factor; a square yard is $3 \\cdot 3 = 9$ square feet.`,
                `这里除以了长度系数 $3$；$1$ 平方码是 $3 \\cdot 3 = 9$ 平方英尺。`,
              ),
              why(
                yards,
                `This is the area in square yards, not the cost; multiply by $\\$${price}$.`,
                `这是以平方码为单位的面积，不是费用；还要乘 $\\$${price}$。`,
              ),
              why(
                2 * (L + W) * price,
                `This uses the perimeter, $${2 * (L + W)}$ feet; covering the floor needs the area.`,
                `这里用的是周长 $${2 * (L + W)}$ 英尺；铺满地面要用面积。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the area in square yards.** The price is per square yard, and a square yard is $3 \\cdot 3 = 9$ square feet.${steps(`${L} \\cdot ${W} = ${area}`, `\\frac{${area}}{9} = ${yards}`)}**Step 2: the cost.**${steps(`${yards} \\cdot ${price} = ${answer}`)}**Check.** The room is $${yl}$ yards by $${yw}$ yards, and $${yl} \\cdot ${yw} = ${yards}$ square yards.`,
              `**第一步：以平方码计的面积。** 价格按每平方码计，而 $1$ 平方码是 $3 \\cdot 3 = 9$ 平方英尺。${steps(`${L} \\cdot ${W} = ${area}`, `\\frac{${area}}{9} = ${yards}`)}**第二步：费用。**${steps(`${yards} \\cdot ${price} = ${answer}`)}**检验。** 房间长 $${yl}$ 码、宽 $${yw}$ 码，$${yl} \\cdot ${yw} = ${yards}$ 平方码。`,
            ),
          });
        },
      ),
      kp(
        "tiles-measured-in-a-smaller-unit",
        t("Tiles measured in a smaller unit", "以较小单位度量的地砖"),
        t(
          "To count the tiles covering a region, make the two measures use one unit. Either convert both lengths and divide the areas, or find how many tiles fit along each side and multiply. A floor $6$ feet by $4$ feet with $6$-inch tiles has $12$ tiles along one side and $8$ along the other, for $96$ tiles.\n\n> **Watch out.** A square foot holds $2 \\cdot 2 = 4$ tiles with $6$-inch sides, not $2$: the tiles fit twice along and twice across.",
          "要数铺满一个区域的地砖块数，先让两个量用同一单位。可以换算两个长度后把面积相除，也可以求每条边能放几块再相乘。$6$ 英尺乘 $4$ 英尺的地面，用边长 $6$ 英寸的地砖，一边放 $12$ 块，另一边放 $8$ 块，共 $96$ 块。\n\n> **注意。** $1$ 平方英尺能放 $2 \\cdot 2 = 4$ 块边长 $6$ 英寸的地砖，不是 $2$ 块：横向放两块，纵向也放两块。",
        ),
        (rng) => {
          const side = rng.pick([3, 4, 6, 12]);
          const L = rng.int(2, 15);
          const W = rng.int(2, 12);
          const along = (12 / side) * L;
          const across = (12 / side) * W;
          const answer = along * across;
          return numberProblem({
            prompt: t(
              `A floor measures $${L}$ feet by $${W}$ feet. How many square tiles with sides of $${side}$ inches are needed to cover it exactly?`,
              `地面长 $${L}$ 英尺，宽 $${W}$ 英尺。恰好铺满它需要多少块边长为 $${side}$ 英寸的正方形地砖？`,
            ),
            answer,
            mistakes: [
              why(
                Q.of(L * W, side),
                `This divides square feet by inches without converting; a foot is $12$ inches.`,
                `这里没有换算就用平方英尺除以英寸；$1$ 英尺是 $12$ 英寸。`,
              ),
              why(
                Q.of(L * W * 12, side),
                `This converts only one side to inches; both sides change, so a square foot is $144$ square inches.`,
                `这里只把一条边换算成了英寸；两条边都要换算，$1$ 平方英尺是 $144$ 平方英寸。`,
              ),
              why(L * W * side, `This multiplies by the tile side; the count comes from dividing.`, `这里乘了地砖边长；块数要用除法求。`),
              why(
                along + across,
                `This adds the tiles along the two sides; the rows and columns multiply.`,
                `这里把两条边上的块数相加了；行数和列数应相乘。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: tiles along each side.** A foot holds $\\frac{12}{${side}} = ${12 / side}$ tiles.${steps(`${L} \\cdot ${12 / side} = ${along}`, `${W} \\cdot ${12 / side} = ${across}`)}**Step 2: multiply.**${steps(`${along} \\cdot ${across} = ${answer}`)}**Check.** In square inches the floor is $${12 * L} \\cdot ${12 * W} = ${144 * L * W}$ and a tile is $${side * side}$, and $\\frac{${144 * L * W}}{${side * side}} = ${answer}$.`,
              `**第一步：每条边的块数。** $1$ 英尺能放 $\\frac{12}{${side}} = ${12 / side}$ 块。${steps(`${L} \\cdot ${12 / side} = ${along}`, `${W} \\cdot ${12 / side} = ${across}`)}**第二步：相乘。**${steps(`${along} \\cdot ${across} = ${answer}`)}**检验。** 以平方英寸计，地面是 $${12 * L} \\cdot ${12 * W} = ${144 * L * W}$，每块地砖是 $${side * side}$，$\\frac{${144 * L * W}}{${side * side}} = ${answer}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A room $12$ feet by $9$ feet has an area of $108$ square feet. A square yard is $3 \\cdot 3 = 9$ square feet, so the room is $\\frac{108}{9} = 12$ square yards.\n\nCheck: in yards the room is $4$ by $3$, and $4 \\cdot 3 = 12$.\n\nIn this lesson we convert areas by the square of the length factor to price a region or to count the tiles that cover it.",
    "一个房间长 $12$ 英尺、宽 $9$ 英尺，面积是 $108$ 平方英尺。$1$ 平方码是 $3 \\cdot 3 = 9$ 平方英尺，所以房间面积是 $\\frac{108}{9} = 12$ 平方码。\n\n检验：以码计房间长 $4$、宽 $3$，$4 \\cdot 3 = 12$。\n\n本课我们按长度系数的平方换算面积，为一个区域计价，或数出铺满它的地砖块数。",
  ),
};

// ---------------------------------------------------------------------------
// Money with rounding

/** solvingOneAndTwoStepMoneyProblemsWithRoundedAmounts estimates with rounded prices and rounds a count of packages up. */
export const solvingOneAndTwoStepMoneyProblemsWithRoundedAmounts: TopicDef = {
  ...topic(
    "solving-one-and-two-step-money-problems-with-rounded-amounts",
    t("Solving One- and Two-Step Money Problems With Rounded Amounts", "解含凑整金额的一两步货币问题"),
    t(
      "Estimate a bill by rounding each price as stated, and buy whole packages by rounding a quotient up.",
      "按要求把每个价格凑整来估算账单，并通过把商向上取整来购买整包商品。",
    ),
    ["rounding-up-decimals"],
    ["4.OA.A.3", "5.NBT.B.7"],
    [
      kp(
        "estimating-with-rounded-prices",
        t("Estimating with rounded prices", "用凑整的价格估算"),
        t(
          "To estimate a bill, round each price first, as the question says, and then compute with the easy numbers. If $\\$3.89$ and $\\$7.15$ are rounded to the nearest dollar, the estimate is $4 + 7 = 11$. Rounding the exact total at the end is a different process and can give a different answer.\n\n> **Watch out.** Three items at $\\$2.40$ round to $3 \\cdot 2 = 6$ dollars, while the exact total $\\$7.20$ rounds to $7$: when the question says to round each price, round before multiplying.",
          "估算账单时，先按题目的要求把每个价格凑整，再用简单的数计算。如果把 $\\$3.89$ 和 $\\$7.15$ 凑整到最接近的美元，估算结果是 $4 + 7 = 11$。最后才对精确总额凑整是另一种做法，结果可能不同。\n\n> **注意。** 三件单价 $\\$2.40$ 的商品，先凑整得 $3 \\cdot 2 = 6$ 美元，而精确总额 $\\$7.20$ 凑整得 $7$：题目要求把每个价格凑整时，要先凑整再相乘。",
        ),
        (rng) => {
          const a = rng.int(1, 9) * 100 + rng.pick([15, 25, 35, 45, 55, 65, 75, 85, 95]);
          const b = rng.int(3, 19) * 100 + rng.pick([12, 29, 39, 49, 59, 69, 79, 89, 99]);
          const qty = rng.int(2, 6);
          const round = (c: number) => Math.round(c / 100);
          const answer = qty * round(a) + round(b);
          const exact = qty * a + b;
          return numberProblem({
            prompt: t(
              `A shopper buys $${qty}$ notebooks at $${money(a)}$ each and a backpack at $${money(b)}$. Rounding each price to the nearest dollar before computing, what is the estimated total, in dollars?`,
              `一位顾客买 $${qty}$ 本单价 $${money(a)}$ 的笔记本和一个 $${money(b)}$ 的背包。先把每个价格凑整到最接近的美元再计算，估算的总额是多少美元？`,
            ),
            answer,
            mistakes: [
              why(round(a) + round(b), `This counts one notebook; there are $${qty}$.`, `这里只算了一本笔记本；共有 $${qty}$ 本。`),
              why(
                qty * Math.floor(a / 100) + Math.floor(b / 100),
                `This drops the cents of every price; rounding to the nearest dollar can round up.`,
                `这里把每个价格的美分都舍去了；凑整到最接近的美元也可能进一。`,
              ),
              why(
                qty * Math.ceil(a / 100) + Math.ceil(b / 100),
                `This rounds every price up; rounding to the nearest dollar can round down.`,
                `这里把每个价格都向上取整了；凑整到最接近的美元也可能舍去。`,
              ),
              why(
                Q.of(exact, 100),
                `This is the exact total, not the estimate from rounded prices.`,
                `这是精确总额，不是用凑整价格得到的估算。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: round each price.** As the question asks, $${money(a)}$ becomes $\\$${round(a)}$ and $${money(b)}$ becomes $\\$${round(b)}$.\n\n**Step 2: compute with the rounded prices.** ${"$"}${qty} \\cdot ${round(a)} + ${round(b)} = ${answer}${"$"}.\n\n**Check.** The exact total is $${money(exact)}$, close to the estimate $\\$${answer}$.`,
              `**第一步：把每个价格凑整。** 按题目要求，$${money(a)}$ 变成 $\\$${round(a)}$，$${money(b)}$ 变成 $\\$${round(b)}$。\n\n**第二步：用凑整后的价格计算。** $${qty} \\cdot ${round(a)} + ${round(b)} = ${answer}$。\n\n**检验。** 精确总额是 $${money(exact)}$，与估算的 $\\$${answer}$ 相近。`,
            ),
          });
        },
      ),
      kp(
        "buying-whole-packages",
        t("Buying whole packages", "购买整包"),
        t(
          "Things sold in whole packages force the quotient to be rounded, and the situation decides the direction. Enough for everyone means rounding up, so $26$ items in packs of $8$ need $4$ packs, since $3$ packs hold only $24$. How many can be afforded means rounding down, since a partial item cannot be bought.\n\n> **Watch out.** $50$ cups in packs of $12$ need $5$ packs, not $4$: $50 \\div 12$ is about $4.2$, and $4$ packs hold only $48$ cups.",
          "按整包出售的商品要求对商取整，方向由情境决定。要保证够用就向上取整，所以 $26$ 件、每包 $8$ 件，需要 $4$ 包，因为 $3$ 包只有 $24$ 件。问买得起多少时要向下取整，因为买不了零头。\n\n> **注意。** $50$ 个杯子、每包 $12$ 个，需要 $5$ 包，不是 $4$ 包：$50 \\div 12$ 约为 $4.2$，$4$ 包只有 $48$ 个。",
        ),
        (rng) => {
          if (rng.bool()) {
            const pack = rng.pick([6, 8, 10, 12, 15, 24]);
            const need = pack * rng.int(2, 9) + rng.int(1, pack - 1);
            const packs = Math.ceil(need / pack);
            const cents = rng.int(2, 12) * 100 + rng.pick([0, 25, 50, 75]);
            const cost = packs * cents;
            return numberProblem({
              prompt: t(
                `Markers come in packs of $${pack}$, at $${money(cents)}$ per pack. A teacher needs $${need}$ markers. What is the least possible cost, in dollars?`,
                `马克笔每包 $${pack}$ 支，每包 $${money(cents)}$。一位老师需要 $${need}$ 支。最少要花多少美元？`,
              ),
              answer: Q.of(cost, 100),
              mistakes: [
                why(
                  Q.of((packs - 1) * cents, 100),
                  `This buys $${packs - 1}$ packs, which hold only $${(packs - 1) * pack}$ markers.`,
                  `这是买 $${packs - 1}$ 包，只有 $${(packs - 1) * pack}$ 支。`,
                ),
                why(
                  Q.of(need * cents, 100 * pack),
                  `This pays for part of a pack; markers are sold only in whole packs.`,
                  `这里买了不足一包的部分；马克笔只能整包购买。`,
                ),
                why(Q.of(need * cents, 100), `This prices each marker as a whole pack.`, `这是把每支马克笔都按一整包计价了。`),
                why(
                  Q.of((packs + 1) * cents, 100),
                  `This buys $${packs + 1}$ packs; $${packs}$ already hold $${packs * pack}$ markers.`,
                  `这是买 $${packs + 1}$ 包；$${packs}$ 包已有 $${packs * pack}$ 支。`,
                ),
              ].filter(firsts),
              form: "decimal",
              solution: t(
                `**Step 1: the number of packs.** Everyone must be supplied, so round the quotient up: $${need} \\div ${pack}$ needs $${packs}$ packs, since $${packs - 1}$ packs hold only $${(packs - 1) * pack}$.\n\n**Step 2: the cost.** ${"$"}${packs} \\cdot ${money(cents)} = ${money(cost)}${"$"}.\n\n**Check.** $${packs} \\cdot ${pack} = ${packs * pack}$ markers, at least the $${need}$ needed.`,
                `**第一步：包数。** 必须够用，所以把商向上取整：$${need} \\div ${pack}$ 需要 $${packs}$ 包，因为 $${packs - 1}$ 包只有 $${(packs - 1) * pack}$ 支。\n\n**第二步：费用。** $${packs} \\cdot ${money(cents)} = ${money(cost)}$。\n\n**检验。** $${packs} \\cdot ${pack} = ${packs * pack}$ 支，不少于所需的 $${need}$ 支。`,
              ),
            });
          }
          const price = rng.int(2, 9) * 100 + rng.pick([25, 50, 75]);
          const n = rng.int(3, 12);
          const budget = (n * price + rng.int(1, price - 1)) / 100;
          const budgetText = budget.toFixed(2);
          return numberProblem({
            prompt: t(
              `Tickets cost $${money(price)}$ each. How many tickets can be bought with $\\$${budgetText}$?`,
              `门票每张 $${money(price)}$。用 $\\$${budgetText}$ 能买多少张门票？`,
            ),
            answer: n,
            mistakes: [
              why(
                n + 1,
                `$${n + 1}$ tickets cost $${money((n + 1) * price)}$, more than $\\$${budgetText}$.`,
                `$${n + 1}$ 张门票要 $${money((n + 1) * price)}$，超过了 $\\$${budgetText}$。`,
              ),
              why(
                n - 1,
                `After $${n - 1}$ tickets, $${money(Math.round(budget * 100) - (n - 1) * price)}$ is left, enough for one more.`,
                `买 $${n - 1}$ 张后还剩 $${money(Math.round(budget * 100) - (n - 1) * price)}$，还能再买一张。`,
              ),
              why(
                Math.round(budget),
                `This is the amount of money in dollars, not a number of tickets.`,
                `这是以美元计的钱数，不是门票张数。`,
              ),
              why(
                Math.ceil(budget / 2),
                `This divides by $2$; divide by the price, $${money(price)}$.`,
                `这里除以了 $2$；应除以单价 $${money(price)}$。`,
              ),
            ].filter(firsts),
            form: "integer",
            solution: t(
              `**Step 1: divide.** Divide the money by the price: $${budgetText} \\div ${(price / 100).toFixed(2)}$ is a little above $${n}$.\n\n**Step 2: round down.** A part of a ticket cannot be bought, so $${n}$ tickets can be bought.\n\n**Check.** $${n}$ tickets cost $${money(n * price)}$ and $${n + 1}$ cost $${money((n + 1) * price)}$, so only $${n}$ fit within $\\$${budgetText}$.`,
              `**第一步：相除。** 用钱数除以单价：$${budgetText} \\div ${(price / 100).toFixed(2)}$ 略大于 $${n}$。\n\n**第二步：向下取整。** 买不了半张门票，所以能买 $${n}$ 张。\n\n**检验。** $${n}$ 张要 $${money(n * price)}$，$${n + 1}$ 张要 $${money((n + 1) * price)}$，所以 $\\$${budgetText}$ 只够买 $${n}$ 张。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A shopper buys $3$ pens at $\\$1.89$ each and a binder at $\\$4.25$. Rounding each price to the nearest dollar, the estimate is $3 \\cdot 2 + 4 = 10$ dollars. Pens also come in packs of $6$, and $20$ pens need $4$ packs, since $3$ packs hold only $18$.\n\nCheck: the exact bill is $3 \\cdot 1.89 + 4.25 = 9.92$, close to $10$, and $4 \\cdot 6 = 24$ pens cover the $20$.\n\nIn this lesson we estimate a bill by rounding each price as stated, and round a quotient up or down to buy whole packages or items.",
    "一位顾客买 $3$ 支单价 $\\$1.89$ 的笔和一个 $\\$4.25$ 的文件夹。把每个价格凑整到最接近的美元，估算为 $3 \\cdot 2 + 4 = 10$ 美元。笔也按每包 $6$ 支出售，$20$ 支需要 $4$ 包，因为 $3$ 包只有 $18$ 支。\n\n检验：精确账单是 $3 \\cdot 1.89 + 4.25 = 9.92$，接近 $10$；$4 \\cdot 6 = 24$ 支，够 $20$ 支。\n\n本课我们按要求把每个价格凑整来估算账单，并把商向上或向下取整来购买整包或整件商品。",
  ),
};

/** actFundamentalsReasoningDataTopics lists the data and quantity reasoning topics of ACT Math Fundamentals. */
export const actFundamentalsReasoningDataTopics: readonly TopicDef[] = [
  interpretingCompletedTwoWayTables,
  trackingADataChange,
  countingFavorableOutcomesInAConstructedSampleSpace,
  countingMembersFromVennData,
  reasoningFromStatedProbabilityRelationships,
  partitioningTotalsUsingRatios,
  computingTotalsFromStatedRates,
  selectingFunctionModelsAndOutputs,
  reasoningAboutMultiLegTravel,
  reasoningFromMultiStagePercentages,
  applyingConvertedLengths,
  reasoningWithDerivedTravelRates,
  usingConvertedUnitsOfArea,
  solvingOneAndTwoStepMoneyProblemsWithRoundedAmounts,
];

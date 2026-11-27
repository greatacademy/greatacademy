import type { KnowledgePointDef, Problem, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";

import { expressionProblem, numberProblem, say, steps, why } from "../problems.ts";

// ACT Math Fundamentals, data and modeling: amounts reduced by fractions in stages, the extreme data values a mean and
// median allow, counting by subtracting the cases that fail, and expressions for earnings from two sources or rates.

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

/** Mistake is a wrong value with what to say about it. */
type Mistake = ReturnType<typeof why>;

/** key writes a mistake's value so that equal values, whole or fractional, compare equal. */
const key = (m: Mistake) => (typeof m.value === "number" ? Q.of(m.value, 1) : m.value).toLatex();

/** firsts keeps the first mistake of each value. */
const firsts = (m: Mistake, i: number, all: readonly Mistake[]): boolean => all.findIndex((n) => key(n) === key(m)) === i;

/** factorial is n!. */
const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));

/** choose is the binomial coefficient C(n, k). */
const choose = (n: number, k: number): number => (k < 0 || k > n ? 0 : factorial(n) / (factorial(k) * factorial(n - k)));

// ---------------------------------------------------------------------------
// Multi-stage fractions

/** stageFractions are the fractions taken at each stage. */
const stageFractions: readonly Q[] = [Q.of(1, 2), Q.of(1, 3), Q.of(2, 3), Q.of(1, 4), Q.of(3, 4), Q.of(1, 5), Q.of(2, 5), Q.of(3, 8)];

/** Stages is a context of the multi-stage problems, written for amounts a (the start), f1 and f2. */
interface Stages {
  readonly en: (a: string, f1: string, f2: string) => string;
  readonly zh: (a: string, f1: string, f2: string) => string;
  readonly ask: Text;
  readonly start: Text;
}

const stageContexts: readonly Stages[] = [
  {
    en: (a, f1, f2) => `Maya had ${a}. She spent $${f1}$ of it on a jacket and then $${f2}$ of what remained on shoes.`,
    zh: (a, f1, f2) => `玛雅有 ${a}。她把其中的 $${f1}$ 花在一件夹克上，又把剩下的钱的 $${f2}$ 花在鞋子上。`,
    ask: t("How many dollars did she have left?", "她还剩多少美元？"),
    start: t("How many dollars did she have at first?", "她起初有多少美元？"),
  },
  {
    en: (a, f1, f2) =>
      `A tank held ${a}. On Monday $${f1}$ of the water was used, and on Tuesday $${f2}$ of the water left in the tank was used.`,
    zh: (a, f1, f2) => `一个水箱装有 ${a}。周一用掉了其中的 $${f1}$，周二又用掉了箱中剩余水量的 $${f2}$。`,
    ask: t("How many liters were left in the tank?", "水箱中还剩多少升水？"),
    start: t("How many liters did the tank hold at first?", "水箱起初装有多少升水？"),
  },
  {
    en: (a, f1, f2) =>
      `A class had ${a}. On the first day $${f1}$ of the pencils were handed out, and on the second day $${f2}$ of the remaining pencils were handed out.`,
    zh: (a, f1, f2) => `一个班级有 ${a}。第一天发出了其中的 $${f1}$，第二天又发出了剩余铅笔的 $${f2}$。`,
    ask: t("How many pencils were left?", "还剩多少支铅笔？"),
    start: t("How many pencils did the class have at first?", "这个班级起初有多少支铅笔？"),
  },
];

/** amountText writes the starting amount of a context: "$120", "120 liters of water", "120 pencils". */
function amountText(i: number, a: string): Text {
  if (i === 0) return t(`$\\$${a}$`, `$${a}$ 美元`);
  if (i === 1) return t(`$${a}$ liters of water`, `$${a}$ 升水`);
  return t(`$${a}$ pencils`, `$${a}$ 支铅笔`);
}

/** reasoningWithMultiStageFractionalAmounts follows an amount through two fractional reductions, forward and backward. */
export const reasoningWithMultiStageFractionalAmounts: TopicDef = {
  ...topic(
    "reasoning-with-multi-stage-fractional-amounts",
    t("Reasoning With Multi-Stage Fractional Amounts", "多阶段分数量的推理"),
    t(
      "Follow an amount through two stages, each removing a fraction of what is left, and work backward from what remains to the starting amount.",
      "跟踪一个量经过两个阶段的变化（每个阶段去掉剩余部分的一个分数），并由剩下的量倒推出起始量。",
    ),
    ["fractions-of-fractions"],
    ["7.NS.A.3"],
    [
      kp(
        "what-is-left-after-two-stages",
        t("What is left after two stages", "两个阶段后剩下多少"),
        t(
          "When the second fraction is taken of what remains, multiply by what is kept at each stage. If $\\frac{1}{3}$ of $\\$120$ is spent, $\\frac{2}{3}$ is kept: $\\$80$. If $\\frac{1}{4}$ of that is then spent, $\\frac{3}{4}$ of $\\$80$ is kept: $\\$60$. In one step, $120 \\cdot \\frac{2}{3} \\cdot \\frac{3}{4} = 60$. Subtracting $\\frac{1}{3} + \\frac{1}{4}$ of the original would treat both fractions as parts of $\\$120$.\n\n> **Watch out.** The second fraction is of what remained: $120\\left(1 - \\frac{1}{3} - \\frac{1}{4}\\right) = 50$ takes $\\frac{1}{4}$ of $\\$120$ instead of $\\frac{1}{4}$ of $\\$80$, and leaves $\\$10$ too little.",
          "第二个分数取的是剩余部分时，把每个阶段保留的比例相乘。$\\$120$ 花掉 $\\frac{1}{3}$，保留 $\\frac{2}{3}$：$\\$80$。再花掉其中的 $\\frac{1}{4}$，保留 $\\$80$ 的 $\\frac{3}{4}$：$\\$60$。合成一步就是 $120 \\cdot \\frac{2}{3} \\cdot \\frac{3}{4} = 60$。如果从原来的量中减去 $\\frac{1}{3} + \\frac{1}{4}$，就把两个分数都当成了 $\\$120$ 的一部分。\n\n> **注意。** 第二个分数取的是剩余部分：$120\\left(1 - \\frac{1}{3} - \\frac{1}{4}\\right) = 50$ 取的是 $\\$120$ 的 $\\frac{1}{4}$，而不是 $\\$80$ 的 $\\frac{1}{4}$，结果少了 $\\$10$。",
        ),
        (rng) => {
          const i = rng.int(0, stageContexts.length - 1);
          const ctx = stageContexts[i]!;
          const [f1, f2] = [rng.pick(stageFractions), rng.pick(stageFractions)];
          const unit = Number(f1.d * f2.d);
          const start = unit * rng.int(2, i === 0 ? 12 : 8) * (unit < 20 ? 2 : 1);
          const kept1 = Q.of(start).mul(Q.one.sub(f1));
          const left = kept1.mul(Q.one.sub(f2));
          const a = amountText(i, `${start}`);
          return numberProblem({
            prompt: t(
              `${ctx.en(a.en, f1.toLatex(), f2.toLatex())} ${ctx.ask.en}`,
              `${ctx.zh(a["zh-CN"], f1.toLatex(), f2.toLatex())}${ctx.ask["zh-CN"]}`,
            ),
            answer: left,
            mistakes: [
              why(
                Q.of(start).mul(Q.one.sub(f1).sub(f2)),
                `This takes both fractions of the starting $${start}$; the $${f2.toLatex()}$ is of what remained after the first stage, $${kept1.toLatex()}$.`,
                `这是把两个分数都取自起始量 $${start}$；$${f2.toLatex()}$ 取的是第一阶段后剩下的 $${kept1.toLatex()}$。`,
              ),
              why(
                kept1.mul(f2),
                `This is the amount taken in the second stage, $${f2.toLatex()}$ of $${kept1.toLatex()}$, not what is left.`,
                `这是第二阶段取走的量，即 $${kept1.toLatex()}$ 的 $${f2.toLatex()}$，不是剩下的量。`,
              ),
              why(
                kept1,
                `This is what is left after the first stage only; the second stage takes $${f2.toLatex()}$ of it.`,
                `这只是第一阶段后剩下的量；第二阶段还要取走其中的 $${f2.toLatex()}$。`,
              ),
              why(
                Q.of(start).mul(f1).mul(f2),
                `This multiplies the fractions taken; multiply by the fractions kept, $${Q.one.sub(f1).toLatex()}$ and $${Q.one.sub(f2).toLatex()}$.`,
                `这是把取走的分数相乘；应乘以保留的比例 $${Q.one.sub(f1).toLatex()}$ 和 $${Q.one.sub(f2).toLatex()}$。`,
              ),
            ]
              .filter((m) => (m.value as Q).sign() >= 0)
              .filter(firsts),
            solution: t(
              `**Step 1: the first stage.** Taking $${f1.toLatex()}$ keeps $1 - ${f1.toLatex()} = ${Q.one.sub(f1).toLatex()}$:${steps(`${start} \\cdot ${Q.one.sub(f1).toLatex()} = ${kept1.toLatex()}`)}**Step 2: the second stage.** Taking $${f2.toLatex()}$ of what remained keeps $1 - ${f2.toLatex()} = ${Q.one.sub(f2).toLatex()}$ of it:${steps(`${kept1.toLatex()} \\cdot ${Q.one.sub(f2).toLatex()} = ${left.toLatex()}`)}**Check.** In one step, $${start} \\cdot ${Q.one.sub(f1).toLatex()} \\cdot ${Q.one.sub(f2).toLatex()} = ${start} \\cdot ${Q.one.sub(f1).mul(Q.one.sub(f2)).toLatex()} = ${left.toLatex()}$.`,
              `**第一步：第一阶段。** 取走 $${f1.toLatex()}$，保留 $1 - ${f1.toLatex()} = ${Q.one.sub(f1).toLatex()}$：${steps(`${start} \\cdot ${Q.one.sub(f1).toLatex()} = ${kept1.toLatex()}`)}**第二步：第二阶段。** 取走剩余部分的 $${f2.toLatex()}$，保留其中的 $1 - ${f2.toLatex()} = ${Q.one.sub(f2).toLatex()}$：${steps(`${kept1.toLatex()} \\cdot ${Q.one.sub(f2).toLatex()} = ${left.toLatex()}`)}**检验。** 合成一步：$${start} \\cdot ${Q.one.sub(f1).toLatex()} \\cdot ${Q.one.sub(f2).toLatex()} = ${start} \\cdot ${Q.one.sub(f1).mul(Q.one.sub(f2)).toLatex()} = ${left.toLatex()}$。`,
            ),
          });
        },
      ),
      kp(
        "the-starting-amount-from-what-is-left",
        t("The starting amount from what is left", "由剩余量求起始量"),
        t(
          "Work backward by dividing by the fraction kept at each stage. If $\\$60$ is left after spending $\\frac{1}{3}$ and then $\\frac{1}{4}$ of the rest, then $\\frac{2}{3} \\cdot \\frac{3}{4} = \\frac{1}{2}$ of the start is left, so the start was $60 \\div \\frac{1}{2} = \\$120$. Check by going forward: $120 \\to 80 \\to 60$.\n\n> **Watch out.** Do not add the fractions back: $60\\left(1 + \\frac{1}{3} + \\frac{1}{4}\\right) = 95$, and going forward from $\\$95$ leaves only $\\$47.50$, not $\\$60$.",
          "倒推时，依次除以每个阶段保留的比例。花掉 $\\frac{1}{3}$、再花掉剩余部分的 $\\frac{1}{4}$ 后剩 $\\$60$，则剩下的是起始量的 $\\frac{2}{3} \\cdot \\frac{3}{4} = \\frac{1}{2}$，所以起始量为 $60 \\div \\frac{1}{2} = \\$120$。正向检验：$120 \\to 80 \\to 60$。\n\n> **注意。** 不要把分数加回去：$60\\left(1 + \\frac{1}{3} + \\frac{1}{4}\\right) = 95$，而从 $\\$95$ 正向算只剩 $\\$47.50$，不是 $\\$60$。",
        ),
        (rng) => {
          const i = rng.int(0, stageContexts.length - 1);
          const ctx = stageContexts[i]!;
          const [f1, f2] = [rng.pick(stageFractions), rng.pick(stageFractions)];
          const unit = Number(f1.d * f2.d);
          const start = unit * rng.int(2, i === 0 ? 12 : 8) * (unit < 20 ? 2 : 1);
          const keep = Q.one.sub(f1).mul(Q.one.sub(f2));
          const left = Q.of(start).mul(keep);
          const leftText =
            i === 0 ? t(`$\\$${left.toLatex()}$`, `$${left.toLatex()}$ 美元`) : t(`$${left.toLatex()}$`, `$${left.toLatex()}$`);
          const prompt =
            i === 0
              ? t(
                  `Maya spent $${f1.toLatex()}$ of her money on a jacket and then $${f2.toLatex()}$ of what remained on shoes. She had ${leftText.en} left. ${ctx.start.en}`,
                  `玛雅把她的钱的 $${f1.toLatex()}$ 花在一件夹克上，又把剩下的钱的 $${f2.toLatex()}$ 花在鞋子上，最后剩下 ${leftText["zh-CN"]}。${ctx.start["zh-CN"]}`,
                )
              : i === 1
                ? t(
                    `On Monday $${f1.toLatex()}$ of the water in a tank was used, and on Tuesday $${f2.toLatex()}$ of the water left was used. Then $${left.toLatex()}$ liters remained. ${ctx.start.en}`,
                    `周一用掉了水箱中水的 $${f1.toLatex()}$，周二又用掉了剩余水量的 $${f2.toLatex()}$，之后还剩 $${left.toLatex()}$ 升。${ctx.start["zh-CN"]}`,
                  )
                : t(
                    `On the first day $${f1.toLatex()}$ of a class's pencils were handed out, and on the second day $${f2.toLatex()}$ of the remaining pencils were handed out. Then $${left.toLatex()}$ pencils were left. ${ctx.start.en}`,
                    `第一天发出了班级铅笔的 $${f1.toLatex()}$，第二天又发出了剩余铅笔的 $${f2.toLatex()}$，之后还剩 $${left.toLatex()}$ 支。${ctx.start["zh-CN"]}`,
                  );
          return numberProblem({
            prompt,
            answer: start,
            mistakes: [
              why(
                left.mul(Q.one.add(f1).add(f2)),
                `This adds the fractions back to what is left; divide by the fraction kept, $${keep.toLatex()}$, instead.`,
                `这是把分数加回到剩余量上；应除以保留的比例 $${keep.toLatex()}$。`,
              ),
              ...(Q.one.sub(f1).sub(f2).sign() > 0
                ? [
                    why(
                      left.div(Q.one.sub(f1).sub(f2)),
                      `This treats both fractions as parts of the start; the $${f2.toLatex()}$ is of what remained after the first stage.`,
                      `这是把两个分数都当成起始量的一部分；$${f2.toLatex()}$ 取的是第一阶段后的剩余部分。`,
                    ),
                  ]
                : []),
              why(
                left.div(Q.one.sub(f1)),
                `This undoes only the first stage; also divide by $${Q.one.sub(f2).toLatex()}$ for the second.`,
                `这只还原了第一阶段；还要再除以 $${Q.one.sub(f2).toLatex()}$ 还原第二阶段。`,
              ),
              why(
                left.div(Q.one.sub(f2)),
                `This undoes only the second stage; also divide by $${Q.one.sub(f1).toLatex()}$ for the first.`,
                `这只还原了第二阶段；还要再除以 $${Q.one.sub(f1).toLatex()}$ 还原第一阶段。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the fraction of the start that is left.** Each stage keeps a fraction of what it is given:${steps(`${Q.one.sub(f1).toLatex()} \\cdot ${Q.one.sub(f2).toLatex()} = ${keep.toLatex()}`)}**Step 2: divide by it.**${steps(`${keep.toLatex()} \\cdot \\text{start} = ${left.toLatex()}`, `\\text{start} = ${left.toLatex()} \\div ${keep.toLatex()} = ${start}`)}**Check.** Going forward, $${start} \\cdot ${Q.one.sub(f1).toLatex()} = ${Q.of(start).mul(Q.one.sub(f1)).toLatex()}$ and $${Q.of(start).mul(Q.one.sub(f1)).toLatex()} \\cdot ${Q.one.sub(f2).toLatex()} = ${left.toLatex()}$.`,
              `**第一步：剩下的是起始量的几分之几。** 每个阶段保留它所得量的一部分：${steps(`${Q.one.sub(f1).toLatex()} \\cdot ${Q.one.sub(f2).toLatex()} = ${keep.toLatex()}`)}**第二步：除以这个比例。**${steps(`${keep.toLatex()} \\cdot \\text{起始量} = ${left.toLatex()}`, `\\text{起始量} = ${left.toLatex()} \\div ${keep.toLatex()} = ${start}`)}**检验。** 正向计算：$${start} \\cdot ${Q.one.sub(f1).toLatex()} = ${Q.of(start).mul(Q.one.sub(f1)).toLatex()}$，$${Q.of(start).mul(Q.one.sub(f1)).toLatex()} \\cdot ${Q.one.sub(f2).toLatex()} = ${left.toLatex()}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Sam had $\\$90$. He spent $\\frac{1}{3}$ of it, keeping $\\frac{2}{3}$: $90 \\cdot \\frac{2}{3} = 60$. Then he spent $\\frac{1}{2}$ of what remained, keeping $60 \\cdot \\frac{1}{2} = 30$. He has $\\$30$ left.\n\nCheck: in one step, $90 \\cdot \\frac{2}{3} \\cdot \\frac{1}{2} = 90 \\cdot \\frac{1}{3} = 30$.\n\nIn this lesson we follow an amount through two stages, each taking a fraction of what is left, and work backward from what remains to the start.",
    "萨姆有 $\\$90$。他花掉 $\\frac{1}{3}$，保留 $\\frac{2}{3}$：$90 \\cdot \\frac{2}{3} = 60$。他又花掉剩下的 $\\frac{1}{2}$，保留 $60 \\cdot \\frac{1}{2} = 30$。他还剩 $\\$30$。\n\n检验：合成一步，$90 \\cdot \\frac{2}{3} \\cdot \\frac{1}{2} = 90 \\cdot \\frac{1}{3} = 30$。\n\n本课我们跟踪一个量经过两个阶段（每个阶段取走剩余部分的一个分数）的变化，并由剩下的量倒推出起始量。",
  ),
};

// ---------------------------------------------------------------------------
// Statistics a constraint forces

/** comparingStatisticsAConstraintForces finds the extreme value a data set can have under a given mean and median. */
export const comparingStatisticsAConstraintForces: TopicDef = {
  ...topic(
    "comparing-statistics-a-constraint-forces",
    t("Comparing Statistics a Constraint Forces", "约束条件所决定的统计量"),
    t(
      "Find the greatest possible value in a data set of positive integers with a given mean, and with a given median as well, by making every other value as small as the conditions allow.",
      "在给定平均数（以及中位数）的正整数数据中，让其他值都取条件允许的最小值，从而求出最大值的最大可能值。",
    ),
    ["mean-of-a-data-set", "the-median-of-a-data-set"],
    ["6.SP.B.5c"],
    [
      kp(
        "the-largest-value-with-a-mean-and-median",
        t("The largest value with a mean and median", "给定平均数和中位数时的最大值"),
        t(
          "The mean fixes the total: $5$ values with mean $10$ add to $50$. To make the largest value as big as possible, make the others as small as allowed. With median $8$, the middle value is $8$, the two below it can be as small as $1$, and the one above the median but below the largest is at least $8$. So the largest is at most $50 - 1 - 1 - 8 - 8 = 32$.\n\n> **Watch out.** The values above the median cannot be $1$: making all four others $1$ gives $50 - 4 = 46$, but the list $1, 1, 1, 1, 46$ has median $1$, not $8$.",
          "平均数决定了总和：$5$ 个平均数为 $10$ 的值之和为 $50$。要使最大值尽量大，就让其他值尽量小。中位数为 $8$ 时，中间的值为 $8$，它下面的两个值最小可以是 $1$，中位数以上、最大值以下的那个值至少为 $8$。所以最大值至多为 $50 - 1 - 1 - 8 - 8 = 32$。\n\n> **注意。** 中位数以上的值不能取 $1$：让其他四个值都取 $1$ 会得到 $50 - 4 = 46$，但数据 $1, 1, 1, 1, 46$ 的中位数是 $1$，不是 $8$。",
        ),
        (rng) => {
          const n = rng.pick([5, 7]);
          const k = (n - 1) / 2;
          const median = rng.int(4, 12);
          const mean = median + rng.int(1, 6);
          const total = n * mean;
          const answer = total - k - k * median;
          const smallest = Array<number>(k).fill(1);
          const values = [...smallest, ...Array<number>(k).fill(median), answer];
          return numberProblem({
            prompt: t(
              `A list of $${n}$ positive integers has a mean of $${mean}$ and a median of $${median}$. What is the greatest possible value of the largest integer in the list?`,
              `一组 $${n}$ 个正整数的平均数为 $${mean}$，中位数为 $${median}$。这组数中最大数的最大可能值是多少？`,
            ),
            answer,
            mistakes: [
              why(
                total - k * median,
                `This leaves out the $${k}$ values below the median; each is at least $1$, so subtract $${k}$ more.`,
                `这里漏掉了中位数下面的 $${k}$ 个数；它们每个至少为 $1$，还要再减去 $${k}$。`,
              ),
              why(
                total - median,
                `This subtracts only the median; the other $${n - 2}$ values also use up part of the total.`,
                `这里只减去了中位数；其余 $${n - 2}$ 个数也占用总和的一部分。`,
              ),
              why(
                total - k - (k + 1) * median,
                `This subtracts $${median}$ for $${k + 1}$ values; only the median and the $${k - 1}$ above it, $${k}$ values, must be at least $${median}$.`,
                `这里减去了 $${k + 1}$ 个 $${median}$；只有中位数和它上面的 $${k - 1}$ 个数，共 $${k}$ 个，至少为 $${median}$。`,
              ),
              why(
                total - (n - 1),
                `This makes all the other values $1$, but then the median would be $1$, not $${median}$.`,
                `这是让其他数都取 $1$，但那样中位数就是 $1$，不是 $${median}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the total.** The ${n} integers add to $${n} \\cdot ${mean} = ${total}$.\n\n**Step 2: make the others as small as allowed.** The $${k}$ below the median can be $1$, the median is $${median}$, and the $${k - 1}$ ${k - 1 === 1 ? "value" : "values"} between the median and the largest must be at least $${median}$:${steps(`${total} - ${k}(1) - ${k}(${median}) = ${answer}`)}**Check.** The list ${values.join(", ")} adds to $${total}$, so its mean is $${mean}$, and its middle value is $${median}$.`,
              `**第一步：总和。** 这 ${n} 个整数之和为 $${n} \\cdot ${mean} = ${total}$。\n\n**第二步：让其他数尽量小。** 中位数下面的 $${k}$ 个数可以是 $1$，中位数为 $${median}$，中位数与最大数之间的 $${k - 1}$ 个数至少为 $${median}$：${steps(`${total} - ${k}(1) - ${k}(${median}) = ${answer}`)}**检验。** 数据 ${values.join("，")} 之和为 $${total}$，所以平均数为 $${mean}$，中间的值为 $${median}$。`,
            ),
          });
        },
      ),
      kp(
        "the-largest-of-different-integers",
        t("The largest of different integers", "互不相同的整数中的最大值"),
        t(
          "If the integers must all be different, the smallest the others can be is $1, 2, 3, \\ldots$. Four different positive integers with mean $9$ add to $36$, so the largest is at most $36 - (1 + 2 + 3) = 30$. Without the word *different*, the others could all be $1$, and the largest could be $36 - 3 = 33$.\n\n> **Watch out.** There are only $3$ others besides the largest: subtracting $1 + 2 + 3 + 4 = 10$ gives $26$, which uses up one value too many.",
          "如果这些整数必须互不相同，其他数最小只能是 $1, 2, 3, \\ldots$。四个互不相同的正整数平均数为 $9$，和为 $36$，所以最大数至多为 $36 - (1 + 2 + 3) = 30$。如果没有“互不相同”的条件，其他数都可以是 $1$，最大数可以是 $36 - 3 = 33$。\n\n> **注意。** 除最大数外只有 $3$ 个数：减去 $1 + 2 + 3 + 4 = 10$ 得到 $26$，多算了一个数。",
        ),
        (rng) => {
          const n = rng.int(4, 7);
          const mean = rng.int(n + 2, 20);
          const total = n * mean;
          const others = ((n - 1) * n) / 2;
          const answer = total - others;
          return numberProblem({
            prompt: t(
              `$${n}$ different positive integers have a mean of $${mean}$. What is the greatest possible value of the largest of them?`,
              `$${n}$ 个互不相同的正整数的平均数为 $${mean}$。其中最大数的最大可能值是多少？`,
            ),
            answer,
            mistakes: [
              why(
                total - (n - 1),
                `This makes the other $${n - 1}$ all $1$, but they must be different.`,
                `这是让其余 $${n - 1}$ 个数都取 $1$，但它们必须互不相同。`,
              ),
              why(
                total - (n * (n + 1)) / 2,
                `This subtracts $1 + 2 + \\cdots + ${n}$, $${n}$ values; besides the largest there are only $${n - 1}$.`,
                `这里减去了 $1 + 2 + \\cdots + ${n}$，共 $${n}$ 个数；除最大数外只有 $${n - 1}$ 个。`,
              ),
              why(
                total,
                `This is the sum of all $${n}$ integers, not the largest of them.`,
                `这是全部 $${n}$ 个整数之和，不是其中最大的数。`,
              ),
              why(
                mean + n - 1,
                `This assumes the integers are consecutive from the mean up; the others can be much smaller, $1$ to $${n - 1}$.`,
                `这是假设这些整数从平均数起连续递增；其余的数可以小得多，取 $1$ 到 $${n - 1}$。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: the total.** The integers add to $${n} \\cdot ${mean} = ${total}$.\n\n**Step 2: make the others as small as allowed.** The other $${n - 1}$ are different, so they are at least $${[...Array(n - 1).keys()].map((v) => v + 1).join(" + ")} = ${others}$:${steps(`${total} - ${others} = ${answer}`)}**Check.** The list $${[...[...Array(n - 1).keys()].map((v) => v + 1), answer].join(", ")}$ has different values adding to $${total}$, so its mean is $${mean}$.`,
              `**第一步：总和。** 这些整数之和为 $${n} \\cdot ${mean} = ${total}$。\n\n**第二步：让其他数尽量小。** 其余 $${n - 1}$ 个数互不相同，它们的和至少为 $${[...Array(n - 1).keys()].map((v) => v + 1).join(" + ")} = ${others}$：${steps(`${total} - ${others} = ${answer}`)}**检验。** 数据 $${[...[...Array(n - 1).keys()].map((v) => v + 1), answer].join(", ")}$ 互不相同，和为 $${total}$，所以平均数为 $${mean}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "Three positive integers have a mean of $6$ and a median of $4$. They add to $3 \\cdot 6 = 18$. To make the largest as big as possible, make the smallest $1$; the middle one is $4$. So the largest is $18 - 1 - 4 = 13$.\n\nCheck: $1, 4, 13$ adds to $18$, so its mean is $6$, and its median is $4$.\n\nIn this lesson we find the greatest possible value in a list of positive integers with a given mean, with a given median or with all values different, by making every other value as small as the conditions allow.",
    "三个正整数的平均数为 $6$，中位数为 $4$。它们的和为 $3 \\cdot 6 = 18$。要使最大数尽量大，让最小的数为 $1$；中间的数为 $4$。所以最大数为 $18 - 1 - 4 = 13$。\n\n检验：$1, 4, 13$ 之和为 $18$，平均数为 $6$，中位数为 $4$。\n\n本课我们在给定平均数、并给定中位数或要求互不相同的正整数中，让其他值都取条件允许的最小值，求出最大值的最大可能值。",
  ),
};

// ---------------------------------------------------------------------------
// Indirect counting

/** digitWords are the English words for the digits. */
const digitWords = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

/** countingDiscreteCasesIndirectly counts the cases that satisfy a condition by subtracting those that do not. */
export const countingDiscreteCasesIndirectly: TopicDef = {
  ...topic(
    "counting-discrete-cases-indirectly",
    t("Counting Discrete Cases Indirectly", "间接计数"),
    t(
      "Count the cases with at least one of something, or the arrangements that avoid a pattern, by counting all cases and subtracting those that fail.",
      "通过计算全部情形再减去不满足条件的情形，来计数“至少有一个”的情形或避开某种排列的情形。",
    ),
    ["combinations"],
    ["HSS.CP.B.9"],
    [
      kp(
        "numbers-with-at-least-one-digit",
        t("Numbers with at least one digit", "至少含一个某数字的数"),
        t(
          "To count three-digit numbers with at least one $7$, count those with no $7$ and subtract. There are $900$ three-digit numbers. With no $7$: the first digit has $8$ choices (not $0$ or $7$) and each other digit $9$, so $8 \\cdot 9 \\cdot 9 = 648$. So $900 - 648 = 252$ have at least one $7$. If the digit is $0$, the first digit has $9$ choices instead.\n\n> **Watch out.** Adding the places one at a time counts a number like $777$ more than once: of the three-digit numbers, $100$ have a $7$ first and $90$ each have a $7$ in the tens or the ones place, and $100 + 90 + 90 = 280$ is more than $252$.",
          "要数至少含一个 $7$ 的三位数，先数不含 $7$ 的再相减。三位数共 $900$ 个。不含 $7$ 的：首位有 $8$ 种选择（不能是 $0$ 或 $7$），其他每位有 $9$ 种，共 $8 \\cdot 9 \\cdot 9 = 648$ 个。所以 $900 - 648 = 252$ 个至少含一个 $7$。如果这个数字是 $0$，首位就有 $9$ 种选择。\n\n> **注意。** 逐位相加会把像 $777$ 这样的数重复计算：三位数中，首位是 $7$ 的有 $100$ 个，十位、个位是 $7$ 的各 $90$ 个，$100 + 90 + 90 = 280$ 比 $252$ 多。",
        ),
        (rng) => {
          const digits = rng.pick([2, 3, 4]);
          const d = rng.int(0, 9);
          const total = 9 * 10 ** (digits - 1);
          const first = d === 0 ? 9 : 8;
          const without = first * 9 ** (digits - 1);
          const answer = total - without;
          const size = t(["", "", "two", "three", "four"][digits]!, ["", "", "两", "三", "四"][digits]!);
          return numberProblem({
            prompt: t(
              `How many ${size.en}-digit whole numbers have at least one digit equal to $${d}$?`,
              `有多少个${size["zh-CN"]}位整数至少有一位数字是 $${d}$？`,
            ),
            answer,
            mistakes: [
              why(
                without,
                `This counts the numbers with no $${d}$; subtract them from all $${total}$.`,
                `这是不含 $${d}$ 的数的个数；要用全部 $${total}$ 个减去它。`,
              ),
              why(
                10 ** digits - 9 ** digits,
                `This lets the first digit be $0$, counting strings of $${digits}$ digits rather than ${size.en}-digit numbers.`,
                `这里允许首位为 $0$，数的是 $${digits}$ 个数字组成的串，而不是${size["zh-CN"]}位数。`,
              ),
              why(
                total - 9 ** digits,
                `This gives the first digit $9$ choices in the numbers with no $${d}$; it cannot be $0$ or $${d}$, so it has $8$.`,
                `这里在不含 $${d}$ 的数中让首位有 $9$ 种选择；首位不能是 $0$ 或 $${d}$，只有 $8$ 种。`,
              ),
              why(
                digits * 10 ** (digits - 1),
                `This counts each place separately, so a number with more than one $${d}$ is counted more than once.`,
                `这是逐位分别计数，含多个 $${d}$ 的数会被重复计算。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: count all the numbers.** There are $${total}$ ${size.en}-digit numbers.\n\n**Step 2: count those with no ${digitWords[d]}.** The first digit has $${first}$ choices${d === 0 ? " (any of 1 to 9)" : ` (not $0$ or $${d}$)`} and each other digit has $9$:${steps(
                `${first} \\cdot ${Array(digits - 1)
                  .fill(9)
                  .join(" \\cdot ")} = ${without}`,
              )}**Step 3: subtract.**${steps(`${total} - ${without} = ${answer}`)}**Check.** Every ${size.en}-digit number either has a $${d}$ or does not: $${answer} + ${without} = ${total}$.`,
              `**第一步：数出全部的数。** ${size["zh-CN"]}位数共有 $${total}$ 个。\n\n**第二步：数出不含 $${d}$ 的数。** 首位有 $${first}$ 种选择${d === 0 ? "（1 到 9 中任一个）" : `（不能是 $0$ 或 $${d}$）`}，其他每位有 $9$ 种：${steps(
                `${first} \\cdot ${Array(digits - 1)
                  .fill(9)
                  .join(" \\cdot ")} = ${without}`,
              )}**第三步：相减。**${steps(`${total} - ${without} = ${answer}`)}**检验。** 每个${size["zh-CN"]}位数要么含 $${d}$，要么不含：$${answer} + ${without} = ${total}$。`,
            ),
          });
        },
      ),
      kp(
        "selections-with-at-least-one",
        t("Selections with at least one", "至少含一个的选法"),
        t(
          "A committee of $3$ is chosen from $5$ teachers and $4$ students. To count committees with at least one student, subtract those with no students from all committees: $\\binom{9}{3} - \\binom{5}{3} = 84 - 10 = 74$. Counting directly would mean adding the cases with $1$, $2$ and $3$ students.\n\n> **Watch out.** Choosing one student first and then any $2$ of the other $8$ gives $4 \\cdot 28 = 112$, more than all $84$ committees: a committee with two students is counted once for each.",
          "从 $5$ 名教师和 $4$ 名学生中选出 $3$ 人组成委员会。要数至少含一名学生的委员会，从全部选法中减去不含学生的选法：$\\binom{9}{3} - \\binom{5}{3} = 84 - 10 = 74$。直接计数则要把含 $1$、$2$、$3$ 名学生的情形相加。\n\n> **注意。** 先选一名学生、再从其余 $8$ 人中任选 $2$ 人，得到 $4 \\cdot 28 = 112$，比全部 $84$ 个委员会还多：含两名学生的委员会按每名学生各算了一次。",
        ),
        (rng) => {
          const a = rng.int(4, 8);
          const b = rng.int(2, 6);
          const r = rng.int(2, Math.min(4, a));
          const all = choose(a + b, r);
          const none = choose(a, r);
          const answer = all - none;
          // The committees with j students, for j = 1 up to the most there can be.
          const direct = [...Array(Math.min(b, r)).keys()].map((i) => [i + 1, choose(b, i + 1) * choose(a, r - i - 1)] as const);
          return numberProblem({
            prompt: t(
              `A committee of $${r}$ people is chosen from $${a}$ teachers and $${b}$ students. How many different committees include at least one student?`,
              `从 $${a}$ 名教师和 $${b}$ 名学生中选出 $${r}$ 人组成委员会。至少含一名学生的不同委员会有多少个？`,
            ),
            answer,
            mistakes: [
              why(
                all,
                `This counts every committee, including the $${none}$ with no student.`,
                `这数的是全部委员会，包括 $${none}$ 个不含学生的。`,
              ),
              why(
                none,
                `This is the number of committees with no student; subtract it from all $${all}$.`,
                `这是不含学生的委员会个数；要用全部 $${all}$ 个减去它。`,
              ),
              why(
                b * choose(a + b - 1, r - 1),
                `This picks one student first and then any $${r - 1}$ others, so a committee with several students is counted more than once.`,
                `这是先选一名学生再任选其余 $${r - 1}$ 人，含多名学生的委员会会被重复计算。`,
              ),
              why(b * choose(a, r - 1), `This counts only the committees with exactly one student.`, `这只数了恰好含一名学生的委员会。`),
            ].filter(firsts),
            solution: t(
              `**Step 1: count all committees.** Any $${r}$ of the $${a + b}$ people: $\\binom{${a + b}}{${r}} = ${all}$.\n\n**Step 2: subtract those with no students.** All teachers: $\\binom{${a}}{${r}} = ${none}$.${steps(`\\binom{${a + b}}{${r}} - \\binom{${a}}{${r}} = ${all} - ${none} = ${answer}`)}**Check.** Counting by the number of students directly: $${direct.map(([j]) => `\\binom{${b}}{${j}}\\binom{${a}}{${r - j}}`).join(" + ")} = ${direct.map(([, v]) => v).join(" + ")} = ${answer}$.`,
              `**第一步：数出全部委员会。** 从 $${a + b}$ 人中任选 $${r}$ 人：$\\binom{${a + b}}{${r}} = ${all}$。\n\n**第二步：减去不含学生的委员会。** 全是教师：$\\binom{${a}}{${r}} = ${none}$。${steps(`\\binom{${a + b}}{${r}} - \\binom{${a}}{${r}} = ${all} - ${none} = ${answer}`)}**检验。** 按学生人数直接计数：$${direct.map(([j]) => `\\binom{${b}}{${j}}\\binom{${a}}{${r - j}}`).join(" + ")} = ${direct.map(([, v]) => v).join(" + ")} = ${answer}$。`,
            ),
          });
        },
      ),
      kp(
        "arrangements-that-keep-two-apart",
        t("Arrangements that keep two apart", "使两人不相邻的排法"),
        t(
          "To count ways to seat $5$ people in a row with Ann and Ben not side by side, subtract the arrangements where they are together. Glue Ann and Ben into one block: $4$ units can be arranged in $4!$ ways and the block in $2$ ways, so $2 \\cdot 4! = 48$ have them together. All arrangements number $5! = 120$, so $120 - 48 = 72$ keep them apart.\n\n> **Watch out.** The block has two orders, Ann–Ben and Ben–Ann: forgetting them gives $120 - 24 = 96$, which still includes $24$ arrangements with the two side by side.",
          "要数 $5$ 人坐成一排且安和本不相邻的坐法，就从全部坐法中减去他们相邻的坐法。把安和本捆成一个整体：$4$ 个单位有 $4!$ 种排法，整体内部有 $2$ 种，所以相邻的有 $2 \\cdot 4! = 48$ 种。全部坐法有 $5! = 120$ 种，所以不相邻的有 $120 - 48 = 72$ 种。\n\n> **注意。** 整体内部有两种顺序：安在左或本在左。忘了这一点会得到 $120 - 24 = 96$，其中仍有 $24$ 种两人相邻的坐法。",
        ),
        (rng) => {
          const n = rng.int(4, 8);
          const all = factorial(n);
          const together = 2 * factorial(n - 1);
          const answer = all - together;
          const [pEn, qEn, pZh, qZh] = rng.pick([
            ["Ann", "Ben", "安", "本"],
            ["Lena", "Omar", "莉娜", "奥马尔"],
            ["Ken", "Rosa", "肯", "罗莎"],
            ["Mia", "Sam", "米娅", "萨姆"],
            ["Ivy", "Raj", "艾薇", "拉杰"],
          ] as const);
          const context = rng.pick([t("in a row of chairs", "在一排椅子上"), t("in a row for a photo", "排成一排拍照")]);
          return numberProblem({
            prompt: t(
              `In how many ways can $${n}$ people, including ${pEn} and ${qEn}, be seated ${context.en} so that ${pEn} and ${qEn} are not next to each other?`,
              `包括${pZh}和${qZh}在内的 $${n}$ 个人${context["zh-CN"]}，要使${pZh}和${qZh}不相邻，有多少种排法？`,
            ),
            answer,
            mistakes: [
              why(
                together,
                `This counts the arrangements with ${pEn} and ${qEn} together; subtract them from all $${n}! = ${all}$.`,
                `这是${pZh}和${qZh}相邻的排法数；要用全部 $${n}! = ${all}$ 种减去它。`,
              ),
              why(
                all - factorial(n - 1),
                `This forgets the $2$ orders inside the block, ${pEn}–${qEn} and ${qEn}–${pEn}; together they have $2 \\cdot ${n - 1}! = ${together}$ arrangements.`,
                `这里忘了整体内部的 $2$ 种顺序（${pZh}在左或${qZh}在左）；相邻的排法有 $2 \\cdot ${n - 1}! = ${together}$ 种。`,
              ),
              why(
                all,
                `This counts every arrangement, including those with ${pEn} and ${qEn} side by side.`,
                `这数的是全部排法，包括${pZh}和${qZh}相邻的排法。`,
              ),
            ].filter(firsts),
            solution: t(
              `**Step 1: count all arrangements.** $${n}! = ${all}$.\n\n**Step 2: subtract those with the two together.** Treat them as one block: $${n - 1}$ units in $${n - 1}!$ orders, times $2$ orders inside the block:${steps(`${n}! - 2 \\cdot ${n - 1}! = ${all} - ${together} = ${answer}`)}**Check.** Seat the other $${n - 2}$ first, in $${n - 2}! = ${factorial(n - 2)}$ ways; then ${pEn} and ${qEn} take $2$ of the $${n - 1}$ gaps between and around them, in order: $${factorial(n - 2)} \\cdot ${n - 1} \\cdot ${n - 2} = ${answer}$.`,
              `**第一步：数出全部排法。** $${n}! = ${all}$。\n\n**第二步：减去两人相邻的排法。** 把两人看作一个整体：$${n - 1}$ 个单位有 $${n - 1}!$ 种顺序，整体内部有 $2$ 种：${steps(`${n}! - 2 \\cdot ${n - 1}! = ${all} - ${together} = ${answer}`)}**检验。** 先排其余 $${n - 2}$ 人，有 $${n - 2}! = ${factorial(n - 2)}$ 种；${pZh}和${qZh}再按顺序占据他们之间及两端的 $${n - 1}$ 个空位中的 $2$ 个：$${factorial(n - 2)} \\cdot ${n - 1} \\cdot ${n - 2} = ${answer}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "How many two-digit numbers have at least one digit $5$? Count the ones with no $5$ and subtract. There are $90$ two-digit numbers; with no $5$, the first digit has $8$ choices and the second $9$, so $8 \\cdot 9 = 72$. That leaves $90 - 72 = 18$.\n\nCheck: directly, $50$ to $59$ are $10$ numbers, and $15, 25, 35, 45, 65, 75, 85, 95$ are $8$ more: $10 + 8 = 18$.\n\nIn this lesson we count numbers with at least one given digit, selections with at least one of a kind, and arrangements that keep two people apart, by counting all cases and subtracting those that fail.",
    "有多少个两位数至少有一位数字是 $5$？先数不含 $5$ 的再相减。两位数共 $90$ 个；不含 $5$ 的，首位有 $8$ 种选择，个位有 $9$ 种，共 $8 \\cdot 9 = 72$ 个。所以有 $90 - 72 = 18$ 个。\n\n检验：直接数，$50$ 到 $59$ 共 $10$ 个，再加上 $15, 25, 35, 45, 65, 75, 85, 95$ 这 $8$ 个：$10 + 8 = 18$。\n\n本课我们通过计算全部情形再减去不满足条件的情形，来数至少含某个数字的数、至少含某类成员的选法，以及使两人不相邻的排法。",
  ),
};

// ---------------------------------------------------------------------------
// Combined earnings

/** writingCombinedEarningsExpressions writes expressions for pay from two sources or from two rates. */
export const writingCombinedEarningsExpressions: TopicDef = {
  ...topic(
    "writing-combined-earnings-expressions",
    t("Writing Combined Earnings Expressions", "写出合并收入的表达式"),
    t(
      "Write an expression for total earnings from an hourly wage and a payment per item, or from a regular rate up to a number of hours and a higher rate after that.",
      "写出由时薪与按件报酬组成的总收入的表达式，或由一定工时内的常规时薪与超出部分的较高时薪组成的总收入的表达式。",
    ),
    ["constructing-algebraic-expressions"],
    ["HSA.SSE.A.1"],
    [
      kp(
        "wages-plus-a-payment-per-item",
        t("Wages plus a payment per item", "工资加按件报酬"),
        t(
          "Each source of pay is a rate times its own quantity, and the total is their sum. Earning $\\$12$ per hour for $h$ hours and $\\$3$ for each of $n$ deliveries gives $12h + 3n$ dollars. Do not add the rates first: $15(h + n)$ would pay $\\$15$ for each hour and each delivery.\n\n> **Watch out.** Keep each rate with its own quantity: $12n + 3h$ pays $\\$12$ per delivery and $\\$3$ per hour, so $10$ hours and $4$ deliveries would earn $\\$78$ instead of $\\$132$.",
          "每一项收入都是一个单价乘以它自己的数量，总收入是它们的和。每小时 $\\$12$、工作 $h$ 小时，再加每次送货 $\\$3$、送 $n$ 次，共得 $12h + 3n$ 美元。不要先把两个单价相加：$15(h + n)$ 表示每小时和每次送货都付 $\\$15$。\n\n> **注意。** 每个单价要配它自己的数量：$12n + 3h$ 表示每次送货付 $\\$12$、每小时付 $\\$3$，工作 $10$ 小时、送货 $4$ 次只得 $\\$78$，而不是 $\\$132$。",
        ),
        (rng) => {
          const r = rng.int(9, 25);
          const c = rng.int(2, 9);
          const [one, job] = rng.pick([
            ["delivery", t("deliveries", "送货")],
            ["sale", t("sales", "销售")],
            ["repair", t("repairs", "维修")],
          ] as const);
          const fixed = rng.bool() ? rng.pick([50, 75, 100, 120]) : 0;
          const answer = `${r}h + ${c}n${fixed ? ` + ${fixed}` : ""}`;
          return expressionProblem({
            prompt: t(
              `A worker earns $\\$${r}$ per hour plus $\\$${c}$ for each ${one}${fixed ? `, and a weekly bonus of $\\$${fixed}$` : ""}. Write an expression for the worker's earnings, in dollars, in a week with $h$ hours of work and $n$ ${job.en}.`,
              `一名工人每小时挣 $\\$${r}$，每完成一次${job["zh-CN"]}另得 $\\$${c}$${fixed ? `，每周还有 $\\$${fixed}$ 的奖金` : ""}。写出这名工人在工作 $h$ 小时、完成 $n$ 次${job["zh-CN"]}的一周内收入（美元）的表达式。`,
            ),
            answer,
            mistakes: [
              say(
                `${r + c}(h + n)${fixed ? ` + ${fixed}` : ""}`,
                `This adds the rates first, paying $\\$${r + c}$ for every hour and every ${one}.`,
                `这是先把两个单价相加，每小时和每次${job["zh-CN"]}都付 $\\$${r + c}$。`,
              ),
              say(
                `${r}n + ${c}h${fixed ? ` + ${fixed}` : ""}`,
                `This swaps the rates: $\\$${r}$ is per hour, so it multiplies $h$, and $\\$${c}$ multiplies $n$.`,
                `单价配反了：$\\$${r}$ 是每小时的，应乘 $h$；$\\$${c}$ 应乘 $n$。`,
              ),
              say(
                `${r * c}hn${fixed ? ` + ${fixed}` : ""}`,
                `This multiplies the two kinds of pay; the total is their sum, $${r}h + ${c}n$.`,
                `这是把两部分收入相乘；总收入是它们的和 $${r}h + ${c}n$。`,
              ),
              say(
                `${r}h + ${c}${fixed ? ` + ${fixed}` : ""}`,
                `This pays $\\$${c}$ only once; it is paid for each of the $n$ ${job.en}, so write $${c}n$.`,
                `这里只付了一次 $\\$${c}$；每次${job["zh-CN"]}都付，共 $n$ 次，应写 $${c}n$。`,
              ),
            ],
            solution: t(
              `**Step 1: write each kind of pay as a rate times its own quantity.** Hours pay $${r}h$ and ${job.en} pay $${c}n$${fixed ? `; the bonus is a fixed $${fixed}$` : ""}.\n\n**Step 2: add them.** The earnings are $${answer}$ dollars.\n\n**Check.** With $h = 10$ and $n = 4$: $${r}(10) + ${c}(4)${fixed ? ` + ${fixed}` : ""} = ${10 * r + 4 * c + fixed}$, which is $10$ hours at $\\$${r}$ plus $4$ ${job.en} at $\\$${c}$${fixed ? " plus the bonus" : ""}.`,
              `**第一步：把每部分收入写成单价乘以它自己的数量。** 工时带来 $${r}h$，${job["zh-CN"]}带来 $${c}n$${fixed ? `；奖金固定为 $${fixed}$` : ""}。\n\n**第二步：相加。** 收入为 $${answer}$ 美元。\n\n**检验。** 取 $h = 10$，$n = 4$：$${r}(10) + ${c}(4)${fixed ? ` + ${fixed}` : ""} = ${10 * r + 4 * c + fixed}$，正是 $10$ 小时每小时 $\\$${r}$，加 $4$ 次${job["zh-CN"]}每次 $\\$${c}$${fixed ? "，再加奖金" : ""}。`,
            ),
          });
        },
      ),
      kp(
        "a-higher-rate-after-a-number-of-hours",
        t("A higher rate after a number of hours", "超过一定工时后的较高费率"),
        t(
          "Suppose the pay is 20 dollars per hour for the first $40$ hours of a week and $1.5$ times that rate after. A week of $h > 40$ hours then pays $40(20) = 800$ dollars for the first $40$ hours and $30$ dollars for each of the $h - 40$ extra hours, so the pay is $800 + 30(h - 40)$. Only the hours beyond $40$ earn the higher rate, so $30h$ is too much.\n\n> **Watch out.** The extra hours are $h - 40$, not $h$: $800 + 30h$ pays a $45$-hour week $\\$2150$, while the pay is $800 + 30(5) = \\$950$.",
          "设一周前 $40$ 小时每小时 20 美元，之后按 $1.5$ 倍计酬，则一周工作 $h > 40$ 小时，前 $40$ 小时得 $40(20) = 800$ 美元，超出的 $h - 40$ 小时每小时得 $30$：$800 + 30(h - 40)$。只有超过 $40$ 小时的部分按较高费率计酬，所以 $30h$ 太多了。\n\n> **注意。** 超出的工时是 $h - 40$，不是 $h$：按 $800 + 30h$，工作 $45$ 小时的一周要付 $\\$2150$，而实际工资是 $800 + 30(5) = \\$950$。",
        ),
        (rng) => {
          const r = 2 * rng.int(6, 15);
          const cap = rng.pick([35, 38, 40]);
          const times = rng.pick([1.5, 2]);
          const high = r * times;
          const base = r * cap;
          const answer = `${base} + ${high}(h - ${cap})`;
          const timesText = times === 2 ? t("twice", "2 倍") : t("$1.5$ times", "$1.5$ 倍");
          return expressionProblem({
            prompt: t(
              `An employee is paid $\\$${r}$ per hour for the first $${cap}$ hours worked in a week and ${timesText.en} that rate for each hour after $${cap}$. Write an expression for the employee's pay, in dollars, for a week of $h$ hours, where $h > ${cap}$.`,
              `一名员工每周前 $${cap}$ 小时每小时得 $\\$${r}$，超过 $${cap}$ 小时的每小时按该费率的${timesText["zh-CN"]}计酬。写出该员工一周工作 $h$ 小时（$h > ${cap}$）的工资（美元）的表达式。`,
            ),
            answer,
            mistakes: [
              say(
                `${high}h`,
                `This pays the higher rate for every hour; only the hours after $${cap}$ earn $\\$${high}$.`,
                `这是每小时都按较高费率计酬；只有超过 $${cap}$ 小时的部分才得 $\\$${high}$。`,
              ),
              say(
                `${r}h + ${high}(h - ${cap})`,
                `This pays the regular rate for all $h$ hours and the higher rate again for the extra ones, so the extra hours are paid twice.`,
                `这是全部 $h$ 小时按常规费率计酬，超出部分又按较高费率再付一次，超出的工时被付了两次。`,
              ),
              say(
                `${base} + ${high}h`,
                `The extra hours are $h - ${cap}$, not $h$; the first $${cap}$ are already paid in the $${base}$.`,
                `超出的工时是 $h - ${cap}$，不是 $h$；前 $${cap}$ 小时已经包含在 $${base}$ 中。`,
              ),
              say(
                `${base} + ${r}(h - ${cap})`,
                `This pays the extra hours at the regular $\\$${r}$; they earn ${timesText.en} that, $\\$${high}$.`,
                `这是把超出的工时按常规的 $\\$${r}$ 计酬；它们应按${timesText["zh-CN"]}计，即 $\\$${high}$。`,
              ),
            ],
            solution: t(
              `**Step 1: the first $${cap}$ hours.** They pay $${cap}(${r}) = ${base}$.\n\n**Step 2: the hours after $${cap}$.** Each of the other $h - ${cap}$ hours pays $${times} \\cdot ${r} = ${high}$. So the pay is $${answer}$ dollars, which simplifies to $${high}h - ${high * cap - base}$.\n\n**Check.** A week of $${cap + 5}$ hours pays $${base} + ${high}(5) = ${base + 5 * high}$: $${cap}$ hours at $\\$${r}$ and $5$ at $\\$${high}$.`,
              `**第一步：前 $${cap}$ 小时。** 得 $${cap}(${r}) = ${base}$。\n\n**第二步：超过 $${cap}$ 小时的部分。** 其余 $h - ${cap}$ 小时每小时得 $${times} \\cdot ${r} = ${high}$。所以工资为 $${answer}$ 美元，化简为 $${high}h - ${high * cap - base}$。\n\n**检验。** 工作 $${cap + 5}$ 小时的一周得 $${base} + ${high}(5) = ${base + 5 * high}$：$${cap}$ 小时每小时 $\\$${r}$，$5$ 小时每小时 $\\$${high}$。`,
            ),
          });
        },
      ),
    ],
  ),
  intro: t(
    "A tutor earns $\\$15$ per hour plus $\\$4$ for each worksheet she grades. In a week with $h$ hours and $n$ worksheets she earns $15h + 4n$ dollars: each rate multiplies its own quantity, and the two parts are added.\n\nCheck: $10$ hours and $5$ worksheets give $15(10) + 4(5) = 150 + 20 = 170$ dollars.\n\nIn this lesson we write expressions for earnings from an hourly wage and a payment per item, and from a regular rate up to a number of hours with a higher rate after.",
    "一名家教每小时挣 $\\$15$，每批改一份练习另得 $\\$4$。在工作 $h$ 小时、批改 $n$ 份练习的一周里，她挣 $15h + 4n$ 美元：每个单价乘以它自己的数量，两部分相加。\n\n检验：$10$ 小时、$5$ 份练习得 $15(10) + 4(5) = 150 + 20 = 170$ 美元。\n\n本课我们写出由时薪与按件报酬组成的收入的表达式，以及由一定工时内的常规时薪与超出部分的较高时薪组成的收入的表达式。",
  ),
};

/** actFundamentalsModelingTopics are the ACT Math Fundamentals data and modeling topics. */
export const actFundamentalsModelingTopics: TopicDef[] = [
  reasoningWithMultiStageFractionalAmounts,
  comparingStatisticsAConstraintForces,
  countingDiscreteCasesIndirectly,
  writingCombinedEarningsExpressions,
];

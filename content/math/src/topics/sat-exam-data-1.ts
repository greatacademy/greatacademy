import type { Rng } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";

import type { ExamSpec } from "../exam.ts";
import { curveFigure, dotsFigure, mc, par, sg, sketchFigure, spec, spr, step, table, words, worked } from "../exam.ts";

// SAT Math Prep, Problem-Solving and Data Analysis: sampling, statistics, data displays, probability, regression and data models.

const pickData = (rng: Rng, n: number, lo: number, hi: number): number[] => Array.from({ length: n }, () => rng.int(lo, hi));
const sorted = (xs: readonly number[]): number[] => [...xs].sort((a, b) => a - b);
const sum = (xs: readonly number[]): number => xs.reduce((a, b) => a + b, 0);
const medianOf = (xs: readonly number[]): Q => {
  const s = sorted(xs);
  const m = s.length >> 1;
  return s.length % 2 ? Q.of(s[m]!) : Q.of(s[m - 1]! + s[m]!, 2);
};
const list = (xs: readonly number[]): string => xs.join(", ");

/** joined writes the terms of a sum that are not empty, one space apart. */
const joined = (...parts: string[]): string => parts.filter(Boolean).join(" ");

/** signedSum writes numbers as a sum, each after the first with its sign, and $0$ when nothing is left. */
const signedSum = (xs: readonly number[]): string => joined(...xs.map((v, i) => (i === 0 ? `${v}` : sg(v)))) || "0";

const contexts = [
  [
    "students at a high school",
    "the members of the chess club",
    "高中的学生",
    "国际象棋俱乐部的成员",
    "favor a longer lunch",
    "赞成延长午餐时间",
  ],
  [
    "residents of a city",
    "the people at a downtown coffee shop",
    "某市的居民",
    "市中心咖啡馆里的人",
    "support a new bus line",
    "支持开通新公交线路",
  ],
  [
    "customers of a store",
    "the customers who filled out an online review",
    "某商店的顾客",
    "在网上写评论的顾客",
    "are satisfied with the store",
    "对商店满意",
  ],
  [
    "employees of a company",
    "the employees in one department",
    "某公司的员工",
    "某一部门的员工",
    "prefer working from home",
    "更喜欢在家办公",
  ],
] as const;

const boxFig = (min: number, q1: number, med: number, q3: number, max: number, lo: number, hi: number) => {
  const px = (v: number) => Math.round(30 + ((v - lo) / (hi - lo)) * 260);
  const ticks = Array.from({ length: 5 }, (_, i) => lo + ((hi - lo) * i) / 4);
  return sketchFigure(
    {
      segs: [
        [30, 190, 290, 190],
        ...ticks.map((v) => [px(v), 186, px(v), 194] as const),
        [px(min), 100, px(q1), 100],
        [px(q3), 100, px(max), 100],
        [px(min), 85, px(min), 115],
        [px(max), 85, px(max), 115],
        [px(q1), 70, px(q3), 70],
        [px(q1), 130, px(q3), 130],
        [px(q1), 70, px(q1), 130],
        [px(q3), 70, px(q3), 130],
        [px(med), 70, px(med), 130],
      ],
      labels: ticks.map((v) => [px(v), 212, String(v)] as const),
    },
    t(
      `A box plot on a number line: minimum ${min}, first quartile ${q1}, median ${med}, third quartile ${q3}, maximum ${max}.`,
      `数轴上的箱线图：最小值 ${min}，下四分位数 ${q1}，中位数 ${med}，上四分位数 ${q3}，最大值 ${max}。`,
    ),
  );
};

/** satExamData1 are the exam-style questions on sampling, statistics, data displays, probability, regression and data models. */
export const satExamData1: ExamSpec[] = [
  spec("Sampling Bias and Validity", "抽样偏差和有效性", ["biased-and-unbiased-samples"], (rng, hard) => {
    const [pop, bias, popZh, biasZh, opinion, opinionZh] = rng.pick(contexts);
    const n = rng.int(4, 40) * 5;
    if (!hard)
      return words(
        rng,
        t(
          `A researcher wants to estimate how many ${pop} ${opinion}. Which method gives the most valid estimate, using $${n}$ people?`,
          `研究者想估计${popZh}中有多少人${opinionZh}。用 $${n}$ 人时，哪种方法给出的估计最有效？`,
        ),
        t(`Surveying $${n}$ people chosen at random from all ${pop}`, `从全部${popZh}中随机抽取 $${n}$ 人调查`),
        [
          t(`Surveying $${n}$ of ${bias}`, `调查${biasZh}中的 $${n}$ 人`),
          t(`Surveying the first $${n}$ people who volunteer`, `调查最先自愿参加的 $${n}$ 人`),
          t(`Surveying $${n}$ friends of the researcher`, `调查研究者的 $${n}$ 位朋友`),
        ],
        worked(
          [
            step("Name the population", "确定总体", `The estimate is about all ${pop}.`, `要估计的是全部${popZh}。`),
            step(
              "Choose the sampling method",
              "选择抽样方法",
              `Only a random sample from all ${pop} gives every member the same chance of being chosen, so it has no built-in bias.`,
              `只有从全部${popZh}中随机抽样，才能让每个成员被选中的机会相同，从而没有固有偏差。`,
            ),
          ],
          t(
            `Each other method picks a particular group whose views may differ from those of all ${pop}.`,
            `其他每种方法都选出了一个特定的群体，他们的看法可能与全部${popZh}不同。`,
          ),
          [
            t(`This surveys only ${bias}, who may not think like all ${pop}.`, `这只调查了${biasZh}，他们的想法可能与全部${popZh}不同。`),
            t(
              `Volunteers choose themselves, and people with strong views are the most likely to volunteer.`,
              `自愿者是自己选择参加的，看法强烈的人最可能自愿参加。`,
            ),
            t(
              `The researcher's friends are a convenience sample and are likely to share views.`,
              `研究者的朋友是方便样本，看法很可能相近。`,
            ),
          ],
        ),
      );
    return words(
      rng,
      t(
        `To estimate how many ${pop} ${opinion}, a researcher surveyed $${n}$ of ${bias}. Which statement is true?`,
        `为估计${popZh}中有多少人${opinionZh}，研究者调查了${biasZh}中的 $${n}$ 人。哪个说法正确？`,
      ),
      t(
        `The results may be biased because the sample was not chosen at random from all ${pop}.`,
        `结果可能有偏差，因为样本不是从全部${popZh}中随机抽取的。`,
      ),
      [
        t(`The results are valid because $${n}$ people is a large sample.`, `结果有效，因为 $${n}$ 人是大样本。`),
        t(
          `The results apply to all ${pop} because everyone surveyed belongs to that group.`,
          `结果适用于全部${popZh}，因为被调查者都属于这个群体。`,
        ),
        t(`The results would be valid with any larger group of ${bias}.`, `只要${biasZh}的人数更多，结果就有效。`),
      ],
      worked(
        [
          step(
            "Compare the sample with the population",
            "比较样本与总体",
            `The sample is ${bias}, a part of all ${pop}.`,
            `样本是${biasZh}，只是全部${popZh}的一部分。`,
          ),
          step(
            "Judge the method",
            "判断方法",
            `That part was not chosen at random, so its views may differ from the whole group's, and the results may be biased.`,
            `这部分不是随机选出的，看法可能与整体不同，所以结果可能有偏差。`,
          ),
        ],
        t(
          `A random sample of $${n}$ from all ${pop} would avoid the problem; the same number of ${bias} would not.`,
          `从全部${popZh}中随机抽取 $${n}$ 人可以避免这个问题；同样多的${biasZh}却不能。`,
        ),
        [
          t(`A larger sample does not repair a sample that was not chosen at random.`, `样本更大也无法弥补非随机抽样。`),
          t(`Belonging to the group does not make a subgroup representative of it.`, `属于这个群体并不意味着这个子群体能代表它。`),
          t(`More of ${bias} is still a sample from the same narrow group.`, `更多的${biasZh}仍然是同一个狭窄群体的样本。`),
        ],
      ),
    );
  }),
  spec("Estimation From Proportions and Samples", "由比例和样本估计", ["estimation-from-samples"], (rng, hard) => {
    const [n, y, N] = [rng.pick([40, 50, 80, 100, 200]), rng.int(1, 9), rng.pick([500, 1000, 1500, 2000, 4000, 6000])];
    const part = (n * y * 10) / 100;
    const share = step(
      "Find the sample proportion",
      "求样本比例",
      `$\\frac{${part}}{${n}} = ${y / 10}$.`,
      `$\\frac{${part}}{${n}} = ${y / 10}$。`,
    );
    if (!hard)
      return mc(
        rng,
        t(
          `In a random sample of $${n}$ voters from a town of $${N}$ voters, $${part}$ support a proposal. Based on this sample, about how many voters in the town support it?`,
          `从有 $${N}$ 名选民的镇上随机抽取 $${n}$ 名选民，其中 $${part}$ 人支持一项提案。据此估计，镇上约有多少选民支持？`,
        ),
        (N * y) / 10,
        [part, (N * y) / 20, N - (N * y) / 10 + 1],
        worked(
          [
            share,
            step(
              "Scale to the town",
              "推广到全镇",
              `$${N} \\times ${y / 10} = ${(N * y) / 10}$.`,
              `$${N} \\times ${y / 10} = ${(N * y) / 10}$。`,
            ),
          ],
          t(
            `$\\frac{${(N * y) / 10}}{${N}} = ${y / 10}$, the same proportion as in the sample.`,
            `$\\frac{${(N * y) / 10}}{${N}} = ${y / 10}$，与样本中的比例相同。`,
          ),
          [
            t(`This is the count in the sample, not scaled up to the town.`, `这是样本中的人数，没有推广到全镇。`),
            t(`This uses half of the sample proportion.`, `这是用了样本比例的一半。`),
            t(`This is close to the number who do not support the proposal.`, `这接近不支持提案的人数。`),
          ],
        ),
      );
    return spr(
      t(
        `A factory tests a random sample of $${n}$ items and finds $${part}$ defective. If the factory makes $${N}$ items a day, how many of them are not defective, by this estimate?`,
        `工厂随机抽检 $${n}$ 件产品，发现 $${part}$ 件次品。若工厂每天生产 $${N}$ 件，据此估计其中有多少件不是次品？`,
      ),
      N - (N * y) / 10,
      [(N * y) / 10, n - part, N - part],
      worked(
        [
          share,
          step(
            "Estimate the defective items",
            "估计次品数",
            `$${N} \\times ${y / 10} = ${(N * y) / 10}$.`,
            `$${N} \\times ${y / 10} = ${(N * y) / 10}$。`,
          ),
          step("Subtract", "相减", `$${N} - ${(N * y) / 10} = ${N - (N * y) / 10}$.`, `$${N} - ${(N * y) / 10} = ${N - (N * y) / 10}$。`),
        ],
        t(
          `The good share of the sample is $\\frac{${n - part}}{${n}} = ${(10 - y) / 10}$, and $${N} \\times ${(10 - y) / 10} = ${N - (N * y) / 10}$.`,
          `样本中合格的比例为 $\\frac{${n - part}}{${n}} = ${(10 - y) / 10}$，而 $${N} \\times ${(10 - y) / 10} = ${N - (N * y) / 10}$。`,
        ),
        [
          t(`This is the estimated number of defective items, not the good ones.`, `这是估计的次品数，不是合格品数。`),
          t(`This is the number of good items in the sample, not in a day's production.`, `这是样本中的合格品数，不是一天产量中的。`),
          t(
            `This subtracts the sample's defective count without scaling it to $${N}$ items.`,
            `这是减去了样本中的次品数，没有按 $${N}$ 件推算。`,
          ),
        ],
      ),
    );
  }),
  spec("Interpreting Survey Data", "解释调查数据", ["interpreting-survey-results"], (rng, hard) => {
    const [pop, , popZh, , opinion, opinionZh] = rng.pick(contexts);
    const [n, p] = [rng.int(2, 12) * 100, rng.int(2, 18) * 5];
    if (!hard)
      return words(
        rng,
        t(
          `In a random sample of $${n}$ ${pop}, $${p}\\%$ said they ${opinion}. Which conclusion is best supported?`,
          `随机抽取 $${n}$ 名${popZh}，$${p}\\%$ 的人表示${opinionZh}。哪个结论最有依据？`,
        ),
        t(`About $${p}\\%$ of all ${pop} ${opinion}.`, `全部${popZh}中约有 $${p}\\%$ 的人${opinionZh}。`),
        [
          t(`Exactly $${p}\\%$ of all ${pop} ${opinion}.`, `全部${popZh}中恰好 $${p}\\%$ 的人${opinionZh}。`),
          t(`About $${p}\\%$ of all adults in the country ${opinion}.`, `全国成年人中约有 $${p}\\%$ 的人${opinionZh}。`),
          t(`Most ${pop} would change their minds if asked again.`, `如果再问一次，大多数${popZh}会改变看法。`),
        ],
        worked(
          [
            step("Name the population", "确定总体", `The sample was drawn at random from ${pop}.`, `样本是从${popZh}中随机抽取的。`),
            step(
              "State what it supports",
              "说明能支持的结论",
              `A random sample supports an approximate claim about that population: about $${p}\\%$ of them.`,
              `随机样本支持对这个总体的近似结论：其中约有 $${p}\\%$。`,
            ),
          ],
          t(
            `A different random sample would give a slightly different percent, so "about" is right and the claim stays within ${pop}.`,
            `另一个随机样本会给出略有不同的百分比，所以用"约"是对的，而且结论只限于${popZh}。`,
          ),
          [
            t(`A sample gives an estimate, not an exact value for the whole population.`, `样本给出的是估计值，不是整个总体的精确值。`),
            t(
              `The sample came only from ${pop}, so it says nothing about all adults in the country.`,
              `样本只来自${popZh}，对全国成年人说明不了什么。`,
            ),
            t(`Nothing in the survey measures whether people change their minds.`, `调查中没有任何内容衡量人们是否会改变看法。`),
          ],
        ),
      );
    return spr(
      t(
        `In a random sample of $${n}$ ${pop}, $${p}\\%$ said they ${opinion}. How many people in the sample said so?`,
        `随机抽取 $${n}$ 名${popZh}，$${p}\\%$ 的人表示${opinionZh}。样本中有多少人这样说？`,
      ),
      (n * p) / 100,
      [n - (n * p) / 100, n, p],
      worked(
        [
          step("Write the percent as a decimal", "把百分数写成小数", `$${p}\\% = ${p / 100}$.`, `$${p}\\% = ${p / 100}$。`),
          step("Multiply", "相乘", `$${n} \\times ${p / 100} = ${(n * p) / 100}$.`, `$${n} \\times ${p / 100} = ${(n * p) / 100}$。`),
        ],
        t(
          `$\\frac{${(n * p) / 100}}{${n}} = ${p / 100}$, which is $${p}\\%$.`,
          `$\\frac{${(n * p) / 100}}{${n}} = ${p / 100}$，即 $${p}\\%$。`,
        ),
        [
          t(`This is the number who did not say so.`, `这是没有这样说的人数。`),
          t(`This is the whole sample.`, `这是整个样本的人数。`),
          t(`This is the percent, not the number of people.`, `这是百分数，不是人数。`),
        ],
      ),
    );
  }),
  spec("Margin of Error", "误差范围", ["sampling"], (rng, hard) => {
    const [p, m, N] = [rng.int(25, 75), rng.int(2, 6), rng.pick([2000, 4000, 5000, 10000, 20000])];
    if (!hard)
      return mc(
        rng,
        t(
          `A poll estimates that $${p}\\%$ of voters support a candidate, with a margin of error of $${m}\\%$. Which interval contains the plausible values for the percent of all voters who support the candidate?`,
          `一项民调估计 $${p}\\%$ 的选民支持某候选人，误差范围为 $${m}\\%$。哪个区间包含全部选民支持率的可能取值？`,
        ),
        `${p - m}\\% \\text{ to } ${p + m}\\%`,
        [
          `${p}\\% \\text{ to } ${p + m}\\%`,
          `${p - m}\\% \\text{ to } ${p}\\%`,
          `${p - 2 * m}\\% \\text{ to } ${p - m}\\%`,
          `${p + m}\\% \\text{ to } ${p + 2 * m}\\%`,
        ],
        worked(
          [
            step(
              "Find the lower end",
              "求下端",
              `Subtract the margin: $${p} - ${m} = ${p - m}$.`,
              `减去误差范围：$${p} - ${m} = ${p - m}$。`,
            ),
            step("Find the upper end", "求上端", `Add the margin: $${p} + ${m} = ${p + m}$.`, `加上误差范围：$${p} + ${m} = ${p + m}$。`),
          ],
          t(
            `The interval is $${2 * m}$ points wide with the estimate $${p}\\%$ in its middle.`,
            `区间宽 $${2 * m}$ 个百分点，估计值 $${p}\\%$ 在正中间。`,
          ),
          [
            t(`This only adds the margin; the true value may also be below the estimate.`, `这只加上了误差范围；真实值也可能低于估计值。`),
            t(
              `This only subtracts the margin; the true value may also be above the estimate.`,
              `这只减去了误差范围；真实值也可能高于估计值。`,
            ),
            t(`This interval lies entirely below the estimate.`, `这个区间完全在估计值之下。`),
            t(`This interval lies entirely above the estimate.`, `这个区间完全在估计值之上。`),
          ],
        ),
      );
    return spr(
      t(
        `A poll of a town of $${N}$ voters estimates that $${p}\\%$ support a measure, with a margin of error of $${m}\\%$. What is the greatest plausible number of voters in the town who support it?`,
        `对有 $${N}$ 名选民的镇进行民调，估计 $${p}\\%$ 的人支持一项措施，误差范围为 $${m}\\%$。镇上支持者人数的最大可能值是多少？`,
      ),
      (N * (p + m)) / 100,
      [(N * p) / 100, (N * (p - m)) / 100, (N * (p + 2 * m)) / 100],
      worked(
        [
          step("Find the greatest percent", "求最大百分比", `$${p}\\% + ${m}\\% = ${p + m}\\%$.`, `$${p}\\% + ${m}\\% = ${p + m}\\%$。`),
          step(
            "Apply it to the town",
            "应用到全镇",
            `$${N} \\times ${(p + m) / 100} = ${(N * (p + m)) / 100}$.`,
            `$${N} \\times ${(p + m) / 100} = ${(N * (p + m)) / 100}$。`,
          ),
        ],
        t(
          `The estimate itself gives $${(N * p) / 100}$, and the margin adds $${N} \\times ${m / 100} = ${(N * m) / 100}$ more.`,
          `估计值本身给出 $${(N * p) / 100}$，误差范围再加 $${N} \\times ${m / 100} = ${(N * m) / 100}$。`,
        ),
        [
          t(`This uses the estimate $${p}\\%$, not the top of the interval.`, `这是用了估计值 $${p}\\%$，不是区间的上端。`),
          t(`This is the least plausible number, from $${p - m}\\%$.`, `这是最小可能人数，来自 $${p - m}\\%$。`),
          t(`This adds the margin twice.`, `这是把误差范围加了两次。`),
        ],
      ),
    );
  }),
  spec("The Mean of a Dataset", "数据集的平均数", ["mean-of-a-data-set"], (rng, hard) => {
    const xs = pickData(rng, 4, 3, 30);
    const m = rng.int(6, 25);
    xs.push(5 * m - sum(xs));
    if (!hard)
      return mc(
        rng,
        t(`What is the mean of the data set $${list(xs)}$?`, `数据集 $${list(xs)}$ 的平均数是多少？`),
        m,
        [sum(xs), medianOf(xs).add(Q.of(1)), m + 2],
        worked(
          [
            step("Add the values", "求和", `$${signedSum(xs)} = ${sum(xs)}$.`, `$${signedSum(xs)} = ${sum(xs)}$。`),
            step(
              "Divide by the count",
              "除以个数",
              `There are $5$ values: $\\frac{${sum(xs)}}{5} = ${m}$.`,
              `共有 $5$ 个值：$\\frac{${sum(xs)}}{5} = ${m}$。`,
            ),
          ],
          t(
            `The distances from $${m}$ balance out: $${signedSum(xs.map((v) => v - m))} = 0$.`,
            `各值与 $${m}$ 的差正负抵消：$${signedSum(xs.map((v) => v - m))} = 0$。`,
          ),
          [
            t(`This is the sum; it still has to be divided by $5$.`, `这是总和；还要除以 $5$。`),
            t(
              `This is one more than the median, which ignores how large the extreme values are.`,
              `这比中位数大 $1$，中位数不考虑极端值的大小。`,
            ),
            t(`This is $2$ more than the mean; recheck the sum.`, `这比平均数大 $2$；请重新核对总和。`),
          ],
        ),
      );
    const add = rng.int(2, 9);
    return spr(
      t(
        `The mean of $5$ numbers is $${m}$. Each number is increased by $${add}$. What is the mean of the new numbers?`,
        `$5$ 个数的平均数是 $${m}$。每个数都增加 $${add}$。新数的平均数是多少？`,
      ),
      m + add,
      [m, 5 * m + add, m + 5 * add],
      worked(
        [
          step("Find the old sum", "求原来的总和", `$5 \\times ${m} = ${5 * m}$.`, `$5 \\times ${m} = ${5 * m}$。`),
          step(
            "Find the new sum",
            "求新的总和",
            `Each of the $5$ numbers gains $${add}$: $${5 * m} + 5 \\times ${add} = ${5 * m + 5 * add}$.`,
            `$5$ 个数各增加 $${add}$：$${5 * m} + 5 \\times ${add} = ${5 * m + 5 * add}$。`,
          ),
          step("Divide", "相除", `$\\frac{${5 * m + 5 * add}}{5} = ${m + add}$.`, `$\\frac{${5 * m + 5 * add}}{5} = ${m + add}$。`),
        ],
        t(
          `Every value moves up $${add}$, so the balance point moves up $${add}$ too: $${m} + ${add} = ${m + add}$.`,
          `每个值都上移 $${add}$，平衡点也上移 $${add}$：$${m} + ${add} = ${m + add}$。`,
        ),
        [
          t(`This is the mean before the increase.`, `这是增加之前的平均数。`),
          t(`This adds $${add}$ once to the old sum and never divides by $5$.`, `这是把 $${add}$ 只加到原总和上一次，而且没有除以 $5$。`),
          t(
            `This adds the whole increase to the sum, $5 \\times ${add}$, but forgets to divide it by $5$.`,
            `这是把总和增加的 $5 \\times ${add}$ 全加了，却忘了除以 $5$。`,
          ),
        ],
      ),
    );
  }),
  spec("The Median of a Dataset", "数据集的中位数", ["median-and-mode"], (rng, hard) => {
    const odd = pickData(rng, 7, 1, 40);
    const even = pickData(rng, 6, 1, 40);
    if (!hard) {
      const s = sorted(odd);
      const med = medianOf(odd).toNumber();
      return mc(
        rng,
        t(`What is the median of the data set $${list(odd)}$?`, `数据集 $${list(odd)}$ 的中位数是多少？`),
        medianOf(odd),
        [
          odd[3]! === medianOf(odd).toNumber() ? odd[3]! + 1 : odd[3]!,
          Q.of(sum(odd), 7),
          sorted(odd)[2]! === medianOf(odd).toNumber() ? sorted(odd)[6]! + 1 : sorted(odd)[2]!,
        ],
        worked(
          [
            step("Sort the values", "排序", `$${list(s)}$.`, `$${list(s)}$。`),
            step(
              "Take the middle value",
              "取中间的值",
              `With $7$ values the fourth is in the middle: $${med}$.`,
              `$7$ 个值时第四个在中间：$${med}$。`,
            ),
          ],
          t(
            `Three values, $${list(s.slice(0, 3))}$, are at or below it and three, $${list(s.slice(4))}$, are at or above it.`,
            `有三个值 $${list(s.slice(0, 3))}$ 不大于它，三个值 $${list(s.slice(4))}$ 不小于它。`,
          ),
          [
            odd[3]! === med
              ? t(`This is one more than the median.`, `这比中位数大 $1$。`)
              : t(`This is the fourth value in the order given; sort the values first.`, `这是按给出顺序的第四个值；要先排序。`),
            t(`This is the mean, not the median.`, `这是平均数，不是中位数。`),
            s[2]! === med
              ? t(`This is greater than every value in the data set.`, `这比数据集中的每个值都大。`)
              : t(`This is the third sorted value, one place before the middle.`, `这是排序后的第三个值，比中间早一位。`),
          ],
        ),
      );
    }
    const s = sorted(even);
    return spr(
      t(`What is the median of the data set $${list(even)}$?`, `数据集 $${list(even)}$ 的中位数是多少？`),
      medianOf(even),
      [Q.of(sum(even), 6), sorted(even)[2]!, even[2]!],
      worked(
        [
          step("Sort the values", "排序", `$${list(s)}$.`, `$${list(s)}$。`),
          step(
            "Average the two middle values",
            "求中间两个值的平均数",
            `With $6$ values the third and fourth share the middle: $\\frac{${s[2]!} + ${s[3]!}}{2} = ${medianOf(even).toLatex()}$.`,
            `$6$ 个值时第三、第四个值共处中间：$\\frac{${s[2]!} + ${s[3]!}}{2} = ${medianOf(even).toLatex()}$。`,
          ),
        ],
        t(
          `Three values, $${list(s.slice(0, 3))}$, are at or below it and three, $${list(s.slice(3))}$, are at or above it.`,
          `有三个值 $${list(s.slice(0, 3))}$ 不大于它，三个值 $${list(s.slice(3))}$ 不小于它。`,
        ),
        [
          t(`This is the mean, not the median.`, `这是平均数，不是中位数。`),
          t(`This is only the third sorted value; average it with the fourth.`, `这只是排序后的第三个值；要与第四个值求平均。`),
          t(`This is the third value in the order given; sort the values first.`, `这是按给出顺序的第三个值；要先排序。`),
        ],
      ),
    );
  }),
  spec("Comparing Measures of Center", "比较中心度量", ["mean-of-a-data-set", "median-and-mode"], (rng, hard) => {
    const a = rng.int(10, 30);
    const big = a * rng.int(5, 12);
    const xs = [a - 2, a - 1, a, a + 1, big];
    const mean = sum(xs) / 5;
    const centers = [
      step(
        "Find the median",
        "求中位数",
        `The values are in order, and the middle one is $${a}$.`,
        `这些值已按顺序排列，中间的是 $${a}$。`,
      ),
      step("Find the mean", "求平均数", `$\\frac{${sum(xs)}}{5} = ${mean}$.`, `$\\frac{${sum(xs)}}{5} = ${mean}$。`),
    ];
    if (!hard)
      return words(
        rng,
        t(`For the data set $${list(xs)}$, how does the mean compare with the median?`, `对数据集 $${list(xs)}$，平均数与中位数相比如何？`),
        t("The mean is greater than the median.", "平均数大于中位数。"),
        [
          t("The mean is less than the median.", "平均数小于中位数。"),
          t("The mean equals the median.", "平均数等于中位数。"),
          t("The comparison cannot be made from the data.", "无法根据数据比较。"),
        ],
        worked(
          [...centers, step("Compare", "比较", `$${mean} > ${a}$, so the mean is greater.`, `$${mean} > ${a}$，所以平均数更大。`)],
          t(
            `$${mean} - ${a} = \\frac{${big - a - 2}}{5}$, which is positive because the large value $${big}$ pulls the mean up.`,
            `$${mean} - ${a} = \\frac{${big - a - 2}}{5}$，是正数，因为大数 $${big}$ 把平均数拉高了。`,
          ),
          [
            t(`The large value $${big}$ pulls the mean up, not down.`, `大数 $${big}$ 把平均数往上拉，而不是往下。`),
            t(
              `The mean equals the median only when the data balance around the middle, and $${big}$ does not.`,
              `只有数据在中间两侧平衡时平均数才等于中位数，而 $${big}$ 打破了平衡。`,
            ),
            t(`Both measures can be computed from the five values.`, `两个度量都能由这五个值算出。`),
          ],
        ),
      );
    const after = Q.of(sum(xs) - big, 4).toLatex();
    const medAfter = Q.of(2 * a - 1, 2).toLatex();
    return words(
      rng,
      t(
        `The value $${big}$ is removed from the data set $${list(xs)}$. Which statement describes the effect?`,
        `从数据集 $${list(xs)}$ 中去掉 $${big}$。哪个说法描述了其影响？`,
      ),
      t("The mean decreases more than the median.", "平均数比中位数下降得更多。"),
      [
        t("The median decreases more than the mean.", "中位数比平均数下降得更多。"),
        t("The mean and median decrease by the same amount.", "平均数和中位数下降相同的量。"),
        t("The mean increases and the median stays the same.", "平均数上升，中位数不变。"),
      ],
      worked(
        [
          ...centers,
          step(
            "Recompute without the large value",
            "去掉大数后重新计算",
            `The mean of $${list(xs.slice(0, 4))}$ is $${after}$, and the median is $\\frac{${a - 1} + ${a}}{2} = ${medAfter}$.`,
            `$${list(xs.slice(0, 4))}$ 的平均数是 $${after}$，中位数是 $\\frac{${a - 1} + ${a}}{2} = ${medAfter}$。`,
          ),
        ],
        t(
          `The median falls by only $\\frac{1}{2}$, while the mean falls from $${mean}$ to $${after}$.`,
          `中位数只下降 $\\frac{1}{2}$，而平均数从 $${mean}$ 降到 $${after}$。`,
        ),
        [
          t(
            `The median only moves from $${a}$ to $${medAfter}$, far less than the mean.`,
            `中位数只从 $${a}$ 变到 $${medAfter}$，远小于平均数的变化。`,
          ),
          t(`The mean falls far more than the median's $\\frac{1}{2}$.`, `平均数的下降远大于中位数的 $\\frac{1}{2}$。`),
          t(`Removing the largest value lowers the mean, and the median moves too.`, `去掉最大值会降低平均数，中位数也会变。`),
        ],
      ),
    );
  }),
  spec("The Relationship Between Means and Sums", "平均数与总和的关系", ["combining-means"], (rng, hard) => {
    const [n, m, k, q] = [rng.int(5, 30), rng.int(60, 95), rng.int(5, 30), rng.int(60, 95)];
    if (!hard)
      return mc(
        rng,
        t(
          `The mean score of $${n}$ students on a test is $${m}$. What is the sum of their scores?`,
          `$${n}$ 名学生考试的平均分是 $${m}$。他们的总分是多少？`,
        ),
        n * m,
        [n + m, m, n * m + n],
        worked(
          [
            step(
              "Recall the relationship",
              "回忆关系",
              `Mean $= \\frac{\\text{sum}}{\\text{count}}$, so sum $=$ mean $\\times$ count.`,
              `平均数 $= \\frac{\\text{总和}}{\\text{个数}}$，所以总和 $=$ 平均数 $\\times$ 个数。`,
            ),
            step("Multiply", "相乘", `$${m} \\times ${n} = ${n * m}$.`, `$${m} \\times ${n} = ${n * m}$。`),
          ],
          t(`$\\frac{${n * m}}{${n}} = ${m}$.`, `$\\frac{${n * m}}{${n}} = ${m}$。`),
          [
            t(`This adds the mean and the count instead of multiplying.`, `这是把平均数和人数相加，而不是相乘。`),
            t(`This is the mean, one student's typical score, not the sum.`, `这是平均数，即一名学生的典型分数，不是总和。`),
            t(`This adds one extra point for every student.`, `这是给每名学生多加了 $1$ 分。`),
          ],
        ),
      );
    const ans = Q.of(n * m + k * q, n + k);
    return spr(
      t(
        `A class of $${n}$ students has a mean score of $${m}$, and a class of $${k}$ students has a mean score of $${q}$. What is the mean score of all $${n + k}$ students?`,
        `一个 $${n}$ 人的班平均分为 $${m}$，一个 $${k}$ 人的班平均分为 $${q}$。这 $${n + k}$ 名学生的平均分是多少？`,
      ),
      Q.of(n * m + k * q, n + k),
      [Q.of(m + q, 2), Q.of(n * m + k * q, 2), Q.of(m + q, n + k)],
      worked(
        [
          step(
            "Find each class's total",
            "求各班总分",
            `$${n} \\times ${m} = ${n * m}$ and $${k} \\times ${q} = ${k * q}$.`,
            `$${n} \\times ${m} = ${n * m}$，$${k} \\times ${q} = ${k * q}$。`,
          ),
          step("Add the totals", "总分相加", `$${n * m} + ${k * q} = ${n * m + k * q}$.`, `$${n * m} + ${k * q} = ${n * m + k * q}$。`),
          step(
            "Divide by everyone",
            "除以总人数",
            `$\\frac{${n * m + k * q}}{${n + k}} = ${ans.toLatex()}$.`,
            `$\\frac{${n * m + k * q}}{${n + k}} = ${ans.toLatex()}$。`,
          ),
        ],
        t(
          `$${n + k} \\times ${ans.toLatex()} = ${n * m + k * q}$, the combined total of both classes.`,
          `$${n + k} \\times ${ans.toLatex()} = ${n * m + k * q}$，正是两班的总分。`,
        ),
        [
          t(`This averages the two means, ignoring that the classes have different sizes.`, `这是对两个平均数求平均，忽略了两班人数不同。`),
          t(
            `This divides the combined total by $2$ instead of by the $${n + k}$ students.`,
            `这是把总分除以 $2$，而不是除以 $${n + k}$ 名学生。`,
          ),
          t(
            `This adds the two means and divides by the number of students; the totals must be added instead.`,
            `这是把两个平均数相加再除以人数；应当把总分相加。`,
          ),
        ],
      ),
    );
  }),
  spec("Finding Unknown Observations From Centrality Measures", "由中心度量求未知观测值", ["combining-means"], (rng, hard) => {
    const xs = pickData(rng, 4, 60, 95);
    const miss = rng.int(60, 100);
    xs[0] = xs[0]! + ((5 - ((sum(xs) + miss) % 5)) % 5);
    const m = (sum(xs) + miss) / 5;
    if (!hard)
      return spr(
        t(
          `A student's scores on four tests are $${list(xs)}$. What score on the fifth test gives a mean of $${m}$?`,
          `一名学生四次考试的分数为 $${list(xs)}$。第五次考多少分才能使平均分为 $${m}$？`,
        ),
        miss,
        [m, 5 * m, sum(xs)],
        worked(
          [
            step(
              "Find the total needed",
              "求所需总分",
              `Five scores with mean $${m}$ total $5 \\times ${m} = ${5 * m}$.`,
              `五次平均 $${m}$ 分，总分为 $5 \\times ${m} = ${5 * m}$。`,
            ),
            step("Add the known scores", "求已知分数之和", `$${signedSum(xs)} = ${sum(xs)}$.`, `$${signedSum(xs)} = ${sum(xs)}$。`),
            step("Subtract", "相减", `$${5 * m} - ${sum(xs)} = ${miss}$.`, `$${5 * m} - ${sum(xs)} = ${miss}$。`),
          ],
          t(
            `$\\frac{${sum(xs)} + ${miss}}{5} = \\frac{${5 * m}}{5} = ${m}$.`,
            `$\\frac{${sum(xs)} + ${miss}}{5} = \\frac{${5 * m}}{5} = ${m}$。`,
          ),
          [
            t(`This is the target mean, not the score needed.`, `这是目标平均分，不是所需分数。`),
            t(`This is the total of all five scores; subtract the four known ones.`, `这是五次的总分；还要减去已知的四次。`),
            t(`This is the sum of the four known scores.`, `这是已知四次分数之和。`),
          ],
        ),
      );
    const v1 = rng.int(10, 30);
    const v2 = v1 + rng.int(1, 4);
    const xv = v2 + rng.int(1, 4);
    const v4 = xv + 2 * rng.int(1, 4);
    const v5 = v4 + rng.int(1, 5);
    const v6 = v5 + rng.int(1, 5);
    const midpoint = (xv + v4) / 2;
    return spr(
      t(
        `The data set $${v1}, ${v2}, x, ${v4}, ${v5}, ${v6}$ is written in increasing order, and its median is $${midpoint}$. What is the value of $x$?`,
        `数据集 $${v1}, ${v2}, x, ${v4}, ${v5}, ${v6}$ 按递增顺序排列，中位数为 $${midpoint}$。$x$ 的值是多少？`,
      ),
      xv,
      [midpoint, v4, 2 * midpoint + v4],
      worked(
        [
          step(
            "Write the median",
            "写出中位数",
            `With six values, the median is the mean of the third and fourth: $\\frac{x + ${v4}}{2} = ${midpoint}$.`,
            `六个值时，中位数是第三和第四个值的平均数：$\\frac{x + ${v4}}{2} = ${midpoint}$。`,
          ),
          step(
            "Solve",
            "求解",
            `$x + ${v4} = 2 \\times ${midpoint} = ${2 * midpoint}$, so $x = ${2 * midpoint} - ${v4} = ${xv}$.`,
            `$x + ${v4} = 2 \\times ${midpoint} = ${2 * midpoint}$，所以 $x = ${2 * midpoint} - ${v4} = ${xv}$。`,
          ),
        ],
        t(
          `$${v2} < ${xv} < ${v4}$ keeps the order, and $\\frac{${xv} + ${v4}}{2} = ${midpoint}$.`,
          `$${v2} < ${xv} < ${v4}$ 保持了顺序，且 $\\frac{${xv} + ${v4}}{2} = ${midpoint}$。`,
        ),
        [
          t(`This is the median itself; $x$ is only one of the two middle values.`, `这是中位数本身；$x$ 只是中间两个值之一。`),
          t(`This is the fourth value, the other middle value.`, `这是第四个值，即另一个中间值。`),
          t(`This adds $${v4}$ instead of subtracting it.`, `这是加上了 $${v4}$，而不是减去。`),
        ],
      ),
    );
  }),
  spec("Tabular Datasets", "表格数据", ["frequency-tables"], (rng, hard) => {
    const ys = pickData(rng, 4, 10, 90);
    const labels = ["2021", "2022", "2023", "2024"];
    const tb = table("\\text{Year}", "\\text{Sales}", labels, ys);
    if (!hard)
      return mc(
        rng,
        t(
          `The table shows a store's sales in thousands of units. What were the total sales for all four years, in thousands of units?\n\n${tb}`,
          `表格给出某店的销量（千件）。四年总销量是多少千件？\n\n${tb}`,
        ),
        sum(ys),
        [Math.max(...ys), sum(ys) - ys[0]!, ys[0]! + ys[3]!],
        worked(
          [
            step("Read the four values", "读出四个值", `$${list(ys)}$.`, `$${list(ys)}$。`),
            step("Add them", "相加", `$${signedSum(ys)} = ${sum(ys)}$.`, `$${signedSum(ys)} = ${sum(ys)}$。`),
          ],
          t(
            `In pairs: $${ys[0]! + ys[1]!} + ${ys[2]! + ys[3]!} = ${sum(ys)}$.`,
            `两两相加：$${ys[0]! + ys[1]!} + ${ys[2]! + ys[3]!} = ${sum(ys)}$。`,
          ),
          [
            t(`This is the greatest single year, not the total.`, `这是单年最大值，不是总和。`),
            t(`This leaves out 2021.`, `这是漏掉了 2021 年。`),
            t(`This adds only the first and last years.`, `这是只加了第一年和最后一年。`),
          ],
        ),
      );
    const d = ys[3]! - ys[0]!;
    return spr(
      t(
        `The table shows a store's sales in thousands of units. By how many thousand units did sales change from 2021 to 2024? Give the 2024 value minus the 2021 value.\n\n${tb}`,
        `表格给出某店的销量（千件）。从 2021 年到 2024 年销量变化了多少千件？（用 2024 年的值减 2021 年的值。）\n\n${tb}`,
      ),
      ys[3]! - ys[0]!,
      [ys[0]! - ys[3]!, ys[3]!, ys[2]! - ys[1]!],
      worked(
        [
          step(
            "Read the two years",
            "读出两年的值",
            `2021: $${ys[0]!}$; 2024: $${ys[3]!}$.`,
            `2021 年：$${ys[0]!}$；2024 年：$${ys[3]!}$。`,
          ),
          step("Subtract", "相减", `$${ys[3]!} - ${ys[0]!} = ${d}$.`, `$${ys[3]!} - ${ys[0]!} = ${d}$。`),
        ],
        t(`Starting from $${ys[0]!}$ and changing by $${d}$ gives $${ys[3]!}$.`, `从 $${ys[0]!}$ 开始变化 $${d}$ 得 $${ys[3]!}$。`),
        [
          t(
            `This subtracts in the wrong order; the question asks for 2024 minus 2021.`,
            `这是减的顺序反了；题目要的是 2024 年减 2021 年。`,
          ),
          t(`This is the 2024 value alone, not the change.`, `这只是 2024 年的值，不是变化量。`),
          t(`This is the change from 2022 to 2023.`, `这是从 2022 年到 2023 年的变化。`),
        ],
      ),
    );
  }),
  spec("Frequency Tables", "频数表", ["frequency-tables"], (rng, hard) => {
    const vals = [1, 2, 3, 4, 5];
    const fr = pickData(rng, 5, 1, 12);
    const tb = table("\\text{Value}", "\\text{Frequency}", vals, fr);
    const total = sum(fr);
    if (!hard)
      return mc(
        rng,
        t(
          `The frequency table summarizes a data set. How many values are in the data set?\n\n${tb}`,
          `频数表总结了一个数据集。数据集有多少个值？\n\n${tb}`,
        ),
        total,
        [5, 15, total + 5],
        worked(
          [
            step(
              "Read the frequencies",
              "读出频数",
              `Each frequency counts how many times a value occurs: $${list(fr)}$.`,
              `每个频数表示一个值出现的次数：$${list(fr)}$。`,
            ),
            step("Add them", "相加", `$${signedSum(fr)} = ${total}$.`, `$${signedSum(fr)} = ${total}$。`),
          ],
          t(
            `In two groups: $${fr[0]! + fr[1]!} + ${fr[2]! + fr[3]! + fr[4]!} = ${total}$.`,
            `分两组相加：$${fr[0]! + fr[1]!} + ${fr[2]! + fr[3]! + fr[4]!} = ${total}$。`,
          ),
          [
            t(`This is the number of different values, not the number of values.`, `这是不同值的个数，不是值的总个数。`),
            t(`This adds the values $1$ to $5$ instead of their frequencies.`, `这是把值 $1$ 到 $5$ 相加，而不是把频数相加。`),
            t(`This adds the $5$ different values to the count.`, `这是把 $5$ 个不同的值又加进了个数。`),
          ],
        ),
      );
    return spr(
      t(
        `The frequency table summarizes a data set. How many values in the data set are greater than $3$?\n\n${tb}`,
        `频数表总结了一个数据集。数据集中有多少个值大于 $3$？\n\n${tb}`,
      ),
      fr[3]! + fr[4]!,
      [fr[3]!, fr[2]! + fr[3]! + fr[4]!, total],
      worked(
        [
          step("Pick the values", "选出值", `The values greater than $3$ are $4$ and $5$.`, `大于 $3$ 的值是 $4$ 和 $5$。`),
          step(
            "Add their frequencies",
            "频数相加",
            `$${fr[3]!} + ${fr[4]!} = ${fr[3]! + fr[4]!}$.`,
            `$${fr[3]!} + ${fr[4]!} = ${fr[3]! + fr[4]!}$。`,
          ),
        ],
        t(
          `All $${total}$ values minus the $${fr[0]! + fr[1]! + fr[2]!}$ that are at most $3$ leaves $${fr[3]! + fr[4]!}$.`,
          `全部 $${total}$ 个值减去不超过 $3$ 的 $${fr[0]! + fr[1]! + fr[2]!}$ 个，剩下 $${fr[3]! + fr[4]!}$ 个。`,
        ),
        [
          t(`This counts only the value $4$; $5$ is greater than $3$ too.`, `这只数了值 $4$；$5$ 也大于 $3$。`),
          t(`This includes $3$, which is not greater than $3$.`, `这包含了 $3$，而 $3$ 不大于 $3$。`),
          t(`This counts every value in the data set.`, `这是数了数据集中的全部值。`),
        ],
      ),
    );
  }),
  spec("Box Plots", "箱线图", ["box-plots"], (rng, hard) => {
    const gap = 5;
    const min = rng.int(1, 6) * gap;
    const q1 = min + rng.int(1, 3) * gap;
    const med = q1 + rng.int(1, 3) * gap;
    const q3 = med + rng.int(1, 3) * gap;
    const max = q3 + rng.int(1, 3) * gap;
    const fig = boxFig(min, q1, med, q3, max, 0, 100);
    const parts = step(
      "Name the parts",
      "认出各部分",
      `The whiskers end at the minimum $${min}$ and maximum $${max}$; the box runs from the first quartile $${q1}$ to the third quartile $${q3}$; the line inside it is the median.`,
      `须线的两端是最小值 $${min}$ 和最大值 $${max}$；箱子从下四分位数 $${q1}$ 到上四分位数 $${q3}$；箱内的线是中位数。`,
    );
    if (!hard)
      return mc(
        rng,
        t(`The box plot summarizes a data set. What is the median?`, `箱线图总结了一个数据集。中位数是多少？`),
        med,
        [q1, q3, max],
        worked(
          [parts, step("Read the median", "读出中位数", `The line inside the box is at $${med}$.`, `箱内的线在 $${med}$ 处。`)],
          t(
            `The median lies inside the box, between the quartiles: $${q1} < ${med} < ${q3}$.`,
            `中位数在箱内，位于两个四分位数之间：$${q1} < ${med} < ${q3}$。`,
          ),
          [
            t(`This is the first quartile, the left edge of the box.`, `这是下四分位数，即箱子的左边。`),
            t(`This is the third quartile, the right edge of the box.`, `这是上四分位数，即箱子的右边。`),
            t(`This is the maximum, the end of the right whisker.`, `这是最大值，即右须线的端点。`),
          ],
        ),
        fig,
      );
    return spr(
      t(`The box plot summarizes a data set. What is the interquartile range?`, `箱线图总结了一个数据集。四分位距是多少？`),
      q3 - q1,
      [max - min, med, q3],
      worked(
        [parts, step("Subtract the quartiles", "四分位数相减", `$${q3} - ${q1} = ${q3 - q1}$.`, `$${q3} - ${q1} = ${q3 - q1}$。`)],
        t(
          `The interquartile range is the width of the box, which holds the middle half of the data, from $${q1}$ to $${q3}$.`,
          `四分位距是箱子的宽度，箱子包含中间一半的数据，从 $${q1}$ 到 $${q3}$。`,
        ),
        [
          t(`This is the range, from the minimum to the maximum.`, `这是极差，从最小值到最大值。`),
          t(`This is the median, not a spread.`, `这是中位数，不是离散程度。`),
          t(`This is the third quartile alone; subtract the first quartile.`, `这只是上四分位数；还要减去下四分位数。`),
        ],
      ),
      fig,
    );
  }),
  spec(
    "Measuring Centrality From Frequency Tables",
    "由频数表求中心度量",
    ["calculating-means-from-frequency-tables", "calculating-medians-from-frequency-tables"],
    (rng, hard) => {
      const vals = [2, 4, 6, 8];
      const fr = pickData(rng, 4, 1, 9);
      const n = sum(fr);
      const tot = sum(fr.map((f, i) => f * vals[i]!));
      const tb = table("\\text{Value}", "\\text{Frequency}", vals, fr);
      const all = vals.flatMap((v, i) => Array.from({ length: fr[i]! }, () => v));
      const count = step("Count the values", "数出值的个数", `$${signedSum(fr)} = ${n}$ values.`, `共 $${signedSum(fr)} = ${n}$ 个值。`);
      if (!hard) {
        const mean = Q.of(tot, n).toLatex();
        return spr(
          t(
            `The frequency table summarizes a data set. What is the mean of the data?\n\n${tb}`,
            `频数表总结了一个数据集。数据的平均数是多少？\n\n${tb}`,
          ),
          Q.of(tot, n),
          [5, Q.of(tot, 4), Q.of(n, 4)],
          worked(
            [
              step(
                "Add the values",
                "求值的总和",
                `Multiply each value by its frequency: $${fr.map((f, i) => `${f} \\times ${vals[i]!}`).join(" + ")} = ${tot}$.`,
                `每个值乘以其频数：$${fr.map((f, i) => `${f} \\times ${vals[i]!}`).join(" + ")} = ${tot}$。`,
              ),
              count,
              step("Divide", "相除", `$\\frac{${tot}}{${n}} = ${mean}$.`, `$\\frac{${tot}}{${n}} = ${mean}$。`),
            ],
            t(`$${n} \\times ${mean} = ${tot}$, the sum of all the values.`, `$${n} \\times ${mean} = ${tot}$，正是所有值的总和。`),
            [
              t(
                `This is the mean of the four listed values, ignoring how often each occurs.`,
                `这是四个列出的值的平均数，忽略了各自出现的次数。`,
              ),
              t(`This divides by the $4$ columns instead of the $${n}$ values.`, `这是除以 $4$ 列，而不是除以 $${n}$ 个值。`),
              t(`This is the mean of the frequencies, not of the values.`, `这是频数的平均数，不是值的平均数。`),
            ],
          ),
        );
      }
      const med = medianOf(all);
      const cum = fr.map((_, i) => sum(fr.slice(0, i + 1)));
      const pos =
        n % 2
          ? t(`The middle is position $${(n + 1) / 2}$.`, `中间是第 $${(n + 1) / 2}$ 个。`)
          : t(`The middle is positions $${n / 2}$ and $${n / 2 + 1}$.`, `中间是第 $${n / 2}$ 和第 $${n / 2 + 1}$ 个。`);
      const below = all.filter((v) => v < med.toNumber()).length;
      const above = all.filter((v) => v > med.toNumber()).length;
      return spr(
        t(
          `The frequency table summarizes a data set. What is the median of the data?\n\n${tb}`,
          `频数表总结了一个数据集。数据的中位数是多少？\n\n${tb}`,
        ),
        medianOf(all),
        [Q.of(tot, n), Q.of(n, 2), Q.of(5).add(Q.of(1, 2))],
        worked(
          [
            count,
            step("Find the middle position", "找出中间位置", pos.en, pos["zh-CN"]),
            step(
              "Count through the table",
              "沿表格累计",
              `The running totals are $${list(cum)}$ for the values $2, 4, 6, 8$, so the middle is at $${med.toLatex()}$.`,
              `值 $2, 4, 6, 8$ 的累计个数为 $${list(cum)}$，所以中间在 $${med.toLatex()}$ 处。`,
            ),
          ],
          t(
            `$${below}$ values lie below $${med.toLatex()}$ and $${above}$ lie above it, neither more than half of $${n}$.`,
            `有 $${below}$ 个值小于 $${med.toLatex()}$，$${above}$ 个值大于它，都不超过 $${n}$ 的一半。`,
          ),
          [
            t(`This is the mean, not the median.`, `这是平均数，不是中位数。`),
            t(`This is the middle position, not the value found there.`, `这是中间的位置，不是那里的值。`),
            t(
              `The median here is one of $2, 4, 6, 8$ or halfway between two neighbors of them, and $\\frac{11}{2}$ is neither.`,
              `这里的中位数是 $2, 4, 6, 8$ 之一或两个相邻值的中点，而 $\\frac{11}{2}$ 都不是。`,
            ),
          ],
        ),
      );
    },
  ),
  spec("Bounding Statistical Metrics", "估计统计量的范围", ["bounding-statistics-for-grouped-data"], (rng, hard) => {
    const fr = pickData(rng, 3, 2, 12);
    const w = rng.pick([5, 10, 20, 25]);
    const lo = rng.int(1, 4) * 10;
    const tops = [0, 1, 2].map((i) => lo + (i + 1) * w - 1);
    const groups = [0, 1, 2].map((i) => `${lo + i * w}\\text{-}${tops[i]!}`);
    const tb = table("\\text{Range}", "\\text{Frequency}", groups, fr);
    const most = sum(fr.map((f, i) => f * tops[i]!));
    const least = sum(fr.map((f, i) => f * (lo + i * w)));
    if (!hard)
      return spr(
        t(
          `The table groups a data set of integers. What is the greatest possible value of the sum of the data?\n\n${tb}`,
          `表格给出一个整数数据集的分组。数据总和的最大可能值是多少？\n\n${tb}`,
        ),
        most,
        [least, tops[2]! * sum(fr), tops[2]! * fr[2]!],
        worked(
          [
            step(
              "Push each value to the top",
              "每个值取上限",
              `The sum is greatest when every value is at the top of its group: $${tops[0]!}$, $${tops[1]!}$ and $${tops[2]!}$.`,
              `每个值都取其组的上限时总和最大：$${tops[0]!}$、$${tops[1]!}$ 和 $${tops[2]!}$。`,
            ),
            step(
              "Add the groups",
              "各组相加",
              `$${fr.map((f, i) => `${f} \\times ${tops[i]!}`).join(" + ")} = ${most}$.`,
              `$${fr.map((f, i) => `${f} \\times ${tops[i]!}`).join(" + ")} = ${most}$。`,
            ),
          ],
          t(
            `The least possible sum is $${least}$, and moving each of the $${sum(fr)}$ values up $${w - 1}$ adds $${(w - 1) * sum(fr)}$: $${least} + ${(w - 1) * sum(fr)} = ${most}$.`,
            `最小可能总和是 $${least}$，把 $${sum(fr)}$ 个值各上移 $${w - 1}$，增加 $${(w - 1) * sum(fr)}$：$${least} + ${(w - 1) * sum(fr)} = ${most}$。`,
          ),
          [
            t(`This is the least possible sum, with every value at the bottom of its group.`, `这是最小可能总和，每个值都取其组的下限。`),
            t(
              `This puts every value at the top of the highest group, but each must stay in its own group.`,
              `这是把每个值都放到最高组的上限，但每个值必须留在自己的组里。`,
            ),
            t(`This counts only the highest group.`, `这只算了最高的一组。`),
          ],
        ),
      );
    return spr(
      t(
        `The table groups a data set of integers. What is the greatest possible range of the data?\n\n${tb}`,
        `表格给出一个整数数据集的分组。数据的极差最大可能是多少？\n\n${tb}`,
      ),
      tops[2]! - lo,
      [2 * w, tops[2]!, tops[1]! - lo],
      worked(
        [
          step(
            "Choose the extremes",
            "选取极端值",
            `The smallest possible minimum is $${lo}$ and the largest possible maximum is $${tops[2]!}$.`,
            `最小值最小可取 $${lo}$，最大值最大可取 $${tops[2]!}$。`,
          ),
          step("Subtract", "相减", `$${tops[2]!} - ${lo} = ${tops[2]! - lo}$.`, `$${tops[2]!} - ${lo} = ${tops[2]! - lo}$。`),
        ],
        t(
          `Every value lies between $${lo}$ and $${tops[2]!}$, so no range can be larger than $${tops[2]! - lo}$.`,
          `每个值都在 $${lo}$ 与 $${tops[2]!}$ 之间，所以极差不可能超过 $${tops[2]! - lo}$。`,
        ),
        [
          t(`This is the distance between the starts of the first and last groups.`, `这是第一组与最后一组起点之间的距离。`),
          t(`This is the largest possible maximum alone; subtract the minimum.`, `这只是最大值的上限；还要减去最小值。`),
          t(`This uses the top of the middle group instead of the highest group.`, `这是用了中间组的上限，而不是最高组的。`),
        ],
      ),
    );
  }),
  spec("Comparing Data Sets", "比较数据集", ["comparing-effects-of-data-change-on-measures-of-centrality"], (rng, hard) => {
    const a = rng.int(10, 40);
    const d = rng.int(1, 3);
    const e = d + rng.int(3, 8);
    const A = [a - 2 * d, a - d, a, a + d, a + 2 * d];
    const B = [a - 2 * e, a - e, a, a + e, a + 2 * e];
    if (!hard)
      return words(
        rng,
        t(
          `Data set A is $${list(A)}$ and data set B is $${list(B)}$. Which statement is true?`,
          `数据集 A 是 $${list(A)}$，数据集 B 是 $${list(B)}$。哪个说法正确？`,
        ),
        t("The sets have equal means, and set B has the greater standard deviation.", "两组平均数相等，B 组标准差更大。"),
        [
          t("The sets have equal means, and set A has the greater standard deviation.", "两组平均数相等，A 组标准差更大。"),
          t("Set B has the greater mean and the same standard deviation.", "B 组平均数更大，标准差相同。"),
          t("Set A has the greater mean and the greater standard deviation.", "A 组平均数更大，标准差也更大。"),
        ],
        worked(
          [
            step(
              "Compare the means",
              "比较平均数",
              `Each set is symmetric about $${a}$, so both means are $${a}$.`,
              `每组都关于 $${a}$ 对称，所以两组的平均数都是 $${a}$。`,
            ),
            step(
              "Compare the spreads",
              "比较离散程度",
              `The values of A lie $${d}$ and $${2 * d}$ from the center; those of B lie $${e}$ and $${2 * e}$ away, farther, so B has the greater standard deviation.`,
              `A 的值离中心 $${d}$ 和 $${2 * d}$；B 的值离中心 $${e}$ 和 $${2 * e}$，更远，所以 B 的标准差更大。`,
            ),
          ],
          t(`The ranges agree: B spans $${4 * e}$ and A spans only $${4 * d}$.`, `极差也一致：B 的极差为 $${4 * e}$，A 只有 $${4 * d}$。`),
          [
            t(
              `The values of A lie closer to the center, so A has the smaller standard deviation.`,
              `A 的值离中心更近，所以 A 的标准差更小。`,
            ),
            t(`Both means are $${a}$, and the spreads differ.`, `两组平均数都是 $${a}$，而离散程度不同。`),
            t(`Both means are $${a}$, and A is the less spread set.`, `两组平均数都是 $${a}$，而 A 是更集中的一组。`),
          ],
        ),
      );
    return spr(
      t(
        `Data set A is $${list(A)}$ and data set B is $${list(B)}$. What is the range of B minus the range of A?`,
        `数据集 A 是 $${list(A)}$，数据集 B 是 $${list(B)}$。B 的极差减 A 的极差是多少？`,
      ),
      4 * (e - d),
      [e - d, 2 * (e - d), 4 * e],
      worked(
        [
          step(
            "Find the range of B",
            "求后一组的极差",
            `$${a + 2 * e} - ${par(a - 2 * e)} = ${4 * e}$.`,
            `$${a + 2 * e} - ${par(a - 2 * e)} = ${4 * e}$。`,
          ),
          step(
            "Find the range of A",
            "求前一组的极差",
            `$${a + 2 * d} - ${a - 2 * d} = ${4 * d}$.`,
            `$${a + 2 * d} - ${a - 2 * d} = ${4 * d}$。`,
          ),
          step("Subtract", "相减", `$${4 * e} - ${4 * d} = ${4 * (e - d)}$.`, `$${4 * e} - ${4 * d} = ${4 * (e - d)}$。`),
        ],
        t(
          `Each end of B lies $${2 * (e - d)}$ beyond the matching end of A, and two ends give $2 \\times ${2 * (e - d)} = ${4 * (e - d)}$.`,
          `B 的每一端都比 A 的对应端远 $${2 * (e - d)}$，两端合计 $2 \\times ${2 * (e - d)} = ${4 * (e - d)}$。`,
        ),
        [
          t(`This is the difference between the step sizes, not between the ranges.`, `这是步长之差，不是极差之差。`),
          t(`This counts only one end of the sets.`, `这只算了数据集的一端。`),
          t(`This is the range of B alone.`, `这只是 B 组的极差。`),
        ],
      ),
    );
  }),
  spec(
    "Comparing Data Sets Presented Visually",
    "比较以图形呈现的数据集",
    ["comparing-effects-of-data-change-on-measures-of-centrality", "box-plots"],
    (rng, hard) => {
      const q = rng.int(2, 6) * 5;
      const d = rng.int(1, 3) * 5;
      const e = rng.int(1, 3) * 5;
      const figA = boxFig(q - 5, q, q + d, q + 2 * d, q + 2 * d + 5, 0, 100);
      if (!hard)
        return spr(
          t(
            `The box plot shows data set A. Data set B has every value of A increased by $${e}$. What is the median of data set B?`,
            `箱线图显示数据集 A。数据集 B 的每个值都比 A 大 $${e}$。数据集 B 的中位数是多少？`,
          ),
          q + d + e,
          [q + d, q + e, q + 2 * d],
          worked(
            [
              step("Read the median of A", "读出原数据的中位数", `The line inside the box is at $${q + d}$.`, `箱内的线在 $${q + d}$ 处。`),
              step(
                "Apply the shift",
                "应用平移",
                `Every value rises $${e}$: $${q + d} + ${e} = ${q + d + e}$.`,
                `每个值都增加 $${e}$：$${q + d} + ${e} = ${q + d + e}$。`,
              ),
            ],
            t(
              `The middle value of A is still the middle value of B after the shift, just $${e}$ higher.`,
              `平移后 A 的中间值仍是 B 的中间值，只是高了 $${e}$。`,
            ),
            [
              t(`This is the median of A, before the shift.`, `这是 A 组平移前的中位数。`),
              t(`This shifts the first quartile instead of the median.`, `这是平移了下四分位数，而不是中位数。`),
              t(`This is the third quartile of A.`, `这是 A 组的上四分位数。`),
            ],
          ),
          figA,
        );
      return spr(
        t(
          `The box plot shows data set A. Data set B has every value of A increased by $${e}$. What is the interquartile range of data set B?`,
          `箱线图显示数据集 A。数据集 B 的每个值都比 A 大 $${e}$。数据集 B 的四分位距是多少？`,
        ),
        2 * d,
        [2 * d + e, e, q],
        worked(
          [
            step("Find the spread of A", "求原数据的四分位距", `$${q + 2 * d} - ${q} = ${2 * d}$.`, `$${q + 2 * d} - ${q} = ${2 * d}$。`),
            step(
              "Apply the shift",
              "应用平移",
              `A shift moves both quartiles by $${e}$ and leaves their difference alone.`,
              `平移使两个四分位数都移动 $${e}$，它们的差不变。`,
            ),
          ],
          t(
            `The quartiles of B are $${q + e}$ and $${q + 2 * d + e}$, and $${q + 2 * d + e} - ${q + e} = ${2 * d}$.`,
            `B 组的四分位数是 $${q + e}$ 和 $${q + 2 * d + e}$，$${q + 2 * d + e} - ${q + e} = ${2 * d}$。`,
          ),
          [
            t(
              `This adds the shift to the interquartile range; a shift does not change spread.`,
              `这是把平移量加到了四分位距上；平移不改变离散程度。`,
            ),
            t(`This is the shift itself.`, `这是平移量本身。`),
            t(`This is the first quartile of A, not a spread.`, `这是 A 组的下四分位数，不是离散程度。`),
          ],
        ),
        figA,
      );
    },
  ),
  spec(
    "Comparing Centrality Measures From Frequency Tables",
    "由频数表比较中心度量",
    ["calculating-means-from-frequency-tables"],
    (rng, hard) => {
      const low = rng.int(4, 12);
      const high = rng.int(1, 3);
      const tb = table("\\text{Value}", "\\text{Frequency}", [1, 2, 3, 20], [low, low, low, high]);
      const n = 3 * low + high;
      const tot = 6 * low + 20 * high;
      const centers = [
        step(
          "Find the median",
          "求中位数",
          `There are $${n}$ values. The $1$s fill positions $1$ to $${low}$ and the $2$s fill $${low + 1}$ to $${2 * low}$, which holds the middle, so the median is $2$.`,
          `共 $${n}$ 个值。$1$ 占第 $1$ 到第 $${low}$ 个，$2$ 占第 $${low + 1}$ 到第 $${2 * low}$ 个，中间位置就在其中，所以中位数是 $2$。`,
        ),
        step(
          "Find the mean",
          "求平均数",
          `$\\frac{${low} \\times 1 + ${low} \\times 2 + ${low} \\times 3 + ${high} \\times 20}{${n}} = \\frac{${tot}}{${n}}$.`,
          `$\\frac{${low} \\times 1 + ${low} \\times 2 + ${low} \\times 3 + ${high} \\times 20}{${n}} = \\frac{${tot}}{${n}}$。`,
        ),
      ];
      const check = t(
        `$\\frac{${tot}}{${n}} - 2 = \\frac{${tot} - ${2 * n}}{${n}} = \\frac{${tot - 2 * n}}{${n}}$, which is positive: the value $20$ pulls the mean up.`,
        `$\\frac{${tot}}{${n}} - 2 = \\frac{${tot} - ${2 * n}}{${n}} = \\frac{${tot - 2 * n}}{${n}}$，是正数：值 $20$ 把平均数拉高了。`,
      );
      if (!hard)
        return words(
          rng,
          t(`For the data in the frequency table, which statement is true?\n\n${tb}`, `对频数表中的数据，哪个说法正确？\n\n${tb}`),
          t("The mean is greater than the median.", "平均数大于中位数。"),
          [
            t("The mean is less than the median.", "平均数小于中位数。"),
            t("The mean equals the median.", "平均数等于中位数。"),
            t("The median is greater than $3$.", "中位数大于 $3$。"),
          ],
          worked([...centers, step("Compare", "比较", `The mean is more than $2$, the median.`, `平均数大于中位数 $2$。`)], check, [
            t(`The large value $20$ pulls the mean up, above the median.`, `大值 $20$ 把平均数拉到中位数之上。`),
            t(`The data are not balanced around $2$, because of the value $20$.`, `因为有值 $20$，数据并不在 $2$ 两侧平衡。`),
            t(
              `The median is $2$; the few $20$s are not enough to move the middle position.`,
              `中位数是 $2$；为数不多的 $20$ 不足以移动中间位置。`,
            ),
          ]),
        );
      return spr(
        t(
          `For the data in the frequency table, what is the mean minus the median?\n\n${tb}`,
          `对频数表中的数据，平均数减中位数是多少？\n\n${tb}`,
        ),
        Q.of(tot, n).sub(Q.of(2)),
        [Q.of(tot, n), Q.of(tot, 4).sub(Q.of(2)), 2],
        worked(
          [
            ...centers,
            step(
              "Subtract",
              "相减",
              `$\\frac{${tot}}{${n}} - 2 = ${Q.of(tot, n).sub(Q.of(2)).toLatex()}$.`,
              `$\\frac{${tot}}{${n}} - 2 = ${Q.of(tot, n).sub(Q.of(2)).toLatex()}$。`,
            ),
          ],
          check,
          [
            t(`This is the mean alone; subtract the median $2$.`, `这只是平均数；还要减去中位数 $2$。`),
            t(`This divides the total by the $4$ columns instead of the $${n}$ values.`, `这是把总和除以 $4$ 列，而不是除以 $${n}$ 个值。`),
            t(`This is the median alone.`, `这只是中位数。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Comparing Centrality Measures With Symmetric Datasets",
    "比较对称数据集的中心度量",
    ["mean-of-a-data-set", "median-and-mode"],
    (rng, hard) => {
      const a = rng.int(10, 40);
      const [p, q] = [rng.int(1, 4), rng.int(5, 9)];
      const xs = [a - q, a - p, a, a + p, a + q];
      if (!hard)
        return words(
          rng,
          t(`For the data set $${list(xs)}$, which statement is true?`, `对数据集 $${list(xs)}$，哪个说法正确？`),
          t("The mean equals the median.", "平均数等于中位数。"),
          [
            t("The mean is greater than the median.", "平均数大于中位数。"),
            t("The mean is less than the median.", "平均数小于中位数。"),
            t("The mean and median cannot be compared.", "平均数与中位数无法比较。"),
          ],
          worked(
            [
              step(
                "Find the median",
                "求中位数",
                `The values are in order and the middle one is $${a}$.`,
                `这些值已按顺序排列，中间的是 $${a}$。`,
              ),
              step(
                "Find the mean",
                "求平均数",
                `The pairs $${a - q}, ${a + q}$ and $${a - p}, ${a + p}$ each add to $${2 * a}$, so the sum is $${5 * a}$ and the mean is $${a}$.`,
                `$${a - q}, ${a + q}$ 与 $${a - p}, ${a + p}$ 两对各自之和为 $${2 * a}$，所以总和为 $${5 * a}$，平均数为 $${a}$。`,
              ),
            ],
            t(
              `$${signedSum(xs)} = ${5 * a}$ and $\\frac{${5 * a}}{5} = ${a}$.`,
              `$${signedSum(xs)} = ${5 * a}$，且 $\\frac{${5 * a}}{5} = ${a}$。`,
            ),
            [
              t(`The values balance around $${a}$, so nothing pulls the mean up.`, `这些值在 $${a}$ 两侧平衡，没有什么把平均数拉高。`),
              t(`The values balance around $${a}$, so nothing pulls the mean down.`, `这些值在 $${a}$ 两侧平衡，没有什么把平均数拉低。`),
              t(`Both measures can be computed, and both are $${a}$.`, `两个度量都能算出，而且都是 $${a}$。`),
            ],
          ),
        );
      return spr(
        t(
          `The values of a symmetric data set are $${list(xs.slice(0, 2))}, ${a}, ${a + p}$ and one more value. What is the missing value?`,
          `一个对称数据集的值为 $${list(xs.slice(0, 2))}, ${a}, ${a + p}$ 和另一个值。缺失的值是多少？`,
        ),
        a + q,
        [a + p + 1, a, a - q],
        worked(
          [
            step(
              "Find the center",
              "找出中心",
              `$${a - p}$ and $${a + p}$ are paired around $${a}$, so the center is $${a}$.`,
              `$${a - p}$ 和 $${a + p}$ 关于 $${a}$ 成对，所以中心是 $${a}$。`,
            ),
            step(
              "Pair the remaining value",
              "为剩下的值配对",
              `$${a - q}$ is $${q}$ below the center, so its partner is $${a} + ${q} = ${a + q}$.`,
              `$${a - q}$ 比中心小 $${q}$，所以它的对应值是 $${a} + ${q} = ${a + q}$。`,
            ),
          ],
          t(
            `$${a} - ${a - q} = ${q}$ and $${a + q} - ${a} = ${q}$: the same distance on each side.`,
            `$${a} - ${a - q} = ${q}$，$${a + q} - ${a} = ${q}$：两侧距离相同。`,
          ),
          [
            t(
              `This is just past $${a + p}$; symmetry needs a value $${q}$ above the center.`,
              `这只比 $${a + p}$ 大一点；对称要求一个比中心大 $${q}$ 的值。`,
            ),
            t(`This is the center, which is already in the data.`, `这是中心，已经在数据中了。`),
            t(`This value is already listed; its partner is missing.`, `这个值已经列出了；缺的是它的对应值。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Comparing Statistical Effects of Data Change",
    "比较数据变化的统计效果",
    ["statistical-effects-of-data-transformations"],
    (rng, hard) => {
      const xs = sorted(pickData(rng, 5, 10, 30));
      const k = rng.int(2, 5);
      if (!hard) {
        const gaps = xs.slice(1).map((v, i) => v - xs[i]!);
        return words(
          rng,
          t(
            `Each value in the data set $${list(xs)}$ is increased by $${k}$. Which statement is true of the new data set?`,
            `数据集 $${list(xs)}$ 的每个值都增加 $${k}$。关于新数据集，哪个说法正确？`,
          ),
          t("The mean increases, and the standard deviation stays the same.", "平均数增加，标准差不变。"),
          [
            t("The mean stays the same, and the standard deviation increases.", "平均数不变，标准差增加。"),
            t("Both the mean and the standard deviation increase.", "平均数和标准差都增加。"),
            t("Neither the mean nor the standard deviation changes.", "平均数和标准差都不变。"),
          ],
          worked(
            [
              step(
                "Follow the mean",
                "看平均数",
                `Every value rises $${k}$, so the mean rises $${k}$.`,
                `每个值都增加 $${k}$，所以平均数增加 $${k}$。`,
              ),
              step(
                "Follow the spread",
                "看离散程度",
                `The distances between values do not change, so the standard deviation stays the same.`,
                `值之间的距离不变，所以标准差不变。`,
              ),
            ],
            t(
              `The gaps between neighboring values are $${list(gaps)}$ before and after the shift.`,
              `平移前后相邻值的间隔都是 $${list(gaps)}$。`,
            ),
            [
              t(`The mean moves up by $${k}$, and the spread does not change.`, `平均数上移 $${k}$，离散程度不变。`),
              t(`Adding the same amount to every value does not spread the values out.`, `每个值加上相同的数不会使数据更分散。`),
              t(`The mean moves up by $${k}$.`, `平均数上移了 $${k}$。`),
            ],
          ),
        );
      }
      const r = xs[4]! - xs[0]!;
      return spr(
        t(
          `Each value in the data set $${list(xs)}$ is multiplied by $${k}$. What is the range of the new data set?`,
          `数据集 $${list(xs)}$ 的每个值都乘以 $${k}$。新数据集的极差是多少？`,
        ),
        k * (xs[4]! - xs[0]!),
        [xs[4]! - xs[0]!, k * xs[4]!, xs[4]! - xs[0]! + k],
        worked(
          [
            step(
              "Find the new extremes",
              "求新的最值",
              `$${k} \\times ${xs[0]!} = ${k * xs[0]!}$ and $${k} \\times ${xs[4]!} = ${k * xs[4]!}$.`,
              `$${k} \\times ${xs[0]!} = ${k * xs[0]!}$，$${k} \\times ${xs[4]!} = ${k * xs[4]!}$。`,
            ),
            step("Subtract", "相减", `$${k * xs[4]!} - ${k * xs[0]!} = ${k * r}$.`, `$${k * xs[4]!} - ${k * xs[0]!} = ${k * r}$。`),
          ],
          t(
            `The old range is $${r}$, and multiplying scales it: $${k} \\times ${r} = ${k * r}$.`,
            `原极差为 $${r}$，乘法使它按比例变化：$${k} \\times ${r} = ${k * r}$。`,
          ),
          [
            t(`This is the original range; multiplying stretches it.`, `这是原来的极差；乘法会把它拉长。`),
            t(`This is the new maximum alone; subtract the new minimum.`, `这只是新的最大值；还要减去新的最小值。`),
            t(`This adds $${k}$ to the range instead of multiplying it.`, `这是把 $${k}$ 加到极差上，而不是相乘。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Effects of Additional Data on Centrality Measures",
    "新增数据对中心度量的影响",
    ["comparing-effects-of-data-change-on-measures-of-centrality"],
    (rng, hard) => {
      const [n, m, extra] = [rng.int(4, 20), rng.int(10, 60), rng.int(2, 9)];
      if (!hard)
        return words(
          rng,
          t(
            `A data set of $${n}$ values has a mean of $${m}$. A new value of $${m + extra}$ is added. What happens to the mean?`,
            `一个有 $${n}$ 个值的数据集平均数为 $${m}$。新增一个值 $${m + extra}$。平均数如何变化？`,
          ),
          t("It increases.", "增加。"),
          [t("It decreases.", "减少。"), t("It stays the same.", "不变。"), t("It cannot be determined.", "无法确定。")],
          worked(
            [
              step(
                "Compare with the mean",
                "与平均数比较",
                `The new value $${m + extra}$ is $${extra}$ above the mean $${m}$.`,
                `新值 $${m + extra}$ 比平均数 $${m}$ 大 $${extra}$。`,
              ),
              step("Decide the effect", "判断影响", `A value above the mean pulls the mean up.`, `高于平均数的值会把平均数拉高。`),
            ],
            t(
              `The new mean is $\\frac{${n * m} + ${m + extra}}{${n + 1}} = ${Q.of(n * m + m + extra, n + 1).toLatex()}$, which is more than $${m}$.`,
              `新的平均数为 $\\frac{${n * m} + ${m + extra}}{${n + 1}} = ${Q.of(n * m + m + extra, n + 1).toLatex()}$，大于 $${m}$。`,
            ),
            [
              t(`Only a value below the mean would pull it down.`, `只有低于平均数的值才会把它拉低。`),
              t(`The mean stays the same only when the new value equals the mean.`, `只有新值等于平均数时，平均数才不变。`),
              t(`The count and the mean give the sum, so the new mean can be found.`, `由个数和平均数可得总和，所以新的平均数能求出。`),
            ],
          ),
        );
      const v = m + extra * (n + 1);
      return spr(
        t(
          `A data set of $${n}$ values has a mean of $${m}$. A new value of $${m + extra * (n + 1)}$ is added. What is the new mean?`,
          `一个有 $${n}$ 个值的数据集平均数为 $${m}$。新增一个值 $${m + extra * (n + 1)}$。新的平均数是多少？`,
        ),
        m + extra,
        [m, m + extra * (n + 1), Q.of(2 * m + extra * (n + 1), 2)],
        worked(
          [
            step("Find the old sum", "求原来的总和", `$${n} \\times ${m} = ${n * m}$.`, `$${n} \\times ${m} = ${n * m}$。`),
            step("Add the new value", "加上新值", `$${n * m} + ${v} = ${n * m + v}$.`, `$${n * m} + ${v} = ${n * m + v}$。`),
            step(
              "Divide by the new count",
              "除以新的个数",
              `$\\frac{${n * m + v}}{${n + 1}} = ${m + extra}$.`,
              `$\\frac{${n * m + v}}{${n + 1}} = ${m + extra}$。`,
            ),
          ],
          t(
            `The new value is $${extra} \\times ${n + 1} = ${extra * (n + 1)}$ above the mean; shared among $${n + 1}$ values it raises the mean by $${extra}$.`,
            `新值比平均数大 $${extra} \\times ${n + 1} = ${extra * (n + 1)}$；分摊到 $${n + 1}$ 个值上，使平均数增加 $${extra}$。`,
          ),
          [
            t(`This is the old mean, before the new value.`, `这是加入新值之前的平均数。`),
            t(`This is the new value itself, not the mean.`, `这是新值本身，不是平均数。`),
            t(
              `This averages the old mean with the new value, as if there were only one old value.`,
              `这是把原平均数与新值求平均，好像原来只有一个值。`,
            ),
          ],
        ),
      );
    },
  ),
  spec("Simple Probabilities in Real-World Contexts", "现实情境中的简单概率", ["single-events-in-probability"], (rng, hard) => {
    const [r, b, g] = [rng.int(2, 9), rng.int(5, 15), rng.int(5, 15)];
    const n = r + b + g;
    const total = step(
      "Count the marbles",
      "数出弹珠总数",
      `$${r} + ${b} + ${g} = ${n}$ marbles.`,
      `共 $${r} + ${b} + ${g} = ${n}$ 颗弹珠。`,
    );
    if (!hard)
      return mc(
        rng,
        t(
          `A bag has $${r}$ red, $${b}$ blue and $${g}$ green marbles. If one marble is chosen at random, what is the probability that it is red?`,
          `袋中有 $${r}$ 颗红、$${b}$ 颗蓝、$${g}$ 颗绿弹珠。随机取一颗，取到红色的概率是多少？`,
        ),
        Q.of(r, n),
        [Q.of(r, b + g), Q.of(b + g, n), Q.of(1, 3)],
        worked(
          [
            total,
            step(
              "Divide",
              "相除",
              `$${r}$ are red, so the probability is $\\frac{${r}}{${n}}$.`,
              `其中 $${r}$ 颗是红色，所以概率是 $\\frac{${r}}{${n}}$。`,
            ),
          ],
          t(
            `The probability of not red is $\\frac{${b + g}}{${n}}$, and $\\frac{${r}}{${n}} + \\frac{${b + g}}{${n}} = 1$.`,
            `不是红色的概率是 $\\frac{${b + g}}{${n}}$，且 $\\frac{${r}}{${n}} + \\frac{${b + g}}{${n}} = 1$。`,
          ),
          [
            t(
              `This divides the red marbles by the other marbles; divide by all $${n}$.`,
              `这是用红弹珠除以其余弹珠；应除以全部 $${n}$ 颗。`,
            ),
            t(`This is the probability that the marble is not red.`, `这是取到的不是红色的概率。`),
            t(`The three colors are not equally likely; the counts differ.`, `三种颜色的可能性并不相等；数量不同。`),
          ],
        ),
      );
    return spr(
      t(
        `A bag has $${r}$ red, $${b}$ blue and $${g}$ green marbles. How many red marbles must be added so that the probability of choosing red is $\\frac{1}{2}$?`,
        `袋中有 $${r}$ 颗红、$${b}$ 颗蓝、$${g}$ 颗绿弹珠。需要加入多少颗红弹珠才能使取到红色的概率为 $\\frac{1}{2}$？`,
      ),
      b + g - r,
      [b + g, r, n],
      worked(
        [
          step(
            "Set the condition",
            "列出条件",
            `A probability of $\\frac{1}{2}$ means the red marbles equal the others, and there are $${b} + ${g} = ${b + g}$ others.`,
            `概率为 $\\frac{1}{2}$ 表示红弹珠与其余弹珠一样多，其余弹珠有 $${b} + ${g} = ${b + g}$ 颗。`,
          ),
          step("Solve", "求解", `$${r} + x = ${b + g}$, so $x = ${b + g - r}$.`, `$${r} + x = ${b + g}$，所以 $x = ${b + g - r}$。`),
        ],
        t(
          `The bag then has $${b + g}$ red among $${2 * (b + g)}$ marbles, and $\\frac{${b + g}}{${2 * (b + g)}} = \\frac{1}{2}$.`,
          `此时袋中 $${2 * (b + g)}$ 颗弹珠里有 $${b + g}$ 颗红色，$\\frac{${b + g}}{${2 * (b + g)}} = \\frac{1}{2}$。`,
        ),
        [
          t(
            `This is the number of red marbles needed in all; $${r}$ are already in the bag.`,
            `这是总共需要的红弹珠数；袋中已有 $${r}$ 颗。`,
          ),
          t(`This is the number of red marbles already in the bag.`, `这是袋中已有的红弹珠数。`),
          t(`This is the total number of marbles now in the bag.`, `这是袋中现有的弹珠总数。`),
        ],
      ),
    );
  }),
  spec("Calculating Probabilities From Datasets", "由数据集计算概率", ["experimental-probability"], (rng, hard) => {
    const xs = pickData(rng, 10, 1, 20);
    const cut = rng.int(6, 15);
    const above = xs.filter((v) => v > cut).length;
    const even = xs.filter((v) => v % 2 === 0).length;
    const shown = (ys: readonly number[], en: string, zh: string): [string, string] =>
      ys.length ? [`$${list(ys)}$ ${en}`, `$${list(ys)}$ ${zh}`] : [`No number ${en}`, `没有数${zh}`];
    if (!hard) {
      const [en, zh] = shown(
        xs.filter((v) => v > cut),
        `exceed $${cut}$`,
        `大于 $${cut}$`,
      );
      return spr(
        t(
          `One number is chosen at random from the list $${list(xs)}$. What is the probability that it is greater than $${cut}$?`,
          `从列表 $${list(xs)}$ 中随机选一个数。它大于 $${cut}$ 的概率是多少？`,
        ),
        Q.of(above, 10),
        [Q.of(10 - above, 10), Q.of(cut, 20), Q.of(above + 1, 10)],
        worked(
          [
            step("Find the favorable numbers", "找出符合的数", `${en}: $${above}$ of them.`, `${zh}：共 $${above}$ 个。`),
            step(
              "Divide by the count",
              "除以总个数",
              `The list has $10$ numbers: $\\frac{${above}}{10} = ${Q.of(above, 10).toLatex()}$.`,
              `列表共有 $10$ 个数：$\\frac{${above}}{10} = ${Q.of(above, 10).toLatex()}$。`,
            ),
          ],
          t(
            `The other $${10 - above}$ numbers are at most $${cut}$, and $${above} + ${10 - above} = 10$.`,
            `其余 $${10 - above}$ 个数不超过 $${cut}$，且 $${above} + ${10 - above} = 10$。`,
          ),
          [
            t(`This is the probability that the number is at most $${cut}$.`, `这是选到的数不超过 $${cut}$ 的概率。`),
            t(`This divides $${cut}$ by $20$ instead of counting the list.`, `这是用 $${cut}$ 除以 $20$，而不是数列表中的数。`),
            t(
              `This counts one number too many; recount the numbers greater than $${cut}$.`,
              `这多数了一个数；请重新数大于 $${cut}$ 的数。`,
            ),
          ],
        ),
      );
    }
    const [en, zh] = shown(
      xs.filter((v) => v % 2 === 0),
      "are even",
      "是偶数",
    );
    return spr(
      t(
        `One number is chosen at random from the list $${list(xs)}$. What is the probability that it is even?`,
        `从列表 $${list(xs)}$ 中随机选一个数。它是偶数的概率是多少？`,
      ),
      Q.of(even, 10),
      [Q.of(10 - even, 10), Q.of(1, 2).add(Q.of(1, 5)), Q.of(even + 1, 10)],
      worked(
        [
          step("Find the even numbers", "找出偶数", `${en}: $${even}$ of them.`, `${zh}：共 $${even}$ 个。`),
          step(
            "Divide by the count",
            "除以总个数",
            `$\\frac{${even}}{10} = ${Q.of(even, 10).toLatex()}$.`,
            `$\\frac{${even}}{10} = ${Q.of(even, 10).toLatex()}$。`,
          ),
        ],
        t(
          `The other $${10 - even}$ numbers are odd, and $${even} + ${10 - even} = 10$.`,
          `其余 $${10 - even}$ 个数是奇数，且 $${even} + ${10 - even} = 10$。`,
        ),
        [
          t(`This is the probability that the number is odd.`, `这是选到奇数的概率。`),
          t(`The list has $${even}$ even numbers, not $7$.`, `列表中有 $${even}$ 个偶数，不是 $7$ 个。`),
          t(`This counts one number too many; recount the even numbers.`, `这多数了一个数；请重新数偶数。`),
        ],
      ),
    );
  }),
  spec(
    "Simple Probabilities From Two-Way Frequency Tables",
    "由双向频数表求简单概率",
    ["calculating-relative-frequencies-from-two-way-tables"],
    (rng, hard) => {
      const [a, b, c, d] = pickData(rng, 4, 5, 40) as [number, number, number, number];
      const n = a + b + c + d;
      const tb = `$$\\begin{array}{c|cc|c} & \\text{Yes} & \\text{No} & \\text{Total} \\\\ \\hline \\text{Juniors} & ${a} & ${b} & ${a + b} \\\\ \\text{Seniors} & ${c} & ${d} & ${c + d} \\\\ \\hline \\text{Total} & ${a + c} & ${b + d} & ${n} \\end{array}$$`;
      const whole = step(
        "Use the grand total",
        "用总计作分母",
        `The person is chosen from everyone, so the denominator is the grand total $${n}$.`,
        `此人是从所有人中选出的，所以分母是总计 $${n}$。`,
      );
      const check = t(
        `The four cells add to the grand total: $${a} + ${b} + ${c} + ${d} = ${n}$.`,
        `四个单元格之和等于总计：$${a} + ${b} + ${c} + ${d} = ${n}$。`,
      );
      if (!hard)
        return mc(
          rng,
          t(
            `The table shows survey responses. If one person is chosen at random, what is the probability of choosing a junior who answered yes?\n\n${tb}`,
            `表格显示调查结果。随机选一人，选到回答“是”的三年级学生（Juniors）的概率是多少？\n\n${tb}`,
          ),
          Q.of(a, n),
          [Q.of(a, a + b), Q.of(a, a + c), Q.of(a + c, n)],
          worked(
            [
              whole,
              step(
                "Read the cell",
                "读出单元格",
                `Juniors who said yes: $${a}$, so the probability is $\\frac{${a}}{${n}}$.`,
                `回答“是”的 Juniors 有 $${a}$ 人，所以概率是 $\\frac{${a}}{${n}}$。`,
              ),
            ],
            check,
            [
              t(
                `This divides by the juniors only, which answers a question given that the person is a junior.`,
                `这是只除以 Juniors 人数，回答的是“已知此人是 Juniors”的问题。`,
              ),
              t(`This divides by those who said yes only, a conditional probability.`, `这是只除以回答“是”的人数，是条件概率。`),
              t(`This counts everyone who said yes, seniors too.`, `这是算了所有回答“是”的人，包括 Seniors。`),
            ],
          ),
        );
      return spr(
        t(
          `The table shows survey responses. If one person is chosen at random, what is the probability that the person is a senior?\n\n${tb}`,
          `表格显示调查结果。随机选一人，此人是四年级学生（Seniors）的概率是多少？\n\n${tb}`,
        ),
        Q.of(c + d, n),
        [Q.of(c, n), Q.of(a + b, n), Q.of(d, n)],
        worked(
          [
            whole,
            step(
              "Read the row total",
              "读出行合计",
              `All seniors: $${c} + ${d} = ${c + d}$, so the probability is $\\frac{${c + d}}{${n}}$.`,
              `全部 Seniors：$${c} + ${d} = ${c + d}$，所以概率是 $\\frac{${c + d}}{${n}}$。`,
            ),
          ],
          t(
            `Juniors and seniors together make everyone: $${a + b} + ${c + d} = ${n}$.`,
            `Juniors 与 Seniors 合起来是所有人：$${a + b} + ${c + d} = ${n}$。`,
          ),
          [
            t(`This counts only the seniors who said yes.`, `这只算了回答“是”的 Seniors。`),
            t(`This is the probability of choosing a junior.`, `这是选到 Juniors 的概率。`),
            t(`This counts only the seniors who said no.`, `这只算了回答“否”的 Seniors。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Conditional Probabilities From Two-Way Frequency Tables",
    "由双向频数表求条件概率",
    ["conditional-probabilities-from-tables"],
    (rng, hard) => {
      const [a, b, c, d] = pickData(rng, 4, 5, 40) as [number, number, number, number];
      const n = a + b + c + d;
      const tb = `$$\\begin{array}{c|cc|c} & \\text{Yes} & \\text{No} & \\text{Total} \\\\ \\hline \\text{Juniors} & ${a} & ${b} & ${a + b} \\\\ \\text{Seniors} & ${c} & ${d} & ${c + d} \\\\ \\hline \\text{Total} & ${a + c} & ${b + d} & ${n} \\end{array}$$`;
      if (!hard)
        return mc(
          rng,
          t(
            `The table shows survey responses. Given that a person chosen at random is a junior, what is the probability that the person answered yes?\n\n${tb}`,
            `表格显示调查结果。已知随机选到的人是 Juniors，此人回答“是”的概率是多少？\n\n${tb}`,
          ),
          Q.of(a, a + b),
          [Q.of(a, n), Q.of(a, a + c), Q.of(b, a + b)],
          worked(
            [
              step(
                "Restrict to the condition",
                "限定在条件内",
                `Only the juniors count: the row total is $${a + b}$.`,
                `只算 Juniors：该行合计 $${a + b}$。`,
              ),
              step(
                "Read the cell",
                "读出单元格",
                `$${a}$ of them said yes, so the probability is $\\frac{${a}}{${a + b}}$.`,
                `其中 $${a}$ 人回答“是”，所以概率是 $\\frac{${a}}{${a + b}}$。`,
              ),
            ],
            t(
              `The juniors who said yes or no make the row: $${a} + ${b} = ${a + b}$, and $\\frac{${a}}{${a + b}} + \\frac{${b}}{${a + b}} = 1$.`,
              `回答“是”与“否”的 Juniors 构成该行：$${a} + ${b} = ${a + b}$，且 $\\frac{${a}}{${a + b}} + \\frac{${b}}{${a + b}} = 1$。`,
            ),
            [
              t(`This divides by everyone; the condition limits the choice to juniors.`, `这是除以所有人；条件把选择限定在 Juniors 中。`),
              t(
                `This reverses the condition: it is the share of yes answers that came from juniors.`,
                `这把条件弄反了：这是回答“是”的人中 Juniors 所占的比例。`,
              ),
              t(`This is the share of juniors who said no.`, `这是 Juniors 中回答“否”的比例。`),
            ],
          ),
        );
      return spr(
        t(
          `The table shows survey responses. Given that a person chosen at random answered no, what is the probability that the person is a senior?\n\n${tb}`,
          `表格显示调查结果。已知随机选到的人回答“否”，此人是 Seniors 的概率是多少？\n\n${tb}`,
        ),
        Q.of(d, b + d),
        [Q.of(d, c + d), Q.of(d, n), Q.of(b, b + d)],
        worked(
          [
            step(
              "Restrict to the condition",
              "限定在条件内",
              `Only those who said no count: the column total is $${b + d}$.`,
              `只算回答“否”的人：该列合计 $${b + d}$。`,
            ),
            step(
              "Read the cell",
              "读出单元格",
              `$${d}$ of them are seniors, so the probability is $\\frac{${d}}{${b + d}}$.`,
              `其中 $${d}$ 人是 Seniors，所以概率是 $\\frac{${d}}{${b + d}}$。`,
            ),
          ],
          t(
            `The column holds $${b}$ juniors and $${d}$ seniors, and $${b} + ${d} = ${b + d}$.`,
            `该列有 $${b}$ 名 Juniors 和 $${d}$ 名 Seniors，$${b} + ${d} = ${b + d}$。`,
          ),
          [
            t(`This reverses the condition: it is the share of seniors who said no.`, `这把条件弄反了：这是 Seniors 中回答“否”的比例。`),
            t(
              `This divides by everyone; the condition limits the choice to those who said no.`,
              `这是除以所有人；条件把选择限定在回答“否”的人中。`,
            ),
            t(`This is the share of juniors among those who said no.`, `这是回答“否”的人中 Juniors 的比例。`),
          ],
        ),
      );
    },
  ),
  spec("Calculating Conditional Probabilities", "计算条件概率", ["the-multiplication-law-for-conditional-probability"], (rng, hard) => {
    const [n, p, q] = [rng.int(1, 8) * 100, rng.int(2, 8) * 10, rng.int(1, 9) * 10];
    const A = (n * p) / 100;
    const both = (A * q) / 100;
    const classes = step("Count the class-takers", "求上课人数", `$${p}\\%$ of $${n}$ is $${A}$.`, `$${n}$ 的 $${p}\\%$ 是 $${A}$。`);
    if (!hard)
      return spr(
        t(
          `Of $${n}$ members of a gym, $${p}\\%$ take classes. Of those who take classes, $${q}\\%$ also swim. What is the probability that a member chosen at random from those who take classes also swims?`,
          `健身房 $${n}$ 名会员中，$${p}\\%$ 上课。上课的人中有 $${q}\\%$ 也游泳。从上课者中随机选一人，此人也游泳的概率是多少？`,
        ),
        Q.of(q, 100),
        [Q.of(p, 100), Q.of(p * q, 10000), Q.of(100 - q, 100)],
        worked(
          [
            step(
              "Read the condition",
              "看清条件",
              `The member is chosen from those who take classes, and $${q}\\%$ of that group swim.`,
              `此人是从上课者中选出的，而这一组中有 $${q}\\%$ 游泳。`,
            ),
            step("Write it as a fraction", "写成分数", `$${q}\\% = ${Q.of(q, 100).toLatex()}$.`, `$${q}\\% = ${Q.of(q, 100).toLatex()}$。`),
          ],
          t(
            `In counts: $${A}$ take classes and $${both}$ of them swim, and $\\frac{${both}}{${A}} = ${Q.of(q, 100).toLatex()}$.`,
            `用人数检验：$${A}$ 人上课，其中 $${both}$ 人游泳，$\\frac{${both}}{${A}} = ${Q.of(q, 100).toLatex()}$。`,
          ),
          [
            t(`This is the share of all members who take classes.`, `这是所有会员中上课者的比例。`),
            t(
              `This is the probability for a member chosen from all members, who must both take classes and swim.`,
              `这是从所有会员中选一人、既上课又游泳的概率。`,
            ),
            t(`This is the probability that a class-taker does not swim.`, `这是上课者不游泳的概率。`),
          ],
        ),
      );
    return spr(
      t(
        `Of $${n}$ members of a gym, $${p}\\%$ take classes. Of those who take classes, $${q}\\%$ also swim. How many members both take classes and swim?`,
        `健身房 $${n}$ 名会员中，$${p}\\%$ 上课。上课的人中有 $${q}\\%$ 也游泳。有多少会员既上课又游泳？`,
      ),
      Q.of(Math.round(both * 100), 100),
      [A, Q.of((n * q) / 100), n],
      worked(
        [classes, step("Take the second percent", "再取百分比", `$${q}\\%$ of $${A}$ is $${both}$.`, `$${A}$ 的 $${q}\\%$ 是 $${both}$。`)],
        t(
          `Multiply the rates at once: $${n} \\times ${Q.of(p, 100).toLatex()} \\times ${Q.of(q, 100).toLatex()} = ${both}$.`,
          `一次乘以两个比率：$${n} \\times ${Q.of(p, 100).toLatex()} \\times ${Q.of(q, 100).toLatex()} = ${both}$。`,
        ),
        [
          t(`This counts everyone who takes classes, whether or not they swim.`, `这是所有上课的人，不论是否游泳。`),
          t(`This takes $${q}\\%$ of all members instead of the class-takers.`, `这是取了所有会员的 $${q}\\%$，而不是上课者的。`),
          t(`This is the number of members in the gym.`, `这是健身房的会员总数。`),
        ],
      ),
    );
  }),
  spec("Making Predictions Using Best-Fit Lines", "用最佳拟合线预测", ["scatter-plots"], (rng, hard) => {
    const [m, b, x] = [rng.int(2, 9), rng.int(1, 30), rng.int(2, 20)];
    const y = m * x + b;
    if (!hard)
      return mc(
        rng,
        t(
          `A line of best fit for a data set is $y = ${m}x + ${b}$. What $y$-value does the line predict when $x = ${x}$?`,
          `一个数据集的最佳拟合线为 $y = ${m}x + ${b}$。当 $x = ${x}$ 时，直线预测的 $y$ 值是多少？`,
        ),
        y,
        [m * x, m + x + b, m * (x + b)],
        worked(
          [
            step("Substitute", "代入", `$y = ${m} \\times ${x} + ${b}$.`, `$y = ${m} \\times ${x} + ${b}$。`),
            step("Evaluate", "计算", `$${m * x} + ${b} = ${y}$.`, `$${m * x} + ${b} = ${y}$。`),
          ],
          t(
            `Working back: $${y} - ${b} = ${m * x}$ and $\\frac{${m * x}}{${m}} = ${x}$.`,
            `倒推：$${y} - ${b} = ${m * x}$，$\\frac{${m * x}}{${m}} = ${x}$。`,
          ),
          [
            t(`This leaves out the intercept $${b}$.`, `这漏掉了截距 $${b}$。`),
            t(`This adds the slope and $x$ instead of multiplying them.`, `这是把斜率与 $x$ 相加，而不是相乘。`),
            t(`This adds $${b}$ to $x$ before multiplying by the slope.`, `这是先把 $${b}$ 加到 $x$ 上再乘以斜率。`),
          ],
        ),
      );
    return spr(
      t(
        `A line of best fit for a data set is $y = ${m}x + ${b}$. For what value of $x$ does the line predict $y = ${y}$?`,
        `一个数据集的最佳拟合线为 $y = ${m}x + ${b}$。$x$ 为何值时，直线预测 $y = ${y}$？`,
      ),
      x,
      [m * x, x + b, x + 1],
      worked(
        [
          step("Set up the equation", "列方程", `$${m}x + ${b} = ${y}$.`, `$${m}x + ${b} = ${y}$。`),
          step("Subtract the intercept", "减去截距", `$${m}x = ${m * x}$.`, `$${m}x = ${m * x}$。`),
          step("Divide by the slope", "除以斜率", `$x = \\frac{${m * x}}{${m}} = ${x}$.`, `$x = \\frac{${m * x}}{${m}} = ${x}$。`),
        ],
        t(`$${m} \\times ${x} + ${b} = ${m * x} + ${b} = ${y}$.`, `$${m} \\times ${x} + ${b} = ${m * x} + ${b} = ${y}$。`),
        [
          t(`This stops before dividing by the slope $${m}$.`, `这在除以斜率 $${m}$ 之前就停下了。`),
          t(`This adds the intercept to the answer instead of subtracting it first.`, `这是把截距加到答案上，而不是先减去它。`),
          t(`Substituting $${x + 1}$ gives $${m * (x + 1) + b}$, not $${y}$.`, `代入 $${x + 1}$ 得 $${m * (x + 1) + b}$，不是 $${y}$。`),
        ],
      ),
    );
  }),
  spec("The Slope of a Best-Fit Line", "最佳拟合线的斜率", ["comparing-data-points-to-lines-of-best-fit"], (rng, hard) => {
    const [m, b] = [rng.int(2, 9), rng.int(5, 40)];
    if (!hard)
      return words(
        rng,
        t(
          `A line of best fit $y = ${m}x + ${b}$ models a plant's height $y$, in centimeters, after $x$ weeks. What does $${m}$ represent?`,
          `最佳拟合线 $y = ${m}x + ${b}$ 描述植物 $x$ 周后的高度 $y$（厘米）。$${m}$ 表示什么？`,
        ),
        t("The predicted increase in height per week, in centimeters", "预测的每周高度增加量（厘米）"),
        [
          t("The predicted height at the start, in centimeters", "预测的起始高度（厘米）"),
          t("The number of weeks the plant grew", "植物生长的周数"),
          t("The predicted height after one week, in centimeters", "预测的一周后高度（厘米）"),
        ],
        worked(
          [
            step("Locate the number", "找出这个数", `$${m}$ multiplies $x$, so it is the slope.`, `$${m}$ 乘以 $x$，所以它是斜率。`),
            step(
              "Read the slope in context",
              "结合情境理解斜率",
              `The slope is the change in $y$, centimeters, for each unit of $x$, one week.`,
              `斜率是 $x$ 每增加一个单位（一周）时 $y$（厘米）的变化量。`,
            ),
          ],
          t(
            `From week $1$ to week $2$ the predicted height goes from $${m + b}$ to $${2 * m + b}$, a change of $${m}$.`,
            `从第 $1$ 周到第 $2$ 周，预测高度从 $${m + b}$ 变到 $${2 * m + b}$，变化 $${m}$。`,
          ),
          [
            t(`The starting height is the value at $x = 0$, the intercept $${b}$.`, `起始高度是 $x = 0$ 时的值，即截距 $${b}$。`),
            t(`The number of weeks is $x$, which $${m}$ multiplies.`, `周数是 $x$，$${m}$ 乘的是它。`),
            t(
              `The height after one week is $${m} + ${b} = ${m + b}$, not $${m}$.`,
              `一周后的高度是 $${m} + ${b} = ${m + b}$，不是 $${m}$。`,
            ),
          ],
        ),
      );
    const [x1, x2] = [rng.int(1, 4), rng.int(5, 9)];
    const [y1, y2] = [m * x1 + b, m * x2 + b];
    return spr(
      t(
        `A line of best fit passes through $(${x1}, ${y1})$ and $(${x2}, ${y2})$. What is its slope?`,
        `最佳拟合线经过 $(${x1}, ${y1})$ 和 $(${x2}, ${y2})$。它的斜率是多少？`,
      ),
      m,
      [b, m * (x2 - x1), m + 1],
      worked(
        [
          step("Find the rise", "求纵向变化", `$${y2} - ${y1} = ${y2 - y1}$.`, `$${y2} - ${y1} = ${y2 - y1}$。`),
          step("Find the run", "求横向变化", `$${x2} - ${x1} = ${x2 - x1}$.`, `$${x2} - ${x1} = ${x2 - x1}$。`),
          step("Divide", "相除", `$\\frac{${y2 - y1}}{${x2 - x1}} = ${m}$.`, `$\\frac{${y2 - y1}}{${x2 - x1}} = ${m}$。`),
        ],
        t(
          `From $(${x1}, ${y1})$, $${x2 - x1}$ steps of $${m}$ reach $${y1} + ${m * (x2 - x1)} = ${y2}$.`,
          `从 $(${x1}, ${y1})$ 出发，走 $${x2 - x1}$ 步、每步 $${m}$，到达 $${y1} + ${m * (x2 - x1)} = ${y2}$。`,
        ),
        [
          t(`This is the $y$-intercept, not the slope.`, `这是 $y$ 轴截距，不是斜率。`),
          t(`This is the rise alone; divide it by the run $${x2 - x1}$.`, `这只是纵向变化；还要除以横向变化 $${x2 - x1}$。`),
          t(
            `A slope of $${m + 1}$ would give a rise of $${(m + 1) * (x2 - x1)}$, not $${m * (x2 - x1)}$.`,
            `斜率为 $${m + 1}$ 时纵向变化是 $${(m + 1) * (x2 - x1)}$，不是 $${m * (x2 - x1)}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Identifying Best-Fit Lines", "识别最佳拟合线", ["scatter-plots"], (rng, hard) => {
    const m = rng.pick([1, 2, 3]);
    const b = rng.int(1, 6);
    const xs = [1, 2, 3, 4, 5, 6, 7, 8];
    const pts = xs.map((x) => [x, Math.min(30, m * x + b + rng.pick([-1, 0, 1]))] as const);
    const fig = dotsFigure(pts, { x: [0, 9], y: [0, 32], dx: 1, dy: 4 }, t("A scatterplot of eight points.", "八个点的散点图。"));
    const lead = m === 1 ? "" : `${m}`;
    const trend = step(
      "Read the trend",
      "看趋势",
      `The points rise from about $${m + b}$ at $x = 1$ to about $${8 * m + b}$ at $x = 8$, about $${m}$ per unit, along a straight path.`,
      `这些点从 $x = 1$ 处约 $${m + b}$ 升到 $x = 8$ 处约 $${8 * m + b}$，每个单位约升 $${m}$，大致沿直线。`,
    );
    if (!hard)
      return mc(
        rng,
        t(`Which equation best fits the data in the scatterplot?`, `哪个方程最符合散点图中的数据？`),
        `y = ${lead}x + ${b}`,
        [`y = -${lead}x + ${b}`, `y = ${m + 3}x + ${b + 10}`, `y = ${lead}x + ${b + 14}`, `y = \\frac{1}{${m + 3}}x + ${b}`],
        worked(
          [
            trend,
            step(
              "Match the slope and intercept",
              "匹配斜率与截距",
              `A slope of $${m}$ and a starting value near $${b}$ give $y = ${lead}x + ${b}$.`,
              `斜率 $${m}$、起始值约 $${b}$，得 $y = ${lead}x + ${b}$。`,
            ),
          ],
          t(
            `At $x = 4$ the line gives $${4 * m + b}$, and the point there is within $1$ of it.`,
            `在 $x = 4$ 处直线给出 $${4 * m + b}$，该处的点与它相差不超过 $1$。`,
          ),
          [
            t(`This line falls, but the points rise.`, `这条直线下降，而这些点上升。`),
            t(
              `This line is too steep and starts too high: at $x = 4$ it gives $${4 * (m + 3) + b + 10}$.`,
              `这条直线太陡、起点太高：在 $x = 4$ 处给出 $${4 * (m + 3) + b + 10}$。`,
            ),
            t(`This line has the right slope but lies $14$ above the points.`, `这条直线斜率对，但比这些点高 $14$。`),
            t(`This line is too flat: it rises only $\\frac{1}{${m + 3}}$ per unit.`, `这条直线太平：每个单位只升 $\\frac{1}{${m + 3}}$。`),
          ],
        ),
        fig,
      );
    return words(
      rng,
      t(`Which statement describes the association in the scatterplot?`, `哪个说法描述了散点图中的关系？`),
      t("A positive linear association", "正线性关系"),
      [
        t("A negative linear association", "负线性关系"),
        t("A curved association that decreases and then increases", "先降后升的曲线关系"),
        t("No association", "没有关系"),
      ],
      worked(
        [
          trend,
          step("Name the association", "说出关系", `Rising along a line is a positive linear association.`, `沿直线上升就是正线性关系。`),
        ],
        t(`The line $y = ${lead}x + ${b}$ stays within $1$ of every point.`, `直线 $y = ${lead}x + ${b}$ 与每个点相差都不超过 $1$。`),
        [
          t(`A negative association falls from left to right; these points rise.`, `负相关是从左到右下降；这些点在上升。`),
          t(`The points never fall; they rise steadily along a line.`, `这些点从不下降；它们沿直线稳步上升。`),
          t(`$y$ grows as $x$ grows, so there is an association.`, `$y$ 随 $x$ 增大而增大，所以有关系。`),
        ],
      ),
      fig,
    );
  }),
  spec("Analyzing Residuals of Best-Fit Lines", "分析最佳拟合线的残差", ["comparing-data-points-to-lines-of-best-fit"], (rng, hard) => {
    const [m, b, x, r] = [rng.int(2, 9), rng.int(1, 20), rng.int(2, 15), rng.nonZero(-6, 6)];
    const pred = m * x + b;
    const predict = step("Predict", "求预测值", `$${m} \\times ${x} + ${b} = ${pred}$.`, `$${m} \\times ${x} + ${b} = ${pred}$。`);
    const diff = step(
      "Subtract",
      "相减",
      `Actual minus predicted: $${pred + r} - ${pred} = ${r}$.`,
      `实际值减预测值：$${pred + r} - ${pred} = ${r}$。`,
    );
    const back = t(
      `Predicted plus residual: $${pred} ${sg(r)} = ${pred + r}$, the actual value.`,
      `预测值加残差：$${pred} ${sg(r)} = ${pred + r}$，正是实际值。`,
    );
    if (!hard)
      return spr(
        t(
          `A line of best fit is $y = ${m}x + ${b}$. A data point is $(${x}, ${pred + r})$. What is the residual of this point, the actual value minus the predicted value?`,
          `最佳拟合线为 $y = ${m}x + ${b}$。一个数据点为 $(${x}, ${pred + r})$。这个点的残差（实际值减预测值）是多少？`,
        ),
        r,
        [-r, pred, pred + r],
        worked([predict, diff], back, [
          t(`This is predicted minus actual, the opposite order.`, `这是预测值减实际值，顺序反了。`),
          t(`This is the predicted value, not the residual.`, `这是预测值，不是残差。`),
          t(`This is the actual value, not the residual.`, `这是实际值，不是残差。`),
        ]),
      );
    const side =
      r > 0
        ? t("positive, so the point is above the line", "为正，所以点在直线上方")
        : t("negative, so the point is below the line", "为负，所以点在直线下方");
    return words(
      rng,
      t(
        `A line of best fit is $y = ${m}x + ${b}$. Relative to the line, where does the data point $(${x}, ${pred + r})$ lie?`,
        `最佳拟合线为 $y = ${m}x + ${b}$。数据点 $(${x}, ${pred + r})$ 相对于直线在什么位置？`,
      ),
      r > 0
        ? t(`Above the line, by $${r}$ units`, `在直线上方 $${r}$ 个单位`)
        : t(`Below the line, by $${-r}$ units`, `在直线下方 $${-r}$ 个单位`),
      r > 0
        ? [
            t(`Below the line, by $${r}$ units`, `在直线下方 $${r}$ 个单位`),
            t("On the line", "在直线上"),
            t(`Above the line, by $${r + 1}$ units`, `在直线上方 $${r + 1}$ 个单位`),
          ]
        : [
            t(`Above the line, by $${-r}$ units`, `在直线上方 $${-r}$ 个单位`),
            t("On the line", "在直线上"),
            t(`Below the line, by $${1 - r}$ units`, `在直线下方 $${1 - r}$ 个单位`),
          ],
      worked([predict, diff, step("Read the sign", "看符号", `The residual is ${side.en}.`, `残差${side["zh-CN"]}。`)], back, [
        r > 0
          ? t(
              `The actual value is greater than the prediction, so the point is above the line, not below.`,
              `实际值大于预测值，所以点在直线上方，不在下方。`,
            )
          : t(
              `The actual value is less than the prediction, so the point is below the line, not above.`,
              `实际值小于预测值，所以点在直线下方，不在上方。`,
            ),
        t(`The point is on the line only when the residual is $0$.`, `只有残差为 $0$ 时点才在直线上。`),
        t(`The distance is $${Math.abs(r)}$, not $${Math.abs(r) + 1}$.`, `距离是 $${Math.abs(r)}$，不是 $${Math.abs(r) + 1}$。`),
      ]),
    );
  }),
  spec("Interpreting Data Plots", "解释数据图", ["scatter-plots"], (rng, hard) => {
    const ys = pickData(rng, 7, 2, 20);
    const pts = ys.map((y, i) => [i + 1, y] as const);
    const fig = dotsFigure(pts, { x: [0, 8], y: [0, 22], dx: 1, dy: 2 }, t("A plot of seven points.", "七个点的图。"));
    const top = Math.max(...ys);
    const read = step(
      "Read each point",
      "读出每个点",
      `From left to right the $y$-values are $${list(ys)}$.`,
      `从左到右，$y$ 值依次为 $${list(ys)}$。`,
    );
    if (!hard)
      return spr(
        t(`What is the greatest $y$-value in the plot shown?`, `图中最大的 $y$ 值是多少？`),
        top,
        [Math.min(...ys), ys[0]!, top + 2],
        worked(
          [read, step("Pick the highest", "选出最高的", `The highest point is at $y = ${top}$.`, `最高的点在 $y = ${top}$ 处。`)],
          t(`No other value in $${list(ys)}$ is above $${top}$.`, `$${list(ys)}$ 中没有比 $${top}$ 更大的值。`),
          [
            t(`This is the least $y$-value, the lowest point.`, `这是最小的 $y$ 值，即最低的点。`),
            t(`This is the first point's $y$-value, not necessarily the greatest.`, `这是第一个点的 $y$ 值，不一定是最大的。`),
            t(`This is above every point; the highest is at $${top}$.`, `这比所有点都高；最高的点在 $${top}$。`),
          ],
        ),
        fig,
      );
    const m = ys.filter((y) => y > 10).length;
    const big = ys.filter((y) => y > 10);
    return spr(
      t(`For how many of the plotted points is $y$ greater than $10$?`, `图中有多少个点的 $y$ 大于 $10$？`),
      m,
      [7 - m, m + 1, 10],
      worked(
        [
          read,
          step(
            "Keep those above 10",
            "保留大于十的",
            big.length ? `$${list(big)}$ are greater than $10$: $${m}$ points.` : `No value is greater than $10$: $0$ points.`,
            big.length ? `$${list(big)}$ 大于 $10$：共 $${m}$ 个点。` : `没有值大于 $10$：$0$ 个点。`,
          ),
        ],
        t(
          `The other $${7 - m}$ points are at most $10$, and $${m} + ${7 - m} = 7$.`,
          `其余 $${7 - m}$ 个点不超过 $10$，且 $${m} + ${7 - m} = 7$。`,
        ),
        [
          t(`This counts the points at or below $10$.`, `这数的是不超过 $10$ 的点。`),
          t(`This counts one point too many; a point at exactly $10$ does not count.`, `这多数了一个点；恰好等于 $10$ 的点不算。`),
          t(`This is the cutoff, not a count of points.`, `这是分界值，不是点的个数。`),
        ],
      ),
      fig,
    );
  }),
  spec("Interpreting Time-Series Graphs", "解释时间序列图", ["the-average-rate-of-change-of-a-function"], (rng, hard) => {
    const peak = rng.int(3, 7);
    const top = rng.int(3, 8) * 4;
    const a = top / (peak * peak);
    const fig = curveFigure(
      (x) => top - a * (x - peak) * (x - peak),
      { x: [0, 2 * peak], y: [0, top + 4], dx: 1, dy: 4 },
      t("A curve of temperature against time.", "温度随时间变化的曲线。"),
    );
    const near = Q.of(top * (peak * peak - 1), peak * peak).toLatex();
    const find = step(
      "Find the highest point",
      "找出最高点",
      `The curve rises, peaks and falls; its highest point is $(${peak}, ${top})$.`,
      `曲线先升、到达峰值、再降；最高点是 $(${peak}, ${top})$。`,
    );
    const check = t(
      `One hour on either side, at $x = ${peak - 1}$ and $x = ${peak + 1}$, the curve is lower, at $${near}$.`,
      `在两侧各一小时处，即 $x = ${peak - 1}$ 和 $x = ${peak + 1}$，曲线更低，为 $${near}$。`,
    );
    if (!hard)
      return spr(
        t(
          `The graph shows a temperature, in degrees Celsius, $x$ hours after sunrise. How many hours after sunrise is the temperature greatest?`,
          `图中是日出后 $x$ 小时的温度（摄氏度）。日出后多少小时温度最高？`,
        ),
        peak,
        [top, 2 * peak, peak + 1],
        worked(
          [find, step("Read the time", "读出时间", `The time is the $x$-coordinate: $${peak}$ hours.`, `时间是横坐标：$${peak}$ 小时。`)],
          check,
          [
            t(`This is the greatest temperature, the $y$-coordinate, not the time.`, `这是最高温度，即纵坐标，不是时间。`),
            t(`This is where the graph ends, not where it peaks.`, `这是图像结束的位置，不是峰值所在。`),
            t(`After $x = ${peak}$ the curve is already falling.`, `$x = ${peak}$ 之后曲线已经在下降。`),
          ],
        ),
        fig,
      );
    return spr(
      t(
        `The graph shows a temperature, in degrees Celsius, $x$ hours after sunrise. What is the greatest temperature shown, in degrees Celsius?`,
        `图中是日出后 $x$ 小时的温度（摄氏度）。图中最高温度是多少摄氏度？`,
      ),
      top,
      [peak, top + 4, top - 4],
      worked(
        [
          find,
          step(
            "Read the temperature",
            "读出温度",
            `The temperature is the $y$-coordinate: $${top}$ degrees.`,
            `温度是纵坐标：$${top}$ 度。`,
          ),
        ],
        check,
        [
          t(`This is the time of the peak, the $x$-coordinate.`, `这是峰值出现的时间，即横坐标。`),
          t(`This is the top of the grid, above the curve.`, `这是网格的顶端，在曲线之上。`),
          t(`This is one grid line below the peak.`, `这比峰值低一条网格线。`),
        ],
      ),
      fig,
    );
  }),
  spec("Average Rate of Change From Data Plots", "由数据图求平均变化率", ["the-average-rate-of-change-of-a-function"], (rng, hard) => {
    const [a, d, m] = [rng.int(1, 3), rng.int(2, 5), rng.int(2, 5)];
    const y1 = rng.int(1, 8);
    const y2 = y1 + m * d;
    const pts = [
      [a, y1],
      [a + d, y2],
    ] as const;
    const fig = dotsFigure(
      [...pts, [a + 1, y1 + m - 1], [a + d + 1, y2 + 1]],
      { x: [0, 10], y: [0, 40], dx: 1, dy: 5 },
      t(
        `A plot with marked points at $(${a}, ${y1})$ and $(${a + d}, ${y2})$, among others.`,
        `标出了点 $(${a}, ${y1})$ 和 $(${a + d}, ${y2})$ 等的图。`,
      ),
    );
    if (!hard)
      return spr(
        t(
          `The plot includes the points $(${a}, ${y1})$ and $(${a + d}, ${y2})$. What is the average rate of change between them?`,
          `图中包含点 $(${a}, ${y1})$ 和 $(${a + d}, ${y2})$。它们之间的平均变化率是多少？`,
        ),
        m,
        [m * d, d, y1],
        worked(
          [
            step("Find the change in y", "求纵向变化", `$${y2} - ${y1} = ${m * d}$.`, `$${y2} - ${y1} = ${m * d}$。`),
            step("Find the change in x", "求横向变化", `$${a + d} - ${a} = ${d}$.`, `$${a + d} - ${a} = ${d}$。`),
            step("Divide", "相除", `$\\frac{${m * d}}{${d}} = ${m}$.`, `$\\frac{${m * d}}{${d}} = ${m}$。`),
          ],
          t(`$${y1} + ${m} \\times ${d} = ${y2}$.`, `$${y1} + ${m} \\times ${d} = ${y2}$。`),
          [
            t(`This is the change in $y$ alone; divide by the change in $x$.`, `这只是纵向变化；还要除以横向变化。`),
            t(`This is the change in $x$, not the rate.`, `这是横向变化，不是变化率。`),
            t(`This is the starting $y$-value, not a rate.`, `这是起始的 $y$ 值，不是变化率。`),
          ],
        ),
        fig,
      );
    return spr(
      t(
        `A function has $f(${a}) = ${y1}$ and an average rate of change of $${m}$ from $x = ${a}$ to $x = ${a + d}$. What is $f(${a + d})$?`,
        `函数满足 $f(${a}) = ${y1}$，且从 $x = ${a}$ 到 $x = ${a + d}$ 的平均变化率为 $${m}$。$f(${a + d})$ 是多少？`,
      ),
      y2,
      [y1 + m, m * d, y1 * m],
      worked(
        [
          step("Find the change in x", "求横向变化", `$${a + d} - ${a} = ${d}$.`, `$${a + d} - ${a} = ${d}$。`),
          step("Find the change in the function", "求函数值的变化", `$${m} \\times ${d} = ${m * d}$.`, `$${m} \\times ${d} = ${m * d}$。`),
          step("Add to the start", "加到起始值上", `$${y1} + ${m * d} = ${y2}$.`, `$${y1} + ${m * d} = ${y2}$。`),
        ],
        t(
          `$\\frac{${y2} - ${y1}}{${a + d} - ${a}} = \\frac{${m * d}}{${d}} = ${m}$.`,
          `$\\frac{${y2} - ${y1}}{${a + d} - ${a}} = \\frac{${m * d}}{${d}} = ${m}$。`,
        ),
        [
          t(`This adds the rate once, as if $x$ changed by only $1$.`, `这只加了一次变化率，好像 $x$ 只变化了 $1$。`),
          t(`This is the change alone; add it to $f(${a}) = ${y1}$.`, `这只是变化量；还要加到 $f(${a}) = ${y1}$ 上。`),
          t(`This multiplies the starting value by the rate.`, `这是把起始值乘以变化率。`),
        ],
      ),
    );
  }),
  spec("Linear vs. Exponential Models", "线性模型与指数模型", ["linear-vs-exponential-models"], (rng, hard) => {
    const [a, d, r] = [rng.int(2, 30), rng.int(2, 15), rng.int(2, 4)];
    const lin = [0, 1, 2, 3].map((x) => a + d * x);
    const exp = [0, 1, 2, 3].map((x) => a * r ** x);
    const useLin = rng.int(0, 1) === 0;
    const ys = useLin ? lin : exp;
    const tb = table("x", "y", [0, 1, 2, 3], ys);
    if (!hard) {
      const diffs = ys.slice(1).map((v, i) => v - ys[i]!);
      const linWord = t("Linear, because $y$ increases by a constant difference", "线性，因为 $y$ 的增加量恒定");
      const expWord = t("Exponential, because $y$ increases by a constant factor", "指数，因为 $y$ 按恒定倍数增加");
      return words(
        rng,
        t(`Which type of model best fits the table?\n\n${tb}`, `哪种模型最符合这个表格？\n\n${tb}`),
        useLin ? linWord : expWord,
        [
          useLin ? expWord : linWord,
          t("Quadratic, because $y$ first falls and then rises", "二次，因为 $y$ 先降后升"),
          t("Neither, because $y$ always increases", "都不是，因为 $y$ 一直增加"),
        ],
        worked(
          [
            step("Find the differences", "求差", `The differences are $${list(diffs)}$.`, `相邻值的差为 $${list(diffs)}$。`),
            useLin
              ? step("Decide", "判断", `The differences are all $${d}$, so the model is linear.`, `差都是 $${d}$，所以是线性模型。`)
              : step(
                  "Find the ratios",
                  "求比",
                  `The differences grow, but each value is $${r}$ times the one before, so the model is exponential.`,
                  `差在变大，但每个值都是前一个的 $${r}$ 倍，所以是指数模型。`,
                ),
          ],
          useLin
            ? t(`$${a} + 3 \\times ${d} = ${a + 3 * d}$, the last value.`, `$${a} + 3 \\times ${d} = ${a + 3 * d}$，正是最后一个值。`)
            : t(`$${a} \\times ${r}^3 = ${a * r ** 3}$, the last value.`, `$${a} \\times ${r}^3 = ${a * r ** 3}$，正是最后一个值。`),
          [
            useLin
              ? t(
                  `The ratios $\\frac{${lin[1]!}}{${lin[0]!}}$ and $\\frac{${lin[2]!}}{${lin[1]!}}$ differ, so there is no constant factor.`,
                  `比 $\\frac{${lin[1]!}}{${lin[0]!}}$ 与 $\\frac{${lin[2]!}}{${lin[1]!}}$ 不同，所以没有恒定倍数。`,
                )
              : t(`The differences $${list(diffs)}$ are not constant.`, `差 $${list(diffs)}$ 并不恒定。`),
            t(`$y$ never falls in the table.`, `表中 $y$ 从不下降。`),
            t(
              `Always increasing fits both linear and exponential growth; the pattern decides which.`,
              `一直增加对线性增长和指数增长都成立；要看规律决定是哪种。`,
            ),
          ],
        ),
      );
    }
    return spr(
      t(
        `A quantity is modeled by exponential growth. It is $${a}$ when $x = 0$ and $${a * r}$ when $x = 1$. What is its value when $x = 3$?`,
        `某量按指数增长。$x = 0$ 时为 $${a}$，$x = 1$ 时为 $${a * r}$。$x = 3$ 时它的值是多少？`,
      ),
      a * r ** 3,
      [a + 3 * a * (r - 1), a * r * 3, a * r * r],
      worked(
        [
          step("Find the factor", "求倍数", `$\\frac{${a * r}}{${a}} = ${r}$.`, `$\\frac{${a * r}}{${a}} = ${r}$。`),
          step(
            "Apply it three times",
            "连乘三次",
            `$${a} \\times ${r}^3 = ${a} \\times ${r ** 3} = ${a * r ** 3}$.`,
            `$${a} \\times ${r}^3 = ${a} \\times ${r ** 3} = ${a * r ** 3}$。`,
          ),
        ],
        t(
          `Step by step: $${a}$, $${a * r}$, $${a * r * r}$, $${a * r ** 3}$, each $${r}$ times the one before.`,
          `逐步计算：$${a}$、$${a * r}$、$${a * r * r}$、$${a * r ** 3}$，每个都是前一个的 $${r}$ 倍。`,
        ),
        [
          t(
            `This adds the first increase $${a * (r - 1)}$ three times, a linear model.`,
            `这是把第一次的增加量 $${a * (r - 1)}$ 加了三次，是线性模型。`,
          ),
          t(`This multiplies by $3$ instead of applying the factor $${r}$ three times.`, `这是乘以 $3$，而不是把倍数 $${r}$ 连乘三次。`),
          t(`This is the value at $x = 2$.`, `这是 $x = 2$ 时的值。`),
        ],
      ),
    );
  }),
];

import type { Text } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";

import type { ExamSpec } from "../exam.ts";
import { curveFigure, cx, dotsFigure, sg, sketchFigure, step, table, words, worked } from "../exam.ts";
import { rectFigure } from "../exam-figures.ts";
import { ask } from "./act-exam-kit.ts";

// ACT Math Prep, questions of its own for the topics it shares with SAT Math Prep: statistics, probability, ratios, percents and units.

const lin = (a: number, b: number): string => `${cx(a)} ${sg(b)}`.trim();
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const list = (xs: readonly number[]): string => xs.join(", ");
const asc = (xs: readonly number[]): number[] => [...xs].sort((a, b) => a - b);

/** Writes a table with a heading row and a label on each following row as display math. */
function grid(corner: string, heads: readonly string[], rows: readonly (readonly [string, ...(readonly (number | string)[])])[]): string {
  const cell = (c: number | string): string => (typeof c === "number" ? String(c) : `\\text{${c}}`);
  const body = rows.map((r) => r.map(cell).join(" & ")).join(" \\\\ ");
  return `$$\\begin{array}{c|${"c".repeat(heads.length)}} ${[corner, ...heads].map(cell).join(" & ")} \\\\ \\hline ${body} \\end{array}$$`;
}

/** Draws a box plot over a number line running from lo to hi, with a tick every step. */
function boxPlot(v: readonly [number, number, number, number, number], lo: number, hi: number, step: number) {
  const px = (x: number): number => 30 + ((x - lo) * 260) / (hi - lo);
  const [min, q1, med, q3, max] = v;
  const ticks: (readonly [number, number, number, number])[] = [];
  const labels: (readonly [number, number, string])[] = [];
  for (let x = lo; x <= hi; x += step) {
    ticks.push([px(x), 170, px(x), 178]);
    labels.push([px(x), 196, String(x)]);
  }
  return sketchFigure(
    {
      segs: [
        [30, 170, 290, 170],
        ...ticks,
        [px(min), 110, px(q1), 110],
        [px(q3), 110, px(max), 110],
        [px(min), 98, px(min), 122],
        [px(max), 98, px(max), 122],
        [px(q1), 80, px(q3), 80],
        [px(q1), 140, px(q3), 140],
        [px(q1), 80, px(q1), 140],
        [px(q3), 80, px(q3), 140],
        [px(med), 80, px(med), 140],
      ],
      labels,
    },
    t(
      `A box plot on a number line: minimum ${min}, first quartile ${q1}, median ${med}, third quartile ${q3}, maximum ${max}.`,
      `数轴上的箱线图：最小值 ${min}，下四分位数 ${q1}，中位数 ${med}，上四分位数 ${q3}，最大值 ${max}。`,
    ),
  );
}

/** Returns the median of an ascending list as an exact number. */
function medianOf(xs: readonly number[]): Q {
  const n = xs.length;
  const mid = Math.floor(n / 2);
  return n % 2 === 1 ? Q.of(xs[mid] ?? 0) : Q.of((xs[mid - 1] ?? 0) + (xs[mid] ?? 0), 2);
}

/** Expands a frequency table into an ascending list of values. */
const expand = (values: readonly number[], freq: readonly number[]): number[] =>
  values.flatMap((v, i) => Array<number>(freq[i] ?? 0).fill(v));

/** actOwnData are the question generators of ACT topics on statistics, probability, ratios, percents and units, by title. */
/** actOwnData are the question generators of ACT topics on statistics, probability, ratios, percents and units, by title. */
export const actOwnData: Record<string, ExamSpec["make"]> = {
  "Comparing Measures of Center": (rng, hard) => {
    const [m, k] = [rng.int(20, 80), rng.int(1, 6)];
    if (!hard) {
      const xs = [m - 4, m - 2, m, m + 2, m + 4 + 5 * k];
      return ask(
        rng,
        `Five quiz scores are $${list(xs)}$. By how many points does the mean exceed the median?`,
        `五次测验分数为 $${list(xs)}$。平均数比中位数高多少分？`,
        k,
        [5 * k, 2 * k, k + 2],
        worked(
          [
            step(
              "Find the median",
              "求中位数",
              `The scores are in order, and the middle one is $${m}$.`,
              `分数已按顺序排列，中间的是 $${m}$。`,
            ),
            step(
              "Find the mean",
              "求平均数",
              `The scores add to $${5 * (m + k)}$, and $${5 * (m + k)} \\div 5 = ${m + k}$.`,
              `分数和为 $${5 * (m + k)}$，而 $${5 * (m + k)} \\div 5 = ${m + k}$。`,
            ),
            step("Compare", "比较", `$${m + k} - ${m} = ${k}$.`, `$${m + k} - ${m} = ${k}$。`),
          ],
          t(
            `Only the top score is off balance, by $${5 * k}$ points above $${m + 4}$, and spread over $5$ scores that raises the mean by $${k}$.`,
            `只有最高分不对称，比 $${m + 4}$ 多 $${5 * k}$ 分，分摊到 $5$ 个分数上，平均数提高 $${k}$。`,
          ),
          [
            t(`This is the extra in the total, before dividing by $5$.`, `这是总和多出的部分，还没有除以 $5$。`),
            t(
              `This doubles the gap; the mean is $${m + k}$ and the median $${m}$.`,
              `这是差的两倍；平均数是 $${m + k}$，中位数是 $${m}$。`,
            ),
            t(`This adds the $2$-point gap between scores to the answer.`, `这里把分数之间 $2$ 分的间隔加到了答案上。`),
          ],
        ),
      );
    }
    const high = rng.int(0, 1) === 1;
    const far = 20 + 5 * k + rng.int(0, 30);
    const xs = [m, m + 1, m + 2, m + 3, high ? m + 3 + far : m - far];
    const [above, below] = [
      t(`The mean is greater than the median.`, `平均数大于中位数。`),
      t(`The mean is less than the median.`, `平均数小于中位数。`),
    ];
    const sorted = asc(xs);
    const median = sorted[2] ?? 0;
    const total = xs.reduce((a, b) => a + b, 0);
    return words(
      rng,
      t(`Which statement is true about the data set $${list(asc(xs))}$?`, `关于数据集 $${list(asc(xs))}$，哪个说法正确？`),
      high ? above : below,
      [
        high ? below : above,
        t(`The mean equals the median.`, `平均数等于中位数。`),
        t(`The mean and the median cannot be compared.`, `平均数和中位数无法比较。`),
      ],
      worked(
        [
          step("Find the median", "求中位数", `The middle of the five values is $${median}$.`, `五个值中间的是 $${median}$。`),
          step(
            "Find the mean",
            "求平均数",
            `The values add to $${total}$, so the mean is $${total} \\div 5 = ${Q.of(total, 5).toLatex()}$.`,
            `这些值的和为 $${total}$，所以平均数为 $${total} \\div 5 = ${Q.of(total, 5).toLatex()}$。`,
          ),
          step("Compare", "比较", `The mean is ${high ? "greater" : "less"} than the median.`, `平均数${high ? "大于" : "小于"}中位数。`),
        ],
        t(
          `The value $${high ? m + 3 + far : m - far}$ lies far ${high ? "above" : "below"} the rest; it pulls the mean toward it but leaves the median in the middle.`,
          `$${high ? m + 3 + far : m - far}$ 远${high ? "高于" : "低于"}其他值；它把平均数拉向自己，而中位数仍在中间。`,
        ),
        [
          t(`The far value pulls the mean toward its own side, not the other way.`, `远离的那个值把平均数拉向它自己那一侧，而不是相反。`),
          t(
            `They would be equal only if the values were balanced around the middle, and one value is far off.`,
            `只有数值关于中间对称时两者才相等，而这里有一个值离得很远。`,
          ),
          t(`Both are numbers computed from the same data, so they can always be compared.`, `两者都是由同一组数据算出的数，总能比较。`),
        ],
      ),
    );
  },
  "Determining Effects of Changing Data": (rng, hard) => {
    const a = rng.int(10, 40);
    const xs = [a, a + rng.int(1, 4), a + rng.int(5, 8), a + rng.int(9, 12), a + rng.int(13, 16)];
    const c = rng.int(2, 15);
    const [mean, median, range, top] = [
      t(`The mean`, `平均数`),
      t(`The median`, `中位数`),
      t(`The range`, `极差`),
      t(`The largest value`, `最大值`),
    ];
    if (!hard)
      return words(
        rng,
        t(
          `In the data set $${list(xs)}$, the largest value is increased by $${c}$. Which of the following does not change?`,
          `数据集 $${list(xs)}$ 中，最大值增加 $${c}$。下列哪一项不变？`,
        ),
        median,
        [mean, range, top],
        worked(
          [
            step(
              "Change the data",
              "改变数据",
              `The largest value becomes $${(xs[4] ?? 0) + c}$; the other four stay.`,
              `最大值变为 $${(xs[4] ?? 0) + c}$；其余四个不变。`,
            ),
            step(
              "Check each measure",
              "逐项检查",
              `The middle value is still $${xs[2]}$, so the median stays. The sum grows by $${c}$, and so do the largest value and the range.`,
              `中间的值仍是 $${xs[2]}$，所以中位数不变。和增加 $${c}$，最大值和极差也增加 $${c}$。`,
            ),
          ],
          t(
            `The mean rises by $${c} \\div 5 = ${Q.of(c, 5).toLatex()}$, while the median is $${xs[2]}$ before and after.`,
            `平均数增加 $${c} \\div 5 = ${Q.of(c, 5).toLatex()}$，而中位数前后都是 $${xs[2]}$。`,
          ),
          [
            t(
              `The sum grows by $${c}$, so the mean rises by $${Q.of(c, 5).toLatex()}$.`,
              `和增加 $${c}$，所以平均数增加 $${Q.of(c, 5).toLatex()}$。`,
            ),
            t(`The range is largest minus smallest, and the largest grew by $${c}$.`, `极差是最大值减最小值，而最大值增加了 $${c}$。`),
            t(`The largest value is the one that was changed.`, `被改变的正是最大值。`),
          ],
        ),
      );
    return words(
      rng,
      t(
        `The number $${c}$ is added to every value in the data set $${list(xs)}$. Which of the following does not change?`,
        `数据集 $${list(xs)}$ 中每个值都加上 $${c}$。下列哪一项不变？`,
      ),
      range,
      [mean, median, top],
      worked(
        [
          step(
            "Shift every value",
            "平移每个值",
            `The data become $${list(xs.map((x) => x + c))}$.`,
            `数据变为 $${list(xs.map((x) => x + c))}$。`,
          ),
          step(
            "Check each measure",
            "逐项检查",
            `The mean, the median and the largest value all rise by $${c}$. The range is $${(xs[4] ?? 0) + c} - ${a + c} = ${(xs[4] ?? 0) - a}$, as before.`,
            `平均数、中位数和最大值都增加 $${c}$。极差为 $${(xs[4] ?? 0) + c} - ${a + c} = ${(xs[4] ?? 0) - a}$，与原来相同。`,
          ),
        ],
        t(
          `Before the shift the range was $${xs[4]} - ${a} = ${(xs[4] ?? 0) - a}$ too.`,
          `平移前极差也是 $${xs[4]} - ${a} = ${(xs[4] ?? 0) - a}$。`,
        ),
        [
          t(`Every value rises by $${c}$, so the mean does too.`, `每个值都增加 $${c}$，平均数也增加 $${c}$。`),
          t(
            `The middle value rises by $${c}$, from $${xs[2]}$ to $${(xs[2] ?? 0) + c}$.`,
            `中间的值增加 $${c}$，从 $${xs[2]}$ 变为 $${(xs[2] ?? 0) + c}$。`,
          ),
          t(`The largest value rises from $${xs[4]}$ to $${(xs[4] ?? 0) + c}$.`, `最大值从 $${xs[4]}$ 变为 $${(xs[4] ?? 0) + c}$。`),
        ],
      ),
    );
  },
  "Finding How a Data Change Affects a Mean": (rng, hard) => {
    const [n, m, k] = [rng.int(4, 12), rng.int(50, 90), rng.int(1, 4)];
    if (!hard) {
      const a = rng.int(40, 60);
      return ask(
        rng,
        `The mean of $${n}$ test scores is $${m}$. One score was recorded as $${a}$ but should be $${a + n * k}$. What is the correct mean?`,
        `$${n}$ 个测试分数的平均数为 $${m}$。其中一个分数记成了 $${a}$，实际应为 $${a + n * k}$。正确的平均数是多少？`,
        m + k,
        [m + n * k, m, m - k],
        worked(
          [
            step(
              "Find the change in the total",
              "求总和的变化",
              `The score rises by $${a + n * k} - ${a} = ${n * k}$, so the total does too.`,
              `这个分数增加 $${a + n * k} - ${a} = ${n * k}$，总和也增加这么多。`,
            ),
            step(
              "Share it among the scores",
              "分摊到每个分数",
              `$${n * k} \\div ${n} = ${k}$, so the mean becomes $${m} + ${k} = ${m + k}$.`,
              `$${n * k} \\div ${n} = ${k}$，所以平均数变为 $${m} + ${k} = ${m + k}$。`,
            ),
          ],
          t(
            `The old total is $${n}(${m}) = ${n * m}$, the new one $${n * m + n * k}$, and $${n * m + n * k} \\div ${n} = ${m + k}$.`,
            `原总和为 $${n}(${m}) = ${n * m}$，新总和为 $${n * m + n * k}$，而 $${n * m + n * k} \\div ${n} = ${m + k}$。`,
          ),
          [
            t(`This adds the whole change to the mean without dividing by $${n}$.`, `这里把整个变化量加到平均数上，没有除以 $${n}$。`),
            t(`The total changed, so the mean changes too.`, `总和变了，平均数也会变。`),
            t(`The score went up, so the mean rises, not falls.`, `分数变大了，平均数上升，不是下降。`),
          ],
        ),
      );
    }
    const v = m + (n + 1) * k;
    return ask(
      rng,
      `The mean of $${n}$ numbers is $${m}$. When the number $${v}$ is added to the list, what is the mean of the $${n + 1}$ numbers?`,
      `$${n}$ 个数的平均数为 $${m}$。把 $${v}$ 加入后，这 $${n + 1}$ 个数的平均数是多少？`,
      m + k,
      [Q.of(m + v, 2), m, v],
      worked(
        [
          step("Find the old total", "求原总和", `$${n}(${m}) = ${n * m}$.`, `$${n}(${m}) = ${n * m}$。`),
          step("Add the new number", "加入新数", `$${n * m} + ${v} = ${n * m + v}$.`, `$${n * m} + ${v} = ${n * m + v}$。`),
          step(
            "Divide by the new count",
            "除以新个数",
            `$${n * m + v} \\div ${n + 1} = ${m + k}$.`,
            `$${n * m + v} \\div ${n + 1} = ${m + k}$。`,
          ),
        ],
        t(
          `The new number is $${v - m}$ above the old mean, and that excess shared among $${n + 1}$ numbers is $${k}$.`,
          `新数比原平均数多 $${v - m}$，分摊到 $${n + 1}$ 个数上是 $${k}$。`,
        ),
        [
          t(
            `This averages the old mean with the new number as if each counted once; the old mean stands for $${n}$ numbers.`,
            `这里把原平均数和新数各算一次来平均；原平均数代表 $${n}$ 个数。`,
          ),
          t(`A number above the mean raises the mean.`, `比平均数大的数会使平均数上升。`),
          t(`This is the new number itself.`, `这是新数本身。`),
        ],
      ),
    );
  },
  "Using Means and Sums": (rng, hard) => {
    const [n, m] = [rng.int(3, 9), rng.int(12, 95)];
    if (!hard)
      return ask(
        rng,
        `A runner's mean time over $${n}$ races is $${m}$ minutes. What is the total time for all $${n}$ races, in minutes?`,
        `一名跑者 $${n}$ 场比赛的平均用时为 $${m}$ 分钟。这 $${n}$ 场比赛总共用时多少分钟？`,
        n * m,
        [n + m, (n - 1) * m, (n + 1) * m],
        worked(
          [
            step(
              "Recall what a mean is",
              "回顾平均数",
              `The mean is the total divided by the number of races, so the total is the mean times the number of races.`,
              `平均数是总和除以场数，所以总和是平均数乘以场数。`,
            ),
            step("Multiply", "相乘", `$${n}(${m}) = ${n * m}$.`, `$${n}(${m}) = ${n * m}$。`),
          ],
          t(`$${n * m} \\div ${n} = ${m}$, the given mean.`, `$${n * m} \\div ${n} = ${m}$，正是所给的平均数。`),
          [
            t(`This adds the count and the mean instead of multiplying.`, `这里把场数与平均数相加了，而应相乘。`),
            t(`This counts one race too few.`, `这里少算了一场。`),
            t(`This counts one race too many.`, `这里多算了一场。`),
          ],
        ),
      );
    const [p, d] = [rng.int(2, 6), rng.int(1, 2)];
    const o = rng.int(60, 75);
    const [a, b] = [o + n * d, o - p * d];
    return ask(
      rng,
      `A class of $${p}$ students has a mean score of $${a}$, and a class of $${n}$ students has a mean score of $${b}$. What is the mean score of all $${p + n}$ students?`,
      `一个 $${p}$ 人的班平均分为 $${a}$，一个 $${n}$ 人的班平均分为 $${b}$。这 $${p + n}$ 名学生的平均分是多少？`,
      o,
      [Q.of(a + b, 2), a, b],
      worked(
        [
          step(
            "Find each class total",
            "求每班总分",
            `$${p}(${a}) = ${p * a}$ and $${n}(${b}) = ${n * b}$.`,
            `$${p}(${a}) = ${p * a}$，$${n}(${b}) = ${n * b}$。`,
          ),
          step(
            "Divide the grand total",
            "总分除以总人数",
            `$\\frac{${p * a} + ${n * b}}{${p + n}} = \\frac{${p * a + n * b}}{${p + n}} = ${o}$.`,
            `$\\frac{${p * a} + ${n * b}}{${p + n}} = \\frac{${p * a + n * b}}{${p + n}} = ${o}$。`,
          ),
        ],
        t(
          `$${o}$ lies between $${b}$ and $${a}$, closer to the mean of the class with more students.`,
          `$${o}$ 在 $${b}$ 与 $${a}$ 之间，更靠近人数较多那个班的平均分。`,
        ),
        [
          t(`This averages the two means as if the classes were the same size.`, `这里把两个平均分直接平均，好像两班人数相同。`),
          t(`This is only the first class's mean.`, `这只是第一个班的平均分。`),
          t(`This is only the second class's mean.`, `这只是第二个班的平均分。`),
        ],
      ),
    );
  },
  "Finding Unknown Values From Center Measures": (rng, hard) => {
    const m = rng.int(60, 90);
    if (!hard) {
      const [d1, d2, d3] = [rng.int(1, 8), rng.int(1, 6), rng.int(1, 5)];
      const scores = [m + d1, m - d2, m + d3];
      const need = m - d1 + d2 - d3;
      return ask(
        rng,
        `A student scored $${list(scores)}$ on three tests. What score on a fourth test makes the mean exactly $${m}$?`,
        `一名学生三次测试得分为 $${list(scores)}$。第四次得多少分，平均分恰好为 $${m}$？`,
        need,
        [m, need + 4, m + d1],
        worked(
          [
            step(
              "Find the total needed",
              "求需要的总分",
              `Four scores with mean $${m}$ total $4(${m}) = ${4 * m}$.`,
              `四次平均 $${m}$，总分为 $4(${m}) = ${4 * m}$。`,
            ),
            step(
              "Subtract the three scores",
              "减去前三次",
              `The three scores total $${3 * m + d1 - d2 + d3}$, so the fourth is $${4 * m} - ${3 * m + d1 - d2 + d3} = ${need}$.`,
              `前三次总分为 $${3 * m + d1 - d2 + d3}$，所以第四次为 $${4 * m} - ${3 * m + d1 - d2 + d3} = ${need}$。`,
            ),
          ],
          t(
            `$\\frac{${3 * m + d1 - d2 + d3} + ${need}}{4} = \\frac{${4 * m}}{4} = ${m}$.`,
            `$\\frac{${3 * m + d1 - d2 + d3} + ${need}}{4} = \\frac{${4 * m}}{4} = ${m}$。`,
          ),
          [
            t(
              `A fourth score equal to the mean works only if the first three already average $${m}$.`,
              `只有前三次平均正好是 $${m}$ 时，第四次等于平均分才行。`,
            ),
            t(
              `With this score the mean would be $${Q.of(4 * m + 4, 4).toLatex()}$.`,
              `得这个分数时平均分为 $${Q.of(4 * m + 4, 4).toLatex()}$。`,
            ),
            t(`This repeats the first score, which does not balance the others.`, `这只是重复第一次的分数，不能抵消其他分数的偏差。`),
          ],
        ),
      );
    }
    const [d, e] = [rng.int(1, 6), rng.int(1, 5)];
    const xs = [m - d - e - 4, m - d - e, m - d];
    const [above, last] = [m + d + 3, m + d + 3 + e];
    return ask(
      rng,
      `The six numbers $${list(xs)}$, $x$, $${above}$, $${last}$ are in increasing order, and their median is $${m}$. What is the value of $x$?`,
      `六个数 $${list(xs)}$、$x$、$${above}$、$${last}$ 按从小到大排列，中位数为 $${m}$。$x$ 的值是多少？`,
      m + d,
      [m, m - d, 2 * m],
      worked(
        [
          step(
            "Find the middle pair",
            "找出中间两个数",
            `With six numbers, the median is the mean of the third and fourth: $${m - d}$ and $x$.`,
            `六个数的中位数是第三、四个数的平均数：$${m - d}$ 与 $x$。`,
          ),
          step(
            "Solve",
            "求解",
            `$\\frac{${m - d} + x}{2} = ${m}$, so $${m - d} + x = ${2 * m}$ and $x = ${m + d}$.`,
            `$\\frac{${m - d} + x}{2} = ${m}$，所以 $${m - d} + x = ${2 * m}$，$x = ${m + d}$。`,
          ),
        ],
        t(
          `$\\frac{${m - d} + ${m + d}}{2} = ${m}$, and $${m - d} < ${m + d} < ${above}$ keeps the order.`,
          `$\\frac{${m - d} + ${m + d}}{2} = ${m}$，而 $${m - d} < ${m + d} < ${above}$，顺序不变。`,
        ),
        [
          t(
            `The median of six numbers is between the middle two, so $x$ itself need not equal it.`,
            `六个数的中位数在中间两个数之间，$x$ 本身不必等于它。`,
          ),
          t(`This repeats the third number; then the median would be $${m - d}$.`, `这与第三个数相同；那样中位数会是 $${m - d}$。`),
          t(`This is the sum of the middle pair, not $x$.`, `这是中间两数之和，不是 $x$。`),
        ],
      ),
    );
  },
  "Comparing Measures of Spread": (rng, hard) => {
    const [a, w, v] = [rng.int(5, 40), rng.int(8, 20), rng.int(22, 40)];
    if (!hard) {
      const A = [a, a + 2, a + 5, a + w];
      const B = [a + 1, a + 3, a + 7, a + v];
      return ask(
        rng,
        `Data set A is $${list(A)}$ and data set B is $${list(B)}$. How much greater is the range of B than the range of A?`,
        `数据集 A 为 $${list(A)}$，数据集 B 为 $${list(B)}$。B 的极差比 A 的极差大多少？`,
        v - 1 - w,
        [v - w, v - 1, w],
        worked(
          [
            step("Find the range of A", "求 A 的极差", `$${a + w} - ${a} = ${w}$.`, `$${a + w} - ${a} = ${w}$。`),
            step("Find the range of B", "求 B 的极差", `$${a + v} - ${a + 1} = ${v - 1}$.`, `$${a + v} - ${a + 1} = ${v - 1}$。`),
            step("Subtract", "相减", `$${v - 1} - ${w} = ${v - 1 - w}$.`, `$${v - 1} - ${w} = ${v - 1 - w}$。`),
          ],
          t(`$${w} + ${v - 1 - w} = ${v - 1}$, the range of B.`, `$${w} + ${v - 1 - w} = ${v - 1}$，正是 B 的极差。`),
          [
            t(
              `This compares the largest values only; B's smallest value is $1$ higher than A's.`,
              `这里只比较了最大值；B 的最小值比 A 的大 $1$。`,
            ),
            t(`This is the range of B itself.`, `这是 B 的极差本身。`),
            t(`This is the range of A.`, `这是 A 的极差。`),
          ],
        ),
      );
    }
    const c = rng.int(30, 90);
    const d = rng.int(1, 3);
    const e = d + rng.int(8, 20);
    const tight = [c - d, c, c + d];
    const wide = [c - e, c, c + e];
    const firstTight = rng.int(0, 1) === 1;
    const [one, two] = firstTight ? [tight, wide] : [wide, tight];
    const [W, N] = firstTight ? ["Y", "X"] : ["X", "Y"];
    return words(
      rng,
      t(
        `Set X is $${list(one)}$ and set Y is $${list(two)}$. Which statement is true about their standard deviations?`,
        `集合 X 为 $${list(one)}$，集合 Y 为 $${list(two)}$。关于它们的标准差，哪个说法正确？`,
      ),
      firstTight
        ? t(`Y has the greater standard deviation.`, `Y 的标准差更大。`)
        : t(`X has the greater standard deviation.`, `X 的标准差更大。`),
      [
        firstTight
          ? t(`X has the greater standard deviation.`, `X 的标准差更大。`)
          : t(`Y has the greater standard deviation.`, `Y 的标准差更大。`),
        t(`They are equal because the means are equal.`, `相等，因为平均数相等。`),
        t(`They are equal because the medians are equal.`, `相等，因为中位数相等。`),
      ],
      worked(
        [
          step("Find the centers", "找出中心", `Both sets have mean and median $${c}$.`, `两个集合的平均数和中位数都是 $${c}$。`),
          step(
            "Compare distances from the center",
            "比较离中心的距离",
            `In ${N} the outer values are $${d}$ from $${c}$; in ${W} they are $${e}$ away.`,
            `${N} 的两端离 $${c}$ 为 $${d}$；${W} 的两端离 $${c}$ 为 $${e}$。`,
          ),
          step(
            "Conclude",
            "下结论",
            `Standard deviation measures typical distance from the mean, so ${W} has the greater one.`,
            `标准差度量离平均数的典型距离，所以 ${W} 的标准差更大。`,
          ),
        ],
        t(
          `The range of ${W} is $${2 * e}$ and of ${N} only $${2 * d}$, which points the same way.`,
          `${W} 的极差为 $${2 * e}$，${N} 只有 $${2 * d}$，结论一致。`,
        ),
        [
          t(`${N}'s values sit only $${d}$ from the center, closer than ${W}'s.`, `${N} 的值离中心只有 $${d}$，比 ${W} 的近。`),
          t(`Equal means say nothing about how far the values spread.`, `平均数相等并不说明数据分散的程度。`),
          t(`Equal medians say nothing about how far the values spread.`, `中位数相等并不说明数据分散的程度。`),
        ],
      ),
    );
  },
  "Finding a Median From Frequencies": (rng, hard) => {
    const start = rng.int(1, 12);
    const values = [start, start + 1, start + 2, start + 3, start + 4];
    const freq = values.map(() => rng.int(1, 7));
    const total = freq.reduce((a, b) => a + b, 0);
    const wantOdd = !hard;
    if ((total % 2 === 1) !== wantOdd) freq[0] = (freq[0] ?? 0) + 1;
    const n = freq.reduce((a, b) => a + b, 0);
    const all = expand(values, freq);
    const med = medianOf(all);
    const mode = values[freq.indexOf(Math.max(...freq))] ?? start;
    const tb = table("\\text{Goals}", "\\text{Games}", values, freq);
    const tbZh = table("\\text{进球}", "\\text{场数}", values, freq);
    const cum = freq.map((_, i) => freq.slice(0, i + 1).reduce((a, b) => a + b, 0));
    const half = Math.floor(n / 2);
    const medNum = n % 2 === 1 ? (all[half] ?? 0) : ((all[half - 1] ?? 0) + (all[half] ?? 0)) / 2;
    const below = all.filter((x) => x < medNum).length;
    const aboveN = all.filter((x) => x > medNum).length;
    const [where, whereZh] =
      n % 2 === 1
        ? [`the value in position $${half + 1}$`, `第 $${half + 1}$ 个值`]
        : [`the mean of the values in positions $${half}$ and $${half + 1}$`, `第 $${half}$ 个与第 $${half + 1}$ 个值的平均数`];
    return ask(
      rng,
      `A player's goals per game are summarized below. What is the median number of goals per game? ${tb}`,
      `下表汇总了一名球员每场的进球数。每场进球数的中位数是多少？${tbZh}`,
      med,
      [mode, start + 2, n],
      worked(
        [
          step("Count the games", "数场数", `There are $${n}$ games, so the median is ${where}.`, `共 $${n}$ 场，所以中位数是${whereZh}。`),
          step(
            "Count through the table",
            "按表累计",
            `The running totals for $${list(values)}$ goals are $${list(cum)}$, so that position lands on $${med.toLatex()}$.`,
            `进球数 $${list(values)}$ 的累计场数为 $${list(cum)}$，所以该位置落在 $${med.toLatex()}$。`,
          ),
        ],
        t(
          `$${below}$ games are below $${med.toLatex()}$ and $${aboveN}$ above, neither more than half of $${n}$.`,
          `低于 $${med.toLatex()}$ 的有 $${below}$ 场，高于的有 $${aboveN}$ 场，都不超过 $${n}$ 的一半。`,
        ),
        [
          t(`This is the mode, the value with the most games.`, `这是众数，即场数最多的值。`),
          t(
            `This is the middle of the five values listed, which ignores how many games each has.`,
            `这是所列五个值的中间值，没有考虑每个值的场数。`,
          ),
          t(`This is the number of games, not a number of goals.`, `这是场数，不是进球数。`),
        ],
      ),
    );
  },
  "Reading Frequency Distributions": (rng, hard) => {
    const start = rng.int(0, 4);
    const values = [start, start + 1, start + 2, start + 3];
    const freq = values.map(() => rng.int(2, 15));
    const n = freq.reduce((a, b) => a + b, 0);
    const [f2, f3] = [freq[2] ?? 0, freq[3] ?? 0];
    const tb = table("\\text{Books}", "\\text{Students}", values, freq);
    const tbZh = table("\\text{本数}", "\\text{学生数}", values, freq);
    if (!hard)
      return ask(
        rng,
        `The table shows how many books some students read. How many students read at least $${start + 2}$ books? ${tb}`,
        `下表给出一些学生读书的本数。读了至少 $${start + 2}$ 本的学生有多少人？${tbZh}`,
        f2 + f3,
        [f3, n, n - f3],
        worked(
          [
            step(
              "Pick the rows",
              "选出各行",
              `"At least $${start + 2}$" means $${start + 2}$ or more: the rows for $${start + 2}$ and $${start + 3}$ books.`,
              `"至少 $${start + 2}$" 指 $${start + 2}$ 本或更多：$${start + 2}$ 本和 $${start + 3}$ 本这两行。`,
            ),
            step("Add their counts", "把人数相加", `$${f2} + ${f3} = ${f2 + f3}$.`, `$${f2} + ${f3} = ${f2 + f3}$。`),
          ],
          t(
            `The other rows hold $${n - f2 - f3}$ students, and $${n - f2 - f3} + ${f2 + f3} = ${n}$, everyone.`,
            `其余各行共 $${n - f2 - f3}$ 人，而 $${n - f2 - f3} + ${f2 + f3} = ${n}$，正是全部人数。`,
          ),
          [
            t(`This leaves out the students who read exactly $${start + 2}$ books.`, `这里漏掉了恰好读 $${start + 2}$ 本的学生。`),
            t(`This counts every student.`, `这里算了全部学生。`),
            t(`This counts the students who read fewer than $${start + 3}$ books.`, `这里算的是读书少于 $${start + 3}$ 本的学生。`),
          ],
        ),
      );
    return ask(
      rng,
      `The table shows how many books some students read. What fraction of the students read fewer than $${start + 3}$ books? ${tb}`,
      `下表给出一些学生读书的本数。读书少于 $${start + 3}$ 本的学生占几分之几？${tbZh}`,
      Q.of(n - f3, n),
      [Q.of(f3, n), Q.of(n - f3 - f2, n), Q.of(n - f3, n + 1)],
      worked(
        [
          step("Count the students", "数总人数", `$${list(freq)}$ add to $${n}$.`, `$${list(freq)}$ 之和为 $${n}$。`),
          step(
            "Count those who qualify",
            "数符合条件的人",
            `Everyone except the $${f3}$ who read $${start + 3}$ books: $${n} - ${f3} = ${n - f3}$.`,
            `除了读 $${start + 3}$ 本的 $${f3}$ 人都算：$${n} - ${f3} = ${n - f3}$。`,
          ),
          step(
            "Form the fraction",
            "写出分数",
            `$\\frac{${n - f3}}{${n}}$, which is $${Q.of(n - f3, n).toLatex()}$.`,
            `$\\frac{${n - f3}}{${n}}$，即 $${Q.of(n - f3, n).toLatex()}$。`,
          ),
        ],
        t(
          `Together with the $\\frac{${f3}}{${n}}$ who read $${start + 3}$ books it makes $1$.`,
          `加上读 $${start + 3}$ 本的 $\\frac{${f3}}{${n}}$，正好是 $1$。`,
        ),
        [
          t(`This is the fraction who read $${start + 3}$ books, the ones left out.`, `这是读 $${start + 3}$ 本的比例，正是应排除的人。`),
          t(
            `This also leaves out the students who read $${start + 2}$ books, which is fewer than $${start + 3}$.`,
            `这里把读 $${start + 2}$ 本的学生也排除了，但 $${start + 2}$ 少于 $${start + 3}$。`,
          ),
          t(`The whole is the $${n}$ students, not $${n + 1}$.`, `整体是 $${n}$ 名学生，不是 $${n + 1}$。`),
        ],
      ),
    );
  },
  "Reading Category Tables": (rng, hard) => {
    const [a, b, c, d, e, f] = [rng.int(12, 60), rng.int(5, 40), rng.int(12, 60), rng.int(5, 40), rng.int(12, 60), rng.int(5, 40)];
    const en = grid(
      "",
      ["Adult", "Child"],
      [
        ["Friday", a, b],
        ["Saturday", c, d],
        ["Sunday", e, f],
      ],
    );
    const zh = grid(
      "",
      ["成人", "儿童"],
      [
        ["周五", a, b],
        ["周六", c, d],
        ["周日", e, f],
      ],
    );
    if (!hard)
      return ask(
        rng,
        `The table shows a museum's ticket sales. How many tickets of both kinds were sold on Friday and Sunday together? ${en}`,
        `下表是一家博物馆的门票销量。周五和周日两种票一共卖出多少张？${zh}`,
        a + b + e + f,
        [a + e, b + f, a + b + c + d + e + f],
        worked(
          [
            step(
              "Add each row",
              "每行相加",
              `Friday: $${a} + ${b} = ${a + b}$. Sunday: $${e} + ${f} = ${e + f}$.`,
              `周五：$${a} + ${b} = ${a + b}$。周日：$${e} + ${f} = ${e + f}$。`,
            ),
            step("Add the two days", "两天相加", `$${a + b} + ${e + f} = ${a + b + e + f}$.`, `$${a + b} + ${e + f} = ${a + b + e + f}$。`),
          ],
          t(
            `Adding Saturday's $${c + d}$ would give all $${a + b + c + d + e + f}$ tickets, and $${a + b + c + d + e + f} - ${c + d} = ${a + b + e + f}$.`,
            `再加上周六的 $${c + d}$ 张就是全部 $${a + b + c + d + e + f}$ 张，而 $${a + b + c + d + e + f} - ${c + d} = ${a + b + e + f}$。`,
          ),
          [
            t(`This counts only the adult tickets.`, `这里只算了成人票。`),
            t(`This counts only the child tickets.`, `这里只算了儿童票。`),
            t(`This includes Saturday too.`, `这里把周六也算进去了。`),
          ],
        ),
      );
    return ask(
      rng,
      `The table shows a museum's ticket sales. What fraction of all child tickets were sold on Saturday? ${en}`,
      `下表是一家博物馆的门票销量。所有儿童票中，周六卖出的占几分之几？${zh}`,
      Q.of(d, b + d + f),
      [Q.of(d, c + d), Q.of(d, a + b + c + d + e + f), Q.of(c, a + c + e)],
      worked(
        [
          step(
            "Find the whole",
            "找出整体",
            `"Of all child tickets" makes the child column the whole: $${b} + ${d} + ${f} = ${b + d + f}$.`,
            `"所有儿童票中" 说明整体是儿童一列：$${b} + ${d} + ${f} = ${b + d + f}$。`,
          ),
          step(
            "Find the part",
            "找出部分",
            `Saturday has $${d}$ child tickets, so the fraction is $\\frac{${d}}{${b + d + f}}$, which is $${Q.of(d, b + d + f).toLatex()}$.`,
            `周六有 $${d}$ 张儿童票，所以比例为 $\\frac{${d}}{${b + d + f}}$，即 $${Q.of(d, b + d + f).toLatex()}$。`,
          ),
        ],
        t(
          `The three days' shares of child tickets, $\\frac{${b}}{${b + d + f}}$, $\\frac{${d}}{${b + d + f}}$ and $\\frac{${f}}{${b + d + f}}$, add to $1$.`,
          `三天各占儿童票的 $\\frac{${b}}{${b + d + f}}$、$\\frac{${d}}{${b + d + f}}$、$\\frac{${f}}{${b + d + f}}$，和为 $1$。`,
        ),
        [
          t(`This uses Saturday's tickets as the whole; the whole is the child tickets.`, `这里以周六的票为整体；整体应是儿童票。`),
          t(`This uses all tickets as the whole, adults included.`, `这里以全部门票为整体，包括了成人票。`),
          t(`This is the fraction of adult tickets sold on Saturday.`, `这是成人票中周六卖出的比例。`),
        ],
      ),
    );
  },
  "Reading Trend Graphs": (rng, hard) => {
    const ys = [0, 1, 2, 3, 4, 5, 6].map(() => 10 * rng.int(1, 9));
    const y = (x: number): number => {
      const i = Math.min(5, Math.floor(x));
      const [p, q] = [ys[i] ?? 0, ys[i + 1] ?? 0];
      return p + (q - p) * (x - i);
    };
    const figure = curveFigure(
      y,
      { x: [0, 6], y: [0, 100], dx: 1, dy: 10 },
      t(
        `A line graph of membership, with x from 0 to 6 years and y from 0 to 100 members.`,
        `会员人数折线图，x 从 0 到 6 年，y 从 0 到 100 人。`,
      ),
    );
    const i = rng.int(0, 2);
    const j = i + rng.int(2, 4);
    const [p, q] = [ys[i] ?? 0, ys[j] ?? 0];
    if (!hard)
      return ask(
        rng,
        `The graph shows a club's membership $x$ years after it opened. What is the change in membership, later minus earlier, from year $${i}$ to year $${j}$?`,
        `图中是一个俱乐部开业 $x$ 年后的会员人数。从第 $${i}$ 年到第 $${j}$ 年，人数变化（后减前）是多少？`,
        q - p,
        [p - q, p + q, q],
        worked(
          [
            step(
              "Read the two points",
              "读出两个点",
              `At year $${i}$ the graph is at $${p}$ members, and at year $${j}$ at $${q}$.`,
              `第 $${i}$ 年图像在 $${p}$ 人，第 $${j}$ 年在 $${q}$ 人。`,
            ),
            step("Subtract later minus earlier", "后减前", `$${q} - ${p} = ${q - p}$.`, `$${q} - ${p} = ${q - p}$。`),
          ],
          t(`$${p} + (${q - p}) = ${q}$, the later value.`, `$${p} + (${q - p}) = ${q}$，正是后来的值。`),
          [
            t(`This subtracts in the wrong order, earlier minus later.`, `这里减的顺序反了，成了前减后。`),
            t(`This adds the two readings instead of subtracting.`, `这里把两个读数相加了，而应相减。`),
            t(`This is the membership at year $${j}$, not the change.`, `这是第 $${j}$ 年的人数，不是变化量。`),
          ],
        ),
        figure,
      );
    return ask(
      rng,
      `The graph shows a club's membership $x$ years after it opened. What is the average rate of change in members per year from year $${i}$ to year $${j}$?`,
      `图中是一个俱乐部开业 $x$ 年后的会员人数。从第 $${i}$ 年到第 $${j}$ 年，平均每年人数变化率是多少？`,
      Q.of(q - p, j - i),
      [Q.of(p - q, j - i), q - p, Q.of(q + p, j - i)],
      worked(
        [
          step(
            "Read the two points",
            "读出两个点",
            `$${p}$ members at year $${i}$ and $${q}$ at year $${j}$.`,
            `第 $${i}$ 年 $${p}$ 人，第 $${j}$ 年 $${q}$ 人。`,
          ),
          step(
            "Divide the changes",
            "变化量相除",
            `$\\frac{${q} - ${p}}{${j} - ${i}} = \\frac{${q - p}}{${j - i}} = ${Q.of(q - p, j - i).toLatex()}$.`,
            `$\\frac{${q} - ${p}}{${j} - ${i}} = \\frac{${q - p}}{${j - i}} = ${Q.of(q - p, j - i).toLatex()}$。`,
          ),
        ],
        t(
          `Over $${j - i}$ years at that rate, the change is $${j - i} \\cdot ${q < p ? `(${Q.of(q - p, j - i).toLatex()})` : Q.of(q - p, j - i).toLatex()} = ${q - p}$.`,
          `按此变化率经过 $${j - i}$ 年，变化量为 $${j - i} \\cdot ${q < p ? `(${Q.of(q - p, j - i).toLatex()})` : Q.of(q - p, j - i).toLatex()} = ${q - p}$。`,
        ),
        [
          t(`This subtracts earlier minus later, so the sign is reversed.`, `这里用前减后，符号反了。`),
          t(`This is the total change, not divided by the $${j - i}$ years.`, `这是总变化量，没有除以 $${j - i}$ 年。`),
          t(`This adds the two readings instead of subtracting.`, `这里把两个读数相加了，而应相减。`),
        ],
      ),
      figure,
    );
  },
  "Reasoning About Data Displays": (rng, hard) => {
    const [min, a, b, c, d] = [rng.int(1, 5), rng.int(1, 4), rng.int(1, 4), rng.int(1, 4), rng.int(1, 4)];
    const v = [2 * min, 2 * (min + a), 2 * (min + a + b), 2 * (min + a + b + c), 2 * (min + a + b + c + d)] as const;
    const figure = boxPlot(v, 0, 45, 5);
    const n = 4 * rng.int(5, 30);
    if (!hard)
      return ask(
        rng,
        `The box plot summarizes a set of daily high temperatures. What is the interquartile range?`,
        `箱线图汇总了一组每日最高气温。四分位距是多少？`,
        v[3] - v[1],
        [v[4] - v[0], v[3] - v[2], v[2]],
        worked(
          [
            step(
              "Read the quartiles",
              "读出四分位数",
              `The box runs from the first quartile, $${v[1]}$, to the third quartile, $${v[3]}$.`,
              `箱子从第一四分位数 $${v[1]}$ 到第三四分位数 $${v[3]}$。`,
            ),
            step("Subtract", "相减", `$${v[3]} - ${v[1]} = ${v[3] - v[1]}$.`, `$${v[3]} - ${v[1]} = ${v[3] - v[1]}$。`),
          ],
          t(
            `The box is split by the median $${v[2]}$ into $${v[2] - v[1]}$ and $${v[3] - v[2]}$, which add to $${v[3] - v[1]}$.`,
            `中位数 $${v[2]}$ 把箱子分成 $${v[2] - v[1]}$ 和 $${v[3] - v[2]}$，和为 $${v[3] - v[1]}$。`,
          ),
          [
            t(`This is the range, from the minimum to the maximum.`, `这是极差，从最小值到最大值。`),
            t(
              `This is only the right part of the box, from the median to the third quartile.`,
              `这只是箱子的右半部分，从中位数到第三四分位数。`,
            ),
            t(`This is the median.`, `这是中位数。`),
          ],
        ),
        figure,
      );
    return ask(
      rng,
      `The box plot summarizes $${n}$ daily high temperatures. About how many of the temperatures are at or above $${v[1]}$?`,
      `箱线图汇总了 $${n}$ 个每日最高气温。约有多少个气温不低于 $${v[1]}$？`,
      (3 * n) / 4,
      [n / 4, n / 2, n],
      worked(
        [
          step(
            "Name the value",
            "认出这个值",
            `$${v[1]}$ is the left edge of the box, the first quartile.`,
            `$${v[1]}$ 是箱子的左边缘，即第一四分位数。`,
          ),
          step(
            "Use the quarters",
            "用四分之一",
            `About a quarter of the data lies below it, so about three quarters are at or above it: $\\frac{3}{4}(${n}) = ${(3 * n) / 4}$.`,
            `约四分之一的数据低于它，所以约四分之三不低于它：$\\frac{3}{4}(${n}) = ${(3 * n) / 4}$。`,
          ),
        ],
        t(
          `$${n / 4}$ below plus $${(3 * n) / 4}$ at or above makes all $${n}$.`,
          `低于的 $${n / 4}$ 个加上不低于的 $${(3 * n) / 4}$ 个，共 $${n}$ 个。`,
        ),
        [
          t(`This is the quarter below the first quartile.`, `这是低于第一四分位数的那四分之一。`),
          t(`This is how many are at or above the median, $${v[2]}$.`, `这是不低于中位数 $${v[2]}$ 的个数。`),
          t(`About a quarter of the temperatures are below $${v[1]}$.`, `约四分之一的气温低于 $${v[1]}$。`),
        ],
      ),
      figure,
    );
  },
  "Finding a Simple Probability": (rng, hard) => {
    if (!hard) {
      const [r, b, g] = [rng.int(2, 15), rng.int(2, 15), rng.int(2, 15)];
      const n = r + b + g;
      return ask(
        rng,
        `A jar holds $${r}$ red, $${b}$ blue and $${g}$ green marbles. One is drawn at random. What is the probability that it is not blue?`,
        `一个罐子里有 $${r}$ 颗红球、$${b}$ 颗蓝球、$${g}$ 颗绿球。随机取一颗。它不是蓝球的概率是多少？`,
        Q.of(r + g, n),
        [Q.of(b, n), Q.of(r + g, b + 1), Q.of(r, n)],
        worked(
          [
            step("Count all outcomes", "数出所有结果", `$${r} + ${b} + ${g} = ${n}$ marbles.`, `$${r} + ${b} + ${g} = ${n}$ 颗球。`),
            step(
              "Count the favorable ones",
              "数出有利结果",
              `Not blue means red or green: $${r} + ${g} = ${r + g}$, so the probability is $\\frac{${r + g}}{${n}}$, which is $${Q.of(r + g, n).toLatex()}$.`,
              `不是蓝球即红球或绿球：$${r} + ${g} = ${r + g}$，所以概率为 $\\frac{${r + g}}{${n}}$，即 $${Q.of(r + g, n).toLatex()}$。`,
            ),
          ],
          t(
            `The chance of blue is $\\frac{${b}}{${n}}$, and $\\frac{${r + g}}{${n}} + \\frac{${b}}{${n}} = 1$.`,
            `取到蓝球的概率为 $\\frac{${b}}{${n}}$，而 $\\frac{${r + g}}{${n}} + \\frac{${b}}{${n}} = 1$。`,
          ),
          [
            t(`This is the probability that it is blue.`, `这是取到蓝球的概率。`),
            t(`The whole is all $${n}$ marbles, not the blue ones.`, `整体是全部 $${n}$ 颗球，不是蓝球。`),
            t(`This counts only the red marbles; green ones are not blue either.`, `这里只算了红球；绿球也不是蓝球。`),
          ],
        ),
      );
    }
    const [n, k] = [rng.int(20, 60), rng.int(3, 7)];
    const m = Math.floor(n / k);
    return ask(
      rng,
      `An integer from $1$ to $${n}$ is chosen at random. What is the probability that it is a multiple of $${k}$?`,
      `从 $1$ 到 $${n}$ 随机选一个整数。它是 $${k}$ 的倍数的概率是多少？`,
      Q.of(m, n),
      [Q.of(k, n), Q.of(n - m, n), Q.of(m + 1, n)],
      worked(
        [
          step(
            "Count the multiples",
            "数倍数",
            `The multiples are $${k}, ${2 * k}, \\ldots, ${m * k}$; the next, $${(m + 1) * k}$, is past $${n}$. That is $${m}$ numbers.`,
            `倍数为 $${k}, ${2 * k}, \\ldots, ${m * k}$；下一个 $${(m + 1) * k}$ 超过了 $${n}$。共 $${m}$ 个。`,
          ),
          step(
            "Divide by the total",
            "除以总数",
            `$\\frac{${m}}{${n}}$, which is $${Q.of(m, n).toLatex()}$.`,
            `$\\frac{${m}}{${n}}$，即 $${Q.of(m, n).toLatex()}$。`,
          ),
        ],
        t(
          `$${n} \\div ${k}$ is $${m}$ with remainder $${n - m * k}$, so there are $${m}$ multiples.`,
          `$${n} \\div ${k}$ 商 $${m}$ 余 $${n - m * k}$，所以有 $${m}$ 个倍数。`,
        ),
        [
          t(`This puts $${k}$ itself on top; the top counts the multiples.`, `这里分子用了 $${k}$；分子应是倍数的个数。`),
          t(`This is the probability of not choosing a multiple.`, `这是选到的不是倍数的概率。`),
          t(`This counts one multiple too many; $${(m + 1) * k}$ is past $${n}$.`, `这里多算了一个倍数；$${(m + 1) * k}$ 超过了 $${n}$。`),
        ],
      ),
    );
  },
  "Finding a Probability From a Two-Way Table": (rng, hard) => {
    const [a, b, c, d] = [rng.int(6, 40), rng.int(6, 40), rng.int(6, 40), rng.int(6, 40)];
    const T = a + b + c + d;
    const en = grid(
      "",
      ["Bus", "Car"],
      [
        ["Staff", a, b],
        ["Students", c, d],
      ],
    );
    const zh = grid(
      "",
      ["公交", "汽车"],
      [
        ["教职工", a, b],
        ["学生", c, d],
      ],
    );
    if (!hard)
      return ask(
        rng,
        `The table shows how people travel to a campus. One person is chosen at random. What is the probability that the person is a student who comes by car? ${en}`,
        `下表是人们到校园的交通方式。随机选一人。这个人是坐汽车来的学生的概率是多少？${zh}`,
        Q.of(d, T),
        [Q.of(d, c + d), Q.of(d, b + d), Q.of(c + d, T)],
        worked(
          [
            step(
              "Find the whole",
              "找出整体",
              `One person is chosen from everyone: $${a} + ${b} + ${c} + ${d} = ${T}$.`,
              `从所有人中选一人：$${a} + ${b} + ${c} + ${d} = ${T}$。`,
            ),
            step(
              "Find the cell",
              "找出那一格",
              `Students by car: $${d}$. The probability is $\\frac{${d}}{${T}}$, which is $${Q.of(d, T).toLatex()}$.`,
              `坐汽车的学生：$${d}$ 人。概率为 $\\frac{${d}}{${T}}$，即 $${Q.of(d, T).toLatex()}$。`,
            ),
          ],
          t(
            `The four cells' probabilities, $\\frac{${a}}{${T}}$, $\\frac{${b}}{${T}}$, $\\frac{${c}}{${T}}$ and $\\frac{${d}}{${T}}$, add to $1$.`,
            `四格的概率 $\\frac{${a}}{${T}}$、$\\frac{${b}}{${T}}$、$\\frac{${c}}{${T}}$、$\\frac{${d}}{${T}}$ 之和为 $1$。`,
          ),
          [
            t(`This divides by the students only, as if we knew the person was a student.`, `这里只除以学生人数，好像已知这个人是学生。`),
            t(
              `This divides by the car riders only, as if we knew the person came by car.`,
              `这里只除以坐汽车的人数，好像已知这个人坐汽车。`,
            ),
            t(`This is the probability of any student, by bus or by car.`, `这是任意学生的概率，无论坐公交还是汽车。`),
          ],
        ),
      );
    return ask(
      rng,
      `The table shows how people travel to a campus. One person is chosen at random. What is the probability that the person is a student or comes by car? ${en}`,
      `下表是人们到校园的交通方式。随机选一人。这个人是学生或坐汽车来的概率是多少？${zh}`,
      Q.of(b + c + d, T),
      [Q.of(b + c + 2 * d, T), Q.of(d, T), Q.of(c + d, T)],
      worked(
        [
          step(
            "Find who qualifies",
            "找出符合的人",
            `Students ($${c} + ${d}$) and car riders ($${b} + ${d}$) overlap in the $${d}$ students by car.`,
            `学生（$${c} + ${d}$）与坐汽车的人（$${b} + ${d}$）在 $${d}$ 名坐汽车的学生处重叠。`,
          ),
          step(
            "Count each person once",
            "每人只算一次",
            `$${c + d} + ${b + d} - ${d} = ${b + c + d}$, which is everyone except the $${a}$ staff by bus.`,
            `$${c + d} + ${b + d} - ${d} = ${b + c + d}$，即除去 $${a}$ 名坐公交的教职工的所有人。`,
          ),
          step(
            "Divide",
            "相除",
            `$\\frac{${b + c + d}}{${T}}$, which is $${Q.of(b + c + d, T).toLatex()}$.`,
            `$\\frac{${b + c + d}}{${T}}$，即 $${Q.of(b + c + d, T).toLatex()}$。`,
          ),
        ],
        t(`$${T} - ${a} = ${b + c + d}$.`, `$${T} - ${a} = ${b + c + d}$。`),
        [
          t(`This counts the $${d}$ students by car twice.`, `这里把 $${d}$ 名坐汽车的学生算了两次。`),
          t(`This is "student and car", not "student or car".`, `这是"学生且坐汽车"，不是"学生或坐汽车"。`),
          t(`This counts only the students and leaves out the staff who come by car.`, `这里只算了学生，漏掉了坐汽车的教职工。`),
        ],
      ),
    );
  },
  "Finding a Conditional Probability From a Table": (rng, hard) => {
    const [a, b, c, d] = [rng.int(6, 40), rng.int(6, 40), rng.int(6, 40), rng.int(6, 40)];
    const T = a + b + c + d;
    const en = grid(
      "",
      ["Passed", "Failed"],
      [
        ["Morning", a, b],
        ["Evening", c, d],
      ],
    );
    const zh = grid(
      "",
      ["通过", "未通过"],
      [
        ["上午", a, b],
        ["晚上", c, d],
      ],
    );
    if (!hard)
      return ask(
        rng,
        `The table shows the results of a road test. If a driver who took it in the morning is chosen at random, what is the probability that the driver passed? ${en}`,
        `下表是路考结果。随机选一名上午参加的司机，这名司机通过的概率是多少？${zh}`,
        Q.of(a, a + b),
        [Q.of(a, T), Q.of(a, a + c), Q.of(a + b, T)],
        worked(
          [
            step(
              "Limit to the condition",
              "限定在条件内",
              `The driver took it in the morning, so only that row counts: $${a} + ${b} = ${a + b}$ drivers.`,
              `已知司机上午参加，所以只看那一行：$${a} + ${b} = ${a + b}$ 人。`,
            ),
            step(
              "Find the part",
              "找出部分",
              `$${a}$ of them passed: $\\frac{${a}}{${a + b}}$, which is $${Q.of(a, a + b).toLatex()}$.`,
              `其中 $${a}$ 人通过：$\\frac{${a}}{${a + b}}$，即 $${Q.of(a, a + b).toLatex()}$。`,
            ),
          ],
          t(
            `With the $\\frac{${b}}{${a + b}}$ of morning drivers who failed, the row adds to $1$.`,
            `加上上午未通过的 $\\frac{${b}}{${a + b}}$，这一行合计为 $1$。`,
          ),
          [
            t(`This divides by all drivers, not only the morning ones.`, `这里除以了全部司机，而不只是上午的。`),
            t(
              `This divides by everyone who passed; the condition is the morning, not passing.`,
              `这里除以了所有通过的人；条件是上午，不是通过。`,
            ),
            t(`This is the share of all drivers who took it in the morning.`, `这是上午参加者占全部司机的比例。`),
          ],
        ),
      );
    return ask(
      rng,
      `The table shows the results of a road test. If a driver who failed is chosen at random, what is the probability that the driver took it in the evening? ${en}`,
      `下表是路考结果。随机选一名未通过的司机，这名司机是晚上参加的概率是多少？${zh}`,
      Q.of(d, b + d),
      [Q.of(d, c + d), Q.of(d, T), Q.of(c + d, T)],
      worked(
        [
          step(
            "Limit to the condition",
            "限定在条件内",
            `The driver failed, so only that column counts: $${b} + ${d} = ${b + d}$ drivers.`,
            `已知司机未通过，所以只看那一列：$${b} + ${d} = ${b + d}$ 人。`,
          ),
          step(
            "Find the part",
            "找出部分",
            `$${d}$ of them took it in the evening: $\\frac{${d}}{${b + d}}$, which is $${Q.of(d, b + d).toLatex()}$.`,
            `其中 $${d}$ 人是晚上参加的：$\\frac{${d}}{${b + d}}$，即 $${Q.of(d, b + d).toLatex()}$。`,
          ),
        ],
        t(
          `With the $\\frac{${b}}{${b + d}}$ who failed in the morning, the column adds to $1$.`,
          `加上上午未通过的 $\\frac{${b}}{${b + d}}$，这一列合计为 $1$。`,
        ),
        [
          t(`This divides by the evening drivers; the condition is failing.`, `这里除以了晚上参加的人数；条件是未通过。`),
          t(`This divides by all drivers, not only those who failed.`, `这里除以了全部司机，而不只是未通过的。`),
          t(`This is the share of all drivers who took it in the evening.`, `这是晚上参加者占全部司机的比例。`),
        ],
      ),
    );
  },
  "Finding a Conditional Probability": (rng, hard) => {
    if (!hard) {
      const [n, x] = [rng.int(20, 45), rng.int(5, 18)];
      const total = n + rng.int(15, 50);
      return ask(
        rng,
        `Of the $${total}$ members of a club, $${n}$ play chess, and $${x}$ of the chess players also play go. If a chess player is chosen at random, what is the probability that this person also plays go?`,
        `一个俱乐部 $${total}$ 名成员中，$${n}$ 人下国际象棋，其中 $${x}$ 人也下围棋。随机选一名下国际象棋的人，这个人也下围棋的概率是多少？`,
        Q.of(x, n),
        [Q.of(x, total), Q.of(n, total), Q.of(n - x, n)],
        worked(
          [
            step(
              "Limit to the condition",
              "限定在条件内",
              `The person is a chess player, so the whole is the $${n}$ chess players, not all $${total}$ members.`,
              `已知此人下国际象棋，所以整体是 $${n}$ 名下国际象棋的人，不是全部 $${total}$ 人。`,
            ),
            step(
              "Find the part",
              "找出部分",
              `$${x}$ of them play go: $\\frac{${x}}{${n}}$, which is $${Q.of(x, n).toLatex()}$.`,
              `其中 $${x}$ 人下围棋：$\\frac{${x}}{${n}}$，即 $${Q.of(x, n).toLatex()}$。`,
            ),
          ],
          t(
            `The other $${n - x}$ chess players do not play go, and $\\frac{${x}}{${n}} + \\frac{${n - x}}{${n}} = 1$.`,
            `其余 $${n - x}$ 名下国际象棋的人不下围棋，而 $\\frac{${x}}{${n}} + \\frac{${n - x}}{${n}} = 1$。`,
          ),
          [
            t(`This divides by all members, ignoring the condition.`, `这里除以了全部成员，忽略了条件。`),
            t(`This is the share of members who play chess.`, `这是下国际象棋的成员所占比例。`),
            t(`This is the chance that the chess player does not play go.`, `这是下国际象棋的人不下围棋的概率。`),
          ],
        ),
      );
    }
    const [r, b] = [rng.int(3, 12), rng.int(3, 12)];
    return ask(
      rng,
      `A box has $${r}$ red pens and $${b}$ black pens. Two pens are taken one at a time, without replacement. If the first is red, what is the probability that the second is also red?`,
      `盒子里有 $${r}$ 支红笔和 $${b}$ 支黑笔。不放回地依次取两支。若第一支是红笔，第二支也是红笔的概率是多少？`,
      Q.of(r - 1, r + b - 1),
      [Q.of(r, r + b), Q.of(r - 1, r + b), Q.of(b, r + b - 1)],
      worked(
        [
          step(
            "Update the box",
            "更新盒中情况",
            `After one red pen is taken, $${r - 1}$ red and $${b}$ black pens remain, $${r + b - 1}$ in all.`,
            `取走一支红笔后，剩 $${r - 1}$ 支红笔和 $${b}$ 支黑笔，共 $${r + b - 1}$ 支。`,
          ),
          step(
            "Find the probability",
            "求概率",
            `$\\frac{${r - 1}}{${r + b - 1}}$, which is $${Q.of(r - 1, r + b - 1).toLatex()}$.`,
            `$\\frac{${r - 1}}{${r + b - 1}}$，即 $${Q.of(r - 1, r + b - 1).toLatex()}$。`,
          ),
        ],
        t(
          `With black at $\\frac{${b}}{${r + b - 1}}$, the second draw's chances add to $1$.`,
          `第二支为黑笔的概率为 $\\frac{${b}}{${r + b - 1}}$，两者之和为 $1$。`,
        ),
        [
          t(`This is the chance for the first pen; one red pen is already gone.`, `这是第一支的概率；已经取走了一支红笔。`),
          t(`This removes a red pen from the top but not from the total.`, `这里分子减了一支红笔，分母却没减。`),
          t(`This is the chance that the second pen is black.`, `这是第二支为黑笔的概率。`),
        ],
      ),
    );
  },
  "Estimating a Population From a Sample Proportion": (rng, hard) => {
    const [n, k] = [10 * rng.int(4, 20), rng.int(5, 40)];
    const c = 10 * rng.int(2, 30);
    if (!hard)
      return ask(
        rng,
        `In a random sample of $${n}$ light bulbs from a factory's output, $${k}$ are faulty. Based on the sample, about how many of $${n * c}$ bulbs are faulty?`,
        `从工厂产品中随机抽取 $${n}$ 个灯泡，$${k}$ 个有问题。据此估计，$${n * c}$ 个灯泡中约有多少个有问题？`,
        k * c,
        [k, (n - k) * c, k + n * c],
        worked(
          [
            step(
              "Compare the sizes",
              "比较规模",
              `$${n * c} \\div ${n} = ${c}$, so the batch is $${c}$ times the sample.`,
              `$${n * c} \\div ${n} = ${c}$，整批是样本的 $${c}$ 倍。`,
            ),
            step("Scale the count", "按比例放大", `$${c}(${k}) = ${k * c}$ faulty bulbs.`, `$${c}(${k}) = ${k * c}$ 个有问题。`),
          ],
          t(
            `$\\frac{${k}}{${n}} = \\frac{${k * c}}{${n * c}}$, the same share.`,
            `$\\frac{${k}}{${n}} = \\frac{${k * c}}{${n * c}}$，比例相同。`,
          ),
          [
            t(`This is the count in the sample, not in the batch.`, `这是样本中的个数，不是整批的。`),
            t(`This estimates the bulbs that are not faulty.`, `这是估计的正常灯泡数。`),
            t(`This adds the sample count to the batch size.`, `这里把样本中的个数加到了整批数量上。`),
          ],
        ),
      );
    const [m, f] = [rng.int(3, 15), rng.int(3, 12)];
    const tagged = m * f * 5;
    const caught = m * rng.int(4, 12);
    const N = (tagged * caught) / m;
    return ask(
      rng,
      `Biologists tag $${tagged}$ fish in a lake and release them. Later they catch $${caught}$ fish and find $${m}$ tagged. About how many fish are in the lake?`,
      `生物学家给湖中 $${tagged}$ 条鱼做标记后放回。之后捕到 $${caught}$ 条，其中 $${m}$ 条有标记。湖中约有多少条鱼？`,
      N,
      [tagged + caught, tagged * m, tagged + caught - m],
      worked(
        [
          step(
            "Set up the proportion",
            "列比例",
            `The tagged share of the catch estimates the tagged share of the lake: $\\frac{${m}}{${caught}} = \\frac{${tagged}}{N}$.`,
            `捕获中有标记的比例可估计湖中的比例：$\\frac{${m}}{${caught}} = \\frac{${tagged}}{N}$。`,
          ),
          step("Solve", "求解", `$N = \\frac{${tagged}(${caught})}{${m}} = ${N}$.`, `$N = \\frac{${tagged}(${caught})}{${m}} = ${N}$。`),
        ],
        t(
          `$\\frac{${tagged}}{${N}}$ and $\\frac{${m}}{${caught}}$ are both $${Q.of(m, caught).toLatex()}$.`,
          `$\\frac{${tagged}}{${N}}$ 与 $\\frac{${m}}{${caught}}$ 都等于 $${Q.of(m, caught).toLatex()}$。`,
        ),
        [
          t(`This adds the two counts, which uses no proportion at all.`, `这里把两个数相加，根本没有用比例。`),
          t(`This multiplies by the tagged fish caught instead of dividing by it.`, `这里乘以了捕到的有标记鱼数，而应除以它。`),
          t(`This counts each fish seen, but most of the lake was never caught.`, `这只算了见过的鱼，湖中大部分鱼没有被捕到。`),
        ],
      ),
    );
  },
  "Judging Evidence From a Sample": (rng, hard) => {
    const n = 10 * rng.int(6, 40);
    const p = 5 * rng.int(4, 17);
    if (!hard)
      return words(
        rng,
        t(
          `A school chooses $${n}$ of its students at random, and $${p}\\%$ of them say they favor a later start time. Which conclusion is best supported?`,
          `一所学校随机选取 $${n}$ 名学生，其中 $${p}\\%$ 表示赞成晚些上课。哪个结论最有依据？`,
        ),
        t(`About $${p}\\%$ of the school's students favor a later start.`, `该校约 $${p}\\%$ 的学生赞成晚些上课。`),
        [
          t(`Exactly $${p}\\%$ of the school's students favor a later start.`, `该校恰好 $${p}\\%$ 的学生赞成晚些上课。`),
          t(`About $${p}\\%$ of students in the country favor a later start.`, `全国约 $${p}\\%$ 的学生赞成晚些上课。`),
          t(`A later start would improve the students' grades.`, `晚些上课会提高学生的成绩。`),
        ],
        worked(
          [
            step(
              "Name the population",
              "认出总体",
              `The sample was drawn at random from this school's students, so it speaks for that school.`,
              `样本是从本校学生中随机抽取的，所以它代表本校。`,
            ),
            step(
              "Allow for chance",
              "考虑偶然性",
              `A different random sample would give a slightly different percent, so the school's figure is about $${p}\\%$, not exactly.`,
              `换一个随机样本，百分比会略有不同，所以全校的比例约为 $${p}\\%$，而不是恰好。`,
            ),
          ],
          t(
            `The conclusion stays inside the school, says "about", and makes no claim of cause.`,
            `这个结论只限于本校，用了"约"，也没有声称因果。`,
          ),
          [
            t(`A sample estimate carries some error, so "exactly" goes too far.`, `样本估计有误差，"恰好"说过头了。`),
            t(`The sample came from one school, not from the whole country.`, `样本来自一所学校，不是全国。`),
            t(
              `The survey asked about preference; it measured nothing about grades or cause.`,
              `调查问的是意愿，没有测量成绩，也不能说明因果。`,
            ),
          ],
        ),
      );
    const place = rng.pick([
      [`at a public library`, `在公共图书馆`, `how often people read`, `人们多久读一次书`],
      [`at a gym`, `在健身房`, `how often people exercise`, `人们多久锻炼一次`],
      [`at a train station`, `在火车站`, `how often people take trains`, `人们多久坐一次火车`],
      [`at a coffee shop`, `在咖啡店`, `how much coffee people drink`, `人们喝多少咖啡`],
    ] as const);
    const [where, whereZh, what, whatZh] = place;
    return words(
      rng,
      t(
        `A reporter asks $${n}$ people ${where} about ${what}, to describe the whole town. Why might the results be unreliable?`,
        `一名记者${whereZh}询问 $${n}$ 人关于${whatZh}的情况，以描述全镇。结果为什么可能不可靠？`,
      ),
      t(`People at that place are not representative of the town.`, `那里的人不能代表全镇。`),
      [
        t(`The sample is too large to be useful.`, `样本太大，没有用处。`),
        t(`The question is about a habit, which cannot be measured.`, `问题涉及习惯，而习惯无法测量。`),
        t(`Every survey of a town gives unreliable results.`, `对城镇的任何调查结果都不可靠。`),
      ],
      worked(
        [
          step(
            "Look at how people were chosen",
            "看样本如何选取",
            `Everyone asked was found ${where}, not chosen at random from the town.`,
            `被询问的人都是${whereZh}遇到的，不是从全镇随机选取的。`,
          ),
          step(
            "Ask whether that matters",
            "看这是否有影响",
            `The place is tied to the very habit asked about, so these people likely differ from the town on it. The sample is biased, however large.`,
            `这个地点恰恰与所问的习惯有关，这些人很可能在这方面与全镇不同。无论样本多大，都有偏差。`,
          ),
        ],
        t(`A random sample of the town's residents would remove this problem.`, `从全镇居民中随机抽样就能消除这个问题。`),
        [
          t(`A larger sample is never a problem in itself; the trouble is who was asked.`, `样本大本身不是问题；问题在于问了谁。`),
          t(`How often people do something can be counted, so it can be measured.`, `人们做某事的频率可以计数，所以可以测量。`),
          t(`A well-chosen random sample gives reliable estimates of a town.`, `选取得当的随机样本能给出对全镇的可靠估计。`),
        ],
      ),
    );
  },
  "Identifying a Model Type": (rng, hard) => {
    const [linear, exponential, quadratic, none]: readonly Text[] = [
      t(`Linear`, `线性`),
      t(`Exponential`, `指数`),
      t(`Quadratic`, `二次`),
      t(`Constant`, `常数`),
    ];
    const kinds = [linear, exponential, quadratic, none];
    const others = (x: Text): Text[] => kinds.filter((o): o is Text => o !== x && o !== undefined);
    if (!hard) {
      const [a, b] = [rng.int(1, 9), rng.int(2, 5)];
      const kind = rng.int(0, 2);
      const xs = [0, 1, 2, 3, 4];
      const ys = xs.map((v) => (kind === 0 ? a + (b + 1) * v : kind === 1 ? a * b ** v : a + b * v * v));
      const correct = (kind === 0 ? linear : kind === 1 ? exponential : quadratic) as Text;
      const diffs = ys.slice(1).map((v, i) => v - (ys[i] ?? 0));
      const pattern =
        kind === 0
          ? t(
              `The $y$-values rise by the same amount, $${b + 1}$, each step, so the model is linear.`,
              `$y$ 值每步增加相同的量 $${b + 1}$，所以是线性模型。`,
            )
          : kind === 1
            ? t(
                `Each $y$-value is $${b}$ times the one before, so the model is exponential.`,
                `每个 $y$ 值是前一个的 $${b}$ 倍，所以是指数模型。`,
              )
            : t(
                `The differences of the $y$-values rise by the same amount, $${2 * b}$, so the model is quadratic.`,
                `$y$ 值之差每步增加相同的量 $${2 * b}$，所以是二次模型。`,
              );
      const reasons = [
        t(`The differences are $${list(diffs)}$, which are not all equal.`, `差为 $${list(diffs)}$，并不都相等。`),
        t(`The ratios of neighboring $y$-values are not all the same.`, `相邻 $y$ 值之比并不都相同。`),
        t(`The differences of the differences are not all the same.`, `差的差并不都相同。`),
        t(`The $y$-values change, so the function is not constant.`, `$y$ 值在变化，所以不是常数函数。`),
      ];
      return words(
        rng,
        t(`Which type of function best fits the table? ${table("x", "y", xs, ys)}`, `哪种函数最符合下表？${table("x", "y", xs, ys)}`),
        correct,
        others(correct),
        worked(
          [
            step(
              "Find the differences",
              "求差",
              `As $x$ goes up by $1$, $y$ changes by $${list(diffs)}$.`,
              `$x$ 每增加 $1$，$y$ 变化 $${list(diffs)}$。`,
            ),
            step("Read the pattern", "读出规律", pattern.en, pattern["zh-CN"]),
          ],
          t(
            `The table starts at $y = ${ys[0]}$ when $x = 0$ and follows that pattern at every step.`,
            `表从 $x = 0$ 时 $y = ${ys[0]}$ 开始，每一步都符合这个规律。`,
          ),
          reasons.filter((_, i) => kinds[i] !== correct),
        ),
      );
    }
    const [v, r, d] = [100 * rng.int(2, 50), 5 * rng.int(1, 8), 10 * rng.int(1, 9)];
    const decay = rng.int(0, 1) === 1;
    const correct = (decay ? exponential : linear) as Text;
    const reasons = decay
      ? [
          t(
            `The loss is a percent of a shrinking value, so the yearly drop in dollars gets smaller; it is not a fixed amount.`,
            `损失是不断变小的价值的百分比，每年减少的美元数越来越少，不是固定的量。`,
          ),
          t(``, ``),
          t(`Nothing here goes down and then up; the value only falls.`, `这里没有先降后升；价值只是下降。`),
          t(`The value changes every year, so it is not constant.`, `价值每年都在变，所以不是常数。`),
        ]
      : [
          t(``, ``),
          t(`The same dollar amount is added each month; it is not multiplied by a factor.`, `每月加相同的金额，而不是乘以一个因子。`),
          t(`The rate of change stays the same, so the graph does not curve.`, `变化率不变，图像不会弯曲。`),
          t(`The amount grows every month, so it is not constant.`, `金额每月都在增加，所以不是常数。`),
        ];
    return words(
      rng,
      decay
        ? t(
            `A car worth $\\$${v * 10}$ loses $${r}\\%$ of its value each year. Which type of function best models its value over time?`,
            `一辆价值 $\\$${v * 10}$ 的汽车每年贬值 $${r}\\%$。哪种函数最适合描述它的价值随时间的变化？`,
          )
        : t(
            `A savings jar holds $\\$${v}$, and $\\$${d}$ is added each month. Which type of function best models the amount over time?`,
            `一个储蓄罐里有 $\\$${v}$，每月存入 $\\$${d}$。哪种函数最适合描述金额随时间的变化？`,
          ),
      correct,
      others(correct),
      worked(
        decay
          ? [
              step(
                "Find the yearly change",
                "找出每年的变化",
                `Losing $${r}\\%$ leaves $${100 - r}\\%$, so each year the value is multiplied by $${(100 - r) / 100}$.`,
                `贬值 $${r}\\%$ 后剩 $${100 - r}\\%$，所以每年价值乘以 $${(100 - r) / 100}$。`,
              ),
              step(
                "Name the model",
                "说出模型",
                `Multiplying by the same factor each step is exponential: $V = ${v * 10}(${(100 - r) / 100})^t$.`,
                `每步乘以相同的因子是指数模型：$V = ${v * 10}(${(100 - r) / 100})^t$。`,
              ),
            ]
          : [
              step("Find the monthly change", "找出每月的变化", `Each month adds the same $\\$${d}$.`, `每月都增加相同的 $\\$${d}$。`),
              step(
                "Name the model",
                "说出模型",
                `A constant rate of change is linear: $A = ${v} + ${d}m$.`,
                `变化率恒定是线性模型：$A = ${v} + ${d}m$。`,
              ),
            ],
        decay
          ? t(
              `The first year loses $\\$${(v * 10 * r) / 100}$, and the next year loses less, since the value is smaller.`,
              `第一年损失 $\\$${(v * 10 * r) / 100}$，第二年损失更少，因为价值变小了。`,
            )
          : t(
              `After $1$ month the jar holds $\\$${v + d}$, after $2$ months $\\$${v + 2 * d}$: equal steps of $\\$${d}$.`,
              `$1$ 个月后有 $\\$${v + d}$，$2$ 个月后有 $\\$${v + 2 * d}$：每步都增加 $\\$${d}$。`,
            ),
        reasons.filter((_, i) => kinds[i] !== correct),
      ),
    );
  },
  "Fitting a Linear Model to Data": (rng, hard) => {
    const [m, b] = [rng.int(2, 6), 10 * rng.int(1, 2)];
    const xs = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    const points = xs.map((x): [number, number] => [x, m * x + b + rng.int(-3, 3)]);
    const figure = dotsFigure(
      points,
      { x: [0, 10], y: [0, 80], dx: 1, dy: 10 },
      t(
        `A scatterplot of data on a grid, with a line of best fit that rises to the right.`,
        `网格上的散点图，有一条向右上升的最佳拟合线。`,
      ),
      [
        [0, b],
        [10, b + 10 * m],
      ],
    );
    if (!hard)
      return ask(
        rng,
        `Which equation best describes the line of best fit shown?`,
        `哪个等式最能描述图中的最佳拟合线？`,
        `y = ${lin(m, b)}`,
        [`y = ${lin(-m, b + 10 * m)}`, `y = ${lin(10 + m, m)}`, `y = ${lin(m + 7, 0)}`],
        worked(
          [
            step("Read the intercept", "读出截距", `The line crosses the $y$-axis at $${b}$.`, `直线与 $y$ 轴交于 $${b}$。`),
            step(
              "Find the slope",
              "求斜率",
              `It reaches $${b + 10 * m}$ at $x = 10$, a rise of $${10 * m}$ over a run of $10$: slope $${10 * m} \\div 10 = ${m}$.`,
              `它在 $x = 10$ 时到达 $${b + 10 * m}$，竖直变化 $${10 * m}$，水平变化 $10$：斜率 $${10 * m} \\div 10 = ${m}$。`,
            ),
          ],
          t(
            `$${m}(10) + ${b} = ${b + 10 * m}$, where the line ends on the grid.`,
            `$${m}(10) + ${b} = ${b + 10 * m}$，正是直线在网格右端的位置。`,
          ),
          [
            t(`This line falls to the right, but the line shown rises.`, `这条直线向右下降，但图中的直线上升。`),
            t(`This slope is far too steep, and the intercept is not $${b}$.`, `这个斜率太陡，截距也不是 $${b}$。`),
            t(`This line passes through the origin, but the line shown starts at $${b}$.`, `这条直线过原点，但图中的直线从 $${b}$ 开始。`),
          ],
        ),
        figure,
      );
    const x = rng.int(11, 30);
    return ask(
      rng,
      `Based on the line of best fit shown, which is the best prediction of $y$ when $x = ${x}$?`,
      `根据图中的最佳拟合线，$x = ${x}$ 时 $y$ 的最佳预测是多少？`,
      m * x + b,
      [m * x, (m + 1) * x + b, x + b],
      worked(
        [
          step(
            "Write the line",
            "写出直线",
            `It crosses the $y$-axis at $${b}$ and rises $${10 * m}$ over $10$ units, so $y = ${m}x + ${b}$.`,
            `它与 $y$ 轴交于 $${b}$，每 $10$ 个单位上升 $${10 * m}$，所以 $y = ${m}x + ${b}$。`,
          ),
          step("Substitute", "代入", `$${m}(${x}) + ${b} = ${m * x + b}$.`, `$${m}(${x}) + ${b} = ${m * x + b}$。`),
        ],
        t(
          `From $x = 10$, where the line is at $${b + 10 * m}$, another $${x - 10}$ units add $${m * (x - 10)}$: $${m * x + b}$.`,
          `从 $x = 10$ 时的 $${b + 10 * m}$ 起，再走 $${x - 10}$ 个单位增加 $${m * (x - 10)}$：$${m * x + b}$。`,
        ),
        [
          t(`This leaves out the intercept $${b}$.`, `这里漏掉了截距 $${b}$。`),
          t(`This uses a slope of $${m + 1}$ instead of $${m}$.`, `这里用的斜率是 $${m + 1}$，而不是 $${m}$。`),
          t(`This uses a slope of $1$.`, `这里把斜率当成了 $1$。`),
        ],
      ),
      figure,
    );
  },
  "Using a Linear Model": (rng, hard) => {
    const [m, b, x] = [rng.int(3, 25), rng.int(10, 90), rng.int(2, 20)];
    if (!hard)
      return ask(
        rng,
        `A plumber charges $C = ${m}h + ${b}$ dollars for $h$ hours of work. What is the charge, in dollars, for $${x}$ hours?`,
        `一名水管工工作 $h$ 小时收费 $C = ${m}h + ${b}$ 美元。工作 $${x}$ 小时收费多少美元？`,
        m * x + b,
        [m * x, (m + b) * x, m + b + x],
        worked(
          [
            step("Substitute", "代入", `Put $h = ${x}$: $C = ${m}(${x}) + ${b}$.`, `令 $h = ${x}$：$C = ${m}(${x}) + ${b}$。`),
            step("Evaluate", "计算", `$${m * x} + ${b} = ${m * x + b}$.`, `$${m * x} + ${b} = ${m * x + b}$。`),
          ],
          t(
            `$${x}$ hours at $\\$${m}$ is $\\$${m * x}$, plus the fixed $\\$${b}$.`,
            `$${x}$ 小时每小时 $\\$${m}$ 共 $\\$${m * x}$，再加固定的 $\\$${b}$。`,
          ),
          [
            t(`This leaves out the fixed charge of $${b}$.`, `这里漏掉了固定收费 $${b}$。`),
            t(`This charges the fixed fee every hour; it is paid once.`, `这里每小时都收了固定费用；它只收一次。`),
            t(`This adds the numbers instead of multiplying the rate by the hours.`, `这里把数相加了，而应把每小时收费乘以小时数。`),
          ],
        ),
      );
    return ask(
      rng,
      `A plumber charges $C = ${m}h + ${b}$ dollars for $h$ hours of work. A bill comes to $\\$${m * x + b}$. How many hours did the plumber work?`,
      `一名水管工工作 $h$ 小时收费 $C = ${m}h + ${b}$ 美元。账单是 $\\$${m * x + b}$。水管工工作了多少小时？`,
      x,
      [x + 2, m * x, x + b],
      worked(
        [
          step("Set up the equation", "列方程", `$${m}h + ${b} = ${m * x + b}$.`, `$${m}h + ${b} = ${m * x + b}$。`),
          step(
            "Solve",
            "求解",
            `$${m}h = ${m * x + b} - ${b} = ${m * x}$, so $h = ${m * x} \\div ${m} = ${x}$.`,
            `$${m}h = ${m * x + b} - ${b} = ${m * x}$，所以 $h = ${m * x} \\div ${m} = ${x}$。`,
          ),
        ],
        t(`$${m}(${x}) + ${b} = ${m * x + b}$, the bill.`, `$${m}(${x}) + ${b} = ${m * x + b}$，正是账单金额。`),
        [
          t(`With this many hours the bill would be $${m * (x + 2) + b}$.`, `工作这么多小时，账单会是 $${m * (x + 2) + b}$。`),
          t(
            `This is the hourly part of the bill in dollars, before dividing by $${m}$.`,
            `这是账单中按小时计的美元数，还没有除以 $${m}$。`,
          ),
          t(`This adds the fixed fee back instead of removing it.`, `这里把固定费用加了回去，而应去掉。`),
        ],
      ),
    );
  },
  "Partitioning a Total in a Given Ratio": (rng, hard) => {
    const [a, b, c, k] = [rng.int(1, 6), rng.pick([7, 11, 13]), rng.int(2, 6), rng.int(3, 25)];
    if (!hard)
      return ask(
        rng,
        `Two partners split a profit of $\\$${(a + b) * k * 10}$ in the ratio $${a}:${b}$. How many dollars is the larger share?`,
        `两位合伙人按 $${a}:${b}$ 分配 $\\$${(a + b) * k * 10}$ 的利润。较大的一份是多少美元？`,
        b * k * 10,
        [a * k * 10, (a + b) * k * 5, b * k],
        worked(
          [
            step(
              "Find one part",
              "求一份",
              `There are $${a} + ${b} = ${a + b}$ parts, each $${(a + b) * k * 10} \\div ${a + b} = ${k * 10}$ dollars.`,
              `共 $${a} + ${b} = ${a + b}$ 份，每份 $${(a + b) * k * 10} \\div ${a + b} = ${k * 10}$ 美元。`,
            ),
            step("Take the larger share", "取较大的一份", `$${b}(${k * 10}) = ${b * k * 10}$.`, `$${b}(${k * 10}) = ${b * k * 10}$。`),
          ],
          t(
            `The smaller share is $${a * k * 10}$, and $${a * k * 10} + ${b * k * 10} = ${(a + b) * k * 10}$.`,
            `较小的一份为 $${a * k * 10}$，而 $${a * k * 10} + ${b * k * 10} = ${(a + b) * k * 10}$。`,
          ),
          [
            t(`This is the smaller share.`, `这是较小的一份。`),
            t(`This splits the profit in half, ignoring the ratio.`, `这里把利润平分了，忽略了比例。`),
            t(`This forgets that each part is $${k * 10}$ dollars, not $${k}$.`, `这里忘了每份是 $${k * 10}$ 美元，不是 $${k}$。`),
          ],
        ),
      );
    const T = (a + b + c) * k;
    const lo = Math.min(a, c);
    return ask(
      rng,
      `A wire $${T}$ inches long is cut into three pieces in the ratio $${a}:${b}:${c}$. How many inches longer is the longest piece than the shortest?`,
      `一根 $${T}$ 英寸的金属丝按 $${a}:${b}:${c}$ 剪成三段。最长的一段比最短的一段长多少英寸？`,
      (b - lo) * k,
      [b * k, lo * k, (b - lo) * (k + 1)],
      worked(
        [
          step(
            "Find one part",
            "求一份",
            `$${a} + ${b} + ${c} = ${a + b + c}$ parts, each $${T} \\div ${a + b + c} = ${k}$ inches.`,
            `共 $${a} + ${b} + ${c} = ${a + b + c}$ 份，每份 $${T} \\div ${a + b + c} = ${k}$ 英寸。`,
          ),
          step(
            "Compare the pieces",
            "比较各段",
            `The longest has $${b}$ parts and the shortest $${lo}$, so the difference is $(${b} - ${lo})(${k}) = ${(b - lo) * k}$.`,
            `最长的 $${b}$ 份，最短的 $${lo}$ 份，差为 $(${b} - ${lo})(${k}) = ${(b - lo) * k}$。`,
          ),
        ],
        t(
          `The pieces are $${a * k}$, $${b * k}$ and $${c * k}$ inches, adding to $${T}$, and $${b * k} - ${lo * k} = ${(b - lo) * k}$.`,
          `三段为 $${a * k}$、$${b * k}$、$${c * k}$ 英寸，和为 $${T}$，而 $${b * k} - ${lo * k} = ${(b - lo) * k}$。`,
        ),
        [
          t(`This is the longest piece, not the difference.`, `这是最长的一段，不是差。`),
          t(`This is the shortest piece.`, `这是最短的一段。`),
          t(`This uses $${k + 1}$ inches per part instead of $${k}$.`, `这里每份用了 $${k + 1}$ 英寸，而不是 $${k}$。`),
        ],
      ),
    );
  },
  "Composing Chained Ratios": (rng, hard) => {
    const [p, s, q] = [rng.pick([2, 3, 4, 5, 7]), rng.pick([3, 5, 7, 9, 11, 13]), rng.int(2, 15)];
    if (!hard) {
      const [e, f] = p === s ? [p, s + 2] : [p, s];
      return ask(
        rng,
        `The ratio of $a$ to $b$ is $${e}:${q}$, and the ratio of $b$ to $c$ is $${q}:${f}$. What is the ratio of $a$ to $c$?`,
        `$a$ 与 $b$ 之比为 $${e}:${q}$，$b$ 与 $c$ 之比为 $${q}:${f}$。$a$ 与 $c$ 之比是多少？`,
        `${e}:${f}`,
        [`${f}:${e}`, `${e + q}:${f + q}`, `${e * q}:${f + q + 1}`],
        worked(
          [
            step(
              "Line up b",
              "对齐 b",
              `Both ratios give $b$ the same $${q}$ parts, so they can be joined: $a : b : c = ${e} : ${q} : ${f}$.`,
              `两个比中 $b$ 都是 $${q}$ 份，可以连起来：$a : b : c = ${e} : ${q} : ${f}$。`,
            ),
            step("Read a to c", "读出 a 比 c", `$a : c = ${e} : ${f}$.`, `$a : c = ${e} : ${f}$。`),
          ],
          t(
            `Take $b = ${q}$: then $a = ${e}$ and $c = ${f}$, which fit both given ratios.`,
            `取 $b = ${q}$：则 $a = ${e}$，$c = ${f}$，两个比都满足。`,
          ),
          [
            t(`This is the ratio of $c$ to $a$, the wrong order.`, `这是 $c$ 与 $a$ 之比，顺序反了。`),
            t(`This adds $b$'s parts to each term instead of removing $b$.`, `这里给每一项都加上了 $b$ 的份数，而不是消去 $b$。`),
            t(`This mixes multiplying and adding; neither keeps the ratio.`, `这里又乘又加，都不能保持比例。`),
          ],
        ),
      );
    }
    const [r, k] = [rng.int(2, 5), rng.int(2, 6)];
    const [u, v] = [p * r, q * s];
    const c = v * k;
    return ask(
      rng,
      `In a garden, the ratio of roses to tulips is $${p}:${q}$, and the ratio of tulips to lilies is $${r}:${s}$. If there are $${c}$ lilies, how many roses are there?`,
      `一个花园里，玫瑰与郁金香之比为 $${p}:${q}$，郁金香与百合之比为 $${r}:${s}$。若有 $${c}$ 株百合，玫瑰有多少株？`,
      u * k,
      [p * k, u * k + c, c - u],
      worked(
        [
          step(
            "Combine the ratios",
            "合并比例",
            `Multiply the two ratios: roses to lilies is $${p}(${r}) : ${q}(${s}) = ${u} : ${v}$.`,
            `两比相乘：玫瑰与百合之比为 $${p}(${r}) : ${q}(${s}) = ${u} : ${v}$。`,
          ),
          step(
            "Scale to the lilies",
            "按百合数放大",
            `$${c} = ${k}(${v})$, so the roses are $${k}(${u}) = ${u * k}$.`,
            `$${c} = ${k}(${v})$，所以玫瑰为 $${k}(${u}) = ${u * k}$。`,
          ),
        ],
        t(
          `There are $${(c * r) / s}$ tulips: roses to tulips is $${u * k} : ${(c * r) / s}$, which reduces to $${p}:${q}$, and tulips to lilies is $${(c * r) / s} : ${c}$, which reduces to $${r}:${s}$.`,
          `郁金香有 $${(c * r) / s}$ 株：玫瑰比郁金香为 $${u * k} : ${(c * r) / s}$，约分为 $${p}:${q}$；郁金香比百合为 $${(c * r) / s} : ${c}$，约分为 $${r}:${s}$。`,
        ),
        [
          t(`This uses only the first ratio and skips the tulips-to-lilies link.`, `这里只用了第一个比，跳过了郁金香与百合的关系。`),
          t(`This adds the lilies to the roses.`, `这里把百合数加到了玫瑰上。`),
          t(`This subtracts instead of scaling by the ratio.`, `这里做了减法，而没有按比例缩放。`),
        ],
      ),
    );
  },
  "Applying Proportions": (rng, hard) => {
    const [a, u, b] = [rng.int(2, 9), rng.int(2, 15), rng.int(10, 30)];
    if (!hard)
      return ask(
        rng,
        `If $${a}$ notebooks cost $\\$${a * u}$, how many dollars do $${b}$ notebooks cost at the same price each?`,
        `如果 $${a}$ 本笔记本要 $\\$${a * u}$，单价相同时 $${b}$ 本要多少美元？`,
        b * u,
        [a * u + b - a, b * a, (b - a) * u],
        worked(
          [
            step(
              "Find the unit price",
              "求单价",
              `$${a * u} \\div ${a} = ${u}$ dollars per notebook.`,
              `$${a * u} \\div ${a} = ${u}$ 美元一本。`,
            ),
            step("Scale up", "放大", `$${b}(${u}) = ${b * u}$.`, `$${b}(${u}) = ${b * u}$。`),
          ],
          t(
            `$\\frac{${a * u}}{${a}} = \\frac{${b * u}}{${b}} = ${u}$, the same price each.`,
            `$\\frac{${a * u}}{${a}} = \\frac{${b * u}}{${b}} = ${u}$，单价相同。`,
          ),
          [
            t(`This adds one dollar per extra notebook; each costs $${u}$ dollars.`, `这里每多一本只加了 $1$ 美元；每本是 $${u}$ 美元。`),
            t(`This multiplies the two counts of notebooks.`, `这里把两个本数相乘了。`),
            t(`This is the cost of only the $${b - a}$ extra notebooks.`, `这只是多出的 $${b - a}$ 本的价钱。`),
          ],
        ),
      );
    const [w, m, d] = [a * 2, a * rng.int(3, 6), u * rng.int(2, 4)];
    return ask(
      rng,
      `It takes $${w}$ painters $${d}$ days to paint a building. If all painters work at the same rate, how many days would $${m}$ painters take?`,
      `$${w}$ 名油漆工用 $${d}$ 天刷完一栋楼。若工作效率相同，$${m}$ 名油漆工要多少天？`,
      Q.of(w * d, m),
      [Q.of(m * d, w), d, Q.of(d + w, m)],
      worked(
        [
          step("Find the total work", "求总工作量", `$${w}(${d}) = ${w * d}$ painter-days.`, `$${w}(${d}) = ${w * d}$ 人天。`),
          step(
            "Share it among the new crew",
            "分给新的人数",
            `$${w * d} \\div ${m} = ${Q.of(w * d, m).toLatex()}$ days. More painters take fewer days.`,
            `$${w * d} \\div ${m} = ${Q.of(w * d, m).toLatex()}$ 天。人越多，天数越少。`,
          ),
        ],
        t(
          `$${m} \\cdot ${Q.of(w * d, m).toLatex()} = ${w * d}$ painter-days, the same job.`,
          `$${m} \\cdot ${Q.of(w * d, m).toLatex()} = ${w * d}$ 人天，工作量相同。`,
        ),
        [
          t(`This scales directly, so more painters would take longer.`, `这里按正比计算，人越多反而越久。`),
          t(`The number of days changes when the crew changes.`, `人数变了，天数也会变。`),
          t(`This adds the days and painters instead of multiplying them.`, `这里把天数与人数相加了，而应相乘。`),
        ],
      ),
    );
  },
  "Finding a Unit Rate": (rng, hard) => {
    const [n, r, m] = [rng.int(3, 24), rng.int(2, 30), rng.int(3, 24)];
    if (!hard)
      return ask(
        rng,
        `A printer prints $${n * r}$ pages in $${n}$ minutes. How many pages per minute is that?`,
        `一台打印机 $${n}$ 分钟打印 $${n * r}$ 页。每分钟打印多少页？`,
        r,
        [n * r - n, n, r + n],
        worked(
          [
            step(
              "Set up the rate",
              "列出速率",
              `Pages per minute is pages divided by minutes: $\\frac{${n * r}}{${n}}$.`,
              `每分钟页数等于页数除以分钟数：$\\frac{${n * r}}{${n}}$。`,
            ),
            step("Divide", "相除", `$${n * r} \\div ${n} = ${r}$.`, `$${n * r} \\div ${n} = ${r}$。`),
          ],
          t(`$${r}$ pages a minute for $${n}$ minutes is $${n * r}$ pages.`, `每分钟 $${r}$ 页，$${n}$ 分钟共 $${n * r}$ 页。`),
          [
            t(`This subtracts the minutes from the pages.`, `这里用页数减去了分钟数。`),
            t(`This is the number of minutes.`, `这是分钟数。`),
            t(`This adds the minutes to the rate.`, `这里把分钟数加到了速率上。`),
          ],
        ),
      );
    const s = r + rng.int(1, 9);
    return ask(
      rng,
      `Printer A prints $${n * r}$ pages in $${n}$ minutes, and Printer B prints $${m * s}$ pages in $${m}$ minutes. How many more pages per minute does Printer B print?`,
      `打印机 A $${n}$ 分钟打印 $${n * r}$ 页，打印机 B $${m}$ 分钟打印 $${m * s}$ 页。打印机 B 每分钟多打印多少页？`,
      s - r,
      [m * s - n * r, s, r],
      worked(
        [
          step(
            "Find each rate",
            "求各自的速率",
            `A: $${n * r} \\div ${n} = ${r}$. B: $${m * s} \\div ${m} = ${s}$.`,
            `A：$${n * r} \\div ${n} = ${r}$。B：$${m * s} \\div ${m} = ${s}$。`,
          ),
          step("Subtract", "相减", `$${s} - ${r} = ${s - r}$ pages per minute.`, `$${s} - ${r} = ${s - r}$ 页每分钟。`),
        ],
        t(`$${r} + ${s - r} = ${s}$, Printer B's rate.`, `$${r} + ${s - r} = ${s}$，正是打印机 B 的速率。`),
        [
          t(`This compares total pages, which were printed over different times.`, `这里比较的是总页数，而两者用时不同。`),
          t(`This is Printer B's rate, not the difference.`, `这是打印机 B 的速率，不是差。`),
          t(`This is Printer A's rate.`, `这是打印机 A 的速率。`),
        ],
      ),
    );
  },
  "Finding Distance at Constant Speed": (rng, hard) => {
    if (!hard) {
      const [s, h] = [2 * rng.int(10, 40), rng.int(1, 6)];
      return ask(
        rng,
        `A train travels at a constant $${s}$ miles per hour for $${h}$ hours and $30$ minutes. How many miles does it travel?`,
        `一列火车以 $${s}$ 英里/小时的恒定速度行驶 $${h}$ 小时 $30$ 分钟。它行驶了多少英里？`,
        s * h + s / 2,
        [s * h, s * (h + 1), s * h + 30],
        worked(
          [
            step(
              "Convert the time",
              "换算时间",
              `$30$ minutes is half an hour, so the time is $${h}.5$ hours.`,
              `$30$ 分钟是半小时，所以时间为 $${h}.5$ 小时。`,
            ),
            step(
              "Multiply speed by time",
              "速度乘时间",
              `$${s}(${h}.5) = ${s * h + s / 2}$ miles.`,
              `$${s}(${h}.5) = ${s * h + s / 2}$ 英里。`,
            ),
          ],
          t(
            `$${h}$ hours give $${s * h}$ miles and the half hour $${s / 2}$ more: $${s * h + s / 2}$.`,
            `$${h}$ 小时行驶 $${s * h}$ 英里，半小时再行驶 $${s / 2}$ 英里：共 $${s * h + s / 2}$。`,
          ),
          [
            t(`This leaves out the $30$ minutes.`, `这里漏掉了 $30$ 分钟。`),
            t(`This counts the $30$ minutes as a full hour.`, `这里把 $30$ 分钟算成了一整小时。`),
            t(
              `This adds $30$ miles for $30$ minutes; at $${s}$ miles per hour, half an hour is $${s / 2}$ miles.`,
              `这里 $30$ 分钟加了 $30$ 英里；速度 $${s}$ 英里/小时，半小时是 $${s / 2}$ 英里。`,
            ),
          ],
        ),
      );
    }
    const [s1, s2, avg] = rng.pick([
      [30, 60, 40],
      [40, 60, 48],
      [20, 30, 24],
      [30, 45, 36],
      [45, 90, 60],
      [60, 90, 72],
      [36, 45, 40],
      [40, 120, 60],
    ] as const);
    const lcm = (s1 * s2) / gcd(s1, s2);
    const d = lcm * rng.int(1, 5);
    return ask(
      rng,
      `A driver goes $${d}$ miles at $${s1}$ miles per hour and returns the same way at $${s2}$ miles per hour. What is the average speed for the whole trip, in miles per hour?`,
      `一名司机以 $${s1}$ 英里/小时行驶 $${d}$ 英里，再沿原路以 $${s2}$ 英里/小时返回。全程平均速度是多少英里/小时？`,
      avg,
      [Q.of(s1 + s2, 2), s1, s2],
      worked(
        [
          step(
            "Find each time",
            "求各段时间",
            `Going: $${d} \\div ${s1} = ${d / s1}$ hours. Returning: $${d} \\div ${s2} = ${d / s2}$ hours.`,
            `去程：$${d} \\div ${s1} = ${d / s1}$ 小时。返程：$${d} \\div ${s2} = ${d / s2}$ 小时。`,
          ),
          step(
            "Divide total distance by total time",
            "总路程除以总时间",
            `$${2 * d} \\div ${d / s1 + d / s2} = ${avg}$.`,
            `$${2 * d} \\div ${d / s1 + d / s2} = ${avg}$。`,
          ),
        ],
        t(
          `$${avg}$ is below the plain mean of the speeds, since more time is spent at the slower $${s1}$.`,
          `$${avg}$ 低于两个速度的简单平均，因为以较慢的 $${s1}$ 行驶的时间更长。`,
        ),
        [
          t(
            `This averages the speeds as if equal times were spent at each; equal distances were.`,
            `这里把两个速度直接平均，好像两段用时相同；其实是路程相同。`,
          ),
          t(`This is only the speed going.`, `这只是去程的速度。`),
          t(`This is only the speed returning.`, `这只是返程的速度。`),
        ],
      ),
    );
  },
  "Finding a Percent of a Number": (rng, hard) => {
    const [p, k] = [5 * rng.int(1, 19), rng.int(2, 40)];
    if (!hard)
      return ask(
        rng,
        `What is $${p}\\%$ of $${20 * k}$?`,
        `$${20 * k}$ 的 $${p}\\%$ 是多少？`,
        (p * k) / 5,
        [20 * k - (p * k) / 5, p + 20 * k, p * k],
        worked(
          [
            step(
              "Write the percent as a fraction",
              "把百分数写成分数",
              `$${p}\\% = \\frac{${p}}{100}$.`,
              `$${p}\\% = \\frac{${p}}{100}$。`,
            ),
            step(
              "Multiply",
              "相乘",
              `$\\frac{${p}}{100}(${20 * k}) = ${(p * k) / 5}$.`,
              `$\\frac{${p}}{100}(${20 * k}) = ${(p * k) / 5}$。`,
            ),
          ],
          t(
            `$1\\%$ of $${20 * k}$ is $${Q.of(k, 5).toLatex()}$, and $${p}$ of those make $${(p * k) / 5}$.`,
            `$${20 * k}$ 的 $1\\%$ 是 $${Q.of(k, 5).toLatex()}$，$${p}$ 个这样的数是 $${(p * k) / 5}$。`,
          ),
          [
            t(`This is the part left over, $${100 - p}\\%$ of the number.`, `这是剩下的部分，即这个数的 $${100 - p}\\%$。`),
            t(`This adds the percent to the number.`, `这里把百分数加到了这个数上。`),
            t(`This divides by $20$ instead of $100$.`, `这里除以了 $20$，而应除以 $100$。`),
          ],
        ),
      );
    const q = 5 * rng.int(1, 19);
    const x = 20 * k;
    return ask(
      rng,
      `If $${p}\\%$ of a number is $${(p * k) / 5}$, what is $${q}\\%$ of the number?`,
      `若一个数的 $${p}\\%$ 是 $${(p * k) / 5}$，这个数的 $${q}\\%$ 是多少？`,
      (q * k) / 5,
      [x, (p * k) / 5 + q - p, (p * k) / 5 + q],
      worked(
        [
          step(
            "Find the number",
            "求这个数",
            `$${(p * k) / 5} \\div ${Q.of(p, 100).toLatex()} = ${x}$.`,
            `$${(p * k) / 5} \\div ${Q.of(p, 100).toLatex()} = ${x}$。`,
          ),
          step(
            "Take the new percent",
            "取新的百分比",
            `$\\frac{${q}}{100}(${x}) = ${(q * k) / 5}$.`,
            `$\\frac{${q}}{100}(${x}) = ${(q * k) / 5}$。`,
          ),
        ],
        t(`$${p}\\%$ of $${x}$ is $${(p * k) / 5}$, as given.`, `$${x}$ 的 $${p}\\%$ 是 $${(p * k) / 5}$，与题设一致。`),
        [
          t(`This is the number itself, not $${q}\\%$ of it.`, `这是这个数本身，不是它的 $${q}\\%$。`),
          t(`This shifts by the difference of the percents as if they were amounts.`, `这里把百分数之差当成数量来加减。`),
          t(`This adds the percent to the value as if it were an amount.`, `这里把百分数当成数量加了上去。`),
        ],
      ),
    );
  },
  "Expressing a Ratio as a Percent": (rng, hard) => {
    if (!hard) {
      const [whole, part] = [100 * rng.pick([1, 2, 4, 5]), rng.int(1, 19)];
      const made = (whole * 5 * part) / 100;
      return ask(
        rng,
        `A player made $${made}$ of $${whole}$ free throws. What percent of the free throws did the player make?`,
        `一名球员 $${whole}$ 次罚球投中 $${made}$ 次。投中率是百分之多少？`,
        5 * part,
        [100 - 5 * part, made, Q.of(whole, made)],
        worked(
          [
            step(
              "Write the fraction",
              "写出分数",
              `Part over whole: $\\frac{${made}}{${whole}}$.`,
              `部分比整体：$\\frac{${made}}{${whole}}$。`,
            ),
            step(
              "Convert to a percent",
              "化成百分数",
              `$\\frac{${made}}{${whole}} \\cdot 100 = ${5 * part}$, so $${5 * part}\\%$.`,
              `$\\frac{${made}}{${whole}} \\cdot 100 = ${5 * part}$，即 $${5 * part}\\%$。`,
            ),
          ],
          t(`$${5 * part}\\%$ of $${whole}$ is $${made}$.`, `$${whole}$ 的 $${5 * part}\\%$ 是 $${made}$。`),
          [
            t(`This is the percent missed.`, `这是没投中的百分比。`),
            t(`This is the number made, not a percent.`, `这是投中的次数，不是百分比。`),
            t(`This divides the whole by the part, upside down.`, `这里用整体除以部分，颠倒了。`),
          ],
        ),
      );
    }
    const k = 4 * rng.int(1, 12);
    const extra = 5 * rng.int(1, 11);
    const big = (k * (100 + extra)) / 5;
    const small = 20 * k;
    return ask(
      rng,
      `Store A sold $${big}$ phones and Store B sold $${small}$ phones. Store A's sales are what percent of Store B's sales?`,
      `商店 A 卖出 $${big}$ 部手机，商店 B 卖出 $${small}$ 部。A 的销量是 B 的百分之多少？`,
      100 + extra,
      [extra, Q.of(small * 100, big), 100 - extra],
      worked(
        [
          step(
            "Pick the whole",
            "确定整体",
            `"Of Store B's sales" makes B the whole: $\\frac{${big}}{${small}}$.`,
            `"是 B 的百分之几" 说明 B 是整体：$\\frac{${big}}{${small}}$。`,
          ),
          step(
            "Convert to a percent",
            "化成百分数",
            `$\\frac{${big}}{${small}} \\cdot 100 = ${100 + extra}$, so $${100 + extra}\\%$.`,
            `$\\frac{${big}}{${small}} \\cdot 100 = ${100 + extra}$，即 $${100 + extra}\\%$。`,
          ),
        ],
        t(
          `It is more than $100\\%$ because A sold more: $${100 + extra}\\%$ of $${small}$ is $${big}$.`,
          `超过 $100\\%$ 是因为 A 卖得更多：$${small}$ 的 $${100 + extra}\\%$ 是 $${big}$。`,
        ),
        [
          t(`This is how much more A sold, as a percent, not A as a percent of B.`, `这是 A 比 B 多出的百分比，不是 A 占 B 的百分比。`),
          t(`This is B as a percent of A, the wrong whole.`, `这是 B 占 A 的百分比，整体用错了。`),
          t(`This would mean A sold less than B.`, `这表示 A 卖得比 B 少。`),
        ],
      ),
    );
  },
  "Finding a Total From a Percent": (rng, hard) => {
    const [p, k] = [5 * rng.int(1, 19), rng.int(2, 40)];
    const total = 20 * k;
    const part = (p * k) / 5;
    if (!hard)
      return ask(
        rng,
        `$${part}$ students, which is $${p}\\%$ of a school's seniors, went on a trip. How many seniors are there?`,
        `$${part}$ 名学生去旅行，占一所学校毕业生的 $${p}\\%$。毕业生有多少人？`,
        total,
        [part + p, total - part, part + total],
        worked(
          [
            step(
              "Write the equation",
              "列方程",
              `$${p}\\%$ of the seniors is $${part}$: $\\frac{${p}}{100}T = ${part}$.`,
              `毕业生的 $${p}\\%$ 是 $${part}$：$\\frac{${p}}{100}T = ${part}$。`,
            ),
            step(
              "Solve",
              "求解",
              `$T = ${part} \\div ${Q.of(p, 100).toLatex()} = ${total}$.`,
              `$T = ${part} \\div ${Q.of(p, 100).toLatex()} = ${total}$。`,
            ),
          ],
          t(`$${p}\\%$ of $${total}$ is $${part}$.`, `$${total}$ 的 $${p}\\%$ 是 $${part}$。`),
          [
            t(`This adds the percent to the count as if it were students.`, `这里把百分数当成人数加了上去。`),
            t(`This is the number of seniors who did not go.`, `这是没去旅行的毕业生人数。`),
            t(`This adds the travelers to the seniors, counting them twice.`, `这里把去旅行的人加到毕业生总数上，重复计算了。`),
          ],
        ),
      );
    const paid = total - part;
    return ask(
      rng,
      `After a $${p}\\%$ discount, a coat costs $\\$${paid}$. What was the original price, in dollars?`,
      `打折 $${p}\\%$ 后，一件外套售价 $\\$${paid}$。原价是多少美元？`,
      total,
      [paid + p, paid + part + 1, 2 * paid],
      worked(
        [
          step(
            "Find the share paid",
            "求所付比例",
            `A $${p}\\%$ discount leaves $${100 - p}\\%$ of the original.`,
            `打折 $${p}\\%$ 后剩原价的 $${100 - p}\\%$。`,
          ),
          step(
            "Solve for the original",
            "求原价",
            `$${Q.of(100 - p, 100).toLatex()}P = ${paid}$, so $P = ${paid} \\div ${Q.of(100 - p, 100).toLatex()} = ${total}$.`,
            `$${Q.of(100 - p, 100).toLatex()}P = ${paid}$，所以 $P = ${paid} \\div ${Q.of(100 - p, 100).toLatex()} = ${total}$。`,
          ),
        ],
        t(
          `$${p}\\%$ off $${total}$ is $${part}$, and $${total} - ${part} = ${paid}$.`,
          `$${total}$ 打折 $${p}\\%$ 少 $${part}$，而 $${total} - ${part} = ${paid}$。`,
        ),
        [
          t(`This adds the percent to the price as if it were dollars.`, `这里把百分数当成美元加到了价格上。`),
          t(
            `This is $1$ more than the original; $${p}\\%$ off it does not give $${paid}$.`,
            `这比原价多 $1$；打折 $${p}\\%$ 后不等于 $${paid}$。`,
          ),
          t(`This doubles the sale price, which fits only a $50\\%$ discount.`, `这里把售价翻倍，只适用于打五折。`),
        ],
      ),
    );
  },
  "Applying a Percent Change": (rng, hard) => {
    const [p, k] = [5 * rng.int(1, 12), 20 * rng.int(1, 40)];
    if (!hard)
      return ask(
        rng,
        `A bill of $\\$${k}$ has a $${p}\\%$ tip added. What is the total, in dollars?`,
        `一张 $\\$${k}$ 的账单加 $${p}\\%$ 小费。总额是多少美元？`,
        k + (k * p) / 100,
        [k + p, (k * p) / 100, k - (k * p) / 100],
        worked(
          [
            step(
              "Find the tip",
              "求小费",
              `$\\frac{${p}}{100}(${k}) = ${(k * p) / 100}$.`,
              `$\\frac{${p}}{100}(${k}) = ${(k * p) / 100}$。`,
            ),
            step(
              "Add it to the bill",
              "加到账单上",
              `$${k} + ${(k * p) / 100} = ${k + (k * p) / 100}$.`,
              `$${k} + ${(k * p) / 100} = ${k + (k * p) / 100}$。`,
            ),
          ],
          t(
            `In one step: $${k}(${(100 + p) / 100}) = ${k + (k * p) / 100}$.`,
            `一步算：$${k}(${(100 + p) / 100}) = ${k + (k * p) / 100}$。`,
          ),
          [
            t(`This adds the percent as dollars.`, `这里把百分数当成美元加了上去。`),
            t(`This is the tip alone.`, `这只是小费。`),
            t(`This subtracts the tip instead of adding it.`, `这里减去了小费，而应加上。`),
          ],
        ),
      );
    const drop = rng.int(0, 1) === 1;
    const after = drop ? k - (k * p) / 100 : k + (k * p) / 100;
    const change = (k * p) / 100;
    const word = drop ? "decrease" : "increase";
    const wordZh = drop ? "减少" : "增加";
    return ask(
      rng,
      `A town's population changes from $${k * 10}$ to $${after * 10}$. What is the percent ${word}?`,
      `一个镇的人口从 $${k * 10}$ 变为 $${after * 10}$。${wordZh}的百分比是多少？`,
      p,
      [Q.of(change * 100, after), change, 100 - p],
      worked(
        [
          step(
            "Find the change",
            "求变化量",
            `The population ${drop ? "fell" : "grew"} by $${change * 10}$.`,
            `人口${drop ? "减少" : "增加"}了 $${change * 10}$。`,
          ),
          step(
            "Compare with the start",
            "与起始值比较",
            `$\\frac{${change * 10}}{${k * 10}} \\cdot 100 = ${p}$, so $${p}\\%$.`,
            `$\\frac{${change * 10}}{${k * 10}} \\cdot 100 = ${p}$，即 $${p}\\%$。`,
          ),
        ],
        t(
          `$${p}\\%$ of $${k * 10}$ is $${change * 10}$, and $${k * 10} ${drop ? "-" : "+"} ${change * 10} = ${after * 10}$.`,
          `$${k * 10}$ 的 $${p}\\%$ 是 $${change * 10}$，而 $${k * 10} ${drop ? "-" : "+"} ${change * 10} = ${after * 10}$。`,
        ),
        [
          t(
            `This divides by the new population; percent change uses the starting value.`,
            `这里除以了新的人口；百分比变化应以起始值为整体。`,
          ),
          t(`This is a tenth of the change in people, not a percent.`, `这是人数变化的十分之一，不是百分比。`),
          t(
            `This subtracts the percent from $100$; the change itself is $${p}\\%$ of the start.`,
            `这里用 $100$ 减去了百分比；变化量本身是起始值的 $${p}\\%$。`,
          ),
        ],
      ),
    );
  },
  "Taking Successive Percents": (rng, hard) => {
    const [p, q, n] = [10 * rng.int(1, 9), 10 * rng.int(1, 9), 100 * rng.int(1, 30)];
    if (!hard)
      return ask(
        rng,
        `What is $${p}\\%$ of $${q}\\%$ of $${n}$?`,
        `$${n}$ 的 $${q}\\%$ 的 $${p}\\%$ 是多少？`,
        (p * q * n) / 10000,
        [((p + q) * n) / 100, (p * n) / 100, (q * n) / 100],
        worked(
          [
            step(
              "Take the inner percent",
              "先算里面的百分比",
              `$${q}\\%$ of $${n}$ is $${(q * n) / 100}$.`,
              `$${n}$ 的 $${q}\\%$ 是 $${(q * n) / 100}$。`,
            ),
            step(
              "Take the outer percent",
              "再算外面的百分比",
              `$${p}\\%$ of $${(q * n) / 100}$ is $${(p * q * n) / 10000}$.`,
              `$${(q * n) / 100}$ 的 $${p}\\%$ 是 $${(p * q * n) / 10000}$。`,
            ),
          ],
          t(
            `In one step: $${n}(${p / 100})(${q / 100}) = ${(p * q * n) / 10000}$.`,
            `一步算：$${n}(${p / 100})(${q / 100}) = ${(p * q * n) / 10000}$。`,
          ),
          [
            t(`This adds the percents; "of" means multiply.`, `这里把百分数相加了；"的"表示相乘。`),
            t(`This takes only $${p}\\%$ of $${n}$.`, `这里只算了 $${n}$ 的 $${p}\\%$。`),
            t(`This takes only $${q}\\%$ of $${n}$.`, `这里只算了 $${n}$ 的 $${q}\\%$。`),
          ],
        ),
      );
    return ask(
      rng,
      `In a town of $${n}$ adults, $${q}\\%$ own a car, and $${p}\\%$ of the car owners drive to work. How many adults own a car but do not drive to work?`,
      `一个镇有 $${n}$ 名成年人，其中 $${q}\\%$ 有车，有车者中 $${p}\\%$ 开车上班。有车但不开车上班的成年人有多少？`,
      ((100 - p) * q * n) / 10000,
      [(p * q * n) / 10000, ((100 - p) * n) / 100, ((100 - q) * n) / 100],
      worked(
        [
          step(
            "Count the car owners",
            "求有车的人数",
            `$${q}\\%$ of $${n}$ is $${(q * n) / 100}$.`,
            `$${n}$ 的 $${q}\\%$ 是 $${(q * n) / 100}$。`,
          ),
          step(
            "Take those who do not drive",
            "取不开车上班的",
            `$${100 - p}\\%$ of $${(q * n) / 100}$ is $${((100 - p) * q * n) / 10000}$.`,
            `$${(q * n) / 100}$ 的 $${100 - p}\\%$ 是 $${((100 - p) * q * n) / 10000}$。`,
          ),
        ],
        t(
          `Drivers $${(p * q * n) / 10000}$ plus non-drivers $${((100 - p) * q * n) / 10000}$ make all $${(q * n) / 100}$ car owners.`,
          `开车上班的 $${(p * q * n) / 10000}$ 人加上不开车的 $${((100 - p) * q * n) / 10000}$ 人，正是全部 $${(q * n) / 100}$ 名有车者。`,
        ),
        [
          t(`This counts the car owners who do drive to work.`, `这是开车上班的有车者。`),
          t(`This takes $${100 - p}\\%$ of all adults, not of the car owners.`, `这里取的是全部成年人的 $${100 - p}\\%$，而不是有车者的。`),
          t(`This counts the adults with no car.`, `这是没有车的成年人。`),
        ],
      ),
    );
  },
  "Applying Successive Percent Changes": (rng, hard) => {
    const [p, q, n] = [10 * rng.int(1, 9), 10 * rng.int(1, 9), 100 * rng.int(1, 20)];
    const after = ((100 + p) * (100 - q) * n) / 10000;
    if (!hard)
      return ask(
        rng,
        `A stock worth $\\$${n}$ rises $${p}\\%$ one month and falls $${q}\\%$ the next. What is its value then, in dollars?`,
        `一只价值 $\\$${n}$ 的股票一个月涨 $${p}\\%$，下个月跌 $${q}\\%$。此时价值多少美元？`,
        after,
        [((100 + p - q) * n) / 100, ((100 + p) * n) / 100, ((100 - q) * n) / 100],
        worked(
          [
            step(
              "Apply the rise",
              "先涨",
              `$${n}(${(100 + p) / 100}) = ${((100 + p) * n) / 100}$.`,
              `$${n}(${(100 + p) / 100}) = ${((100 + p) * n) / 100}$。`,
            ),
            step(
              "Apply the fall to the new value",
              "再对新值下跌",
              `$${((100 + p) * n) / 100}(${(100 - q) / 100}) = ${after}$.`,
              `$${((100 + p) * n) / 100}(${(100 - q) / 100}) = ${after}$。`,
            ),
          ],
          t(
            `The fall of $${q}\\%$ is taken from $${((100 + p) * n) / 100}$, not from $${n}$: $${((100 + p) * n) / 100} - ${((100 + p) * n * q) / 10000} = ${after}$.`,
            `下跌的 $${q}\\%$ 是从 $${((100 + p) * n) / 100}$ 中扣除，不是从 $${n}$：$${((100 + p) * n) / 100} - ${((100 + p) * n * q) / 10000} = ${after}$。`,
          ),
          [
            t(
              `This combines the percents into one change of $${p - q}\\%$; the second applies to the new value.`,
              `这里把两个百分比合成了一次 $${p - q}\\%$ 的变化；第二个百分比作用于新值。`,
            ),
            t(`This applies only the rise.`, `这里只算了上涨。`),
            t(`This applies only the fall.`, `这里只算了下跌。`),
          ],
        ),
      );
    return ask(
      rng,
      `A price is raised $${p}\\%$ and the new price is then cut $${q}\\%$. The final price is what percent of the original price?`,
      `一个价格先涨 $${p}\\%$，新价格再降 $${q}\\%$。最终价格是原价的百分之多少？`,
      ((100 + p) * (100 - q)) / 100,
      [100 + p - q, 100 - q, 100 + p],
      worked(
        [
          step(
            "Write each factor",
            "写出每个因子",
            `A rise of $${p}\\%$ multiplies by $${(100 + p) / 100}$; a cut of $${q}\\%$ by $${(100 - q) / 100}$.`,
            `涨 $${p}\\%$ 乘以 $${(100 + p) / 100}$；降 $${q}\\%$ 乘以 $${(100 - q) / 100}$。`,
          ),
          step(
            "Multiply them",
            "相乘",
            `$(${(100 + p) / 100})(${(100 - q) / 100}) = ${((100 + p) * (100 - q)) / 10000}$, which is $${((100 + p) * (100 - q)) / 100}\\%$.`,
            `$(${(100 + p) / 100})(${(100 - q) / 100}) = ${((100 + p) * (100 - q)) / 10000}$，即 $${((100 + p) * (100 - q)) / 100}\\%$。`,
          ),
        ],
        t(
          `Start with $\\$100$: it becomes $\\$${100 + p}$, then $\\$${((100 + p) * (100 - q)) / 100}$.`,
          `从 $\\$100$ 开始：先变为 $\\$${100 + p}$，再变为 $\\$${((100 + p) * (100 - q)) / 100}$。`,
        ),
        [
          t(`This adds and subtracts the percents; the cut applies to the raised price.`, `这里把百分比直接加减；降价作用于涨后的价格。`),
          t(`This applies only the cut.`, `这里只算了降价。`),
          t(`This applies only the rise.`, `这里只算了涨价。`),
        ],
      ),
    );
  },
  "Computing With Mixed Units": (rng, hard) => {
    const [a, b, c, d] = [rng.int(2, 9), rng.int(1, 11), rng.int(2, 9), rng.int(1, 11)];
    if (!hard)
      return ask(
        rng,
        `Two boards are $${a}$ feet $${b}$ inches and $${c}$ feet $${d}$ inches long. What is their total length, in inches? ($1$ foot $= 12$ inches)`,
        `两块木板长 $${a}$ 英尺 $${b}$ 英寸和 $${c}$ 英尺 $${d}$ 英寸。总长多少英寸？（$1$ 英尺 $= 12$ 英寸）`,
        12 * (a + c) + b + d,
        [12 * (a + c), 10 * (a + c) + b + d, a + b + c + d],
        worked(
          [
            step(
              "Convert each board",
              "换算每块木板",
              `$12(${a}) + ${b} = ${12 * a + b}$ inches and $12(${c}) + ${d} = ${12 * c + d}$ inches.`,
              `$12(${a}) + ${b} = ${12 * a + b}$ 英寸，$12(${c}) + ${d} = ${12 * c + d}$ 英寸。`,
            ),
            step(
              "Add",
              "相加",
              `$${12 * a + b} + ${12 * c + d} = ${12 * (a + c) + b + d}$.`,
              `$${12 * a + b} + ${12 * c + d} = ${12 * (a + c) + b + d}$。`,
            ),
          ],
          t(
            `Together that is $${a + c}$ feet and $${b + d}$ inches, and $12(${a + c}) + ${b + d} = ${12 * (a + c) + b + d}$.`,
            `合计 $${a + c}$ 英尺 $${b + d}$ 英寸，而 $12(${a + c}) + ${b + d} = ${12 * (a + c) + b + d}$。`,
          ),
          [
            t(`This leaves out the extra inches.`, `这里漏掉了多出的英寸。`),
            t(`This uses $10$ inches to a foot instead of $12$.`, `这里把 $1$ 英尺当成了 $10$ 英寸，而不是 $12$。`),
            t(`This adds feet and inches as if they were the same unit.`, `这里把英尺和英寸当成同一单位相加了。`),
          ],
        ),
      );
    const [h, m, n] = [rng.int(1, 5), rng.pick([10, 15, 20, 25, 35, 40, 45, 50]), rng.int(2, 9)];
    return ask(
      rng,
      `A worker's shift lasts $${h}$ hours $${m}$ minutes. What is the total time for $${n}$ shifts, in minutes?`,
      `一名工人每班工作 $${h}$ 小时 $${m}$ 分钟。$${n}$ 班共多少分钟？`,
      n * (60 * h + m),
      [n * (60 * h) + m, n * (100 * h + m), n * (h + m)],
      worked(
        [
          step("Convert one shift", "换算一班", `$60(${h}) + ${m} = ${60 * h + m}$ minutes.`, `$60(${h}) + ${m} = ${60 * h + m}$ 分钟。`),
          step(
            "Multiply by the shifts",
            "乘以班数",
            `$${n}(${60 * h + m}) = ${n * (60 * h + m)}$.`,
            `$${n}(${60 * h + m}) = ${n * (60 * h + m)}$。`,
          ),
        ],
        t(
          `$${n}$ shifts are $${n * h}$ hours and $${n * m}$ minutes, and $60(${n * h}) + ${n * m} = ${n * (60 * h + m)}$.`,
          `$${n}$ 班共 $${n * h}$ 小时 $${n * m}$ 分钟，而 $60(${n * h}) + ${n * m} = ${n * (60 * h + m)}$。`,
        ),
        [
          t(`This adds the $${m}$ minutes only once instead of for each shift.`, `这里 $${m}$ 分钟只加了一次，而应每班都加。`),
          t(`This uses $100$ minutes to an hour instead of $60$.`, `这里把 $1$ 小时当成了 $100$ 分钟，而不是 $60$。`),
          t(`This adds hours and minutes as if they were the same unit.`, `这里把小时和分钟当成同一单位相加了。`),
        ],
      ),
    );
  },
  "Converting a Measurement": (rng, hard) => {
    const [big, one, small, bigZh, smallZh, f] = rng.pick([
      ["feet", "foot", "inches", "英尺", "英寸", 12],
      ["yards", "yard", "feet", "码", "英尺", 3],
      ["minutes", "minute", "seconds", "分钟", "秒", 60],
      ["kilograms", "kilogram", "grams", "千克", "克", 1000],
      ["meters", "meter", "centimeters", "米", "厘米", 100],
      ["gallons", "gallon", "quarts", "加仑", "夸脱", 4],
    ] as const);
    const n = rng.int(3, 90);
    if (!hard)
      return ask(
        rng,
        `There are $${f}$ ${small} in $1$ ${one}. How many ${small} are in $${n}$ ${big}?`,
        `已知 $1$ ${bigZh}为 $${f}$ ${smallZh}，$${n}$ ${bigZh}是多少${smallZh}？`,
        n * f,
        [n + f, n, n * f * f],
        worked(
          [
            step(
              "Choose the operation",
              "选运算",
              `Each ${one} holds $${f}$ ${small}, so going to the smaller unit gives a larger number: multiply.`,
              `每 $1$ ${bigZh}含 $${f}$ ${smallZh}，换成小单位数值变大：相乘。`,
            ),
            step("Multiply", "相乘", `$${n}(${f}) = ${n * f}$ ${small}.`, `$${n}(${f}) = ${n * f}$ ${smallZh}。`),
          ],
          t(`$${n * f} \\div ${f} = ${n}$ ${big}, back where we started.`, `$${n * f} \\div ${f} = ${n}$ ${bigZh}，回到了原来的量。`),
          [
            t(`This adds the conversion factor instead of multiplying by it.`, `这里加上了换算因子，而不是乘以它。`),
            t(`This keeps the number unchanged, as if the units were the same size.`, `这里数值没变，好像两个单位一样大。`),
            t(`This multiplies by the factor twice.`, `这里乘了两次换算因子。`),
          ],
        ),
      );
    return ask(
      rng,
      `There are $${f}$ ${small} in $1$ ${one}. How many ${big} are in $${n * f}$ ${small}?`,
      `已知 $1$ ${bigZh}为 $${f}$ ${smallZh}，$${n * f}$ ${smallZh}是多少${bigZh}？`,
      n,
      [n * f * f, n * f + f, n * f - f],
      worked(
        [
          step(
            "Choose the operation",
            "选运算",
            `It takes $${f}$ ${small} to make one ${one}, so going to the larger unit gives a smaller number: divide.`,
            `$${f}$ ${smallZh}才是 $1$ ${bigZh}，换成大单位数值变小：相除。`,
          ),
          step("Divide", "相除", `$${n * f} \\div ${f} = ${n}$ ${big}.`, `$${n * f} \\div ${f} = ${n}$ ${bigZh}。`),
        ],
        t(`$${n}(${f}) = ${n * f}$ ${small}, as given.`, `$${n}(${f}) = ${n * f}$ ${smallZh}，与题设一致。`),
        [
          t(`This multiplies by the factor instead of dividing.`, `这里乘以了换算因子，而应除以它。`),
          t(`This adds the factor instead of dividing by it.`, `这里加上了换算因子，而应除以它。`),
          t(`This subtracts the factor instead of dividing by it.`, `这里减去了换算因子，而应除以它。`),
        ],
      ),
    );
  },
  "Applying Conversion Factors": (rng, hard) => {
    if (!hard) {
      const [e, d, s] = [rng.int(3, 25), rng.int(4, 90), rng.int(2, 9)];
      const m = e * d * s;
      return ask(
        rng,
        `A traveler changes money at $${e}$ pesos per dollar. A meal costs $${m}$ pesos, and $${s}$ friends share it equally. How many dollars does each friend pay?`,
        `旅行者按每美元 $${e}$ 比索兑换。一顿饭 $${m}$ 比索，$${s}$ 位朋友平摊。每人付多少美元？`,
        d,
        [e * d, m, d * s],
        worked(
          [
            step(
              "Convert to dollars",
              "换成美元",
              `$${m} \\div ${e} = ${d * s}$ dollars for the meal.`,
              `这顿饭 $${m} \\div ${e} = ${d * s}$ 美元。`,
            ),
            step("Split the bill", "平摊", `$${d * s} \\div ${s} = ${d}$ dollars each.`, `每人 $${d * s} \\div ${s} = ${d}$ 美元。`),
          ],
          t(
            `$${s}$ friends at $\\$${d}$ is $\\$${d * s}$, and $${d * s}(${e}) = ${m}$ pesos.`,
            `$${s}$ 人每人 $\\$${d}$ 共 $\\$${d * s}$，而 $${d * s}(${e}) = ${m}$ 比索。`,
          ),
          [
            t(`This is each friend's share in pesos, not dollars.`, `这是每人应付的比索数，不是美元。`),
            t(`This is the whole meal in pesos.`, `这是整顿饭的比索数。`),
            t(`This is the whole meal in dollars, not each friend's share.`, `这是整顿饭的美元数，不是每人的份额。`),
          ],
        ),
      );
    }
    const k = rng.int(1, 30);
    return ask(
      rng,
      `Given that $1$ mile is $5{,}280$ feet, what is a speed of $${15 * k}$ miles per hour in feet per second?`,
      `已知 $1$ 英里是 $5{,}280$ 英尺，$${15 * k}$ 英里/小时等于多少英尺/秒？`,
      22 * k,
      [15 * k * 88, 15 * k * 5280, 22 * k + 60],
      worked(
        [
          step(
            "Convert miles to feet",
            "英里换英尺",
            `$${15 * k}(5280) = ${15 * k * 5280}$ feet per hour.`,
            `$${15 * k}(5280) = ${15 * k * 5280}$ 英尺每小时。`,
          ),
          step(
            "Convert hours to seconds",
            "小时换秒",
            `An hour is $60 \\times 60 = 3600$ seconds: $${15 * k * 5280} \\div 3600 = ${22 * k}$.`,
            `$1$ 小时是 $60 \\times 60 = 3600$ 秒：$${15 * k * 5280} \\div 3600 = ${22 * k}$。`,
          ),
        ],
        t(
          `$${22 * k}$ feet per second for $3600$ seconds is $${22 * k * 3600}$ feet, which is $${15 * k}$ miles.`,
          `每秒 $${22 * k}$ 英尺，$3600$ 秒共 $${22 * k * 3600}$ 英尺，即 $${15 * k}$ 英里。`,
        ),
        [
          t(`This is feet per minute; it divides by $60$ only once.`, `这是英尺每分钟；只除了一次 $60$。`),
          t(`This is feet per hour; it never converts the hours.`, `这是英尺每小时；没有换算小时。`),
          t(`This adds $60$ instead of converting the time.`, `这里加了 $60$，而没有换算时间。`),
        ],
      ),
    );
  },
  "Finding a Mean": (rng, hard) => {
    if (!hard) {
      const [m, d, e] = [rng.int(8, 90), rng.int(1, 7), rng.int(1, 7)];
      const xs = [m - d, m + e, m, m + d, m - e];
      return ask(
        rng,
        `What is the mean of $${list(xs)}$?`,
        `$${list(xs)}$ 的平均数是多少？`,
        m,
        [m - d, m + d + e, 5 * m],
        worked(
          [
            step("Add the numbers", "求和", `$${xs.join(" + ")} = ${5 * m}$.`, `$${xs.join(" + ")} = ${5 * m}$。`),
            step("Divide by the count", "除以个数", `$${5 * m} \\div 5 = ${m}$.`, `$${5 * m} \\div 5 = ${m}$。`),
          ],
          t(
            `The numbers sit $${d}$ and $${e}$ above and below $${m}$ in pairs, so they balance at $${m}$.`,
            `这些数成对地比 $${m}$ 高或低 $${d}$ 和 $${e}$，所以平衡点是 $${m}$。`,
          ),
          [
            t(`This is the first number, not the mean.`, `这是第一个数，不是平均数。`),
            t(`This adds both gaps to the middle value; they cancel instead.`, `这里把两个差都加到了中间值上；它们其实相互抵消。`),
            t(`This is the sum, before dividing by $5$.`, `这是总和，还没有除以 $5$。`),
          ],
        ),
      );
    }
    const [a, b, c] = [rng.int(1, 5), rng.int(1, 9), rng.int(2, 9)];
    const s = b + c;
    return ask(
      rng,
      `What is the mean of $${lin(a, b)}$, $${lin(2 * a, c)}$ and $${lin(3 * a, 2 * s)}$ in terms of $x$?`,
      `用 $x$ 表示 $${lin(a, b)}$、$${lin(2 * a, c)}$、$${lin(3 * a, 2 * s)}$ 的平均数。`,
      lin(2 * a, s),
      [lin(6 * a, 3 * s), lin(2 * a, 3 * s), lin(3 * a, s)],
      worked(
        [
          step(
            "Add the expressions",
            "把式子相加",
            `The $x$ terms give $${cx(6 * a)}$ and the numbers $${b} + ${c} + ${2 * s} = ${3 * s}$: the sum is $${lin(6 * a, 3 * s)}$.`,
            `$x$ 项合并为 $${cx(6 * a)}$，常数 $${b} + ${c} + ${2 * s} = ${3 * s}$：和为 $${lin(6 * a, 3 * s)}$。`,
          ),
          step(
            "Divide by 3",
            "除以 3",
            `$\\frac{${lin(6 * a, 3 * s)}}{3} = ${lin(2 * a, s)}$.`,
            `$\\frac{${lin(6 * a, 3 * s)}}{3} = ${lin(2 * a, s)}$。`,
          ),
        ],
        t(
          `At $x = 0$ the numbers are $${b}$, $${c}$ and $${2 * s}$, with mean $${s}$, matching $${lin(2 * a, s)}$.`,
          `$x = 0$ 时三个数为 $${b}$、$${c}$、$${2 * s}$，平均数为 $${s}$，与 $${lin(2 * a, s)}$ 一致。`,
        ),
        [
          t(`This is the sum, before dividing by $3$.`, `这是总和，还没有除以 $3$。`),
          t(`This divides only the $x$ term by $3$.`, `这里只把 $x$ 项除以了 $3$。`),
          t(
            `This takes the third expression's $x$ term instead of the mean of the $x$ terms.`,
            `这里取了第三个式子的 $x$ 项，而不是 $x$ 项的平均。`,
          ),
        ],
      ),
    );
  },
  "Finding a Median": (rng, hard) => {
    const start = rng.int(1, 40);
    const steps = [0, 1, 2, 3, 4, 5, 6].map(() => rng.int(1, 6));
    const sorted = steps.map((_, i) => start + steps.slice(0, i + 1).reduce((p, q) => p + q, 0));
    const shuffle = rng.pick([
      [3, 0, 6, 2, 5, 1, 4],
      [5, 2, 0, 6, 1, 4, 3],
      [1, 6, 3, 0, 4, 2, 5],
      [6, 1, 4, 2, 0, 5, 3],
    ] as const);
    const seven = shuffle.map((i) => sorted[i] ?? 0);
    if (!hard) {
      const unsortedMiddle = seven[3] === sorted[3];
      return ask(
        rng,
        `What is the median of $${list(seven)}$?`,
        `$${list(seven)}$ 的中位数是多少？`,
        sorted[3] ?? 0,
        [unsortedMiddle ? (sorted[2] ?? 0) : (seven[3] ?? 0), sorted[6] ?? 0, sorted[0] ?? 0],
        worked(
          [
            step("Put them in order", "按顺序排列", `$${list(sorted)}$.`, `$${list(sorted)}$。`),
            step(
              "Take the middle",
              "取中间",
              `Seven numbers have a middle fourth: $${sorted[3]}$.`,
              `七个数的中间是第四个：$${sorted[3]}$。`,
            ),
          ],
          t(`Three numbers lie below $${sorted[3]}$ and three above.`, `比 $${sorted[3]}$ 小的有三个，大的也有三个。`),
          [
            unsortedMiddle
              ? t(`This is the third number in order, one below the middle.`, `这是排序后的第三个数，比中间少一个位置。`)
              : t(`This is the middle of the list as written, before sorting.`, `这是未排序列表的中间数。`),
            t(`This is the largest number.`, `这是最大的数。`),
            t(`This is the smallest number.`, `这是最小的数。`),
          ],
        ),
      );
    }
    const six = sorted.slice(0, 6);
    const shown = seven.filter((v) => six.includes(v));
    const [p, q] = [six[2] ?? 0, six[3] ?? 0];
    return ask(
      rng,
      `What is the median of $${list(shown)}$?`,
      `$${list(shown)}$ 的中位数是多少？`,
      Q.of(p + q, 2),
      [p, q, Q.of((shown[2] ?? 0) + (shown[3] ?? 0), 2)],
      worked(
        [
          step("Put them in order", "按顺序排列", `$${list(six)}$.`, `$${list(six)}$。`),
          step(
            "Average the middle two",
            "取中间两数的平均",
            `With six numbers the median is the mean of the third and fourth: $\\frac{${p} + ${q}}{2} = ${Q.of(p + q, 2).toLatex()}$.`,
            `六个数的中位数是第三、四个数的平均数：$\\frac{${p} + ${q}}{2} = ${Q.of(p + q, 2).toLatex()}$。`,
          ),
        ],
        t(
          `Three numbers lie below $${Q.of(p + q, 2).toLatex()}$ and three above.`,
          `比 $${Q.of(p + q, 2).toLatex()}$ 小的有三个，大的也有三个。`,
        ),
        [
          t(
            `This is only the third number; with an even count, average the middle two.`,
            `这只是第三个数；个数为偶数时要取中间两数的平均。`,
          ),
          t(
            `This is only the fourth number; with an even count, average the middle two.`,
            `这只是第四个数；个数为偶数时要取中间两数的平均。`,
          ),
          t(`This averages the middle two of the list as written, before sorting.`, `这是未排序列表中间两数的平均。`),
        ],
      ),
    );
  },
  "Finding the Area of a Rectangle": (rng, hard) => {
    const [l, w] = [rng.int(6, 30), rng.int(2, 5)];
    if (!hard)
      return ask(
        rng,
        `The figure shows a rectangular patio with its sides in feet. What is its area, in square feet?`,
        `图中长方形露台的单位为英尺，它的面积是多少平方英尺？`,
        l * w,
        [2 * (l + w), l + w, l * l],
        worked(
          [
            step(
              "Read the sides",
              "读出边长",
              `The patio is $${l}$ feet long and $${w}$ feet wide.`,
              `露台长 $${l}$ 英尺、宽 $${w}$ 英尺。`,
            ),
            step("Multiply", "相乘", `$${l}(${w}) = ${l * w}$ square feet.`, `$${l}(${w}) = ${l * w}$ 平方英尺。`),
          ],
          t(
            `$${w}$ rows of $${l}$ one-foot squares make $${l * w}$.`,
            `$${w}$ 行，每行 $${l}$ 个边长 $1$ 英尺的正方形，共 $${l * w}$ 个。`,
          ),
          [
            t(`This is the perimeter, in feet.`, `这是周长，单位是英尺。`),
            t(`This adds the sides, which is half the perimeter.`, `这里把两边相加了，是周长的一半。`),
            t(`This squares the length, as if the patio were a square.`, `这里把长平方了，好像露台是正方形。`),
          ],
        ),
        rectFigure(l, w, `${l}`, `${w}`),
      );
    const p = 2 * (l + w);
    return ask(
      rng,
      `A rectangle has perimeter $${p}$ and width $${w}$. What is its area?`,
      `一个长方形周长为 $${p}$，宽为 $${w}$。它的面积是多少？`,
      l * w,
      [p * w, (p - w) * w, p],
      worked(
        [
          step(
            "Find the length",
            "求长",
            `Half the perimeter is one length plus one width: $${p} \\div 2 = ${l + w}$, so the length is $${l + w} - ${w} = ${l}$.`,
            `周长的一半是一条长加一条宽：$${p} \\div 2 = ${l + w}$，所以长为 $${l + w} - ${w} = ${l}$。`,
          ),
          step("Find the area", "求面积", `$${l}(${w}) = ${l * w}$.`, `$${l}(${w}) = ${l * w}$。`),
        ],
        t(`$2(${l}) + 2(${w}) = ${p}$, the given perimeter.`, `$2(${l}) + 2(${w}) = ${p}$，正是所给周长。`),
        [
          t(`This multiplies the perimeter by the width; the perimeter is not a side.`, `这里用周长乘宽；周长不是一条边。`),
          t(
            `This takes away one width from the perimeter, but there are two widths and two lengths.`,
            `这里从周长中只减了一条宽，但周长有两条宽和两条长。`,
          ),
          t(`This is the perimeter.`, `这是周长。`),
        ],
      ),
    );
  },
  "Finding the Volume of a Rectangular Prism": (rng, hard) => {
    const [a, b, c, s] = [rng.int(2, 12), rng.int(2, 12), rng.int(2, 12), rng.int(2, 5)];
    if (!hard)
      return ask(
        rng,
        `An aquarium is $${a}$ feet long, $${b}$ feet wide and $${c}$ feet deep. What is its volume, in cubic feet?`,
        `一个鱼缸长 $${a}$ 英尺、宽 $${b}$ 英尺、深 $${c}$ 英尺。它的体积是多少立方英尺？`,
        a * b * c,
        [a + b + c, 2 * (a * b + b * c + a * c), a * b],
        worked(
          [
            step("Find the base area", "求底面积", `$${a}(${b}) = ${a * b}$ square feet.`, `$${a}(${b}) = ${a * b}$ 平方英尺。`),
            step(
              "Multiply by the depth",
              "乘以深度",
              `$${a * b}(${c}) = ${a * b * c}$ cubic feet.`,
              `$${a * b}(${c}) = ${a * b * c}$ 立方英尺。`,
            ),
          ],
          t(
            `$${c}$ layers of $${a * b}$ one-foot cubes make $${a * b * c}$.`,
            `$${c}$ 层，每层 $${a * b}$ 个边长 $1$ 英尺的立方体，共 $${a * b * c}$ 个。`,
          ),
          [
            t(`This adds the dimensions instead of multiplying.`, `这里把三个尺寸相加了，而应相乘。`),
            t(`This is the surface area, in square feet.`, `这是表面积，单位是平方英尺。`),
            t(`This is only the base area; it leaves out the depth.`, `这只是底面积，漏掉了深度。`),
          ],
        ),
      );
    return ask(
      rng,
      `A box is $${s * a}$ by $${s * b}$ by $${s * c}$ inches. How many cubes with $${s}$-inch edges exactly fill the box?`,
      `一个盒子尺寸为 $${s * a}$ 乘 $${s * b}$ 乘 $${s * c}$ 英寸。恰好填满盒子需要多少个棱长 $${s}$ 英寸的立方体？`,
      a * b * c,
      [s * s * s * a * b * c, s * a * b * c, a + b + c],
      worked(
        [
          step(
            "Count cubes along each edge",
            "数每条棱上的立方体",
            `$${s * a} \\div ${s} = ${a}$, $${s * b} \\div ${s} = ${b}$ and $${s * c} \\div ${s} = ${c}$.`,
            `$${s * a} \\div ${s} = ${a}$，$${s * b} \\div ${s} = ${b}$，$${s * c} \\div ${s} = ${c}$。`,
          ),
          step("Multiply", "相乘", `$${a}(${b})(${c}) = ${a * b * c}$ cubes.`, `$${a}(${b})(${c}) = ${a * b * c}$ 个立方体。`),
        ],
        t(
          `Dividing the volumes gives the same: $${s * s * s * a * b * c} \\div ${s ** 3} = ${a * b * c}$.`,
          `用体积相除也一样：$${s * s * s * a * b * c} \\div ${s ** 3} = ${a * b * c}$。`,
        ),
        [
          t(
            `This is the box's volume in cubic inches, not a count of $${s}$-inch cubes.`,
            `这是盒子以立方英寸计的体积，不是 $${s}$ 英寸立方体的个数。`,
          ),
          t(
            `This divides the volume by $${s}^2$; each cube holds $${s}^3 = ${s ** 3}$ cubic inches.`,
            `这里把体积除以了 $${s}^2$；每个立方体体积为 $${s}^3 = ${s ** 3}$ 立方英寸。`,
          ),
          t(`This adds the counts along the edges instead of multiplying.`, `这里把每条棱上的个数相加了，而应相乘。`),
        ],
      ),
    );
  },
};

import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import type { ExamSpec } from "../exam.ts";
import { lowest, sketchFigure, spec, step, worked } from "../exam.ts";
import { ask, askText, opt } from "./act-exam-kit.ts";
import { pieFigure } from "../exam-figures.ts";

// ACT Math Prep, Statistics and Probability: means, tables and graphs, probability, expected value, counting and estimation.

function barFigure(labels: readonly string[], values: readonly number[], top: number, alt: ReturnType<typeof t>) {
  const x0 = 50;
  const y0 = 200;
  const unit = 160 / top;
  const w = 220 / labels.length;
  const ticks = [0, top / 2, top];
  return sketchFigure(
    {
      segs: [
        [x0, y0, 300, y0],
        [x0, y0, x0, 30],
        ...ticks.map((v) => [x0 - 4, y0 - v * unit, x0 + 4, y0 - v * unit] as const),
        ...values.flatMap((v, i) => {
          const a = x0 + 10 + i * w;
          const b = a + w - 16;
          const y = y0 - v * unit;
          return [
            [a, y0, a, y],
            [a, y, b, y],
            [b, y, b, y0],
          ] as const;
        }),
      ],
      labels: [
        ...ticks.map((v) => [x0 - 22, y0 - v * unit + 5, `${v}`] as const),
        ...labels.map((l, i) => [x0 + 10 + i * w + (w - 16) / 2, y0 + 18, l] as const),
        ...values.map((v, i) => [x0 + 10 + i * w + (w - 16) / 2, y0 - v * unit - 6, `${v}`] as const),
      ],
    },
    alt,
  );
}

function tableText(rowA: string, rowB: string, colA: string, colB: string, total: string, a: number, b: number, c: number, d: number) {
  return `\\begin{array}{c|c|c|c} & \\text{${colA}} & \\text{${colB}} & \\text{${total}} \\\\ \\hline \\text{${rowA}} & ${a} & ${b} & ${a + b} \\\\ \\hline \\text{${rowB}} & ${c} & ${d} & ${c + d} \\\\ \\hline \\text{${total}} & ${a + c} & ${b + d} & ${a + b + c + d} \\end{array}`;
}

/** fq writes the fraction n/d, followed by its lowest terms when they differ. */
const fq = (n: number, d: number): string => {
  const raw = `\\frac{${n}}{${d}}`;
  const low = Q.of(n, d).toLatex();
  return raw === low ? raw : `${raw} = ${low}`;
};

/** actExamStatistics are the exam-style questions of the ACT Statistics and Probability unit that have no SAT counterpart. */
export const actExamStatistics: ExamSpec[] = [
  spec("Finding a Weighted Mean", "求加权平均数", ["calculating-means-from-frequency-tables"], (rng, hard) => {
    const [a, b, n, m] = [rng.int(60, 80), rng.int(81, 99), rng.int(2, 8), rng.int(2, 8)];
    const [w1, w2] = [rng.int(1, 4) * 10, rng.int(1, 4) * 10];
    if (!hard) {
      const [T, N] = [n * a + m * b, n + m];
      const same = Q.of(a + b, 2).eq(Q.of(T, N));
      return ask(
        rng,
        `A student scores $${a}$ on each of $${n}$ quizzes and $${b}$ on each of $${m}$ quizzes. What is the mean of all the quiz scores?`,
        `一名学生有 $${n}$ 次测验每次得 $${a}$ 分，$${m}$ 次测验每次得 $${b}$ 分。所有测验的平均分是多少？`,
        Q.of(n * a + m * b, n + m),
        [
          Q.of(a + b, 2).eq(Q.of(n * a + m * b, n + m)) ? Q.of(a + b + 1, 2) : Q.of(a + b, 2),
          Q.of(n * a + m * b, 2),
          n * a + m * b,
          Q.of(m * a + n * b + 1, n + m),
        ],
        worked(
          [
            step(
              "Find the total",
              "求总分",
              `$${n}(${a}) + ${m}(${b}) = ${n * a} + ${m * b} = ${T}$.`,
              `$${n}(${a}) + ${m}(${b}) = ${n * a} + ${m * b} = ${T}$。`,
            ),
            step("Count the quizzes", "数测验次数", `$${n} + ${m} = ${N}$ quizzes.`, `共 $${n} + ${m} = ${N}$ 次测验。`),
            step("Divide", "相除", `The mean is $${fq(T, N)}$.`, `平均分是 $${fq(T, N)}$。`),
          ],
          t(
            `The mean, about $${(T / N).toFixed(1)}$, lies between $${a}$ and $${b}$${n === m ? ", halfway, since the counts are equal" : `, nearer $${n > m ? a : b}$, the score with more quizzes`}.`,
            `平均分约为 $${(T / N).toFixed(1)}$，在 $${a}$ 与 $${b}$ 之间${n === m ? "，因次数相同而正好居中" : `，更接近次数较多的 $${n > m ? a : b}$`}。`,
          ),
          [
            same
              ? t(`This is half a point more than the mean $\\frac{${a + b}}{2}$.`, `这比平均分 $\\frac{${a + b}}{2}$ 多了半分。`)
              : t(
                  `This averages the two scores as if each counted once; there are $${n}$ and $${m}$ quizzes.`,
                  `这里把两个分数当作各算一次来平均；实际有 $${n}$ 次和 $${m}$ 次测验。`,
                ),
            t(`This divides the total by $2$; divide by the number of quizzes, $${N}$.`, `这里把总分除以 $2$；应除以测验次数 $${N}$。`),
            t(`This is the total of the scores; divide it by the $${N}$ quizzes.`, `这是总分；还要除以 $${N}$ 次测验。`),
            t(
              `This gives the scores the wrong counts, $${m}$ quizzes of $${a}$ and $${n}$ of $${b}$.`,
              `这里把次数配错了，当成 $${m}$ 次 $${a}$ 分和 $${n}$ 次 $${b}$ 分。`,
            ),
          ],
        ),
      );
    }
    const [S1, W] = [w1 * a + w2 * b, w1 + w2];
    return ask(
      rng,
      `In a course, tests count for $${w1}$ parts and the final exam for $${w2}$ parts. A student has a test mean of $${a}$ and a final exam score of $${b}$. What is the student's weighted course score?`,
      `某课程测验占 $${w1}$ 份，期末考试占 $${w2}$ 份。一名学生测验平均 $${a}$ 分，期末考试 $${b}$ 分。课程加权成绩是多少？`,
      Q.of(w1 * a + w2 * b, w1 + w2),
      [Q.of(w2 * a + w1 * b + 1, w1 + w2), Q.of(a + b + 1, 2), Q.of(w1 * a + w2 * b, 100), a + b],
      worked(
        [
          step(
            "Weight each score",
            "给每个分数加权",
            `$${w1}(${a}) = ${w1 * a}$ and $${w2}(${b}) = ${w2 * b}$.`,
            `$${w1}(${a}) = ${w1 * a}$，$${w2}(${b}) = ${w2 * b}$。`,
          ),
          step("Add", "相加", `$${w1 * a} + ${w2 * b} = ${S1}$.`, `$${w1 * a} + ${w2 * b} = ${S1}$。`),
          step(
            "Divide by the total weight",
            "除以总权重",
            `$${w1} + ${w2} = ${W}$ parts, so the score is $${fq(S1, W)}$.`,
            `共 $${w1} + ${w2} = ${W}$ 份，所以成绩是 $${fq(S1, W)}$。`,
          ),
        ],
        t(
          `The score, about $${(S1 / W).toFixed(1)}$, lies between $${a}$ and $${b}$${w1 === w2 ? ", halfway, since the weights are equal" : `, nearer $${w1 > w2 ? a : b}$, which has the larger weight`}.`,
          `成绩约为 $${(S1 / W).toFixed(1)}$，在 $${a}$ 与 $${b}$ 之间${w1 === w2 ? "，因权重相同而正好居中" : `，更接近权重较大的 $${w1 > w2 ? a : b}$`}。`,
        ),
        [
          t(
            `This swaps the weights, giving the tests $${w2}$ parts and the final $${w1}$.`,
            `这里把权重弄反了，测验给了 $${w2}$ 份，期末给了 $${w1}$ 份。`,
          ),
          t(
            `This counts the tests and the final equally; the weights are $${w1}$ and $${w2}$.`,
            `这里把测验和期末看得一样重；权重是 $${w1}$ 和 $${w2}$。`,
          ),
          t(`This divides by $100$; the weights add up to $${W}$.`, `这里除以了 $100$；权重之和是 $${W}$。`),
          t(`This adds the two scores without weighting or dividing.`, `这里只把两个分数相加，没有加权也没有相除。`),
        ],
      ),
    );
  }),
  spec("Reading Two-Way Tables", "读双向表", ["two-way-frequency-tables", "joint-frequency-tables"], (rng, hard) => {
    const [a, b, c, d] = [rng.int(8, 40), rng.int(8, 40), rng.int(8, 40), rng.int(8, 40)];
    const table = `$$${tableText("Grade 9", "Grade 10", "Band", "Choir", "Total", a, b, c, d)}$$`;
    const tableZh = `$$${tableText("9 年级", "10 年级", "乐队", "合唱", "合计", a, b, c, d)}$$`;
    if (!hard)
      return ask(
        rng,
        `The table shows students by grade and activity. ${table} How many students in Grade 10 are in Band?`,
        `下表按年级和活动统计学生。${tableZh} 10 年级中有多少学生在乐队？`,
        c,
        [a === c ? a + d : a, c + d, a + c, d === c ? d + 1 : d],
        worked(
          [
            step("Find the row", "找到行", `Go to the Grade 10 row.`, `找到 10 年级这一行。`),
            step(
              "Find the column",
              "找到列",
              `Move across to the Band column; the cell there is $${c}$.`,
              `横向移到乐队这一列，那一格是 $${c}$。`,
            ),
          ],
          t(
            `The Grade 10 row is $${c}$ in Band and $${d}$ in Choir, and $${c} + ${d} = ${c + d}$ matches its total.`,
            `10 年级这一行乐队 $${c}$、合唱 $${d}$，$${c} + ${d} = ${c + d}$ 与该行合计相符。`,
          ),
          [
            a === c
              ? t(
                  `This adds two cells, $${a}$ and $${d}$; the answer is the single Grade 10, Band cell.`,
                  `这里把 $${a}$ 和 $${d}$ 两格相加了；答案只是 10 年级、乐队那一格。`,
                )
              : t(`$${a}$ is the Grade 9 students in Band.`, `$${a}$ 是 9 年级在乐队的人数。`),
            t(`$${c + d}$ is the total for Grade 10, both activities.`, `$${c + d}$ 是 10 年级两项活动的合计。`),
            t(`$${a + c}$ is the total for Band, both grades.`, `$${a + c}$ 是乐队两个年级的合计。`),
            d === c
              ? t(`The Grade 10, Band cell holds $${c}$.`, `10 年级、乐队那一格是 $${c}$。`)
              : t(`$${d}$ is the Grade 10 students in Choir.`, `$${d}$ 是 10 年级在合唱的人数。`),
          ],
        ),
      );
    return ask(
      rng,
      `The table shows students by grade and activity. ${table} What fraction of the students in Choir are in Grade 9?`,
      `下表按年级和活动统计学生。${tableZh} 合唱的学生中，9 年级占多少比例？`,
      Q.of(b, b + d),
      [Q.of(b, a + b), Q.of(b, a + b + c + d), Q.of(d, b + d + 1), Q.of(a, a + c)],
      worked(
        [
          step(
            "Find the whole",
            "确定整体",
            `"Of the students in Choir" makes the Choir total the denominator: $${b} + ${d} = ${b + d}$.`,
            `“合唱的学生中”说明分母是合唱的总数：$${b} + ${d} = ${b + d}$。`,
          ),
          step("Find the part", "确定部分", `Grade 9 students in Choir: $${b}$.`, `9 年级在合唱的人数：$${b}$。`),
          step("Divide", "相除", `$${fq(b, b + d)}$.`, `$${fq(b, b + d)}$。`),
        ],
        t(
          `The Grade 10 share of Choir is $\\frac{${d}}{${b + d}}$, and $\\frac{${b}}{${b + d}} + \\frac{${d}}{${b + d}} = 1$.`,
          `合唱中 10 年级的比例是 $\\frac{${d}}{${b + d}}$，而 $\\frac{${b}}{${b + d}} + \\frac{${d}}{${b + d}} = 1$。`,
        ),
        [
          t(
            `This is the fraction of Grade 9 students who are in Choir; the whole is the Choir total.`,
            `这是 9 年级学生中在合唱的比例；整体应是合唱的总数。`,
          ),
          t(
            `This divides by all $${a + b + c + d}$ students; the whole is the Choir total.`,
            `这里除以了全部 $${a + b + c + d}$ 名学生；整体应是合唱的总数。`,
          ),
          t(
            `This uses the Grade 10 count $${d}$ and a denominator one more than the Choir total.`,
            `这里用了 10 年级的人数 $${d}$，分母也比合唱总数多 $1$。`,
          ),
          t(`This is the fraction of Band students in Grade 9.`, `这是乐队学生中 9 年级的比例。`),
        ],
      ),
    );
  }),
  spec("Reading Bar Graphs", "读条形图", ["bar-graphs"], (rng, hard) => {
    const v = [rng.int(2, 18) * 5, rng.int(2, 18) * 5, rng.int(2, 18) * 5, rng.int(2, 18) * 5] as const;
    const [a, b, c, d] = v;
    const fig = barFigure(
      ["A", "B", "C", "D"],
      v,
      100,
      t(
        `A bar graph of books sold by four stores: A ${a}, B ${b}, C ${c}, D ${d}.`,
        `四家书店销量的条形图：A ${a}，B ${b}，C ${c}，D ${d}。`,
      ),
    );
    if (!hard)
      return ask(
        rng,
        `The bar graph shows the books sold by four stores. How many books did stores A and C sell in all?`,
        `条形图显示四家书店售出的书。A 和 C 两家共售出多少本？`,
        a + c,
        [Math.abs(a - c) + 5, a + b, a + b + c + d, a + c + 5],
        worked(
          [
            step("Read the bars", "读条形", `Bar A reaches $${a}$ and bar C reaches $${c}$.`, `条形 A 高 $${a}$，条形 C 高 $${c}$。`),
            step("Add", "相加", `$${a} + ${c} = ${a + c}$.`, `$${a} + ${c} = ${a + c}$。`),
          ],
          t(`$${a + c} - ${c} = ${a}$, the height of bar A.`, `$${a + c} - ${c} = ${a}$，正是条形 A 的高度。`),
          [
            t(`This compares the bars instead of adding them; "in all" means a sum.`, `这里在比较条形，而不是相加；“共”表示求和。`),
            t(`This uses store B instead of store C.`, `这里用了 B 店，而不是 C 店。`),
            t(`This is the total for all four stores.`, `这是四家书店的总数。`),
            t(`This is $5$ more than $${a} + ${c} = ${a + c}$.`, `这比 $${a} + ${c} = ${a + c}$ 多了 $5$。`),
          ],
        ),
        fig,
      );
    const T = a + b + c + d;
    return ask(
      rng,
      `The bar graph shows the books sold by four stores. What is the mean number of books sold per store?`,
      `条形图显示四家书店售出的书。平均每家售出多少本？`,
      Q.of(a + b + c + d, 4),
      [
        a + b + c + d,
        Q.of(a + b + c + d, 3),
        Q.of(Math.max(a, b, c, d) + Math.min(a, b, c, d), 2).add(Q.of(1)),
        Q.of(a + d, 2).add(Q.of(2)),
      ],
      worked(
        [
          step(
            "Read the bars",
            "读条形",
            `The bars show $${a}$, $${b}$, $${c}$ and $${d}$.`,
            `条形高度是 $${a}$、$${b}$、$${c}$、$${d}$。`,
          ),
          step("Add", "相加", `$${a} + ${b} + ${c} + ${d} = ${T}$.`, `$${a} + ${b} + ${c} + ${d} = ${T}$。`),
          step("Divide by the number of stores", "除以书店数", `$${fq(T, 4)}$.`, `$${fq(T, 4)}$。`),
        ],
        t(
          `The mean lies between the shortest bar, $${Math.min(a, b, c, d)}$, and the tallest, $${Math.max(a, b, c, d)}$, and $4$ times it is the total $${T}$.`,
          `平均数在最矮的条形 $${Math.min(a, b, c, d)}$ 与最高的 $${Math.max(a, b, c, d)}$ 之间，它的 $4$ 倍正是总数 $${T}$。`,
        ),
        [
          t(`This is the total; divide it by the $4$ stores.`, `这是总数；还要除以 $4$ 家书店。`),
          t(`This divides by $3$; there are $4$ stores.`, `这里除以了 $3$；共有 $4$ 家书店。`),
          t(
            `This works from only the tallest and shortest bars; the mean uses all four.`,
            `这里只用了最高和最矮的条形；平均数要用全部四个。`,
          ),
          t(`This works from only stores A and D; the mean uses all four.`, `这里只用了 A 和 D 两家；平均数要用全部四个。`),
        ],
      ),
      fig,
    );
  }),
  spec("Working With Circle Graphs", "扇形图", ["circle-graphs"], (rng, hard) => {
    const [p, q, n] = [rng.int(2, 8) * 5, rng.int(2, 8) * 5, rng.int(2, 20) * 20];
    if (!hard)
      return ask(
        rng,
        `In a circle graph of a budget of $\\$${n}$, the food sector is labeled $${p}\\%$. How many dollars are budgeted for food?`,
        `$${n}$ 美元预算的扇形图中，食品部分标为 $${p}\\%$。食品预算是多少美元？`,
        (n * p) / 100,
        [p, n - (n * p) / 100, (n * p) / 10, (n * p) / 100 + p],
        worked(
          [
            step("Write the percent as a decimal", "百分数化小数", `$${p}\\% = ${p / 100}$.`, `$${p}\\% = ${p / 100}$。`),
            step("Multiply", "相乘", `$${p / 100} \\times ${n} = ${(n * p) / 100}$.`, `$${p / 100} \\times ${n} = ${(n * p) / 100}$。`),
          ],
          t(`$\\frac{${(n * p) / 100}}{${n}} = ${p / 100} = ${p}\\%$.`, `$\\frac{${(n * p) / 100}}{${n}} = ${p / 100} = ${p}\\%$。`),
          [
            t(`This is the percent itself, not the dollar amount.`, `这是百分数本身，不是金额。`),
            t(`This is the part of the budget that is not for food.`, `这是非食品部分的预算。`),
            t(`This divides by $10$ instead of $100$.`, `这里除以了 $10$，而不是 $100$。`),
            t(`This adds the percent to the dollar amount.`, `这里把百分数加到了金额上。`),
          ],
        ),
        pieFigure(p),
      );
    const s = p + q;
    return ask(
      rng,
      `A circle graph shows $${n}$ survey responses, and one sector represents $${p + q}\\%$ of them. What is the measure of its central angle?`,
      `扇形图显示 $${n}$ 份调查回答，其中一个扇形表示 $${p + q}\\%$。它的圆心角是多少度？`,
      (18 * (p + q)) / 5,
      [p + q, 180 - p - q, (9 * (p + q)) / 5, (18 * (p + q)) / 5 + 10],
      worked(
        [
          step(
            "Use the whole circle",
            "用整个圆",
            `The whole circle is $360^\\circ$, and a sector's angle is its percent of $360^\\circ$; the number of responses does not matter.`,
            `整个圆是 $360^\\circ$，扇形的圆心角是 $360^\\circ$ 的相应百分比；回答的份数无关。`,
          ),
          step(
            "Multiply",
            "相乘",
            `$${s / 100} \\times 360^\\circ = ${(18 * s) / 5}^\\circ$.`,
            `$${s / 100} \\times 360^\\circ = ${(18 * s) / 5}^\\circ$。`,
          ),
        ],
        t(`$\\frac{${(18 * s) / 5}}{360} = ${s / 100} = ${s}\\%$.`, `$\\frac{${(18 * s) / 5}}{360} = ${s / 100} = ${s}\\%$。`),
        [
          t(`This is the percent, not the angle; take it of $360^\\circ$.`, `这是百分数，不是角度；要乘以 $360^\\circ$。`),
          t(
            `This subtracts the percent from $180$; a sector's angle is a part of $360^\\circ$.`,
            `这里用 $180$ 减了百分数；扇形角是 $360^\\circ$ 的一部分。`,
          ),
          t(
            `This takes the percent of $180^\\circ$; a full circle is $360^\\circ$.`,
            `这里取的是 $180^\\circ$ 的百分比；整圆是 $360^\\circ$。`,
          ),
          t(`This is $10^\\circ$ more than $${s}\\%$ of $360^\\circ$.`, `这比 $360^\\circ$ 的 $${s}\\%$ 多了 $10^\\circ$。`),
        ],
      ),
      pieFigure(p + q),
    );
  }),
  spec("Solving for a Count Given a Probability", "由概率求数量", ["adjusting-outcomes-to-a-target-probability"], (rng, hard) => {
    const [r, k, b] = [rng.int(2, 15), rng.int(2, 6), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `A bag holds marbles, and the probability of drawing a red one is $\\frac{1}{${k}}$. If there are $${r}$ red marbles, how many marbles are in the bag?`,
        `袋中有弹珠，摸到红色的概率是 $\\frac{1}{${k}}$。若有 $${r}$ 颗红弹珠，袋中共有多少颗？`,
        r * k,
        [r + k, r * (k - 1), r * k + r, r * k - 1],
        worked(
          [
            step(
              "Write the probability",
              "写出概率",
              `With $n$ marbles in all, $\\frac{${r}}{n} = \\frac{1}{${k}}$.`,
              `设共有 $n$ 颗，$\\frac{${r}}{n} = \\frac{1}{${k}}$。`,
            ),
            step(
              "Solve",
              "求解",
              `Cross-multiplying gives $n = ${r} \\cdot ${k} = ${r * k}$.`,
              `交叉相乘得 $n = ${r} \\cdot ${k} = ${r * k}$。`,
            ),
          ],
          t(`$\\frac{${r}}{${r * k}} = \\frac{1}{${k}}$.`, `$\\frac{${r}}{${r * k}} = \\frac{1}{${k}}$。`),
          [
            t(
              `This adds $${r}$ and $${k}$; the probability gives a ratio, so multiply.`,
              `这里把 $${r}$ 和 $${k}$ 相加了；概率给出的是比，应当相乘。`,
            ),
            t(`This is the number of marbles that are not red.`, `这是非红色弹珠的数量。`),
            t(
              `With $${r * k + r}$ marbles the probability is $${Q.of(r, r * k + r).toLatex()}$.`,
              `共 $${r * k + r}$ 颗时概率是 $${Q.of(r, r * k + r).toLatex()}$。`,
            ),
            t(
              `With $${r * k - 1}$ marbles the probability is $\\frac{${r}}{${r * k - 1}}$, a little more than $\\frac{1}{${k}}$.`,
              `共 $${r * k - 1}$ 颗时概率是 $\\frac{${r}}{${r * k - 1}}$，比 $\\frac{1}{${k}}$ 略大。`,
            ),
          ],
        ),
      );
    const B = r * (k - 1) + b;
    return ask(
      rng,
      `A bag holds $${r}$ red marbles and $${r * (k - 1) + b}$ blue marbles. How many blue marbles must be removed so that the probability of drawing red is $\\frac{1}{${k}}$?`,
      `袋中有 $${r}$ 颗红弹珠和 $${r * (k - 1) + b}$ 颗蓝弹珠。必须取出多少颗蓝弹珠，才能使摸到红色的概率为 $\\frac{1}{${k}}$？`,
      b,
      [b + 1, r * (k - 1), r, b + r],
      worked(
        [
          step(
            "Find the total needed",
            "求所需总数",
            `The $${r}$ red marbles stay, and $\\frac{${r}}{n} = \\frac{1}{${k}}$ means $n = ${r * k}$ marbles in all.`,
            `$${r}$ 颗红弹珠不变，$\\frac{${r}}{n} = \\frac{1}{${k}}$ 意味着共 $n = ${r * k}$ 颗。`,
          ),
          step(
            "Find the blue left",
            "求剩下的蓝弹珠",
            `$${r * k} - ${r} = ${r * (k - 1)}$ blue marbles must be left.`,
            `应剩 $${r * k} - ${r} = ${r * (k - 1)}$ 颗蓝弹珠。`,
          ),
          step("Subtract", "相减", `$${B} - ${r * (k - 1)} = ${b}$ must be removed.`, `需取出 $${B} - ${r * (k - 1)} = ${b}$ 颗。`),
        ],
        t(
          `After removing $${b}$, the bag has $${r}$ red of $${r * k}$, and $\\frac{${r}}{${r * k}} = \\frac{1}{${k}}$.`,
          `取出 $${b}$ 颗后，$${r * k}$ 颗中有 $${r}$ 颗红色，$\\frac{${r}}{${r * k}} = \\frac{1}{${k}}$。`,
        ),
        [
          t(
            `Removing $${b + 1}$ leaves $${r * k - 1}$ marbles, and $\\frac{${r}}{${r * k - 1}}$ is not $\\frac{1}{${k}}$.`,
            `取出 $${b + 1}$ 颗后剩 $${r * k - 1}$ 颗，$\\frac{${r}}{${r * k - 1}}$ 不等于 $\\frac{1}{${k}}$。`,
          ),
          t(`This is the number of blue marbles left, not the number removed.`, `这是剩下的蓝弹珠数，不是取出的数量。`),
          t(`This is the number of red marbles.`, `这是红弹珠的数量。`),
          t(
            `Removing $${b + r}$ leaves only $${r * (k - 1) - r}$ blue marbles, too few.`,
            `取出 $${b + r}$ 颗后只剩 $${r * (k - 1) - r}$ 颗蓝弹珠，太少了。`,
          ),
        ],
      ),
    );
  }),
  spec("Working With Event Relationships", "事件之间的关系", ["venn-diagrams-in-probability"], (rng, hard) => {
    const [p, q] = [rng.int(5, 45), rng.int(5, 45)];
    if (!hard)
      return ask(
        rng,
        `The probability that it rains on a given day is $${p}\\%$. What is the probability that it does not rain that day?`,
        `某天下雨的概率是 $${p}\\%$。那天不下雨的概率是多少？`,
        `${100 - p}\\%`,
        [`${p}\\%`, `${95 - p}\\%`, `${100 + p}\\%`, `${90 - p}\\%`],
        worked(
          [
            step(
              "Use complements",
              "利用对立事件",
              `"Rain" and "no rain" cover every case without overlap, so their probabilities add to $100\\%$.`,
              `“下雨”与“不下雨”包含所有情况且互不重叠，所以概率之和为 $100\\%$。`,
            ),
            step("Subtract", "相减", `$100\\% - ${p}\\% = ${100 - p}\\%$.`, `$100\\% - ${p}\\% = ${100 - p}\\%$。`),
          ],
          t(`$${p}\\% + ${100 - p}\\% = 100\\%$.`, `$${p}\\% + ${100 - p}\\% = 100\\%$。`),
          [
            t(`This is the probability that it does rain.`, `这是下雨的概率。`),
            t(`$${p}\\% + ${95 - p}\\% = 95\\%$, not $100\\%$.`, `$${p}\\% + ${95 - p}\\% = 95\\%$，不是 $100\\%$。`),
            t(`A probability cannot be more than $100\\%$.`, `概率不能超过 $100\\%$。`),
            t(`$${p}\\% + ${90 - p}\\% = 90\\%$, not $100\\%$.`, `$${p}\\% + ${90 - p}\\% = 90\\%$，不是 $100\\%$。`),
          ],
        ),
      );
    return ask(
      rng,
      `Events $A$ and $B$ cannot both occur. If $P(A) = ${p}\\%$ and $P(B) = ${q}\\%$, what is the probability that neither occurs?`,
      `事件 $A$ 和 $B$ 不能同时发生。若 $P(A) = ${p}\\%$，$P(B) = ${q}\\%$，两者都不发生的概率是多少？`,
      `${100 - p - q}\\%`,
      [`${p + q}\\%`, `${100 - p}\\%`, `${100 - q}\\%`, `${100 - p - q + 5}\\%`],
      worked(
        [
          step(
            "Find the probability of either",
            "求至少一个发生的概率",
            `The events cannot both occur, so there is no overlap: $P(A \\text{ or } B) = ${p}\\% + ${q}\\% = ${p + q}\\%$.`,
            `两事件不能同时发生，没有重叠：$P(A \\text{ 或 } B) = ${p}\\% + ${q}\\% = ${p + q}\\%$。`,
          ),
          step(
            "Take the complement",
            "取对立事件",
            `Neither occurs with probability $100\\% - ${p + q}\\% = ${100 - p - q}\\%$.`,
            `两者都不发生的概率是 $100\\% - ${p + q}\\% = ${100 - p - q}\\%$。`,
          ),
        ],
        t(
          `$${p}\\% + ${q}\\% + ${100 - p - q}\\% = 100\\%$: only $A$, only $B$ and neither cover every case.`,
          `$${p}\\% + ${q}\\% + ${100 - p - q}\\% = 100\\%$：$A$、$B$ 与都不发生涵盖了所有情况。`,
        ),
        [
          t(`This is the probability that one of them occurs.`, `这是其中一个发生的概率。`),
          t(`This is the probability that $A$ does not occur, which still allows $B$.`, `这是 $A$ 不发生的概率，其中仍包括 $B$ 发生。`),
          t(`This is the probability that $B$ does not occur, which still allows $A$.`, `这是 $B$ 不发生的概率，其中仍包括 $A$ 发生。`),
          t(`This is $5$ points more than $100\\% - ${p + q}\\%$.`, `这比 $100\\% - ${p + q}\\%$ 多了 $5$ 个百分点。`),
        ],
      ),
    );
  }),
  spec("Finding a Union With Overlap", "求有重叠的并集", ["the-union-of-sets"], (rng, hard) => {
    const [a, b, o, n] = [rng.int(10, 30), rng.int(10, 30), rng.int(2, 9), rng.int(70, 100)];
    const U = a + b - o;
    if (!hard)
      return ask(
        rng,
        `In a class, $${a}$ students play a sport, $${b}$ play an instrument and $${o}$ do both. How many students do at least one of these?`,
        `班里 $${a}$ 人做运动，$${b}$ 人演奏乐器，$${o}$ 人两者都做。至少做一项的有多少人？`,
        a + b - o,
        [a + b, a + b + o, a + b - 2 * o, a * b],
        worked(
          [
            step(
              "Add the groups",
              "两组相加",
              `$${a} + ${b} = ${a + b}$ counts the $${o}$ who do both twice.`,
              `$${a} + ${b} = ${a + b}$ 把两者都做的 $${o}$ 人数了两次。`,
            ),
            step("Subtract the overlap once", "减去一次重叠", `$${a + b} - ${o} = ${U}$.`, `$${a + b} - ${o} = ${U}$。`),
          ],
          t(
            `Sport only: $${a - o}$; instrument only: $${b - o}$; both: $${o}$. $${a - o} + ${b - o} + ${o} = ${U}$.`,
            `只做运动：$${a - o}$；只演奏乐器：$${b - o}$；两者都做：$${o}$。$${a - o} + ${b - o} + ${o} = ${U}$。`,
          ),
          [
            t(`This counts the $${o}$ students who do both twice.`, `这里把两者都做的 $${o}$ 人数了两次。`),
            t(`This adds the overlap; it is subtracted once.`, `这里把重叠部分加上了；应减去一次。`),
            t(`This subtracts the overlap twice, leaving out the students who do both.`, `这里减了两次重叠部分，把两者都做的人漏掉了。`),
            t(`This multiplies the counts; the groups are joined, so their counts add.`, `这里把人数相乘了；两组合并，人数应相加。`),
          ],
        ),
      );
    const N = n - U;
    return ask(
      rng,
      `Of $${n}$ people surveyed, $${a}$ own a dog, $${b}$ own a cat and $${o}$ own both. What is the probability that a randomly chosen person owns neither?`,
      `在调查的 $${n}$ 人中，$${a}$ 人养狗，$${b}$ 人养猫，$${o}$ 人两者都养。随机选一人，两者都不养的概率是多少？`,
      Q.of(n - a - b + o, n),
      [Q.of(n - a - b, n), Q.of(a + b - o, n), Q.of(o, n), Q.of(n - a - b + 2 * o, n)],
      worked(
        [
          step(
            "Count at least one",
            "求至少养一种的人数",
            `$${a} + ${b} - ${o} = ${U}$ own a dog or a cat.`,
            `$${a} + ${b} - ${o} = ${U}$ 人养狗或养猫。`,
          ),
          step("Count neither", "求都不养的人数", `$${n} - ${U} = ${N}$ own neither.`, `$${n} - ${U} = ${N}$ 人都不养。`),
          step("Divide", "相除", `$${fq(N, n)}$.`, `$${fq(N, n)}$。`),
        ],
        t(`$${U} + ${N} = ${n}$, everyone surveyed.`, `$${U} + ${N} = ${n}$，正是全部受访者。`),
        [
          t(
            `This subtracts the dog and cat owners without adding back the $${o}$ counted twice.`,
            `这里减去了养狗和养猫的人，却没有把重复减去的 $${o}$ 人加回来。`,
          ),
          t(`This is the probability of owning at least one.`, `这是至少养一种的概率。`),
          t(`This is the probability of owning both.`, `这是两者都养的概率。`),
          t(`This adds back the overlap twice; it is added back once.`, `这里把重叠部分加回了两次；应只加回一次。`),
        ],
      ),
    );
  }),
  spec("Applying a Conditional Probability", "应用条件概率", ["the-multiplication-law-for-conditional-probability"], (rng, hard) => {
    const [a, b, c, n] = [rng.int(2, 9), rng.int(10, 30), rng.int(2, 9), lowest(rng.int(1, 9), 10)];
    if (!hard)
      return ask(
        rng,
        `Of $${b + a}$ seniors, $${a}$ drive to school. If a randomly chosen student is a senior, what is the probability that the student drives to school?`,
        `$${b + a}$ 名高年级学生中有 $${a}$ 人开车上学。若随机选的学生是高年级学生，他开车上学的概率是多少？`,
        Q.of(a, a + b),
        [Q.of(a, b), Q.of(b, a + b), Q.of(1, a + b), Q.of(a + 1, a + b)],
        worked(
          [
            step(
              "Restrict to the condition",
              "限定在条件内",
              `The student is a senior, so the outcomes are the $${a + b}$ seniors.`,
              `该学生是高年级学生，所以结果范围是 $${a + b}$ 名高年级学生。`,
            ),
            step("Count and divide", "计数并相除", `$${a}$ of them drive: $${fq(a, a + b)}$.`, `其中 $${a}$ 人开车：$${fq(a, a + b)}$。`),
          ],
          t(
            `The $${b}$ seniors who do not drive have probability $\\frac{${b}}{${a + b}}$, and the two add to $1$.`,
            `不开车的 $${b}$ 人的概率是 $\\frac{${b}}{${a + b}}$，两者之和为 $1$。`,
          ),
          [
            t(
              `This divides by the $${b}$ seniors who do not drive; divide by all $${a + b}$ seniors.`,
              `这里除以了不开车的 $${b}$ 人；应除以全部 $${a + b}$ 名高年级学生。`,
            ),
            t(`This is the probability that the senior does not drive.`, `这是该学生不开车的概率。`),
            t(`This is the chance of one particular senior; $${a}$ seniors drive.`, `这是某一个特定学生的概率；开车的有 $${a}$ 人。`),
            t(`The numerator is $${a}$, the seniors who drive.`, `分子是开车的人数 $${a}$。`),
          ],
        ),
      );
    const [num, den] = [c * a, (c + n) * (a + b)];
    return ask(
      rng,
      `$P(A) = \\frac{${c}}{${c + n}}$ and $P(B \\mid A) = \\frac{${a}}{${a + b}}$. What is $P(A \\text{ and } B)$?`,
      `$P(A) = \\frac{${c}}{${c + n}}$，$P(B \\mid A) = \\frac{${a}}{${a + b}}$。$P(A \\text{ 且 } B)$ 是多少？`,
      Q.of(c * a, (c + n) * (a + b)),
      [Q.of(c, c + n).add(Q.of(a, a + b)), Q.of(a, a + b), Q.of(c, c + n), Q.of(c * a + 1, (c + n) * (a + b))],
      worked(
        [
          step(
            "Use the multiplication law",
            "利用乘法公式",
            `$P(A \\text{ and } B) = P(A) \\cdot P(B \\mid A)$: $A$ happens, and then $B$ happens given $A$.`,
            `$P(A \\text{ 且 } B) = P(A) \\cdot P(B \\mid A)$：$A$ 发生，并且在 $A$ 发生的条件下 $B$ 发生。`,
          ),
          step(
            "Multiply",
            "相乘",
            `$\\frac{${c}}{${c + n}} \\cdot \\frac{${a}}{${a + b}} = ${fq(num, den)}$.`,
            `$\\frac{${c}}{${c + n}} \\cdot \\frac{${a}}{${a + b}} = ${fq(num, den)}$。`,
          ),
        ],
        t(
          `The result is less than both $P(A)$ and $P(B \\mid A)$, as it must be: "$A$ and $B$" is a part of $A$.`,
          `结果比 $P(A)$ 和 $P(B \\mid A)$ 都小，这是必然的：“$A$ 且 $B$”是 $A$ 的一部分。`,
        ),
        [
          t(`This adds the probabilities; "and" with a condition multiplies them.`, `这里把概率相加了；带条件的“且”应相乘。`),
          t(`This is only $P(B \\mid A)$; it still has to be multiplied by $P(A)$.`, `这只是 $P(B \\mid A)$；还要乘以 $P(A)$。`),
          t(`This is only $P(A)$; it still has to be multiplied by $P(B \\mid A)$.`, `这只是 $P(A)$；还要乘以 $P(B \\mid A)$。`),
          t(`The numerator is $${c} \\cdot ${a} = ${num}$.`, `分子是 $${c} \\cdot ${a} = ${num}$。`),
        ],
      ),
    );
  }),
  spec("Multiplying Independent Probabilities", "独立事件的概率相乘", ["independent-events"], (rng, hard) => {
    const [a0, b0, k] = [rng.int(1, 8), rng.int(1, 8), rng.int(2, 5)];
    const [a, b] = [lowest(a0, 9), lowest(b0, 9)];
    const p = Q.of(a, 9);
    const q = Q.of(b, 9);
    if (!hard)
      return ask(
        rng,
        `Two independent events have probabilities $\\frac{${a}}{9}$ and $\\frac{${b}}{9}$. What is the probability that both occur?`,
        `两个独立事件的概率是 $\\frac{${a}}{9}$ 和 $\\frac{${b}}{9}$。两者都发生的概率是多少？`,
        Q.of(a * b, 81),
        [p.add(q).sub(Q.of(a * b + 1, 81)), Q.of(a + b, 81), Q.of(a * b, 9), Q.of(a * b + 1, 81)],
        worked(
          [
            step(
              "Use independence",
              "利用独立性",
              `For independent events, $P(\\text{both}) = P(A) \\cdot P(B)$.`,
              `对于独立事件，$P(\\text{都发生}) = P(A) \\cdot P(B)$。`,
            ),
            step(
              "Multiply",
              "相乘",
              `$\\frac{${a}}{9} \\cdot \\frac{${b}}{9} = ${fq(a * b, 81)}$.`,
              `$\\frac{${a}}{9} \\cdot \\frac{${b}}{9} = ${fq(a * b, 81)}$。`,
            ),
          ],
          t(
            `$${Q.of(a * b, 81).toLatex()}$ is no more than either $\\frac{${a}}{9}$ or $\\frac{${b}}{9}$, as a chance of both must be.`,
            `$${Q.of(a * b, 81).toLatex()}$ 不超过 $\\frac{${a}}{9}$ 和 $\\frac{${b}}{9}$，两者都发生的概率必然如此。`,
          ),
          [
            t(
              `This is close to the chance that at least one occurs; both occurring multiplies the probabilities.`,
              `这接近至少一个发生的概率；两者都发生应把概率相乘。`,
            ),
            t(`This adds the numerators over $81$; multiply them instead.`, `这里把分子相加放在 $81$ 上；应当相乘。`),
            t(`This keeps the denominator $9$; it is $9 \\cdot 9 = 81$.`, `这里分母仍是 $9$；应为 $9 \\cdot 9 = 81$。`),
            t(`The numerator is $${a} \\cdot ${b} = ${a * b}$.`, `分子是 $${a} \\cdot ${b} = ${a * b}$。`),
          ],
        ),
      );
    const D = 9 * 2 ** (k + 2);
    return ask(
      rng,
      `A fair coin is flipped $${k + 2}$ times and an event with probability $\\frac{${a}}{9}$ also occurs independently. What is the probability of all heads together with the event?`,
      `一枚均匀硬币抛 $${k + 2}$ 次，另有一个概率为 $\\frac{${a}}{9}$ 的独立事件。全为正面且该事件发生的概率是多少？`,
      Q.of(a, 9 * 2 ** (k + 2)),
      [Q.of(a, 9 * 2 * (k + 2)), Q.of(a, 9 * 2 ** (k + 1)), Q.of(1, 2 ** (k + 2)), Q.of(a + 1, 9 * 2 ** (k + 2))],
      worked(
        [
          step(
            "Find the chance of all heads",
            "求全为正面的概率",
            `Each flip is heads with probability $\\frac{1}{2}$, so $${k + 2}$ heads in a row has probability $\\left(\\frac{1}{2}\\right)^{${k + 2}} = \\frac{1}{${2 ** (k + 2)}}$.`,
            `每次正面的概率是 $\\frac{1}{2}$，连续 $${k + 2}$ 次正面的概率是 $\\left(\\frac{1}{2}\\right)^{${k + 2}} = \\frac{1}{${2 ** (k + 2)}}$。`,
          ),
          step(
            "Multiply by the event",
            "乘以该事件的概率",
            `$\\frac{1}{${2 ** (k + 2)}} \\cdot \\frac{${a}}{9} = ${fq(a, D)}$.`,
            `$\\frac{1}{${2 ** (k + 2)}} \\cdot \\frac{${a}}{9} = ${fq(a, D)}$。`,
          ),
        ],
        t(
          `Halving $\\frac{${a}}{9}$ once for each of the $${k + 2}$ flips gives $\\frac{${a}}{${D}}$.`,
          `$\\frac{${a}}{9}$ 每抛一次减半，共 $${k + 2}$ 次，得 $\\frac{${a}}{${D}}$。`,
        ),
        [
          t(
            `This multiplies $2$ by the number of flips; the halves multiply, giving $2^{${k + 2}}$.`,
            `这里用 $2$ 乘抛的次数；应是 $${k + 2}$ 个 $\\frac{1}{2}$ 相乘，得 $2^{${k + 2}}$。`,
          ),
          t(`This allows for only $${k + 1}$ flips; there are $${k + 2}$.`, `这里只算了 $${k + 1}$ 次；共有 $${k + 2}$ 次。`),
          t(`This leaves out the event with probability $\\frac{${a}}{9}$.`, `这里漏掉了概率为 $\\frac{${a}}{9}$ 的事件。`),
          t(`The numerator is $${a}$, from $\\frac{${a}}{9}$.`, `分子是来自 $\\frac{${a}}{9}$ 的 $${a}$。`),
        ],
      ),
    );
  }),
  spec("Finding a Without-Replacement Probability", "求不放回的概率", ["tree-diagrams-for-dependent-events"], (rng, hard) => {
    const [r, b] = [rng.int(3, 12), rng.int(3, 12)];
    const n = r + b;
    if (!hard)
      return ask(
        rng,
        `A box holds $${r}$ red and $${b}$ blue cards. Two cards are drawn without replacement. What is the probability that both are red?`,
        `盒中有 $${r}$ 张红卡和 $${b}$ 张蓝卡。不放回地抽两张。两张都是红色的概率是多少？`,
        Q.of(r * (r - 1), n * (n - 1)),
        [Q.of(r * r, n * n), Q.of(2 * r, n), Q.of(r * (r - 1), n * n), Q.of(r * b, n * (n - 1))],
        worked(
          [
            step("First card", "第一张", `$P(\\text{red first}) = \\frac{${r}}{${n}}$.`, `$P(\\text{第一张红}) = \\frac{${r}}{${n}}$。`),
            step(
              "Second card",
              "第二张",
              `One red card is gone, leaving $${r - 1}$ red among $${n - 1}$: $\\frac{${r - 1}}{${n - 1}}$.`,
              `少了一张红卡，$${n - 1}$ 张中剩 $${r - 1}$ 张红卡：$\\frac{${r - 1}}{${n - 1}}$。`,
            ),
            step(
              "Multiply",
              "相乘",
              `$\\frac{${r}}{${n}} \\cdot \\frac{${r - 1}}{${n - 1}} = ${fq(r * (r - 1), n * (n - 1))}$.`,
              `$\\frac{${r}}{${n}} \\cdot \\frac{${r - 1}}{${n - 1}} = ${fq(r * (r - 1), n * (n - 1))}$。`,
            ),
          ],
          t(
            `Counting ordered draws: $${r} \\cdot ${r - 1} = ${r * (r - 1)}$ of the $${n} \\cdot ${n - 1} = ${n * (n - 1)}$ ordered pairs are both red.`,
            `按有序抽取计数：$${n} \\cdot ${n - 1} = ${n * (n - 1)}$ 个有序对中有 $${r} \\cdot ${r - 1} = ${r * (r - 1)}$ 个两张都红。`,
          ),
          [
            t(
              `This is the probability with replacement; without replacement the second draw has $${r - 1}$ red of $${n - 1}$.`,
              `这是放回时的概率；不放回时第二次是 $${n - 1}$ 张中 $${r - 1}$ 张红。`,
            ),
            t(`This doubles the first probability; the two draws multiply.`, `这里把第一次的概率加倍了；两次应相乘。`),
            t(
              `This removes a red card from the top but not from the total; the second denominator is $${n - 1}$.`,
              `这里分子减了一张红卡，分母却没减；第二次的分母是 $${n - 1}$。`,
            ),
            t(`This is the chance of red then blue.`, `这是先红后蓝的概率。`),
          ],
        ),
      );
    return ask(
      rng,
      `A box holds $${r}$ red and $${b}$ blue cards. Two cards are drawn without replacement. What is the probability that the first is red and the second is blue?`,
      `盒中有 $${r}$ 张红卡和 $${b}$ 张蓝卡。不放回地抽两张。第一张红、第二张蓝的概率是多少？`,
      Q.of(r * b, n * (n - 1)),
      [Q.of(r * b, n * n), Q.of(2 * r * b, n * (n - 1)), Q.of(r * (b - 1), n * (n - 1)), Q.of(r + b, n * (n - 1))],
      worked(
        [
          step("First card", "第一张", `$P(\\text{red first}) = \\frac{${r}}{${n}}$.`, `$P(\\text{第一张红}) = \\frac{${r}}{${n}}$。`),
          step(
            "Second card",
            "第二张",
            `A red card is gone, so all $${b}$ blue cards remain among $${n - 1}$: $\\frac{${b}}{${n - 1}}$.`,
            `少了一张红卡，$${n - 1}$ 张中 $${b}$ 张蓝卡都还在：$\\frac{${b}}{${n - 1}}$。`,
          ),
          step(
            "Multiply",
            "相乘",
            `$\\frac{${r}}{${n}} \\cdot \\frac{${b}}{${n - 1}} = ${fq(r * b, n * (n - 1))}$.`,
            `$\\frac{${r}}{${n}} \\cdot \\frac{${b}}{${n - 1}} = ${fq(r * b, n * (n - 1))}$。`,
          ),
        ],
        t(
          `Counting ordered draws: $${r} \\cdot ${b} = ${r * b}$ of the $${n * (n - 1)}$ ordered pairs are red then blue.`,
          `按有序抽取计数：$${n * (n - 1)}$ 个有序对中有 $${r} \\cdot ${b} = ${r * b}$ 个先红后蓝。`,
        ),
        [
          t(
            `This is the probability with replacement; the second draw is from $${n - 1}$ cards.`,
            `这是放回时的概率；第二次是从 $${n - 1}$ 张中抽。`,
          ),
          t(`This counts blue then red as well; the order is fixed: red first.`, `这里把先蓝后红也算进去了；顺序是固定的：先红。`),
          t(
            `This removes a blue card; the first card taken was red, so all $${b}$ blue remain.`,
            `这里去掉了一张蓝卡；先取走的是红卡，$${b}$ 张蓝卡都还在。`,
          ),
          t(`This adds the counts; the two draws multiply.`, `这里把数量相加了；两次抽取应相乘。`),
        ],
      ),
    );
  }),
  spec(
    "Problem-Solving With Dependent Selections",
    "解决相关选择问题",
    ["tree-diagrams-for-dependent-events-applications"],
    (rng, hard) => {
      const [g, b] = [rng.int(3, 12), rng.int(3, 12)];
      const n = g + b;
      if (!hard)
        return ask(
          rng,
          `A committee picks $2$ members in turn from $${g}$ girls and $${b}$ boys, with no one picked twice. If the first pick is a girl, what is the probability that the second is also a girl?`,
          `委员会从 $${g}$ 名女生和 $${b}$ 名男生中依次选 $2$ 人，不重复。若第一人是女生，第二人也是女生的概率是多少？`,
          Q.of(g - 1, n - 1),
          [Q.of(g, n), Q.of(g - 1, n), Q.of(g, n - 1), Q.of(b, n - 1)],
          worked(
            [
              step(
                "See what is left",
                "看剩下的人",
                `After a girl is picked, $${n - 1}$ people remain, and $${g - 1}$ of them are girls.`,
                `选出一名女生后还剩 $${n - 1}$ 人，其中 $${g - 1}$ 名女生。`,
              ),
              step("Divide", "相除", `$${fq(g - 1, n - 1)}$.`, `$${fq(g - 1, n - 1)}$。`),
            ],
            t(
              `The second pick is a boy with probability $\\frac{${b}}{${n - 1}}$, and $\\frac{${g - 1}}{${n - 1}} + \\frac{${b}}{${n - 1}} = 1$.`,
              `第二人是男生的概率是 $\\frac{${b}}{${n - 1}}$，而 $\\frac{${g - 1}}{${n - 1}} + \\frac{${b}}{${n - 1}} = 1$。`,
            ),
            [
              t(`This is the chance for the first pick; one girl has already been picked.`, `这是第一次选的概率；已经选走了一名女生。`),
              t(
                `This takes a girl away but keeps all $${n}$ people; $${n - 1}$ remain.`,
                `这里少算了一名女生，却仍按 $${n}$ 人计算；只剩 $${n - 1}$ 人。`,
              ),
              t(`This keeps all $${g}$ girls; one of them has been picked.`, `这里仍算 $${g}$ 名女生；其中一名已被选走。`),
              t(`This is the chance that the second pick is a boy.`, `这是第二人是男生的概率。`),
            ],
          ),
        );
      const [gb, D] = [g * b, n * (n - 1)];
      return ask(
        rng,
        `A committee picks $2$ members in turn from $${g}$ girls and $${b}$ boys, with no one picked twice. What is the probability that the two are of different genders?`,
        `委员会从 $${g}$ 名女生和 $${b}$ 名男生中依次选 $2$ 人，不重复。两人性别不同的概率是多少？`,
        Q.of(2 * g * b, n * (n - 1)),
        [Q.of(g * b, n * (n - 1)), Q.of(2 * g * b, n * n), Q.of(g * (g - 1) + b * (b - 1), n * (n - 1)), Q.of(2 * g * b + 1, n * (n - 1))],
        worked(
          [
            step(
              "Girl, then boy",
              "先女后男",
              `$\\frac{${g}}{${n}} \\cdot \\frac{${b}}{${n - 1}} = \\frac{${gb}}{${D}}$.`,
              `$\\frac{${g}}{${n}} \\cdot \\frac{${b}}{${n - 1}} = \\frac{${gb}}{${D}}$。`,
            ),
            step(
              "Boy, then girl",
              "先男后女",
              `$\\frac{${b}}{${n}} \\cdot \\frac{${g}}{${n - 1}} = \\frac{${gb}}{${D}}$.`,
              `$\\frac{${b}}{${n}} \\cdot \\frac{${g}}{${n - 1}} = \\frac{${gb}}{${D}}$。`,
            ),
            step(
              "Add",
              "相加",
              `$\\frac{${gb}}{${D}} + \\frac{${gb}}{${D}} = ${fq(2 * gb, D)}$.`,
              `$\\frac{${gb}}{${D}} + \\frac{${gb}}{${D}} = ${fq(2 * gb, D)}$。`,
            ),
          ],
          t(
            `The same gender has probability $\\frac{${g * (g - 1) + b * (b - 1)}}{${D}}$, and $${g * (g - 1) + b * (b - 1)} + ${2 * gb} = ${D}$.`,
            `性别相同的概率是 $\\frac{${g * (g - 1) + b * (b - 1)}}{${D}}$，而 $${g * (g - 1) + b * (b - 1)} + ${2 * gb} = ${D}$。`,
          ),
          [
            t(`This counts only one order; a boy can also be picked first.`, `这里只算了一种顺序；也可以先选男生。`),
            t(`This picks with replacement; the second pick is from $${n - 1}$ people.`, `这里按放回来算；第二次是从 $${n - 1}$ 人中选。`),
            t(`This is the probability that the two are of the same gender.`, `这是两人性别相同的概率。`),
            t(`The numerator is $2 \\cdot ${g} \\cdot ${b} = ${2 * gb}$.`, `分子是 $2 \\cdot ${g} \\cdot ${b} = ${2 * gb}$。`),
          ],
        ),
      );
    },
  ),
  spec("Finding a Probability of an Arrangement", "求排列的概率", ["computing-probabilities-using-combinatorics"], (rng, hard) => {
    const n = rng.int(3, 12);
    const place = rng.int(1, n);
    const [en, zh] = rng.pick([
      ["photos", "张照片"],
      ["trophies", "座奖杯"],
      ["books", "本书"],
    ] as const);
    const together = rng.bool();
    if (!hard)
      return ask(
        rng,
        `$${n}$ students, including Ana, line up in a random order. What is the probability that Ana is in position $${place}$?`,
        `包括 Ana 在内的 $${n}$ 名学生随机排队。Ana 在第 $${place}$ 位的概率是多少？`,
        Q.of(1, n),
        [Q.of(place, n === place ? n + 1 : n), Q.of(1, n * (n - 1)), Q.of(1, n + 1), Q.of(2, n + 1)],
        worked(
          [
            step(
              "Use symmetry",
              "利用对称性",
              `In a random order, Ana is equally likely to be in each of the $${n}$ positions.`,
              `随机排队时，Ana 在 $${n}$ 个位置的可能性相同。`,
            ),
            step("Divide", "相除", `One position works: $\\frac{1}{${n}}$.`, `只有一个位置符合：$\\frac{1}{${n}}$。`),
          ],
          t(
            `With Ana fixed in position $${place}$, the others fill the rest in $${n - 1}!$ ways, and $\\frac{${n - 1}!}{${n}!} = \\frac{1}{${n}}$.`,
            `把 Ana 固定在第 $${place}$ 位，其余人有 $${n - 1}!$ 种排法，$\\frac{${n - 1}!}{${n}!} = \\frac{1}{${n}}$。`,
          ),
          [
            n === place
              ? t(
                  `There are $${n}$ positions, not $${n + 1}$, and only one of them is position $${place}$.`,
                  `共有 $${n}$ 个位置，不是 $${n + 1}$ 个，其中只有一个是第 $${place}$ 位。`,
                )
              : t(
                  `This uses the position number as a count; only one of the $${n}$ positions is position $${place}$.`,
                  `这里把位置序号当成了个数；$${n}$ 个位置中只有一个是第 $${place}$ 位。`,
                ),
            t(`This is the chance of a particular pair of students in two particular places.`, `这是某两名学生恰好在两个指定位置的概率。`),
            t(`There are $${n}$ positions, not $${n + 1}$.`, `共有 $${n}$ 个位置，不是 $${n + 1}$ 个。`),
            t(`There are $${n}$ positions, and only one of them works.`, `共有 $${n}$ 个位置，只有一个符合。`),
          ],
        ),
      );
    const count = (k: string, kZh: string) =>
      t(
        `The count is ${k} of the $${n}!$ arrangements, which gives $\\frac{${together ? 2 : 1}}{${n}}$.`,
        `符合的排法是 $${n}!$ 种中的 ${kZh} 种，概率为 $\\frac{${together ? 2 : 1}}{${n}}$。`,
      );
    if (together)
      return ask(
        rng,
        `$${n}$ different ${en}, including items $X$ and $Y$, are placed in a row at random. What is the probability that $X$ and $Y$ are next to each other?`,
        `$${n}$ ${zh}（包括 $X$ 和 $Y$）随机排成一行。$X$ 和 $Y$ 相邻的概率是多少？`,
        Q.of(2, n),
        [Q.of(1, n), Q.of(1, n - 1 === 2 ? n + 1 : n - 1), Q.of(1, 2 * n), Q.of(2, n + 1)],
        worked(
          [
            step(
              "Glue the pair",
              "把两者捆绑",
              `Treat $X$ and $Y$ as one block, so there are $${n - 1}$ units to arrange: $${n - 1}!$ ways.`,
              `把 $X$ 和 $Y$ 看成一块，共 $${n - 1}$ 个单位：$${n - 1}!$ 种排法。`,
            ),
            step(
              "Order inside the block",
              "块内排序",
              `The block can be $XY$ or $YX$, so $2 \\cdot ${n - 1}!$ arrangements work.`,
              `块内可以是 $XY$ 或 $YX$，所以有 $2 \\cdot ${n - 1}!$ 种排法符合。`,
            ),
            step(
              "Divide",
              "相除",
              `$\\frac{2 \\cdot ${n - 1}!}{${n}!} = \\frac{2}{${n}}$.`,
              `$\\frac{2 \\cdot ${n - 1}!}{${n}!} = \\frac{2}{${n}}$。`,
            ),
          ],
          t(
            `By positions: $X$ and $Y$ take $2$ of the $${n}$ places, $${(n * (n - 1)) / 2}$ choices equally likely, and $${n - 1}$ of them are side by side: $\\frac{${n - 1}}{${(n * (n - 1)) / 2}} = \\frac{2}{${n}}$.`,
            `按位置看：$X$ 和 $Y$ 占 $${n}$ 个位置中的 $2$ 个，共 $${(n * (n - 1)) / 2}$ 种等可能的选法，其中 $${n - 1}$ 种相邻：$\\frac{${n - 1}}{${(n * (n - 1)) / 2}} = \\frac{2}{${n}}$。`,
          ),
          [
            t(`This counts only $X$ to the left of $Y$; $Y$ can also be on the left.`, `这里只算了 $X$ 在 $Y$ 左边；$Y$ 也可以在左边。`),
            count(`$2 \\cdot ${n - 1}!$`, `$2 \\cdot ${n - 1}!$`),
            t(
              `This halves the probability instead of doubling it; the block has $2$ orders.`,
              `这里把概率减半了，而不是加倍；块内有 $2$ 种顺序。`,
            ),
            count(`$2 \\cdot ${n - 1}!$`, `$2 \\cdot ${n - 1}!$`),
          ],
        ),
      );
    return ask(
      rng,
      `$${n}$ different ${en}, including items $X$ and $Y$, are placed in a row at random. What is the probability that $X$ is immediately to the left of $Y$?`,
      `$${n}$ ${zh}（包括 $X$ 和 $Y$）随机排成一行。$X$ 紧靠在 $Y$ 左边的概率是多少？`,
      Q.of(1, n),
      [Q.of(2, n), Q.of(1, n * (n - 1)), Q.of(1, n - 1 === 1 ? n + 1 : n - 1), Q.of(1, 2 * n)],
      worked(
        [
          step(
            "Glue the pair",
            "把两者捆绑",
            `Treat $XY$, in that order, as one block, so there are $${n - 1}$ units to arrange.`,
            `把按此顺序的 $XY$ 看成一块，共 $${n - 1}$ 个单位。`,
          ),
          step("Count", "计数", `The units can be arranged in $${n - 1}!$ ways.`, `这些单位有 $${n - 1}!$ 种排法。`),
          step("Divide", "相除", `$\\frac{${n - 1}!}{${n}!} = \\frac{1}{${n}}$.`, `$\\frac{${n - 1}!}{${n}!} = \\frac{1}{${n}}$。`),
        ],
        t(
          `By positions: $X$ and $Y$ fill $${n} \\cdot ${n - 1} = ${n * (n - 1)}$ equally likely ordered pairs of places, and $${n - 1}$ of them put $X$ just left of $Y$: $\\frac{${n - 1}}{${n * (n - 1)}} = \\frac{1}{${n}}$.`,
          `按位置看：$X$ 和 $Y$ 占位置的有序方式有 $${n} \\cdot ${n - 1} = ${n * (n - 1)}$ 种，等可能，其中 $${n - 1}$ 种使 $X$ 紧靠 $Y$ 左边：$\\frac{${n - 1}}{${n * (n - 1)}} = \\frac{1}{${n}}$。`,
        ),
        [
          t(`This also counts $Y$ just left of $X$; the order is fixed here.`, `这里把 $Y$ 紧靠 $X$ 左边也算进去了；这里顺序是固定的。`),
          t(`This is the chance that $X$ and $Y$ land in one particular pair of places.`, `这是 $X$ 和 $Y$ 落在某一对指定位置的概率。`),
          count(`$${n - 1}!$`, `$${n - 1}!$`),
          t(
            `This halves $\\frac{1}{${n}}$; the block $XY$ already fixes the order.`,
            `这里把 $\\frac{1}{${n}}$ 减半了；块 $XY$ 已经固定了顺序。`,
          ),
        ],
      ),
    );
  }),
  spec(
    "Finding a Probability From a Sample Space",
    "由样本空间求概率",
    ["sample-spaces-and-events-in-probability", "tree-diagrams-for-independent-events"],
    (rng, hard) => {
      const [s, a, b] = [rng.int(5, 9), rng.int(4, 8), rng.int(6, 10)];
      const [sum, big] = [a + b - rng.int(0, 3), a * b];
      let count = 0;
      for (let i = 1; i <= a; i++) for (let j = 1; j <= b; j++) if (i + j === sum) count++;
      if (!hard)
        return ask(
          rng,
          `A spinner has sections numbered $1$ to $${a + s}$. What is the probability of spinning a number greater than $${s}$?`,
          `转盘分区编号为 $1$ 到 $${a + s}$。转到大于 $${s}$ 的数的概率是多少？`,
          Q.of(a, a + s),
          [Q.of(s, a + s), Q.of(a + 1, a + s), Q.of(a, s), Q.of(1, a + s)],
          worked(
            [
              step("Count the outcomes", "数所有结果", `There are $${a + s}$ equally likely sections.`, `共有 $${a + s}$ 个等可能的分区。`),
              step(
                "Count the favorable ones",
                "数有利结果",
                `The numbers $${s + 1}$ through $${a + s}$ are greater than $${s}$: $${a + s} - ${s} = ${a}$ of them.`,
                `$${s + 1}$ 到 $${a + s}$ 都大于 $${s}$：共 $${a + s} - ${s} = ${a}$ 个。`,
              ),
              step("Divide", "相除", `$${fq(a, a + s)}$.`, `$${fq(a, a + s)}$。`),
            ],
            t(
              `The other $${s}$ sections, $1$ through $${s}$, give $\\frac{${s}}{${a + s}}$, and $\\frac{${a}}{${a + s}} + \\frac{${s}}{${a + s}} = 1$.`,
              `其余 $${s}$ 个分区（$1$ 到 $${s}$）的概率是 $\\frac{${s}}{${a + s}}$，而 $\\frac{${a}}{${a + s}} + \\frac{${s}}{${a + s}} = 1$。`,
            ),
            [
              t(`This is the chance of $${s}$ or less.`, `这是不超过 $${s}$ 的概率。`),
              t(`This counts $${s}$ itself; "greater than" leaves it out.`, `这里把 $${s}$ 本身也算进去了；“大于”不包括它。`),
              t(
                `This divides by the unfavorable count $${s}$; divide by all $${a + s}$ sections.`,
                `这里除以了不利结果数 $${s}$；应除以全部 $${a + s}$ 个分区。`,
              ),
              t(`This is the chance of one particular section.`, `这是某一个特定分区的概率。`),
            ],
          ),
        );
      const pairs = Array.from({ length: count }, (_, i) => sum - b + i).map((i) => `(${i}, ${sum - i})`);
      return ask(
        rng,
        `One die has faces $1$ to $${a}$ and another has faces $1$ to $${b}$. What is the probability that the two rolls add to $${sum}$?`,
        `一个骰子的面是 $1$ 到 $${a}$，另一个是 $1$ 到 $${b}$。两次点数之和为 $${sum}$ 的概率是多少？`,
        Q.of(count, big),
        [Q.of(count + 1, big), Q.of(1, big), Q.of(count, a + b), Q.of(sum, big)],
        worked(
          [
            step(
              "Count the outcomes",
              "数所有结果",
              `There are $${a} \\cdot ${b} = ${big}$ equally likely pairs of rolls.`,
              `共有 $${a} \\cdot ${b} = ${big}$ 个等可能的点数对。`,
            ),
            step(
              "List the favorable pairs",
              "列出有利的点数对",
              `The pairs adding to $${sum}$ are $${pairs.join(", ")}$: $${count}$ of them.`,
              `和为 $${sum}$ 的点数对是 $${pairs.join("$、$")}$：共 $${count}$ 个。`,
            ),
            step("Divide", "相除", `$${fq(count, big)}$.`, `$${fq(count, big)}$。`),
          ],
          t(
            `The first die must be at least $${sum} - ${b} = ${sum - b}$ so that the second is at most $${b}$, and at most $${a}$, which allows $${count}$ values.`,
            `为使第二个骰子不超过 $${b}$，第一个至少是 $${sum} - ${b} = ${sum - b}$，且至多是 $${a}$，共 $${count}$ 种取值。`,
          ),
          [
            t(
              `This counts one pair too many; only $${pairs.join(", ")}$ add to $${sum}$.`,
              `这里多算了一个点数对；和为 $${sum}$ 的只有 $${pairs.join("$、$")}$。`,
            ),
            t(`This counts only one pair; $${count}$ pairs add to $${sum}$.`, `这里只算了一个点数对；和为 $${sum}$ 的有 $${count}$ 个。`),
            t(
              `This divides by $${a} + ${b}$; the equally likely outcomes are the $${big}$ pairs.`,
              `这里除以了 $${a} + ${b}$；等可能的结果是 $${big}$ 个点数对。`,
            ),
            t(`This uses the target sum as the count of pairs.`, `这里把目标和当成了点数对的个数。`),
          ],
        ),
      );
    },
  ),
  spec("Finding a Geometric Probability", "求几何概率", ["geometric-probability"], (rng, hard) => {
    const [s, r, l, w] = [rng.int(2, 15), rng.int(1, 5), rng.int(4, 20), rng.int(1, 3)];
    if (!hard) {
      const [side, A] = [2 * (r + s), 4 * (r + s) ** 2];
      return ask(
        rng,
        `A point is chosen at random in a square with side $${2 * (r + s)}$. What is the probability that it lies in a smaller square with side $${s}$ inside it?`,
        `在边长 $${2 * (r + s)}$ 的正方形内随机取一点。它落在其内边长 $${s}$ 的小正方形内的概率是多少？`,
        Q.of(s * s, 4 * (r + s) ** 2),
        [Q.of(s, 2 * (r + s)), Q.of(2 * s, 4 * (r + s) ** 2), Q.of(s * s + 1, 4 * (r + s) ** 2), Q.of(s, 4 * (r + s) ** 2)],
        worked(
          [
            step(
              "Find the areas",
              "求面积",
              `The large square has area $${side}^2 = ${A}$ and the small one $${s}^2 = ${s * s}$.`,
              `大正方形面积 $${side}^2 = ${A}$，小正方形面积 $${s}^2 = ${s * s}$。`,
            ),
            step("Divide the areas", "面积相除", `$${fq(s * s, A)}$.`, `$${fq(s * s, A)}$。`),
          ],
          t(
            `The sides are in the ratio $\\frac{${s}}{${side}}$, and areas go as the square of that: $\\left(\\frac{${s}}{${side}}\\right)^2 = \\frac{${s * s}}{${A}}$.`,
            `边长之比是 $\\frac{${s}}{${side}}$，面积之比是它的平方：$\\left(\\frac{${s}}{${side}}\\right)^2 = \\frac{${s * s}}{${A}}$。`,
          ),
          [
            t(`This divides the sides; a point in a region depends on area.`, `这里用边长相除了；点落在区域内取决于面积。`),
            t(
              `This uses $2 \\cdot ${s}$ for the small area; it is $${s}^2 = ${s * s}$.`,
              `这里把小正方形面积算成 $2 \\cdot ${s}$；应为 $${s}^2 = ${s * s}$。`,
            ),
            t(`The small area is $${s * s}$; this adds one.`, `小正方形面积是 $${s * s}$；这里多了 $1$。`),
            t(
              `This uses the side $${s}$ over the large area; use the small area $${s * s}$.`,
              `这里用边长 $${s}$ 除以大面积；应用小面积 $${s * s}$。`,
            ),
          ],
        ),
      );
    }
    return ask(
      rng,
      `A point is chosen at random on a segment of length $${4 * l}$. What is the probability that it lies within $${w}$ units of the midpoint?`,
      `在长为 $${4 * l}$ 的线段上随机取一点。它距中点不超过 $${w}$ 个单位的概率是多少？`,
      Q.of(2 * w, 4 * l),
      [Q.of(w, 4 * l), Q.of(4 * w, 4 * l), Q.of(2 * w, 2 * l + 1), Q.of(2 * w + 1, 4 * l)],
      worked(
        [
          step(
            "Find the favorable part",
            "求有利部分",
            `Within $${w}$ of the midpoint means up to $${w}$ on either side, a piece of length $${2 * w}$.`,
            `距中点不超过 $${w}$，即中点两侧各 $${w}$，长度为 $${2 * w}$。`,
          ),
          step("Divide the lengths", "长度相除", `$${fq(2 * w, 4 * l)}$.`, `$${fq(2 * w, 4 * l)}$。`),
        ],
        t(
          `With the segment from $0$ to $${4 * l}$, the midpoint is $${2 * l}$ and the piece runs from $${2 * l - w}$ to $${2 * l + w}$, inside the segment.`,
          `设线段从 $0$ 到 $${4 * l}$，中点是 $${2 * l}$，有利部分从 $${2 * l - w}$ 到 $${2 * l + w}$，在线段内。`,
        ),
        [
          t(`This counts only one side of the midpoint.`, `这里只算了中点的一侧。`),
          t(
            `This doubles the favorable length twice; it is $2 \\cdot ${w} = ${2 * w}$.`,
            `这里把有利长度加倍了两次；应为 $2 \\cdot ${w} = ${2 * w}$。`,
          ),
          t(
            `This divides by about half the segment; divide by its whole length $${4 * l}$.`,
            `这里大约除以了线段的一半；应除以全长 $${4 * l}$。`,
          ),
          t(`The favorable length is $${2 * w}$; this adds one.`, `有利部分长 $${2 * w}$；这里多了 $1$。`),
        ],
      ),
    );
  }),
  spec("Computing an Expected Value", "计算期望值", ["expected-values-of-discrete-random-variables"], (rng, hard) => {
    const [a, b, c] = [rng.int(1, 20), rng.int(1, 20), rng.int(21, 40)];
    const [p, q] = [rng.int(1, 4) * 10, rng.int(1, 3) * 10];
    const r = 100 - p - q;
    if (!hard) {
      const E = p * a + (100 - p) * b;
      return ask(
        rng,
        `A game pays $\\$${a}$ with probability $${p}\\%$ and $\\$${b}$ otherwise. What is the expected payout, in dollars?`,
        `一个游戏以 $${p}\\%$ 的概率付 $${a}$ 美元，否则付 $${b}$ 美元。期望支付是多少美元？`,
        Q.of(p * a + (100 - p) * b, 100),
        [Q.of(a + b, 2).add(Q.of(1, 4)), Q.of((100 - p) * a + p * b + 1, 100), a + b, Q.of(p * a, 100)],
        worked(
          [
            step(
              "Find the other probability",
              "求另一个概率",
              `"Otherwise" has probability $100\\% - ${p}\\% = ${100 - p}\\%$.`,
              `“否则”的概率是 $100\\% - ${p}\\% = ${100 - p}\\%$。`,
            ),
            step(
              "Weight each payout",
              "给每种支付加权",
              `$${p / 100}(${a}) + ${(100 - p) / 100}(${b}) = \\frac{${p * a} + ${(100 - p) * b}}{100}$.`,
              `$${p / 100}(${a}) + ${(100 - p) / 100}(${b}) = \\frac{${p * a} + ${(100 - p) * b}}{100}$。`,
            ),
            step("Simplify", "化简", `$${fq(E, 100)}$.`, `$${fq(E, 100)}$。`),
          ],
          t(
            `The expected payout, $${E / 100}$, lies between $${Math.min(a, b)}$ and $${Math.max(a, b)}$, as an average of the two payouts must.`,
            `期望支付 $${E / 100}$ 在 $${Math.min(a, b)}$ 与 $${Math.max(a, b)}$ 之间，两种支付的平均值必然如此。`,
          ),
          [
            t(
              `This treats the two payouts as equally likely; they have probabilities $${p}\\%$ and $${100 - p}\\%$.`,
              `这里把两种支付当作等可能；它们的概率是 $${p}\\%$ 和 $${100 - p}\\%$。`,
            ),
            t(`This swaps the probabilities of the two payouts.`, `这里把两种支付的概率弄反了。`),
            t(`This adds the payouts; each is weighted by its probability.`, `这里把支付相加了；每种都要乘以它的概率。`),
            t(`This leaves out the payout of $\\$${b}$.`, `这里漏掉了 $${b}$ 美元的支付。`),
          ],
        ),
      );
    }
    const E = p * a + q * b + r * c;
    return ask(
      rng,
      `A variable takes the values $${a}$, $${b}$ and $${c}$ with probabilities $${p}\\%$, $${q}\\%$ and $${r}\\%$. What is its expected value?`,
      `一个变量取值 $${a}$、$${b}$、$${c}$，概率分别是 $${p}\\%$、$${q}\\%$、$${r}\\%$。期望值是多少？`,
      Q.of(p * a + q * b + r * c, 100),
      [Q.of(a + b + c, 3).add(Q.of(1, 7)), Q.of(p * a + q * b, 100), c, Q.of(p * a + q * b + r * c + 100, 100)],
      worked(
        [
          step(
            "Multiply each value by its probability",
            "每个值乘以它的概率",
            `$${p / 100}(${a}) = ${(p * a) / 100}$, $${q / 100}(${b}) = ${(q * b) / 100}$ and $${r / 100}(${c}) = ${(r * c) / 100}$.`,
            `$${p / 100}(${a}) = ${(p * a) / 100}$，$${q / 100}(${b}) = ${(q * b) / 100}$，$${r / 100}(${c}) = ${(r * c) / 100}$。`,
          ),
          step(
            "Add",
            "相加",
            `$${(p * a) / 100} + ${(q * b) / 100} + ${(r * c) / 100} = ${E / 100}$, that is $${Q.of(E, 100).toLatex()}$.`,
            `$${(p * a) / 100} + ${(q * b) / 100} + ${(r * c) / 100} = ${E / 100}$，即 $${Q.of(E, 100).toLatex()}$。`,
          ),
        ],
        t(
          `The probabilities add to $${p}\\% + ${q}\\% + ${r}\\% = 100\\%$, and $${E / 100}$ lies between the least value $${Math.min(a, b)}$ and the greatest $${c}$.`,
          `概率之和 $${p}\\% + ${q}\\% + ${r}\\% = 100\\%$，且 $${E / 100}$ 在最小值 $${Math.min(a, b)}$ 与最大值 $${c}$ 之间。`,
        ),
        [
          t(
            `This treats the three values as equally likely; they have different probabilities.`,
            `这里把三个值当作等可能；它们的概率各不相同。`,
          ),
          t(`This leaves out the value $${c}$, which has probability $${r}\\%$.`, `这里漏掉了概率为 $${r}\\%$ 的值 $${c}$。`),
          t(`This is the largest value, not the expected value.`, `这是最大值，不是期望值。`),
          t(`This is one more than the expected value $${E / 100}$.`, `这比期望值 $${E / 100}$ 多了 $1$。`),
        ],
      ),
    );
  }),
  spec("Problem-Solving With Expected Value", "解决期望值问题", ["expected-values-of-discrete-random-variables"], (rng, hard) => {
    const [n, prize, cost, w] = [rng.int(2, 10) * 10, rng.int(5, 40) * 5, rng.int(2, 9), rng.int(1, 5)];
    if (!hard)
      return ask(
        rng,
        `A raffle sells $${n}$ tickets with one prize of $\\$${prize}$. What is the expected winnings of one ticket, in dollars, before its cost?`,
        `抽奖卖出 $${n}$ 张票，有一个 $${prize}$ 美元的奖。一张票的期望奖金（不计成本）是多少美元？`,
        Q.of(prize, n),
        [prize, Q.of(prize, n).add(Q.of(1)), Q.of(1, n), n],
        worked(
          [
            step(
              "Find the chance of winning",
              "求中奖概率",
              `One of the $${n}$ tickets wins, so the chance is $\\frac{1}{${n}}$.`,
              `$${n}$ 张票中有一张中奖，概率是 $\\frac{1}{${n}}$。`,
            ),
            step(
              "Multiply",
              "相乘",
              `$\\frac{1}{${n}} \\cdot ${prize} + \\frac{${n - 1}}{${n}} \\cdot 0 = ${fq(prize, n)}$.`,
              `$\\frac{1}{${n}} \\cdot ${prize} + \\frac{${n - 1}}{${n}} \\cdot 0 = ${fq(prize, n)}$。`,
            ),
          ],
          t(
            `All $${n}$ tickets together win $\\$${prize}$, so on average each ticket wins $\\frac{${prize}}{${n}}$ dollars.`,
            `$${n}$ 张票合计赢得 $${prize}$ 美元，所以平均每张票赢 $\\frac{${prize}}{${n}}$ 美元。`,
          ),
          [
            t(
              `This is the prize itself; a ticket wins it only with probability $\\frac{1}{${n}}$.`,
              `这是奖金本身；一张票只有 $\\frac{1}{${n}}$ 的概率赢得它。`,
            ),
            t(`This is one dollar more than $\\frac{${prize}}{${n}}$.`, `这比 $\\frac{${prize}}{${n}}$ 多了一美元。`),
            t(`This is the chance of winning, not the expected winnings.`, `这是中奖概率，不是期望奖金。`),
            t(`This is the number of tickets.`, `这是票的数量。`),
          ],
        ),
      );
    const [P, C] = [prize * w, cost * n];
    return ask(
      rng,
      `A game costs $\\$${cost}$ to play and pays $\\$${prize}$ with probability $\\frac{${w}}{${n}}$. What is the expected net gain per play, in dollars?`,
      `玩一次游戏要 $${cost}$ 美元，以 $\\frac{${w}}{${n}}$ 的概率付 $${prize}$ 美元。每玩一次的期望净收益是多少美元？`,
      Q.of(prize * w - cost * n, n),
      [Q.of(prize * w, n), Q.of(prize * w + cost * n, n), Q.of(prize - cost, n), Q.of(prize * w - cost * n + n, n)],
      worked(
        [
          step(
            "Find the expected payout",
            "求期望支付",
            `$\\frac{${w}}{${n}} \\cdot ${prize} = \\frac{${P}}{${n}}$.`,
            `$\\frac{${w}}{${n}} \\cdot ${prize} = \\frac{${P}}{${n}}$。`,
          ),
          step(
            "Subtract the cost",
            "减去成本",
            `The cost is paid every time: $\\frac{${P}}{${n}} - ${cost} = \\frac{${P} - ${C}}{${n}} = ${Q.of(P - C, n).toLatex()}$.`,
            `每次都要付成本：$\\frac{${P}}{${n}} - ${cost} = \\frac{${P} - ${C}}{${n}} = ${Q.of(P - C, n).toLatex()}$。`,
          ),
        ],
        t(
          `Over $${n}$ plays, about $${w}$ win and pay $${P}$ in all, while the plays cost $${C}$; the net $${P - C}$ shared over $${n}$ plays gives the same.`,
          `玩 $${n}$ 次，约有 $${w}$ 次中奖，共得 $${P}$，而成本是 $${C}$；净额 $${P - C}$ 平均到 $${n}$ 次，结果相同。`,
        ),
        [
          t(`This is the expected payout before the cost is taken off.`, `这是未扣成本的期望支付。`),
          t(`This adds the cost; it is paid, so it is subtracted.`, `这里加上了成本；成本是付出的，应当减去。`),
          t(
            `This subtracts the cost from the prize before weighting; the cost is paid on every play, win or lose.`,
            `这里先用奖金减成本再加权；但无论输赢每次都要付成本。`,
          ),
          t(`This is one dollar more than the expected net gain.`, `这比期望净收益多了一美元。`),
        ],
      ),
    );
  }),
  spec("Counting Independent Choices", "计算独立选择数", ["the-rules-of-sum-and-product"], (rng, hard) => {
    const [a, b, c, d] = [rng.int(2, 9), rng.int(2, 9), rng.int(2, 9), rng.int(2, 5)];
    const out = Math.min(d, a - 1);
    if (!hard)
      return ask(
        rng,
        `A menu has $${a}$ soups, $${b}$ mains and $${c}$ desserts. How many meals with one of each are possible?`,
        `菜单有 $${a}$ 种汤、$${b}$ 种主菜、$${c}$ 种甜点。各选一种的搭配有多少种？`,
        a * b * c,
        [a + b + c, a * b + c, a * b, a * b * c + 1],
        worked(
          [
            step(
              "Use the product rule",
              "利用乘法原理",
              `Each soup goes with each main and each dessert, so the numbers of choices multiply.`,
              `每种汤都能与每种主菜、每种甜点搭配，所以选择数相乘。`,
            ),
            step("Multiply", "相乘", `$${a} \\cdot ${b} \\cdot ${c} = ${a * b * c}$.`, `$${a} \\cdot ${b} \\cdot ${c} = ${a * b * c}$。`),
          ],
          t(
            `For one soup there are $${b} \\cdot ${c} = ${b * c}$ meals, and the $${a}$ soups give $${a}$ times as many.`,
            `一种汤有 $${b} \\cdot ${c} = ${b * c}$ 种搭配，$${a}$ 种汤就是它的 $${a}$ 倍。`,
          ),
          [
            t(
              `This adds the choices; that counts picking one dish, not one of each.`,
              `这里把选择数相加了；那是只选一道菜的数目，而不是各选一种。`,
            ),
            t(`This adds the desserts instead of multiplying by them.`, `这里把甜点数加上了，而不是乘上。`),
            t(`This leaves out the desserts.`, `这里漏掉了甜点。`),
            t(
              `This is one more than $${a} \\cdot ${b} \\cdot ${c} = ${a * b * c}$.`,
              `这比 $${a} \\cdot ${b} \\cdot ${c} = ${a * b * c}$ 多了 $1$。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `A menu has $${a}$ soups, $${b}$ mains and $${c}$ desserts, and $${out}$ of the soups are not available today. How many meals with one of each are possible?`,
      `菜单有 $${a}$ 种汤、$${b}$ 种主菜、$${c}$ 种甜点，其中 $${out}$ 种汤今天没有。各选一种的搭配有多少种？`,
      (a - out) * b * c,
      [a * b * c, (a - out) * b, a - out + b + c, a * b * c - out],
      worked(
        [
          step(
            "Count the soups",
            "数可选的汤",
            `$${a} - ${out} = ${a - out}$ soups are available.`,
            `可选的汤有 $${a} - ${out} = ${a - out}$ 种。`,
          ),
          step(
            "Multiply",
            "相乘",
            `$${a - out} \\cdot ${b} \\cdot ${c} = ${(a - out) * b * c}$.`,
            `$${a - out} \\cdot ${b} \\cdot ${c} = ${(a - out) * b * c}$。`,
          ),
        ],
        t(
          `All $${a * b * c}$ meals less the $${out} \\cdot ${b} \\cdot ${c} = ${out * b * c}$ that use a missing soup: $${a * b * c} - ${out * b * c} = ${(a - out) * b * c}$.`,
          `全部 $${a * b * c}$ 种搭配减去用到缺货汤的 $${out} \\cdot ${b} \\cdot ${c} = ${out * b * c}$ 种：$${a * b * c} - ${out * b * c} = ${(a - out) * b * c}$。`,
        ),
        [
          t(`This counts the soups that are not available.`, `这里把缺货的汤也算进去了。`),
          t(`This leaves out the desserts.`, `这里漏掉了甜点。`),
          t(`This adds the choices; one of each multiplies them.`, `这里把选择数相加了；各选一种应相乘。`),
          t(
            `This removes only $${out}$ meals; each missing soup removes $${b} \\cdot ${c} = ${b * c}$ meals.`,
            `这里只去掉了 $${out}$ 种搭配；每种缺货的汤会去掉 $${b} \\cdot ${c} = ${b * c}$ 种。`,
          ),
        ],
      ),
    );
  }),
  spec("Counting Character Codes", "计算字符编码数", ["permutations-with-repetition"], (rng, hard) => {
    const [l, d, a, b] = [rng.int(1, 3), rng.int(1, 4), rng.int(3, 9), rng.int(3, 9)];
    const P = (x: number, e: number) => (e === 1 ? `${x}` : `${x}^{${e}}`);
    if (!hard) {
      const ans = a ** l * b ** d;
      return ask(
        rng,
        `A code has $${l}$ letters chosen from $${a}$ letters, followed by $${d}$ digits chosen from $${b}$ digits. Characters may repeat. How many codes are possible?`,
        `编码由 $${a}$ 个字母中选的 $${l}$ 个字母和 $${b}$ 个数字中选的 $${d}$ 个数字组成，可以重复。共有多少种编码？`,
        a ** l * b ** d,
        [a * l * b * d, a ** l + b ** d, (a * b) ** (l + d), a ** d * b ** l === a ** l * b ** d ? a ** l * b ** d + 1 : a ** d * b ** l],
        worked(
          [
            step(
              "Count the letter part",
              "数字母部分",
              `Each of the $${l}$ letter places has $${a}$ options: $${P(a, l)} = ${a ** l}$.`,
              `$${l}$ 个字母位每个都有 $${a}$ 种选择：$${P(a, l)} = ${a ** l}$。`,
            ),
            step(
              "Count the digit part",
              "数数字部分",
              `Each of the $${d}$ digit places has $${b}$ options: $${P(b, d)} = ${b ** d}$.`,
              `$${d}$ 个数字位每个都有 $${b}$ 种选择：$${P(b, d)} = ${b ** d}$。`,
            ),
            step("Multiply", "相乘", `$${a ** l} \\cdot ${b ** d} = ${ans}$.`, `$${a ** l} \\cdot ${b ** d} = ${ans}$。`),
          ],
          t(
            `Each of the $${a ** l}$ letter parts can be followed by any of the $${b ** d}$ digit parts, so the counts multiply.`,
            `$${a ** l}$ 种字母部分中的每一种后面都可以接 $${b ** d}$ 种数字部分中的任一种，所以相乘。`,
          ),
          [
            t(
              `This multiplies the option counts by the numbers of places; each place multiplies by its options again.`,
              `这里用选择数乘位数；每多一位就要再乘一次选择数。`,
            ),
            t(
              `This adds the two parts; every letter part goes with every digit part, so they multiply.`,
              `这里把两部分相加了；每种字母部分都可与每种数字部分搭配，应相乘。`,
            ),
            t(
              `This gives every place $${a} \\cdot ${b}$ options; a letter place has $${a}$ and a digit place $${b}$.`,
              `这里让每一位都有 $${a} \\cdot ${b}$ 种选择；字母位有 $${a}$ 种，数字位有 $${b}$ 种。`,
            ),
            a ** d * b ** l === ans
              ? t(`This is one more than $${ans}$.`, `这比 $${ans}$ 多了 $1$。`)
              : t(
                  `This swaps the numbers of places, with $${d}$ letters and $${l}$ digits.`,
                  `这里把位数弄反了，成了 $${d}$ 个字母、$${l}$ 个数字。`,
                ),
          ],
        ),
      );
    }
    const ans = a ** (l + 1) * b * (b - 1);
    return ask(
      rng,
      `A code has $${l + 1}$ letters chosen from $${a}$ letters, followed by $2$ different digits chosen from $${b}$ digits. Letters may repeat. How many codes are possible?`,
      `编码由 $${a}$ 个字母中选的 $${l + 1}$ 个字母（可重复）和 $${b}$ 个数字中选的 $2$ 个不同数字组成。共有多少种编码？`,
      a ** (l + 1) * b * (b - 1),
      [a ** (l + 1) * b * b, a ** (l + 1) + b * (b - 1), a * (l + 1) * b * (b - 1), a ** (l + 1) * b * (b - 1) + 1],
      worked(
        [
          step(
            "Count the letters",
            "数字母部分",
            `Letters may repeat: $${P(a, l + 1)} = ${a ** (l + 1)}$.`,
            `字母可重复：$${P(a, l + 1)} = ${a ** (l + 1)}$。`,
          ),
          step(
            "Count the digits",
            "数数字部分",
            `The first digit has $${b}$ options and the second, which must differ, has $${b - 1}$: $${b} \\cdot ${b - 1} = ${b * (b - 1)}$.`,
            `第一个数字有 $${b}$ 种选择，第二个必须不同，有 $${b - 1}$ 种：$${b} \\cdot ${b - 1} = ${b * (b - 1)}$。`,
          ),
          step(
            "Multiply",
            "相乘",
            `$${a ** (l + 1)} \\cdot ${b * (b - 1)} = ${ans}$.`,
            `$${a ** (l + 1)} \\cdot ${b * (b - 1)} = ${ans}$。`,
          ),
        ],
        t(
          `Of the $${b}^2 = ${b * b}$ digit pairs, the $${b}$ with a repeated digit are not allowed, leaving $${b * b - b} = ${b} \\cdot ${b - 1}$.`,
          `$${b}^2 = ${b * b}$ 个数字对中，有 $${b}$ 个两数字相同，不允许，剩 $${b * b - b} = ${b} \\cdot ${b - 1}$ 个。`,
        ),
        [
          t(
            `This lets the two digits be the same; the second has only $${b - 1}$ options.`,
            `这里允许两个数字相同；第二个只有 $${b - 1}$ 种选择。`,
          ),
          t(`This adds the two parts; they multiply.`, `这里把两部分相加了；应相乘。`),
          t(
            `This multiplies $${a}$ by the number of letters; the letter part is $${P(a, l + 1)}$.`,
            `这里用 $${a}$ 乘字母个数；字母部分应为 $${P(a, l + 1)}$。`,
          ),
          t(`This is one more than $${ans}$.`, `这比 $${ans}$ 多了 $1$。`),
        ],
      ),
    );
  }),
  spec("Counting Permutations", "计算排列数", ["permutations"], (rng, hard) => {
    const [n, k, m] = [rng.int(5, 20), rng.int(2, 3), rng.int(3, 6)];
    const nPk = k === 2 ? n * (n - 1) : n * (n - 1) * (n - 2);
    const kf = k === 2 ? 2 : 6;
    if (!hard) {
      const chain = k === 2 ? `${n} \\cdot ${n - 1}` : `${n} \\cdot ${n - 1} \\cdot ${n - 2}`;
      return ask(
        rng,
        `In how many ways can $${n}$ runners take the top $${k}$ places?`,
        `$${n}$ 名选手争前 $${k}$ 名，有多少种结果？`,
        nPk,
        [n ** k, Q.of(nPk, k === 2 ? 2 : 6), n * k, nPk + 1],
        worked(
          [
            step(
              "Fill the places in order",
              "依次确定名次",
              `First place can go to any of $${n}$ runners, second to any of the other $${n - 1}$${k === 3 ? `, and third to any of the remaining $${n - 2}$` : ""}.`,
              `第一名可以是 $${n}$ 人中任一人，第二名是其余 $${n - 1}$ 人中任一人${k === 3 ? `，第三名是剩下 $${n - 2}$ 人中任一人` : ""}。`,
            ),
            step("Multiply", "相乘", `$${chain} = ${nPk}$.`, `$${chain} = ${nPk}$。`),
          ],
          t(
            `Order matters here: the $${Q.of(nPk, kf).toLatex()}$ groups of $${k}$ runners can each finish in $${k}! = ${kf}$ orders, and $${Q.of(nPk, kf).toLatex()} \\cdot ${kf} = ${nPk}$.`,
            `这里顺序有关：$${k}$ 人一组共 $${Q.of(nPk, kf).toLatex()}$ 组，每组有 $${k}! = ${kf}$ 种名次顺序，$${Q.of(nPk, kf).toLatex()} \\cdot ${kf} = ${nPk}$。`,
          ),
          [
            t(`This lets one runner take more than one place.`, `这里允许同一名选手占多个名次。`),
            t(`This divides by $${k}!$, which counts groups; the places are in order.`, `这里除以了 $${k}!$，那是组合数；名次是有顺序的。`),
            t(`This multiplies $${n}$ by the number of places.`, `这里用 $${n}$ 乘名次数。`),
            t(`This is one more than $${chain} = ${nPk}$.`, `这比 $${chain} = ${nPk}$ 多了 $1$。`),
          ],
        ),
      );
    }
    const f = [1, 1, 2, 6, 24, 120, 720][m] ?? 1;
    const [enA, enB, zhA, zhB] = rng.pick([
      ["books", "magazines", "本不同的书", "本不同的杂志"],
      ["photos", "maps", "张不同的照片", "张不同的地图"],
      ["cups", "plates", "个不同的杯子", "个不同的盘子"],
      ["novels", "atlases", "本不同的小说", "本不同的地图册"],
    ] as const);
    return ask(
      rng,
      `In how many ways can $${m}$ different ${enA} and $${k}$ different ${enB} be arranged in a row if all the ${enA} must come first?`,
      `$${m}$ ${zhA}和 $${k}$ ${zhB}排成一行，前者都要排在前面，有多少种排法？`,
      f * (k === 2 ? 2 : 6),
      [f + (k === 2 ? 2 : 6), f, (m + k) * f, f * (k === 2 ? 2 : 6) + 1],
      worked(
        [
          step(
            "Split the row",
            "分段",
            `The first $${m}$ places hold the ${enA} and the last $${k}$ hold the ${enB}.`,
            `前 $${m}$ 个位置放${zhA.replace(/^(本|张|个)不同的/, "")}，后 $${k}$ 个位置放${zhB.replace(/^(本|张|个)不同的/, "")}。`,
          ),
          step(
            "Arrange each part",
            "各段排列",
            `The ${enA} can be ordered in $${m}! = ${f}$ ways and the ${enB} in $${k}! = ${kf}$ ways.`,
            `前者有 $${m}! = ${f}$ 种排法，后者有 $${k}! = ${kf}$ 种排法。`,
          ),
          step("Multiply", "相乘", `$${f} \\cdot ${kf} = ${f * kf}$.`, `$${f} \\cdot ${kf} = ${f * kf}$。`),
        ],
        t(
          `Every order of the ${enA} can be paired with every order of the ${enB}, so the counts multiply.`,
          `前者的每种排法都能与后者的每种排法搭配，所以相乘。`,
        ),
        [
          t(
            `This adds the two counts; each order of one part goes with each order of the other, so they multiply.`,
            `这里把两个数相加了；一段的每种排法都与另一段的每种排法搭配，应相乘。`,
          ),
          t(`This leaves out the $${k}! = ${kf}$ orders of the ${enB}.`, `这里漏掉了后者的 $${k}! = ${kf}$ 种排法。`),
          t(
            `This multiplies by the number of items, $${m + k}$; the second part has $${k}! = ${kf}$ orders.`,
            `这里乘的是物品总数 $${m + k}$；后一段有 $${k}! = ${kf}$ 种排法。`,
          ),
          t(`This is one more than $${f} \\cdot ${kf} = ${f * kf}$.`, `这比 $${f} \\cdot ${kf} = ${f * kf}$ 多了 $1$。`),
        ],
      ),
    );
  }),
  spec("Counting Combinations", "计算组合数", ["combinations"], (rng, hard) => {
    const [n, m, all] = [rng.int(5, 14), rng.int(4, 10), rng.int(6, 35)];
    const c2 = (x: number) => (x * (x - 1)) / 2;
    if (!hard)
      return ask(
        rng,
        `How many different groups of $2$ can be chosen from $${all}$ people?`,
        `从 $${all}$ 人中选 $2$ 人，有多少种不同的组合？`,
        c2(all),
        [all * (all - 1), 2 * all, all, c2(all) + 1],
        worked(
          [
            step(
              "Count ordered picks",
              "数有序选法",
              `Picking a first and a second person: $${all} \\cdot ${all - 1} = ${all * (all - 1)}$ ways.`,
              `先选一人再选一人：$${all} \\cdot ${all - 1} = ${all * (all - 1)}$ 种。`,
            ),
            step(
              "Remove the order",
              "去掉顺序",
              `Each group of $2$ was counted twice, once in each order: $\\frac{${all * (all - 1)}}{2} = ${c2(all)}$.`,
              `每组 $2$ 人按两种顺序各算了一次：$\\frac{${all * (all - 1)}}{2} = ${c2(all)}$。`,
            ),
          ],
          t(
            `Each person pairs with the $${all - 1}$ others, giving $${all} \\cdot ${all - 1}$ pairings, and each group is one pairing seen from both people: $\\binom{${all}}{2} = ${c2(all)}$.`,
            `每人与其他 $${all - 1}$ 人配对，共 $${all} \\cdot ${all - 1}$ 次，每组被两人各算一次：$\\binom{${all}}{2} = ${c2(all)}$。`,
          ),
          [
            t(
              `This counts ordered pairs; in a group, the order does not matter, so divide by $2$.`,
              `这是有序对的个数；组合不计顺序，应除以 $2$。`,
            ),
            t(`This doubles the number of people; it is not a count of pairs.`, `这里把人数加倍了；这不是配对数。`),
            t(`This is the number of people, not of groups.`, `这是人数，不是组数。`),
            t(
              `This is one more than $\\frac{${all}(${all - 1})}{2} = ${c2(all)}$.`,
              `这比 $\\frac{${all}(${all - 1})}{2} = ${c2(all)}$ 多了 $1$。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `A team is formed with $2$ of $${n}$ juniors and $2$ of $${m}$ seniors. How many different teams are possible?`,
      `从 $${n}$ 名三年级学生中选 $2$ 人，从 $${m}$ 名四年级学生中选 $2$ 人组队。有多少种不同的队伍？`,
      c2(n) * c2(m),
      [c2(n) + c2(m), c2(n + m), n * (n - 1) * m * (m - 1), c2(n) * c2(m) + 1],
      worked(
        [
          step(
            "Choose the juniors",
            "选三年级学生",
            `$\\binom{${n}}{2} = \\frac{${n} \\cdot ${n - 1}}{2} = ${c2(n)}$.`,
            `$\\binom{${n}}{2} = \\frac{${n} \\cdot ${n - 1}}{2} = ${c2(n)}$。`,
          ),
          step(
            "Choose the seniors",
            "选四年级学生",
            `$\\binom{${m}}{2} = \\frac{${m} \\cdot ${m - 1}}{2} = ${c2(m)}$.`,
            `$\\binom{${m}}{2} = \\frac{${m} \\cdot ${m - 1}}{2} = ${c2(m)}$。`,
          ),
          step("Multiply", "相乘", `$${c2(n)} \\cdot ${c2(m)} = ${c2(n) * c2(m)}$.`, `$${c2(n)} \\cdot ${c2(m)} = ${c2(n) * c2(m)}$。`),
        ],
        t(
          `Every pair of juniors can join every pair of seniors, so the two counts multiply.`,
          `每一对三年级学生都能与每一对四年级学生组队，所以两数相乘。`,
        ),
        [
          t(`This adds the two counts; a team needs both pairs, so they multiply.`, `这里把两个数相加了；一个队两对都要，应相乘。`),
          t(
            `This chooses $2$ from everyone; the team needs $2$ juniors and $2$ seniors.`,
            `这里从全体中选 $2$ 人；队伍需要 $2$ 名三年级和 $2$ 名四年级学生。`,
          ),
          t(`This counts ordered picks; divide each pair by $2$.`, `这里按有序选法计数；每一对都应除以 $2$。`),
          t(
            `This is one more than $${c2(n)} \\cdot ${c2(m)} = ${c2(n) * c2(m)}$.`,
            `这比 $${c2(n)} \\cdot ${c2(m)} = ${c2(n) * c2(m)}$ 多了 $1$。`,
          ),
        ],
      ),
    );
  }),
  spec("Counting Overlapping Sets", "计算重叠的集合", ["the-union-of-sets", "counting-members-from-venn-data"], (rng, hard) => {
    const [a, b, o, n] = [rng.int(12, 30), rng.int(12, 30), rng.int(2, 10), rng.int(5, 20)];
    if (!hard)
      return ask(
        rng,
        `Set $A$ has $${a}$ elements, set $B$ has $${b}$ elements and they share $${o}$. How many elements are in $A$ only?`,
        `集合 $A$ 有 $${a}$ 个元素，集合 $B$ 有 $${b}$ 个元素，公共元素 $${o}$ 个。只在 $A$ 中的元素有多少个？`,
        a - o,
        [a, a + b - o, b - o === a - o ? a - o + 1 : b - o, a + o],
        worked(
          [
            step(
              "Split A",
              "拆分 A",
              `The $${a}$ elements of $A$ are those in $B$ as well and those in $A$ only.`,
              `$A$ 的 $${a}$ 个元素分为同时在 $B$ 中的和只在 $A$ 中的。`,
            ),
            step(
              "Subtract",
              "相减",
              `$${o}$ are shared, so $${a} - ${o} = ${a - o}$ are in $A$ only.`,
              `公共元素 $${o}$ 个，所以只在 $A$ 中的有 $${a} - ${o} = ${a - o}$ 个。`,
            ),
          ],
          t(`$${a - o} + ${o} = ${a}$, all of $A$.`, `$${a - o} + ${o} = ${a}$，正是 $A$ 的全部。`),
          [
            t(`This includes the $${o}$ shared elements.`, `这里包括了 $${o}$ 个公共元素。`),
            t(`This is the number in $A$ or $B$.`, `这是在 $A$ 或 $B$ 中的元素个数。`),
            b - o === a - o
              ? t(`This is one more than $${a} - ${o} = ${a - o}$.`, `这比 $${a} - ${o} = ${a - o}$ 多了 $1$。`)
              : t(`This is the number in $B$ only.`, `这是只在 $B$ 中的元素个数。`),
            t(`This adds the shared elements; they are taken away.`, `这里加上了公共元素；应当减去。`),
          ],
        ),
      );
    const total = a + b - o + n;
    return ask(
      rng,
      `Of $${total}$ students, $${a}$ take art, $${b}$ take music and $${n}$ take neither. How many take both?`,
      `$${total}$ 名学生中，$${a}$ 人上美术，$${b}$ 人上音乐，$${n}$ 人都不上。两门都上的有多少人？`,
      o,
      [o + n, a + b - total, total - a, o + 1],
      worked(
        [
          step(
            "Count at least one",
            "求至少上一门的人数",
            `$${total} - ${n} = ${total - n}$ take art or music.`,
            `$${total} - ${n} = ${total - n}$ 人上美术或音乐。`,
          ),
          step(
            "Use the union",
            "利用并集",
            `With $x$ taking both, $${a} + ${b} - x = ${total - n}$, so $x = ${a + b} - ${total - n} = ${o}$.`,
            `设两门都上的有 $x$ 人，$${a} + ${b} - x = ${total - n}$，所以 $x = ${a + b} - ${total - n} = ${o}$。`,
          ),
        ],
        t(
          `Art only $${a - o}$, music only $${b - o}$, both $${o}$ and neither $${n}$: $${a - o} + ${b - o} + ${o} + ${n} = ${total}$.`,
          `只上美术 $${a - o}$，只上音乐 $${b - o}$，两门都上 $${o}$，都不上 $${n}$：$${a - o} + ${b - o} + ${o} + ${n} = ${total}$。`,
        ),
        [
          t(`This adds the $${n}$ who take neither to the overlap.`, `这里把都不上的 $${n}$ 人加到了重叠部分。`),
          t(
            `This forgets to remove the $${n}$ who take neither before comparing with the total.`,
            `这里在与总数比较前，忘了去掉都不上的 $${n}$ 人。`,
          ),
          t(`This is the number who do not take art.`, `这是不上美术的人数。`),
          t(`This is one more than $${a + b} - ${total - n} = ${o}$.`, `这比 $${a + b} - ${total - n} = ${o}$ 多了 $1$。`),
        ],
      ),
    );
  }),
  spec("Identifying Possible Set Sizes", "判断可能的集合大小", ["the-union-of-sets"], (rng, hard) => {
    const [a, b] = [rng.int(5, 15), rng.int(16, 30)];
    if (!hard)
      return ask(
        rng,
        `Set $A$ has $${a}$ elements and set $B$ has $${b}$ elements. What is the greatest possible number of elements in both sets?`,
        `集合 $A$ 有 $${a}$ 个元素，集合 $B$ 有 $${b}$ 个元素。同时在两个集合中的元素最多有多少个？`,
        a,
        [b, a + b, b - a, a - 1],
        worked(
          [
            step(
              "Find a bound",
              "找上界",
              `Every element in both sets is in $A$, so there are at most $${a}$.`,
              `同时在两个集合中的元素都在 $A$ 中，所以至多 $${a}$ 个。`,
            ),
            step(
              "Show it can happen",
              "说明可以取到",
              `If all $${a}$ elements of $A$ are among the $${b}$ of $B$, then all $${a}$ are in both.`,
              `若 $A$ 的 $${a}$ 个元素都在 $B$ 的 $${b}$ 个元素中，则这 $${a}$ 个都在两个集合中。`,
            ),
          ],
          t(
            `$${a} < ${b}$, so $A$ fits inside $B$, and the overlap cannot be bigger than $A$ itself.`,
            `$${a} < ${b}$，所以 $A$ 可以包含在 $B$ 中，而重叠部分不会比 $A$ 本身大。`,
          ),
          [
            t(
              `$A$ has only $${a}$ elements, so no more than $${a}$ can be in both.`,
              `$A$ 只有 $${a}$ 个元素，所以同时在两集合中的不超过 $${a}$ 个。`,
            ),
            t(`This is the most the union could have, not the overlap.`, `这是并集最多的元素个数，不是重叠部分。`),
            t(`This is how many elements of $B$ are left over when $A$ lies inside it.`, `这是 $A$ 包含在 $B$ 中时 $B$ 剩下的元素个数。`),
            t(`All $${a}$ can be shared, when $A$ lies inside $B$.`, `当 $A$ 包含在 $B$ 中时，$${a}$ 个都可以是公共元素。`),
          ],
        ),
      );
    return ask(
      rng,
      `Set $A$ has $${a}$ elements and set $B$ has $${b}$ elements. What is the least possible number of elements in the union of $A$ and $B$?`,
      `集合 $A$ 有 $${a}$ 个元素，集合 $B$ 有 $${b}$ 个元素。$A$ 与 $B$ 的并集最少有多少个元素？`,
      b,
      [a, a + b, b - a, b + 1],
      worked(
        [
          step(
            "Find a bound",
            "找下界",
            `The union contains all of $B$, so it has at least $${b}$ elements.`,
            `并集包含 $B$ 的全部，所以至少有 $${b}$ 个元素。`,
          ),
          step(
            "Show it can happen",
            "说明可以取到",
            `If $A$ lies inside $B$, the union is just $B$, with $${b}$ elements.`,
            `若 $A$ 包含在 $B$ 中，并集就是 $B$，有 $${b}$ 个元素。`,
          ),
        ],
        t(
          `$|A \\cup B| = ${a} + ${b} - |A \\cap B|$, and the overlap is at most $${a}$, so the union is at least $${a + b} - ${a} = ${b}$.`,
          `$|A \\cup B| = ${a} + ${b} - |A \\cap B|$，重叠至多 $${a}$ 个，所以并集至少 $${a + b} - ${a} = ${b}$ 个。`,
        ),
        [
          t(
            `The union contains all $${b}$ elements of $B$, so it cannot have only $${a}$.`,
            `并集包含 $B$ 的全部 $${b}$ 个元素，不可能只有 $${a}$ 个。`,
          ),
          t(`This is the greatest possible union, when the sets share nothing.`, `这是两集合没有公共元素时并集的最大值。`),
          t(`The union contains all of $B$, so it has at least $${b}$ elements.`, `并集包含 $B$ 的全部，至少有 $${b}$ 个元素。`),
          t(`$${b}$ is possible, when $A$ lies inside $B$.`, `当 $A$ 包含在 $B$ 中时，$${b}$ 是可以取到的。`),
        ],
      ),
    );
  }),
  spec("Estimating a Population Mean", "估计总体平均数", ["estimation-from-samples"], (rng, hard) => {
    const [n, k, m, e] = [rng.int(2, 10) * 50, rng.int(1, 9), rng.int(2, 12), rng.int(1, 5)];
    if (!hard) {
      const H = n * 20;
      const ans = (2 * k + 1) * n * 10;
      return ask(
        rng,
        `In a random sample of $${n}$ households, the mean number of pets is $${k}.5$. Which is the best estimate of the total number of pets in a town of $${n * 20}$ households?`,
        `随机抽取 $${n}$ 户，平均每户养宠物 $${k}.5$ 只。在有 $${n * 20}$ 户的城镇中，宠物总数的最佳估计是多少？`,
        (2 * k + 1) * n * 10,
        [k * n * 20, (2 * k + 1) * n, (2 * k + 1) * n * 20, (2 * k + 1) * n * 10 + n],
        worked(
          [
            step(
              "Use the sample mean",
              "用样本平均数",
              `A random sample's mean estimates the town's mean: about $${k}.5$ pets per household.`,
              `随机样本的平均数可以估计全镇的平均数：每户约 $${k}.5$ 只。`,
            ),
            step("Scale up", "按比例放大", `$${k}.5 \\times ${H} = ${ans}$.`, `$${k}.5 \\times ${H} = ${ans}$。`),
          ],
          t(`$\\frac{${ans}}{${H}} = ${k}.5$, the sample mean.`, `$\\frac{${ans}}{${H}} = ${k}.5$，正是样本平均数。`),
          [
            t(`This drops the $0.5$ from the mean.`, `这里丢掉了平均数中的 $0.5$。`),
            t(`This is $${k}.5 \\times ${2 * n}$; the town has $${H}$ households.`, `这是 $${k}.5 \\times ${2 * n}$；全镇有 $${H}$ 户。`),
            t(`This uses $${2 * k + 1}$ pets per household, twice the mean.`, `这里按每户 $${2 * k + 1}$ 只计算，是平均数的两倍。`),
            t(`This is $${n}$ more than $${k}.5 \\times ${H} = ${ans}$.`, `这比 $${k}.5 \\times ${H} = ${ans}$ 多了 $${n}$。`),
          ],
        ),
      );
    }
    const M = m * 10;
    return askText(
      rng,
      `A random sample gives a mean of $${m * 10}$ with a margin of error of $${e}$. Which interval is the plausible range of the population mean?`,
      `随机样本的平均数是 $${m * 10}$，误差范围是 $${e}$。总体平均数的合理范围是哪个区间？`,
      opt(`${m * 10 - e} \\text{ to } ${m * 10 + e}`),
      [
        opt(`${m * 10} \\text{ to } ${m * 10 + e}`),
        opt(`${m * 10 - e} \\text{ to } ${m * 10}`),
        opt(`${m * 10 - 2 * e} \\text{ to } ${m * 10 + 2 * e}`),
        opt(`${m * 10 - e - 1} \\text{ to } ${m * 10 + e + 1}`),
      ],
      worked(
        [
          step(
            "Read the margin of error",
            "理解误差范围",
            `A margin of error of $${e}$ means the population mean is plausibly within $${e}$ of the sample mean, on either side.`,
            `误差范围 $${e}$ 表示总体平均数可能在样本平均数两侧各 $${e}$ 以内。`,
          ),
          step(
            "Find the ends",
            "求端点",
            `$${M} - ${e} = ${M - e}$ and $${M} + ${e} = ${M + e}$.`,
            `$${M} - ${e} = ${M - e}$，$${M} + ${e} = ${M + e}$。`,
          ),
        ],
        t(
          `The interval from $${M - e}$ to $${M + e}$ is centered on $${M}$ and has width $${2 * e} = 2 \\cdot ${e}$.`,
          `从 $${M - e}$ 到 $${M + e}$ 的区间以 $${M}$ 为中心，宽度为 $${2 * e} = 2 \\cdot ${e}$。`,
        ),
        [
          t(`This goes only above the mean; the margin applies on both sides.`, `这里只取了平均数上方；误差范围在两侧都适用。`),
          t(`This goes only below the mean; the margin applies on both sides.`, `这里只取了平均数下方；误差范围在两侧都适用。`),
          t(`This uses twice the margin of error on each side.`, `这里两侧各用了两倍的误差范围。`),
          t(`This widens each side by $1$ more than the margin of error $${e}$.`, `这里两侧都比误差范围 $${e}$ 多出 $1$。`),
        ],
      ),
    );
  }),
  spec("Applying the Empirical Rule", "应用经验法则", ["the-empirical-rule-for-the-normal-distribution"], (rng, hard) => {
    const [mu, s, n] = [rng.int(5, 20) * 5, rng.int(2, 10), rng.int(1, 10) * 400];
    if (!hard)
      return ask(
        rng,
        `A normal distribution has a mean of $${mu}$ and a standard deviation of $${s}$. About what percent of values lie between $${mu - s}$ and $${mu + s}$?`,
        `正态分布的平均数是 $${mu}$，标准差是 $${s}$。约百分之几的值在 $${mu - s}$ 和 $${mu + s}$ 之间？`,
        `68\\%`,
        [`34\\%`, `95\\%`, `99.7\\%`, `50\\%`],
        worked(
          [
            step(
              "Measure in standard deviations",
              "用标准差衡量",
              `$${mu - s} = ${mu} - ${s}$ and $${mu + s} = ${mu} + ${s}$, so the interval is within one standard deviation of the mean.`,
              `$${mu - s} = ${mu} - ${s}$，$${mu + s} = ${mu} + ${s}$，所以这个区间是平均数一个标准差以内。`,
            ),
            step(
              "Apply the empirical rule",
              "应用经验法则",
              `About $68\\%$ of a normal distribution lies within one standard deviation, $95\\%$ within two and $99.7\\%$ within three.`,
              `正态分布约 $68\\%$ 在一个标准差以内，$95\\%$ 在两个以内，$99.7\\%$ 在三个以内。`,
            ),
          ],
          t(
            `The two halves, from $${mu - s}$ to $${mu}$ and from $${mu}$ to $${mu + s}$, hold about $34\\%$ each, and $34\\% + 34\\% = 68\\%$.`,
            `两半，即 $${mu - s}$ 到 $${mu}$ 与 $${mu}$ 到 $${mu + s}$，各约 $34\\%$，$34\\% + 34\\% = 68\\%$。`,
          ),
          [
            t(`This is only one side of the mean, from $${mu}$ to $${mu + s}$.`, `这只是平均数一侧，从 $${mu}$ 到 $${mu + s}$。`),
            t(
              `This is for two standard deviations, $${mu - 2 * s}$ to $${mu + 2 * s}$.`,
              `这是两个标准差，即 $${mu - 2 * s}$ 到 $${mu + 2 * s}$ 的比例。`,
            ),
            t(
              `This is for three standard deviations, $${mu - 3 * s}$ to $${mu + 3 * s}$.`,
              `这是三个标准差，即 $${mu - 3 * s}$ 到 $${mu + 3 * s}$ 的比例。`,
            ),
            t(
              `$50\\%$ lies on one side of the mean; within one standard deviation is about $68\\%$.`,
              `$50\\%$ 在平均数的一侧；一个标准差以内约 $68\\%$。`,
            ),
          ],
        ),
      );
    const ans = (n * 25) / 1000;
    return ask(
      rng,
      `Scores on a test of $${n}$ students are normally distributed with a mean of $${mu}$ and a standard deviation of $${s}$. About how many students score above $${mu + 2 * s}$?`,
      `$${n}$ 名学生的成绩服从正态分布，平均数 $${mu}$，标准差 $${s}$。约多少名学生的成绩高于 $${mu + 2 * s}$？`,
      (n * 25) / 1000,
      [(n * 5) / 100, (n * 16) / 100, (n * 95) / 100, (n * 25) / 1000 + 5],
      worked(
        [
          step(
            "Measure in standard deviations",
            "用标准差衡量",
            `$${mu + 2 * s} = ${mu} + 2 \\cdot ${s}$, two standard deviations above the mean.`,
            `$${mu + 2 * s} = ${mu} + 2 \\cdot ${s}$，比平均数高两个标准差。`,
          ),
          step(
            "Find the tail",
            "求尾部比例",
            `About $95\\%$ lie within two standard deviations, so $5\\%$ lie outside, split evenly: $2.5\\%$ above.`,
            `约 $95\\%$ 在两个标准差以内，$5\\%$ 在外，两侧平分：上方 $2.5\\%$。`,
          ),
          step("Multiply", "相乘", `$0.025 \\times ${n} = ${ans}$.`, `$0.025 \\times ${n} = ${ans}$。`),
        ],
        t(
          `$${ans}$ above and $${ans}$ below make $${2 * ans}$, which is $5\\%$ of $${n}$; the other $${n - 2 * ans}$ are within two standard deviations.`,
          `上方 $${ans}$ 人、下方 $${ans}$ 人共 $${2 * ans}$ 人，是 $${n}$ 的 $5\\%$；其余 $${n - 2 * ans}$ 人在两个标准差以内。`,
        ),
        [
          t(`This counts both tails; only the scores above are asked for.`, `这里把两侧尾部都算了；题目只问高于的部分。`),
          t(`This is the share above one standard deviation, about $16\\%$.`, `这是高于一个标准差的比例，约 $16\\%$。`),
          t(`This is the number within two standard deviations.`, `这是两个标准差以内的人数。`),
          t(`This is $5$ more than $2.5\\%$ of $${n}$.`, `这比 $${n}$ 的 $2.5\\%$ 多了 $5$。`),
        ],
      ),
    );
  }),
];

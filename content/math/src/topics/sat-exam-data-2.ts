import { t } from "@ga/content";
import { Q } from "@ga/subject-math";

import type { ExamSpec } from "../exam.ts";
import { mc, spec, spr, step, worked } from "../exam.ts";

// SAT Math Prep, Problem-Solving and Data Analysis: percentages, percentage change, unit conversions, ratios and rates.

const items = [
  ["jacket", "夹克"],
  ["bicycle", "自行车"],
  ["printer", "打印机"],
  ["backpack", "背包"],
] as const;

/** satExamData2 are the exam-style questions on percentages, percentage change, unit conversions, ratios and rates. */
export const satExamData2: ExamSpec[] = [
  spec(
    "Finding Parts of Numbers From Percentages",
    "由百分比求数的一部分",
    ["finding-part-of-a-number-given-a-whole-and-a-percentage"],
    (rng, hard) => {
      const [p, n] = [rng.int(1, 19) * 5, rng.int(2, 40) * 20];
      const part = (p * n) / 100;
      const steps = [
        step("Write the percent as a decimal", "把百分数写成小数", `$${p}\\% = ${p / 100}$.`, `$${p}\\% = ${p / 100}$。`),
        step("Multiply", "相乘", `$${p / 100} \\times ${n} = ${part}$.`, `$${p / 100} \\times ${n} = ${part}$。`),
      ];
      if (!hard)
        return mc(
          rng,
          t(`What is $${p}\\%$ of $${n}$?`, `$${n}$ 的 $${p}\\%$ 是多少？`),
          part,
          [n - part + 1, p + n, part + 10],
          worked(
            steps,
            t(`$\\frac{${part}}{${n}} = ${p / 100}$, which is $${p}\\%$.`, `$\\frac{${part}}{${n}} = ${p / 100}$，即 $${p}\\%$。`),
            [
              t(
                `This is near the rest of the number, $${n} - ${part} = ${n - part}$, not $${p}\\%$ of it.`,
                `这接近剩下的部分 $${n} - ${part} = ${n - part}$，而不是它的 $${p}\\%$。`,
              ),
              t(`This adds the percent to the number instead of multiplying.`, `这是把百分数与这个数相加，而不是相乘。`),
              t(
                `This adds $10$ to the part; $${p}\\%$ of $${n}$ is exactly $${part}$.`,
                `这是在结果上加了 $10$；$${n}$ 的 $${p}\\%$ 恰好是 $${part}$。`,
              ),
            ],
          ),
        );
      return spr(
        t(
          `In a school of $${n}$ students, $${p}\\%$ walk to school. How many students do not walk to school?`,
          `一所有 $${n}$ 名学生的学校中，$${p}\\%$ 的学生步行上学。有多少学生不步行上学？`,
        ),
        n - part,
        [part, n, 100 - p],
        worked(
          [...steps, step("Subtract the walkers", "减去步行的人数", `$${n} - ${part} = ${n - part}$.`, `$${n} - ${part} = ${n - part}$。`)],
          t(
            `The others are $${100 - p}\\%$ of the school, and $${(100 - p) / 100} \\times ${n} = ${n - part}$.`,
            `其余学生占全校的 $${100 - p}\\%$，$${(100 - p) / 100} \\times ${n} = ${n - part}$。`,
          ),
          [
            t(`This is the number who walk.`, `这是步行上学的人数。`),
            t(`This is the whole school.`, `这是全校人数。`),
            t(`This is the percent who do not walk, not the number of students.`, `这是不步行的百分比，不是学生人数。`),
          ],
        ),
      );
    },
  ),
  spec("Expressing Ratios of Numbers as Percentages", "把数的比表示为百分比", ["finding-a-percentage-given-two-numbers"], (rng, hard) => {
    const [b, k] = [rng.pick([20, 40, 60, 80, 100, 200, 300, 400]), rng.int(1, 19)];
    const a = (b * k * 5) / 100;
    const ofB = (pc: number) => Q.of(b * pc, 100).toLatex();
    if (!hard) {
      const low = Math.max(1, k * 5 - 3);
      return mc(
        rng,
        t(`$${a}$ is what percent of $${b}$?`, `$${a}$ 是 $${b}$ 的百分之几？`),
        `${k * 5}\\%`,
        [`${100 - k * 5}\\%`, `${k * 5 + 10}\\%`, `${k * 5 + 5}\\%`, `${low}\\%`],
        worked(
          [
            step(
              "Divide the part by the whole",
              "部分除以整体",
              `$\\frac{${a}}{${b}} = ${(k * 5) / 100}$.`,
              `$\\frac{${a}}{${b}} = ${(k * 5) / 100}$。`,
            ),
            step(
              "Convert to a percent",
              "化为百分数",
              `$${(k * 5) / 100} \\times 100 = ${k * 5}$, so $${k * 5}\\%$.`,
              `$${(k * 5) / 100} \\times 100 = ${k * 5}$，即 $${k * 5}\\%$。`,
            ),
          ],
          t(
            `$${k * 5}\\%$ of $${b}$ is $${(k * 5) / 100} \\times ${b} = ${a}$.`,
            `$${b}$ 的 $${k * 5}\\%$ 是 $${(k * 5) / 100} \\times ${b} = ${a}$。`,
          ),
          [
            t(`This is the percent of $${b}$ that is not $${a}$.`, `这是 $${b}$ 中除去 $${a}$ 的部分所占的百分比。`),
            t(
              `$${k * 5 + 10}\\%$ of $${b}$ is $${ofB(k * 5 + 10)}$, not $${a}$.`,
              `$${b}$ 的 $${k * 5 + 10}\\%$ 是 $${ofB(k * 5 + 10)}$，不是 $${a}$。`,
            ),
            t(
              `$${k * 5 + 5}\\%$ of $${b}$ is $${ofB(k * 5 + 5)}$, not $${a}$.`,
              `$${b}$ 的 $${k * 5 + 5}\\%$ 是 $${ofB(k * 5 + 5)}$，不是 $${a}$。`,
            ),
            t(`$${low}\\%$ of $${b}$ is $${ofB(low)}$, not $${a}$.`, `$${b}$ 的 $${low}\\%$ 是 $${ofB(low)}$，不是 $${a}$。`),
          ],
        ),
      );
    }
    return spr(
      t(
        `A team won $${a}$ of its $${b}$ games and lost the rest. What percent of its games did it lose? Give the number without the percent sign.`,
        `一支球队 $${b}$ 场比赛赢了 $${a}$ 场，其余都输了。它输了百分之几的比赛？（只填数字，不写百分号。）`,
      ),
      100 - k * 5,
      [k * 5, b - a, a],
      worked(
        [
          step("Count the losses", "求输的场数", `$${b} - ${a} = ${b - a}$ games.`, `$${b} - ${a} = ${b - a}$ 场。`),
          step(
            "Divide by all the games",
            "除以总场数",
            `$\\frac{${b - a}}{${b}} \\times 100 = ${100 - k * 5}$.`,
            `$\\frac{${b - a}}{${b}} \\times 100 = ${100 - k * 5}$。`,
          ),
        ],
        t(
          `The team won $${k * 5}\\%$, and $${k * 5} + ${100 - k * 5} = 100$.`,
          `球队赢了 $${k * 5}\\%$，且 $${k * 5} + ${100 - k * 5} = 100$。`,
        ),
        [
          t(`This is the percent of games won.`, `这是赢球的百分比。`),
          t(`This is the number of games lost, not a percent.`, `这是输的场数，不是百分比。`),
          t(`This is the number of games won.`, `这是赢的场数。`),
        ],
      ),
    );
  }),
  spec("Finding Totals From Percentages", "由百分比求总数", ["finding-a-total-given-a-part-and-a-percentage"], (rng, hard) => {
    const [p, n] = [rng.int(1, 19) * 5, rng.int(2, 40) * 20];
    const part = (p * n) / 100;
    const solve = [
      step("Write the equation", "列方程", `$${p / 100}x = ${part}$.`, `$${p / 100}x = ${part}$。`),
      step("Divide by the decimal", "除以小数", `$x = \\frac{${part}}{${p / 100}} = ${n}$.`, `$x = \\frac{${part}}{${p / 100}} = ${n}$。`),
    ];
    if (!hard)
      return mc(
        rng,
        t(`$${part}$ is $${p}\\%$ of what number?`, `$${part}$ 是哪个数的 $${p}\\%$？`),
        n,
        [(part * p) / 100 === n ? n + 1 : Q.of(part * p, 100), part + p, n + 20],
        worked(solve, t(`$${p / 100} \\times ${n} = ${part}$.`, `$${p / 100} \\times ${n} = ${part}$。`), [
          t(`This takes $${p}\\%$ of $${part}$ instead of dividing by $${p}\\%$.`, `这是求 $${part}$ 的 $${p}\\%$，而不是除以 $${p}\\%$。`),
          t(`This adds the percent to the part.`, `这是把百分数加到部分上。`),
          t(
            `$${p}\\%$ of $${n + 20}$ is $${Q.of(p * (n + 20), 100).toLatex()}$, not $${part}$.`,
            `$${n + 20}$ 的 $${p}\\%$ 是 $${Q.of(p * (n + 20), 100).toLatex()}$，不是 $${part}$。`,
          ),
        ]),
      );
    return spr(
      t(
        `In a survey, $${part}$ people, or $${p}\\%$ of those asked, said yes. How many people did not say yes?`,
        `调查中有 $${part}$ 人（占被调查者的 $${p}\\%$）回答“是”。有多少人没有回答“是”？`,
      ),
      n - part,
      [n, part, 100 - p],
      worked(
        [
          ...solve,
          step("Subtract the yes answers", "减去回答“是”的人数", `$${n} - ${part} = ${n - part}$.`, `$${n} - ${part} = ${n - part}$。`),
        ],
        t(
          `The others are $${100 - p}\\%$ of those asked: $${(100 - p) / 100} \\times ${n} = ${n - part}$.`,
          `其余的人占被调查者的 $${100 - p}\\%$：$${(100 - p) / 100} \\times ${n} = ${n - part}$。`,
        ),
        [
          t(`This is everyone asked, including those who said yes.`, `这是全部被调查者，包括回答“是”的人。`),
          t(`This is the number who said yes.`, `这是回答“是”的人数。`),
          t(`This is the percent who did not say yes, not the number of people.`, `这是没有回答“是”的百分比，不是人数。`),
        ],
      ),
    );
  }),
  spec("Applying Percentages in Succession", "连续应用百分比", ["finding-part-of-a-number-given-a-whole-and-a-percentage"], (rng, hard) => {
    const [p, q, n] = [rng.int(1, 9) * 10, rng.int(1, 9) * 10, rng.int(1, 12) * 100];
    const a = (p * n) / 100;
    const b = (q * a) / 100;
    const first = step(
      "Take the first percent",
      "先取第一个百分比",
      `$${p}\\%$ of $${n}$ is $${p / 100} \\times ${n} = ${a}$.`,
      `$${n}$ 的 $${p}\\%$ 是 $${p / 100} \\times ${n} = ${a}$。`,
    );
    const both = Q.of(p * q * n, 10000).toLatex();
    if (!hard)
      return mc(
        rng,
        t(`What is $${q}\\%$ of $${p}\\%$ of $${n}$?`, `$${n}$ 的 $${p}\\%$ 的 $${q}\\%$ 是多少？`),
        Q.of(p * q * n, 10000),
        [Q.of((p + q) * n, 100), a, Q.of(q * n, 100).add(Q.of(1))],
        worked(
          [
            first,
            step(
              "Take the second percent",
              "再取第二个百分比",
              `$${q / 100} \\times ${a} = ${both}$.`,
              `$${q / 100} \\times ${a} = ${both}$。`,
            ),
          ],
          t(
            `Multiply the decimals first: $${p / 100} \\times ${q / 100} = ${(p * q) / 10000}$, and $${(p * q) / 10000} \\times ${n} = ${both}$.`,
            `先把两个小数相乘：$${p / 100} \\times ${q / 100} = ${(p * q) / 10000}$，$${(p * q) / 10000} \\times ${n} = ${both}$。`,
          ),
          [
            t(`This adds the two percents; percents taken in succession multiply.`, `这是把两个百分比相加；连续取百分比应相乘。`),
            t(`This is only $${p}\\%$ of $${n}$; the $${q}\\%$ is still to be taken.`, `这只是 $${n}$ 的 $${p}\\%$；还要再取 $${q}\\%$。`),
            t(
              `This is near $${q}\\%$ of $${n}$, which skips the $${p}\\%$ step.`,
              `这接近 $${n}$ 的 $${q}\\%$，跳过了取 $${p}\\%$ 这一步。`,
            ),
          ],
        ),
      );
    const fail = Q.of(p * (100 - q) * n, 10000).toLatex();
    return spr(
      t(
        `Of $${n}$ applicants, $${p}\\%$ pass a first test, and $${q}\\%$ of those pass a second test. How many pass the first test but not the second? Give an exact value.`,
        `$${n}$ 名申请者中，$${p}\\%$ 通过第一次测试，其中 $${q}\\%$ 通过第二次测试。有多少人通过第一次但未通过第二次？（给出确切值。）`,
      ),
      Q.of(p * (100 - q) * n, 10000),
      [Q.of(p * q * n, 10000), a, n - a],
      worked(
        [
          first,
          step(
            "Keep those who fail the second test",
            "取未通过第二次的人",
            `$${100 - q}\\%$ of them fail the second test: $${(100 - q) / 100} \\times ${a} = ${fail}$.`,
            `其中 $${100 - q}\\%$ 未通过第二次：$${(100 - q) / 100} \\times ${a} = ${fail}$。`,
          ),
        ],
        t(
          `$${Q.of(Math.round(b * 100), 100).toLatex()}$ pass both tests, and $${a} - ${Q.of(Math.round(b * 100), 100).toLatex()} = ${fail}$.`,
          `通过两次测试的有 $${Q.of(Math.round(b * 100), 100).toLatex()}$ 人，$${a} - ${Q.of(Math.round(b * 100), 100).toLatex()} = ${fail}$。`,
        ),
        [
          t(`This is the number who pass both tests.`, `这是两次都通过的人数。`),
          t(
            `This is everyone who passes the first test, including those who also pass the second.`,
            `这是通过第一次的全部人数，包括第二次也通过的人。`,
          ),
          t(`This is the number who fail the first test.`, `这是未通过第一次的人数。`),
        ],
      ),
    );
  }),
  spec("Expressing Percentage Change Using Decimals", "用小数表示百分比变化", ["percent-change"], (rng, hard) => {
    const p = rng.int(1, 45) * 2;
    const dec = (100 + p) / 100;
    const down = (100 - p) / 100;
    const x = rng.pick(["x", "p", "c", "v"]);
    const share = (p / 100).toFixed(2);
    if (!hard)
      return mc(
        rng,
        t(`A value $${x}$ increases by $${p}\\%$. Which expression gives the new value?`, `某值 $${x}$ 增加 $${p}\\%$。哪个式子给出新值？`),
        `${dec.toFixed(2)}${x}`,
        [`${share}${x}`, `${(p + 1).toFixed(0)}${x}`, `${down.toFixed(2)}${x}`, `${x} + ${p}`],
        worked(
          [
            step(
              "Write the increase",
              "写出增加量",
              `The increase is $${p}\\%$ of $${x}$, or $${share}${x}$.`,
              `增加量是 $${x}$ 的 $${p}\\%$，即 $${share}${x}$。`,
            ),
            step(
              "Add it to the value",
              "加到原值上",
              `$${x} + ${share}${x} = ${dec.toFixed(2)}${x}$.`,
              `$${x} + ${share}${x} = ${dec.toFixed(2)}${x}$。`,
            ),
          ],
          t(
            `For $${x} = 100$: $${dec.toFixed(2)} \\times 100 = ${100 + p}$, which is $100$ increased by $${p}$, or $${p}\\%$.`,
            `取 $${x} = 100$：$${dec.toFixed(2)} \\times 100 = ${100 + p}$，即 $100$ 增加了 $${p}$，也就是 $${p}\\%$。`,
          ),
          [
            t(`This is the increase alone, not the new value.`, `这只是增加量，不是新值。`),
            t(`This multiplies by $${p + 1}$, treating the percent as a whole number.`, `这是乘以 $${p + 1}$，把百分数当成了整数。`),
            t(`This gives a $${p}\\%$ decrease.`, `这给出的是减少 $${p}\\%$。`),
            t(`This adds $${p}$ units, not $${p}\\%$ of the value.`, `这是加了 $${p}$ 个单位，而不是加上该值的 $${p}\\%$。`),
          ],
        ),
      );
    return mc(
      rng,
      t(`A value $${x}$ decreases by $${p}\\%$. Which expression gives the new value?`, `某值 $${x}$ 减少 $${p}\\%$。哪个式子给出新值？`),
      `${down.toFixed(2)}${x}`,
      [`${share}${x}`, `${dec.toFixed(2)}${x}`, `${x} - ${p}`, `-${share}${x}`],
      worked(
        [
          step(
            "Write the decrease",
            "写出减少量",
            `The decrease is $${p}\\%$ of $${x}$, or $${share}${x}$.`,
            `减少量是 $${x}$ 的 $${p}\\%$，即 $${share}${x}$。`,
          ),
          step(
            "Subtract it from the value",
            "从原值中减去",
            `$${x} - ${share}${x} = ${down.toFixed(2)}${x}$.`,
            `$${x} - ${share}${x} = ${down.toFixed(2)}${x}$。`,
          ),
        ],
        t(
          `For $${x} = 100$: $${down.toFixed(2)} \\times 100 = ${100 - p}$, which is $100$ decreased by $${p}$, or $${p}\\%$.`,
          `取 $${x} = 100$：$${down.toFixed(2)} \\times 100 = ${100 - p}$，即 $100$ 减少了 $${p}$，也就是 $${p}\\%$。`,
        ),
        [
          t(`This is the amount of the decrease, not the new value.`, `这是减少的量，不是新值。`),
          t(`This gives a $${p}\\%$ increase.`, `这给出的是增加 $${p}\\%$。`),
          t(`This subtracts $${p}$ units, not $${p}\\%$ of the value.`, `这是减去 $${p}$ 个单位，而不是减去该值的 $${p}\\%$。`),
          t(`This is the decrease with a negative sign; the value itself must be kept.`, `这是带负号的减少量；原值本身还要保留。`),
        ],
      ),
    );
  }),
  spec("Calculating Percentage Change", "计算百分比变化", ["percent-change"], (rng, hard) => {
    const [a, k] = [rng.pick([20, 40, 60, 80, 100, 120, 200, 300, 400]), rng.int(1, 16)];
    const d = (a * k * 5) / 100;
    if (!hard)
      return spr(
        t(
          `The price of an item rises from $\\$${a}$ to $\\$${a + d}$. What is the percent increase? Give the number without the percent sign.`,
          `某商品价格从 $\\$${a}$ 涨到 $\\$${a + d}$。上涨了百分之几？（只填数字，不写百分号。）`,
        ),
        k * 5,
        [d, Q.of(d * 100, a + d), a + d],
        worked(
          [
            step("Find the change", "求变化量", `$${a + d} - ${a} = ${d}$.`, `$${a + d} - ${a} = ${d}$。`),
            step(
              "Divide by the original price",
              "除以原价",
              `$\\frac{${d}}{${a}} \\times 100 = ${k * 5}$.`,
              `$\\frac{${d}}{${a}} \\times 100 = ${k * 5}$。`,
            ),
          ],
          t(`$${a} \\times ${(100 + k * 5) / 100} = ${a + d}$.`, `$${a} \\times ${(100 + k * 5) / 100} = ${a + d}$。`),
          [
            t(`This is the change in dollars, not a percent.`, `这是变化的美元数，不是百分比。`),
            t(
              `This divides the change by the new price; a percent change uses the original.`,
              `这是用变化量除以新价格；百分比变化要除以原值。`,
            ),
            t(`This is the new price.`, `这是新价格。`),
          ],
        ),
      );
    const b = a + d;
    const ans = Q.of(d * 100, b).toLatex();
    const left = Q.of(a * 100, b).toLatex();
    return spr(
      t(
        `A town's population falls from $${b}$ to $${a}$. What is the percent decrease? Give the number without the percent sign.`,
        `某镇人口从 $${b}$ 降到 $${a}$。下降了百分之几？（只填数字，不写百分号。）`,
      ),
      Q.of(d * 100, b),
      [k * 5, d, Q.of(a * 100, b)],
      worked(
        [
          step("Find the change", "求变化量", `$${b} - ${a} = ${d}$.`, `$${b} - ${a} = ${d}$。`),
          step(
            "Divide by the original population",
            "除以原人口",
            `$\\frac{${d}}{${b}} \\times 100 = ${ans}$.`,
            `$\\frac{${d}}{${b}} \\times 100 = ${ans}$。`,
          ),
        ],
        t(
          `The population left is $${left}\\%$ of the original, and $${ans} + ${left} = 100$.`,
          `剩下的人口占原人口的 $${left}\\%$，且 $${ans} + ${left} = 100$。`,
        ),
        [
          t(
            `This divides the change by the new population $${a}$; a percent change uses the original $${b}$.`,
            `这是用变化量除以新人口 $${a}$；百分比变化要除以原值 $${b}$。`,
          ),
          t(`This is the change in people, not a percent.`, `这是人口变化数，不是百分比。`),
          t(`This is the percent of the population that remains.`, `这是剩余人口所占的百分比。`),
        ],
      ),
    );
  }),
  spec("Applying Percentage Change", "应用百分比变化", ["applying-percentage-increases"], (rng, hard) => {
    const [item, itemZh] = rng.pick(items);
    const [p, a] = [rng.int(1, 9) * 10, rng.int(2, 30) * 10];
    if (!hard) {
      const off = (a * p) / 100;
      const sale = (a * (100 - p)) / 100;
      return mc(
        rng,
        t(
          `A ${item} costs $\\$${a}$ and is on sale for $${p}\\%$ off. What is the sale price, in dollars?`,
          `一件${itemZh}售价 $\\$${a}$，打折 $${p}\\%$。折后价是多少美元？`,
        ),
        sale,
        [off === sale ? a : off, a - p, a + off],
        worked(
          [
            step("Find the discount", "求折扣额", `$${p / 100} \\times ${a} = ${off}$.`, `$${p / 100} \\times ${a} = ${off}$。`),
            step("Subtract it", "减去折扣额", `$${a} - ${off} = ${sale}$.`, `$${a} - ${off} = ${sale}$。`),
          ],
          t(
            `The sale keeps $${100 - p}\\%$ of the price: $${(100 - p) / 100} \\times ${a} = ${sale}$.`,
            `折后保留原价的 $${100 - p}\\%$：$${(100 - p) / 100} \\times ${a} = ${sale}$。`,
          ),
          [
            off === sale
              ? t(`This is the original price, before the discount.`, `这是打折前的原价。`)
              : t(`This is the discount, not the sale price.`, `这是折扣额，不是折后价。`),
            t(`This subtracts $${p}$ dollars, not $${p}\\%$ of the price.`, `这是减去 $${p}$ 美元，而不是减去价格的 $${p}\\%$。`),
            t(`This adds the discount instead of subtracting it.`, `这是加上了折扣额，而不是减去。`),
          ],
        ),
      );
    }
    const q = rng.int(1, 5) * 2;
    const marked = (a * (100 + p)) / 100;
    const final = Q.of(a * (100 + p) * (100 + q), 10000).toLatex();
    return spr(
      t(
        `A ${item} costs $\\$${a}$. It is marked up by $${p}\\%$, and then a sales tax of $${q}\\%$ is added to the marked-up price. What is the final price, in dollars?`,
        `一件${itemZh}成本 $\\$${a}$。先加价 $${p}\\%$，再按加价后的价格加 $${q}\\%$ 的销售税。最终价格是多少美元？`,
      ),
      Q.of(a * (100 + p) * (100 + q), 10000),
      [Q.of(a * (100 + p + q), 100), Q.of(a * (100 + p), 100), a + p + q],
      worked(
        [
          step(
            "Apply the markup",
            "加价",
            `$${a} \\times ${(100 + p) / 100} = ${marked}$.`,
            `$${a} \\times ${(100 + p) / 100} = ${marked}$。`,
          ),
          step(
            "Apply the tax",
            "加税",
            `$${marked} \\times ${(100 + q) / 100} = ${final}$.`,
            `$${marked} \\times ${(100 + q) / 100} = ${final}$。`,
          ),
        ],
        t(
          `The tax is $${q}\\%$ of $${marked}$, which is $${Q.of(marked * q, 100).toLatex()}$, and $${marked} + ${Q.of(marked * q, 100).toLatex()} = ${final}$.`,
          `税额是 $${marked}$ 的 $${q}\\%$，即 $${Q.of(marked * q, 100).toLatex()}$，$${marked} + ${Q.of(marked * q, 100).toLatex()} = ${final}$。`,
        ),
        [
          t(
            `This adds the two percents to the cost, but the tax is charged on the marked-up price.`,
            `这是把两个百分比加到成本上，但税是按加价后的价格计算的。`,
          ),
          t(`This is the marked-up price before tax.`, `这是加税前的加价后价格。`),
          t(`This adds $${p}$ and $${q}$ dollars instead of percents.`, `这是加了 $${p}$ 美元和 $${q}$ 美元，而不是百分比。`),
        ],
      ),
    );
  }),
  spec(
    "Finding Original Values From Percentage Change",
    "由百分比变化求原值",
    ["finding-original-values-from-percentage-increases"],
    (rng, hard) => {
      const [item, itemZh] = rng.pick(items);
      const [p, a] = [rng.pick([10, 20, 25, 50]), rng.int(2, 40) * 20];
      const up = (a * (100 + p)) / 100;
      const q = rng.pick([10, 20, 25, 40, 50]);
      const down = (a * (100 - q)) / 100;
      if (!hard)
        return mc(
          rng,
          t(
            `After a $${p}\\%$ increase, a value is $${up}$. What was the original value?`,
            `增加 $${p}\\%$ 后某值为 $${up}$。原值是多少？`,
          ),
          a,
          [up - p, Q.of(up * (100 - p), 100), up + p],
          worked(
            [
              step(
                "Write the equation",
                "列方程",
                `The new value is $${100 + p}\\%$ of the original: $${(100 + p) / 100}x = ${up}$.`,
                `新值是原值的 $${100 + p}\\%$：$${(100 + p) / 100}x = ${up}$。`,
              ),
              step("Divide", "相除", `$x = \\frac{${up}}{${(100 + p) / 100}} = ${a}$.`, `$x = \\frac{${up}}{${(100 + p) / 100}} = ${a}$。`),
            ],
            t(`$${a} \\times ${(100 + p) / 100} = ${up}$.`, `$${a} \\times ${(100 + p) / 100} = ${up}$。`),
            [
              t(`This subtracts $${p}$ units, not the $${p}\\%$ increase.`, `这是减去 $${p}$ 个单位，而不是去掉 $${p}\\%$ 的增长。`),
              t(
                `This takes $${p}\\%$ off the new value, but the increase was $${p}\\%$ of the original.`,
                `这是从新值中减去 $${p}\\%$，但增长的 $${p}\\%$ 是以原值为基准的。`,
              ),
              t(`This adds instead of undoing the increase.`, `这是在增加，而不是还原增长。`),
            ],
          ),
        );
      return spr(
        t(
          `The sale price of a ${item} is $\\$${down}$ after a $${q}\\%$ discount. What was the original price, in dollars?`,
          `一件${itemZh}打折 $${q}\\%$ 后售价 $\\$${down}$。原价是多少美元？`,
        ),
        a,
        [Q.of(down * (100 + q), 100), down + q, Q.of(down * q, 100)],
        worked(
          [
            step(
              "Write the equation",
              "列方程",
              `The sale price is $${100 - q}\\%$ of the original: $${(100 - q) / 100}x = ${down}$.`,
              `折后价是原价的 $${100 - q}\\%$：$${(100 - q) / 100}x = ${down}$。`,
            ),
            step(
              "Divide",
              "相除",
              `$x = \\frac{${down}}{${(100 - q) / 100}} = ${a}$.`,
              `$x = \\frac{${down}}{${(100 - q) / 100}} = ${a}$。`,
            ),
          ],
          t(
            `$${q}\\%$ of $${a}$ is $${(a * q) / 100}$, and $${a} - ${(a * q) / 100} = ${down}$.`,
            `$${a}$ 的 $${q}\\%$ 是 $${(a * q) / 100}$，$${a} - ${(a * q) / 100} = ${down}$。`,
          ),
          [
            t(
              `This adds $${q}\\%$ of the sale price, but the discount was $${q}\\%$ of the original.`,
              `这是加上折后价的 $${q}\\%$，但折扣是原价的 $${q}\\%$。`,
            ),
            t(`This adds $${q}$ dollars, not the $${q}\\%$ discount.`, `这是加上 $${q}$ 美元，而不是还原 $${q}\\%$ 的折扣。`),
            t(`This is $${q}\\%$ of the sale price.`, `这是折后价的 $${q}\\%$。`),
          ],
        ),
      );
    },
  ),
  spec("Applying Successive Percentage Changes", "应用连续百分比变化", ["percent-applications-interest-and-discounts"], (rng, hard) => {
    const [p, q, a] = [rng.int(1, 8) * 10, rng.int(1, 8) * 10, rng.int(1, 20) * 100];
    const raised = (a * (100 + p)) / 100;
    if (!hard) {
      const final = Q.of(a * (100 + p) * (100 - q), 10000).toLatex();
      return mc(
        rng,
        t(
          `A value of $${a}$ is increased by $${p}\\%$, and the result is decreased by $${q}\\%$. What is the final value?`,
          `值 $${a}$ 先增加 $${p}\\%$，结果再减少 $${q}\\%$。最终值是多少？`,
        ),
        Q.of(a * (100 + p) * (100 - q), 10000),
        [Q.of(a * (100 + p - q), 100), Q.of(a * (100 + p), 100), Q.of(a * (100 - p) * (100 + q), 10000), a],
        worked(
          [
            step(
              "Apply the increase",
              "应用增加",
              `$${a} \\times ${(100 + p) / 100} = ${raised}$.`,
              `$${a} \\times ${(100 + p) / 100} = ${raised}$。`,
            ),
            step(
              "Apply the decrease",
              "应用减少",
              `$${raised} \\times ${(100 - q) / 100} = ${final}$.`,
              `$${raised} \\times ${(100 - q) / 100} = ${final}$。`,
            ),
          ],
          t(
            `The overall factor is $${(100 + p) / 100} \\times ${(100 - q) / 100} = ${((100 + p) * (100 - q)) / 10000}$, and $${a} \\times ${((100 + p) * (100 - q)) / 10000} = ${final}$.`,
            `总倍数为 $${(100 + p) / 100} \\times ${(100 - q) / 100} = ${((100 + p) * (100 - q)) / 10000}$，$${a} \\times ${((100 + p) * (100 - q)) / 10000} = ${final}$。`,
          ),
          [
            t(
              `This combines the percents as $${p} - ${q}$, but the decrease applies to the increased value.`,
              `这是把百分比合并为 $${p} - ${q}$，但减少是作用在增加后的值上的。`,
            ),
            t(`This is the value after the increase only.`, `这只是增加后的值。`),
            t(
              `This decreases by $${p}\\%$ and increases by $${q}\\%$, the percents swapped.`,
              `这是减少 $${p}\\%$ 再增加 $${q}\\%$，把百分比弄反了。`,
            ),
            t(`The two changes do not cancel; the value changes.`, `两次变化不会抵消；值发生了变化。`),
          ],
        ),
      );
    }
    const final = Q.of(a * (10000 - p * p), 10000).toLatex();
    return spr(
      t(
        `A price of $\\$${a}$ is increased by $${p}\\%$, and then the new price is decreased by $${p}\\%$. What is the final price, in dollars?`,
        `价格 $\\$${a}$ 先涨 $${p}\\%$，新价格再降 $${p}\\%$。最终价格是多少美元？`,
      ),
      Q.of(a * (10000 - p * p), 10000),
      [a, Q.of(a * (100 - p), 100), Q.of(a * (100 + p), 100)],
      worked(
        [
          step(
            "Apply the increase",
            "应用上涨",
            `$${a} \\times ${(100 + p) / 100} = ${raised}$.`,
            `$${a} \\times ${(100 + p) / 100} = ${raised}$。`,
          ),
          step(
            "Apply the decrease",
            "应用下降",
            `$${raised} \\times ${(100 - p) / 100} = ${final}$.`,
            `$${raised} \\times ${(100 - p) / 100} = ${final}$。`,
          ),
        ],
        t(
          `The overall factor is $${(100 + p) / 100} \\times ${(100 - p) / 100} = ${(10000 - p * p) / 10000}$, less than $1$, and $${a} \\times ${(10000 - p * p) / 10000} = ${final}$.`,
          `总倍数为 $${(100 + p) / 100} \\times ${(100 - p) / 100} = ${(10000 - p * p) / 10000}$，小于 $1$，$${a} \\times ${(10000 - p * p) / 10000} = ${final}$。`,
        ),
        [
          t(
            `The changes do not cancel: the decrease is $${p}\\%$ of a larger price.`,
            `两次变化不会抵消：下降的 $${p}\\%$ 是以更高的价格为基准的。`,
          ),
          t(`This applies only the decrease.`, `这只应用了下降。`),
          t(`This applies only the increase.`, `这只应用了上涨。`),
        ],
      ),
    );
  }),
  spec("Multistep Percentage Problems", "多步百分比问题", ["percent-applications-interest-and-discounts"], (rng, hard) => {
    const [n, p, q] = [rng.int(2, 15) * 100, rng.int(1, 9) * 10, rng.int(1, 9) * 10];
    const A = (n * p) / 100;
    const left = Q.of((n - A) * (100 - q), 100).toLatex();
    const second = Q.of((n - A) * q, 100).toLatex();
    const check = t(
      `In one line: $${n} \\times ${(100 - p) / 100} \\times ${(100 - q) / 100} = ${left}$.`,
      `一步算：$${n} \\times ${(100 - p) / 100} \\times ${(100 - q) / 100} = ${left}$。`,
    );
    if (!hard)
      return spr(
        t(
          `A store had $${n}$ items. It sold $${p}\\%$ of them in the morning and $${q}\\%$ of the remaining items in the afternoon. How many items were left? Give an exact value.`,
          `商店有 $${n}$ 件商品。上午卖出 $${p}\\%$，下午卖出剩余商品的 $${q}\\%$。还剩多少件？（给出确切值。）`,
        ),
        Q.of((n - A) * (100 - q), 100),
        [Q.of(n * (100 - p - q), 100), n - A, Q.of((n - A) * q, 100)],
        worked(
          [
            step(
              "Follow the morning",
              "上午的情况",
              `$${p}\\%$ of $${n}$ is $${A}$ sold, leaving $${n} - ${A} = ${n - A}$.`,
              `卖出 $${n}$ 的 $${p}\\%$ 即 $${A}$ 件，剩 $${n} - ${A} = ${n - A}$ 件。`,
            ),
            step(
              "Follow the afternoon",
              "下午的情况",
              `$${q}\\%$ of $${n - A}$ is $${second}$ sold, leaving $${n - A} - ${second} = ${left}$.`,
              `卖出 $${n - A}$ 的 $${q}\\%$ 即 $${second}$ 件，剩 $${n - A} - ${second} = ${left}$ 件。`,
            ),
          ],
          check,
          [
            t(
              `This takes both percents of the original $${n}$, but the afternoon percent applies to what remained.`,
              `这是两个百分比都取原来的 $${n}$，但下午的百分比是对剩余商品而言的。`,
            ),
            t(`This is the number left after the morning only.`, `这只是上午后剩下的件数。`),
            t(`This is the number sold in the afternoon.`, `这是下午卖出的件数。`),
          ],
        ),
      );
    return spr(
      t(
        `A company's revenue was $\\$${n}$ thousand. Costs were $${p}\\%$ of revenue, and $${q}\\%$ of what was left was paid in tax. What amount was left after costs and tax, in thousands of dollars? Give an exact value.`,
        `某公司收入为 $${n}$ 千美元。成本占收入的 $${p}\\%$，余额的 $${q}\\%$ 用于缴税。扣除成本和税后还剩多少千美元？（给出确切值。）`,
      ),
      Q.of((n - A) * (100 - q), 100),
      [Q.of((n - A) * q, 100), n - A, Q.of(n * (100 - q), 100)],
      worked(
        [
          step(
            "Subtract the costs",
            "减去成本",
            `Costs are $${p}\\%$ of $${n}$, or $${A}$, leaving $${n} - ${A} = ${n - A}$.`,
            `成本是 $${n}$ 的 $${p}\\%$，即 $${A}$，剩 $${n} - ${A} = ${n - A}$。`,
          ),
          step(
            "Subtract the tax",
            "减去税",
            `Tax is $${q}\\%$ of $${n - A}$, or $${second}$, leaving $${n - A} - ${second} = ${left}$.`,
            `税是 $${n - A}$ 的 $${q}\\%$，即 $${second}$，剩 $${n - A} - ${second} = ${left}$。`,
          ),
        ],
        check,
        [
          t(`This is the tax paid, not what is left.`, `这是缴的税，不是剩下的钱。`),
          t(`This is what is left after costs, before tax.`, `这是扣除成本后、缴税前剩下的钱。`),
          t(`This takes the tax from the whole revenue and ignores the costs.`, `这是从全部收入中扣税，忽略了成本。`),
        ],
      ),
    );
  }),
  spec(
    "Unit Conversions to Smaller Units of Length",
    "换算成更小的长度单位",
    ["unit-conversions-using-base-units-of-length"],
    (rng, hard) => {
      const [a, b] = [rng.int(2, 40), rng.int(2, 11)];
      if (!hard)
        return mc(
          rng,
          t(`How many inches are in $${a}$ feet? ($1$ foot $= 12$ inches)`, `$${a}$ 英尺是多少英寸？（$1$ 英尺 $= 12$ 英寸）`),
          12 * a,
          [a + 12, Q.of(a, 12), 3 * a],
          worked(
            [
              step(
                "Choose the operation",
                "确定运算",
                `Inches are smaller than feet, so there are more of them: multiply by $12$.`,
                `英寸比英尺小，个数更多：乘以 $12$。`,
              ),
              step("Multiply", "相乘", `$${a} \\times 12 = ${12 * a}$.`, `$${a} \\times 12 = ${12 * a}$。`),
            ],
            t(`$\\frac{${12 * a}}{12} = ${a}$ feet.`, `$\\frac{${12 * a}}{12} = ${a}$ 英尺。`),
            [
              t(`This adds $12$ instead of multiplying by it.`, `这是加 $12$，而不是乘以 $12$。`),
              t(`This divides by $12$, which converts inches to feet.`, `这是除以 $12$，那是把英寸换成英尺。`),
              t(`This uses $3$, the number of feet in a yard.`, `这用的是 $3$，即一码的英尺数。`),
            ],
          ),
        );
      return spr(
        t(
          `A rope is $${a}$ meters and $${b * 5}$ centimeters long. What is its length in centimeters? ($1$ meter $= 100$ centimeters)`,
          `一根绳子长 $${a}$ 米 $${b * 5}$ 厘米。它长多少厘米？（$1$ 米 $= 100$ 厘米）`,
        ),
        100 * a + b * 5,
        [10 * a + b * 5, a + b * 5, 1000 * a + b * 5],
        worked(
          [
            step("Convert the meters", "换算米", `$${a} \\times 100 = ${100 * a}$ centimeters.`, `$${a} \\times 100 = ${100 * a}$ 厘米。`),
            step(
              "Add the centimeters",
              "加上厘米",
              `$${100 * a} + ${b * 5} = ${100 * a + b * 5}$.`,
              `$${100 * a} + ${b * 5} = ${100 * a + b * 5}$。`,
            ),
          ],
          t(
            `$${100 * a + b * 5}$ centimeters is $${a}$ full meters, or $${100 * a}$ centimeters, with $${b * 5}$ centimeters left over.`,
            `$${100 * a + b * 5}$ 厘米是 $${a}$ 个整米（$${100 * a}$ 厘米），还余 $${b * 5}$ 厘米。`,
          ),
          [
            t(`This uses $10$ centimeters per meter; there are $100$.`, `这是按每米 $10$ 厘米算的；实际是 $100$ 厘米。`),
            t(`This adds the meters without converting them.`, `这是没有换算就把米数加上了。`),
            t(`This uses $1000$, the number of millimeters in a meter.`, `这用的是 $1000$，即一米的毫米数。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Unit Conversions to Larger Units of Length",
    "换算成更大的长度单位",
    ["converting-metric-units-of-length-to-larger-units"],
    (rng, hard) => {
      const [a, b] = [rng.int(2, 60), rng.int(2, 9)];
      if (!hard)
        return mc(
          rng,
          t(
            `How many meters are in $${a * 100}$ centimeters? ($1$ meter $= 100$ centimeters)`,
            `$${a * 100}$ 厘米是多少米？（$1$ 米 $= 100$ 厘米）`,
          ),
          a,
          [a * 10, a * 1000, a * 10000],
          worked(
            [
              step(
                "Choose the operation",
                "确定运算",
                `Meters are larger than centimeters, so there are fewer of them: divide by $100$.`,
                `米比厘米大，个数更少：除以 $100$。`,
              ),
              step("Divide", "相除", `$\\frac{${a * 100}}{100} = ${a}$.`, `$\\frac{${a * 100}}{100} = ${a}$。`),
            ],
            t(`$${a} \\times 100 = ${a * 100}$ centimeters.`, `$${a} \\times 100 = ${a * 100}$ 厘米。`),
            [
              t(`This divides by $10$ instead of $100$.`, `这是除以 $10$，而不是 $100$。`),
              t(`This multiplies by $10$; converting to a larger unit divides.`, `这是乘以 $10$；换算成更大的单位要除。`),
              t(`This multiplies by $100$ instead of dividing by it.`, `这是乘以 $100$，而不是除以 $100$。`),
            ],
          ),
        );
      const m = a * 1000 + b * 100;
      const km = Q.of(a * 10 + b, 10).toLatex();
      return spr(
        t(
          `A trail is $${m}$ meters long. What is its length in kilometers? ($1$ kilometer $= 1{,}000$ meters)`,
          `一条小路长 $${m}$ 米。它长多少千米？（$1$ 千米 $= 1{,}000$ 米）`,
        ),
        Q.of(a * 10 + b, 10),
        [a * 10 + b, a * 100 + b * 10, Q.of(a * 10 + b, 100)],
        worked(
          [
            step(
              "Choose the operation",
              "确定运算",
              `Kilometers are larger than meters: divide by $1{,}000$.`,
              `千米比米大：除以 $1{,}000$。`,
            ),
            step("Divide", "相除", `$\\frac{${m}}{1000} = ${km}$.`, `$\\frac{${m}}{1000} = ${km}$。`),
          ],
          t(
            `$${km}$ kilometers is $${a}$ kilometers and $${b * 100}$ meters, and $${a * 1000} + ${b * 100} = ${m}$.`,
            `$${km}$ 千米是 $${a}$ 千米又 $${b * 100}$ 米，$${a * 1000} + ${b * 100} = ${m}$。`,
          ),
          [
            t(`This divides by $100$ instead of $1{,}000$.`, `这是除以 $100$，而不是 $1{,}000$。`),
            t(`This divides by $10$ instead of $1{,}000$.`, `这是除以 $10$，而不是 $1{,}000$。`),
            t(`This divides by $10{,}000$, ten times too much.`, `这是除以 $10{,}000$，多除了十倍。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Unit Conversions Between Units of Mass and Volume",
    "质量和体积单位换算",
    ["unit-conversions-using-base-units-of-mass"],
    (rng, hard) => {
      const [a, n] = [rng.int(2, 60), rng.int(2, 40)];
      if (!hard)
        return mc(
          rng,
          t(`How many grams are in $${a}$ kilograms? ($1$ kilogram $= 1{,}000$ grams)`, `$${a}$ 千克是多少克？（$1$ 千克 $= 1{,}000$ 克）`),
          a * 1000,
          [a * 100, a * 10, a * 10000],
          worked(
            [
              step(
                "Choose the operation",
                "确定运算",
                `Grams are smaller than kilograms: multiply by $1{,}000$.`,
                `克比千克小：乘以 $1{,}000$。`,
              ),
              step("Multiply", "相乘", `$${a} \\times 1000 = ${a * 1000}$.`, `$${a} \\times 1000 = ${a * 1000}$。`),
            ],
            t(`$\\frac{${a * 1000}}{1000} = ${a}$ kilograms.`, `$\\frac{${a * 1000}}{1000} = ${a}$ 千克。`),
            [
              t(`This multiplies by $100$ instead of $1{,}000$.`, `这是乘以 $100$，而不是 $1{,}000$。`),
              t(`This multiplies by $10$ instead of $1{,}000$.`, `这是乘以 $10$，而不是 $1{,}000$。`),
              t(`This multiplies by $10{,}000$, ten times too much.`, `这是乘以 $10{,}000$，多乘了十倍。`),
            ],
          ),
        );
      const size = [100, 125, 200, 250, 500][n % 5]!;
      return spr(
        t(
          `A dispenser holds $${a}$ liters of juice. How many servings of $${size}$ milliliters does it fill? ($1$ liter $= 1{,}000$ milliliters)`,
          `一个饮料桶装有 $${a}$ 升果汁。它能装满多少份 $${size}$ 毫升？（$1$ 升 $= 1{,}000$ 毫升）`,
        ),
        (a * 1000) / size,
        [Q.of(a * 100, size), a * 1000, Q.of(a, size)],
        worked(
          [
            step(
              "Convert to milliliters",
              "换算成毫升",
              `$${a} \\times 1000 = ${a * 1000}$ milliliters.`,
              `$${a} \\times 1000 = ${a * 1000}$ 毫升。`,
            ),
            step(
              "Divide into servings",
              "分成份",
              `$\\frac{${a * 1000}}{${size}} = ${(a * 1000) / size}$.`,
              `$\\frac{${a * 1000}}{${size}} = ${(a * 1000) / size}$。`,
            ),
          ],
          t(
            `$${(a * 1000) / size} \\times ${size} = ${a * 1000}$ milliliters, which is $${a}$ liters.`,
            `$${(a * 1000) / size} \\times ${size} = ${a * 1000}$ 毫升，即 $${a}$ 升。`,
          ),
          [
            t(`This uses $100$ milliliters per liter; there are $1{,}000$.`, `这是按每升 $100$ 毫升算的；实际是 $1{,}000$ 毫升。`),
            t(`This is the amount in milliliters, not the number of servings.`, `这是毫升数，不是份数。`),
            t(`This divides liters by milliliters without converting.`, `这是没有换算就用升数除以毫升数。`),
          ],
        ),
      );
    },
  ),
  spec("Two-Step Unit Conversions", "两步单位换算", ["two-step-unit-conversions"], (rng, hard) => {
    const [a, b] = [rng.int(2, 40), rng.int(2, 12)];
    if (!hard)
      return mc(
        rng,
        t(`How many seconds are in $${a}$ hours?`, `$${a}$ 小时是多少秒？`),
        a * 3600,
        [a * 60, a * 600, a * 36000],
        worked(
          [
            step("Hours to minutes", "小时化为分钟", `$${a} \\times 60 = ${a * 60}$ minutes.`, `$${a} \\times 60 = ${a * 60}$ 分钟。`),
            step(
              "Minutes to seconds",
              "分钟化为秒",
              `$${a * 60} \\times 60 = ${a * 3600}$ seconds.`,
              `$${a * 60} \\times 60 = ${a * 3600}$ 秒。`,
            ),
          ],
          t(
            `An hour is $60 \\times 60 = 3600$ seconds, and $${a} \\times 3600 = ${a * 3600}$.`,
            `一小时是 $60 \\times 60 = 3600$ 秒，$${a} \\times 3600 = ${a * 3600}$。`,
          ),
          [
            t(`This is the number of minutes; convert once more to seconds.`, `这是分钟数；还要再换算成秒。`),
            t(`This uses $600$ seconds per hour; there are $3600$.`, `这是按每小时 $600$ 秒算的；实际是 $3600$ 秒。`),
            t(`This uses $36000$ seconds per hour, ten times too many.`, `这是按每小时 $36000$ 秒算的，多了十倍。`),
          ],
        ),
      );
    return spr(
      t(
        `A garden hose fills a tank at $${b}$ gallons per minute. How many quarts does it deliver in $${a}$ minutes? ($1$ gallon $= 4$ quarts)`,
        `水管以每分钟 $${b}$ 加仑的速度向水箱注水。$${a}$ 分钟输送多少夸脱？（$1$ 加仑 $= 4$ 夸脱）`,
      ),
      4 * a * b,
      [a * b, 4 * a + b, 4 * b],
      worked(
        [
          step("Find the gallons", "求加仑数", `$${b} \\times ${a} = ${a * b}$ gallons.`, `$${b} \\times ${a} = ${a * b}$ 加仑。`),
          step(
            "Convert to quarts",
            "换算成夸脱",
            `$${a * b} \\times 4 = ${4 * a * b}$ quarts.`,
            `$${a * b} \\times 4 = ${4 * a * b}$ 夸脱。`,
          ),
        ],
        t(
          `The hose delivers $${4 * b}$ quarts a minute, and $${4 * b} \\times ${a} = ${4 * a * b}$.`,
          `水管每分钟输送 $${4 * b}$ 夸脱，$${4 * b} \\times ${a} = ${4 * a * b}$。`,
        ),
        [
          t(`This is the amount in gallons, not quarts.`, `这是加仑数，不是夸脱数。`),
          t(`This adds instead of multiplying.`, `这是相加，而不是相乘。`),
          t(`This is the amount in one minute only.`, `这只是一分钟的量。`),
        ],
      ),
    );
  }),
  spec("Unit Conversions Between Mixed Units", "混合单位换算", ["mixed-units"], (rng, hard) => {
    const [a, b, c] = [rng.int(2, 20), rng.int(1, 11), rng.int(1, 59)];
    if (!hard)
      return mc(
        rng,
        t(`What is $${a}$ feet $${b}$ inches in inches?`, `$${a}$ 英尺 $${b}$ 英寸是多少英寸？`),
        12 * a + b,
        [a + b, 10 * a + b, 12 * (a + b)],
        worked(
          [
            step("Convert the feet", "换算英尺", `$${a} \\times 12 = ${12 * a}$ inches.`, `$${a} \\times 12 = ${12 * a}$ 英寸。`),
            step("Add the inches", "加上英寸", `$${12 * a} + ${b} = ${12 * a + b}$.`, `$${12 * a} + ${b} = ${12 * a + b}$。`),
          ],
          t(
            `$${12 * a + b} - ${12 * a} = ${b}$, fewer than $12$, so the feet and inches match.`,
            `$${12 * a + b} - ${12 * a} = ${b}$，少于 $12$，所以英尺与英寸都对得上。`,
          ),
          [
            t(`This adds the feet without converting them.`, `这是没有换算就把英尺数加上了。`),
            t(`This uses $10$ inches per foot; there are $12$.`, `这是按每英尺 $10$ 英寸算的；实际是 $12$ 英寸。`),
            t(`This multiplies the inches by $12$ as well; only the feet need converting.`, `这把英寸也乘了 $12$；只有英尺需要换算。`),
          ],
        ),
      );
    return spr(
      t(
        `A road trip lasts $${a}$ hours $${c}$ minutes. What is its length in minutes?`,
        `一次公路旅行历时 $${a}$ 小时 $${c}$ 分钟。它是多少分钟？`,
      ),
      60 * a + c,
      [100 * a + c, a + c, 60 * (a + c)],
      worked(
        [
          step("Convert the hours", "换算小时", `$${a} \\times 60 = ${60 * a}$ minutes.`, `$${a} \\times 60 = ${60 * a}$ 分钟。`),
          step("Add the minutes", "加上分钟", `$${60 * a} + ${c} = ${60 * a + c}$.`, `$${60 * a} + ${c} = ${60 * a + c}$。`),
        ],
        t(
          `$${60 * a + c} - ${60 * a} = ${c}$, fewer than $60$, so the hours and minutes match.`,
          `$${60 * a + c} - ${60 * a} = ${c}$，少于 $60$，所以小时与分钟都对得上。`,
        ),
        [
          t(`This uses $100$ minutes per hour; there are $60$.`, `这是按每小时 $100$ 分钟算的；实际是 $60$ 分钟。`),
          t(`This adds the hours without converting them.`, `这是没有换算就把小时数加上了。`),
          t(`This multiplies the minutes by $60$ as well; only the hours need converting.`, `这把分钟也乘了 $60$；只有小时需要换算。`),
        ],
      ),
    );
  }),
  spec(
    "Converting Between Mixed Units Containing Squares",
    "换算含平方的混合单位",
    ["converting-between-mixed-units-containing-squares"],
    (rng, hard) => {
      const [a, b] = [rng.int(2, 40), rng.int(2, 30)];
      if (!hard)
        return mc(
          rng,
          t(
            `How many square inches are in $${a}$ square feet? ($1$ foot $= 12$ inches)`,
            `$${a}$ 平方英尺是多少平方英寸？（$1$ 英尺 $= 12$ 英寸）`,
          ),
          144 * a,
          [12 * a, 24 * a, a + 144],
          worked(
            [
              step(
                "Square the factor",
                "把换算因数平方",
                `A square foot is $12$ inches by $12$ inches, so it holds $12 \\times 12 = 144$ square inches.`,
                `$1$ 平方英尺是 $12$ 英寸乘 $12$ 英寸，即 $12 \\times 12 = 144$ 平方英寸。`,
              ),
              step("Multiply", "相乘", `$${a} \\times 144 = ${144 * a}$.`, `$${a} \\times 144 = ${144 * a}$。`),
            ],
            t(`$\\frac{${144 * a}}{144} = ${a}$ square feet.`, `$\\frac{${144 * a}}{144} = ${a}$ 平方英尺。`),
            [
              t(`This converts only one of the two dimensions.`, `这只换算了两个方向中的一个。`),
              t(`This doubles $12$ instead of squaring it.`, `这是把 $12$ 乘以 $2$，而不是平方。`),
              t(`This adds $144$ instead of multiplying by it.`, `这是加 $144$，而不是乘以 $144$。`),
            ],
          ),
        );
      return spr(
        t(
          `A floor has an area of $${b}$ square yards. What is its area in square feet? ($1$ yard $= 3$ feet)`,
          `一块地面的面积是 $${b}$ 平方码。它是多少平方英尺？（$1$ 码 $= 3$ 英尺）`,
        ),
        9 * b,
        [3 * b, 6 * b, b + 9],
        worked(
          [
            step(
              "Square the factor",
              "把换算因数平方",
              `A square yard is $3$ feet by $3$ feet, so it holds $3 \\times 3 = 9$ square feet.`,
              `$1$ 平方码是 $3$ 英尺乘 $3$ 英尺，即 $3 \\times 3 = 9$ 平方英尺。`,
            ),
            step("Multiply", "相乘", `$${b} \\times 9 = ${9 * b}$.`, `$${b} \\times 9 = ${9 * b}$。`),
          ],
          t(`$\\frac{${9 * b}}{9} = ${b}$ square yards.`, `$\\frac{${9 * b}}{9} = ${b}$ 平方码。`),
          [
            t(`This converts only one of the two dimensions.`, `这只换算了两个方向中的一个。`),
            t(`This doubles $3$ instead of squaring it.`, `这是把 $3$ 乘以 $2$，而不是平方。`),
            t(`This adds $9$ instead of multiplying by it.`, `这是加 $9$，而不是乘以 $9$。`),
          ],
        ),
      );
    },
  ),
  spec("Ratios", "比", ["ratios"], (rng, hard) => {
    const [a, b, k] = [rng.int(2, 9), rng.int(2, 9), rng.int(2, 15)];
    if (!hard)
      return mc(
        rng,
        t(
          `A class has $${a * k}$ girls and $${b * k}$ boys. What is the ratio of girls to all students?`,
          `一个班有 $${a * k}$ 名女生和 $${b * k}$ 名男生。女生与全班学生的比是多少？`,
        ),
        Q.of(a, a + b),
        [Q.of(a, b), Q.of(b, a + b), Q.of(a + b, a), Q.of(a + b, b)],
        worked(
          [
            step(
              "Count all the students",
              "求全班人数",
              `$${a * k} + ${b * k} = ${(a + b) * k}$.`,
              `$${a * k} + ${b * k} = ${(a + b) * k}$。`,
            ),
            step(
              "Write the ratio and simplify",
              "写出比并化简",
              `$\\frac{${a * k}}{${(a + b) * k}} = ${Q.of(a, a + b).toLatex()}$.`,
              `$\\frac{${a * k}}{${(a + b) * k}} = ${Q.of(a, a + b).toLatex()}$。`,
            ),
          ],
          t(
            `The boys make up $${Q.of(b, a + b).toLatex()}$ of the class, and $${Q.of(a, a + b).toLatex()} + ${Q.of(b, a + b).toLatex()} = 1$.`,
            `男生占全班的 $${Q.of(b, a + b).toLatex()}$，且 $${Q.of(a, a + b).toLatex()} + ${Q.of(b, a + b).toLatex()} = 1$。`,
          ),
          [
            t(`This compares girls with boys, not with all students.`, `这是女生与男生的比，不是与全班学生的比。`),
            t(`This is the ratio of boys to all students.`, `这是男生与全班学生的比。`),
            t(`This is upside down: all students to girls.`, `这是倒过来的：全班学生与女生的比。`),
            t(`This compares all students with boys.`, `这是全班学生与男生的比。`),
          ],
        ),
      );
    return spr(
      t(
        `The ratio of $x$ to $y$ is $${a}:${b}$, and $x = ${a * k}$. What is the value of $y$?`,
        `$x$ 与 $y$ 的比是 $${a}:${b}$，且 $x = ${a * k}$。$y$ 的值是多少？`,
      ),
      b * k,
      [a * k, k, (a + b) * k],
      worked(
        [
          step("Find the scale", "求倍数", `$\\frac{${a * k}}{${a}} = ${k}$.`, `$\\frac{${a * k}}{${a}} = ${k}$。`),
          step("Scale the other term", "放大另一项", `$y = ${b} \\times ${k} = ${b * k}$.`, `$y = ${b} \\times ${k} = ${b * k}$。`),
        ],
        t(`$${a * k} : ${b * k}$ divides by $${k}$ to $${a} : ${b}$.`, `$${a * k} : ${b * k}$ 同除以 $${k}$ 得 $${a} : ${b}$。`),
        [
          t(`This is the value of $x$.`, `这是 $x$ 的值。`),
          t(`This is the scale factor, not $y$.`, `这是倍数，不是 $y$。`),
          t(`This is $x + y$.`, `这是 $x + y$。`),
        ],
      ),
    );
  }),
  spec("Applying Ratios", "应用比", ["manipulating-ratios-in-various-contexts"], (rng, hard) => {
    const [a, b, k] = [rng.int(2, 9), rng.int(2, 9), rng.int(3, 20)];
    if (!hard)
      return mc(
        rng,
        t(
          `Red and white paint are mixed in the ratio $${a}:${b}$. If $${(a + b) * k}$ liters are made in total, how many liters are red?`,
          `红漆和白漆按 $${a}:${b}$ 混合。若总共配成 $${(a + b) * k}$ 升，其中红漆多少升？`,
        ),
        a * k,
        [b * k + (a === b ? 1 : 0), a + k, (a + b) * k - 1],
        worked(
          [
            step("Count the parts", "数份数", `$${a} + ${b} = ${a + b}$ equal parts.`, `共 $${a} + ${b} = ${a + b}$ 等份。`),
            step(
              "Find one part",
              "求一份",
              `$\\frac{${(a + b) * k}}{${a + b}} = ${k}$ liters.`,
              `$\\frac{${(a + b) * k}}{${a + b}} = ${k}$ 升。`,
            ),
            step("Take the red parts", "取红漆的份数", `$${a} \\times ${k} = ${a * k}$ liters.`, `$${a} \\times ${k} = ${a * k}$ 升。`),
          ],
          t(
            `White is $${b} \\times ${k} = ${b * k}$ liters, and $${a * k} + ${b * k} = ${(a + b) * k}$.`,
            `白漆是 $${b} \\times ${k} = ${b * k}$ 升，$${a * k} + ${b * k} = ${(a + b) * k}$。`,
          ),
          [
            a === b
              ? t(
                  `This is one liter more than the red paint; with equal parts, red is half the total.`,
                  `这比红漆多一升；份数相等时，红漆是总量的一半。`,
                )
              : t(`This is the amount of white paint.`, `这是白漆的量。`),
            t(`This adds the red parts to the size of a part instead of multiplying.`, `这是把红漆份数与一份的量相加，而不是相乘。`),
            t(`This is one less than the total, not the red paint.`, `这是总量减一，不是红漆的量。`),
          ],
        ),
      );
    return spr(
      t(
        `Red and white paint are mixed in the ratio $${a}:${b}$. A batch uses $${a * k}$ liters of red. What is the total amount of paint in the batch, in liters?`,
        `红漆和白漆按 $${a}:${b}$ 混合。一批用了 $${a * k}$ 升红漆。这批漆共多少升？`,
      ),
      (a + b) * k,
      [b * k, a * k + b, a * k],
      worked(
        [
          step("Find one part", "求一份", `$\\frac{${a * k}}{${a}} = ${k}$ liters.`, `$\\frac{${a * k}}{${a}} = ${k}$ 升。`),
          step(
            "Count all the parts",
            "求全部份数",
            `$(${a} + ${b}) \\times ${k} = ${(a + b) * k}$ liters.`,
            `$(${a} + ${b}) \\times ${k} = ${(a + b) * k}$ 升。`,
          ),
        ],
        t(
          `Red is $\\frac{${a}}{${a + b}}$ of the batch, and $\\frac{${a}}{${a + b}} \\times ${(a + b) * k} = ${a * k}$.`,
          `红漆占这批的 $\\frac{${a}}{${a + b}}$，$\\frac{${a}}{${a + b}} \\times ${(a + b) * k} = ${a * k}$。`,
        ),
        [
          t(`This is the white paint alone.`, `这只是白漆的量。`),
          t(`This adds $${b}$ liters, not $${b}$ parts.`, `这是加了 $${b}$ 升，而不是 $${b}$ 份。`),
          t(`This is the red paint alone.`, `这只是红漆的量。`),
        ],
      ),
    );
  }),
  spec("Working With Ratios in Various Settings", "在各种情境中运用比", ["manipulating-ratios-in-various-contexts"], (rng, hard) => {
    const [a, b, c, k] = [rng.int(2, 7), rng.int(2, 7), rng.int(2, 7), rng.int(2, 12)];
    if (!hard)
      return spr(
        t(
          `On a map, $${a}$ centimeters represents $${a * k * 5}$ kilometers. How many kilometers does $${b}$ centimeters represent?`,
          `地图上 $${a}$ 厘米代表 $${a * k * 5}$ 千米。$${b}$ 厘米代表多少千米？`,
        ),
        b * k * 5,
        [a * k * 5, b * k, k * 5],
        worked(
          [
            step(
              "Find the scale",
              "求比例尺",
              `$\\frac{${a * k * 5}}{${a}} = ${k * 5}$ kilometers per centimeter.`,
              `$\\frac{${a * k * 5}}{${a}} = ${k * 5}$ 千米每厘米。`,
            ),
            step(
              "Scale the new length",
              "按比例换算",
              `$${b} \\times ${k * 5} = ${b * k * 5}$ kilometers.`,
              `$${b} \\times ${k * 5} = ${b * k * 5}$ 千米。`,
            ),
          ],
          t(
            `$\\frac{${b * k * 5}}{${b}} = ${k * 5}$, the same scale as $\\frac{${a * k * 5}}{${a}}$.`,
            `$\\frac{${b * k * 5}}{${b}} = ${k * 5}$，与 $\\frac{${a * k * 5}}{${a}}$ 的比例相同。`,
          ),
          [
            t(`This is the distance for $${a}$ centimeters, not $${b}$.`, `这是 $${a}$ 厘米代表的距离，不是 $${b}$ 厘米的。`),
            t(
              `This uses $${k}$ kilometers per centimeter; each centimeter is $${k * 5}$ kilometers.`,
              `这是按每厘米 $${k}$ 千米算的；实际每厘米 $${k * 5}$ 千米。`,
            ),
            t(`This is the distance for one centimeter.`, `这是一厘米代表的距离。`),
          ],
        ),
      );
    const m = rng.int(2, 3);
    const [bm, top] = [b * m, a === b ? a + 1 : a];
    return spr(
      t(
        `The ratio of $a$ to $b$ is $${top}:${b}$, and the ratio of $b$ to $c$ is $${bm}:${c}$. If $c = ${c * k}$, what is the value of $a$?`,
        `$a$ 与 $b$ 的比是 $${top}:${b}$，$b$ 与 $c$ 的比是 $${bm}:${c}$。若 $c = ${c * k}$，$a$ 的值是多少？`,
      ),
      top * m * k,
      [bm * k, top * k, top * c * k],
      worked(
        [
          step(
            "Find b from c",
            "由丙求乙",
            `$c = ${c * k}$ is $${k}$ times $${c}$, so $b = ${k} \\times ${bm} = ${bm * k}$.`,
            `$c = ${c * k}$ 是 $${c}$ 的 $${k}$ 倍，所以 $b = ${k} \\times ${bm} = ${bm * k}$。`,
          ),
          step(
            "Find a from b",
            "由乙求甲",
            `$${bm * k}$ is $${m * k}$ times $${b}$, so $a = ${m * k} \\times ${top} = ${top * m * k}$.`,
            `$${bm * k}$ 是 $${b}$ 的 $${m * k}$ 倍，所以 $a = ${m * k} \\times ${top} = ${top * m * k}$。`,
          ),
        ],
        t(
          `$\\frac{${top * m * k}}{${bm * k}} = \\frac{${top}}{${b}}$ and $\\frac{${bm * k}}{${c * k}} = \\frac{${bm}}{${c}}$.`,
          `$\\frac{${top * m * k}}{${bm * k}} = \\frac{${top}}{${b}}$，且 $\\frac{${bm * k}}{${c * k}} = \\frac{${bm}}{${c}}$。`,
        ),
        [
          t(`This is the value of $b$, not $a$.`, `这是 $b$ 的值，不是 $a$。`),
          t(
            `This scales $${top}$ by $${k}$, but $b$ is $${bm * k}$, which is $${m * k}$ times $${b}$.`,
            `这是把 $${top}$ 乘以 $${k}$，但 $b$ 是 $${bm * k}$，是 $${b}$ 的 $${m * k}$ 倍。`,
          ),
          t(`This multiplies $${top}$ by the value of $c$.`, `这是把 $${top}$ 乘以 $c$ 的值。`),
        ],
      ),
    );
  }),
  spec("Rate Problems", "速率问题", ["unit-prices-and-speed"], (rng, hard) => {
    const [r, h, u] = [rng.int(2, 25), rng.int(2, 12), rng.int(2, 9)];
    if (!hard)
      return mc(
        rng,
        t(
          `A printer prints $${r}$ pages per minute. How many pages does it print in $${h}$ minutes?`,
          `打印机每分钟打印 $${r}$ 页。$${h}$ 分钟打印多少页？`,
        ),
        r * h,
        [r + h, Q.of(r, h), r * h + r],
        worked(
          [
            step(
              "Use amount = rate × time",
              "用数量等于速率乘时间",
              `The rate is $${r}$ pages per minute for $${h}$ minutes.`,
              `速率是每分钟 $${r}$ 页，共 $${h}$ 分钟。`,
            ),
            step("Multiply", "相乘", `$${r} \\times ${h} = ${r * h}$ pages.`, `$${r} \\times ${h} = ${r * h}$ 页。`),
          ],
          t(`$\\frac{${r * h}}{${h}} = ${r}$ pages per minute.`, `$\\frac{${r * h}}{${h}} = ${r}$ 页每分钟。`),
          [
            t(`This adds the rate and the time instead of multiplying.`, `这是把速率与时间相加，而不是相乘。`),
            t(`This divides the rate by the time.`, `这是用速率除以时间。`),
            t(`This is the pages for $${h + 1}$ minutes.`, `这是 $${h + 1}$ 分钟打印的页数。`),
          ],
        ),
      );
    return spr(
      t(
        `A worker earns $\\$${r * u}$ for $${u}$ hours of work. At this rate, how much does the worker earn for $${h}$ hours, in dollars?`,
        `一名工人工作 $${u}$ 小时挣 $\\$${r * u}$。按此速率，工作 $${h}$ 小时挣多少美元？`,
      ),
      r * h,
      [r * u * h, r, r * u + h],
      worked(
        [
          step(
            "Find the hourly rate",
            "求每小时工资",
            `$\\frac{${r * u}}{${u}} = ${r}$ dollars per hour.`,
            `$\\frac{${r * u}}{${u}} = ${r}$ 美元每小时。`,
          ),
          step("Multiply by the hours", "乘以小时数", `$${r} \\times ${h} = ${r * h}$.`, `$${r} \\times ${h} = ${r * h}$。`),
        ],
        t(
          `$\\frac{${r * h}}{${h}} = ${r} = \\frac{${r * u}}{${u}}$, the same rate.`,
          `$\\frac{${r * h}}{${h}} = ${r} = \\frac{${r * u}}{${u}}$，速率相同。`,
        ),
        [
          t(
            `This multiplies the pay for $${u}$ hours by $${h}$ without finding the hourly rate.`,
            `这是直接把 $${u}$ 小时的工资乘以 $${h}$，没有先求每小时工资。`,
          ),
          t(`This is the pay for one hour.`, `这是一小时的工资。`),
          t(`This adds $${h}$ dollars to the pay for $${u}$ hours.`, `这是在 $${u}$ 小时的工资上加了 $${h}$ 美元。`),
        ],
      ),
    );
  }),
  spec("Multistep Rate Problems", "多步速率问题", ["solving-multi-step-unit-price-problems"], (rng, hard) => {
    const [r, h, p, q] = [rng.int(2, 9) * 5, rng.int(2, 12), rng.int(2, 9), rng.int(2, 8)];
    if (!hard)
      return spr(
        t(
          `A machine fills $${r}$ bottles per hour. Each case holds $${q}$ bottles and sells for $\\$${p * q}$. How many dollars' worth of cases does the machine fill in $${h}$ hours? Partial cases count proportionally.`,
          `机器每小时灌装 $${r}$ 瓶。每箱装 $${q}$ 瓶，售价 $\\$${p * q}$。机器 $${h}$ 小时灌装的产品价值多少美元？（不满一箱的按比例计算。）`,
        ),
        r * h * p,
        [r * h, r * h * p * q, r * p],
        worked(
          [
            step("Count the bottles", "求瓶数", `$${r} \\times ${h} = ${r * h}$ bottles.`, `$${r} \\times ${h} = ${r * h}$ 瓶。`),
            step(
              "Find the value of a bottle",
              "求每瓶价值",
              `$\\frac{${p * q}}{${q}} = ${p}$ dollars.`,
              `$\\frac{${p * q}}{${q}} = ${p}$ 美元。`,
            ),
            step("Multiply", "相乘", `$${r * h} \\times ${p} = ${r * h * p}$.`, `$${r * h} \\times ${p} = ${r * h * p}$。`),
          ],
          t(
            `In cases: $\\frac{${r * h}}{${q}}$ cases at $${p * q}$ dollars each, and $\\frac{${r * h}}{${q}} \\times ${p * q} = ${r * h * p}$.`,
            `按箱算：$\\frac{${r * h}}{${q}}$ 箱，每箱 $${p * q}$ 美元，$\\frac{${r * h}}{${q}} \\times ${p * q} = ${r * h * p}$。`,
          ),
          [
            t(`This is the number of bottles, not dollars.`, `这是瓶数，不是美元数。`),
            t(`This prices every bottle at the price of a whole case.`, `这是把每瓶都按整箱的价格算了。`),
            t(`This is the value filled in one hour.`, `这是一小时灌装的价值。`),
          ],
        ),
      );
    return spr(
      t(
        `Pump A delivers $${r}$ liters per minute and pump B delivers $${r + p}$ liters per minute. Working together, how many minutes do they take to deliver $${(2 * r + p) * h}$ liters?`,
        `A 泵每分钟输送 $${r}$ 升，B 泵每分钟输送 $${r + p}$ 升。两台一起工作，输送 $${(2 * r + p) * h}$ 升需要多少分钟？`,
      ),
      h,
      [2 * h, Q.of((2 * r + p) * h, r), h + p],
      worked(
        [
          step(
            "Add the rates",
            "速率相加",
            `$${r} + ${r + p} = ${2 * r + p}$ liters per minute.`,
            `$${r} + ${r + p} = ${2 * r + p}$ 升每分钟。`,
          ),
          step(
            "Divide the amount by the rate",
            "数量除以速率",
            `$\\frac{${(2 * r + p) * h}}{${2 * r + p}} = ${h}$ minutes.`,
            `$\\frac{${(2 * r + p) * h}}{${2 * r + p}} = ${h}$ 分钟。`,
          ),
        ],
        t(
          `In $${h}$ minutes pump A delivers $${r * h}$ liters and pump B $${(r + p) * h}$, and $${r * h} + ${(r + p) * h} = ${(2 * r + p) * h}$.`,
          `$${h}$ 分钟内 A 泵输送 $${r * h}$ 升，B 泵输送 $${(r + p) * h}$ 升，$${r * h} + ${(r + p) * h} = ${(2 * r + p) * h}$。`,
        ),
        [
          t(`This doubles the time; working together shortens it.`, `这是把时间加倍了；一起工作会缩短时间。`),
          t(`This is the time for pump A working alone.`, `这是 A 泵单独工作所需的时间。`),
          t(`This adds the difference in rates to the time.`, `这是把两泵速率之差加到了时间上。`),
        ],
      ),
    );
  }),
  spec("Speed Problems", "速度问题", ["unit-prices-and-speed"], (rng, hard) => {
    const [v, h, w, g] = [rng.int(5, 14) * 5, rng.int(2, 8), rng.int(3, 16) * 5, rng.int(2, 8)];
    if (!hard)
      return mc(
        rng,
        t(
          `A car travels at $${v}$ miles per hour for $${h}$ hours. How far does it travel, in miles?`,
          `汽车以每小时 $${v}$ 英里行驶 $${h}$ 小时。它行驶了多少英里？`,
        ),
        v * h,
        [v + h, Q.of(v, h), v * h + v],
        worked(
          [
            step(
              "Use distance = speed × time",
              "用路程等于速度乘时间",
              `The speed is $${v}$ miles per hour for $${h}$ hours.`,
              `速度是每小时 $${v}$ 英里，共 $${h}$ 小时。`,
            ),
            step("Multiply", "相乘", `$${v} \\times ${h} = ${v * h}$ miles.`, `$${v} \\times ${h} = ${v * h}$ 英里。`),
          ],
          t(`$\\frac{${v * h}}{${h}} = ${v}$ miles per hour.`, `$\\frac{${v * h}}{${h}} = ${v}$ 英里每小时。`),
          [
            t(`This adds the speed and the time instead of multiplying.`, `这是把速度与时间相加，而不是相乘。`),
            t(`This divides the speed by the time.`, `这是用速度除以时间。`),
            t(`This is the distance for $${h + 1}$ hours.`, `这是 $${h + 1}$ 小时的路程。`),
          ],
        ),
      );
    const avg = Q.of(v * h + w * g, h + g).toLatex();
    return spr(
      t(
        `A car travels at $${v}$ miles per hour for $${h}$ hours and then at $${w}$ miles per hour for $${g}$ hours. What is its average speed for the whole trip, in miles per hour?`,
        `汽车先以每小时 $${v}$ 英里行驶 $${h}$ 小时，再以每小时 $${w}$ 英里行驶 $${g}$ 小时。全程平均速度是每小时多少英里？`,
      ),
      Q.of(v * h + w * g, h + g),
      [Q.of(v + w, 2), v * h + w * g, Q.of(v * h + w * g, 2)],
      worked(
        [
          step(
            "Find the total distance",
            "求总路程",
            `$${v} \\times ${h} + ${w} \\times ${g} = ${v * h} + ${w * g} = ${v * h + w * g}$ miles.`,
            `$${v} \\times ${h} + ${w} \\times ${g} = ${v * h} + ${w * g} = ${v * h + w * g}$ 英里。`,
          ),
          step("Find the total time", "求总时间", `$${h} + ${g} = ${h + g}$ hours.`, `$${h} + ${g} = ${h + g}$ 小时。`),
          step("Divide", "相除", `$\\frac{${v * h + w * g}}{${h + g}} = ${avg}$.`, `$\\frac{${v * h + w * g}}{${h + g}} = ${avg}$。`),
        ],
        t(
          `$${avg} \\times ${h + g} = ${v * h + w * g}$, the total distance.`,
          `$${avg} \\times ${h + g} = ${v * h + w * g}$，正是总路程。`,
        ),
        [
          t(`This averages the two speeds, ignoring how long the car spent at each.`, `这是把两个速度直接平均，忽略了各自行驶的时间。`),
          t(`This is the total distance, not a speed.`, `这是总路程，不是速度。`),
          t(
            `This divides by the $2$ parts of the trip instead of the $${h + g}$ hours.`,
            `这是除以行程的 $2$ 段，而不是 $${h + g}$ 小时。`,
          ),
        ],
      ),
    );
  }),
  spec("Solving Equations Describing Proportional Relationships", "解描述比例关系的方程", ["ratios"], (rng, hard) => {
    const [k, a, b] = [rng.int(2, 12), rng.int(2, 12), rng.int(2, 15)];
    if (!hard)
      return mc(
        rng,
        t(
          `$y$ is directly proportional to $x$, and $y = ${k * a}$ when $x = ${a}$. What is $y$ when $x = ${b}$?`,
          `$y$ 与 $x$ 成正比，$x = ${a}$ 时 $y = ${k * a}$。$x = ${b}$ 时 $y$ 是多少？`,
        ),
        k * b,
        [k + b, k * a + b, k * (a + b)],
        worked(
          [
            step(
              "Find the constant",
              "求比例常数",
              `$k = \\frac{y}{x} = \\frac{${k * a}}{${a}} = ${k}$, so $y = ${k}x$.`,
              `$k = \\frac{y}{x} = \\frac{${k * a}}{${a}} = ${k}$，所以 $y = ${k}x$。`,
            ),
            step("Substitute", "代入", `$y = ${k} \\times ${b} = ${k * b}$.`, `$y = ${k} \\times ${b} = ${k * b}$。`),
          ],
          t(
            `$\\frac{${k * b}}{${b}} = ${k} = \\frac{${k * a}}{${a}}$, the same ratio.`,
            `$\\frac{${k * b}}{${b}} = ${k} = \\frac{${k * a}}{${a}}$，比值相同。`,
          ),
          [
            t(`This adds the constant and $x$ instead of multiplying.`, `这是把常数与 $x$ 相加，而不是相乘。`),
            t(
              `This adds $${b}$ to the old $y$; proportional values scale, they do not shift.`,
              `这是在原来的 $y$ 上加 $${b}$；成正比的量是按比例变化，而不是平移。`,
            ),
            t(`This multiplies the constant by $${a} + ${b}$ instead of $${b}$.`, `这是用常数乘以 $${a} + ${b}$，而不是乘以 $${b}$。`),
          ],
        ),
      );
    return spr(
      t(`Solve for $x$: $\\frac{x}{${a}} = \\frac{${k * b}}{${b}}$.`, `解 $x$：$\\frac{x}{${a}} = \\frac{${k * b}}{${b}}$。`),
      k * a,
      [k, k * b, a * b],
      worked(
        [
          step("Simplify the right side", "化简右边", `$\\frac{${k * b}}{${b}} = ${k}$.`, `$\\frac{${k * b}}{${b}} = ${k}$。`),
          step("Multiply both sides", "两边同乘", `$x = ${k} \\times ${a} = ${k * a}$.`, `$x = ${k} \\times ${a} = ${k * a}$。`),
        ],
        t(`$\\frac{${k * a}}{${a}} = ${k}$, which matches the right side.`, `$\\frac{${k * a}}{${a}} = ${k}$，与右边相等。`),
        [
          t(`This is the value of the right side, not $x$.`, `这是右边的值，不是 $x$。`),
          t(`This is the numerator on the right, not $x$.`, `这是右边的分子，不是 $x$。`),
          t(`This multiplies the two denominators.`, `这是把两个分母相乘。`),
        ],
      ),
    );
  }),
  spec("Calculating Density", "计算密度", ["density"], (rng, hard) => {
    const [d, v, s] = [rng.int(2, 19), rng.int(3, 30), rng.int(2, 6)];
    if (!hard)
      return mc(
        rng,
        t(
          `An object has a mass of $${d * v}$ grams and a volume of $${v}$ cubic centimeters. What is its density, in grams per cubic centimeter?`,
          `一个物体的质量为 $${d * v}$ 克，体积为 $${v}$ 立方厘米。它的密度是多少克每立方厘米？`,
        ),
        d,
        [d * v + v, d * v - v, d + v],
        worked(
          [
            step(
              "Use density = mass ÷ volume",
              "用密度等于质量除以体积",
              `Density is grams per cubic centimeter, so divide the mass by the volume.`,
              `密度是每立方厘米的克数，所以用质量除以体积。`,
            ),
            step("Divide", "相除", `$\\frac{${d * v}}{${v}} = ${d}$.`, `$\\frac{${d * v}}{${v}} = ${d}$。`),
          ],
          t(`$${d} \\times ${v} = ${d * v}$ grams.`, `$${d} \\times ${v} = ${d * v}$ 克。`),
          [
            t(`This adds the mass and the volume; density divides them.`, `这是把质量与体积相加；密度是两者相除。`),
            t(`This subtracts the volume from the mass; density divides them.`, `这是用质量减体积；密度是两者相除。`),
            t(
              `A density of $${d + v}$ would give a mass of $${(d + v) * v}$ grams, not $${d * v}$.`,
              `密度为 $${d + v}$ 时质量是 $${(d + v) * v}$ 克，不是 $${d * v}$ 克。`,
            ),
          ],
        ),
      );
    return spr(
      t(
        `A cube with side length $${s}$ centimeters has a density of $${d}$ grams per cubic centimeter. What is its mass, in grams?`,
        `一个边长为 $${s}$ 厘米的立方体密度为 $${d}$ 克每立方厘米。它的质量是多少克？`,
      ),
      d * s ** 3,
      [d * s, d * s * s, s ** 3],
      worked(
        [
          step("Find the volume", "求体积", `$${s}^3 = ${s ** 3}$ cubic centimeters.`, `$${s}^3 = ${s ** 3}$ 立方厘米。`),
          step(
            "Multiply by the density",
            "乘以密度",
            `$${d} \\times ${s ** 3} = ${d * s ** 3}$ grams.`,
            `$${d} \\times ${s ** 3} = ${d * s ** 3}$ 克。`,
          ),
        ],
        t(
          `$\\frac{${d * s ** 3}}{${s ** 3}} = ${d}$ grams per cubic centimeter.`,
          `$\\frac{${d * s ** 3}}{${s ** 3}} = ${d}$ 克每立方厘米。`,
        ),
        [
          t(`This uses the side length as the volume.`, `这是把边长当成了体积。`),
          t(`This uses the area of one face, $${s}^2$, as the volume.`, `这是把一个面的面积 $${s}^2$ 当成了体积。`),
          t(`This is the volume, not the mass.`, `这是体积，不是质量。`),
        ],
      ),
    );
  }),
  spec("Descriptions of Physical Phenomena", "描述物理现象", ["interpreting-descriptions-of-physical-phenomena"], (rng, hard) => {
    const [g, k, f] = [rng.int(2, 9), rng.int(2, 12), rng.int(2, 6)];
    if (!hard)
      return mc(
        rng,
        t(
          `The energy of a moving object is given by $E = ${k}v^2$, where $v$ is its speed. If the speed is multiplied by $${f}$, by what factor is the energy multiplied?`,
          `运动物体的能量为 $E = ${k}v^2$，其中 $v$ 是速度。若速度乘以 $${f}$，能量乘以多少？`,
        ),
        f * f,
        [f, 2 * f + 1, f * f + f],
        worked(
          [
            step(
              "Replace the speed",
              "替换速度",
              `With speed $${f}v$: $E = ${k}(${f}v)^2 = ${k} \\times ${f * f}v^2$.`,
              `速度为 $${f}v$ 时：$E = ${k}(${f}v)^2 = ${k} \\times ${f * f}v^2$。`,
            ),
            step(
              "Compare",
              "比较",
              `That is $${f * f}$ times $${k}v^2$, so the factor is $${f}^2 = ${f * f}$.`,
              `这是 $${k}v^2$ 的 $${f * f}$ 倍，所以倍数是 $${f}^2 = ${f * f}$。`,
            ),
          ],
          t(
            `With $v = 1$, $E = ${k}$; with $v = ${f}$, $E = ${k} \\times ${f * f} = ${k * f * f}$, and $\\frac{${k * f * f}}{${k}} = ${f * f}$.`,
            `$v = 1$ 时 $E = ${k}$；$v = ${f}$ 时 $E = ${k} \\times ${f * f} = ${k * f * f}$，$\\frac{${k * f * f}}{${k}} = ${f * f}$。`,
          ),
          [
            t(
              `This would be true if the energy were proportional to the speed, but the speed is squared.`,
              `若能量与速度成正比才是这样，但速度是平方的。`,
            ),
            t(`This is not $${f}$ squared; the factor is $${f} \\times ${f}$.`, `这不是 $${f}$ 的平方；倍数应是 $${f} \\times ${f}$。`),
            t(`This adds $${f}$ to the square.`, `这是在平方上又加了 $${f}$。`),
          ],
        ),
      );
    return spr(
      t(
        `The pressure of a gas at constant temperature is $P = \\frac{${g * k * f}}{V}$, where $V$ is its volume. When $V$ changes from $${g}$ to $${g * f}$, what is the new pressure?`,
        `恒温下气体的压强为 $P = \\frac{${g * k * f}}{V}$，其中 $V$ 是体积。当 $V$ 由 $${g}$ 变为 $${g * f}$ 时，新的压强是多少？`,
      ),
      k,
      [k * f, g * k * f, k + f],
      worked(
        [
          step(
            "Substitute the new volume",
            "代入新体积",
            `$P = \\frac{${g * k * f}}{${g * f}}$.`,
            `$P = \\frac{${g * k * f}}{${g * f}}$。`,
          ),
          step("Divide", "相除", `$\\frac{${g * k * f}}{${g * f}} = ${k}$.`, `$\\frac{${g * k * f}}{${g * f}} = ${k}$。`),
        ],
        t(
          `The old pressure is $\\frac{${g * k * f}}{${g}} = ${k * f}$; the volume grew by a factor of $${f}$, so the pressure shrank by that factor: $\\frac{${k * f}}{${f}} = ${k}$.`,
          `原压强为 $\\frac{${g * k * f}}{${g}} = ${k * f}$；体积变为 $${f}$ 倍，压强就缩小为原来的 $\\frac{1}{${f}}$：$\\frac{${k * f}}{${f}} = ${k}$。`,
        ),
        [
          t(`This is the pressure at the old volume $${g}$.`, `这是原体积 $${g}$ 时的压强。`),
          t(`This is the numerator, not a pressure at either volume.`, `这是分子，不是任一体积下的压强。`),
          t(`This adds instead of dividing.`, `这是相加，而不是相除。`),
        ],
      ),
    );
  }),
];

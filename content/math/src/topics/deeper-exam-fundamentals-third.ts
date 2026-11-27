// A third knowledge point for the first half of the exam fundamentals topics that still had two.

import type { KnowledgePointDef } from "@ga/content";
import { Q } from "@ga/subject-math";

import { reasoned } from "../wrong-reasons.ts";
import { choose, tableFigure } from "./early-grades-more-kit.ts";
import { lesson, valued } from "./grade-6-kit.ts";
import { chooseFilled, pn, pow, rationalWhy, type Slip, signed, skill, term, walked, wholeWhy } from "./third-kit.ts";
import { tapeFigure } from "./upper-grades-kit.ts";

/** Rng is the random source a generator receives. */
type Rng = Parameters<KnowledgePointDef["generate"]>[0];

/** nz picks a nonzero integer of size at most n. */
const nz = (rng: Rng, n: number) => rng.int(1, n) * (rng.bool() ? 1 : -1);

/** paren writes a negative number in parentheses. */
const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);

/** table writes a function table with its inputs and outputs. */
const table = (xs: readonly number[], ys: readonly number[]) =>
  `$$\\begin{array}{c|${xs.map(() => "c").join("")}} x & ${xs.join(" & ")} \\\\ \\hline f(x) & ${ys.join(" & ")} \\end{array}$$`;

/** triples lists small Pythagorean triples. */
const triples: readonly (readonly [number, number, number])[] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [6, 8, 10],
  [9, 12, 15],
  [20, 21, 29],
];

/** deeperExamFundamentalsThirdPoints holds these third knowledge points, by topic in the exam shard. */
export const deeperExamFundamentalsThirdPoints: Readonly<Record<string, readonly KnowledgePointDef[]>> = {
  "adding-rational-expressions-using-polynomial-factorization": [
    skill(
      "subtracting-with-a-factored-denominator",
      ["Subtracting with a factored denominator", "分母可分解时的减法"],
      [
        "Subtraction follows the same path as addition. Factor the denominators, rewrite over the common denominator, and look for a factor in the new numerator that cancels with the denominator.\n\n> **Watch out.** Rewrite both fractions over the common denominator before you subtract. $\\frac{1}{x - 3}$ becomes $\\frac{x + 3}{x^{2} - 9}$, not $\\frac{1}{x^{2} - 9}$.",
        "减法与加法的步骤相同。分解分母，通分，再看新分子中有没有能与分母约去的因式。\n\n> **注意。** 两个分数都通分后再相减。$\\frac{1}{x - 3}$ 要变成 $\\frac{x + 3}{x^{2} - 9}$，不是 $\\frac{1}{x^{2} - 9}$。",
      ],
      (rng) => {
        const a = rng.int(1, 40);
        const den = `(x - ${a})(x + ${a})`;
        return reasoned(
          chooseFilled(
            rng,
            [
              `Write $\\frac{1}{x - ${a}} - \\frac{${2 * a}}{x^2 - ${a * a}}$ as a single fraction in lowest terms.`,
              `把 $\\frac{1}{x - ${a}} - \\frac{${2 * a}}{x^2 - ${a * a}}$ 写成一个最简分式。`,
            ],
            `\\frac{1}{x + ${a}}`,
            [`\\frac{1}{x - ${a}}`, `\\frac{${1 - 2 * a}}{x^2 - ${a * a}}`, `\\frac{x + ${a}}{x^2 - ${a * a}}`],
            walked(
              [
                [["Factor the denominator", "分解分母"], ["It is a difference of squares:", "它是平方差："], [`x^{2} - ${a * a} = ${den}`]],
                [
                  ["Use the common denominator", "通分"],
                  [
                    `Multiply the first fraction by $\\frac{x + ${a}}{x + ${a}}$ and subtract the numerators:`,
                    `把第一个分数乘以 $\\frac{x + ${a}}{x + ${a}}$，再把分子相减：`,
                  ],
                  [`\\frac{x + ${a} - ${2 * a}}{${den}} = \\frac{x - ${a}}{${den}}`],
                ],
                [["Cancel", "约分"], [`The factor $x - ${a}$ cancels:`, `因式 $x - ${a}$ 约去：`], [`\\frac{1}{x + ${a}}`]],
              ],
              [
                `At $x = ${a + 1}$: $1 - \\frac{${2 * a}}{${2 * a + 1}} = \\frac{1}{${2 * a + 1}}$, and $\\frac{1}{${a + 1} + ${a}} = \\frac{1}{${2 * a + 1}}$ too.`,
                `$x = ${a + 1}$ 时：$1 - \\frac{${2 * a}}{${2 * a + 1}} = \\frac{1}{${2 * a + 1}}$，而 $\\frac{1}{${a + 1} + ${a}}$ 也等于 $\\frac{1}{${2 * a + 1}}$。`,
              ],
            ),
          ),
          [
            [
              `$\\frac{1}{x - ${a}}$`,
              `This cancels the wrong factor. The numerator $x - ${a}$ cancels with $x - ${a}$ below, leaving $x + ${a}$.`,
              `这里约错了因式。分子 $x - ${a}$ 与分母的 $x - ${a}$ 约去，剩下的是 $x + ${a}$。`,
            ],
            [
              `$\\frac{${1 - 2 * a}}{x^2 - ${a * a}}$`,
              `This subtracts the numerators without rewriting $\\frac{1}{x - ${a}}$ over the common denominator.`,
              `这里没有先把 $\\frac{1}{x - ${a}}$ 通分，就直接把分子相减了。`,
            ],
            [
              `$\\frac{x + ${a}}{x^2 - ${a * a}}$`,
              `This rewrites the first fraction but forgets to subtract $\\frac{${2 * a}}{x^{2} - ${a * a}}$.`,
              `这里只把第一个分数通分了，忘了减去 $\\frac{${2 * a}}{x^{2} - ${a * a}}$。`,
            ],
          ],
        );
      },
    ),
  ],
  "adjusting-outcomes-to-a-target-probability": [
    skill(
      "removing-to-reach-a-target",
      ["Removing to reach a target", "减少数量以达到目标概率"],
      [
        "Removing only blue marbles leaves the red count unchanged. So the target probability tells you the new total from the red count, and the difference from the old total is what must go.\n\n> **Watch out.** The target fixes the new total, not the number removed. With $3$ red marbles, $17$ blue ones and a target of $\\frac{1}{4}$, the new total is $12$, so $20 - 12 = 8$ blue marbles go, not $12$.",
        "只拿走蓝球时，红球数不变。所以由目标概率和红球数可以求出新的总数，它与原总数的差就是要拿走的数量。\n\n> **注意。** 目标概率确定的是新的总数，而不是拿走的数量。有 $3$ 个红球、$17$ 个蓝球，目标概率为 $\\frac{1}{4}$ 时，新的总数是 $12$，所以要拿走 $20 - 12 = 8$ 个蓝球，而不是 $12$ 个。",
      ],
      (rng) => {
        const [p, q] = rng.pick<[number, number]>([
          [1, 2],
          [1, 3],
          [2, 3],
          [1, 4],
          [3, 4],
          [2, 5],
          [3, 5],
        ]);
        const k = rng.int(2, 8);
        const n = rng.int(2, 20);
        const blue = (q - p) * k + n;
        const total = p * k + blue;
        return wholeWhy(
          [
            `A bag contains ${p * k} red marbles and ${blue} blue marbles. How many blue marbles must be removed so that the probability of drawing red is $\\frac{${p}}{${q}}$?`,
            `袋中有 ${p * k} 个红球和 ${blue} 个蓝球。要拿走多少个蓝球，才能使摸到红球的概率为 $\\frac{${p}}{${q}}$？`,
          ],
          n,
          [
            [
              q * k,
              `$${q * k}$ is the new total of marbles, not the number removed. The bag holds $${total}$, so $${total} - ${q * k} = ${n}$ must go.`,
              `$${q * k}$ 是新的总数，而不是拿走的数量。袋中共有 $${total}$ 个球，所以要拿走 $${total} - ${q * k} = ${n}$ 个。`,
            ],
            [
              (q - p) * k,
              `$${(q - p) * k}$ is the number of blue marbles that stay. The number removed is $${blue} - ${(q - p) * k} = ${n}$.`,
              `$${(q - p) * k}$ 是留下的蓝球数。拿走的是 $${blue} - ${(q - p) * k} = ${n}$ 个。`,
            ],
            [
              n + p * k,
              `This takes the blue marbles that stay away from the whole bag, red marbles included: $${total} - ${(q - p) * k}$. Take them away from the blue marbles only: $${blue} - ${(q - p) * k} = ${n}$.`,
              `这是用整袋球（包括红球）减去留下的蓝球：$${total} - ${(q - p) * k}$。应当只用蓝球去减：$${blue} - ${(q - p) * k} = ${n}$。`,
            ],
          ],
          [
            [
              ["Find the new total", "求新的总数"],
              [
                `The ${p * k} red marbles stay, and they must be $\\frac{${p}}{${q}}$ of the bag, so the new total is $${p * k} \\div \\frac{${p}}{${q}} = ${q * k}$.`,
                `${p * k} 个红球都留下，它们必须占整袋的 $\\frac{${p}}{${q}}$，所以新的总数是 $${p * k} \\div \\frac{${p}}{${q}} = ${q * k}$。`,
              ],
            ],
            [
              ["Find how many go", "求拿走的数量"],
              [
                `Of those, $${q * k} - ${p * k} = ${(q - p) * k}$ are blue, so $${blue} - ${(q - p) * k} = ${n}$ blue marbles are removed.`,
                `其中蓝球有 $${q * k} - ${p * k} = ${(q - p) * k}$ 个，所以要拿走 $${blue} - ${(q - p) * k} = ${n}$ 个蓝球。`,
              ],
            ],
          ],
          [
            `After removing ${n}, the bag holds ${p * k} red marbles out of ${q * k}, and $\\frac{${p * k}}{${q * k}} = \\frac{${p}}{${q}}$.`,
            `拿走 ${n} 个后，袋中 ${q * k} 个球里有 ${p * k} 个红球，而 $\\frac{${p * k}}{${q * k}} = \\frac{${p}}{${q}}$。`,
          ],
          (v) => [
            `Removing ${v} leaves ${total - v} marbles, and $\\frac{${p * k}}{${total - v}}$ is not $\\frac{${p}}{${q}}$.`,
            `拿走 ${v} 个后剩下 ${total - v} 个球，而 $\\frac{${p * k}}{${total - v}}$ 不等于 $\\frac{${p}}{${q}}$。`,
          ],
        );
      },
    ),
  ],
  "algebraic-expressions-with-rates-and-ratios": [
    skill(
      "a-cost-with-a-unit-change",
      ["A cost with a unit change", "含单位换算的费用"],
      [
        "Divide to get the rate for one item, multiply by the number of items, and then deal with the units. A cost in cents becomes a cost in dollars by dividing by 100.\n\n> **Watch out.** A larger unit holds many of the smaller ones, so the number of larger units is smaller: divide by the conversion factor, do not multiply. And the amount for one part is the total divided by the number of parts, not the other way around.",
        "先相除得到一件的单价，再乘件数，最后处理单位。以分计的费用除以 100 就变成以元计的费用。\n\n> **注意。** 一个较大的单位包含许多较小的单位，所以换成较大单位后数目变小：要除以换算率，而不是乘以它。一个零件所需的量是总量除以零件数，不要颠倒。",
      ],
      (rng) => {
        const [a, b, c] = rng.sample(["a", "b", "c", "d", "k", "m", "n", "p", "q", "r", "s", "t"], 3) as [string, string, string];
        const per = rng.pick([100, 1000, 60]);
        const unit =
          per === 100
            ? (["cents", "dollars", "分", "元"] as const)
            : per === 1000
              ? (["grams", "kilograms", "克", "千克"] as const)
              : (["seconds", "minutes", "秒", "分钟"] as const);
        return reasoned(
          chooseFilled(
            rng,
            [
              `It takes ${unit[0] === "cents" ? `$${a}$ cents to buy` : unit[0] === "grams" ? `$${a}$ grams of metal to make` : `$${a}$ seconds to make`} $${b}$ parts. At this rate, how many ${unit[1]} does it take for $${c}$ parts?`,
              `做 $${b}$ 个零件需要 $${a}$ ${unit[2]}。按此比率，$${c}$ 个零件需要多少${unit[3]}？`,
            ],
            `\\frac{${a}${c}}{${per}${b}}`,
            [`\\frac{${a}${c}}{${b}}`, `\\frac{${per}${a}${c}}{${b}}`, `\\frac{${b}${c}}{${per}${a}}`],
            [
              `**Step 1: Find the amount for one part.** One part takes $\\frac{${a}}{${b}}$ ${unit[0]}.\n\n**Step 2: Multiply by the number of parts.** $${c}$ parts take $\\frac{${a}${c}}{${b}}$ ${unit[0]}.\n\n**Step 3: Change the unit.** Every $${per}$ ${unit[0]} make $1$ in ${unit[1]}, so divide by $${per}$:\n\n$$\\frac{${a}${c}}{${b}} \\div ${per} = \\frac{${a}${c}}{${per}${b}}$$\n\n**Check.** Try $${a} = ${per}$ and $${b} = 1$, so that one part takes $${per}$ ${unit[0]}, which is $1$ when measured in ${unit[1]}: then $${c}$ parts take $${c}$ ${unit[1]}, and the expression gives $\\frac{${per}${c}}{${per}} = ${c}$.`,
              `**第一步：求一个零件所需的量。** 一个零件需要 $\\frac{${a}}{${b}}$ ${unit[2]}。\n\n**第二步：乘以零件数。** $${c}$ 个零件需要 $\\frac{${a}${c}}{${b}}$ ${unit[2]}。\n\n**第三步：换算单位。** 一${unit[3]}等于 $${per}$ ${unit[2]}，所以除以 $${per}$：\n\n$$\\frac{${a}${c}}{${b}} \\div ${per} = \\frac{${a}${c}}{${per}${b}}$$\n\n**检验。** 取 $${a} = ${per}$、$${b} = 1$，即一个零件需要 $${per}$ ${unit[2]}，也就是一${unit[3]}：$${c}$ 个零件需要 $${c}$ ${unit[3]}，而代数式给出 $\\frac{${per}${c}}{${per}} = ${c}$。`,
            ],
          ),
          [
            [
              `$\\frac{${a}${c}}{${b}}$`,
              `This is the amount in ${unit[0]}. It still has to be divided by $${per}$ to give ${unit[1]}.`,
              `这是以${unit[2]}为单位的量，还要除以 $${per}$ 才换成${unit[3]}。`,
            ],
            [
              `$\\frac{${per}${a}${c}}{${b}}$`,
              `This multiplies by $${per}$ instead of dividing. There are fewer ${unit[1]} than ${unit[0]}.`,
              `这里乘以了 $${per}$，而不是除以。换成${unit[3]}后数目应当变小。`,
            ],
            [
              `$\\frac{${b}${c}}{${per}${a}}$`,
              `This uses $\\frac{${b}}{${a}}$, the parts per one of the ${unit[0]}, instead of the amount for one part, $\\frac{${a}}{${b}}$.`,
              `这里用的是 $\\frac{${b}}{${a}}$，即每${unit[2]}做的零件数，而不是一个零件所需的量 $\\frac{${a}}{${b}}$。`,
            ],
          ],
        );
      },
    ),
  ],
  "analyzing-linear-functions-in-tabular-form": [
    skill(
      "the-input-for-a-given-output",
      ["The input for a given output", "由输出求输入"],
      [
        "A table may not show the input you need. Find the slope and the rule from two entries, and then set the rule equal to the given output and solve for the input.\n\n> **Watch out.** The question gives an output and asks for the input. Solve $f(x) = $ the output for $x$; do not evaluate $f$ at that number.",
        "表格里可能没有你要的输入。先由两组数据求斜率和解析式，再令解析式等于给定的输出，解出输入。\n\n> **注意。** 题目给的是输出，问的是输入。要解方程 $f(x) =$ 这个输出，而不是把这个数代入 $f$。",
      ],
      (rng) => {
        const m = nz(rng, 7);
        const b = rng.int(-12, 12);
        const start = rng.int(-4, 3);
        const xs = [start, start + 2, start + 4, start + 6];
        const answer = start + rng.int(8, 30);
        const f = (x: number) => m * x + b;
        const out = f(answer);
        const gives = (v: number) =>
          [`At $x = ${v}$ the rule gives $${f(v)}$, not $${out}$.`, `$x = ${v}$ 时解析式给出 $${f(v)}$，不是 $${out}$。`] as const;
        return wholeWhy(
          [
            `The table shows values of a linear function $f$. For what $x$ is $f(x) = ${m * answer + b}$? ${table(
              xs,
              xs.map((x) => m * x + b),
            )}`,
            `表格给出线性函数 $f$ 的一些值。$x$ 为何值时 $f(x) = ${m * answer + b}$？${table(
              xs,
              xs.map((x) => m * x + b),
            )}`,
          ],
          answer,
          [
            [
              m * answer,
              `This is $${term(m)}$ at the answer, not $x$ itself. ${gives(m * answer)[0]}`,
              `这是答案处 $${term(m)}$ 的值，不是 $x$。${gives(m * answer)[1]}`,
            ],
            [answer + 2, `This is one table step too far. ${gives(answer + 2)[0]}`, `这多走了表格的一步。${gives(answer + 2)[1]}`],
            [answer - m, `This subtracts the slope at the end. ${gives(answer - m)[0]}`, `这里最后多减了斜率。${gives(answer - m)[1]}`],
          ],
          [
            [
              ["Find the slope", "求斜率"],
              ["The inputs go up by $2$:", "输入每次增加 $2$："],
              [`m = \\frac{${f(start + 2)} - ${pn(f(start))}}{2} = ${m}`],
            ],
            [
              ["Find the rule", "求解析式"],
              [`Use the entry $f(${start}) = ${f(start)}$ to find the constant:`, `用 $f(${start}) = ${f(start)}$ 求常数项：`],
              [`f(x) = ${term(m)}${signed(b)}`],
            ],
            [
              ["Solve for the input", "解出输入"],
              ["Set the rule equal to the output:", "令解析式等于给定的输出："],
              [`${term(m)}${signed(b)} = ${out}`, ...(m === 1 ? [] : [`${term(m)} = ${out - b}`]), `x = ${answer}`],
            ],
          ],
          [
            `$f(${answer}) = ${m} \\times ${pn(answer)}${signed(b)} = ${out}$.`,
            `$f(${answer}) = ${m} \\times ${pn(answer)}${signed(b)} = ${out}$。`,
          ],
          gives,
        );
      },
    ),
  ],
  "applying-a-common-multiple": [
    skill(
      "common-multiples-with-binomial-numerators",
      ["Common multiples with binomial numerators", "分子是二项式时的公倍数"],
      [
        "When a numerator has two terms, multiplying by the common multiple keeps them together in parentheses. So expand each product carefully after clearing the denominators, and then collect like terms.\n\n> **Watch out.** The multiplier reaches every term of the numerator. Multiplying $\\frac{x + 4}{3}$ by $6$ gives $2(x + 4) = 2x + 8$, not $2x + 4$.",
        "分子有两项时，乘公倍数后要把它们放在括号里。所以去分母之后要仔细展开每个乘积，再合并同类项。\n\n> **注意。** 乘数要乘到分子的每一项。把 $\\frac{x + 4}{3}$ 乘以 $6$ 得 $2(x + 4) = 2x + 8$，而不是 $2x + 4$。",
      ],
      (rng) => {
        const [p, q] = rng.pick<[number, number]>([
          [2, 3],
          [3, 4],
          [2, 5],
          [3, 5],
          [4, 5],
          [5, 6],
          [3, 7],
        ]);
        const x = rng.int(1, 30);
        const u = rng.int(1, 9);
        const v = rng.int(1, 9);
        const a = p * u - x === 0 ? p * (u + 1) - x : p * u - x;
        const b = q * v - x === 0 ? q * (v + 1) - x : q * v - x;
        const sum = (x + a) / p + (x + b) / q;
        const left = (w: number) =>
          Q.of(w + a, p)
            .add(Q.of(w + b, q))
            .toLatex();
        return wholeWhy(
          [
            `Solve $\\frac{x${signed(a)}}{${p}} + \\frac{x${signed(b)}}{${q}} = ${sum}$.`,
            `解 $\\frac{x${signed(a)}}{${p}} + \\frac{x${signed(b)}}{${q}} = ${sum}$。`,
          ],
          x,
          [
            [
              x + a,
              `$${x + a}$ is the value of the first numerator, $x${signed(a)}$, not of $x$ itself.`,
              `$${x + a}$ 是第一个分子 $x${signed(a)}$ 的值，而不是 $x$ 的值。`,
            ],
            [
              x + b,
              `$${x + b}$ is the value of the second numerator, $x${signed(b)}$, not of $x$ itself.`,
              `$${x + b}$ 是第二个分子 $x${signed(b)}$ 的值，而不是 $x$ 的值。`,
            ],
            [
              sum,
              `$${sum}$ is the right side of the equation, not the value of $x$ that makes it true.`,
              `$${sum}$ 是方程的右边，而不是使方程成立的 $x$ 的值。`,
            ],
          ],
          [
            [
              ["Clear the denominators", "去分母"],
              [`Multiply both sides by ${p * q}, keeping each numerator in parentheses:`, `两边乘 ${p * q}，每个分子都放在括号里：`],
              [`${q}(x${signed(a)}) + ${p}(x${signed(b)}) = ${p * q * sum}`],
            ],
            [
              ["Expand and collect", "展开并合并"],
              ["", ""],
              [`${p + q}x${signed(q * a + p * b)} = ${p * q * sum}`, `${p + q}x = ${p * q * sum - q * a - p * b}`, `x = ${x}`],
            ],
          ],
          [
            `With $x = ${x}$, $\\frac{${x + a}}{${p}} + \\frac{${x + b}}{${q}} = ${(x + a) / p} + ${(x + b) / q} = ${sum}$.`,
            `当 $x = ${x}$ 时，$\\frac{${x + a}}{${p}} + \\frac{${x + b}}{${q}} = ${(x + a) / p} + ${(x + b) / q} = ${sum}$。`,
          ],
          (w) => [
            `With $x = ${w}$ the left side is $${left(w)}$, not $${sum}$.`,
            `当 $x = ${w}$ 时，左边等于 $${left(w)}$，而不是 $${sum}$。`,
          ],
        );
      },
    ),
  ],
  "applying-converted-lengths": [
    skill(
      "an-area-with-sides-in-two-units",
      ["An area with sides in two units", "边长单位不同时的面积"],
      [
        "An area only makes sense when both sides use the same unit. So convert the yards to feet by multiplying by 3 before multiplying the two sides together.\n\n> **Watch out.** Only one side is in yards, so the factor is $3$, not $9$; $9$ converts square yards to square feet. A room $2$ yards by $5$ feet is $6 \\times 5 = 30$ square feet, not $2 \\times 5 \\times 9 = 90$.",
        "两条边单位相同，面积才有意义。所以先把码乘 3 化成英尺，再把两条边相乘。\n\n> **注意。** 只有一条边以码为单位，所以换算率是 $3$ 而不是 $9$；$9$ 是平方码换成平方英尺的换算率。长 $2$ 码、宽 $5$ 英尺的房间面积是 $6 \\times 5 = 30$ 平方英尺，而不是 $2 \\times 5 \\times 9 = 90$。",
      ],
      (rng) => {
        const y = rng.int(2, 30);
        const f = rng.int(4, 40);
        const area = 3 * y * f;
        return wholeWhy(
          [
            `A room is ${y} yards long and ${f} feet wide. What is its area in square feet?`,
            `房间长 ${y} 码，宽 ${f} 英尺。它的面积是多少平方英尺？`,
          ],
          area,
          [
            [
              y * f,
              `This multiplies yards by feet without converting. First change ${y} yards to ${3 * y} feet.`,
              `这里没有换算就把码和英尺相乘了。先把 ${y} 码换成 ${3 * y} 英尺。`,
            ],
            [
              9 * y * f,
              `This multiplies by $9$, the factor for square yards. Only the length is in yards, so it takes the factor $3$ once.`,
              `这里乘了平方码的换算率 $9$。只有长以码为单位，所以只乘一次 $3$。`,
            ],
            [
              2 * (3 * y + f),
              `This is the perimeter in feet, $2(${3 * y} + ${f})$, not the area.`,
              `这是以英尺计的周长 $2(${3 * y} + ${f})$，而不是面积。`,
            ],
          ],
          [
            [
              ["Use one unit", "统一单位"],
              [
                `A yard is 3 feet, so the length is $${y} \\times 3 = ${3 * y}$ feet.`,
                `1 码等于 3 英尺，所以长是 $${y} \\times 3 = ${3 * y}$ 英尺。`,
              ],
            ],
            [
              ["Multiply the sides", "两边相乘"],
              [`The area is $${3 * y} \\times ${f} = ${area}$ square feet.`, `面积是 $${3 * y} \\times ${f} = ${area}$ 平方英尺。`],
            ],
          ],
          [
            `Work in yards instead: the width is $\\frac{${f}}{3}$ yards, the area is $${y} \\times \\frac{${f}}{3}$ square yards, and each square yard is $9$ square feet: $${y} \\times \\frac{${f}}{3} \\times 9 = ${area}$.`,
            `改用码计算：宽是 $\\frac{${f}}{3}$ 码，面积是 $${y} \\times \\frac{${f}}{3}$ 平方码，每平方码是 $9$ 平方英尺：$${y} \\times \\frac{${f}}{3} \\times 9 = ${area}$。`,
          ],
          (v) => [
            `The area is $${3 * y} \\times ${f} = ${area}$ square feet, not ${v}.`,
            `面积是 $${3 * y} \\times ${f} = ${area}$ 平方英尺，而不是 ${v}。`,
          ],
        );
      },
    ),
  ],
  "applying-defined-operations": [
    skill(
      "a-nested-defined-operation",
      ["A nested defined operation", "嵌套的定义运算"],
      [
        "A defined operation inside parentheses is worked out first, just like ordinary arithmetic. Its result then becomes one of the inputs of the outer operation, in the correct position because order may matter.\n\n> **Watch out.** The grouping changes the result. With $a \\star b = 2a - b$, $(3 \\star 1) \\star 4 = 5 \\star 4 = 6$, but $3 \\star (1 \\star 4) = 3 \\star (-2) = 8$.",
        "括号里的定义运算要先算，和普通算术一样。它的结果再作为外层运算的一个输入，位置要对，因为顺序可能有影响。\n\n> **注意。** 分组不同，结果也不同。若 $a \\star b = 2a - b$，则 $(3 \\star 1) \\star 4 = 5 \\star 4 = 6$，而 $3 \\star (1 \\star 4) = 3 \\star (-2) = 8$。",
      ],
      (rng) => {
        const k = rng.int(2, 5);
        const p = nz(rng, 6);
        const q = nz(rng, 6);
        const r = nz(rng, 9);
        const inner = k * p - q;
        const value = k * inner - r;
        return wholeWhy(
          [
            `For all numbers $a$ and $b$, let $a \\star b = ${k}a - b$. What is the value of $(${p} \\star ${q}) \\star ${r}$?`,
            `对所有数 $a$、$b$，定义 $a \\star b = ${k}a - b$。求 $(${p} \\star ${q}) \\star ${r}$ 的值。`,
          ],
          value,
          [
            [
              inner - r,
              `This forgets to multiply by $${k}$ in the outer operation: $${paren(inner)} \\star ${paren(r)} = ${k} \\cdot ${paren(inner)} - ${paren(r)}$.`,
              `这里在外层运算中忘了乘 $${k}$：$${paren(inner)} \\star ${paren(r)} = ${k} \\cdot ${paren(inner)} - ${paren(r)}$。`,
            ],
            [
              k * r - inner,
              `This swaps the inputs of the outer operation, working out $${paren(r)} \\star ${paren(inner)}$. The inner result is the first input, $a = ${inner}$.`,
              `这里把外层运算的两个输入调换了，算成了 $${paren(r)} \\star ${paren(inner)}$。括号内的结果是第一个输入 $a = ${inner}$。`,
            ],
            [
              k * p - (k * q - r),
              `This groups the other way, working out $${paren(p)} \\star (${paren(q)} \\star ${paren(r)})$. The parentheses put $${paren(p)} \\star ${paren(q)}$ first.`,
              `这里按另一种方式分组，算成了 $${paren(p)} \\star (${paren(q)} \\star ${paren(r)})$。括号表示先算 $${paren(p)} \\star ${paren(q)}$。`,
            ],
          ],
          [
            [
              ["Work out the parentheses", "先算括号"],
              [
                `$${paren(p)} \\star ${paren(q)} = ${k} \\cdot ${paren(p)} - ${paren(q)} = ${inner}$.`,
                `$${paren(p)} \\star ${paren(q)} = ${k} \\cdot ${paren(p)} - ${paren(q)} = ${inner}$。`,
              ],
            ],
            [
              ["Use the result as the first input", "把结果作为第一个输入"],
              [
                `$${paren(inner)} \\star ${paren(r)} = ${k} \\cdot ${paren(inner)} - ${paren(r)} = ${value}$.`,
                `$${paren(inner)} \\star ${paren(r)} = ${k} \\cdot ${paren(inner)} - ${paren(r)} = ${value}$。`,
              ],
            ],
          ],
          [
            `Write it in one line: $${k}(${k} \\cdot ${paren(p)} - ${paren(q)}) - ${paren(r)} = ${k * k * p} - ${paren(k * q)} - ${paren(r)} = ${value}$.`,
            `写成一个式子：$${k}(${k} \\cdot ${paren(p)} - ${paren(q)}) - ${paren(r)} = ${k * k * p} - ${paren(k * q)} - ${paren(r)} = ${value}$。`,
          ],
          (v) => [
            `The outer operation gives $${k} \\cdot ${paren(inner)} - ${paren(r)} = ${value}$, not $${v}$.`,
            `外层运算得 $${k} \\cdot ${paren(inner)} - ${paren(r)} = ${value}$，而不是 $${v}$。`,
          ],
        );
      },
    ),
  ],
  "applying-the-distributive-law-to-exponential-expressions": [
    skill(
      "solving-after-factoring-a-power",
      ["Solving after factoring a power", "提取幂后求解"],
      [
        "Two powers of the same base add up only after a common power is factored out. What remains is an ordinary number, which you divide by to reveal a single power of the base.\n\n> **Watch out.** $2^{n + 3} + 2^{n}$ is not $2^{2n + 3}$. Exponents add when powers multiply, not when they are added.",
        "同底的两个幂提取公共幂之后才能相加。剩下的是一个普通的数，除以它就得到底数的一个幂。\n\n> **注意。** $2^{n + 3} + 2^{n}$ 不等于 $2^{2n + 3}$。幂相乘时指数才相加，幂相加时不是。",
      ],
      (rng) => {
        const b = rng.pick([2, 3]);
        const k = rng.int(1, 3);
        const n = rng.int(1, b === 2 ? 9 : 6);
        const m = b ** k + 1;
        const near = (v: number) =>
          [`$${pow(b, v)} = ${b ** v}$, not $${b ** n}$.`, `$${pow(b, v)} = ${b ** v}$，不是 $${b ** n}$。`] as const;
        return wholeWhy(
          [`Solve for $n$: $${b}^{n + ${k}} + ${b}^{n} = ${m * b ** n}$.`, `解出 $n$：$${b}^{n + ${k}} + ${b}^{n} = ${m * b ** n}$。`],
          n,
          [
            [n + k, `This is the larger exponent, $n + ${k}$, not $n$.`, `这是较大的指数 $n + ${k}$，不是 $n$。`],
            [n + 1 === k ? n + 2 : n + 1, ...near(n + 1 === k ? n + 2 : n + 1)],
            [m, `This is the factor $${m}$ left after factoring, not the exponent.`, `这是提取后剩下的因数 $${m}$，不是指数。`],
          ],
          [
            [
              ["Factor out the smaller power", "提取较小的幂"],
              [`$${b}^{n + ${k}} = ${pow(b, k)} \\times ${b}^{n}$, so:`, `$${b}^{n + ${k}} = ${pow(b, k)} \\times ${b}^{n}$，所以：`],
              [`${b}^{n + ${k}} + ${b}^{n} = ${b}^{n}(${b ** k} + 1) = ${m} \\times ${b}^{n}`],
            ],
            [
              ["Divide", "两边相除"],
              [`Divide both sides by $${m}$:`, `两边同除以 $${m}$：`],
              [`${b}^{n} = ${m * b ** n} \\div ${m} = ${b ** n}`],
            ],
            [
              ["Read the exponent", "读出指数"],
              [`$${b ** n} = ${b}^{${n}}$, so $n = ${n}$.`, `$${b ** n} = ${b}^{${n}}$，所以 $n = ${n}$。`],
            ],
          ],
          [
            `$${pow(b, n + k)} + ${pow(b, n)} = ${b ** (n + k)} + ${b ** n} = ${m * b ** n}$.`,
            `$${pow(b, n + k)} + ${pow(b, n)} = ${b ** (n + k)} + ${b ** n} = ${m * b ** n}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "applying-the-distributive-law-to-radical-expressions": [
    skill(
      "conjugate-pairs",
      ["Conjugate pairs", "共轭式"],
      [
        "Multiplying a sum by the same difference makes the two middle terms cancel. With a surd, this leaves no surd at all, since the square of a square root is the number inside.\n\n> **Watch out.** Square the whole surd term, coefficient and all: $(2\\sqrt{3})^{2} = 4 \\times 3 = 12$, not $2 \\times 3 = 6$.",
        "和与差相乘时，中间两项互相抵消。含根式时，结果里就没有根式了，因为平方根的平方就是根号内的数。\n\n> **注意。** 要把整个根式项连同系数一起平方：$(2\\sqrt{3})^{2} = 4 \\times 3 = 12$，不是 $2 \\times 3 = 6$。",
      ],
      (rng) => {
        const a = rng.int(1, 12);
        const c = rng.int(1, 4);
        const b = rng.pick([2, 3, 5, 6, 7, 10, 11]);
        const answer = a * a - c * c * b;
        const x = `${c === 1 ? "" : c}\\sqrt{${b}}`;
        const cross = `${a * c === 1 ? "" : a * c}\\sqrt{${b}}`;
        const squared = c === 1 ? `$(${x})^{2} = ${b}$` : `$(${x})^{2} = ${c * c} \\times ${b} = ${c * c * b}$`;
        return wholeWhy(
          [
            `Expand and simplify $(${a} + ${c === 1 ? "" : c}\\sqrt{${b}})(${a} - ${c === 1 ? "" : c}\\sqrt{${b}})$.`,
            `展开并化简 $(${a} + ${c === 1 ? "" : c}\\sqrt{${b}})(${a} - ${c === 1 ? "" : c}\\sqrt{${b}})$。`,
          ],
          answer,
          [
            [
              a * a + c * c * b,
              "This adds the two squares. A sum times a difference gives a difference of squares.",
              "这里把两个平方相加了。和乘以差得到的是平方差。",
            ],
            [
              a * a - c * b,
              `This squares $\\sqrt{${b}}$ but not the $${c}$ in front: $(${x})^{2} = ${c * c * b}$.`,
              `这里只把 $\\sqrt{${b}}$ 平方了，没有把前面的 $${c}$ 平方：$(${x})^{2} = ${c * c * b}$。`,
            ],
            [a * a - b, `This drops the coefficient $${c}$ of the surd.`, `这里丢掉了根式的系数 $${c}$。`],
          ],
          [
            [
              ["Spot the pattern", "找出规律"],
              ["A sum times a difference of the same two terms is a difference of squares:", "同样两项的和乘以差，等于平方差："],
              [`(${a} + ${x})(${a} - ${x}) = ${a}^{2} - (${x})^{2}`],
            ],
            [
              ["Square each term", "把每项平方"],
              [`${squared}, so no root is left:`, `${squared}，根号消失了：`],
              [`${a * a} - ${c * c * b} = ${answer}`],
            ],
          ],
          [
            `Expand all four products: $${a * a} - ${cross} + ${cross} - ${c * c * b}$. The middle terms cancel and leave $${answer}$.`,
            `把四个乘积都展开：$${a * a} - ${cross} + ${cross} - ${c * c * b}$。中间两项抵消，剩下 $${answer}$。`,
          ],
          (v) => [
            `This is not the difference $${a * a} - ${c * c * b}$, which is $${answer}$, not $${v}$.`,
            `这不是差 $${a * a} - ${c * c * b}$ 的结果；它等于 $${answer}$，不是 $${v}$。`,
          ],
        );
      },
    ),
  ],
  "areas-of-inscribed-triangles": [
    skill(
      "the-radius-from-the-legs",
      ["The radius from the legs", "由直角边求半径"],
      [
        "A triangle inscribed with one side on a diameter has a right angle opposite that side. So the Pythagorean theorem gives the diameter from the two other sides, and half of that is the radius.\n\n> **Watch out.** The theorem gives the diameter, so halve it. With other sides $6$ and $8$, the diameter is $\\sqrt{36 + 64} = 10$ and the radius is $5$, not $10$.",
        "一边在直径上的内接三角形，这条边的对角是直角。所以由另外两条边用勾股定理求出直径，它的一半就是半径。\n\n> **注意。** 勾股定理求出的是直径，还要取一半。另外两边是 $6$ 和 $8$ 时，直径是 $\\sqrt{36 + 64} = 10$，半径是 $5$，而不是 $10$。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick(triples);
        const k = 2 * rng.int(1, 8);
        const r = (c * k) / 2;
        return wholeWhy(
          [
            `A triangle is inscribed in a circle with one side a diameter. Its other sides are ${a * k} and ${b * k}. What is the radius?`,
            `圆内接三角形的一边是直径，另外两边是 ${a * k} 和 ${b * k}。半径是多少？`,
          ],
          r,
          [
            [
              c * k,
              `$${c * k}$ is the diameter, the side opposite the right angle. The radius is half of it.`,
              `$${c * k}$ 是直径，即直角所对的边。半径是它的一半。`,
            ],
            [
              ((a + b) * k) / 2,
              `This halves the sum of the two sides, $${a * k} + ${b * k}$. The diameter comes from the Pythagorean theorem, not from adding the sides.`,
              `这里把两边之和 $${a * k} + ${b * k}$ 取了一半。直径要用勾股定理求，而不是把两边相加。`,
            ],
            [
              (a * b * k * k) / 2,
              `$\\frac{1}{2} \\cdot ${a * k} \\cdot ${b * k}$ is the area of the triangle, not the radius of the circle.`,
              `$\\frac{1}{2} \\cdot ${a * k} \\cdot ${b * k}$ 是三角形的面积，而不是圆的半径。`,
            ],
          ],
          [
            [
              ["Find the diameter", "求直径"],
              [`The side on the diameter is opposite a right angle, so it is the hypotenuse:`, `直径上的边与直角相对，所以它是斜边：`],
              [`\\sqrt{${a * k}^{2} + ${b * k}^{2}} = \\sqrt{${(c * k) ** 2}} = ${c * k}`],
            ],
            [
              ["Halve it", "取一半"],
              [`The radius is $${c * k} \\div 2 = ${r}$.`, `半径是 $${c * k} \\div 2 = ${r}$。`],
            ],
          ],
          [
            `$${a * k}^{2} + ${b * k}^{2} = ${(a * k) ** 2} + ${(b * k) ** 2} = ${(c * k) ** 2} = (2 \\cdot ${r})^{2}$, so a diameter of $${c * k}$ fits the two sides.`,
            `$${a * k}^{2} + ${b * k}^{2} = ${(a * k) ** 2} + ${(b * k) ** 2} = ${(c * k) ** 2} = (2 \\cdot ${r})^{2}$，所以直径 $${c * k}$ 与两边相符。`,
          ],
          (v) => [
            `A radius of ${v} gives a diameter of ${2 * v}, but the hypotenuse is ${c * k}.`,
            `半径为 ${v} 时直径是 ${2 * v}，但斜边是 ${c * k}。`,
          ],
        );
      },
    ),
  ],
  "areas-of-regular-polygons": [
    skill(
      "the-apothem-from-the-area",
      ["The apothem from the area", "由面积求边心距"],
      [
        "The area of a regular polygon is half the apothem times the perimeter. Working backward, double the area and divide by the perimeter to find the apothem.\n\n> **Watch out.** Divide by the whole perimeter, not by one side. A regular hexagon with side $4$ and area $41.4$ has perimeter $24$, so its apothem is $82.8 \\div 24 = 3.45$, not $82.8 \\div 4 = 20.7$.",
        "正多边形的面积是边心距与周长乘积的一半。反过来，把面积加倍再除以周长，就得到边心距。\n\n> **注意。** 要除以整个周长，而不是一条边。边长为 $4$、面积为 $41.4$ 的正六边形周长是 $24$，所以边心距是 $82.8 \\div 24 = 3.45$，而不是 $82.8 \\div 4 = 20.7$。",
      ],
      (rng) => {
        const [n, name, most] = rng.pick<[number, [string, string], number]>([
          [5, ["pentagon", "五边形"], 12],
          [6, ["hexagon", "六边形"], 9],
          [8, ["octagon", "八边形"], 7],
          [10, ["decagon", "十边形"], 5],
        ]);
        const half = rng.int(1, most);
        const s = 2 * half;
        // The true apothem of this polygon, to the tenth, so that the side and the area belong together.
        const tenthsOfApothem = Math.round((s / (2 * Math.tan(Math.PI / n))) * 10);
        const a = Q.of(tenthsOfApothem, 10);
        const area = (n * half * tenthsOfApothem) / 10;
        const apothem = tenthsOfApothem / 10;
        return rationalWhy(
          [
            `A regular ${name[0]} has side length $${s}$ and area $${area}$. What is its apothem?`,
            `正${name[1]}的边长是 $${s}$，面积是 $${area}$。它的边心距是多少？`,
          ],
          a,
          [
            [
              a.mul(Q.of(2)),
              `This divides $2 \\cdot ${area}$ by half the perimeter, $${(n * s) / 2}$, which doubles the apothem. Divide by the whole perimeter, $${n * s}$.`,
              `这里用 $2 \\cdot ${area}$ 除以周长的一半 $${(n * s) / 2}$，边心距被放大了一倍。应除以整个周长 $${n * s}$。`,
            ],
            [
              a.mul(Q.of(s)),
              `This divides $2 \\cdot ${area}$ by the number of sides, $${n}$, instead of by the perimeter, $${n} \\cdot ${s} = ${n * s}$.`,
              `这里用 $2 \\cdot ${area}$ 除以边数 $${n}$，而不是除以周长 $${n} \\cdot ${s} = ${n * s}$。`,
            ],
            [
              a.mul(Q.of(n)),
              `This divides $2 \\cdot ${area}$ by one side, $${s}$, instead of by the perimeter, $${n * s}$.`,
              `这里用 $2 \\cdot ${area}$ 除以一条边 $${s}$，而不是除以周长 $${n * s}$。`,
            ],
          ],
          [
            [
              ["Find the perimeter", "求周长"],
              [
                `The ${name[0]} has ${n} sides of length $${s}$, so $P = ${n} \\cdot ${s} = ${n * s}$.`,
                `正${name[1]}有 ${n} 条长为 $${s}$ 的边，所以 $P = ${n} \\cdot ${s} = ${n * s}$。`,
              ],
            ],
            [
              ["Solve the area formula for the apothem", "由面积公式求边心距"],
              [`From $A = \\frac{1}{2}aP$:`, `由 $A = \\frac{1}{2}aP$：`],
              [`a = \\frac{2A}{P} = \\frac{2 \\cdot ${area}}{${n * s}} = ${apothem}`],
            ],
          ],
          [
            `$\\frac{1}{2} \\cdot ${apothem} \\cdot ${n * s} = ${area}$, the given area.`,
            `$\\frac{1}{2} \\cdot ${apothem} \\cdot ${n * s} = ${area}$，正是已知的面积。`,
          ],
          true,
        );
      },
    ),
  ],
  "areas-of-rhombuses-and-kites": [
    skill(
      "a-missing-diagonal",
      ["A missing diagonal", "缺失的对角线"],
      [
        "The area of a rhombus or a kite is half the product of its diagonals. So with the area and one diagonal, double the area and divide by that diagonal to find the other.\n\n> **Watch out.** Double the area before dividing. A kite with area $24$ and one diagonal $6$ has other diagonal $48 \\div 6 = 8$, not $24 \\div 6 = 4$.",
        "菱形或筝形的面积是两条对角线乘积的一半。所以已知面积和一条对角线时，把面积加倍再除以这条对角线，就得到另一条。\n\n> **注意。** 先把面积加倍再除。面积为 $24$、一条对角线为 $6$ 的筝形，另一条对角线是 $48 \\div 6 = 8$，而不是 $24 \\div 6 = 4$。",
      ],
      (rng) => {
        const d = rng.int(2, 30);
        const e = 2 * rng.int(1, 15);
        const name = rng.bool() ? ["kite", "筝形"] : ["rhombus", "菱形"];
        const area = (d * e) / 2;
        return wholeWhy(
          [
            `A ${name[0]} has area ${area}, and one diagonal has length ${e}. What is the length of the other diagonal?`,
            `${name[1]}的面积是 ${area}，一条对角线长 ${e}。另一条对角线长多少？`,
          ],
          d,
          [
            d / 2 === Math.floor(d / 2)
              ? [
                  d / 2,
                  `This divides the area by $${e}$ without doubling it first: $${area} \\div ${e} = ${d / 2}$. The area is half the product, so use $2 \\cdot ${area}$.`,
                  `这里没有先把面积加倍就除以 $${e}$：$${area} \\div ${e} = ${d / 2}$。面积是乘积的一半，所以要用 $2 \\cdot ${area}$。`,
                ]
              : [
                  d + 1,
                  `With a diagonal of ${d + 1}, the area would be $\\frac{1}{2} \\cdot ${d + 1} \\cdot ${e} = ${((d + 1) * e) / 2}$, not ${area}.`,
                  `若对角线是 ${d + 1}，面积就是 $\\frac{1}{2} \\cdot ${d + 1} \\cdot ${e} = ${((d + 1) * e) / 2}$，而不是 ${area}。`,
                ],
            [
              2 * d,
              `This doubles the area twice, $4 \\cdot ${area} \\div ${e}$. Doubling once undoes the $\\frac{1}{2}$ in the formula.`,
              `这里把面积加倍了两次，即 $4 \\cdot ${area} \\div ${e}$。公式里只有一个 $\\frac{1}{2}$，加倍一次就够了。`,
            ],
            [
              area - e,
              `This subtracts the known diagonal from the area. The area is a product of the diagonals, so divide instead.`,
              `这里用面积减去了已知的对角线。面积是对角线的乘积（的一半），所以应当用除法。`,
            ],
          ],
          [
            [
              ["Write the area formula", "写出面积公式"],
              [
                `$A = \\frac{1}{2}d_{1}d_{2}$, so $${area} = \\frac{1}{2} \\cdot ${e} \\cdot d$.`,
                `$A = \\frac{1}{2}d_{1}d_{2}$，所以 $${area} = \\frac{1}{2} \\cdot ${e} \\cdot d$。`,
              ],
            ],
            [
              ["Solve for the diagonal", "求对角线"],
              [
                `Double the area and divide by $${e}$: $d = 2 \\cdot ${area} \\div ${e} = ${d}$.`,
                `把面积加倍再除以 $${e}$：$d = 2 \\cdot ${area} \\div ${e} = ${d}$。`,
              ],
            ],
          ],
          [
            `$\\frac{1}{2} \\cdot ${d} \\cdot ${e} = ${area}$, the given area.`,
            `$\\frac{1}{2} \\cdot ${d} \\cdot ${e} = ${area}$，正是已知的面积。`,
          ],
          (v) => [
            `A diagonal of ${v} gives area $\\frac{1}{2} \\cdot ${v} \\cdot ${e} = ${(v * e) / 2}$, not ${area}.`,
            `对角线为 ${v} 时，面积是 $\\frac{1}{2} \\cdot ${v} \\cdot ${e} = ${(v * e) / 2}$，而不是 ${area}。`,
          ],
        );
      },
    ),
  ],
  "border-problems": [
    skill(
      "the-outer-perimeter",
      ["The outer perimeter", "外框的周长"],
      [
        "A border of width $x$ adds $x$ on both sides of each dimension, so length and width each grow by $2x$. The outer perimeter is then found from these larger dimensions.\n\n> **Watch out.** The border is on both ends of each side. A $10$ ft by $6$ ft rug with a $1$ ft border is $12$ ft by $8$ ft outside, with perimeter $40$ ft, not $11$ by $7$ with perimeter $36$ ft.",
        "宽度为 $x$ 的边框使每个方向的两侧各增加 $x$，所以长和宽都增加 $2x$。外框的周长由这些较大的尺寸求出。\n\n> **注意。** 边框在每条边的两端都有。长 $10$ 英尺、宽 $6$ 英尺的地毯加上 $1$ 英尺宽的边框后，外缘是 $12$ 乘 $8$ 英尺，周长 $40$ 英尺，而不是 $11$ 乘 $7$、周长 $36$ 英尺。",
      ],
      (rng) => {
        const l = rng.int(4, 30);
        const w = rng.int(3, 20);
        const x = rng.int(1, 6);
        const outer = 2 * (l + w + 4 * x);
        return wholeWhy(
          [
            `A rug measuring ${l} ft by ${w} ft has a border ${x} ft wide all around it. What is the perimeter of the outer edge, in feet?`,
            `长 ${l} 英尺、宽 ${w} 英尺的地毯四周有一圈 ${x} 英尺宽的边框。外缘的周长是多少英尺？`,
          ],
          outer,
          [
            [
              2 * (l + w),
              `$${2 * (l + w)}$ is the perimeter of the rug itself. The outer edge is larger by the border on every side.`,
              `$${2 * (l + w)}$ 是地毯本身的周长。外缘在每一边都因边框而变大。`,
            ],
            [
              2 * (l + w + 2 * x),
              `This adds the border to only one end of each side, using ${l + x} by ${w + x}. The border is on both ends, so the outer edge is ${l + 2 * x} by ${w + 2 * x}.`,
              `这里只在每条边的一端加了边框，用的是 ${l + x} 乘 ${w + x}。边框在两端都有，所以外缘是 ${l + 2 * x} 乘 ${w + 2 * x}。`,
            ],
            [
              2 * (l + w) + x,
              `This adds the border width just once to the rug's perimeter. Each of the four sides grows by $2 \\cdot ${x}$.`,
              `这里只把边框宽度在地毯周长上加了一次。四条边每条都增加 $2 \\cdot ${x}$。`,
            ],
          ],
          [
            [
              ["Find the outer dimensions", "求外缘的尺寸"],
              [
                `The border adds ${x} ft at both ends: $${l} + 2 \\cdot ${x} = ${l + 2 * x}$ and $${w} + 2 \\cdot ${x} = ${w + 2 * x}$.`,
                `边框在两端各加 ${x} 英尺：$${l} + 2 \\cdot ${x} = ${l + 2 * x}$，$${w} + 2 \\cdot ${x} = ${w + 2 * x}$。`,
              ],
            ],
            [
              ["Find the perimeter", "求周长"],
              [`$2(${l + 2 * x} + ${w + 2 * x}) = ${outer}$ ft.`, `$2(${l + 2 * x} + ${w + 2 * x}) = ${outer}$ 英尺。`],
            ],
          ],
          [
            `The rug's perimeter is $${2 * (l + w)}$, and each of the four sides grows by $${2 * x}$: $${2 * (l + w)} + 4 \\cdot ${2 * x} = ${outer}$.`,
            `地毯的周长是 $${2 * (l + w)}$，四条边每条增加 $${2 * x}$：$${2 * (l + w)} + 4 \\cdot ${2 * x} = ${outer}$。`,
          ],
          (v) => [
            `The outer edge is ${l + 2 * x} by ${w + 2 * x}, so the perimeter is ${outer}, not ${v}.`,
            `外缘是 ${l + 2 * x} 乘 ${w + 2 * x}，所以周长是 ${outer}，而不是 ${v}。`,
          ],
        );
      },
    ),
  ],
  "bounding-statistics-for-grouped-data": [
    skill(
      "the-greatest-possible-range",
      ["The greatest possible range", "可能的最大极差"],
      [
        "Grouped data hide the exact values, but each must lie inside its group. The range is greatest when the largest value is at the top of the highest group and the smallest is at the bottom of the lowest.\n\n> **Watch out.** The top of the group $10\\text{–}19$ is $19$, not $20$. With groups $10\\text{–}19$ and $20\\text{–}29$, the greatest possible range is $29 - 10 = 19$, not $30 - 10 = 20$.",
        "分组数据隐藏了确切的值，但每个值都在所在的组内。当最大值在最高组的上端、最小值在最低组的下端时，极差最大。\n\n> **注意。** 分数段 $10\\text{–}19$ 的上端是 $19$，不是 $20$。分组为 $10\\text{–}19$ 和 $20\\text{–}29$ 时，最大可能极差是 $29 - 10 = 19$，而不是 $30 - 10 = 20$。",
      ],
      (rng) => {
        const low = rng.int(1, 20);
        const width = rng.pick([5, 10]);
        const groups = rng.int(3, 6);
        const counts = Array.from({ length: groups }, () => rng.int(1, 12));
        const text = counts.map((c, i) => `${low + i * width}\\text{–}${low + (i + 1) * width - 1}: ${c}`).join(",\\ ");
        const top = low + groups * width - 1;
        const lastLow = top - width + 1;
        return wholeWhy(
          [
            `Whole-number scores are grouped as (score range: number of people) $${text}$. What is the greatest possible range of the scores?`,
            `整数分数分组如下（分数段：人数）$${text}$。分数的极差最大可能是多少？`,
          ],
          top - low,
          [
            [
              top - low - 2 * (width - 1),
              `This is the least possible range, from the top of the lowest group, ${low + width - 1}, to the bottom of the highest, ${lastLow}. The greatest uses the outer ends, ${low} and ${top}.`,
              `这是最小可能的极差，从最低组的上端 ${low + width - 1} 到最高组的下端 ${lastLow}。最大极差要用最外侧的两端 ${low} 和 ${top}。`,
            ],
            [
              top - low - width + 1,
              `This puts the largest score at the bottom of the highest group, ${lastLow}. To make the range greatest, it can be as high as ${top}.`,
              `这里把最高分放在了最高组的下端 ${lastLow}。要使极差最大，它可以高到 ${top}。`,
            ],
            [
              groups * width,
              `This counts the possible scores from ${low} to ${top}, or takes ${top + 1} as the top. The highest possible score is ${top}, so the range is $${top} - ${low}$.`,
              `这是从 ${low} 到 ${top} 的分数个数，或者把 ${top + 1} 当成了上端。最高可能分数是 ${top}，所以极差是 $${top} - ${low}$。`,
            ],
          ],
          [
            [
              ["Find the extreme possible scores", "找出可能的最高分和最低分"],
              [
                `Every group has at least one person. The lowest score can be as low as ${low}, the bottom of the first group, and the highest as high as ${top}, the top of the last group.`,
                `每组至少有一人。最低分可以低到第一组的下端 ${low}，最高分可以高到最后一组的上端 ${top}。`,
              ],
            ],
            [
              ["Subtract", "相减"],
              [`The greatest possible range is $${top} - ${low} = ${top - low}$.`, `最大可能极差是 $${top} - ${low} = ${top - low}$。`],
            ],
          ],
          [
            `No score lies outside the groups, so no range can exceed $${top} - ${low} = ${top - low}$, and scores of ${low} and ${top} are allowed.`,
            `没有分数落在各组之外，所以极差不可能超过 $${top} - ${low} = ${top - low}$，而 ${low} 和 ${top} 这两个分数都是允许的。`,
          ],
          (v) => [
            `The scores can reach ${low} and ${top}, so the greatest range is ${top - low}, not ${v}.`,
            `分数可以取到 ${low} 和 ${top}，所以最大极差是 ${top - low}，而不是 ${v}。`,
          ],
        );
      },
    ),
  ],
  "calculating-trigonometric-ratios-from-descriptions": [
    skill(
      "a-ratio-from-a-stated-proportion",
      ["A ratio from a stated proportion", "由给定比例求三角比"],
      [
        "If the legs are only given as a proportion, call them $ak$ and $bk$. The hypotenuse is then a multiple of $k$ too, so $k$ cancels in any trigonometric ratio.\n\n> **Watch out.** The smallest angle is opposite the shortest side. With legs in the ratio $3$ to $4$, the hypotenuse is $5$ parts and the sine of the smallest angle is $\\frac{3}{5}$, not $\\frac{4}{5}$.",
        "如果只给出两条直角边的比，就设它们为 $ak$ 和 $bk$。斜边也是 $k$ 的倍数，所以任何三角比中 $k$ 都会约去。\n\n> **注意。** 最小的角对着最短的边。两条直角边之比为 $3$ 比 $4$ 时，斜边是 $5$ 份，最小角的正弦是 $\\frac{3}{5}$，而不是 $\\frac{4}{5}$。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick(triples.filter((t) => t[2] % 5 !== 0 || t[0] < 7));
        const g = a === 6 || a === 9 ? (a === 6 ? 2 : 3) : 1;
        const [p, q, r] = [a / g, b / g, c / g];
        const smaller = rng.bool();
        const top = smaller ? p : q;
        const k = rng.int(2, 9);
        const other = smaller ? q : p;
        return rationalWhy(
          [
            `The legs of a right triangle are in the ratio ${p * k} to ${q * k}. What is the sine of its ${smaller ? "smallest" : "larger acute"} angle?`,
            `直角三角形两条直角边的比是 ${p * k} 比 ${q * k}。它${smaller ? "最小的角" : "较大的锐角"}的正弦是多少？`,
          ],
          Q.of(top, r),
          [
            [
              Q.of(other, r),
              `$\\frac{${other}}{${r}}$ is the sine of the other acute angle. The ${smaller ? "smallest" : "larger acute"} angle is opposite the ${smaller ? "shorter" : "longer"} leg, ${top} parts.`,
              `$\\frac{${other}}{${r}}$ 是另一个锐角的正弦。${smaller ? "最小的角" : "较大的锐角"}对着${smaller ? "较短" : "较长"}的直角边，即 ${top} 份。`,
            ],
            [
              Q.of(p, q),
              `$\\frac{${p}}{${q}}$ divides one leg by the other, which is a tangent. The sine divides the opposite leg by the hypotenuse.`,
              `$\\frac{${p}}{${q}}$ 是一条直角边除以另一条，这是正切。正弦是对边除以斜边。`,
            ],
            [
              Q.of(top, r + 1),
              `This takes the hypotenuse to be ${r + 1} parts. By the Pythagorean theorem it is $\\sqrt{${p}^{2} + ${q}^{2}} = ${r}$ parts.`,
              `这里把斜边当成了 ${r + 1} 份。由勾股定理，斜边是 $\\sqrt{${p}^{2} + ${q}^{2}} = ${r}$ 份。`,
            ],
          ],
          [
            [
              ["Reduce the ratio and find the hypotenuse", "化简比并求斜边"],
              [
                `$${p * k} : ${q * k} = ${p} : ${q}$, so call the legs $${p}k$ and $${q}k$. The hypotenuse is $\\sqrt{${p * p} + ${q * q}}\\,k = ${r}k$.`,
                `$${p * k} : ${q * k} = ${p} : ${q}$，所以设两条直角边为 $${p}k$ 和 $${q}k$。斜边是 $\\sqrt{${p * p} + ${q * q}}\\,k = ${r}k$。`,
              ],
            ],
            [
              ["Take opposite over hypotenuse", "用对边比斜边"],
              [
                `The ${smaller ? "smallest" : "larger acute"} angle is opposite the ${smaller ? "shorter" : "longer"} leg, $${top}k$, so its sine is $\\frac{${top}k}{${r}k} = \\frac{${top}}{${r}}$.`,
                `${smaller ? "最小的角" : "较大的锐角"}对着${smaller ? "较短" : "较长"}的直角边 $${top}k$，所以它的正弦是 $\\frac{${top}k}{${r}k} = \\frac{${top}}{${r}}$。`,
              ],
            ],
          ],
          [
            `The sines of the two acute angles must satisfy $\\left(\\frac{${p}}{${r}}\\right)^{2} + \\left(\\frac{${q}}{${r}}\\right)^{2} = \\frac{${p * p} + ${q * q}}{${r * r}} = 1$, and they do.`,
            `两个锐角的正弦应满足 $\\left(\\frac{${p}}{${r}}\\right)^{2} + \\left(\\frac{${q}}{${r}}\\right)^{2} = \\frac{${p * p} + ${q * q}}{${r * r}} = 1$，确实如此。`,
          ],
        );
      },
    ),
  ],
  "circles-inscribed-in-equilateral-triangles": [
    skill(
      "the-side-from-the-inradius",
      ["The side from the inradius", "由内切圆半径求边长"],
      [
        "The inradius of an equilateral triangle is one third of its height, and the height is the side times half of root three. So the side is twice root three times the inradius.\n\n> **Watch out.** The inradius is one third of the height, not one half. A radius of $\\sqrt{3}$ gives a height of $3\\sqrt{3}$ and a side of $6$, not a height of $2\\sqrt{3}$ and a side of $4$.",
        "等边三角形的内切圆半径是高的三分之一，高是边长乘二分之根号三。所以边长是内切圆半径的二倍根号三。\n\n> **注意。** 内切圆半径是高的三分之一，不是二分之一。半径为 $\\sqrt{3}$ 时，高是 $3\\sqrt{3}$，边长是 $6$；而不是高 $2\\sqrt{3}$、边长 $4$。",
      ],
      (rng) => {
        const k = rng.int(1, 25);
        const rad = `${k === 1 ? "" : k}\\sqrt{3}`;
        const side = 6 * k;
        return wholeWhy(
          [
            `A circle of radius $${rad}$ is inscribed in an equilateral triangle. What is the side length of the triangle?`,
            `半径为 $${rad}$ 的圆内切于等边三角形。三角形的边长是多少？`,
          ],
          side,
          [
            [
              3 * k,
              `This divides the height $${3 * k}\\sqrt{3}$ by $\\sqrt{3}$. The height is the side times $\\frac{\\sqrt{3}}{2}$, so divide by $\\frac{\\sqrt{3}}{2}$.`,
              `这里把高 $${3 * k}\\sqrt{3}$ 除以了 $\\sqrt{3}$。高等于边长乘 $\\frac{\\sqrt{3}}{2}$，所以应除以 $\\frac{\\sqrt{3}}{2}$。`,
            ],
            [
              2 * k,
              `This multiplies $2\\sqrt{3}$ by $${k}$ instead of by the radius $${rad}$; the two factors of $\\sqrt{3}$ make $3$.`,
              `这里用 $2\\sqrt{3}$ 乘了 $${k}$，而不是乘半径 $${rad}$；两个 $\\sqrt{3}$ 相乘得 $3$。`,
            ],
            [
              9 * k,
              `This multiplies the height $${3 * k}\\sqrt{3}$ by $\\sqrt{3}$. The side is the height divided by $\\frac{\\sqrt{3}}{2}$, that is, times $\\frac{2}{\\sqrt{3}}$.`,
              `这里把高 $${3 * k}\\sqrt{3}$ 乘了 $\\sqrt{3}$。边长等于高除以 $\\frac{\\sqrt{3}}{2}$，即乘 $\\frac{2}{\\sqrt{3}}$。`,
            ],
          ],
          [
            [
              ["Find the height", "求高"],
              [
                `The inradius is one third of the height, so the height is $3 \\cdot ${rad} = ${3 * k}\\sqrt{3}$.`,
                `内切圆半径是高的三分之一，所以高是 $3 \\cdot ${rad} = ${3 * k}\\sqrt{3}$。`,
              ],
            ],
            [
              ["Find the side", "求边长"],
              ["The height is the side times $\\frac{\\sqrt{3}}{2}$:", "高等于边长乘 $\\frac{\\sqrt{3}}{2}$："],
              [`s = ${3 * k}\\sqrt{3} \\div \\frac{\\sqrt{3}}{2} = ${side}`],
            ],
          ],
          [
            `A side of $${side}$ has height $${side} \\cdot \\frac{\\sqrt{3}}{2} = ${3 * k}\\sqrt{3}$, and a third of that is $${rad}$, the radius.`,
            `边长为 $${side}$ 时，高是 $${side} \\cdot \\frac{\\sqrt{3}}{2} = ${3 * k}\\sqrt{3}$，它的三分之一是 $${rad}$，正是半径。`,
          ],
          (v) => [
            `A side of ${v} gives an inradius of $\\frac{${v}}{2\\sqrt{3}}$, not $${rad}$.`,
            `边长为 ${v} 时，内切圆半径是 $\\frac{${v}}{2\\sqrt{3}}$，而不是 $${rad}$。`,
          ],
        );
      },
    ),
  ],
  "classifying-statistical-studies": [
    skill(
      "spotting-the-unbiased-sample",
      ["Spotting the unbiased sample", "找出无偏的样本"],
      [
        "A sample represents a population only if every member had a fair chance of being chosen. Volunteers, friends and people at one place tend to differ from the rest in ways that matter.\n\n> **Watch out.** A larger sample does not cure a biased method. A thousand volunteers still speak only for people who chose to answer; a random $100$ from the full list is better.",
        "只有总体中每个成员都有公平的机会被选中，样本才有代表性。自愿者、朋友和某一地点的人，往往在重要方面与其他人不同。\n\n> **注意。** 样本再大也弥补不了有偏的方法。一千名自愿者也只代表愿意回答的人；从完整名单中随机选出的 $100$ 人更好。",
      ],
      (rng) => {
        const [en, zh] = rng.pick<[string, string]>([
          ["students at a school", "全校学生"],
          ["residents of a town", "全镇居民"],
          ["employees of a company", "公司员工"],
          ["members of a library", "图书馆会员"],
          ["customers of a store", "商店顾客"],
          ["players in a league", "联赛球员"],
          ["doctors at a hospital", "医院医生"],
          ["subscribers of a magazine", "杂志订户"],
        ]);
        const n = rng.int(4, 40) * 10;
        return reasoned(
          choose(
            rng,
            [
              `A survey wants to learn the views of all ${en}, and ${n} responses are planned. Which method of choosing people is best?`,
              `一项调查想了解${zh}的看法，计划收集 ${n} 份回答。哪种选人方法最好？`,
            ],
            [`Choose ${n} at random from a complete list`, `从完整名单中随机选 ${n} 人`],
            [
              [`Ask the first ${n} to volunteer online`, `请最先在网上自愿报名的 ${n} 人回答`],
              [`Ask ${n} friends of the organizer`, `询问组织者的 ${n} 位朋友`],
              [`Ask ${n} people in one location`, `询问同一地点的 ${n} 人`],
            ],
            [
              `**Step 1: Ask who could be chosen.** A fair sample gives every one of the ${en} the same chance. Only a complete list includes all of them.\n\n**Step 2: Choose at random.** Picking ${n} names at random from that list leaves no room for the chooser's or the respondents' preferences, so the sample tends to look like the whole group.\n\n**Check.** Each other method lets some people in more easily than others: volunteers pick themselves, friends are picked by the organizer, and one location reaches only those who are there.`,
              `**第一步：看谁有可能被选中。** 公平的样本让${zh}中每个人机会相同。只有完整名单才包括所有人。\n\n**第二步：随机选取。** 从名单中随机选出 ${n} 人，选人者和回答者的偏好都不起作用，所以样本往往与整体相似。\n\n**检验。** 其他每种方法都让一些人比别人更容易入选：自愿者是自己选自己，朋友是组织者挑的，同一地点只能接触到在那里的人。`,
            ],
          ),
          [
            [
              `Ask the first ${n} to volunteer online`,
              `Volunteers choose themselves. People with strong views, or who are online more, answer more often, so they are overrepresented.`,
              `自愿者是自己选自己。看法强烈或上网多的人更常回答，所以他们所占比例过高。`,
            ],
            [
              `Ask ${n} friends of the organizer`,
              `Friends of the organizer tend to be alike and to share the organizer's views, and most ${en} have no chance of being asked.`,
              `组织者的朋友往往彼此相似，看法也与组织者接近，而大多数人根本没有机会被问到。`,
            ],
            [
              `Ask ${n} people in one location`,
              `People in one place are there for a reason and can differ from the rest; those who never go there have no chance of being asked.`,
              `在同一地点的人去那里是有原因的，可能与其他人不同；从不去那里的人根本没有机会被问到。`,
            ],
          ],
        );
      },
    ),
  ],
  "combining-exponential-expressions": [
    skill(
      "a-quotient-with-a-common-base",
      ["A quotient with a common base", "同底的商"],
      [
        "Rewrite each base as a power of the same prime, multiplying exponents as you do. Then products add the exponents and quotients subtract them, which leaves a single power.\n\n> **Watch out.** Rewrite the bases before you combine. $4^{3}$ is $2^{6}$, so its exponent counts as $6$, not $3$.",
        "把每个底数都写成同一个质数的幂，同时把指数相乘。这样乘积的指数相加，商的指数相减，最后只剩一个幂。\n\n> **注意。** 要先改写底数再合并。$4^{3}$ 是 $2^{6}$，所以它的指数算 $6$，不是 $3$。",
      ],
      (rng) => {
        const a = rng.int(1, 9);
        const b = rng.int(1, 12);
        const c = rng.int(1, 6);
        const base = rng.pick<[number, number, number]>([
          [2, 4, 8],
          [3, 9, 27],
        ]);
        const [p, sq, cu] = base;
        const answer = 2 * a + b - 3 * c;
        const shown = `\\frac{${pow(sq, a)} \\cdot ${pow(p, b)}}{${pow(cu, c)}}`;
        const near = (_v: number) =>
          [
            `This is not $${2 * a} + ${b} - ${3 * c} = ${answer}$. Recheck the exponents.`,
            `这不是 $${2 * a} + ${b} - ${3 * c} = ${answer}$ 的结果。请重新检查指数。`,
          ] as const;
        return wholeWhy(
          [`Write $${shown}$ as $${p}^{E}$. What is $E$?`, `把 $${shown}$ 写成 $${p}^{E}$。$E$ 是多少？`],
          answer,
          [
            [
              a + b - c,
              `This uses the exponents as they stand. Rewrite $${sq}$ as $${p}^{2}$ and $${cu}$ as $${p}^{3}$ first.`,
              `这里直接用了原来的指数。应先把 $${sq}$ 写成 $${p}^{2}$，把 $${cu}$ 写成 $${p}^{3}$。`,
            ],
            [
              2 * a + b + 3 * c,
              "This adds the exponent of the denominator. Dividing subtracts it.",
              "这里加上了分母的指数。相除时要减去。",
            ],
            [
              2 * a * b - 3 * c,
              "This multiplies the exponents of the numerator. Multiplying powers adds them.",
              "这里把分子的指数相乘了。幂相乘时指数相加。",
            ],
          ],
          [
            [
              ["Rewrite each base", "改写每个底数"],
              [
                `Write $${sq} = ${p}^{2}$ and $${cu} = ${p}^{3}$, multiplying the exponents:`,
                `把 $${sq}$ 写成 $${p}^{2}$，$${cu}$ 写成 $${p}^{3}$，指数相乘：`,
              ],
              [`${pow(sq, a)} = ${p}^{${2 * a}} \\quad ${pow(cu, c)} = ${p}^{${3 * c}}`],
            ],
            [
              ["Combine the exponents", "合并指数"],
              ["Multiplying adds exponents and dividing subtracts them:", "相乘时指数相加，相除时指数相减："],
              [`E = ${2 * a} + ${b} - ${3 * c} = ${answer}`],
            ],
          ],
          [
            `Count the factors of $${p}$: the top has $${2 * a} + ${b} = ${2 * a + b}$ and the bottom $${3 * c}$, so $${2 * a + b} - ${3 * c} = ${answer}$ are left.`,
            `数一数 $${p}$ 的因数个数：分子有 $${2 * a} + ${b} = ${2 * a + b}$ 个，分母有 $${3 * c}$ 个，剩下 $${2 * a + b} - ${3 * c} = ${answer}$ 个。`,
          ],
          near,
        );
      },
    ),
  ],
  "combining-means": [
    skill(
      "the-size-of-a-group",
      ["The size of a group", "求一组的人数"],
      [
        "The combined mean lies between the two group means, closer to the larger group. So set up total equals total, using the combined mean, and solve for the unknown size.\n\n> **Watch out.** The classes balance by their gaps from the combined mean, not by size. If $6$ students are $2$ points below it, they are balanced by $3$ students $4$ points above it, since $6 \\cdot 2 = 3 \\cdot 4$; the second class has $3$ students, not $6$.",
        "合并后的平均数介于两组平均数之间，更靠近人数多的一组。所以列出总和相等的方程，用合并平均数表示，解出未知人数。\n\n> **注意。** 两个班靠离合并平均数的差来平衡，而不是靠人数相同。$6$ 名学生比它低 $2$ 分，就由 $3$ 名比它高 $4$ 分的学生来平衡，因为 $6 \\cdot 2 = 3 \\cdot 4$；第二个班有 $3$ 人，而不是 $6$ 人。",
      ],
      (rng) => {
        const d = rng.int(1, 6);
        const e = rng.int(1, 6);
        const k = rng.int(1, 6);
        const c = rng.int(50, 90);
        const n = d * k;
        const m = e * k;
        const meanWith = (v: number) => Q.of(n * (c - e) + v * (c + d), n + v).toLatex();
        return wholeWhy(
          [
            `A class of ${n} students has a mean score of ${c - e}. A second class has a mean score of ${c + d}. Together their mean is ${c}. How many students are in the second class?`,
            `一个班 ${n} 名学生的平均分是 ${c - e}。第二个班的平均分是 ${c + d}。合起来的平均分是 ${c}。第二个班有多少名学生？`,
          ],
          m,
          [
            [
              n,
              `This gives the second class the same size as the first. Equal classes would have the combined mean halfway between ${c - e} and ${c + d}, at $${meanWith(n)}$, not ${c}.`,
              `这里让第二个班与第一个班人数相同。人数相同时，合并平均数在 ${c - e} 和 ${c + d} 的正中间，即 $${meanWith(n)}$，而不是 ${c}。`,
            ],
            [
              n + m,
              `$${n + m}$ is the number of students in both classes together, not in the second class.`,
              `$${n + m}$ 是两个班的总人数，而不是第二个班的人数。`,
            ],
            [
              d * e * k + 1,
              `With ${d * e * k + 1} students in the second class, the combined mean would be $${meanWith(d * e * k + 1)}$, not ${c}.`,
              `若第二个班有 ${d * e * k + 1} 人，合并平均数就是 $${meanWith(d * e * k + 1)}$，而不是 ${c}。`,
            ],
          ],
          [
            [
              ["Balance the totals", "让总分相等"],
              [
                `Let $m$ be the size of the second class. The total of both classes equals ${c} times the number of students:`,
                `设第二个班有 $m$ 人。两个班的总分等于 ${c} 乘总人数：`,
              ],
              [`${n} \\cdot ${c - e} + ${c + d}m = ${c}(${n} + m)`],
            ],
            [
              ["Solve", "求解"],
              [
                `Subtract ${c} for every student on both sides; what is left is the gaps from the mean:`,
                `两边每名学生都减去 ${c}，剩下的是与平均数的差：`,
              ],
              [`${d}m = ${n} \\cdot ${e}`, `m = ${m}`],
            ],
          ],
          [
            `The total is $${n} \\cdot ${c - e} + ${m} \\cdot ${c + d} = ${n * (c - e) + m * (c + d)}$ for $${n + m}$ students, and $${n * (c - e) + m * (c + d)} \\div ${n + m} = ${c}$.`,
            `总分是 $${n} \\cdot ${c - e} + ${m} \\cdot ${c + d} = ${n * (c - e) + m * (c + d)}$，共 $${n + m}$ 人，而 $${n * (c - e) + m * (c + d)} \\div ${n + m} = ${c}$。`,
          ],
          (v) => [
            `With ${v} students in the second class, the combined mean would be $${meanWith(v)}$, not ${c}.`,
            `若第二个班有 ${v} 人，合并平均数就是 $${meanWith(v)}$，而不是 ${c}。`,
          ],
        );
      },
    ),
  ],
  "comparing-data-points-to-lines-of-best-fit": [
    skill(
      "the-point-farthest-from-the-line",
      ["The point farthest from the line", "离直线最远的点"],
      [
        "The size of a residual says how far a point lies from the line, measured vertically. To compare several points, find each predicted value and take the absolute difference from the observed value.\n\n> **Watch out.** Compare sizes, ignoring signs. A point $5$ below the line, with residual $-5$, is farther from it than a point $4$ above, with residual $4$.",
        "残差的大小表示点到直线的竖直距离。要比较几个点，就求每个预测值，再取它与观测值之差的绝对值。\n\n> **注意。** 比较的是大小，不看正负。在直线下方 $5$ 的点（残差 $-5$）比在直线上方 $4$ 的点（残差 $4$）离直线更远。",
      ],
      (rng) => {
        const m = rng.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
        const b = rng.nonZero(-10, 10);
        const xs = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 4);
        const rs = rng.sample([-5, -4, -3, -2, 2, 3, 4, 5, 6, -6], 4);
        const pts = xs.map((x, i) => [x, m * x + b + (rs[i] as number)] as const);
        const sizes = rs.map(Math.abs);
        const big = sizes.indexOf(Math.max(...sizes));
        const small = pts.filter((_, i) => i !== big).map((p) => `(${p[0]}, ${p[1]})`);
        const best = pts[big] as readonly [number, number];
        const tied = sizes.filter((s) => s === Math.max(...sizes)).length > 1;
        const y = tied ? best[1] + (rs[big] as number) : best[1];
        const listed = pts
          .map((p, i) => (i === big ? ([p[0], y] as const) : p))
          .sort((p, q) => p[0] - q[0])
          .map((p) => `$(${p[0]}, ${p[1]})$`);
        const shown = pts.map((p, i) => (i === big ? ([p[0], y] as const) : p)).sort((p, q) => p[0] - q[0]);
        const res = ([x, v]: readonly [number, number]) => v - (m * x + b);
        const far = Math.abs(res([best[0], y]));
        const rows = shown.map(
          ([x, v]) => `${m} \\cdot ${pn(x)}${signed(b)} = ${m * x + b}, \\quad ${v} - ${pn(m * x + b)} = ${res([x, v])}`,
        );
        return reasoned(
          chooseFilled(
            rng,
            [
              `The line of best fit is $\\hat{y} = ${m}x${signed(b)}$. Which of these data points is farthest from the line, measured vertically: ${listed.join(", ")}?`,
              `最佳拟合线是 $\\hat{y} = ${m}x${signed(b)}$。这些数据点中哪个离直线的竖直距离最远：${listed.join("，")}？`,
            ],
            `(${best[0]}, ${y})`,
            small,
            walked(
              [
                [
                  ["Find each residual", "求每个残差"],
                  ["For each point, the predicted value and then observed minus predicted:", "对每个点，先求预测值，再用观测值减预测值："],
                  rows,
                ],
                [
                  ["Compare the sizes", "比较大小"],
                  [
                    `The largest size is $${far}$, at $x = ${best[0]}$, so $(${best[0]}, ${y})$ is farthest from the line.`,
                    `绝对值最大的是 $x = ${best[0]}$ 处的 $${far}$，所以 $(${best[0]}, ${y})$ 离直线最远。`,
                  ],
                ],
              ],
              [
                `The other residuals have sizes ${shown
                  .filter(([x]) => x !== best[0])
                  .map((p) => `$${Math.abs(res(p))}$`)
                  .join(", ")}, all less than $${far}$.`,
                `其他残差的绝对值是 ${shown
                  .filter(([x]) => x !== best[0])
                  .map((p) => `$${Math.abs(res(p))}$`)
                  .join("，")}，都小于 $${far}$。`,
              ],
            ),
          ),
          pts
            .filter((_, i) => i !== big)
            .map((p) => [
              `$(${p[0]}, ${p[1]})$`,
              `The line predicts $${m * p[0] + b}$ at $x = ${p[0]}$, so this point is $${Math.abs(res(p))}$ from it, less than $${far}$ for $(${best[0]}, ${y})$.`,
              `直线在 $x = ${p[0]}$ 处预测 $${m * p[0] + b}$，所以这个点离它 $${Math.abs(res(p))}$，小于 $(${best[0]}, ${y})$ 的 $${far}$。`,
            ]),
        );
      },
    ),
  ],
  "comparing-effects-of-data-change-on-measures-of-centrality": [
    skill(
      "the-median-after-an-added-value",
      ["The median after an added value", "增加一个值后的中位数"],
      [
        "Adding a value to a list of odd length makes its length even, so the median becomes the average of the two middle values. Which two those are depends on where the new value falls.\n\n> **Watch out.** A new value above all the others still moves the median. Adding $20$ to $1, 3, 5, 7, 9$ gives six values with middle pair $5$ and $7$, so the median becomes $6$, not $5$.",
        "奇数个数据增加一个值后个数变成偶数，所以中位数变成中间两个值的平均数。是哪两个，取决于新值落在哪里。\n\n> **注意。** 新值比其他所有值都大时，中位数也会变。在 $1, 3, 5, 7, 9$ 中加入 $20$ 后有六个值，中间两个是 $5$ 和 $7$，所以中位数变成 $6$，而不是 $5$。",
      ],
      (rng) => {
        const a = rng.int(1, 10);
        const b = a + rng.int(1, 8);
        const c = b + 2 * rng.int(1, 8);
        const d = c + 2 * rng.int(1, 8);
        const e = d + rng.int(1, 9);
        const v = e + rng.int(1, 30);
        const median = (c + d) / 2;
        return wholeWhy(
          [
            `The value ${v} is added to the data set $${a}, ${b}, ${c}, ${d}, ${e}$. What is the new median?`,
            `在数据组 $${a}, ${b}, ${c}, ${d}, ${e}$ 中增加值 ${v}。新的中位数是多少？`,
          ],
          median,
          [
            [
              c,
              `${c} is the old median of five values. With six values the median is the mean of the third and fourth, ${c} and ${d}.`,
              `${c} 是原来五个值的中位数。六个值时，中位数是第三个和第四个值 ${c} 与 ${d} 的平均数。`,
            ],
            [
              d,
              `${d} is the fourth value alone. With six values, average the third and fourth: $\\frac{${c} + ${d}}{2}$.`,
              `${d} 只是第四个值。六个值时要把第三个和第四个值平均：$\\frac{${c} + ${d}}{2}$。`,
            ],
            (b + c) % 2 === 0
              ? [
                  (b + c) / 2,
                  `This averages the second and third values, as if ${v} went at the low end. It is the largest value, so the middle pair is ${c} and ${d}.`,
                  `这里平均的是第二个和第三个值，好像 ${v} 排在最前面。它是最大的值，所以中间两个是 ${c} 和 ${d}。`,
                ]
              : [
                  b,
                  `${b} is the second value. Adding a value at the top moves the middle up, not down: the middle pair is ${c} and ${d}.`,
                  `${b} 是第二个值。在最上端加一个值，中间位置向上移而不是向下移：中间两个是 ${c} 和 ${d}。`,
                ],
          ],
          [
            [
              ["Put the six values in order", "把六个值排序"],
              [
                `${v} is larger than ${e}, so it goes last: $${a}, ${b}, ${c}, ${d}, ${e}, ${v}$.`,
                `${v} 比 ${e} 大，所以排在最后：$${a}, ${b}, ${c}, ${d}, ${e}, ${v}$。`,
              ],
            ],
            [
              ["Average the middle pair", "求中间两个值的平均数"],
              [
                `The third and fourth values are ${c} and ${d}: $\\frac{${c} + ${d}}{2} = ${median}$.`,
                `第三个和第四个值是 ${c} 和 ${d}：$\\frac{${c} + ${d}}{2} = ${median}$。`,
              ],
            ],
          ],
          [
            `Three values, ${a}, ${b} and ${c}, are below ${median}, and three, ${d}, ${e} and ${v}, are above it.`,
            `有三个值 ${a}、${b}、${c} 小于 ${median}，三个值 ${d}、${e}、${v} 大于它。`,
          ],
          (w) => [
            `The middle pair is ${c} and ${d}, whose mean is ${median}, not ${w}.`,
            `中间两个是 ${c} 和 ${d}，平均数是 ${median}，而不是 ${w}。`,
          ],
        );
      },
    ),
  ],
  "comparing-quantities-under-constraints": [
    skill(
      "a-negative-number-of-small-size",
      ["A negative number of small size", "绝对值很小的负数"],
      [
        "For $x$ between $-1$ and 0, even powers are positive and odd powers are negative, while the reciprocal is negative too. So the only positive expression must be the greatest, whatever its coefficient.\n\n> **Watch out.** A larger coefficient does not make a negative number larger. At $x = -\\frac{1}{2}$, $10x = -5$ is less than $2x^{2} = \\frac{1}{2}$.",
        "当 $x$ 在 $-1$ 和 0 之间时，偶次幂是正的，奇次幂是负的，倒数也是负的。所以唯一为正的式子一定最大，与系数无关。\n\n> **注意。** 系数大并不会让负数变大。当 $x = -\\frac{1}{2}$ 时，$10x = -5$ 小于 $2x^{2} = \\frac{1}{2}$。",
      ],
      (rng) => {
        const [a, b, c, d] = rng.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 4) as [number, number, number, number];
        const half = (q: Q) => q.toLatex();
        return reasoned(
          chooseFilled(
            rng,
            [
              `If $-1 < x < 0$, which of these has the greatest value: $${a}x$, $${b}x^{3}$, $\\frac{${c}}{x}$, $${d}x^{2}$?`,
              `若 $-1 < x < 0$，下面哪个的值最大：$${a}x$，$${b}x^{3}$，$\\frac{${c}}{x}$，$${d}x^{2}$？`,
            ],
            `${d}x^{2}`,
            [`${a}x`, `${b}x^{3}`, `\\frac{${c}}{x}`],
            [
              `**Step 1: Find each sign.** $x$ is negative, so $${a}x$ is negative, $x^{3}$ is negative so $${b}x^{3}$ is too, and $\\frac{${c}}{x}$ divides a positive number by a negative one. But $x^{2}$ is positive, so $${d}x^{2} > 0$.\n\n**Step 2: Pick the positive one.** Every positive number is greater than every negative one, so $${d}x^{2}$ is the greatest, whatever the coefficients.\n\n**Check.** Try $x = -\\frac{1}{2}$: $${a}x = ${half(Q.of(-a, 2))}$, $${b}x^{3} = ${half(Q.of(-b, 8))}$, $\\frac{${c}}{x} = ${-2 * c}$ and $${d}x^{2} = ${half(Q.of(d, 4))}$. Only the last is positive.`,
              `**第一步：判断符号。** $x$ 是负数，所以 $${a}x$ 是负的；$x^{3}$ 是负的，所以 $${b}x^{3}$ 也是负的；$\\frac{${c}}{x}$ 是正数除以负数。而 $x^{2}$ 是正的，所以 $${d}x^{2} > 0$。\n\n**第二步：选出正的那个。** 任何正数都大于任何负数，所以无论系数如何，$${d}x^{2}$ 最大。\n\n**检验。** 取 $x = -\\frac{1}{2}$：$${a}x = ${half(Q.of(-a, 2))}$，$${b}x^{3} = ${half(Q.of(-b, 8))}$，$\\frac{${c}}{x} = ${-2 * c}$，$${d}x^{2} = ${half(Q.of(d, 4))}$。只有最后一个是正的。`,
            ],
          ),
          [
            [
              `$${a}x$`,
              `$x$ is negative, so $${a}x$ is negative and cannot beat the positive $${d}x^{2}$.`,
              `$x$ 是负数，所以 $${a}x$ 是负的，不可能大于正的 $${d}x^{2}$。`,
            ],
            [
              `$${b}x^{3}$`,
              `An odd power of a negative number is negative, so $${b}x^{3} < 0 < ${d}x^{2}$.`,
              `负数的奇次幂是负的，所以 $${b}x^{3} < 0 < ${d}x^{2}$。`,
            ],
            [
              `$\\frac{${c}}{x}$`,
              `A positive number divided by a negative one is negative; here $\\frac{${c}}{x}$ is even less than $-${c}$.`,
              `正数除以负数得负数；这里 $\\frac{${c}}{x}$ 甚至小于 $-${c}$。`,
            ],
          ],
        );
      },
    ),
  ],
  "comparing-radicals": [
    skill(
      "the-integer-just-below-a-radical",
      ["The integer just below a radical", "根式下方最近的整数"],
      [
        "To compare $a\\sqrt{b}$ with whole numbers, move $a$ under the root by squaring it. Then the greatest integer below is the largest whole number whose square does not go past that value.\n\n> **Watch out.** The coefficient goes under the root as its square. $3\\sqrt{2}$ is $\\sqrt{18}$, not $\\sqrt{6}$.",
        "要把 $a\\sqrt{b}$ 与整数比较，把 $a$ 平方后移到根号内。这样，下方最大的整数就是平方不超过这个值的最大整数。\n\n> **注意。** 系数要平方后才能移进根号。$3\\sqrt{2}$ 是 $\\sqrt{18}$，不是 $\\sqrt{6}$。",
      ],
      (rng) => {
        const a = rng.int(2, 9);
        const b = rng.pick([2, 3, 5, 6, 7, 10, 11, 13]);
        const answer = Math.floor(Math.sqrt(a * a * b));
        const inside = a * a * b;
        const over = (v: number) =>
          [
            `This is too big: $${v}^{2} = ${v * v}$ is more than $${inside}$.`,
            `这个数太大了：$${v}^{2} = ${v * v}$ 比 $${inside}$ 大。`,
          ] as const;
        return wholeWhy(
          [`What is the greatest integer less than $${a}\\sqrt{${b}}$?`, `小于 $${a}\\sqrt{${b}}$ 的最大整数是多少？`],
          answer,
          [
            [answer + 1, ...over(answer + 1)],
            [
              a * b,
              `This multiplies $${a}$ by $${b}$. Move $${a}$ under the root as its square: $\\sqrt{${inside}}$.`,
              `这里用 $${a}$ 乘了 $${b}$。应把 $${a}$ 平方后移进根号：$\\sqrt{${inside}}$。`,
            ],
            [
              a + b,
              `This adds $${a}$ and $${b}$. Move $${a}$ under the root as its square: $\\sqrt{${inside}}$.`,
              `这里把 $${a}$ 和 $${b}$ 相加了。应把 $${a}$ 平方后移进根号：$\\sqrt{${inside}}$。`,
            ],
          ],
          [
            [
              ["Move the coefficient under the root", "把系数移进根号"],
              ["Square it and multiply it into the radicand:", "把它平方，再乘进被开方数："],
              [`${a}\\sqrt{${b}} = \\sqrt{${a * a} \\times ${b}} = \\sqrt{${inside}}`],
            ],
            [
              ["Find the squares around it", "找出两侧的平方数"],
              [
                `$${inside}$ lies between two consecutive squares, so $\\sqrt{${inside}}$ lies between $${answer}$ and $${answer + 1}$:`,
                `$${inside}$ 介于两个相邻的平方数之间，所以 $\\sqrt{${inside}}$ 介于 $${answer}$ 和 $${answer + 1}$ 之间：`,
              ],
              [`${answer}^{2} = ${answer * answer} < ${inside} < ${(answer + 1) ** 2} = ${answer + 1}^{2}`],
            ],
          ],
          [
            `Estimate: $${a}\\sqrt{${b}} \\approx ${(a * Math.sqrt(b)).toFixed(2)}$, and the greatest integer below it is $${answer}$.`,
            `估算：$${a}\\sqrt{${b}} \\approx ${(a * Math.sqrt(b)).toFixed(2)}$，比它小的最大整数是 $${answer}$。`,
          ],
          over,
        );
      },
    ),
  ],
  "comparing-statistics-a-constraint-forces": [
    skill(
      "the-greatest-possible-smallest-value",
      ["The greatest possible smallest value", "最小值的最大可能"],
      [
        "To make the smallest value as large as possible, pack the values as tightly as the rules allow. With different integers and a fixed mean, that means consecutive integers centered on the mean.\n\n> **Watch out.** The integers must be different, so they cannot all equal the mean. For $5$ different integers with mean $20$, the tightest set is $18, 19, 20, 21, 22$, so the smallest can be at most $18$, not $20$.",
        "要让最小值尽可能大，就让这些值尽量靠拢。整数互不相同且平均数固定时，就是以平均数为中心的连续整数。\n\n> **注意。** 这些整数互不相同，所以不能都等于平均数。$5$ 个互不相同、平均数为 $20$ 的整数，最紧凑的是 $18, 19, 20, 21, 22$，所以最小的数最大是 $18$，而不是 $20$。",
      ],
      (rng) => {
        const n = rng.pick([3, 5, 7, 9]);
        const m = rng.int(n + 1, 50);
        const h = (n - 1) / 2;
        const low = m - h;
        return wholeWhy(
          [
            `${n} different integers have a mean of ${m}. What is the greatest possible value of the smallest of them?`,
            `${n} 个互不相同的整数的平均数是 ${m}。其中最小的数最大可能是多少？`,
          ],
          low,
          [
            [
              m,
              `For the smallest to be ${m}, all ${n} integers would have to equal the mean ${m}, but they must be different.`,
              `要使最小的数是 ${m}，${n} 个整数都必须等于平均数 ${m}，但它们必须互不相同。`,
            ],
            [
              m - n,
              `This goes ${n} below the mean. Consecutive integers centered on ${m} reach only ${h} below it, down to ${low}.`,
              `这里比平均数低了 ${n}。以 ${m} 为中心的连续整数只比它低 ${h}，最小到 ${low}。`,
            ],
            [
              m - (n + 1) / 2,
              `This is one less than possible. The set $${low}, \\ldots, ${m + h}$ has mean ${m} and smallest value ${low}.`,
              `这比可能的最大值少 1。$${low}, \\ldots, ${m + h}$ 的平均数是 ${m}，最小值是 ${low}。`,
            ],
          ],
          [
            [
              ["Pack the integers tightly", "让整数尽量靠拢"],
              [
                `The sum is $${n} \\cdot ${m} = ${n * m}$. Consecutive integers centered on ${m}, from ${low} to ${m + h}, have this sum.`,
                `总和是 $${n} \\cdot ${m} = ${n * m}$。以 ${m} 为中心、从 ${low} 到 ${m + h} 的连续整数的和正是这个数。`,
              ],
            ],
            [
              ["Show that more is impossible", "说明不能更大"],
              [
                `If the smallest were ${low + 1} or more, the ${n} different integers would be at least ${low + 1}, ${low + 2}, …, ${m + h + 1}, with a sum of at least ${n * m + n}, too large. So the greatest smallest value is ${low}.`,
                `如果最小的数是 ${low + 1} 或更大，这 ${n} 个不同的整数至少是 ${low + 1}, ${low + 2}, …, ${m + h + 1}，和至少是 ${n * m + n}，太大了。所以最小的数最大是 ${low}。`,
              ],
            ],
          ],
          [
            `$${low} + \\cdots + ${m + h}$ has ${n} terms with mean $\\frac{${low} + ${m + h}}{2} = ${m}$, and its smallest term is ${low}.`,
            `$${low} + \\cdots + ${m + h}$ 共 ${n} 项，平均数是 $\\frac{${low} + ${m + h}}{2} = ${m}$，最小的一项是 ${low}。`,
          ],
          (v) => [
            `With smallest ${v}, the sum of ${n} different integers is at least ${n * v + (n * (n - 1)) / 2}, more than ${n * m}.`,
            `最小的数是 ${v} 时，${n} 个不同整数的和至少是 ${n * v + (n * (n - 1)) / 2}，大于 ${n * m}。`,
          ],
        );
      },
    ),
  ],
  "composite-solids": [
    skill(
      "a-hemisphere-on-a-cylinder",
      ["A hemisphere on a cylinder", "圆柱上的半球"],
      [
        "A solid made of joined pieces has the sum of their volumes. A hemisphere is half a sphere, so it contributes $\\frac{2}{3}\\pi$ times the cube of the radius, and the cylinder adds its base times its height.\n\n> **Watch out.** Take half of the sphere. With radius $3$, the hemisphere adds $\\frac{2}{3}\\pi \\cdot 27 = 18\\pi$, not the whole sphere's $\\frac{4}{3}\\pi \\cdot 27 = 36\\pi$.",
        "由几部分拼成的立体，体积是各部分之和。半球是半个球，贡献 $\\frac{2}{3}\\pi$ 乘半径的立方；圆柱再加上底面积乘高。\n\n> **注意。** 只取半个球。半径为 $3$ 时，半球增加 $\\frac{2}{3}\\pi \\cdot 27 = 18\\pi$，而不是整个球的 $\\frac{4}{3}\\pi \\cdot 27 = 36\\pi$。",
      ],
      (rng) => {
        const u = rng.int(1, 4);
        const r = 3 * u;
        const h = rng.int(1, 15);
        const cyl = r * r * h;
        const hemi = (2 * r * r * r) / 3;
        return wholeWhy(
          [
            `A solid is a cylinder of radius ${r} and height ${h} with a hemisphere of the same radius on top. Its volume is $k\\pi$. What is $k$?`,
            `一个立体由半径 ${r}、高 ${h} 的圆柱和其上半径相同的半球组成。体积是 $k\\pi$。$k$ 是多少？`,
          ],
          hemi + cyl,
          [
            [
              (4 * r * r * r) / 3 + cyl,
              `This adds a whole sphere, $\\frac{4}{3} \\cdot ${r * r * r} = ${2 * hemi}$. The hemisphere is half of it, $${hemi}$.`,
              `这里加的是整个球 $\\frac{4}{3} \\cdot ${r * r * r} = ${2 * hemi}$。半球只是它的一半，即 $${hemi}$。`,
            ],
            [
              cyl,
              `$${cyl}$ is the cylinder alone. The hemisphere on top adds $${hemi}$ more.`,
              `$${cyl}$ 只是圆柱的部分。上面的半球还要再加 $${hemi}$。`,
            ],
            [
              cyl + r * r * r,
              `This adds $r^{3} = ${r * r * r}$ for the hemisphere, leaving out the factor $\\frac{2}{3}$.`,
              `这里给半球加了 $r^{3} = ${r * r * r}$，漏掉了系数 $\\frac{2}{3}$。`,
            ],
          ],
          [
            [
              ["The cylinder", "圆柱"],
              [
                `$\\pi r^{2}h = \\pi \\cdot ${r * r} \\cdot ${h} = ${cyl}\\pi$.`,
                `$\\pi r^{2}h = \\pi \\cdot ${r * r} \\cdot ${h} = ${cyl}\\pi$。`,
              ],
            ],
            [
              ["The hemisphere", "半球"],
              [
                `Half of $\\frac{4}{3}\\pi r^{3}$ is $\\frac{2}{3}\\pi \\cdot ${r * r * r} = ${hemi}\\pi$.`,
                `$\\frac{4}{3}\\pi r^{3}$ 的一半是 $\\frac{2}{3}\\pi \\cdot ${r * r * r} = ${hemi}\\pi$。`,
              ],
            ],
            [
              ["Add", "相加"],
              [
                `$${cyl}\\pi + ${hemi}\\pi = ${cyl + hemi}\\pi$, so $k = ${cyl + hemi}$.`,
                `$${cyl}\\pi + ${hemi}\\pi = ${cyl + hemi}\\pi$，所以 $k = ${cyl + hemi}$。`,
              ],
            ],
          ],
          [
            `With a whole sphere on top the volume would be $(${2 * hemi} + ${cyl})\\pi = ${2 * hemi + cyl}\\pi$; taking away the lower half sphere, $${hemi}\\pi$, leaves $${cyl + hemi}\\pi$.`,
            `若上面是整个球，体积就是 $(${2 * hemi} + ${cyl})\\pi = ${2 * hemi + cyl}\\pi$；减去下半个球 $${hemi}\\pi$，剩下 $${cyl + hemi}\\pi$。`,
          ],
          (v) => [
            `The volume is $${cyl}\\pi + ${hemi}\\pi = ${cyl + hemi}\\pi$, so $k$ is ${cyl + hemi}, not ${v}.`,
            `体积是 $${cyl}\\pi + ${hemi}\\pi = ${cyl + hemi}\\pi$，所以 $k$ 是 ${cyl + hemi}，而不是 ${v}。`,
          ],
        );
      },
    ),
  ],
  "computing-terms-from-nonstandard-recurrences": [
    skill(
      "a-far-term-from-a-repeating-pattern",
      ["A far term from a repeating pattern", "由循环求很远的项"],
      [
        "Some recurrences repeat after a while, and the rule $a_n = a_{n-1} - a_{n-2}$ repeats every six terms. So divide the position by the length of the cycle and use the remainder to find the term.\n\n> **Watch out.** A remainder of $0$ means the last term of the cycle, not the first. With a cycle of six, $a_{60}$ is $a_{6}$, because $60 = 6 \\cdot 10$, while $a_{61}$ is $a_{1}$.",
        "有些递推会循环，规则 $a_n = a_{n-1} - a_{n-2}$ 每六项循环一次。所以用位置除以周期长度，由余数找到这一项。\n\n> **注意。** 余数为 $0$ 表示周期的最后一项，而不是第一项。周期为六时，因为 $60 = 6 \\cdot 10$，$a_{60}$ 等于 $a_{6}$，而 $a_{61}$ 才等于 $a_{1}$。",
      ],
      (rng) => {
        const a = nz(rng, 9);
        const b = nz(rng, 9);
        const n = rng.int(20, 400);
        const cycle = [a, b, b - a, -a, -b, a - b];
        const answer = cycle[(n - 1) % 6] as number;
        const s = ((n - 1) % 6) + 1;
        const q = (n - s) / 6;
        const at = (i: number) => cycle[(i - 1) % 6] as number;
        return wholeWhy(
          [
            `A sequence has $a_{1} = ${a}$, $a_{2} = ${b}$ and $a_{n} = a_{n-1} - a_{n-2}$ for $n \\ge 3$. What is $a_{${n}}$?`,
            `数列满足 $a_{1} = ${a}$，$a_{2} = ${b}$，当 $n \\ge 3$ 时 $a_{n} = a_{n-1} - a_{n-2}$。求 $a_{${n}}$。`,
          ],
          answer,
          [
            [
              -answer,
              `$${-answer}$ is the negative of $a_{${n}}$, the term three places away. The second half of the cycle is the negative of the first, so a slip of three positions flips the sign.`,
              `$${-answer}$ 是 $a_{${n}}$ 的相反数，即相隔三个位置的项。周期的后半是前半的相反数，所以位置错三个就会变号。`,
            ],
            [
              cycle[n % 6] as number,
              `This is $a_{${n + 1}}$, the term after the one asked for. Since $${n} = 6 \\cdot ${q} + ${s}$, $a_{${n}} = a_{${s}}$.`,
              `这是 $a_{${n + 1}}$，即所求项的下一项。因为 $${n} = 6 \\cdot ${q} + ${s}$，所以 $a_{${n}} = a_{${s}}$。`,
            ],
            [
              cycle[(n + 1) % 6] as number,
              `This is $a_{${n + 2}}$, two terms later. Since $${n} = 6 \\cdot ${q} + ${s}$, $a_{${n}} = a_{${s}}$.`,
              `这是 $a_{${n + 2}}$，即往后两项。因为 $${n} = 6 \\cdot ${q} + ${s}$，所以 $a_{${n}} = a_{${s}}$。`,
            ],
          ],
          [
            [
              ["Find the cycle", "找出周期"],
              ["Each term is the one before minus the one before that:", "每一项等于前一项减去再前一项："],
              [`a_{1}, \\ldots, a_{8} = ${[...cycle, a, b].join(", ")}`],
            ],
            [
              ["Use the remainder", "利用余数"],
              [
                `$a_{7}$ and $a_{8}$ repeat $a_{1}$ and $a_{2}$, so the terms repeat every 6. Since $${n} = 6 \\cdot ${q} + ${s}$, $a_{${n}} = a_{${s}} = ${answer}$.`,
                `$a_{7}$ 和 $a_{8}$ 重复了 $a_{1}$ 和 $a_{2}$，所以每 6 项循环一次。因为 $${n} = 6 \\cdot ${q} + ${s}$，所以 $a_{${n}} = a_{${s}} = ${answer}$。`,
              ],
            ],
          ],
          [
            `By the cycle, $a_{${n - 1}} = a_{${((n - 2) % 6) + 1}} = ${at(n - 1)}$ and $a_{${n - 2}} = a_{${((n - 3) % 6) + 1}} = ${at(n - 2)}$, and the rule gives $a_{${n}} = ${pn(at(n - 1))} - ${pn(at(n - 2))} = ${answer}$.`,
            `由周期，$a_{${n - 1}} = a_{${((n - 2) % 6) + 1}} = ${at(n - 1)}$，$a_{${n - 2}} = a_{${((n - 3) % 6) + 1}} = ${at(n - 2)}$，由规则得 $a_{${n}} = ${pn(at(n - 1))} - ${pn(at(n - 2))} = ${answer}$。`,
          ],
          (v) => [
            `The cycle has $a_{${n}} = a_{${s}} = ${answer}$, not $${v}$.`,
            `由周期，$a_{${n}} = a_{${s}} = ${answer}$，而不是 $${v}$。`,
          ],
        );
      },
    ),
  ],
  "computing-totals-from-stated-rates": [
    skill(
      "a-time-from-two-rates",
      ["A time from two rates", "由两个速率求时间"],
      [
        "Rates working at the same time add together. So divide the total amount by the combined rate to find how long the job takes, as long as the units of time agree.\n\n> **Watch out.** Add the rates; do not average them. Pipes of $4$ and $6$ liters per minute fill $50$ liters in $50 \\div 10 = 5$ minutes, not $50 \\div 5 = 10$.",
        "同时工作的速率可以相加。所以用总量除以合速率，就得到所需时间，前提是时间单位一致。\n\n> **注意。** 速率要相加，不要取平均。每分钟 $4$ 升和 $6$ 升的两根水管注满 $50$ 升需要 $50 \\div 10 = 5$ 分钟，而不是 $50 \\div 5 = 10$ 分钟。",
      ],
      (rng) => {
        const p = rng.int(2, 30);
        const q = rng.int(2, 30);
        const t = rng.int(3, 40);
        const tank = (p + q) * t;
        return wholeWhy(
          [
            `One pipe adds ${p} liters per minute and another adds ${q} liters per minute. How many minutes do they take together to fill a ${tank}-liter tank?`,
            `一根水管每分钟注水 ${p} 升，另一根每分钟注水 ${q} 升。两根一起注满 ${tank} 升的水箱要多少分钟？`,
          ],
          t,
          [
            [
              2 * t,
              `This divides by the average rate, $\\frac{${p} + ${q}}{2}$. Both pipes run at once, so their rates add to ${p + q} liters per minute.`,
              `这里除以的是平均速率 $\\frac{${p} + ${q}}{2}$。两根水管同时注水，速率应相加，为每分钟 ${p + q} 升。`,
            ],
            [
              t + p,
              `In ${t + p} minutes the pipes would add $${p + q} \\cdot ${t + p} = ${(p + q) * (t + p)}$ liters, more than the ${tank} the tank holds.`,
              `${t + p} 分钟内两根水管会注入 $${p + q} \\cdot ${t + p} = ${(p + q) * (t + p)}$ 升，超过了水箱的 ${tank} 升。`,
            ],
            [
              tank - p - q,
              `This subtracts the rates from the volume. The time is the volume divided by the combined rate.`,
              `这里用容量减去了速率。时间应是容量除以合速率。`,
            ],
          ],
          [
            [
              ["Add the rates", "速率相加"],
              [
                `Together the pipes add $${p} + ${q} = ${p + q}$ liters per minute.`,
                `两根水管合起来每分钟注水 $${p} + ${q} = ${p + q}$ 升。`,
              ],
            ],
            [
              ["Divide the volume by the rate", "用容量除以速率"],
              [`$${tank} \\div ${p + q} = ${t}$ minutes.`, `$${tank} \\div ${p + q} = ${t}$ 分钟。`],
            ],
          ],
          [
            `In ${t} minutes the first pipe adds $${p} \\cdot ${t} = ${p * t}$ liters and the second $${q} \\cdot ${t} = ${q * t}$, and $${p * t} + ${q * t} = ${tank}$.`,
            `${t} 分钟内第一根水管注入 $${p} \\cdot ${t} = ${p * t}$ 升，第二根注入 $${q} \\cdot ${t} = ${q * t}$ 升，$${p * t} + ${q * t} = ${tank}$。`,
          ],
          (v) => [
            `In ${v} minutes the pipes add $${p + q} \\cdot ${v} = ${(p + q) * v}$ liters, not ${tank}.`,
            `${v} 分钟内两根水管注入 $${p + q} \\cdot ${v} = ${(p + q) * v}$ 升，而不是 ${tank} 升。`,
          ],
        );
      },
    ),
  ],
  "conic-sections-as-slices-of-a-cone": [
    skill(
      "the-angle-that-gives-a-parabola",
      ["The angle that gives a parabola", "得到抛物线的角度"],
      [
        "A plane missing the vertex makes a parabola exactly when it is parallel to a side of the cone. So its angle with the axis must equal the angle between a side and the axis.\n\n> **Watch out.** Measure the plane's angle from the axis, not from the base. If the sides make $30^{\\circ}$ with the axis, a parabola comes from a plane at $30^{\\circ}$ to the axis, which is $60^{\\circ}$ to the base; a plane at $60^{\\circ}$ to the axis cuts an ellipse.",
        "不过顶点的平面恰好在与圆锥的一条母线平行时截出抛物线。所以它与轴的夹角必须等于母线与轴的夹角。\n\n> **注意。** 平面的角度要从轴量起，而不是从底面量起。若母线与轴成 $30^{\\circ}$，抛物线来自与轴成 $30^{\\circ}$ 的平面，它与底面成 $60^{\\circ}$；与轴成 $60^{\\circ}$ 的平面截出的是椭圆。",
      ],
      (rng) => {
        const a = rng.int(10, 70);
        return wholeWhy(
          [
            `In a double cone, two opposite sides meet at the vertex at a $${2 * a}^{\\circ}$ angle, and the axis bisects that angle. What angle with the axis, in degrees, must a plane missing the vertex make to cut a parabola?`,
            `双圆锥中，两条相对的母线在顶点处成 $${2 * a}^{\\circ}$ 角，轴平分这个角。不过顶点的平面与轴成多少度角时，截出的是抛物线？`,
          ],
          a,
          [
            [
              90 - a,
              `$${90 - a}^{\\circ}$ is the angle between a side and the base, the complement of the angle with the axis. The question measures from the axis.`,
              `$${90 - a}^{\\circ}$ 是母线与底面的夹角，即与轴所成角的余角。题目问的是与轴的夹角。`,
            ],
            [
              90,
              `A plane at $90^{\\circ}$ to the axis is parallel to the base and cuts a circle, not a parabola.`,
              `与轴成 $90^{\\circ}$ 的平面平行于底面，截出的是圆，而不是抛物线。`,
            ],
            [
              2 * a,
              `$${2 * a}^{\\circ}$ is the angle between the two opposite sides. The axis bisects it, so one side makes only $${a}^{\\circ}$ with the axis.`,
              `$${2 * a}^{\\circ}$ 是两条相对母线之间的夹角。轴平分这个角，所以一条母线与轴只成 $${a}^{\\circ}$。`,
            ],
          ],
          [
            [
              ["Find the angle between a side and the axis", "求母线与轴的夹角"],
              [
                `The axis bisects the $${2 * a}^{\\circ}$ angle, so each side makes $${2 * a}^{\\circ} \\div 2 = ${a}^{\\circ}$ with the axis.`,
                `轴平分 $${2 * a}^{\\circ}$ 角，所以每条母线与轴成 $${2 * a}^{\\circ} \\div 2 = ${a}^{\\circ}$。`,
              ],
            ],
            [
              ["Make the plane parallel to a side", "使平面平行于母线"],
              [
                `A parabola needs the plane parallel to a side, so the plane makes the same $${a}^{\\circ}$ with the axis.`,
                `截出抛物线要求平面平行于一条母线，所以平面与轴也成 $${a}^{\\circ}$。`,
              ],
            ],
          ],
          [
            `A plane at more than $${a}^{\\circ}$ to the axis cuts only one nappe in a closed curve, an ellipse; at less than $${a}^{\\circ}$ it cuts both nappes, a hyperbola. Only exactly $${a}^{\\circ}$ leaves the curve open on one nappe: a parabola.`,
            `与轴所成角大于 $${a}^{\\circ}$ 的平面只截一叶，得到封闭曲线椭圆；小于 $${a}^{\\circ}$ 时截两叶，得到双曲线。只有恰好 $${a}^{\\circ}$ 时，才在一叶上截出不封闭的曲线：抛物线。`,
          ],
          (v) => [
            `A plane at $${v}^{\\circ}$ to the axis makes a larger angle than the sides' $${a}^{\\circ}$, so it cuts a closed curve, an ellipse.`,
            `与轴成 $${v}^{\\circ}$ 的平面所成角大于母线的 $${a}^{\\circ}$，所以截出封闭曲线椭圆。`,
          ],
        );
      },
    ),
  ],
  "constructing-functions-representing-properties-of-2d-shapes": [
    skill(
      "area-as-a-function-of-the-perimeter",
      ["Area as a function of the perimeter", "面积作为周长的函数"],
      [
        "If the shape of a rectangle is fixed by a ratio, its perimeter determines everything. Write the width in terms of the perimeter, and then the area is a constant times the square of the perimeter.\n\n> **Watch out.** $A(P)$ takes the perimeter as its input, so first turn the perimeter back into the sides. For a rectangle twice as long as it is wide, $A(24)$ has width $24 \\div 6 = 4$ and area $8 \\cdot 4 = 32$, not $24$ or $24^{2}$.",
        "如果长方形的形状由比例确定，周长就决定了一切。把宽用周长表示，面积就是一个常数乘周长的平方。\n\n> **注意。** $A(P)$ 的输入是周长，所以要先由周长求出边长。对于长是宽 2 倍的长方形，$A(24)$ 的宽是 $24 \\div 6 = 4$，面积是 $8 \\cdot 4 = 32$，而不是 $24$ 或 $24^{2}$。",
      ],
      (rng) => {
        const r = rng.int(1, 5);
        const w = rng.int(2, 15);
        const p = 2 * (r + 1) * w;
        const area = r * w * w;
        const len = r === 1 ? "w" : `${r}w`;
        const kq = Q.of(r, 4 * (r + 1) * (r + 1)).toLatex();
        return wholeWhy(
          [
            `The length of a rectangle is ${r === 1 ? "equal to" : `${r} times`} its width. Its area is a function $A(P)$ of its perimeter $P$. What is $A(${p})$?`,
            `长方形的长${r === 1 ? "等于" : `是宽的 ${r} 倍`}${r === 1 ? "宽" : ""}。面积是周长 $P$ 的函数 $A(P)$。求 $A(${p})$。`,
          ],
          area,
          [
            [
              p * p,
              `This squares the perimeter but leaves out the constant. The area is $${kq}P^{2}$, not $P^{2}$.`,
              `这里把周长平方了，却漏掉了常数。面积是 $${kq}P^{2}$，而不是 $P^{2}$。`,
            ],
            [p, `$${p}$ is the perimeter, the input of $A$, not its output.`, `$${p}$ 是周长，即 $A$ 的输入，而不是输出。`],
            [
              w * w,
              `$${w * w}$ is the square of the width. The length is $${len} = ${r * w}$, so the area is $${r * w} \\cdot ${w}$.`,
              `$${w * w}$ 是宽的平方。长是 $${len} = ${r * w}$，所以面积是 $${r * w} \\cdot ${w}$。`,
            ],
          ],
          [
            [
              ["Write the width in terms of the perimeter", "用周长表示宽"],
              [
                `With width $w$ and length $${len}$, $P = 2(${len} + w) = ${2 * (r + 1)}w$, so $w = \\frac{P}{${2 * (r + 1)}}$.`,
                `设宽为 $w$，长为 $${len}$，则 $P = 2(${len} + w) = ${2 * (r + 1)}w$，所以 $w = \\frac{P}{${2 * (r + 1)}}$。`,
              ],
            ],
            [
              ["Evaluate", "求值"],
              [
                `For $P = ${p}$, $w = ${w}$ and the length is ${r * w}, so $A(${p}) = ${r * w} \\cdot ${w} = ${area}$.`,
                `当 $P = ${p}$ 时，$w = ${w}$，长是 ${r * w}，所以 $A(${p}) = ${r * w} \\cdot ${w} = ${area}$。`,
              ],
            ],
          ],
          [
            `A ${w} by ${r * w} rectangle has perimeter $2(${w} + ${r * w}) = ${p}$ and area ${area}; also $${kq} \\cdot ${p}^{2} = ${area}$.`,
            `${w} 乘 ${r * w} 的长方形周长是 $2(${w} + ${r * w}) = ${p}$，面积是 ${area}；并且 $${kq} \\cdot ${p}^{2} = ${area}$。`,
          ],
          (v) => [
            `The sides are ${w} and ${r * w}, so the area is ${area}, not ${v}.`,
            `两边是 ${w} 和 ${r * w}，所以面积是 ${area}，而不是 ${v}。`,
          ],
        );
      },
    ),
  ],
  "constructing-functions-representing-properties-of-rectangular-solids": [
    skill(
      "surface-area-with-a-fixed-volume",
      ["Surface area with a fixed volume", "体积固定时的表面积"],
      [
        "A fixed volume ties the height to the base, since the height is the volume divided by the base area. Substituting this into the surface area leaves a function of one variable.\n\n> **Watch out.** A closed box has two square faces, the top and the bottom, and four rectangular sides. With base side $3$ and height $5$, the surface area is $2 \\cdot 9 + 4 \\cdot 15 = 78$, not $9 + 60 = 69$, which leaves off the top.",
        "固定的体积把高与底面联系起来，因为高等于体积除以底面积。把它代入表面积，就得到一元函数。\n\n> **注意。** 有盖的盒子有上下两个正方形面和四个长方形侧面。底面边长为 $3$、高为 $5$ 时，表面积是 $2 \\cdot 9 + 4 \\cdot 15 = 78$，而不是漏掉盖子的 $9 + 60 = 69$。",
      ],
      (rng) => {
        const x = rng.int(2, 10);
        const h = rng.int(1, 12);
        const v = x * x * h;
        const s = 2 * x * x + 4 * x * h;
        return wholeWhy(
          [
            `A closed box has a square base of side $x$ and a volume of ${v}. Its surface area is a function $S(x)$. What is $S(${x})$?`,
            `有盖的盒子底面是边长为 $x$ 的正方形，体积是 ${v}。表面积是函数 $S(x)$。求 $S(${x})$。`,
          ],
          s,
          [
            [
              x * x + 4 * x * h,
              `This counts only one square face. A closed box has a top as well as a bottom, so add $${x * x}$ again.`,
              `这里只算了一个正方形面。有盖的盒子既有底也有盖，所以还要再加 $${x * x}$。`,
            ],
            [
              4 * x * h,
              `$${4 * x * h}$ is the four sides alone. The top and bottom add $2 \\cdot ${x * x} = ${2 * x * x}$.`,
              `$${4 * x * h}$ 只是四个侧面。上下两个面还要加 $2 \\cdot ${x * x} = ${2 * x * x}$。`,
            ],
            [
              2 * x * x + x * h,
              `This counts only one rectangular side, $${x} \\cdot ${h}$. A box has four of them.`,
              `这里只算了一个长方形侧面 $${x} \\cdot ${h}$。盒子有四个侧面。`,
            ],
          ],
          [
            [
              ["Find the height", "求高"],
              [
                `The height is the volume over the base area: $h = \\frac{${v}}{x^{2}}$, so at $x = ${x}$ it is $\\frac{${v}}{${x * x}} = ${h}$.`,
                `高等于体积除以底面积：$h = \\frac{${v}}{x^{2}}$，所以 $x = ${x}$ 时高是 $\\frac{${v}}{${x * x}} = ${h}$。`,
              ],
            ],
            [
              ["Add the faces", "把各面相加"],
              ["Two square faces and four rectangles:", "两个正方形面加四个长方形："],
              [`S(${x}) = 2 \\cdot ${x}^{2} + 4 \\cdot ${x} \\cdot ${h} = ${2 * x * x} + ${4 * x * h} = ${s}`],
            ],
          ],
          [
            `As a formula, $S(x) = 2x^{2} + \\frac{${4 * v}}{x}$, and $2 \\cdot ${x * x} + \\frac{${4 * v}}{${x}} = ${2 * x * x} + ${4 * x * h} = ${s}$.`,
            `写成公式是 $S(x) = 2x^{2} + \\frac{${4 * v}}{x}$，而 $2 \\cdot ${x * x} + \\frac{${4 * v}}{${x}} = ${2 * x * x} + ${4 * x * h} = ${s}$。`,
          ],
          (w) => [
            `The faces add to $${2 * x * x} + ${4 * x * h} = ${s}$, not ${w}.`,
            `各面之和是 $${2 * x * x} + ${4 * x * h} = ${s}$，而不是 ${w}。`,
          ],
        );
      },
    ),
  ],
  "constructing-functions-representing-volumes-of-cylinders-cones-and-pyramids": [
    skill(
      "height-as-a-function-of-the-radius",
      ["Height as a function of the radius", "高作为半径的函数"],
      [
        "With a fixed volume, a wider cylinder must be shorter. Solving the volume formula for the height gives a function with the square of the radius in its denominator.\n\n> **Watch out.** Divide by the square of the radius, not the radius. With volume $72\\pi$ and radius $3$, the height is $\\frac{72}{9} = 8$, not $\\frac{72}{3} = 24$.",
        "体积固定时，圆柱越宽就越矮。从体积公式解出高，得到的函数分母中有半径的平方。\n\n> **注意。** 要除以半径的平方，而不是半径。体积为 $72\\pi$、半径为 $3$ 时，高是 $\\frac{72}{9} = 8$，而不是 $\\frac{72}{3} = 24$。",
      ],
      (rng) => {
        const r = rng.int(2, 9);
        const h = rng.int(2, 15);
        const v = r * r * h;
        return wholeWhy(
          [
            `A cylinder has volume $${v}\\pi$, so its height is a function $h(r)$ of its radius. What is $h(${r})$?`,
            `圆柱的体积是 $${v}\\pi$，所以高是半径的函数 $h(r)$。求 $h(${r})$。`,
          ],
          h,
          [
            [
              r * h,
              `This divides $${v}$ by $r = ${r}$ once. The volume is $\\pi r^{2}h$, so divide by $r^{2} = ${r * r}$.`,
              `这里只把 $${v}$ 除以了一次 $r = ${r}$。体积是 $\\pi r^{2}h$，所以要除以 $r^{2} = ${r * r}$。`,
            ],
            [
              v,
              `$${v}$ is the volume divided by $\\pi$, not the height. It still has to be divided by $r^{2}$.`,
              `$${v}$ 是体积除以 $\\pi$ 的结果，而不是高，还要再除以 $r^{2}$。`,
            ],
            [
              h + r,
              `A height of ${h + r} would give a volume of $${r * r}(${h + r})\\pi = ${r * r * (h + r)}\\pi$, not $${v}\\pi$.`,
              `高为 ${h + r} 时体积是 $${r * r}(${h + r})\\pi = ${r * r * (h + r)}\\pi$，而不是 $${v}\\pi$。`,
            ],
          ],
          [
            [
              ["Solve the volume formula for the height", "从体积公式解出高"],
              [
                `$\\pi r^{2}h = ${v}\\pi$ gives $h(r) = \\frac{${v}}{r^{2}}$.`,
                `由 $\\pi r^{2}h = ${v}\\pi$ 得 $h(r) = \\frac{${v}}{r^{2}}$。`,
              ],
            ],
            [
              ["Evaluate", "求值"],
              [
                `$h(${r}) = \\frac{${v}}{${r}^{2}} = \\frac{${v}}{${r * r}} = ${h}$.`,
                `$h(${r}) = \\frac{${v}}{${r}^{2}} = \\frac{${v}}{${r * r}} = ${h}$。`,
              ],
            ],
          ],
          [
            `$\\pi \\cdot ${r}^{2} \\cdot ${h} = ${v}\\pi$, the given volume.`,
            `$\\pi \\cdot ${r}^{2} \\cdot ${h} = ${v}\\pi$，正是已知的体积。`,
          ],
          (w) => [
            `A height of ${w} gives a volume of $${r * r * w}\\pi$, not $${v}\\pi$.`,
            `高为 ${w} 时体积是 $${r * r * w}\\pi$，而不是 $${v}\\pi$。`,
          ],
        );
      },
    ),
  ],
  "constructing-probability-models-from-context": [
    skill(
      "an-expected-count-from-a-model",
      ["An expected count from a model", "由模型求期望次数"],
      [
        "Outcomes in a stated proportion have probabilities equal to their shares of the total. So multiply the probability of an outcome by the number of trials to find how often to expect it.\n\n> **Watch out.** The colors are not equally likely unless the ratio says so. With the ratio $1 : 3 : 4$ and $40$ spins, blue is expected $40 \\cdot \\frac{3}{8} = 15$ times, not about $40 \\div 3$.",
        "按给定比例发生的结果，概率等于它们在总量中所占的份额。所以用某个结果的概率乘试验次数，就得到预期发生的次数。\n\n> **注意。** 除非比例相同，各颜色的可能性并不相等。比例为 $1 : 3 : 4$、转 $40$ 次时，预计蓝色出现 $40 \\cdot \\frac{3}{8} = 15$ 次，而不是约 $40 \\div 3$ 次。",
      ],
      (rng) => {
        const [a, b, c] = rng.sample([1, 2, 3, 4, 5, 6, 7], 3) as [number, number, number];
        const n = (a + b + c) * rng.int(2, 30);
        const s = a + b + c;
        const blue = (n * b) / s;
        return wholeWhy(
          [
            `A spinner lands on red, blue and green in the ratio $${a} : ${b} : ${c}$. In ${n} spins, how many times would you expect it to land on blue?`,
            `转盘落在红、蓝、绿的比例是 $${a} : ${b} : ${c}$。转 ${n} 次，预计落在蓝色多少次？`,
          ],
          blue,
          [
            [
              (n * a) / s,
              `$${(n * a) / s}$ is the expected count for red, which has share ${a}. Blue's share is ${b}.`,
              `$${(n * a) / s}$ 是红色（占 ${a} 份）的预期次数。蓝色占 ${b} 份。`,
            ],
            [
              (n * c) / s,
              `$${(n * c) / s}$ is the expected count for green, which has share ${c}. Blue's share is ${b}.`,
              `$${(n * c) / s}$ 是绿色（占 ${c} 份）的预期次数。蓝色占 ${b} 份。`,
            ],
            [
              Math.floor(n / 3),
              `This treats the three colors as equally likely. The ratio gives blue a probability of $\\frac{${b}}{${s}}$, not $\\frac{1}{3}$.`,
              `这里把三种颜色当成了等可能。按比例，蓝色的概率是 $\\frac{${b}}{${s}}$，而不是 $\\frac{1}{3}$。`,
            ],
          ],
          [
            [
              ["Find the probability of blue", "求蓝色的概率"],
              [
                `The ratio has $${a} + ${b} + ${c} = ${s}$ parts, and blue has ${b} of them, so $P(\\text{blue}) = \\frac{${b}}{${s}}$.`,
                `比例共 $${a} + ${b} + ${c} = ${s}$ 份，蓝色占 ${b} 份，所以 $P(\\text{蓝}) = \\frac{${b}}{${s}}$。`,
              ],
            ],
            [
              ["Multiply by the number of spins", "乘以次数"],
              [`$${n} \\cdot \\frac{${b}}{${s}} = ${blue}$.`, `$${n} \\cdot \\frac{${b}}{${s}} = ${blue}$。`],
            ],
          ],
          [
            `The expected counts for red, blue and green, $${(n * a) / s}$, $${blue}$ and $${(n * c) / s}$, add to the ${n} spins.`,
            `红、蓝、绿的预期次数 $${(n * a) / s}$、$${blue}$、$${(n * c) / s}$ 之和正是 ${n} 次。`,
          ],
          (v) => [
            `Blue is expected $${n} \\cdot \\frac{${b}}{${s}} = ${blue}$ times, not ${v}.`,
            `蓝色预计出现 $${n} \\cdot \\frac{${b}}{${s}} = ${blue}$ 次，而不是 ${v} 次。`,
          ],
        );
      },
    ),
  ],
  "converting-between-mixed-units-containing-squares": [
    skill(
      "a-room-priced-by-the-square-yard",
      ["A room priced by the square yard", "按平方码计价的房间"],
      [
        "Since a yard is 3 feet, a square yard is 9 square feet. So divide an area in square feet by 9, not 3, before multiplying by a price per square yard.\n\n> **Watch out.** A floor $9$ feet by $12$ feet is $3$ yards by $4$ yards, or $12$ square yards; dividing its $108$ square feet by $3$ would give $36$, three times too many.",
        "因为 1 码等于 3 英尺，所以 1 平方码等于 9 平方英尺。所以要把平方英尺数除以 9，而不是 3，再乘每平方码的价格。\n\n> **注意。** $9$ 英尺乘 $12$ 英尺的地板是 $3$ 码乘 $4$ 码，即 $12$ 平方码；把它的 $108$ 平方英尺除以 $3$ 会得到 $36$，多了两倍。",
      ],
      (rng) => {
        const l = 3 * rng.int(2, 10);
        const w = 3 * rng.int(2, 8);
        const p = rng.int(2, 30);
        const yards = (l * w) / 9;
        return wholeWhy(
          [
            `Carpet costs ${p} dollars per square yard. How many dollars does it cost to cover a floor ${l} feet by ${w} feet?`,
            `地毯每平方码 ${p} 美元。铺满长 ${l} 英尺、宽 ${w} 英尺的地板要多少美元？`,
          ],
          p * yards,
          [
            [
              (p * l * w) / 3,
              `This divides the square feet by $3$. A square yard is $3 \\cdot 3 = 9$ square feet.`,
              `这里把平方英尺数除以了 $3$。1 平方码是 $3 \\cdot 3 = 9$ 平方英尺。`,
            ],
            [
              p * l * w,
              `This prices each square foot at ${p} dollars. The price is per square yard, which is 9 square feet.`,
              `这里按每平方英尺 ${p} 美元计价了。价格是按平方码计的，1 平方码是 9 平方英尺。`,
            ],
            [p * (l + w), `This adds the two sides instead of multiplying them to get the area.`, `这里把两边相加了，而不是相乘求面积。`],
          ],
          [
            [
              ["Convert the sides to yards", "把边长换成码"],
              [
                `$${l} \\div 3 = ${l / 3}$ yards and $${w} \\div 3 = ${w / 3}$ yards, so the floor is $${l / 3} \\cdot ${w / 3} = ${yards}$ square yards.`,
                `$${l} \\div 3 = ${l / 3}$ 码，$${w} \\div 3 = ${w / 3}$ 码，所以地板是 $${l / 3} \\cdot ${w / 3} = ${yards}$ 平方码。`,
              ],
            ],
            [
              ["Multiply by the price", "乘以单价"],
              [`$${yards} \\cdot ${p} = ${p * yards}$ dollars.`, `$${yards} \\cdot ${p} = ${p * yards}$ 美元。`],
            ],
          ],
          [
            `In square feet the floor is $${l} \\cdot ${w} = ${l * w}$, and $${l * w} \\div 9 = ${yards}$ square yards, the same.`,
            `以平方英尺计，地板是 $${l} \\cdot ${w} = ${l * w}$，而 $${l * w} \\div 9 = ${yards}$ 平方码，结果相同。`,
          ],
          (v) => [
            `The floor is ${yards} square yards at ${p} dollars each, which is ${p * yards} dollars, not ${v}.`,
            `地板是 ${yards} 平方码，每平方码 ${p} 美元，共 ${p * yards} 美元，而不是 ${v}。`,
          ],
        );
      },
    ),
  ],
  "counting-favorable-outcomes-in-a-constructed-sample-space": [
    skill(
      "pairs-drawn-without-replacement",
      ["Pairs drawn without replacement", "不放回地抽两张"],
      [
        "Drawing two different cards at once gives unordered pairs, so no card pairs with itself and each pair counts once. List the pairs that meet the condition by the smaller card, or use a grid.\n\n> **Watch out.** The two cards are different, so a number cannot pair with itself. From cards $1$ to $8$, the pairs with sum $8$ are $1 + 7$, $2 + 6$ and $3 + 5$; $4 + 4$ is not allowed, so there are $3$, not $4$.",
        "同时抽两张不同的牌得到无序对，所以牌不与自身配对，每对只算一次。可以按较小的牌列出满足条件的对，或者用表格。\n\n> **注意。** 两张牌不同，所以一个数不能与自身配对。从 $1$ 到 $8$ 的牌中，和为 $8$ 的牌对是 $1 + 7$、$2 + 6$、$3 + 5$；$4 + 4$ 不允许，所以有 $3$ 对，而不是 $4$ 对。",
      ],
      (rng) => {
        const n = rng.int(6, 12);
        const k = rng.int(5, n + 4);
        let count = 0;
        for (let i = 1; i <= n; i++) for (let j = i + 1; j <= n; j++) if (i + j === k) count++;
        const total = (n * (n - 1)) / 2;
        const from = Math.max(1, k - n);
        const pairs = Array.from({ length: count }, (_, i) => `${from + i} + ${k - from - i}`);
        const double = k % 2 === 0 && k / 2 <= n;
        return wholeWhy(
          [
            `Two different cards are drawn together from cards numbered 1 to ${n}. How many of the possible pairs have a sum of ${k}?`,
            `从编号 1 到 ${n} 的牌中同时抽两张。可能的牌对中有多少对的和是 ${k}？`,
          ],
          count,
          [
            [
              k - 1,
              `This counts every way to write ${k} as $i + j$ with $i$ from 1 to ${k - 1}: it counts each pair twice, in both orders${double ? `, includes $${k / 2} + ${k / 2}$` : ""}${k - 1 > n ? `, and uses numbers above ${n}` : ""}.`,
              `这里数的是把 ${k} 写成 $i + j$（$i$ 从 1 到 ${k - 1}）的所有方式：每对按两种顺序算了两次${double ? `，还包括了 $${k / 2} + ${k / 2}$` : ""}${k - 1 > n ? `，并用了大于 ${n} 的数` : ""}。`,
            ],
            [
              total,
              `$${total}$ is the number of all possible pairs, $\\frac{${n} \\cdot ${n - 1}}{2}$, not just those with sum ${k}.`,
              `$${total}$ 是所有可能的牌对数 $\\frac{${n} \\cdot ${n - 1}}{2}$，而不只是和为 ${k} 的。`,
            ],
            double
              ? [
                  count + 1,
                  `This counts $${k / 2} + ${k / 2}$, but the two cards are different, so ${k / 2} cannot pair with itself.`,
                  `这里算上了 $${k / 2} + ${k / 2}$，但两张牌不同，${k / 2} 不能与自身配对。`,
                ]
              : [
                  count + 1,
                  `Listing by the smaller card gives exactly ${count}: ${pairs.map((p) => `$${p}$`).join(", ")}.`,
                  `按较小的牌列举恰好有 ${count} 对：${pairs.map((p) => `$${p}$`).join("、")}。`,
                ],
          ],
          [
            [
              ["List by the smaller card", "按较小的牌列举"],
              [
                `The smaller card is less than half of ${k}, and the larger is at most ${n}:`,
                `较小的牌小于 ${k} 的一半，较大的牌不超过 ${n}：`,
              ],
              [pairs.join(", \\quad ")],
            ],
            [
              ["Count", "计数"],
              [`That is ${count} ${count === 1 ? "pair" : "pairs"}.`, `共 ${count} 对。`],
            ],
          ],
          [
            `The smaller card $i$ must satisfy $i < ${k} - i \\le ${n}$, so $${from} \\le i \\le ${from + count - 1}$, which gives ${count} ${count === 1 ? "value" : "values"}.`,
            `较小的牌 $i$ 必须满足 $i < ${k} - i \\le ${n}$，所以 $${from} \\le i \\le ${from + count - 1}$，共 ${count} 个值。`,
          ],
          (v) => [`Listing by the smaller card gives exactly ${count}, not ${v}.`, `按较小的牌列举恰好有 ${count} 对，而不是 ${v} 对。`],
        );
      },
    ),
  ],
  "counting-integers-within-bounds": [
    skill(
      "multiples-in-a-range",
      ["Multiples in a range", "范围内的倍数"],
      [
        "The multiples of $k$ up to $b$ number the whole part of $b$ divided by $k$. To count those in a range, subtract the count below the lower bound from the count up to the upper bound.\n\n> **Watch out.** Subtract the multiples below the lower bound, not up to it, or a multiple at the bound is lost. From $10$ to $30$ there are $6 - 1 = 5$ multiples of $5$ ($10, 15, 20, 25, 30$), not $6 - 2 = 4$.",
        "不超过 $b$ 的 $k$ 的倍数，个数是 $b$ 除以 $k$ 的整数部分。要数某范围内的倍数，就用到上界的个数减去下界以下的个数。\n\n> **注意。** 要减去小于下界的倍数个数，而不是不超过下界的个数，否则会漏掉恰好在下界上的倍数。从 $10$ 到 $30$，$5$ 的倍数有 $6 - 1 = 5$ 个（$10, 15, 20, 25, 30$），而不是 $6 - 2 = 4$ 个。",
      ],
      (rng) => {
        const k = rng.int(3, 13);
        const a = rng.int(10, 90);
        const b = a + rng.int(30, 200);
        const count = Math.floor(b / k) - Math.floor((a - 1) / k);
        const upTo = Math.floor(b / k);
        const below = Math.floor((a - 1) / k);
        const first = k * (below + 1);
        const last = k * upTo;
        const span = (v: number) =>
          [
            `The multiples run from ${first} to ${last}, which is $\\frac{${last} - ${first}}{${k}} + 1 = ${count}$ numbers, not ${v}.`,
            `这些倍数从 ${first} 到 ${last}，共 $\\frac{${last} - ${first}}{${k}} + 1 = ${count}$ 个，而不是 ${v} 个。`,
          ] as const;
        const lengthOnly = Math.floor((b - a) / k);
        return wholeWhy(
          [
            `How many multiples of ${k} are there from ${a} to ${b}, including those numbers?`,
            `从 ${a} 到 ${b}（含这两个数），${k} 的倍数有多少个？`,
          ],
          count,
          [
            [
              upTo,
              `$${upTo}$ counts all the multiples up to ${b}, including the ${below} below ${a}. Subtract those.`,
              `$${upTo}$ 是不超过 ${b} 的全部倍数，包括小于 ${a} 的 ${below} 个，要把它们减去。`,
            ],
            lengthOnly === count
              ? [count + 1, ...span(count + 1)]
              : [
                  lengthOnly,
                  `This divides the length of the range, $${b} - ${a} = ${b - a}$, by ${k}. That can miss a multiple at the ends; count from the first multiple, ${first}, to the last, ${last}.`,
                  `这里用范围的长度 $${b} - ${a} = ${b - a}$ 除以 ${k}，可能漏掉两端的倍数；应从第一个倍数 ${first} 数到最后一个 ${last}。`,
                ],
            [count + 2, ...span(count + 2)],
          ],
          [
            [
              ["Count the multiples up to the top", "数出不超过上界的倍数"],
              [
                `Up to ${b} there are $\\left\\lfloor \\frac{${b}}{${k}} \\right\\rfloor = ${upTo}$ multiples of ${k}.`,
                `不超过 ${b} 的 ${k} 的倍数有 $\\left\\lfloor \\frac{${b}}{${k}} \\right\\rfloor = ${upTo}$ 个。`,
              ],
            ],
            [
              ["Take away those below the bottom", "减去小于下界的"],
              [
                `Below ${a}, that is up to ${a - 1}, there are $\\left\\lfloor \\frac{${a - 1}}{${k}} \\right\\rfloor = ${below}$, so $${upTo} - ${below} = ${count}$ remain.`,
                `小于 ${a}，即不超过 ${a - 1} 的有 $\\left\\lfloor \\frac{${a - 1}}{${k}} \\right\\rfloor = ${below}$ 个，所以剩下 $${upTo} - ${below} = ${count}$ 个。`,
              ],
            ],
          ],
          [
            `The first multiple in the range is $${k} \\cdot ${below + 1} = ${first}$ and the last is $${k} \\cdot ${upTo} = ${last}$, so there are $${upTo} - ${below + 1} + 1 = ${count}$.`,
            `范围内第一个倍数是 $${k} \\cdot ${below + 1} = ${first}$，最后一个是 $${k} \\cdot ${upTo} = ${last}$，所以共有 $${upTo} - ${below + 1} + 1 = ${count}$ 个。`,
          ],
          (v) => span(v),
        );
      },
    ),
  ],
  "counting-members-from-venn-data": [
    skill(
      "three-overlapping-groups",
      ["Three overlapping groups", "三个重叠的组"],
      [
        "Adding three groups counts each pairwise overlap twice and the triple overlap three times. So subtract the pairwise overlaps and add back the triple overlap to count each member once.\n\n> **Watch out.** Do not stop after subtracting the pairs. A student in all three groups is added $3$ times with the groups and taken away $3$ times with the pairs, so without adding the triple overlap back, that student is not counted at all.",
        "把三个组相加时，两两的重叠算了两次，三者的重叠算了三次。所以减去两两的重叠，再加回三者的重叠，每个成员就只算一次。\n\n> **注意。** 减去两两重叠后不能就此停下。三组都参加的学生在各组相加时算了 $3$ 次，减两两重叠时又减了 $3$ 次，如果不把三者重叠加回来，这名学生就一次也没算。",
      ],
      (rng) => {
        const all = rng.int(1, 6);
        const ab = all + rng.int(1, 6);
        const bc = all + rng.int(1, 6);
        const ac = all + rng.int(1, 6);
        const a = ab + ac - all + rng.int(1, 15);
        const b = ab + bc - all + rng.int(1, 15);
        const c = ac + bc - all + rng.int(1, 15);
        const total = a + b + c - ab - bc - ac + all;
        const regions = [a - ab - ac + all, b - ab - bc + all, c - ac - bc + all, ab - all, bc - all, ac - all, all];
        return wholeWhy(
          [
            `Among some students, ${a} play soccer, ${b} play tennis and ${c} swim. ${ab} do soccer and tennis, ${bc} do tennis and swimming, ${ac} do soccer and swimming, and ${all} do all three. How many do at least one?`,
            `一些学生中，${a} 人踢足球，${b} 人打网球，${c} 人游泳。足球和网球都做的有 ${ab} 人，网球和游泳都做的有 ${bc} 人，足球和游泳都做的有 ${ac} 人，三项都做的有 ${all} 人。至少做一项的有多少人？`,
          ],
          total,
          [
            [
              a + b + c,
              `This adds the three groups without removing the overlaps, so students in two or three groups are counted more than once.`,
              `这里把三组直接相加，没有去掉重叠，参加两项或三项的学生被重复计算了。`,
            ],
            [
              a + b + c - ab - bc - ac,
              `This subtracts the pairs but does not add back the ${all} who do all three; after subtracting, they are not counted at all.`,
              `这里减去了两两重叠，却没有加回三项都做的 ${all} 人；减完之后他们一次也没被算上。`,
            ],
            [total + all, `This adds the triple overlap back twice. It is needed only once.`, `这里把三者重叠加回了两次，只需要加一次。`],
          ],
          [
            [
              ["Add the groups", "各组相加"],
              [
                `$${a} + ${b} + ${c} = ${a + b + c}$ counts students in two groups twice and in three groups three times.`,
                `$${a} + ${b} + ${c} = ${a + b + c}$，参加两项的算了两次，参加三项的算了三次。`,
              ],
            ],
            [
              ["Subtract the pairs", "减去两两重叠"],
              [
                `$${a + b + c} - (${ab} + ${bc} + ${ac}) = ${a + b + c - ab - bc - ac}$. Now the students in all three are counted $3 - 3 = 0$ times.`,
                `$${a + b + c} - (${ab} + ${bc} + ${ac}) = ${a + b + c - ab - bc - ac}$。这时三项都做的学生被算了 $3 - 3 = 0$ 次。`,
              ],
            ],
            [
              ["Add back the triple overlap", "加回三者重叠"],
              [`$${a + b + c - ab - bc - ac} + ${all} = ${total}$.`, `$${a + b + c - ab - bc - ac} + ${all} = ${total}$。`],
            ],
          ],
          [
            `Count the seven regions of the diagram: only soccer ${regions[0]}, only tennis ${regions[1]}, only swimming ${regions[2]}, exactly two ${regions[3]}, ${regions[4]} and ${regions[5]}, all three ${regions[6]}; they add to ${total}.`,
            `数韦恩图的七个区域：只踢足球 ${regions[0]}，只打网球 ${regions[1]}，只游泳 ${regions[2]}，恰好两项 ${regions[3]}、${regions[4]}、${regions[5]}，三项都做 ${regions[6]}；合计 ${total}。`,
          ],
          (v) => [`Counting each student once gives ${total}, not ${v}.`, `每名学生只算一次，结果是 ${total}，而不是 ${v}。`],
        );
      },
    ),
  ],
  "deciding-which-function-eventually-exceeds-the-others": [
    skill(
      "where-a-steeper-line-overtakes",
      ["Where a steeper line overtakes", "较陡的直线何时超过"],
      [
        "A line with the greater slope eventually passes any other line, however far behind it starts. The first whole input where it leads comes from dividing the head start by the difference in slopes.\n\n> **Watch out.** Where the head start divides evenly, the lines are only equal, not yet passed. For $f(x) = 3x$ and $g(x) = x + 10$, $f(5) = g(5) = 15$, so the first whole number with $f(x) > g(x)$ is $6$, not $5$.",
        "斜率较大的直线最终会超过另一条直线，不管起初落后多少。把领先量除以斜率之差，就能找到它开始领先的第一个整数输入。\n\n> **注意。** 领先量恰好整除时，两条直线只是相等，还没有超过。对于 $f(x) = 3x$ 和 $g(x) = x + 10$，$f(5) = g(5) = 15$，所以使 $f(x) > g(x)$ 的第一个整数是 $6$，而不是 $5$。",
      ],
      (rng) => {
        const c = rng.int(1, 9);
        const a = c + rng.int(1, 9);
        const b = rng.int(0, 20);
        const d = b + rng.int(10, 200);
        const answer = Math.floor((d - b) / (a - c)) + 1;
        const f = (x: number) => a * x + b;
        const g = (x: number) => c * x + d;
        const cut = Q.of(d - b, a - c).toLatex();
        return wholeWhy(
          [
            `Let $f(x) = ${a}x${signed(b)}$ and $g(x) = ${c}x${signed(d)}$. What is the smallest whole number $x$ with $f(x) > g(x)$?`,
            `设 $f(x) = ${a}x${signed(b)}$，$g(x) = ${c}x${signed(d)}$。使 $f(x) > g(x)$ 的最小整数 $x$ 是多少？`,
          ],
          answer,
          [
            [
              answer + 1,
              `$f$ already leads one step earlier: $f(${answer}) = ${f(answer)}$ is greater than $g(${answer}) = ${g(answer)}$.`,
              `$f$ 早一步就已领先：$f(${answer}) = ${f(answer)}$ 大于 $g(${answer}) = ${g(answer)}$。`,
            ],
            [
              answer - 1,
              `At $x = ${answer - 1}$, $f(${answer - 1}) = ${f(answer - 1)}$ is not greater than $g(${answer - 1}) = ${g(answer - 1)}$, so $f$ has not passed $g$ yet.`,
              `当 $x = ${answer - 1}$ 时，$f(${answer - 1}) = ${f(answer - 1)}$ 不大于 $g(${answer - 1}) = ${g(answer - 1)}$，所以 $f$ 还没有超过 $g$。`,
            ],
            [
              d - b,
              `$${d - b}$ is the head start of $g$, not an input. Divide it by the difference in slopes, ${a - c}.`,
              `$${d - b}$ 是 $g$ 的领先量，而不是输入，要把它除以斜率之差 ${a - c}。`,
            ],
          ],
          [
            [
              ["Solve the inequality", "解不等式"],
              ["", ""],
              [`${a}x${signed(b)} > ${c}x${signed(d)}`, `${a - c}x > ${d - b}`, `x > ${cut}`],
            ],
            [
              ["Take the next whole number", "取下一个整数"],
              [`The smallest whole number greater than $${cut}$ is $${answer}$.`, `大于 $${cut}$ 的最小整数是 $${answer}$。`],
            ],
          ],
          [
            `$f(${answer - 1}) = ${f(answer - 1)} \\le g(${answer - 1}) = ${g(answer - 1)}$, while $f(${answer}) = ${f(answer)} > g(${answer}) = ${g(answer)}$.`,
            `$f(${answer - 1}) = ${f(answer - 1)} \\le g(${answer - 1}) = ${g(answer - 1)}$，而 $f(${answer}) = ${f(answer)} > g(${answer}) = ${g(answer)}$。`,
          ],
          (v) => [
            `$f$ first passes $g$ at $x = ${answer}$, where $${f(answer)} > ${g(answer)}$, so ${v} is not the smallest.`,
            `$f$ 在 $x = ${answer}$ 处首次超过 $g$（$${f(answer)} > ${g(answer)}$），所以 ${v} 不是最小的。`,
          ],
        );
      },
    ),
  ],
  "deducing-parity-from-an-integer-valued-expression": [
    skill(
      "an-odd-product-forces-both-odd",
      ["An odd product forces both odd", "积为奇数时两数都是奇数"],
      [
        "A product of integers is odd only when every factor is odd. So if $mn$ is odd, both are odd, and then an odd multiple of $m$ plus an odd multiple of $n$ must be even.\n\n> **Watch out.** An even coefficient makes its term even, so the sum keeps the parity of the other term. With $m = n = 1$, $3m + 5n = 8$ is even, but $3m + 4n = 7$ is odd.",
        "整数的积只有在每个因数都是奇数时才是奇数。所以 $mn$ 为奇数时两数都是奇数，这时 $m$ 的奇数倍加 $n$ 的奇数倍一定是偶数。\n\n> **注意。** 系数为偶数时那一项是偶数，和的奇偶性就与另一项相同。取 $m = n = 1$，$3m + 5n = 8$ 是偶数，而 $3m + 4n = 7$ 是奇数。",
      ],
      (rng) => {
        const [a, b] = rng.sample([1, 3, 5, 7, 9, 11, 13, 15], 2) as [number, number];
        const [e, f] = rng.sample([2, 4, 6, 8, 10, 12], 2) as [number, number];
        const co = (n: number) => (n === 1 ? "" : `${n}`);
        return reasoned(
          chooseFilled(
            rng,
            [
              `$m$ and $n$ are integers, and $mn$ is odd. Which of the following must be even?`,
              `$m$ 和 $n$ 是整数，$mn$ 是奇数。下面哪个一定是偶数？`,
            ],
            `${co(a)}m + ${co(b)}n`,
            [`${co(a)}m + ${e}n`, `${co(b)}mn`, `mn + ${f}`],
            [
              `**Step 1: Find the parity of $m$ and $n$.** If either were even, $mn$ would be even. So both $m$ and $n$ are odd.\n\n**Step 2: Check the sum.** $${co(a)}m$ and $${co(b)}n$ are odd numbers times odd numbers, so both are odd, and odd plus odd is even. So $${co(a)}m + ${co(b)}n$ must be even.\n\n**Check.** Try $m = 1$ and $n = 3$, so that $mn = 3$ is odd: $${co(a)}m + ${co(b)}n = ${a + 3 * b}$ is even, while $${co(a)}m + ${e}n = ${a + 3 * e}$, $${co(b)}mn = ${3 * b}$ and $mn + ${f} = ${3 + f}$ are odd.`,
              `**第一步：判断 $m$ 和 $n$ 的奇偶性。** 只要有一个是偶数，$mn$ 就是偶数。所以 $m$ 和 $n$ 都是奇数。\n\n**第二步：看这个和。** $${co(a)}m$ 和 $${co(b)}n$ 都是奇数乘奇数，都是奇数，奇数加奇数是偶数。所以 $${co(a)}m + ${co(b)}n$ 一定是偶数。\n\n**检验。** 取 $m = 1$、$n = 3$，此时 $mn = 3$ 是奇数：$${co(a)}m + ${co(b)}n = ${a + 3 * b}$ 是偶数，而 $${co(a)}m + ${e}n = ${a + 3 * e}$、$${co(b)}mn = ${3 * b}$、$mn + ${f} = ${3 + f}$ 都是奇数。`,
            ],
          ),
          [
            [
              `$${co(a)}m + ${e}n$`,
              `$${e}n$ is even and $${co(a)}m$ is odd, so the sum is odd, never even.`,
              `$${e}n$ 是偶数，$${co(a)}m$ 是奇数，所以和是奇数，不可能是偶数。`,
            ],
            [
              `$${co(b)}mn$`,
              `$mn$ is odd and ${b} is odd, so $${co(b)}mn$ is odd.`,
              `$mn$ 是奇数，${b} 也是奇数，所以 $${co(b)}mn$ 是奇数。`,
            ],
            [`$mn + ${f}$`, `$mn$ is odd and ${f} is even, so $mn + ${f}$ is odd.`, `$mn$ 是奇数，${f} 是偶数，所以 $mn + ${f}$ 是奇数。`],
          ],
        );
      },
    ),
  ],
  density: [
    skill(
      "the-mass-of-a-block-in-kilograms",
      ["The mass of a block in kilograms", "以千克表示木块质量"],
      [
        "Find the volume in cubic centimeters first, and multiply by the density to get grams. Then divide by 1000, because the question asks for kilograms rather than grams.\n\n> **Watch out.** A kilogram is 1000 grams, not 100. A block of 2500 grams has a mass of $2.5$ kilograms, not $25$.",
        "先求以立方厘米计的体积，再乘密度得到克数。然后除以 1000，因为题目问的是千克而不是克。\n\n> **注意。** 1 千克是 1000 克，不是 100 克。一块 2500 克的木块是 $2.5$ 千克，而不是 $25$ 千克。",
      ],
      (rng) => {
        const [l, w, h] = [rng.int(2, 20), rng.int(2, 15), rng.int(2, 10)];
        const d = rng.int(2, 11);
        const g = l * w * h * d;
        const v = l * w * h;
        return rationalWhy(
          [
            `A block measures ${l} cm by ${w} cm by ${h} cm and has a density of ${d} grams per cubic centimeter. What is its mass in kilograms?`,
            `木块长 ${l} 厘米、宽 ${w} 厘米、高 ${h} 厘米，密度是每立方厘米 ${d} 克。它的质量是多少千克？`,
          ],
          Q.of(g, 1000),
          [
            [
              Q.of(g, 100),
              `This divides by 100. A kilogram is 1000 grams, so divide ${g} by 1000.`,
              `这里除以了 100。1 千克是 1000 克，所以要把 ${g} 除以 1000。`,
            ],
            [
              Q.of(v, 1000),
              `This converts the volume, ${v} cubic centimeters, and leaves out the density. Multiply by ${d} first to get grams.`,
              `这里换算的是体积 ${v} 立方厘米，漏乘了密度。要先乘 ${d} 得到克数。`,
            ],
            [
              Q.of(g, 10000),
              `This divides by 10000. A kilogram is 1000 grams, so divide ${g} by 1000.`,
              `这里除以了 10000。1 千克是 1000 克，所以要把 ${g} 除以 1000。`,
            ],
          ],
          [
            [
              ["Find the volume", "求体积"],
              [`$${l} \\times ${w} \\times ${h} = ${v}$ cubic centimeters.`, `$${l} \\times ${w} \\times ${h} = ${v}$ 立方厘米。`],
            ],
            [
              ["Find the mass in grams", "求以克计的质量"],
              [`$${v} \\times ${d} = ${g}$ grams.`, `$${v} \\times ${d} = ${g}$ 克。`],
            ],
            [
              ["Convert to kilograms", "换算成千克"],
              [`$${g} \\div 1000 = ${g / 1000}$ kilograms.`, `$${g} \\div 1000 = ${g / 1000}$ 千克。`],
            ],
          ],
          [
            `Going back, $${g / 1000}$ kilograms is ${g} grams, and ${g} grams divided by ${d} grams per cubic centimeter is ${v} cubic centimeters, the volume of the block.`,
            `倒推回去，$${g / 1000}$ 千克是 ${g} 克，${g} 克除以每立方厘米 ${d} 克得 ${v} 立方厘米，正是木块的体积。`,
          ],
          true,
        );
      },
    ),
  ],
  "determining-unknown-observations-given-statistical-metrics": [
    skill(
      "a-missing-value-from-the-median",
      ["A missing value from the median", "由中位数求缺失值"],
      [
        "With an even number of values, the median is the average of the two middle ones. So twice the median minus the known middle value gives the unknown one, as long as the order is kept.\n\n> **Watch out.** The median is not the mean. For $2, 4, x, 9$ with median $5$, $x = 2 \\cdot 5 - 4 = 6$; using the mean instead would give $x = 4 \\cdot 5 - 2 - 4 - 9 = 5$.",
        "数据个数为偶数时，中位数是中间两个值的平均数。所以中位数的两倍减去已知的中间值，就得到未知值，前提是次序保持不变。\n\n> **注意。** 中位数不是平均数。对于 $2, 4, x, 9$，中位数为 $5$ 时 $x = 2 \\cdot 5 - 4 = 6$；若误当成平均数，会得到 $x = 4 \\cdot 5 - 2 - 4 - 9 = 5$。",
      ],
      (rng) => {
        const a = rng.int(1, 15);
        const b = a + rng.int(1, 8);
        const x = b + 2 * rng.int(1, 8);
        const c = x + rng.int(1, 10);
        const m = (b + x) / 2;
        return wholeWhy(
          [
            `The values $${a}, ${b}, x, ${c}$ are in increasing order, and their median is ${m}. What is $x$?`,
            `$${a}, ${b}, x, ${c}$ 按从小到大排列，中位数是 ${m}。$x$ 是多少？`,
          ],
          x,
          [
            [
              m,
              `This takes $x$ to be the median itself. With four values, the median ${m} is halfway between ${b} and $x$.`,
              `这里把 $x$ 当成了中位数本身。四个数时，中位数 ${m} 在 ${b} 和 $x$ 的正中间。`,
            ],
            [
              2 * m,
              `This doubles the median but forgets to subtract the other middle value, ${b}.`,
              `这里把中位数乘了 2，却忘了减去另一个中间值 ${b}。`,
            ],
            [
              4 * m - a - b - c,
              `This treats ${m} as the mean of the four values. The median uses only the two middle values.`,
              `这里把 ${m} 当成了四个数的平均数。中位数只用中间两个值。`,
            ],
          ],
          [
            [
              ["Name the middle values", "找出中间两个值"],
              [`The four values are in order, so the middle two are ${b} and $x$.`, `四个数已按次序排列，中间两个是 ${b} 和 $x$。`],
            ],
            [
              ["Solve for x", "解出 x"],
              ["", ""],
              [`\\frac{${b} + x}{2} = ${m}`, `${b} + x = ${2 * m}`, `x = ${x}`],
            ],
          ],
          [
            `The order $${a}, ${b}, ${x}, ${c}$ still holds, and the median is $\\frac{${b} + ${x}}{2} = ${m}$.`,
            `次序 $${a}, ${b}, ${x}, ${c}$ 依然成立，中位数是 $\\frac{${b} + ${x}}{2} = ${m}$。`,
          ],
          (v) => [
            `With $x = ${v}$, the median would be $\\frac{${b} + ${v}}{2}$, not ${m}.`,
            `若 $x = ${v}$，中位数会是 $\\frac{${b} + ${v}}{2}$，而不是 ${m}。`,
          ],
        );
      },
    ),
  ],
  "determining-unknown-parameters-in-exponential-functions": [
    skill(
      "the-initial-value-from-two-points",
      ["The initial value from two points", "由两点求初值"],
      [
        "Dividing the two outputs cancels $a$ and leaves a power of $b$. Once $b$ is known, substitute either point back in to find $a$, which is the value of the function at 0.\n\n> **Watch out.** Divide the outputs, do not subtract them. An exponential function grows by a factor, not by a fixed amount.",
        "两个输出相除消去 $a$，剩下 $b$ 的幂。求出 $b$ 后，把任一点代回去求 $a$，它就是函数在 0 处的值。\n\n> **注意。** 两个输出要相除，不是相减。指数函数是按倍数增长，不是按固定的量增长。",
      ],
      (rng) => {
        const b = rng.int(2, 5);
        const a = rng.int(2, 15);
        const gap = rng.pick([2, 2, 3]);
        const s = rng.int(1, 2);
        const y1 = a * b ** s;
        const y2 = a * b ** (s + gap);
        const near = (v: number) =>
          [
            `$${v} \\times ${pow(b, s)} = ${v * b ** s}$, not $${y1}$.`,
            `$${v} \\times ${pow(b, s)} = ${v * b ** s}$，不是 $${y1}$。`,
          ] as const;
        return wholeWhy(
          [
            `The graph of $f(x) = a \\cdot b^x$, with $b > 0$, passes through $(${s}, ${a * b ** s})$ and $(${s + gap}, ${a * b ** (s + gap)})$. What is $a$?`,
            `$f(x) = a \\cdot b^x$（$b > 0$）的图象经过 $(${s}, ${a * b ** s})$ 和 $(${s + gap}, ${a * b ** (s + gap)})$。$a$ 是多少？`,
          ],
          a,
          [
            [b, "This is the base $b$, not the initial value $a$.", "这是底数 $b$，不是初值 $a$。"],
            [a * b, `This is $f(1)$. Divide by $b$ once more to reach $x = 0$.`, `这是 $f(1)$。还要再除以一次 $b$ 才到 $x = 0$。`],
            [a + b, "This adds $a$ and $b$. The initial value is $a$ alone.", "这里把 $a$ 和 $b$ 相加了。初值只是 $a$。"],
          ],
          [
            [
              ["Divide the outputs", "两个输出相除"],
              ["The factor $a$ cancels:", "因数 $a$ 约去："],
              [`\\frac{${y2}}{${y1}} = b^{${gap}} = ${b ** gap}`, `b = ${b}`],
            ],
            [
              ["Work back to x = 0", "倒推到输入为零"],
              [`Divide $f(${s})$ by $${pow(b, s)}$:`, `用 $f(${s})$ 除以 $${pow(b, s)}$：`],
              [`a = ${y1} \\div ${b ** s} = ${a}`],
            ],
          ],
          [
            `$${a} \\times ${b}^{${s + gap}} = ${a} \\times ${b ** (s + gap)} = ${y2}$, the second point.`,
            `$${a} \\times ${b}^{${s + gap}} = ${a} \\times ${b ** (s + gap)} = ${y2}$，正是第二个点。`,
          ],
          near,
        );
      },
    ),
  ],
  "determining-unknown-parameters-in-quadratic-systems-with-one-intersection-point": [
    skill(
      "a-line-with-an-unknown-slope",
      ["A line with an unknown slope", "斜率未知的直线"],
      [
        "A line through the origin meets $y = x^{2} + c$ where $x^{2} - mx + c = 0$. One intersection means the discriminant is zero, so $m^{2} = 4c$, which has a positive and a negative answer.\n\n> **Watch out.** $m^{2} = 4c$ gives $m^{2}$, not $m$. Take the square root, and keep the sign the question asks for.",
        "过原点的直线与 $y = x^{2} + c$ 相交于 $x^{2} - mx + c = 0$ 的解。只有一个交点意味着判别式为零，所以 $m^{2} = 4c$，有一个正解和一个负解。\n\n> **注意。** $m^{2} = 4c$ 求出的是 $m^{2}$，不是 $m$。要开平方，并按题目要求取符号。",
      ],
      (rng) => {
        const s = rng.int(1, 40);
        const near = (v: number) =>
          [
            `With $m = ${v}$, the discriminant is $${v * v} - ${4 * s * s} = ${v * v - 4 * s * s}$, not $0$.`,
            `$m = ${v}$ 时判别式是 $${v * v} - ${4 * s * s} = ${v * v - 4 * s * s}$，不是 $0$。`,
          ] as const;
        return wholeWhy(
          [
            `The line $y = mx$, with $m > 0$, intersects the parabola $y = x^2 + ${s * s}$ at exactly one point. What is $m$?`,
            `直线 $y = mx$（$m > 0$）与抛物线 $y = x^2 + ${s * s}$ 恰有一个交点。$m$ 是多少？`,
          ],
          2 * s,
          [
            [
              s,
              `This is $\\sqrt{${s * s}}$. But $m^{2} = 4 \\times ${s * s}$, so $m$ is twice that.`,
              `这是 $\\sqrt{${s * s}}$。但 $m^{2} = 4 \\times ${s * s}$，所以 $m$ 是它的两倍。`,
            ],
            [4 * s * s, `This is $m^{2}$. Take its square root.`, `这是 $m^{2}$。还要开平方。`],
            [s * s, "This is the constant of the parabola, not the slope.", "这是抛物线的常数项，不是斜率。"],
          ],
          [
            [
              ["Set the two equal", "令两式相等"],
              ["The intersections solve:", "交点满足："],
              [`x^{2} + ${s * s} = mx`, `x^{2} - mx + ${s * s} = 0`],
            ],
            [
              ["Make the discriminant zero", "令判别式为零"],
              ["Exactly one intersection means one solution:", "恰有一个交点意味着方程只有一个解："],
              [`m^{2} - 4 \\times ${s * s} = 0`, `m^{2} = ${4 * s * s}`],
            ],
            [["Take the positive root", "取正根"], ["Since $m > 0$:", "因为 $m > 0$："], [`m = ${2 * s}`]],
          ],
          [
            `$x^{2} - ${2 * s}x + ${s * s} = (x - ${s})^{2}$, which is zero only at $x = ${s}$: one point.`,
            `$x^{2} - ${2 * s}x + ${s * s} = (x - ${s})^{2}$，只在 $x = ${s}$ 处为零：只有一个交点。`,
          ],
          near,
        );
      },
    ),
  ],
  "determining-unknown-parameters-in-quadratic-systems-with-zero-or-two-intersection-points": [
    skill(
      "the-least-integer-for-two-intersections",
      ["The least integer for two intersections", "有两个交点的最小整数"],
      [
        "Two intersections need a positive discriminant, which gives a strict inequality for the parameter. The boundary value itself gives only one intersection, so the least integer is one step beyond it.\n\n> **Watch out.** At the boundary the line only touches the parabola. That is one intersection, so the boundary itself does not count.",
        "有两个交点要求判别式为正，这给出参数的严格不等式。边界值本身只有一个交点，所以最小整数还要再往外一步。\n\n> **注意。** 在边界值处直线只与抛物线相切，只有一个交点，所以边界值本身不算。",
      ],
      (rng) => {
        const a = nz(rng, 15);
        const answer = -a * a + 1;
        const quad = `x^{2} ${a < 0 ? "+" : "-"} ${2 * Math.abs(a)}x - k = 0`;
        const near = (_v: number) =>
          [
            `This works, but it is not the least: $k = ${answer}$ already gives two intersections.`,
            `这个值可以，但不是最小的：$k = ${answer}$ 就已经有两个交点了。`,
          ] as const;
        return wholeWhy(
          [
            `What is the least integer $k$ for which the graphs of $y = x^2$ and $y = ${2 * a}x + k$ have two points of intersection?`,
            `使 $y = x^2$ 和 $y = ${2 * a}x + k$ 的图象有两个交点的最小整数 $k$ 是多少？`,
          ],
          answer,
          [
            [
              -a * a,
              `At $k = ${-a * a}$ the discriminant is $0$: the line only touches the parabola once.`,
              `$k = ${-a * a}$ 时判别式为 $0$：直线只与抛物线相切一次。`,
            ],
            [
              a * a + 1,
              `This gets the sign of the boundary wrong. The condition is $k > ${-a * a}$.`,
              `这里把边界的符号弄错了。条件是 $k > ${-a * a}$。`,
            ],
            [
              -a * a - 1,
              `This goes the wrong way. Two intersections need $k > ${-a * a}$, not less.`,
              `方向反了。有两个交点需要 $k > ${-a * a}$，而不是更小。`,
            ],
          ],
          [
            [["Set the two equal", "令两式相等"], ["The intersections solve:", "交点满足："], [quad]],
            [
              ["Make the discriminant positive", "令判别式为正"],
              ["Two intersections need two solutions:", "两个交点需要两个解："],
              [`${4 * a * a} + 4k > 0`, `k > ${-a * a}`],
            ],
            [
              ["Take the least integer", "取最小整数"],
              [`The least integer greater than $${-a * a}$ is $${answer}$.`, `大于 $${-a * a}$ 的最小整数是 $${answer}$。`],
            ],
          ],
          [
            `At $k = ${-a * a}$ the equation is $(x ${a < 0 ? "+" : "-"} ${Math.abs(a)})^{2} = 0$, a single touching point, so one more is needed.`,
            `$k = ${-a * a}$ 时方程是 $(x ${a < 0 ? "+" : "-"} ${Math.abs(a)})^{2} = 0$，只有一个切点，所以还要再大一点。`,
          ],
          near,
        );
      },
    ),
  ],
  "effects-of-data-change-on-the-mean": [
    skill(
      "the-mean-after-adding-a-value",
      ["The mean after adding a value", "增加一个值后的平均数"],
      [
        "Adding a value changes both the total and the count. So find the old total from the mean, add the new value, and divide by the new count rather than the old one.\n\n> **Watch out.** Do not average the old mean with the new value. Four numbers with mean $10$ plus the value $20$ have mean $\\frac{40 + 20}{5} = 12$, not $\\frac{10 + 20}{2} = 15$.",
        "增加一个值同时改变总和与个数。所以由平均数求出原来的总和，加上新值，再除以新的个数而不是原来的个数。\n\n> **注意。** 不能把原平均数和新值直接平均。4 个平均数为 $10$ 的数再加上 $20$，新平均数是 $\\frac{40 + 20}{5} = 12$，而不是 $\\frac{10 + 20}{2} = 15$。",
      ],
      (rng) => {
        const n = rng.int(3, 12);
        const m = rng.int(20, 90);
        const d = nz(rng, 6);
        const v = m + (n + 1) * d;
        const s = n * m + v;
        return wholeWhy(
          [
            `The mean of ${n} numbers is ${m}. When the number ${v} is added, what is the new mean?`,
            `${n} 个数的平均数是 ${m}。增加数 ${v} 后，新的平均数是多少？`,
          ],
          m + d,
          [
            [
              Math.round((m + v) / 2),
              `This averages the old mean with the new value, as if the old numbers counted only once. They count ${n} times.`,
              `这里把原平均数和新值直接平均，好像原来的数只算一个。其实它们有 ${n} 个。`,
            ],
            [m, `The mean does change, because ${v} is not equal to the old mean ${m}.`, `平均数会变，因为 ${v} 不等于原平均数 ${m}。`],
            [
              m + (n + 1) * d - n,
              `This is not the new total divided by the new count. Divide ${s} by ${n + 1}.`,
              `这不是新的总和除以新的个数。要把 ${s} 除以 ${n + 1}。`,
            ],
          ],
          [
            [
              ["Find the old total", "求原来的总和"],
              [`$${n} \\times ${m} = ${n * m}$.`, `$${n} \\times ${m} = ${n * m}$。`],
            ],
            [
              ["Add the new value", "加上新值"],
              [
                `$${n * m} + ${paren(v)} = ${s}$, and there are now ${n + 1} numbers.`,
                `$${n * m} + ${paren(v)} = ${s}$，现在共有 ${n + 1} 个数。`,
              ],
            ],
            [
              ["Divide by the new count", "除以新的个数"],
              [`$${s} \\div ${n + 1} = ${m + d}$.`, `$${s} \\div ${n + 1} = ${m + d}$。`],
            ],
          ],
          [
            `${n + 1} numbers with mean ${m + d} add to $${n + 1} \\times ${paren(m + d)} = ${s}$, the old total plus ${v}.`,
            `平均数为 ${m + d} 的 ${n + 1} 个数总和是 $${n + 1} \\times ${paren(m + d)} = ${s}$，正是原总和加 ${v}。`,
          ],
          (u) => [
            `The new total ${s} divided by ${n + 1} is ${m + d}, not ${u}.`,
            `新的总和 ${s} 除以 ${n + 1} 得 ${m + d}，而不是 ${u}。`,
          ],
        );
      },
    ),
  ],
  "equilateral-triangles-inscribed-in-circles": [
    skill(
      "the-perimeter-from-the-radius",
      ["The perimeter from the radius", "由半径求周长"],
      [
        "The side of an inscribed equilateral triangle is the radius times root three. So a radius that already contains root three gives a whole side, and the perimeter is three of those.\n\n> **Watch out.** The side is not the radius. In a circle of radius $2\\sqrt{3}$, the side is $2\\sqrt{3} \\cdot \\sqrt{3} = 6$ and the perimeter is $18$, not $3 \\cdot 2\\sqrt{3} = 6\\sqrt{3}$.",
        "内接等边三角形的边长是半径乘根号三。所以半径已含根号三时，边长是整数，周长是它的三倍。\n\n> **注意。** 边长不等于半径。半径为 $2\\sqrt{3}$ 的圆中，边长是 $2\\sqrt{3} \\cdot \\sqrt{3} = 6$，周长是 $18$，而不是 $3 \\cdot 2\\sqrt{3} = 6\\sqrt{3}$。",
      ],
      (rng) => {
        const k = rng.int(1, 30);
        const r = `${k === 1 ? "" : k}\\sqrt{3}`;
        return wholeWhy(
          [
            `An equilateral triangle is inscribed in a circle of radius $${k === 1 ? "" : k}\\sqrt{3}$. What is the perimeter of the triangle?`,
            `等边三角形内接于半径为 $${k === 1 ? "" : k}\\sqrt{3}$ 的圆。三角形的周长是多少？`,
          ],
          9 * k,
          [
            [3 * k, `$${3 * k}$ is one side. The perimeter is three sides.`, `$${3 * k}$ 只是一条边，周长是三条边之和。`],
            [
              6 * k,
              `This takes two sides, or twice the side. The perimeter is three sides of ${3 * k}.`,
              `这里只算了两条边。周长是三条长 ${3 * k} 的边。`,
            ],
            [
              18 * k,
              `This doubles the side before multiplying by 3, as if the diameter were the side. The side is the radius times $\\sqrt{3}$, which is ${3 * k}.`,
              `这里先把边长加倍再乘 3，好像把直径当成了边长。边长是半径乘 $\\sqrt{3}$，即 ${3 * k}。`,
            ],
          ],
          [
            [
              ["Find the side", "求边长"],
              [
                `The side of an inscribed equilateral triangle is the radius times $\\sqrt{3}$: $${r} \\cdot \\sqrt{3} = ${3 * k}$.`,
                `内接等边三角形的边长是半径乘 $\\sqrt{3}$：$${r} \\cdot \\sqrt{3} = ${3 * k}$。`,
              ],
            ],
            [
              ["Add the three sides", "三边相加"],
              [`$3 \\times ${3 * k} = ${9 * k}$.`, `$3 \\times ${3 * k} = ${9 * k}$。`],
            ],
          ],
          [
            `The center of the circle is two thirds of the way down each altitude, and the altitude of a side ${3 * k} triangle is $${3 * k} \\cdot \\frac{\\sqrt{3}}{2}$, so two thirds of it is $${k === 1 ? "" : k}\\sqrt{3}$, the radius.`,
            `圆心在每条高的三分之二处；边长 ${3 * k} 的等边三角形的高是 $${3 * k} \\cdot \\frac{\\sqrt{3}}{2}$，它的三分之二是 $${k === 1 ? "" : k}\\sqrt{3}$，正是半径。`,
          ],
          (v) => [`Three sides of ${3 * k} make ${9 * k}, not ${v}.`, `三条长 ${3 * k} 的边合计 ${9 * k}，而不是 ${v}。`],
        );
      },
    ),
  ],
  "estimating-segment-lengths-from-other-lengths-in-a-figure": [
    skill(
      "scaling-a-measured-segment",
      ["Scaling a measured segment", "按比例换算量出的线段"],
      [
        "In a figure drawn to scale, lengths are in the same ratio as their drawn sizes. So measure both segments with the same ruler, and scale the labeled length by the ratio of the measurements.\n\n> **Watch out.** Multiply by the scale; do not add the difference. If $AB$ is labeled $20$ and measures $4$ cm, a segment measuring $6$ cm is about $6 \\times 5 = 30$, not $20 + 2 = 22$.",
        "按比例绘制的图形中，长度之比等于绘出尺寸之比。所以用同一把尺子量两条线段，再把标注的长度按量出的比例缩放。\n\n> **注意。** 要乘比例，而不是加差值。$AB$ 标注 $20$、量得 $4$ 厘米时，量得 $6$ 厘米的线段约为 $6 \\times 5 = 30$，而不是 $20 + 2 = 22$。",
      ],
      (rng) => {
        const p = rng.int(2, 9);
        const u = rng.int(2, 12);
        const q = rng.int(2, 15);
        return wholeWhy(
          [
            `In a figure drawn to scale, segment $AB$ is labeled ${p * u} and measures ${p} cm on the page. Segment $CD$ measures ${q} cm on the page. About how long is $CD$?`,
            `按比例绘制的图中，线段 $AB$ 标注为 ${p * u}，在纸上量得 ${p} 厘米。线段 $CD$ 在纸上量得 ${q} 厘米。$CD$ 大约多长？`,
          ],
          q * u,
          [
            [
              q,
              `${q} is the length measured on the page. Scale it by ${u}, the length each centimeter stands for.`,
              `${q} 是纸上量出的长度，还要乘每厘米代表的长度 ${u}。`,
            ],
            [
              p * u + q,
              `This adds the measured ${q} cm to the label of $AB$. Lengths scale by a ratio; they do not add.`,
              `这里把量出的 ${q} 厘米加到 $AB$ 的标注上。长度按比例缩放，不能相加。`,
            ],
            [
              q * p,
              `This multiplies by ${p}, the measured length of $AB$. Each centimeter stands for $${p * u} \\div ${p} = ${u}$.`,
              `这里乘的是 $AB$ 量出的长度 ${p}。每厘米代表的是 $${p * u} \\div ${p} = ${u}$。`,
            ],
          ],
          [
            [
              ["Find the scale", "求比例尺"],
              [
                `$${p}$ cm stands for ${p * u}, so each centimeter stands for $${p * u} \\div ${p} = ${u}$.`,
                `$${p}$ 厘米代表 ${p * u}，所以每厘米代表 $${p * u} \\div ${p} = ${u}$。`,
              ],
            ],
            [
              ["Scale the measured segment", "换算量出的线段"],
              [`$${q} \\times ${u} = ${q * u}$.`, `$${q} \\times ${u} = ${q * u}$。`],
            ],
          ],
          [
            `The ratio of the lengths matches the ratio on the page: ${q * u} to ${p * u} is the same as ${q} to ${p}, since both reduce by the factor ${u}.`,
            `长度之比与纸上之比相同：${q * u} 比 ${p * u} 与 ${q} 比 ${p} 相同，两者都差同一个因数 ${u}。`,
          ],
          (v) => [
            `Each centimeter stands for ${u}, so ${q} cm stands for ${q * u}, not ${v}.`,
            `每厘米代表 ${u}，所以 ${q} 厘米代表 ${q * u}，而不是 ${v}。`,
          ],
        );
      },
    ),
  ],
  "evaluating-mixed-complex-expressions": [
    skill(
      "the-modulus-of-a-product",
      ["The modulus of a product", "积的模"],
      [
        "The modulus of a product is the product of the moduli, so there is no need to multiply the complex numbers first. Each modulus comes from the Pythagorean theorem on its real and imaginary parts.\n\n> **Watch out.** The modulus is not the sum of the parts. $|3 + 4i| = \\sqrt{9 + 16} = 5$, not $3 + 4 = 7$.",
        "积的模等于模的积，所以不需要先把复数相乘。每个模都由实部和虚部用勾股定理求出。\n\n> **注意。** 模不是实部与虚部之和。$|3 + 4i| = \\sqrt{9 + 16} = 5$，而不是 $3 + 4 = 7$。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick(triples);
        const [d, e, f] = rng.pick(triples);
        const s = rng.bool() ? "+" : "-";
        const t = rng.bool() ? "+" : "-";
        return wholeWhy(
          [`Find $|(${a} ${s} ${b}i)(${d} ${t} ${e}i)|$.`, `求 $|(${a} ${s} ${b}i)(${d} ${t} ${e}i)|$。`],
          c * f,
          [
            [
              c + f,
              `This adds the two moduli. The modulus of a product is the product of the moduli: $${c} \\cdot ${f}$.`,
              `这里把两个模相加了。积的模是模的积：$${c} \\cdot ${f}$。`,
            ],
            [
              (a + b) * (d + e),
              `This adds the real and imaginary parts instead of using the Pythagorean theorem; $|${a} ${s} ${b}i|$ is ${c}, not ${a + b}.`,
              `这里把实部和虚部直接相加，而没有用勾股定理；$|${a} ${s} ${b}i|$ 是 ${c}，不是 ${a + b}。`,
            ],
            [
              a * d + b * e,
              `This multiplies the parts pairwise and adds them, which is neither the product nor a modulus.`,
              `这里把对应部分相乘再相加，这既不是积，也不是模。`,
            ],
          ],
          [
            [
              ["Find each modulus", "求各自的模"],
              [
                `$|${a} ${s} ${b}i| = \\sqrt{${a * a} + ${b * b}} = ${c}$ and $|${d} ${t} ${e}i| = \\sqrt{${d * d} + ${e * e}} = ${f}$.`,
                `$|${a} ${s} ${b}i| = \\sqrt{${a * a} + ${b * b}} = ${c}$，$|${d} ${t} ${e}i| = \\sqrt{${d * d} + ${e * e}} = ${f}$。`,
              ],
            ],
            [
              ["Multiply the moduli", "模相乘"],
              [`$${c} \\cdot ${f} = ${c * f}$.`, `$${c} \\cdot ${f} = ${c * f}$。`],
            ],
          ],
          [
            `Squaring, $${c * f}^{2} = ${c * c * f * f}$, and $(${a * a} + ${b * b})(${d * d} + ${e * e}) = ${c * c} \\cdot ${f * f} = ${c * c * f * f}$ as well.`,
            `平方后 $${c * f}^{2} = ${c * c * f * f}$，而 $(${a * a} + ${b * b})(${d * d} + ${e * e}) = ${c * c} \\cdot ${f * f} = ${c * c * f * f}$，两者相同。`,
          ],
          (v) => [
            `The moduli are ${c} and ${f}, so the answer is ${c * f}, not ${v}.`,
            `两个模是 ${c} 和 ${f}，所以答案是 ${c * f}，而不是 ${v}。`,
          ],
        );
      },
    ),
  ],
  "evaluating-nested-expressions-after-substitution": [
    skill(
      "substituting-into-a-fraction",
      ["Substituting into a fraction", "代入分式"],
      [
        "A fraction bar acts as a grouping symbol, so the top and the bottom are each worked out in full before dividing. Negative values should go in with parentheses to keep their signs right.\n\n> **Watch out.** The square of a negative number is positive. With $x = -3$, $x^{2} = (-3)^{2} = 9$, not $-9$.",
        "分数线相当于括号，所以分子和分母都要完整算出后再相除。负数代入时要加括号，以保证符号正确。\n\n> **注意。** 负数的平方是正数。$x = -3$ 时 $x^{2} = (-3)^{2} = 9$，而不是 $-9$。",
      ],
      (rng) => {
        const pairs: [number, number][] = [];
        for (let x = -9; x <= 9; x++) {
          for (let y = -9; y <= 9; y++) {
            if (x + y !== 0 && x !== 0 && y !== 0 && (x * x - y) % (x + y) === 0) pairs.push([x, y]);
          }
        }
        const [x, y] = rng.pick(pairs);
        const answer = (x * x - y) / (x + y);
        const top = `${pn(x)}^{2} - ${pn(y)}`;
        const bottom = `${pn(x)} + ${pn(y)}`;
        return wholeWhy(
          [
            `What is the value of $\\frac{x^{2} - y}{x + y}$ when $x = ${x}$ and $y = ${y}$?`,
            `当 $x = ${x}$，$y = ${y}$ 时，$\\frac{x^{2} - y}{x + y}$ 的值是多少？`,
          ],
          answer,
          [
            [
              -answer,
              `The sign is wrong. Keep the parentheses around negative values: the top is ${x * x - y} and the bottom is ${x + y}.`,
              `符号错了。负数要带括号代入：分子是 ${x * x - y}，分母是 ${x + y}。`,
            ],
            [
              x * x - y,
              `This is only the top. The fraction bar means the top is divided by the bottom, ${x + y}.`,
              `这只是分子。分数线表示分子还要除以分母 ${x + y}。`,
            ],
            [
              x * x + y,
              `This adds $y$ on top instead of subtracting it, and leaves out the bottom.`,
              `这里在分子上加了 $y$ 而不是减去它，还漏掉了分母。`,
            ],
          ],
          [
            [
              ["Work out the top", "算分子"],
              [`$${top} = ${x * x} - ${pn(y)} = ${x * x - y}$.`, `$${top} = ${x * x} - ${pn(y)} = ${x * x - y}$。`],
            ],
            [
              ["Work out the bottom", "算分母"],
              [`$${bottom} = ${x + y}$.`, `$${bottom} = ${x + y}$。`],
            ],
            [
              ["Divide", "相除"],
              [`$${x * x - y} \\div ${pn(x + y)} = ${answer}$.`, `$${x * x - y} \\div ${pn(x + y)} = ${answer}$。`],
            ],
          ],
          [
            `Multiplying back, $${pn(answer)} \\times ${pn(x + y)} = ${x * x - y}$, which is the top.`,
            `乘回去，$${pn(answer)} \\times ${pn(x + y)} = ${x * x - y}$，正是分子。`,
          ],
          (v) => [
            `The top ${x * x - y} divided by the bottom ${x + y} is ${answer}, not ${v}.`,
            `分子 ${x * x - y} 除以分母 ${x + y} 得 ${answer}，而不是 ${v}。`,
          ],
        );
      },
    ),
  ],
  "evaluating-trigonometric-functions-of-inverse-ratios": [
    skill(
      "a-reciprocal-ratio-of-an-inverse",
      ["A reciprocal ratio of an inverse", "反三角值的倒数比"],
      [
        "Draw a right triangle whose sides match the given ratio, and find the third side. The secant is the hypotenuse over the adjacent side, which is the reciprocal of the cosine.\n\n> **Watch out.** The secant is the reciprocal of the cosine and the cosecant of the sine; do not swap them. For $\\tan^{-1} \\frac{3}{4}$, $\\sec = \\frac{5}{4}$, while $\\frac{5}{3}$ is the cosecant.",
        "画一个边符合给定比值的直角三角形，求出第三边。正割是斜边比邻边，也就是余弦的倒数。\n\n> **注意。** 正割是余弦的倒数，余割是正弦的倒数，不要配反。对于 $\\tan^{-1} \\frac{3}{4}$，$\\sec = \\frac{5}{4}$，而 $\\frac{5}{3}$ 是余割。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick(triples.filter((t) => t[0] !== 6 && t[0] !== 9));
        const flip = rng.bool();
        const [o, h] = flip ? [b, a] : [a, b];
        const form = rng.pick(["sec", "csc", "cot"] as const);
        const value = form === "sec" ? Q.of(c, h) : form === "csc" ? Q.of(c, o) : Q.of(h, o);
        const fr = (n: number, d: number) => Q.of(n, d).toLatex();
        const named: Record<string, readonly [string, string]> = {
          [`${h}/${c}`]: ["the cosine, adjacent over hypotenuse", "余弦，即邻边比斜边"],
          [`${c}/${h}`]: ["the secant, hypotenuse over adjacent", "正割，即斜边比邻边"],
          [`${o}/${c}`]: ["the sine, opposite over hypotenuse", "正弦，即对边比斜边"],
          [`${c}/${o}`]: ["the cosecant, hypotenuse over opposite", "余割，即斜边比对边"],
          [`${o}/${h}`]: ["the tangent, opposite over adjacent", "正切，即对边比邻边"],
        };
        const want: Record<string, readonly [string, string]> = {
          sec: ["the secant is hypotenuse over adjacent", "正割是斜边比邻边"],
          csc: ["the cosecant is hypotenuse over opposite", "余割是斜边比对边"],
          cot: ["the cotangent is adjacent over opposite", "余切是邻边比对边"],
        };
        const slip = (n: number, d: number): Slip => {
          const [en, zh] = named[`${n}/${d}`] ?? ["another ratio", "另一个比"];
          const [wen, wzh] = want[form] ?? ["", ""];
          return [Q.of(n, d), `$${fr(n, d)}$ is ${en}, but ${wen}.`, `$${fr(n, d)}$ 是${zh}，而${wzh}。`];
        };
        const others =
          form === "sec"
            ? [slip(h, c), slip(c, o), slip(o, c)]
            : form === "csc"
              ? [slip(o, c), slip(c, h), slip(h, c)]
              : [slip(o, h), slip(c, o), slip(h, c)];
        const [num, den] = form === "sec" ? [c, h] : form === "csc" ? [c, o] : [h, o];
        const frac = fr(num, den) === `\\frac{${num}}{${den}}` ? fr(num, den) : `\\frac{${num}}{${den}} = ${fr(num, den)}`;
        const ratio: readonly [string, string] =
          form === "sec"
            ? ["hypotenuse over adjacent", "斜边比邻边"]
            : form === "csc"
              ? ["hypotenuse over opposite", "斜边比对边"]
              : ["adjacent over opposite", "邻边比对边"];
        return rationalWhy(
          [
            `What is the exact value of $\\${form}\\left(\\tan^{-1} \\frac{${o}}{${h}}\\right)$?`,
            `$\\${form}\\left(\\tan^{-1} \\frac{${o}}{${h}}\\right)$ 的精确值是多少？`,
          ],
          value,
          others,
          [
            [
              ["Draw the triangle", "画三角形"],
              [
                `The angle has tangent $\\frac{${o}}{${h}}$, so take opposite side ${o} and adjacent side ${h}. The hypotenuse is $\\sqrt{${o * o} + ${h * h}} = ${c}$.`,
                `这个角的正切是 $\\frac{${o}}{${h}}$，取对边 ${o}、邻边 ${h}。斜边是 $\\sqrt{${o * o} + ${h * h}} = ${c}$。`,
              ],
            ],
            [
              ["Take the ratio", "取比值"],
              [`$\\${form}$ is ${ratio[0]}, so the value is $${frac}$.`, `$\\${form}$ 是${ratio[1]}，所以值是 $${frac}$。`],
            ],
          ],
          [
            `The sides fit a right triangle, since $${o}^{2} + ${h}^{2} = ${o * o + h * h} = ${c}^{2}$, and the angle is acute, so the value $${value.toLatex()}$ is positive as it should be.`,
            `三边构成直角三角形，因为 $${o}^{2} + ${h}^{2} = ${o * o + h * h} = ${c}^{2}$；这个角是锐角，所以值 $${value.toLatex()}$ 为正，符合要求。`,
          ],
        );
      },
    ),
  ],
  "extrema-of-exponential-functions": [
    skill(
      "the-greatest-value-of-a-decaying-function",
      ["The greatest value of a decaying function", "衰减函数的最大值"],
      [
        "With a base between 0 and 1, an exponential function decreases, so its greatest value on an interval is at the left end. A negative exponent there turns the fraction into a whole number.\n\n> **Watch out.** For a decaying function the greatest value is at the left end, not the right. $\\left(\\frac{1}{2}\\right)^{-3} = 8$ is larger than $\\left(\\frac{1}{2}\\right)^{3} = \\frac{1}{8}$.",
        "底数在 0 和 1 之间时，指数函数递减，所以区间上的最大值在左端点。那里的负指数使分数变成整数。\n\n> **注意。** 衰减函数的最大值在左端点，不在右端点。$\\left(\\frac{1}{2}\\right)^{-3} = 8$ 比 $\\left(\\frac{1}{2}\\right)^{3} = \\frac{1}{8}$ 大。",
      ],
      (rng) => {
        const b = rng.pick([2, 3, 4, 5]);
        const p = rng.int(1, b === 2 ? 6 : 3);
        const q = rng.int(0, 3);
        const c = nz(rng, 30);
        const answer = b ** p + c;
        const right = q === 0 ? `1${signed(c)}` : `\\frac{1}{${b ** q}}${signed(c)}`;
        const near = (_v: number) =>
          [
            `This is not $${b ** p}${signed(c)} = ${answer}$. Recheck the power at $x = ${-p}$.`,
            `这不是 $${b ** p}${signed(c)} = ${answer}$ 的结果。请重新检查 $x = ${-p}$ 处的幂。`,
          ] as const;
        return wholeWhy(
          [
            `What is the greatest value of $f(x) = \\left(\\frac{1}{${b}}\\right)^{x}${signed(c)}$ for $${-p} \\le x \\le ${q}$?`,
            `当 $${-p} \\le x \\le ${q}$ 时，$f(x) = \\left(\\frac{1}{${b}}\\right)^{x}${signed(c)}$ 的最大值是多少？`,
          ],
          answer,
          [
            [1 + c, "This is the value at $x = 0$, which is not the left end.", "这是 $x = 0$ 处的值，不是左端点的值。"],
            [
              b ** q + c,
              `This takes the power at the right end as $${b ** q}$. The function decreases, so use the left end.`,
              `这里把右端点的幂当成了 $${b ** q}$。函数递减，应该用左端点。`,
            ],
            [b ** p, `This forgets to add $${c}$.`, `这里忘了加上 $${c}$。`],
          ],
          [
            [
              ["Decide the direction", "判断增减"],
              [
                `The base $\\frac{1}{${b}}$ is between $0$ and $1$, so $f$ decreases. Its greatest value is at the left end, $x = ${-p}$.`,
                `底数 $\\frac{1}{${b}}$ 在 $0$ 和 $1$ 之间，所以 $f$ 递减。最大值在左端点 $x = ${-p}$。`,
              ],
            ],
            [
              ["Evaluate at the left end", "求左端点的值"],
              ["A negative exponent flips the fraction:", "负指数把分数倒过来："],
              [`\\left(\\frac{1}{${b}}\\right)^{${-p}} = ${pow(b, p)} = ${b ** p}`, `f(${-p}) = ${b ** p}${signed(c)} = ${answer}`],
            ],
          ],
          [`At the right end, $f(${q}) = ${right}$, which is less than $${answer}$.`, `右端点处 $f(${q}) = ${right}$，比 $${answer}$ 小。`],
          near,
        );
      },
    ),
  ],
  "factoring-differences-of-squares-using-surds": [
    skill(
      "two-surds-in-the-factors",
      ["Two surds in the factors", "因式中的两个根式"],
      [
        "A coefficient that is not a perfect square also goes under a root, because any positive number is the square of its square root. So both terms of the difference become squares of surds.\n\n> **Watch out.** The first term is $(\\sqrt{a}x)^{2}$, so the factor holds $\\sqrt{a}$, not $a$. $(5x)^{2}$ would be $25x^{2}$.",
        "不是完全平方数的系数也可以放到根号下，因为任何正数都是其平方根的平方。所以差的两项都成为根式的平方。\n\n> **注意。** 第一项是 $(\\sqrt{a}x)^{2}$，所以因式里是 $\\sqrt{a}$，不是 $a$。$(5x)^{2}$ 会是 $25x^{2}$。",
      ],
      (rng) => {
        const [a, b] = rng.sample([2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19], 2) as [number, number];
        const p = `\\sqrt{${a}}x`;
        const q = `\\sqrt{${b}}`;
        return reasoned(
          chooseFilled(
            rng,
            [`Which expression is equal to $${a}x^{2} - ${b}$?`, `哪个式子等于 $${a}x^{2} - ${b}$？`],
            `(\\sqrt{${a}}x - \\sqrt{${b}})(\\sqrt{${a}}x + \\sqrt{${b}})`,
            [
              `(\\sqrt{${a}}x - \\sqrt{${b}})^{2}`,
              `(${a}x - \\sqrt{${b}})(${a}x + \\sqrt{${b}})`,
              `(\\sqrt{${b}}x - \\sqrt{${a}})(\\sqrt{${b}}x + \\sqrt{${a}})`,
            ],
            walked(
              [
                [
                  ["Write both terms as squares", "把两项写成平方"],
                  ["Any positive number is the square of its square root:", "任何正数都是它的平方根的平方："],
                  [`${a}x^{2} = (${p})^{2} \\quad ${b} = (${q})^{2}`],
                ],
                [
                  ["Factor the difference of squares", "分解平方差"],
                  ["Use $p^{2} - q^{2} = (p - q)(p + q)$:", "利用 $p^{2} - q^{2} = (p - q)(p + q)$："],
                  [`${a}x^{2} - ${b} = (${p} - ${q})(${p} + ${q})`],
                ],
              ],
              [
                `Expand: $(${p})^{2} + ${p} \\times ${q} - ${q} \\times ${p} - (${q})^{2} = ${a}x^{2} - ${b}$, since the middle terms cancel.`,
                `展开：$(${p})^{2} + ${p} \\times ${q} - ${q} \\times ${p} - (${q})^{2} = ${a}x^{2} - ${b}$，中间两项抵消。`,
              ],
            ),
          ),
          [
            [
              `$(\\sqrt{${a}}x - \\sqrt{${b}})^{2}$`,
              `This is a squared difference. It has a middle term, $-2\\sqrt{${a * b}}x$, and adds $${b}$ instead of subtracting it.`,
              `这是差的平方。它有中间项 $-2\\sqrt{${a * b}}x$，而且是加 $${b}$，不是减 $${b}$。`,
            ],
            [
              `$(${a}x - \\sqrt{${b}})(${a}x + \\sqrt{${b}})$`,
              `This gives $${a * a}x^{2} - ${b}$. The first term needs $\\sqrt{${a}}x$, whose square is $${a}x^{2}$.`,
              `这得到 $${a * a}x^{2} - ${b}$。第一项应是 $\\sqrt{${a}}x$，它的平方才是 $${a}x^{2}$。`,
            ],
            [
              `$(\\sqrt{${b}}x - \\sqrt{${a}})(\\sqrt{${b}}x + \\sqrt{${a}})$`,
              `This swaps the numbers. It equals $${b}x^{2} - ${a}$.`,
              `这里把两个数对调了。它等于 $${b}x^{2} - ${a}$。`,
            ],
          ],
        );
      },
    ),
  ],
  "factoring-expressions-containing-binomials": [
    skill(
      "a-common-binomial-factor",
      ["A common binomial factor", "公共的二项式因式"],
      [
        "A binomial can be factored out just like a single number or letter. When two terms share it, what remains from each term forms the other factor, which is usually a binomial too.\n\n> **Watch out.** Take the common binomial out once. What is left of the two terms, $x$ and the number, forms the other factor; the $x$ does not stay outside.",
        "二项式可以像单个的数或字母那样被提取。两项都含它时，每项剩下的部分组成另一个因式，通常也是二项式。\n\n> **注意。** 公共的二项式只提取一次。两项剩下的 $x$ 和那个数组成另一个因式；$x$ 不会留在外面。",
      ],
      (rng) => {
        const a = nz(rng, 12);
        let b = nz(rng, 12);
        if (b === -a) b = -b;
        const f = (n: number) => (n < 0 ? `x - ${-n}` : `x + ${n}`);
        return reasoned(
          chooseFilled(
            rng,
            [`Factor $x(${f(a)})${signed(b)}(${f(a)})$.`, `分解因式 $x(${f(a)})${signed(b)}(${f(a)})$。`],
            `(${f(a)})(${f(b)})`,
            [`x(${f(a)})(${f(b)})`, `(${f(a)})^{2}`, `(${f(-a)})(${f(b)})`],
            walked(
              [
                [
                  ["Spot the common factor", "找出公因式"],
                  [`Both terms contain the binomial $(${f(a)})$.`, `两项都含有二项式 $(${f(a)})$。`],
                ],
                [
                  ["Factor it out", "提取公因式"],
                  [`What remains is $x$ from the first term and $${b}$ from the second:`, `第一项剩下 $x$，第二项剩下 $${b}$：`],
                  [`x(${f(a)})${signed(b)}(${f(a)}) = (${f(a)})(${f(b)})`],
                ],
              ],
              [
                `At $x = 1$ both sides are $${(1 + a) * (1 + b)}$: $${1 + a}${signed(b * (1 + a))} = ${1 + a} \\times ${pn(1 + b)}$.`,
                `$x = 1$ 时两边都等于 $${(1 + a) * (1 + b)}$：$${1 + a}${signed(b * (1 + a))} = ${1 + a} \\times ${pn(1 + b)}$。`,
              ],
            ),
          ),
          [
            [
              `$x(${f(a)})(${f(b)})$`,
              `This keeps an extra $x$ outside. The $x$ is already in the factor $(${f(b)})$.`,
              `这里在外面多留了一个 $x$。$x$ 已经在因式 $(${f(b)})$ 里了。`,
            ],
            [
              `$(${f(a)})^{2}$`,
              `This takes what remains to be $(${f(a)})$ again. What remains is $x${signed(b)}$.`,
              `这里把剩下的部分又当成了 $(${f(a)})$。剩下的是 $x${signed(b)}$。`,
            ],
            [
              `$(${f(-a)})(${f(b)})$`,
              `This changes the sign inside the common factor. It is $(${f(a)})$.`,
              `这里把公因式里的符号弄反了。公因式是 $(${f(a)})$。`,
            ],
          ],
        );
      },
    ),
  ],
  "factoring-expressions-containing-hidden-factors": [
    skill(
      "a-negative-common-factor",
      ["A negative common factor", "负的公因数"],
      [
        "When the leading term is negative, factor out a negative number so the remaining quadratic starts with a positive $x^{2}$. Every sign inside changes, and then the difference of squares appears.\n\n> **Watch out.** Taking out a negative number changes the sign of every term inside, the constant too: $-3x^{2} + 12 = -3(x^{2} - 4)$.",
        "首项为负时，提取一个负数，使剩下的二次式以正的 $x^{2}$ 开头。括号内每个符号都变了，这时平方差就出现了。\n\n> **注意。** 提取负数时，括号里每一项都要变号，常数项也不例外：$-3x^{2} + 12 = -3(x^{2} - 4)$。",
      ],
      (rng) => {
        const k = rng.int(2, 9);
        const n = rng.int(1, 12);
        return reasoned(
          chooseFilled(
            rng,
            [`Factor $-${k}x^2 + ${k * n * n}$ completely.`, `完全分解 $-${k}x^2 + ${k * n * n}$。`],
            `-${k}(x - ${n})(x + ${n})`,
            [`${k}(x - ${n})(x + ${n})`, `-${k}(x - ${n})^{2}`, `-${k}(x^{2} + ${n * n})`],
            walked(
              [
                [
                  ["Take out the negative factor", "提取负的公因数"],
                  [`Factor out $-${k}$ and change the sign of each term inside:`, `提取 $-${k}$，括号里每一项都变号：`],
                  [`-${k}x^{2} + ${k * n * n} = -${k}(x^{2} - ${n * n})`],
                ],
                [
                  ["Factor the difference of squares", "分解平方差"],
                  [`$x^{2} - ${n * n} = x^{2} - ${n}^{2}$:`, `$x^{2} - ${n * n} = x^{2} - ${n}^{2}$：`],
                  [`-${k}(x^{2} - ${n * n}) = -${k}(x - ${n})(x + ${n})`],
                ],
              ],
              [
                `At $x = 0$: $-${k} \\times (-${n}) \\times ${n} = ${k * n * n}$, the constant term.`,
                `$x = 0$ 时：$-${k} \\times (-${n}) \\times ${n} = ${k * n * n}$，正是常数项。`,
              ],
            ),
          ),
          [
            [
              `$${k}(x - ${n})(x + ${n})$`,
              `This drops the minus sign of the common factor. It equals $${k}x^{2} - ${k * n * n}$.`,
              `这里丢掉了公因数的负号。它等于 $${k}x^{2} - ${k * n * n}$。`,
            ],
            [
              `$-${k}(x - ${n})^{2}$`,
              `$x^{2} - ${n * n}$ is not $(x - ${n})^{2}$, which has a middle term $-${2 * n}x$.`,
              `$x^{2} - ${n * n}$ 不等于 $(x - ${n})^{2}$，后者有中间项 $-${2 * n}x$。`,
            ],
            [
              `$-${k}(x^{2} + ${n * n})$`,
              `This keeps the constant's sign. Taking out $-${k}$ turns $+${k * n * n}$ into $-${n * n}$ inside.`,
              `这里没给常数项变号。提取 $-${k}$ 后，$+${k * n * n}$ 在括号里变成 $-${n * n}$。`,
            ],
          ],
        );
      },
    ),
  ],
  "finding-a-coordinate-triangles-area": [
    skill(
      "a-vertex-from-the-area",
      ["A vertex from the area", "由面积求顶点"],
      [
        "With a side along the $x$-axis, the height of the triangle is the $y$-coordinate of the third vertex. So twice the area divided by the base gives that coordinate.\n\n> **Watch out.** The area is half of base times height, so remember to double before dividing. With base $4$ and area $10$, the height is $\\frac{2 \\cdot 10}{4} = 5$, not $\\frac{10}{4}$. The $x$-coordinate of the third vertex does not affect the height.",
        "一边在 $x$ 轴上时，三角形的高就是第三个顶点的 $y$ 坐标。所以面积的两倍除以底，就得到这个坐标。\n\n> **注意。** 三角形面积是底乘高的一半，别忘了乘 2 再除。底为 $4$、面积为 $10$ 时，高是 $\\frac{2 \\cdot 10}{4} = 5$，而不是 $\\frac{10}{4}$。第三个顶点的 $x$ 坐标与高无关。",
      ],
      (rng) => {
        const x = rng.int(-8, 8);
        const b = 2 * rng.int(1, 8);
        const y = rng.int(1, 20);
        const p = rng.int(-9, 9);
        const area = (b * y) / 2;
        return wholeWhy(
          [
            `A triangle has vertices $(${x}, 0)$, $(${x + b}, 0)$ and $(${p}, k)$, with $k > 0$, and its area is ${(b * y) / 2}. What is $k$?`,
            `三角形的顶点是 $(${x}, 0)$，$(${x + b}, 0)$，$(${p}, k)$（$k > 0$），面积是 ${(b * y) / 2}。$k$ 是多少？`,
          ],
          y,
          [
            [
              2 * y,
              `This doubles the height. Twice the area, ${2 * area}, divided by the base ${b} is already the height.`,
              `这里把高加倍了。面积的两倍 ${2 * area} 除以底 ${b} 就已经是高。`,
            ],
            [
              area - b,
              `This subtracts the base from the area. The area is half of base times height, so divide instead.`,
              `这里用面积减去了底。面积是底乘高的一半，应该做除法。`,
            ],
            [
              y + b,
              `This adds the base to the height. The height is $2 \\cdot ${area} \\div ${b} = ${y}$.`,
              `这里把底加到了高上。高是 $2 \\cdot ${area} \\div ${b} = ${y}$。`,
            ],
          ],
          [
            [
              ["Find the base", "求底"],
              [
                `The two vertices on the $x$-axis are $${x + b} - ${pn(x)} = ${b}$ apart.`,
                `$x$ 轴上的两个顶点相距 $${x + b} - ${pn(x)} = ${b}$。`,
              ],
            ],
            [
              ["Use the height", "利用高"],
              [
                `The height is the distance from $(${p}, k)$ to the $x$-axis, which is $k$.`,
                `高是 $(${p}, k)$ 到 $x$ 轴的距离，也就是 $k$。`,
              ],
              [`\\frac{1}{2} \\cdot ${b} \\cdot k = ${area}`, `k = ${y}`],
            ],
          ],
          [
            `With $k = ${y}$, the area is $\\frac{1}{2} \\cdot ${b} \\cdot ${y} = ${area}$, as given.`,
            `$k = ${y}$ 时，面积是 $\\frac{1}{2} \\cdot ${b} \\cdot ${y} = ${area}$，与题设一致。`,
          ],
          (v) => [
            `A height of ${v} would give an area of ${(b * v) / 2}, not ${area}.`,
            `高为 ${v} 时面积是 ${(b * v) / 2}，而不是 ${area}。`,
          ],
        );
      },
    ),
  ],
  "finding-angles-from-linear-pairs-and-adjacent-angles": [
    skill(
      "vertical-angles-from-expressions",
      ["Vertical angles from expressions", "由式子求对顶角"],
      [
        "Vertical angles are equal, unlike a linear pair, which adds up to 180 degrees. So set the two expressions equal to each other, solve for $x$, and substitute back to find the angle.\n\n> **Watch out.** Solving for $x$ is not the end; the question asks for the angle. If $(2x + 10)^{\\circ}$ and $(3x - 5)^{\\circ}$ are vertical angles, then $x = 15$, and each angle is $40^{\\circ}$.",
        "对顶角相等，这与和为 180 度的邻补角不同。所以令两个式子相等，解出 $x$，再代回去求角。\n\n> **注意。** 解出 $x$ 还没结束，题目问的是角。若 $(2x + 10)^{\\circ}$ 与 $(3x - 5)^{\\circ}$ 是对顶角，则 $x = 15$，而每个角是 $40^{\\circ}$。",
      ],
      (rng) => {
        const x = rng.int(3, 25);
        const a = rng.int(2, 5);
        const c = a + rng.int(1, 3);
        const angle = rng.int(c * x + 1, Math.max(c * x + 2, 170));
        const ea = `${a}x${signed(angle - a * x)}`;
        const ec = `${c}x${signed(angle - c * x)}`;
        return wholeWhy(
          [
            `Two vertical angles measure $(${a}x${signed(angle - a * x)})^{\\circ}$ and $(${c}x${signed(angle - c * x)})^{\\circ}$. What is the measure of each, in degrees?`,
            `两个对顶角的度数是 $(${a}x${signed(angle - a * x)})^{\\circ}$ 和 $(${c}x${signed(angle - c * x)})^{\\circ}$。每个角多少度？`,
          ],
          angle,
          [
            [
              x,
              `${x} is the value of $x$, not the angle. Substitute it back: $${a} \\cdot ${x}${signed(angle - a * x)} = ${angle}$.`,
              `${x} 是 $x$ 的值，不是角。要代回去：$${a} \\cdot ${x}${signed(angle - a * x)} = ${angle}$。`,
            ],
            [
              180 - angle,
              `This is the angle next to them, which forms a linear pair with each. Vertical angles are equal to each other, not supplementary.`,
              `这是与它们相邻、构成邻补角的那个角。对顶角彼此相等，而不是互补。`,
            ],
            [
              2 * angle,
              `This adds the two vertical angles. Each one measures ${angle} degrees.`,
              `这里把两个对顶角相加了。每个角是 ${angle} 度。`,
            ],
          ],
          [
            [
              ["Set the angles equal", "令两角相等"],
              ["Vertical angles are equal.", "对顶角相等。"],
              [`${ea} = ${ec}`, `${angle - a * x - (angle - c * x)} = ${c - a}x`, `x = ${x}`],
            ],
            [
              ["Substitute back", "代回求角"],
              [`$${a} \\cdot ${x}${signed(angle - a * x)} = ${angle}$.`, `$${a} \\cdot ${x}${signed(angle - a * x)} = ${angle}$。`],
            ],
          ],
          [
            `The other expression gives the same angle: $${c} \\cdot ${x}${signed(angle - c * x)} = ${angle}$.`,
            `另一个式子给出同一个角：$${c} \\cdot ${x}${signed(angle - c * x)} = ${angle}$。`,
          ],
          (v) => [`Each vertical angle measures ${angle} degrees, not ${v}.`, `每个对顶角是 ${angle} 度，而不是 ${v}。`],
        );
      },
    ),
  ],
  "finding-equations-of-translated-functions": [
    skill(
      "where-a-point-moves",
      ["Where a point moves", "点移到哪里"],
      [
        "In $g(x) = f(x - h) + k$, each point of the graph of $f$ moves $h$ units right and $k$ units up. So add $h$ to the input and $k$ to the output of any known point.\n\n> **Watch out.** The shift inside moves the opposite way to its sign: $f(x - 3)$ moves the graph $3$ to the right, so the input grows by $3$.",
        "在 $g(x) = f(x - h) + k$ 中，$f$ 图象上每个点向右移 $h$ 个单位，向上移 $k$ 个单位。所以把已知点的输入加 $h$，输出加 $k$。\n\n> **注意。** 括号里的平移方向与符号相反：$f(x - 3)$ 使图象向右移 $3$，所以输入增加 $3$。",
      ],
      (rng) => {
        const a = nz(rng, 9);
        const b = nz(rng, 9);
        const h = nz(rng, 7);
        const k = nz(rng, 7);
        const inside = `x ${h < 0 ? "+" : "-"} ${Math.abs(h)}`;
        return reasoned(
          chooseFilled(
            rng,
            [
              `The point $(${a}, ${b})$ is on the graph of $f$. Which point must be on the graph of $g(x) = f(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})${signed(k)}$?`,
              `点 $(${a}, ${b})$ 在 $f$ 的图象上。哪个点一定在 $g(x) = f(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})${signed(k)}$ 的图象上？`,
            ],
            `(${a + h}, ${b + k})`,
            [`(${a - h}, ${b + k})`, `(${a + h}, ${b - k})`, `(${a - h}, ${b - k})`],
            walked(
              [
                [
                  ["Read the shifts", "读出平移"],
                  [
                    `$f(${inside})$ moves the graph $${Math.abs(h)}$ ${h > 0 ? "right" : "left"}, and $${signed(k).trim()}$ outside moves it $${Math.abs(k)}$ ${k > 0 ? "up" : "down"}.`,
                    `$f(${inside})$ 使图象向${h > 0 ? "右" : "左"}移 $${Math.abs(h)}$，外面的 $${signed(k).trim()}$ 使它向${k > 0 ? "上" : "下"}移 $${Math.abs(k)}$。`,
                  ],
                ],
                [
                  ["Move the point", "移动这个点"],
                  [`Add $${h}$ to the input and $${k}$ to the output:`, `输入加 $${h}$，输出加 $${k}$：`],
                  [`(${a}${signed(h)}, ${b}${signed(k)}) = (${a + h}, ${b + k})`],
                ],
              ],
              [
                `$g(${a + h}) = f(${a + h}${signed(-h)})${signed(k)} = f(${a})${signed(k)} = ${b}${signed(k)} = ${b + k}$.`,
                `$g(${a + h}) = f(${a + h}${signed(-h)})${signed(k)} = f(${a})${signed(k)} = ${b}${signed(k)} = ${b + k}$。`,
              ],
            ),
          ),
          [
            [
              `$(${a - h}, ${b + k})$`,
              `This moves the input the wrong way. $f(${inside})$ adds $${h}$ to the input.`,
              `这里输入移动的方向反了。$f(${inside})$ 使输入加上 $${h}$。`,
            ],
            [
              `$(${a + h}, ${b - k})$`,
              `This moves the output the wrong way. The $${signed(k).trim()}$ outside adds $${k}$ to the output.`,
              `这里输出移动的方向反了。外面的 $${signed(k).trim()}$ 使输出加上 $${k}$。`,
            ],
            [`$(${a - h}, ${b - k})$`, "This moves both the input and the output the wrong way.", "这里输入和输出移动的方向都反了。"],
          ],
        );
      },
    ),
  ],
  "finding-ones-digits-of-powers": [
    skill(
      "counting-powers-with-a-given-digit",
      ["Counting powers with a given digit", "数个位相同的幂"],
      [
        "Ones digits of powers repeat in a cycle, usually of length 4. So count how many complete cycles fit in the range, and then check the leftover exponents one by one.\n\n> **Watch out.** Do not forget the last, incomplete cycle. The ones digits of $3^{n}$ cycle $3, 9, 7, 1$; from $n = 1$ to $10$ the digit $3$ appears at $n = 1, 5, 9$, which is $3$ times, not the $2$ that $10 \\div 4$ rounded down gives.",
        "幂的个位数按周期循环，周期通常是 4。所以数范围内有多少个完整的周期，再逐个检查剩下的指数。\n\n> **注意。** 别忘了最后不完整的周期。$3^{n}$ 的个位 $3, 9, 7, 1$ 循环；$n$ 从 1 到 10 时个位为 $3$ 的是 $n = 1, 5, 9$，共 $3$ 个，而不是 $\\frac{10}{4}$ 取整得到的 $2$ 个。",
      ],
      (rng) => {
        const b = rng.pick([2, 3, 7, 8]);
        const m = rng.int(1, 4);
        const d = b ** m % 10;
        const n = rng.int(10, 200);
        let count = 0;
        let v = 1;
        for (let i = 1; i <= n; i++) {
          v = (v * b) % 10;
          if (v === d) count++;
        }
        const cycle = [1, 2, 3, 4].map((i) => b ** i % 10);
        const last = m + 4 * (count - 1);
        const list =
          count <= 4 ? Array.from({ length: count }, (_, i) => m + 4 * i).join(", ") : `${m}, ${m + 4}, ${m + 8}, \\ldots, ${last}`;
        return wholeWhy(
          [
            `For how many whole numbers $n$ from 1 to ${n} does $${b}^{n}$ have a ones digit of ${d}?`,
            `在 1 到 ${n} 的整数 $n$ 中，有多少个使 $${b}^{n}$ 的个位数是 ${d}？`,
          ],
          count,
          [
            [
              Math.floor(n / 2),
              `This counts every other exponent. The ones digits repeat every 4 exponents, not every 2.`,
              `这里每隔一个指数算一次。个位数是每 4 个指数一循环，不是每 2 个。`,
            ],
            [
              n,
              `${n} counts every exponent, but only one exponent in each cycle of 4 gives ${d}.`,
              `${n} 把每个指数都算上了，但每 4 个一循环中只有一个指数的个位是 ${d}。`,
            ],
            [
              count + 1,
              `This counts one exponent too many. The last exponent with digit ${d} is ${last}, and the next, ${last + 4}, is past ${n}.`,
              `这里多算了一个。个位为 ${d} 的最后一个指数是 ${last}，下一个 ${last + 4} 已超过 ${n}。`,
            ],
          ],
          [
            [
              ["Find the cycle", "找出循环"],
              [
                `The ones digits of $${b}, ${b}^{2}, ${b}^{3}, ${b}^{4}$ are $${cycle.join(", ")}$, and then they repeat. The digit ${d} appears at $n = ${m}$, then every 4 exponents.`,
                `$${b}, ${b}^{2}, ${b}^{3}, ${b}^{4}$ 的个位是 $${cycle.join(", ")}$，之后重复。个位 ${d} 出现在 $n = ${m}$，之后每隔 4 个指数出现一次。`,
              ],
            ],
            [
              ["Count the exponents", "数指数"],
              [
                `The exponents are $${list}$, and $\\frac{${last} - ${m}}{4} + 1 = ${count}$.`,
                `这些指数是 $${list}$，共 $\\frac{${last} - ${m}}{4} + 1 = ${count}$ 个。`,
              ],
            ],
          ],
          [
            `The last exponent ${last} is at most ${n}, and the next one, ${last + 4}, is greater than ${n}, so none is missed.`,
            `最后一个指数 ${last} 不超过 ${n}，下一个 ${last + 4} 大于 ${n}，所以没有漏数。`,
          ],
          (v) => [
            `The exponents with digit ${d} run from ${m} to ${last} in steps of 4, which is ${count} of them, not ${v}.`,
            `个位为 ${d} 的指数从 ${m} 到 ${last}，每次加 4，共 ${count} 个，而不是 ${v} 个。`,
          ],
        );
      },
    ),
  ],
  "finding-terms-and-infinite-sums-of-geometric-sequences": [
    skill(
      "the-ratio-from-the-sum",
      ["The ratio from the sum", "由和求公比"],
      [
        "The formula for an infinite sum links three quantities: the first term, the ratio and the sum. Given the first term and the sum, solve $S(1 - r) = a$ for the ratio.\n\n> **Watch out.** $\\frac{a}{S}$ is $1 - r$, not $r$. With first term $6$ and sum $8$, $1 - r = \\frac{3}{4}$, so $r = \\frac{1}{4}$, not $\\frac{3}{4}$.",
        "无穷级数和的公式联系着三个量：首项、公比和总和。已知首项和总和时，由 $S(1 - r) = a$ 解出公比。\n\n> **注意。** $\\frac{a}{S}$ 是 $1 - r$，不是 $r$。首项 $6$、和 $8$ 时，$1 - r = \\frac{3}{4}$，所以 $r = \\frac{1}{4}$，而不是 $\\frac{3}{4}$。",
      ],
      (rng) => {
        const q = rng.int(3, 12);
        const p = rng.int(1, q - 1);
        const k = rng.int(2, 8);
        const s = q * k;
        const a = (q - p) * k;
        const r = Q.of(p, q).toLatex();
        const oneMinus = Q.of(a, s).toLatex();
        return rationalWhy(
          [
            `An infinite geometric series has first term ${a} and sum ${s}. What is its common ratio?`,
            `无穷等比级数的首项是 ${a}，和是 ${s}。公比是多少？`,
          ],
          Q.of(p, q),
          [
            [
              Q.of(a, s),
              `$${oneMinus}$ is $\\frac{a}{S} = 1 - r$. Subtract it from 1 to find $r$.`,
              `$${oneMinus}$ 是 $\\frac{a}{S} = 1 - r$，要用 1 减去它才得到 $r$。`,
            ],
            [
              Q.of(q, q + p),
              `With this ratio the sum would be $\\frac{${a}}{1 - ${Q.of(q, q + p).toLatex()}}$, not ${s}. Solve $S(1 - r) = a$ instead.`,
              `用这个公比，和会是 $\\frac{${a}}{1 - ${Q.of(q, q + p).toLatex()}}$，而不是 ${s}。应解 $S(1 - r) = a$。`,
            ],
            [
              Q.of(s - a, a),
              `This divides $S - a$ by the first term. Dividing by the sum gives $r = \\frac{S - a}{S}$.`,
              `这里把 $S - a$ 除以了首项。应除以总和：$r = \\frac{S - a}{S}$。`,
            ],
          ],
          [
            [
              ["Use the sum formula", "用求和公式"],
              ["", ""],
              [`\\frac{${a}}{1 - r} = ${s}`, `1 - r = \\frac{${a}}{${s}} = ${oneMinus}`],
            ],
            [
              ["Solve for r", "解出 r"],
              [`$r = 1 - ${oneMinus} = ${r}$.`, `$r = 1 - ${oneMinus} = ${r}$。`],
            ],
          ],
          [
            `Since $|r| < 1$, the series has a sum, and $${a} \\div \\left(1 - ${r}\\right) = ${a} \\div ${oneMinus} = ${s}$.`,
            `因为 $|r| < 1$，级数有和，且 $${a} \\div \\left(1 - ${r}\\right) = ${a} \\div ${oneMinus} = ${s}$。`,
          ],
        );
      },
    ),
  ],
  "finding-the-area-covered-by-crossing-rectangular-strips": [
    skill(
      "the-width-from-the-area-left",
      ["The width from the area left", "由剩余面积求宽度"],
      [
        "Crossing strips of the same width leave pieces that fit together into a rectangle whose sides are each reduced by that width. So try the factor pairs of the area left, or solve the quadratic.\n\n> **Watch out.** Each side loses one path width, not two. A $10$ m by $8$ m garden with paths $2$ m wide leaves $(10 - 2)(8 - 2) = 48$ square meters, not $(10 - 4)(8 - 4) = 24$.",
        "宽度相同的十字形小路留下的部分可以拼成一个长方形，每边都减少这个宽度。所以可以试剩余面积的因数对，或者解二次方程。\n\n> **注意。** 每边只减少一个路宽，不是两个。$10$ 米乘 $8$ 米、路宽 $2$ 米时，剩余面积是 $(10 - 2)(8 - 2) = 48$，而不是 $(10 - 4)(8 - 4) = 24$。",
      ],
      (rng) => {
        const w = rng.int(1, 6);
        const a = rng.int(3, 20);
        const b = rng.int(3, 20);
        const [L, W] = [a + w, b + w];
        return wholeWhy(
          [
            `A garden ${a + w} m by ${b + w} m has two crossing paths of the same width, each running parallel to a side and across the whole garden. The area left is ${a * b} square meters. How wide are the paths?`,
            `长 ${a + w} 米、宽 ${b + w} 米的花园有两条宽度相同的十字形小路，分别平行于一边并贯穿花园。剩余面积是 ${a * b} 平方米。路有多宽？`,
          ],
          w,
          [
            [
              2 * w,
              `With paths ${2 * w} m wide, the area left would be $(${L} - ${2 * w})(${W} - ${2 * w}) = ${(L - 2 * w) * (W - 2 * w)}$, not ${a * b}.`,
              `路宽 ${2 * w} 米时，剩余面积是 $(${L} - ${2 * w})(${W} - ${2 * w}) = ${(L - 2 * w) * (W - 2 * w)}$，不是 ${a * b}。`,
            ],
            [
              w + 1,
              `With paths ${w + 1} m wide, the area left would be $(${L} - ${w + 1})(${W} - ${w + 1}) = ${(L - w - 1) * (W - w - 1)}$, not ${a * b}.`,
              `路宽 ${w + 1} 米时，剩余面积是 $(${L} - ${w + 1})(${W} - ${w + 1}) = ${(L - w - 1) * (W - w - 1)}$，不是 ${a * b}。`,
            ],
            [
              a + b + 2 * w - 1,
              `A path ${a + b + 2 * w - 1} m wide would be wider than the garden itself, which is only ${Math.max(L, W)} m across at most.`,
              `${a + b + 2 * w - 1} 米宽的路比花园本身还宽，花园最长的一边也只有 ${Math.max(L, W)} 米。`,
            ],
          ],
          [
            [
              ["Fit the pieces together", "把剩余部分拼起来"],
              [
                `The pieces left make a rectangle $(${L} - x)$ by $(${W} - x)$, where $x$ is the path width.`,
                `剩余部分拼成长 $(${L} - x)$、宽 $(${W} - x)$ 的长方形，$x$ 是路宽。`,
              ],
            ],
            [
              ["Solve", "求解"],
              ["", ""],
              [`(${L} - x)(${W} - x) = ${a * b}`, `x^{2} - ${L + W}x + ${L * W - a * b} = 0`, `(x - ${w})(x - ${L + W - w}) = 0`],
            ],
            [
              ["Choose the sensible root", "取合理的根"],
              [`$x = ${L + W - w}$ is wider than the garden, so $x = ${w}$.`, `$x = ${L + W - w}$ 比花园还宽，所以 $x = ${w}$。`],
            ],
          ],
          [
            `$(${L} - ${w})(${W} - ${w}) = ${a} \\times ${b} = ${a * b}$, the area left.`,
            `$(${L} - ${w})(${W} - ${w}) = ${a} \\times ${b} = ${a * b}$，正是剩余面积。`,
          ],
          (v) => [
            `With paths ${v} m wide, the area left would be ${(L - v) * (W - v)}, not ${a * b}.`,
            `路宽 ${v} 米时，剩余面积是 ${(L - v) * (W - v)}，不是 ${a * b}。`,
          ],
        );
      },
    ),
  ],
  "finding-the-length-of-a-trapezoid-midsegment": [
    skill(
      "a-midsegment-with-expressions",
      ["A midsegment with expressions", "含式子的中位线"],
      [
        "The midsegment is the average of the bases even when they are written with a variable. So add the two expressions, divide by 2, set the result equal to the midsegment, and solve.\n\n> **Watch out.** The midsegment is half the sum of the bases, not the sum. With bases $x + 2$ and $3x + 6$ and midsegment $12$, $\\frac{4x + 8}{2} = 12$ gives $x = 4$; setting $4x + 8 = 12$ would give $x = 1$.",
        "即使两底含变量，中位线仍是两底的平均数。所以把两个式子相加，除以 2，令结果等于中位线，再求解。\n\n> **注意。** 中位线是两底之和的一半，不是两底之和。两底为 $x + 2$ 和 $3x + 6$、中位线为 $12$ 时，$\\frac{4x + 8}{2} = 12$，得 $x = 4$；若令 $4x + 8 = 12$，会得到 $x = 1$。",
      ],
      (rng) => {
        const x = rng.int(2, 20);
        const a = rng.int(1, 12);
        const b = a + 2 * rng.int(0, 6);
        const m = 2 * x + (a + b) / 2;
        const s = a + b;
        return wholeWhy(
          [
            `A trapezoid has bases of length $x + ${a}$ and $3x + ${b}$, and its midsegment has length ${m}. What is $x$?`,
            `梯形的两底长为 $x + ${a}$ 和 $3x + ${b}$，中位线长 ${m}。$x$ 是多少？`,
          ],
          x,
          [
            [2 * x, `${2 * x} is $2x$. Divide by 2 once more to find $x$.`, `${2 * x} 是 $2x$，还要再除以 2 才得到 $x$。`],
            [
              m - a - b > 0 ? m - a - b : x + 1,
              m - a - b > 0
                ? `This subtracts the constants from the midsegment without halving their sum or dividing by the coefficient of $x$.`
                : `Halving the sum of the bases gives $x = ${x}$, not ${x + 1}.`,
              m - a - b > 0
                ? `这里直接用中位线减去常数，既没有把常数之和减半，也没有除以 $x$ 的系数。`
                : `把两底之和减半得 $x = ${x}$，而不是 ${x + 1}。`,
            ],
            [x + a, `${x + a} is the shorter base, $x + ${a}$, not $x$.`, `${x + a} 是较短的底 $x + ${a}$，不是 $x$。`],
          ],
          [
            [
              ["Add the bases", "两底相加"],
              [`$(x + ${a}) + (3x + ${b}) = 4x + ${s}$.`, `$(x + ${a}) + (3x + ${b}) = 4x + ${s}$。`],
            ],
            [
              ["Halve and solve", "取一半并求解"],
              ["", ""],
              [`\\frac{4x + ${s}}{2} = ${m}`, `2x + ${s / 2} = ${m}`, `2x = ${2 * x}`, `x = ${x}`],
            ],
          ],
          [
            `The bases are ${x + a} and ${3 * x + b}, and their average is $\\frac{${x + a} + ${3 * x + b}}{2} = ${m}$, the midsegment.`,
            `两底是 ${x + a} 和 ${3 * x + b}，平均数是 $\\frac{${x + a} + ${3 * x + b}}{2} = ${m}$，正是中位线。`,
          ],
          (v) => [
            `With $x = ${v}$, the midsegment would be ${2 * v + s / 2}, not ${m}.`,
            `若 $x = ${v}$，中位线会是 ${2 * v + s / 2}，而不是 ${m}。`,
          ],
        );
      },
    ),
  ],
  "fitting-quadratic-functions-to-data-using-vertex-form": [
    skill(
      "the-matching-point-by-symmetry",
      ["The matching point by symmetry", "由对称找对应点"],
      [
        "A parabola is symmetric about the vertical line through its vertex. So a data point on one side has a matching point at the same height, the same distance away on the other side.\n\n> **Watch out.** Reflect across the axis $x = h$, not across the $y$-axis. The match of $x = h + d$ is $h - d$, not $-(h + d)$.",
        "抛物线关于过顶点的竖直线对称。所以一侧的数据点在另一侧有一个高度相同、距离相等的对应点。\n\n> **注意。** 要关于对称轴 $x = h$ 对称，而不是关于 $y$ 轴。$x = h + d$ 的对应点是 $h - d$，不是 $-(h + d)$。",
      ],
      (rng) => {
        const h = rng.int(-8, 12);
        const d = nz(rng, 9);
        const a = nz(rng, 4);
        const k = rng.int(-9, 30);
        const y = k + a * d * d;
        const near = (v: number) =>
          [
            `$x = ${v}$ is $${Math.abs(v - h)}$ from the axis, not $${Math.abs(d)}$, so it is not at the same height.`,
            `$x = ${v}$ 到对称轴的距离是 $${Math.abs(v - h)}$，不是 $${Math.abs(d)}$，所以高度不同。`,
          ] as const;
        return wholeWhy(
          [
            `A quadratic model has its vertex at $(${h}, ${k})$ and passes through $(${h + d}, ${k + a * d * d})$. At what other $x$ does the model give $y = ${k + a * d * d}$?`,
            `二次模型的顶点是 $(${h}, ${k})$，经过 $(${h + d}, ${k + a * d * d})$。在另外哪个 $x$ 处模型给出 $y = ${k + a * d * d}$？`,
          ],
          h - d,
          [
            [
              h,
              `This is the axis itself. Only the vertex sits on it, at height $${k}$.`,
              `这是对称轴本身。只有顶点在它上面，高度是 $${k}$。`,
            ],
            [
              h + 2 * d,
              "This goes on past the given point. The match is on the other side of the axis.",
              "这是越过已知点继续走了。对应点在对称轴的另一侧。",
            ],
            [
              -h - d,
              "This reflects across the $y$-axis instead of across the axis of the parabola.",
              "这是关于 $y$ 轴对称，而不是关于抛物线的对称轴。",
            ],
          ],
          [
            [
              ["Find the distance to the axis", "求到对称轴的距离"],
              [`The axis is $x = ${h}$:`, `对称轴是 $x = ${h}$：`],
              [`${h + d} - ${pn(h)} = ${d}`],
            ],
            [
              ["Go the same distance the other way", "向另一侧走同样的距离"],
              ["The matching point is as far from the axis on the other side:", "对应点在另一侧，到对称轴的距离相同："],
              [`${h} - ${pn(d)} = ${h - d}`],
            ],
          ],
          [
            `The model is $y = a(x - h)^{2} + k$ with $a = ${a}$. At $x = ${h - d}$ it gives $${a === 1 ? "" : `${a} \\times `}(${-d})^{2}${signed(k)} = ${y}$.`,
            `模型是 $y = a(x - h)^{2} + k$，其中 $a = ${a}$。$x = ${h - d}$ 时得 $${a === 1 ? "" : `${a} \\times `}(${-d})^{2}${signed(k)} = ${y}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "forming-related-conditional-statements": [
    skill(
      "a-counterexample-to-the-converse",
      ["A counterexample to the converse", "逆命题的反例"],
      [
        'A true statement can have a false converse. To show this, find a case where the old conclusion holds but the old hypothesis does not, which is a counterexample to the converse.\n\n> **Watch out.** A counterexample must meet the condition of the converse. For "If a number is a multiple of $3$, then it is a multiple of $6$," the counterexample must be a multiple of $3$ but not of $6$, such as $9$; $7$ is not a multiple of $3$, so it is no counterexample.',
        "真命题的逆命题可能是假的。要说明这一点，就找一个原结论成立而原假设不成立的例子，它就是逆命题的反例。\n\n> **注意。** 反例必须满足逆命题的条件。“如果是 $3$ 的倍数，那么是 $6$ 的倍数”的反例要是 $3$ 的倍数而不是 $6$ 的倍数，比如 $9$；$7$ 不是 $3$ 的倍数，不能作反例。",
      ],
      (rng) => {
        const k = rng.pick([2, 3, 4, 5, 6, 7]);
        const a = rng.pick([2, 3, 4, 5]);
        const big = a * k;
        const m = 2 * a * rng.int(1, 6) + 1;
        const yes = k * m;
        const notK = big * rng.int(2, 9) + 1;
        const both = big * rng.int(2, 9);
        const c = yes % big === 0 ? yes + k : yes;
        const r = c % big;
        const both2 = both * 2;
        return reasoned(
          chooseFilled(
            rng,
            [
              `The statement "If a whole number is a multiple of ${big}, then it is a multiple of ${k}" is true. Which number shows that its converse is false?`,
              `命题“如果一个整数是 ${big} 的倍数，那么它是 ${k} 的倍数”是真命题。哪个数说明它的逆命题是假的？`,
            ],
            `${yes % big === 0 ? yes + k : yes}`,
            [`${both}`, `${notK}`, `${both * 2}`],
            [
              `**Step 1: State the converse.** The converse is "If a whole number is a multiple of ${k}, then it is a multiple of ${big}." A counterexample must be a multiple of ${k} that is not a multiple of ${big}.\n\n**Step 2: Test the choice.** $${c} = ${k} \\times ${c / k}$ is a multiple of ${k}, but $${c} = ${big} \\times ${Math.floor(c / big)} + ${r}$ leaves a remainder of ${r} when divided by ${big}. So ${c} shows the converse is false.\n\n**Check.** $${both} = ${big} \\times ${both / big}$ and $${both2} = ${big} \\times ${both2 / big}$ are multiples of ${big}, so they agree with the converse, and ${notK} is not a multiple of ${k}, so the converse says nothing about it.`,
              `**第一步：写出逆命题。** 逆命题是“如果一个整数是 ${k} 的倍数，那么它是 ${big} 的倍数”。反例必须是 ${k} 的倍数而不是 ${big} 的倍数。\n\n**第二步：检验选项。** $${c} = ${k} \\times ${c / k}$ 是 ${k} 的倍数，但 $${c} = ${big} \\times ${Math.floor(c / big)} + ${r}$，除以 ${big} 余 ${r}。所以 ${c} 说明逆命题是假的。\n\n**检验。** $${both} = ${big} \\times ${both / big}$ 和 $${both2} = ${big} \\times ${both2 / big}$ 都是 ${big} 的倍数，符合逆命题；${notK} 不是 ${k} 的倍数，逆命题对它没有断言。`,
            ],
          ),
          [
            [
              `$${both}$`,
              `${both} is a multiple of ${big}, so it agrees with the converse instead of breaking it.`,
              `${both} 是 ${big} 的倍数，它符合逆命题，而不是推翻它。`,
            ],
            [
              `$${notK}$`,
              `${notK} is not a multiple of ${k}, so it does not meet the condition of the converse and cannot be a counterexample.`,
              `${notK} 不是 ${k} 的倍数，不满足逆命题的条件，不能作反例。`,
            ],
            [
              `$${both2}$`,
              `${both2} is a multiple of ${big}, so it agrees with the converse instead of breaking it.`,
              `${both2} 是 ${big} 的倍数，它符合逆命题，而不是推翻它。`,
            ],
          ],
        );
      },
    ),
  ],
  "fractions-of-fractions-with-algebraic-expressions": [
    skill(
      "a-sum-on-top-of-a-fraction",
      ["A sum on top of a fraction", "分子是和的繁分式"],
      [
        "Combine the fractions in the top first, since they share a denominator. Then dividing by the bottom fraction is multiplying by its reciprocal, and the common letter cancels.\n\n> **Watch out.** Dividing by $\\frac{c}{x}$ means multiplying by $\\frac{x}{c}$. Do not flip the top fraction instead.",
        "先合并分子中的分数，因为它们的分母相同。然后除以下面的分数就是乘它的倒数，相同的字母约去。\n\n> **注意。** 除以 $\\frac{c}{x}$ 就是乘以 $\\frac{x}{c}$。不要把上面的分数倒过来。",
      ],
      (rng) => {
        const [a, b, c] = [rng.int(1, 12), rng.int(1, 12), rng.int(2, 12)];
        const answer = Q.of(a + b, c);
        const reduced = answer.toLatex() === `\\frac{${a + b}}{${c}}` ? "" : ` = ${answer.toLatex()}`;
        return rationalWhy(
          [
            `For $x \\ne 0$, simplify $\\frac{\\frac{${a}}{x} + \\frac{${b}}{x}}{\\frac{${c}}{x}}$.`,
            `当 $x \\ne 0$ 时，化简 $\\frac{\\frac{${a}}{x} + \\frac{${b}}{x}}{\\frac{${c}}{x}}$。`,
          ],
          answer,
          [
            [Q.of(c, a + b), "This turns the answer upside down. The sum on top stays on top.", "这里把结果颠倒了。上面的和仍在分子上。"],
            [
              Q.of(a * b, c),
              `This multiplies $${a}$ and $${b}$. The fractions on top add.`,
              `这里把 $${a}$ 和 $${b}$ 相乘了。上面的分数要相加。`,
            ],
            [Q.of(a + b + c, c), `This adds $${c}$ to the top instead of dividing by it.`, `这里把 $${c}$ 加到分子上，而不是除以它。`],
          ],
          [
            [
              ["Combine the top", "合并分子"],
              ["The fractions on top share the denominator $x$:", "分子中的分数分母都是 $x$："],
              [`\\frac{${a}}{x} + \\frac{${b}}{x} = \\frac{${a + b}}{x}`],
            ],
            [
              ["Multiply by the reciprocal", "乘以倒数"],
              [
                `Dividing by $\\frac{${c}}{x}$ is multiplying by $\\frac{x}{${c}}$, and $x$ cancels:`,
                `除以 $\\frac{${c}}{x}$ 就是乘以 $\\frac{x}{${c}}$，$x$ 约去：`,
              ],
              [`\\frac{${a + b}}{x} \\times \\frac{x}{${c}} = \\frac{${a + b}}{${c}}${reduced}`],
            ],
          ],
          [
            `Take $x = 1$: the expression is $\\frac{${a} + ${b}}{${c}} = \\frac{${a + b}}{${c}}$.`,
            `取 $x = 1$：式子等于 $\\frac{${a} + ${b}}{${c}} = \\frac{${a + b}}{${c}}$。`,
          ],
        );
      },
    ),
  ],
  "identifying-impossible-cases-of-symbolic-quotients": [
    skill(
      "a-value-a-simplified-quotient-skips",
      ["A value a simplified quotient skips", "化简后的商取不到的值"],
      [
        "Cancelling a factor gives a simpler expression, but the original still forbids the cancelled value. So the output at that forbidden input is a value the original quotient can never take.\n\n> **Watch out.** The question asks for the output that is skipped, not the input that is forbidden. $\\frac{x^{2} - 9}{x - 3}$ is not defined at $x = 3$, and the value it never takes is $3 + 3 = 6$, not $3$.",
        "约去因式得到较简单的式子，但原式仍不允许被约去的那个值。所以在这个被禁止的输入处的输出，是原来的商永远取不到的值。\n\n> **注意。** 题目问的是取不到的输出，而不是被禁止的输入。$\\frac{x^{2} - 9}{x - 3}$ 在 $x = 3$ 处无定义，它取不到的值是 $3 + 3 = 6$，而不是 $3$。",
      ],
      (rng) => {
        const k = nz(rng, 20);
        const inner = k < 0 ? `x + ${-k}` : `x - ${k}`;
        return wholeWhy(
          [
            `What single value can $\\frac{x^{2} - ${k * k}}{${inner}}$ never take?`,
            `$\\frac{x^{2} - ${k * k}}{${inner}}$ 永远取不到的那一个值是多少？`,
          ],
          2 * k,
          [
            [
              k,
              `$x = ${k}$ is the input that is not allowed. The question asks for the output the quotient cannot reach, which is $${k}${signed(k)}$.`,
              `$x = ${k}$ 是不允许的输入。题目问的是商取不到的输出，即 $${k}${signed(k)}$。`,
            ],
            [
              -k,
              `At $x = ${-k}$ the quotient is defined, and it equals $${-k}${signed(k)} = 0$ there; ${-k} itself is reached at $x = ${-2 * k}$.`,
              `$x = ${-k}$ 时商有定义，值为 $${-k}${signed(k)} = 0$；而 ${-k} 本身在 $x = ${-2 * k}$ 处取到。`,
            ],
            [
              0,
              `The quotient is 0 at $x = ${-k}$, where the denominator is not zero, so 0 is reached.`,
              `商在 $x = ${-k}$ 处为 0，此时分母不为零，所以 0 能取到。`,
            ],
          ],
          [
            [
              ["Factor and cancel", "因式分解并约分"],
              ["", ""],
              [`\\frac{x^{2} - ${k * k}}{${inner}} = \\frac{(${inner})(x${signed(k)})}{${inner}} = x${signed(k)}`],
            ],
            [
              ["Find the skipped output", "求取不到的输出"],
              [
                `This holds for every $x$ except $x = ${k}$, where the original is not defined. There $x${signed(k)}$ would be $${k}${signed(k)} = ${2 * k}$, so the quotient never equals ${2 * k}.`,
                `除 $x = ${k}$ 外这对每个 $x$ 都成立，而原式在 $x = ${k}$ 处无定义。在那里 $x${signed(k)}$ 本应是 $${k}${signed(k)} = ${2 * k}$，所以商永远不等于 ${2 * k}。`,
              ],
            ],
          ],
          [
            `The simplified form $x${signed(k)}$ reaches ${2 * k} only at $x = ${k}$, and the original quotient has a zero denominator there, so no allowed input gives ${2 * k}.`,
            `化简式 $x${signed(k)}$ 只在 $x = ${k}$ 处等于 ${2 * k}，而原式在那里分母为零，所以没有允许的输入能得到 ${2 * k}。`,
          ],
          (v) => [
            `The quotient reaches ${v} at $x = ${v - k}$, so ${v} is not skipped.`,
            `商在 $x = ${v - k}$ 处取到 ${v}，所以 ${v} 并非取不到。`,
          ],
        );
      },
    ),
  ],
  "identifying-valid-outputs-of-factored-polynomials": [
    skill(
      "counting-integers-where-it-is-negative",
      ["Counting integers where it is negative", "数函数值为负的整数"],
      [
        "A quadratic with positive leading coefficient is negative only strictly between its zeros. So the integers where it is negative are those strictly inside the interval, leaving out both zeros.\n\n> **Watch out.** At the zeros the value is $0$, which is not negative. Leave both of them out of the count.",
        "首项系数为正的二次函数，只有在两个零点严格之间才为负。所以函数值为负的整数是严格位于区间内的整数，不包括两个零点。\n\n> **注意。** 零点处函数值是 $0$，不是负数。两个零点都不能算进去。",
      ],
      (rng) => {
        const a = rng.int(-12, 6);
        const b = a + rng.int(2, 20);
        const f = (p: number) => (p < 0 ? `(x + ${-p})` : p === 0 ? "x" : `(x - ${p})`);
        const answer = b - a - 1;
        const near = (v: number) =>
          [
            `This is not the count of $${a + 1}$ to $${b - 1}$, which is $${answer}$, not $${v}$.`,
            `这不是 $${a + 1}$ 到 $${b - 1}$ 的整数个数；它是 $${answer}$，不是 $${v}$。`,
          ] as const;
        return wholeWhy(
          [`For how many integers $x$ is $f(x) = ${f(a)}${f(b)}$ negative?`, `$f(x) = ${f(a)}${f(b)}$ 在多少个整数 $x$ 处为负？`],
          answer,
          [
            [b - a, "This counts one of the zeros, where $f(x) = 0$.", "这里算进了一个零点，那里 $f(x) = 0$。"],
            [
              b - a + 1,
              "This counts both zeros, where $f(x) = 0$ is not negative.",
              "这里两个零点都算进去了，而那里 $f(x) = 0$ 不是负数。",
            ],
            [b - a - 2, "This leaves out one integer too many from the inside.", "这里在区间内多去掉了一个整数。"],
          ],
          [
            [
              ["Find the zeros", "求零点"],
              [`$f(x) = 0$ at $x = ${a}$ and $x = ${b}$.`, `$f(x) = 0$ 的解是 $x = ${a}$ 和 $x = ${b}$。`],
            ],
            [
              ["Find where it is negative", "找出函数值为负的区间"],
              [
                "The parabola opens upward, so it is below zero only strictly between the zeros:",
                "抛物线开口向上，所以只有在两个零点严格之间才小于零：",
              ],
              [`${a} < x < ${b}`],
            ],
            [
              ["Count the integers", "数整数个数"],
              [`The integers run from $${a + 1}$ to $${b - 1}$:`, `整数从 $${a + 1}$ 到 $${b - 1}$：`],
              [`${b - 1} - ${pn(a + 1)} + 1 = ${answer}`],
            ],
          ],
          [
            `At $x = ${a + 1}$ the factors are $1$ and $${a + 1 - b}$, so $f(${a + 1}) = ${a + 1 - b} < 0$, while $f(${b + 1}) = ${b + 1 - a} > 0$.`,
            `$x = ${a + 1}$ 时两个因式是 $1$ 和 $${a + 1 - b}$，所以 $f(${a + 1}) = ${a + 1 - b} < 0$，而 $f(${b + 1}) = ${b + 1 - a} > 0$。`,
          ],
          near,
        );
      },
    ),
  ],
  "interpreting-coefficients-of-two-variable-equations": [
    skill(
      "the-most-of-one-quantity",
      ["The most of one quantity", "某一种的最大数量"],
      [
        "The largest amount of one quantity comes when the other is zero. Since real counts are whole numbers, divide the total by its coefficient and keep only the whole part.\n\n> **Watch out.** Round down, never up. Rounding up spends more than the total allows.",
        "当另一个量为零时，这个量最大。因为实际个数是整数，所以用总量除以它的系数，只取整数部分。\n\n> **注意。** 只能向下取整，不能向上取整。向上取整会超出总量。",
      ],
      (rng) => {
        const a = rng.int(3, 15);
        const b = rng.int(7, 40);
        const t = rng.int(100, 900);
        const answer = Math.floor(t / b);
        const near = (v: number) =>
          [
            `This is too many: $${b} \\times ${v} = ${b * v}$ is more than $${t}$.`,
            `这太多了：$${b} \\times ${v} = ${b * v}$ 超过了 $${t}$。`,
          ] as const;
        return wholeWhy(
          [
            `A customer buys $x$ small boxes and $y$ large boxes, where $${a}x + ${b}y \\le ${t}$ gives the budget. What is the greatest whole number of large boxes the customer can buy?`,
            `顾客买 $x$ 个小盒和 $y$ 个大盒，预算满足 $${a}x + ${b}y \\le ${t}$。顾客最多能买多少个大盒？`,
          ],
          answer,
          [
            [
              Math.floor(t / a),
              `This is the most small boxes. The large boxes are the ones with coefficient $${b}$.`,
              `这是小盒的最大数量。大盒对应的系数是 $${b}$。`,
            ],
            [answer + 1, ...near(answer + 1)],
            [
              Math.floor(t / (a + b)),
              "This buys as many small boxes as large ones. For the most large boxes, buy no small ones.",
              "这是让小盒和大盒一样多。要让大盒最多，就不买小盒。",
            ],
          ],
          [
            [
              ["Buy no small boxes", "不买小盒"],
              ["The budget goes furthest on large boxes when $x = 0$:", "$x = 0$ 时，预算全部用来买大盒："],
              [`${b}y \\le ${t}`],
            ],
            [
              ["Divide and round down", "相除并向下取整"],
              [`Divide by $${b}$. A count is a whole number, so keep the whole part:`, `两边除以 $${b}$。个数是整数，所以只取整数部分：`],
              [`y \\le \\frac{${t}}{${b}} \\quad y = ${answer}`],
            ],
          ],
          [
            `$${b} \\times ${answer} = ${b * answer}$ fits in $${t}$, but $${b} \\times ${answer + 1} = ${b * (answer + 1)}$ does not.`,
            `$${b} \\times ${answer} = ${b * answer}$ 不超过 $${t}$，而 $${b} \\times ${answer + 1} = ${b * (answer + 1)}$ 超过了。`,
          ],
          near,
        );
      },
    ),
  ],
  "interpreting-completed-two-way-tables": [
    skill(
      "a-percent-of-a-column",
      ["A percent of a column", "某一列中的百分比"],
      [
        'A percent of a column uses the column total as the whole, not the grand total. So find the entry in the row, divide by the column total, and multiply by 100.\n\n> **Watch out.** "Of the students who take the bus" makes the Bus column the whole, not the Grade 9 row. If the Bus column has $40$ students, $10$ of them in Grade 9, and Grade 9 has $25$ students, the answer is $\\frac{10}{40} = 25\\%$, not $\\frac{10}{25} = 40\\%$.',
        "某一列中的百分比以这一列的合计为整体，而不是总合计。所以找到该行的数，除以这一列的合计，再乘 100。\n\n> **注意。** “坐公交的学生中”指定了整体是公交这一列，而不是九年级这一行。若公交列合计 $40$、其中九年级 $10$ 人，而九年级共 $25$ 人，答案是 $\\frac{10}{40} = 25\\%$，而不是 $\\frac{10}{25} = 40\\%$。",
      ],
      (rng) => {
        const total = rng.pick([20, 25, 50, 100]);
        const a = rng.int(1, total - 1);
        const c = rng.int(5, 60);
        const d = rng.int(5, 60);
        const text = `$$\\begin{array}{c|cc|c} & \\text{Bus} & \\text{Car} & \\text{Total} \\\\ \\hline \\text{Grade 9} & ${a} & ${c} & ${a + c} \\\\ \\text{Grade 10} & ${total - a} & ${d} & ${total - a + d} \\\\ \\hline \\text{Total} & ${total} & ${c + d} & ${total + c + d} \\end{array}$$`;
        const textZh = text
          .replace("Bus", "公交")
          .replace("Car", "汽车")
          .replace("Total", "合计")
          .replace("Grade 9", "九年级")
          .replace("Grade 10", "十年级")
          .replace("Total", "合计")
          .replace("Total", "合计")
          .replace("Total", "合计");
        const pct = (a * 100) / total;
        return wholeWhy(
          [`What percent of the students who take the bus are in Grade 9?${text}`, `坐公交的学生中，九年级学生占百分之几？${textZh}`],
          (a * 100) / total,
          [
            [
              100 - pct,
              `${100 - pct}% is the share of bus riders in Grade 10, not Grade 9.`,
              `${100 - pct}% 是坐公交的十年级学生所占的比例，不是九年级。`,
            ],
            [
              a,
              `${a} is the number of Grade 9 bus riders, not a percent. Divide by the Bus total, ${total}.`,
              `${a} 是坐公交的九年级人数，不是百分比。要除以公交合计 ${total}。`,
            ],
            [
              Math.round((a * 100) / (a + c)),
              `This divides by the Grade 9 total, ${a + c}, which answers what percent of Grade 9 takes the bus. The whole here is the Bus column.`,
              `这里除以了九年级合计 ${a + c}，回答的是九年级中坐公交的比例。这里的整体是公交这一列。`,
            ],
          ],
          [
            [
              ["Choose the whole", "确定整体"],
              [
                `"Of the students who take the bus" makes the Bus column the whole: ${total} students.`,
                `“坐公交的学生中”说明整体是公交这一列：${total} 人。`,
              ],
            ],
            [
              ["Divide and convert", "相除并化成百分数"],
              [`$\\frac{${a}}{${total}} \\times 100 = ${pct}$, so ${pct}%.`, `$\\frac{${a}}{${total}} \\times 100 = ${pct}$，即 ${pct}%。`],
            ],
          ],
          [
            `${pct}% of the ${total} bus riders is $\\frac{${pct}}{100} \\times ${total} = ${a}$, the Grade 9 entry in the Bus column.`,
            `公交 ${total} 人的 ${pct}% 是 $\\frac{${pct}}{100} \\times ${total} = ${a}$，正是公交列中九年级的数。`,
          ],
          (v) => [`${a} of ${total} is ${pct}%, not ${v}%.`, `${total} 人中的 ${a} 人是 ${pct}%，而不是 ${v}%。`],
        );
      },
    ),
  ],
  "interpreting-descriptions-of-physical-phenomena": [
    skill(
      "the-time-to-reach-a-level",
      ["The time to reach a level", "达到某水平的时间"],
      [
        "A described model can be run backward. Write the amount as the start plus or minus the rate times the time, set it equal to the target, and solve for the time.\n\n> **Watch out.** Divide the amount that drains, not the amount left or the amount at the start. Draining from $100$ to $40$ liters at $5$ liters per minute takes $\\frac{100 - 40}{5} = 12$ minutes, not $\\frac{100}{5} = 20$.",
        "描述出的模型可以反过来用。把数量写成起始值加减速率乘时间，令它等于目标值，再解出时间。\n\n> **注意。** 要除的是排出的量，而不是剩下的或原有的量。从 $100$ 升排到 $40$ 升、每分钟 $5$ 升，用时 $\\frac{100 - 40}{5} = 12$ 分钟，而不是 $\\frac{100}{5} = 20$ 分钟。",
      ],
      (rng) => {
        const r = rng.int(2, 15);
        const t = rng.int(3, 40);
        const left = rng.int(5, 200);
        const full = left + r * t;
        return wholeWhy(
          [
            `A tank holds ${left + r * t} liters and drains at a constant ${r} liters per minute. After how many minutes does it hold ${left} liters?`,
            `水箱有 ${left + r * t} 升水，以每分钟 ${r} 升的恒定速度排水。多少分钟后还剩 ${left} 升？`,
          ],
          t,
          [
            [
              Math.floor(full / r),
              `This is about the time to drain all ${full} liters. Only ${full - left} liters drain before ${left} are left.`,
              `这大约是把 ${full} 升全部排完的时间。剩下 ${left} 升之前只排出了 ${full - left} 升。`,
            ],
            [
              t + r,
              `This adds the rate to the time. The rate is used as a divisor: $${full - left} \\div ${r}$.`,
              `这里把速率加到了时间上。速率应当作除数：$${full - left} \\div ${r}$。`,
            ],
            [r * t, `${r * t} is the number of liters drained, not the number of minutes.`, `${r * t} 是排出的升数，而不是分钟数。`],
          ],
          [
            [
              ["Write the model", "写出模型"],
              [`After $t$ minutes the tank holds $${full} - ${r}t$ liters.`, `$t$ 分钟后水箱有 $${full} - ${r}t$ 升。`],
            ],
            [
              ["Solve for the time", "解出时间"],
              ["", ""],
              [`${full} - ${r}t = ${left}`, `${r}t = ${full - left}`, `t = ${t}`],
            ],
          ],
          [
            `In ${t} minutes the tank drains $${r} \\times ${t} = ${r * t}$ liters, and $${full} - ${r * t} = ${left}$.`,
            `${t} 分钟排出 $${r} \\times ${t} = ${r * t}$ 升，$${full} - ${r * t} = ${left}$。`,
          ],
          (v) => [
            `After ${v} minutes the tank would hold ${full - r * v} liters, not ${left}.`,
            `${v} 分钟后水箱会剩 ${full - r * v} 升，而不是 ${left} 升。`,
          ],
        );
      },
    ),
  ],
  "interpreting-rates-of-change-of-physical-phenomena": [
    skill(
      "predicting-from-a-rate",
      ["Predicting from a rate", "由变化率预测"],
      [
        "A constant rate of change predicts later values from any known one. Multiply the rate by the time that has passed since the measurement, and add this change to the measured value.\n\n> **Watch out.** Count the time from the measurement, not from $0$. A reading of $50$ at $t = 3$ that changes by $2$ per minute is $50 + 2 \\cdot 7 = 64$ at $t = 10$, not $50 + 2 \\cdot 10 = 70$.",
        "恒定的变化率可以由任一已知值预测后来的值。用变化率乘从测量起经过的时间，再把这个变化量加到测量值上。\n\n> **注意。** 时间要从测量的时刻算起，而不是从 $0$ 算起。$t = 3$ 时为 $50$、每分钟变化 $2$，则 $t = 10$ 时是 $50 + 2 \\cdot 7 = 64$，而不是 $50 + 2 \\cdot 10 = 70$。",
      ],
      (rng) => {
        const r = nz(rng, 9);
        const t1 = rng.int(1, 10);
        const t2 = t1 + rng.int(2, 15);
        const v = rng.int(100, 300);
        const dt = t2 - t1;
        const ch = r * dt;
        return wholeWhy(
          [
            `A temperature measures ${v} degrees at $t = ${t1}$ minutes and changes at a constant ${r} degrees per minute. What does it measure at $t = ${t2}$?`,
            `某温度在 $t = ${t1}$ 分钟时是 ${v} 度，以每分钟 ${r} 度的恒定速率变化。在 $t = ${t2}$ 时是多少度？`,
          ],
          v + r * (t2 - t1),
          [
            [
              v + r * t2,
              `This counts ${t2} minutes from $t = 0$. The reading of ${v} is at $t = ${t1}$, so only ${dt} minutes pass.`,
              `这里从 $t = 0$ 算了 ${t2} 分钟。读数 ${v} 是在 $t = ${t1}$ 时测的，所以只经过了 ${dt} 分钟。`,
            ],
            [
              v - ch,
              `The sign of the change is reversed. A rate of ${r} degrees per minute changes the reading by $${ch}$ over ${dt} minutes.`,
              `变化量的符号反了。每分钟 ${r} 度的变化率在 ${dt} 分钟内使读数变化 $${ch}$。`,
            ],
            [v + r, `This adds the change for one minute only. ${dt} minutes pass.`, `这里只加了一分钟的变化量，实际经过了 ${dt} 分钟。`],
          ],
          [
            [
              ["Find the time that passes", "求经过的时间"],
              [
                `From $t = ${t1}$ to $t = ${t2}$ is $${t2} - ${t1} = ${dt}$ minutes.`,
                `从 $t = ${t1}$ 到 $t = ${t2}$ 经过 $${t2} - ${t1} = ${dt}$ 分钟。`,
              ],
            ],
            [
              ["Find the change", "求变化量"],
              [`$${pn(r)} \\cdot ${dt} = ${ch}$ degrees.`, `$${pn(r)} \\cdot ${dt} = ${ch}$ 度。`],
            ],
            [
              ["Add it to the reading", "加到读数上"],
              [`$${v} + ${pn(ch)} = ${v + ch}$.`, `$${v} + ${pn(ch)} = ${v + ch}$。`],
            ],
          ],
          [
            `Going back ${dt} minutes from $t = ${t2}$ undoes the change, and $${v + ch} - ${pn(ch)} = ${v}$ is the reading at $t = ${t1}$.`,
            `从 $t = ${t2}$ 倒推 ${dt} 分钟就抵消了变化，$${v + ch} - ${pn(ch)} = ${v}$ 正是 $t = ${t1}$ 时的读数。`,
          ],
          (u) => [
            `After ${dt} minutes at ${r} degrees per minute, the reading is ${v + ch}, not ${u}.`,
            `以每分钟 ${r} 度变化 ${dt} 分钟后，读数是 ${v + ch}，而不是 ${u}。`,
          ],
        );
      },
    ),
  ],
  "isosceles-triangles-in-circles": [
    skill(
      "the-distance-from-center-to-chord",
      ["The distance from center to chord", "圆心到弦的距离"],
      [
        "The perpendicular from the center bisects the chord, which splits the isosceles triangle into two right triangles. So half the chord, the distance and the radius satisfy the Pythagorean theorem.\n\n> **Watch out.** The leg is half the chord, not the whole chord. With radius $5$ and a chord of $8$, the distance is $\\sqrt{25 - 16} = 3$; using the whole chord would give $25 - 64 < 0$.",
        "从圆心作的垂线平分弦，把等腰三角形分成两个直角三角形。所以半弦、距离和半径满足勾股定理。\n\n> **注意。** 直角边是半弦，不是整条弦。半径 $5$、弦长 $8$ 时，距离是 $\\sqrt{25 - 16} = 3$；用整条弦会得到 $25 - 64 < 0$。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick(triples);
        const k = rng.int(1, 7);
        const [h, d, r] = [a * k, b * k, c * k];
        return wholeWhy(
          [
            `A chord of length ${2 * a * k} lies in a circle of radius ${c * k}. How far is the chord from the center?`,
            `半径为 ${c * k} 的圆中有一条长 ${2 * a * k} 的弦。弦到圆心的距离是多少？`,
          ],
          b * k,
          [
            [
              h,
              `${h} is half the chord, one leg of the right triangle. The distance is the other leg.`,
              `${h} 是半弦，是直角三角形的一条直角边。距离是另一条直角边。`,
            ],
            [
              (c - a) * k,
              `This subtracts the lengths, ${r} − ${h}. The Pythagorean theorem subtracts their squares.`,
              `这里直接把长度相减：${r} − ${h}。勾股定理要减的是平方。`,
            ],
            [
              (c + a) * k,
              `This adds the radius and half the chord. The radius is the hypotenuse, so subtract squares: $${r}^{2} - ${h}^{2}$.`,
              `这里把半径和半弦相加了。半径是斜边，要减平方：$${r}^{2} - ${h}^{2}$。`,
            ],
          ],
          [
            [
              ["Halve the chord", "取半弦"],
              [
                `The perpendicular from the center bisects the chord, so half the chord is $${2 * h} \\div 2 = ${h}$.`,
                `从圆心作的垂线平分弦，所以半弦是 $${2 * h} \\div 2 = ${h}$。`,
              ],
            ],
            [
              ["Use the Pythagorean theorem", "用勾股定理"],
              ["The radius is the hypotenuse.", "半径是斜边。"],
              [`d^{2} = ${r}^{2} - ${h}^{2} = ${r * r - h * h}`, `d = ${d}`],
            ],
          ],
          [
            `$${h}^{2} + ${d}^{2} = ${h * h} + ${d * d} = ${r * r}$, which is $${r}^{2}$.`,
            `$${h}^{2} + ${d}^{2} = ${h * h} + ${d * d} = ${r * r}$，正是 $${r}^{2}$。`,
          ],
          (v) => [
            `With a distance of ${v}, $${h}^{2} + ${v}^{2}$ would not equal $${r}^{2}$.`,
            `若距离是 ${v}，$${h}^{2} + ${v}^{2}$ 不会等于 $${r}^{2}$。`,
          ],
        );
      },
    ),
  ],
  "joint-variation": [
    skill(
      "the-constant-of-variation",
      ["The constant of variation", "比例常数"],
      [
        "A joint variation has the form $z = kxy$ with a single constant $k$. Substituting one complete set of values and solving gives $k$, which then holds for every other set of values.\n\n> **Watch out.** When $z$ also varies inversely as $w$, the model is $z = \\frac{kxy}{w}$, with $w$ in the denominator. With $x = 2$, $y = 3$, $w = 4$ and $z = 3$, $k = \\frac{3 \\cdot 4}{6} = 2$, not $\\frac{3}{6 \\cdot 4}$.",
        "联合变化的形式是 $z = kxy$，只有一个常数 $k$。代入一组完整的值求出 $k$，它对其他所有的值都成立。\n\n> **注意。** 还与 $w$ 成反比时，式子是 $z = \\frac{kxy}{w}$，$w$ 在分母上。$x = 2$、$y = 3$、$w = 4$、$z = 3$ 时，$k = \\frac{3 \\cdot 4}{6} = 2$，而不是 $\\frac{3}{6 \\cdot 4}$。",
      ],
      (rng) => {
        const k = rng.int(2, 9);
        const [x, y, w] = [rng.int(2, 9), rng.int(2, 9), rng.int(2, 6)];
        const z = Q.of(k * x * y, w).toLatex();
        return wholeWhy(
          [
            `The quantity $z$ varies jointly as $x$ and $y$ and inversely as $w$. When $x = ${x}$, $y = ${y}$ and $w = ${w}$, $z = ${Q.of(k * x * y, w).toLatex()}$. What is the constant of variation?`,
            `$z$ 与 $x$、$y$ 成联合正比，与 $w$ 成反比。当 $x = ${x}$，$y = ${y}$，$w = ${w}$ 时，$z = ${Q.of(k * x * y, w).toLatex()}$。比例常数是多少？`,
          ],
          k,
          [
            [
              k * w,
              `This multiplies by $w$ once too often, as if $z$ varied directly as $w$. With $w$ in the denominator, $k = \\frac{z w}{xy}$.`,
              `这里多乘了一次 $w$，好像 $z$ 与 $w$ 成正比。$w$ 在分母上，$k = \\frac{z w}{xy}$。`,
            ],
            [
              k * x,
              `This divides by $y$ only, not by both $x$ and $y$. Divide $zw$ by $xy = ${x * y}$.`,
              `这里只除以了 $y$，没有同时除以 $x$ 和 $y$。要把 $zw$ 除以 $xy = ${x * y}$。`,
            ],
            [
              x * y,
              `${x * y} is the product $xy$, not the constant. The constant is $\\frac{zw}{xy}$.`,
              `${x * y} 是积 $xy$，不是比例常数。比例常数是 $\\frac{zw}{xy}$。`,
            ],
          ],
          [
            [
              ["Write the model", "写出模型"],
              [
                `Jointly as $x$ and $y$ and inversely as $w$ means $z = \\frac{kxy}{w}$.`,
                `与 $x$、$y$ 成联合正比、与 $w$ 成反比，即 $z = \\frac{kxy}{w}$。`,
              ],
            ],
            [
              ["Substitute and solve", "代入求解"],
              ["", ""],
              [`${z} = \\frac{k \\cdot ${x} \\cdot ${y}}{${w}}`, `${k * x * y} = ${x * y}k`, `k = ${k}`],
            ],
          ],
          [
            `With $k = ${k}$, $\\frac{${k} \\cdot ${x} \\cdot ${y}}{${w}} = ${z}$, the given value of $z$.`,
            `$k = ${k}$ 时，$\\frac{${k} \\cdot ${x} \\cdot ${y}}{${w}} = ${z}$，正是给定的 $z$。`,
          ],
          (v) => [
            `With $k = ${v}$, $z$ would be $\\frac{${v} \\cdot ${x * y}}{${w}}$, not $${z}$.`,
            `若 $k = ${v}$，$z$ 会是 $\\frac{${v} \\cdot ${x * y}}{${w}}$，而不是 $${z}$。`,
          ],
        );
      },
    ),
  ],
  "judging-evidence-against-a-probability-model": [
    skill(
      "the-gap-from-the-expected-count",
      ["The gap from the expected count", "与期望次数的差距"],
      [
        "A model predicts an expected count, the probability times the number of trials. Evidence against the model starts with how far the observed count is from this prediction, in either direction.\n\n> **Watch out.** The gap is the difference between the observed and expected counts, not the observed count itself. With probability $\\frac{1}{4}$, $80$ trials and $26$ successes, the expected count is $20$, so the gap is $6$.",
        "模型预测一个期望次数，即概率乘试验次数。反驳模型的证据，首先看观测次数与这个预测差多远，两个方向都算。\n\n> **注意。** 差距是观测次数与期望次数之差，不是观测次数本身。概率 $\\frac{1}{4}$、试验 $80$ 次、发生 $26$ 次时，期望是 $20$，差距是 $6$。",
      ],
      (rng) => {
        const q = rng.pick([2, 3, 4, 5, 6, 10]);
        const n = q * rng.int(4, 30);
        const e = n / q;
        const gap = rng.int(2, Math.min(e, 9));
        const obs = rng.bool() ? e + gap : e - gap;
        const [hiC, loC] = obs > e ? [obs, e] : [e, obs];
        return wholeWhy(
          [
            `A model says an event has probability $\\frac{1}{${q}}$. In ${n} trials the event happened ${obs} times. By how many does this differ from the expected count?`,
            `模型认为某事件的概率是 $\\frac{1}{${q}}$。${n} 次试验中事件发生了 ${obs} 次。这与期望次数相差多少？`,
          ],
          gap,
          [
            [
              e,
              `${e} is the expected count itself. The question asks how far ${obs} is from it.`,
              `${e} 是期望次数本身。题目问的是 ${obs} 与它相差多少。`,
            ],
            [
              obs,
              `${obs} is the observed count. Subtract the expected count, ${e}, to find the gap.`,
              `${obs} 是观测次数，还要减去期望次数 ${e} 才是差距。`,
            ],
            [
              n - obs,
              `${n - obs} is the number of trials where the event did not happen, not the gap from the expected count.`,
              `${n - obs} 是事件没有发生的次数，不是与期望次数的差距。`,
            ],
          ],
          [
            [
              ["Find the expected count", "求期望次数"],
              [`$${n} \\times \\frac{1}{${q}} = ${e}$.`, `$${n} \\times \\frac{1}{${q}} = ${e}$。`],
            ],
            [
              ["Find the gap", "求差距"],
              [`$${hiC} - ${loC} = ${gap}$.`, `$${hiC} - ${loC} = ${gap}$。`],
            ],
          ],
          [
            `Moving ${gap} from the expected ${e} in the direction of the data gives ${obs}, the observed count.`,
            `从期望次数 ${e} 朝数据的方向移动 ${gap}，正好得到观测次数 ${obs}。`,
          ],
          (v) => [
            `The observed ${obs} is ${gap} away from the expected ${e}, not ${v}.`,
            `观测次数 ${obs} 与期望次数 ${e} 相差 ${gap}，而不是 ${v}。`,
          ],
        );
      },
    ),
  ],
  "larger-systems-of-equations": [
    skill(
      "one-unknown-from-pairwise-sums",
      ["One unknown from pairwise sums", "由两两之和求一个未知数"],
      [
        "Adding all three pairwise sums counts each unknown twice. So half of that is the total of the three, and subtracting the equation without the wanted unknown leaves it alone.\n\n> **Watch out.** Halve the sum of the three equations before you subtract. It is twice $x + y + z$.",
        "把三个两两之和相加，每个未知数都算了两次。所以一半就是三者之和，再减去不含所求未知数的那个方程，就只剩下它。\n\n> **注意。** 三个方程相加后要先除以 $2$ 再相减。它是 $x + y + z$ 的两倍。",
      ],
      (rng) => {
        const [x, y, z] = [nz(rng, 12), nz(rng, 12), nz(rng, 12)];
        const name = rng.pick(["x", "y", "z"]);
        const answer = name === "x" ? x : name === "y" ? y : z;
        const rest = x + y + z - answer;
        const total = x + y + z;
        const without = name === "x" ? "y + z" : name === "y" ? "x + z" : "x + y";
        const near = (_v: number) =>
          [
            `This is not $${total} - ${pn(rest)} = ${answer}$. Recheck the subtraction.`,
            `这不是 $${total} - ${pn(rest)} = ${answer}$ 的结果。请重新检查减法。`,
          ] as const;
        return wholeWhy(
          [
            `If $x + y = ${x + y}$, $y + z = ${y + z}$ and $x + z = ${x + z}$, what is the value of $${name}$?`,
            `若 $x + y = ${x + y}$，$y + z = ${y + z}$，$x + z = ${x + z}$，$${name}$ 的值是多少？`,
          ],
          answer,
          [
            [total, `This is $x + y + z$. Subtract $${without}$ from it.`, `这是 $x + y + z$。还要减去 $${without}$。`],
            [rest, `This is $${without}$, the other two together.`, `这是 $${without}$，即另外两个之和。`],
            [
              2 * answer,
              `This is twice $${name}$. The three equations add up to twice $x + y + z$, so halve first.`,
              `这是 $${name}$ 的两倍。三个方程相加得到的是 $x + y + z$ 的两倍，要先除以 $2$。`,
            ],
          ],
          [
            [
              ["Add the three equations", "三个方程相加"],
              ["Each unknown appears in two of the equations:", "每个未知数都出现在两个方程里："],
              [`2x + 2y + 2z = ${2 * total}`],
            ],
            [["Halve", "除以 2"], ["Divide by $2$:", "两边除以 $2$："], [`x + y + z = ${total}`]],
            [
              ["Subtract the other two", "减去另外两个"],
              [`The equation without $${name}$ is $${without} = ${rest}$:`, `不含 $${name}$ 的方程是 $${without} = ${rest}$：`],
              [`${name} = ${total} - ${pn(rest)} = ${answer}`],
            ],
          ],
          [
            `All three are $x = ${x}$, $y = ${y}$ and $z = ${z}$, and each pair adds up to the sum given.`,
            `三个数分别是 $x = ${x}$，$y = ${y}$，$z = ${z}$，每两个的和都与所给的相符。`,
          ],
          near,
        );
      },
    ),
  ],
  "linear-functions-in-tabular-form": [
    skill(
      "the-intercept-from-a-table",
      ["The intercept from a table", "由表格求截距"],
      [
        "A table need not include the input 0. Find the slope from two entries, then step backward from a known entry to 0, which gives the $y$-intercept of the graph.\n\n> **Watch out.** The first entry is not the intercept unless its input is 0. Here the table starts at a different input.",
        "表格不一定含输入 0。由两组数据求斜率，再从已知的一组倒推到 0，就得到图象的 $y$ 轴截距。\n\n> **注意。** 只有输入为 0 时，第一组数据才是截距。这里表格从别的输入开始。",
      ],
      (rng) => {
        const m = nz(rng, 7);
        const b = rng.int(-15, 15);
        const s = rng.int(1, 5);
        const gap = rng.int(2, 3);
        const xs = [s, s + gap, s + 2 * gap, s + 3 * gap];
        const f = (x: number) => m * x + b;
        const near = (_v: number) =>
          [
            `This is not $${f(s)} - ${s} \\times ${pn(m)} = ${b}$. Recheck the steps back to $0$.`,
            `这不是 $${f(s)} - ${s} \\times ${pn(m)} = ${b}$ 的结果。请重新检查倒推到 $0$ 的步骤。`,
          ] as const;
        return wholeWhy(
          [
            `The table shows some values of the linear function $f$. What is $f(0)$? ${table(
              xs,
              xs.map((x) => m * x + b),
            )}`,
            `表格给出线性函数 $f$ 的一些值。$f(0)$ 是多少？${table(
              xs,
              xs.map((x) => m * x + b),
            )}`,
          ],
          b,
          [
            [
              f(s),
              `This is $f(${s})$, the first entry. The table starts at $x = ${s}$, not $0$.`,
              `这是第一组数据 $f(${s})$。表格从 $x = ${s}$ 开始，不是从 $0$。`,
            ],
            [m, "This is the slope, not the value at $0$.", "这是斜率，不是 $x = 0$ 时的值。"],
            [
              b + m,
              `This steps back only once. From $x = ${s}$ to $0$ is $${s}$ steps of $1$.`,
              `这里只往回推了一步。从 $x = ${s}$ 到 $0$ 要往回推 $${s}$ 个单位。`,
            ],
          ],
          [
            [
              ["Find the slope", "求斜率"],
              [`The inputs go up by $${gap}$:`, `输入每次增加 $${gap}$：`],
              [`m = \\frac{${f(s + gap)} - ${pn(f(s))}}{${gap}} = ${m}`],
            ],
            [
              ["Step back to 0", "倒推到 0"],
              [`Go back $${s}$ from $x = ${s}$, losing the slope each time:`, `从 $x = ${s}$ 往回推 $${s}$ 个单位，每次减去一个斜率：`],
              [`f(0) = ${f(s)} - ${s} \\times ${pn(m)} = ${b}`],
            ],
          ],
          [
            `The rule $f(x) = ${term(m)}${signed(b)}$ gives the table: $f(${s + gap}) = ${m} \\times ${s + gap}${signed(b)} = ${f(s + gap)}$.`,
            `解析式 $f(x) = ${term(m)}${signed(b)}$ 与表格相符：$f(${s + gap}) = ${m} \\times ${s + gap}${signed(b)} = ${f(s + gap)}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "linear-functions-in-tabular-form-containing-unknown-parameters": [
    skill(
      "a-later-value-with-an-unknown-constant",
      ["A later value with an unknown constant", "含未知常数的后续值"],
      [
        "If the slope is known but the constant is not, one table entry is enough to find it. Substitute that entry, solve for the constant, and then the rule gives any later value.\n\n> **Watch out.** Find $b$ before you evaluate. $f(x)$ is not just the slope times $x$.",
        "如果斜率已知而常数未知，一组表格数据就足以求出它。代入这组数据解出常数，解析式就能给出后面任何一个值。\n\n> **注意。** 要先求出 $b$ 再求值。$f(x)$ 不只是斜率乘 $x$。",
      ],
      (rng) => {
        const m = nz(rng, 8);
        const b = nz(rng, 15);
        const p = rng.int(1, 8);
        const r = p + rng.int(2, 15);
        const answer = m * r + b;
        const near = (_v: number) =>
          [
            `This is not $${m} \\times ${r}${signed(b)} = ${answer}$. Recheck the arithmetic.`,
            `这不是 $${m} \\times ${r}${signed(b)} = ${answer}$ 的结果。请重新检查计算。`,
          ] as const;
        return wholeWhy(
          [
            `The function $f(x) = ${m}x + b$ has $f(${p}) = ${m * p + b}$. What is $f(${r})$?`,
            `函数 $f(x) = ${m}x + b$ 满足 $f(${p}) = ${m * p + b}$。求 $f(${r})$。`,
          ],
          answer,
          [
            [m * r, `This leaves out the constant $b = ${b}$.`, `这里漏掉了常数 $b = ${b}$。`],
            [b, `This is the constant $b$, not $f(${r})$.`, `这是常数 $b$，不是 $f(${r})$。`],
            [
              m * (r - p),
              `This is only the change from $f(${p})$ to $f(${r})$. Add it to $f(${p}) = ${m * p + b}$.`,
              `这只是从 $f(${p})$ 到 $f(${r})$ 的变化量，还要加上 $f(${p}) = ${m * p + b}$。`,
            ],
          ],
          [
            [
              ["Find the constant", "求常数"],
              [`Substitute $x = ${p}$:`, `代入 $x = ${p}$：`],
              [`${m} \\times ${p} + b = ${m * p + b}`, `b = ${m * p + b} - ${pn(m * p)} = ${b}`],
            ],
            [
              ["Evaluate", "求值"],
              [`Substitute $x = ${r}$:`, `代入 $x = ${r}$：`],
              [`f(${r}) = ${m} \\times ${r}${signed(b)} = ${answer}`],
            ],
          ],
          [
            `From $x = ${p}$ to $x = ${r}$ the output changes by $${m} \\times ${r - p} = ${m * (r - p)}$, and $${m * p + b}${signed(m * (r - p))} = ${answer}$.`,
            `从 $x = ${p}$ 到 $x = ${r}$，输出变化 $${m} \\times ${r - p} = ${m * (r - p)}$，而 $${m * p + b}${signed(m * (r - p))} = ${answer}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "locating-a-radical-among-known-values": [
    skill(
      "integers-between-two-radicals",
      ["Integers between two radicals", "两个根式之间的整数"],
      [
        "An integer lies between two square roots when its square lies between the numbers under them. So find the first and last perfect squares in that range and count the integers between.\n\n> **Watch out.** Strictly between leaves out the endpoints. Between $\\sqrt{9}$ and $\\sqrt{50}$ lie $4, 5, 6, 7$, which is $4$ integers; $3 = \\sqrt{9}$ does not count.",
        "整数在两个平方根之间，当且仅当它的平方在根号下两个数之间。所以找出这个范围内第一个和最后一个完全平方数，再数中间的整数。\n\n> **注意。** “严格介于”不包括端点。$\\sqrt{9}$ 和 $\\sqrt{50}$ 之间的整数是 $4, 5, 6, 7$，共 $4$ 个；$3 = \\sqrt{9}$ 不算在内。",
      ],
      (rng) => {
        const a = rng.int(2, 60);
        const b = a + rng.int(20, 200);
        let count = 0;
        for (let n = 1; n * n < b; n++) if (n * n > a) count++;
        let lo = 1;
        while (lo * lo <= a) lo++;
        const hi = lo + count - 1;
        return wholeWhy(
          [
            `How many integers lie strictly between $\\sqrt{${a}}$ and $\\sqrt{${b}}$?`,
            `严格介于 $\\sqrt{${a}}$ 和 $\\sqrt{${b}}$ 之间的整数有多少个？`,
          ],
          count,
          [
            [
              count + 1,
              `This counts one integer too many, perhaps an endpoint or the integer just outside. The integers are ${lo} through ${hi}.`,
              `这里多数了一个，可能把端点或刚好在范围外的整数算了进去。这些整数是 ${lo} 到 ${hi}。`,
            ],
            [
              count + 2,
              `This counts the integers just outside on both sides. Only ${lo} through ${hi} lie strictly between.`,
              `这里把两侧范围外的整数也算上了。严格介于其间的只有 ${lo} 到 ${hi}。`,
            ],
            [
              b - a,
              `${b - a} counts the whole numbers between ${a} and ${b}. Count the integers whose squares lie there instead.`,
              `${b - a} 数的是 ${a} 和 ${b} 之间的整数。应该数平方落在这里的整数。`,
            ],
          ],
          [
            [
              ["Find the smallest", "找最小的"],
              [
                `$${lo - 1}^{2} = ${(lo - 1) ** 2} \\le ${a}$ and $${lo}^{2} = ${lo * lo} > ${a}$, so the first integer is ${lo}.`,
                `$${lo - 1}^{2} = ${(lo - 1) ** 2} \\le ${a}$，$${lo}^{2} = ${lo * lo} > ${a}$，所以第一个整数是 ${lo}。`,
              ],
            ],
            [
              ["Find the largest", "找最大的"],
              [
                `$${hi}^{2} = ${hi * hi} < ${b}$ and $${hi + 1}^{2} = ${(hi + 1) ** 2} \\ge ${b}$, so the last integer is ${hi}.`,
                `$${hi}^{2} = ${hi * hi} < ${b}$，$${hi + 1}^{2} = ${(hi + 1) ** 2} \\ge ${b}$，所以最后一个整数是 ${hi}。`,
              ],
            ],
            [
              ["Count", "计数"],
              [`$${hi} - ${lo} + 1 = ${count}$.`, `$${hi} - ${lo} + 1 = ${count}$。`],
            ],
          ],
          [
            `Every integer from ${lo} to ${hi} has its square strictly between ${a} and ${b}, and ${lo - 1} and ${hi + 1} do not.`,
            `${lo} 到 ${hi} 的每个整数的平方都严格介于 ${a} 和 ${b} 之间，而 ${lo - 1} 和 ${hi + 1} 不是。`,
          ],
          (v) => [
            `The integers are ${lo} through ${hi}, which is ${count}, not ${v}.`,
            `这些整数是 ${lo} 到 ${hi}，共 ${count} 个，而不是 ${v} 个。`,
          ],
        );
      },
    ),
  ],
  "manipulating-expressions-and-equations": [
    skill(
      "a-ratio-from-an-equation",
      ["A ratio from an equation", "由方程求比值"],
      [
        "An equation with two letters can fix their ratio without fixing either one. Divide both sides by one letter and by the coefficient on the other, leaving the ratio on its own.\n\n> **Watch out.** The ratio is upside down from the coefficients. From $3x = 5y$, $\\frac{x}{y} = \\frac{5}{3}$, not $\\frac{3}{5}$.",
        "含两个字母的方程可以确定它们的比，而不确定其中任何一个。两边同除以一个字母和另一字母的系数，就只剩下比值。\n\n> **注意。** 比值与系数的位置正好相反。由 $3x = 5y$ 得 $\\frac{x}{y} = \\frac{5}{3}$，不是 $\\frac{3}{5}$。",
      ],
      (rng) => {
        const [a, b] = rng.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15], 2) as [number, number];
        const answer = Q.of(b, a);
        const shown = answer.toLatex();
        const reduced = shown === `\\frac{${b}}{${a}}` ? "" : ` = ${shown}`;
        return rationalWhy(
          [
            `If $${a}x = ${b}y$ and $y \\ne 0$, what is the value of $\\frac{x}{y}$?`,
            `若 $${a}x = ${b}y$，且 $y \\ne 0$，$\\frac{x}{y}$ 的值是多少？`,
          ],
          answer,
          [
            [
              Q.of(a, b),
              `This turns the ratio upside down. Dividing by $${a}y$ puts $${b}$ on top.`,
              `这里把比值颠倒了。两边除以 $${a}y$ 后，$${b}$ 在分子上。`,
            ],
            [Q.of(a * b), "This multiplies the two coefficients. Divide instead.", "这里把两个系数相乘了。应该相除。"],
            [Q.of(a + b, a), `This adds $${a}$ to the top. Only $${b}$ goes over $${a}$.`, `这里在分子上多加了 $${a}$。分子只有 $${b}$。`],
          ],
          [
            [
              ["Divide by y", "两边同除"],
              ["Since $y \\ne 0$, divide both sides by $y$:", "因为 $y \\ne 0$，两边同除以 $y$："],
              [`${a} \\times \\frac{x}{y} = ${b}`],
            ],
            [
              ["Divide by the coefficient", "除以系数"],
              [`Divide both sides by $${a}$:`, `两边同除以 $${a}$：`],
              [`\\frac{x}{y} = \\frac{${b}}{${a}}${reduced}`],
            ],
          ],
          [
            `Take $x = ${b}$ and $y = ${a}$: then $${a}x = ${a * b} = ${b}y$, and $\\frac{x}{y} = \\frac{${b}}{${a}}$.`,
            `取 $x = ${b}$，$y = ${a}$：此时 $${a}x = ${a * b} = ${b}y$，且 $\\frac{x}{y} = \\frac{${b}}{${a}}$。`,
          ],
        );
      },
    ),
  ],
  "manipulating-ratios-in-various-contexts": [
    skill(
      "the-amount-from-a-changed-ratio",
      ["The amount from a changed ratio", "由变化后的比求数量"],
      [
        "When only one quantity changes, the other stays fixed in its number of parts. So write both ratios with the unchanged quantity in the same parts, and the extra parts match the added amount.\n\n> **Watch out.** The numbers in a ratio are parts, not beads. If $2 : 5$ becomes $3 : 5$ after $6$ red beads are added, one part is $6$ beads, so there were $2 \\times 6 = 12$ red beads at first, not $2$.",
        "只有一个量变化时，另一个量的份数不变。所以把两个比中不变的量写成相同的份数，多出的份数就对应增加的量。\n\n> **注意。** 比的数不是珠子的个数。比从 $2 : 5$ 变成 $3 : 5$、加了 $6$ 颗红珠时，一份是 $6$ 颗，原来有 $2 \\times 6 = 12$ 颗红珠，而不是 $2$ 颗。",
      ],
      (rng) => {
        const a = rng.int(1, 6);
        const b = rng.int(2, 8);
        const t = rng.int(1, 5);
        const u = rng.int(2, 15);
        return wholeWhy(
          [
            `The ratio of red to blue beads in a jar is $${a} : ${b}$. After ${t * u} red beads are added, the ratio is $${a + t} : ${b}$. How many red beads were there at first?`,
            `罐中红珠与蓝珠的比是 $${a} : ${b}$。加入 ${t * u} 颗红珠后，比变成 $${a + t} : ${b}$。原来有多少颗红珠？`,
          ],
          a * u,
          [
            [
              b * u,
              `${b * u} is the number of blue beads, ${b} parts of ${u}. The red beads were ${a} parts.`,
              `${b * u} 是蓝珠的个数，即 ${b} 份、每份 ${u} 颗。红珠原来是 ${a} 份。`,
            ],
            [
              (a + t) * u,
              `${(a + t) * u} is the number of red beads after the ${t * u} were added. The question asks for the number at first.`,
              `${(a + t) * u} 是加入 ${t * u} 颗之后的红珠数，题目问的是原来的个数。`,
            ],
            [t * u, `${t * u} is the number of red beads added, not the number at first.`, `${t * u} 是加入的红珠数，不是原来的个数。`],
          ],
          [
            [
              ["Find one part", "求一份"],
              [
                `The blue beads stay at ${b} parts, and the red beads grow from ${a} to ${a + t} parts. So ${t} ${t === 1 ? "part is" : "parts are"} ${t * u} beads, and one part is $${t * u} \\div ${t} = ${u}$.`,
                `蓝珠一直是 ${b} 份，红珠从 ${a} 份变成 ${a + t} 份。所以 ${t} 份是 ${t * u} 颗，一份是 $${t * u} \\div ${t} = ${u}$ 颗。`,
              ],
            ],
            [
              ["Count the red beads at first", "求原来的红珠"],
              [`$${a} \\times ${u} = ${a * u}$.`, `$${a} \\times ${u} = ${a * u}$。`],
            ],
          ],
          [
            `At first there are ${a * u} red and ${b * u} blue beads, in the ratio $${a} : ${b}$; after adding ${t * u}, there are ${(a + t) * u} red, in the ratio $${a + t} : ${b}$.`,
            `原来有红珠 ${a * u} 颗、蓝珠 ${b * u} 颗，比是 $${a} : ${b}$；加入 ${t * u} 颗后红珠有 ${(a + t) * u} 颗，比是 $${a + t} : ${b}$。`,
          ],
          (v) => [
            `One part is ${u} beads, so ${a} parts are ${a * u}, not ${v}.`,
            `一份是 ${u} 颗，所以 ${a} 份是 ${a * u} 颗，而不是 ${v}。`,
          ],
        );
      },
    ),
  ],
  "matching-parts-across-congruence-and-similarity": [
    skill(
      "a-perimeter-from-a-similarity",
      ["A perimeter from a similarity", "由相似求周长"],
      [
        "All lengths of similar triangles scale by the same factor, including their perimeters. So the ratio of perimeters equals the ratio of a pair of matching sides, read from the order of the letters.\n\n> **Watch out.** The perimeter is multiplied by the ratio of sides, not increased by their difference. With $AB = 4$, $DE = 6$ and a perimeter of $18$, the other perimeter is $18 \\cdot \\frac{6}{4} = 27$, not $18 + 2 = 20$.",
        "相似三角形的所有长度都按相同比例缩放，包括周长。所以周长之比等于一对对应边之比，对应关系由字母顺序读出。\n\n> **注意。** 周长按边长之比相乘，而不是加上边长之差。$AB = 4$、$DE = 6$、周长 $18$ 时，另一周长是 $18 \\cdot \\frac{6}{4} = 27$，而不是 $18 + 2 = 20$。",
      ],
      (rng) => {
        const p = rng.int(2, 9);
        const q = p + rng.int(1, 7);
        const u = rng.int(2, 6);
        // A perimeter above twice AB leaves the other two sides long enough to form a triangle.
        const v = 2 * u + rng.int(1, 8);
        const scale = Q.of(q, p).toLatex();
        return wholeWhy(
          [
            `$\\triangle ABC \\sim \\triangle DEF$, with $AB = ${p * u}$ and $DE = ${q * u}$. The perimeter of $\\triangle ABC$ is $${p * v}$. What is the perimeter of $\\triangle DEF$?`,
            `$\\triangle ABC \\sim \\triangle DEF$，$AB = ${p * u}$，$DE = ${q * u}$。$\\triangle ABC$ 的周长是 $${p * v}$。$\\triangle DEF$ 的周长是多少？`,
          ],
          q * v,
          [
            [
              p * v + (q - p) * u,
              `This adds the difference $DE - AB = ${(q - p) * u}$ to the perimeter. Similar figures scale by a ratio; the difference does not carry over.`,
              `这里把差 $DE - AB = ${(q - p) * u}$ 加到周长上。相似图形按比例缩放，差不能直接搬过去。`,
            ],
            [
              q * q * v,
              `This is ${q * v} multiplied by ${q} once more. The perimeter is scaled once, by $${scale}$.`,
              `这是把 ${q * v} 又乘了一次 ${q}。周长只需乘一次比例 $${scale}$。`,
            ],
            [
              p * v + q * u,
              `This adds $DE$ to the perimeter of $\\triangle ABC$. Multiply by the scale factor instead.`,
              `这里把 $DE$ 加到 $\\triangle ABC$ 的周长上。应该乘比例。`,
            ],
          ],
          [
            [
              ["Find the scale factor", "求比例"],
              [
                `Matching sides by the order of the letters, $\\frac{DE}{AB} = \\frac{${q * u}}{${p * u}} = ${scale}$.`,
                `按字母顺序对应，$\\frac{DE}{AB} = \\frac{${q * u}}{${p * u}} = ${scale}$。`,
              ],
            ],
            [
              ["Scale the perimeter", "缩放周长"],
              [`$${p * v} \\cdot ${scale} = ${q * v}$.`, `$${p * v} \\cdot ${scale} = ${q * v}$。`],
            ],
          ],
          [
            `The perimeters are in the ratio $${q * v} : ${p * v} = ${q} : ${p}$, the same as $DE : AB = ${q * u} : ${p * u}$.`,
            `周长之比 $${q * v} : ${p * v} = ${q} : ${p}$，与 $DE : AB = ${q * u} : ${p * u}$ 相同。`,
          ],
          (w) => [`Scaling ${p * v} by $${scale}$ gives ${q * v}, not ${w}.`, `把 ${p * v} 乘以 $${scale}$ 得 ${q * v}，而不是 ${w}。`],
        );
      },
    ),
  ],
  "matching-simple-quadratic-inequalities-to-number-lines": [
    skill(
      "counting-integers-in-the-graph",
      ["Counting integers in the graph", "数图中的整数"],
      [
        "A closed interval on a number line includes its end points, while an open one leaves them out. So count the integers between the zeros, adding the two ends only when equality is allowed.\n\n> **Watch out.** The number of integers from $a$ to $b$ is not $b - a$. There are $3 - (-2) + 1 = 6$ integers with $-2 \\le x \\le 3$, and $3 - (-2) - 1 = 4$ with $-2 < x < 3$.",
        "数轴上的闭区间包含端点，开区间不包含。所以数两个零点之间的整数，只有允许取等号时才加上两端。\n\n> **注意。** 从 $a$ 到 $b$ 的整数个数不是 $b - a$。$-2 \\le x \\le 3$ 中有 $3 - (-2) + 1 = 6$ 个整数，$-2 < x < 3$ 中有 $3 - (-2) - 1 = 4$ 个。",
      ],
      (rng) => {
        const a = rng.int(-10, 5);
        const b = a + rng.int(2, 14);
        const closed = rng.bool();
        const f = (p: number) => (p < 0 ? `(x + ${-p})` : p === 0 ? "x" : `(x - ${p})`);
        const answer = closed ? b - a + 1 : b - a - 1;
        const [lo, hi] = closed ? [a, b] : [a + 1, b - 1];
        const rel = closed ? "\\le" : "<";
        return wholeWhy(
          [
            `How many integers are in the solution graph of $${f(a)}${f(b)} ${closed ? "\\le" : "<"} 0$?`,
            `$${f(a)}${f(b)} ${closed ? "\\le" : "<"} 0$ 的解的图象中有多少个整数？`,
          ],
          closed ? b - a + 1 : b - a - 1,
          [
            closed
              ? [
                  b - a - 1,
                  `This leaves out the ends, but $\\le$ allows equality, so ${a} and ${b} are solutions too.`,
                  `这里漏掉了两端，但 $\\le$ 允许取等号，所以 ${a} 和 ${b} 也是解。`,
                ]
              : [
                  b - a + 1,
                  `This includes the ends, but $<$ does not allow equality, so ${a} and ${b} are not solutions.`,
                  `这里把两端算了进去，但 $<$ 不允许取等号，所以 ${a} 和 ${b} 不是解。`,
                ],
            [
              b - a,
              `${b - a} is the length of the interval, $${b} - ${pn(a)}$, not the number of integers in it.`,
              `${b - a} 是区间的长度 $${b} - ${pn(a)}$，不是其中整数的个数。`,
            ],
            [
              2,
              `2 counts only the zeros ${a} and ${b}. The solutions are the whole interval between them.`,
              `2 只数了两个零点 ${a} 和 ${b}。解是它们之间的整个区间。`,
            ],
          ],
          [
            [
              ["Find the zeros", "求零点"],
              [`The product is zero at $x = ${a}$ and $x = ${b}$.`, `积在 $x = ${a}$ 和 $x = ${b}$ 处为零。`],
            ],
            [
              ["Find the interval", "求区间"],
              [
                `An upward parabola is negative between its zeros, so the solutions are $${a} ${rel} x ${rel} ${b}$.`,
                `开口向上的抛物线在两个零点之间为负，所以解是 $${a} ${rel} x ${rel} ${b}$。`,
              ],
            ],
            [
              ["Count the integers", "数整数"],
              [
                `They run from ${lo} to ${hi}: $${hi} - ${pn(lo)} + 1 = ${answer}$.`,
                `它们从 ${lo} 到 ${hi}：$${hi} - ${pn(lo)} + 1 = ${answer}$。`,
              ],
            ],
          ],
          [
            `Test the ends: at $x = ${a}$ the product is $0$, which ${closed ? "satisfies" : "fails"} $${rel} 0$, so ${closed ? "the graph includes the ends" : "the graph leaves out the ends"}.`,
            `检验端点：$x = ${a}$ 时积为 $0$，${closed ? "满足" : "不满足"} $${rel} 0$，所以${closed ? "图象包含端点" : "图象不包含端点"}。`,
          ],
          (v) => [
            `The integers from ${lo} to ${hi} number ${answer}, not ${v}.`,
            `从 ${lo} 到 ${hi} 的整数共 ${answer} 个，而不是 ${v} 个。`,
          ],
        );
      },
    ),
  ],
  "matrix-equations": [
    skill(
      "a-matrix-times-a-column-of-unknowns",
      ["A matrix times a column of unknowns", "矩阵乘未知列向量"],
      [
        "A matrix times a column of unknowns stands for a system of equations, with one equation for each row. When a row has a zero, it gives one unknown at once, and the other row gives the rest.\n\n> **Watch out.** Each row multiplies the whole column; entries are not matched one to one. $\\begin{bmatrix} 2 & 3 \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\end{bmatrix}$ is $2x + 3y$, a single number.",
        "矩阵乘未知数列向量表示一个方程组，每行一个方程。如果某行有零，就立刻得到一个未知数，另一行再给出其余的。\n\n> **注意。** 每行与整列相乘，而不是对应位置相乘。$\\begin{bmatrix} 2 & 3 \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\end{bmatrix}$ 是 $2x + 3y$，只是一个数。",
      ],
      (rng) => {
        const a = rng.int(1, 6);
        const b = nz(rng, 6);
        const d = rng.int(1, 6);
        const x = nz(rng, 9);
        const y = nz(rng, 9);
        const top = a * x + b * y;
        return wholeWhy(
          [
            `If $\\begin{bmatrix} ${a} & ${b} \\\\ 0 & ${d} \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} ${a * x + b * y} \\\\ ${d * y} \\end{bmatrix}$, what is $x$?`,
            `若 $\\begin{bmatrix} ${a} & ${b} \\\\ 0 & ${d} \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} ${a * x + b * y} \\\\ ${d * y} \\end{bmatrix}$，$x$ 是多少？`,
          ],
          x,
          [
            [
              y,
              `${y} is $y$, from the second row. Substitute it into the first row to find $x$.`,
              `${y} 是由第二行得到的 $y$。还要把它代入第一行求 $x$。`,
            ],
            [
              top,
              `${top} is the first entry of the result, $${term(a)}${b < 0 ? " - " : " + "}${term(Math.abs(b), "y")}$, not $x$ itself.`,
              `${top} 是结果的第一个元素，即 $${term(a)}${b < 0 ? " - " : " + "}${term(Math.abs(b), "y")}$，不是 $x$ 本身。`,
            ],
            [x + y, `${x + y} is $x + y$. The question asks for $x$ alone.`, `${x + y} 是 $x + y$，题目只问 $x$。`],
          ],
          [
            [
              ["Write the system", "写出方程组"],
              ["Each row of the matrix times the column gives one equation.", "矩阵每一行乘列向量得一个方程。"],
              [`${term(a)}${b < 0 ? " - " : " + "}${term(Math.abs(b), "y")} = ${top}`, `${term(d, "y")} = ${d * y}`],
            ],
            [
              ["Solve the second row", "解第二行"],
              [`$y = ${d * y} \\div ${d} = ${y}$.`, `$y = ${d * y} \\div ${d} = ${y}$。`],
            ],
            [
              ["Substitute into the first row", "代入第一行"],
              ["", ""],
              [`${term(a)}${b < 0 ? " - " : " + "}${Math.abs(b)} \\cdot ${pn(y)} = ${top}`, `${term(a)} = ${a * x}`, `x = ${x}`],
            ],
          ],
          [
            `The first row gives $${a} \\cdot ${pn(x)} + ${pn(b)} \\cdot ${pn(y)} = ${top}$ and the second gives $${d} \\cdot ${pn(y)} = ${d * y}$, matching the result.`,
            `第一行 $${a} \\cdot ${pn(x)} + ${pn(b)} \\cdot ${pn(y)} = ${top}$，第二行 $${d} \\cdot ${pn(y)} = ${d * y}$，与结果一致。`,
          ],
          (v) => [`With $y = ${y}$, the first row gives $x = ${x}$, not ${v}.`, `由 $y = ${y}$，第一行得 $x = ${x}$，而不是 ${v}。`],
        );
      },
    ),
  ],
};

/** deeperAlgebraFundamentalsThirdPoints holds these third knowledge points, by topic in the algebra shard. */
export const deeperAlgebraFundamentalsThirdPoints: Readonly<Record<string, readonly KnowledgePointDef[]>> = {
  "complementary-and-supplementary-angles": [
    lesson(
      "angles-in-a-given-ratio",
      ["Angles in a given ratio", "成给定比例的角"],
      [
        [
          "When two angles add up to a known total and are in a given ratio, split the total into equal parts. Two supplementary angles in the ratio $2 : 3$ make $5$ parts of $180^\\circ \\div 5 = 36^\\circ$, so they are $2 \\times 36^\\circ = 72^\\circ$ and $3 \\times 36^\\circ = 108^\\circ$.",
          "两个角的和已知、比也给定时，把总和分成相等的份。比为 $2 : 3$ 的两个互补角共 $5$ 份，每份 $180^\\circ \\div 5 = 36^\\circ$，所以两角是 $2 \\times 36^\\circ = 72^\\circ$ 和 $3 \\times 36^\\circ = 108^\\circ$。",
        ],
        ["$72 + 108 = 180$, and $72 : 108$ simplifies to $2 : 3$.", "$72 + 108 = 180$，$72 : 108$ 化简后是 $2 : 3$。"],
        [
          "$36^\\circ$ is one part, not an angle: multiply it by the angle's number of parts.",
          "$36^\\circ$ 只是一份，不是角：要乘这个角所占的份数。",
        ],
      ],
      (rng) => {
        const [p, q, total, name] = rng.pick<[number, number, number, [string, string]]>([
          [1, 2, 90, ["complementary", "互余"]],
          [2, 3, 90, ["complementary", "互余"]],
          [1, 4, 90, ["complementary", "互余"]],
          [1, 5, 90, ["complementary", "互余"]],
          [4, 5, 90, ["complementary", "互余"]],
          [7, 8, 90, ["complementary", "互余"]],
          [1, 2, 180, ["supplementary", "互补"]],
          [2, 3, 180, ["supplementary", "互补"]],
          [1, 3, 180, ["supplementary", "互补"]],
          [1, 4, 180, ["supplementary", "互补"]],
          [3, 7, 180, ["supplementary", "互补"]],
          [4, 5, 180, ["supplementary", "互补"]],
          [5, 7, 180, ["supplementary", "互补"]],
          [7, 8, 180, ["supplementary", "互补"]],
          [1, 9, 180, ["supplementary", "互补"]],
          [4, 11, 180, ["supplementary", "互补"]],
          [5, 13, 180, ["supplementary", "互补"]],
          [7, 11, 180, ["supplementary", "互补"]],
        ]);
        const unit = total / (p + q);
        const askLarge = rng.bool();
        const [mine, other] = askLarge ? [q, p] : [p, q];
        return valued(
          [
            `Two ${name[0]} angles are in the ratio $${p} : ${q}$. What is the measure of the ${askLarge ? "larger" : "smaller"} angle?`,
            `两个${name[1]}的角的比是 $${p} : ${q}$。${askLarge ? "较大" : "较小"}的角是多少度？`,
          ],
          mine * unit,
          [
            [
              ["Find one part", "求一份"],
              [
                `${name[0] === "complementary" ? "Complementary" : "Supplementary"} angles add up to $${total}^\\circ$, shared in $${p} + ${q} = ${p + q}$ parts:`,
                `${name[1]}的两个角和为 $${total}^\\circ$，共 $${p} + ${q} = ${p + q}$ 份：`,
              ],
              [`${total}^\\circ \\div ${p + q} = ${unit}^\\circ`],
            ],
            [
              ["Take the parts", "取对应的份数"],
              [
                `The ${askLarge ? "larger" : "smaller"} angle has $${mine}$ part${mine === 1 ? "" : "s"}:`,
                `${askLarge ? "较大" : "较小"}的角占 $${mine}$ 份：`,
              ],
              [`${mine} \\times ${unit}^\\circ = ${mine * unit}^\\circ`],
            ],
          ],
          [
            `The other angle is $${other} \\times ${unit}^\\circ = ${other * unit}^\\circ$, and $${mine * unit} + ${other * unit} = ${total}$.`,
            `另一个角是 $${other} \\times ${unit}^\\circ = ${other * unit}^\\circ$，$${mine * unit} + ${other * unit} = ${total}$。`,
          ],
          [
            [other * unit, `That is the ${askLarge ? "smaller" : "larger"} angle.`, `这是${askLarge ? "较小" : "较大"}的角。`],
            [unit, "That is one part, not the whole angle.", "这只是一份，不是整个角。"],
            [
              total - unit,
              "That takes one part from the total instead of counting the angle's parts.",
              "这是从总和中减去一份，而不是数出这个角的份数。",
            ],
          ],
          {
            unit: "°",
            figure: tapeFigure(
              [
                {
                  pieces: [
                    ...Array.from({ length: p }, () => ({ size: 1, text: "", lit: !askLarge })),
                    ...Array.from({ length: q }, () => ({ size: 1, text: "", lit: askLarge })),
                  ],
                  total: `${total}°`,
                },
              ],
              [
                `A bar for ${total}° cut into ${p} parts and ${q} parts, with the ${askLarge ? "larger" : "smaller"} angle's parts shaded.`,
                `表示 ${total}° 的长条分成 ${p} 份和 ${q} 份，${askLarge ? "较大" : "较小"}的角所占的份涂上了颜色。`,
              ],
            ),
          },
        );
      },
      tapeFigure(
        [
          {
            pieces: [
              { size: 1, text: "36°", lit: true },
              { size: 1, text: "36°", lit: true },
              { size: 1, text: "36°" },
              { size: 1, text: "36°" },
              { size: 1, text: "36°" },
            ],
            total: "180°",
          },
        ],
        [
          "A bar for 180° cut into 5 parts of 36°: 2 shaded parts and 3 plain parts.",
          "表示 180° 的长条分成 5 份，每份 36°：2 份涂色，3 份不涂色。",
        ],
      ),
    ),
  ],
  "mean-of-a-data-set": [
    lesson(
      "the-mean-from-a-frequency-list",
      ["The mean from a frequency list", "由频数表求平均数"],
      [
        [
          "A value repeated several times counts that many times toward the total. So multiply each value by its frequency, add these products, and divide by the sum of the frequencies. If $4$ appears twice, $5$ once and $6$ twice, the total is $2 \\times 4 + 5 + 2 \\times 6 = 25$ over $2 + 1 + 2 = 5$ values, so the mean is $5$.",
          "重复出现的值要按出现次数计入总和。所以把每个值乘它的频数，把乘积相加，再除以频数之和。如果 $4$ 出现两次，$5$ 出现一次，$6$ 出现两次，总和是 $2 \\times 4 + 5 + 2 \\times 6 = 25$，共 $2 + 1 + 2 = 5$ 个值，所以平均数是 $5$。",
        ],
        [
          "Each $4$ is $1$ below $5$ and each $6$ is $1$ above, and there are two of each, so they balance at $5$.",
          "每个 $4$ 比 $5$ 小 $1$，每个 $6$ 比 $5$ 大 $1$，各有两个，所以正好平衡在 $5$。",
        ],
        [
          "Divide by the number of values, $5$, not by the number of different values, $3$.",
          "要除以数据的个数 $5$，不是不同值的个数 $3$。",
        ],
      ],
      (rng) => {
        const m = rng.int(4, 30);
        const d = rng.int(1, 3);
        const f = rng.int(2, 6);
        const g = rng.int(1, 6);
        const count = 2 * f + g;
        const total = m * count;
        return valued(
          [
            `In a data set, the value $${m - d}$ appears $${f}$ times, the value $${m}$ appears $${g}$ ${g === 1 ? "time" : "times"} and the value $${m + d}$ appears $${f}$ times. What is the mean?`,
            `数据中，$${m - d}$ 出现 $${f}$ 次，$${m}$ 出现 $${g}$ 次，$${m + d}$ 出现 $${f}$ 次。平均数是多少？`,
          ],
          m,
          [
            [
              ["Find the total", "求总和"],
              ["Multiply each value by its frequency and add:", "每个值乘它的频数再相加："],
              [`${f} \\times ${m - d} + ${g} \\times ${m} + ${f} \\times ${m + d} = ${total}`],
            ],
            [["Count the values", "数个数"], ["Add the frequencies:", "把频数相加："], [`${f} + ${g} + ${f} = ${count}`]],
            [["Divide", "相除"], ["Total over count:", "总和除以个数："], [`${total} \\div ${count} = ${m}`]],
          ],
          [
            `Each $${m - d}$ is $${d}$ below $${m}$ and each $${m + d}$ is $${d}$ above it, $${f}$ of each, so they balance at $${m}$.`,
            `每个 $${m - d}$ 比 $${m}$ 小 $${d}$，每个 $${m + d}$ 比 $${m}$ 大 $${d}$，各有 $${f}$ 个，所以正好平衡在 $${m}$。`,
          ],
          [
            [
              Q.of(total, 3),
              "That divides by the $3$ different values, not by the number of values.",
              "这是除以 $3$ 个不同的值，不是除以数据的个数。",
            ],
            [total, "That is the total; divide it by the number of values.", "这是总和，还要除以个数。"],
            [m + d, "That is the largest value, not the mean.", "这是最大的值，不是平均数。"],
            [Q.of(3 * m, count), "That adds each value once but divides by all the values.", "这是每个值只加一次，却除以全部个数。"],
          ],
        );
      },
      tableFigure(["4", "5", "6"], [2, 1, 2]),
    ),
  ],
};

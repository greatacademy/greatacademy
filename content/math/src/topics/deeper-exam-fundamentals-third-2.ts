// A third knowledge point for the second half of the exam fundamentals topics that still had two.

import type { KnowledgePointDef } from "@ga/content";
import { Q } from "@ga/subject-math";

import { reasoned } from "../wrong-reasons.ts";
import {
  chooseFilled,
  decimal,
  fraction,
  integer,
  integerWhy,
  pow,
  rationalWhy,
  signed,
  skill,
  term,
  walked,
  wholeWhy,
} from "./third-kit.ts";

/** Rng is the random source a generator receives. */
type Rng = Parameters<KnowledgePointDef["generate"]>[0];

/** nz picks a nonzero integer of size at most n. */
const nz = (rng: Rng, n: number) => rng.int(1, n) * (rng.bool() ? 1 : -1);

/** paren writes a negative number in parentheses. */
const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);

/** factorOf writes x - p as a factor. */
const factorOf = (p: number) => (p < 0 ? `(x + ${-p})` : p === 0 ? "x" : `(x - ${p})`);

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

/** deeperExamFundamentalsThird2Points holds these third knowledge points, by topic in the exam shard. */
export const deeperExamFundamentalsThird2Points: Readonly<Record<string, readonly KnowledgePointDef[]>> = {
  "modeling-geometry-problems-using-linear-equations": [
    skill(
      "an-isosceles-triangle-from-its-perimeter",
      ["An isosceles triangle from its perimeter", "由周长求等腰三角形"],
      [
        "An isosceles triangle has two equal sides, so the expression for a leg is counted twice in the perimeter. Adding the base gives one linear equation for the unknown.\n\n> **Watch out.** Both legs carry the added constant, so it appears twice in the perimeter. The sides are not all equal, so dividing the perimeter by $3$ does not give $x$, and $x$ is the base, not a leg.",
        "等腰三角形有两条相等的边，所以腰的式子在周长中算两次。再加上底，就得到关于未知数的一个一次方程。\n\n> **注意。** 两条腰都带着所加的常数，所以它在周长中出现两次。三条边并不都相等，所以周长除以 $3$ 得不到 $x$；而且 $x$ 是底，不是腰。",
      ],
      (rng) => {
        const x = rng.int(3, 40);
        const a = rng.int(1, 15);
        const p = 3 * x + 2 * a;
        const slips: readonly (readonly [number, string, string])[] = [
          [
            x + a,
            `This is the length of each equal side, $x + ${a}$. The question asks for the base $x$.`,
            `这是每条腰的长 $x + ${a}$。题目问的是底 $x$。`,
          ],
          [
            Math.floor(p / 3),
            `This divides the perimeter by $3$ as if all three sides were equal. The legs are each $${a}$ longer than the base.`,
            `这里把周长除以 $3$，好像三条边都相等。实际上每条腰都比底长 $${a}$。`,
          ],
          [
            Math.floor((p - a) / 2),
            `This subtracts $${a}$ only once and divides by $2$. The perimeter is $3x + ${2 * a}$, so subtract $${2 * a}$ and divide by $3$.`,
            `这里只减去了一个 $${a}$，又除以 $2$。周长是 $3x + ${2 * a}$，应减去 $${2 * a}$ 再除以 $3$。`,
          ],
        ];
        const kept = slips.filter(([v], i) => v !== x && slips.findIndex(([w]) => w === v) === i);
        for (let k = 1; kept.length < 3; k++)
          if (!kept.some(([v]) => v === x + k))
            kept.push([
              x + k,
              `With $x = ${x + k}$ the perimeter would be $${p + 3 * k}$, not $${p}$.`,
              `若 $x = ${x + k}$，周长是 $${p + 3 * k}$，而不是 $${p}$。`,
            ]);
        return integerWhy(
          [
            `The base of an isosceles triangle is $x$, each equal side is $x + ${a}$, and the perimeter is ${p}. What is $x$?`,
            `等腰三角形的底是 $x$，每条腰是 $x + ${a}$，周长是 ${p}。$x$ 是多少？`,
          ],
          x,
          kept,
          [
            `**Step 1: Add the three sides.** The perimeter is the base plus two equal sides:\n\n$$x + 2(x + ${a}) = 3x + ${2 * a} = ${p}$$\n\n**Step 2: Solve.** Subtract $${2 * a}$ and divide by $3$:\n\n$$3x = ${p - 2 * a}, \\quad x = ${x}$$\n\n**Check.** The sides are $${x}$, $${x + a}$ and $${x + a}$, and $${x} + ${x + a} + ${x + a} = ${p}$.`,
            `**第一步：把三条边相加。** 周长等于底加上两条相等的腰：\n\n$$x + 2(x + ${a}) = 3x + ${2 * a} = ${p}$$\n\n**第二步：求解。** 减去 $${2 * a}$ 再除以 $3$：\n\n$$3x = ${p - 2 * a}, \\quad x = ${x}$$\n\n**检验。** 三条边是 $${x}$、$${x + a}$ 和 $${x + a}$，而 $${x} + ${x + a} + ${x + a} = ${p}$。`,
          ],
        );
      },
    ),
  ],
  "modeling-using-systems-of-non-linear-equations": [
    skill(
      "a-right-triangle-from-area-and-hypotenuse",
      ["A right triangle from area and hypotenuse", "由面积和斜边求直角三角形"],
      [
        "The area gives the product of the legs and the Pythagorean theorem gives the sum of their squares. So look for two numbers with that product whose squares have that sum, or substitute and solve.\n\n> **Watch out.** The area is half the product of the legs. Double it before you look for the two legs.",
        "面积给出两直角边的积，勾股定理给出它们的平方和。所以找积和平方和都符合的两个数，或者代入求解。\n\n> **注意。** 面积是两直角边乘积的一半。找两条直角边之前要先把面积乘以 $2$。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick(triples);
        const k = 2 * rng.int(1, 8);
        const [p, q, r] = [a * k, b * k, c * k];
        const near = (v: number) =>
          [
            `$${v}$ does not work: the legs must multiply to $${p * q}$ and their squares must add up to $${r * r}$.`,
            `$${v}$ 不符合：两直角边的积必须是 $${p * q}$，平方和必须是 $${r * r}$。`,
          ] as const;
        return wholeWhy(
          [
            `A right triangle has area ${(a * b * k * k) / 2} and hypotenuse ${c * k}. What is the length of its shorter leg?`,
            `直角三角形的面积是 ${(a * b * k * k) / 2}，斜边是 ${c * k}。较短的直角边长多少？`,
          ],
          p,
          [
            [q, "This is the longer leg.", "这是较长的直角边。"],
            [
              (c - a) * k,
              "This subtracts a leg from the hypotenuse. The sides of a right triangle do not combine that way.",
              "这里用斜边减去了一条直角边。直角三角形的边不是这样相减的。",
            ],
            [r - 1, "This is just below the hypotenuse. A leg must also fit the area.", "这只是比斜边小一点的数。直角边还必须符合面积。"],
          ],
          [
            [
              ["Use the area", "利用面积"],
              ["Half the product of the legs is the area, so the legs multiply to:", "两直角边乘积的一半是面积，所以它们的积是："],
              [`2 \\times ${(p * q) / 2} = ${p * q}`],
            ],
            [
              ["Use the hypotenuse", "利用斜边"],
              ["By the Pythagorean theorem, the squares of the legs add up to:", "由勾股定理，两直角边的平方和是："],
              [`${r}^{2} = ${r * r}`],
            ],
            [
              ["Find the legs", "求两条直角边"],
              [
                `$${p}$ and $${q}$ have product $${p * q}$ and squares adding to $${r * r}$. The shorter leg is $${p}$.`,
                `$${p}$ 和 $${q}$ 的积是 $${p * q}$，平方和是 $${r * r}$。较短的直角边是 $${p}$。`,
              ],
            ],
          ],
          [
            `$\\frac{1}{2} \\times ${p} \\times ${q} = ${(p * q) / 2}$ and $${p * p} + ${q * q} = ${r * r}$.`,
            `$\\frac{1}{2} \\times ${p} \\times ${q} = ${(p * q) / 2}$，且 $${p * p} + ${q * q} = ${r * r}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "optimizing-sums-differences-products-and-quotients": [
    skill(
      "extremes-when-a-square-is-involved",
      ["Extremes when a square is involved", "含平方时的极值"],
      [
        "Squaring favors the number farthest from zero, whichever sign it has. So compare the sizes of both ends of the interval, and subtract the smallest allowed value of the other variable.\n\n> **Watch out.** The largest $x$ does not always give the largest $x^{2}$. With $-9 \\le x \\le 4$, $x = -9$ gives $81$.",
        "平方有利于离零最远的数，不管它是正是负。所以比较区间两端的绝对值，再减去另一变量允许的最小值。\n\n> **注意。** $x$ 最大时 $x^{2}$ 不一定最大。若 $-9 \\le x \\le 4$，$x = -9$ 时 $x^{2} = 81$。",
      ],
      (rng) => {
        const [p, q] = rng.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 2) as [number, number];
        const low = rng.int(1, 6);
        const high = low + rng.int(1, 9);
        const big = Math.max(p, q);
        const answer = big * big - low;
        const xAt = big === p ? -p : q;
        const notGreatest = (v: number) =>
          [
            `$${v}$ is not the greatest value: $(${xAt})^{2} - ${low} = ${answer}$ is larger.`,
            `$${v}$ 不是最大值：$(${xAt})^{2} - ${low} = ${answer}$ 更大。`,
          ] as const;
        const tooBig = (v: number) =>
          [
            `This is too big. Every allowed $x$ has $x^{2} \\le ${big * big}$ and every allowed $y$ has $y \\ge ${low}$, so the value cannot reach $${v}$.`,
            `这太大了。允许的 $x$ 都满足 $x^{2} \\le ${big * big}$，允许的 $y$ 都满足 $y \\ge ${low}$，所以取不到 $${v}$。`,
          ] as const;
        const third = q * q - low === big * big - low ? p * p - low + 1 : Math.min(p, q) ** 2 - low;
        return wholeWhy(
          [
            `If $-${p} \\le x \\le ${q}$ and $${low} \\le y \\le ${high}$, what is the greatest possible value of $x^{2} - y$?`,
            `若 $-${p} \\le x \\le ${q}$，$${low} \\le y \\le ${high}$，$x^{2} - y$ 的最大可能值是多少？`,
          ],
          answer,
          [
            [
              q * q - high,
              `This uses the right end $x = ${q}$ and the largest $y$. Subtract the least $y$, and square the end farther from zero.`,
              `这里用了右端点 $x = ${q}$ 和最大的 $y$。应减去最小的 $y$，并取离零更远的端点平方。`,
            ],
            [
              big * big - high,
              `This subtracts the largest $y$, $${high}$. To make $x^{2} - y$ large, subtract the least, $${low}$.`,
              `这里减去了最大的 $y$，即 $${high}$。要使 $x^{2} - y$ 最大，应减去最小的 $${low}$。`,
            ],
            third === Math.min(p, q) ** 2 - low
              ? [
                  third,
                  `This squares the end nearer to zero. $(${xAt})^{2} = ${big * big}$ is larger.`,
                  `这里把离零较近的端点平方了。$(${xAt})^{2} = ${big * big}$ 更大。`,
                ]
              : [third, ...notGreatest(third)],
          ],
          [
            [
              ["Make the square as large as possible", "使平方尽可能大"],
              [
                `The ends are $-${p}$ and $${q}$. The one farther from zero gives the larger square:`,
                `两个端点是 $-${p}$ 和 $${q}$。离零更远的端点平方更大：`,
              ],
              [`(-${p})^{2} = ${p * p} \\quad ${q}^{2} = ${q * q}`],
            ],
            [
              ["Make y as small as possible", "使另一变量尽可能小"],
              [`Subtracting less leaves more, so take $y = ${low}$.`, `减得越少剩得越多，所以取 $y = ${low}$。`],
            ],
            [["Combine", "合并"], ["The greatest value is:", "最大值是："], [`${big * big} - ${low} = ${answer}`]],
          ],
          [
            `Every allowed $x$ has $x^{2} \\le ${big * big}$ and every allowed $y$ has $y \\ge ${low}$, so $x^{2} - y \\le ${answer}$, reached at $x = ${xAt}$, $y = ${low}$.`,
            `允许的 $x$ 都满足 $x^{2} \\le ${big * big}$，允许的 $y$ 都满足 $y \\ge ${low}$，所以 $x^{2} - y \\le ${answer}$，在 $x = ${xAt}$，$y = ${low}$ 时取到。`,
          ],
          tooBig,
        );
      },
    ),
  ],
  "parametrizing-systems-with-infinitely-many-solutions": [
    skill(
      "using-y-as-the-parameter",
      ["Using y as the parameter", "以 y 为参数"],
      [
        "Either variable can serve as the parameter. If $y = t$, one equation alone is enough to solve for $x$, because the other equation carries the same information.\n\n> **Watch out.** Only the $y$ term moves across the equals sign, and it changes sign. The constant stays as it is.",
        "两个变量都可以作参数。如果 $y = t$，只用一个方程就能解出 $x$，因为另一个方程包含相同的信息。\n\n> **注意。** 只有含 $y$ 的项移到等号另一边，并且要变号。常数项保持不变。",
      ],
      (rng) => {
        const b = nz(rng, 9);
        const c = nz(rng, 20);
        const k = rng.int(2, 6);
        return reasoned(
          chooseFilled(
            rng,
            [
              `The system $x${signed(b)}y = ${c}$, $${k}x${signed(k * b)}y = ${k * c}$ has infinitely many solutions. If $y = t$, express $x$ in terms of $t$.`,
              `方程组 $x${signed(b)}y = ${c}$，$${k}x${signed(k * b)}y = ${k * c}$ 有无穷多解。若 $y = t$，用 $t$ 表示 $x$。`,
            ],
            `x = ${c}${signed(-b)}t`,
            [`x = ${c}${signed(b)}t`, `x = ${-c}${signed(-b)}t`, `x = ${k * c}${signed(-b)}t`],
            walked(
              [
                [
                  ["Use one equation", "只用一个方程"],
                  [
                    `The second equation is $${k}$ times the first, so the first is enough. Put $y = t$ in it:`,
                    `第二个方程是第一个的 $${k}$ 倍，所以只用第一个就够了。代入 $y = t$：`,
                  ],
                  [`x${signed(b)}t = ${c}`],
                ],
                [
                  ["Move the t term", "移项"],
                  ["Move the $t$ term to the right, changing its sign:", "把含 $t$ 的项移到右边，并变号："],
                  [`x = ${c}${signed(-b)}t`],
                ],
              ],
              [
                `In the second equation: $${k}(${c}${signed(-b)}t)${signed(k * b)}t = ${k * c}${signed(-k * b)}t${signed(k * b)}t = ${k * c}$.`,
                `代入第二个方程：$${k}(${c}${signed(-b)}t)${signed(k * b)}t = ${k * c}${signed(-k * b)}t${signed(k * b)}t = ${k * c}$。`,
              ],
            ),
          ),
          [
            [
              `$x = ${c}${signed(b)}t$`,
              "This keeps the sign of the $t$ term. Moving it across the equals sign changes its sign.",
              "这里没有给 $t$ 项变号。移到等号另一边时要变号。",
            ],
            [
              `$x = ${-c}${signed(-b)}t$`,
              `This changes the sign of $${c}$ too. Only the $t$ term moves.`,
              `这里把 $${c}$ 的符号也改了。只有 $t$ 项移动。`,
            ],
            [
              `$x = ${k * c}${signed(-b)}t$`,
              `This takes $${k * c}$ from the second equation without dividing it by $${k}$.`,
              `这里用了第二个方程的 $${k * c}$，却没有除以 $${k}$。`,
            ],
          ],
        );
      },
    ),
  ],
  "partitioning-totals-using-ratios": [
    skill(
      "a-total-from-a-middle-share",
      ["A total from a middle share", "由中间一份求总量"],
      [
        "Any one share reveals the size of a single part, by dividing it by its number in the ratio. The total is then that part size times the sum of the numbers in the ratio.",
        "任一份除以它在比中的数，就得到一份的大小。总量就是这一份的大小乘比中各数之和。",
      ],
      (rng) => {
        const [a, b, c] = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3) as [number, number, number];
        const u = rng.int(3, 30);
        return integer(
          [
            `A prize is split in the ratio $${a} : ${b} : ${c}$. The second share is ${b * u} dollars. How many dollars is the whole prize?`,
            `奖金按 $${a} : ${b} : ${c}$ 分配。第二份是 ${b * u} 美元。全部奖金是多少美元？`,
          ],
          (a + b + c) * u,
          [(a + c) * u, 3 * b * u, b * u + a + c],
          [`One part is ${u}, and there are ${a + b + c} parts.`, `一份是 ${u}，共 ${a + b + c} 份。`],
        );
      },
    ),
  ],
  "properties-of-real-number-operations": [
    skill(
      "additive-and-multiplicative-inverses",
      ["Additive and multiplicative inverses", "相反数与倒数"],
      [
        "The additive inverse of a number sums with it to 0, so it changes the sign. The multiplicative inverse multiplies with it to 1, so it flips the fraction and keeps the sign.",
        "一个数的相反数与它的和是 0，所以符号改变。倒数与它的积是 1，所以分数颠倒，符号不变。",
      ],
      (rng) => {
        const q = rng.int(2, 15);
        const p = rng.int(1, 15) * (rng.bool() ? 1 : -1);
        const v = Q.of(p, q);
        const add = rng.bool();
        const inverse = Q.of(q, p);
        const negative = Q.of(-p, q);
        return fraction(
          add
            ? [`What is the additive inverse of $${v.toLatex()}$?`, `$${v.toLatex()}$ 的相反数是多少？`]
            : [`What is the multiplicative inverse of $${v.toLatex()}$?`, `$${v.toLatex()}$ 的倒数是多少？`],
          add ? negative : inverse,
          add ? [v, inverse, Q.of(-q, p)] : [v, negative, Q.of(-q, p)],
          add
            ? [`Adding it to the number must give 0.`, `它与原数相加必须得 0。`]
            : [`Multiplying it by the number must give 1.`, `它与原数相乘必须得 1。`],
        );
      },
    ),
  ],
  "quadratic-vs-exponential-models": [
    skill(
      "the-next-entry-from-the-pattern",
      ["The next entry from the pattern", "由规律求下一项"],
      [
        "Constant second differences mark a quadratic, while a constant ratio marks an exponential. Once the pattern is identified, it extends the table by one more entry without needing the whole formula.\n\n> **Watch out.** For a quadratic the next difference is the last difference plus the second difference, not the last difference again. For an exponential multiply the last entry by the ratio; adding the last difference treats the data as linear.",
        "二阶差分恒定说明是二次函数，比值恒定说明是指数函数。识别规律之后，不需要完整公式就能把表格再延伸一项。\n\n> **注意。** 对二次函数，下一个差等于最后一个差加上二阶差分，而不是再用一次最后一个差。对指数函数，要把最后一项乘以比值；加上最后一个差就把数据当成一次的了。",
      ],
      (rng) => {
        const expo = rng.bool();
        const xs = [0, 1, 2, 3];
        /** fill keeps the distinct wrong values other than the answer and adds nearby ones until there are three. */
        const fill = (
          answer: number,
          slips: readonly (readonly [number, string, string])[],
          near: (v: number) => readonly [string, string],
        ) => {
          const kept = slips.filter(([v], i) => v !== answer && slips.findIndex(([w]) => w === v) === i);
          for (let k = 1; kept.length < 3; k++) if (!kept.some(([v]) => v === answer + k)) kept.push([answer + k, ...near(answer + k)]);
          return kept;
        };
        if (expo) {
          const a = rng.int(1, 9);
          const b = rng.int(2, 5);
          const ys = xs.map((x) => a * b ** x);
          const last = a * b ** 3;
          const answer = a * b ** 4;
          const notTimes = (v: number) =>
            [
              `This is not $${b}$ times the last entry: $${last} \\times ${b} = ${answer}$, not $${v}$.`,
              `这不是最后一项的 $${b}$ 倍：$${last} \\times ${b} = ${answer}$，而不是 $${v}$。`,
            ] as const;
          return integerWhy(
            [`What is $f(4)$ if the table follows its pattern? ${table(xs, ys)}`, `如果表格符合它的规律，$f(4)$ 是多少？${table(xs, ys)}`],
            answer,
            fill(
              answer,
              [
                [
                  last + (last - a * b ** 2),
                  `This adds the last difference, $${last - a * b ** 2}$, again, as if the data were linear. Each entry is $${b}$ times the one before.`,
                  `这里又加了一次最后一个差 $${last - a * b ** 2}$，好像数据是一次的。实际上每一项是前一项的 $${b}$ 倍。`,
                ],
                [
                  last + a,
                  `This adds the first entry, $${a}$, to the last one. Each entry is $${b}$ times the one before.`,
                  `这里把第一项 $${a}$ 加到了最后一项上。实际上每一项是前一项的 $${b}$ 倍。`,
                ],
                [
                  last * 2 === answer ? answer + 1 : last * 2,
                  ...(last * 2 === answer
                    ? notTimes(answer + 1)
                    : ([
                        `This doubles the last entry, but the ratio is $${b}$, not $2$.`,
                        `这里把最后一项乘以了 $2$，但比值是 $${b}$，不是 $2$。`,
                      ] as const)),
                ],
              ],
              notTimes,
            ),
            [
              `**Step 1: Find the ratio.** Each entry is $${b}$ times the one before: $\\frac{${ys[1]}}{${ys[0]}} = ${b}$, and so on along the table.\n\n**Step 2: Multiply the last entry by the ratio.**\n\n$$f(4) = ${last} \\times ${b} = ${answer}$$\n\n**Check.** Starting from $f(0) = ${a}$ and multiplying by $${b}$ four times gives $${a === 1 ? "" : `${a} \\times `}${b}^{4} = ${answer}$.`,
              `**第一步：求比值。** 每一项都是前一项的 $${b}$ 倍：$\\frac{${ys[1]}}{${ys[0]}} = ${b}$，表中其余各项也一样。\n\n**第二步：把最后一项乘以比值。**\n\n$$f(4) = ${last} \\times ${b} = ${answer}$$\n\n**检验。** 从 $f(0) = ${a}$ 开始乘以 $${b}$ 四次，得 $${a === 1 ? "" : `${a} \\times `}${b}^{4} = ${answer}$。`,
            ],
          );
        }
        const a = rng.int(1, 5);
        const b = rng.int(-6, 9);
        const c = rng.int(-9, 9);
        const ys = xs.map((x) => a * x * x + b * x + c);
        const d = (ys[3] as number) - (ys[2] as number);
        const y3 = ys[3] as number;
        const answer = 16 * a + 4 * b + c;
        const next = d + 2 * a;
        const diffs = ys.slice(1).map((y, i) => y - (ys[i] as number));
        const wrongDiff = (v: number) =>
          [
            `This makes the next difference $${v - y3}$, but it must be $${paren(d)} + ${2 * a} = ${next}$.`,
            `这样下一个差是 $${v - y3}$，但它应当是 $${paren(d)} + ${2 * a} = ${next}$。`,
          ] as const;
        return integerWhy(
          [
            `The table shows values of a quadratic function $f$. What is $f(4)$? ${table(xs, ys)}`,
            `表格给出二次函数 $f$ 的一些值。$f(4)$ 是多少？${table(xs, ys)}`,
          ],
          answer,
          fill(
            answer,
            [
              [
                y3 + d,
                `This repeats the last difference, $${d}$, as if the data were linear. The differences grow by $${2 * a}$ each time.`,
                `这里重复了最后一个差 $${d}$，好像数据是一次的。差每次增加 $${2 * a}$。`,
              ],
              [
                y3 + 2 * d,
                `This doubles the last difference. The next difference is the last one plus the second difference, $${2 * a}$.`,
                `这里把最后一个差乘以了 $2$。下一个差等于最后一个差加上二阶差分 $${2 * a}$。`,
              ],
              [
                y3 + d + a,
                `This adds $${a}$ to the last difference. The second difference is $${2 * a}$.`,
                `这里给最后一个差加上了 $${a}$。二阶差分是 $${2 * a}$。`,
              ],
            ],
            wrongDiff,
          ),
          [
            `**Step 1: Find the differences.** The outputs change by ${diffs.map((v) => `$${v}$`).join(", ")}, and these differences grow by $${2 * a}$ each time.\n\n**Step 2: Extend the pattern.** The next difference is $${paren(d)} + ${2 * a} = ${next}$, so\n\n$$f(4) = ${y3}${signed(next)} = ${answer}$$\n\n**Check.** With $f(4) = ${answer}$ the last difference is $${answer} - ${paren(y3)} = ${next}$, and $${next} - ${paren(d)} = ${2 * a}$, the same second difference.`,
            `**第一步：求差。** 函数值依次变化 ${diffs.map((v) => `$${v}$`).join("、")}，这些差每次增加 $${2 * a}$。\n\n**第二步：延续规律。** 下一个差是 $${paren(d)} + ${2 * a} = ${next}$，所以\n\n$$f(4) = ${y3}${signed(next)} = ${answer}$$\n\n**检验。** 当 $f(4) = ${answer}$ 时，最后一个差是 $${answer} - ${paren(y3)} = ${next}$，而 $${next} - ${paren(d)} = ${2 * a}$，二阶差分不变。`,
          ],
        );
      },
    ),
  ],
  "real-number-restrictions": [
    skill(
      "a-root-and-a-denominator-together",
      ["A root and a denominator together", "根式与分母并存"],
      [
        "Each restriction must hold at once. The expression under the root must be at least zero, and the denominator must not be zero, so remove that one value from the allowed integers.",
        "每个限制都要同时满足。根号下的式子不小于零，分母不等于零，所以要从允许的整数中去掉那一个值。",
      ],
      (rng) => {
        const a = rng.int(-8, 8);
        const b = a + rng.int(1, 6);
        const c = b + rng.int(1, 12);
        const inner = a < 0 ? `x + ${-a}` : a === 0 ? "x" : `x - ${a}`;
        const below = b < 0 ? `x + ${-b}` : b === 0 ? "x" : `x - ${b}`;
        return integer(
          [
            `How many integers $x$ with $x \\le ${c}$ make $\\frac{\\sqrt{${inner}}}{${below}}$ a real number?`,
            `满足 $x \\le ${c}$ 的整数 $x$ 中，有多少个使 $\\frac{\\sqrt{${inner}}}{${below}}$ 是实数？`,
          ],
          c - a,
          [c - a + 1, c - b, c - a - 1],
          [
            `The integers from ${a} to ${c} number ${c - a + 1}, and ${b} must be left out.`,
            `从 ${a} 到 ${c} 的整数有 ${c - a + 1} 个，要去掉 ${b}。`,
          ],
        );
      },
    ),
  ],
  "reasoning-about-coefficients-in-quadratic-equations-using-the-factor-theorem": [
    skill(
      "the-linear-coefficient-from-a-factor",
      ["The linear coefficient from a factor", "由因式求一次项系数"],
      [
        "If $x - r$ is a factor, then $r$ is a zero, so substituting it gives zero. When the constant term is known, this equation has just one unknown, which is the coefficient of $x$.\n\n> **Watch out.** The factor $x - r$ gives the zero $x = r$, with the opposite sign to the number shown in $x + r$.",
        "如果 $x - r$ 是因式，那么 $r$ 是零点，代入得零。常数项已知时，这个方程只有一个未知数，就是 $x$ 的系数。\n\n> **注意。** 因式 $x - r$ 给出零点 $x = r$；若写成 $x + r$，零点的符号与所写的数相反。",
      ],
      (rng) => {
        const r = nz(rng, 12);
        const s = nz(rng, 12);
        const answer = -(r + s);
        const rb = `${r * r}${r < 0 ? " - " : " + "}${term(Math.abs(r), "b")}${signed(r * s)}`;
        const near = (v: number) =>
          [
            `With $b = ${v}$, $x = ${r}$ gives $${r * r}${signed(v * r)}${signed(r * s)} = ${r * r + v * r + r * s}$, not $0$.`,
            `当 $b = ${v}$ 时，代入 $x = ${r}$ 得 $${r * r}${signed(v * r)}${signed(r * s)} = ${r * r + v * r + r * s}$，不是 $0$。`,
          ] as const;
        return wholeWhy(
          [
            `If $${factorOf(r).replace(/[()]/g, "")}$ is a factor of $x^2 + bx${signed(r * s)}$, what is $b$?`,
            `若 $${factorOf(r).replace(/[()]/g, "")}$ 是 $x^2 + bx${signed(r * s)}$ 的因式，$b$ 是多少？`,
          ],
          answer,
          [
            [r + s, "This gets the sign wrong. $b$ is minus the sum of the zeros.", "这里符号弄错了。$b$ 是两个零点之和的相反数。"],
            [r * s, "This is the constant term, not $b$.", "这是常数项，不是 $b$。"],
            [
              s - r,
              `This uses $${-r}$ as the zero. The factor $${factorOf(r).replace(/[()]/g, "")}$ gives $x = ${r}$.`,
              `这里把零点当成了 $${-r}$。因式 $${factorOf(r).replace(/[()]/g, "")}$ 给出 $x = ${r}$。`,
            ],
          ],
          [
            [
              ["Substitute the zero", "代入零点"],
              [
                `The factor gives the zero $x = ${r}$, so the quadratic is $0$ there:`,
                `这个因式给出零点 $x = ${r}$，所以二次式在这里等于 $0$：`,
              ],
              [`${rb} = 0`],
            ],
            [
              ["Solve for b", "解出系数"],
              ["Move the numbers to the right and divide:", "把数移到右边再相除："],
              [`${term(r, "b")} = ${-(r * r + r * s)}`, ...(r === 1 ? [] : [`b = ${answer}`])],
            ],
          ],
          [
            `The other zero is $${s}$: $${factorOf(r)}${factorOf(s)} = x^{2}${signed(answer)}x${signed(r * s)}$.`,
            `另一个零点是 $${s}$：$${factorOf(r)}${factorOf(s)} = x^{2}${signed(answer)}x${signed(r * s)}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "reasoning-about-coefficients-of-quadratics-using-standard-and-factored-forms": [
    skill(
      "the-sum-of-the-zeros",
      ["The sum of the zeros", "零点之和"],
      [
        "Expanding $a(x - p)(x - q)$ shows that the coefficient of $x$ is $-a(p + q)$. So the sum of the zeros can be read from the standard form as $-b$ divided by $a$, with no factoring.\n\n> **Watch out.** Keep the minus sign and divide by $a$. The sum is $-\\frac{b}{a}$, not $b$ and not $\\frac{b}{a}$.",
        "展开 $a(x - p)(x - q)$ 可知 $x$ 的系数是 $-a(p + q)$。所以不用分解，由标准形式就能读出零点之和：$-b$ 除以 $a$。\n\n> **注意。** 不要丢掉负号，并且要除以 $a$。和是 $-\\frac{b}{a}$，不是 $b$，也不是 $\\frac{b}{a}$。",
      ],
      (rng) => {
        const a = nz(rng, 6);
        const s = nz(rng, 12);
        const c = nz(rng, 30);
        const b = -a * s;
        const near = (v: number) =>
          [`$-(${b}) \\div ${paren(a)} = ${s}$, not $${v}$.`, `$-(${b}) \\div ${paren(a)} = ${s}$，不是 $${v}$。`] as const;
        return wholeWhy(
          [
            `The quadratic $f(x) = ${a === 1 ? "" : a === -1 ? "-" : a}x^2${signed(b)}x${signed(c)}$ has two zeros. What is their sum, counting complex zeros if necessary?`,
            `二次函数 $f(x) = ${a === 1 ? "" : a === -1 ? "-" : a}x^2${signed(b)}x${signed(c)}$ 有两个零点（必要时算上复数零点）。它们的和是多少？`,
          ],
          s,
          [
            [-s, "This is $\\frac{b}{a}$ without the minus sign.", "这是没有负号的 $\\frac{b}{a}$。"],
            [b, `This is $b$ itself. Divide by $a = ${a}$ and change the sign.`, `这是 $b$ 本身。还要除以 $a = ${a}$ 并变号。`],
            [a * s, `This multiplies by $a$ instead of dividing.`, `这里乘了 $a$，应该除以 $a$。`],
          ],
          [
            [
              ["Read the coefficients", "读出系数"],
              [`Here $a = ${a}$ and $b = ${b}$.`, `这里 $a = ${a}$，$b = ${b}$。`],
            ],
            [
              ["Use the sum of the zeros", "用零点之和公式"],
              ["The zeros add up to $-\\frac{b}{a}$:", "零点之和是 $-\\frac{b}{a}$："],
              [`-(${b}) \\div ${paren(a)} = ${s}`],
            ],
          ],
          [
            `Expanding $a(x - p)(x - q)$ gives $ax^{2} - a(p + q)x + apq$. So $-a(p + q) = ${b}$, and $p + q = ${b} \\div ${paren(-a)} = ${s}$.`,
            `展开 $a(x - p)(x - q)$ 得 $ax^{2} - a(p + q)x + apq$。所以 $-a(p + q) = ${b}$，$p + q = ${b} \\div ${paren(-a)} = ${s}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "reasoning-about-coefficients-of-quadratics-using-symmetry": [
    skill(
      "the-other-zero-from-the-axis",
      ["The other zero from the axis", "由对称轴求另一个零点"],
      [
        "The two zeros of a quadratic lie the same distance from its axis of symmetry. So reflect the known zero over the axis, which gives twice the axis value minus the zero.\n\n> **Watch out.** Reflect over the axis $x = h$, not over the $y$-axis. The other zero is $2h$ minus the known one.",
        "二次函数的两个零点到对称轴的距离相等。所以把已知零点关于对称轴反射，得到对称轴值的两倍减去这个零点。\n\n> **注意。** 要关于对称轴 $x = h$ 反射，而不是关于 $y$ 轴。另一个零点是 $2h$ 减去已知零点。",
      ],
      (rng) => {
        const h = nz(rng, 9);
        const d = nz(rng, 12);
        const near = (v: number) =>
          [
            `$x = ${v}$ is $${Math.abs(v - h)}$ from the axis, not $${Math.abs(d)}$.`,
            `$x = ${v}$ 到对称轴的距离是 $${Math.abs(v - h)}$，不是 $${Math.abs(d)}$。`,
          ] as const;
        return wholeWhy(
          [
            `The graph of a quadratic function has axis of symmetry $x = ${h}$ and crosses the $x$-axis at $x = ${h + d}$. Where else does it cross?`,
            `二次函数图象的对称轴是 $x = ${h}$，与 $x$ 轴交于 $x = ${h + d}$。另一个交点在哪里？`,
          ],
          h - d,
          [
            [
              -(h + d),
              "This reflects across the $y$-axis instead of across the axis of symmetry.",
              "这是关于 $y$ 轴对称，而不是关于对称轴。",
            ],
            [h, "This is the axis itself, not a zero.", "这是对称轴本身，不是零点。"],
            [
              2 * h + d,
              "This goes the wrong way. The other zero is on the far side of the axis.",
              "方向反了。另一个零点在对称轴的另一侧。",
            ],
          ],
          [
            [
              ["Find the distance to the axis", "求到对称轴的距离"],
              ["Subtract the axis value from the known zero:", "用已知零点减去对称轴的值："],
              [`${h + d} - ${paren(h)} = ${d}`],
            ],
            [
              ["Go the same distance the other way", "向另一侧走同样的距离"],
              ["The other zero is as far on the far side:", "另一个零点在另一侧，距离相同："],
              [`${h} - ${paren(d)} = ${h - d}`],
            ],
          ],
          [
            `The midpoint of the zeros is the axis: $\\frac{${h + d} + ${paren(h - d)}}{2} = ${h}$.`,
            `两个零点的中点就是对称轴：$\\frac{${h + d} + ${paren(h - d)}}{2} = ${h}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "reasoning-about-congruent-triangles": [
    skill(
      "the-information-that-is-not-enough",
      ["The information that is not enough", "不足以判定的条件"],
      [
        "Three equal pairs of angles only prove that triangles have the same shape, not the same size. So matching angles alone give similarity, while the valid criteria always include at least one side.\n\n> **Watch out.** SSS, SAS and ASA each prove congruence, but three equal angles do not. A small triangle and its enlargement have the same angles and different sides.",
        "三对相等的角只能说明三角形形状相同，不能说明大小相同。所以只有角相等得到的是相似，而有效的判定至少包含一条边。\n\n> **注意。** 边边边、边角边和角边角都能证明全等，但三对角相等不能。一个小三角形和它的放大图形角都相等，边却不相等。",
      ],
      (rng) => {
        const [a, b, c, d, e, f] = rng.sample(
          ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M", "N", "P", "Q", "R", "S", "T"],
          6,
        ) as [string, string, string, string, string, string];
        const tri = `\\triangle ${a}${b}${c}`;
        const other = `\\triangle ${d}${e}${f}`;
        const sss = `${a}${b} = ${d}${e},\\ ${b}${c} = ${e}${f},\\ ${a}${c} = ${d}${f}`;
        const sas = `${a}${b} = ${d}${e},\\ \\angle ${b} = \\angle ${e},\\ ${b}${c} = ${e}${f}`;
        const asa = `\\angle ${a} = \\angle ${d},\\ ${a}${b} = ${d}${e},\\ \\angle ${b} = \\angle ${e}`;
        return reasoned(
          chooseFilled(
            rng,
            [`Which of these does not by itself prove $${tri} \\cong ${other}$?`, `下面哪一组条件本身不能证明 $${tri} \\cong ${other}$？`],
            `\\angle ${a} = \\angle ${d},\\ \\angle ${b} = \\angle ${e},\\ \\angle ${c} = \\angle ${f}`,
            [sss, sas, asa],
            walked(
              [
                [
                  ["Match each set to a criterion", "把每组条件对应到判定"],
                  [
                    "Three sides is SSS; two sides with the angle between them is SAS; two angles with the side between them is ASA. Each proves congruence.",
                    "三条边是边边边；两边及其夹角是边角边；两角及其夹边是角边角。它们都能证明全等。",
                  ],
                ],
                [
                  ["Look at the angles alone", "看只有角的条件"],
                  [
                    "Three equal angles fix the shape but not the size, so they prove only similarity.",
                    "三对角相等只确定形状，不确定大小，所以只能证明相似。",
                  ],
                ],
              ],
              [
                "A triangle with sides $3$, $4$, $5$ and one with sides $6$, $8$, $10$ have the same angles but are not congruent.",
                "边长为 $3$、$4$、$5$ 的三角形与边长为 $6$、$8$、$10$ 的三角形角都相等，但并不全等。",
              ],
            ),
          ),
          [
            [`$${sss}$`, "Three pairs of equal sides prove congruence by SSS.", "三对边相等，由边边边可证全等。"],
            [
              `$${sas}$`,
              `The angle at $${b}$ lies between $${a}${b}$ and $${b}${c}$, so this proves congruence by SAS.`,
              `$${b}$ 处的角夹在 $${a}${b}$ 与 $${b}${c}$ 之间，所以由边角边可证全等。`,
            ],
            [
              `$${asa}$`,
              `The side $${a}${b}$ lies between the angles at $${a}$ and $${b}$, so this proves congruence by ASA.`,
              `边 $${a}${b}$ 夹在 $${a}$、$${b}$ 两处的角之间，所以由角边角可证全等。`,
            ],
          ],
        );
      },
    ),
  ],
  "reasoning-about-multi-leg-travel": [
    skill(
      "the-time-saved-by-a-faster-speed",
      ["The time saved by a faster speed", "提速节省的时间"],
      [
        "Time is distance divided by speed, so each speed gives its own time for the same trip. Subtract the two times, and convert from hours to minutes by multiplying by 60.",
        "时间等于路程除以速度，所以同一段路每种速度有各自的时间。两个时间相减，再乘 60 把小时化成分钟。",
      ],
      (rng) => {
        const b = rng.int(1, 6);
        const a = b + rng.int(1, 4);
        const k = rng.int(3, 15);
        return integer(
          [
            `A trip of ${k * a * b} miles is driven at ${k * a} miles per hour instead of ${k * b} miles per hour. How many minutes does this save?`,
            `一段 ${k * a * b} 英里的路程以每小时 ${k * a} 英里代替每小时 ${k * b} 英里行驶。这样节省多少分钟？`,
          ],
          60 * (a - b),
          [a - b, 60 * a, k * (a - b)],
          [`The times are ${a} and ${b} hours, a difference of ${a - b} hours.`, `时间分别是 ${a} 小时和 ${b} 小时，相差 ${a - b} 小时。`],
        );
      },
    ),
  ],
  "reasoning-about-similar-triangles": [
    skill(
      "an-area-from-a-side-ratio",
      ["An area from a side ratio", "由边长比求面积"],
      [
        "Lengths of similar triangles scale by the ratio of matching sides, but areas scale by the square of that ratio, because area has two dimensions. So square the side ratio before scaling the area.\n\n> **Watch out.** Scaling the area by the side ratio itself gives too small an answer, and cubing it is for volumes. Adding the difference in side lengths to the area mixes a length with an area.",
        "相似三角形的长度按对应边之比缩放，而面积按这个比的平方缩放，因为面积有两个维度。所以缩放面积前要先把边长比平方。\n\n> **注意。** 直接按边长比缩放面积，得到的结果太小；立方是体积用的。把边长之差加到面积上，是把长度和面积混在一起了。",
      ],
      (rng) => {
        const p = rng.int(1, 6);
        const q = p + rng.int(1, 5);
        const v = rng.int(1, 8);
        const u = rng.int(1, 4);
        const area = p * p * v;
        return wholeWhy(
          [
            `$\\triangle ABC \\sim \\triangle DEF$, with $AB = ${p * u}$ and $DE = ${q * u}$. If the area of $\\triangle ABC$ is ${area}, what is the area of $\\triangle DEF$?`,
            `$\\triangle ABC \\sim \\triangle DEF$，$AB = ${p * u}$，$DE = ${q * u}$。若 $\\triangle ABC$ 的面积是 ${area}，$\\triangle DEF$ 的面积是多少？`,
          ],
          q * q * v,
          [
            [
              p * q * v,
              `This scales the area by the side ratio $\\frac{${q}}{${p}}$ once; areas scale by its square.`,
              `这里只按边长比 $\\frac{${q}}{${p}}$ 缩放了一次；面积要按它的平方缩放。`,
            ],
            [
              q * q * q * v,
              `This scales by the cube of $\\frac{${q}}{${p}}$, which is for volumes; areas scale by the square.`,
              `这里按 $\\frac{${q}}{${p}}$ 的立方缩放，那是体积用的；面积按平方缩放。`,
            ],
            [
              area + (q - p) * u,
              `This adds the difference in side lengths, $${(q - p) * u}$, to the area; scale the area by the square of the ratio.`,
              `这里把边长之差 $${(q - p) * u}$ 加到了面积上；应把面积乘以边长比的平方。`,
            ],
          ],
          [
            [
              ["Find the side ratio", "求边长比"],
              ["Compare the matching sides:", "比较对应边："],
              [`AB : DE = ${p * u} : ${q * u} = ${p} : ${q}`],
            ],
            [
              ["Square it", "平方"],
              ["Areas scale by the square of the side ratio:", "面积按边长比的平方缩放："],
              [`${p}^{2} : ${q}^{2} = ${p * p} : ${q * q}`],
            ],
            [
              ["Scale the area", "缩放面积"],
              [`The area $${area}$ is $${p * p}$ parts, so one part is $${v}$:`, `面积 $${area}$ 是 $${p * p}$ 份，所以一份是 $${v}$：`],
              [`${q * q} \\times ${v} = ${q * q * v}`],
            ],
          ],
          [
            `$\\frac{${q * q * v}}{${area}} = \\frac{${q * q}}{${p * p}} = \\left(\\frac{${q}}{${p}}\\right)^{2}$.`,
            `$\\frac{${q * q * v}}{${area}} = \\frac{${q * q}}{${p * p}} = \\left(\\frac{${q}}{${p}}\\right)^{2}$。`,
          ],
          (w) => [
            `$${w}$ is not $${q * q}$ parts of $${v}$; the area ratio is $${p * p} : ${q * q}$.`,
            `$${w}$ 不是 $${q * q}$ 个 $${v}$；面积比是 $${p * p} : ${q * q}$。`,
          ],
        );
      },
    ),
  ],
  "reasoning-from-a-rectangular-prism": [
    skill(
      "an-edge-from-the-diagonal",
      ["An edge from the diagonal", "由对角线求棱长"],
      [
        "The square of the space diagonal is the sum of the squares of the three edges. So subtract the squares of the two known edges from the square of the diagonal, and take the root.",
        "体对角线的平方等于三条棱的平方和。所以从对角线的平方中减去两条已知棱的平方，再开方。",
      ],
      (rng) => {
        const [a, b, c, d] = rng.pick<[number, number, number, number]>([
          [1, 2, 2, 3],
          [2, 3, 6, 7],
          [1, 4, 8, 9],
          [4, 4, 7, 9],
          [2, 6, 9, 11],
          [6, 6, 7, 11],
          [3, 4, 12, 13],
          [2, 5, 14, 15],
          [2, 10, 11, 15],
          [8, 9, 12, 17],
        ]);
        const k = rng.int(1, 4);
        return integer(
          [
            `A rectangular box is ${a * k} cm long and ${b * k} cm wide, and its space diagonal is ${d * k} cm. How tall is it?`,
            `长方体盒子长 ${a * k} 厘米，宽 ${b * k} 厘米，体对角线长 ${d * k} 厘米。它有多高？`,
          ],
          c * k,
          [(d - a - b) * k > 0 ? (d - a - b) * k : c * k + 1, d * k, (a + b) * k],
          [
            `$${d * k}^{2} - ${a * k}^{2} - ${b * k}^{2} = ${c * c * k * k}$, whose root is ${c * k}.`,
            `$${d * k}^{2} - ${a * k}^{2} - ${b * k}^{2} = ${c * c * k * k}$，它的平方根是 ${c * k}。`,
          ],
        );
      },
    ),
  ],
  "reasoning-from-complex-products-and-nonreal-zeros": [
    skill(
      "the-product-of-a-conjugate-pair",
      ["The product of a conjugate pair", "共轭复数的积"],
      [
        "Nonreal zeros of a real quadratic come in conjugate pairs, and their product is the constant term. That product is always real and positive, equal to the sum of the squares of the real and imaginary parts.",
        "实系数二次式的非实数零点成共轭对，它们的积就是常数项。这个积总是正实数，等于实部与虚部的平方和。",
      ],
      (rng) => {
        const a = nz(rng, 12);
        const b = rng.int(1, 12);
        return integer(
          [
            `The quadratic $x^{2} + bx + c$ has real coefficients, and one zero is $${a} + ${b === 1 ? "" : b}i$. What is $c$?`,
            `实系数二次式 $x^{2} + bx + c$ 有一个零点 $${a} + ${b === 1 ? "" : b}i$。$c$ 是多少？`,
          ],
          a * a + b * b,
          [a * a - b * b, -2 * a, a * a + b],
          [
            `The other zero is the conjugate, and the product is $${a * a} + ${b * b}$.`,
            `另一个零点是共轭复数，积是 $${a * a} + ${b * b}$。`,
          ],
        );
      },
    ),
  ],
  "reasoning-from-composite-circle-figures": [
    skill(
      "a-ring-from-its-circumferences",
      ["A ring from its circumferences", "由周长求圆环"],
      [
        "A circumference gives a radius after dividing by $2\\pi$. The area of a ring is then $\\pi$ times the difference of the squares of the radii, not the square of the difference.",
        "周长除以 $2\\pi$ 得半径。圆环的面积是 $\\pi$ 乘半径平方的差，而不是差的平方。",
      ],
      (rng) => {
        const r = rng.int(1, 12);
        const s = r + rng.int(1, 9);
        return integer(
          [
            `Two circles share a center and have circumferences $${2 * r}\\pi$ and $${2 * s}\\pi$. The area of the ring between them is $k\\pi$. What is $k$?`,
            `两个同心圆的周长是 $${2 * r}\\pi$ 和 $${2 * s}\\pi$。它们之间圆环的面积是 $k\\pi$。$k$ 是多少？`,
          ],
          s * s - r * r,
          [(s - r) ** 2, 4 * (s * s - r * r), s * s + r * r],
          [
            `The radii are ${r} and ${s}, and $${s * s} - ${r * r} = ${s * s - r * r}$.`,
            `半径是 ${r} 和 ${s}，$${s * s} - ${r * r} = ${s * s - r * r}$。`,
          ],
        );
      },
    ),
  ],
  "reasoning-from-compound-right-triangles": [
    skill(
      "two-triangles-on-a-shared-hypotenuse",
      ["Two triangles on a shared hypotenuse", "共用斜边的两个三角形"],
      [
        "A segment can be the hypotenuse of one right triangle and a leg of another. So use the first triangle to find its length, and then use the theorem again in the second triangle.",
        "一条线段可以是一个直角三角形的斜边，又是另一个的直角边。所以先由第一个三角形求它的长度，再在第二个三角形中使用勾股定理。",
      ],
      (rng) => {
        const [a, b, c, d, e] = rng.pick<[number, number, number, number, number]>([
          [3, 4, 5, 12, 13],
          [6, 8, 10, 24, 26],
          [9, 12, 15, 20, 25],
          [5, 12, 13, 84, 85],
          [7, 24, 25, 60, 65],
          [15, 20, 25, 60, 65],
          [8, 6, 10, 24, 26],
          [12, 9, 15, 36, 39],
        ]);
        const k = rng.int(1, 4);
        return integer(
          [
            `In right triangle $ABC$, the right angle is at $B$, $AB = ${a * k}$ and $BC = ${b * k}$. In right triangle $ACD$, the right angle is at $C$ and $CD = ${d * k}$. What is $AD$?`,
            `在直角三角形 $ABC$ 中，直角在 $B$，$AB = ${a * k}$，$BC = ${b * k}$。在直角三角形 $ACD$ 中，直角在 $C$，$CD = ${d * k}$。$AD$ 是多少？`,
          ],
          e * k,
          [c * k, (a + d) * k, (c + d) * k],
          [`First $AC = ${c * k}$, and then $AD = ${e * k}$.`, `先得 $AC = ${c * k}$，再得 $AD = ${e * k}$。`],
        );
      },
    ),
  ],
  "reasoning-from-direction-and-displacement": [
    skill(
      "the-displacement-that-returns",
      ["The displacement that returns", "返回起点的位移"],
      [
        "To return to the start, the last displacement must cancel the sum of the earlier ones. So add the moves one component at a time, and change the sign of both components.",
        "要回到起点，最后的位移必须抵消前面位移的和。所以逐个分量相加，再把两个分量都变号。",
      ],
      (rng) => {
        const [a, b, c, d] = [nz(rng, 9), nz(rng, 9), nz(rng, 9), nz(rng, 9)];
        return chooseFilled(
          rng,
          [
            `A robot moves by $\\langle ${a}, ${b} \\rangle$ and then by $\\langle ${c}, ${d} \\rangle$. What third displacement brings it back to the start?`,
            `机器人先位移 $\\langle ${a}, ${b} \\rangle$，再位移 $\\langle ${c}, ${d} \\rangle$。第三次位移是多少才能回到起点？`,
          ],
          `\\langle ${-a - c}, ${-b - d} \\rangle`,
          [`\\langle ${a + c}, ${b + d} \\rangle`, `\\langle ${c - a}, ${d - b} \\rangle`, `\\langle ${a - c}, ${b - d} \\rangle`],
          [
            `The sum so far is $\\langle ${a + c}, ${b + d} \\rangle$, and the opposite cancels it.`,
            `目前的和是 $\\langle ${a + c}, ${b + d} \\rangle$，它的相反向量可以抵消。`,
          ],
        );
      },
    ),
  ],
  "reasoning-from-function-representations": [
    skill(
      "a-function-of-itself-from-a-table",
      ["A function of itself from a table", "由表格求复合"],
      [
        "To find $f(f(a))$ from a table, read the inner output first. Then find that output in the input row, and read the value below it, working from the inside out.",
        "由表格求 $f(f(a))$ 时，先读出内层的输出。然后在输入行找到这个输出，读出它下面的值，由内向外计算。",
      ],
      (rng) => {
        const xs = [1, 2, 3, 4, 5, 6];
        const ys = xs.map(() => rng.int(1, 6));
        const a = rng.int(1, 6);
        const inner = ys[a - 1] as number;
        const answer = ys[inner - 1] as number;
        return integer(
          [
            `The table defines the function $f$. What is $f(f(${a}))$? ${table(xs, ys)}`,
            `表格定义了函数 $f$。求 $f(f(${a}))$。${table(xs, ys)}`,
          ],
          answer,
          [inner, answer + 1, a],
          [`$f(${a}) = ${inner}$, and $f(${inner}) = ${answer}$.`, `$f(${a}) = ${inner}$，$f(${inner}) = ${answer}$。`],
        );
      },
    ),
  ],
  "reasoning-from-incomplete-linear-graphs": [
    skill(
      "where-the-line-crosses-the-axis",
      ["Where the line crosses the axis", "直线与坐标轴的交点"],
      [
        "A line continues past the part that is shown, with the same slope. So find the slope from two marked points, and count back from one of them until the height reaches zero.",
        "直线在画出的部分之外继续延伸，斜率不变。所以由两个标出的点求斜率，再从其中一点往回数，直到高度变成零。",
      ],
      (rng) => {
        const r = nz(rng, 20);
        const m = nz(rng, 5);
        const p = rng.int(1, 6);
        const q = p + rng.int(1, 6);
        return integer(
          [
            `A graph shows part of a line through the marked points $(${r + p}, ${m * p})$ and $(${r + q}, ${m * q})$. If the line continues, at what value of $x$ does it cross the $x$-axis?`,
            `图象显示一条直线的一部分，经过标出的点 $(${r + p}, ${m * p})$ 和 $(${r + q}, ${m * q})$。如果直线继续延伸，它与 $x$ 轴相交处的 $x$ 值是多少？`,
          ],
          r,
          [r + p, m * p, r - p],
          [
            `The slope is $${m}$, so going back $${p}$ in $x$ from the first point reaches height $0$, at $x = ${r}$.`,
            `斜率是 $${m}$，所以从第一个点沿 $x$ 往回 $${p}$ 就到高度 $0$，此时 $x = ${r}$。`,
          ],
        );
      },
    ),
  ],
  "reasoning-from-inscribed-special-polygons": [
    skill(
      "a-square-and-its-circle",
      ["A square and its circle", "正方形与它的外接圆"],
      [
        "A diagonal of an inscribed square is a diameter of the circle. The area of a square is half the square of its diagonal, so it equals twice the square of the radius.",
        "内接正方形的对角线是圆的直径。正方形的面积是对角线平方的一半，所以等于半径平方的两倍。",
      ],
      (rng) => {
        const r = rng.int(1, 25);
        return integer(
          [
            `A square is inscribed in a circle with area $${r * r}\\pi$. What is the area of the square?`,
            `正方形内接于面积为 $${r * r}\\pi$ 的圆。正方形的面积是多少？`,
          ],
          2 * r * r,
          [r * r, 4 * r * r, 2 * r],
          [
            `The radius is ${r}, so the diagonal is ${2 * r}, and half its square is ${2 * r * r}.`,
            `半径是 ${r}，所以对角线是 ${2 * r}，它的平方的一半是 ${2 * r * r}。`,
          ],
        );
      },
    ),
  ],
  "reasoning-from-multi-stage-percentages": [
    skill(
      "the-overall-percent",
      ["The overall percent", "总的百分比"],
      [
        "Percent changes multiply rather than add, because the second change applies to the new amount. So multiply the two factors to see the final amount as a percent of the original.",
        "百分比变化是相乘而不是相加，因为第二次变化作用于新的数量。所以把两个因子相乘，就得到最终数量相当于原来的百分之几。",
      ],
      (rng) => {
        const p = rng.int(1, 9) * 10;
        const q = rng.int(1, 8) * 10;
        const up = (100 + p) * (100 - q);
        return integer(
          [
            `A price rises ${p} percent and then falls ${q} percent. The final price is what percent of the original price?`,
            `价格先上涨百分之 ${p}，再下降百分之 ${q}。最终价格是原价的百分之几？`,
          ],
          up / 100,
          [100 + p - q, ((100 + q) * (100 - p)) / 100, 100 + q - p],
          [
            `A rise of ${p} percent multiplies by ${(100 + p) / 100}, and a fall of ${q} percent multiplies by ${(100 - q) / 100}. Percents do not simply add: $${(100 + p) / 100} \\times ${(100 - q) / 100} = ${up / 100}\\%$ of the original.`,
            `上涨百分之 ${p} 就是乘以 ${(100 + p) / 100}，下降百分之 ${q} 就是乘以 ${(100 - q) / 100}。百分数不能直接相加：$${(100 + p) / 100} \\times ${(100 - q) / 100} = ${up / 100}\\%$，这是相对于原价的。`,
          ],
        );
      },
    ),
  ],
  "reasoning-from-rigid-motions": [
    skill(
      "a-quarter-turn-then-a-slide",
      ["A quarter turn then a slide", "旋转四分之一圈再平移"],
      [
        "A clockwise quarter turn about the origin sends $(a, b)$ to $(b, -a)$. Order matters in a sequence, so apply the rotation first and then add the translation to the new coordinates.",
        "绕原点顺时针旋转 90 度把 $(a, b)$ 变成 $(b, -a)$。序列中的顺序很重要，所以先旋转，再把平移加到新坐标上。",
      ],
      (rng) => {
        const [a, b, h, k] = [nz(rng, 9), nz(rng, 9), nz(rng, 6), nz(rng, 6)];
        return chooseFilled(
          rng,
          [
            `Rotate $(${a}, ${b})$ by $90^{\\circ}$ clockwise about the origin. Then add ${h} to its $x$-coordinate and ${k} to its $y$-coordinate. Where does it end?`,
            `把 $(${a}, ${b})$ 绕原点顺时针旋转 $90^{\\circ}$。然后 $x$ 坐标加 ${h}，$y$ 坐标加 ${k}。它最后在哪里？`,
          ],
          `(${b + h}, ${-a + k})`,
          [`(${-b + h}, ${a + k})`, `(${a + h}, ${b + k})`, `(${b + k}, ${-a + h})`],
          [`The rotation gives $(${b}, ${-a})$, and the slide gives the result.`, `旋转得 $(${b}, ${-a})$，平移后得到结果。`],
        );
      },
    ),
  ],
  "reasoning-from-stated-probability-relationships": [
    skill(
      "three-outcomes-with-a-known-share",
      ["Three outcomes with a known share", "已知一份的三个结果"],
      [
        "The probabilities of all outcomes add up to 1. So subtract the known probability from 1, and split what remains according to the stated relationship between the two others.",
        "所有结果的概率之和是 1。所以用 1 减去已知概率，再按另外两个结果之间的关系分配剩下的部分。",
      ],
      (rng) => {
        const d = rng.pick([4, 5, 7, 8, 10, 11, 13]);
        const c = rng.int(1, d - 1);
        const t = rng.int(2, 6);
        return fraction(
          [
            `A marble is red, blue or green. The probability of green is $${Q.of(c, d).toLatex()}$, and red is ${t} times as likely as blue. What is the probability of blue?`,
            `弹珠是红色、蓝色或绿色。绿色的概率是 $${Q.of(c, d).toLatex()}$，红色的可能性是蓝色的 ${t} 倍。蓝色的概率是多少？`,
          ],
          Q.of(d - c, d * (t + 1)),
          [Q.of(t * (d - c), d * (t + 1)), Q.of(d - c, d), Q.of(1, t + 1)],
          [
            `What remains is $${Q.of(d - c, d).toLatex()}$, split into ${t + 1} equal parts.`,
            `剩下 $${Q.of(d - c, d).toLatex()}$，分成 ${t + 1} 等份。`,
          ],
        );
      },
    ),
  ],
  "reasoning-under-absolute-value-constraints": [
    skill(
      "counting-integers-under-a-constraint",
      ["Counting integers under a constraint", "数约束内的整数"],
      [
        "The inequality $|x - a| \\le k$ describes all numbers within $k$ of $a$. That is $k$ integers on each side plus $a$ itself, and a strict inequality leaves out the two end points.",
        "不等式 $|x - a| \\le k$ 表示与 $a$ 距离不超过 $k$ 的所有数。两边各有 $k$ 个整数，再加上 $a$ 本身；严格不等式则去掉两个端点。",
      ],
      (rng) => {
        const a = nz(rng, 15);
        const k = rng.int(2, 20);
        const closed = rng.bool();
        return integer(
          [
            `How many integers $x$ satisfy $|x ${a < 0 ? "+" : "-"} ${Math.abs(a)}| ${closed ? "\\le" : "<"} ${k}$?`,
            `有多少个整数 $x$ 满足 $|x ${a < 0 ? "+" : "-"} ${Math.abs(a)}| ${closed ? "\\le" : "<"} ${k}$？`,
          ],
          closed ? 2 * k + 1 : 2 * k - 1,
          [2 * k, closed ? 2 * k - 1 : 2 * k + 1, k],
          [
            `The distance from $x$ to ${a} is ${closed ? "at most" : "less than"} ${k}, so the integers run from ${closed ? a - k : a - k + 1} to ${closed ? a + k : a + k - 1}. That is $${closed ? a + k : a + k - 1} - (${closed ? a - k : a - k + 1}) + 1 = ${closed ? 2 * k + 1 : 2 * k - 1}$ integers.`,
            `$x$ 到 ${a} 的距离${closed ? "不超过" : "小于"} ${k}，所以这些整数从 ${closed ? a - k : a - k + 1} 到 ${closed ? a + k : a + k - 1}。个数是 $${closed ? a + k : a + k - 1} - (${closed ? a - k : a - k + 1}) + 1 = ${closed ? 2 * k + 1 : 2 * k - 1}$。`,
          ],
        );
      },
    ),
  ],
  "reasoning-with-derived-travel-rates": [
    skill(
      "hours-from-a-pace",
      ["Hours from a pace", "由配速求小时数"],
      [
        "A pace in minutes per mile is the upside-down form of a speed. So multiply it by the distance to get the total minutes, and divide by 60 to express the answer in hours.",
        "以每英里分钟数表示的配速是速度的倒数形式。所以乘路程得到总分钟数，再除以 60 用小时表示。",
      ],
      (rng) => {
        const m = rng.pick([4, 5, 6, 8, 10, 12, 15]);
        const h = rng.int(1, 9);
        const d = (60 * h) / m;
        const miles = d;
        const hours = (miles * m) / 60;
        return integer(
          [
            `A cyclist keeps a pace of ${m} minutes per mile. How many hours does it take to ride ${miles} miles?`,
            `骑行者保持每英里 ${m} 分钟的配速。骑 ${miles} 英里要多少小时？`,
          ],
          hours,
          [miles * m, Math.floor(miles / m), hours + 1],
          [
            `$${miles} \\times ${m} = ${miles * m}$ minutes, and dividing by 60 gives ${hours}.`,
            `$${miles} \\times ${m} = ${miles * m}$ 分钟，除以 60 得 ${hours}。`,
          ],
        );
      },
    ),
  ],
  "reasoning-with-multi-stage-fractional-amounts": [
    skill(
      "the-fraction-of-the-original-left",
      ["The fraction of the original left", "剩余占原来的几分之几"],
      [
        "Even without a starting amount, the fraction left can be found. Each stage keeps one minus its fraction of what was there, so multiply those kept fractions together.",
        "即使没有起始数量，也能求出剩余的比例。每一阶段保留的是当时数量的一减去该分数，所以把这些保留的分数相乘。",
      ],
      (rng) => {
        const b = rng.int(2, 9);
        const a = rng.int(1, b - 1);
        const d = rng.int(2, 9);
        const c = rng.int(1, d - 1);
        return fraction(
          [
            `Someone spends $${Q.of(a, b).toLatex()}$ of their money, and then $${Q.of(c, d).toLatex()}$ of what remains. What fraction of the original money is left?`,
            `某人花掉钱的 $${Q.of(a, b).toLatex()}$，再花掉剩下的 $${Q.of(c, d).toLatex()}$。还剩原来的几分之几？`,
          ],
          Q.of((b - a) * (d - c), b * d),
          [Q.of(a * c, b * d), Q.of(Math.max(a * d + c * b, 1), 2 * b * d + 1), Q.of(b - a, b)],
          [
            `Keeping $${Q.of(b - a, b).toLatex()}$ and then $${Q.of(d - c, d).toLatex()}$ gives their product.`,
            `先保留 $${Q.of(b - a, b).toLatex()}$，再保留 $${Q.of(d - c, d).toLatex()}$，结果是它们的积。`,
          ],
        );
      },
    ),
  ],
  "reasoning-with-nested-function-composition": [
    skill(
      "an-input-for-a-composition-of-two",
      ["An input for a composition of two", "两个函数复合的输入"],
      [
        "To solve a composition equation, undo the outer function first, which tells you what the inner function must equal. Then undo the inner function to find the original input.",
        "解复合方程时，先还原外层函数，就知道内层函数应该等于多少。再还原内层函数，得到原来的输入。",
      ],
      (rng) => {
        const a = rng.int(2, 6);
        const b = nz(rng, 9);
        const c = rng.int(2, 6);
        const d = nz(rng, 9);
        const x = nz(rng, 9);
        const inner = c * x + d;
        return integer(
          [
            `If $f(x) = ${a}x${signed(b)}$ and $g(x) = ${c}x${signed(d)}$, for what value of $x$ is $f(g(x)) = ${a * inner + b}$?`,
            `若 $f(x) = ${a}x${signed(b)}$，$g(x) = ${c}x${signed(d)}$，$x$ 为何值时 $f(g(x)) = ${a * inner + b}$？`,
          ],
          x,
          [inner, a * x + b, -x],
          [`$g(x)$ must equal ${inner}, and that gives $x = ${x}$.`, `$g(x)$ 必须等于 ${inner}，由此得 $x = ${x}$。`],
        );
      },
    ),
  ],
  "reasoning-with-trigonometric-identities": [
    skill(
      "secant-squared-from-the-tangent",
      ["Secant squared from the tangent", "由正切求正割的平方"],
      [
        "Dividing the Pythagorean identity by the square of cosine gives $1 + \\tan^{2}\\theta = \\sec^{2}\\theta$. So the tangent alone fixes the square of the secant, whatever the quadrant.",
        "把毕达哥拉斯恒等式除以余弦的平方，得到 $1 + \\tan^{2}\\theta = \\sec^{2}\\theta$。所以只由正切就能确定正割的平方，与象限无关。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick<readonly [number, number, number]>([
          ...triples.filter((t) => t[0] !== 6 && t[0] !== 9),
          [9, 40, 41],
          [12, 35, 37],
          [28, 45, 53],
        ]);
        const flip = rng.bool();
        const [o, h] = flip ? [b, a] : [a, b];
        const sign = rng.bool() ? "-" : "";
        return fraction(
          [
            `If $\\tan\\theta = ${sign}\\frac{${o}}{${h}}$, what is the value of $\\sec^{2}\\theta$?`,
            `若 $\\tan\\theta = ${sign}\\frac{${o}}{${h}}$，$\\sec^{2}\\theta$ 的值是多少？`,
          ],
          Q.of(c * c, h * h),
          [Q.of(h * h, c * c), Q.of(c, h), Q.of(o * o, h * h)],
          [
            `$1 + \\frac{${o * o}}{${h * h}} = \\frac{${c * c}}{${h * h}}$.`,
            `$1 + \\frac{${o * o}}{${h * h}} = \\frac{${c * c}}{${h * h}}$。`,
          ],
        );
      },
    ),
  ],
  "recovering-digits-from-base-expansions": [
    skill(
      "the-sum-of-the-digits-in-a-base",
      ["The sum of the digits in a base", "某进制下的数字和"],
      [
        "Repeated division by the base gives the digits as remainders, starting with the last one. Add these remainders to find the digit sum, which generally differs from one base to another.",
        "反复除以底数，余数就是各位数字，从最后一位开始。把这些余数相加得到数字和，不同进制的数字和一般不同。",
      ],
      (rng) => {
        const b = rng.int(2, 7);
        const n = rng.int(20, 300);
        const digits: number[] = [];
        for (let v = n; v > 0; v = Math.floor(v / b)) digits.unshift(v % b);
        const sum = digits.reduce((s, x) => s + x, 0);
        return integer(
          [
            `Write ${n} using powers of ${b}, with digits less than ${b}. What is the sum of its digits?`,
            `用 ${b} 的幂表示 ${n}，各位数字小于 ${b}。各位数字之和是多少？`,
          ],
          sum,
          [digits.length, sum + 1, sum + b],
          [`The digits are ${digits.join(", ")}, which add up to ${sum}.`, `各位数字是 ${digits.join("、")}，和是 ${sum}。`],
        );
      },
    ),
  ],
  "recovering-lengths-from-similarity-descriptions": [
    skill(
      "a-height-from-a-shadow",
      ["A height from a shadow", "由影子求高度"],
      [
        "Sunlight strikes nearby objects at the same angle, so objects and their shadows form similar triangles. The ratio of height to shadow is the same for both, which gives one proportion to solve.",
        "阳光以相同角度照射附近的物体，所以物体和影子构成相似三角形。两者高度与影子的比相同，由此得到一个比例式。",
      ],
      (rng) => {
        const r = rng.int(2, 6);
        const s = rng.int(2, 6);
        const t = rng.int(3, 15);
        return integer(
          [
            `A pole ${r * s} ft tall casts a shadow ${s} ft long. At the same time, a tree casts a shadow ${t} ft long. How tall is the tree, in feet?`,
            `高 ${r * s} 英尺的杆子投下 ${s} 英尺长的影子。同一时刻，一棵树的影子长 ${t} 英尺。树高多少英尺？`,
          ],
          r * t,
          [r * s + t, s * t, t + r],
          [`The height is ${r} times the shadow, for both objects.`, `两个物体的高度都是影子的 ${r} 倍。`],
        );
      },
    ),
  ],
  "recovering-measures-from-central-angles": [
    skill(
      "the-area-of-a-sector",
      ["The area of a sector", "扇形的面积"],
      [
        "A sector takes the same fraction of the area as its central angle takes of 360 degrees. So multiply the area of the circle by the central angle over 360.",
        "扇形占圆面积的比例，等于它的圆心角占 360 度的比例。所以用圆的面积乘圆心角除以 360。",
      ],
      (rng) => {
        const [angle, part] = rng.pick<[number, number]>([
          [30, 12],
          [36, 10],
          [40, 9],
          [45, 8],
          [60, 6],
          [72, 5],
          [90, 4],
          [120, 3],
          [180, 2],
        ]);
        const r = rng.pick([part, 2 * part, 6, 12]);
        const usable = (r * r) % part === 0 ? r : part;
        const area = (usable * usable) / part;
        return integer(
          [
            `A sector of a circle of radius ${usable} has a central angle of $${angle}^{\\circ}$. Its area is $k\\pi$. What is $k$?`,
            `半径为 ${usable} 的圆中，一个扇形的圆心角是 $${angle}^{\\circ}$。面积是 $k\\pi$。$k$ 是多少？`,
          ],
          area,
          [usable * usable, (2 * usable) / part === Math.floor((2 * usable) / part) ? (2 * usable) / part : area + 1, area * 2],
          [
            `The sector is $\\frac{1}{${part}}$ of the circle, whose area is $${usable * usable}\\pi$.`,
            `扇形是圆的 $\\frac{1}{${part}}$，圆的面积是 $${usable * usable}\\pi$。`,
          ],
        );
      },
    ),
  ],
  "recovering-measures-of-squares-and-rectangles": [
    skill(
      "a-square-from-its-diagonal",
      ["A square from its diagonal", "由对角线求正方形"],
      [
        "The diagonal of a square is the side times root two. So a diagonal written with root two gives the side directly, and squaring the side gives the area.",
        "正方形的对角线是边长乘根号二。所以用根号二表示的对角线直接给出边长，把边长平方就得到面积。",
      ],
      (rng) => {
        const s = rng.int(2, 30);
        return integer(
          [`A square has a diagonal of length $${s}\\sqrt{2}$. What is its area?`, `正方形的对角线长 $${s}\\sqrt{2}$。它的面积是多少？`],
          s * s,
          [2 * s * s, 4 * s, s],
          [`The side is ${s}, so the area is ${s * s}.`, `边长是 ${s}，所以面积是 ${s * s}。`],
        );
      },
    ),
  ],
  "recovering-solid-measures-from-diagrams": [
    skill(
      "a-cone-with-its-height-missing",
      ["A cone with its height missing", "缺高的圆锥"],
      [
        "The volume of a cone is $\\frac{1}{3}\\pi$ times the square of the radius times the height. So multiply the volume by 3, divide by the square of the radius, and $\\pi$ cancels.",
        "圆锥的体积是 $\\frac{1}{3}\\pi$ 乘半径的平方再乘高。所以把体积乘 3，除以半径的平方，$\\pi$ 就约去了。",
      ],
      (rng) => {
        const r = rng.int(2, 10);
        const h = 3 * rng.int(1, 10);
        return integer(
          [
            `A cone has radius ${r} and volume $${(r * r * h) / 3}\\pi$. What is its height?`,
            `圆锥的半径是 ${r}，体积是 $${(r * r * h) / 3}\\pi$。它的高是多少？`,
          ],
          h,
          [h / 3, r * h, h + r],
          [
            `Undo the one third and the squared radius: $3 \\cdot ${(r * r * h) / 3} \\div ${r * r} = ${h}$.`,
            `消去三分之一和半径的平方：$3 \\cdot ${(r * r * h) / 3} \\div ${r * r} = ${h}$。`,
          ],
        );
      },
    ),
  ],
  "recovering-unstated-features-of-hyperbolas": [
    skill(
      "the-asymptote-from-vertices-and-foci",
      ["The asymptote from vertices and foci", "由顶点和焦点求渐近线"],
      [
        "The vertices give $a$, the foci give $c$, and $c^{2} = a^{2} + b^{2}$ gives $b$. For a hyperbola opening left and right, the asymptotes have slopes $\\pm\\frac{b}{a}$.",
        "顶点给出 $a$，焦点给出 $c$，由 $c^{2} = a^{2} + b^{2}$ 得 $b$。左右开口的双曲线，渐近线的斜率是 $\\pm\\frac{b}{a}$。",
      ],
      (rng) => {
        const [p, q, c] = rng.pick(triples.filter((t) => t[0] !== 6 && t[0] !== 9));
        const flip = rng.bool();
        const [a, b] = flip ? [q, p] : [p, q];
        const k = rng.int(1, 4);
        return fraction(
          [
            `A hyperbola centered at the origin has vertices $(\\pm ${a * k}, 0)$ and foci $(\\pm ${c * k}, 0)$. What is the positive slope of its asymptotes?`,
            `中心在原点的双曲线，顶点是 $(\\pm ${a * k}, 0)$，焦点是 $(\\pm ${c * k}, 0)$。渐近线的正斜率是多少？`,
          ],
          Q.of(b, a),
          [Q.of(a, b), Q.of(c, a), Q.of(b, c)],
          [`$b = ${b * k}$ and $a = ${a * k}$, so the slope is their ratio.`, `$b = ${b * k}$，$a = ${a * k}$，斜率是它们的比。`],
        );
      },
    ),
  ],
  "rewriting-radical-expressions-using-the-laws-of-exponents": [
    skill(
      "a-power-of-a-cube-root",
      ["A power of a cube root", "立方根的幂"],
      [
        "A cube root is the same as a power of one third. Raising to another power then multiplies the exponents, so the result is a single power with a fractional exponent.\n\n> **Watch out.** A power of a power multiplies the exponents; it does not add them. $\\left(x^{\\frac{2}{3}}\\right)^{3} = x^{2}$.",
        "立方根相当于三分之一次幂。再取幂时指数相乘，所以结果是一个分数指数的幂。\n\n> **注意。** 幂的幂是指数相乘，不是相加。$\\left(x^{\\frac{2}{3}}\\right)^{3} = x^{2}$。",
      ],
      (rng) => {
        const a = rng.int(1, 11);
        const b = rng.int(2, 7);
        const answer = Q.of(a * b, 3);
        const reduced = answer.toLatex() === `\\frac{${a * b}}{3}` ? "" : ` = ${answer.toLatex()}`;
        return rationalWhy(
          [
            `For $x > 0$, $\\left(\\sqrt[3]{${pow("x", a)}}\\right)^{${b}} = x^k$. What is $k$?`,
            `当 $x > 0$ 时，$\\left(\\sqrt[3]{${pow("x", a)}}\\right)^{${b}} = x^k$。$k$ 是多少？`,
          ],
          answer,
          [
            [Q.of(a + b, 3), "This adds the exponents. A power of a power multiplies them.", "这里把指数相加了。幂的幂要把指数相乘。"],
            [Q.of(a, 3 * b), `This divides by $${b}$ instead of multiplying.`, `这里除以了 $${b}$，应该乘以 $${b}$。`],
            [Q.of(3 * b, a), "This turns the exponent upside down.", "这里把指数颠倒了。"],
          ],
          [
            [
              ["Write the root as a power", "把根式写成幂"],
              ["A cube root is a power of one third:", "立方根就是三分之一次幂："],
              [`\\sqrt[3]{${pow("x", a)}} = x^{\\frac{${a}}{3}}`],
            ],
            [
              ["Multiply the exponents", "指数相乘"],
              [`Raising to the power $${b}$ multiplies the exponent by $${b}$:`, `再取 $${b}$ 次幂，指数乘以 $${b}$：`],
              [`k = \\frac{${a}}{3} \\times ${b} = \\frac{${a * b}}{3}${reduced}`],
            ],
          ],
          [
            `Cube both sides: $\\left(\\sqrt[3]{${pow("x", a)}}\\right)^{${3 * b}} = ${pow("x", a * b)}$ and $(x^{k})^{3} = x^{3k}$, so $3k = ${a * b}$.`,
            `两边立方：$\\left(\\sqrt[3]{${pow("x", a)}}\\right)^{${3 * b}} = ${pow("x", a * b)}$，$(x^{k})^{3} = x^{3k}$，所以 $3k = ${a * b}$。`,
          ],
        );
      },
    ),
  ],
  "sat-equating-polynomial-coefficients": [
    skill(
      "sat-the-sum-of-the-coefficients",
      ["The sum of the coefficients", "系数之和"],
      [
        "An identity holds for every $x$, so it holds at $x = 1$. There the right side becomes the sum of its coefficients and the left side is easy, which avoids expanding.\n\n> **Watch out.** At $x = 1$ the left side is a product of two sums, so multiply them; adding the four numbers is not the same. And $A + B + C$ includes the middle coefficient $B$, so the first terms' product plus the last terms' product is not enough.",
        "恒等式对每个 $x$ 都成立，所以在 $x = 1$ 时也成立。这时右边变成系数之和，左边容易计算，不必展开。\n\n> **注意。** 在 $x = 1$ 时，左边是两个和的乘积，要相乘；把四个数相加是不对的。$A + B + C$ 还包括中间的系数 $B$，只算首项之积加末项之积是不够的。",
      ],
      (rng) => {
        const [a, c] = [rng.int(1, 6), rng.int(1, 6)];
        const [b, d] = [nz(rng, 9), nz(rng, 9)];
        const sum = (a + b) * (c + d);
        return integerWhy(
          [
            `The equation $(${a === 1 ? "" : a}x${signed(b)})(${c === 1 ? "" : c}x${signed(d)}) = Ax^2 + Bx + C$ is true for all values of $x$. What is $A + B + C$?`,
            `方程 $(${a === 1 ? "" : a}x${signed(b)})(${c === 1 ? "" : c}x${signed(d)}) = Ax^2 + Bx + C$ 对所有 $x$ 成立。$A + B + C$ 是多少？`,
          ],
          sum,
          [
            [
              a * c + b * d,
              `This is $A + C$ only. The middle coefficient $B = ${a * d + b * c}$ is left out.`,
              `这只是 $A + C$，漏掉了中间的系数 $B = ${a * d + b * c}$。`,
            ],
            [a * d + b * c, "This is $B$ alone. $A$ and $C$ must be added to it.", "这只是 $B$，还要加上 $A$ 和 $C$。"],
            [
              a + b + c + d,
              "This adds the values of the two factors at $x = 1$. The left side is their product.",
              "这是把两个因式在 $x = 1$ 时的值相加，而左边是它们的乘积。",
            ],
          ],
          [
            `**Step 1: Set $x = 1$ on the right.** Every power of $1$ is $1$, so the right side becomes $A + B + C$.\n\n**Step 2: Set $x = 1$ on the left.** Each factor becomes the sum of its numbers:\n$$(${a} + ${paren(b)})(${c} + ${paren(d)}) = ${paren(a + b)} \\times ${paren(c + d)} = ${sum}$$\nso $A + B + C = ${sum}$.\n\n**Check.** Expanding gives $A = ${a * c}$, $B = ${a * d + b * c}$ and $C = ${b * d}$, and $${a * c} + ${paren(a * d + b * c)} + ${paren(b * d)} = ${sum}$.`,
            `**第一步：在右边代入 $1$。**令 $x = 1$，$1$ 的任何次幂都是 $1$，所以右边变成 $A + B + C$。\n\n**第二步：在左边代入 $1$。**每个因式变成其中各数之和：\n$$(${a} + ${paren(b)})(${c} + ${paren(d)}) = ${paren(a + b)} \\times ${paren(c + d)} = ${sum}$$\n所以 $A + B + C = ${sum}$。\n\n**检验。**展开得 $A = ${a * c}$，$B = ${a * d + b * c}$，$C = ${b * d}$，而 $${a * c} + ${paren(a * d + b * c)} + ${paren(b * d)} = ${sum}$。`,
          ],
        );
      },
    ),
  ],
  "sat-exponential-model-rewriting": [
    skill(
      "sat-the-percent-decrease",
      ["The percent decrease", "下降的百分比"],
      [
        "A growth factor below 1 means decrease. Each period keeps that fraction of the amount, so the percent lost is 100 minus the factor written as a percent, not the factor itself.\n\n> **Watch out.** The factor tells what is kept, not what is lost: $0.85$ keeps $85\\%$ and loses $15\\%$. The answer is a percent of the value, not the amount lost in the first year, and a fall is stated as a positive percent.",
        "小于 1 的增长因子表示下降。每个周期保留这个比例，所以损失的百分比是 100 减去该因子的百分数形式，而不是因子本身。\n\n> **注意。** 因子表示保留的部分，而不是损失的部分：$0.85$ 表示保留 $85\\%$、损失 $15\\%$。答案是占价值的百分比，不是第一年损失的金额；下降的百分比用正数表示。",
      ],
      (rng) => {
        const f = rng.int(55, 98);
        const a = rng.int(2, 90) * 50;
        const factor = (f / 100).toFixed(2);
        const lost = (a * (100 - f)) / 100;
        return integerWhy(
          [
            `The value of a machine is modeled by $V(t) = ${a}(${factor})^t$, where $t$ is in years. By what percent does the value fall each year?`,
            `机器的价值由 $V(t) = ${a}(${factor})^t$ 给出，$t$ 以年计。价值每年下降百分之几？`,
          ],
          100 - f,
          [
            [
              f,
              `This is the percent kept each year, $${f}\\%$. The percent lost is what remains of $100\\%$.`,
              `这是每年保留的百分比 $${f}\\%$。损失的百分比是 $100\\%$ 减去它。`,
            ],
            [
              lost,
              "This is the amount lost in the first year. The question asks for a percent of the value.",
              "这是第一年损失的金额，而题目问的是占价值的百分比。",
            ],
            [
              f - 100,
              "This is the change written with a minus sign. The question asks by how much the value falls, a positive percent.",
              "这是带负号的变化量。题目问价值下降百分之几，应答正数。",
            ],
          ],
          [
            `**Step 1: Read the factor.** Each year the value is multiplied by $${factor}$, so it keeps $${f}\\%$ of itself.\n\n**Step 2: Find the part lost.** The rest of $100\\%$ is lost:\n$$100 - ${f} = ${100 - f}$$\nso the value falls by $${100 - f}\\%$ each year.\n\n**Check.** After one year the value is $${a} \\times ${factor} = ${(a * f) / 100}$, a fall of $${lost}$, and $\\frac{${lost}}{${a}} = ${(100 - f) / 100}$, which is $${100 - f}\\%$.`,
            `**第一步：读出因子。**价值每年乘以 $${factor}$，所以保留自身的 $${f}\\%$。\n\n**第二步：求损失的部分。**$100\\%$ 中其余的部分损失了：\n$$100 - ${f} = ${100 - f}$$\n所以价值每年下降 $${100 - f}\\%$。\n\n**检验。**一年后价值为 $${a} \\times ${factor} = ${(a * f) / 100}$，下降了 $${lost}$，而 $\\frac{${lost}}{${a}} = ${(100 - f) / 100}$，即 $${100 - f}\\%$。`,
          ],
        );
      },
    ),
  ],
  "sat-linear-systems-unknown-constants": [
    skill(
      "sat-a-constant-from-a-known-solution",
      ["A constant from a known solution", "由已知解求常数"],
      [
        "A solution of a system satisfies each equation. So substitute the given point into the equation that contains the constant, and solve the resulting equation for that constant.\n\n> **Watch out.** Keep the signs of the coordinates: with $x = -3$ the term $kx$ is $-3k$. Moving $-y$ to the other side adds $y$, and after that you still divide by $x$; the product $kx$ is not $k$.",
        "方程组的解满足每个方程。所以把给定的点代入含常数的方程，解出这个常数。\n\n> **注意。** 坐标的符号要保留：$x = -3$ 时，$kx$ 是 $-3k$。把 $-y$ 移到另一边要加上 $y$，之后还要除以 $x$；乘积 $kx$ 不是 $k$。",
      ],
      (rng) => {
        const x = nz(rng, 9);
        const y = nz(rng, 12);
        const k = nz(rng, 8);
        const a = rng.int(1, 6);
        const b = nz(rng, 6);
        const r = k * x - y;
        const kx = x === 1 ? "k" : x === -1 ? "-k" : `${x}k`;
        const first = `${a === 1 ? "" : a}x${b === 1 ? " + " : b === -1 ? " - " : signed(b)}y`;
        return integerWhy(
          [
            `The system $${first} = ${a * x + b * y}$, $kx - y = ${r}$ has the solution $(${x}, ${y})$. What is the value of the constant $k$?`,
            `方程组 $${first} = ${a * x + b * y}$，$kx - y = ${r}$ 的解是 $(${x}, ${y})$。常数 $k$ 的值是多少？`,
          ],
          k,
          [
            [
              k * x,
              `This is $${kx}$, the value of $${r} + ${paren(y)}$. It still has to be divided by $${x}$.`,
              `这是 $${kx}$，即 $${r} + ${paren(y)}$ 的值，还要除以 $${x}$。`,
            ],
            [
              (r - y) / x,
              "This subtracts $y$ when moving $-y$ across. Moving $-y$ to the other side adds $y$.",
              "这是移项时减去了 $y$。把 $-y$ 移到另一边应加上 $y$。",
            ],
            [r / x, "This leaves out the $-y$ term and divides the right side alone by $x$.", "这是漏掉了 $-y$ 这一项，只把右边除以 $x$。"],
            ...(x < 0
              ? ([
                  [
                    -k,
                    `This divides by $${-x}$ instead of $${x}$, losing the sign of $x$.`,
                    `这是除以 $${-x}$ 而不是 $${x}$，丢掉了 $x$ 的符号。`,
                  ],
                ] as const)
              : []),
          ],
          [
            `**Step 1: Substitute the solution.** The point $(${x}, ${y})$ satisfies $kx - y = ${r}$, so\n$$${kx} - ${paren(y)} = ${r}$$\n\n**Step 2: Solve for $k$.** Add $${paren(y)}$ to both sides and divide by $${x}$:\n$$${kx} = ${r} + ${paren(y)} = ${k * x}$$\n$$k = ${k * x} \\div ${paren(x)} = ${k}$$\n\n**Check.** In the first equation, $${a} \\times ${paren(x)} + ${paren(b)} \\times ${paren(y)} = ${a * x + b * y}$, and in the second, $${paren(k)} \\times ${paren(x)} - ${paren(y)} = ${r}$.`,
            `**第一步：代入解。**点 $(${x}, ${y})$ 满足 $kx - y = ${r}$，所以\n$$${kx} - ${paren(y)} = ${r}$$\n\n**第二步：求常数。**两边加上 $${paren(y)}$，再除以 $${x}$：\n$$${kx} = ${r} + ${paren(y)} = ${k * x}$$\n$$k = ${k * x} \\div ${paren(x)} = ${k}$$\n\n**检验。**第一个方程中 $${a} \\times ${paren(x)} + ${paren(b)} \\times ${paren(y)} = ${a * x + b * y}$，第二个方程中 $${paren(k)} \\times ${paren(x)} - ${paren(y)} = ${r}$。`,
          ],
        );
      },
    ),
  ],
  "sat-margin-of-error-interpretation": [
    skill(
      "sat-a-plausible-count-in-the-population",
      ["A plausible count in the population", "总体中合理的人数"],
      [
        "A margin of error gives an interval of plausible percents for the whole population. Multiply the top end of the interval by the population size to find the largest plausible count.\n\n> **Watch out.** The margin is in percentage points, so add it to the percent once, before multiplying. The estimate alone gives the middle of the range, and subtracting the margin gives the smallest plausible count.",
        "误差范围给出总体百分比的合理区间。用区间的上端乘总体大小，就得到合理人数的最大值。\n\n> **注意。** 误差范围以百分点计，要在相乘之前把它加到百分比上，只加一次。只用估计值得到的是区间中间的人数，减去误差范围得到的是最小的合理人数。",
      ],
      (rng) => {
        const p = rng.int(20, 70);
        const m = rng.int(2, 6);
        const n = rng.int(2, 50) * 1000;
        const most = ((p + m) * n) / 100;
        return integerWhy(
          [
            `A random survey in a city of $${n}$ adults finds that $${p}\\%$ favor a measure, with a margin of error of $${m}$ percentage points. What is the largest plausible number of adults in the city who favor it?`,
            `在有 $${n}$ 名成年人的城市中，随机调查发现 $${p}\\%$ 赞成某项措施，误差范围是 $${m}$ 个百分点。该市赞成的成年人最多合理估计是多少？`,
          ],
          most,
          [
            [
              (p * n) / 100,
              "This uses the estimate itself, the middle of the range. The largest plausible share adds the margin.",
              "这是只用估计值，得到的是区间中间的人数。最大合理比例要加上误差范围。",
            ],
            [
              ((p - m) * n) / 100,
              "This subtracts the margin, which gives the smallest plausible count.",
              "这是减去了误差范围，得到的是最小合理人数。",
            ],
            [
              ((p + 2 * m) * n) / 100,
              "This adds the margin twice. The range reaches only one margin above the estimate.",
              "这是把误差范围加了两次。区间只比估计值高一个误差范围。",
            ],
          ],
          [
            `**Step 1: Find the largest plausible share.** Add the margin to the estimate:\n$$${p} + ${m} = ${p + m}$$\nso up to $${p + m}\\%$ of the adults plausibly favor the measure.\n\n**Step 2: Turn the share into a count.**\n$$${(p + m) / 100} \\times ${n} = ${most}$$\n\n**Check.** $\\frac{${most}}{${n}} = ${(p + m) / 100}$, which is $${p + m}\\%$, one margin above the estimate $${p}\\%$.`,
            `**第一步：求最大合理比例。**把误差范围加到估计值上：\n$$${p} + ${m} = ${p + m}$$\n所以最多有 $${p + m}\\%$ 的成年人可能赞成。\n\n**第二步：把比例化为人数。**\n$$${(p + m) / 100} \\times ${n} = ${most}$$\n\n**检验。**$\\frac{${most}}{${n}} = ${(p + m) / 100}$，即 $${p + m}\\%$，比估计值 $${p}\\%$ 高一个误差范围。`,
          ],
        );
      },
    ),
  ],
  "sat-quadratic-vertex-and-constants": [
    skill(
      "sat-the-minimum-from-the-zeros",
      ["The minimum from the zeros", "由零点求最小值"],
      [
        "The vertex of a parabola sits halfway between its zeros. So average the zeros to find where the minimum occurs, and substitute that input to find the minimum value.\n\n> **Watch out.** The midpoint of the zeros is where the minimum occurs, not the minimum itself; substitute it into $f$. Between the zeros one factor is positive and the other negative, so the minimum is negative.",
        "抛物线的顶点在两个零点的正中间。所以把零点取平均，得到最小值的位置，再代入求最小值。\n\n> **注意。** 零点的中点是取得最小值的位置，不是最小值本身，要把它代入 $f$。在两个零点之间，一个因式为正，另一个为负，所以最小值是负数。",
      ],
      (rng) => {
        const p = rng.int(-12, 8);
        const d = rng.int(1, 12);
        const q = p + 2 * d;
        const v = p + d;
        const shift = v < 0 ? `x + ${-v}` : v === 0 ? "x" : `x - ${v}`;
        return integerWhy(
          [`What is the minimum value of $f(x) = ${factorOf(p)}${factorOf(q)}$?`, `$f(x) = ${factorOf(p)}${factorOf(q)}$ 的最小值是多少？`],
          -d * d,
          [
            [
              v,
              "This is where the minimum occurs, the $x$-coordinate of the vertex. Substitute it to find the minimum value.",
              "这是取得最小值的位置，即顶点的横坐标。要代入它求最小值。",
            ],
            [
              p * q,
              "This is $f(0)$, the value at $x = 0$. The minimum is at the vertex, halfway between the zeros.",
              "这是 $f(0)$，即 $x = 0$ 时的值。最小值在顶点处，即两个零点的正中间。",
            ],
            [
              d * d,
              "This has lost the sign. At the vertex one factor is positive and the other negative, so the product is negative.",
              "符号丢了。在顶点处一个因式为正、另一个为负，所以乘积是负数。",
            ],
          ],
          [
            `**Step 1: Find the vertex.** The zeros are $${p}$ and $${q}$, and the vertex is halfway between them:\n$$\\frac{${p} + ${paren(q)}}{2} = ${v}$$\n\n**Step 2: Substitute.** At $x = ${v}$ the factors are $${v} - ${paren(p)} = ${d}$ and $${v} - ${paren(q)} = ${-d}$, so\n$$f(${v}) = ${d} \\times (${-d}) = ${-d * d}$$\n\n**Check.** With $u = ${shift}$, the factors are $u + ${d}$ and $u - ${d}$, so $f(x) = u^2 - ${d * d}$. The square is never negative, so $f(x)$ is never below $${-d * d}$, and it equals $${-d * d}$ when $u = 0$.`,
            `**第一步：求顶点。**零点是 $${p}$ 和 $${q}$，顶点在它们的正中间：\n$$\\frac{${p} + ${paren(q)}}{2} = ${v}$$\n\n**第二步：代入。**当 $x = ${v}$ 时，两个因式是 $${v} - ${paren(p)} = ${d}$ 和 $${v} - ${paren(q)} = ${-d}$，所以\n$$f(${v}) = ${d} \\times (${-d}) = ${-d * d}$$\n\n**检验。**设 $u = ${shift}$，两个因式是 $u + ${d}$ 和 $u - ${d}$，所以 $f(x) = u^2 - ${d * d}$。平方不会是负数，所以 $f(x)$ 不会小于 $${-d * d}$，且 $u = 0$ 时等于 $${-d * d}$。`,
          ],
        );
      },
    ),
  ],
  "scaling-a-mix-after-converting-units": [
    skill(
      "gallons-from-an-amount-of-food",
      ["Gallons from an amount of food", "由肥料量求加仑数"],
      [
        "A mix can also be scaled backward, from the ingredient to the water. Count how many batches the ingredient makes, find the quarts of water, and then divide by 4 to get gallons.",
        "混合也可以反向缩放，由成分求水量。先数这些成分能配几份，求出水的夸脱数，再除以 4 得到加仑数。",
      ],
      (rng) => {
        const a = rng.int(2, 9);
        const b = rng.pick([1, 2, 4]);
        const g = rng.int(2, 25);
        const batches = (4 * g) / b;
        return integer(
          [
            `A mix uses ${a} ounces of plant food for every ${b} ${b === 1 ? "quart" : "quarts"} of water. How many gallons of water go with ${a * batches} ounces of plant food?`,
            `混合液每 ${b} 夸脱水用 ${a} 盎司肥料。${a * batches} 盎司肥料要配多少加仑水？`,
          ],
          g,
          [4 * g, batches, b * a * batches],
          [
            `That is ${batches} batches, or ${4 * g} quarts, which is ${g} gallons.`,
            `这是 ${batches} 份，即 ${4 * g} 夸脱，也就是 ${g} 加仑。`,
          ],
        );
      },
    ),
  ],
  "selecting-function-models-and-outputs": [
    skill(
      "when-two-plans-cost-the-same",
      ["When two plans cost the same", "两种方案费用相同时"],
      [
        "Two linear models with different starting amounts and rates agree at one input. So set the two expressions equal, and solve for the input where the plans cost the same.",
        "起始量和速率都不同的两个线性模型，在一个输入处相等。所以令两个式子相等，解出费用相同时的输入。",
      ],
      (rng) => {
        const r = rng.int(2, 15);
        const s = r + rng.int(1, 12);
        const t = rng.int(2, 30);
        const b = rng.int(1, 30);
        return integer(
          [
            `Plan A costs ${b + (s - r) * t} dollars plus ${r} dollars per month. Plan B costs ${b} dollars plus ${s} dollars per month. After how many months do they cost the same?`,
            `方案 A 收 ${b + (s - r) * t} 美元，另加每月 ${r} 美元。方案 B 收 ${b} 美元，另加每月 ${s} 美元。多少个月后费用相同？`,
          ],
          t,
          [(s - r) * t, t + 1, Math.floor((b + (s - r) * t) / s)],
          [`The gap of ${(s - r) * t} closes by ${s - r} each month.`, `相差的 ${(s - r) * t} 每月缩小 ${s - r}。`],
        );
      },
    ),
  ],
  "simplifying-exponential-radical-expressions": [
    skill(
      "a-power-times-a-cube-root",
      ["A power times a cube root", "幂乘立方根"],
      [
        "Write the cube root as a power with a fractional exponent. Then multiplying powers of the same base adds the exponents, so put the whole exponent over 3 as well.",
        "把立方根写成分数指数的幂。同底的幂相乘时指数相加，所以把整数指数也写成分母为 3 的分数。",
      ],
      (rng) => {
        const a = rng.int(2, 9);
        const b = rng.int(2, 11);
        return fraction(
          [
            `For $x > 0$, the expression $x^{${a}} \\cdot \\sqrt[3]{x^{${b}}}$ equals $x^{k}$. What is $k$?`,
            `当 $x > 0$ 时，$x^{${a}} \\cdot \\sqrt[3]{x^{${b}}}$ 等于 $x^{k}$。$k$ 是多少？`,
          ],
          Q.of(3 * a + b, 3),
          [Q.of(a * b, 3), Q.of(a + b, 3), Q.of(3 * a + b, 2)],
          [
            `A cube root divides the exponent by $3$, and multiplying powers adds exponents: $${a} + \\frac{${b}}{3} = ${Q.of(3 * a + b, 3).toLatex()}$.`,
            `立方根把指数除以 $3$，同底数幂相乘时指数相加：$${a} + \\frac{${b}}{3} = ${Q.of(3 * a + b, 3).toLatex()}$。`,
          ],
        );
      },
    ),
  ],
  "simplifying-rational-expressions-with-sums-and-differences-of-cubes": [
    skill(
      "cubes-over-the-quadratic-factor",
      ["Cubes over the quadratic factor", "立方和除以二次因式"],
      [
        "A sum of cubes factors into a linear part and a quadratic part. Dividing by the quadratic part leaves the linear one, so the signs in the quadratic must match the factoring pattern.",
        "立方和可以分解成一次部分和二次部分。除以二次部分就剩下一次部分，所以二次式的符号必须符合分解公式。",
      ],
      (rng) => {
        const a = rng.int(1, 20);
        const sum = rng.bool();
        const mid = a === 1 ? "x" : `${a}x`;
        return chooseFilled(
          rng,
          [
            `Simplify $\\dfrac{x^{3} ${sum ? "+" : "-"} ${a ** 3}}{x^{2} ${sum ? "-" : "+"} ${mid} + ${a * a}}$.`,
            `化简 $\\dfrac{x^{3} ${sum ? "+" : "-"} ${a ** 3}}{x^{2} ${sum ? "-" : "+"} ${mid} + ${a * a}}$。`,
          ],
          `x ${sum ? "+" : "-"} ${a}`,
          [`x ${sum ? "-" : "+"} ${a}`, `x^{2} ${sum ? "+" : "-"} ${a * a}`, `x ${sum ? "+" : "-"} ${a * a}`],
          [
            `The numerator factors as $(x ${sum ? "+" : "-"} ${a})(x^{2} ${sum ? "-" : "+"} ${mid} + ${a * a})$.`,
            `分子分解为 $(x ${sum ? "+" : "-"} ${a})(x^{2} ${sum ? "-" : "+"} ${mid} + ${a * a})$。`,
          ],
        );
      },
    ),
  ],
  "slant-asymptotes-of-rational-functions": [
    skill(
      "the-slope-of-a-slant-asymptote",
      ["The slope of a slant asymptote", "斜渐近线的斜率"],
      [
        "For large $x$, a rational function behaves like the ratio of its leading terms. So the slope of a slant asymptote is the leading coefficient on top over the leading coefficient below.",
        "$x$ 很大时，有理函数的行为就像首项之比。所以斜渐近线的斜率是分子首项系数除以分母首项系数。",
      ],
      (rng) => {
        const a = nz(rng, 12);
        const d = rng.int(2, 9);
        const [b, c, e] = [nz(rng, 9), nz(rng, 9), nz(rng, 9)];
        return fraction(
          [
            `The graph of $f(x) = \\frac{${a}x^{2}${signed(b)}x${signed(c)}}{${d}x${signed(e)}}$ has a slant asymptote $y = mx + k$. What is $m$?`,
            `$f(x) = \\frac{${a}x^{2}${signed(b)}x${signed(c)}}{${d}x${signed(e)}}$ 的图象有斜渐近线 $y = mx + k$。$m$ 是多少？`,
          ],
          Q.of(a, d),
          [Q.of(d, a), Q.of(b, d), Q.of(a, e)],
          [
            `The leading terms give $\\frac{${a}x^{2}}{${d}x}$, so the slope is their coefficient.`,
            `首项给出 $\\frac{${a}x^{2}}{${d}x}$，所以斜率是它的系数。`,
          ],
        );
      },
    ),
  ],
  "solving-and-adjusting-a-given-formula": [
    skill(
      "the-effect-of-scaling-in-a-formula",
      ["The effect of scaling in a formula", "公式中缩放的效果"],
      [
        "A formula shows how each change affects the result. In $V = \\pi r^{2}h$ the radius is squared, so multiplying it by $p$ multiplies the volume by $p^{2}$, and the height counts once.",
        "公式显示每个变化如何影响结果。在 $V = \\pi r^{2}h$ 中半径是平方的，所以半径乘 $p$ 时体积乘 $p^{2}$，而高只算一次。",
      ],
      (rng) => {
        const p = rng.int(2, 6);
        const q = rng.int(2, 9);
        return integer(
          [
            `In $V = \\pi r^{2}h$, the radius is multiplied by ${p} and the height is multiplied by ${q}. By what factor is the volume multiplied?`,
            `在 $V = \\pi r^{2}h$ 中，半径乘 ${p}，高乘 ${q}。体积乘多少倍？`,
          ],
          p * p * q,
          [p * q, p * q * q, p + q],
          [
            `The radius is squared and the height is not, so $${p}^{2} \\cdot ${q} = ${p * p * q}$.`,
            `半径要平方，高不用，所以 $${p}^{2} \\cdot ${q} = ${p * p * q}$。`,
          ],
        );
      },
    ),
  ],
  "solving-angle-problems-from-descriptions-of-similar-triangles": [
    skill(
      "angles-in-a-stated-ratio",
      ["Angles in a stated ratio", "按比例给出的角"],
      [
        "Matching angles of similar triangles are equal, so the ratio carries over. The three parts of the ratio share 180 degrees, which gives each angle in either triangle.\n\n> **Watch out.** One part is not an angle unless the angle has exactly one part. Multiply the size of one part by the number of parts the angle has, and match $D$, $E$, $F$ with $A$, $B$, $C$ in order.",
        "相似三角形的对应角相等，所以比例不变。比例的三部分共分 180 度，由此得到任一三角形中的每个角。\n\n> **注意。** 除非这个角正好占一份，一份的大小并不是这个角。要用一份的度数乘以这个角所占的份数，并按顺序把 $D$、$E$、$F$ 与 $A$、$B$、$C$ 对应。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick<[number, number, number]>([
          [1, 2, 3],
          [2, 3, 4],
          [1, 3, 5],
          [3, 4, 5],
          [1, 4, 5],
          [2, 3, 5],
          [1, 2, 6],
          [2, 5, 8],
          [3, 5, 7],
          [1, 5, 6],
          [3, 4, 8],
          [1, 2, 9],
          [2, 7, 9],
          [4, 5, 9],
          [1, 3, 8],
          [2, 3, 7],
        ]);
        const [name, value] = rng.pick<[string, number]>([
          ["D", a],
          ["E", b],
          ["F", c],
        ]);
        const unit = 180 / (a + b + c);
        const match = { D: "A", E: "B", F: "C" }[name];
        return wholeWhy(
          [
            `$\\triangle ABC \\sim \\triangle DEF$, and $\\angle A : \\angle B : \\angle C = ${a} : ${b} : ${c}$. What is the measure of $\\angle ${name}$, in degrees?`,
            `$\\triangle ABC \\sim \\triangle DEF$，$\\angle A : \\angle B : \\angle C = ${a} : ${b} : ${c}$。$\\angle ${name}$ 是多少度？`,
          ],
          value * unit,
          [
            [unit, `This is one part; $\\angle ${name}$ has $${value}$ parts.`, `这是一份；$\\angle ${name}$ 占 $${value}$ 份。`],
            [
              (a + c + b - value) * unit,
              `This is the other two angles together; $\\angle ${name}$ has $${value}$ parts.`,
              `这是另外两个角的和；$\\angle ${name}$ 占 $${value}$ 份。`,
            ],
            [
              180 - unit,
              "This takes one part away from $180^\\circ$; multiply one part by the angle's number of parts instead.",
              "这是从 $180^\\circ$ 中减去一份；应该用一份乘以这个角所占的份数。",
            ],
          ],
          [
            [
              ["Carry the ratio over", "比例不变"],
              [
                `Matching angles are equal, so $\\angle ${name} = \\angle ${match}$, which has $${value}$ of the $${a + b + c}$ parts.`,
                `对应角相等，所以 $\\angle ${name} = \\angle ${match}$，它占 $${a + b + c}$ 份中的 $${value}$ 份。`,
              ],
            ],
            [
              ["Find one part", "求一份"],
              ["The parts share $180^\\circ$:", "各份共分 $180^\\circ$："],
              [`180 \\div ${a + b + c} = ${unit}`],
            ],
            [
              ["Take the angle's parts", "取这个角的份数"],
              [`Multiply by $${value}$:`, `乘以 $${value}$：`],
              [`${value} \\times ${unit} = ${value * unit}`],
            ],
          ],
          [
            `$${a * unit} + ${b * unit} + ${c * unit} = 180$, and $${a * unit} : ${b * unit} : ${c * unit} = ${a} : ${b} : ${c}$.`,
            `$${a * unit} + ${b * unit} + ${c * unit} = 180$，且 $${a * unit} : ${b * unit} : ${c * unit} = ${a} : ${b} : ${c}$。`,
          ],
          (w) => [`$${w}^\\circ$ is not a whole number of parts of $${unit}^\\circ$.`, `$${w}^\\circ$ 不是 $${unit}^\\circ$ 的整数倍。`],
        );
      },
    ),
  ],
  "solving-exponential-equations-with-a-quadratic-exponent": [
    skill(
      "the-sum-of-the-solutions",
      ["The sum of the solutions", "解的和"],
      [
        "With equal bases, the exponents must be equal, which gives a quadratic equation. The sum of its solutions is the opposite of the coefficient of $x$, with no need to find them separately.",
        "底数相等时，指数必须相等，这得到一个二次方程。它的解的和是 $x$ 的系数的相反数，不必分别求出。",
      ],
      (rng) => {
        const b = rng.int(2, 7);
        const r = nz(rng, 9);
        let s = nz(rng, 9);
        if (Math.abs(r + s) < 2) s += 3;
        if (s === 0) s = 2;
        const p = -(r + s);
        const q = r * s;
        return integer(
          [
            `What is the sum of the solutions of $${b}^{x^{2}${signed(p)}x} = ${b}^{${-q}}$?`,
            `$${b}^{x^{2}${signed(p)}x} = ${b}^{${-q}}$ 的解的和是多少？`,
          ],
          r + s,
          [p, q, r + s + b],
          [
            `The bases are equal, so the exponents are equal: $x^{2}${signed(p)}x${signed(q)} = 0$. Its solutions are $${r}$ and $${s}$, with sum $${r + s}$.`,
            `底数相同，所以指数相等：$x^{2}${signed(p)}x${signed(q)} = 0$。解是 $${r}$ 和 $${s}$，和为 $${r + s}$。`,
          ],
        );
      },
    ),
  ],
  "solving-for-an-unknown-in-a-logarithm-statement": [
    skill(
      "an-unknown-inside-a-binomial-argument",
      ["An unknown inside a binomial argument", "二项式真数中的未知数"],
      [
        "A logarithm statement can be rewritten as a power. If the argument is a binomial, set it equal to that power, and then solve the resulting linear equation for the unknown.",
        "对数式可以改写成幂。如果真数是二项式，就令它等于这个幂，再解所得的一次方程。",
      ],
      (rng) => {
        const b = rng.int(2, 6);
        const n = rng.int(1, 4);
        const a = nz(rng, 20);
        return integer(
          [`Solve $\\log_{${b}} (x${signed(a)}) = ${n}$.`, `解 $\\log_{${b}} (x${signed(a)}) = ${n}$。`],
          b ** n - a,
          [b ** n + a, b * n - a, b ** n],
          [
            `$x${signed(a)} = ${b}^{${n}} = ${b ** n}$, so $x = ${b ** n - a}$.`,
            `$x${signed(a)} = ${b}^{${n}} = ${b ** n}$，所以 $x = ${b ** n - a}$。`,
          ],
        );
      },
    ),
  ],
  "solving-geometry-problems-by-manipulating-radicals": [
    skill(
      "a-perimeter-with-like-radicals",
      ["A perimeter with like radicals", "同类根式的周长"],
      [
        "Like radicals add just like like terms, so sides sharing a root combine by adding the numbers in front. First simplify any root that contains a perfect square factor.\n\n> **Watch out.** Take the square factor out as its root: $\\sqrt{9 \\times 2} = 3\\sqrt{2}$, not $9\\sqrt{2}$. A rectangle has four sides, so double the sum of two neighbouring sides.",
        "同类根式像同类项一样相加，所以含相同根号的边，把前面的数相加即可。要先化简含完全平方因数的根式。\n\n> **注意。** 平方因数要开方后再提出来：$\\sqrt{9 \\times 2} = 3\\sqrt{2}$，而不是 $9\\sqrt{2}$。长方形有四条边，所以要把相邻两边之和乘以 2。",
      ],
      (rng) => {
        const n = rng.pick([2, 3, 5, 6, 7, 10]);
        const a = rng.int(1, 9);
        const b = rng.int(2, 5);
        const side = `${a === 1 ? "" : a}\\sqrt{${n}}`;
        return wholeWhy(
          [
            `A rectangle has sides of length $${side}$ and $\\sqrt{${b * b * n}}$. Its perimeter is $k\\sqrt{${n}}$. What is $k$?`,
            `长方形的边长是 $${side}$ 和 $\\sqrt{${b * b * n}}$。周长是 $k\\sqrt{${n}}$。$k$ 是多少？`,
          ],
          2 * (a + b),
          [
            [a + b, "This adds two sides only; a rectangle has four, so double it.", "这里只加了两条边；长方形有四条边，所以要乘以 2。"],
            [
              2 * a + b * b * 2,
              `This takes $${b * b}$ out of the root instead of its square root $${b}$.`,
              `这里把 $${b * b}$ 直接提到根号外，而应提出它的平方根 $${b}$。`,
            ],
            [a * b, "This multiplies the sides, which gives an area; a perimeter adds them.", "这里把两边相乘，得到的是面积；周长要相加。"],
          ],
          [
            [
              ["Simplify the root", "化简根式"],
              [`Take the square factor $${b * b}$ out as $${b}$:`, `把平方因数 $${b * b}$ 开方后提出为 $${b}$：`],
              [`\\sqrt{${b * b * n}} = \\sqrt{${b * b} \\times ${n}} = ${b}\\sqrt{${n}}`],
            ],
            [
              ["Add two sides", "相邻两边相加"],
              ["Add like radicals:", "合并同类根式："],
              [`${side} + ${b}\\sqrt{${n}} = ${a + b}\\sqrt{${n}}`],
            ],
            [
              ["Double", "乘以 2"],
              ["The perimeter is twice that sum:", "周长是这个和的 2 倍："],
              [`2 \\times ${a + b}\\sqrt{${n}} = ${2 * (a + b)}\\sqrt{${n}}`],
            ],
          ],
          [
            `$${b}^{2} \\times ${n} = ${b * b * n}$, so $${b}\\sqrt{${n}}$ is the second side, and $2(${a} + ${b}) = ${2 * (a + b)}$.`,
            `$${b}^{2} \\times ${n} = ${b * b * n}$，所以第二条边是 $${b}\\sqrt{${n}}$，而 $2(${a} + ${b}) = ${2 * (a + b)}$。`,
          ],
          (w) => [
            `$k = ${w}$ is not $2(${a} + ${b})$; simplify the root, add the two sides and double.`,
            `$k = ${w}$ 不等于 $2(${a} + ${b})$；要化简根式，把两边相加再乘以 2。`,
          ],
        );
      },
    ),
  ],
  "solving-linear-equations-containing-binomials": [
    skill(
      "subtracting-a-multiple-of-a-binomial",
      ["Subtracting a multiple of a binomial", "减去二项式的倍数"],
      [
        "A minus sign before a parenthesis acts on each term inside. So distribute the negative multiplier to both terms, changing both signs, before collecting like terms on each side.\n\n> **Watch out.** $-k(n - p)$ is $-kn + kp$: the minus sign turns $-p$ into $+kp$. Writing $-kn - kp$ changes only the first sign.",
        "括号前的减号作用于里面的每一项。所以把负的乘数分配给两项，两个符号都要改变，然后再在两边合并同类项。\n\n> **注意。** $-k(n - p)$ 等于 $-kn + kp$：减号把 $-p$ 变成 $+kp$。写成 $-kn - kp$ 就只改变了第一个符号。",
      ],
      (rng) => {
        const n = nz(rng, 12);
        const k = rng.int(2, 6);
        const m = k + rng.int(1, 4);
        const p = rng.int(1, 9);
        const q = rng.int(1, 9);
        const c = m * (n + q) + k * (n - p);
        const tried = (w: number, en: string, zh: string): readonly [number, string, string] => [
          w,
          `With $n = ${w}$ the left side is $${c - k * (w - p)}$ but the right side is $${m * (w + q)}$; ${en}`,
          `当 $n = ${w}$ 时，左边为 $${c - k * (w - p)}$，右边却为 $${m * (w + q)}$；${zh}`,
        ];
        return wholeWhy(
          [`Solve for $n$: $${c} - ${k}(n - ${p}) = ${m}(n + ${q})$`, `解出 $n$：$${c} - ${k}(n - ${p}) = ${m}(n + ${q})$`],
          n,
          [
            tried(-n, "a sign was lost while moving terms.", "移项时丢了一个符号。"),
            tried(n + p, `this is $${p}$ too large.`, `这大了 $${p}$。`),
            [
              Math.trunc((c - k * p - m * q) / (m + k)),
              `This writes $-${k}(n - ${p})$ as $-${k}n - ${k * p}$; the minus sign makes the second term $+${k * p}$.`,
              `这里把 $-${k}(n - ${p})$ 写成了 $-${k}n - ${k * p}$；减号使第二项变成 $+${k * p}$。`,
            ],
          ],
          [
            [
              ["Distribute", "分配"],
              ["Multiply both terms of each binomial, minding the minus sign:", "乘以每个二项式的两项，注意减号："],
              [`${c} - ${k}n + ${k * p} = ${m}n + ${m * q}`],
            ],
            [
              ["Collect the terms", "合并同类项"],
              [
                `Move $-${k}n$ to the right and $${m * q}$ to the left, changing their signs:`,
                `把 $-${k}n$ 移到右边，把 $${m * q}$ 移到左边，并改变符号：`,
              ],
              [`${c + k * p - m * q} = ${m + k}n`],
            ],
            [["Divide", "相除"], [`Divide both sides by $${m + k}$:`, `两边同除以 $${m + k}$：`], [`n = ${n}`]],
          ],
          [`With $n = ${n}$ both sides equal $${m * (n + q)}$.`, `当 $n = ${n}$ 时，两边都等于 $${m * (n + q)}$。`],
          (w) => {
            const [, en, zh] = tried(w, "it does not balance the equation.", "它不能使方程成立。");
            return [en, zh];
          },
        );
      },
    ),
  ],
  "solving-linear-equations-containing-binomials-by-factoring": [
    skill(
      "a-repeated-binomial-over-denominators",
      ["A repeated binomial over denominators", "分母上重复的二项式"],
      [
        "Treat a repeated binomial as a single unknown, even when it is divided by different numbers. Add the fractions, solve for the binomial, and only then solve for $x$.\n\n> **Watch out.** Solving for the binomial is not the end. If $x - 4 = 30$, then $x = 34$, not $30$.",
        "把重复的二项式看作一个未知数，即使它除以不同的数。把分数相加，解出这个二项式，然后才解 $x$。\n\n> **注意。** 解出二项式还没有结束。如果 $x - 4 = 30$，那么 $x = 34$，不是 $30$。",
      ],
      (rng) => {
        const [p, q] = rng.pick<[number, number]>([
          [2, 3],
          [3, 4],
          [2, 5],
          [3, 5],
          [4, 5],
          [5, 6],
        ]);
        const t = nz(rng, 8);
        const a = rng.int(1, 20);
        const u = p * q * t;
        const rhs = (p + q) * t;
        const near = (v: number) =>
          [
            `This gives $x - ${a} = ${v - a}$, but the binomial must be $${u}$.`,
            `这给出 $x - ${a} = ${v - a}$，但这个二项式应等于 $${u}$。`,
          ] as const;
        return wholeWhy(
          [
            `Solve for $x$: $\\frac{x - ${a}}{${p}} + \\frac{x - ${a}}{${q}} = ${(p + q) * t}$`,
            `解出 $x$：$\\frac{x - ${a}}{${p}} + \\frac{x - ${a}}{${q}} = ${(p + q) * t}$`,
          ],
          u + a,
          [
            [u, `This is $x - ${a}$. Add $${a}$ to find $x$.`, `这是 $x - ${a}$ 的值。还要加上 $${a}$ 才是 $x$。`],
            [u - a, `This subtracts $${a}$ instead of adding it.`, `这里减去了 $${a}$，应该加上。`],
            [rhs + a, `This drops the denominators: $x - ${a}$ is not $${rhs}$.`, `这里丢掉了分母：$x - ${a}$ 不等于 $${rhs}$。`],
          ],
          [
            [
              ["Treat the binomial as one quantity", "把二项式看作一个量"],
              [`Write $u$ for $x - ${a}$:`, `把 $x - ${a}$ 记作 $u$：`],
              [`\\frac{u}{${p}} + \\frac{u}{${q}} = ${rhs}`],
            ],
            [
              ["Add the fractions", "分数相加"],
              [`Use the common denominator $${p * q}$:`, `通分，公分母是 $${p * q}$：`],
              [`\\frac{${p + q}u}{${p * q}} = ${rhs}`, `u = ${rhs} \\times \\frac{${p * q}}{${p + q}} = ${u}`],
            ],
            [["Solve for x", "求原未知数"], [`Now $x - ${a} = ${u}$:`, `现在 $x - ${a} = ${u}$：`], [`x = ${u} + ${a} = ${u + a}`]],
          ],
          [
            `With $x - ${a} = ${u}$: $\\frac{${u}}{${p}} + \\frac{${u}}{${q}} = ${q * t} + ${paren(p * t)} = ${rhs}$.`,
            `当 $x - ${a} = ${u}$ 时：$\\frac{${u}}{${p}} + \\frac{${u}}{${q}} = ${q * t} + ${paren(p * t)} = ${rhs}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "solving-many-variable-nonlinear-equations": [
    skill(
      "solving-for-a-cubed-variable",
      ["Solving for a cubed variable", "解立方变量"],
      [
        "Isolate the power first by clearing denominators and dividing by the coefficient. Then undo a cube with a cube root, which applies to the whole of the other side.\n\n> **Watch out.** The cube root covers the whole other side, the coefficient's division too. $\\sqrt[3]{\\frac{yz}{5}}$ is not $\\frac{\\sqrt[3]{yz}}{5}$.",
        "先去分母并除以系数，把幂单独放在一边。然后用立方根消去立方，立方根作用于另一边的全部。\n\n> **注意。** 立方根作用于另一边的全部，包括除以系数的部分。$\\sqrt[3]{\\frac{yz}{5}}$ 不等于 $\\frac{\\sqrt[3]{yz}}{5}$。",
      ],
      (rng) => {
        const a = rng.int(2, 15);
        const [y, z] = rng.bool() ? ["y", "z"] : ["p", "q"];
        return reasoned(
          chooseFilled(
            rng,
            [
              `The positive variables $x$, $${y}$ and $${z}$ satisfy $${y} = \\frac{${a}x^3}{${z}}$. Solve for $x$.`,
              `正变量 $x$、$${y}$、$${z}$ 满足 $${y} = \\frac{${a}x^3}{${z}}$。解出 $x$。`,
            ],
            `x = \\sqrt[3]{\\frac{${y}${z}}{${a}}}`,
            [`x = \\frac{\\sqrt[3]{${y}${z}}}{${a}}`, `x = \\sqrt[3]{\\frac{${a}${y}}{${z}}}`, `x = \\sqrt{\\frac{${y}${z}}{${a}}}`],
            walked(
              [
                [["Clear the denominator", "去分母"], [`Multiply both sides by $${z}$:`, `两边同乘以 $${z}$：`], [`${y}${z} = ${a}x^{3}`]],
                [
                  ["Isolate the cube", "单独留下立方"],
                  [`Divide both sides by $${a}$:`, `两边同除以 $${a}$：`],
                  [`x^{3} = \\frac{${y}${z}}{${a}}`],
                ],
                [
                  ["Take the cube root", "开立方"],
                  ["Undo the cube; the root covers the whole right side:", "消去立方；立方根作用于整个右边："],
                  [`x = \\sqrt[3]{\\frac{${y}${z}}{${a}}}`],
                ],
              ],
              [
                `Cube the answer: $x^{3} = \\frac{${y}${z}}{${a}}$, and then $\\frac{${a}x^{3}}{${z}} = \\frac{${a}}{${z}} \\times \\frac{${y}${z}}{${a}} = ${y}$.`,
                `把答案立方：$x^{3} = \\frac{${y}${z}}{${a}}$，于是 $\\frac{${a}x^{3}}{${z}} = \\frac{${a}}{${z}} \\times \\frac{${y}${z}}{${a}} = ${y}$。`,
              ],
            ),
          ),
          [
            [
              `$x = \\frac{\\sqrt[3]{${y}${z}}}{${a}}$`,
              `This takes the cube root of $${y}${z}$ only. The root must cover the division by $${a}$ too.`,
              `这里只对 $${y}${z}$ 开了立方。立方根也要作用于除以 $${a}$ 的部分。`,
            ],
            [
              `$x = \\sqrt[3]{\\frac{${a}${y}}{${z}}}$`,
              `This multiplies by $${a}$ and divides by $${z}$, the wrong way round.`,
              `这里乘了 $${a}$ 又除以 $${z}$，正好弄反了。`,
            ],
            [
              `$x = \\sqrt{\\frac{${y}${z}}{${a}}}$`,
              "This takes a square root. A cube is undone by a cube root.",
              "这里开的是平方根。立方要用立方根来消去。",
            ],
          ],
        );
      },
    ),
  ],
  "solving-many-variable-rational-equations": [
    skill(
      "the-reciprocal-sum-formula",
      ["The reciprocal sum formula", "倒数和公式"],
      [
        "Formulas such as those for lenses and resistors add reciprocals. Combine the right side over a common denominator, and then flip both sides to solve for the letter on the left.\n\n> **Watch out.** $\\frac{1}{a} + \\frac{1}{b}$ is not $\\frac{1}{a + b}$. Combine the fractions first, then flip.",
        "透镜和电阻的公式都是倒数相加。把右边通分，然后两边同时取倒数，解出左边的字母。\n\n> **注意。** $\\frac{1}{a} + \\frac{1}{b}$ 不等于 $\\frac{1}{a + b}$。要先通分，再取倒数。",
      ],
      (rng) => {
        const [f, a, b] = rng.sample(["f", "a", "b", "c", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"], 3) as [
          string,
          string,
          string,
        ];
        const k = rng.int(1, 9);
        const top = k === 1 ? "" : `${k}`;
        const flipped = `\\frac{${f}}{${top || 1}} = \\frac{${a}${b}}{${a} + ${b}}`;
        return reasoned(
          chooseFilled(
            rng,
            [
              `Solve $\\frac{${top || 1}}{${f}} = \\frac{1}{${a}} + \\frac{1}{${b}}$ for $${f}$.`,
              `解出 $${f}$：$\\frac{${top || 1}}{${f}} = \\frac{1}{${a}} + \\frac{1}{${b}}$。`,
            ],
            `${f} = \\frac{${top}${a}${b}}{${a} + ${b}}`,
            [`${f} = ${a} + ${b}`, `${f} = \\frac{${a} + ${b}}{${top}${a}${b}}`, `${f} = \\frac{${top}${a}${b}}{${a} - ${b}}`],
            walked(
              [
                [
                  ["Combine the right side", "右边通分"],
                  [`Use the common denominator $${a}${b}$:`, `公分母是 $${a}${b}$：`],
                  [`\\frac{1}{${a}} + \\frac{1}{${b}} = \\frac{${b} + ${a}}{${a}${b}} = \\frac{${a} + ${b}}{${a}${b}}`],
                ],
                [
                  ["Flip both sides", "两边取倒数"],
                  [
                    k === 1 ? "Take the reciprocal of each side:" : `Take the reciprocal of each side, then multiply by $${k}$:`,
                    k === 1 ? "两边同时取倒数：" : `两边同时取倒数，再乘以 $${k}$：`,
                  ],
                  [...(k === 1 ? [] : [flipped]), `${f} = \\frac{${top}${a}${b}}{${a} + ${b}}`],
                ],
              ],
              [
                `Take $${a} = ${b} = 2$: the right side is $\\frac{1}{2} + \\frac{1}{2} = 1$, so $${f} = ${k}$, and $\\frac{${k === 1 ? "" : `${k} \\times `}4}{4} = ${k}$ too.`,
                `取 $${a} = ${b} = 2$：右边是 $\\frac{1}{2} + \\frac{1}{2} = 1$，所以 $${f} = ${k}$；而 $\\frac{${k === 1 ? "" : `${k} \\times `}4}{4}$ 也等于 $${k}$。`,
              ],
            ),
          ),
          [
            [
              `$${f} = ${a} + ${b}$`,
              "This flips each fraction on its own. The sum of reciprocals must be combined before flipping.",
              "这里把每个分数分别取了倒数。倒数之和要先通分再取倒数。",
            ],
            [
              `$${f} = \\frac{${a} + ${b}}{${top}${a}${b}}$`,
              `This combines the right side but forgets to flip it to solve for $${f}$.`,
              `这里把右边通分了，却忘了取倒数解出 $${f}$。`,
            ],
            [
              `$${f} = \\frac{${top}${a}${b}}{${a} - ${b}}$`,
              `This changes the sum to a difference. The denominator is $${a} + ${b}$.`,
              `这里把和变成了差。分母是 $${a} + ${b}$。`,
            ],
          ],
        );
      },
    ),
  ],
  "solving-one-and-two-step-money-problems-with-rounded-amounts": [
    skill(
      "the-change-from-a-payment",
      ["The change from a payment", "付款的找零"],
      [
        "Find the exact total by multiplying the price by the quantity, keeping the cents. Then subtract from the amount paid, lining up the decimal points to find the change.",
        "用单价乘数量求出确切的总价，保留分。然后从付款额中减去，小数点对齐，得到找零。",
      ],
      (rng) => {
        const cents = rng.int(105, 895);
        const n = rng.int(2, 6);
        const paid = (Math.floor((n * cents) / 1000) + 1) * 10 + (rng.bool() ? 10 : 0);
        const change = paid * 100 - n * cents;
        return decimal(
          [
            `A shopper buys ${n} items at ${(cents / 100).toFixed(2)} dollars each and pays with ${paid} dollars. How many dollars of change should come back?`,
            `顾客买 ${n} 件商品，每件 ${(cents / 100).toFixed(2)} 美元，付了 ${paid} 美元。应找回多少美元？`,
          ],
          Q.of(change, 100),
          [Q.of(n * cents, 100), Q.of(paid * 100 - cents, 100), Q.of(change + 100, 100)],
          [
            `The total is ${((n * cents) / 100).toFixed(2)} dollars, and subtracting from ${paid} gives the change.`,
            `总价是 ${((n * cents) / 100).toFixed(2)} 美元，从 ${paid} 中减去得到找零。`,
          ],
        );
      },
    ),
  ],
  "solving-parallel-line-problems-from-descriptions": [
    skill(
      "the-other-angle-after-solving",
      ["The other angle after solving", "求解后的另一个角"],
      [
        "Once one equal pair has been solved for $x$, every other angle at the crossing follows. An angle next to it along the transversal is its supplement, so subtract from 180 degrees.\n\n> **Watch out.** Solving for $x$ is not the end: substitute it to get the angle, then subtract from $180^\\circ$. Supplementary angles add to $180^\\circ$, not $90^\\circ$.",
        "由一对相等的角解出 $x$ 后，交点处其他的角都能得出。沿截线与它相邻的角是它的补角，所以用 180 度减去它。\n\n> **注意。** 解出 $x$ 还没有结束：要代入求出角，再用 $180^\\circ$ 减去它。互补的角和为 $180^\\circ$，不是 $90^\\circ$。",
      ],
      (rng) => {
        const x = rng.int(8, 20);
        const a = rng.int(2, 5);
        const c = a + rng.int(1, 3);
        const angle = rng.int(Math.max(c * x + 1, 40), 170);
        const [b1, b2] = [angle - a * x, angle - c * x];
        return wholeWhy(
          [
            `Two parallel lines are cut by a transversal. Two corresponding angles measure $(${a}x${signed(b1)})^\\circ$ and $(${c}x${signed(b2)})^\\circ$. What is the measure of an angle supplementary to them, in degrees?`,
            `两条平行线被一条截线所截。两个同位角的度数是 $(${a}x${signed(b1)})^\\circ$ 和 $(${c}x${signed(b2)})^\\circ$。与它们互补的角是多少度？`,
          ],
          180 - angle,
          [
            [
              angle,
              "This is the corresponding angle itself; its supplement is $180^\\circ$ minus it.",
              "这是同位角本身；它的补角是 $180^\\circ$ 减去它。",
            ],
            [x, "This is the value of $x$, not an angle; substitute it first.", "这是 $x$ 的值，不是角；要先代入。"],
            90 - angle > 0
              ? [
                  90 - angle,
                  "This is the complement, $90^\\circ$ minus the angle; supplementary angles add to $180^\\circ$.",
                  "这是余角，即 $90^\\circ$ 减去这个角；互补的角和为 $180^\\circ$。",
                ]
              : [
                  180 - angle + 10,
                  `This does not add to $${angle}^\\circ$ to make $180^\\circ$.`,
                  `它与 $${angle}^\\circ$ 的和不是 $180^\\circ$。`,
                ],
          ],
          [
            [
              ["Solve for x", "解出未知数"],
              ["Corresponding angles are equal:", "同位角相等："],
              [`${a}x${signed(b1)} = ${c}x${signed(b2)}`, `${b1 - b2} = ${c - a === 1 ? "" : c - a}x`, `x = ${x}`],
            ],
            [
              ["Find the angle", "求角"],
              ["Substitute into either expression:", "代入任一个式子："],
              [`${a} \\times ${x}${signed(b1)} = ${angle}`],
            ],
            [
              ["Take the supplement", "求补角"],
              ["Subtract from $180^\\circ$:", "用 $180^\\circ$ 减去它："],
              [`180 - ${angle} = ${180 - angle}`],
            ],
          ],
          [
            `The other expression gives $${c} \\times ${x}${signed(b2)} = ${angle}$ as well, and $${angle} + ${180 - angle} = 180$.`,
            `另一个式子也得 $${c} \\times ${x}${signed(b2)} = ${angle}$，且 $${angle} + ${180 - angle} = 180$。`,
          ],
          (w) => [
            `$${w}^\\circ$ does not add to $${angle}^\\circ$ to make $180^\\circ$.`,
            `$${w}^\\circ$ 与 $${angle}^\\circ$ 的和不是 $180^\\circ$。`,
          ],
        );
      },
    ),
  ],
  "solving-problems-describing-congruent-triangles": [
    skill(
      "a-perimeter-from-a-congruence",
      ["A perimeter from a congruence", "由全等求周长"],
      [
        "Matching sides of congruent triangles are equal, so solve for the unknown from one such pair. The other sides can then be transferred across, and the two perimeters are the same.\n\n> **Watch out.** $x$ is not a side: substitute it to find $DE$. A perimeter needs all three sides, so carry $EF = BC$ across before adding.",
        "全等三角形的对应边相等，所以由一对对应边解出未知数。其他边可以转移过去，两个三角形的周长相同。\n\n> **注意。** $x$ 不是边长：要代入求出 $DE$。周长需要三条边，所以相加前要先由 $EF = BC$ 得出 $EF$。",
      ],
      (rng) => {
        const x = rng.int(2, 20);
        const a = rng.int(2, 6);
        const b = rng.int(1, 30);
        const side = a * x + b;
        const other = rng.int(5, 30);
        const third = Math.abs(side - other) + rng.int(1, side + other - Math.abs(side - other) - 1);
        const total = side + other + third;
        return wholeWhy(
          [
            `$\\triangle ABC \\cong \\triangle DEF$, with $AB = ${a}x + ${b}$ and $DE = ${a + 1}x${signed(b - x)}$, $BC = ${other}$ and $DF = ${third}$. What is the perimeter of $\\triangle DEF$?`,
            `$\\triangle ABC \\cong \\triangle DEF$，$AB = ${a}x + ${b}$，$DE = ${a + 1}x${signed(b - x)}$，$BC = ${other}$，$DF = ${third}$。$\\triangle DEF$ 的周长是多少？`,
          ],
          total,
          [
            [side + other, "This leaves out $DF$; the perimeter has three sides.", "这里漏了 $DF$；周长有三条边。"],
            [
              x + other + third,
              `This uses $x = ${x}$ as the side $DE$; substitute it to find $DE$.`,
              `这里把 $x = ${x}$ 当成了边 $DE$；要代入求出 $DE$。`,
            ],
            [side + third, "This leaves out $EF$, which equals $BC$.", "这里漏了 $EF$，它等于 $BC$。"],
          ],
          [
            [
              ["Solve for x", "解出未知数"],
              ["Matching sides are equal, so $AB = DE$:", "对应边相等，所以 $AB = DE$："],
              [`${a}x + ${b} = ${a + 1}x${signed(b - x)}`, `x = ${x}`],
            ],
            [["Find the side", "求边长"], ["Substitute into $AB$:", "代入 $AB$："], [`DE = AB = ${a} \\times ${x} + ${b} = ${side}`]],
            [
              ["Add the sides", "三边相加"],
              ["$EF$ matches $BC$, so:", "$EF$ 与 $BC$ 对应，所以："],
              [`EF = BC = ${other}`, `${side} + ${other} + ${third} = ${total}`],
            ],
          ],
          [
            `The other expression gives $DE = ${a + 1} \\times ${x}${signed(b - x)} = ${side}$ as well.`,
            `另一个式子也得 $DE = ${a + 1} \\times ${x}${signed(b - x)} = ${side}$。`,
          ],
          (w) => [`$${w}$ is not $DE + EF + DF$.`, `$${w}$ 不等于 $DE + EF + DF$。`],
        );
      },
    ),
  ],
  "solving-problems-with-embedded-right-triangles": [
    skill(
      "a-leg-from-the-hypotenuse-segments",
      ["A leg from the hypotenuse segments", "由斜边分段求直角边"],
      [
        "The altitude to the hypotenuse makes triangles similar to the whole. So each leg squared equals the whole hypotenuse times the adjacent segment, which is called the geometric mean relation.\n\n> **Watch out.** Use the whole hypotenuse and the segment next to the leg, not the other segment, and take the square root of the product at the end.",
        "斜边上的高把三角形分成与原三角形相似的两部分。所以每条直角边的平方等于整条斜边乘相邻的一段，这叫几何平均关系。\n\n> **注意。** 要用整条斜边和与这条直角边相邻的一段，而不是另一段，最后还要对乘积开平方。",
      ],
      (rng) => {
        const p = rng.int(1, 4);
        const u = rng.int(1, 4);
        const v = u + rng.int(1, 4);
        const [bd, bc, ab] = [p * u * u, p * v * v, p * u * v];
        return wholeWhy(
          [
            `In right triangle $ABC$, the right angle is at $A$ and $\\overline{AD}$ is the altitude to $\\overline{BC}$. If $BD = ${bd}$ and $BC = ${bc}$, what is $AB$?`,
            `在直角三角形 $ABC$ 中，直角在 $A$，$\\overline{AD}$ 是 $\\overline{BC}$ 上的高。若 $BD = ${bd}$，$BC = ${bc}$，$AB$ 是多少？`,
          ],
          ab,
          [
            [bc - bd, "This is $DC$, the other segment of the hypotenuse, not the leg $AB$.", "这是斜边的另一段 $DC$，不是直角边 $AB$。"],
            [
              bd + p * v,
              "This adds to $BD$; the leg comes from $AB^{2} = BD \\times BC$.",
              "这里在 $BD$ 上做了加法；直角边由 $AB^{2} = BD \\times BC$ 求得。",
            ],
            [bd * bc, "This is $AB^{2}$; take its square root.", "这是 $AB^{2}$；还要开平方。"],
          ],
          [
            [
              ["Use the similar triangles", "利用相似三角形"],
              [
                "Triangles $DBA$ and $ABC$ are similar, so $\\frac{BD}{AB} = \\frac{AB}{BC}$:",
                "三角形 $DBA$ 与 $ABC$ 相似，所以 $\\frac{BD}{AB} = \\frac{AB}{BC}$：",
              ],
              [`AB^{2} = BD \\times BC = ${bd} \\times ${bc} = ${bd * bc}`],
            ],
            [["Take the square root", "开平方"], ["A length is positive:", "长度为正："], [`AB = \\sqrt{${bd * bc}} = ${ab}`]],
          ],
          [
            `$\\frac{${bd}}{${ab}}$ and $\\frac{${ab}}{${bc}}$ both equal $${Q.of(bd, ab).toLatex()}$.`,
            `$\\frac{${bd}}{${ab}}$ 与 $\\frac{${ab}}{${bc}}$ 都等于 $${Q.of(bd, ab).toLatex()}$。`,
          ],
          (w) => [
            `$${w}^{2} = ${w * w}$, not $${bd} \\times ${bc} = ${bd * bc}$.`,
            `$${w}^{2} = ${w * w}$，不等于 $${bd} \\times ${bc} = ${bd * bc}$。`,
          ],
        );
      },
    ),
  ],
  "solving-quadratic-equations-containing-unknown-parameters": [
    skill(
      "the-gap-between-the-solutions",
      ["The gap between the solutions", "两个解之差"],
      [
        "A parameter can stay in the answer. Factor the quadratic with the parameter included, read off both solutions, and subtract them, using $a > 0$ to decide which one is larger.",
        "参数可以保留在答案里。把含参数的二次式分解，读出两个解并相减，用 $a > 0$ 判断哪个较大。",
      ],
      (rng) => {
        const r = nz(rng, 9);
        let s = nz(rng, 9);
        if (s === r) s = r + 1 === 0 ? r + 2 : r + 1;
        const p = -(r + s);
        const q = r * s;
        const co = (n: number) => (n === 1 ? "" : `${n}`);
        const gap = Math.abs(r - s);
        const mid = p === 0 ? "" : `${p < 0 ? " - " : " + "}${co(Math.abs(p))}ax`;
        return chooseFilled(
          rng,
          [
            `For $a > 0$, what is the positive difference between the solutions of $x^{2}${mid}${q < 0 ? " - " : " + "}${co(Math.abs(q))}a^{2} = 0$?`,
            `当 $a > 0$ 时，$x^{2}${mid}${q < 0 ? " - " : " + "}${co(Math.abs(q))}a^{2} = 0$ 的两个解之差的绝对值是多少？`,
          ],
          `${co(gap)}a`,
          [`${gap + 2}a`, `${co(gap)}a^{2}`, `${gap + 1}a`],
          [
            `Look for two multiples of $a$ with sum $${r + s}a$ and product $${r * s}a^{2}$: the solutions are $${r}a$ and $${s}a$. Their difference is $|${r}a - (${s}a)| = ${co(gap)}a$.`,
            `找 $a$ 的两个倍数，和为 $${r + s}a$，积为 $${r * s}a^{2}$：解是 $${r}a$ 和 $${s}a$。它们的差是 $|${r}a - (${s}a)| = ${co(gap)}a$。`,
          ],
        );
      },
    ),
  ],
  "solving-systems-of-linear-equations-by-identifying-structure": [
    skill(
      "a-difference-of-squares-from-the-system",
      ["A difference of squares from the system", "由方程组求平方差"],
      [
        "Adding and subtracting swapped equations gives the sum and the difference of the unknowns. Their product is the difference of squares, so there is no need to find each unknown.\n\n> **Watch out.** $x^{2} - y^{2}$ is the product $(x + y)(x - y)$, not the difference of the squares of $x + y$ and $x - y$.",
        "把系数互换的两个方程相加、相减，得到未知数的和与差。它们的积就是平方差，所以不必求出每个未知数。\n\n> **注意。** $x^{2} - y^{2}$ 是积 $(x + y)(x - y)$，不是 $x + y$ 与 $x - y$ 的平方之差。",
      ],
      (rng) => {
        const a = rng.int(2, 9);
        const b = a + rng.int(1, 5);
        const s = nz(rng, 9);
        const d = nz(rng, 7);
        const x2 = s + d;
        const y2 = s - d;
        const c = (a * x2 + b * y2) * 1;
        const e = b * x2 + a * y2;
        const g = b - a;
        return rationalWhy(
          [
            `If $${a}x + ${b}y = ${Q.of(c, 2).toLatex()}$ and $${b}x + ${a}y = ${Q.of(e, 2).toLatex()}$, what is the value of $x^{2} - y^{2}$?`,
            `若 $${a}x + ${b}y = ${Q.of(c, 2).toLatex()}$，$${b}x + ${a}y = ${Q.of(e, 2).toLatex()}$，$x^{2} - y^{2}$ 的值是多少？`,
          ],
          Q.of(s * d),
          [
            [Q.of(s + d), "This adds $x + y$ and $x - y$. Multiply them instead.", "这里把 $x + y$ 和 $x - y$ 相加了。应该相乘。"],
            [Q.of(s - d), "This subtracts $x - y$ from $x + y$. Multiply them instead.", "这里用 $x + y$ 减去了 $x - y$。应该相乘。"],
            [
              Q.of(s * s - d * d),
              "This squares $x + y$ and $x - y$ and subtracts. $x^{2} - y^{2}$ is their product.",
              "这里把 $x + y$ 和 $x - y$ 分别平方再相减。$x^{2} - y^{2}$ 是它们的积。",
            ],
          ],
          [
            [
              ["Add the equations", "两个方程相加"],
              [`Both unknowns get the coefficient $${a + b}$:`, `两个未知数的系数都变成 $${a + b}$：`],
              [`${a + b}x + ${a + b}y = ${Q.of(c + e, 2).toLatex()}`, `x + y = ${s}`],
            ],
            [
              ["Subtract the equations", "两个方程相减"],
              ["Take the first from the second:", "用第二个减去第一个："],
              [`${term(g)} - ${term(g, "y")} = ${Q.of(e - c, 2).toLatex()}`, ...(g === 1 ? [] : [`x - y = ${d}`])],
            ],
            [
              ["Multiply", "相乘"],
              ["A difference of squares is a sum times a difference:", "平方差等于和乘以差："],
              [`x^{2} - y^{2} = (x + y)(x - y) = ${s} \\times ${paren(d)} = ${s * d}`],
            ],
          ],
          [
            `Here $x = ${Q.of(x2, 2).toLatex()}$ and $y = ${Q.of(y2, 2).toLatex()}$, so $x^{2} - y^{2} = \\frac{${x2 * x2} - ${y2 * y2}}{4} = ${s * d}$.`,
            `这里 $x = ${Q.of(x2, 2).toLatex()}$，$y = ${Q.of(y2, 2).toLatex()}$，所以 $x^{2} - y^{2} = \\frac{${x2 * x2} - ${y2 * y2}}{4} = ${s * d}$。`,
          ],
        );
      },
    ),
  ],
  "solving-systems-of-nonlinear-equations-by-identifying-structure": [
    skill(
      "the-sum-from-a-difference-of-squares",
      ["The sum from a difference of squares", "由平方差求和"],
      [
        "A difference of squares factors into a sum and a difference. So if the difference of the unknowns is known, dividing gives their sum, without solving for each of them.\n\n> **Watch out.** Divide by $x - y$; do not subtract it. $x^{2} - y^{2}$ is a product of the sum and the difference.",
        "平方差可以分解成和与差的积。所以已知未知数的差时，相除就得到它们的和，不必分别解出。\n\n> **注意。** 要除以 $x - y$，不是减去它。$x^{2} - y^{2}$ 是和与差的积。",
      ],
      (rng) => {
        const s = nz(rng, 15);
        const d = nz(rng, 9);
        const near = (v: number) =>
          [`$${v} \\times ${paren(d)} = ${v * d}$, not $${s * d}$.`, `$${v} \\times ${paren(d)} = ${v * d}$，不是 $${s * d}$。`] as const;
        return wholeWhy(
          [
            `If $x^{2} - y^{2} = ${s * d}$ and $x - y = ${d}$, what is the value of $x + y$?`,
            `若 $x^{2} - y^{2} = ${s * d}$，$x - y = ${d}$，$x + y$ 的值是多少？`,
          ],
          s,
          [
            [s * d - d, `This subtracts $${d}$ instead of dividing by it.`, `这里减去了 $${d}$，应该除以它。`],
            [-s, "This gets the sign wrong when dividing.", "这里相除时把符号弄错了。"],
            [
              s + d,
              `This adds $${d}$ to the answer. Divide $${s * d}$ by $${d}$ and stop.`,
              `这里在结果上又加了 $${d}$。用 $${s * d}$ 除以 $${d}$ 就够了。`,
            ],
          ],
          [
            [
              ["Factor", "分解因式"],
              ["A difference of squares is a sum times a difference:", "平方差等于和乘以差："],
              [`x^{2} - y^{2} = (x + y)(x - y)`],
            ],
            [["Substitute", "代入"], [`Put in $x - y = ${d}$:`, `代入 $x - y = ${d}$：`], [`(x + y) \\times ${paren(d)} = ${s * d}`]],
            [["Divide", "相除"], [`Divide both sides by $${d}$:`, `两边同除以 $${d}$：`], [`x + y = ${s * d} \\div ${paren(d)} = ${s}`]],
          ],
          [
            `$(x + y)(x - y) = ${s} \\times ${paren(d)} = ${s * d}$, as given.`,
            `$(x + y)(x - y) = ${s} \\times ${paren(d)} = ${s * d}$，与已知相符。`,
          ],
          near,
        );
      },
    ),
  ],
  "spheres-and-cubes-inscribed-in-each-other": [
    skill(
      "the-volume-of-the-inscribed-sphere",
      ["The volume of the inscribed sphere", "内切球的体积"],
      [
        "A sphere inscribed in a cube touches each face, so its diameter equals the edge. The radius is half the edge, and the volume uses $\\frac{4}{3}\\pi$ times the cube of the radius.",
        "内切于立方体的球与每个面相切，所以直径等于棱长。半径是棱长的一半，体积是 $\\frac{4}{3}\\pi$ 乘半径的立方。",
      ],
      (rng) => {
        const u = rng.int(1, 10);
        const e = 6 * u;
        const form = rng.pick(["edge", "volume", "surface"] as const);
        const given: [string, string] =
          form === "edge"
            ? [`edge length ${e}`, `棱长为 ${e}`]
            : form === "volume"
              ? [`volume ${e ** 3}`, `体积为 ${e ** 3}`]
              : [`surface area ${6 * e * e}`, `表面积为 ${6 * e * e}`];
        return integer(
          [
            `A sphere is inscribed in a cube with ${given[0]}. The volume of the sphere is $k\\pi$. What is $k$?`,
            `球内切于${given[1]}的立方体。球的体积是 $k\\pi$。$k$ 是多少？`,
          ],
          36 * u ** 3,
          [288 * u ** 3, 216 * u ** 3, 108 * u ** 3],
          [
            `The radius is ${3 * u}, and $\\frac{4}{3} \\cdot ${(3 * u) ** 3} = ${36 * u ** 3}$.`,
            `半径是 ${3 * u}，$\\frac{4}{3} \\cdot ${(3 * u) ** 3} = ${36 * u ** 3}$。`,
          ],
        );
      },
    ),
  ],
  "statistical-effects-of-data-transformations": [
    skill(
      "the-range-under-a-negative-multiplier",
      ["The range under a negative multiplier", "负乘数下的极差"],
      [
        "Adding a constant slides all values together, so it leaves the range alone. Multiplying stretches the gaps by the size of the multiplier, and a range is never negative even when the multiplier is.\n\n> **Watch out.** Do not transform the range as if it were a data value. Adding a constant leaves it unchanged, and a negative multiplier stretches it by its size, without making it negative.",
        "加常数使所有的值一起平移，所以极差不变。乘一个数则按乘数的绝对值拉伸间隔，即使乘数为负，极差也不会是负数。\n\n> **注意。** 不要把极差当作一个数据值来变换。加常数不改变极差；负乘数按它的绝对值拉伸极差，不会使极差变成负数。",
      ],
      (rng) => {
        const r = rng.int(3, 40);
        const k = nz(rng, 9);
        const c = nz(rng, 30);
        const size = Math.abs(k);
        return wholeWhy(
          [
            `A data set has a range of ${r}. Each value is multiplied by ${k} and then increased by ${c}. What is the range of the new data set?`,
            `数据组的极差是 ${r}。每个值乘 ${k}，再加上 ${c}。新数据组的极差是多少？`,
          ],
          r * size,
          [
            [
              k * r + c,
              `This transforms the range like a data value; adding $${c}$ moves every value together and leaves the range alone.`,
              `这是把极差当作数据值来变换；加 $${c}$ 使所有值一起平移，极差不变。`,
            ],
            [
              size * r + Math.abs(c),
              `This adds $${Math.abs(c)}$ to the range; adding a constant does not change the gaps between values.`,
              `这里把 $${Math.abs(c)}$ 加到了极差上；加常数不改变数据之间的间隔。`,
            ],
            [
              r + Math.abs(c),
              `This ignores the multiplier and adds $${Math.abs(c)}$; multiplying stretches the gaps by $${size}$.`,
              `这里忽略了乘数，又加上了 $${Math.abs(c)}$；乘法把间隔拉伸为 $${size}$ 倍。`,
            ],
          ],
          [
            [
              ["Multiply", "相乘"],
              [
                `Multiplying by $${k}$ stretches every gap by $${size}$${k < 0 ? " and flips the order, which does not change the size" : ""}:`,
                `乘以 $${k}$ 把每个间隔拉伸为 $${size}$ 倍${k < 0 ? "，并把顺序颠倒，这不改变间隔的大小" : ""}：`,
              ],
              [`${r} \\times ${size} = ${r * size}`],
            ],
            [
              ["Add", "相加"],
              [
                `Adding $${c}$ moves every value by the same amount, so the range stays $${r * size}$.`,
                `加 $${c}$ 使每个值移动相同的量，所以极差仍是 $${r * size}$。`,
              ],
            ],
          ],
          [
            `Values $0$ and $${r}$ become $${c}$ and $${k * r + c}$, which are $${r * size}$ apart.`,
            `数值 $0$ 和 $${r}$ 变为 $${c}$ 和 $${k * r + c}$，相差 $${r * size}$。`,
          ],
          (w) => [`$${w}$ is not $${size}$ times the old range.`, `$${w}$ 不是原极差的 $${size}$ 倍。`],
        );
      },
    ),
  ],
  "systems-with-a-circle-and-a-line": [
    skill(
      "the-chord-cut-by-a-horizontal-line",
      ["The chord cut by a horizontal line", "水平线截出的弦"],
      [
        "Substituting the height of a horizontal line into the circle gives two values of $x$, one positive and one negative. The distance between those points is twice the positive value.",
        "把水平线的高度代入圆的方程，得到两个 $x$ 值，一正一负。这两点之间的距离是正值的两倍。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick(triples);
        const k = rng.int(1, 3);
        const y = (rng.bool() ? 1 : -1) * b * k;
        return integer(
          [
            `The system $x^{2} + y^{2} = ${(c * k) ** 2}$, $y = ${y}$ has two solutions. How far apart are the two points?`,
            `方程组 $x^{2} + y^{2} = ${(c * k) ** 2}$，$y = ${y}$ 有两个解。这两个点相距多远？`,
          ],
          2 * a * k,
          [a * k, 2 * c * k, 2 * b * k],
          [`$x^{2} = ${(a * k) ** 2}$ gives $x = \\pm ${a * k}$.`, `$x^{2} = ${(a * k) ** 2}$，得 $x = \\pm ${a * k}$。`],
        );
      },
    ),
  ],
  "taking-a-part-of-a-converted-duration": [
    skill(
      "the-part-still-to-go",
      ["The part still to go", "还剩的部分"],
      [
        "Convert the whole time to minutes first, since a fraction of hours and minutes is awkward otherwise. The remaining part is one minus the completed fraction, applied to that total.",
        "先把总时间化成分钟，否则小时加分钟的几分之几不好算。剩下的部分是一减去已完成的分数，再乘总时间。",
      ],
      (rng) => {
        const q = rng.pick([3, 4, 5, 6]);
        const p = rng.int(1, q - 1);
        const m = 10 * q * rng.int(1, 12);
        const whole = Math.floor(m / 60);
        const usable = whole === 0 ? m + 60 * q : m;
        const h = Math.floor(usable / 60);
        const l = usable % 60;
        return integer(
          [
            `A trip takes ${h} hours ${l} minutes. After $${Q.of(p, q).toLatex()}$ of it is done, how many minutes are left?`,
            `一段行程需要 ${h} 小时 ${l} 分钟。完成 $${Q.of(p, q).toLatex()}$ 后，还剩多少分钟？`,
          ],
          (usable * (q - p)) / q,
          [(usable * p) / q, usable, Math.floor((usable * (q - p)) / q / 60)],
          [
            `The trip is ${usable} minutes, and $${Q.of(q - p, q).toLatex()}$ of it remains.`,
            `行程是 ${usable} 分钟，还剩 $${Q.of(q - p, q).toLatex()}$。`,
          ],
        );
      },
    ),
  ],
  "the-zero-product-rule-for-solving-polynomial-equations": [
    skill(
      "counting-the-distinct-solutions",
      ["Counting the distinct solutions", "数不同的解"],
      [
        "Each factor gives its own solutions, but a repeated value only counts once. A difference of squares factor gives two values, a squared factor gives one, and a sum of squares gives no real values.\n\n> **Watch out.** The degree counts solutions with repeats. A squared factor such as $(x - 3)^{2}$ gives the one value $3$.",
        "每个因式给出自己的解，但重复的值只算一次。平方差因式给出两个值，平方因式给出一个值，平方和则没有实数解。\n\n> **注意。** 次数是把重复的解也算在内的。像 $(x - 3)^{2}$ 这样的平方因式只给出一个值 $3$。",
      ],
      (rng) => {
        const a = rng.int(1, 9);
        const b = rng.int(1, 9);
        const sumSquare = rng.bool();
        const values = new Set<number>([0, a]);
        if (!sumSquare) {
          values.add(b);
          values.add(-b);
        }
        const n = values.size;
        const list = [...values].sort((p, q) => p - q);
        const near = (v: number) =>
          [`There are only $${n}$ different values, not $${v}$.`, `不同的值只有 $${n}$ 个，不是 $${v}$ 个。`] as const;
        const second = n === 4 ? 3 : 4;
        const secondWhy: readonly [string, string] = sumSquare
          ? [
              `This counts $x^{2} + ${b * b} = 0$ as two solutions. It has no real ones.`,
              `这里把 $x^{2} + ${b * b} = 0$ 算作两个解。它没有实数解。`,
            ]
          : n === 4
            ? [`This misses one of $x = ${b}$ and $x = ${-b}$.`, `这里漏掉了 $x = ${b}$ 和 $x = ${-b}$ 中的一个。`]
            : [
                `This counts $x = ${a}$ twice. It solves both $(x - ${a})^{2} = 0$ and $x^{2} - ${b * b} = 0$.`,
                `这里把 $x = ${a}$ 算了两次。它同时是 $(x - ${a})^{2} = 0$ 和 $x^{2} - ${b * b} = 0$ 的解。`,
              ];
        return wholeWhy(
          [
            `How many different real solutions does $x(x - ${a})^{2}(x^{2} ${sumSquare ? "+" : "-"} ${b * b}) = 0$ have?`,
            `$x(x - ${a})^{2}(x^{2} ${sumSquare ? "+" : "-"} ${b * b}) = 0$ 有多少个不同的实数解？`,
          ],
          n,
          [
            [
              5,
              `This is the degree. The squared factor gives $x = ${a}$ only once${sumSquare ? `, and $x^{2} + ${b * b}$ is never zero` : ""}.`,
              `这是次数。平方因式只给出一个值 $x = ${a}$${sumSquare ? `，而 $x^{2} + ${b * b}$ 永远不为零` : ""}。`,
            ],
            [second, ...secondWhy],
            [1, "This counts only one factor. Each factor can give its own solutions.", "这里只算了一个因式。每个因式都可能给出自己的解。"],
          ],
          [
            [
              ["Solve each factor", "逐个因式求解"],
              [
                `$x = 0$ gives $0$; $(x - ${a})^{2} = 0$ gives $${a}$ once; ${sumSquare ? `$x^{2} + ${b * b} = 0$ has no real solution.` : `$x^{2} - ${b * b} = 0$ gives $${b}$ and $${-b}$.`}`,
                `$x = 0$ 给出 $0$；$(x - ${a})^{2} = 0$ 给出一个值 $${a}$；${sumSquare ? `$x^{2} + ${b * b} = 0$ 没有实数解。` : `$x^{2} - ${b * b} = 0$ 给出 $${b}$ 和 $${-b}$。`}`,
              ],
            ],
            [
              ["Count the different values", "数不同的值"],
              [
                `The different real solutions are $${list.join(", ")}$, so there are $${n}$.`,
                `不同的实数解是 $${list.join("$、$")}$，共 $${n}$ 个。`,
              ],
            ],
          ],
          [
            "Each listed value makes one factor zero, and any other real $x$ makes every factor nonzero.",
            "列出的每个值都使某个因式为零，而其他实数 $x$ 使每个因式都不为零。",
          ],
          near,
        );
      },
    ),
  ],
  "time-shifting-exponential-models": [
    skill(
      "an-earlier-starting-time",
      ["An earlier starting time", "更早的起始时间"],
      [
        "Moving the starting time back means a new variable with $s = t + k$, which is $k$ larger. So the coefficient must be divided by the base to the power $k$ to keep the same values.\n\n> **Watch out.** An earlier start makes the starting value smaller, so divide by the base to the power $k$; do not multiply.",
        "把起始时间提前，相当于新变量 $s = t + k$，比原来大 $k$。所以系数要除以底数的 $k$ 次幂，才能保持数值不变。\n\n> **注意。** 起始时间提前，起始值就更小，所以要除以底数的 $k$ 次幂，不是乘。",
      ],
      (rng) => {
        const b = rng.int(2, 4);
        const k = rng.int(1, 3);
        const a = rng.int(2, 30) * 5;
        const year = rng.int(2005, 2025);
        const A = a * b ** k;
        const near = (v: number) =>
          [
            `$${v} \\times ${pow(b, k)} = ${v * b ** k}$, not $${A}$.`,
            `$${v} \\times ${pow(b, k)} = ${v * b ** k}$，不是 $${A}$。`,
          ] as const;
        return wholeWhy(
          [
            `A population is modeled by $P(t) = ${a * b ** k}(${b})^t$, where $t$ is years since ${year}. Written with $s$, the years since ${year - k}, the model is $P = C(${b})^s$. What is $C$?`,
            `人口模型是 $P(t) = ${a * b ** k}(${b})^t$，$t$ 是 ${year} 年后的年数。用 ${year - k} 年后的年数 $s$ 表示时，模型是 $P = C(${b})^s$。$C$ 是多少？`,
          ],
          a,
          [
            [a * b ** (2 * k), `This multiplies by $${pow(b, k)}$ instead of dividing.`, `这里乘了 $${pow(b, k)}$，应该除以它。`],
            [A, "This is the old coefficient. The start moved, so it changes.", "这是原来的系数。起始时间变了，系数也要变。"],
            [
              a * b,
              `This divides by $${b}$ too few times. The start moves back $${k}$ years.`,
              `这里除以 $${b}$ 的次数不够。起始时间提前了 $${k}$ 年。`,
            ],
          ],
          [
            [
              ["Relate the two variables", "找出两个变量的关系"],
              [
                `${year - k} is $${k}$ years before ${year}, so $s = t + ${k}$ and:`,
                `${year - k} 年比 ${year} 年早 $${k}$ 年，所以 $s = t + ${k}$，即：`,
              ],
              [`t = s - ${k}`],
            ],
            [
              ["Substitute", "代入"],
              [`Replace $t$ and split off the power $${pow(b, k)}$:`, `替换 $t$，并分出 $${pow(b, k)}$：`],
              [`P = ${A}(${b})^{s - ${k}} = \\frac{${A}}{${b ** k}}(${b})^{s}`],
            ],
            [["Divide", "相除"], ["So the new coefficient is:", "所以新的系数是："], [`C = ${A} \\div ${b ** k} = ${a}`]],
          ],
          [
            `In ${year}, $s = ${k}$ and $${a} \\times ${pow(b, k)} = ${A}$, the value the first model gives at $t = 0$.`,
            `${year} 年时 $s = ${k}$，而 $${a} \\times ${pow(b, k)} = ${A}$，正是原模型在 $t = 0$ 时的值。`,
          ],
          near,
        );
      },
    ),
  ],
  "tracking-a-data-change": [
    skill(
      "the-score-needed-for-a-target-mean",
      ["The score needed for a target mean", "达到目标平均分所需的分数"],
      [
        "A target mean fixes the new total, the target times the new count. The score needed is the difference between that total and the current total, which may be larger than expected.",
        "目标平均数决定了新的总和，即目标乘新的个数。需要的分数是这个总和与当前总和的差，它可能比想象的大。",
      ],
      (rng) => {
        const n = rng.int(3, 9);
        const m = rng.int(60, 85);
        // The next score stays at or below 100.
        const d = rng.int(1, Math.min(3, Math.floor((100 - m) / (n + 1))));
        return integer(
          [
            `The mean of ${n} test scores is ${m}. What score on the next test brings the mean to ${m + d}?`,
            `${n} 次测验的平均分是 ${m}。下一次考多少分能使平均分达到 ${m + d}？`,
          ],
          m + (n + 1) * d,
          [m + d, m + n * d, (n + 1) * (m + d)],
          [`The total must be ${(n + 1) * (m + d)}, and it is now ${n * m}.`, `总和必须是 ${(n + 1) * (m + d)}，现在是 ${n * m}。`],
        );
      },
    ),
  ],
  "transformations-of-linear-functions-in-tabular-form": [
    skill(
      "a-reflection-from-a-table",
      ["A reflection from a table", "由表格求反射"],
      [
        "In $g(x) = f(-x) + k$, the input changes sign before the table is used. So look up the opposite of the given input in the table, and then add $k$ to that output.\n\n> **Watch out.** The minus sign is on the input, not the output. $f(-2)$ is read at $x = -2$; it is not $-f(2)$.",
        "在 $g(x) = f(-x) + k$ 中，输入要先变号再查表。所以在表中查给定输入的相反数，再把 $k$ 加到输出上。\n\n> **注意。** 负号作用在输入上，不在输出上。$f(-2)$ 要在 $x = -2$ 处查，不等于 $-f(2)$。",
      ],
      (rng) => {
        const m = nz(rng, 7);
        const b = rng.int(-9, 9);
        const xs = [-3, -2, -1, 1, 2, 3];
        const a = rng.pick(xs);
        const k = nz(rng, 9);
        const fv = -m * a + b;
        const answer = fv + k;
        const near = (_v: number) =>
          [
            `This is not $f(${-a})${signed(k)} = ${fv}${signed(k)} = ${answer}$. Recheck the table.`,
            `这不是 $f(${-a})${signed(k)} = ${fv}${signed(k)} = ${answer}$ 的结果。请重新查表。`,
          ] as const;
        return wholeWhy(
          [
            `The table shows some values of the linear function $f$, and $g(x) = f(-x)${signed(k)}$. What is $g(${a})$? ${table(
              xs,
              xs.map((x) => m * x + b),
            )}`,
            `表格给出线性函数 $f$ 的一些值，$g(x) = f(-x)${signed(k)}$。求 $g(${a})$。${table(
              xs,
              xs.map((x) => m * x + b),
            )}`,
          ],
          answer,
          [
            [m * a + b + k, `This reads $f(${a})$ instead of $f(${-a})$.`, `这里查的是 $f(${a})$，应该查 $f(${-a})$。`],
            [
              -(m * a + b) + k,
              `This changes the sign of the output $f(${a})$ instead of the input.`,
              `这里改变的是输出 $f(${a})$ 的符号，而不是输入的符号。`,
            ],
            [fv - k, `This changes the sign of $${k}$. The rule adds $${k}$.`, `这里把 $${k}$ 的符号弄反了。规则是加上 $${k}$。`],
          ],
          [
            [
              ["Change the sign of the input", "把输入变号"],
              [`$g(${a})$ uses $f$ at the opposite input:`, `$g(${a})$ 要用 $f$ 在相反输入处的值：`],
              [`g(${a}) = f(${-a})${signed(k)}`],
            ],
            [
              ["Read the table", "查表"],
              [`The table gives $f(${-a}) = ${fv}$.`, `表中 $f(${-a}) = ${fv}$。`],
            ],
            [["Add the shift", "加上平移量"], [`Add $${k}$:`, `加上 $${k}$：`], [`${fv}${signed(k)} = ${answer}`]],
          ],
          [
            `The table fits $f(x) = ${term(m)}${signed(b)}$, and $f(${-a}) = ${m} \\times ${paren(-a)}${signed(b)} = ${fv}$.`,
            `表格符合 $f(x) = ${term(m)}${signed(b)}$，而 $f(${-a}) = ${m} \\times ${paren(-a)}${signed(b)} = ${fv}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "transforming-circles": [
    skill(
      "reflecting-a-circle",
      ["Reflecting a circle", "反射圆"],
      [
        "A reflection moves the center but keeps the radius. Over the $x$-axis the $y$-coordinate of the center changes sign, and over the $y$-axis the $x$-coordinate changes sign.\n\n> **Watch out.** Read the center with the opposite signs of the numbers in the brackets. Reflecting over the $x$-axis changes the $y$-coordinate, not the $x$-coordinate, and only one coordinate changes.",
        "反射移动圆心而保持半径不变。关于 $x$ 轴反射时，圆心的 $y$ 坐标变号；关于 $y$ 轴反射时，$x$ 坐标变号。\n\n> **注意。** 圆心坐标与括号内数的符号相反。关于 $x$ 轴反射改变的是 $y$ 坐标，不是 $x$ 坐标，而且只有一个坐标变号。",
      ],
      (rng) => {
        const a = nz(rng, 9);
        const b = nz(rng, 9);
        const r = rng.int(2, 30);
        const overX = rng.bool();
        const f = (v: number, n: string) => (v < 0 ? `(${n} + ${-v})` : `(${n} - ${v})`);
        const mirror = overX ? `(${-a}, ${b})` : `(${a}, ${-b})`;
        return reasoned(
          chooseFilled(
            rng,
            overX
              ? [
                  `The circle ${`$${f(a, "x")}^2 + ${f(b, "y")}^2 = ${r}$`} is reflected over the $x$-axis. What is the center of the new circle?`,
                  `圆 ${`$${f(a, "x")}^2 + ${f(b, "y")}^2 = ${r}$`} 关于 $x$ 轴反射。新圆的圆心是什么？`,
                ]
              : [
                  `The circle ${`$${f(a, "x")}^2 + ${f(b, "y")}^2 = ${r}$`} is reflected over the $y$-axis. What is the center of the new circle?`,
                  `圆 ${`$${f(a, "x")}^2 + ${f(b, "y")}^2 = ${r}$`} 关于 $y$ 轴反射。新圆的圆心是什么？`,
                ],
            overX ? `(${a}, ${-b})` : `(${-a}, ${b})`,
            [mirror, `(${a}, ${b})`, `(${-a}, ${-b})`],
            walked(
              [
                [
                  ["Read the center", "读出圆心"],
                  ["The center has the opposite signs of the numbers in the brackets:", "圆心坐标与括号内数的符号相反："],
                  [`(${a}, ${b})`],
                ],
                [
                  ["Reflect it", "反射圆心"],
                  [
                    overX ? "Over the $x$-axis, the $y$-coordinate changes sign:" : "Over the $y$-axis, the $x$-coordinate changes sign:",
                    overX ? "关于 $x$ 轴反射，$y$ 坐标变号：" : "关于 $y$ 轴反射，$x$ 坐标变号：",
                  ],
                  [overX ? `(${a}, ${b}) \\to (${a}, ${-b})` : `(${a}, ${b}) \\to (${-a}, ${b})`],
                ],
              ],
              [
                `The two centers are the same distance from the ${overX ? "$x$" : "$y$"}-axis on opposite sides, and the radius stays $\\sqrt{${r}}$.`,
                `两个圆心在${overX ? " $x$ " : " $y$ "}轴两侧，到它的距离相等，半径仍是 $\\sqrt{${r}}$。`,
              ],
            ),
          ),
          [
            [
              `$${mirror}$`,
              overX
                ? "This reflects over the $y$-axis; over the $x$-axis the $y$-coordinate changes sign."
                : "This reflects over the $x$-axis; over the $y$-axis the $x$-coordinate changes sign.",
              overX ? "这是关于 $y$ 轴反射；关于 $x$ 轴反射时 $y$ 坐标变号。" : "这是关于 $x$ 轴反射；关于 $y$ 轴反射时 $x$ 坐标变号。",
            ],
            [`$(${a}, ${b})$`, "This is the original center; a reflection moves it.", "这是原来的圆心；反射会移动圆心。"],
            [
              `$(${-a}, ${-b})$`,
              "This changes both signs, which reflects through the origin; only one coordinate changes.",
              "这里两个坐标都变了号，那是关于原点对称；只有一个坐标变号。",
            ],
          ],
        );
      },
    ),
  ],
  "transforming-polynomial-functions": [
    skill(
      "the-y-intercept-after-a-transformation",
      ["The y-intercept after a transformation", "变换后的 y 轴截距"],
      [
        "The $y$-intercept of $g$ is $g(0)$. With $g(x) = f(x - h) + k$, that means evaluating $f$ at $-h$ and then adding $k$, with no need to expand.\n\n> **Watch out.** $g(0) = f(0 - h) + k$, so evaluate $f$ at $-h$, not at $h$ and not at $0$.",
        "$g$ 的 $y$ 轴截距是 $g(0)$。对于 $g(x) = f(x - h) + k$，就是求 $f$ 在 $-h$ 处的值再加 $k$，不必展开。\n\n> **注意。** $g(0) = f(0 - h) + k$，所以要求 $f$ 在 $-h$ 处的值，不是在 $h$ 处，也不是在 $0$ 处。",
      ],
      (rng) => {
        const a = nz(rng, 6);
        const b = nz(rng, 6);
        const h = nz(rng, 5);
        const k = nz(rng, 9);
        const fv = (-h - a) * (-h - b);
        const value = fv + k;
        const near = (_v: number) =>
          [
            `This is not $f(${-h})${signed(k)} = ${fv}${signed(k)} = ${value}$. Recheck the product.`,
            `这不是 $f(${-h})${signed(k)} = ${fv}${signed(k)} = ${value}$ 的结果。请重新检查乘积。`,
          ] as const;
        return wholeWhy(
          [
            `Let $f(x) = ${factorOf(a)}${factorOf(b)}$ and $g(x) = f(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})${signed(k)}$. What is the $y$-intercept of the graph of $g$?`,
            `设 $f(x) = ${factorOf(a)}${factorOf(b)}$，$g(x) = f(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})${signed(k)}$。$g$ 的图象的 $y$ 轴截距是多少？`,
          ],
          value,
          [
            [
              a * b + k,
              `This uses $f(0)$. The shift changes the input: $g(0) = f(${-h})${signed(k)}$.`,
              `这里用了 $f(0)$。平移改变了输入：$g(0) = f(${-h})${signed(k)}$。`,
            ],
            [
              (h - a) * (h - b) + k,
              `This evaluates $f$ at $${h}$ instead of $${-h}$.`,
              `这里求的是 $f$ 在 $${h}$ 处的值，应该在 $${-h}$ 处。`,
            ],
            [fv, `This forgets to add $${k}$.`, `这里忘了加上 $${k}$。`],
          ],
          [
            [
              ["Set x to 0", "令输入为零"],
              ["The $y$-intercept is $g(0)$:", "$y$ 轴截距是 $g(0)$："],
              [`g(0) = f(0${signed(-h)})${signed(k)} = f(${-h})${signed(k)}`],
            ],
            [
              ["Evaluate f", "求函数值"],
              [`Substitute $x = ${-h}$ into each factor:`, `把 $x = ${-h}$ 代入每个因式：`],
              [`f(${-h}) = ${paren(-h - a)} \\times ${paren(-h - b)} = ${fv}`],
            ],
            [["Add the shift", "加上平移量"], [`Add $${k}$:`, `加上 $${k}$：`], [`${fv}${signed(k)} = ${value}`]],
          ],
          [
            `The point $(${-h}, ${fv})$ on the graph of $f$ moves $${h}$ across to $x = 0$ and $${k}$ up, to $(0, ${value})$.`,
            `$f$ 图象上的点 $(${-h}, ${fv})$ 水平移动 $${h}$ 到 $x = 0$，再竖直移动 $${k}$，到达 $(0, ${value})$。`,
          ],
          near,
        );
      },
    ),
  ],
  "using-a-circle-with-a-second-condition": [
    skill(
      "a-tangent-from-an-outside-point",
      ["A tangent from an outside point", "由圆外一点作切线"],
      [
        "A tangent meets the radius at a right angle at the point of contact. So the radius, the tangent and the distance to the center form a right triangle, with that distance as the hypotenuse.",
        "切线在切点处与半径垂直。所以半径、切线和到圆心的距离构成直角三角形，到圆心的距离是斜边。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick(triples);
        const k = rng.int(1, 7);
        return integer(
          [
            `A circle has area $${(a * k) ** 2}\\pi$. A point is ${c * k} units from its center. How long is a tangent segment from the point to the circle?`,
            `圆的面积是 $${(a * k) ** 2}\\pi$。一点到圆心的距离是 ${c * k}。从该点到圆的切线段有多长？`,
          ],
          b * k,
          [(c - a) * k, (c + a) * k, a * k],
          [
            `The radius is ${a * k}, and $${c * k}^{2} - ${a * k}^{2} = ${b * k}^{2}$.`,
            `半径是 ${a * k}，$${c * k}^{2} - ${a * k}^{2} = ${b * k}^{2}$。`,
          ],
        );
      },
    ),
  ],
  "using-converted-units-of-area": [
    skill(
      "whole-boxes-to-cover-a-floor",
      ["Whole boxes to cover a floor", "铺满地板所需的整箱数"],
      [
        "Convert the floor area to the unit on the box, and divide by the coverage of one box. Boxes come whole, so a remainder means rounding up, not down, to cover the whole floor.",
        "把地板面积化成箱子上的单位，再除以一箱的覆盖面积。箱子只能整箱买，所以有余数时要向上取整，才能铺满地板。",
      ],
      (rng) => {
        const l = 3 * rng.int(3, 12);
        const w = 3 * rng.int(2, 9);
        const c = rng.int(2, 7);
        const yards = (l * w) / 9;
        const boxes = Math.ceil(yards / c);
        return integer(
          [
            `A floor measures ${l} feet by ${w} feet. Each box of tile covers ${c} square yards. How many whole boxes are needed to cover the floor?`,
            `地板长 ${l} 英尺，宽 ${w} 英尺。每箱地砖可铺 ${c} 平方码。铺满地板需要多少整箱？`,
          ],
          boxes,
          [Math.ceil((l * w) / c), boxes + 1, Math.floor(yards / c) === boxes ? boxes - 1 : Math.floor(yards / c)],
          [
            `The floor is ${yards} square yards, and dividing by ${c} and rounding up gives ${boxes}.`,
            `地板是 ${yards} 平方码，除以 ${c} 再向上取整得 ${boxes}。`,
          ],
        );
      },
    ),
  ],
  "using-scientific-notation-with-exponential-values": [
    skill(
      "the-exponent-of-a-quotient",
      ["The exponent of a quotient", "商的指数"],
      [
        "Dividing the numbers in front may give a value below 1. Then the result must be adjusted to scientific notation, which lowers the power of 10 by one.",
        "前面的数相除可能得到小于 1 的值。这时要把结果调整成科学记数法，10 的指数就要减一。",
      ],
      (rng) => {
        const a = rng.pick([2, 3, 4, 5, 6, 8, 9]);
        const b = rng.pick([2, 3, 4, 5, 6, 8, 9].filter((v) => v !== a));
        const m = rng.int(6, 15);
        const n = rng.int(1, 5);
        const answer = a >= b ? m - n : m - n - 1;
        return integer(
          [
            `The value of $\\frac{${a} \\times 10^{${m}}}{${b} \\times 10^{${n}}}$ is written in scientific notation as $d \\times 10^{e}$. What is $e$?`,
            `$\\frac{${a} \\times 10^{${m}}}{${b} \\times 10^{${n}}}$ 写成科学记数法 $d \\times 10^{e}$。$e$ 是多少？`,
          ],
          answer,
          [a >= b ? m - n - 1 : m - n, m + n, answer + 2],
          [
            a >= b
              ? `The quotient of the front numbers is at least 1, so the exponent is ${m - n}.`
              : `The quotient of the front numbers is below 1, so the exponent drops from ${m - n} to ${m - n - 1}.`,
            a >= b ? `前面的数相除不小于 1，所以指数是 ${m - n}。` : `前面的数相除小于 1，所以指数由 ${m - n} 降到 ${m - n - 1}。`,
          ],
        );
      },
    ),
  ],
  "volumes-from-orthographic-views": [
    skill(
      "the-area-of-the-front-view",
      ["The area of the front view", "主视图的面积"],
      [
        "A front view shows only the tallest stack in each column, because shorter stacks hide behind it. So add the greatest height of each column to find how many squares the view shows.",
        "主视图只显示每列最高的一摞，因为矮的被挡在后面。所以把每列的最大高度相加，就得到视图中的方格数。",
      ],
      (rng) => {
        const rows = [0, 1].map(() => [0, 1, 2].map(() => rng.int(1, 6)));
        const r0 = rows[0] as number[];
        const r1 = rows[1] as number[];
        const front = [0, 1, 2].reduce((s, i) => s + Math.max(r0[i] as number, r1[i] as number), 0);
        const all = [...r0, ...r1].reduce((s, v) => s + v, 0);
        return integer(
          [
            `A top view of a stack of cubes has rows of heights $${r0.join(", ")}$ (back) and $${r1.join(", ")}$ (front), in three columns. How many squares appear in the view from the front?`,
            `一堆立方体的俯视图有两行高度：$${r0.join(", ")}$（后）和 $${r1.join(", ")}$（前），共三列。从正面看到多少个方格？`,
          ],
          front,
          [all, front + 1, r1.reduce((s, v) => s + v, 0) === front ? front - 1 : r1.reduce((s, v) => s + v, 0)],
          [`The tallest stacks in the three columns add up to ${front}.`, `三列中最高的几摞加起来是 ${front}。`],
        );
      },
    ),
  ],
  "working-with-descriptions-of-similar-shapes": [
    skill(
      "a-side-from-an-area-ratio",
      ["A side from an area ratio", "由面积比求边长"],
      [
        "Areas of similar shapes are in the square of the ratio of their sides. So take the square root of the area ratio first, and then use it to scale a known side.\n\n> **Watch out.** The area numbers are not side parts: take their square roots before scaling. Adding the difference of the area numbers to a side mixes an area with a length.",
        "相似图形的面积比是边长比的平方。所以先把面积比开平方，再用它缩放已知的边。\n\n> **注意。** 面积比中的数不是边长的份数：缩放前要先开平方。把面积数之差加到边长上，是把面积和长度混在一起了。",
      ],
      (rng) => {
        const p = rng.int(1, 7);
        const q = p + rng.int(1, 5);
        const u = rng.int(1, 9);
        return wholeWhy(
          [
            `The areas of two similar pentagons are in the ratio $${p * p} : ${q * q}$. A side of the smaller is ${p * u}. What is the matching side of the larger?`,
            `两个相似五边形的面积比是 $${p * p} : ${q * q}$。较小图形的一边是 ${p * u}。较大图形的对应边是多少？`,
          ],
          q * u,
          [
            [
              q * q * u,
              `This takes $${q * q}$ parts, using the area ratio as the side ratio; the side ratio is its square root.`,
              `这里取了 $${q * q}$ 份，把面积比当作了边长比；边长比是它的平方根。`,
            ],
            [
              p * u + q * q - p * p,
              `This adds the difference of the area numbers, $${q * q - p * p}$, to the side; scale the side by the side ratio.`,
              `这里把面积数之差 $${q * q - p * p}$ 加到了边长上；应按边长比缩放边长。`,
            ],
            [p * q * u, `This multiplies the side by $${q}$ without dividing by $${p}$.`, `这里把边长乘以 $${q}$，却没有除以 $${p}$。`],
          ],
          [
            [
              ["Find the side ratio", "求边长比"],
              ["Take the square root of each part of the area ratio:", "把面积比的每一项开平方："],
              [`\\sqrt{${p * p}} : \\sqrt{${q * q}} = ${p} : ${q}`],
            ],
            [
              ["Find one part", "求一份"],
              [`The smaller side $${p * u}$ is $${p}$ parts:`, `较小的边 $${p * u}$ 是 $${p}$ 份：`],
              [`${p * u} \\div ${p} = ${u}`],
            ],
            [["Scale up", "放大"], [`The larger side is $${q}$ parts:`, `较大的边是 $${q}$ 份：`], [`${q} \\times ${u} = ${q * u}`]],
          ],
          [
            `$\\left(\\frac{${q * u}}{${p * u}}\\right)^{2} = \\frac{${q * q}}{${p * p}}$, the area ratio.`,
            `$\\left(\\frac{${q * u}}{${p * u}}\\right)^{2} = \\frac{${q * q}}{${p * p}}$，正是面积比。`,
          ],
          (w) => [`$${w} : ${p * u}$ is not $${q} : ${p}$.`, `$${w} : ${p * u}$ 不等于 $${q} : ${p}$。`],
        );
      },
    ),
  ],
  "working-with-descriptions-of-similar-solids": [
    skill(
      "a-length-from-a-volume-ratio",
      ["A length from a volume ratio", "由体积比求长度"],
      [
        "Volumes of similar solids are in the cube of the ratio of their lengths. So take the cube root of the volume ratio, and then use it to scale a known length.\n\n> **Watch out.** Volumes need the cube root, not the square root, and the volume numbers themselves are not length parts.",
        "相似立体的体积比是长度比的立方。所以把体积比开立方，再用它缩放已知的长度。\n\n> **注意。** 体积比要开立方，不是开平方；体积比中的数本身也不是长度的份数。",
      ],
      (rng) => {
        const p = rng.int(1, 5);
        const q = p + rng.int(1, 4);
        const u = rng.int(1, 9);
        return wholeWhy(
          [
            `The volumes of two similar solids are in the ratio $${p ** 3} : ${q ** 3}$. An edge of the smaller is ${p * u}. What is the matching edge of the larger?`,
            `两个相似立体的体积比是 $${p ** 3} : ${q ** 3}$。较小立体的一条棱是 ${p * u}。较大立体的对应棱是多少？`,
          ],
          q * u,
          [
            [
              q * q * u,
              `This takes $${q * q}$ parts, as if the ratio were of areas; the length ratio is the cube root of the volume ratio.`,
              `这里取了 $${q * q}$ 份，好像这是面积比；长度比是体积比的立方根。`,
            ],
            [
              q ** 3 * u,
              `This takes $${q ** 3}$ parts, using the volume ratio as the length ratio; take the cube root first.`,
              `这里取了 $${q ** 3}$ 份，把体积比当作了长度比；要先开立方。`,
            ],
            [p * q * u, `This multiplies the edge by $${q}$ without dividing by $${p}$.`, `这里把棱长乘以 $${q}$，却没有除以 $${p}$。`],
          ],
          [
            [
              ["Find the length ratio", "求长度比"],
              ["Take the cube root of each part of the volume ratio:", "把体积比的每一项开立方："],
              [`\\sqrt[3]{${p ** 3}} : \\sqrt[3]{${q ** 3}} = ${p} : ${q}`],
            ],
            [
              ["Find one part", "求一份"],
              [`The smaller edge $${p * u}$ is $${p}$ parts:`, `较小的棱 $${p * u}$ 是 $${p}$ 份：`],
              [`${p * u} \\div ${p} = ${u}`],
            ],
            [["Scale up", "放大"], [`The larger edge is $${q}$ parts:`, `较大的棱是 $${q}$ 份：`], [`${q} \\times ${u} = ${q * u}`]],
          ],
          [
            `$\\left(\\frac{${q * u}}{${p * u}}\\right)^{3} = \\frac{${q ** 3}}{${p ** 3}}$, the volume ratio.`,
            `$\\left(\\frac{${q * u}}{${p * u}}\\right)^{3} = \\frac{${q ** 3}}{${p ** 3}}$，正是体积比。`,
          ],
          (w) => [`$${w} : ${p * u}$ is not $${q} : ${p}$.`, `$${w} : ${p * u}$ 不等于 $${q} : ${p}$。`],
        );
      },
    ),
  ],
  "writing-angles-as-inverse-tangents": [
    skill(
      "the-other-acute-angle",
      ["The other acute angle", "另一个锐角"],
      [
        "From the other acute angle, the opposite and adjacent legs trade places. So its tangent is the reciprocal, and the two inverse tangents add up to 90 degrees.",
        "从另一个锐角看，对边和邻边互换。所以它的正切是倒数，两个反正切之和是 90 度。",
      ],
      (rng) => {
        const [a, b] = rng.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], 2) as [number, number];
        return chooseFilled(
          rng,
          [
            `In right triangle $ABC$, the right angle is at $C$, $BC = ${a}$ and $AC = ${b}$. Which expression equals the measure of $\\angle B$?`,
            `在直角三角形 $ABC$ 中，直角在 $C$，$BC = ${a}$，$AC = ${b}$。哪个式子等于 $\\angle B$ 的度数？`,
          ],
          `\\tan^{-1}\\left(\\frac{${b}}{${a}}\\right)`,
          [
            `\\tan^{-1}\\left(\\frac{${a}}{${b}}\\right)`,
            `\\tan\\left(\\frac{${b}}{${a}}\\right)`,
            `\\sin^{-1}\\left(\\frac{${b}}{${a}}\\right)`,
          ],
          [
            `The side opposite $B$ is $AC = ${b}$, and the side next to it is $BC = ${a}$.`,
            `$B$ 的对边是 $AC = ${b}$，邻边是 $BC = ${a}$。`,
          ],
        );
      },
    ),
  ],
  "writing-combined-earnings-expressions": [
    skill(
      "items-from-a-known-total",
      ["Items from a known total", "由总收入求件数"],
      [
        "An earnings expression can be solved when the total is known. Subtract the hourly wages from the total, and divide what remains by the payment for each item.",
        "总收入已知时，可以解收入表达式。从总收入中减去小时工资，再把剩下的除以每件的报酬。",
      ],
      (rng) => {
        const w = rng.int(9, 30);
        const h = rng.int(4, 40);
        const p = rng.int(2, 12);
        const n = rng.int(2, 30);
        return integer(
          [
            `A worker earns ${w} dollars per hour plus ${p} dollars for each repair. In ${h} hours the worker earned ${w * h + p * n} dollars. How many repairs were done?`,
            `工人每小时挣 ${w} 美元，每次维修另加 ${p} 美元。${h} 小时共挣 ${w * h + p * n} 美元。做了多少次维修？`,
          ],
          n,
          [Math.floor((w * h + p * n) / p), p * n, n + h],
          [
            `The wages are ${w * h} dollars, which leaves ${p * n} for repairs at ${p} each.`,
            `工资是 ${w * h} 美元，剩下 ${p * n} 美元是维修报酬，每次 ${p} 美元。`,
          ],
        );
      },
    ),
  ],
};

/** deeperSchoolFundamentalsThirdPoints holds these third knowledge points, by topic in the school shard. */
export const deeperSchoolFundamentalsThirdPoints: Readonly<Record<string, readonly KnowledgePointDef[]>> = {
  "scale-drawings-and-scale-factor": [
    skill(
      "the-scale-from-two-lengths",
      ["The scale from two lengths", "由两个长度求比例尺"],
      [
        "A scale tells how much real length one unit on the drawing stands for. So divide the real length by the drawn length to find it, keeping the units of each.\n\n> **Watch out.** The answer is the real length for one drawing unit, not the whole real length or the drawn length. Divide the real length by the number of drawing units.",
        "比例尺表示图上一个单位代表多少实际长度。所以用实际长度除以图上长度，同时保留各自的单位。\n\n> **注意。** 所求的是图上一个单位代表的实际长度，不是整个实际长度，也不是图上长度。要用实际长度除以图上的单位数。",
      ],
      (rng) => {
        const d = rng.int(2, 15);
        const u = rng.int(2, 25);
        return wholeWhy(
          [
            `A wall ${d * u} m long is drawn ${d} cm long on a plan. How many meters does 1 cm stand for?`,
            `长 ${d * u} 米的墙在图上画成 ${d} 厘米。1 厘米代表多少米？`,
          ],
          u,
          [
            [
              d * u,
              `This is the whole wall, which takes $${d}$ cm; one centimeter stands for a share of it.`,
              `这是整面墙，它占 $${d}$ 厘米；1 厘米只代表其中一份。`,
            ],
            [d, "This is the drawn length in centimeters, not a real length.", "这是图上的厘米数，不是实际长度。"],
            [u + d, "This adds the drawn length; divide the real length by it instead.", "这里加上了图上长度；应该用实际长度除以它。"],
          ],
          [
            [
              ["Match the lengths", "对应长度"],
              [`$${d}$ cm on the plan stands for $${d * u}$ m.`, `图上 $${d}$ 厘米代表 $${d * u}$ 米。`],
            ],
            [
              ["Divide", "相除"],
              ["Share the real length among the centimeters:", "把实际长度平均分给每厘米："],
              [`${d * u} \\div ${d} = ${u}`],
            ],
          ],
          [`$${d} \\times ${u} = ${d * u}$ m, the length of the wall.`, `$${d} \\times ${u} = ${d * u}$ 米，正是墙的长度。`],
          (w) => [`$${d}$ cm would stand for $${d * w}$ m, not $${d * u}$ m.`, `$${d}$ 厘米会代表 $${d * w}$ 米，而不是 $${d * u}$ 米。`],
        );
      },
    ),
  ],
  "two-way-frequency-tables": [
    skill(
      "a-fraction-within-a-category",
      ["A fraction within a category", "某一类中的比例"],
      [
        "A two-way table supports questions about one group alone. The whole is then the total of that group, not the total of the survey, so divide by the group's total.",
        "双向表可以回答关于某一组的问题。这时整体是这一组的合计，而不是调查的总数，所以要除以这一组的合计。",
      ],
      (rng) => {
        const a = rng.int(5, 40);
        const b = rng.int(5, 40);
        const c = rng.int(5, 40);
        const d = rng.int(5, 40);
        return fraction(
          [
            `In a survey, ${a} students play a sport and an instrument, ${b} play a sport but no instrument, ${c} play an instrument but no sport, and ${d} play neither. What fraction of the students who play a sport also play an instrument?`,
            `调查中，${a} 名学生既运动又演奏乐器，${b} 名运动但不演奏，${c} 名演奏但不运动，${d} 名两者都不做。运动的学生中，也演奏乐器的占几分之几？`,
          ],
          Q.of(a, a + b),
          [Q.of(a, a + c), Q.of(a, a + b + c + d), Q.of(b, a + b)],
          [
            `There are ${a + b} students who play a sport, and ${a} of them also play an instrument.`,
            `运动的学生有 ${a + b} 名，其中 ${a} 名也演奏乐器。`,
          ],
        );
      },
    ),
  ],
};

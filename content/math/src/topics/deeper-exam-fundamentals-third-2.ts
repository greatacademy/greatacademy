// A third knowledge point for the second half of the exam fundamentals topics that still had two.

import type { KnowledgePointDef } from "@ga/content";
import { Q } from "@ga/subject-math";

import { type Reason, reasoned } from "../wrong-reasons.ts";
import { chooseFilled, integerWhy, pow, rationalWhy, signed, skill, term, walked, wholeWhy } from "./third-kit.ts";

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

/**
 * choiceReasons gives a reason for each wrong option chooseFilled will show: the named reason when an option is one of the
 * given wrong answers, and the reason `near` gives for a near miss it fills in.
 */
const choiceReasons = (
  correct: string,
  wrong: readonly string[],
  named: readonly (readonly [string, string, string])[],
  near: (option: string) => readonly [string, string],
): Reason[] => {
  const shown: string[] = [];
  for (const o of wrong) if (o !== correct && !shown.includes(o)) shown.push(o);
  for (let step = 1; shown.length < 3 && step < 30; step++) {
    const o = correct.replace(/-?\d+/, (n) => String(Number(n) + step));
    if (o !== correct && !shown.includes(o)) shown.push(o);
  }
  return shown.map((o) => {
    const [, en, zh] = named.find(([w]) => w === o) ?? [o, ...near(o)];
    return [`$${o}$`, en, zh];
  });
};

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
        "Any one share reveals the size of a single part, by dividing it by its number in the ratio. The total is then that part size times the sum of the numbers in the ratio.\n\nFor the ratio $2 : 5 : 3$ with a second share of $40$: one part is $40 \\div 5 = 8$, and there are $2 + 5 + 3 = 10$ parts, so the total is $8 \\times 10 = 80$.\n\n> **Watch out.** The total counts every share, the known one included: $8 \\times (2 + 3)$ leaves out the middle share. And the shares are not equal, so the total is not three times the known share.",
        "任一份除以它在比中的数，就得到一份的大小。总量就是这一份的大小乘比中各数之和。\n\n比为 $2 : 5 : 3$，第二份是 $40$：一份是 $40 \\div 5 = 8$，共 $2 + 5 + 3 = 10$ 份，所以总量是 $8 \\times 10 = 80$。\n\n> **注意。** 总量包括每一份，已知的那份也算在内：$8 \\times (2 + 3)$ 漏掉了中间一份。各份不相等，所以总量不是已知那份的三倍。",
      ],
      (rng) => {
        const [a, b, c] = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3) as [number, number, number];
        const u = rng.int(3, 30);
        const total = (a + b + c) * u;
        return wholeWhy(
          [
            `A prize is split in the ratio $${a} : ${b} : ${c}$. The second share is ${b * u} dollars. How many dollars is the whole prize?`,
            `奖金按 $${a} : ${b} : ${c}$ 分配。第二份是 ${b * u} 美元。全部奖金是多少美元？`,
          ],
          total,
          [
            [
              (a + c) * u,
              `This adds only the first and third shares; the whole prize includes the second share of $${b * u}$ too.`,
              `这里只加了第一份和第三份；全部奖金还包括第二份 $${b * u}$。`,
            ],
            [
              3 * b * u,
              `This treats the three shares as equal; they are in the ratio $${a} : ${b} : ${c}$, not $1 : 1 : 1$.`,
              `这里把三份看成相等；它们的比是 $${a} : ${b} : ${c}$，不是 $1 : 1 : 1$。`,
            ],
            [
              b * u + a + c,
              `This adds the ratio numbers $${a}$ and $${c}$ to the share as if they were dollars; they count parts of $${u}$ dollars each.`,
              `这里把比中的 $${a}$ 和 $${c}$ 当成美元加到这份上；它们表示的是每份 $${u}$ 美元的份数。`,
            ],
          ],
          [
            [
              ["One part", "一份的大小"],
              [`The second share is $${b}$ parts, so one part is:`, `第二份占 $${b}$ 份，所以一份是：`],
              [`${b * u} \\div ${b} = ${u}`],
            ],
            [
              ["The whole prize", "全部奖金"],
              [`There are $${a} + ${b} + ${c} = ${a + b + c}$ parts in all:`, `一共有 $${a} + ${b} + ${c} = ${a + b + c}$ 份：`],
              [`${u} \\times ${a + b + c} = ${total}`],
            ],
          ],
          [
            `The shares are $${a * u}$, $${b * u}$ and $${c * u}$ dollars, in the ratio $${a} : ${b} : ${c}$, and $${a * u} + ${b * u} + ${c * u} = ${total}$.`,
            `三份分别是 $${a * u}$、$${b * u}$ 和 $${c * u}$ 美元，比为 $${a} : ${b} : ${c}$，而 $${a * u} + ${b * u} + ${c * u} = ${total}$。`,
          ],
          (v) => [
            `$${v}$ dollars is not $${a + b + c}$ parts of $${u}$ dollars; that is $${total}$.`,
            `$${v}$ 美元不是 $${a + b + c}$ 份、每份 $${u}$ 美元；那是 $${total}$。`,
          ],
        );
      },
    ),
  ],
  "properties-of-real-number-operations": [
    skill(
      "additive-and-multiplicative-inverses",
      ["Additive and multiplicative inverses", "相反数与倒数"],
      [
        "The additive inverse of a number sums with it to 0, so it changes the sign. The multiplicative inverse multiplies with it to 1, so it flips the fraction and keeps the sign.\n\nFor $-\\frac{3}{4}$: the additive inverse is $\\frac{3}{4}$, since $-\\frac{3}{4} + \\frac{3}{4} = 0$, and the multiplicative inverse is $-\\frac{4}{3}$, since $-\\frac{3}{4} \\times \\left(-\\frac{4}{3}\\right) = 1$.\n\n> **Watch out.** The two inverses are easy to swap. The additive inverse keeps the fraction and changes the sign; the multiplicative inverse keeps the sign and flips the fraction. Doing both gives a number whose product with the original is $-1$.",
        "一个数的相反数与它的和是 0，所以符号改变。倒数与它的积是 1，所以分数颠倒，符号不变。\n\n对 $-\\frac{3}{4}$：相反数是 $\\frac{3}{4}$，因为 $-\\frac{3}{4} + \\frac{3}{4} = 0$；倒数是 $-\\frac{4}{3}$，因为 $-\\frac{3}{4} \\times \\left(-\\frac{4}{3}\\right) = 1$。\n\n> **注意。** 两种逆元容易弄混。相反数分数不变、符号改变；倒数符号不变、分数颠倒。两样都做，得到的数与原数之积是 $-1$。",
      ],
      (rng) => {
        const q = rng.int(2, 15);
        const p = rng.int(1, 15) * (rng.bool() ? 1 : -1);
        const v = Q.of(p, q);
        const add = rng.bool();
        const inverse = Q.of(q, p);
        const negative = Q.of(-p, q);
        const par = (x: Q) => (x.sign() < 0 ? `\\left(${x.toLatex()}\\right)` : x.toLatex());
        const itself: [Q, string, string] = add
          ? [
              v,
              "This is the number itself; adding it to itself doubles it instead of giving $0$.",
              "这是原数本身；它与自己相加是两倍，不是 $0$。",
            ]
          : [
              v,
              "This is the number itself; its product with itself is its square, not $1$.",
              "这是原数本身；它与自己相乘是平方，不是 $1$。",
            ];
        return rationalWhy(
          add
            ? [`What is the additive inverse of $${v.toLatex()}$?`, `$${v.toLatex()}$ 的相反数是多少？`]
            : [`What is the multiplicative inverse of $${v.toLatex()}$?`, `$${v.toLatex()}$ 的倒数是多少？`],
          add ? negative : inverse,
          add
            ? [
                itself,
                [
                  inverse,
                  "This is the multiplicative inverse: it multiplies with the number to $1$, but does not add to $0$.",
                  "这是倒数：它与原数相乘得 $1$，相加却不得 $0$。",
                ],
                [
                  Q.of(-q, p),
                  "This flips the fraction as well as changing the sign; the additive inverse only changes the sign.",
                  "这里既改变了符号又颠倒了分数；相反数只改变符号。",
                ],
              ]
            : [
                itself,
                [
                  negative,
                  "This is the additive inverse: it adds to the number to give $0$, but does not multiply to $1$.",
                  "这是相反数：它与原数相加得 $0$，相乘却不得 $1$。",
                ],
                [
                  Q.of(-q, p),
                  "This flips the fraction but also changes the sign, so its product with the number is $-1$, not $1$.",
                  "这里颠倒了分数，却也改变了符号，所以它与原数之积是 $-1$，不是 $1$。",
                ],
              ],
          add
            ? [
                [
                  ["Change the sign", "改变符号"],
                  ["The additive inverse has the same size and the opposite sign:", "相反数绝对值相同、符号相反："],
                  [`-${par(v)} = ${negative.toLatex()}`],
                ],
              ]
            : [
                [
                  ["Flip the fraction", "颠倒分数"],
                  ["The multiplicative inverse turns the fraction upside down and keeps the sign:", "倒数把分数颠倒，符号不变："],
                  [`\\frac{1}{${par(v)}} = ${inverse.toLatex()}`],
                ],
              ],
          add
            ? [`$${v.toLatex()} + ${par(negative)} = 0$.`, `$${v.toLatex()} + ${par(negative)} = 0$。`]
            : [`$${v.toLatex()} \\times ${par(inverse)} = 1$.`, `$${v.toLatex()} \\times ${par(inverse)} = 1$。`],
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
        "Each restriction must hold at once. The expression under the root must be at least zero, and the denominator must not be zero, so remove that one value from the allowed integers.\n\nFor $\\frac{\\sqrt{x - 2}}{x - 5}$ with $x \\le 9$: the root needs $x \\ge 2$, which leaves the $8$ integers from $2$ to $9$, and the denominator rules out $x = 5$, so $7$ integers work.\n\n> **Watch out.** The root may be zero, so $x = 2$ counts; only the zero of the denominator is left out. Counting from $2$ to $9$ gives $9 - 2 + 1 = 8$ integers, not $9 - 2 = 7$, before $5$ is removed.",
        "每个限制都要同时满足。根号下的式子不小于零，分母不等于零，所以要从允许的整数中去掉那一个值。\n\n对 $\\frac{\\sqrt{x - 2}}{x - 5}$，$x \\le 9$：根式要求 $x \\ge 2$，剩下从 $2$ 到 $9$ 的 $8$ 个整数；分母排除 $x = 5$，所以有 $7$ 个整数满足。\n\n> **注意。** 根式可以等于零，所以 $x = 2$ 算在内；只去掉使分母为零的值。从 $2$ 到 $9$ 共 $9 - 2 + 1 = 8$ 个整数，不是 $9 - 2 = 7$ 个，然后再去掉 $5$。",
      ],
      (rng) => {
        const a = rng.int(-8, 8);
        const b = a + rng.int(1, 6);
        const c = b + rng.int(1, 12);
        const inner = a < 0 ? `x + ${-a}` : a === 0 ? "x" : `x - ${a}`;
        const below = b < 0 ? `x + ${-b}` : b === 0 ? "x" : `x - ${b}`;
        return wholeWhy(
          [
            `How many integers $x$ with $x \\le ${c}$ make $\\frac{\\sqrt{${inner}}}{${below}}$ a real number?`,
            `满足 $x \\le ${c}$ 的整数 $x$ 中，有多少个使 $\\frac{\\sqrt{${inner}}}{${below}}$ 是实数？`,
          ],
          c - a,
          [
            [
              c - a + 1,
              `This counts every integer from $${a}$ to $${c}$, but $x = ${b}$ makes the denominator zero and must be left out.`,
              `这里数了从 $${a}$ 到 $${c}$ 的所有整数，但 $x = ${b}$ 使分母为零，要去掉。`,
            ],
            [
              c - b,
              `This counts only the integers above $${b}$; the root allows every $x \\ge ${a}$, and only $${b}$ itself is ruled out.`,
              `这里只数了大于 $${b}$ 的整数；根式允许所有 $x \\ge ${a}$，只排除 $${b}$ 本身。`,
            ],
            [
              c - a - 1,
              `This also leaves out $x = ${a}$, but $\\sqrt{0} = 0$ is real, so $${a}$ counts.`,
              `这里把 $x = ${a}$ 也去掉了，但 $\\sqrt{0} = 0$ 是实数，所以 $${a}$ 要算。`,
            ],
          ],
          [
            [
              ["The root", "根式"],
              [`The root needs $${inner} \\ge 0$, so $x \\ge ${a}$.`, `根式要求 $${inner} \\ge 0$，所以 $x \\ge ${a}$。`],
            ],
            [
              ["The denominator", "分母"],
              [`The denominator needs $${below} \\ne 0$, so $x \\ne ${b}$.`, `分母要求 $${below} \\ne 0$，所以 $x \\ne ${b}$。`],
            ],
            [
              ["Count", "计数"],
              [
                `From $${a}$ to $${c}$ there are $${c} - ${paren(a)} + 1 = ${c - a + 1}$ integers; leave out $${b}$:`,
                `从 $${a}$ 到 $${c}$ 共有 $${c} - ${paren(a)} + 1 = ${c - a + 1}$ 个整数；去掉 $${b}$：`,
              ],
              [`${c - a + 1} - 1 = ${c - a}`],
            ],
          ],
          [
            `At $x = ${a}$ the root is $\\sqrt{0} = 0$ and the denominator is $${a - b} \\ne 0$, so $${a}$ counts; at $x = ${b}$ the denominator is $0$, so only $${b}$ is left out.`,
            `$x = ${a}$ 时根式是 $\\sqrt{0} = 0$，分母是 $${a - b} \\ne 0$，所以 $${a}$ 算在内；$x = ${b}$ 时分母为 $0$，所以只去掉 $${b}$。`,
          ],
          (v) => [
            `$${v}$ is too many: only the $${c - a + 1}$ integers from $${a}$ to $${c}$ satisfy the root, and one of them is left out.`,
            `$${v}$ 太多了：满足根式的只有从 $${a}$ 到 $${c}$ 的 $${c - a + 1}$ 个整数，其中还要去掉一个。`,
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
        "Time is distance divided by speed, so each speed gives its own time for the same trip. Subtract the two times, and convert from hours to minutes by multiplying by 60.\n\nFor $120$ miles: at $40$ miles per hour the trip takes $120 \\div 40 = 3$ hours, at $60$ miles per hour it takes $120 \\div 60 = 2$ hours, so the faster speed saves $1$ hour, which is $60$ minutes.\n\n> **Watch out.** The difference of the speeds, $20$ miles per hour, is not a time. And the saving is the difference of the two times, not the whole slower time; finish by changing hours to minutes.",
        "时间等于路程除以速度，所以同一段路每种速度有各自的时间。两个时间相减，再乘 60 把小时化成分钟。\n\n对 $120$ 英里：每小时 $40$ 英里要 $120 \\div 40 = 3$ 小时，每小时 $60$ 英里要 $120 \\div 60 = 2$ 小时，所以提速节省 $1$ 小时，即 $60$ 分钟。\n\n> **注意。** 两个速度之差，每小时 $20$ 英里，不是时间。节省的是两个时间之差，而不是较慢时的全部时间；最后要把小时化成分钟。",
      ],
      (rng) => {
        const b = rng.int(1, 6);
        const a = b + rng.int(1, 4);
        const k = rng.int(3, 15);
        const d = k * a * b;
        return wholeWhy(
          [
            `A trip of ${k * a * b} miles is driven at ${k * a} miles per hour instead of ${k * b} miles per hour. How many minutes does this save?`,
            `一段 ${k * a * b} 英里的路程以每小时 ${k * a} 英里代替每小时 ${k * b} 英里行驶。这样节省多少分钟？`,
          ],
          60 * (a - b),
          [
            [
              a - b,
              `This is the saving in hours; the question asks for minutes, so multiply by $60$.`,
              `这是以小时计的节省时间；题目问的是分钟，要乘以 $60$。`,
            ],
            [
              60 * a,
              `This is the whole time at the slower speed, in minutes; the saving is the difference of the two times.`,
              `这是较慢速度下的全部时间（分钟）；节省的是两个时间之差。`,
            ],
            [
              k * (a - b),
              `This is the difference of the speeds, $${k * a} - ${k * b}$ miles per hour, which is not a time.`,
              `这是两个速度之差 $${k * a} - ${k * b}$（英里每小时），不是时间。`,
            ],
          ],
          [
            [
              ["The two times", "两个时间"],
              ["Time is distance divided by speed:", "时间等于路程除以速度："],
              [`${d} \\div ${k * b} = ${a} \\text{ h}`, `${d} \\div ${k * a} = ${b} \\text{ h}`],
            ],
            [
              ["The saving in minutes", "节省的分钟数"],
              [
                `The faster speed saves $${a} - ${b} = ${a - b}$ hours, and each hour is $60$ minutes:`,
                `提速节省 $${a} - ${b} = ${a - b}$ 小时，每小时 $60$ 分钟：`,
              ],
              [`${a - b} \\times 60 = ${60 * (a - b)}`],
            ],
          ],
          [
            `In minutes the trips take $${60 * a}$ and $${60 * b}$, and $${60 * a} - ${60 * b} = ${60 * (a - b)}$.`,
            `换成分钟，两次分别用 $${60 * a}$ 和 $${60 * b}$ 分钟，而 $${60 * a} - ${60 * b} = ${60 * (a - b)}$。`,
          ],
          (v) => [
            `$${v}$ minutes is not the difference between $${60 * a}$ and $${60 * b}$ minutes.`,
            `$${v}$ 分钟不是 $${60 * a}$ 分钟与 $${60 * b}$ 分钟之差。`,
          ],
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
        "The square of the space diagonal is the sum of the squares of the three edges. So subtract the squares of the two known edges from the square of the diagonal, and take the root.\n\nFor a box $2$ by $3$ with a diagonal of $7$: $7^{2} - 2^{2} - 3^{2} = 49 - 4 - 9 = 36$, so the height is $\\sqrt{36} = 6$.\n\n> **Watch out.** Subtract the squares, not the lengths: $7 - 2 - 3 = 2$ is not the height. And finish by taking the root; $36$ is the square of the height.",
        "体对角线的平方等于三条棱的平方和。所以从对角线的平方中减去两条已知棱的平方，再开方。\n\n长 $2$、宽 $3$、体对角线 $7$ 的长方体：$7^{2} - 2^{2} - 3^{2} = 49 - 4 - 9 = 36$，所以高是 $\\sqrt{36} = 6$。\n\n> **注意。** 要减平方，不是减长度：$7 - 2 - 3 = 2$ 不是高。最后要开方；$36$ 是高的平方。",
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
        const [x, y, h, g] = [a * k, b * k, c * k, d * k];
        const near = (v: number) =>
          [
            `A height of $${v}$ gives $${x}^{2} + ${y}^{2} + ${v}^{2} = ${x * x + y * y + v * v}$, not $${g}^{2} = ${g * g}$.`,
            `高为 $${v}$ 时 $${x}^{2} + ${y}^{2} + ${v}^{2} = ${x * x + y * y + v * v}$，不等于 $${g}^{2} = ${g * g}$。`,
          ] as const;
        return wholeWhy(
          [
            `A rectangular box is ${a * k} cm long and ${b * k} cm wide, and its space diagonal is ${d * k} cm. How tall is it?`,
            `长方体盒子长 ${a * k} 厘米，宽 ${b * k} 厘米，体对角线长 ${d * k} 厘米。它有多高？`,
          ],
          h,
          [
            (d - a - b) * k > 0
              ? [
                  (d - a - b) * k,
                  `This subtracts the lengths, $${g} - ${x} - ${y}$; the diagonal rule works with their squares.`,
                  `这里减的是长度 $${g} - ${x} - ${y}$；对角线的关系要用它们的平方。`,
                ]
              : [h + 1, ...near(h + 1)],
            [
              g,
              `This is the diagonal itself, the longest segment in the box, not an edge.`,
              `这是体对角线本身，是盒子里最长的线段，不是棱。`,
            ],
            [
              (a + b) * k,
              `This adds the two known edges, $${x} + ${y}$; the height comes from the squares, $${g}^{2} - ${x}^{2} - ${y}^{2}$.`,
              `这里把两条已知棱相加 $${x} + ${y}$；高要由平方求出，$${g}^{2} - ${x}^{2} - ${y}^{2}$。`,
            ],
          ],
          [
            [
              ["The square of the height", "高的平方"],
              ["The square of the diagonal is the sum of the squares of the three edges, so:", "体对角线的平方等于三条棱的平方和，所以："],
              [`${g}^{2} - ${x}^{2} - ${y}^{2} = ${g * g} - ${x * x} - ${y * y} = ${h * h}`],
            ],
            [["Take the root", "开平方"], ["The height is:", "高是："], [`\\sqrt{${h * h}} = ${h}`]],
          ],
          [
            `$${x}^{2} + ${y}^{2} + ${h}^{2} = ${x * x} + ${y * y} + ${h * h} = ${g * g} = ${g}^{2}$, and the height $${h}$ cm is shorter than the diagonal.`,
            `$${x}^{2} + ${y}^{2} + ${h}^{2} = ${x * x} + ${y * y} + ${h * h} = ${g * g} = ${g}^{2}$，而且高 $${h}$ 厘米比对角线短。`,
          ],
          near,
        );
      },
    ),
  ],
  "reasoning-from-complex-products-and-nonreal-zeros": [
    skill(
      "the-product-of-a-conjugate-pair",
      ["The product of a conjugate pair", "共轭复数的积"],
      [
        "Nonreal zeros of a real quadratic come in conjugate pairs, and their product is the constant term. That product is always real and positive, equal to the sum of the squares of the real and imaginary parts.\n\nIf one zero is $3 + 2i$, the other is $3 - 2i$, and $(3 + 2i)(3 - 2i) = 9 - 4i^{2} = 9 + 4 = 13$, so $c = 13$.\n\n> **Watch out.** $i^{2} = -1$, so the product is $9 + 4$, not $9 - 4$. And $-2 \\times 3 = -6$ is the coefficient $b$, minus the sum of the zeros, not their product.",
        "实系数二次式的非实数零点成共轭对，它们的积就是常数项。这个积总是正实数，等于实部与虚部的平方和。\n\n若一个零点是 $3 + 2i$，另一个就是 $3 - 2i$，$(3 + 2i)(3 - 2i) = 9 - 4i^{2} = 9 + 4 = 13$，所以 $c = 13$。\n\n> **注意。** $i^{2} = -1$，所以积是 $9 + 4$，不是 $9 - 4$。$-2 \\times 3 = -6$ 是一次项系数 $b$，即零点之和的相反数，不是积。",
      ],
      (rng) => {
        const a = nz(rng, 12);
        const b = rng.int(1, 12);
        const bi = `${b === 1 ? "" : b}i`;
        const bb = `${b === 1 ? "" : b * b}i^{2}`;
        return wholeWhy(
          [
            `The quadratic $x^{2} + bx + c$ has real coefficients, and one zero is $${a} + ${b === 1 ? "" : b}i$. What is $c$?`,
            `实系数二次式 $x^{2} + bx + c$ 有一个零点 $${a} + ${b === 1 ? "" : b}i$。$c$ 是多少？`,
          ],
          a * a + b * b,
          [
            [
              a * a - b * b,
              `This takes $i^{2}$ as $1$; since $i^{2} = -1$, the term $-${bb}$ adds $${b * b}$.`,
              `这里把 $i^{2}$ 当成了 $1$；因为 $i^{2} = -1$，$-${bb}$ 一项是加上 $${b * b}$。`,
            ],
            [-2 * a, `This is $b$, minus the sum of the zeros; $c$ is their product.`, `这是 $b$，即零点之和的相反数；$c$ 是零点之积。`],
            [
              a * a + b,
              `This adds $${b}$ instead of $${b}^{2} = ${b * b}$; the imaginary part is squared too.`,
              `这里加的是 $${b}$，而不是 $${b}^{2} = ${b * b}$；虚部也要平方。`,
            ],
          ],
          [
            [
              ["The other zero", "另一个零点"],
              [
                `With real coefficients, the other zero is the conjugate, $${a} - ${bi}$.`,
                `系数是实数，所以另一个零点是共轭复数 $${a} - ${bi}$。`,
              ],
            ],
            [
              ["Multiply the zeros", "零点相乘"],
              ["For $x^{2} + bx + c$, the product of the zeros is $c$:", "对 $x^{2} + bx + c$，零点之积就是 $c$："],
              [`(${a} + ${bi})(${a} - ${bi}) = ${a * a} - ${bb} = ${a * a} + ${b * b} = ${a * a + b * b}`],
            ],
          ],
          [
            `The zeros add to $${2 * a}$, so the quadratic is $x^{2} ${-2 * a < 0 ? "-" : "+"} ${Math.abs(2 * a)}x + ${a * a + b * b}$, and its discriminant $${4 * a * a} - ${4 * (a * a + b * b)} = ${-4 * b * b}$ is negative, as nonreal zeros need.`,
            `两零点之和是 $${2 * a}$，所以二次式是 $x^{2} ${-2 * a < 0 ? "-" : "+"} ${Math.abs(2 * a)}x + ${a * a + b * b}$，判别式 $${4 * a * a} - ${4 * (a * a + b * b)} = ${-4 * b * b}$ 是负数，正符合非实数零点。`,
          ],
          (v) => [
            `$${v}$ is not $${a}^{2} + ${b}^{2}$, the product of the conjugate zeros.`,
            `$${v}$ 不等于共轭零点之积 $${a}^{2} + ${b}^{2}$。`,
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
        "A circumference gives a radius after dividing by $2\\pi$. The area of a ring is then $\\pi$ times the difference of the squares of the radii, not the square of the difference.\n\nFor circumferences $6\\pi$ and $10\\pi$ the radii are $3$ and $5$, so the ring has area $(5^{2} - 3^{2})\\pi = 16\\pi$.\n\n> **Watch out.** $(5 - 3)^{2}\\pi = 4\\pi$ squares the difference, which is not the ring. Divide the circumference by $2\\pi$ to get the radius; $6$ and $10$ are diameters, and using them as radii makes the area four times too big.",
        "周长除以 $2\\pi$ 得半径。圆环的面积是 $\\pi$ 乘半径平方的差，而不是差的平方。\n\n周长为 $6\\pi$ 和 $10\\pi$ 时，半径是 $3$ 和 $5$，所以圆环面积是 $(5^{2} - 3^{2})\\pi = 16\\pi$。\n\n> **注意。** $(5 - 3)^{2}\\pi = 4\\pi$ 是差的平方，不是圆环的面积。周长除以 $2\\pi$ 才是半径；$6$ 和 $10$ 是直径，把它们当半径，面积就大了四倍。",
      ],
      (rng) => {
        const r = rng.int(1, 12);
        const s = r + rng.int(1, 9);
        const k = s * s - r * r;
        return wholeWhy(
          [
            `Two circles share a center and have circumferences $${2 * r}\\pi$ and $${2 * s}\\pi$. The area of the ring between them is $k\\pi$. What is $k$?`,
            `两个同心圆的周长是 $${2 * r}\\pi$ 和 $${2 * s}\\pi$。它们之间圆环的面积是 $k\\pi$。$k$ 是多少？`,
          ],
          k,
          [
            [
              (s - r) ** 2,
              `This squares the difference of the radii, $(${s} - ${r})^{2}$; the ring is the difference of the squares, $${s}^{2} - ${r}^{2}$.`,
              `这里把半径之差平方了，$(${s} - ${r})^{2}$；圆环是平方之差 $${s}^{2} - ${r}^{2}$。`,
            ],
            [
              4 * k,
              `This uses $${2 * r}$ and $${2 * s}$ as radii, but they are diameters; divide each circumference by $2\\pi$.`,
              `这里把 $${2 * r}$ 和 $${2 * s}$ 当成半径，它们其实是直径；周长要除以 $2\\pi$。`,
            ],
            [
              s * s + r * r,
              `This adds the two areas; the ring is the large disk with the small one taken out, so subtract.`,
              `这里把两个面积相加了；圆环是大圆去掉小圆，要相减。`,
            ],
          ],
          [
            [
              ["The radii", "半径"],
              ["A circumference is $2\\pi$ times the radius:", "周长是半径的 $2\\pi$ 倍："],
              [`${2 * r}\\pi \\div 2\\pi = ${r}`, `${2 * s}\\pi \\div 2\\pi = ${s}`],
            ],
            [
              ["The ring", "圆环"],
              ["The ring is the large disk minus the small one:", "圆环是大圆减去小圆："],
              [`${s}^{2}\\pi - ${r}^{2}\\pi = (${s * s} - ${r * r})\\pi = ${k}\\pi`],
            ],
          ],
          [
            `The ring is $(${s} - ${r})(${s} + ${r}) = ${s - r} \\times ${s + r} = ${k}$ times $\\pi$, and $${2 * s}\\pi = 2\\pi \\times ${s}$ confirms the larger radius.`,
            `圆环面积是 $(${s} - ${r})(${s} + ${r}) = ${s - r} \\times ${s + r} = ${k}$ 乘 $\\pi$，而 $${2 * s}\\pi = 2\\pi \\times ${s}$ 确认了较大的半径。`,
          ],
          (v) => [`$${v}\\pi$ is not $${s}^{2}\\pi - ${r}^{2}\\pi$.`, `$${v}\\pi$ 不等于 $${s}^{2}\\pi - ${r}^{2}\\pi$。`],
        );
      },
    ),
  ],
  "reasoning-from-compound-right-triangles": [
    skill(
      "two-triangles-on-a-shared-hypotenuse",
      ["Two triangles on a shared hypotenuse", "共用斜边的两个三角形"],
      [
        "A segment can be the hypotenuse of one right triangle and a leg of another. So use the first triangle to find its length, and then use the theorem again in the second triangle.\n\nWith legs $3$ and $4$, the shared segment is $\\sqrt{3^{2} + 4^{2}} = 5$. If it is a leg of a second right triangle whose other leg is $12$, that triangle's hypotenuse is $\\sqrt{5^{2} + 12^{2}} = 13$.\n\n> **Watch out.** Lengths do not add along a bend: $3 + 12$ is not the far side. And $5$ is only the first step; the question asks for the second hypotenuse.",
        "一条线段可以是一个直角三角形的斜边，又是另一个的直角边。所以先由第一个三角形求它的长度，再在第二个三角形中使用勾股定理。\n\n两直角边为 $3$ 和 $4$ 时，公共线段是 $\\sqrt{3^{2} + 4^{2}} = 5$。如果它是另一个直角三角形的直角边，另一条直角边是 $12$，那么这个三角形的斜边是 $\\sqrt{5^{2} + 12^{2}} = 13$。\n\n> **注意。** 拐弯处的长度不能直接相加：$3 + 12$ 不是所求的边。$5$ 只是第一步；题目问的是第二条斜边。",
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
        const [ab, bc, ac, cd, ad] = [a * k, b * k, c * k, d * k, e * k];
        return wholeWhy(
          [
            `In right triangle $ABC$, the right angle is at $B$, $AB = ${a * k}$ and $BC = ${b * k}$. In right triangle $ACD$, the right angle is at $C$ and $CD = ${d * k}$. What is $AD$?`,
            `在直角三角形 $ABC$ 中，直角在 $B$，$AB = ${a * k}$，$BC = ${b * k}$。在直角三角形 $ACD$ 中，直角在 $C$，$CD = ${d * k}$。$AD$ 是多少？`,
          ],
          ad,
          [
            [
              ac,
              `This is $AC$, the first hypotenuse; it is a leg of triangle $ACD$, whose hypotenuse is $AD$.`,
              `这是第一条斜边 $AC$；它是三角形 $ACD$ 的直角边，该三角形的斜边是 $AD$。`,
            ],
            [
              (a + d) * k,
              `This adds $AB$ and $CD$; the sides are not in a straight line, so use the Pythagorean theorem twice.`,
              `这里把 $AB$ 和 $CD$ 相加了；这些边不在一条直线上，要用两次勾股定理。`,
            ],
            [
              (c + d) * k,
              `This adds the legs $AC$ and $CD$; the hypotenuse is $\\sqrt{AC^{2} + CD^{2}}$, shorter than their sum.`,
              `这里把直角边 $AC$ 和 $CD$ 相加了；斜边是 $\\sqrt{AC^{2} + CD^{2}}$，比它们的和短。`,
            ],
          ],
          [
            [
              ["The shared side", "公共边"],
              ["In triangle $ABC$ the hypotenuse is $AC$:", "在三角形 $ABC$ 中，斜边是 $AC$："],
              [`AC = \\sqrt{${ab}^{2} + ${bc}^{2}} = \\sqrt{${ab * ab + bc * bc}} = ${ac}`],
            ],
            [
              ["The second triangle", "第二个三角形"],
              [
                "In triangle $ACD$ the right angle is at $C$, so $AC$ and $CD$ are legs:",
                "在三角形 $ACD$ 中直角在 $C$，所以 $AC$ 和 $CD$ 是直角边：",
              ],
              [`AD = \\sqrt{${ac}^{2} + ${cd}^{2}} = \\sqrt{${ac * ac + cd * cd}} = ${ad}`],
            ],
          ],
          [
            `$${ac}^{2} + ${cd}^{2} = ${ac * ac} + ${cd * cd} = ${ad * ad} = ${ad}^{2}$, and $AD = ${ad}$ is longer than each leg but shorter than $${ac} + ${cd}$.`,
            `$${ac}^{2} + ${cd}^{2} = ${ac * ac} + ${cd * cd} = ${ad * ad} = ${ad}^{2}$，而且 $AD = ${ad}$ 比每条直角边长，比 $${ac} + ${cd}$ 短。`,
          ],
          (v) => [
            `$${v}^{2} = ${v * v}$, not $${ac}^{2} + ${cd}^{2} = ${ad * ad}$.`,
            `$${v}^{2} = ${v * v}$，不等于 $${ac}^{2} + ${cd}^{2} = ${ad * ad}$。`,
          ],
        );
      },
    ),
  ],
  "reasoning-from-direction-and-displacement": [
    skill(
      "the-displacement-that-returns",
      ["The displacement that returns", "返回起点的位移"],
      [
        "To return to the start, the last displacement must cancel the sum of the earlier ones. So add the moves one component at a time, and change the sign of both components.\n\nAfter $\\langle 3, -2 \\rangle$ and $\\langle 1, 5 \\rangle$ the robot is at $\\langle 4, 3 \\rangle$ from the start, so the move back is $\\langle -4, -3 \\rangle$.\n\n> **Watch out.** $\\langle 4, 3 \\rangle$ is where the robot is, not the way back; both signs must change. And add the two moves before changing signs: subtracting one from the other answers a different question.",
        "要回到起点，最后的位移必须抵消前面位移的和。所以逐个分量相加，再把两个分量都变号。\n\n先 $\\langle 3, -2 \\rangle$ 再 $\\langle 1, 5 \\rangle$ 后，机器人相对起点在 $\\langle 4, 3 \\rangle$，所以返回的位移是 $\\langle -4, -3 \\rangle$。\n\n> **注意。** $\\langle 4, 3 \\rangle$ 是机器人所在的位置，不是返回的位移；两个分量都要变号。要先把两次位移相加再变号；用一次减另一次回答的是别的问题。",
      ],
      (rng) => {
        const [a, b, c, d] = [nz(rng, 9), nz(rng, 9), nz(rng, 9), nz(rng, 9)];
        const vec = (x: number, y: number) => `\\langle ${x}, ${y} \\rangle`;
        const correct = vec(-a - c, -b - d);
        const wrong = [vec(a + c, b + d), vec(c - a, d - b), vec(a - c, b - d)];
        const named: readonly (readonly [string, string, string])[] = [
          [
            wrong[0]!,
            "This is where the robot is after two moves; to come back, both components must change sign.",
            "这是两次位移后机器人所在的位置；要回到起点，两个分量都要变号。",
          ],
          [
            wrong[1]!,
            "This subtracts the first move from the second; the moves add, and then the sum is reversed.",
            "这里用第二次位移减去了第一次；位移要相加，再把和反过来。",
          ],
          [
            wrong[2]!,
            "This subtracts the second move from the first; the moves add, and then the sum is reversed.",
            "这里用第一次位移减去了第二次；位移要相加，再把和反过来。",
          ],
        ];
        return reasoned(
          chooseFilled(
            rng,
            [
              `A robot moves by $\\langle ${a}, ${b} \\rangle$ and then by $\\langle ${c}, ${d} \\rangle$. What third displacement brings it back to the start?`,
              `机器人先位移 $\\langle ${a}, ${b} \\rangle$，再位移 $\\langle ${c}, ${d} \\rangle$。第三次位移是多少才能回到起点？`,
            ],
            correct,
            wrong,
            walked(
              [
                [
                  ["Add the moves", "位移相加"],
                  ["Add the components one at a time:", "逐个分量相加："],
                  [`${vec(a, b)} + ${vec(c, d)} = ${vec(a + c, b + d)}`],
                ],
                [
                  ["Reverse the sum", "把和反过来"],
                  ["The last move must cancel this, so change the sign of both components:", "最后一次位移要抵消它，所以两个分量都变号："],
                  [correct],
                ],
              ],
              [
                `$${vec(a, b)} + ${vec(c, d)} + ${correct} = \\langle ${a} + ${paren(c)} + ${paren(-a - c)}, ${b} + ${paren(d)} + ${paren(-b - d)} \\rangle = \\langle 0, 0 \\rangle$, back at the start.`,
                `$${vec(a, b)} + ${vec(c, d)} + ${correct} = \\langle ${a} + ${paren(c)} + ${paren(-a - c)}, ${b} + ${paren(d)} + ${paren(-b - d)} \\rangle = \\langle 0, 0 \\rangle$，回到了起点。`,
              ],
            ),
          ),
          choiceReasons(correct, wrong, named, () => [
            `Adding this to $${vec(a + c, b + d)}$ does not give $\\langle 0, 0 \\rangle$; the first component must be $${-a - c}$.`,
            `把它与 $${vec(a + c, b + d)}$ 相加得不到 $\\langle 0, 0 \\rangle$；第一个分量应是 $${-a - c}$。`,
          ]),
        );
      },
    ),
  ],
  "reasoning-from-function-representations": [
    skill(
      "a-function-of-itself-from-a-table",
      ["A function of itself from a table", "由表格求复合"],
      [
        "To find $f(f(a))$ from a table, read the inner output first. Then find that output in the input row, and read the value below it, working from the inside out.\n\nIf $f(2) = 5$ and $f(5) = 3$, then $f(f(2)) = f(5) = 3$.\n\n> **Watch out.** $f(2) = 5$ is only the inner step; it must be fed into $f$ again. And the second look-up starts from $5$ in the input row, not from $2$.",
        "由表格求 $f(f(a))$ 时，先读出内层的输出。然后在输入行找到这个输出，读出它下面的值，由内向外计算。\n\n若 $f(2) = 5$，$f(5) = 3$，则 $f(f(2)) = f(5) = 3$。\n\n> **注意。** $f(2) = 5$ 只是内层一步，还要再代入 $f$。第二次查表要从输入行的 $5$ 开始，而不是从 $2$ 开始。",
      ],
      (rng) => {
        const xs = [1, 2, 3, 4, 5, 6];
        const ys = xs.map(() => rng.int(1, 6));
        const a = rng.int(1, 6);
        const inner = ys[a - 1] as number;
        const answer = ys[inner - 1] as number;
        const near = (v: number) =>
          [
            `$${v}$ is not in the output row under $x = ${inner}$; the table gives $f(${inner}) = ${answer}$.`,
            `$${v}$ 不是输出行中 $x = ${inner}$ 下面的数；表中 $f(${inner}) = ${answer}$。`,
          ] as const;
        return wholeWhy(
          [
            `The table defines the function $f$. What is $f(f(${a}))$? ${table(xs, ys)}`,
            `表格定义了函数 $f$。求 $f(f(${a}))$。${table(xs, ys)}`,
          ],
          answer,
          [
            [inner, `This is $f(${a})$, only the inner step; it must go into $f$ again.`, `这是 $f(${a})$，只是内层一步；还要再代入 $f$。`],
            [answer + 1, ...near(answer + 1)],
            [a, `This is the starting input $${a}$ itself, not an output of $f$.`, `这是起始输入 $${a}$ 本身，不是 $f$ 的输出。`],
          ],
          [
            [
              ["The inner value", "内层的值"],
              [
                `Find $${a}$ in the input row and read below it: $f(${a}) = ${inner}$.`,
                `在输入行找到 $${a}$，读出它下面的数：$f(${a}) = ${inner}$。`,
              ],
            ],
            [
              ["The outer value", "外层的值"],
              [
                `Now find $${inner}$ in the input row and read below it: $f(${inner}) = ${answer}$.`,
                `再在输入行找到 $${inner}$，读出它下面的数：$f(${inner}) = ${answer}$。`,
              ],
            ],
          ],
          [
            `Working from the inside out, $f(f(${a})) = f(${inner}) = ${answer}$, and $${answer}$ appears in the output row under $${inner}$.`,
            `由内向外，$f(f(${a})) = f(${inner}) = ${answer}$，而 $${answer}$ 正是输出行中 $${inner}$ 下面的数。`,
          ],
          near,
        );
      },
    ),
  ],
  "reasoning-from-incomplete-linear-graphs": [
    skill(
      "where-the-line-crosses-the-axis",
      ["Where the line crosses the axis", "直线与坐标轴的交点"],
      [
        "A line continues past the part that is shown, with the same slope. So find the slope from two marked points, and count back from one of them until the height reaches zero.\n\nThrough $(5, 6)$ and $(7, 12)$ the slope is $\\frac{12 - 6}{7 - 5} = 3$. From $(5, 6)$ the height must fall by $6$, which takes $6 \\div 3 = 2$ steps back in $x$, so the line crosses the axis at $x = 3$.\n\n> **Watch out.** The marked point is not on the axis unless its height is $0$, and its height is not an $x$-value. Divide the height by the slope to find how far to go back in $x$.",
        "直线在画出的部分之外继续延伸，斜率不变。所以由两个标出的点求斜率，再从其中一点往回数，直到高度变成零。\n\n经过 $(5, 6)$ 和 $(7, 12)$ 的直线斜率是 $\\frac{12 - 6}{7 - 5} = 3$。从 $(5, 6)$ 出发，高度要下降 $6$，需沿 $x$ 往回 $6 \\div 3 = 2$，所以直线在 $x = 3$ 处与轴相交。\n\n> **注意。** 标出的点只有高度为 $0$ 时才在轴上，它的高度也不是 $x$ 值。用高度除以斜率，才知道沿 $x$ 往回走多远。",
      ],
      (rng) => {
        const r = nz(rng, 20);
        const m = nz(rng, 5);
        const p = rng.int(1, 6);
        const q = p + rng.int(1, 6);
        const near = (v: number) =>
          [
            `At $x = ${v}$ the line is at height $${m * (v - r)}$, not $0$.`,
            `在 $x = ${v}$ 处直线的高度是 $${m * (v - r)}$，不是 $0$。`,
          ] as const;
        return wholeWhy(
          [
            `A graph shows part of a line through the marked points $(${r + p}, ${m * p})$ and $(${r + q}, ${m * q})$. If the line continues, at what value of $x$ does it cross the $x$-axis?`,
            `图象显示一条直线的一部分，经过标出的点 $(${r + p}, ${m * p})$ 和 $(${r + q}, ${m * q})$。如果直线继续延伸，它与 $x$ 轴相交处的 $x$ 值是多少？`,
          ],
          r,
          [
            [
              r + p,
              `This is the $x$-value of the first marked point, where the height is $${m * p}$, not $0$.`,
              `这是第一个标出点的 $x$ 值，那里的高度是 $${m * p}$，不是 $0$。`,
            ],
            [
              m * p,
              `This is the height of the first marked point, a $y$-value, not where the line meets the axis.`,
              `这是第一个标出点的高度，是 $y$ 值，不是直线与轴的交点。`,
            ],
            [r - p, ...near(r - p)],
          ],
          [
            [
              ["The slope", "斜率"],
              ["Divide the change in height by the change in $x$:", "高度的变化除以 $x$ 的变化："],
              [`\\frac{${m * q} - ${paren(m * p)}}{${r + q} - ${paren(r + p)}} = \\frac{${m * (q - p)}}{${q - p}} = ${m}`],
            ],
            [
              ["Back to height zero", "回到高度零"],
              [
                `From $(${r + p}, ${m * p})$ the height must change by $${-m * p}$, which takes $${-m * p} \\div ${paren(m)} = ${-p}$ in $x$:`,
                `从 $(${r + p}, ${m * p})$ 出发，高度要变化 $${-m * p}$，需要 $x$ 变化 $${-m * p} \\div ${paren(m)} = ${-p}$：`,
              ],
              [`x = ${r + p} - ${p} = ${r}`],
            ],
          ],
          [
            `The line is $y = ${m === 1 ? "" : m === -1 ? "-" : m}(x ${r < 0 ? "+" : "-"} ${Math.abs(r)})$: at $x = ${r + q}$ it gives $${m} \\times ${q} = ${m * q}$, the second point, and at $x = ${r}$ it gives $0$.`,
            `直线是 $y = ${m === 1 ? "" : m === -1 ? "-" : m}(x ${r < 0 ? "+" : "-"} ${Math.abs(r)})$：$x = ${r + q}$ 时得 $${m} \\times ${q} = ${m * q}$，正是第二个点；$x = ${r}$ 时得 $0$。`,
          ],
          near,
        );
      },
    ),
  ],
  "reasoning-from-inscribed-special-polygons": [
    skill(
      "a-square-and-its-circle",
      ["A square and its circle", "正方形与它的外接圆"],
      [
        "A diagonal of an inscribed square is a diameter of the circle. The area of a square is half the square of its diagonal, so it equals twice the square of the radius.\n\nIn a circle of area $9\\pi$ the radius is $3$, so the diagonal is $6$ and the square has area $\\frac{6^{2}}{2} = 18$.\n\n> **Watch out.** The diameter is the diagonal of the square, not its side: $6^{2} = 36$ is the square drawn around the circle. And $9$ is the square of the radius, not the area of the square.",
        "内接正方形的对角线是圆的直径。正方形的面积是对角线平方的一半，所以等于半径平方的两倍。\n\n面积为 $9\\pi$ 的圆半径是 $3$，所以对角线是 $6$，正方形面积是 $\\frac{6^{2}}{2} = 18$。\n\n> **注意。** 直径是正方形的对角线，不是边长：$6^{2} = 36$ 是圆外切正方形的面积。$9$ 是半径的平方，不是正方形的面积。",
      ],
      (rng) => {
        const r = rng.int(1, 25);
        return wholeWhy(
          [
            `A square is inscribed in a circle with area $${r * r}\\pi$. What is the area of the square?`,
            `正方形内接于面积为 $${r * r}\\pi$ 的圆。正方形的面积是多少？`,
          ],
          2 * r * r,
          [
            [
              r * r,
              `This is $r^{2}$, the circle's area without $\\pi$; the square's area is twice it.`,
              `这是 $r^{2}$，即去掉 $\\pi$ 的圆面积；正方形面积是它的两倍。`,
            ],
            [
              4 * r * r,
              `This takes the diameter $${2 * r}$ as the side; it is the diagonal, so the area is half of $${2 * r}^{2}$.`,
              `这里把直径 $${2 * r}$ 当成了边长；它是对角线，所以面积是 $${2 * r}^{2}$ 的一半。`,
            ],
            [2 * r, `This is the diagonal, a length; the area is half its square.`, `这是对角线，是长度；面积是它平方的一半。`],
          ],
          [
            [
              ["The radius", "半径"],
              ["The circle's area is $\\pi r^{2}$:", "圆的面积是 $\\pi r^{2}$："],
              [`r^{2} = ${r * r}, \\quad r = ${r}`],
            ],
            [
              ["The square", "正方形"],
              [
                `The diagonal of the square is a diameter, $${2 * r}$, and the area of a square is half the square of its diagonal:`,
                `正方形的对角线是直径 $${2 * r}$，正方形面积是对角线平方的一半：`,
              ],
              [`\\frac{${2 * r}^{2}}{2} = \\frac{${4 * r * r}}{2} = ${2 * r * r}`],
            ],
          ],
          [
            `A side is $\\frac{${2 * r}}{\\sqrt{2}} = ${r === 1 ? "" : r}\\sqrt{2}$, and $(${r === 1 ? "" : r}\\sqrt{2})^{2} = ${2 * r * r}$; it is less than the circle's area, $${r * r}\\pi$, since $2 < \\pi$.`,
            `边长是 $\\frac{${2 * r}}{\\sqrt{2}} = ${r === 1 ? "" : r}\\sqrt{2}$，而 $(${r === 1 ? "" : r}\\sqrt{2})^{2} = ${2 * r * r}$；它小于圆的面积 $${r * r}\\pi$，因为 $2 < \\pi$。`,
          ],
          (v) => [
            `$${v}$ is not half of the diagonal squared, $\\frac{${2 * r}^{2}}{2}$.`,
            `$${v}$ 不是对角线平方的一半 $\\frac{${2 * r}^{2}}{2}$。`,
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
        "Percent changes multiply rather than add, because the second change applies to the new amount. So multiply the two factors to see the final amount as a percent of the original.\n\nA rise of $20\\%$ and then a fall of $20\\%$ gives $1.2 \\times 0.8 = 0.96$, so the final amount is $96\\%$ of the original, not $100\\%$.\n\n> **Watch out.** Adding the percents, $20 - 20 = 0$, ignores that the fall is taken from the larger amount. The order of the numbers matters in the factors: a rise of $p\\%$ is $1 + \\frac{p}{100}$ and a fall of $q\\%$ is $1 - \\frac{q}{100}$, so do not swap them.",
        "百分比变化是相乘而不是相加，因为第二次变化作用于新的数量。所以把两个因子相乘，就得到最终数量相当于原来的百分之几。\n\n先上涨 $20\\%$ 再下降 $20\\%$，得 $1.2 \\times 0.8 = 0.96$，所以最终数量是原来的 $96\\%$，不是 $100\\%$。\n\n> **注意。** 把百分数相加，$20 - 20 = 0$，忽略了下降是从更大的数量中扣除的。因子中的数不能对调：上涨 $p\\%$ 是 $1 + \\frac{p}{100}$，下降 $q\\%$ 是 $1 - \\frac{q}{100}$。",
      ],
      (rng) => {
        const p = rng.int(1, 9) * 10;
        const q = rng.int(1, 8) * 10;
        const up = (100 + p) * (100 - q);
        const [f, g] = [(100 + p) / 100, (100 - q) / 100];
        return wholeWhy(
          [
            `A price rises ${p} percent and then falls ${q} percent. The final price is what percent of the original price?`,
            `价格先上涨百分之 ${p}，再下降百分之 ${q}。最终价格是原价的百分之几？`,
          ],
          up / 100,
          [
            [
              100 + p - q,
              `This adds the percents, $100 + ${p} - ${q}$; the fall of $${q}\\%$ is taken from the raised price, so the factors multiply.`,
              `这里把百分数相加，$100 + ${p} - ${q}$；下降的 $${q}\\%$ 是从涨价后的价格中扣除的，所以因子要相乘。`,
            ],
            [
              ((100 + q) * (100 - p)) / 100,
              `This swaps the two changes, a rise of $${q}\\%$ and a fall of $${p}\\%$.`,
              `这里把两次变化对调了，变成上涨 $${q}\\%$、下降 $${p}\\%$。`,
            ],
            [
              100 + q - p,
              `This adds the percents with their signs swapped, $100 + ${q} - ${p}$.`,
              `这里把百分数相加，而且符号对调了，$100 + ${q} - ${p}$。`,
            ],
          ],
          [
            [
              ["The factors", "两个因子"],
              [
                `A rise of $${p}\\%$ multiplies by $${f}$, and a fall of $${q}\\%$ multiplies by $${g}$.`,
                `上涨 $${p}\\%$ 就是乘以 $${f}$，下降 $${q}\\%$ 就是乘以 $${g}$。`,
              ],
            ],
            [
              ["Multiply", "相乘"],
              ["The second change applies to the new price, so the factors multiply:", "第二次变化作用于新价格，所以因子相乘："],
              [`${f} \\times ${g} = ${up / 10000}`],
            ],
          ],
          [
            `On a price of $100$: it rises to $${100 + p}$, and $${q}\\%$ of $${100 + p}$ is $${((100 + p) * q) / 100}$, leaving $${up / 100}$, which is $${up / 100}\\%$ of $100$.`,
            `设原价为 $100$：涨到 $${100 + p}$，$${100 + p}$ 的 $${q}\\%$ 是 $${((100 + p) * q) / 100}$，剩下 $${up / 100}$，正是 $100$ 的 $${up / 100}\\%$。`,
          ],
          (v) => [
            `$${v}\\%$ is not $${f} \\times ${g} = ${up / 10000}$ of the original price.`,
            `$${v}\\%$ 不等于原价的 $${f} \\times ${g} = ${up / 10000}$。`,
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
        "A clockwise quarter turn about the origin sends $(a, b)$ to $(b, -a)$. Order matters in a sequence, so apply the rotation first and then add the translation to the new coordinates.\n\nTurning $(2, 5)$ clockwise gives $(5, -2)$; adding $3$ to $x$ and $-1$ to $y$ then gives $(8, -3)$.\n\n> **Watch out.** $(b, -a)$ is the clockwise turn; $(-b, a)$ turns the other way. After the turn, the slide still adds the first number to $x$ and the second to $y$, and skipping the turn just slides the original point.",
        "绕原点顺时针旋转 90 度把 $(a, b)$ 变成 $(b, -a)$。序列中的顺序很重要，所以先旋转，再把平移加到新坐标上。\n\n把 $(2, 5)$ 顺时针旋转得 $(5, -2)$；再给 $x$ 加 $3$、给 $y$ 加 $-1$，得 $(8, -3)$。\n\n> **注意。** $(b, -a)$ 是顺时针旋转；$(-b, a)$ 转的是另一个方向。旋转之后，平移仍然是第一个数加到 $x$ 上、第二个数加到 $y$ 上；跳过旋转就只是平移了原来的点。",
      ],
      (rng) => {
        const [a, b, h, k] = [nz(rng, 9), nz(rng, 9), nz(rng, 6), nz(rng, 6)];
        const correct = `(${b + h}, ${-a + k})`;
        const wrong = [`(${-b + h}, ${a + k})`, `(${a + h}, ${b + k})`, `(${b + k}, ${-a + h})`];
        return reasoned(
          chooseFilled(
            rng,
            [
              `Rotate $(${a}, ${b})$ by $90^{\\circ}$ clockwise about the origin. Then add ${h} to its $x$-coordinate and ${k} to its $y$-coordinate. Where does it end?`,
              `把 $(${a}, ${b})$ 绕原点顺时针旋转 $90^{\\circ}$。然后 $x$ 坐标加 ${h}，$y$ 坐标加 ${k}。它最后在哪里？`,
            ],
            correct,
            wrong,
            walked(
              [
                [
                  ["Rotate", "旋转"],
                  ["A clockwise quarter turn sends $(a, b)$ to $(b, -a)$:", "顺时针旋转 $90^{\\circ}$ 把 $(a, b)$ 变成 $(b, -a)$："],
                  [`(${a}, ${b}) \\to (${b}, ${-a})`],
                ],
                [
                  ["Slide", "平移"],
                  [`Add $${h}$ to $x$ and $${k}$ to $y$:`, `$x$ 加 $${h}$，$y$ 加 $${k}$：`],
                  [`(${b} + ${paren(h)}, ${-a} + ${paren(k)}) = ${correct}`],
                ],
              ],
              [
                `Undo the steps: subtracting the slide gives $(${b}, ${-a})$, and a counterclockwise quarter turn, $(x, y) \\to (-y, x)$, returns $(${a}, ${b})$.`,
                `倒推回去：减去平移得 $(${b}, ${-a})$，再逆时针旋转 $90^{\\circ}$，$(x, y) \\to (-y, x)$，回到 $(${a}, ${b})$。`,
              ],
            ),
          ),
          choiceReasons(
            correct,
            wrong,
            [
              [
                wrong[0]!,
                "This turns counterclockwise, sending $(a, b)$ to $(-b, a)$; clockwise gives $(b, -a)$.",
                "这里是逆时针旋转，把 $(a, b)$ 变成 $(-b, a)$；顺时针应得 $(b, -a)$。",
              ],
              [wrong[1]!, "This slides the original point and skips the rotation.", "这里平移的是原来的点，跳过了旋转。"],
              [
                wrong[2]!,
                `This adds $${k}$ to $x$ and $${h}$ to $y$; the slide adds $${h}$ to $x$ and $${k}$ to $y$.`,
                `这里给 $x$ 加了 $${k}$、给 $y$ 加了 $${h}$；平移应给 $x$ 加 $${h}$、给 $y$ 加 $${k}$。`,
              ],
            ],
            () => [
              `The rotation gives $(${b}, ${-a})$, and adding $${h}$ to $x$ gives $${b + h}$, not this first coordinate.`,
              `旋转得 $(${b}, ${-a})$，$x$ 加 $${h}$ 得 $${b + h}$，不是这个横坐标。`,
            ],
          ),
        );
      },
    ),
  ],
  "reasoning-from-stated-probability-relationships": [
    skill(
      "three-outcomes-with-a-known-share",
      ["Three outcomes with a known share", "已知一份的三个结果"],
      [
        "The probabilities of all outcomes add up to 1. So subtract the known probability from 1, and split what remains according to the stated relationship between the two others.\n\nIf green has probability $\\frac{2}{5}$ and red is $2$ times as likely as blue, then red and blue share $1 - \\frac{2}{5} = \\frac{3}{5}$ in $2 + 1 = 3$ equal parts, so blue is $\\frac{1}{5}$ and red is $\\frac{2}{5}$.\n\n> **Watch out.** Split what remains, $\\frac{3}{5}$, not the whole $1$. Red being $2$ times blue makes $3$ parts, not $2$; and the larger share belongs to red, not blue.",
        "所有结果的概率之和是 1。所以用 1 减去已知概率，再按另外两个结果之间的关系分配剩下的部分。\n\n若绿色的概率是 $\\frac{2}{5}$，红色的可能性是蓝色的 $2$ 倍，那么红色和蓝色共分 $1 - \\frac{2}{5} = \\frac{3}{5}$，分成 $2 + 1 = 3$ 等份，所以蓝色是 $\\frac{1}{5}$，红色是 $\\frac{2}{5}$。\n\n> **注意。** 要分的是剩下的 $\\frac{3}{5}$，不是整个 $1$。红色是蓝色的 $2$ 倍，共 $3$ 份，不是 $2$ 份；较大的那份属于红色，不是蓝色。",
      ],
      (rng) => {
        const d = rng.pick([4, 5, 7, 8, 10, 11, 13]);
        const c = rng.int(1, d - 1);
        const t = rng.int(2, 6);
        const rest = Q.of(d - c, d);
        const blue = Q.of(d - c, d * (t + 1));
        return rationalWhy(
          [
            `A marble is red, blue or green. The probability of green is $${Q.of(c, d).toLatex()}$, and red is ${t} times as likely as blue. What is the probability of blue?`,
            `弹珠是红色、蓝色或绿色。绿色的概率是 $${Q.of(c, d).toLatex()}$，红色的可能性是蓝色的 ${t} 倍。蓝色的概率是多少？`,
          ],
          blue,
          [
            [
              Q.of(t * (d - c), d * (t + 1)),
              `This is the probability of red, which is $${t}$ times that of blue.`,
              `这是红色的概率，它是蓝色的 $${t}$ 倍。`,
            ],
            [
              rest,
              "This is red and blue together; it still has to be split between them.",
              "这是红色和蓝色合起来的概率；还要在两者之间分配。",
            ],
            [
              Q.of(1, t + 1),
              `This splits the whole $1$ into $${t + 1}$ parts; green takes $${Q.of(c, d).toLatex()}$ first, so split only $${rest.toLatex()}$.`,
              `这里把整个 $1$ 分成 $${t + 1}$ 份；绿色先占了 $${Q.of(c, d).toLatex()}$，只能分剩下的 $${rest.toLatex()}$。`,
            ],
          ],
          [
            [
              ["What remains", "剩下的部分"],
              ["Red and blue share what green leaves:", "红色和蓝色分绿色剩下的部分："],
              [`1 - ${Q.of(c, d).toLatex()} = ${rest.toLatex()}`],
            ],
            [
              ["Split it", "分配"],
              [
                `Red is $${t}$ parts and blue $1$ part, $${t + 1}$ parts in all, so blue is:`,
                `红色占 $${t}$ 份，蓝色占 $1$ 份，共 $${t + 1}$ 份，所以蓝色是：`,
              ],
              [`${rest.toLatex()} \\div ${t + 1} = ${blue.toLatex()}`],
            ],
          ],
          [
            `Red is $${t} \\times ${blue.toLatex()} = ${blue.mul(Q.of(t)).toLatex()}$, and $${Q.of(c, d).toLatex()} + ${blue.mul(Q.of(t)).toLatex()} + ${blue.toLatex()} = 1$.`,
            `红色是 $${t} \\times ${blue.toLatex()} = ${blue.mul(Q.of(t)).toLatex()}$，而 $${Q.of(c, d).toLatex()} + ${blue.mul(Q.of(t)).toLatex()} + ${blue.toLatex()} = 1$。`,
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
        "The inequality $|x - a| \\le k$ describes all numbers within $k$ of $a$. That is $k$ integers on each side plus $a$ itself, and a strict inequality leaves out the two end points.\n\n$|x - 4| \\le 3$ holds for the integers from $1$ to $7$, which is $3 + 1 + 3 = 7$ of them; $|x - 4| < 3$ leaves out $1$ and $7$, so $5$ remain.\n\n> **Watch out.** Count $a$ itself as well as the $k$ integers on each side. With $\\le$ the end points count; with $<$ they do not, and there are two of them, one on each side.",
        "不等式 $|x - a| \\le k$ 表示与 $a$ 距离不超过 $k$ 的所有数。两边各有 $k$ 个整数，再加上 $a$ 本身；严格不等式则去掉两个端点。\n\n$|x - 4| \\le 3$ 对从 $1$ 到 $7$ 的整数成立，共 $3 + 1 + 3 = 7$ 个；$|x - 4| < 3$ 去掉 $1$ 和 $7$，剩 $5$ 个。\n\n> **注意。** 除了两边各 $k$ 个整数，还要算上 $a$ 本身。用 $\\le$ 时端点算在内；用 $<$ 时不算，而且端点有两个，两边各一个。",
      ],
      (rng) => {
        const a = nz(rng, 15);
        const k = rng.int(2, 20);
        const closed = rng.bool();
        const [lo, hi] = closed ? [a - k, a + k] : [a - k + 1, a + k - 1];
        const n = closed ? 2 * k + 1 : 2 * k - 1;
        return wholeWhy(
          [
            `How many integers $x$ satisfy $|x ${a < 0 ? "+" : "-"} ${Math.abs(a)}| ${closed ? "\\le" : "<"} ${k}$?`,
            `有多少个整数 $x$ 满足 $|x ${a < 0 ? "+" : "-"} ${Math.abs(a)}| ${closed ? "\\le" : "<"} ${k}$？`,
          ],
          n,
          [
            [
              2 * k,
              closed
                ? `This counts $${k}$ integers on each side but forgets $${a}$ itself.`
                : `This leaves out only one of the two end points; $${a - k}$ and $${a + k}$ both fail the strict inequality.`,
              closed
                ? `这里两边各数了 $${k}$ 个整数，却漏掉了 $${a}$ 本身。`
                : `这里只去掉了一个端点；$${a - k}$ 和 $${a + k}$ 都不满足严格不等式。`,
            ],
            [
              closed ? 2 * k - 1 : 2 * k + 1,
              closed
                ? `This leaves out the end points $${a - k}$ and $${a + k}$, but $\\le$ includes them.`
                : `This keeps the end points $${a - k}$ and $${a + k}$, but $<$ leaves them out.`,
              closed
                ? `这里去掉了端点 $${a - k}$ 和 $${a + k}$，但 $\\le$ 包括它们。`
                : `这里保留了端点 $${a - k}$ 和 $${a + k}$，但 $<$ 不包括它们。`,
            ],
            [k, `This counts one side of $${a}$ only; the integers lie on both sides.`, `这里只数了 $${a}$ 的一侧；整数分布在两侧。`],
          ],
          [
            [
              ["The range", "范围"],
              [
                `The distance from $x$ to $${a}$ is ${closed ? "at most" : "less than"} $${k}$, so the integers run from $${lo}$ to $${hi}$.`,
                `$x$ 到 $${a}$ 的距离${closed ? "不超过" : "小于"} $${k}$，所以这些整数从 $${lo}$ 到 $${hi}$。`,
              ],
            ],
            [["Count", "计数"], ["Count from one end to the other:", "从一端数到另一端："], [`${hi} - ${paren(lo)} + 1 = ${n}`]],
          ],
          [
            `$${a}$ itself and $${closed ? k : k - 1}$ integers on each side give $${closed ? k : k - 1} + 1 + ${closed ? k : k - 1} = ${n}$.`,
            `$${a}$ 本身加上两侧各 $${closed ? k : k - 1}$ 个整数，共 $${closed ? k : k - 1} + 1 + ${closed ? k : k - 1} = ${n}$ 个。`,
          ],
          (v) => [
            `$${v}$ is too many: only the integers from $${lo}$ to $${hi}$ qualify.`,
            `$${v}$ 太多了：只有从 $${lo}$ 到 $${hi}$ 的整数符合。`,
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
        "A pace in minutes per mile is the upside-down form of a speed. So multiply it by the distance to get the total minutes, and divide by 60 to express the answer in hours.\n\nAt $5$ minutes per mile, $36$ miles take $36 \\times 5 = 180$ minutes, which is $180 \\div 60 = 3$ hours.\n\n> **Watch out.** A pace is not a speed: dividing the miles by the pace, $36 \\div 5$, gives no meaningful time. And $180$ counts minutes; the question asks for hours.",
        "以每英里分钟数表示的配速是速度的倒数形式。所以乘路程得到总分钟数，再除以 60 用小时表示。\n\n配速每英里 $5$ 分钟时，$36$ 英里要 $36 \\times 5 = 180$ 分钟，即 $180 \\div 60 = 3$ 小时。\n\n> **注意。** 配速不是速度：用英里数除以配速，$36 \\div 5$，得不到有意义的时间。$180$ 是分钟数；题目问的是小时。",
      ],
      (rng) => {
        const m = rng.pick([4, 5, 6, 8, 10, 12, 15]);
        const h = rng.int(1, 9);
        const d = (60 * h) / m;
        const miles = d;
        const hours = (miles * m) / 60;
        const near = (v: number) =>
          [
            `$${v}$ hours is $${60 * v}$ minutes, but the ride takes $${miles * m}$ minutes.`,
            `$${v}$ 小时是 $${60 * v}$ 分钟，但骑行要用 $${miles * m}$ 分钟。`,
          ] as const;
        return wholeWhy(
          [
            `A cyclist keeps a pace of ${m} minutes per mile. How many hours does it take to ride ${miles} miles?`,
            `骑行者保持每英里 ${m} 分钟的配速。骑 ${miles} 英里要多少小时？`,
          ],
          hours,
          [
            [miles * m, `This is the time in minutes; divide by $60$ to get hours.`, `这是以分钟计的时间；要除以 $60$ 才是小时。`],
            [
              Math.floor(miles / m),
              `This divides the miles by the pace, but a pace is minutes per mile, so multiply the miles by it.`,
              `这里用英里数除以配速；配速是每英里的分钟数，应该用英里数乘以它。`,
            ],
            [hours + 1, ...near(hours + 1)],
          ],
          [
            [
              ["The minutes", "分钟数"],
              [`Each of the $${miles}$ miles takes $${m}$ minutes:`, `$${miles}$ 英里每英里用 $${m}$ 分钟：`],
              [`${miles} \\times ${m} = ${miles * m}`],
            ],
            [["The hours", "小时数"], ["Each hour is $60$ minutes:", "每小时 $60$ 分钟："], [`${miles * m} \\div 60 = ${hours}`]],
          ],
          [
            `A pace of $${m}$ minutes per mile is $60 \\div ${m} = ${60 / m}$ miles per hour, and $${60 / m} \\times ${hours} = ${miles}$ miles.`,
            `配速每英里 $${m}$ 分钟就是每小时 $60 \\div ${m} = ${60 / m}$ 英里，而 $${60 / m} \\times ${hours} = ${miles}$ 英里。`,
          ],
          near,
        );
      },
    ),
  ],
  "reasoning-with-multi-stage-fractional-amounts": [
    skill(
      "the-fraction-of-the-original-left",
      ["The fraction of the original left", "剩余占原来的几分之几"],
      [
        "Even without a starting amount, the fraction left can be found. Each stage keeps one minus its fraction of what was there, so multiply those kept fractions together.\n\nSpending $\\frac{1}{3}$ keeps $\\frac{2}{3}$, and then spending $\\frac{1}{4}$ of the rest keeps $\\frac{3}{4}$ of it, so $\\frac{2}{3} \\times \\frac{3}{4} = \\frac{1}{2}$ of the money is left.\n\n> **Watch out.** Multiply the fractions kept, not the fractions spent: $\\frac{1}{3} \\times \\frac{1}{4}$ is not what is left. And the second fraction is of the remainder, so do not stop after the first stage.",
        "即使没有起始数量，也能求出剩余的比例。每一阶段保留的是当时数量的一减去该分数，所以把这些保留的分数相乘。\n\n花掉 $\\frac{1}{3}$ 保留 $\\frac{2}{3}$，再花掉剩下的 $\\frac{1}{4}$，保留其中的 $\\frac{3}{4}$，所以剩下 $\\frac{2}{3} \\times \\frac{3}{4} = \\frac{1}{2}$。\n\n> **注意。** 要乘保留的分数，不是花掉的分数：$\\frac{1}{3} \\times \\frac{1}{4}$ 不是剩下的部分。第二个分数是对剩余部分而言的，不要在第一阶段就停下。",
      ],
      (rng) => {
        const b = rng.int(2, 9);
        const a = rng.int(1, b - 1);
        const d = rng.int(2, 9);
        const c = rng.int(1, d - 1);
        const [k1, k2] = [Q.of(b - a, b), Q.of(d - c, d)];
        const left = Q.of((b - a) * (d - c), b * d);
        return rationalWhy(
          [
            `Someone spends $${Q.of(a, b).toLatex()}$ of their money, and then $${Q.of(c, d).toLatex()}$ of what remains. What fraction of the original money is left?`,
            `某人花掉钱的 $${Q.of(a, b).toLatex()}$，再花掉剩下的 $${Q.of(c, d).toLatex()}$。还剩原来的几分之几？`,
          ],
          left,
          [
            [
              Q.of(a * c, b * d),
              "This multiplies the fractions spent; what is left is the product of the fractions kept.",
              "这里把花掉的分数相乘了；剩下的是保留的分数之积。",
            ],
            [
              Q.of(Math.max(a * d + c * b, 1), 2 * b * d + 1),
              `This is not built from the fractions kept, $${k1.toLatex()}$ and $${k2.toLatex()}$; multiply them to find what is left.`,
              `这不是由保留的分数 $${k1.toLatex()}$ 和 $${k2.toLatex()}$ 得来的；把它们相乘才是剩下的部分。`,
            ],
            [
              k1,
              `This is what is left after the first stage only; the second spending takes $${Q.of(c, d).toLatex()}$ of it.`,
              `这只是第一阶段后剩下的；第二次又花掉了其中的 $${Q.of(c, d).toLatex()}$。`,
            ],
          ],
          [
            [
              ["The fractions kept", "保留的分数"],
              [
                `Spending $${Q.of(a, b).toLatex()}$ keeps $${k1.toLatex()}$, and spending $${Q.of(c, d).toLatex()}$ of the rest keeps $${k2.toLatex()}$ of it.`,
                `花掉 $${Q.of(a, b).toLatex()}$ 保留 $${k1.toLatex()}$；再花掉剩下的 $${Q.of(c, d).toLatex()}$，保留其中的 $${k2.toLatex()}$。`,
              ],
            ],
            [
              ["Multiply", "相乘"],
              ["The second fraction is of the first remainder:", "第二个分数是对第一次剩余而言的："],
              [`${k1.toLatex()} \\times ${k2.toLatex()} = ${left.toLatex()}`],
            ],
          ],
          [
            `Start with $${b * d}$ dollars: spending $${a * d}$ leaves $${(b - a) * d}$, spending $${Q.of(c, d).toLatex()}$ of that, $${(b - a) * c}$, leaves $${(b - a) * (d - c)}$, and $\\frac{${(b - a) * (d - c)}}{${b * d}} = ${left.toLatex()}$.`,
            `设开始有 $${b * d}$ 美元：花掉 $${a * d}$ 剩 $${(b - a) * d}$；再花掉其中的 $${Q.of(c, d).toLatex()}$，即 $${(b - a) * c}$，剩 $${(b - a) * (d - c)}$；而 $\\frac{${(b - a) * (d - c)}}{${b * d}} = ${left.toLatex()}$。`,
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
        "To solve a composition equation, undo the outer function first, which tells you what the inner function must equal. Then undo the inner function to find the original input.\n\nWith $f(x) = 2x + 1$ and $g(x) = 3x - 4$, solving $f(g(x)) = 11$: first $2u + 1 = 11$ gives $u = 5$, so $g(x) = 5$; then $3x - 4 = 5$ gives $x = 3$.\n\n> **Watch out.** $5$ is the value $g(x)$ must take, not the answer; undo $g$ as well. Undo the outer function first: the equation is about $f$ applied to $g(x)$.",
        "解复合方程时，先还原外层函数，就知道内层函数应该等于多少。再还原内层函数，得到原来的输入。\n\n设 $f(x) = 2x + 1$，$g(x) = 3x - 4$，解 $f(g(x)) = 11$：先由 $2u + 1 = 11$ 得 $u = 5$，所以 $g(x) = 5$；再由 $3x - 4 = 5$ 得 $x = 3$。\n\n> **注意。** $5$ 是 $g(x)$ 要取的值，不是答案；还要还原 $g$。先还原外层函数：方程说的是 $f$ 作用在 $g(x)$ 上。",
      ],
      (rng) => {
        const a = rng.int(2, 6);
        const b = nz(rng, 9);
        const c = rng.int(2, 6);
        const d = nz(rng, 9);
        const x = nz(rng, 9);
        const inner = c * x + d;
        const target = a * inner + b;
        const near = (v: number) =>
          [
            `At $x = ${v}$, $g(${v}) = ${c * v + d}$ and $f(${c * v + d}) = ${a * (c * v + d) + b}$, not $${target}$.`,
            `$x = ${v}$ 时，$g(${v}) = ${c * v + d}$，$f(${c * v + d}) = ${a * (c * v + d) + b}$，不等于 $${target}$。`,
          ] as const;
        return wholeWhy(
          [
            `If $f(x) = ${a}x${signed(b)}$ and $g(x) = ${c}x${signed(d)}$, for what value of $x$ is $f(g(x)) = ${a * inner + b}$?`,
            `若 $f(x) = ${a}x${signed(b)}$，$g(x) = ${c}x${signed(d)}$，$x$ 为何值时 $f(g(x)) = ${a * inner + b}$？`,
          ],
          x,
          [
            [
              inner,
              `This is the value $g(x)$ must take; undo $g$ as well to find $x$.`,
              `这是 $g(x)$ 要取的值；还要还原 $g$ 才能求出 $x$。`,
            ],
            [a * x + b, ...near(a * x + b)],
            [-x, ...near(-x)],
          ],
          [
            [
              ["Undo the outer function", "还原外层函数"],
              [`Write $u = g(x)$. Then $f(u) = ${target}$ means:`, `设 $u = g(x)$。则 $f(u) = ${target}$ 即：`],
              [`${a}u${signed(b)} = ${target}`, `u = ${inner}`],
            ],
            [
              ["Undo the inner function", "还原内层函数"],
              [`Now $g(x) = ${inner}$:`, `现在 $g(x) = ${inner}$：`],
              [`${c}x${signed(d)} = ${inner}`, `x = ${x}`],
            ],
          ],
          [
            `$g(${x}) = ${c} \\times ${paren(x)}${signed(d)} = ${inner}$, and $f(${inner}) = ${a} \\times ${paren(inner)}${signed(b)} = ${target}$.`,
            `$g(${x}) = ${c} \\times ${paren(x)}${signed(d)} = ${inner}$，$f(${inner}) = ${a} \\times ${paren(inner)}${signed(b)} = ${target}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "reasoning-with-trigonometric-identities": [
    skill(
      "secant-squared-from-the-tangent",
      ["Secant squared from the tangent", "由正切求正割的平方"],
      [
        "Dividing the Pythagorean identity by the square of cosine gives $1 + \\tan^{2}\\theta = \\sec^{2}\\theta$. So the tangent alone fixes the square of the secant, whatever the quadrant.\n\nIf $\\tan\\theta = -\\frac{3}{4}$, then $\\sec^{2}\\theta = 1 + \\frac{9}{16} = \\frac{25}{16}$.\n\n> **Watch out.** Add $1$ to the square of the tangent; $\\frac{9}{16}$ alone is $\\tan^{2}\\theta$. The secant is $\\frac{1}{\\cos\\theta}$, so $\\sec^{2}\\theta \\ge 1$: $\\frac{16}{25}$ is $\\cos^{2}\\theta$, and $\\frac{5}{4}$ has not been squared.",
        "把毕达哥拉斯恒等式除以余弦的平方，得到 $1 + \\tan^{2}\\theta = \\sec^{2}\\theta$。所以只由正切就能确定正割的平方，与象限无关。\n\n若 $\\tan\\theta = -\\frac{3}{4}$，则 $\\sec^{2}\\theta = 1 + \\frac{9}{16} = \\frac{25}{16}$。\n\n> **注意。** 要在正切的平方上加 $1$；单独的 $\\frac{9}{16}$ 是 $\\tan^{2}\\theta$。正割是 $\\frac{1}{\\cos\\theta}$，所以 $\\sec^{2}\\theta \\ge 1$：$\\frac{16}{25}$ 是 $\\cos^{2}\\theta$，而 $\\frac{5}{4}$ 还没有平方。",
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
        const sec2 = Q.of(c * c, h * h);
        return rationalWhy(
          [
            `If $\\tan\\theta = ${sign}\\frac{${o}}{${h}}$, what is the value of $\\sec^{2}\\theta$?`,
            `若 $\\tan\\theta = ${sign}\\frac{${o}}{${h}}$，$\\sec^{2}\\theta$ 的值是多少？`,
          ],
          sec2,
          [
            [
              Q.of(h * h, c * c),
              "This is $\\cos^{2}\\theta$, the reciprocal; the secant is $\\frac{1}{\\cos\\theta}$, so $\\sec^{2}\\theta \\ge 1$.",
              "这是 $\\cos^{2}\\theta$，是倒数；正割是 $\\frac{1}{\\cos\\theta}$，所以 $\\sec^{2}\\theta \\ge 1$。",
            ],
            [Q.of(c, h), `This is $|\\sec\\theta|$, not yet squared.`, `这是 $|\\sec\\theta|$，还没有平方。`],
            [Q.of(o * o, h * h), "This is $\\tan^{2}\\theta$; add $1$ to it.", "这是 $\\tan^{2}\\theta$；还要加 $1$。"],
          ],
          [
            [
              ["Square the tangent", "正切平方"],
              ["The sign disappears when squaring:", "平方后符号消失："],
              [`\\tan^{2}\\theta = \\left(${sign}\\frac{${o}}{${h}}\\right)^{2} = \\frac{${o * o}}{${h * h}}`],
            ],
            [
              ["Add one", "加一"],
              ["By $1 + \\tan^{2}\\theta = \\sec^{2}\\theta$:", "由 $1 + \\tan^{2}\\theta = \\sec^{2}\\theta$："],
              [`\\sec^{2}\\theta = 1 + \\frac{${o * o}}{${h * h}} = \\frac{${c * c}}{${h * h}}`],
            ],
          ],
          [
            `In a right triangle with legs $${o}$ and $${h}$ the hypotenuse is $\\sqrt{${o * o} + ${h * h}} = ${c}$, so $|\\sec\\theta| = \\frac{${c}}{${h}}$ and its square is $${sec2.toLatex()}$.`,
            `直角边为 $${o}$ 和 $${h}$ 的直角三角形，斜边是 $\\sqrt{${o * o} + ${h * h}} = ${c}$，所以 $|\\sec\\theta| = \\frac{${c}}{${h}}$，平方是 $${sec2.toLatex()}$。`,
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
        "Repeated division by the base gives the digits as remainders, starting with the last one. Add these remainders to find the digit sum, which generally differs from one base to another.\n\nFor $19$ in base $3$: $19 = 3 \\times 6 + 1$, $6 = 3 \\times 2 + 0$, $2 = 3 \\times 0 + 2$, so the digits are $2, 0, 1$, since $19 = 2 \\times 9 + 0 \\times 3 + 1$, and their sum is $3$.\n\n> **Watch out.** Add the digits, not count them: $19$ has three digits in base $3$, but their sum is $3$ only by chance. Every digit must be less than the base, and a remainder of $0$ is still a digit.",
        "反复除以底数，余数就是各位数字，从最后一位开始。把这些余数相加得到数字和，不同进制的数字和一般不同。\n\n把 $19$ 写成三进制：$19 = 3 \\times 6 + 1$，$6 = 3 \\times 2 + 0$，$2 = 3 \\times 0 + 2$，所以各位数字是 $2, 0, 1$，因为 $19 = 2 \\times 9 + 0 \\times 3 + 1$，数字和是 $3$。\n\n> **注意。** 要把数字相加，不是数有几位：$19$ 在三进制中有三位，数字和恰好也是 $3$ 只是巧合。每位数字都要小于底数，余数 $0$ 也是一位数字。",
      ],
      (rng) => {
        const b = rng.int(2, 7);
        const n = rng.int(20, 300);
        const digits: number[] = [];
        for (let v = n; v > 0; v = Math.floor(v / b)) digits.unshift(v % b);
        const sum = digits.reduce((s, x) => s + x, 0);
        const divisions: string[] = [];
        for (let v = n; v > 0; v = Math.floor(v / b)) divisions.push(`${v} = ${b} \\times ${Math.floor(v / b)} + ${v % b}`);
        const power = (e: number) => (e === 0 ? "" : e === 1 ? ` \\times ${b}` : ` \\times ${b}^{${e}}`);
        const expansion = digits.map((x, i) => `${x}${power(digits.length - 1 - i)}`).join(" + ");
        const near = (v: number) =>
          [
            `$${v}$ is not the sum of the digits ${digits.map((x) => `$${x}$`).join(", ")}.`,
            `$${v}$ 不是各位数字 ${digits.map((x) => `$${x}$`).join("、")} 之和。`,
          ] as const;
        return wholeWhy(
          [
            `Write ${n} using powers of ${b}, with digits less than ${b}. What is the sum of its digits?`,
            `用 ${b} 的幂表示 ${n}，各位数字小于 ${b}。各位数字之和是多少？`,
          ],
          sum,
          [
            [
              digits.length,
              `This counts the digits; there are $${digits.length}$ of them, but the question asks for their sum.`,
              `这里数的是位数；共有 $${digits.length}$ 位，但题目问的是数字之和。`,
            ],
            [sum + 1, ...near(sum + 1)],
            [sum + b, ...near(sum + b)],
          ],
          [
            [
              ["Divide by the base", "除以底数"],
              [
                `Divide by $${b}$ again and again; the remainders are the digits, last digit first:`,
                `反复除以 $${b}$；余数就是各位数字，先得到最后一位：`,
              ],
              divisions,
            ],
            [
              ["Add the digits", "数字相加"],
              [
                `Read the remainders from the bottom up: the digits are ${digits.map((x) => `$${x}$`).join(", ")}, and`,
                `从下往上读余数：各位数字是 ${digits.map((x) => `$${x}$`).join("、")}，而`,
              ],
              [`${digits.join(" + ")} = ${sum}`],
            ],
          ],
          [`$${expansion} = ${n}$, and every digit is less than $${b}$.`, `$${expansion} = ${n}$，而且每位数字都小于 $${b}$。`],
          near,
        );
      },
    ),
  ],
  "recovering-lengths-from-similarity-descriptions": [
    skill(
      "a-height-from-a-shadow",
      ["A height from a shadow", "由影子求高度"],
      [
        "Sunlight strikes nearby objects at the same angle, so objects and their shadows form similar triangles. The ratio of height to shadow is the same for both, which gives one proportion to solve.\n\nA $6$ ft pole with a $2$ ft shadow is $3$ times as tall as its shadow, so a tree with a $9$ ft shadow is $3 \\times 9 = 27$ ft tall.\n\n> **Watch out.** Similar triangles scale by multiplying, not adding: the tree is not $6 + 9$ ft tall. Use the ratio of height to shadow, $3$, and apply it to the tree's shadow.",
        "阳光以相同角度照射附近的物体，所以物体和影子构成相似三角形。两者高度与影子的比相同，由此得到一个比例式。\n\n$6$ 英尺高的杆子影子长 $2$ 英尺，高度是影子的 $3$ 倍，所以影子长 $9$ 英尺的树高 $3 \\times 9 = 27$ 英尺。\n\n> **注意。** 相似三角形按乘法缩放，不是加法：树高不是 $6 + 9$ 英尺。要用高度与影子的比 $3$，再作用到树的影子上。",
      ],
      (rng) => {
        const r = rng.int(2, 6);
        const s = rng.int(2, 6);
        const t = rng.int(3, 15);
        return wholeWhy(
          [
            `A pole ${r * s} ft tall casts a shadow ${s} ft long. At the same time, a tree casts a shadow ${t} ft long. How tall is the tree, in feet?`,
            `高 ${r * s} 英尺的杆子投下 ${s} 英尺长的影子。同一时刻，一棵树的影子长 ${t} 英尺。树高多少英尺？`,
          ],
          r * t,
          [
            [
              r * s + t,
              `This adds the tree's shadow to the pole's height; similar triangles scale by multiplying.`,
              `这里把树的影子加到杆子的高度上；相似三角形按乘法缩放。`,
            ],
            [
              s * t,
              `This multiplies the two shadows; multiply the tree's shadow by the ratio of height to shadow, $${r}$.`,
              `这里把两个影子相乘了；应该用树的影子乘以高度与影子的比 $${r}$。`,
            ],
            [
              t + r,
              `This adds the ratio $${r}$ to the shadow; the height is $${r}$ times the shadow.`,
              `这里把比 $${r}$ 加到影子上；高度是影子的 $${r}$ 倍。`,
            ],
          ],
          [
            [
              ["The ratio", "比"],
              ["For the pole, height over shadow is:", "对杆子，高度与影子的比是："],
              [`\\frac{${r * s}}{${s}} = ${r}`],
            ],
            [
              ["The tree", "树"],
              ["The tree's height has the same ratio to its shadow:", "树的高度与影子的比相同："],
              [`${r} \\times ${t} = ${r * t}`],
            ],
          ],
          [
            `$\\frac{${r * s}}{${s}} = \\frac{${r * t}}{${t}} = ${r}$, so the two triangles have the same shape.`,
            `$\\frac{${r * s}}{${s}} = \\frac{${r * t}}{${t}} = ${r}$，所以两个三角形形状相同。`,
          ],
          (v) => [
            `$\\frac{${v}}{${t}}$ is not $${r}$, the pole's ratio of height to shadow.`,
            `$\\frac{${v}}{${t}}$ 不等于杆子的高度与影子之比 $${r}$。`,
          ],
        );
      },
    ),
  ],
  "recovering-measures-from-central-angles": [
    skill(
      "the-area-of-a-sector",
      ["The area of a sector", "扇形的面积"],
      [
        "A sector takes the same fraction of the area as its central angle takes of 360 degrees. So multiply the area of the circle by the central angle over 360.\n\nIn a circle of radius $6$, a $60^{\\circ}$ sector is $\\frac{60}{360} = \\frac{1}{6}$ of the area $36\\pi$, so it is $6\\pi$.\n\n> **Watch out.** $36\\pi$ is the whole circle. The sector's share of the area uses $\\pi r^{2}$, not the circumference $2\\pi r$, which gives an arc length instead.",
        "扇形占圆面积的比例，等于它的圆心角占 360 度的比例。所以用圆的面积乘圆心角除以 360。\n\n半径为 $6$ 的圆中，$60^{\\circ}$ 的扇形占面积 $36\\pi$ 的 $\\frac{60}{360} = \\frac{1}{6}$，所以是 $6\\pi$。\n\n> **注意。** $36\\pi$ 是整个圆的面积。扇形按比例分的是面积 $\\pi r^{2}$，不是周长 $2\\pi r$；后者得到的是弧长。",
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
        const arc = (2 * usable) / part === Math.floor((2 * usable) / part);
        const near = (v: number) =>
          [
            `$${v}\\pi$ is not $\\frac{1}{${part}}$ of the circle's area $${usable * usable}\\pi$.`,
            `$${v}\\pi$ 不是圆面积 $${usable * usable}\\pi$ 的 $\\frac{1}{${part}}$。`,
          ] as const;
        return wholeWhy(
          [
            `A sector of a circle of radius ${usable} has a central angle of $${angle}^{\\circ}$. Its area is $k\\pi$. What is $k$?`,
            `半径为 ${usable} 的圆中，一个扇形的圆心角是 $${angle}^{\\circ}$。面积是 $k\\pi$。$k$ 是多少？`,
          ],
          area,
          [
            [
              usable * usable,
              `This is the area of the whole circle; the sector is only $\\frac{1}{${part}}$ of it.`,
              `这是整个圆的面积；扇形只占它的 $\\frac{1}{${part}}$。`,
            ],
            arc
              ? [
                  (2 * usable) / part,
                  `This takes $\\frac{1}{${part}}$ of the circumference $${2 * usable}\\pi$, which is the arc length, not the area.`,
                  `这里取的是周长 $${2 * usable}\\pi$ 的 $\\frac{1}{${part}}$，那是弧长，不是面积。`,
                ]
              : [area + 1, ...near(area + 1)],
            [
              area * 2,
              `This is $\\frac{2}{${part}}$ of the circle, twice the sector; a $${angle}^{\\circ}$ angle is $\\frac{1}{${part}}$ of $360^{\\circ}$.`,
              `这是圆的 $\\frac{2}{${part}}$，是扇形的两倍；$${angle}^{\\circ}$ 是 $360^{\\circ}$ 的 $\\frac{1}{${part}}$。`,
            ],
          ],
          [
            [
              ["The fraction of the circle", "占圆的几分之几"],
              ["The central angle out of $360^{\\circ}$:", "圆心角占 $360^{\\circ}$ 的比例："],
              [`\\frac{${angle}}{360} = \\frac{1}{${part}}`],
            ],
            [
              ["The area", "面积"],
              [
                `The circle's area is $\\pi \\times ${usable}^{2} = ${usable * usable}\\pi$, so the sector is:`,
                `圆的面积是 $\\pi \\times ${usable}^{2} = ${usable * usable}\\pi$，所以扇形是：`,
              ],
              [`\\frac{${usable * usable}\\pi}{${part}} = ${area}\\pi`],
            ],
          ],
          [
            `$${part}$ such sectors fill the circle: $${part} \\times ${area}\\pi = ${usable * usable}\\pi$, and $${part} \\times ${angle}^{\\circ} = 360^{\\circ}$.`,
            `$${part}$ 个这样的扇形拼成整个圆：$${part} \\times ${area}\\pi = ${usable * usable}\\pi$，而 $${part} \\times ${angle}^{\\circ} = 360^{\\circ}$。`,
          ],
          near,
        );
      },
    ),
  ],
  "recovering-measures-of-squares-and-rectangles": [
    skill(
      "a-square-from-its-diagonal",
      ["A square from its diagonal", "由对角线求正方形"],
      [
        "The diagonal of a square is the side times root two. So a diagonal written with root two gives the side directly, and squaring the side gives the area.\n\nA square with diagonal $5\\sqrt{2}$ has side $5$, because $\\sqrt{5^{2} + 5^{2}} = 5\\sqrt{2}$, so its area is $5^{2} = 25$.\n\n> **Watch out.** Square the side, not the diagonal: $(5\\sqrt{2})^{2} = 50$ is twice the area. And $4 \\times 5 = 20$ is the perimeter, not the area.",
        "正方形的对角线是边长乘根号二。所以用根号二表示的对角线直接给出边长，把边长平方就得到面积。\n\n对角线为 $5\\sqrt{2}$ 的正方形边长是 $5$，因为 $\\sqrt{5^{2} + 5^{2}} = 5\\sqrt{2}$，所以面积是 $5^{2} = 25$。\n\n> **注意。** 要把边长平方，不是把对角线平方：$(5\\sqrt{2})^{2} = 50$ 是面积的两倍。而 $4 \\times 5 = 20$ 是周长，不是面积。",
      ],
      (rng) => {
        const s = rng.int(2, 30);
        return wholeWhy(
          [`A square has a diagonal of length $${s}\\sqrt{2}$. What is its area?`, `正方形的对角线长 $${s}\\sqrt{2}$。它的面积是多少？`],
          s * s,
          [
            [
              2 * s * s,
              `This squares the diagonal, $(${s}\\sqrt{2})^{2} = ${2 * s * s}$, which is twice the area.`,
              `这里把对角线平方了，$(${s}\\sqrt{2})^{2} = ${2 * s * s}$，是面积的两倍。`,
            ],
            [
              4 * s,
              `This is $4 \\times ${s}$, the perimeter; the area is the side squared.`,
              `这是 $4 \\times ${s}$，即周长；面积是边长的平方。`,
            ],
            [s, `This is the side; square it to get the area.`, `这是边长；要把它平方才是面积。`],
          ],
          [
            [
              ["The side", "边长"],
              [`The diagonal is the side times $\\sqrt{2}$, so the side is $${s}$:`, `对角线是边长乘 $\\sqrt{2}$，所以边长是 $${s}$：`],
              [`${s}\\sqrt{2} \\div \\sqrt{2} = ${s}`],
            ],
            [["The area", "面积"], ["Square the side:", "把边长平方："], [`${s}^{2} = ${s * s}`]],
          ],
          [
            `$\\sqrt{${s}^{2} + ${s}^{2}} = \\sqrt{${2 * s * s}} = ${s}\\sqrt{2}$, the given diagonal.`,
            `$\\sqrt{${s}^{2} + ${s}^{2}} = \\sqrt{${2 * s * s}} = ${s}\\sqrt{2}$，正是给出的对角线。`,
          ],
          (v) => [`$${v}$ is not $${s}^{2}$, the side squared.`, `$${v}$ 不等于边长的平方 $${s}^{2}$。`],
        );
      },
    ),
  ],
  "recovering-solid-measures-from-diagrams": [
    skill(
      "a-cone-with-its-height-missing",
      ["A cone with its height missing", "缺高的圆锥"],
      [
        "The volume of a cone is $\\frac{1}{3}\\pi$ times the square of the radius times the height. So multiply the volume by 3, divide by the square of the radius, and $\\pi$ cancels.\n\nA cone with radius $2$ and volume $8\\pi$: $3 \\times 8 = 24$, and $24 \\div 2^{2} = 6$, so the height is $6$.\n\n> **Watch out.** Undo both parts of the formula: forgetting the $3$ gives $2$, a third of the height, and dividing by the radius once instead of by its square gives $12$.",
        "圆锥的体积是 $\\frac{1}{3}\\pi$ 乘半径的平方再乘高。所以把体积乘 3，除以半径的平方，$\\pi$ 就约去了。\n\n半径为 $2$、体积为 $8\\pi$ 的圆锥：$3 \\times 8 = 24$，$24 \\div 2^{2} = 6$，所以高是 $6$。\n\n> **注意。** 公式的两部分都要还原：忘了乘 $3$ 会得到 $2$，只是高的三分之一；只除以一次半径而不是半径的平方会得到 $12$。",
      ],
      (rng) => {
        const r = rng.int(2, 10);
        const h = 3 * rng.int(1, 10);
        const v = (r * r * h) / 3;
        return wholeWhy(
          [
            `A cone has radius ${r} and volume $${(r * r * h) / 3}\\pi$. What is its height?`,
            `圆锥的半径是 ${r}，体积是 $${(r * r * h) / 3}\\pi$。它的高是多少？`,
          ],
          h,
          [
            [
              h / 3,
              `This divides by $${r}^{2}$ but forgets to multiply by $3$ to undo the one third.`,
              `这里除以了 $${r}^{2}$，但忘了乘 $3$ 来消去三分之一。`,
            ],
            [
              r * h,
              `This divides by the radius $${r}$ once, not by its square $${r * r}$.`,
              `这里只除以了一次半径 $${r}$，而不是半径的平方 $${r * r}$。`,
            ],
            [
              h + r,
              `A height of $${h + r}$ gives a volume of $\\frac{1}{3}\\pi \\times ${r}^{2} \\times ${h + r}$, which is not $${v}\\pi$.`,
              `高为 $${h + r}$ 时体积是 $\\frac{1}{3}\\pi \\times ${r}^{2} \\times ${h + r}$，不等于 $${v}\\pi$。`,
            ],
          ],
          [
            [
              ["Undo the one third", "消去三分之一"],
              ["Multiply the volume by $3$; the $\\pi$ cancels:", "把体积乘 $3$；$\\pi$ 约去："],
              [`3 \\times ${v} = ${r * r * h}`],
            ],
            [
              ["Divide by the squared radius", "除以半径的平方"],
              [`The radius squared is $${r}^{2} = ${r * r}$, so:`, `半径的平方是 $${r}^{2} = ${r * r}$，所以：`],
              [`${r * r * h} \\div ${r * r} = ${h}`],
            ],
          ],
          [
            `$\\frac{1}{3}\\pi \\times ${r}^{2} \\times ${h} = ${v}\\pi$, the given volume.`,
            `$\\frac{1}{3}\\pi \\times ${r}^{2} \\times ${h} = ${v}\\pi$，正是给出的体积。`,
          ],
          (x) => [
            `A height of $${x}$ gives a volume of $\\frac{1}{3}\\pi \\times ${r}^{2} \\times ${x}$, which is not $${v}\\pi$.`,
            `高为 $${x}$ 时体积是 $\\frac{1}{3}\\pi \\times ${r}^{2} \\times ${x}$，不等于 $${v}\\pi$。`,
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
        "The vertices give $a$, the foci give $c$, and $c^{2} = a^{2} + b^{2}$ gives $b$. For a hyperbola opening left and right, the asymptotes have slopes $\\pm\\frac{b}{a}$.\n\nWith vertices $(\\pm 3, 0)$ and foci $(\\pm 5, 0)$: $a = 3$, $c = 5$, $b^{2} = 25 - 9 = 16$, so $b = 4$ and the slope is $\\frac{4}{3}$.\n\n> **Watch out.** The focus distance $c$ is not $b$; find $b$ from $c^{2} = a^{2} + b^{2}$ first. For a hyperbola opening left and right, the slope is $\\frac{b}{a}$, not $\\frac{a}{b}$.",
        "顶点给出 $a$，焦点给出 $c$，由 $c^{2} = a^{2} + b^{2}$ 得 $b$。左右开口的双曲线，渐近线的斜率是 $\\pm\\frac{b}{a}$。\n\n顶点 $(\\pm 3, 0)$、焦点 $(\\pm 5, 0)$：$a = 3$，$c = 5$，$b^{2} = 25 - 9 = 16$，所以 $b = 4$，斜率是 $\\frac{4}{3}$。\n\n> **注意。** 焦距 $c$ 不是 $b$；要先由 $c^{2} = a^{2} + b^{2}$ 求出 $b$。左右开口的双曲线，斜率是 $\\frac{b}{a}$，不是 $\\frac{a}{b}$。",
      ],
      (rng) => {
        const [p, q, c] = rng.pick(triples.filter((t) => t[0] !== 6 && t[0] !== 9));
        const flip = rng.bool();
        const [a, b] = flip ? [q, p] : [p, q];
        const k = rng.int(1, 4);
        const slope = Q.of(b, a);
        const ratio = k === 1 ? slope.toLatex() : `\\frac{${b * k}}{${a * k}} = ${slope.toLatex()}`;
        return rationalWhy(
          [
            `A hyperbola centered at the origin has vertices $(\\pm ${a * k}, 0)$ and foci $(\\pm ${c * k}, 0)$. What is the positive slope of its asymptotes?`,
            `中心在原点的双曲线，顶点是 $(\\pm ${a * k}, 0)$，焦点是 $(\\pm ${c * k}, 0)$。渐近线的正斜率是多少？`,
          ],
          slope,
          [
            [
              Q.of(a, b),
              `This is $\\frac{a}{b}$, upside down; for a hyperbola opening left and right the slope is $\\frac{b}{a}$.`,
              `这是 $\\frac{a}{b}$，颠倒了；左右开口的双曲线斜率是 $\\frac{b}{a}$。`,
            ],
            [
              Q.of(c, a),
              `This uses the focus distance $c = ${c * k}$ in place of $b$; find $b$ from $c^{2} = a^{2} + b^{2}$.`,
              `这里用焦距 $c = ${c * k}$ 代替了 $b$；应由 $c^{2} = a^{2} + b^{2}$ 求出 $b$。`,
            ],
            [
              Q.of(b, c),
              `This divides $b$ by $c$; the slope divides $b$ by $a = ${a * k}$.`,
              `这里用 $b$ 除以 $c$；斜率是 $b$ 除以 $a = ${a * k}$。`,
            ],
          ],
          [
            [
              ["Read the vertices and foci", "读出顶点和焦点"],
              ["The vertices give $a$ and the foci give $c$:", "顶点给出 $a$，焦点给出 $c$："],
              [`a = ${a * k}, \\quad c = ${c * k}`],
            ],
            [
              ["Find the other half-axis", "求另一条半轴"],
              ["Use $c^{2} = a^{2} + b^{2}$:", "利用 $c^{2} = a^{2} + b^{2}$："],
              [`b^{2} = ${c * k}^{2} - ${a * k}^{2} = ${(c * k) ** 2 - (a * k) ** 2}`, `b = ${b * k}`],
            ],
            [
              ["The slope", "斜率"],
              ["The positive slope of the asymptotes is $\\frac{b}{a}$:", "渐近线的正斜率是 $\\frac{b}{a}$："],
              [`\\frac{b}{a} = ${ratio}`],
            ],
          ],
          [
            `$${a * k}^{2} + ${b * k}^{2} = ${(a * k) ** 2 + (b * k) ** 2} = ${c * k}^{2}$, so the foci match.`,
            `$${a * k}^{2} + ${b * k}^{2} = ${(a * k) ** 2 + (b * k) ** 2} = ${c * k}^{2}$，与焦点相符。`,
          ],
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
        "A mix can also be scaled backward, from the ingredient to the water. Count how many batches the ingredient makes, find the quarts of water, and then divide by 4 to get gallons.\n\nWith $3$ ounces of food for every $2$ quarts, $30$ ounces makes $30 \\div 3 = 10$ batches, which use $10 \\times 2 = 20$ quarts, and $20 \\div 4 = 5$ gallons.\n\n> **Watch out.** $20$ is the water in quarts and $10$ is the number of batches; neither is the answer in gallons. Finish by dividing the quarts by $4$.",
        "混合也可以反向缩放，由成分求水量。先数这些成分能配几份，求出水的夸脱数，再除以 4 得到加仑数。\n\n每 $2$ 夸脱水用 $3$ 盎司肥料时，$30$ 盎司能配 $30 \\div 3 = 10$ 份，用水 $10 \\times 2 = 20$ 夸脱，即 $20 \\div 4 = 5$ 加仑。\n\n> **注意。** $20$ 是以夸脱计的水量，$10$ 是份数，都不是以加仑计的答案。最后要把夸脱数除以 $4$。",
      ],
      (rng) => {
        const a = rng.int(2, 9);
        const b = rng.pick([1, 2, 4]);
        const g = rng.int(2, 25);
        const batches = (4 * g) / b;
        const ounces = a * batches;
        return wholeWhy(
          [
            `A mix uses ${a} ounces of plant food for every ${b} ${b === 1 ? "quart" : "quarts"} of water. How many gallons of water go with ${a * batches} ounces of plant food?`,
            `混合液每 ${b} 夸脱水用 ${a} 盎司肥料。${a * batches} 盎司肥料要配多少加仑水？`,
          ],
          g,
          [
            [4 * g, `This is the water in quarts; divide by $4$ to get gallons.`, `这是以夸脱计的水量；要除以 $4$ 才是加仑数。`],
            [
              batches,
              `This is the number of batches; each batch uses $${b}$ ${b === 1 ? "quart" : "quarts"} of water.`,
              `这是份数；每份要用 $${b}$ 夸脱水。`,
            ],
            [
              b * ounces,
              `This multiplies the $${ounces}$ ounces by $${b}$; first divide by $${a}$ ounces to count the batches.`,
              `这里把 $${ounces}$ 盎司乘了 $${b}$；应先除以 $${a}$ 盎司，数出份数。`,
            ],
          ],
          [
            [
              ["Count the batches", "数份数"],
              [`Each batch uses $${a}$ ounces of food:`, `每份用 $${a}$ 盎司肥料：`],
              [`${ounces} \\div ${a} = ${batches}`],
            ],
            [
              ["Find the quarts", "求夸脱数"],
              b === 1
                ? [
                    `Each batch uses $1$ quart of water, so the water is $${4 * g}$ quarts.`,
                    `每份用 $1$ 夸脱水，所以水量是 $${4 * g}$ 夸脱。`,
                  ]
                : [`Each batch uses $${b}$ quarts of water:`, `每份用 $${b}$ 夸脱水：`],
              b === 1 ? [] : [`${batches} \\times ${b} = ${4 * g}`],
            ],
            [["Change to gallons", "换算成加仑"], ["A gallon is $4$ quarts:", "$1$ 加仑是 $4$ 夸脱："], [`${4 * g} \\div 4 = ${g}`]],
          ],
          [
            `$${g}$ gallons is $${4 * g}$ quarts, which is $${batches}$ batches, and $${batches} \\times ${a} = ${ounces}$ ounces of food.`,
            `$${g}$ 加仑是 $${4 * g}$ 夸脱，即 $${batches}$ 份，而 $${batches} \\times ${a} = ${ounces}$ 盎司肥料。`,
          ],
          (v) => [
            `$${v}$ gallons would need $${(4 * v * a) / b}$ ounces of food, not $${ounces}$.`,
            `$${v}$ 加仑水要配 $${(4 * v * a) / b}$ 盎司肥料，不是 $${ounces}$ 盎司。`,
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
        "Two linear models with different starting amounts and rates agree at one input. So set the two expressions equal, and solve for the input where the plans cost the same.\n\nPlan A costs $50 + 2m$ and plan B costs $20 + 5m$ after $m$ months. Setting $50 + 2m = 20 + 5m$ gives $30 = 3m$, so $m = 10$, when both cost $70$.\n\n> **Watch out.** The difference in starting costs, $30$, is not the answer; it closes by the difference in monthly rates, $3$, each month. Divide one by the other.",
        "起始量和速率都不同的两个线性模型，在一个输入处相等。所以令两个式子相等，解出费用相同时的输入。\n\n$m$ 个月后方案 A 收 $50 + 2m$，方案 B 收 $20 + 5m$。令 $50 + 2m = 20 + 5m$，得 $30 = 3m$，所以 $m = 10$，此时两者都是 $70$。\n\n> **注意。** 起始费用之差 $30$ 不是答案；它每月缩小月费之差 $3$。要用前者除以后者。",
      ],
      (rng) => {
        const r = rng.int(2, 15);
        const s = r + rng.int(1, 12);
        const t = rng.int(2, 30);
        const b = rng.int(1, 30);
        const start = b + (s - r) * t;
        const gap = (s - r) * t;
        const costs = (v: number) =>
          [
            `After $${v}$ months plan A costs $${start + r * v}$ dollars and plan B costs $${b + s * v}$ dollars, which are not equal.`,
            `$${v}$ 个月后方案 A 收 $${start + r * v}$ 美元，方案 B 收 $${b + s * v}$ 美元，并不相等。`,
          ] as const;
        return wholeWhy(
          [
            `Plan A costs ${b + (s - r) * t} dollars plus ${r} dollars per month. Plan B costs ${b} dollars plus ${s} dollars per month. After how many months do they cost the same?`,
            `方案 A 收 ${b + (s - r) * t} 美元，另加每月 ${r} 美元。方案 B 收 ${b} 美元，另加每月 ${s} 美元。多少个月后费用相同？`,
          ],
          t,
          [
            [
              gap,
              `This is the difference in starting costs; it closes by $${s - r}$ dollars each month, so divide by $${s - r}$.`,
              `这是起始费用之差；它每月缩小 $${s - r}$ 美元，所以要除以 $${s - r}$。`,
            ],
            [t + 1, ...costs(t + 1)],
            [
              Math.floor(start / s),
              `This divides plan A's starting cost by plan B's monthly rate; set the two total costs equal instead.`,
              `这里用方案 A 的起始费用除以方案 B 的月费；应该令两个总费用相等。`,
            ],
          ],
          [
            [
              ["Set the costs equal", "令费用相等"],
              ["After $m$ months the two plans cost the same when:", "$m$ 个月后两种方案费用相同，即："],
              [`${start} + ${r}m = ${b} + ${s}m`],
            ],
            [
              ["Solve", "求解"],
              [`Subtract $${b}$ and $${r}m$ from both sides:`, `两边同时减去 $${b}$ 和 $${r}m$：`],
              [`${gap} = ${term(s - r, "m")}`, `m = ${t}`],
            ],
          ],
          [
            `Plan A: $${start} + ${r} \\times ${t} = ${start + r * t}$; plan B: $${b} + ${s} \\times ${t} = ${b + s * t}$.`,
            `方案 A：$${start} + ${r} \\times ${t} = ${start + r * t}$；方案 B：$${b} + ${s} \\times ${t} = ${b + s * t}$。`,
          ],
          costs,
        );
      },
    ),
  ],
  "simplifying-exponential-radical-expressions": [
    skill(
      "a-power-times-a-cube-root",
      ["A power times a cube root", "幂乘立方根"],
      [
        "Write the cube root as a power with a fractional exponent. Then multiplying powers of the same base adds the exponents, so put the whole exponent over 3 as well.\n\nFor $x^{2} \\times \\sqrt[3]{x^{4}}$: the root is $x^{\\frac{4}{3}}$, and $2 + \\frac{4}{3} = \\frac{6}{3} + \\frac{4}{3} = \\frac{10}{3}$, so the expression is $x^{\\frac{10}{3}}$.\n\n> **Watch out.** Only the exponent under the root is divided by $3$; $\\frac{2 + 4}{3}$ divides both. Multiplying powers adds exponents rather than multiplying them, and a cube root divides by $3$, not $2$.",
        "把立方根写成分数指数的幂。同底的幂相乘时指数相加，所以把整数指数也写成分母为 3 的分数。\n\n对 $x^{2} \\times \\sqrt[3]{x^{4}}$：根式是 $x^{\\frac{4}{3}}$，$2 + \\frac{4}{3} = \\frac{6}{3} + \\frac{4}{3} = \\frac{10}{3}$，所以原式是 $x^{\\frac{10}{3}}$。\n\n> **注意。** 只有根号下的指数要除以 $3$；$\\frac{2 + 4}{3}$ 把两个指数都除了。同底数幂相乘是指数相加，不是相乘；立方根是除以 $3$，不是 $2$。",
      ],
      (rng) => {
        const a = rng.int(2, 9);
        const b = rng.int(2, 11);
        const k = Q.of(3 * a + b, 3);
        return rationalWhy(
          [
            `For $x > 0$, the expression $x^{${a}} \\cdot \\sqrt[3]{x^{${b}}}$ equals $x^{k}$. What is $k$?`,
            `当 $x > 0$ 时，$x^{${a}} \\cdot \\sqrt[3]{x^{${b}}}$ 等于 $x^{k}$。$k$ 是多少？`,
          ],
          k,
          [
            [
              Q.of(a * b, 3),
              `This multiplies the exponents $${a}$ and $\\frac{${b}}{3}$; multiplying powers adds exponents.`,
              `这里把指数 $${a}$ 和 $\\frac{${b}}{3}$ 相乘了；同底数幂相乘是指数相加。`,
            ],
            [
              Q.of(a + b, 3),
              `This divides both exponents by $3$; only $${b}$, under the root, is divided.`,
              `这里把两个指数都除以了 $3$；只有根号下的 $${b}$ 要除。`,
            ],
            [
              Q.of(3 * a + b, 2),
              `This divides by $2$, as for a square root; a cube root divides the exponent by $3$.`,
              `这里像平方根那样除以了 $2$；立方根是把指数除以 $3$。`,
            ],
          ],
          [
            [
              ["The root as a power", "把根式写成幂"],
              ["A cube root divides the exponent by $3$:", "立方根把指数除以 $3$："],
              [`\\sqrt[3]{x^{${b}}} = x^{\\frac{${b}}{3}}`],
            ],
            [
              ["Add the exponents", "指数相加"],
              ["Multiplying powers of $x$ adds the exponents:", "$x$ 的幂相乘时指数相加："],
              [`${a} + \\frac{${b}}{3} = \\frac{${3 * a}}{3} + \\frac{${b}}{3} = ${k.toLatex()}`],
            ],
          ],
          [
            `$3 \\times ${k.toLatex()} = ${3 * a + b} = 3 \\times ${a} + ${b}$, so cubing both forms gives $x^{${3 * a + b}}$.`,
            `$3 \\times ${k.toLatex()} = ${3 * a + b} = 3 \\times ${a} + ${b}$，所以两种形式立方后都是 $x^{${3 * a + b}}$。`,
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
        "A sum of cubes factors into a linear part and a quadratic part. Dividing by the quadratic part leaves the linear one, so the signs in the quadratic must match the factoring pattern.\n\nSince $x^{3} + 8 = (x + 2)(x^{2} - 2x + 4)$, the quotient $\\dfrac{x^{3} + 8}{x^{2} - 2x + 4}$ is $x + 2$. Likewise $x^{3} - 8 = (x - 2)(x^{2} + 2x + 4)$.\n\n> **Watch out.** The linear factor keeps the sign of the cubes, and the middle term of the quadratic has the opposite sign. The number in the linear factor is the cube root of the constant, $2$, not its square, $4$.",
        "立方和可以分解成一次部分和二次部分。除以二次部分就剩下一次部分，所以二次式的符号必须符合分解公式。\n\n因为 $x^{3} + 8 = (x + 2)(x^{2} - 2x + 4)$，所以 $\\dfrac{x^{3} + 8}{x^{2} - 2x + 4}$ 等于 $x + 2$。同样 $x^{3} - 8 = (x - 2)(x^{2} + 2x + 4)$。\n\n> **注意。** 一次因式与立方式的符号相同，二次因式的中间项符号相反。一次因式中的数是常数的立方根 $2$，不是它的平方 $4$。",
      ],
      (rng) => {
        const a = rng.int(1, 20);
        const sum = rng.bool();
        const mid = a === 1 ? "x" : `${a}x`;
        const [s, o] = sum ? ["+", "-"] : ["-", "+"];
        const quad = `x^{2} ${o} ${mid} + ${a * a}`;
        const ax2 = a === 1 ? "x^{2}" : `${a}x^{2}`;
        const a2x = a === 1 ? "x" : `${a * a}x`;
        const correct = `x ${sum ? "+" : "-"} ${a}`;
        const wrong = [`x ${sum ? "-" : "+"} ${a}`, `x^{2} ${sum ? "+" : "-"} ${a * a}`, `x ${sum ? "+" : "-"} ${a * a}`];
        const named: readonly (readonly [string, string, string])[] = [
          [
            wrong[0]!,
            `This has the wrong sign; the linear factor of $x^{3} ${s} ${a ** 3}$ has the same sign, $${correct}$.`,
            `这里符号错了；$x^{3} ${s} ${a ** 3}$ 的一次因式符号相同，是 $${correct}$。`,
          ],
          [
            wrong[1]!,
            "This keeps the squared terms; a cubic divided by a quadratic leaves a linear expression.",
            "这里保留了平方项；三次式除以二次式剩下的是一次式。",
          ],
          [
            wrong[2]!,
            `This uses $${a * a}$, the square of $${a}$; the linear factor holds the cube root of $${a ** 3}$, which is $${a}$.`,
            `这里用了 $${a}$ 的平方 $${a * a}$；一次因式中是 $${a ** 3}$ 的立方根 $${a}$。`,
          ],
        ];
        return reasoned(
          chooseFilled(
            rng,
            [
              `Simplify $\\dfrac{x^{3} ${sum ? "+" : "-"} ${a ** 3}}{x^{2} ${sum ? "-" : "+"} ${mid} + ${a * a}}$.`,
              `化简 $\\dfrac{x^{3} ${sum ? "+" : "-"} ${a ** 3}}{x^{2} ${sum ? "-" : "+"} ${mid} + ${a * a}}$。`,
            ],
            correct,
            wrong,
            walked(
              [
                [
                  ["Factor the numerator", "分解分子"],
                  [
                    `$${a ** 3} = ${a}^{3}$, so the numerator is a ${sum ? "sum" : "difference"} of cubes:`,
                    `$${a ** 3} = ${a}^{3}$，所以分子是立方${sum ? "和" : "差"}：`,
                  ],
                  [`x^{3} ${s} ${a ** 3} = (${correct})(${quad})`],
                ],
                [
                  ["Cancel", "约分"],
                  ["The quadratic factor is the denominator, so it cancels:", "二次因式正是分母，可以约去："],
                  [`\\dfrac{(${correct})(${quad})}{${quad}} = ${correct}`],
                ],
              ],
              [
                `$(${correct})(${quad}) = x^{3} ${o} ${ax2} + ${a2x} ${s} ${ax2} - ${a2x} ${s} ${a ** 3} = x^{3} ${s} ${a ** 3}$, the numerator.`,
                `$(${correct})(${quad}) = x^{3} ${o} ${ax2} + ${a2x} ${s} ${ax2} - ${a2x} ${s} ${a ** 3} = x^{3} ${s} ${a ** 3}$，正是分子。`,
              ],
            ),
          ),
          choiceReasons(correct, wrong, named, (option) => [
            `Multiplying $${option}$ by $${quad}$ does not give $x^{3} ${s} ${a ** 3}$.`,
            `$${option}$ 乘以 $${quad}$ 得不到 $x^{3} ${s} ${a ** 3}$。`,
          ]),
        );
      },
    ),
  ],
  "slant-asymptotes-of-rational-functions": [
    skill(
      "the-slope-of-a-slant-asymptote",
      ["The slope of a slant asymptote", "斜渐近线的斜率"],
      [
        "For large $x$, a rational function behaves like the ratio of its leading terms. So the slope of a slant asymptote is the leading coefficient on top over the leading coefficient below.\n\nFor $f(x) = \\frac{6x^{2} + x - 5}{4x + 3}$, the leading terms give $\\frac{6x^{2}}{4x} = \\frac{3}{2}x$, so the slant asymptote has slope $\\frac{3}{2}$.\n\n> **Watch out.** Use the leading coefficients only, top over bottom: not $\\frac{4}{6}$, upside down, and not the coefficient of $x$ or the constant term. Those affect $k$, not $m$.",
        "$x$ 很大时，有理函数的行为就像首项之比。所以斜渐近线的斜率是分子首项系数除以分母首项系数。\n\n对 $f(x) = \\frac{6x^{2} + x - 5}{4x + 3}$，首项给出 $\\frac{6x^{2}}{4x} = \\frac{3}{2}x$，所以斜渐近线的斜率是 $\\frac{3}{2}$。\n\n> **注意。** 只用首项系数，分子除以分母：不是颠倒的 $\\frac{4}{6}$，也不是 $x$ 的系数或常数项。那些影响的是 $k$，不是 $m$。",
      ],
      (rng) => {
        const a = nz(rng, 12);
        const d = rng.int(2, 9);
        const [b, c, e] = [nz(rng, 9), nz(rng, 9), nz(rng, 9)];
        const m = Q.of(a, d);
        const mx = a === d ? "x" : a === -d ? "-x" : `${m.toLatex()}x`;
        return rationalWhy(
          [
            `The graph of $f(x) = \\frac{${a}x^{2}${signed(b)}x${signed(c)}}{${d}x${signed(e)}}$ has a slant asymptote $y = mx + k$. What is $m$?`,
            `$f(x) = \\frac{${a}x^{2}${signed(b)}x${signed(c)}}{${d}x${signed(e)}}$ 的图象有斜渐近线 $y = mx + k$。$m$ 是多少？`,
          ],
          m,
          [
            [
              Q.of(d, a),
              `This is upside down; the slope is the top leading coefficient $${a}$ over the bottom one $${d}$.`,
              `这里颠倒了；斜率是分子首项系数 $${a}$ 除以分母首项系数 $${d}$。`,
            ],
            [
              Q.of(b, d),
              `This uses $${b}$, the coefficient of $x$ on top; the slope comes from the leading term $${term(a, "x^{2}")}$.`,
              `这里用了分子中 $x$ 的系数 $${b}$；斜率来自首项 $${term(a, "x^{2}")}$。`,
            ],
            [
              Q.of(a, e),
              `This divides by the constant $${e}$; divide by the leading coefficient $${d}$ of the denominator.`,
              `这里除以了常数 $${e}$；应除以分母的首项系数 $${d}$。`,
            ],
          ],
          [
            [
              ["The leading terms", "首项"],
              ["For large $x$ only the leading terms matter:", "$x$ 很大时只有首项起作用："],
              [`\\frac{${term(a, "x^{2}")}}{${d}x} = ${mx}`],
            ],
            [["The slope", "斜率"], ["The slope $m$ is the coefficient of $x$:", "斜率 $m$ 是 $x$ 的系数："], [`m = ${m.toLatex()}`]],
          ],
          [
            `$${d}x \\times ${a < 0 ? `\\left(${mx}\\right)` : mx} = ${term(a, "x^{2}")}$, the leading term of the numerator.`,
            `$${d}x \\times ${a < 0 ? `\\left(${mx}\\right)` : mx} = ${term(a, "x^{2}")}$，正是分子的首项。`,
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
        "A formula shows how each change affects the result. In $V = \\pi r^{2}h$ the radius is squared, so multiplying it by $p$ multiplies the volume by $p^{2}$, and the height counts once.\n\nDoubling the radius and tripling the height gives $\\pi (2r)^{2}(3h) = 4 \\times 3 \\times \\pi r^{2}h$, so the volume is multiplied by $12$.\n\n> **Watch out.** Square the factor on the radius, not the one on the height: $2 \\times 3 = 6$ forgets the square, and $2 \\times 3^{2} = 18$ squares the wrong factor. The factors multiply; they do not add.",
        "公式显示每个变化如何影响结果。在 $V = \\pi r^{2}h$ 中半径是平方的，所以半径乘 $p$ 时体积乘 $p^{2}$，而高只算一次。\n\n半径乘 $2$、高乘 $3$ 时，$\\pi (2r)^{2}(3h) = 4 \\times 3 \\times \\pi r^{2}h$，所以体积乘 $12$。\n\n> **注意。** 要把半径的倍数平方，而不是高的倍数：$2 \\times 3 = 6$ 忘了平方，$2 \\times 3^{2} = 18$ 平方错了倍数。各个倍数相乘，不是相加。",
      ],
      (rng) => {
        const p = rng.int(2, 6);
        const q = rng.int(2, 9);
        return wholeWhy(
          [
            `In $V = \\pi r^{2}h$, the radius is multiplied by ${p} and the height is multiplied by ${q}. By what factor is the volume multiplied?`,
            `在 $V = \\pi r^{2}h$ 中，半径乘 ${p}，高乘 ${q}。体积乘多少倍？`,
          ],
          p * p * q,
          [
            [
              p * q,
              `This is $${p} \\times ${q}$; the radius is squared, so its factor counts as $${p}^{2}$.`,
              `这是 $${p} \\times ${q}$；半径是平方的，它的倍数要算成 $${p}^{2}$。`,
            ],
            [
              p * q * q,
              `This squares the factor on the height; the radius is the one that is squared.`,
              `这里把高的倍数平方了；要平方的是半径的倍数。`,
            ],
            [p + q, `This adds the factors; changes in a product multiply.`, `这里把倍数相加了；乘积中的变化要相乘。`],
          ],
          [
            [
              ["The radius", "半径"],
              ["The radius is squared, so its factor is squared:", "半径是平方的，所以它的倍数也要平方："],
              [`${p}^{2} = ${p * p}`],
            ],
            [
              ["The height", "高"],
              ["The height counts once, so multiply by its factor:", "高只算一次，所以乘以它的倍数："],
              [`${p * p} \\times ${q} = ${p * p * q}`],
            ],
          ],
          [
            `$\\pi (${p}r)^{2}(${q}h) = ${p * p} \\times ${q} \\times \\pi r^{2}h = ${p * p * q}\\pi r^{2}h$.`,
            `$\\pi (${p}r)^{2}(${q}h) = ${p * p} \\times ${q} \\times \\pi r^{2}h = ${p * p * q}\\pi r^{2}h$。`,
          ],
          (v) => [
            `$${v}$ is not $${p}^{2} \\times ${q}$, the radius factor squared times the height factor.`,
            `$${v}$ 不等于 $${p}^{2} \\times ${q}$，即半径倍数的平方乘高的倍数。`,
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
        "With equal bases, the exponents must be equal, which gives a quadratic equation. The sum of its solutions is the opposite of the coefficient of $x$, with no need to find them separately.\n\nFor $2^{x^{2} - 5x} = 2^{-6}$: $x^{2} - 5x = -6$, so $x^{2} - 5x + 6 = (x - 2)(x - 3) = 0$, and the solutions $2$ and $3$ add up to $5$, the opposite of $-5$.\n\n> **Watch out.** The sum is the opposite of the coefficient of $x$, not the coefficient itself, and the constant term $6$ is the product of the solutions. The base only shows that the exponents are equal; it does not enter the answer.",
        "底数相等时，指数必须相等，这得到一个二次方程。它的解的和是 $x$ 的系数的相反数，不必分别求出。\n\n对 $2^{x^{2} - 5x} = 2^{-6}$：$x^{2} - 5x = -6$，所以 $x^{2} - 5x + 6 = (x - 2)(x - 3) = 0$，解 $2$ 和 $3$ 的和是 $5$，即 $-5$ 的相反数。\n\n> **注意。** 和是 $x$ 的系数的相反数，不是系数本身；常数项 $6$ 是两解之积。底数只说明指数相等，不进入答案。",
      ],
      (rng) => {
        const b = rng.int(2, 7);
        const r = nz(rng, 9);
        const other = () => {
          let v = nz(rng, 9);
          if (Math.abs(r + v) < 2) v += 3;
          return v === 0 ? 2 : v;
        };
        let s = other();
        // A double root would leave "the sum of the solutions" ambiguous, so the two roots differ.
        while (s === r) s = other();
        const p = -(r + s);
        const q = r * s;
        const at = (x: number) => `${paren(x)}^{2}${signed(p)} \\times ${paren(x)} = ${x * x + p * x}`;
        return wholeWhy(
          [
            `What is the sum of the solutions of $${b}^{x^{2}${signed(p)}x} = ${b}^{${-q}}$?`,
            `$${b}^{x^{2}${signed(p)}x} = ${b}^{${-q}}$ 的解的和是多少？`,
          ],
          r + s,
          [
            [
              p,
              `This is the coefficient of $x$ itself; the sum of the solutions is its opposite.`,
              `这是 $x$ 的系数本身；两解之和是它的相反数。`,
            ],
            [
              q,
              `This is the constant term $${q}$, which is the product of the solutions, not their sum.`,
              `这是常数项 $${q}$，它是两解之积，不是两解之和。`,
            ],
            [
              r + s + b,
              `This adds the base $${b}$; the base only shows that the exponents are equal.`,
              `这里加上了底数 $${b}$；底数只说明指数相等。`,
            ],
          ],
          [
            [
              ["Equal exponents", "指数相等"],
              [`Both sides are powers of $${b}$, so the exponents are equal:`, `两边都是 $${b}$ 的幂，所以指数相等：`],
              [`x^{2}${signed(p)}x = ${-q}`],
            ],
            [
              ["Solve the quadratic", "解二次方程"],
              ["Move everything to one side and factor:", "移到一边再因式分解："],
              [`x^{2}${signed(p)}x${signed(q)} = (x${signed(-r)})(x${signed(-s)}) = 0`],
            ],
            [
              ["Add the solutions", "解相加"],
              [`The solutions are $${r}$ and $${s}$:`, `解是 $${r}$ 和 $${s}$：`],
              [`${r} + ${paren(s)} = ${r + s}`],
            ],
          ],
          [`$${at(r)}$ and $${at(s)}$, both equal to $${-q}$.`, `$${at(r)}$，$${at(s)}$，都等于 $${-q}$。`],
          (v) => [`$${v}$ is not $${r} + ${paren(s)}$, the sum of the solutions.`, `$${v}$ 不等于两解之和 $${r} + ${paren(s)}$。`],
        );
      },
    ),
  ],
  "solving-for-an-unknown-in-a-logarithm-statement": [
    skill(
      "an-unknown-inside-a-binomial-argument",
      ["An unknown inside a binomial argument", "二项式真数中的未知数"],
      [
        "A logarithm statement can be rewritten as a power. If the argument is a binomial, set it equal to that power, and then solve the resulting linear equation for the unknown.\n\nFor $\\log_{3} (x + 4) = 2$: $x + 4 = 3^{2} = 9$, so $x = 9 - 4 = 5$.\n\n> **Watch out.** The logarithm gives the exponent, so the argument is $3^{2} = 9$, not $3 \\times 2 = 6$. And $9$ is the whole argument $x + 4$; subtract the $4$ to find $x$.",
        "对数式可以改写成幂。如果真数是二项式，就令它等于这个幂，再解所得的一次方程。\n\n对 $\\log_{3} (x + 4) = 2$：$x + 4 = 3^{2} = 9$，所以 $x = 9 - 4 = 5$。\n\n> **注意。** 对数给出的是指数，所以真数是 $3^{2} = 9$，不是 $3 \\times 2 = 6$。而 $9$ 是整个真数 $x + 4$；要减去 $4$ 才得到 $x$。",
      ],
      (rng) => {
        const b = rng.int(2, 6);
        const n = rng.int(1, 4);
        const a = nz(rng, 20);
        const power = n === 1 ? `${b}` : `${b}^{${n}} = ${b ** n}`;
        return wholeWhy(
          [`Solve $\\log_{${b}} (x${signed(a)}) = ${n}$.`, `解 $\\log_{${b}} (x${signed(a)}) = ${n}$。`],
          b ** n - a,
          [
            [
              b ** n + a,
              `This ${a > 0 ? "adds" : "subtracts"} $${Math.abs(a)}$ again instead of undoing it; $x = ${b ** n}${signed(-a)}$.`,
              `这里又${a > 0 ? "加" : "减"}了 $${Math.abs(a)}$，没有把它消去；$x = ${b ** n}${signed(-a)}$。`,
            ],
            [
              b * n - a,
              `This uses $${b} \\times ${n}$; the logarithm is an exponent, so the argument is $${b}^{${n}} = ${b ** n}$.`,
              `这里用了 $${b} \\times ${n}$；对数是指数，所以真数是 $${b}^{${n}} = ${b ** n}$。`,
            ],
            [
              b ** n,
              `This is the whole argument $x${signed(a)}$; ${a > 0 ? "subtract" : "add"} $${Math.abs(a)}$ to find $x$.`,
              `这是整个真数 $x${signed(a)}$；还要${a > 0 ? "减去" : "加上"} $${Math.abs(a)}$ 才得到 $x$。`,
            ],
          ],
          [
            [
              ["Rewrite as a power", "改写成幂"],
              [`$\\log_{${b}} y = ${n}$ means $y = ${pow(b, n)}$, so:`, `$\\log_{${b}} y = ${n}$ 表示 $y = ${pow(b, n)}$，所以：`],
              [`x${signed(a)} = ${power}`],
            ],
            [
              ["Solve", "求解"],
              [`${a > 0 ? "Subtract" : "Add"} $${Math.abs(a)}$ on both sides:`, `两边同时${a > 0 ? "减去" : "加上"} $${Math.abs(a)}$：`],
              [`x = ${b ** n}${signed(-a)} = ${b ** n - a}`],
            ],
          ],
          [
            `$${b ** n - a}${signed(a)} = ${b ** n} = ${pow(b, n)}$, so $\\log_{${b}} ${b ** n} = ${n}$.`,
            `$${b ** n - a}${signed(a)} = ${b ** n} = ${pow(b, n)}$，所以 $\\log_{${b}} ${b ** n} = ${n}$。`,
          ],
          (v) => [
            `$${v}${signed(a)} = ${v + a}$, which is not $${pow(b, n)} = ${b ** n}$.`,
            `$${v}${signed(a)} = ${v + a}$，不等于 $${pow(b, n)} = ${b ** n}$。`,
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
        "Find the exact total by multiplying the price by the quantity, keeping the cents. Then subtract from the amount paid, lining up the decimal points to find the change.\n\nThree items at $4.35$ dollars cost $3 \\times 4.35 = 13.05$ dollars, so paying with $20$ dollars gives $20.00 - 13.05 = 6.95$ dollars of change.\n\n> **Watch out.** Multiply before subtracting: $20 - 4.35$ takes off only one item. And the total $13.05$ is what is spent, not the change. Line up the cents so the borrowing is right.",
        "用单价乘数量求出确切的总价，保留分。然后从付款额中减去，小数点对齐，得到找零。\n\n三件商品每件 $4.35$ 美元，共 $3 \\times 4.35 = 13.05$ 美元，付 $20$ 美元，找零 $20.00 - 13.05 = 6.95$ 美元。\n\n> **注意。** 先乘后减：$20 - 4.35$ 只减去了一件商品。总价 $13.05$ 是花掉的钱，不是找零。分要对齐，借位才不会错。",
      ],
      (rng) => {
        const cents = rng.int(105, 895);
        const n = rng.int(2, 6);
        const paid = (Math.floor((n * cents) / 1000) + 1) * 10 + (rng.bool() ? 10 : 0);
        const change = paid * 100 - n * cents;
        const money = (c: number) => (c / 100).toFixed(2);
        return rationalWhy(
          [
            `A shopper buys ${n} items at ${(cents / 100).toFixed(2)} dollars each and pays with ${paid} dollars. How many dollars of change should come back?`,
            `顾客买 ${n} 件商品，每件 ${(cents / 100).toFixed(2)} 美元，付了 ${paid} 美元。应找回多少美元？`,
          ],
          Q.of(change, 100),
          [
            [
              Q.of(n * cents, 100),
              `This is the total cost of the ${n} items; subtract it from $${paid}$ to get the change.`,
              `这是 ${n} 件商品的总价；要从 $${paid}$ 中减去它才是找零。`,
            ],
            [
              Q.of(paid * 100 - cents, 100),
              `This subtracts the price of one item; multiply by $${n}$ first to get the total.`,
              `这里只减去了一件商品的价钱；要先乘以 $${n}$ 求出总价。`,
            ],
            [
              Q.of(change + 100, 100),
              `This is one dollar too much; line up the decimal points and borrow carefully.`,
              `这里多了一美元；要对齐小数点，借位时要小心。`,
            ],
          ],
          [
            [
              ["The total", "总价"],
              ["Multiply the price by the number of items:", "单价乘以件数："],
              [`${n} \\times ${money(cents)} = ${money(n * cents)}`],
            ],
            [
              ["The change", "找零"],
              ["Subtract the total from the amount paid:", "从付款额中减去总价："],
              [`${paid}.00 - ${money(n * cents)} = ${money(change)}`],
            ],
          ],
          [
            `$${money(n * cents)} + ${money(change)} = ${paid}.00$, the amount paid.`,
            `$${money(n * cents)} + ${money(change)} = ${paid}.00$，正是付款额。`,
          ],
          true,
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
        "A parameter can stay in the answer. Factor the quadratic with the parameter included, read off both solutions, and subtract them, using $a > 0$ to decide which one is larger.\n\nFor $x^{2} - 2ax - 3a^{2} = 0$: it factors as $(x - 3a)(x + a) = 0$, so the solutions are $3a$ and $-a$, and since $a > 0$ the larger is $3a$. The difference is $3a - (-a) = 4a$.\n\n> **Watch out.** Each solution is a multiple of $a$, so their difference is too: the answer is $4a$, not $4a^{2}$. Subtract the smaller solution, minding its sign.",
        "参数可以保留在答案里。把含参数的二次式分解，读出两个解并相减，用 $a > 0$ 判断哪个较大。\n\n对 $x^{2} - 2ax - 3a^{2} = 0$：分解为 $(x - 3a)(x + a) = 0$，所以解是 $3a$ 和 $-a$，因为 $a > 0$，较大的是 $3a$。差是 $3a - (-a) = 4a$。\n\n> **注意。** 每个解都是 $a$ 的倍数，所以它们的差也是：答案是 $4a$，不是 $4a^{2}$。减去较小的解时要注意它的符号。",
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
        const ma = (n: number, v = "a") => (n === 0 ? "0" : n === 1 ? v : n === -1 ? `-${v}` : `${n}${v}`);
        const factor = (n: number) => `(x ${n > 0 ? "-" : "+"} ${ma(Math.abs(n))})`;
        const [hi, lo] = r > s ? [r, s] : [s, r];
        const correct = `${co(gap)}a`;
        const wrong = [`${gap + 2}a`, `${co(gap)}a^{2}`, `${gap + 1}a`];
        const equation = `x^{2}${mid}${q < 0 ? " - " : " + "}${co(Math.abs(q))}a^{2}`;
        return reasoned(
          chooseFilled(
            rng,
            [
              `For $a > 0$, what is the positive difference between the solutions of $x^{2}${mid}${q < 0 ? " - " : " + "}${co(Math.abs(q))}a^{2} = 0$?`,
              `当 $a > 0$ 时，$x^{2}${mid}${q < 0 ? " - " : " + "}${co(Math.abs(q))}a^{2} = 0$ 的两个解之差的绝对值是多少？`,
            ],
            correct,
            wrong,
            walked(
              [
                [
                  ["Factor", "因式分解"],
                  [
                    `Look for two multiples of $a$ with sum $${ma(r + s)}$ and product $${ma(q, "a^{2}")}$:`,
                    `找 $a$ 的两个倍数，和为 $${ma(r + s)}$，积为 $${ma(q, "a^{2}")}$：`,
                  ],
                  [`${equation} = ${factor(r)}${factor(s)}`],
                ],
                [
                  ["Subtract the solutions", "两解相减"],
                  [
                    `The solutions are $${ma(r)}$ and $${ma(s)}$; since $a > 0$, the larger is $${ma(hi)}$:`,
                    `解是 $${ma(r)}$ 和 $${ma(s)}$；因为 $a > 0$，较大的是 $${ma(hi)}$：`,
                  ],
                  [`${ma(hi)} - ${lo < 0 ? `(${ma(lo)})` : ma(lo)} = ${correct}`],
                ],
              ],
              [
                `$${ma(r)} + ${s < 0 ? `(${ma(s)})` : ma(s)} = ${ma(r + s)}$ and $(${ma(r)})(${ma(s)}) = ${ma(q, "a^{2}")}$, matching the equation.`,
                `$${ma(r)} + ${s < 0 ? `(${ma(s)})` : ma(s)} = ${ma(r + s)}$，$(${ma(r)})(${ma(s)}) = ${ma(q, "a^{2}")}$，与方程相符。`,
              ],
            ),
          ),
          choiceReasons(
            correct,
            wrong,
            [
              [
                wrong[1]!,
                "This keeps $a^{2}$; each solution is a multiple of $a$, so their difference is a multiple of $a$ too.",
                "这里保留了 $a^{2}$；每个解都是 $a$ 的倍数，所以它们的差也是 $a$ 的倍数。",
              ],
            ],
            (option) => [
              `The solutions $${ma(r)}$ and $${ma(s)}$ are not $${option}$ apart; subtract the smaller from the larger.`,
              `解 $${ma(r)}$ 和 $${ma(s)}$ 之差不是 $${option}$；要用较大的减去较小的。`,
            ],
          ),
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
        "A sphere inscribed in a cube touches each face, so its diameter equals the edge. The radius is half the edge, and the volume uses $\\frac{4}{3}\\pi$ times the cube of the radius.\n\nIn a cube with edge $6$, the sphere has radius $3$ and volume $\\frac{4}{3}\\pi \\times 3^{3} = \\frac{4}{3} \\times 27\\pi = 36\\pi$.\n\n> **Watch out.** The edge is the diameter, not the radius: using $6$ as the radius gives $288\\pi$. Keep the $\\frac{4}{3}$, since $4 \\times 27 = 108$ forgets the third, and $216$ is the cube's volume, not the sphere's.",
        "内切于立方体的球与每个面相切，所以直径等于棱长。半径是棱长的一半，体积是 $\\frac{4}{3}\\pi$ 乘半径的立方。\n\n棱长为 $6$ 的立方体中，内切球半径是 $3$，体积是 $\\frac{4}{3}\\pi \\times 3^{3} = \\frac{4}{3} \\times 27\\pi = 36\\pi$。\n\n> **注意。** 棱长是直径，不是半径：把 $6$ 当半径会得到 $288\\pi$。要保留 $\\frac{4}{3}$，$4 \\times 27 = 108$ 漏掉了三分之一；$216$ 是立方体的体积，不是球的体积。",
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
        const r = 3 * u;
        const edge: Parameters<typeof walked>[0][number] =
          form === "edge"
            ? [
                ["The edge", "棱长"],
                [`The edge is given as $${e}$.`, `棱长已给出，是 $${e}$。`],
              ]
            : form === "volume"
              ? [
                  ["The edge", "棱长"],
                  ["The edge is the cube root of the cube's volume:", "棱长是立方体体积的立方根："],
                  [`\\sqrt[3]{${e ** 3}} = ${e}`],
                ]
              : [
                  ["The edge", "棱长"],
                  [
                    "A cube has six square faces, so one face has area $\\frac{1}{6}$ of the surface:",
                    "立方体有六个正方形面，所以一个面的面积是表面积的 $\\frac{1}{6}$：",
                  ],
                  [`${6 * e * e} \\div 6 = ${e * e} = ${e}^{2}`],
                ];
        return wholeWhy(
          [
            `A sphere is inscribed in a cube with ${given[0]}. The volume of the sphere is $k\\pi$. What is $k$?`,
            `球内切于${given[1]}的立方体。球的体积是 $k\\pi$。$k$ 是多少？`,
          ],
          36 * u ** 3,
          [
            [
              288 * u ** 3,
              `This uses the edge $${e}$ as the radius; the edge is the diameter, so the radius is $${r}$.`,
              `这里把棱长 $${e}$ 当成了半径；棱长是直径，半径是 $${r}$。`,
            ],
            [
              216 * u ** 3,
              `This is $${e}^{3}$, the volume of the cube, not of the sphere inside it.`,
              `这是 $${e}^{3}$，是立方体的体积，不是里面球的体积。`,
            ],
            [
              108 * u ** 3,
              `This is $4 \\times ${r}^{3}$; the sphere's volume uses $\\frac{4}{3}$, so divide by $3$.`,
              `这是 $4 \\times ${r}^{3}$；球的体积要用 $\\frac{4}{3}$，所以还要除以 $3$。`,
            ],
          ],
          [
            edge,
            [
              ["The radius", "半径"],
              ["The sphere touches each face, so its diameter is the edge:", "球与每个面相切，所以直径等于棱长："],
              [`${e} \\div 2 = ${r}`],
            ],
            [
              ["The volume", "体积"],
              ["Use $\\frac{4}{3}\\pi$ times the cube of the radius:", "用 $\\frac{4}{3}\\pi$ 乘半径的立方："],
              [`\\frac{4}{3} \\times ${r}^{3} = \\frac{4}{3} \\times ${r ** 3} = ${36 * u ** 3}`],
            ],
          ],
          [
            `$\\frac{3}{4} \\times ${36 * u ** 3} = ${r ** 3} = ${r}^{3}$, and the diameter $2 \\times ${r} = ${e}$ is the edge.`,
            `$\\frac{3}{4} \\times ${36 * u ** 3} = ${r ** 3} = ${r}^{3}$，直径 $2 \\times ${r} = ${e}$ 正是棱长。`,
          ],
          (v) => [`$${v}\\pi$ is not $\\frac{4}{3}\\pi \\times ${r}^{3}$.`, `$${v}\\pi$ 不等于 $\\frac{4}{3}\\pi \\times ${r}^{3}$。`],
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
        "Substituting the height of a horizontal line into the circle gives two values of $x$, one positive and one negative. The distance between those points is twice the positive value.\n\nFor $x^{2} + y^{2} = 25$ and $y = 3$: $x^{2} = 25 - 9 = 16$, so $x = \\pm 4$, and the points $(4, 3)$ and $(-4, 3)$ are $8$ apart.\n\n> **Watch out.** $4$ is only one point's distance from the $y$-axis; the points are on both sides, so double it. And $10$, the diameter, is the longest chord, cut only by a line through the center.",
        "把水平线的高度代入圆的方程，得到两个 $x$ 值，一正一负。这两点之间的距离是正值的两倍。\n\n对 $x^{2} + y^{2} = 25$ 和 $y = 3$：$x^{2} = 25 - 9 = 16$，所以 $x = \\pm 4$，点 $(4, 3)$ 和 $(-4, 3)$ 相距 $8$。\n\n> **注意。** $4$ 只是一个点到 $y$ 轴的距离；两个点在两侧，所以要加倍。而直径 $10$ 是最长的弦，只有过圆心的直线才截出它。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick(triples);
        const k = rng.int(1, 3);
        const y = (rng.bool() ? 1 : -1) * b * k;
        return wholeWhy(
          [
            `The system $x^{2} + y^{2} = ${(c * k) ** 2}$, $y = ${y}$ has two solutions. How far apart are the two points?`,
            `方程组 $x^{2} + y^{2} = ${(c * k) ** 2}$，$y = ${y}$ 有两个解。这两个点相距多远？`,
          ],
          2 * a * k,
          [
            [
              a * k,
              `This is one value of $x$; the points are at $x = \\pm ${a * k}$, so they are twice as far apart.`,
              `这只是一个 $x$ 值；两点在 $x = \\pm ${a * k}$，所以距离是它的两倍。`,
            ],
            [
              2 * c * k,
              `This is the diameter; the line $y = ${y}$ does not pass through the center, so its chord is shorter.`,
              `这是直径；直线 $y = ${y}$ 不过圆心，所以截出的弦更短。`,
            ],
            [
              2 * b * k,
              `This doubles the height $${b * k}$; the two points differ in $x$, not in $y$.`,
              `这里把高度 $${b * k}$ 加倍了；两点的差在 $x$ 上，不在 $y$ 上。`,
            ],
          ],
          [
            [
              ["Substitute the line", "代入直线"],
              [`Put $y = ${y}$ into the circle:`, `把 $y = ${y}$ 代入圆的方程：`],
              [
                `x^{2} + ${paren(y)}^{2} = ${(c * k) ** 2}`,
                `x^{2} = ${(c * k) ** 2} - ${(b * k) ** 2} = ${(a * k) ** 2}`,
                `x = \\pm ${a * k}`,
              ],
            ],
            [
              ["The distance", "距离"],
              [
                `The points $(${a * k}, ${y})$ and $(${-a * k}, ${y})$ are on one horizontal line:`,
                `点 $(${a * k}, ${y})$ 和 $(${-a * k}, ${y})$ 在同一条水平线上：`,
              ],
              [`${a * k} - (${-a * k}) = ${2 * a * k}`],
            ],
          ],
          [
            `$${a * k}^{2} + ${paren(y)}^{2} = ${(a * k) ** 2} + ${(b * k) ** 2} = ${(c * k) ** 2}$, so both points lie on the circle.`,
            `$${a * k}^{2} + ${paren(y)}^{2} = ${(a * k) ** 2} + ${(b * k) ** 2} = ${(c * k) ** 2}$，所以两点都在圆上。`,
          ],
          (v) => [
            `$${v}$ is not the distance from $x = ${-a * k}$ to $x = ${a * k}$.`,
            `$${v}$ 不是从 $x = ${-a * k}$ 到 $x = ${a * k}$ 的距离。`,
          ],
        );
      },
    ),
  ],
  "taking-a-part-of-a-converted-duration": [
    skill(
      "the-part-still-to-go",
      ["The part still to go", "还剩的部分"],
      [
        "Convert the whole time to minutes first, since a fraction of hours and minutes is awkward otherwise. The remaining part is one minus the completed fraction, applied to that total.\n\nA trip of $2$ hours $30$ minutes is $2 \\times 60 + 30 = 150$ minutes. After $\\frac{2}{5}$ is done, $\\frac{3}{5}$ is left, and $\\frac{3}{5} \\times 150 = 90$ minutes.\n\n> **Watch out.** $\\frac{2}{5} \\times 150 = 60$ is the part already done, not the part left. The question asks for minutes, so do not turn the answer back into hours.",
        "先把总时间化成分钟，否则小时加分钟的几分之几不好算。剩下的部分是一减去已完成的分数，再乘总时间。\n\n$2$ 小时 $30$ 分钟的行程是 $2 \\times 60 + 30 = 150$ 分钟。完成 $\\frac{2}{5}$ 后还剩 $\\frac{3}{5}$，$\\frac{3}{5} \\times 150 = 90$ 分钟。\n\n> **注意。** $\\frac{2}{5} \\times 150 = 60$ 是已完成的部分，不是剩下的部分。题目问的是分钟，不要把答案再化成小时。",
      ],
      (rng) => {
        const q = rng.pick([3, 4, 5, 6]);
        const p = rng.int(1, q - 1);
        const m = 10 * q * rng.int(1, 12);
        const whole = Math.floor(m / 60);
        const usable = whole === 0 ? m + 60 * q : m;
        const h = Math.floor(usable / 60);
        const l = usable % 60;
        const left = Q.of(q - p, q).toLatex();
        const rest = (usable * (q - p)) / q;
        return wholeWhy(
          [
            `A trip takes ${h} hours ${l} minutes. After $${Q.of(p, q).toLatex()}$ of it is done, how many minutes are left?`,
            `一段行程需要 ${h} 小时 ${l} 分钟。完成 $${Q.of(p, q).toLatex()}$ 后，还剩多少分钟？`,
          ],
          rest,
          [
            [
              (usable * p) / q,
              `This is the part already done; $${left}$ of the trip is still to go.`,
              `这是已完成的部分；还剩行程的 $${left}$。`,
            ],
            [usable, `This is the whole trip in minutes; only $${left}$ of it is left.`, `这是以分钟计的全程；只剩其中的 $${left}$。`],
            [
              Math.floor(rest / 60),
              `This turns the $${rest}$ minutes left into whole hours; the question asks for minutes.`,
              `这里把剩下的 $${rest}$ 分钟化成了整小时；题目问的是分钟。`,
            ],
          ],
          [
            [
              ["Into minutes", "化成分钟"],
              ["An hour is $60$ minutes:", "$1$ 小时是 $60$ 分钟："],
              [l === 0 ? `${h} \\times 60 = ${usable}` : `${h} \\times 60 + ${l} = ${usable}`],
            ],
            [
              ["The part left", "剩下的部分"],
              [
                "Subtract the part done from the whole, then take that part of the minutes:",
                "用整体减去已完成的部分，再求分钟数的这一部分：",
              ],
              [`1 - ${Q.of(p, q).toLatex()} = ${left}`, `${left} \\times ${usable} = ${rest}`],
            ],
          ],
          [
            `$${(usable * p) / q} + ${rest} = ${usable}$, so the part done and the part left make up the whole trip.`,
            `$${(usable * p) / q} + ${rest} = ${usable}$，已完成的部分和剩下的部分合起来正是全程。`,
          ],
          (v) => [`$${v}$ is not $${left}$ of $${usable}$ minutes.`, `$${v}$ 不是 $${usable}$ 分钟的 $${left}$。`],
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
        "A target mean fixes the new total, the target times the new count. The score needed is the difference between that total and the current total, which may be larger than expected.\n\nFour scores with mean $80$ total $4 \\times 80 = 320$. For a mean of $82$ over five tests the total must be $5 \\times 82 = 410$, so the next score must be $410 - 320 = 90$.\n\n> **Watch out.** Scoring the target $82$ is not enough: the new score must also make up $2$ points for each of the $4$ earlier tests, $82 + 4 \\times 2 = 90$. And $410$ is the new total, not the score.",
        "目标平均数决定了新的总和，即目标乘新的个数。需要的分数是这个总和与当前总和的差，它可能比想象的大。\n\n平均分为 $80$ 的四次成绩总和是 $4 \\times 80 = 320$。要使五次的平均分为 $82$，总和必须是 $5 \\times 82 = 410$，所以下一次要考 $410 - 320 = 90$。\n\n> **注意。** 只考到目标 $82$ 是不够的：新成绩还要为之前 $4$ 次各补上 $2$ 分，$82 + 4 \\times 2 = 90$。而 $410$ 是新的总和，不是这次的分数。",
      ],
      (rng) => {
        const n = rng.int(3, 9);
        const m = rng.int(60, 85);
        // The next score stays at or below 100.
        const d = rng.int(1, Math.min(3, Math.floor((100 - m) / (n + 1))));
        const total = (n + 1) * (m + d);
        return wholeWhy(
          [
            `The mean of ${n} test scores is ${m}. What score on the next test brings the mean to ${m + d}?`,
            `${n} 次测验的平均分是 ${m}。下一次考多少分能使平均分达到 ${m + d}？`,
          ],
          m + (n + 1) * d,
          [
            [
              m + d,
              `This is the target mean itself; the new score must also make up $${d}$ for each of the $${n}$ earlier tests.`,
              `这是目标平均分本身；新成绩还要为之前 $${n}$ 次各补上 $${d}$ 分。`,
            ],
            [
              m + n * d,
              `This makes up $${d}$ for each earlier test but starts from the old mean $${m}$; the new score must itself reach $${m + d}$.`,
              `这里为之前每次补上了 $${d}$ 分，却从原平均分 $${m}$ 算起；新成绩本身要达到 $${m + d}$。`,
            ],
            [
              total,
              `This is the new total for all $${n + 1}$ tests; subtract the current total $${n * m}$.`,
              `这是全部 $${n + 1}$ 次的新总和；要减去现在的总和 $${n * m}$。`,
            ],
          ],
          [
            [
              ["The new total", "新的总和"],
              [`The mean of $${n + 1}$ tests must be $${m + d}$:`, `$${n + 1}$ 次的平均分要是 $${m + d}$：`],
              [`${n + 1} \\times ${m + d} = ${total}`],
            ],
            [
              ["The current total", "现在的总和"],
              [`The $${n}$ tests so far have mean $${m}$:`, `已有的 $${n}$ 次平均分是 $${m}$：`],
              [`${n} \\times ${m} = ${n * m}`],
            ],
            [
              ["The score needed", "所需的分数"],
              ["The next score makes up the difference:", "下一次的分数补上差额："],
              [`${total} - ${n * m} = ${m + (n + 1) * d}`],
            ],
          ],
          [
            `$\\frac{${n * m} + ${m + (n + 1) * d}}{${n + 1}} = \\frac{${total}}{${n + 1}} = ${m + d}$, the target mean.`,
            `$\\frac{${n * m} + ${m + (n + 1) * d}}{${n + 1}} = \\frac{${total}}{${n + 1}} = ${m + d}$，正是目标平均分。`,
          ],
          (v) => [
            `With $${v}$ the mean is $\\frac{${n * m + v}}{${n + 1}}$, not $${m + d}$.`,
            `考 $${v}$ 分时平均分是 $\\frac{${n * m + v}}{${n + 1}}$，不是 $${m + d}$。`,
          ],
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
        "A tangent meets the radius at a right angle at the point of contact. So the radius, the tangent and the distance to the center form a right triangle, with that distance as the hypotenuse.\n\nA circle of area $9\\pi$ has radius $3$. From a point $5$ units from the center, the tangent is $\\sqrt{5^{2} - 3^{2}} = \\sqrt{16} = 4$ units long.\n\n> **Watch out.** Subtract the squares, not the lengths: $5 - 3 = 2$ is the gap from the point to the circle along the line to the center, not the tangent. The distance to the center is the hypotenuse, so it is the longest side.",
        "切线在切点处与半径垂直。所以半径、切线和到圆心的距离构成直角三角形，到圆心的距离是斜边。\n\n面积为 $9\\pi$ 的圆半径是 $3$。从到圆心距离为 $5$ 的点作切线，切线段长 $\\sqrt{5^{2} - 3^{2}} = \\sqrt{16} = 4$。\n\n> **注意。** 要减平方，不是减长度：$5 - 3 = 2$ 是沿着连向圆心的直线从该点到圆的距离，不是切线长。到圆心的距离是斜边，所以是最长的边。",
      ],
      (rng) => {
        const [a, b, c] = rng.pick(triples);
        const k = rng.int(1, 7);
        return wholeWhy(
          [
            `A circle has area $${(a * k) ** 2}\\pi$. A point is ${c * k} units from its center. How long is a tangent segment from the point to the circle?`,
            `圆的面积是 $${(a * k) ** 2}\\pi$。一点到圆心的距离是 ${c * k}。从该点到圆的切线段有多长？`,
          ],
          b * k,
          [
            [
              (c - a) * k,
              `This subtracts the lengths, $${c * k} - ${a * k}$; in the right triangle, subtract their squares instead.`,
              `这里把长度相减了，$${c * k} - ${a * k}$；在直角三角形中应该把它们的平方相减。`,
            ],
            [
              (c + a) * k,
              `This adds the radius to the distance; the tangent is a leg, shorter than the distance $${c * k}$.`,
              `这里把半径加到了距离上；切线是直角边，比距离 $${c * k}$ 短。`,
            ],
            [
              a * k,
              `This is the radius; the tangent is the other leg of the right triangle.`,
              `这是半径；切线是直角三角形的另一条直角边。`,
            ],
          ],
          [
            [
              ["The radius", "半径"],
              ["The area is $\\pi r^{2}$, so:", "面积是 $\\pi r^{2}$，所以："],
              [`r^{2} = ${(a * k) ** 2}`, `r = ${a * k}`],
            ],
            [
              ["The right triangle", "直角三角形"],
              [
                "The tangent meets the radius at a right angle, and the distance to the center is the hypotenuse:",
                "切线与半径垂直，到圆心的距离是斜边：",
              ],
              [`t^{2} = ${c * k}^{2} - ${a * k}^{2} = ${(c * k) ** 2} - ${(a * k) ** 2} = ${(b * k) ** 2}`, `t = ${b * k}`],
            ],
          ],
          [
            `$${a * k}^{2} + ${b * k}^{2} = ${(a * k) ** 2} + ${(b * k) ** 2} = ${(c * k) ** 2} = ${c * k}^{2}$.`,
            `$${a * k}^{2} + ${b * k}^{2} = ${(a * k) ** 2} + ${(b * k) ** 2} = ${(c * k) ** 2} = ${c * k}^{2}$。`,
          ],
          (v) => [
            `$${a * k}^{2} + ${v}^{2} = ${(a * k) ** 2 + v * v}$, which is not $${c * k}^{2} = ${(c * k) ** 2}$.`,
            `$${a * k}^{2} + ${v}^{2} = ${(a * k) ** 2 + v * v}$，不等于 $${c * k}^{2} = ${(c * k) ** 2}$。`,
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
        "Convert the floor area to the unit on the box, and divide by the coverage of one box. Boxes come whole, so a remainder means rounding up, not down, to cover the whole floor.\n\nA $12$ ft by $15$ ft floor is $180$ square feet, or $180 \\div 9 = 20$ square yards. With $3$ square yards per box, $20 = 3 \\times 6 + 2$, so $6$ boxes leave $2$ square yards bare and $7$ boxes are needed.\n\n> **Watch out.** Convert before dividing: $180 \\div 3 = 60$ mixes square feet with square yards, and a square yard is $9$ square feet. Round up, not down, when there is a remainder.",
        "把地板面积化成箱子上的单位，再除以一箱的覆盖面积。箱子只能整箱买，所以有余数时要向上取整，才能铺满地板。\n\n$12$ 英尺乘 $15$ 英尺的地板是 $180$ 平方英尺，即 $180 \\div 9 = 20$ 平方码。每箱 $3$ 平方码，$20 = 3 \\times 6 + 2$，所以 $6$ 箱会剩下 $2$ 平方码铺不到，需要 $7$ 箱。\n\n> **注意。** 先换算再除：$180 \\div 3 = 60$ 把平方英尺和平方码混在了一起，而 $1$ 平方码是 $9$ 平方英尺。有余数时要向上取整，不是向下。",
      ],
      (rng) => {
        const l = 3 * rng.int(3, 12);
        const w = 3 * rng.int(2, 9);
        const c = rng.int(2, 7);
        const yards = (l * w) / 9;
        const boxes = Math.ceil(yards / c);
        const down = Math.floor(yards / c);
        const rem = yards % c;
        const near = (v: number) =>
          v * c < yards
            ? ([
                `$${v}$ boxes cover only $${v * c}$ square yards, less than the $${yards}$ needed.`,
                `$${v}$ 箱只能铺 $${v * c}$ 平方码，少于需要的 $${yards}$ 平方码。`,
              ] as const)
            : ([
                `$${v - 1}$ boxes already cover the $${yards}$ square yards, so $${v}$ is more than needed.`,
                `$${v - 1}$ 箱已能铺满 $${yards}$ 平方码，所以 $${v}$ 箱多了。`,
              ] as const);
        return wholeWhy(
          [
            `A floor measures ${l} feet by ${w} feet. Each box of tile covers ${c} square yards. How many whole boxes are needed to cover the floor?`,
            `地板长 ${l} 英尺，宽 ${w} 英尺。每箱地砖可铺 ${c} 平方码。铺满地板需要多少整箱？`,
          ],
          boxes,
          [
            [
              Math.ceil((l * w) / c),
              `This divides the $${l * w}$ square feet by $${c}$ square yards without converting; a square yard is $9$ square feet.`,
              `这里没有换算，直接用 $${l * w}$ 平方英尺除以 $${c}$ 平方码；$1$ 平方码是 $9$ 平方英尺。`,
            ],
            [boxes + 1, ...near(boxes + 1)],
            down === boxes
              ? [boxes - 1, ...near(boxes - 1)]
              : [
                  down,
                  `This rounds down; $${down}$ boxes leave $${rem}$ square yards uncovered, so round up.`,
                  `这里向下取整了；$${down}$ 箱会剩下 $${rem}$ 平方码铺不到，所以要向上取整。`,
                ],
          ],
          [
            [
              ["The area in square feet", "以平方英尺计的面积"],
              ["Multiply the length by the width:", "长乘宽："],
              [`${l} \\times ${w} = ${l * w}`],
            ],
            [
              ["Into square yards", "换算成平方码"],
              ["A square yard is $3 \\times 3 = 9$ square feet:", "$1$ 平方码是 $3 \\times 3 = 9$ 平方英尺："],
              [`${l * w} \\div 9 = ${yards}`],
            ],
            [
              ["Count the boxes", "数箱数"],
              rem === 0
                ? [`Each box covers $${c}$ square yards, and the division comes out even:`, `每箱铺 $${c}$ 平方码，正好除尽：`]
                : [
                    `Each box covers $${c}$ square yards; $${rem}$ square yards are left over, so round up to $${boxes}$:`,
                    `每箱铺 $${c}$ 平方码；还剩 $${rem}$ 平方码，所以向上取整为 $${boxes}$：`,
                  ],
              [rem === 0 ? `${yards} \\div ${c} = ${boxes}` : `${yards} = ${c} \\times ${down} + ${rem}`],
            ],
          ],
          boxes === 1
            ? [
                `$1 \\times ${c} = ${c}$ square yards covers the $${yards}$ square yards.`,
                `$1 \\times ${c} = ${c}$ 平方码能铺满 $${yards}$ 平方码。`,
              ]
            : [
                `$${boxes} \\times ${c} = ${boxes * c}$ square yards covers the $${yards}$, but $${boxes - 1} \\times ${c} = ${(boxes - 1) * c}$ does not.`,
                `$${boxes} \\times ${c} = ${boxes * c}$ 平方码能铺满 $${yards}$ 平方码，而 $${boxes - 1} \\times ${c} = ${(boxes - 1) * c}$ 平方码不能。`,
              ],
          near,
        );
      },
    ),
  ],
  "using-scientific-notation-with-exponential-values": [
    skill(
      "the-exponent-of-a-quotient",
      ["The exponent of a quotient", "商的指数"],
      [
        "Dividing the numbers in front may give a value below 1. Then the result must be adjusted to scientific notation, which lowers the power of 10 by one.\n\nFor $\\frac{2 \\times 10^{9}}{5 \\times 10^{3}}$: $\\frac{2}{5} = 0.4$ and $10^{9} \\div 10^{3} = 10^{6}$, but $0.4 \\times 10^{6} = 4 \\times 10^{5}$, so the exponent is $5$.\n\n> **Watch out.** Dividing powers of $10$ subtracts the exponents; adding them gives $10^{12}$. Then check the front number: it must be at least $1$ and less than $10$, and $0.4$ is not.",
        "前面的数相除可能得到小于 1 的值。这时要把结果调整成科学记数法，10 的指数就要减一。\n\n对 $\\frac{2 \\times 10^{9}}{5 \\times 10^{3}}$：$\\frac{2}{5} = 0.4$，$10^{9} \\div 10^{3} = 10^{6}$，但 $0.4 \\times 10^{6} = 4 \\times 10^{5}$，所以指数是 $5$。\n\n> **注意。** $10$ 的幂相除是指数相减；相加会得到 $10^{12}$。然后检查前面的数：它必须不小于 $1$ 且小于 $10$，而 $0.4$ 不满足。",
      ],
      (rng) => {
        const a = rng.pick([2, 3, 4, 5, 6, 8, 9]);
        const b = rng.pick([2, 3, 4, 5, 6, 8, 9].filter((v) => v !== a));
        const m = rng.int(6, 15);
        const n = rng.int(1, 5);
        const answer = a >= b ? m - n : m - n - 1;
        const front = (a >= b ? Q.of(a, b) : Q.of(10 * a, b)).toLatex();
        return wholeWhy(
          [
            `The value of $\\frac{${a} \\times 10^{${m}}}{${b} \\times ${pow(10, n)}}$ is written in scientific notation as $d \\times 10^{e}$. What is $e$?`,
            `$\\frac{${a} \\times 10^{${m}}}{${b} \\times ${pow(10, n)}}$ 写成科学记数法 $d \\times 10^{e}$。$e$ 是多少？`,
          ],
          answer,
          [
            a >= b
              ? [
                  m - n - 1,
                  `This lowers the exponent, but $\\frac{${a}}{${b}}$ is already at least $1$ and less than $10$, so no adjustment is needed.`,
                  `这里把指数减了一，但 $\\frac{${a}}{${b}}$ 已经不小于 $1$ 且小于 $10$，不需要调整。`,
                ]
              : [
                  m - n,
                  `This keeps $${pow(10, m - n)}$, but $\\frac{${a}}{${b}}$ is less than $1$; moving a factor of $10$ into it lowers the exponent by one.`,
                  `这里保留了 $${pow(10, m - n)}$，但 $\\frac{${a}}{${b}}$ 小于 $1$；把一个因数 $10$ 移给它，指数就减一。`,
                ],
            [m + n, `This adds the exponents; dividing powers of $10$ subtracts them.`, `这里把指数相加了；$10$ 的幂相除是指数相减。`],
            [
              answer + 2,
              `The quotient is $${front} \\times ${pow(10, answer)}$, so the exponent is not $${answer + 2}$.`,
              `商是 $${front} \\times ${pow(10, answer)}$，所以指数不是 $${answer + 2}$。`,
            ],
          ],
          [
            [
              ["Divide each part", "分别相除"],
              ["Divide the front numbers, and subtract the exponents of $10$:", "前面的数相除，$10$ 的指数相减："],
              [`\\frac{${a}}{${b}} \\times 10^{${m} - ${n}} = \\frac{${a}}{${b}} \\times ${pow(10, m - n)}`],
            ],
            a >= b
              ? [
                  ["Check the front number", "检查前面的数"],
                  [
                    `$\\frac{${a}}{${b}} = ${front}$ is at least $1$ and less than $10$, so the exponent stays $${m - n}$.`,
                    `$\\frac{${a}}{${b}} = ${front}$ 不小于 $1$ 且小于 $10$，所以指数仍是 $${m - n}$。`,
                  ],
                ]
              : [
                  ["Adjust the front number", "调整前面的数"],
                  [
                    `$\\frac{${a}}{${b}}$ is less than $1$, so multiply it by $10$ and lower the exponent by one:`,
                    `$\\frac{${a}}{${b}}$ 小于 $1$，所以把它乘 $10$，指数减一：`,
                  ],
                  [`\\frac{${a}}{${b}} \\times ${pow(10, m - n)} = ${front} \\times ${pow(10, answer)}`],
                ],
          ],
          [
            `$1 \\le ${front} < 10$, so $${front} \\times ${pow(10, answer)}$ is in scientific notation.`,
            `$1 \\le ${front} < 10$，所以 $${front} \\times ${pow(10, answer)}$ 是科学记数法。`,
          ],
          (v) => [
            `The quotient is $${front} \\times ${pow(10, answer)}$, so the exponent is not $${v}$.`,
            `商是 $${front} \\times ${pow(10, answer)}$，所以指数不是 $${v}$。`,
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
        "A front view shows only the tallest stack in each column, because shorter stacks hide behind it. So add the greatest height of each column to find how many squares the view shows.\n\nWith back heights $3, 1, 2$ and front heights $2, 4, 1$, the columns show $3$, $4$ and $2$ squares, so the front view has $3 + 4 + 2 = 9$ squares, while the stack has $13$ cubes.\n\n> **Watch out.** The view does not count every cube: hidden cubes are not seen. It is not just the front row either, since a taller stack behind shows above a shorter one in front.",
        "主视图只显示每列最高的一摞，因为矮的被挡在后面。所以把每列的最大高度相加，就得到视图中的方格数。\n\n后排高度 $3, 1, 2$、前排高度 $2, 4, 1$ 时，三列分别显示 $3$、$4$、$2$ 个方格，所以主视图有 $3 + 4 + 2 = 9$ 个方格，而这堆立方体共有 $13$ 个。\n\n> **注意。** 视图不是数所有立方体：被挡住的看不到。也不只是前排，后面较高的一摞会从前面较矮的一摞上方露出来。",
      ],
      (rng) => {
        const rows = [0, 1].map(() => [0, 1, 2].map(() => rng.int(1, 6)));
        const r0 = rows[0] as number[];
        const r1 = rows[1] as number[];
        const front = [0, 1, 2].reduce((s, i) => s + Math.max(r0[i] as number, r1[i] as number), 0);
        const all = [...r0, ...r1].reduce((s, v) => s + v, 0);
        const tallest = [0, 1, 2].map((i) => Math.max(r0[i] as number, r1[i] as number));
        const frontRow = r1.reduce((s, v) => s + v, 0);
        const near = (v: number) =>
          [
            `The tallest stacks in the three columns are $${tallest.join(", ")}$, which do not add up to $${v}$.`,
            `三列中最高的几摞是 ${tallest.map((x) => `$${x}$`).join("、")}，加起来不是 $${v}$。`,
          ] as const;
        return wholeWhy(
          [
            `A top view of a stack of cubes has rows of heights $${r0.join(", ")}$ (back) and $${r1.join(", ")}$ (front), in three columns. How many squares appear in the view from the front?`,
            `一堆立方体的俯视图有两行高度：$${r0.join(", ")}$（后）和 $${r1.join(", ")}$（前），共三列。从正面看到多少个方格？`,
          ],
          front,
          [
            [
              all,
              `This counts every cube; cubes hidden behind a stack at least as tall do not show in the view.`,
              `这里数了所有立方体；被同样高或更高的一摞挡住的立方体在视图中看不到。`,
            ],
            [front + 1, ...near(front + 1)],
            frontRow === front
              ? [front - 1, ...near(front - 1)]
              : [
                  frontRow,
                  `This counts only the front row; a taller stack behind shows above the one in front.`,
                  `这里只数了前排；后面较高的一摞会从前面一摞的上方露出来。`,
                ],
          ],
          [
            [
              ["The tallest in each column", "每列最高的一摞"],
              ["Each column of the view is as tall as the taller of its two stacks:", "视图中每列的高度是这一列两摞中较高的那一摞："],
              [0, 1, 2].map((i) => `\\max(${r0[i]}, ${r1[i]}) = ${tallest[i]}`),
            ],
            [
              ["Add the columns", "各列相加"],
              ["The view shows this many squares:", "视图中的方格数是："],
              [`${tallest.join(" + ")} = ${front}`],
            ],
          ],
          [
            `The stack has $${r0.join(" + ")} + ${r1.join(" + ")} = ${all}$ cubes, and $${all} - ${front} = ${all - front}$ of them are hidden behind taller or equal stacks.`,
            `这堆立方体共有 $${r0.join(" + ")} + ${r1.join(" + ")} = ${all}$ 个，其中 $${all} - ${front} = ${all - front}$ 个被同样高或更高的一摞挡住了。`,
          ],
          near,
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
        "From the other acute angle, the opposite and adjacent legs trade places. So its tangent is the reciprocal, and the two inverse tangents add up to 90 degrees.\n\nWith $BC = 3$ and $AC = 4$, from $B$ the opposite leg is $AC$ and the adjacent leg is $BC$, so $\\tan B = \\frac{4}{3}$ and $\\angle B = \\tan^{-1}\\left(\\frac{4}{3}\\right)$, while $\\angle A = \\tan^{-1}\\left(\\frac{3}{4}\\right)$.\n\n> **Watch out.** Name the legs from the angle you want: the leg that touches $B$ is adjacent to it. The angle is the inverse tangent of the ratio, not its tangent, and a ratio of the two legs belongs to the tangent, not the sine.",
        "从另一个锐角看，对边和邻边互换。所以它的正切是倒数，两个反正切之和是 90 度。\n\n$BC = 3$，$AC = 4$ 时，从 $B$ 看对边是 $AC$，邻边是 $BC$，所以 $\\tan B = \\frac{4}{3}$，$\\angle B = \\tan^{-1}\\left(\\frac{4}{3}\\right)$，而 $\\angle A = \\tan^{-1}\\left(\\frac{3}{4}\\right)$。\n\n> **注意。** 要从所求的角来确定对边和邻边：与 $B$ 相接的直角边是它的邻边。角是比值的反正切，不是比值的正切；两条直角边之比对应正切，不是正弦。",
      ],
      (rng) => {
        const [a, b] = rng.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], 2) as [number, number];
        const correct = `\\tan^{-1}\\left(\\frac{${b}}{${a}}\\right)`;
        const wrong = [
          `\\tan^{-1}\\left(\\frac{${a}}{${b}}\\right)`,
          `\\tan\\left(\\frac{${b}}{${a}}\\right)`,
          `\\sin^{-1}\\left(\\frac{${b}}{${a}}\\right)`,
        ];
        const named: readonly (readonly [string, string, string])[] = [
          [
            wrong[0]!,
            `This is $\\angle A$: from $A$ the opposite leg is $BC = ${a}$ and the adjacent leg is $AC = ${b}$.`,
            `这是 $\\angle A$：从 $A$ 看对边是 $BC = ${a}$，邻边是 $AC = ${b}$。`,
          ],
          [
            wrong[1]!,
            "This is the tangent of the ratio, a number, not an angle; the angle is the inverse tangent of the ratio.",
            "这是比值的正切，是一个数，不是角；角是比值的反正切。",
          ],
          [
            wrong[2]!,
            `Sine is the opposite leg over the hypotenuse; $\\frac{${b}}{${a}}$ is the opposite leg over the adjacent one, so use the inverse tangent.`,
            `正弦是对边比斜边；$\\frac{${b}}{${a}}$ 是对边比邻边，所以要用反正切。`,
          ],
        ];
        return reasoned(
          chooseFilled(
            rng,
            [
              `In right triangle $ABC$, the right angle is at $C$, $BC = ${a}$ and $AC = ${b}$. Which expression equals the measure of $\\angle B$?`,
              `在直角三角形 $ABC$ 中，直角在 $C$，$BC = ${a}$，$AC = ${b}$。哪个式子等于 $\\angle B$ 的度数？`,
            ],
            correct,
            wrong,
            walked(
              [
                [
                  ["Opposite and adjacent", "对边和邻边"],
                  [
                    `From $B$, the opposite leg is $AC = ${b}$ and the adjacent leg is $BC = ${a}$:`,
                    `从 $B$ 看，对边是 $AC = ${b}$，邻边是 $BC = ${a}$：`,
                  ],
                  [`\\tan B = \\frac{AC}{BC} = \\frac{${b}}{${a}}`],
                ],
                [
                  ["Take the inverse tangent", "取反正切"],
                  ["The angle whose tangent is this ratio is:", "正切等于这个比值的角是："],
                  [`\\angle B = ${correct}`],
                ],
              ],
              [
                `$\\angle A = \\tan^{-1}\\left(\\frac{${a}}{${b}}\\right)$, and the two acute angles add up to $90^{\\circ}$, as their tangents are reciprocals.`,
                `$\\angle A = \\tan^{-1}\\left(\\frac{${a}}{${b}}\\right)$，两个锐角之和是 $90^{\\circ}$，因为它们的正切互为倒数。`,
              ],
            ),
          ),
          choiceReasons(correct, wrong, named, () => [
            `The tangent of $\\angle B$ is $\\frac{${b}}{${a}}$, so this expression does not give $\\angle B$.`,
            `$\\angle B$ 的正切是 $\\frac{${b}}{${a}}$，所以这个式子不等于 $\\angle B$。`,
          ]),
        );
      },
    ),
  ],
  "writing-combined-earnings-expressions": [
    skill(
      "items-from-a-known-total",
      ["Items from a known total", "由总收入求件数"],
      [
        "An earnings expression can be solved when the total is known. Subtract the hourly wages from the total, and divide what remains by the payment for each item.\n\nAt $15$ dollars per hour plus $8$ dollars per repair, a worker who earned $130$ dollars in $6$ hours had $15 \\times 6 = 90$ dollars of wages, leaving $130 - 90 = 40$ dollars, or $40 \\div 8 = 5$ repairs.\n\n> **Watch out.** Take off the wages first: $130 \\div 8$ treats all the pay as repair money. And $40$ is dollars, not repairs; divide by the payment for one repair.",
        "总收入已知时，可以解收入表达式。从总收入中减去小时工资，再把剩下的除以每件的报酬。\n\n每小时 $15$ 美元、每次维修另加 $8$ 美元，工人 $6$ 小时挣了 $130$ 美元，其中工资是 $15 \\times 6 = 90$ 美元，剩下 $130 - 90 = 40$ 美元，即 $40 \\div 8 = 5$ 次维修。\n\n> **注意。** 先减去工资：$130 \\div 8$ 把全部收入都当成了维修报酬。而 $40$ 是美元数，不是维修次数；要除以每次维修的报酬。",
      ],
      (rng) => {
        const w = rng.int(9, 30);
        const h = rng.int(4, 40);
        const p = rng.int(2, 12);
        const n = rng.int(2, 30);
        const total = w * h + p * n;
        return wholeWhy(
          [
            `A worker earns ${w} dollars per hour plus ${p} dollars for each repair. In ${h} hours the worker earned ${w * h + p * n} dollars. How many repairs were done?`,
            `工人每小时挣 ${w} 美元，每次维修另加 ${p} 美元。${h} 小时共挣 ${w * h + p * n} 美元。做了多少次维修？`,
          ],
          n,
          [
            [
              Math.floor(total / p),
              `This divides the whole $${total}$ dollars by $${p}$; subtract the $${w * h}$ dollars of wages first.`,
              `这里用全部 $${total}$ 美元除以 $${p}$；应先减去 $${w * h}$ 美元的工资。`,
            ],
            [
              p * n,
              `This is the repair money in dollars; divide it by $${p}$ dollars per repair.`,
              `这是以美元计的维修报酬；要除以每次的 $${p}$ 美元。`,
            ],
            [
              n + h,
              `$${n + h}$ repairs would make the total $${w * h + p * (n + h)}$ dollars, not $${total}$.`,
              `$${n + h}$ 次维修会使总收入为 $${w * h + p * (n + h)}$ 美元，不是 $${total}$ 美元。`,
            ],
          ],
          [
            [
              ["The wages", "工资"],
              [`$${h}$ hours at $${w}$ dollars per hour:`, `$${h}$ 小时，每小时 $${w}$ 美元：`],
              [`${w} \\times ${h} = ${w * h}`],
            ],
            [
              ["The repair money", "维修报酬"],
              ["Subtract the wages from the total:", "从总收入中减去工资："],
              [`${total} - ${w * h} = ${p * n}`],
            ],
            [
              ["Count the repairs", "数维修次数"],
              [`Each repair pays $${p}$ dollars:`, `每次维修 $${p}$ 美元：`],
              [`${p * n} \\div ${p} = ${n}`],
            ],
          ],
          [
            `$${w} \\times ${h} + ${p} \\times ${n} = ${w * h} + ${p * n} = ${total}$ dollars.`,
            `$${w} \\times ${h} + ${p} \\times ${n} = ${w * h} + ${p * n} = ${total}$ 美元。`,
          ],
          (v) => [
            `$${v}$ repairs would make the total $${w * h + p * v}$ dollars, not $${total}$.`,
            `$${v}$ 次维修会使总收入为 $${w * h + p * v}$ 美元，不是 $${total}$ 美元。`,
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
        'A two-way table supports questions about one group alone. The whole is then the total of that group, not the total of the survey, so divide by the group\'s total.\n\nSuppose $12$ students play a sport and an instrument, $18$ play a sport but no instrument, $10$ play an instrument but no sport, and $20$ play neither. The students who play a sport number $12 + 18 = 30$, so the fraction of them who also play an instrument is $\\frac{12}{30} = \\frac{2}{5}$.\n\n> **Watch out.** Read which group the question is about. "Of the students who play a sport" puts the $30$ sport players in the denominator, not all $60$ students and not the $22$ who play an instrument.',
        "双向表可以回答关于某一组的问题。这时整体是这一组的合计，而不是调查的总数，所以要除以这一组的合计。\n\n假设 $12$ 名学生既运动又演奏乐器，$18$ 名运动但不演奏，$10$ 名演奏但不运动，$20$ 名两者都不做。运动的学生共 $12 + 18 = 30$ 名，所以其中也演奏乐器的占 $\\frac{12}{30} = \\frac{2}{5}$。\n\n> **注意。** 看清题目问的是哪一组。“运动的学生中”说明分母是 $30$ 名运动的学生，不是全部 $60$ 名学生，也不是演奏乐器的 $22$ 名学生。",
      ],
      (rng) => {
        const a = rng.int(5, 40);
        const b = rng.int(5, 40);
        const c = rng.int(5, 40);
        const d = rng.int(5, 40);
        const answer = Q.of(a, a + b);
        const reduced = answer.toLatex() === `\\frac{${a}}{${a + b}}` ? "" : ` = ${answer.toLatex()}`;
        return rationalWhy(
          [
            `In a survey, ${a} students play a sport and an instrument, ${b} play a sport but no instrument, ${c} play an instrument but no sport, and ${d} play neither. What fraction of the students who play a sport also play an instrument?`,
            `调查中，${a} 名学生既运动又演奏乐器，${b} 名运动但不演奏，${c} 名演奏但不运动，${d} 名两者都不做。运动的学生中，也演奏乐器的占几分之几？`,
          ],
          answer,
          [
            [
              Q.of(a, a + c),
              `This divides by the $${a + c}$ students who play an instrument; the group in the question is the $${a + b}$ who play a sport.`,
              `这里除以的是演奏乐器的 $${a + c}$ 名学生；题目中的这一组是运动的 $${a + b}$ 名学生。`,
            ],
            [
              Q.of(a, a + b + c + d),
              `This divides by all $${a + b + c + d}$ students; only the $${a + b}$ who play a sport form the whole.`,
              `这里除以的是全部 $${a + b + c + d}$ 名学生；整体只是运动的 $${a + b}$ 名学生。`,
            ],
            [
              Q.of(b, a + b),
              `This is the fraction of sport players with no instrument; the question asks for those who also play one.`,
              `这是运动的学生中不演奏乐器的比例；题目问的是也演奏乐器的。`,
            ],
          ],
          [
            [
              ["The group", "这一组"],
              ["The students who play a sport, with or without an instrument:", "运动的学生，演奏乐器的和不演奏的都算："],
              [`${a} + ${b} = ${a + b}`],
            ],
            [
              ["The part", "其中的部分"],
              [
                `$${a}$ of them also play an instrument, so divide by the group's total:`,
                `其中 $${a}$ 名也演奏乐器，所以除以这一组的合计：`,
              ],
              [`\\frac{${a}}{${a + b}}${reduced}`],
            ],
          ],
          [
            `$\\frac{${a}}{${a + b}} + \\frac{${b}}{${a + b}} = 1$: the sport players with and without an instrument make up the whole group.`,
            `$\\frac{${a}}{${a + b}} + \\frac{${b}}{${a + b}} = 1$：运动的学生中演奏和不演奏乐器的合起来正是整组。`,
          ],
        );
      },
    ),
  ],
};

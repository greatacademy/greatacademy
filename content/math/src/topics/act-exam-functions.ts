import { t } from "@ga/content";
import { Q } from "@ga/subject-math";

import type { ExamSpec } from "../exam.ts";
import { curveFigure, cx, ordinal, sg, spec, step, tx, words, worked } from "../exam.ts";
import { curvePlot, polyFigure, sasPts } from "../exam-figures.ts";
import { ask, askText, opt } from "./act-exam-kit.ts";

// ACT Math Prep, Functions: notation, logarithms, graphs and their features, sequences and trigonometric functions.

const triples = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [9, 40, 41],
] as const;
const degRad = [
  [30, "\\frac{\\pi}{6}"],
  [45, "\\frac{\\pi}{4}"],
  [60, "\\frac{\\pi}{3}"],
  [90, "\\frac{\\pi}{2}"],
  [120, "\\frac{2\\pi}{3}"],
  [135, "\\frac{3\\pi}{4}"],
  [150, "\\frac{5\\pi}{6}"],
  [180, "\\pi"],
  [210, "\\frac{7\\pi}{6}"],
  [225, "\\frac{5\\pi}{4}"],
  [240, "\\frac{4\\pi}{3}"],
  [270, "\\frac{3\\pi}{2}"],
  [300, "\\frac{5\\pi}{3}"],
  [315, "\\frac{7\\pi}{4}"],
  [330, "\\frac{11\\pi}{6}"],
] as const;

/** pn writes a number to substitute, in parentheses when it is negative. */
const pn = (n: number): string => (n < 0 ? `(${n})` : `${n}`);

/** pow writes b to the power e, leaving out an exponent of 1. */
const pow = (b: number, e: number): string => (e === 1 ? `${b}` : `${b}^{${e}}`);

/** off1 explains a distractor that is one more than the answer. */
const off1 = (what: string, whatZh: string) =>
  t(`This is one more than ${what}; recheck the arithmetic.`, `这比${whatZh}多 $1$；请重新检查计算。`);

/** actExamFunctions are the exam-style questions of the ACT Functions unit that have no SAT counterpart. */
export const actExamFunctions: ExamSpec[] = [
  spec(
    "Evaluating a Function in Context",
    "在情境中求函数值",
    ["interpreting-rate-of-change-and-initial-value-in-context"],
    (rng, hard) => {
      const [f, r, h, k] = [rng.int(2, 12) * 5, rng.int(5, 25), rng.int(2, 12), rng.int(2, 6)];
      if (!hard)
        return ask(
          rng,
          `The cost in dollars of renting a tool for $h$ hours is $C(h) = ${f} + ${r}h$. What is $C(${h})$?`,
          `租工具 $h$ 小时的费用（美元）为 $C(h) = ${f} + ${r}h$。$C(${h})$ 是多少？`,
          f + r * h,
          [(f + r) * h, r * h, f + h, f + r],
          worked(
            [
              step(
                "Substitute the hours",
                "代入小时数",
                `Put $h = ${h}$ into the rule: $C(${h}) = ${f} + ${r}(${h})$.`,
                `把 $h = ${h}$ 代入：$C(${h}) = ${f} + ${r}(${h})$。`,
              ),
              step(
                "Multiply, then add",
                "先乘后加",
                `$${r}(${h}) = ${r * h}$, and $${f} + ${r * h} = ${f + r * h}$.`,
                `$${r}(${h}) = ${r * h}$，$${f} + ${r * h} = ${f + r * h}$。`,
              ),
            ],
            t(
              `The flat $\\$${f}$ plus $${h}$ hours at $\\$${r}$ is $${f} + ${r * h} = ${f + r * h}$ dollars.`,
              `固定的 $${f}$ 美元加上 $${h}$ 小时每小时 $${r}$ 美元，共 $${f} + ${r * h} = ${f + r * h}$ 美元。`,
            ),
            [
              t(
                `This multiplies the flat $\\$${f}$ by the hours too; only the $${r}h$ part grows with $h$.`,
                `这里把固定的 $${f}$ 美元也乘了小时数；只有 $${r}h$ 部分随 $h$ 增长。`,
              ),
              t(`This is only the hourly part; the flat $\\$${f}$ is still owed.`, `这只是按小时计的部分；还要加上固定的 $${f}$ 美元。`),
              t(`This adds the hours instead of multiplying them by $${r}$.`, `这里把小时数直接相加，而不是乘以 $${r}$。`),
              t(`This is $C(1)$, the cost of one hour, not of $${h}$ hours.`, `这是 $C(1)$，即一小时的费用，不是 $${h}$ 小时的。`),
            ],
          ),
        );
      return ask(
        rng,
        `The cost in dollars of renting a tool for $h$ hours is $C(h) = ${f} + ${r}h$. By how many dollars does the cost increase when the time rises from $${h}$ to $${h + k}$ hours?`,
        `租工具 $h$ 小时的费用（美元）为 $C(h) = ${f} + ${r}h$。时间从 $${h}$ 小时增加到 $${h + k}$ 小时，费用增加多少美元？`,
        r * k,
        [f + r * k, f + r * (h + k), r, r * (h + k)],
        worked(
          [
            step(
              "Write both costs",
              "写出两个费用",
              `$C(${h + k}) = ${f} + ${r}(${h + k})$ and $C(${h}) = ${f} + ${r}(${h})$.`,
              `$C(${h + k}) = ${f} + ${r}(${h + k})$，$C(${h}) = ${f} + ${r}(${h})$。`,
            ),
            step(
              "Subtract",
              "相减",
              `The $${f}$ cancels: $C(${h + k}) - C(${h}) = ${r}(${h + k} - ${h}) = ${r}(${k}) = ${r * k}$.`,
              `$${f}$ 相互抵消：$C(${h + k}) - C(${h}) = ${r}(${h + k} - ${h}) = ${r}(${k}) = ${r * k}$。`,
            ),
          ],
          t(
            `$C(${h + k}) = ${f + r * (h + k)}$ and $C(${h}) = ${f + r * h}$, and $${f + r * (h + k)} - ${f + r * h} = ${r * k}$.`,
            `$C(${h + k}) = ${f + r * (h + k)}$，$C(${h}) = ${f + r * h}$，$${f + r * (h + k)} - ${f + r * h} = ${r * k}$。`,
          ),
          [
            t(
              `This adds the flat $\\$${f}$ to the increase; the fee is in both costs and cancels.`,
              `这里把固定的 $${f}$ 美元加进了增加量；两个费用都含这笔钱，相减时抵消。`,
            ),
            t(`This is $C(${h + k})$, the whole new cost, not the increase.`, `这是 $C(${h + k})$，即新的总费用，不是增加量。`),
            t(`This is the increase for one more hour; the time rises by $${k}$ hours.`, `这是多一小时的增加量；时间增加了 $${k}$ 小时。`),
            t(
              `This is the hourly part for all $${h + k}$ hours, not the change from $${h}$ hours.`,
              `这是全部 $${h + k}$ 小时按小时计的部分，不是从 $${h}$ 小时起的变化。`,
            ),
          ],
        ),
      );
    },
  ),
  spec("Evaluating a Multivariable Function", "多元函数求值", ["many-variable-equations"], (rng, hard) => {
    const [a, b, x, y] = [rng.int(2, 9), rng.int(2, 9), rng.int(-6, 9), rng.int(-6, 9)];
    if (!hard) {
      const v = a * x + b * y;
      const swapped = a * y + b * x === v;
      return ask(
        rng,
        `If $f(x, y) = ${a}x + ${b}y$, what is $f(${x}, ${y})$?`,
        `若 $f(x, y) = ${a}x + ${b}y$，$f(${x}, ${y})$ 是多少？`,
        v,
        [swapped ? v + 1 : a * y + b * x, a * x, b * y, (a + b) * (x + y)],
        worked(
          [
            step(
              "Match the inputs",
              "对应输入",
              `The first input is $x = ${x}$ and the second is $y = ${y}$.`,
              `第一个输入是 $x = ${x}$，第二个是 $y = ${y}$。`,
            ),
            step(
              "Substitute and simplify",
              "代入并化简",
              `$${a}${pn(x)} + ${b}${pn(y)} = ${a * x} + ${pn(b * y)} = ${v}$.`,
              `$${a}${pn(x)} + ${b}${pn(y)} = ${a * x} + ${pn(b * y)} = ${v}$。`,
            ),
          ],
          t(`$${v} - ${pn(a * x)} = ${b * y}$, which is $${b}${pn(y)}$.`, `$${v} - ${pn(a * x)} = ${b * y}$，正是 $${b}${pn(y)}$。`),
          [
            swapped
              ? off1(`$${a}${pn(x)} + ${b}${pn(y)}$`, ` $${a}${pn(x)} + ${b}${pn(y)}$ `)
              : t(
                  `This puts $${x}$ in for $y$ and $${y}$ in for $x$; the inputs go in order.`,
                  `这里把 $${x}$ 代给了 $y$，$${y}$ 代给了 $x$；输入要按顺序对应。`,
                ),
            t(`This is only the $x$ term; add the $y$ term too.`, `这只是 $x$ 项；还要加上 $y$ 项。`),
            t(`This is only the $y$ term; add the $x$ term too.`, `这只是 $y$ 项；还要加上 $x$ 项。`),
            t(
              `This multiplies the sum of the coefficients by the sum of the inputs; each coefficient goes with its own variable.`,
              `这里用系数之和乘输入之和；每个系数只乘它自己的变量。`,
            ),
          ],
        ),
      );
    }
    const v = x * x - a * x * y + y * y;
    return ask(
      rng,
      `If $f(x, y) = x^2 - ${a}xy + y^2$, what is $f(${x}, ${y})$?`,
      `若 $f(x, y) = x^2 - ${a}xy + y^2$，$f(${x}, ${y})$ 是多少？`,
      v,
      [x * x + a * x * y + y * y, x * x - a * x * y - y * y, 2 * x - a * x * y + 2 * y, x * x + y * y],
      worked(
        [
          step(
            "Substitute",
            "代入",
            `$f(${x}, ${y}) = (${x})^2 - ${a}(${x})(${y}) + (${y})^2$.`,
            `$f(${x}, ${y}) = (${x})^2 - ${a}(${x})(${y}) + (${y})^2$。`,
          ),
          step(
            "Evaluate each term",
            "计算各项",
            `$(${x})^2 = ${x * x}$, $${a}(${x})(${y}) = ${a * x * y}$ and $(${y})^2 = ${y * y}$.`,
            `$(${x})^2 = ${x * x}$，$${a}(${x})(${y}) = ${a * x * y}$，$(${y})^2 = ${y * y}$。`,
          ),
          step("Combine", "合并", `$${x * x} - ${pn(a * x * y)} + ${y * y} = ${v}$.`, `$${x * x} - ${pn(a * x * y)} + ${y * y} = ${v}$。`),
        ],
        t(
          `$${x * x} + ${y * y} = ${x * x + y * y}$, and taking away $${pn(a * x * y)}$ leaves $${v}$.`,
          `$${x * x} + ${y * y} = ${x * x + y * y}$，再减去 $${pn(a * x * y)}$ 得 $${v}$。`,
        ),
        [
          t(`This adds the middle term; the rule subtracts $${a}xy$.`, `这里加上了中间项；规则是减去 $${a}xy$。`),
          t(
            `This subtracts $y^2$; the rule adds it, and a square is never negative.`,
            `这里减去了 $y^2$；规则是加上它，而平方不会是负数。`,
          ),
          t(`This doubles $x$ and $y$ instead of squaring them.`, `这里把 $x$ 和 $y$ 乘了 $2$，而不是平方。`),
          t(`This leaves out the middle term $-${a}xy$.`, `这里漏掉了中间项 $-${a}xy$。`),
        ],
      ),
    );
  }),
  spec("Performing Operations on Functions", "函数的运算", ["arithmetic-of-functions"], (rng, hard) => {
    const [a, b, c, d, x] = [rng.int(2, 9), rng.nonZero(-9, 9), rng.int(2, 9), rng.nonZero(-9, 9), rng.int(1, 6)];
    const dd = b + d === 0 ? b : d;
    const sum = b + dd;
    if (!hard)
      return ask(
        rng,
        `If $f(x) = ${a}x ${sg(b)}$ and $g(x) = ${c}x ${sg(dd)}$, what is $(f + g)(x)$?`,
        `若 $f(x) = ${a}x ${sg(b)}$，$g(x) = ${c}x ${sg(dd)}$，$(f + g)(x)$ 是什么？`,
        `${a + c}x ${sg(sum)}`,
        [
          `${a * c}x ${sg(sum)}`,
          `${a + c}x ${sg(sum + 1)}`,
          `${a + c + 1}x ${sg(sum)}`,
          `${cx(Math.abs(a - c) + 1)} ${sg(sum)}`,
          `${a + c}x^2 ${sg(sum)}`,
        ],
        worked(
          [
            step(
              "Add the two rules",
              "两个式子相加",
              `$(f + g)(x) = (${a}x ${sg(b)}) + (${c}x ${sg(dd)})$.`,
              `$(f + g)(x) = (${a}x ${sg(b)}) + (${c}x ${sg(dd)})$。`,
            ),
            step(
              "Combine like terms",
              "合并同类项",
              `$${a}x + ${c}x = ${a + c}x$ and $${b} + ${pn(dd)} = ${sum}$.`,
              `$${a}x + ${c}x = ${a + c}x$，$${b} + ${pn(dd)} = ${sum}$。`,
            ),
          ],
          t(
            `At $x = 1$: $f(1) + g(1) = ${a + b} + ${pn(c + dd)} = ${a + c + sum}$, and $${a + c}(1) ${sg(sum)} = ${a + c + sum}$.`,
            `取 $x = 1$：$f(1) + g(1) = ${a + b} + ${pn(c + dd)} = ${a + c + sum}$，而 $${a + c}(1) ${sg(sum)} = ${a + c + sum}$。`,
          ),
          [
            t(`This multiplies the $x$ coefficients; adding functions adds them.`, `这里把 $x$ 的系数相乘了；函数相加时系数相加。`),
            t(`The constant is off by one: $${b} + ${pn(dd)} = ${sum}$.`, `常数项差了 $1$：$${b} + ${pn(dd)} = ${sum}$。`),
            t(`The $x$ coefficient is off by one: $${a} + ${c} = ${a + c}$.`, `$x$ 的系数差了 $1$：$${a} + ${c} = ${a + c}$。`),
            t(
              `This uses the difference of the $x$ coefficients; adding functions adds them.`,
              `这里用的是 $x$ 系数之差；函数相加时系数相加。`,
            ),
            t(`Adding two $x$ terms gives an $x$ term, not $x^2$.`, `两个 $x$ 项相加仍是 $x$ 项，不是 $x^2$。`),
          ],
        ),
      );
    const fx = a * x + b;
    const gx = x + d;
    return ask(
      rng,
      `If $f(x) = ${a}x ${sg(b)}$ and $g(x) = x ${sg(d)}$, what is $(fg)(${x})$?`,
      `若 $f(x) = ${a}x ${sg(b)}$，$g(x) = x ${sg(d)}$，$(fg)(${x})$ 是多少？`,
      fx * gx,
      [fx + gx, a * (x + d) + b, a * x * x + b * d, fx * gx + 1],
      worked(
        [
          step("Evaluate f", "求 f 的值", `$f(${x}) = ${a}(${x}) ${sg(b)} = ${fx}$.`, `$f(${x}) = ${a}(${x}) ${sg(b)} = ${fx}$。`),
          step("Evaluate g", "求 g 的值", `$g(${x}) = ${x} ${sg(d)} = ${gx}$.`, `$g(${x}) = ${x} ${sg(d)} = ${gx}$。`),
          step(
            "Multiply",
            "相乘",
            `$(fg)(${x}) = f(${x}) \\cdot g(${x}) = ${pn(fx)} \\cdot ${pn(gx)} = ${fx * gx}$.`,
            `$(fg)(${x}) = f(${x}) \\cdot g(${x}) = ${pn(fx)} \\cdot ${pn(gx)} = ${fx * gx}$。`,
          ),
        ],
        t(
          `Expanding first, $(fg)(x) = ${a}x^2 ${tx(a * d + b)} ${sg(b * d)}$, and at $x = ${x}$ this is $${a * x * x} + ${pn((a * d + b) * x)} + ${pn(b * d)} = ${fx * gx}$.`,
          `先展开，$(fg)(x) = ${a}x^2 ${tx(a * d + b)} ${sg(b * d)}$，在 $x = ${x}$ 处为 $${a * x * x} + ${pn((a * d + b) * x)} + ${pn(b * d)} = ${fx * gx}$。`,
        ),
        [
          t(`This adds $f(${x})$ and $g(${x})$; $fg$ means their product.`, `这里把 $f(${x})$ 与 $g(${x})$ 相加了；$fg$ 表示乘积。`),
          t(`This is $f(g(${x}))$, a composition, not a product.`, `这是复合 $f(g(${x}))$，不是乘积。`),
          t(
            `This multiplies only the first terms and the last terms; the cross terms are missing.`,
            `这里只把首项相乘、末项相乘；漏掉了交叉项。`,
          ),
          off1(`$${pn(fx)} \\cdot ${pn(gx)}$`, ` $${pn(fx)} \\cdot ${pn(gx)}$ `),
        ],
      ),
    );
  }),
  spec("Composing Functions Algebraically", "用代数方法复合函数", ["function-composition"], (rng, hard) => {
    const [a, b, c] = [rng.int(2, 9), rng.nonZero(-9, 9), rng.nonZero(-9, 9)];
    if (!hard)
      return ask(
        rng,
        `If $f(x) = x^2$ and $g(x) = ${a}x ${sg(b)}$, what is $f(g(x))$?`,
        `若 $f(x) = x^2$，$g(x) = ${a}x ${sg(b)}$，$f(g(x))$ 是什么？`,
        `(${a}x ${sg(b)})^2`,
        [`${a}x^2 ${sg(b)}`, `${a}x^2 + ${b * b}`, `(${a}x ${sg(-b)})^2`, `${a * a}x^2 ${sg(b)}`],
        worked(
          [
            step(
              "Work from the inside",
              "从内层开始",
              `$f(g(x))$ means: first apply $g$, then square the result.`,
              `$f(g(x))$ 表示先用 $g$，再把结果平方。`,
            ),
            step(
              "Substitute",
              "代入",
              `$f$ squares its whole input, so $f(${a}x ${sg(b)}) = (${a}x ${sg(b)})^2$.`,
              `$f$ 把整个输入平方，所以 $f(${a}x ${sg(b)}) = (${a}x ${sg(b)})^2$。`,
            ),
          ],
          t(
            `At $x = 0$: $g(0) = ${b}$ and $f(${b}) = ${b * b}$, and $(${a}(0) ${sg(b)})^2 = ${b * b}$.`,
            `取 $x = 0$：$g(0) = ${b}$，$f(${b}) = ${b * b}$，而 $(${a}(0) ${sg(b)})^2 = ${b * b}$。`,
          ),
          [
            t(`This is $g(f(x))$: it squares $x$ first and then applies $g$.`, `这是 $g(f(x))$：先把 $x$ 平方，再用 $g$。`),
            t(
              `This squares each term separately; the whole input $${a}x ${sg(b)}$ must be squared.`,
              `这里把每一项分别平方；应把整个输入 $${a}x ${sg(b)}$ 平方。`,
            ),
            t(`This changes the sign of the constant in $g$.`, `这里改变了 $g$ 中常数的符号。`),
            t(
              `This squares only the coefficient $${a}$; the constant must be inside the square too.`,
              `这里只把系数 $${a}$ 平方了；常数也必须在平方里面。`,
            ),
          ],
        ),
      );
    const k = a * c + b;
    return ask(
      rng,
      `If $f(x) = ${a}x ${sg(b)}$ and $g(x) = x^2 ${sg(c)}$, what is $f(g(x))$?`,
      `若 $f(x) = ${a}x ${sg(b)}$，$g(x) = x^2 ${sg(c)}$，$f(g(x))$ 是什么？`,
      k === 0 ? `${a}x^2` : `${a}x^2 ${sg(k)}`,
      [
        `${a}x^2 ${sg(c + b === 0 ? 1 : c + b)}`,
        `${a * a}x^2 ${sg(a * b + c === 0 ? 2 : a * b + c)}`,
        `x^2 ${sg(k === 0 ? 3 : k)}`,
        `${a + 1}x^2 ${sg(k === 0 ? 4 : k)}`,
      ],
      worked(
        [
          step(
            "Substitute",
            "代入",
            `Put $g(x)$ in place of $x$ in $f$: $f(g(x)) = ${a}(x^2 ${sg(c)}) ${sg(b)}$.`,
            `把 $f$ 中的 $x$ 换成 $g(x)$：$f(g(x)) = ${a}(x^2 ${sg(c)}) ${sg(b)}$。`,
          ),
          step("Distribute", "分配", `$${a}(x^2 ${sg(c)}) = ${a}x^2 ${sg(a * c)}$.`, `$${a}(x^2 ${sg(c)}) = ${a}x^2 ${sg(a * c)}$。`),
          step(
            "Combine the constants",
            "合并常数",
            `$${a * c} + ${pn(b)} = ${k}$, so $f(g(x)) = ${a}x^2 ${sg(k)}$.`,
            `$${a * c} + ${pn(b)} = ${k}$，所以 $f(g(x)) = ${a}x^2 ${sg(k)}$。`,
          ),
        ],
        t(
          `At $x = 0$: $g(0) = ${c}$ and $f(${c}) = ${a}${pn(c)} ${sg(b)} = ${k}$, which matches the constant term.`,
          `取 $x = 0$：$g(0) = ${c}$，$f(${c}) = ${a}${pn(c)} ${sg(b)} = ${k}$，与常数项一致。`,
        ),
        [
          t(
            `This multiplies only $x^2$ by $${a}$; the constant $${c}$ must be multiplied by $${a}$ too.`,
            `这里只把 $x^2$ 乘了 $${a}$；常数 $${c}$ 也要乘 $${a}$。`,
          ),
          t(
            `This squares the coefficient and mixes up which constant is multiplied; $f(g(x))$ multiplies all of $g(x)$ by $${a}$.`,
            `这里把系数平方了，还弄混了哪个常数被乘；$f(g(x))$ 是把整个 $g(x)$ 乘 $${a}$。`,
          ),
          t(`This drops the coefficient $${a}$ on $x^2$.`, `这里丢掉了 $x^2$ 的系数 $${a}$。`),
          t(`The coefficient of $x^2$ is $${a}$, not $${a + 1}$.`, `$x^2$ 的系数是 $${a}$，不是 $${a + 1}$。`),
        ],
      ),
    );
  }),
  spec("Finding an Inverse Function", "求反函数", ["introduction-to-inverse-functions"], (rng, hard) => {
    const [a, b, x] = [rng.int(2, 9), rng.nonZero(-12, 12), rng.int(1, 12)];
    const y = a * x + b;
    if (!hard)
      return ask(
        rng,
        `If $f(x) = ${a}x ${sg(b)}$, what is $f^{-1}(${y})$?`,
        `若 $f(x) = ${a}x ${sg(b)}$，$f^{-1}(${y})$ 是多少？`,
        x,
        [a * y + b, Q.of(y, a), x + 1, a * x],
        worked(
          [
            step(
              "Set up the equation",
              "列方程",
              `$f^{-1}(${y})$ is the input that $f$ sends to $${y}$: solve $${a}x ${sg(b)} = ${y}$.`,
              `$f^{-1}(${y})$ 是 $f$ 映到 $${y}$ 的输入：解 $${a}x ${sg(b)} = ${y}$。`,
            ),
            step("Undo the constant", "去掉常数", `$${a}x = ${y} ${sg(-b)} = ${a * x}$.`, `$${a}x = ${y} ${sg(-b)} = ${a * x}$。`),
            step("Divide", "相除", `$x = \\frac{${a * x}}{${a}} = ${x}$.`, `$x = \\frac{${a * x}}{${a}} = ${x}$。`),
          ],
          t(`$f(${x}) = ${a}(${x}) ${sg(b)} = ${y}$.`, `$f(${x}) = ${a}(${x}) ${sg(b)} = ${y}$。`),
          [
            t(
              `This is $f(${y})$; the inverse undoes $f$ instead of applying it again.`,
              `这是 $f(${y})$；反函数是还原 $f$，而不是再用一次。`,
            ),
            t(
              `This divides by $${a}$ before undoing the $${b}$; undo the last step of $f$ first.`,
              `这里先除以 $${a}$，没有先去掉 $${b}$；要先还原 $f$ 的最后一步。`,
            ),
            t(`$f(${x + 1}) = ${y + a}$, not $${y}$.`, `$f(${x + 1}) = ${y + a}$，不是 $${y}$。`),
            t(`This undoes the $${b}$ but forgets to divide by $${a}$.`, `这里去掉了 $${b}$，却忘了除以 $${a}$。`),
          ],
        ),
      );
    return ask(
      rng,
      `If $f(x) = ${a}x ${sg(b)}$, which expression is $f^{-1}(x)$?`,
      `若 $f(x) = ${a}x ${sg(b)}$，哪个式子是 $f^{-1}(x)$？`,
      `\\frac{x ${sg(-b)}}{${a}}`,
      [`\\frac{x ${sg(b)}}{${a}}`, `${a}x ${sg(-b)}`, `\\frac{1}{${a}x ${sg(b)}}`, `\\frac{x}{${a}} ${sg(-b)}`],
      worked(
        [
          step("Write y for f(x)", "用 y 表示 f(x)", `$y = ${a}x ${sg(b)}$.`, `$y = ${a}x ${sg(b)}$。`),
          step(
            "Solve for x",
            "解出 x",
            `$${a}x = y ${sg(-b)}$, so $x = \\frac{y ${sg(-b)}}{${a}}$.`,
            `$${a}x = y ${sg(-b)}$，所以 $x = \\frac{y ${sg(-b)}}{${a}}$。`,
          ),
          step(
            "Rename the variables",
            "交换变量名",
            `$f^{-1}(x) = \\frac{x ${sg(-b)}}{${a}}$.`,
            `$f^{-1}(x) = \\frac{x ${sg(-b)}}{${a}}$。`,
          ),
        ],
        t(
          `$f(1) = ${a + b}$, and $\\frac{${a + b} ${sg(-b)}}{${a}} = \\frac{${a}}{${a}} = 1$.`,
          `$f(1) = ${a + b}$，而 $\\frac{${a + b} ${sg(-b)}}{${a}} = \\frac{${a}}{${a}} = 1$。`,
        ),
        [
          t(`This keeps the sign of $${b}$; undoing it reverses the sign.`, `这里保留了 $${b}$ 的符号；还原时符号要相反。`),
          t(`This undoes the $${b}$ but multiplies by $${a}$ instead of dividing.`, `这里去掉了 $${b}$，却乘了 $${a}$，而不是除以它。`),
          t(`This is the reciprocal $\\frac{1}{f(x)}$, which is not the inverse function.`, `这是倒数 $\\frac{1}{f(x)}$，不是反函数。`),
          t(
            `This divides before undoing the $${b}$; the whole $x ${sg(-b)}$ must be divided by $${a}$.`,
            `这里先除后减；应把整个 $x ${sg(-b)}$ 除以 $${a}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Identifying Characteristics of Functions", "判断函数的特征", ["representations-of-functions"], (rng, hard) => {
    const [a, b, c, d] = [rng.int(1, 9), rng.int(10, 19), rng.int(20, 29), rng.int(30, 39)];
    if (!hard)
      return words(
        rng,
        t(
          `Which of these sets of ordered pairs, using $${a}$, $${b}$ and $${c}$, is not a function?`,
          `用 $${a}$、$${b}$、$${c}$ 写成的下列有序数对集合中，哪个不是函数？`,
        ),
        t(`$\\{(${a}, ${b}), (${a}, ${c})\\}$`, `$\\{(${a}, ${b}), (${a}, ${c})\\}$`),
        [
          t(`$\\{(${a}, ${b}), (${b}, ${b})\\}$`, `$\\{(${a}, ${b}), (${b}, ${b})\\}$`),
          t(`$\\{(${a}, ${c}), (${b}, ${d})\\}$`, `$\\{(${a}, ${c}), (${b}, ${d})\\}$`),
          t(`$\\{(${b}, ${c}), (${c}, ${b})\\}$`, `$\\{(${b}, ${c}), (${c}, ${b})\\}$`),
        ],
        worked(
          [
            step("Recall the rule", "回顾定义", `A function gives exactly one output for each input.`, `函数对每个输入恰好给出一个输出。`),
            step(
              "Look at the inputs",
              "看输入",
              `In $\\{(${a}, ${b}), (${a}, ${c})\\}$ the input $${a}$ appears twice, with outputs $${b}$ and $${c}$.`,
              `在 $\\{(${a}, ${b}), (${a}, ${c})\\}$ 中，输入 $${a}$ 出现两次，输出分别是 $${b}$ 和 $${c}$。`,
            ),
          ],
          t(
            `In each of the other sets, the two first coordinates are different, so each input has one output.`,
            `其余每个集合中两个第一坐标都不同，所以每个输入只有一个输出。`,
          ),
          [
            t(
              `The inputs $${a}$ and $${b}$ are different; two inputs may share the output $${b}$.`,
              `输入 $${a}$ 与 $${b}$ 不同；两个输入可以有相同的输出 $${b}$。`,
            ),
            t(`The inputs $${a}$ and $${b}$ are different, so this is a function.`, `输入 $${a}$ 与 $${b}$ 不同，所以这是函数。`),
            t(
              `The inputs $${b}$ and $${c}$ are different; swapped pairs are still a function.`,
              `输入 $${b}$ 与 $${c}$ 不同；交换坐标的数对仍是函数。`,
            ),
          ],
        ),
      );
    return words(
      rng,
      t(
        `The function $f(x) = ${a}x^2 + ${b}$ is compared with $g(x) = ${a}x + ${b}$. Which statement is true?`,
        `比较函数 $f(x) = ${a}x^2 + ${b}$ 与 $g(x) = ${a}x + ${b}$。哪个说法正确？`,
      ),
      t(`$f$ has a least value, and $g$ has none.`, `$f$ 有最小值，$g$ 没有。`),
      [
        t(`$g$ has a least value, and $f$ has none.`, `$g$ 有最小值，$f$ 没有。`),
        t(`Both have a least value.`, `两者都有最小值。`),
        t(`Neither has a least value.`, `两者都没有最小值。`),
      ],
      worked(
        [
          step(
            "Look at f",
            "看 f",
            `$x^2 \\ge 0$, so $f(x) \\ge ${b}$, with $f(0) = ${b}$: the least value is $${b}$.`,
            `$x^2 \\ge 0$，所以 $f(x) \\ge ${b}$，且 $f(0) = ${b}$：最小值是 $${b}$。`,
          ),
          step(
            "Look at g",
            "看 g",
            `$g$ is a line with slope $${a}$; as $x$ decreases, $g(x)$ decreases without bound.`,
            `$g$ 是斜率为 $${a}$ 的直线；$x$ 减小时 $g(x)$ 无限减小。`,
          ),
        ],
        t(
          `$g(-100) = ${b - 100 * a}$ is already below $${b}$, and smaller $x$ give smaller values still.`,
          `$g(-100) = ${b - 100 * a}$ 已经小于 $${b}$，$x$ 越小值越小。`,
        ),
        [
          t(
            `This reverses the two: the line $g$ has no lowest point, and the parabola $f$ does.`,
            `这里把两者弄反了：直线 $g$ 没有最低点，抛物线 $f$ 有。`,
          ),
          t(`The line $g$ keeps falling to the left, so it has no least value.`, `直线 $g$ 向左一直下降，所以没有最小值。`),
          t(
            `$f$ has a least value, $${b}$ at $x = 0$, because $x^2$ is never negative.`,
            `$f$ 有最小值，在 $x = 0$ 处为 $${b}$，因为 $x^2$ 不会为负。`,
          ),
        ],
      ),
    );
  }),
  spec(
    "Determining Function Outputs",
    "确定函数的输出",
    ["finding-a-function-input-for-a-given-output", "linear-functions-in-tabular-form"],
    (rng, hard) => {
      const [a, b, x] = [rng.int(2, 9), rng.int(-9, 12), rng.int(2, 9)];
      const c = rng.int(2, 5);
      if (!hard)
        return ask(
          rng,
          `For a linear function $f$, $f(0) = ${b}$ and $f(1) = ${a + b}$. What is $f(${x})$?`,
          `线性函数 $f$ 满足 $f(0) = ${b}$，$f(1) = ${a + b}$。$f(${x})$ 是多少？`,
          a * x + b,
          [a * x, (a + b) * x, a + b + x, a * x + b + a],
          worked(
            [
              step(
                "Find the slope",
                "求斜率",
                `From $x = 0$ to $x = 1$ the output changes by $${a + b} - ${pn(b)} = ${a}$, so the slope is $${a}$.`,
                `$x$ 从 $0$ 到 $1$，输出变化 $${a + b} - ${pn(b)} = ${a}$，所以斜率是 $${a}$。`,
              ),
              step(
                "Write the rule",
                "写出解析式",
                `$f(0) = ${b}$ is the intercept, so $f(x) = ${a}x ${sg(b)}$.`,
                `$f(0) = ${b}$ 是截距，所以 $f(x) = ${a}x ${sg(b)}$。`,
              ),
              step(
                "Evaluate",
                "求值",
                `$f(${x}) = ${a}(${x}) ${sg(b)} = ${a * x + b}$.`,
                `$f(${x}) = ${a}(${x}) ${sg(b)} = ${a * x + b}$。`,
              ),
            ],
            t(`$f(1) = ${a}(1) ${sg(b)} = ${a + b}$, as given.`, `$f(1) = ${a}(1) ${sg(b)} = ${a + b}$，与已知一致。`),
            [
              t(`This leaves out the intercept $f(0) = ${b}$.`, `这里漏掉了截距 $f(0) = ${b}$。`),
              t(`This multiplies $f(1)$ by $${x}$; only the slope is multiplied by $x$.`, `这里用 $f(1)$ 乘 $${x}$；只有斜率乘 $x$。`),
              t(
                `This adds $${x}$ to $f(1)$ instead of adding the slope $${x - 1}$ more times.`,
                `这里给 $f(1)$ 加上 $${x}$，而不是再加 $${x - 1}$ 次斜率。`,
              ),
              t(`This is $f(${x + 1})$, one step too far.`, `这是 $f(${x + 1})$，多走了一步。`),
            ],
          ),
        );
      const [y1, y2] = [a * x + b, a * (x + c) + b];
      return ask(
        rng,
        `For a linear function $f$, $f(${x}) = ${y1}$ and $f(${x + c}) = ${y2}$. What is $f(${x + 2 * c})$?`,
        `线性函数 $f$ 满足 $f(${x}) = ${y1}$，$f(${x + c}) = ${y2}$。$f(${x + 2 * c})$ 是多少？`,
        y2 + a * c,
        [y2 + a, y2 + c, 2 * y2, y2 + a * c + 1],
        worked(
          [
            step(
              "Find the change",
              "求变化量",
              `When the input rises by $${c}$, the output changes by $${y2} - ${pn(y1)} = ${a * c}$.`,
              `输入增加 $${c}$ 时，输出变化 $${y2} - ${pn(y1)} = ${a * c}$。`,
            ),
            step(
              "Take the same step again",
              "再走同样一步",
              `$${x + 2 * c}$ is another $${c}$ past $${x + c}$, so $f(${x + 2 * c}) = ${y2} + ${a * c} = ${y2 + a * c}$.`,
              `$${x + 2 * c}$ 比 $${x + c}$ 又大 $${c}$，所以 $f(${x + 2 * c}) = ${y2} + ${a * c} = ${y2 + a * c}$。`,
            ),
          ],
          t(
            `The slope is $\\frac{${a * c}}{${c}} = ${a}$, and $f(x) = ${a}x ${sg(b)}$ gives $f(${x + 2 * c}) = ${y2 + a * c}$.`,
            `斜率是 $\\frac{${a * c}}{${c}} = ${a}$，由 $f(x) = ${a}x ${sg(b)}$ 得 $f(${x + 2 * c}) = ${y2 + a * c}$。`,
          ),
          [
            t(
              `This adds the slope once; the input rises by $${c}$, so add the slope $${c}$ times.`,
              `这里只加了一次斜率；输入增加 $${c}$，要加 $${c}$ 次斜率。`,
            ),
            t(
              `This adds the change in the input, $${c}$, instead of the change in the output.`,
              `这里加的是输入的变化 $${c}$，而不是输出的变化。`,
            ),
            t(
              `Doubling $f(${x + c})$ would need the line to pass through the origin with the inputs doubled; neither holds.`,
              `把 $f(${x + c})$ 加倍要求直线过原点且输入加倍；两者都不成立。`,
            ),
            off1(`$${y2} + ${a * c}$`, ` $${y2} + ${a * c}$ `),
          ],
        ),
      );
    },
  ),
  spec(
    "Finding Inputs of Exponential Functions",
    "求指数函数的输入值",
    ["solving-exponential-equations-using-logarithms", "negative-exponents"],
    (rng, hard) => {
      const [a, b, c, x] = [rng.int(2, 9), rng.pick([2, 3, 5]), rng.int(1, 40), rng.int(1, 4)];
      if (!hard) {
        const v = a * b ** x + c;
        return ask(
          rng,
          `The function $f$ is defined by $f(x) = ${a} \\cdot ${b}^x + ${c}$. For what value of $x$ is $f(x) = ${v}$?`,
          `函数 $f$ 定义为 $f(x) = ${a} \\cdot ${b}^x + ${c}$。$x$ 取何值时 $f(x) = ${v}$？`,
          x,
          [x + 1, x + 2, b ** x],
          worked(
            [
              step(
                "Subtract the constant",
                "减去常数",
                `$${a} \\cdot ${b}^x = ${v} - ${c} = ${v - c}$.`,
                `$${a} \\cdot ${b}^x = ${v} - ${c} = ${v - c}$。`,
              ),
              step(
                "Divide by the coefficient",
                "除以系数",
                `$${b}^x = \\frac{${v - c}}{${a}} = ${b ** x}$.`,
                `$${b}^x = \\frac{${v - c}}{${a}} = ${b ** x}$。`,
              ),
              step(
                "Write it as a power",
                "写成幂",
                x === 1 ? `$${b}^x = ${b}$ means $x = 1$.` : `$${b ** x} = ${b}^{${x}}$, so $x = ${x}$.`,
                x === 1 ? `$${b}^x = ${b}$ 意味着 $x = 1$。` : `$${b ** x} = ${b}^{${x}}$，所以 $x = ${x}$。`,
              ),
            ],
            t(`$f(${x}) = ${a} \\cdot ${b ** x} + ${c} = ${v}$.`, `$f(${x}) = ${a} \\cdot ${b ** x} + ${c} = ${v}$。`),
            [
              t(`$f(${x + 1}) = ${a * b ** (x + 1) + c}$, which is too large.`, `$f(${x + 1}) = ${a * b ** (x + 1) + c}$，太大了。`),
              t(`$f(${x + 2}) = ${a * b ** (x + 2) + c}$, which is too large.`, `$f(${x + 2}) = ${a * b ** (x + 2) + c}$，太大了。`),
              t(`This is the value of $${b}^x$, not the exponent $x$.`, `这是 $${b}^x$ 的值，不是指数 $x$。`),
            ],
          ),
        );
      }
      const [pp, q] = [rng.int(1, 5), rng.int(1, 6)];
      const meet = q + 2 * pp;
      return ask(
        rng,
        `The graphs of $g(x) = ${b}^{3x - ${q}}$ and $h(x) = ${b * b}^{x + ${pp}}$ meet at one point. What is the $x$-coordinate of that point?`,
        `$g(x) = ${b}^{3x - ${q}}$ 与 $h(x) = ${b * b}^{x + ${pp}}$ 的图象交于一点。这一点的 $x$ 坐标是多少？`,
        meet,
        [q + pp, Q.of(pp + q, 2), 2 * meet],
        worked(
          [
            step(
              "Use one base",
              "化为同底",
              `$${b * b} = ${b}^2$, so $h(x) = (${b}^2)^{x + ${pp}} = ${b}^{2x + ${2 * pp}}$.`,
              `$${b * b} = ${b}^2$，所以 $h(x) = (${b}^2)^{x + ${pp}} = ${b}^{2x + ${2 * pp}}$。`,
            ),
            step(
              "Set the exponents equal",
              "令指数相等",
              `$${b}^{3x - ${q}} = ${b}^{2x + ${2 * pp}}$ needs $3x - ${q} = 2x + ${2 * pp}$.`,
              `$${b}^{3x - ${q}} = ${b}^{2x + ${2 * pp}}$ 要求 $3x - ${q} = 2x + ${2 * pp}$。`,
            ),
            step("Solve", "求解", `$x = ${q} + ${2 * pp} = ${meet}$.`, `$x = ${q} + ${2 * pp} = ${meet}$。`),
          ],
          t(
            `At $x = ${meet}$ both exponents in base $${b}$ are $${3 * meet - q}$: $3(${meet}) - ${q} = ${3 * meet - q}$ and $2(${meet}) + ${2 * pp} = ${2 * meet + 2 * pp}$.`,
            `$x = ${meet}$ 时以 $${b}$ 为底的两个指数都是 $${3 * meet - q}$：$3(${meet}) - ${q} = ${3 * meet - q}$，$2(${meet}) + ${2 * pp} = ${2 * meet + 2 * pp}$。`,
          ),
          [
            t(
              `This keeps the exponent $x + ${pp}$ after changing the base to $${b}$; the power $2$ must multiply the whole exponent.`,
              `这里把底数换成 $${b}$ 后仍用指数 $x + ${pp}$；指数 $2$ 要乘整个指数。`,
            ),
            t(
              `This sets $3x - ${q}$ equal to $x + ${pp}$ and also miscombines the terms; first rewrite $${b * b}$ as $${b}^2$.`,
              `这里令 $3x - ${q}$ 等于 $x + ${pp}$，合并时也出错；应先把 $${b * b}$ 写成 $${b}^2$。`,
            ),
            t(
              `This doubles the solution; $3x - 2x$ is $x$, not $\\frac{x}{2}$.`,
              `这里把解加倍了；$3x - 2x$ 是 $x$，不是 $\\frac{x}{2}$。`,
            ),
          ],
        ),
      );
    },
  ),
  spec("Evaluating Logarithms", "对数求值", ["converting-between-exponential-and-logarithmic-form"], (rng, hard) => {
    const [b, n, m] = [rng.int(2, 7), rng.int(2, 4), rng.int(1, 3)];
    const e = m + 3 * b;
    if (!hard)
      return ask(
        rng,
        `What is the value of $\\log_{${b}} ${b ** n} + ${e}$?`,
        `$\\log_{${b}} ${b ** n} + ${e}$ 的值是多少？`,
        n + e,
        [b ** n + e, n, b + e, n + e + 1],
        worked(
          [
            step(
              "Ask the logarithm's question",
              "理解对数的含义",
              `$\\log_{${b}} ${b ** n}$ asks: to what power must $${b}$ be raised to give $${b ** n}$?`,
              `$\\log_{${b}} ${b ** n}$ 问的是：$${b}$ 的几次方等于 $${b ** n}$？`,
            ),
            step(
              "Find the power",
              "求指数",
              `$${b}^{${n}} = ${b ** n}$, so $\\log_{${b}} ${b ** n} = ${n}$.`,
              `$${b}^{${n}} = ${b ** n}$，所以 $\\log_{${b}} ${b ** n} = ${n}$。`,
            ),
            step("Add", "相加", `$${n} + ${e} = ${n + e}$.`, `$${n} + ${e} = ${n + e}$。`),
          ],
          t(`$${b}^{${n}} = ${b ** n}$, so the logarithm really is $${n}$.`, `$${b}^{${n}} = ${b ** n}$，所以对数确实是 $${n}$。`),
          [
            t(`This uses $${b ** n}$ itself; the logarithm is the exponent $${n}$.`, `这里直接用了 $${b ** n}$；对数是指数 $${n}$。`),
            t(`This is only the logarithm; the $${e}$ must be added.`, `这只是对数的值；还要加上 $${e}$。`),
            t(`This uses the base $${b}$ in place of the logarithm.`, `这里用底数 $${b}$ 代替了对数。`),
            off1(`$${n} + ${e}$`, ` $${n} + ${e}$ `),
          ],
        ),
      );
    return ask(
      rng,
      `What is the value of $\\log_{${b}} \\frac{1}{${b ** n}} + \\log_{${b + 1}} ${(b + 1) ** m}$?`,
      `$\\log_{${b}} \\frac{1}{${b ** n}} + \\log_{${b + 1}} ${(b + 1) ** m}$ 的值是多少？`,
      m - n,
      [n + m, n - m === m - n ? n + m + 1 : n - m, m, -n],
      worked(
        [
          step(
            "Evaluate the first logarithm",
            "求第一个对数",
            `$\\frac{1}{${b ** n}} = ${b}^{-${n}}$, so $\\log_{${b}} \\frac{1}{${b ** n}} = -${n}$.`,
            `$\\frac{1}{${b ** n}} = ${b}^{-${n}}$，所以 $\\log_{${b}} \\frac{1}{${b ** n}} = -${n}$。`,
          ),
          step(
            "Evaluate the second logarithm",
            "求第二个对数",
            `$${pow(b + 1, m)} = ${(b + 1) ** m}$, so $\\log_{${b + 1}} ${(b + 1) ** m} = ${m}$.`,
            `$${pow(b + 1, m)} = ${(b + 1) ** m}$，所以 $\\log_{${b + 1}} ${(b + 1) ** m} = ${m}$。`,
          ),
          step("Add", "相加", `$-${n} + ${m} = ${m - n}$.`, `$-${n} + ${m} = ${m - n}$。`),
        ],
        t(
          `$${b}^{-${n}} = \\frac{1}{${b}^{${n}}} = \\frac{1}{${b ** n}}$, so the first logarithm is negative.`,
          `$${b}^{-${n}} = \\frac{1}{${b}^{${n}}} = \\frac{1}{${b ** n}}$，所以第一个对数是负的。`,
        ),
        [
          t(
            `This treats $\\log_{${b}} \\frac{1}{${b ** n}}$ as $${n}$; a reciprocal gives a negative exponent.`,
            `这里把 $\\log_{${b}} \\frac{1}{${b ** n}}$ 当成了 $${n}$；倒数对应负指数。`,
          ),
          n - m === m - n
            ? t(`This ignores the sign of the first logarithm and is off by one.`, `这里忽略了第一个对数的符号，而且差了 $1$。`)
            : t(
                `This has the signs reversed: the first logarithm is $-${n}$ and the second is $${m}$.`,
                `这里符号弄反了：第一个对数是 $-${n}$，第二个是 $${m}$。`,
              ),
          t(`This is only the second logarithm.`, `这只是第二个对数。`),
          t(`This is only the first logarithm.`, `这只是第一个对数。`),
        ],
      ),
    );
  }),
  spec("Applying Logarithm Properties", "应用对数性质", ["combining-laws-of-logarithms"], (rng, hard) => {
    const [b, pw, q, k] = [rng.int(2, 5), rng.int(1, 4), rng.int(1, 4), rng.int(2, 7)];
    if (!hard)
      return ask(
        rng,
        `What is $\\log_{${b}} ${b ** pw * k} - \\log_{${b}} ${k}$?`,
        `$\\log_{${b}} ${b ** pw * k} - \\log_{${b}} ${k}$ 等于多少？`,
        pw,
        [pw + 1, b ** pw, pw * k, k],
        worked(
          [
            step(
              "Use the quotient rule",
              "用商的法则",
              `$\\log_{${b}} M - \\log_{${b}} N = \\log_{${b}} \\frac{M}{N}$, so this is $\\log_{${b}} \\frac{${b ** pw * k}}{${k}}$.`,
              `$\\log_{${b}} M - \\log_{${b}} N = \\log_{${b}} \\frac{M}{N}$，所以原式为 $\\log_{${b}} \\frac{${b ** pw * k}}{${k}}$。`,
            ),
            step("Divide", "相除", `$\\frac{${b ** pw * k}}{${k}} = ${b ** pw}$.`, `$\\frac{${b ** pw * k}}{${k}} = ${b ** pw}$。`),
            step(
              "Evaluate",
              "求值",
              `$${b ** pw} = ${pow(b, pw)}$, so $\\log_{${b}} ${b ** pw} = ${pw}$.`,
              `$${b ** pw} = ${pow(b, pw)}$，所以 $\\log_{${b}} ${b ** pw} = ${pw}$。`,
            ),
          ],
          t(
            `$${pow(b, pw)} \\cdot ${k} = ${b ** pw * k}$, so the first logarithm is $${pw}$ more than the second.`,
            `$${pow(b, pw)} \\cdot ${k} = ${b ** pw * k}$，所以第一个对数比第二个大 $${pw}$。`,
          ),
          [
            t(`$${b}^{${pw + 1}} = ${b ** (pw + 1)}$, not $${b ** pw}$.`, `$${b}^{${pw + 1}} = ${b ** (pw + 1)}$，不是 $${b ** pw}$。`),
            t(`This is the quotient $${b ** pw}$ itself; take its logarithm.`, `这是商 $${b ** pw}$ 本身；还要取对数。`),
            t(`This multiplies by $${k}$; a difference of logarithms divides the numbers.`, `这里乘了 $${k}$；对数之差对应真数相除。`),
            t(`This is the number $${k}$ from the second logarithm, not the result.`, `这是第二个对数中的数 $${k}$，不是结果。`),
          ],
        ),
      );
    const alt = k + pw + q === k * pw + q;
    return ask(
      rng,
      `If $\\log_{${b}} x = ${pw}$ and $\\log_{${b}} y = ${q}$, what is $\\log_{${b}} (x^{${k}}y)$?`,
      `若 $\\log_{${b}} x = ${pw}$，$\\log_{${b}} y = ${q}$，$\\log_{${b}} (x^{${k}}y)$ 是多少？`,
      k * pw + q,
      [k * pw * q, k * (pw + q), pw + q, alt ? k * pw + q + 1 : k + pw + q],
      worked(
        [
          step(
            "Split the product",
            "拆开乘积",
            `$\\log_{${b}} (x^{${k}}y) = \\log_{${b}} x^{${k}} + \\log_{${b}} y$.`,
            `$\\log_{${b}} (x^{${k}}y) = \\log_{${b}} x^{${k}} + \\log_{${b}} y$。`,
          ),
          step(
            "Bring down the power",
            "把指数提到前面",
            `$\\log_{${b}} x^{${k}} = ${k}\\log_{${b}} x = ${k}(${pw}) = ${k * pw}$.`,
            `$\\log_{${b}} x^{${k}} = ${k}\\log_{${b}} x = ${k}(${pw}) = ${k * pw}$。`,
          ),
          step("Add", "相加", `$${k * pw} + ${q} = ${k * pw + q}$.`, `$${k * pw} + ${q} = ${k * pw + q}$。`),
        ],
        t(
          `With $x = ${pow(b, pw)}$ and $y = ${pow(b, q)}$, $x^{${k}}y = ${b}^{${k * pw} + ${q}} = ${b}^{${k * pw + q}}$.`,
          `由 $x = ${pow(b, pw)}$，$y = ${pow(b, q)}$，得 $x^{${k}}y = ${b}^{${k * pw} + ${q}} = ${b}^{${k * pw + q}}$。`,
        ),
        [
          t(`This multiplies the logarithms; the logarithm of a product is a sum.`, `这里把对数相乘了；乘积的对数是和。`),
          t(
            `This applies the power $${k}$ to $y$ as well; only $x$ is raised to $${k}$.`,
            `这里把指数 $${k}$ 也用到了 $y$ 上；只有 $x$ 是 $${k}$ 次方。`,
          ),
          t(`This ignores the power $${k}$ on $x$.`, `这里忽略了 $x$ 的指数 $${k}$。`),
          alt
            ? off1(`$${k}(${pw}) + ${q}$`, ` $${k}(${pw}) + ${q}$ `)
            : t(
                `This adds the power $${k}$ instead of multiplying $\\log_{${b}} x$ by it.`,
                `这里把指数 $${k}$ 加上了，而不是用它乘 $\\log_{${b}} x$。`,
              ),
        ],
      ),
    );
  }),
  spec(
    "Relating Exponential and Logarithmic Forms",
    "指数形式与对数形式的关系",
    ["converting-between-exponential-and-logarithmic-form"],
    (rng, hard) => {
      const [b, n, a] = [rng.int(2, 12), rng.int(2, 9), rng.int(2, 30)];
      if (!hard)
        return ask(
          rng,
          `Which equation is equivalent to $${b}^{x} = ${a}$?`,
          `哪个方程与 $${b}^{x} = ${a}$ 等价？`,
          `x = \\log_{${b}} ${a}`,
          [`x = \\log_{${a}} ${b}`, `${b} = \\log_{x} ${a}`, `${a} = \\log_{${b}} x`, `x = ${a}^{${b}}`],
          worked(
            [
              step(
                "Recall the definition",
                "回顾定义",
                `$b^y = N$ means the same as $y = \\log_b N$: a logarithm is an exponent.`,
                `$b^y = N$ 与 $y = \\log_b N$ 意思相同：对数就是指数。`,
              ),
              step(
                "Match the parts",
                "对应各部分",
                `Here the base is $${b}$, the exponent is $x$ and the result is $${a}$, so $x = \\log_{${b}} ${a}$.`,
                `这里底数是 $${b}$，指数是 $x$，结果是 $${a}$，所以 $x = \\log_{${b}} ${a}$。`,
              ),
            ],
            t(
              `Turning it back: $x = \\log_{${b}} ${a}$ says $${b}$ to the power $x$ is $${a}$, which is $${b}^{x} = ${a}$.`,
              `反过来：$x = \\log_{${b}} ${a}$ 表示 $${b}$ 的 $x$ 次方是 $${a}$，即 $${b}^{x} = ${a}$。`,
            ),
            [
              t(
                `This swaps the base and the result; the base of the power, $${b}$, is the base of the logarithm.`,
                `这里把底数和结果交换了；幂的底数 $${b}$ 就是对数的底数。`,
              ),
              t(
                `This makes $x$ the base; in $${b}^{x}$ the base is $${b}$ and $x$ is the exponent.`,
                `这里把 $x$ 当作底数；在 $${b}^{x}$ 中底数是 $${b}$，$x$ 是指数。`,
              ),
              t(
                `This says $${b}^{${a}} = x$; the exponent in the original is $x$, not $${a}$.`,
                `这表示 $${b}^{${a}} = x$；原式中的指数是 $x$，不是 $${a}$。`,
              ),
              t(`This is a power, not the logarithm that undoes $${b}^{x}$.`, `这是一个幂，不是还原 $${b}^{x}$ 的对数。`),
            ],
          ),
        );
      return ask(
        rng,
        `Which equation is equivalent to $\\log_{${b}} x = ${n}$?`,
        `哪个方程与 $\\log_{${b}} x = ${n}$ 等价？`,
        `x = ${b}^{${n}}`,
        [`x = ${n}^{${b}}`, `${b} = x^{${n}}`, `x = ${b * n}`, `${n} = x^{${b}}`, `x = ${b + n}`, `x = ${b}^{${n + 1}}`],
        worked(
          [
            step("Recall the definition", "回顾定义", `$\\log_b N = y$ means $b^y = N$.`, `$\\log_b N = y$ 表示 $b^y = N$。`),
            step(
              "Match the parts",
              "对应各部分",
              `The base is $${b}$, the logarithm $${n}$ is the exponent and $x$ is the result, so $x = ${b}^{${n}}$.`,
              `底数是 $${b}$，对数 $${n}$ 是指数，$x$ 是结果，所以 $x = ${b}^{${n}}$。`,
            ),
          ],
          t(
            `$\\log_{${b}} ${b}^{${n}} = ${n}$, because $${b}$ must be raised to the power $${n}$.`,
            `$\\log_{${b}} ${b}^{${n}} = ${n}$，因为 $${b}$ 要取 $${n}$ 次方。`,
          ),
          [
            t(`This swaps the base and the exponent.`, `这里把底数和指数交换了。`),
            t(
              `This makes $x$ the base; the base of the logarithm, $${b}$, is the base of the power.`,
              `这里把 $x$ 当作底数；对数的底数 $${b}$ 才是幂的底数。`,
            ),
            t(
              `This multiplies $${b}$ by $${n}$; the exponent means repeated multiplication of $${b}$.`,
              `这里用 $${b}$ 乘 $${n}$；指数表示 $${b}$ 连乘。`,
            ),
            t(`This puts $x$ as the base and $${b}$ as the exponent.`, `这里把 $x$ 作为底数，$${b}$ 作为指数。`),
            t(`This adds $${b}$ and $${n}$; the logarithm is an exponent.`, `这里把 $${b}$ 和 $${n}$ 相加了；对数是指数。`),
            t(`The exponent is $${n}$, not $${n + 1}$.`, `指数是 $${n}$，不是 $${n + 1}$。`),
          ],
        ),
      );
    },
  ),
  spec("Solving Logarithmic Equations", "解对数方程", ["solving-exponential-equations-using-logarithms"], (rng, hard) => {
    const [b, n, c, a] = [rng.int(2, 5), rng.int(2, 4), rng.int(1, 20), rng.int(2, 5)];
    if (!hard)
      return ask(
        rng,
        `What value of $x$ satisfies $\\log_{${b}} (x - ${c}) = ${n}$?`,
        `哪个 $x$ 满足 $\\log_{${b}} (x - ${c}) = ${n}$？`,
        b ** n + c,
        [b ** n - c, b * n + c, n + c, b ** n],
        worked(
          [
            step(
              "Rewrite as a power",
              "写成指数形式",
              `$\\log_{${b}} (x - ${c}) = ${n}$ means $x - ${c} = ${b}^{${n}} = ${b ** n}$.`,
              `$\\log_{${b}} (x - ${c}) = ${n}$ 表示 $x - ${c} = ${b}^{${n}} = ${b ** n}$。`,
            ),
            step("Solve", "求解", `$x = ${b ** n} + ${c} = ${b ** n + c}$.`, `$x = ${b ** n} + ${c} = ${b ** n + c}$。`),
          ],
          t(
            `$${b ** n + c} - ${c} = ${b ** n} = ${b}^{${n}}$, so the logarithm is $${n}$.`,
            `$${b ** n + c} - ${c} = ${b ** n} = ${b}^{${n}}$，所以对数是 $${n}$。`,
          ),
          [
            t(`This subtracts $${c}$; undoing $x - ${c}$ adds $${c}$.`, `这里减去了 $${c}$；还原 $x - ${c}$ 要加 $${c}$。`),
            t(
              `This multiplies $${b}$ by $${n}$ instead of raising $${b}$ to the power $${n}$.`,
              `这里用 $${b}$ 乘 $${n}$，而不是求 $${b}$ 的 $${n}$ 次方。`,
            ),
            t(
              `This adds $${c}$ to the logarithm itself; first rewrite the equation as a power.`,
              `这里直接给对数值加了 $${c}$；应先把方程写成指数形式。`,
            ),
            t(`This is $x - ${c}$; add $${c}$ to find $x$.`, `这是 $x - ${c}$ 的值；再加 $${c}$ 才是 $x$。`),
          ],
        ),
      );
    return ask(
      rng,
      `What value of $x$ satisfies $\\log_{${b}} x + \\log_{${b}} ${a} = ${n}$? Give an exact value.`,
      `哪个 $x$ 满足 $\\log_{${b}} x + \\log_{${b}} ${a} = ${n}$？（给出确切值。）`,
      Q.of(b ** n, a),
      [b ** n - a, b ** n, a * b ** n, n - a],
      worked(
        [
          step(
            "Combine the logarithms",
            "合并对数",
            `A sum of logarithms is the logarithm of a product: $\\log_{${b}} (${a}x) = ${n}$.`,
            `对数之和是乘积的对数：$\\log_{${b}} (${a}x) = ${n}$。`,
          ),
          step("Rewrite as a power", "写成指数形式", `$${a}x = ${b}^{${n}} = ${b ** n}$.`, `$${a}x = ${b}^{${n}} = ${b ** n}$。`),
          step("Divide", "相除", `$x = ${Q.of(b ** n, a).toLatex()}$.`, `$x = ${Q.of(b ** n, a).toLatex()}$。`),
        ],
        t(
          `$${a} \\cdot ${Q.of(b ** n, a).toLatex()} = ${b ** n} = ${b}^{${n}}$, so the sum of the logarithms is $${n}$.`,
          `$${a} \\cdot ${Q.of(b ** n, a).toLatex()} = ${b ** n} = ${b}^{${n}}$，所以两个对数之和是 $${n}$。`,
        ),
        [
          t(
            `This subtracts $${a}$; adding logarithms multiplies $x$ by $${a}$, so divide.`,
            `这里减去了 $${a}$；对数相加对应 $x$ 乘 $${a}$，所以应相除。`,
          ),
          t(`This ignores the $\\log_{${b}} ${a}$ term.`, `这里忽略了 $\\log_{${b}} ${a}$ 这一项。`),
          t(`This multiplies by $${a}$; to undo $${a}x$, divide by $${a}$.`, `这里乘了 $${a}$；要还原 $${a}x$ 应除以 $${a}$。`),
          t(
            `This subtracts $${a}$ from the logarithm's value; combine the logarithms first.`,
            `这里从对数值中减去了 $${a}$；应先合并对数。`,
          ),
        ],
      ),
    );
  }),
  spec("Identifying Features of Logarithmic Functions", "判断对数函数的特征", ["graphing-logarithmic-functions"], (rng, hard) => {
    const [b, c, d] = [rng.int(2, 9), rng.int(1, 12), rng.nonZero(-9, 9)];
    if (!hard)
      return ask(
        rng,
        `What is the domain of $f(x) = \\log_{${b}} (x - ${c})$?`,
        `$f(x) = \\log_{${b}} (x - ${c})$ 的定义域是什么？`,
        `x > ${c}`,
        [`x \\ge ${c}`, `x > ${-c}`, `x > ${b}`, `x < ${c}`, `x > 0`],
        worked(
          [
            step(
              "State the condition",
              "写出条件",
              `A logarithm is defined only for positive inputs, so $x - ${c} > 0$.`,
              `对数只对正的输入有定义，所以 $x - ${c} > 0$。`,
            ),
            step("Solve", "求解", `$x > ${c}$.`, `$x > ${c}$。`),
          ],
          t(
            `At $x = ${c}$ the input is $0$, and $\\log_{${b}} 0$ is not defined; at $x = ${c + 1}$ the input is $1$ and $f = 0$.`,
            `$x = ${c}$ 时输入为 $0$，$\\log_{${b}} 0$ 没有定义；$x = ${c + 1}$ 时输入为 $1$，$f = 0$。`,
          ),
          [
            t(
              `This includes $x = ${c}$, where the input is $0$; a logarithm of $0$ is not defined.`,
              `这里包含了 $x = ${c}$，此时输入为 $0$；$0$ 的对数没有定义。`,
            ),
            t(`This has the sign wrong: $x - ${c} > 0$ gives $x > ${c}$.`, `这里符号错了：$x - ${c} > 0$ 得 $x > ${c}$。`),
            t(
              `The base $${b}$ does not limit the inputs; the expression $x - ${c}$ does.`,
              `底数 $${b}$ 不限制输入；限制输入的是 $x - ${c}$。`,
            ),
            t(`This reverses the inequality; the input must be positive.`, `这里把不等号弄反了；输入必须为正。`),
            t(
              `This is the domain of $\\log_{${b}} x$, before the shift right by $${c}$.`,
              `这是 $\\log_{${b}} x$ 的定义域，还没有向右平移 $${c}$。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `What is the vertical asymptote of the graph of $y = \\log_{${b}} (x + ${c}) ${sg(d)}$?`,
      `$y = \\log_{${b}} (x + ${c}) ${sg(d)}$ 的图像的竖直渐近线是什么？`,
      `x = ${-c}`,
      [`x = ${c}`, `y = ${d}`, `x = ${d}`, `x = ${-c + 1}`],
      worked(
        [
          step(
            "Find where the input is zero",
            "求输入为零处",
            `$\\log_{${b}} x$ has the asymptote $x = 0$, where its input reaches $0$. Here $x + ${c} = 0$ at $x = ${-c}$.`,
            `$\\log_{${b}} x$ 的渐近线是 $x = 0$，即输入为 $0$ 处。这里 $x + ${c} = 0$ 在 $x = ${-c}$ 处。`,
          ),
          step(
            "Ignore the vertical shift",
            "上下平移不影响",
            `Adding $${d}$ moves the graph up or down, which does not move a vertical line.`,
            `加上 $${d}$ 只使图像上下移动，不会移动竖直线。`,
          ),
        ],
        t(
          `The graph is $y = \\log_{${b}} x$ moved left $${c}$, so its asymptote moves from $x = 0$ to $x = ${-c}$.`,
          `图像是 $y = \\log_{${b}} x$ 向左移 $${c}$，所以渐近线从 $x = 0$ 移到 $x = ${-c}$。`,
        ),
        [
          t(`This has the sign wrong; $x + ${c}$ shifts the graph left.`, `这里符号错了；$x + ${c}$ 使图像左移。`),
          t(
            `A logarithmic graph has no horizontal asymptote; $${d}$ is only a vertical shift.`,
            `对数函数的图像没有水平渐近线；$${d}$ 只是上下平移。`,
          ),
          t(
            `The constant $${d}$ shifts the graph vertically and does not give the asymptote.`,
            `常数 $${d}$ 使图像上下平移，不决定渐近线。`,
          ),
          t(
            `At $x = ${-c + 1}$ the input is $1$, where the graph crosses height $${d}$; the asymptote is where the input is $0$.`,
            `$x = ${-c + 1}$ 时输入为 $1$，图像在此处高度为 $${d}$；渐近线在输入为 $0$ 处。`,
          ),
        ],
      ),
    );
  }),
  spec("Determining Domain From an Equation", "由方程确定定义域", ["domain-of-a-function"], (rng, hard) => {
    const [a, c, k] = [rng.int(2, 9), rng.int(1, 15), rng.int(2, 7)];
    if (!hard)
      return ask(
        rng,
        `What is the domain of $f(x) = \\frac{${a}}{x - ${c}}$?`,
        `$f(x) = \\frac{${a}}{x - ${c}}$ 的定义域是什么？`,
        `x \\ne ${c}`,
        [`x \\ne ${-c}`, `x > ${c}`, `x \\ne ${a}`, `\\text{all real numbers}`],
        worked(
          [
            step(
              "Find the forbidden input",
              "找出不允许的输入",
              `A fraction is not defined when its denominator is $0$: $x - ${c} = 0$ at $x = ${c}$.`,
              `分母为 $0$ 时分式没有定义：$x - ${c} = 0$ 在 $x = ${c}$ 处。`,
            ),
            step(
              "State the domain",
              "写出定义域",
              `Every other real number works, so the domain is $x \\ne ${c}$.`,
              `其余实数都可以，所以定义域是 $x \\ne ${c}$。`,
            ),
          ],
          t(
            `$f(${c + 1}) = ${a}$ and $f(${c - 1}) = ${-a}$ both exist, but $f(${c})$ would divide by $0$.`,
            `$f(${c + 1}) = ${a}$ 和 $f(${c - 1}) = ${-a}$ 都存在，但 $f(${c})$ 要除以 $0$。`,
          ),
          [
            t(`At $x = ${-c}$ the denominator is $${-2 * c}$, not $0$.`, `$x = ${-c}$ 时分母是 $${-2 * c}$，不是 $0$。`),
            t(`Inputs below $${c}$ are allowed too; only $x = ${c}$ is excluded.`, `小于 $${c}$ 的输入也可以；只排除 $x = ${c}$。`),
            t(`The numerator $${a}$ can be anything; only the denominator must not be $0$.`, `分子 $${a}$ 不受限制；只是分母不能为 $0$。`),
            t(`$x = ${c}$ makes the denominator $0$, so it is not in the domain.`, `$x = ${c}$ 使分母为 $0$，所以不在定义域内。`),
          ],
        ),
      );
    return ask(
      rng,
      `What is the domain of $f(x) = \\sqrt{${k}x - ${k * c}}$?`,
      `$f(x) = \\sqrt{${k}x - ${k * c}}$ 的定义域是什么？`,
      `x \\ge ${c}`,
      [`x \\le ${c}`, `x > ${c}`, `x \\ge ${k * c}`, `x \\ge ${-c}`],
      worked(
        [
          step(
            "State the condition",
            "写出条件",
            `A square root needs a nonnegative input: $${k}x - ${k * c} \\ge 0$.`,
            `平方根要求输入非负：$${k}x - ${k * c} \\ge 0$。`,
          ),
          step("Solve", "求解", `$${k}x \\ge ${k * c}$, so $x \\ge ${c}$.`, `$${k}x \\ge ${k * c}$，所以 $x \\ge ${c}$。`),
        ],
        t(
          `$f(${c}) = \\sqrt{0} = 0$ exists, while $f(${c - 1})$ would need $\\sqrt{${-k}}$.`,
          `$f(${c}) = \\sqrt{0} = 0$ 存在，而 $f(${c - 1})$ 需要 $\\sqrt{${-k}}$。`,
        ),
        [
          t(`This reverses the inequality; the input of the root must be at least $0$.`, `这里把不等号弄反了；根号内必须至少为 $0$。`),
          t(`This leaves out $x = ${c}$, where $\\sqrt{0} = 0$ is defined.`, `这里漏掉了 $x = ${c}$，此时 $\\sqrt{0} = 0$ 有定义。`),
          t(`This forgets to divide $${k * c}$ by $${k}$.`, `这里忘了用 $${k * c}$ 除以 $${k}$。`),
          t(
            `This has the sign wrong: $${k}x - ${k * c} \\ge 0$ gives $x \\ge ${c}$.`,
            `这里符号错了：$${k}x - ${k * c} \\ge 0$ 得 $x \\ge ${c}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Reading Domain From a Graph", "由图像读定义域", ["domain-of-a-function"], (rng, hard) => {
    const [lo, w, m] = [rng.int(-8, -1), rng.int(4, 10), rng.pick([1, 2])];
    const hi = lo + w;
    const top = m * w - 4;
    const f = (x: number) => (x < lo || x > hi ? Number.NaN : m * (x - lo) - 4);
    const fig = curveFigure(
      f,
      { x: [-10, 10], y: [-6, 20], dx: 2, dy: 2 },
      t("A line segment on a coordinate grid.", "坐标网格上的一条线段。"),
    );
    const ends = step(
      "Read the endpoints",
      "读出端点",
      `The segment runs from $(${lo}, -4)$ to $(${hi}, ${top})$, and both endpoints are included.`,
      `线段从 $(${lo}, -4)$ 到 $(${hi}, ${top})$，两个端点都包含在内。`,
    );
    if (!hard)
      return ask(
        rng,
        `The graph of $f$ is the segment shown, including its endpoints. What is the domain of $f$?`,
        `$f$ 的图像是所示线段（含端点）。$f$ 的定义域是什么？`,
        `${lo} \\le x \\le ${hi}`,
        [`-4 \\le x \\le ${top}`, `${lo} < x < ${hi}`, `x \\ge ${lo}`, `\\text{all real numbers}`],
        worked(
          [
            ends,
            step(
              "Use the x-values",
              "用 x 值",
              `The domain is the set of $x$-values the graph covers: from $${lo}$ to $${hi}$.`,
              `定义域是图像覆盖的 $x$ 值：从 $${lo}$ 到 $${hi}$。`,
            ),
          ],
          t(
            `A vertical line at any $x$ from $${lo}$ to $${hi}$ meets the segment, and one outside that interval does not.`,
            `在 $${lo}$ 到 $${hi}$ 之间任一 $x$ 处的竖直线都与线段相交，区间外的不相交。`,
          ),
          [
            t(`These are the $y$-values, which give the range, not the domain.`, `这些是 $y$ 值，给出的是值域，不是定义域。`),
            t(`The endpoints are included, so the inequalities are not strict.`, `端点包含在内，所以不等号不是严格的。`),
            t(`The segment stops at $x = ${hi}$; it does not continue to the right.`, `线段在 $x = ${hi}$ 处结束，不会向右延伸。`),
            t(`The graph is a segment, so only part of the $x$-axis is covered.`, `图像是一条线段，只覆盖 $x$ 轴的一部分。`),
          ],
        ),
        fig,
      );
    return ask(
      rng,
      `The graph of $f$ is the segment shown, including its endpoints. What is the range of $f$?`,
      `$f$ 的图像是所示线段（含端点）。$f$ 的值域是什么？`,
      `-4 \\le y \\le ${top}`,
      [`${lo} \\le y \\le ${hi}`, `y \\ge -4`, `-4 < y < ${top}`, `\\text{all real numbers}`],
      worked(
        [
          ends,
          step(
            "Use the y-values",
            "用 y 值",
            `The range is the set of $y$-values the graph covers: from $-4$ up to $${top}$.`,
            `值域是图像覆盖的 $y$ 值：从 $-4$ 到 $${top}$。`,
          ),
        ],
        t(
          `A horizontal line at any height from $-4$ to $${top}$ meets the segment, and one outside that interval does not.`,
          `在 $-4$ 到 $${top}$ 之间任一高度的水平线都与线段相交，区间外的不相交。`,
        ),
        [
          t(`These are the $x$-values, which give the domain, not the range.`, `这些是 $x$ 值，给出的是定义域，不是值域。`),
          t(`The segment rises only to $${top}$; it does not go on upward.`, `线段只升到 $${top}$，不会继续向上。`),
          t(`The endpoints are included, so the inequalities are not strict.`, `端点包含在内，所以不等号不是严格的。`),
          t(`The graph is a segment, so only some heights are reached.`, `图像是一条线段，只达到部分高度。`),
        ],
      ),
      fig,
    );
  }),
  spec("Finding Asymptotes of a Rational Function", "求有理函数的渐近线", ["vertical-asymptotes-of-rational-functions"], (rng, hard) => {
    const [a, c, d] = [rng.int(2, 9), rng.int(1, 12), rng.nonZero(-9, 9)];
    if (!hard)
      return ask(
        rng,
        `What is the vertical asymptote of the graph of $y = \\frac{${a}}{x - ${c}}$?`,
        `$y = \\frac{${a}}{x - ${c}}$ 的图像的竖直渐近线是什么？`,
        `x = ${c}`,
        [`x = ${-c}`, `y = ${c}`, `x = ${a}`, `y = ${a}`, `x = ${c + 1}`],
        worked(
          [
            step(
              "Find where the denominator is zero",
              "求分母为零处",
              `$x - ${c} = 0$ at $x = ${c}$.`,
              `$x - ${c} = 0$ 在 $x = ${c}$ 处。`,
            ),
            step(
              "Check the numerator",
              "检查分子",
              `The numerator $${a}$ is not $0$ there, so the graph shoots up or down near $x = ${c}$: the asymptote is $x = ${c}$.`,
              `分子 $${a}$ 在该处不为 $0$，所以图像在 $x = ${c}$ 附近急剧上升或下降：渐近线是 $x = ${c}$。`,
            ),
          ],
          t(
            `At $x = ${c} + 0.01$, $y = \\frac{${a}}{0.01} = ${a * 100}$, already very large.`,
            `在 $x = ${c} + 0.01$ 处，$y = \\frac{${a}}{0.01} = ${a * 100}$，已经很大了。`,
          ),
          [
            t(`This has the sign wrong; $x - ${c} = 0$ at $x = ${c}$.`, `这里符号错了；$x - ${c} = 0$ 在 $x = ${c}$ 处。`),
            t(`A vertical asymptote is a line $x = $ constant, not $y = $ constant.`, `竖直渐近线是 $x = $ 常数，而不是 $y = $ 常数。`),
            t(`The numerator does not give the asymptote; the zero of the denominator does.`, `渐近线不由分子决定，而由分母的零点决定。`),
            t(`This is a horizontal line, and the horizontal asymptote here is $y = 0$.`, `这是一条水平线，而这里的水平渐近线是 $y = 0$。`),
            t(`At $x = ${c + 1}$ the denominator is $1$, not $0$.`, `$x = ${c + 1}$ 时分母是 $1$，不是 $0$。`),
          ],
        ),
      );
    return ask(
      rng,
      `What is the horizontal asymptote of the graph of $y = \\frac{${a}x}{x - ${c}} ${sg(d)}$?`,
      `$y = \\frac{${a}x}{x - ${c}} ${sg(d)}$ 的图像的水平渐近线是什么？`,
      `y = ${a + d}`,
      [`y = ${a}`, `y = ${d}`, `x = ${c}`, `y = ${a + d + 1}`],
      worked(
        [
          step(
            "Compare the leading terms",
            "比较首项",
            `The numerator and denominator both have degree $1$, so for large $x$ the fraction approaches $\\frac{${a}x}{x} = ${a}$.`,
            `分子和分母都是一次的，所以 $x$ 很大时分式趋近 $\\frac{${a}x}{x} = ${a}$。`,
          ),
          step(
            "Add the shift",
            "加上平移",
            `The $${d}$ moves the whole graph, so $y$ approaches $${a} + ${pn(d)} = ${a + d}$.`,
            `$${d}$ 使整个图像平移，所以 $y$ 趋近 $${a} + ${pn(d)} = ${a + d}$。`,
          ),
        ],
        t(
          `At $x = ${1000 + c}$, $\\frac{${a}(${1000 + c})}{1000} = ${(a * (1000 + c)) / 1000}$, close to $${a}$.`,
          `在 $x = ${1000 + c}$ 处，$\\frac{${a}(${1000 + c})}{1000} = ${(a * (1000 + c)) / 1000}$，接近 $${a}$。`,
        ),
        [
          t(`This is the limit of the fraction alone; the $${d}$ shifts it.`, `这只是分式部分的极限；还要加上 $${d}$ 的平移。`),
          t(`This leaves out the fraction, which approaches $${a}$, not $0$.`, `这里漏掉了分式，它趋近 $${a}$，而不是 $0$。`),
          t(`$x = ${c}$ is the vertical asymptote, not the horizontal one.`, `$x = ${c}$ 是竖直渐近线，不是水平渐近线。`),
          off1(`$${a} + ${pn(d)}$`, ` $${a} + ${pn(d)}$ `),
        ],
      ),
    );
  }),
  spec("Describing Behavior of a Function Graph", "描述函数图像的行为", ["end-behavior"], (rng, hard) => {
    const [a, n] = [rng.int(1, 30), rng.pick([2, 4, 6])];
    const m = rng.pick([3, 5, 7]);
    if (!hard)
      return words(
        rng,
        t(
          `As $x$ increases without bound, what happens to $f(x) = -${a === 1 ? "" : a}x^{${m}}$?`,
          `当 $x$ 无限增大时，$f(x) = -${a === 1 ? "" : a}x^{${m}}$ 如何变化？`,
        ),
        t("It decreases without bound.", "无限减小。"),
        [
          t("It increases without bound.", "无限增大。"),
          t("It approaches $0$.", "趋近于 $0$。"),
          t(`It approaches $-${a}$.`, `趋近于 $-${a}$。`),
        ],
        worked(
          [
            step(
              "Look at the power",
              "看幂",
              `For large positive $x$, $x^{${m}}$ is positive and grows without bound.`,
              `$x$ 是很大的正数时，$x^{${m}}$ 为正且无限增大。`,
            ),
            step(
              "Apply the sign",
              "考虑符号",
              `The coefficient $${-a}$ is negative, so $f(x)$ is negative and grows in size: it decreases without bound.`,
              `系数 $${-a}$ 为负，所以 $f(x)$ 为负且绝对值越来越大：无限减小。`,
            ),
          ],
          t(
            `$f(10) = ${-a} \\cdot 10^{${m}}$ and $f(100) = ${-a} \\cdot 100^{${m}}$, which is far smaller.`,
            `$f(10) = ${-a} \\cdot 10^{${m}}$，$f(100) = ${-a} \\cdot 100^{${m}}$，后者小得多。`,
          ),
          [
            t(
              `This ignores the negative coefficient, which turns the large positive power negative.`,
              `这里忽略了负系数，它使很大的正幂变为负数。`,
            ),
            t(`A positive power of $x$ grows; it does not approach $0$.`, `$x$ 的正次幂会增大，不会趋近于 $0$。`),
            t(`$-${a}$ is $f(1)$; the values keep falling as $x$ grows.`, `$-${a}$ 是 $f(1)$；随着 $x$ 增大，值不断下降。`),
          ],
        ),
      );
    return words(
      rng,
      t(
        `Which describes the end behavior of $f(x) = ${cx(a, `x^{${n}}`)} - ${m}x$?`,
        `哪项描述了 $f(x) = ${cx(a, `x^{${n}}`)} - ${m}x$ 的端点行为？`,
      ),
      t("It rises on both the left and the right.", "左右两端都上升。"),
      [
        t("It falls on both the left and the right.", "左右两端都下降。"),
        t("It falls on the left and rises on the right.", "左端下降，右端上升。"),
        t("It rises on the left and falls on the right.", "左端上升，右端下降。"),
      ],
      worked(
        [
          step(
            "Find the leading term",
            "找出首项",
            `For large $|x|$, the term $${cx(a, `x^{${n}}`)}$ outweighs $-${m}x$.`,
            `$|x|$ 很大时，$${cx(a, `x^{${n}}`)}$ 远大于 $-${m}x$。`,
          ),
          step(
            "Use the degree and sign",
            "用次数和符号",
            `The degree $${n}$ is even and the coefficient $${a}$ is positive, so $x^{${n}}$ is large and positive on both sides.`,
            `次数 $${n}$ 为偶数，系数 $${a}$ 为正，所以两侧的 $x^{${n}}$ 都很大且为正。`,
          ),
        ],
        t(
          `$f(-10) = ${a * 10 ** n + 10 * m}$ and $f(10) = ${a * 10 ** n - 10 * m}$, both large and positive.`,
          `$f(-10) = ${a * 10 ** n + 10 * m}$，$f(10) = ${a * 10 ** n - 10 * m}$，都很大且为正。`,
        ),
        [
          t(`This would need a negative leading coefficient; $${a}$ is positive.`, `这需要首项系数为负；而 $${a}$ 为正。`),
          t(`Opposite ends need an odd degree; $${n}$ is even.`, `两端方向相反需要奇数次；$${n}$ 是偶数。`),
          t(
            `Opposite ends need an odd degree, and this pattern also needs a negative leading coefficient.`,
            `两端方向相反需要奇数次，而这种情形还需要首项系数为负。`,
          ),
        ],
      ),
    );
  }),
  spec("Determining the Range of a Function", "确定函数的值域", ["range-of-a-function"], (rng, hard) => {
    const [a, c, h] = [rng.int(2, 9), rng.int(-9, 12), rng.nonZero(-6, 6)];
    const k = c === 0 ? 1 : c;
    if (!hard)
      return ask(
        rng,
        `What is the range of $f(x) = ${a}x^2 ${sg(k)}$?`,
        `$f(x) = ${a}x^2 ${sg(k)}$ 的值域是什么？`,
        `y \\ge ${k}`,
        [`y \\le ${k}`, `y \\ge ${a}`, `\\text{all real numbers}`, `y > ${k}`],
        worked(
          [
            step(
              "Bound the square",
              "估计平方项",
              `$x^2 \\ge 0$, and $${a} > 0$, so $${a}x^2 \\ge 0$.`,
              `$x^2 \\ge 0$，且 $${a} > 0$，所以 $${a}x^2 \\ge 0$。`,
            ),
            step(
              "Add the constant",
              "加上常数",
              `So $f(x) \\ge ${k}$, with $f(0) = ${k}$; larger $|x|$ give every value above $${k}$.`,
              `所以 $f(x) \\ge ${k}$，且 $f(0) = ${k}$；$|x|$ 越大，可取到 $${k}$ 以上的每个值。`,
            ),
          ],
          t(
            `$f(0) = ${k}$ and $f(1) = ${a + k}$; no input gives a value below $${k}$.`,
            `$f(0) = ${k}$，$f(1) = ${a + k}$；没有输入能使值小于 $${k}$。`,
          ),
          [
            t(
              `The parabola opens up because $${a} > 0$, so $${k}$ is a least value, not a greatest one.`,
              `因为 $${a} > 0$，抛物线开口向上，所以 $${k}$ 是最小值，不是最大值。`,
            ),
            t(
              `The coefficient $${a}$ sets the steepness; the least value is $f(0) = ${k}$.`,
              `系数 $${a}$ 决定陡峭程度；最小值是 $f(0) = ${k}$。`,
            ),
            t(
              `Values below $${k}$ are never reached, since $${a}x^2$ is never negative.`,
              `小于 $${k}$ 的值取不到，因为 $${a}x^2$ 不会为负。`,
            ),
            t(`$f(0) = ${k}$ is reached, so the inequality includes $${k}$.`, `$f(0) = ${k}$ 可以取到，所以不等式包含 $${k}$。`),
          ],
        ),
      );
    return ask(
      rng,
      `What is the range of $f(x) = -|x ${sg(h)}| ${sg(k)}$?`,
      `$f(x) = -|x ${sg(h)}| ${sg(k)}$ 的值域是什么？`,
      `y \\le ${k}`,
      [`y \\ge ${k}`, `y \\le ${h}`, `y \\le ${-h}`, `\\text{all real numbers}`],
      worked(
        [
          step(
            "Bound the absolute value",
            "估计绝对值",
            `$|x ${sg(h)}| \\ge 0$, so $-|x ${sg(h)}| \\le 0$.`,
            `$|x ${sg(h)}| \\ge 0$，所以 $-|x ${sg(h)}| \\le 0$。`,
          ),
          step(
            "Add the constant",
            "加上常数",
            `So $f(x) \\le ${k}$, with equality at $x = ${-h}$, and the graph falls without bound on both sides.`,
            `所以 $f(x) \\le ${k}$，在 $x = ${-h}$ 处取等号，两侧图像无限下降。`,
          ),
        ],
        t(
          `$f(${-h}) = ${k}$ and $f(${-h + 1}) = ${k - 1}$; no input gives more than $${k}$.`,
          `$f(${-h}) = ${k}$，$f(${-h + 1}) = ${k - 1}$；没有输入能使值大于 $${k}$。`,
        ),
        [
          t(`The minus sign flips the V upside down, so $${k}$ is a greatest value.`, `负号把 V 形倒过来，所以 $${k}$ 是最大值。`),
          t(`$${h}$ shifts the graph sideways and does not set the range.`, `$${h}$ 使图像左右平移，不决定值域。`),
          t(`$x = ${-h}$ is where the peak is; the peak's height is $${k}$.`, `$x = ${-h}$ 是顶点的位置；顶点的高度是 $${k}$。`),
          t(`The values never exceed $${k}$, so not every real number is reached.`, `值不会超过 $${k}$，所以取不到所有实数。`),
        ],
      ),
    );
  }),
  spec("Translating Function Graphs Vertically", "函数图像的上下平移", ["vertical-translations-of-functions"], (rng, hard) => {
    const [a, b, k] = [rng.int(2, 9), rng.nonZero(-9, 9), rng.int(1, 12)];
    const nb = b + k === 0 ? b + k + 1 : b + k;
    const kk = nb - b;
    if (!hard)
      return ask(
        rng,
        `The graph of $y = ${a}x ${sg(b)}$ is shifted up $${kk}$ units. What is the equation of the new graph?`,
        `$y = ${a}x ${sg(b)}$ 的图像向上平移 $${kk}$ 个单位。新图像的方程是什么？`,
        `y = ${a}x ${sg(nb)}`,
        [
          `y = ${a}x ${sg(b - kk === 0 ? 1 : b - kk)}`,
          `y = ${a + kk}x ${sg(b)}`,
          `y = ${a}(x ${sg(kk)}) ${sg(b)}`,
          `y = ${a}x ${sg(nb + 1)}`,
        ],
        worked(
          [
            step(
              "Add to the output",
              "给输出加上平移量",
              `Shifting up $${kk}$ adds $${kk}$ to every $y$-value: $y = ${a}x ${sg(b)} + ${kk}$.`,
              `向上平移 $${kk}$ 就是每个 $y$ 值加 $${kk}$：$y = ${a}x ${sg(b)} + ${kk}$。`,
            ),
            step(
              "Combine the constants",
              "合并常数",
              `$${b} + ${kk} = ${nb}$, so $y = ${a}x ${sg(nb)}$.`,
              `$${b} + ${kk} = ${nb}$，所以 $y = ${a}x ${sg(nb)}$。`,
            ),
          ],
          t(
            `The $y$-intercept moves from $${b}$ to $${nb}$, which is $${kk}$ higher, and the slope stays $${a}$.`,
            `$y$ 轴截距从 $${b}$ 移到 $${nb}$，高了 $${kk}$，斜率仍是 $${a}$。`,
          ),
          [
            t(`This subtracts $${kk}$, which shifts the graph down.`, `这里减去了 $${kk}$，会使图像向下平移。`),
            t(`This changes the slope; a vertical shift keeps the slope $${a}$.`, `这里改变了斜率；上下平移不改变斜率 $${a}$。`),
            t(`This adds $${kk}$ to the input, which shifts the graph left, not up.`, `这里给输入加了 $${kk}$，会使图像左移，而不是上移。`),
            off1(`$${b} + ${kk}$`, ` $${b} + ${kk}$ `),
          ],
        ),
        curvePlot((x) => a * x + b, [-10, 10], [-20, 20]),
      );
    return askText(
      rng,
      `The graph of $y = (x - ${k})^2$ is shifted down $${a * a}$ units. What are the $x$-intercepts of the new graph?`,
      `$y = (x - ${k})^2$ 的图像向下平移 $${a * a}$ 个单位。新图像的 $x$ 轴截距是什么？`,
      opt(`x = ${k - a} \\text{ and } x = ${k + a}`),
      [
        opt(`x = ${k - a * a} \\text{ and } x = ${k + a * a}`),
        opt(`x = ${-k - a} \\text{ and } x = ${-k + a}`),
        opt(`x = ${k} \\text{ only}`),
        opt(`x = ${k + a} \\text{ only}`),
      ],
      worked(
        [
          step(
            "Write the new equation",
            "写出新方程",
            `Shifting down $${a * a}$ gives $y = (x - ${k})^2 - ${a * a}$.`,
            `向下平移 $${a * a}$ 得 $y = (x - ${k})^2 - ${a * a}$。`,
          ),
          step(
            "Set y to zero",
            "令 y 为零",
            `$(x - ${k})^2 = ${a * a}$, so $x - ${k} = ${a}$ or $x - ${k} = -${a}$.`,
            `$(x - ${k})^2 = ${a * a}$，所以 $x - ${k} = ${a}$ 或 $x - ${k} = -${a}$。`,
          ),
          step("Solve", "求解", `$x = ${k + a}$ or $x = ${k - a}$.`, `$x = ${k + a}$ 或 $x = ${k - a}$。`),
        ],
        t(
          `$(${k + a} - ${k})^2 - ${a * a} = ${a * a} - ${a * a} = 0$, and the same holds for $x = ${k - a}$.`,
          `$(${k + a} - ${k})^2 - ${a * a} = ${a * a} - ${a * a} = 0$，$x = ${k - a}$ 同理。`,
        ),
        [
          t(
            `This moves $${a * a}$ away from $${k}$; take the square root of $${a * a}$ first.`,
            `这里离 $${k}$ 移了 $${a * a}$；应先对 $${a * a}$ 开平方。`,
          ),
          t(
            `This has the sign of $${k}$ wrong; $(x - ${k})^2$ is centered at $x = ${k}$.`,
            `这里 $${k}$ 的符号错了；$(x - ${k})^2$ 以 $x = ${k}$ 为中心。`,
          ),
          t(
            `$x = ${k}$ is the vertex's $x$-coordinate; after the shift the vertex is below the axis.`,
            `$x = ${k}$ 是顶点的横坐标；平移后顶点在 $x$ 轴下方。`,
          ),
          t(`A square equal to $${a * a}$ has two roots, $${a}$ and $-${a}$.`, `平方等于 $${a * a}$ 时有两个根，$${a}$ 和 $-${a}$。`),
        ],
      ),
      curvePlot((x) => (x - k) ** 2, [k - 6, k + 6], [-4, 36]),
    );
  }),
  spec(
    "Translating Horizontally and Reflecting Graphs",
    "函数图像的左右平移和翻折",
    ["horizontal-translations-of-functions"],
    (rng, hard) => {
      const [h, k, a] = [rng.int(1, 12), rng.nonZero(-9, 9), rng.int(2, 5)];
      if (!hard)
        return ask(
          rng,
          `The graph of $y = ${a}x^2$ is shifted right $${h}$ units. What is the equation of the new graph?`,
          `$y = ${a}x^2$ 的图像向右平移 $${h}$ 个单位。新图像的方程是什么？`,
          `y = ${a}(x - ${h})^2`,
          [`y = ${a}(x + ${h})^2`, `y = ${a}x^2 + ${h}`, `y = ${a}x^2 - ${h}`, `y = ${a}(x - ${h + 1})^2`],
          worked(
            [
              step(
                "Replace the input",
                "替换输入",
                `Shifting right $${h}$ replaces $x$ with $x - ${h}$.`,
                `向右平移 $${h}$ 就是把 $x$ 换成 $x - ${h}$。`,
              ),
              step("Write the equation", "写出方程", `$y = ${a}(x - ${h})^2$.`, `$y = ${a}(x - ${h})^2$。`),
            ],
            t(
              `The vertex moves from $(0, 0)$ to $(${h}, 0)$: at $x = ${h}$, $y = ${a}(0)^2 = 0$.`,
              `顶点从 $(0, 0)$ 移到 $(${h}, 0)$：$x = ${h}$ 时 $y = ${a}(0)^2 = 0$。`,
            ),
            [
              t(`$x + ${h}$ shifts the graph left, not right.`, `$x + ${h}$ 使图像左移，而不是右移。`),
              t(`Adding outside the square shifts the graph up, not right.`, `在平方外面加会使图像上移，而不是右移。`),
              t(`Subtracting outside the square shifts the graph down, not right.`, `在平方外面减会使图像下移，而不是右移。`),
              t(`This shifts right $${h + 1}$ units, one too many.`, `这是向右平移 $${h + 1}$ 个单位，多了一个。`),
            ],
          ),
          curvePlot((x) => a * x * x, [-5, 5], [-5, 50]),
        );
      return ask(
        rng,
        `The graph of $y = (x - ${h})^2 ${sg(k)}$ is reflected across the $x$-axis. What is the vertex of the new graph?`,
        `$y = (x - ${h})^2 ${sg(k)}$ 的图像关于 $x$ 轴翻折。新图像的顶点是什么？`,
        `(${h}, ${-k})`,
        [`(${h}, ${k})`, `(${-h}, ${k})`, `(${-h}, ${-k})`, `(${k}, ${h})`],
        worked(
          [
            step(
              "Find the vertex",
              "求顶点",
              `$y = (x - ${h})^2 ${sg(k)}$ has its vertex at $(${h}, ${k})$.`,
              `$y = (x - ${h})^2 ${sg(k)}$ 的顶点是 $(${h}, ${k})$。`,
            ),
            step(
              "Reflect across the x-axis",
              "关于 x 轴翻折",
              `Reflecting across the $x$-axis keeps $x$ and negates $y$: $(${h}, ${k})$ goes to $(${h}, ${-k})$.`,
              `关于 $x$ 轴翻折时 $x$ 不变，$y$ 变号：$(${h}, ${k})$ 变为 $(${h}, ${-k})$。`,
            ),
          ],
          t(
            `The new graph is $y = -(x - ${h})^2 ${sg(-k)}$, whose vertex is $(${h}, ${-k})$.`,
            `新图像是 $y = -(x - ${h})^2 ${sg(-k)}$，顶点是 $(${h}, ${-k})$。`,
          ),
          [
            t(`This is the vertex before the reflection.`, `这是翻折前的顶点。`),
            t(`This negates $x$, which is a reflection across the $y$-axis.`, `这里把 $x$ 变号了，那是关于 $y$ 轴的翻折。`),
            t(`This negates both coordinates, which is a reflection through the origin.`, `这里两个坐标都变号了，那是关于原点的对称。`),
            t(`This swaps the coordinates, which is a reflection across $y = x$.`, `这里交换了坐标，那是关于 $y = x$ 的翻折。`),
          ],
        ),
        curvePlot((x) => (x - h) ** 2 + k, [h - 5, h + 5], [k - 5, k + 25]),
      );
    },
  ),
  spec("Matching a Graph to an Equation", "匹配图像与方程", ["graphs-of-general-quadratic-functions"], (rng, hard) => {
    const [r, s, h, k] = [rng.int(1, 6), rng.int(1, 6), rng.int(-5, 5), rng.int(1, 12)];
    const up = (x: number) => (x + r) * (x - s);
    const figA = curveFigure(
      up,
      { x: [-8, 8], y: [-20, 20], dx: 2, dy: 5 },
      t("A parabola on a coordinate grid.", "坐标网格上的一条抛物线。"),
    );
    const down = (x: number) => -(x - h) * (x - h) + k;
    const figB = curveFigure(
      down,
      { x: [-10, 10], y: [-16, 16], dx: 2, dy: 4 },
      t("A parabola on a coordinate grid.", "坐标网格上的一条抛物线。"),
    );
    if (!hard)
      return ask(
        rng,
        `Which equation could represent the parabola shown?`,
        `哪个方程可以表示所示的抛物线？`,
        `y = (x + ${r})(x - ${s})`,
        [`y = (x - ${r})(x + ${s})`, `y = -(x + ${r})(x - ${s})`, `y = (x + ${r})(x + ${s})`, `y = (x - ${r})(x - ${s})`],
        worked(
          [
            step(
              "Read the direction",
              "看开口方向",
              `The parabola opens up, so the leading coefficient is positive.`,
              `抛物线开口向上，所以首项系数为正。`,
            ),
            step(
              "Read the x-intercepts",
              "读 x 轴截距",
              `It crosses the $x$-axis at $x = ${-r}$ and $x = ${s}$.`,
              `它与 $x$ 轴交于 $x = ${-r}$ 和 $x = ${s}$。`,
            ),
            step(
              "Write the factors",
              "写出因式",
              `A zero at $${-r}$ gives the factor $x + ${r}$, and a zero at $${s}$ gives $x - ${s}$.`,
              `零点 $${-r}$ 对应因式 $x + ${r}$，零点 $${s}$ 对应 $x - ${s}$。`,
            ),
          ],
          t(
            `The $y$-intercept of $(x + ${r})(x - ${s})$ is $(${r})(${-s}) = ${-r * s}$, which matches the graph.`,
            `$(x + ${r})(x - ${s})$ 的 $y$ 轴截距是 $(${r})(${-s}) = ${-r * s}$，与图像一致。`,
          ),
          [
            t(
              `This has zeros at $${r}$ and $${-s}$, the opposites of the intercepts shown.`,
              `这个方程的零点是 $${r}$ 和 $${-s}$，与图中截距符号相反。`,
            ),
            t(`The minus sign makes the parabola open down, but the graph opens up.`, `负号使抛物线开口向下，而图像开口向上。`),
            t(`This has both zeros negative, at $${-r}$ and $${-s}$.`, `这个方程两个零点都是负的：$${-r}$ 和 $${-s}$。`),
            t(`This has both zeros positive, at $${r}$ and $${s}$.`, `这个方程两个零点都是正的：$${r}$ 和 $${s}$。`),
          ],
        ),
        figA,
      );
    const inner = h === 0 ? "x" : `x ${sg(-h)}`;
    const other = h === 0 ? "x + 1" : `x ${sg(h)}`;
    return ask(
      rng,
      `Which equation could represent the parabola shown?`,
      `哪个方程可以表示所示的抛物线？`,
      `y = -(${inner})^2 + ${k}`,
      [`y = (${inner})^2 + ${k}`, `y = -(${other})^2 + ${k + (h === 0 ? 1 : 0)}`, `y = -(${inner})^2 - ${k}`, `y = (${other})^2 - ${k}`],
      worked(
        [
          step(
            "Read the direction",
            "看开口方向",
            `The parabola opens down, so the squared term has a minus sign.`,
            `抛物线开口向下，所以平方项带负号。`,
          ),
          step("Read the vertex", "读顶点", `The highest point is $(${h}, ${k})$.`, `最高点是 $(${h}, ${k})$。`),
          step(
            "Use vertex form",
            "用顶点式",
            `$y = -(x - h)^2 + k$ with $h = ${h}$ and $k = ${k}$ gives $y = -(${inner})^2 + ${k}$.`,
            `把 $h = ${h}$、$k = ${k}$ 代入 $y = -(x - h)^2 + k$，得 $y = -(${inner})^2 + ${k}$。`,
          ),
        ],
        t(
          `At $x = ${h}$ the squared term is $0$ and $y = ${k}$; every other $x$ gives less.`,
          `$x = ${h}$ 时平方项为 $0$，$y = ${k}$；其他 $x$ 都给出更小的值。`,
        ),
        [
          t(`Without the minus sign the parabola opens up.`, `没有负号时抛物线开口向上。`),
          t(
            `This puts the vertex at $x = ${h === 0 ? -1 : -h}$; the graph's vertex is at $x = ${h}$.`,
            `这个方程的顶点在 $x = ${h === 0 ? -1 : -h}$；图像的顶点在 $x = ${h}$。`,
          ),
          t(
            `This puts the vertex at height $${-k}$, below the axis; the graph's vertex is at height $${k}$.`,
            `这个方程的顶点高度是 $${-k}$，在 $x$ 轴下方；图像顶点高度是 $${k}$。`,
          ),
          t(`This opens up and has its vertex at height $${-k}$.`, `这个方程开口向上，顶点高度为 $${-k}$。`),
        ],
      ),
      figB,
    );
  }),
  spec("Interpreting Piecewise Graphs", "解释分段函数图像", ["piecewise-functions"], (rng, hard) => {
    const [c, pp, q] = [rng.int(-2, 3), rng.int(-3, 4), rng.int(-4, 6)];
    const x0 = c - rng.int(1, 4);
    const fig = curveFigure(
      (x) => (Math.abs(x - c) < 0.08 ? Number.NaN : x < c ? x + pp : q),
      { x: [-8, 8], y: [-12, 12], dx: 1, dy: 1 },
      t("A graph made of two pieces on a coordinate grid.", "坐标网格上由两段组成的图象。"),
    );
    if (!hard) {
      const v = x0 + pp;
      return ask(
        rng,
        `The graph of a piecewise function $f$ is shown. What is $f(${x0})$?`,
        `图中是分段函数 $f$ 的图像。$f(${x0})$ 是多少？`,
        v,
        [q === v ? q + 2 : q, v + 1, x0, v - 1],
        worked(
          [
            step(
              "Choose the piece",
              "选定一段",
              `$${x0}$ is to the left of $x = ${c}$, so it lies under the slanted piece.`,
              `$${x0}$ 在 $x = ${c}$ 左侧，对应斜线段。`,
            ),
            step(
              "Read the height",
              "读高度",
              `Above $x = ${x0}$ the slanted piece is at height $${v}$, so $f(${x0}) = ${v}$.`,
              `在 $x = ${x0}$ 处斜线段的高度是 $${v}$，所以 $f(${x0}) = ${v}$。`,
            ),
          ],
          t(
            `The slanted piece rises $1$ for each step right and is at height $${v}$ when $x = ${x0}$, so it is at height $${v + 1}$ when $x = ${x0 + 1}$.`,
            `斜线段每向右一格升高 $1$，$x = ${x0}$ 时高度为 $${v}$，所以 $x = ${x0 + 1}$ 时高度为 $${v + 1}$。`,
          ),
          [
            q === v
              ? t(`No point of the graph above $x = ${x0}$ is at this height.`, `图像在 $x = ${x0}$ 处没有这个高度的点。`)
              : t(
                  `This is the height of the horizontal piece, which lies to the right of $x = ${c}$.`,
                  `这是水平段的高度，水平段在 $x = ${c}$ 右侧。`,
                ),
            t(`This is the height one unit to the right, at $x = ${x0 + 1}$.`, `这是右边一格 $x = ${x0 + 1}$ 处的高度。`),
            t(
              `This is the input $${x0}$ itself; read the output, the height of the graph.`,
              `这是输入 $${x0}$ 本身；要读输出，即图像的高度。`,
            ),
            t(`This is the height one unit to the left, at $x = ${x0 - 1}$.`, `这是左边一格 $x = ${x0 - 1}$ 处的高度。`),
          ],
        ),
        fig,
      );
    }
    const before = c - 1;
    const below = q === c ? c + 1 : q;
    return ask(
      rng,
      `The graph of a piecewise function $f$ is shown. On which interval is $f$ constant?`,
      `图中是分段函数 $f$ 的图像。$f$ 在哪个区间上是常数？`,
      `x > ${c}`,
      [`x < ${c}`, `x > ${before}`, `x < ${below}`, `\\text{all real numbers}`],
      worked(
        [
          step(
            "Find the flat piece",
            "找出水平段",
            `A constant function has a horizontal graph. The horizontal piece is at height $${q}$.`,
            `常数函数的图像是水平的。水平段的高度是 $${q}$。`,
          ),
          step(
            "Read where it lies",
            "读出它的位置",
            `It starts just right of $x = ${c}$ and continues to the right, so $f$ is constant for $x > ${c}$.`,
            `它从 $x = ${c}$ 右侧开始并向右延伸，所以 $f$ 在 $x > ${c}$ 时为常数。`,
          ),
        ],
        t(
          `Left of $x = ${c}$ the graph rises, for example from height $${c - 2 + pp}$ at $x = ${c - 2}$ to $${c - 1 + pp}$ at $x = ${c - 1}$, so it is not constant there.`,
          `在 $x = ${c}$ 左侧图像上升，例如 $x = ${c - 2}$ 处高度为 $${c - 2 + pp}$，$x = ${c - 1}$ 处为 $${c - 1 + pp}$，所以那里不是常数。`,
        ),
        [
          t(`Left of $x = ${c}$ the graph is slanted, so $f$ changes there.`, `在 $x = ${c}$ 左侧图像是斜的，所以 $f$ 在那里变化。`),
          t(
            `This interval includes part of the slanted piece, between $x = ${before}$ and $x = ${c}$.`,
            `这个区间包含了 $x = ${before}$ 与 $x = ${c}$ 之间的一部分斜线段。`,
          ),
          t(`This interval reaches far to the left, into the slanted piece.`, `这个区间向左延伸到了斜线段。`),
          t(
            `The graph is slanted left of $x = ${c}$, so $f$ is not constant everywhere.`,
            `$x = ${c}$ 左侧图像是斜的，所以 $f$ 不是处处为常数。`,
          ),
        ],
      ),
      fig,
    );
  }),
  spec("Working With Arithmetic Sequences", "等差数列", ["arithmetic-sequences"], (rng, hard) => {
    const [a, d, n, k] = [rng.int(-9, 20), rng.int(2, 12), rng.int(3, 9), rng.int(2, 6)];
    if (!hard)
      return ask(
        rng,
        `What is the next term of the arithmetic sequence $${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, \\ldots$?`,
        `等差数列 $${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, \\ldots$ 的下一项是什么？`,
        a + 4 * d,
        [a + 3 * d + 1, a + 5 * d, a + 3 * d + 2 * d, 2 * (a + 3 * d)],
        worked(
          [
            step(
              "Find the common difference",
              "求公差",
              `$${a + d} - ${pn(a)} = ${d}$, and each later term is $${d}$ more too.`,
              `$${a + d} - ${pn(a)} = ${d}$，后面每一项也都多 $${d}$。`,
            ),
            step(
              "Add it to the last term",
              "加到最后一项上",
              `$${a + 3 * d} + ${d} = ${a + 4 * d}$.`,
              `$${a + 3 * d} + ${d} = ${a + 4 * d}$。`,
            ),
          ],
          t(
            `$${a + 4 * d} - ${pn(a)} = ${4 * d}$, which is four steps of $${d}$.`,
            `$${a + 4 * d} - ${pn(a)} = ${4 * d}$，正是 $4$ 个 $${d}$。`,
          ),
          [
            t(`This adds $1$; the sequence grows by $${d}$ each time.`, `这里只加了 $1$；数列每次增加 $${d}$。`),
            t(`This skips a term; it is the term after the next one.`, `这里跳过了一项；这是下下项。`),
            t(`This adds the difference twice.`, `这里把公差加了两次。`),
            t(
              `This doubles the last term; an arithmetic sequence adds the same amount each time.`,
              `这里把最后一项加倍了；等差数列每次加同样的数。`,
            ),
          ],
        ),
      );
    const [tn, tk] = [a + (n - 1) * d, a + (n + k - 1) * d];
    return ask(
      rng,
      `In an arithmetic sequence, the ${ordinal(n)} term is $${tn}$ and the ${ordinal(n + k)} term is $${tk}$. What is the common difference?`,
      `等差数列第 $${n}$ 项是 $${tn}$，第 $${n + k}$ 项是 $${tk}$。公差是多少？`,
      d,
      [k * d, d + 1, k, Q.of(tk, n + k)],
      worked(
        [
          step(
            "Count the steps",
            "数步数",
            `From term $${n}$ to term $${n + k}$ is $${k}$ steps.`,
            `从第 $${n}$ 项到第 $${n + k}$ 项共 $${k}$ 步。`,
          ),
          step("Find the total change", "求总变化", `$${tk} - ${pn(tn)} = ${k * d}$.`, `$${tk} - ${pn(tn)} = ${k * d}$。`),
          step("Divide", "相除", `$\\frac{${k * d}}{${k}} = ${d}$.`, `$\\frac{${k * d}}{${k}} = ${d}$。`),
        ],
        t(`$${tn} + ${k}(${d}) = ${tn} + ${k * d} = ${tk}$.`, `$${tn} + ${k}(${d}) = ${tn} + ${k * d} = ${tk}$。`),
        [
          t(`This is the change over all $${k}$ steps; divide it by $${k}$.`, `这是 $${k}$ 步的总变化；还要除以 $${k}$。`),
          t(
            `With difference $${d + 1}$, the terms would differ by $${k * (d + 1)}$, not $${k * d}$.`,
            `若公差为 $${d + 1}$，两项应相差 $${k * (d + 1)}$，而不是 $${k * d}$。`,
          ),
          t(`This is the number of steps between the terms, not the difference.`, `这是两项之间的步数，不是公差。`),
          t(`This divides a term by its position; the difference comes from two terms.`, `这里用一项除以它的位置；公差要由两项求出。`),
        ],
      ),
    );
  }),
  spec("Finding a Term of a Geometric Sequence", "求等比数列的项", ["nth-term-of-a-geometric-sequence"], (rng, hard) => {
    const [a, r, n] = [rng.int(1, 9), rng.int(2, 5), rng.int(4, 6)];
    if (!hard) {
      const twice = a * r * r * 2 === a * r ** 3;
      return ask(
        rng,
        `What is the next term of the geometric sequence $${a}, ${a * r}, ${a * r * r}, \\ldots$?`,
        `等比数列 $${a}, ${a * r}, ${a * r * r}, \\ldots$ 的下一项是什么？`,
        a * r ** 3,
        [a * r * r + a * r, a * r * r + r, a * r ** 4, twice ? a * r ** 3 + 1 : a * r * r * 2],
        worked(
          [
            step(
              "Find the common ratio",
              "求公比",
              `$${a * r} \\div ${a} = ${r}$, and $${a * r * r} \\div ${a * r} = ${r}$ too.`,
              `$${a * r} \\div ${a} = ${r}$，$${a * r * r} \\div ${a * r} = ${r}$ 也一样。`,
            ),
            step(
              "Multiply the last term",
              "乘最后一项",
              `$${a * r * r} \\times ${r} = ${a * r ** 3}$.`,
              `$${a * r * r} \\times ${r} = ${a * r ** 3}$。`,
            ),
          ],
          t(`$${a * r ** 3} \\div ${a * r * r} = ${r}$, the same ratio.`, `$${a * r ** 3} \\div ${a * r * r} = ${r}$，比值相同。`),
          [
            t(`This adds the last two terms; a geometric sequence multiplies by $${r}$.`, `这里把最后两项相加了；等比数列每次乘 $${r}$。`),
            t(`This adds the ratio; each term is the one before times $${r}$.`, `这里加上了公比；每一项是前一项乘 $${r}$。`),
            t(`This skips a term; it is the term after the next one.`, `这里跳过了一项；这是下下项。`),
            twice
              ? off1(`$${a * r * r} \\times ${r}$`, ` $${a * r * r} \\times ${r}$ `)
              : t(`This doubles the last term; the ratio is $${r}$, not $2$.`, `这里把最后一项乘了 $2$；公比是 $${r}$，不是 $2$。`),
          ],
        ),
      );
    }
    const v = a * r ** (n - 1);
    return ask(
      rng,
      `A geometric sequence has first term $${a}$ and common ratio $${r}$. What is its ${ordinal(n)} term?`,
      `等比数列首项为 $${a}$，公比为 $${r}$。第 $${n}$ 项是多少？`,
      v,
      [a * r ** n, (a * r) ** (n - 1), a + (n - 1) * r, a * r * (n - 1)],
      worked(
        [
          step(
            "Count the multiplications",
            "数乘的次数",
            `From term $1$ to term $${n}$ the ratio is applied $${n - 1}$ times.`,
            `从第 $1$ 项到第 $${n}$ 项要乘公比 $${n - 1}$ 次。`,
          ),
          step(
            "Use the formula",
            "用公式",
            `$a_{${n}} = ${a}(${r})^{${n - 1}} = ${a}(${r ** (n - 1)}) = ${v}$.`,
            `$a_{${n}} = ${a}(${r})^{${n - 1}} = ${a}(${r ** (n - 1)}) = ${v}$。`,
          ),
        ],
        t(
          `Listing the terms: ${Array.from({ length: n }, (_, i) => `$${a * r ** i}$`).join(", ")}.`,
          `列出各项：${Array.from({ length: n }, (_, i) => `$${a * r ** i}$`).join("，")}。`,
        ),
        [
          t(
            `This applies the ratio $${n}$ times; term $${n}$ needs only $${n - 1}$.`,
            `这里乘了公比 $${n}$ 次；第 $${n}$ 项只需 $${n - 1}$ 次。`,
          ),
          t(`This raises the first term to the power too; only the ratio is repeated.`, `这里把首项也乘方了；只有公比是重复相乘的。`),
          t(`This adds the ratio each time, as in an arithmetic sequence.`, `这里每次加公比，那是等差数列。`),
          t(
            `This multiplies by $${r}$ and by $${n - 1}$; the ratio must be used as a repeated factor.`,
            `这里乘了 $${r}$ 又乘 $${n - 1}$；公比要作为重复的因数连乘。`,
          ),
        ],
      ),
    );
  }),
  spec("Writing an Explicit Formula for a Sequence", "写数列的通项公式", ["nth-term-of-an-arithmetic-sequence"], (rng, hard) => {
    const [a, d, r] = [rng.int(1, 20), rng.int(2, 12), rng.int(2, 5)];
    const lead = a === 1 ? "" : `${a}`;
    const gp = (base: number, e: string) => (a === 1 ? `${base}^{${e}}` : `${a}(${base})^{${e}}`);
    if (!hard)
      return ask(
        rng,
        `Which formula gives the $n$th term of $${a}, ${a + d}, ${a + 2 * d}, \\ldots$?`,
        `哪个公式给出 $${a}, ${a + d}, ${a + 2 * d}, \\ldots$ 的第 $n$ 项？`,
        `a_n = ${a} + ${d}(n - 1)`,
        [`a_n = ${a} + ${d}n`, `a_n = ${d} + ${lead}(n - 1)`, `a_n = ${gp(d, "n - 1")}`, `a_n = ${a + d}n`],
        worked(
          [
            step(
              "Find the first term and difference",
              "求首项和公差",
              `The first term is $${a}$ and each term is $${d}$ more than the one before.`,
              `首项是 $${a}$，每一项比前一项多 $${d}$。`,
            ),
            step(
              "Count the steps",
              "数步数",
              `The $n$th term is $n - 1$ steps after the first, so $a_n = ${a} + ${d}(n - 1)$.`,
              `第 $n$ 项在首项之后 $n - 1$ 步，所以 $a_n = ${a} + ${d}(n - 1)$。`,
            ),
          ],
          t(
            `$a_1 = ${a} + ${d}(0) = ${a}$, $a_2 = ${a} + ${d}(1) = ${a + d}$ and $a_3 = ${a} + ${d}(2) = ${a + 2 * d}$.`,
            `$a_1 = ${a} + ${d}(0) = ${a}$，$a_2 = ${a} + ${d}(1) = ${a + d}$，$a_3 = ${a} + ${d}(2) = ${a + 2 * d}$。`,
          ),
          [
            t(`This gives $a_1 = ${a + d}$; the first term needs no step of $${d}$.`, `这样 $a_1 = ${a + d}$；首项不需要加 $${d}$。`),
            t(`This swaps the first term and the difference.`, `这里把首项和公差交换了。`),
            t(`This multiplies by $${d}$ each time, which makes a geometric sequence.`, `这里每次乘 $${d}$，那是等比数列。`),
            t(
              `This gives $a_1 = ${a + d}$ and $a_2 = ${2 * (a + d)}$, which do not match.`,
              `这样 $a_1 = ${a + d}$，$a_2 = ${2 * (a + d)}$，与数列不符。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `Which formula gives the $n$th term of $${a}, ${a * r}, ${a * r * r}, \\ldots$?`,
      `哪个公式给出 $${a}, ${a * r}, ${a * r * r}, \\ldots$ 的第 $n$ 项？`,
      `a_n = ${gp(r, "n - 1")}`,
      [`a_n = ${gp(r, "n")}`, `a_n = ${r}(${a})^{n - 1}`, `a_n = ${a} + ${r}(n - 1)`, `a_n = ${a * r}^{n - 1}`],
      worked(
        [
          step(
            "Find the first term and ratio",
            "求首项和公比",
            `The first term is $${a}$ and each term is $${r}$ times the one before.`,
            `首项是 $${a}$，每一项是前一项的 $${r}$ 倍。`,
          ),
          step(
            "Count the multiplications",
            "数乘的次数",
            `The $n$th term is $n - 1$ multiplications after the first, so $a_n = ${gp(r, "n - 1")}$.`,
            `第 $n$ 项在首项之后乘了 $n - 1$ 次，所以 $a_n = ${gp(r, "n - 1")}$。`,
          ),
        ],
        t(
          `$a_1 = ${a}(${r})^0 = ${a}$, $a_2 = ${a}(${r}) = ${a * r}$ and $a_3 = ${a}(${r})^2 = ${a * r * r}$.`,
          `$a_1 = ${a}(${r})^0 = ${a}$，$a_2 = ${a}(${r}) = ${a * r}$，$a_3 = ${a}(${r})^2 = ${a * r * r}$。`,
        ),
        [
          t(`This gives $a_1 = ${a * r}$; the first term has no factor of $${r}$.`, `这样 $a_1 = ${a * r}$；首项不含因数 $${r}$。`),
          t(`This swaps the first term and the ratio.`, `这里把首项和公比交换了。`),
          t(`This adds $${r}$ each time, which makes an arithmetic sequence.`, `这里每次加 $${r}$，那是等差数列。`),
          t(
            `This raises $${a * r}$ to the power, so $a_2 = ${a * r}$ and $a_3 = ${a * r * a * r}$, which do not match.`,
            `这里把 $${a * r}$ 乘方，于是 $a_2 = ${a * r}$，$a_3 = ${a * r * a * r}$，与数列不符。`,
          ),
        ],
      ),
    );
  }),
  spec("Computing Terms of a Recursive Sequence", "计算递推数列的项", ["recursive-sequences"], (rng, hard) => {
    const [a, b, c] = [rng.int(1, 9), rng.int(2, 4), rng.nonZero(-6, 9)];
    const t2 = b * a + c;
    const t3 = b * t2 + c;
    const t4 = b * t3 + c;
    if (!hard)
      return ask(
        rng,
        `A sequence has $a_1 = ${a}$ and $a_{n+1} = ${b}a_n ${sg(c)}$. What is $a_3$?`,
        `数列满足 $a_1 = ${a}$，$a_{n+1} = ${b}a_n ${sg(c)}$。$a_3$ 是多少？`,
        t3,
        [t2, t4, b * b * a, t3 + c],
        worked(
          [
            step("Find the second term", "求第二项", `$a_2 = ${b}(${a}) ${sg(c)} = ${t2}$.`, `$a_2 = ${b}(${a}) ${sg(c)} = ${t2}$。`),
            step("Find the third term", "求第三项", `$a_3 = ${b}${pn(t2)} ${sg(c)} = ${t3}$.`, `$a_3 = ${b}${pn(t2)} ${sg(c)} = ${t3}$。`),
          ],
          t(
            `Undoing the rule: $\\frac{${t3} ${sg(-c)}}{${b}} = ${t2}$ and $\\frac{${t2} ${sg(-c)}}{${b}} = ${a}$.`,
            `反推：$\\frac{${t3} ${sg(-c)}}{${b}} = ${t2}$，$\\frac{${t2} ${sg(-c)}}{${b}} = ${a}$。`,
          ),
          [
            t(`This is $a_2$; apply the rule once more.`, `这是 $a_2$；还要再用一次规则。`),
            t(`This is $a_4$, one step too far.`, `这是 $a_4$，多算了一步。`),
            t(`This multiplies by $${b}$ twice but leaves out the $${c}$ each time.`, `这里乘了两次 $${b}$，但每次都漏掉了 $${c}$。`),
            t(`This adds $${c}$ one extra time.`, `这里多加了一次 $${c}$。`),
          ],
        ),
      );
    const terms = [a, a + b, 2 * a + b, 3 * a + 2 * b, 5 * a + 3 * b];
    return ask(
      rng,
      `A sequence has $a_1 = ${a}$, $a_2 = ${a + b}$ and $a_{n+2} = a_{n+1} + a_n$. What is $a_5$?`,
      `数列满足 $a_1 = ${a}$，$a_2 = ${a + b}$，$a_{n+2} = a_{n+1} + a_n$。$a_5$ 是多少？`,
      5 * a + 3 * b,
      [3 * a + 2 * b, 2 * a + b, 8 * a + 5 * b, 5 * a + 3 * b + 1],
      worked(
        [
          step(
            "Find the third term",
            "求第三项",
            `$a_3 = a_2 + a_1 = ${a + b} + ${a} = ${terms[2]}$.`,
            `$a_3 = a_2 + a_1 = ${a + b} + ${a} = ${terms[2]}$。`,
          ),
          step(
            "Find the fourth term",
            "求第四项",
            `$a_4 = a_3 + a_2 = ${terms[2]} + ${a + b} = ${terms[3]}$.`,
            `$a_4 = a_3 + a_2 = ${terms[2]} + ${a + b} = ${terms[3]}$。`,
          ),
          step(
            "Find the fifth term",
            "求第五项",
            `$a_5 = a_4 + a_3 = ${terms[3]} + ${terms[2]} = ${terms[4]}$.`,
            `$a_5 = a_4 + a_3 = ${terms[3]} + ${terms[2]} = ${terms[4]}$。`,
          ),
        ],
        t(
          `Each term is the sum of the two before it: ${terms.map((v) => `$${v}$`).join(", ")}.`,
          `每一项都是前两项之和：${terms.map((v) => `$${v}$`).join("，")}。`,
        ),
        [
          t(`This is $a_4$; one more step is needed.`, `这是 $a_4$；还要再算一步。`),
          t(`This is $a_3$; two more steps are needed.`, `这是 $a_3$；还要再算两步。`),
          t(`This is $a_6$, one step too far.`, `这是 $a_6$，多算了一步。`),
          off1(`$${terms[3]} + ${terms[2]}$`, ` $${terms[3]} + ${terms[2]}$ `),
        ],
      ),
    );
  }),
  spec("Summing an Arithmetic Series", "求等差数列的和", ["finding-the-sum-of-an-arithmetic-series"], (rng, hard) => {
    const [a, d, n] = [rng.int(1, 15), rng.int(2, 9), rng.int(4, 20)];
    const last = a + (n - 1) * d;
    const sum = (n * (a + last)) / 2;
    const pair = step(
      "Pair the ends",
      "首尾配对",
      `The average of the first and last terms is $\\frac{${a} + ${last}}{2}$, and there are $${n}$ terms: $\\frac{${n}(${a} + ${last})}{2} = \\frac{${n}(${a + last})}{2} = ${sum}$.`,
      `首项与末项的平均数是 $\\frac{${a} + ${last}}{2}$，共 $${n}$ 项：$\\frac{${n}(${a} + ${last})}{2} = \\frac{${n}(${a + last})}{2} = ${sum}$。`,
    );
    const check = t(
      `Using $S = \\frac{n}{2}(2a_1 + (n - 1)d)$: $\\frac{${n}}{2}(${2 * a} + ${(n - 1) * d}) = ${sum}$.`,
      `用 $S = \\frac{n}{2}(2a_1 + (n - 1)d)$：$\\frac{${n}}{2}(${2 * a} + ${(n - 1) * d}) = ${sum}$。`,
    );
    if (!hard)
      return ask(
        rng,
        `What is the sum of the first $${n}$ terms of an arithmetic sequence with first term $${a}$ and last term $${last}$?`,
        `首项为 $${a}$、末项为 $${last}$ 的等差数列，前 $${n}$ 项和是多少？`,
        sum,
        [n * last, n * a, a + last, sum + n],
        worked([pair], check, [
          t(
            `This treats every term as the last term; the terms climb from $${a}$ to $${last}$.`,
            `这里把每一项都当作末项；各项是从 $${a}$ 逐渐增加到 $${last}$ 的。`,
          ),
          t(`This treats every term as the first term.`, `这里把每一项都当作首项。`),
          t(`This adds only the first and last terms.`, `这里只加了首项和末项。`),
          t(`This adds an extra $${n}$, as if each term were $1$ larger.`, `这里多加了 $${n}$，相当于每一项都大了 $1$。`),
        ]),
      );
    return ask(
      rng,
      `What is the sum of the first $${n}$ terms of the arithmetic sequence $${a}, ${a + d}, ${a + 2 * d}, \\ldots$?`,
      `等差数列 $${a}, ${a + d}, ${a + 2 * d}, \\ldots$ 的前 $${n}$ 项和是多少？`,
      sum,
      [n * last, n * (a + d), sum + last, sum - a],
      worked(
        [
          step(
            "Find the last term",
            "求末项",
            `The difference is $${d}$, so term $${n}$ is $${a} + ${d}(${n - 1}) = ${last}$.`,
            `公差是 $${d}$，所以第 $${n}$ 项是 $${a} + ${d}(${n - 1}) = ${last}$。`,
          ),
          pair,
        ],
        check,
        [
          t(`This treats every term as the last term.`, `这里把每一项都当作末项。`),
          t(`This treats every term as the second term.`, `这里把每一项都当作第二项。`),
          t(`This counts the last term, $${last}$, twice.`, `这里把末项 $${last}$ 算了两次。`),
          t(`This leaves out the first term.`, `这里漏掉了首项。`),
        ],
      ),
    );
  }),
  spec("Summing Geometric and Other Series", "求等比数列及其他数列的和", ["the-sum-of-a-finite-geometric-series"], (rng, hard) => {
    const [a, r, n] = [rng.int(1, 9), rng.int(2, 3), rng.int(3, 6)];
    const sum = (a * (r ** n - 1)) / (r - 1);
    const m = rng.int(3, 12);
    if (!hard) {
      const terms = Array.from({ length: n }, (_, i) => a * r ** i);
      const num = a === 1 ? `${r ** n} - 1` : `${a}(${r ** n} - 1)`;
      const geo = r === 2 ? num : `\\frac{${num}}{${r - 1}}`;
      return ask(
        rng,
        `What is the sum of the first $${n}$ terms of the geometric sequence with first term $${a}$ and common ratio $${r}$?`,
        `首项为 $${a}$、公比为 $${r}$ 的等比数列，前 $${n}$ 项和是多少？`,
        sum,
        [a * r ** (n - 1), a * r ** n, n * a * r, sum + a],
        worked(
          [
            step(
              "List the terms",
              "列出各项",
              `Multiply by $${r}$ each time: ${terms.map((v) => `$${v}$`).join(", ")}.`,
              `每次乘 $${r}$：${terms.map((v) => `$${v}$`).join("，")}。`,
            ),
            step("Add them", "相加", `$${terms.join(" + ")} = ${sum}$.`, `$${terms.join(" + ")} = ${sum}$。`),
          ],
          t(
            `The formula $\\frac{a(r^n - 1)}{r - 1}$ gives $${geo} = ${sum}$.`,
            `公式 $\\frac{a(r^n - 1)}{r - 1}$ 给出 $${geo} = ${sum}$。`,
          ),
          [
            t(`This is the last term, $a_{${n}}$, not the sum.`, `这是末项 $a_{${n}}$，不是和。`),
            t(`This is the next term, $a_{${n + 1}}$, not the sum.`, `这是下一项 $a_{${n + 1}}$，不是和。`),
            t(`This treats every term as the second term, $${a * r}$.`, `这里把每一项都当作第二项 $${a * r}$。`),
            t(`This counts the first term twice.`, `这里把首项算了两次。`),
          ],
        ),
      );
    }
    const tri = (m * (m + 1)) / 2;
    const v = r * tri + a * m;
    return ask(
      rng,
      `What is the value of $\\sum_{k=1}^{${m}} (${r}k + ${a})$?`,
      `$\\sum_{k=1}^{${m}} (${r}k + ${a})$ 的值是多少？`,
      v,
      [r * tri, r * tri + a, r * m + a, v + r],
      worked(
        [
          step(
            "Split the sum",
            "拆开求和",
            `$\\sum_{k=1}^{${m}} (${r}k + ${a}) = ${r}\\sum_{k=1}^{${m}} k + \\sum_{k=1}^{${m}} ${a}$.`,
            `$\\sum_{k=1}^{${m}} (${r}k + ${a}) = ${r}\\sum_{k=1}^{${m}} k + \\sum_{k=1}^{${m}} ${a}$。`,
          ),
          step(
            "Sum the k terms",
            "求 k 的和",
            `$1 + 2 + \\cdots + ${m} = \\frac{${m}(${m + 1})}{2} = ${tri}$, so the first part is $${r}(${tri}) = ${r * tri}$.`,
            `$1 + 2 + \\cdots + ${m} = \\frac{${m}(${m + 1})}{2} = ${tri}$，所以第一部分是 $${r}(${tri}) = ${r * tri}$。`,
          ),
          step(
            "Sum the constant",
            "求常数的和",
            `The $${a}$ is added $${m}$ times: $${a}(${m}) = ${a * m}$. Total: $${r * tri} + ${a * m} = ${v}$.`,
            `$${a}$ 加了 $${m}$ 次：$${a}(${m}) = ${a * m}$。合计：$${r * tri} + ${a * m} = ${v}$。`,
          ),
        ],
        t(
          `The terms run from $${r + a}$ to $${r * m + a}$ in equal steps, so the sum is $\\frac{${m}(${r + a} + ${r * m + a})}{2} = ${v}$.`,
          `各项从 $${r + a}$ 等差地增加到 $${r * m + a}$，所以和为 $\\frac{${m}(${r + a} + ${r * m + a})}{2} = ${v}$。`,
        ),
        [
          t(
            `This leaves out the constant $${a}$, which is added in every one of the $${m}$ terms.`,
            `这里漏掉了常数 $${a}$，它在 $${m}$ 项中每项都要加。`,
          ),
          t(`This adds $${a}$ only once; it appears in all $${m}$ terms.`, `这里只加了一次 $${a}$；它在全部 $${m}$ 项中都出现。`),
          t(`This is only the last term, at $k = ${m}$.`, `这只是 $k = ${m}$ 时的末项。`),
          t(`This adds an extra $${r}$, as if one more $k$ term were counted.`, `这里多加了 $${r}$，像是多算了一个 $k$ 项。`),
        ],
      ),
    );
  }),
  spec("Converting Angle Measures", "换算角度", ["introduction-to-radians"], (rng, hard) => {
    const [d, r] = rng.pick(degRad);
    const k = rng.int(1, 3);
    const others = degRad.filter(([x]) => x !== d).map(([, y]) => y);
    if (!hard) {
      const big = d + 360 * (k - 1);
      const picked = rng.shuffle(others).slice(0, 3);
      const turns =
        k === 1
          ? step(
              "Check the size",
              "检查大小",
              `$${big}^\\circ$ is already between $0^\\circ$ and $360^\\circ$.`,
              `$${big}^\\circ$ 已在 $0^\\circ$ 到 $360^\\circ$ 之间。`,
            )
          : step(
              "Remove full turns",
              "去掉整圈",
              `$${big}^\\circ - ${360 * (k - 1)}^\\circ = ${d}^\\circ$, the same direction.`,
              `$${big}^\\circ - ${360 * (k - 1)}^\\circ = ${d}^\\circ$，方向相同。`,
            );
      return ask(
        rng,
        `What is $${big}^\\circ$ in radians, as the equivalent angle between $0$ and $2\\pi$?`,
        `$${big}^\\circ$ 换算成 $0$ 到 $2\\pi$ 之间的等价弧度是多少？`,
        r,
        picked,
        worked(
          [
            turns,
            step(
              "Convert",
              "换算",
              `Multiply by $\\frac{\\pi}{180}$: $${d} \\cdot \\frac{\\pi}{180} = ${r}$.`,
              `乘 $\\frac{\\pi}{180}$：$${d} \\cdot \\frac{\\pi}{180} = ${r}$。`,
            ),
          ],
          t(`$${r}$ radians times $\\frac{180}{\\pi}$ is $${d}^\\circ$.`, `$${r}$ 弧度乘 $\\frac{180}{\\pi}$ 是 $${d}^\\circ$。`),
          picked.map((w) => {
            const deg = degRad.find(([, y]) => y === w)?.[0] ?? 0;
            return t(`$${w}$ is $${deg}^\\circ$, not $${d}^\\circ$.`, `$${w}$ 是 $${deg}^\\circ$，不是 $${d}^\\circ$。`);
          }),
        ),
      );
    }
    return ask(
      rng,
      `An angle of $${r}$ radians is increased by $${k * 360}^\\circ$. What is the new measure in degrees?`,
      `$${r}$ 弧度的角增加 $${k * 360}^\\circ$。新角是多少度？`,
      d + k * 360,
      [d, d + k * 180, (k + 1) * d, d + k * 360 + 30],
      worked(
        [
          step(
            "Convert to degrees",
            "换算成度",
            `Multiply by $\\frac{180}{\\pi}$: $${r}$ radians is $${d}^\\circ$.`,
            `乘 $\\frac{180}{\\pi}$：$${r}$ 弧度是 $${d}^\\circ$。`,
          ),
          step(
            "Add the increase",
            "加上增加量",
            `$${d}^\\circ + ${k * 360}^\\circ = ${d + k * 360}^\\circ$.`,
            `$${d}^\\circ + ${k * 360}^\\circ = ${d + k * 360}^\\circ$。`,
          ),
        ],
        t(
          `$${d + k * 360}^\\circ - ${k * 360}^\\circ = ${d}^\\circ$, which is $${r}$ radians.`,
          `$${d + k * 360}^\\circ - ${k * 360}^\\circ = ${d}^\\circ$，即 $${r}$ 弧度。`,
        ),
        [
          t(`This is the angle before the increase; the question asks for the new measure.`, `这是增加前的角；题目问的是新角的度数。`),
          t(`This adds only half of $${k * 360}^\\circ$.`, `这里只加了 $${k * 360}^\\circ$ 的一半。`),
          t(`This multiplies the angle instead of adding $${k * 360}^\\circ$.`, `这里把角乘了倍数，而不是加 $${k * 360}^\\circ$。`),
          t(`This adds an extra $30^\\circ$.`, `这里多加了 $30^\\circ$。`),
        ],
      ),
    );
  }),
  spec("Finding Points in Standard Position", "求标准位置上的点", ["extending-the-pythagorean-identity-to-all-quadrants"], (rng, hard) => {
    const [p, q, c] = rng.pick(triples);
    const [sx, sy, k] = [rng.pick([-1, 1]), rng.pick([-1, 1]), rng.int(1, 3)];
    const x = sx * p * k;
    const y = sy * q * k;
    const dist = step(
      "Find the distance",
      "求距离",
      `$r = \\sqrt{(${x})^2 + (${y})^2} = \\sqrt{${x * x + y * y}} = ${c * k}$.`,
      `$r = \\sqrt{(${x})^2 + (${y})^2} = \\sqrt{${x * x + y * y}} = ${c * k}$。`,
    );
    if (!hard) {
      const cos = Q.of(sx * p, c);
      return ask(
        rng,
        `The terminal side of an angle $\\theta$ in standard position passes through $(${x}, ${y})$. What is $\\cos\\theta$?`,
        `标准位置上的角 $\\theta$ 的终边经过 $(${x}, ${y})$。$\\cos\\theta$ 是多少？`,
        cos,
        [Q.of(-sx * p, c), Q.of(sy * q, c), Q.of(sy * q, sx * p), Q.of(sx * c, p)],
        worked(
          [
            dist,
            step(
              "Divide x by r",
              "用 x 除以 r",
              `$\\cos\\theta = \\frac{x}{r} = \\frac{${x}}{${c * k}} = ${cos.toLatex()}$.`,
              `$\\cos\\theta = \\frac{x}{r} = \\frac{${x}}{${c * k}} = ${cos.toLatex()}$。`,
            ),
          ],
          t(
            `With $\\sin\\theta = ${Q.of(sy * q, c).toLatex()}$, $\\cos^2\\theta + \\sin^2\\theta = \\frac{${p * p} + ${q * q}}{${c * c}} = 1$.`,
            `由 $\\sin\\theta = ${Q.of(sy * q, c).toLatex()}$，$\\cos^2\\theta + \\sin^2\\theta = \\frac{${p * p} + ${q * q}}{${c * c}} = 1$。`,
          ),
          [
            t(
              `This has the wrong sign; the sign of $\\cos\\theta$ is the sign of $x = ${x}$.`,
              `这里符号错了；$\\cos\\theta$ 的符号与 $x = ${x}$ 相同。`,
            ),
            t(`This is $\\sin\\theta = \\frac{y}{r}$, not $\\cos\\theta$.`, `这是 $\\sin\\theta = \\frac{y}{r}$，不是 $\\cos\\theta$。`),
            t(`This is $\\tan\\theta = \\frac{y}{x}$, not $\\cos\\theta$.`, `这是 $\\tan\\theta = \\frac{y}{x}$，不是 $\\cos\\theta$。`),
            t(`This is $\\frac{r}{x}$, the reciprocal of $\\cos\\theta$.`, `这是 $\\frac{r}{x}$，即 $\\cos\\theta$ 的倒数。`),
          ],
        ),
      );
    }
    const tan = Q.of(sy * q, sx * p);
    return ask(
      rng,
      `The terminal side of an angle $\\theta$ in standard position passes through $(${x}, ${y})$. What is $\\tan\\theta$?`,
      `标准位置上的角 $\\theta$ 的终边经过 $(${x}, ${y})$。$\\tan\\theta$ 是多少？`,
      tan,
      [Q.of(sx * p, sy * q), Q.of(-sy * q, sx * p), Q.of(sy * q, c), Q.of(sx * p, c)],
      worked(
        [
          step(
            "Use the coordinates",
            "用坐标",
            `$\\tan\\theta = \\frac{y}{x} = \\frac{${y}}{${x}}$.`,
            `$\\tan\\theta = \\frac{y}{x} = \\frac{${y}}{${x}}$。`,
          ),
          step("Simplify", "化简", `$\\frac{${y}}{${x}} = ${tan.toLatex()}$.`, `$\\frac{${y}}{${x}} = ${tan.toLatex()}$。`),
        ],
        t(
          `$\\frac{\\sin\\theta}{\\cos\\theta} = ${Q.of(sy * q, c).toLatex()} \\div ${Q.of(sx * p, c).toLatex()} = ${tan.toLatex()}$, using $r = ${c * k}$.`,
          `用 $r = ${c * k}$：$\\frac{\\sin\\theta}{\\cos\\theta} = ${Q.of(sy * q, c).toLatex()} \\div ${Q.of(sx * p, c).toLatex()} = ${tan.toLatex()}$。`,
        ),
        [
          t(`This is $\\frac{x}{y}$, the reciprocal of $\\tan\\theta$.`, `这是 $\\frac{x}{y}$，即 $\\tan\\theta$ 的倒数。`),
          t(
            `This has the wrong sign; $\\frac{${y}}{${x}}$ is ${sx * sy > 0 ? "positive" : "negative"}.`,
            `这里符号错了；$\\frac{${y}}{${x}}$ 是${sx * sy > 0 ? "正" : "负"}的。`,
          ),
          t(`This is $\\sin\\theta = \\frac{y}{r}$, not $\\tan\\theta$.`, `这是 $\\sin\\theta = \\frac{y}{r}$，不是 $\\tan\\theta$。`),
          t(`This is $\\cos\\theta = \\frac{x}{r}$, not $\\tan\\theta$.`, `这是 $\\cos\\theta = \\frac{x}{r}$，不是 $\\tan\\theta$。`),
        ],
      ),
    );
  }),
  spec("Using the Pythagorean Identity", "运用毕达哥拉斯恒等式", ["using-the-pythagorean-identity-in-the-first-quadrant"], (rng, hard) => {
    const [p, q, c] = rng.pick(triples);
    const [a, b] = [rng.int(2, 9), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `What is the value of $${a}\\sin^2\\theta + ${a}\\cos^2\\theta + ${b}$?`,
        `$${a}\\sin^2\\theta + ${a}\\cos^2\\theta + ${b}$ 的值是多少？`,
        a + b,
        [b, a, 2 * a + b, a * b],
        worked(
          [
            step(
              "Factor",
              "提取公因数",
              `$${a}\\sin^2\\theta + ${a}\\cos^2\\theta = ${a}(\\sin^2\\theta + \\cos^2\\theta)$.`,
              `$${a}\\sin^2\\theta + ${a}\\cos^2\\theta = ${a}(\\sin^2\\theta + \\cos^2\\theta)$。`,
            ),
            step(
              "Use the identity",
              "用恒等式",
              `$\\sin^2\\theta + \\cos^2\\theta = 1$, so the expression is $${a}(1) + ${b} = ${a + b}$.`,
              `$\\sin^2\\theta + \\cos^2\\theta = 1$，所以原式为 $${a}(1) + ${b} = ${a + b}$。`,
            ),
          ],
          t(
            `At $\\theta = 0$: $\\sin 0 = 0$ and $\\cos 0 = 1$, so the value is $0 + ${a} + ${b} = ${a + b}$.`,
            `取 $\\theta = 0$：$\\sin 0 = 0$，$\\cos 0 = 1$，值为 $0 + ${a} + ${b} = ${a + b}$。`,
          ),
          [
            t(
              `This treats $\\sin^2\\theta + \\cos^2\\theta$ as $0$; it is $1$.`,
              `这里把 $\\sin^2\\theta + \\cos^2\\theta$ 当成了 $0$；它等于 $1$。`,
            ),
            t(`This leaves out the $${b}$.`, `这里漏掉了 $${b}$。`),
            t(`This counts each squared term as $1$; together they make $1$.`, `这里把每个平方项都当作 $1$；两者合起来才是 $1$。`),
            t(`This multiplies $${a}$ by $${b}$; the $${b}$ is added.`, `这里用 $${a}$ 乘 $${b}$；$${b}$ 是加上去的。`),
          ],
        ),
      );
    const cos2 = Q.of(q * q, c * c);
    const v = Q.of(a * q * q, c * c);
    return ask(
      rng,
      `If $\\sin^2\\theta = \\frac{${p * p}}{${c * c}}$ and $${a}\\cos^2\\theta = x$, what is the value of $x$?`,
      `若 $\\sin^2\\theta = \\frac{${p * p}}{${c * c}}$，且 $${a}\\cos^2\\theta = x$，$x$ 的值是多少？`,
      v,
      [Q.of(a * p * p, c * c), cos2, Q.of(a * q, c), a],
      worked(
        [
          step(
            "Use the identity",
            "用恒等式",
            `$\\cos^2\\theta = 1 - \\sin^2\\theta = \\frac{${c * c}}{${c * c}} - \\frac{${p * p}}{${c * c}} = ${cos2.toLatex()}$.`,
            `$\\cos^2\\theta = 1 - \\sin^2\\theta = \\frac{${c * c}}{${c * c}} - \\frac{${p * p}}{${c * c}} = ${cos2.toLatex()}$。`,
          ),
          step(
            "Multiply",
            "相乘",
            `$x = ${a} \\cdot ${cos2.toLatex()} = ${v.toLatex()}$.`,
            `$x = ${a} \\cdot ${cos2.toLatex()} = ${v.toLatex()}$。`,
          ),
        ],
        t(
          `$${p * p} + ${q * q} = ${c * c}$, so $\\frac{${p * p}}{${c * c}} + \\frac{${q * q}}{${c * c}} = 1$.`,
          `$${p * p} + ${q * q} = ${c * c}$，所以 $\\frac{${p * p}}{${c * c}} + \\frac{${q * q}}{${c * c}} = 1$。`,
        ),
        [
          t(`This uses $\\sin^2\\theta$ in place of $\\cos^2\\theta$.`, `这里用 $\\sin^2\\theta$ 代替了 $\\cos^2\\theta$。`),
          t(`This is $\\cos^2\\theta$; multiply it by $${a}$.`, `这是 $\\cos^2\\theta$；还要乘 $${a}$。`),
          t(`This uses $\\cos\\theta$ instead of $\\cos^2\\theta$.`, `这里用的是 $\\cos\\theta$，而不是 $\\cos^2\\theta$。`),
          t(
            `This treats $\\cos^2\\theta$ as $1$; only $\\sin^2\\theta + \\cos^2\\theta$ equals $1$.`,
            `这里把 $\\cos^2\\theta$ 当成了 $1$；只有 $\\sin^2\\theta + \\cos^2\\theta$ 才等于 $1$。`,
          ),
        ],
      ),
    );
  }),
  spec("Finding Cosine From Sine", "由正弦求余弦", ["extending-the-pythagorean-identity-to-all-quadrants"], (rng, hard) => {
    const [p, q, c] = rng.pick(triples);
    const k = rng.int(1, 5);
    const reduce =
      k === 1
        ? step("Read the sine", "读出正弦", `$\\sin\\theta = \\frac{${p}}{${c}}$.`, `$\\sin\\theta = \\frac{${p}}{${c}}$。`)
        : step(
            "Reduce the sine",
            "约分正弦",
            `$\\frac{${p * k}}{${c * k}} = \\frac{${p}}{${c}}$.`,
            `$\\frac{${p * k}}{${c * k}} = \\frac{${p}}{${c}}$。`,
          );
    const size = step(
      "Find the size of cosine",
      "求余弦的大小",
      `$\\cos^2\\theta = 1 - \\frac{${p * p}}{${c * c}} = \\frac{${q * q}}{${c * c}}$, so $|\\cos\\theta| = \\frac{${q}}{${c}}$.`,
      `$\\cos^2\\theta = 1 - \\frac{${p * p}}{${c * c}} = \\frac{${q * q}}{${c * c}}$，所以 $|\\cos\\theta| = \\frac{${q}}{${c}}$。`,
    );
    const check = t(
      `$${p}^2 + ${q}^2 = ${p * p + q * q} = ${c}^2$, so the sides $${p}$, $${q}$ and $${c}$ form a right triangle.`,
      `$${p}^2 + ${q}^2 = ${p * p + q * q} = ${c}^2$，所以 $${p}$、$${q}$、$${c}$ 构成直角三角形。`,
    );
    if (!hard)
      return ask(
        rng,
        `If $\\sin\\theta = \\frac{${p * k}}{${c * k}}$ and $0 < \\theta < \\frac{\\pi}{2}$, what is $\\cos\\theta$?`,
        `若 $\\sin\\theta = \\frac{${p * k}}{${c * k}}$，且 $0 < \\theta < \\frac{\\pi}{2}$，$\\cos\\theta$ 是多少？`,
        Q.of(q, c),
        [Q.of(-q, c), Q.of(p, q), Q.of(q, p), Q.of(c, q)],
        worked(
          [
            reduce,
            size,
            step(
              "Choose the sign",
              "确定符号",
              `In the first quadrant cosine is positive: $\\cos\\theta = \\frac{${q}}{${c}}$.`,
              `第一象限余弦为正：$\\cos\\theta = \\frac{${q}}{${c}}$。`,
            ),
          ],
          check,
          [
            t(`Cosine is positive in the first quadrant.`, `第一象限余弦为正。`),
            t(`This is $\\tan\\theta$, opposite over adjacent.`, `这是 $\\tan\\theta$，即对边比邻边。`),
            t(`This is adjacent over opposite, the reciprocal of $\\tan\\theta$.`, `这是邻边比对边，即 $\\tan\\theta$ 的倒数。`),
            t(`This is hypotenuse over adjacent, the reciprocal of $\\cos\\theta$.`, `这是斜边比邻边，即 $\\cos\\theta$ 的倒数。`),
          ],
        ),
      );
    return ask(
      rng,
      `If $\\sin\\theta = \\frac{${p * k}}{${c * k}}$ and $\\frac{\\pi}{2} < \\theta < \\pi$, what is $\\cos\\theta$?`,
      `若 $\\sin\\theta = \\frac{${p * k}}{${c * k}}$，且 $\\frac{\\pi}{2} < \\theta < \\pi$，$\\cos\\theta$ 是多少？`,
      Q.of(-q, c),
      [Q.of(q, c), Q.of(-p, c), Q.of(-p, q), Q.of(-c, q)],
      worked(
        [
          reduce,
          size,
          step(
            "Choose the sign",
            "确定符号",
            `In the second quadrant $x$ is negative, so cosine is negative: $\\cos\\theta = -\\frac{${q}}{${c}}$.`,
            `第二象限 $x$ 为负，所以余弦为负：$\\cos\\theta = -\\frac{${q}}{${c}}$。`,
          ),
        ],
        check,
        [
          t(`This has the right size, but cosine is negative in the second quadrant.`, `大小正确，但第二象限余弦为负。`),
          t(`This uses the sine's numerator; cosine uses the other leg, $${q}$.`, `这里用了正弦的分子；余弦用另一条直角边 $${q}$。`),
          t(`This is $-\\frac{${p}}{${q}}$, the tangent in the second quadrant.`, `这是 $-\\frac{${p}}{${q}}$，即第二象限的正切。`),
          t(`This is the reciprocal of $\\cos\\theta$.`, `这是 $\\cos\\theta$ 的倒数。`),
        ],
      ),
    );
  }),
  spec(
    "Applying Quotient and Angle Identities",
    "应用商数恒等式和角恒等式",
    ["simplifying-expressions-using-basic-trigonometric-identities"],
    (rng, hard) => {
      const [p, q, c] = rng.pick(triples);
      const k = rng.int(2, 5);
      if (!hard) {
        const v = Q.of(k * p, q);
        return ask(
          rng,
          `If $\\sin\\theta = \\frac{${p}}{${c}}$ and $\\cos\\theta = \\frac{${q}}{${c}}$, and $k = ${k}$, what is $k\\tan\\theta$?`,
          `若 $\\sin\\theta = \\frac{${p}}{${c}}$，$\\cos\\theta = \\frac{${q}}{${c}}$，$k = ${k}$，$k\\tan\\theta$ 是多少？`,
          v,
          [Q.of(k * q, p), Q.of(k * p, c), Q.of(k * q, c), Q.of(k * p + 1, q)],
          worked(
            [
              step(
                "Use the quotient identity",
                "用商数恒等式",
                `$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{${p}}{${c}} \\div \\frac{${q}}{${c}} = \\frac{${p}}{${q}}$.`,
                `$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{${p}}{${c}} \\div \\frac{${q}}{${c}} = \\frac{${p}}{${q}}$。`,
              ),
              step(
                "Multiply by k",
                "乘 k",
                `$${k} \\cdot \\frac{${p}}{${q}} = ${v.toLatex()}$.`,
                `$${k} \\cdot \\frac{${p}}{${q}} = ${v.toLatex()}$。`,
              ),
            ],
            t(
              `$${v.toLatex()} \\cdot \\frac{${q}}{${c}} = ${Q.of(k * p, c).toLatex()}$, which is $${k}\\sin\\theta$, as $k\\tan\\theta\\cos\\theta$ should be.`,
              `$${v.toLatex()} \\cdot \\frac{${q}}{${c}} = ${Q.of(k * p, c).toLatex()}$，正是 $${k}\\sin\\theta$，与 $k\\tan\\theta\\cos\\theta$ 应有的值一致。`,
            ),
            [
              t(
                `This uses $\\frac{\\cos\\theta}{\\sin\\theta}$, which is $\\cot\\theta$.`,
                `这里用的是 $\\frac{\\cos\\theta}{\\sin\\theta}$，即 $\\cot\\theta$。`,
              ),
              t(`This is $${k}\\sin\\theta$, not $${k}\\tan\\theta$.`, `这是 $${k}\\sin\\theta$，不是 $${k}\\tan\\theta$。`),
              t(`This is $${k}\\cos\\theta$, not $${k}\\tan\\theta$.`, `这是 $${k}\\cos\\theta$，不是 $${k}\\tan\\theta$。`),
              t(
                `This adds $1$ to the numerator after multiplying; $${k} \\cdot ${p} = ${k * p}$.`,
                `这里相乘后分子又加了 $1$；$${k} \\cdot ${p} = ${k * p}$。`,
              ),
            ],
          ),
        );
      }
      const v = Q.of(2 * p * q, c * c);
      return ask(
        rng,
        `If $\\sin\\theta = \\frac{${p * k}}{${c * k}}$ and $\\cos\\theta = \\frac{${q * k}}{${c * k}}$, what is $\\sin(2\\theta)$?`,
        `若 $\\sin\\theta = \\frac{${p * k}}{${c * k}}$，$\\cos\\theta = \\frac{${q * k}}{${c * k}}$，$\\sin(2\\theta)$ 是多少？`,
        v,
        [Q.of(2 * p, c), Q.of(p * q, c * c), Q.of(q * q - p * p, c * c), Q.of(2 * q, c)],
        worked(
          [
            step(
              "Reduce the fractions",
              "约分",
              `$\\sin\\theta = \\frac{${p}}{${c}}$ and $\\cos\\theta = \\frac{${q}}{${c}}$.`,
              `$\\sin\\theta = \\frac{${p}}{${c}}$，$\\cos\\theta = \\frac{${q}}{${c}}$。`,
            ),
            step(
              "Use the double-angle identity",
              "用二倍角公式",
              `$\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta = 2 \\cdot \\frac{${p}}{${c}} \\cdot \\frac{${q}}{${c}} = \\frac{${2 * p * q}}{${c * c}}$.`,
              `$\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta = 2 \\cdot \\frac{${p}}{${c}} \\cdot \\frac{${q}}{${c}} = \\frac{${2 * p * q}}{${c * c}}$。`,
            ),
          ],
          t(
            `With $\\cos(2\\theta) = \\frac{${q * q - p * p}}{${c * c}}$, the squares add to 1: $${(2 * p * q) ** 2} + ${(q * q - p * p) ** 2} = ${c ** 4}$.`,
            `由 $\\cos(2\\theta) = \\frac{${q * q - p * p}}{${c * c}}$，两者平方和为 1：$${(2 * p * q) ** 2} + ${(q * q - p * p) ** 2} = ${c ** 4}$。`,
          ),
          [
            t(
              `This doubles only $\\sin\\theta$; $\\sin(2\\theta)$ is not $2\\sin\\theta$.`,
              `这里只把 $\\sin\\theta$ 加倍了；$\\sin(2\\theta)$ 不等于 $2\\sin\\theta$。`,
            ),
            t(`This leaves out the factor $2$ in $2\\sin\\theta\\cos\\theta$.`, `这里漏掉了 $2\\sin\\theta\\cos\\theta$ 中的因数 $2$。`),
            t(
              `This is $\\cos^2\\theta - \\sin^2\\theta$, which is $\\cos(2\\theta)$.`,
              `这是 $\\cos^2\\theta - \\sin^2\\theta$，即 $\\cos(2\\theta)$。`,
            ),
            t(`This doubles only $\\cos\\theta$.`, `这里只把 $\\cos\\theta$ 加倍了。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Identifying Equivalent Trig Representations",
    "判断等价的三角表示",
    ["simplifying-trigonometric-expressions-using-cofunction-identities"],
    (rng, hard) => {
      const a0 = rng.int(5, 85);
      // At 45 degrees the sine and cosine coincide, so two options would be correct.
      const a = a0 === 45 ? 40 : a0;
      const k = rng.int(1, 3);
      if (!hard)
        return ask(
          rng,
          `Which expression is equal to $\\sin ${a}^\\circ$?`,
          `哪个式子等于 $\\sin ${a}^\\circ$？`,
          `\\cos ${90 - a}^\\circ`,
          [`\\cos ${a}^\\circ`, `\\sin ${90 - a}^\\circ`, `\\cos ${180 - a}^\\circ`, `-\\cos ${90 - a}^\\circ`],
          worked(
            [
              step(
                "Use complementary angles",
                "用互余角",
                `In a right triangle the two acute angles add to $90^\\circ$, and the side opposite one is adjacent to the other.`,
                `直角三角形的两个锐角之和为 $90^\\circ$，一个角的对边是另一个角的邻边。`,
              ),
              step(
                "Apply the cofunction identity",
                "用余函数恒等式",
                `So $\\sin ${a}^\\circ = \\cos(90^\\circ - ${a}^\\circ) = \\cos ${90 - a}^\\circ$.`,
                `所以 $\\sin ${a}^\\circ = \\cos(90^\\circ - ${a}^\\circ) = \\cos ${90 - a}^\\circ$。`,
              ),
            ],
            t(
              `On the unit circle, the point at $${90 - a}^\\circ$ has $x$-coordinate equal to the $y$-coordinate of the point at $${a}^\\circ$, by symmetry about $y = x$.`,
              `在单位圆上，由关于 $y = x$ 的对称，$${90 - a}^\\circ$ 处的点的横坐标等于 $${a}^\\circ$ 处的点的纵坐标。`,
            ),
            [
              t(
                `$\\cos ${a}^\\circ = \\sin ${90 - a}^\\circ$, which differs from $\\sin ${a}^\\circ$ unless the angle is $45^\\circ$.`,
                `$\\cos ${a}^\\circ = \\sin ${90 - a}^\\circ$，除非角是 $45^\\circ$，否则不等于 $\\sin ${a}^\\circ$。`,
              ),
              t(
                `$\\sin ${90 - a}^\\circ = \\cos ${a}^\\circ$, not $\\sin ${a}^\\circ$.`,
                `$\\sin ${90 - a}^\\circ = \\cos ${a}^\\circ$，不是 $\\sin ${a}^\\circ$。`,
              ),
              t(
                `$\\cos ${180 - a}^\\circ = -\\cos ${a}^\\circ$, which is negative.`,
                `$\\cos ${180 - a}^\\circ = -\\cos ${a}^\\circ$，是负数。`,
              ),
              t(
                `This is the negative of the correct value; $\\sin ${a}^\\circ$ is positive.`,
                `这是正确值的相反数；$\\sin ${a}^\\circ$ 是正数。`,
              ),
            ],
          ),
        );
      return ask(
        rng,
        `Which expression is equal to $\\cos(${a}^\\circ + ${k * 360}^\\circ)$?`,
        `哪个式子等于 $\\cos(${a}^\\circ + ${k * 360}^\\circ)$？`,
        `\\cos ${a}^\\circ`,
        [`-\\cos ${a}^\\circ`, `\\sin ${a}^\\circ`, `\\cos ${a + 180}^\\circ`, `${k + 1}\\cos ${a}^\\circ`],
        worked(
          [
            step(
              "Count the turns",
              "数圈数",
              `$${k * 360}^\\circ$ is $${k}$ full turn${k === 1 ? "" : "s"}.`,
              `$${k * 360}^\\circ$ 是 $${k}$ 整圈。`,
            ),
            step(
              "Use periodicity",
              "用周期性",
              `Full turns end on the same point of the unit circle, so $\\cos(${a}^\\circ + ${k * 360}^\\circ) = \\cos ${a}^\\circ$.`,
              `整圈后回到单位圆上的同一点，所以 $\\cos(${a}^\\circ + ${k * 360}^\\circ) = \\cos ${a}^\\circ$。`,
            ),
          ],
          t(
            `The angles $${a}^\\circ$ and $${a + k * 360}^\\circ$ share a terminal side, so they share every trigonometric value.`,
            `$${a}^\\circ$ 与 $${a + k * 360}^\\circ$ 终边相同，所以所有三角函数值都相同。`,
          ),
          [
            t(
              `This is $\\cos(${a}^\\circ + 180^\\circ)$; adding $360^\\circ$ does not change the sign.`,
              `这是 $\\cos(${a}^\\circ + 180^\\circ)$；加 $360^\\circ$ 不改变符号。`,
            ),
            t(`Adding full turns keeps the cosine; it does not turn it into a sine.`, `加整圈后仍是余弦，不会变成正弦。`),
            t(
              `$${a + 180}^\\circ$ is half a turn from $${a}^\\circ$, which gives $-\\cos ${a}^\\circ$.`,
              `$${a + 180}^\\circ$ 与 $${a}^\\circ$ 相差半圈，其余弦是 $-\\cos ${a}^\\circ$。`,
            ),
            t(
              `Turning more does not multiply the value; cosine stays between $-1$ and $1$.`,
              `多转几圈不会使值成倍增加；余弦始终在 $-1$ 到 $1$ 之间。`,
            ),
          ],
        ),
      );
    },
  ),
  spec(
    "Finding Amplitude, Period, and Range",
    "求振幅、周期和值域",
    ["properties-of-transformed-sine-and-cosine-functions"],
    (rng, hard) => {
      const [a, b, d] = [rng.int(2, 9), rng.int(2, 6), rng.nonZero(-9, 9)];
      if (!hard)
        return ask(
          rng,
          `What is the period of $y = ${a}\\sin(${b}x) ${sg(d)}$?`,
          `$y = ${a}\\sin(${b}x) ${sg(d)}$ 的周期是多少？`,
          `\\frac{2\\pi}{${b}}`,
          [`${b}\\pi`, `${2 * b}\\pi`, `\\frac{\\pi}{${b}}`, `\\frac{2\\pi}{${a}}`],
          worked(
            [
              step("Recall the base period", "回顾基本周期", `$\\sin x$ repeats every $2\\pi$.`, `$\\sin x$ 每 $2\\pi$ 重复一次。`),
              step(
                "Account for the factor",
                "考虑系数",
                `In $\\sin(${b}x)$ the input runs $${b}$ times as fast, so one cycle takes $\\frac{2\\pi}{${b}}$.`,
                `在 $\\sin(${b}x)$ 中输入变化快 $${b}$ 倍，所以一个周期是 $\\frac{2\\pi}{${b}}$。`,
              ),
              step(
                "Ignore the rest",
                "其余不影响",
                `The amplitude $${a}$ and the shift $${d}$ change heights, not the period.`,
                `振幅 $${a}$ 和平移 $${d}$ 只改变高度，不改变周期。`,
              ),
            ],
            t(
              `When $x$ grows by $\\frac{2\\pi}{${b}}$, $${b}x$ grows by $2\\pi$, one full cycle of sine.`,
              `当 $x$ 增加 $\\frac{2\\pi}{${b}}$ 时，$${b}x$ 增加 $2\\pi$，正好是正弦的一个周期。`,
            ),
            [
              t(`This multiplies by $${b}$; a larger factor makes the cycles shorter.`, `这里乘了 $${b}$；系数越大周期越短。`),
              t(`This multiplies $2\\pi$ by $${b}$; divide instead.`, `这里用 $2\\pi$ 乘 $${b}$；应相除。`),
              t(`This starts from $\\pi$; the period of sine is $2\\pi$.`, `这里从 $\\pi$ 出发；正弦的周期是 $2\\pi$。`),
              t(`This divides by the amplitude $${a}$, which does not affect the period.`, `这里除以振幅 $${a}$，而振幅不影响周期。`),
            ],
          ),
        );
      return ask(
        rng,
        `What is the range of $y = ${a}\\cos(${b}x) ${sg(d)}$?`,
        `$y = ${a}\\cos(${b}x) ${sg(d)}$ 的值域是什么？`,
        `${d - a} \\le y \\le ${d + a}`,
        [
          `${-a} \\le y \\le ${a}`,
          `${d - b} \\le y \\le ${d + b}`,
          `${d - 1} \\le y \\le ${d + 1}`,
          `${d - a - 1} \\le y \\le ${d + a + 1}`,
        ],
        worked(
          [
            step(
              "Bound cosine",
              "确定余弦的范围",
              `$-1 \\le \\cos(${b}x) \\le 1$, so $${-a} \\le ${a}\\cos(${b}x) \\le ${a}$.`,
              `$-1 \\le \\cos(${b}x) \\le 1$，所以 $${-a} \\le ${a}\\cos(${b}x) \\le ${a}$。`,
            ),
            step(
              "Add the shift",
              "加上平移",
              `Adding $${d}$ gives $${d - a} \\le y \\le ${d + a}$.`,
              `加上 $${d}$ 得 $${d - a} \\le y \\le ${d + a}$。`,
            ),
          ],
          t(
            `At $x = 0$, $y = ${a}(1) ${sg(d)} = ${a + d}$, the top of the range.`,
            `$x = 0$ 时 $y = ${a}(1) ${sg(d)} = ${a + d}$，是值域的上端。`,
          ),
          [
            t(`This leaves out the vertical shift $${d}$.`, `这里漏掉了上下平移 $${d}$。`),
            t(
              `This uses $${b}$, which sets the period, in place of the amplitude $${a}$.`,
              `这里用了决定周期的 $${b}$，而不是振幅 $${a}$。`,
            ),
            t(`This ignores the amplitude $${a}$.`, `这里忽略了振幅 $${a}$。`),
            t(`This goes $1$ too far past each end.`, `这里每一端都多了 $1$。`),
          ],
        ),
      );
    },
  ),
  spec(
    "Matching and Transforming Trig Graphs",
    "匹配和变换三角函数图像",
    ["combining-graph-transformations-of-sine-and-cosine"],
    (rng, hard) => {
      const [a, d, b] = [rng.int(1, 6), rng.int(-4, 4), rng.pick([1, 2, 3])];
      const fig = curveFigure(
        (x) => a * Math.sin(b * x) + d,
        { x: [-7, 7], y: [-11, 11], dx: 1, dy: 1 },
        t("A wave on a coordinate grid.", "坐标网格上的一条波形曲线。"),
      );
      const shift = d === 0 ? "" : ` ${sg(d)}`;
      const lead = a === 1 ? "" : `${a}`;
      const bx = b === 1 ? "" : `${b}`;
      const per = b === 1 ? "2\\pi" : `\\frac{2\\pi}{${b}}`;
      const peak = b === 1 ? "\\sin\\frac{\\pi}{2} = 1" : `\\sin(${b} \\cdot \\frac{\\pi}{${2 * b}}) = \\sin\\frac{\\pi}{2} = 1`;
      const read = step(
        "Read the heights",
        "读出高度",
        `The wave reaches up to $${d + a}$ and down to $${d - a}$, so its center line is $y = ${d}$.`,
        `波形最高到 $${d + a}$，最低到 $${d - a}$，所以中心线是 $y = ${d}$。`,
      );
      if (!hard)
        return ask(
          rng,
          `The graph shows a function of the form $y = A\\sin(Bx) + D$. What is its amplitude?`,
          `图中是形如 $y = A\\sin(Bx) + D$ 的函数。它的振幅是多少？`,
          a,
          [2 * a, a + 1, a + 2, d === a ? a + 3 : d],
          worked(
            [
              read,
              step(
                "Find the amplitude",
                "求振幅",
                `The amplitude is the distance from the center line to a peak: $${d + a} - ${pn(d)} = ${a}$.`,
                `振幅是中心线到波峰的距离：$${d + a} - ${pn(d)} = ${a}$。`,
              ),
            ],
            t(
              `Half the distance from the lowest to the highest point: $\\frac{${d + a} - ${pn(d - a)}}{2} = \\frac{${2 * a}}{2} = ${a}$.`,
              `最低点到最高点距离的一半：$\\frac{${d + a} - ${pn(d - a)}}{2} = \\frac{${2 * a}}{2} = ${a}$。`,
            ),
            [
              t(`This is the full height from trough to peak; the amplitude is half of it.`, `这是波谷到波峰的整个高度；振幅是它的一半。`),
              t(`The peak is $${a}$ above the center line, not $${a + 1}$.`, `波峰比中心线高 $${a}$，不是 $${a + 1}$。`),
              t(`The peak is $${a}$ above the center line, not $${a + 2}$.`, `波峰比中心线高 $${a}$，不是 $${a + 2}$。`),
              d === a
                ? t(`The peak is $${a}$ above the center line, not $${a + 3}$.`, `波峰比中心线高 $${a}$，不是 $${a + 3}$。`)
                : t(`This is the center line's height $D$, not the amplitude.`, `这是中心线的高度 $D$，不是振幅。`),
            ],
          ),
          fig,
        );
      return ask(
        rng,
        `Which equation could represent the graph shown?`,
        `哪个方程可以表示所示的图像？`,
        `y = ${lead}\\sin(${bx}x)${shift}`,
        [
          `y = ${lead}\\cos(${bx}x)${shift}`,
          `y = ${a + 1}\\sin(${bx}x)${shift}`,
          `y = ${lead}\\sin(${b + 1}x)${shift}`,
          `y = -${lead}\\sin(${bx}x)${shift}`,
        ],
        worked(
          [
            read,
            step(
              "Read the cycles",
              "读周期",
              `The wave repeats every $${per}$, so $${b}$ cycle${b === 1 ? "" : "s"} fit in $2\\pi$ and $B = ${b}$.`,
              `波形每 $${per}$ 重复一次，$2\\pi$ 内有 $${b}$ 个周期，所以 $B = ${b}$。`,
            ),
            step(
              "Read the start",
              "看起点",
              `At $x = 0$ the wave is on its center line and rising, as $\\sin$ is, so $A = ${a}$ is positive.`,
              `$x = 0$ 时波形在中心线上且上升，与 $\\sin$ 一致，所以 $A = ${a}$ 为正。`,
            ),
          ],
          t(
            `At $x = \\frac{\\pi}{${2 * b}}$, $${peak}$, so $y = ${a + d}$, a peak.`,
            `$x = \\frac{\\pi}{${2 * b}}$ 时 $${peak}$，$y = ${a + d}$，正是波峰。`,
          ),
          [
            t(
              `A cosine graph starts at a peak when $x = 0$, but this wave starts on its center line.`,
              `余弦图像在 $x = 0$ 处位于波峰，而这条波形从中心线开始。`,
            ),
            t(
              `This amplitude is $${a + 1}$, but the peaks are only $${a}$ above the center line.`,
              `这个振幅是 $${a + 1}$，而波峰只比中心线高 $${a}$。`,
            ),
            t(
              `This has $${b + 1}$ cycles in $2\\pi$; the graph has $${b}$.`,
              `这个方程在 $2\\pi$ 内有 $${b + 1}$ 个周期；图像有 $${b}$ 个。`,
            ),
            t(
              `The minus sign makes the wave fall at $x = 0$, but this wave rises there.`,
              `负号使波形在 $x = 0$ 处下降，而这条波形在那里上升。`,
            ),
          ],
        ),
        fig,
      );
    },
  ),
  spec("Finding Triangle Area Using Sine", "用正弦求三角形面积", ["the-area-of-a-general-triangle"], (rng, hard) => {
    const [a, b, n] = [rng.int(1, 8) * 4, rng.int(2, 15), rng.int(1, 9)];
    if (!hard)
      return ask(
        rng,
        `A triangle has sides of length $${a}$ and $${b}$ with a $30^\\circ$ angle between them. What is its area?`,
        `三角形两边长为 $${a}$ 和 $${b}$，夹角为 $30^\\circ$。面积是多少？`,
        (a * b) / 4,
        [(a * b) / 2, a * b, a + b, (a * b) / 4 + 1],
        worked(
          [
            step(
              "Use the formula",
              "用公式",
              `Area $= \\frac{1}{2}ab\\sin C = \\frac{1}{2}(${a})(${b})\\sin 30^\\circ$.`,
              `面积 $= \\frac{1}{2}ab\\sin C = \\frac{1}{2}(${a})(${b})\\sin 30^\\circ$。`,
            ),
            step(
              "Evaluate",
              "求值",
              `$\\sin 30^\\circ = \\frac{1}{2}$, so the area is $\\frac{1}{2}(${a * b})\\left(\\frac{1}{2}\\right) = ${(a * b) / 4}$.`,
              `$\\sin 30^\\circ = \\frac{1}{2}$，所以面积是 $\\frac{1}{2}(${a * b})\\left(\\frac{1}{2}\\right) = ${(a * b) / 4}$。`,
            ),
          ],
          t(
            `With side $${a}$ as the base, the height is $${b}\\sin 30^\\circ = ${b / 2}$, and $\\frac{1}{2}(${a})(${b / 2}) = ${(a * b) / 4}$.`,
            `以边 $${a}$ 为底，高为 $${b}\\sin 30^\\circ = ${b / 2}$，$\\frac{1}{2}(${a})(${b / 2}) = ${(a * b) / 4}$。`,
          ),
          [
            t(`This leaves out $\\sin 30^\\circ = \\frac{1}{2}$.`, `这里漏掉了 $\\sin 30^\\circ = \\frac{1}{2}$。`),
            t(`This leaves out both factors of $\\frac{1}{2}$.`, `这里漏掉了两个 $\\frac{1}{2}$。`),
            t(`This adds the sides; area multiplies lengths.`, `这里把两边相加了；面积是长度相乘。`),
            off1(`$\\frac{${a * b}}{4}$`, ` $\\frac{${a * b}}{4}$ `),
          ],
        ),
        polyFigure(sasPts(a, b, 30), { a: ["30°", null, null], s: [`${a}`, null, `${b}`] }),
      );
    const v = Q.of(a * b * n, 20);
    return ask(
      rng,
      `A triangle has sides of length $${a}$ and $${b}$, and the sine of the angle between them is $\\frac{${n}}{10}$. What is its area?`,
      `三角形两边长为 $${a}$ 和 $${b}$，夹角的正弦是 $\\frac{${n}}{10}$。面积是多少？`,
      v,
      [Q.of(a * b * n, 10), Q.of(a * b, 2), Q.of((a + b) * n, 20), Q.of(a * b * n, 40)],
      worked(
        [
          step(
            "Use the formula",
            "用公式",
            `Area $= \\frac{1}{2}ab\\sin\\theta = \\frac{1}{2}(${a})(${b})\\left(\\frac{${n}}{10}\\right)$.`,
            `面积 $= \\frac{1}{2}ab\\sin\\theta = \\frac{1}{2}(${a})(${b})\\left(\\frac{${n}}{10}\\right)$。`,
          ),
          step("Simplify", "化简", `$\\frac{${a * b * n}}{20} = ${v.toLatex()}$.`, `$\\frac{${a * b * n}}{20} = ${v.toLatex()}$。`),
        ],
        t(
          `With side $${a}$ as the base, the height is $${b} \\cdot \\frac{${n}}{10}$, and half of base times height is $${v.toLatex()}$.`,
          `以边 $${a}$ 为底，高为 $${b} \\cdot \\frac{${n}}{10}$，底乘高的一半是 $${v.toLatex()}$。`,
        ),
        [
          t(`This leaves out the $\\frac{1}{2}$.`, `这里漏掉了 $\\frac{1}{2}$。`),
          t(`This leaves out the sine of the angle.`, `这里漏掉了夹角的正弦。`),
          t(`This adds the sides; area multiplies them.`, `这里把两边相加了；面积是两边相乘。`),
          t(`This takes half twice.`, `这里取了两次一半。`),
        ],
      ),
      polyFigure(sasPts(a, b, 55), { a: ["θ", null, null], s: [`${a}`, null, `${b}`] }),
    );
  }),
  spec("Using the Law of Sines", "运用正弦定理", ["the-law-of-sines"], (rng, hard) => {
    const [a, A, C, u] = [rng.int(5, 30), rng.int(20, 70), rng.int(20, 70), rng.int(1, 8)];
    const C2 = A === C ? C + 5 : C;
    if (!hard)
      return ask(
        rng,
        `In triangle $ABC$, $a$ is the side opposite $\\angle A$ and $c$ is the side opposite $\\angle C$. If $a = ${a}$, $\\angle A = ${A}^\\circ$ and $\\angle C = ${C2}^\\circ$, which expression gives $c$?`,
        `在三角形 $ABC$ 中，$a$ 是 $\\angle A$ 的对边，$c$ 是 $\\angle C$ 的对边。若 $a = ${a}$，$\\angle A = ${A}^\\circ$，$\\angle C = ${C2}^\\circ$，哪个式子给出 $c$？`,
        `\\frac{${a}\\sin ${C2}^\\circ}{\\sin ${A}^\\circ}`,
        [
          `\\frac{${a}\\sin ${A}^\\circ}{\\sin ${C2}^\\circ}`,
          `\\frac{\\sin ${C2}^\\circ}{${a}\\sin ${A}^\\circ}`,
          `${a}\\sin ${C2}^\\circ\\sin ${A}^\\circ`,
          `\\frac{${a}\\cos ${C2}^\\circ}{\\cos ${A}^\\circ}`,
        ],
        worked(
          [
            step(
              "Write the law of sines",
              "写出正弦定理",
              `$\\frac{c}{\\sin C} = \\frac{a}{\\sin A}$.`,
              `$\\frac{c}{\\sin C} = \\frac{a}{\\sin A}$。`,
            ),
            step(
              "Substitute",
              "代入",
              `$\\frac{c}{\\sin ${C2}^\\circ} = \\frac{${a}}{\\sin ${A}^\\circ}$.`,
              `$\\frac{c}{\\sin ${C2}^\\circ} = \\frac{${a}}{\\sin ${A}^\\circ}$。`,
            ),
            step(
              "Solve for c",
              "解出 c",
              `Multiply both sides by $\\sin ${C2}^\\circ$: $c = \\frac{${a}\\sin ${C2}^\\circ}{\\sin ${A}^\\circ}$.`,
              `两边乘 $\\sin ${C2}^\\circ$：$c = \\frac{${a}\\sin ${C2}^\\circ}{\\sin ${A}^\\circ}$。`,
            ),
          ],
          t(
            `The larger angle faces the longer side: since $${C2}^\\circ ${C2 > A ? ">" : "<"} ${A}^\\circ$, the factor $\\frac{\\sin ${C2}^\\circ}{\\sin ${A}^\\circ}$ is ${C2 > A ? "greater" : "less"} than $1$ and $c$ is ${C2 > A ? "longer" : "shorter"} than $a$.`,
            `大角对长边：因为 $${C2}^\\circ ${C2 > A ? ">" : "<"} ${A}^\\circ$，因子 $\\frac{\\sin ${C2}^\\circ}{\\sin ${A}^\\circ}$ ${C2 > A ? "大于" : "小于"} $1$，$c$ 比 $a$ ${C2 > A ? "长" : "短"}。`,
          ),
          [
            t(`This puts the sines the wrong way up; $c$ goes with $\\sin C$.`, `这里正弦的位置颠倒了；$c$ 与 $\\sin C$ 对应。`),
            t(`This is the reciprocal of $c$.`, `这是 $c$ 的倒数。`),
            t(
              `This multiplies by $\\sin ${A}^\\circ$; the law of sines divides by it.`,
              `这里乘了 $\\sin ${A}^\\circ$；正弦定理是除以它。`,
            ),
            t(`The law of sines uses sines, not cosines.`, `正弦定理用的是正弦，不是余弦。`),
          ],
        ),
      );
    const [sa, sb] = [a * u, a * (u + 1)];
    return ask(
      rng,
      `In triangle $ABC$, $\\sin A = \\frac{${u}}{10}$, $\\sin B = \\frac{${u + 1}}{10}$ and side $a$, opposite $\\angle A$, is $${sa}$. What is side $b$, opposite $\\angle B$?`,
      `在三角形 $ABC$ 中，$\\sin A = \\frac{${u}}{10}$，$\\sin B = \\frac{${u + 1}}{10}$，$\\angle A$ 的对边 $a = ${sa}$。$\\angle B$ 的对边 $b$ 是多少？`,
      sb,
      [sa + 1, Q.of(a * u * u, u + 1), sa, a * (u + 2)],
      worked(
        [
          step(
            "Write the law of sines",
            "写出正弦定理",
            `$\\frac{b}{\\sin B} = \\frac{a}{\\sin A}$, so $b = a \\cdot \\frac{\\sin B}{\\sin A}$.`,
            `$\\frac{b}{\\sin B} = \\frac{a}{\\sin A}$，所以 $b = a \\cdot \\frac{\\sin B}{\\sin A}$。`,
          ),
          step(
            "Divide the sines",
            "两个正弦相除",
            `$\\frac{\\sin B}{\\sin A} = \\frac{${u + 1}}{10} \\div \\frac{${u}}{10} = ${Q.of(u + 1, u).toLatex()}$.`,
            `$\\frac{\\sin B}{\\sin A} = \\frac{${u + 1}}{10} \\div \\frac{${u}}{10} = ${Q.of(u + 1, u).toLatex()}$。`,
          ),
          step(
            "Multiply",
            "相乘",
            u === 1 ? `$b = ${sa} \\cdot 2 = ${sb}$.` : `$b = ${sa} \\cdot \\frac{${u + 1}}{${u}} = ${sb}$.`,
            u === 1 ? `$b = ${sa} \\cdot 2 = ${sb}$。` : `$b = ${sa} \\cdot \\frac{${u + 1}}{${u}} = ${sb}$。`,
          ),
        ],
        t(
          `$\\frac{${sa}}{${u}/10} = ${a * 10}$ and $\\frac{${sb}}{${u + 1}/10} = ${a * 10}$, the same ratio.`,
          `$\\frac{${sa}}{${u}/10} = ${a * 10}$，$\\frac{${sb}}{${u + 1}/10} = ${a * 10}$，比值相同。`,
        ),
        [
          t(
            `This adds $1$ to $a$; the sides are in the ratio of the sines, so multiply.`,
            `这里给 $a$ 加了 $1$；边之比等于正弦之比，应相乘。`,
          ),
          t(
            `This multiplies by $\\frac{\\sin A}{\\sin B}$, the ratio turned upside down.`,
            `这里乘的是 $\\frac{\\sin A}{\\sin B}$，比值颠倒了。`,
          ),
          t(`This is side $a$; side $b$ faces the angle with the larger sine.`, `这是边 $a$；边 $b$ 所对角的正弦更大。`),
          t(
            `This multiplies by $${Q.of(u + 2, u).toLatex()}$ instead of $${Q.of(u + 1, u).toLatex()}$; $\\sin B$ has numerator $${u + 1}$.`,
            `这里乘的是 $${Q.of(u + 2, u).toLatex()}$，而不是 $${Q.of(u + 1, u).toLatex()}$；$\\sin B$ 的分子是 $${u + 1}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Using the Law of Cosines", "运用余弦定理", ["the-law-of-cosines"], (rng, hard) => {
    const [a, b, C] = [rng.int(3, 15), rng.int(3, 15), rng.pick([40, 50, 70, 80, 100, 110])];
    const law = step(
      "Write the law of cosines",
      "写出余弦定理",
      `$c^2 = a^2 + b^2 - 2ab\\cos C$, where $C$ is the angle between sides $a$ and $b$.`,
      `$c^2 = a^2 + b^2 - 2ab\\cos C$，其中 $C$ 是边 $a$ 与 $b$ 的夹角。`,
    );
    if (!hard)
      return ask(
        rng,
        `In a triangle, two sides have lengths $${a}$ and $${b}$, and the angle between them is $${C}^\\circ$. Which expression gives the square of the third side?`,
        `三角形两边长为 $${a}$ 和 $${b}$，夹角为 $${C}^\\circ$。哪个式子给出第三边的平方？`,
        `${a * a} + ${b * b} - ${2 * a * b}\\cos ${C}^\\circ`,
        [
          `${a * a} + ${b * b} + ${2 * a * b}\\cos ${C}^\\circ`,
          `${a * a} + ${b * b} - ${a * b}\\cos ${C}^\\circ`,
          `${a * a} + ${b * b} - ${2 * a * b}\\sin ${C}^\\circ`,
          `${a * a} + ${b * b}`,
        ],
        worked(
          [
            law,
            step(
              "Substitute",
              "代入",
              `$${a}^2 + ${b}^2 - 2(${a})(${b})\\cos ${C}^\\circ = ${a * a} + ${b * b} - ${2 * a * b}\\cos ${C}^\\circ$.`,
              `$${a}^2 + ${b}^2 - 2(${a})(${b})\\cos ${C}^\\circ = ${a * a} + ${b * b} - ${2 * a * b}\\cos ${C}^\\circ$。`,
            ),
          ],
          t(
            `At $90^\\circ$, $\\cos 90^\\circ = 0$ and the formula becomes the Pythagorean theorem, $${a * a} + ${b * b}$.`,
            `当角为 $90^\\circ$ 时 $\\cos 90^\\circ = 0$，公式变为勾股定理 $${a * a} + ${b * b}$。`,
          ),
          [
            t(`The law of cosines subtracts $2ab\\cos C$.`, `余弦定理是减去 $2ab\\cos C$。`),
            t(`This leaves out the factor $2$ in $2ab\\cos C$.`, `这里漏掉了 $2ab\\cos C$ 中的因数 $2$。`),
            t(`The law of cosines uses $\\cos C$, not $\\sin C$.`, `余弦定理用的是 $\\cos C$，不是 $\\sin C$。`),
            t(`This holds only for a right angle; here the angle is $${C}^\\circ$.`, `这只对直角成立；这里的角是 $${C}^\\circ$。`),
          ],
        ),
      );
    const v = a * a + b * b - a * b;
    return ask(
      rng,
      `In a triangle, two sides have lengths $${a}$ and $${b}$, and the cosine of the angle between them is $\\frac{1}{2}$. What is the square of the third side?`,
      `三角形两边长为 $${a}$ 和 $${b}$，夹角的余弦是 $\\frac{1}{2}$。第三边的平方是多少？`,
      v,
      [a * a + b * b + a * b, a * a + b * b, a * a + b * b - 2 * a * b, v + 1],
      worked(
        [
          law,
          step(
            "Substitute",
            "代入",
            `$c^2 = ${a * a} + ${b * b} - 2(${a})(${b})\\left(\\frac{1}{2}\\right)$.`,
            `$c^2 = ${a * a} + ${b * b} - 2(${a})(${b})\\left(\\frac{1}{2}\\right)$。`,
          ),
          step(
            "Simplify",
            "化简",
            `$2(${a})(${b})\\left(\\frac{1}{2}\\right) = ${a * b}$, so $c^2 = ${a * a + b * b} - ${a * b} = ${v}$.`,
            `$2(${a})(${b})\\left(\\frac{1}{2}\\right) = ${a * b}$，所以 $c^2 = ${a * a + b * b} - ${a * b} = ${v}$。`,
          ),
        ],
        t(
          `The angle is $60^\\circ$, less than $90^\\circ$, so $c^2$ is less than $${a * a} + ${b * b} = ${a * a + b * b}$, as $${v}$ is.`,
          `夹角是 $60^\\circ$，小于 $90^\\circ$，所以 $c^2$ 小于 $${a * a} + ${b * b} = ${a * a + b * b}$，$${v}$ 正是如此。`,
        ),
        [
          t(`The law of cosines subtracts $2ab\\cos C$.`, `余弦定理是减去 $2ab\\cos C$。`),
          t(`This leaves out $2ab\\cos C$; the angle is not a right angle.`, `这里漏掉了 $2ab\\cos C$；这个角不是直角。`),
          t(`This uses $\\cos C = 1$; here $\\cos C = \\frac{1}{2}$.`, `这里用了 $\\cos C = 1$；这里 $\\cos C = \\frac{1}{2}$。`),
          off1(`$${a * a + b * b} - ${a * b}$`, ` $${a * a + b * b} - ${a * b}$ `),
        ],
      ),
    );
  }),
  spec(
    "Solving Trig Equations and Inequalities",
    "解三角方程和不等式",
    ["elementary-trigonometric-equations-containing-sine"],
    (rng, hard) => {
      const [a, b] = [rng.int(2, 9), rng.int(1, 15)];
      const v = rng.pick(["x", "\\theta", "t"]);
      const isolate = step(
        "Isolate the sine",
        "把正弦单独留下",
        `Subtract $${b}$: $${2 * a}\\sin ${v} = ${a}$. Divide by $${2 * a}$: $\\sin ${v} = \\frac{1}{2}$.`,
        `减去 $${b}$：$${2 * a}\\sin ${v} = ${a}$。除以 $${2 * a}$：$\\sin ${v} = \\frac{1}{2}$。`,
      );
      if (!hard)
        return ask(
          rng,
          `What is the solution of $${2 * a}\\sin ${v} + ${b} = ${a + b}$ for $0^\\circ < ${v} < 90^\\circ$?`,
          `$${2 * a}\\sin ${v} + ${b} = ${a + b}$ 在 $0^\\circ < ${v} < 90^\\circ$ 内的解是什么？`,
          `${v} = 30^\\circ`,
          [`${v} = 60^\\circ`, `${v} = 45^\\circ`, `${v} = 15^\\circ`, `${v} = 75^\\circ`],
          worked(
            [
              isolate,
              step(
                "Find the angle",
                "求角",
                `Between $0^\\circ$ and $90^\\circ$, $\\sin 30^\\circ = \\frac{1}{2}$, so $${v} = 30^\\circ$.`,
                `在 $0^\\circ$ 与 $90^\\circ$ 之间 $\\sin 30^\\circ = \\frac{1}{2}$，所以 $${v} = 30^\\circ$。`,
              ),
            ],
            t(
              `$${2 * a} \\cdot \\frac{1}{2} + ${b} = ${a} + ${b} = ${a + b}$.`,
              `$${2 * a} \\cdot \\frac{1}{2} + ${b} = ${a} + ${b} = ${a + b}$。`,
            ),
            [
              t(
                `$\\cos 60^\\circ = \\frac{1}{2}$, but $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.`,
                `$\\cos 60^\\circ = \\frac{1}{2}$，但 $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$。`,
              ),
              t(
                `$\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$, not $\\frac{1}{2}$.`,
                `$\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$，不是 $\\frac{1}{2}$。`,
              ),
              t(
                `This halves $30^\\circ$; the equation fixes $\\sin ${v}$, not $2${v}$.`,
                `这里把 $30^\\circ$ 又减半了；方程确定的是 $\\sin ${v}$，不是 $2${v}$。`,
              ),
              t(`$\\sin 75^\\circ$ is close to $1$, not $\\frac{1}{2}$.`, `$\\sin 75^\\circ$ 接近 $1$，不是 $\\frac{1}{2}$。`),
            ],
          ),
        );
      return ask(
        rng,
        `How many solutions does $${2 * a}\\sin ${v} + ${b} = ${a + b}$ have for $0^\\circ \\le ${v} < 360^\\circ$?`,
        `$${2 * a}\\sin ${v} + ${b} = ${a + b}$ 在 $0^\\circ \\le ${v} < 360^\\circ$ 内有多少个解？`,
        2,
        [0, 1, 4],
        worked(
          [
            isolate,
            step(
              "Find the reference angle",
              "求参考角",
              `$\\sin 30^\\circ = \\frac{1}{2}$, so the reference angle is $30^\\circ$.`,
              `$\\sin 30^\\circ = \\frac{1}{2}$，所以参考角是 $30^\\circ$。`,
            ),
            step(
              "Use the quadrants",
              "用象限",
              `Sine is positive in the first and second quadrants: $${v} = 30^\\circ$ and $${v} = 180^\\circ - 30^\\circ = 150^\\circ$.`,
              `正弦在第一、二象限为正：$${v} = 30^\\circ$ 和 $${v} = 180^\\circ - 30^\\circ = 150^\\circ$。`,
            ),
          ],
          t(
            `$\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}$, while in the third and fourth quadrants sine is negative.`,
            `$\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}$，而在第三、四象限正弦为负。`,
          ),
          [
            t(`$\\frac{1}{2}$ lies between $-1$ and $1$, so solutions exist.`, `$\\frac{1}{2}$ 在 $-1$ 与 $1$ 之间，所以有解。`),
            t(`This misses $150^\\circ$, where sine is also $\\frac{1}{2}$.`, `这里漏掉了 $150^\\circ$，那里正弦也是 $\\frac{1}{2}$。`),
            t(
              `Sine is negative in the third and fourth quadrants, so there are no solutions there.`,
              `正弦在第三、四象限为负，所以那里没有解。`,
            ),
          ],
        ),
      );
    },
  ),
];

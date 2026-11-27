import type { Rng } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";

import type { ExamSpec } from "../exam.ts";
import { lowest, ordinal, sg, spec, step, words, worked } from "../exam.ts";
import { ask, askExact, askText, opt } from "./act-exam-kit.ts";

// ACT Math Prep, Number and Quantity: exponents and radicals, number theory, complex numbers, matrices and vectors.

const mat = (a: number, b: number, c: number, d: number) => `\\begin{bmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{bmatrix}`;
const four = (rng: Rng, lo: number, hi: number) => [rng.int(lo, hi), rng.int(lo, hi), rng.int(lo, hi), rng.int(lo, hi)] as const;
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const im = (b: number) => (b === 1 ? "i" : b === -1 ? "-i" : `${b}i`);
const cplx = (a: number, b: number) =>
  b === 0 ? `${a}` : a === 0 ? im(b) : `${a} ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}i`;
const pw = (base: number, e: number) => (e === 1 ? `${base}` : `${base}^{${e}}`);
const composites = [21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 99];

/** pn writes a number to substitute, in parentheses when it is negative. */
const pn = (n: number): string => (n < 0 ? `(${n})` : `${n}`);

/** actExamNumbers are the exam-style questions of the ACT Number and Quantity unit. */
export const actExamNumbers: ExamSpec[] = [
  spec("Simplifying Integer Powers", "化简整数次幂", ["powers-of-integers"], (rng, hard) => {
    const [a, b, c] = [rng.int(2, 9), rng.int(2, 12), rng.int(2, 9)];
    const v = rng.pick(["x", "y", "a", "n"]);
    if (!hard) {
      const d = Math.abs(b - c) + 1;
      return ask(
        rng,
        `Which expression is equivalent to $${v}^{${b}} \\cdot ${v}^{${c}}$?`,
        `哪个式子等于 $${v}^{${b}} \\cdot ${v}^{${c}}$？`,
        `${v}^{${b + c}}`,
        [`${v}^{${b * c}}`, `${2}${v}^{${b + c}}`, d === 1 ? v : `${v}^{${d}}`, `${2}${v}^{${b * c}}`, `${v}^{${b + c + 1}}`],
        worked(
          [
            step(
              "Use the product rule",
              "利用同底数幂的乘法",
              `Multiplying powers of the same base adds the exponents: $${v}^m \\cdot ${v}^n = ${v}^{m + n}$.`,
              `同底数幂相乘，指数相加：$${v}^m \\cdot ${v}^n = ${v}^{m + n}$。`,
            ),
            step(
              "Add the exponents",
              "指数相加",
              `$${b} + ${c} = ${b + c}$, so the product is $${v}^{${b + c}}$.`,
              `$${b} + ${c} = ${b + c}$，所以积是 $${v}^{${b + c}}$。`,
            ),
          ],
          t(
            `$${v}^{${b}}$ is $${b}$ factors of $${v}$ and $${v}^{${c}}$ is $${c}$ more, so the product has $${b + c}$ factors of $${v}$.`,
            `$${v}^{${b}}$ 是 $${b}$ 个 $${v}$ 相乘，$${v}^{${c}}$ 再多 $${c}$ 个，所以积共有 $${b + c}$ 个 $${v}$ 相乘。`,
          ),
          [
            t(`This multiplies the exponents; that rule is for a power of a power.`, `这里把指数相乘了；那是幂的乘方的法则。`),
            t(
              `There is no coefficient $2$: the bases multiply into one power of $${v}$, they are not added.`,
              `没有系数 $2$：两个幂相乘合成一个 $${v}$ 的幂，并不是相加。`,
            ),
            t(`This subtracts the exponents and adds one; the exponents add.`, `这里把指数相减再加一；应当把指数相加。`),
            t(`This multiplies the exponents and also adds a coefficient of $2$.`, `这里把指数相乘了，还多了系数 $2$。`),
            t(`The exponent is one too large; $${b} + ${c} = ${b + c}$.`, `指数多了 $1$；$${b} + ${c} = ${b + c}$。`),
          ],
        ),
      );
    }
    const e = c > 4 ? 2 : c;
    return ask(
      rng,
      `Which expression is equivalent to $(${a}${v}^{${b}})^{${c > 4 ? 2 : c}}$?`,
      `哪个式子等于 $(${a}${v}^{${b}})^{${c > 4 ? 2 : c}}$？`,
      `${a ** (c > 4 ? 2 : c)}${v}^{${b * (c > 4 ? 2 : c)}}`,
      [
        `${a}${v}^{${b * (c > 4 ? 2 : c)}}`,
        `${a ** (c > 4 ? 2 : c)}${v}^{${b + (c > 4 ? 2 : c)}}`,
        `${a * (c > 4 ? 2 : c)}${v}^{${b * (c > 4 ? 2 : c)}}`,
        `${a * (c > 4 ? 2 : c)}${v}^{${b + (c > 4 ? 2 : c)}}`,
        `${a ** (c > 4 ? 2 : c) + 1}${v}^{${b * (c > 4 ? 2 : c)}}`,
        `${a ** (c > 4 ? 2 : c) + 2}${v}^{${b * (c > 4 ? 2 : c)}}`,
      ],
      worked(
        [
          step(
            "Raise each factor",
            "每个因数都取乘方",
            `A power of a product is the product of the powers: $(${a}${v}^{${b}})^{${e}} = ${a}^{${e}} \\cdot (${v}^{${b}})^{${e}}$.`,
            `积的乘方等于乘方的积：$(${a}${v}^{${b}})^{${e}} = ${a}^{${e}} \\cdot (${v}^{${b}})^{${e}}$。`,
          ),
          step("Raise the coefficient", "系数取乘方", `$${a}^{${e}} = ${a ** e}$.`, `$${a}^{${e}} = ${a ** e}$。`),
          step(
            "Multiply the exponents",
            "指数相乘",
            `A power of a power multiplies the exponents: $(${v}^{${b}})^{${e}} = ${v}^{${b * e}}$.`,
            `幂的乘方，指数相乘：$(${v}^{${b}})^{${e}} = ${v}^{${b * e}}$。`,
          ),
        ],
        t(
          `Writing out the ${e === 2 ? "square" : "power"} as $${e}$ copies of $${a}${v}^{${b}}$ gives $${e}$ factors of $${a}$, which make $${a ** e}$, and $${e} \\cdot ${b} = ${b * e}$ factors of $${v}$.`,
          `把它写成 $${e}$ 个 $${a}${v}^{${b}}$ 相乘，得到 $${e}$ 个 $${a}$，即 $${a ** e}$，以及 $${e} \\cdot ${b} = ${b * e}$ 个 $${v}$。`,
        ),
        [
          t(
            `This leaves the coefficient $${a}$ unraised; it is a factor inside the parentheses too.`,
            `这里没有给系数 $${a}$ 取乘方；它也是括号内的因数。`,
          ),
          t(`This adds the exponents; a power of a power multiplies them.`, `这里把指数相加了；幂的乘方应把指数相乘。`),
          t(
            `This multiplies the coefficient by $${e}$ instead of raising it to the power $${e}$.`,
            `这里把系数乘以 $${e}$，而不是取 $${e}$ 次方。`,
          ),
          t(
            `This multiplies the coefficient by $${e}$ and adds the exponents; both should be powers.`,
            `这里把系数乘以 $${e}$，又把指数相加；两者都应取乘方。`,
          ),
          t(`The coefficient is one too large; $${a}^{${e}} = ${a ** e}$.`, `系数多了 $1$；$${a}^{${e}} = ${a ** e}$。`),
          t(`The coefficient is two too large; $${a}^{${e}} = ${a ** e}$.`, `系数多了 $2$；$${a}^{${e}} = ${a ** e}$。`),
        ],
      ),
    );
  }),
  spec("Simplifying Negative Exponents", "化简负指数", ["negative-exponents"], (rng, hard) => {
    const [a, n, b, c] = [rng.int(2, 9), rng.int(1, 3), rng.int(1, 9), rng.int(1, 9)];
    if (!hard) {
      const ans = Q.of(b + 1, a ** n).toLatex();
      return ask(
        rng,
        `What is the value of $${a}^{-${n}} \\cdot ${b + 1}$?`,
        `$${a}^{-${n}} \\cdot ${b + 1}$ 的值是多少？`,
        Q.of(b + 1, a ** n),
        [-(a ** n) * (b + 1), Q.of(a ** n, b + 1), Q.of(-(b + 1), a ** n), a ** n * (b + 1)],
        worked(
          [
            step(
              "Rewrite the negative exponent",
              "改写负指数",
              `A negative exponent means a reciprocal: $${a}^{-${n}} = ${n === 1 ? "" : `\\frac{1}{${a}^{${n}}} = `}\\frac{1}{${a ** n}}$.`,
              `负指数表示倒数：$${a}^{-${n}} = ${n === 1 ? "" : `\\frac{1}{${a}^{${n}}} = `}\\frac{1}{${a ** n}}$。`,
            ),
            step(
              "Multiply",
              "相乘",
              `$\\frac{1}{${a ** n}} \\cdot ${b + 1} = \\frac{${b + 1}}{${a ** n}}${ans === `\\frac{${b + 1}}{${a ** n}}` ? "" : ` = ${ans}`}$.`,
              `$\\frac{1}{${a ** n}} \\cdot ${b + 1} = \\frac{${b + 1}}{${a ** n}}${ans === `\\frac{${b + 1}}{${a ** n}}` ? "" : ` = ${ans}`}$。`,
            ),
          ],
          t(
            `Multiplying back by $${a ** n}$ gives $${ans} \\cdot ${a ** n} = ${b + 1}$, as $${a}^{-${n}} \\cdot ${a ** n} = 1$ requires.`,
            `再乘以 $${a ** n}$ 得 $${ans} \\cdot ${a ** n} = ${b + 1}$，符合 $${a}^{-${n}} \\cdot ${a ** n} = 1$。`,
          ),
          [
            t(`A negative exponent does not make the value negative; it means a reciprocal.`, `负指数不会使值变成负数；它表示倒数。`),
            t(
              `This puts $${a ** n}$ over $${b + 1}$; the power goes in the denominator and $${b + 1}$ in the numerator.`,
              `这里把 $${a ** n}$ 放在 $${b + 1}$ 上面；幂应在分母，$${b + 1}$ 在分子。`,
            ),
            t(`The sign is wrong; a negative exponent gives a positive reciprocal.`, `符号错了；负指数得到的是正的倒数。`),
            t(`This ignores the minus sign in the exponent and multiplies by $${a ** n}$.`, `这里忽略了指数的负号，乘了 $${a ** n}$。`),
          ],
        ),
      );
    }
    const X = (k: number) => (k === 1 ? "x" : `x^{${k}}`);
    return ask(
      rng,
      `For $x \\ne 0$, which expression is equivalent to $\\frac{${X(b)}}{x^{${b + c}}}$?`,
      `当 $x \\ne 0$ 时，哪个式子等于 $\\frac{${X(b)}}{x^{${b + c}}}$？`,
      c === 1 ? "\\frac{1}{x}" : `\\frac{1}{x^{${c}}}`,
      [X(c), `-${X(c)}`, `x^{${2 * b + c}}`, `\\frac{1}{x^{${2 * b + c}}}`],
      worked(
        [
          step(
            "Subtract the exponents",
            "指数相减",
            `Dividing powers of the same base subtracts the exponents: $${b} - ${b + c} = -${c}$, giving $x^{-${c}}$.`,
            `同底数幂相除，指数相减：$${b} - ${b + c} = -${c}$，得 $x^{-${c}}$。`,
          ),
          step("Write it as a reciprocal", "写成倒数", `$x^{-${c}} = \\frac{1}{${X(c)}}$.`, `$x^{-${c}} = \\frac{1}{${X(c)}}$。`),
        ],
        t(
          `The denominator has $${c}$ more factors of $x$ than the numerator; after the $${b}$ shared factors cancel, $${c}$ remain below the bar.`,
          `分母比分子多 $${c}$ 个 $x$；约去公共的 $${b}$ 个后，分数线下还剩 $${c}$ 个。`,
        ),
        [
          t(
            `This drops the minus sign of $x^{-${c}}$; the larger power is in the denominator.`,
            `这里漏掉了 $x^{-${c}}$ 的负号；较大的幂在分母。`,
          ),
          t(`A negative exponent means a reciprocal, not a negative value.`, `负指数表示倒数，而不是负值。`),
          t(`This adds the exponents; division subtracts them.`, `这里把指数相加了；相除应把指数相减。`),
          t(`This adds the exponents in the denominator; division subtracts them.`, `这里在分母中把指数相加了；相除应把指数相减。`),
        ],
      ),
    );
  }),
  spec("Applying Scientific Notation", "应用科学记数法", ["scientific-notation"], (rng, hard) => {
    const [a, b, m, n] = [rng.int(2, 4), rng.int(1, 2), rng.int(3, 12), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `What is $(${a} \\times 10^{${m}})(${b} \\times 10^{${n}})$ in scientific notation?`,
        `$(${a} \\times 10^{${m}})(${b} \\times 10^{${n}})$ 用科学记数法表示是什么？`,
        `${a * b} \\times 10^{${m + n}}`,
        [
          `${a * b} \\times 10^{${m * n}}`,
          `${a + b} \\times 10^{${m + n}}`,
          `${a + b} \\times 10^{${m * n}}`,
          `${a * b} \\times 10^{${m + n + 1}}`,
          `${a * b + 1} \\times 10^{${m + n}}`,
          `${a * b + 2} \\times 10^{${m + n + 1}}`,
        ],
        worked(
          [
            step(
              "Group the parts",
              "分组",
              `$(${a} \\cdot ${b}) \\times (10^{${m}} \\cdot 10^{${n}})$.`,
              `$(${a} \\cdot ${b}) \\times (10^{${m}} \\cdot 10^{${n}})$。`,
            ),
            step(
              "Multiply each part",
              "分别相乘",
              `$${a} \\cdot ${b} = ${a * b}$, and the powers of ten add their exponents: $10^{${m} + ${n}} = 10^{${m + n}}$.`,
              `$${a} \\cdot ${b} = ${a * b}$，十的幂指数相加：$10^{${m} + ${n}} = 10^{${m + n}}$。`,
            ),
          ],
          t(
            `$${a * b}$ is between $1$ and $10$, so $${a * b} \\times 10^{${m + n}}$ is already in scientific notation.`,
            `$${a * b}$ 在 $1$ 与 $10$ 之间，所以 $${a * b} \\times 10^{${m + n}}$ 已经是科学记数法。`,
          ),
          [
            t(`This multiplies the exponents; multiplying powers of ten adds them.`, `这里把指数相乘了；十的幂相乘时指数相加。`),
            t(`This adds the leading numbers; they multiply.`, `这里把前面的数相加了；应当相乘。`),
            t(
              `This adds the leading numbers and multiplies the exponents; it should be the other way around.`,
              `这里把前面的数相加、指数相乘了；应当反过来。`,
            ),
            t(`The exponent is one too large; $${m} + ${n} = ${m + n}$.`, `指数多了 $1$；$${m} + ${n} = ${m + n}$。`),
            t(`The leading number is one too large; $${a} \\cdot ${b} = ${a * b}$.`, `前面的数多了 $1$；$${a} \\cdot ${b} = ${a * b}$。`),
            t(`Both the leading number and the exponent are too large.`, `前面的数和指数都偏大了。`),
          ],
        ),
      );
    const d = rng.int(2, 4);
    const k = m + 1 - n;
    return ask(
      rng,
      `A space probe is about $${3 * d} \\times 10^{${m + 1}}$ meters from a planet and $${d} \\times 10^{${n}}$ meters from a moon. The first distance is how many times the second?`,
      `一个空间探测器距离一颗行星约 $${3 * d} \\times 10^{${m + 1}}$ 米，距离一颗卫星 $${d} \\times 10^{${n}}$ 米。前一距离是后一距离的多少倍？`,
      `3 \\times 10^{${m + 1 - n}}`,
      [`${2 * d} \\times 10^{${m + 1 - n}}`, `3 \\times 10^{${m + 1 + n}}`, `${4 * d * d} \\times 10^{${m + 1 + n}}`],
      worked(
        [
          step(
            "Write the division",
            "列出除法",
            `"How many times" means divide: $\\frac{${3 * d} \\times 10^{${m + 1}}}{${d} \\times 10^{${n}}}$.`,
            `“是多少倍”就是相除：$\\frac{${3 * d} \\times 10^{${m + 1}}}{${d} \\times 10^{${n}}}$。`,
          ),
          step(
            "Divide each part",
            "分别相除",
            `$${3 * d} \\div ${d} = 3$, and the powers of ten subtract their exponents: $10^{${m + 1} - ${n}} = 10^{${k}}$.`,
            `$${3 * d} \\div ${d} = 3$，十的幂指数相减：$10^{${m + 1} - ${n}} = 10^{${k}}$。`,
          ),
        ],
        t(
          `$(3 \\times 10^{${k}})(${d} \\times 10^{${n}}) = ${3 * d} \\times 10^{${k + n}}$, the first distance.`,
          `$(3 \\times 10^{${k}})(${d} \\times 10^{${n}}) = ${3 * d} \\times 10^{${k + n}}$，正是前一距离。`,
        ),
        [
          t(
            `This subtracts the leading numbers; divide them: $${3 * d} \\div ${d} = 3$.`,
            `这里把前面的数相减了；应当相除：$${3 * d} \\div ${d} = 3$。`,
          ),
          t(`This adds the exponents; dividing powers of ten subtracts them.`, `这里把指数相加了；十的幂相除时指数相减。`),
          t(
            `This adds the exponents as in a product, and the leading number does not come from dividing $${3 * d}$ by $${d}$.`,
            `这里像乘法一样把指数相加了，前面的数也不是 $${3 * d}$ 除以 $${d}$ 的结果。`,
          ),
        ],
      ),
    );
  }),
  spec("Simplifying Rational Exponents", "化简有理指数", ["writing-radicals-using-fractional-exponents"], (rng, hard) => {
    const [b, q] = [rng.int(2, 9), rng.pick([2, 3, 4, 5])];
    const p = lowest(rng.int(2, 19), q);
    const root = (i: number, body: string) => (i === 2 ? `\\sqrt{${body}}` : `\\sqrt[${i}]{${body}}`);
    if (!hard)
      return ask(
        rng,
        `Which expression is equivalent to $x^{\\frac{${p}}{${q}}}$ for $x > 0$?`,
        `当 $x > 0$ 时，哪个式子等于 $x^{\\frac{${p}}{${q}}}$？`,
        `\\sqrt[${q}]{x^{${p}}}`,
        [`\\sqrt[${p}]{x^{${q}}}`, `\\frac{x^{${p}}}{${q}}`, `${p}\\sqrt[${q}]{x}`, `\\frac{${p}}{${q}}x`],
        worked(
          [
            step(
              "Read the fraction",
              "读出分数",
              `In $x^{\\frac{m}{n}}$ the denominator $n$ is the index of the root and the numerator $m$ is the power.`,
              `在 $x^{\\frac{m}{n}}$ 中，分母 $n$ 是根指数，分子 $m$ 是乘方的次数。`,
            ),
            step(
              "Write the root",
              "写成根式",
              `With index $${q}$ and power $${p}$: $x^{\\frac{${p}}{${q}}} = ${root(q, `x^{${p}}`)}$.`,
              `根指数 $${q}$、次数 $${p}$：$x^{\\frac{${p}}{${q}}} = ${root(q, `x^{${p}}`)}$。`,
            ),
          ],
          t(
            `Raising $${root(q, `x^{${p}}`)}$ to the power $${q}$ gives $x^{${p}}$, and $(x^{\\frac{${p}}{${q}}})^{${q}} = x^{${p}}$ as well.`,
            `把 $${root(q, `x^{${p}}`)}$ 取 $${q}$ 次方得 $x^{${p}}$，而 $(x^{\\frac{${p}}{${q}}})^{${q}} = x^{${p}}$，二者一致。`,
          ),
          [
            t(
              `This swaps the index and the power; the denominator $${q}$ is the index.`,
              `这里把根指数和次数交换了；分母 $${q}$ 才是根指数。`,
            ),
            t(
              `This divides by $${q}$; a fractional exponent means a root, not division.`,
              `这里除以了 $${q}$；分数指数表示开方，不是除法。`,
            ),
            t(
              `This multiplies by $${p}$; the numerator $${p}$ is a power of $x$, not a coefficient.`,
              `这里乘了 $${p}$；分子 $${p}$ 是 $x$ 的次数，不是系数。`,
            ),
            t(`This multiplies $x$ by the exponent; an exponent is not a coefficient.`, `这里用指数乘了 $x$；指数不是系数。`),
          ],
        ),
      );
    const e = rng.pick([2, 3]);
    // The exponent stays a true fraction, and the power stays small enough to work by hand.
    const top = e === 2 ? rng.pick([3, 5]) : rng.pick([2, 4]);
    const B = b ** e;
    return ask(
      rng,
      `What is the value of $${b ** e}^{\\frac{${top}}{${e}}}$?`,
      `$${b ** e}^{\\frac{${top}}{${e}}}$ 的值是多少？`,
      b ** top,
      [b ** e * top, (b ** e) ** 2, Q.of(b ** e * top, e), b * top],
      worked(
        [
          step(
            "Take the root first",
            "先开方",
            `The denominator $${e}$ means the ${e === 2 ? "square" : "cube"} root: $${root(e, `${B}`)} = ${b}$, since $${b}^{${e}} = ${B}$.`,
            `分母 $${e}$ 表示开${e === 2 ? "平" : "立"}方：$${root(e, `${B}`)} = ${b}$，因为 $${b}^{${e}} = ${B}$。`,
          ),
          step(
            "Raise to the power",
            "再乘方",
            `The numerator $${top}$ is the power: $${b}^{${top}} = ${b ** top}$.`,
            `分子 $${top}$ 是次数：$${b}^{${top}} = ${b ** top}$。`,
          ),
        ],
        t(
          `$${B}^{\\frac{${top}}{${e}}} = (${b}^{${e}})^{\\frac{${top}}{${e}}} = ${b}^{${e} \\cdot \\frac{${top}}{${e}}} = ${b}^{${top}} = ${b ** top}$.`,
          `$${B}^{\\frac{${top}}{${e}}} = (${b}^{${e}})^{\\frac{${top}}{${e}}} = ${b}^{${e} \\cdot \\frac{${top}}{${e}}} = ${b}^{${top}} = ${b ** top}$。`,
        ),
        [
          t(`This multiplies the base by the numerator; an exponent is not a factor.`, `这里用分子乘了底数；指数不是因数。`),
          t(
            `This squares the base; the exponent is $\\frac{${top}}{${e}}$, not $2$.`,
            `这里把底数平方了；指数是 $\\frac{${top}}{${e}}$，不是 $2$。`,
          ),
          t(
            `This multiplies the base by the exponent $\\frac{${top}}{${e}}$; a power is repeated multiplication of the base.`,
            `这里用底数乘了指数 $\\frac{${top}}{${e}}$；乘方是底数的连乘。`,
          ),
          t(
            `This multiplies the root $${b}$ by $${top}$ instead of raising it to the power $${top}$.`,
            `这里把根 $${b}$ 乘以 $${top}$，而不是取 $${top}$ 次方。`,
          ),
        ],
      ),
    );
  }),
  spec("Evaluating Powers", "幂的求值", ["powers-of-integers", "exponents-with-rational-bases"], (rng, hard) => {
    const [a, n, b, c] = [rng.int(2, 9), rng.int(2, 4), rng.int(2, 9), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `What is the value of $${a}^{${n}} + ${b}^2$?`,
        `$${a}^{${n}} + ${b}^2$ 的值是多少？`,
        a ** n + b * b,
        [a * n + 2 * b, (a + b) ** 2, a ** n + 2 * b, a * n + b * b],
        worked(
          [
            step(
              "Evaluate each power",
              "计算每个幂",
              `$${a}^{${n}} = ${a ** n}$ and $${b}^2 = ${b * b}$.`,
              `$${a}^{${n}} = ${a ** n}$，$${b}^2 = ${b * b}$。`,
            ),
            step("Add", "相加", `$${a ** n} + ${b * b} = ${a ** n + b * b}$.`, `$${a ** n} + ${b * b} = ${a ** n + b * b}$。`),
          ],
          t(
            `$${a}^{${n}}$ is $${n}$ factors of $${a}$, $${Array(n).fill(a).join(" \\cdot ")} = ${a ** n}$, and $${b} \\cdot ${b} = ${b * b}$.`,
            `$${a}^{${n}}$ 是 $${n}$ 个 $${a}$ 相乘，$${Array(n).fill(a).join(" \\cdot ")} = ${a ** n}$，而 $${b} \\cdot ${b} = ${b * b}$。`,
          ),
          [
            t(`This multiplies each base by its exponent; a power multiplies the base by itself.`, `这里用底数乘指数；乘方是底数自乘。`),
            t(`This adds the bases and then squares; each power is worked out first.`, `这里先把底数相加再平方；应先分别算出每个幂。`),
            t(`This doubles $${b}$ instead of squaring it.`, `这里把 $${b}$ 乘以 $2$，而不是平方。`),
            t(
              `This multiplies $${a}$ by $${n}$ instead of raising it to the power $${n}$.`,
              `这里把 $${a}$ 乘以 $${n}$，而不是取 $${n}$ 次方。`,
            ),
          ],
        ),
      );
    const ans = Q.of(b * b, (b + c) * (b + c)).toLatex();
    const raw = `\\frac{${b * b}}{${(b + c) * (b + c)}}`;
    return ask(
      rng,
      `What is the value of $\\left(\\frac{${b}}{${b + c}}\\right)^2$?`,
      `$\\left(\\frac{${b}}{${b + c}}\\right)^2$ 的值是多少？`,
      Q.of(b * b, (b + c) * (b + c)),
      [Q.of(2 * b, 2 * (b + c)), Q.of(b * b, b + c), Q.of(2 * b, b + c), Q.of(b, (b + c) * (b + c))],
      worked(
        [
          step(
            "Square both parts",
            "分子分母分别平方",
            `$\\left(\\frac{${b}}{${b + c}}\\right)^2 = \\frac{${b}^2}{${b + c}^2}$.`,
            `$\\left(\\frac{${b}}{${b + c}}\\right)^2 = \\frac{${b}^2}{${b + c}^2}$。`,
          ),
          step("Evaluate", "计算", `$${raw}${raw === ans ? "" : ` = ${ans}`}$.`, `$${raw}${raw === ans ? "" : ` = ${ans}`}$。`),
        ],
        t(
          `$\\frac{${b}}{${b + c}} \\cdot \\frac{${b}}{${b + c}} = \\frac{${b} \\cdot ${b}}{${b + c} \\cdot ${b + c}} = ${raw}$.`,
          `$\\frac{${b}}{${b + c}} \\cdot \\frac{${b}}{${b + c}} = \\frac{${b} \\cdot ${b}}{${b + c} \\cdot ${b + c}} = ${raw}$。`,
        ),
        [
          t(
            `This doubles the top and the bottom, which leaves the fraction unchanged; squaring multiplies each by itself.`,
            `这里把分子分母都乘以 $2$，分数不变；平方是各自自乘。`,
          ),
          t(`This squares only the numerator; the denominator is squared too.`, `这里只把分子平方了；分母也要平方。`),
          t(`This doubles the numerator and leaves the denominator; square both.`, `这里把分子乘以 $2$、分母不变；两者都要平方。`),
          t(`This squares only the denominator; the numerator is squared too.`, `这里只把分母平方了；分子也要平方。`),
        ],
      ),
    );
  }),
  spec("Reducing Radical Expressions", "化简根式", ["simplifying-square-roots"], (rng, hard) => {
    const [k, r, m] = [rng.int(2, 12), rng.pick([2, 3, 5, 6, 7, 10]), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `Which expression is equivalent to $\\sqrt{${k * k * r}}$?`,
        `哪个式子等于 $\\sqrt{${k * k * r}}$？`,
        `${k}\\sqrt{${r}}`,
        [`${r}\\sqrt{${k}}`, `${k * r}`, `${k * k}\\sqrt{${r}}`, `${k + r}\\sqrt{${r}}`, `${k * r}\\sqrt{${r}}`, `${k}\\sqrt{${r + 1}}`],
        worked(
          [
            step(
              "Find a square factor",
              "找平方因数",
              `$${k * k * r} = ${k * k} \\cdot ${r}$, and $${k * k} = ${k}^2$ is a perfect square.`,
              `$${k * k * r} = ${k * k} \\cdot ${r}$，而 $${k * k} = ${k}^2$ 是完全平方数。`,
            ),
            step(
              "Take its root out",
              "把它开出来",
              `$\\sqrt{${k * k} \\cdot ${r}} = \\sqrt{${k * k}} \\cdot \\sqrt{${r}} = ${k}\\sqrt{${r}}$.`,
              `$\\sqrt{${k * k} \\cdot ${r}} = \\sqrt{${k * k}} \\cdot \\sqrt{${r}} = ${k}\\sqrt{${r}}$。`,
            ),
          ],
          t(
            `$(${k}\\sqrt{${r}})^2 = ${k * k} \\cdot ${r} = ${k * k * r}$.`,
            `$(${k}\\sqrt{${r}})^2 = ${k * k} \\cdot ${r} = ${k * k * r}$。`,
          ),
          [
            t(`This swaps the number outside and the number inside the root.`, `这里把根号外的数和根号内的数交换了。`),
            t(`This drops the root; $\\sqrt{${r}}$ is not a whole number.`, `这里丢掉了根号；$\\sqrt{${r}}$ 不是整数。`),
            t(
              `This takes out $${k * k}$ itself; take out its square root, $${k}$.`,
              `这里提出的是 $${k * k}$ 本身；应提出它的平方根 $${k}$。`,
            ),
            t(
              `This adds $${r}$ to the number outside; only $\\sqrt{${k * k}} = ${k}$ comes out.`,
              `这里在根号外加了 $${r}$；提出来的只有 $\\sqrt{${k * k}} = ${k}$。`,
            ),
            t(
              `This multiplies the outside by $${r}$ as well; $${r}$ stays under the root.`,
              `这里根号外又乘了 $${r}$；$${r}$ 留在根号内。`,
            ),
            t(
              `$(${k}\\sqrt{${r + 1}})^2 = ${k * k * (r + 1)}$, not $${k * k * r}$.`,
              `$(${k}\\sqrt{${r + 1}})^2 = ${k * k * (r + 1)}$，不是 $${k * k * r}$。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `For $x > 0$, which expression is equivalent to $${m}\\sqrt{${k * k * r}x^2}$?`,
      `当 $x > 0$ 时，哪个式子等于 $${m}\\sqrt{${k * k * r}x^2}$？`,
      `${m * k}x\\sqrt{${r}}`,
      [`${m + k}x\\sqrt{${r}}`, `${m * k}\\sqrt{${r}x}`, `${m * k * k}x\\sqrt{${r}}`, `${k}x\\sqrt{${m * r}}`],
      worked(
        [
          step(
            "Split the radicand",
            "拆分被开方数",
            `$${k * k * r}x^2 = ${k * k}x^2 \\cdot ${r}$, and $${k * k}x^2 = (${k}x)^2$.`,
            `$${k * k * r}x^2 = ${k * k}x^2 \\cdot ${r}$，而 $${k * k}x^2 = (${k}x)^2$。`,
          ),
          step(
            "Take out the square",
            "开出平方",
            `Since $x > 0$, $\\sqrt{${k * k * r}x^2} = ${k}x\\sqrt{${r}}$.`,
            `因为 $x > 0$，$\\sqrt{${k * k * r}x^2} = ${k}x\\sqrt{${r}}$。`,
          ),
          step(
            "Multiply by the coefficient",
            "乘以系数",
            `$${m} \\cdot ${k}x\\sqrt{${r}} = ${m * k}x\\sqrt{${r}}$.`,
            `$${m} \\cdot ${k}x\\sqrt{${r}} = ${m * k}x\\sqrt{${r}}$。`,
          ),
        ],
        t(
          `$(${m * k}x\\sqrt{${r}})^2 = ${m * m * k * k * r}x^2$, and $(${m}\\sqrt{${k * k * r}x^2})^2 = ${m * m} \\cdot ${k * k * r}x^2 = ${m * m * k * k * r}x^2$.`,
          `$(${m * k}x\\sqrt{${r}})^2 = ${m * m * k * k * r}x^2$，而 $(${m}\\sqrt{${k * k * r}x^2})^2 = ${m * m} \\cdot ${k * k * r}x^2 = ${m * m * k * k * r}x^2$。`,
        ),
        [
          t(`This adds the $${m}$ in front to $${k}$; the two multiply.`, `这里把前面的 $${m}$ 与 $${k}$ 相加了；应当相乘。`),
          t(`This leaves $x$ under the root; $\\sqrt{x^2} = x$ comes out.`, `这里把 $x$ 留在了根号内；$\\sqrt{x^2} = x$ 应开出来。`),
          t(`This takes out $${k * k}$ instead of its square root $${k}$.`, `这里提出的是 $${k * k}$，而不是它的平方根 $${k}$。`),
          t(
            `This moves the $${m}$ under the root without squaring it; $${m}$ outside equals $\\sqrt{${m * m}}$, not $\\sqrt{${m}}$.`,
            `这里把 $${m}$ 移进根号却没有平方；根号外的 $${m}$ 等于 $\\sqrt{${m * m}}$，不是 $\\sqrt{${m}}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Rewriting Radical Sums and Binomials", "改写根式的和与二项式", ["adding-and-subtracting-radical-expressions"], (rng, hard) => {
    const [a, b, r, c] = [rng.int(2, 7), rng.int(2, 7), rng.pick([2, 3, 5, 6, 7]), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `Which expression is equivalent to $\\sqrt{${a * a * r}} + \\sqrt{${b * b * r}}$?`,
        `哪个式子等于 $\\sqrt{${a * a * r}} + \\sqrt{${b * b * r}}$？`,
        `${a + b}\\sqrt{${r}}`,
        [`\\sqrt{${(a * a + b * b) * r}}`, `${a * b}\\sqrt{${r}}`, `${a + b}\\sqrt{${2 * r}}`, `${a + b + 1}\\sqrt{${r}}`],
        worked(
          [
            step(
              "Simplify each root",
              "分别化简",
              `$\\sqrt{${a * a * r}} = \\sqrt{${a * a} \\cdot ${r}} = ${a}\\sqrt{${r}}$ and $\\sqrt{${b * b * r}} = \\sqrt{${b * b} \\cdot ${r}} = ${b}\\sqrt{${r}}$.`,
              `$\\sqrt{${a * a * r}} = \\sqrt{${a * a} \\cdot ${r}} = ${a}\\sqrt{${r}}$，$\\sqrt{${b * b * r}} = \\sqrt{${b * b} \\cdot ${r}} = ${b}\\sqrt{${r}}$。`,
            ),
            step(
              "Combine like terms",
              "合并同类项",
              `Both are multiples of $\\sqrt{${r}}$: $${a}\\sqrt{${r}} + ${b}\\sqrt{${r}} = ${a + b}\\sqrt{${r}}$.`,
              `两项都是 $\\sqrt{${r}}$ 的倍数：$${a}\\sqrt{${r}} + ${b}\\sqrt{${r}} = ${a + b}\\sqrt{${r}}$。`,
            ),
          ],
          t(
            `$(${a + b}\\sqrt{${r}})^2 = ${(a + b) ** 2 * r}$, and $(\\sqrt{${a * a * r}} + \\sqrt{${b * b * r}})^2 = ${a * a * r} + 2 \\cdot ${a * b * r} + ${b * b * r} = ${(a + b) ** 2 * r}$.`,
            `$(${a + b}\\sqrt{${r}})^2 = ${(a + b) ** 2 * r}$，而 $(\\sqrt{${a * a * r}} + \\sqrt{${b * b * r}})^2 = ${a * a * r} + 2 \\cdot ${a * b * r} + ${b * b * r} = ${(a + b) ** 2 * r}$。`,
          ),
          [
            t(
              `This adds under one root; $\\sqrt{p} + \\sqrt{q}$ is not $\\sqrt{p + q}$.`,
              `这里把两个数放进同一个根号相加；$\\sqrt{p} + \\sqrt{q}$ 不等于 $\\sqrt{p + q}$。`,
            ),
            t(`This multiplies the coefficients; like terms add.`, `这里把系数相乘了；同类项应相加。`),
            t(
              `This adds the radicands as well; $\\sqrt{${r}}$ stays the same when like terms combine.`,
              `这里把被开方数也加起来了；合并同类项时 $\\sqrt{${r}}$ 不变。`,
            ),
            t(`The coefficient is one too large; $${a} + ${b} = ${a + b}$.`, `系数多了 $1$；$${a} + ${b} = ${a + b}$。`),
          ],
        ),
      );
    return ask(
      rng,
      `Which expression is equivalent to $(${c} + \\sqrt{${r}})^2$?`,
      `哪个式子等于 $(${c} + \\sqrt{${r}})^2$？`,
      `${c * c + r} + ${2 * c}\\sqrt{${r}}`,
      [`${c * c + r}`, `${c * c + r} + ${c}\\sqrt{${r}}`, `${c * c} + ${2 * c}\\sqrt{${r}}`, `${c * c + 2 * r} + ${2 * c}\\sqrt{${r}}`],
      worked(
        [
          step(
            "Expand the square",
            "展开平方",
            `$(p + q)^2 = p^2 + 2pq + q^2$, so $(${c} + \\sqrt{${r}})^2 = ${c}^2 + 2 \\cdot ${c}\\sqrt{${r}} + (\\sqrt{${r}})^2$.`,
            `$(p + q)^2 = p^2 + 2pq + q^2$，所以 $(${c} + \\sqrt{${r}})^2 = ${c}^2 + 2 \\cdot ${c}\\sqrt{${r}} + (\\sqrt{${r}})^2$。`,
          ),
          step(
            "Simplify",
            "化简",
            `$${c * c} + ${2 * c}\\sqrt{${r}} + ${r} = ${c * c + r} + ${2 * c}\\sqrt{${r}}$.`,
            `$${c * c} + ${2 * c}\\sqrt{${r}} + ${r} = ${c * c + r} + ${2 * c}\\sqrt{${r}}$。`,
          ),
        ],
        t(
          `Multiplying $(${c} + \\sqrt{${r}})(${c} + \\sqrt{${r}})$ term by term gives $${c * c} + ${c}\\sqrt{${r}} + ${c}\\sqrt{${r}} + ${r}$, the same.`,
          `逐项相乘 $(${c} + \\sqrt{${r}})(${c} + \\sqrt{${r}})$ 得 $${c * c} + ${c}\\sqrt{${r}} + ${c}\\sqrt{${r}} + ${r}$，结果相同。`,
        ),
        [
          t(
            `This squares each term and leaves out the middle term $2 \\cdot ${c}\\sqrt{${r}}$.`,
            `这里只把每项平方，漏掉了中间项 $2 \\cdot ${c}\\sqrt{${r}}$。`,
          ),
          t(
            `The middle term is $2 \\cdot ${c}\\sqrt{${r}}$; this has only one copy of it.`,
            `中间项是 $2 \\cdot ${c}\\sqrt{${r}}$；这里只有一份。`,
          ),
          t(`This leaves out $(\\sqrt{${r}})^2 = ${r}$.`, `这里漏掉了 $(\\sqrt{${r}})^2 = ${r}$。`),
          t(`This counts $(\\sqrt{${r}})^2$ as $${2 * r}$; it is $${r}$.`, `这里把 $(\\sqrt{${r}})^2$ 算成了 $${2 * r}$；它等于 $${r}$。`),
        ],
      ),
    );
  }),
  spec("Estimating Roots", "估计根", ["approximating-square-roots-and-cube-roots"], (rng, hard) => {
    const n = rng.int(3, 15);
    const v = n * n + rng.int(1, 2 * n);
    const m = rng.int(2, 9);
    const w = m ** 3 + rng.int(1, 3 * m * m);
    if (!hard)
      return askText(
        rng,
        `The value of $\\sqrt{${v}}$ lies between which two consecutive integers?`,
        `$\\sqrt{${v}}$ 的值在哪两个连续整数之间？`,
        opt(`${n} \\text{ and } ${n + 1}`),
        [opt(`${n - 1} \\text{ and } ${n}`), opt(`${n + 1} \\text{ and } ${n + 2}`), opt(`${n + 2} \\text{ and } ${n + 3}`)],
        worked(
          [
            step(
              "Bracket with squares",
              "用平方数夹住",
              `$${n}^2 = ${n * n}$ and $${n + 1}^2 = ${(n + 1) ** 2}$, and $${n * n} < ${v} < ${(n + 1) ** 2}$.`,
              `$${n}^2 = ${n * n}$，$${n + 1}^2 = ${(n + 1) ** 2}$，且 $${n * n} < ${v} < ${(n + 1) ** 2}$。`,
            ),
            step("Take square roots", "开平方", `So $${n} < \\sqrt{${v}} < ${n + 1}$.`, `所以 $${n} < \\sqrt{${v}} < ${n + 1}$。`),
          ],
          t(
            `$\\sqrt{${v}} \\approx ${Math.sqrt(v).toFixed(2)}$, between $${n}$ and $${n + 1}$.`,
            `$\\sqrt{${v}} \\approx ${Math.sqrt(v).toFixed(2)}$，在 $${n}$ 与 $${n + 1}$ 之间。`,
          ),
          [
            t(
              `$${n}^2 = ${n * n}$ is already less than $${v}$, so the root is more than $${n}$.`,
              `$${n}^2 = ${n * n}$ 已经小于 $${v}$，所以平方根大于 $${n}$。`,
            ),
            t(
              `$${n + 1}^2 = ${(n + 1) ** 2}$ is more than $${v}$, so the root is less than $${n + 1}$.`,
              `$${n + 1}^2 = ${(n + 1) ** 2}$ 大于 $${v}$，所以平方根小于 $${n + 1}$。`,
            ),
            t(`$${n + 2}^2 = ${(n + 2) ** 2}$ is far more than $${v}$.`, `$${n + 2}^2 = ${(n + 2) ** 2}$ 远大于 $${v}$。`),
          ],
        ),
      );
    return askText(
      rng,
      `The value of $\\sqrt[3]{${w}}$ lies between which two consecutive integers?`,
      `$\\sqrt[3]{${w}}$ 的值在哪两个连续整数之间？`,
      opt(`${m} \\text{ and } ${m + 1}`),
      [opt(`${m - 1} \\text{ and } ${m}`), opt(`${m + 1} \\text{ and } ${m + 2}`), opt(`${m + 2} \\text{ and } ${m + 3}`)],
      worked(
        [
          step(
            "Bracket with cubes",
            "用立方数夹住",
            `$${m}^3 = ${m ** 3}$ and $${m + 1}^3 = ${(m + 1) ** 3}$, and $${m ** 3} < ${w} < ${(m + 1) ** 3}$.`,
            `$${m}^3 = ${m ** 3}$，$${m + 1}^3 = ${(m + 1) ** 3}$，且 $${m ** 3} < ${w} < ${(m + 1) ** 3}$。`,
          ),
          step("Take cube roots", "开立方", `So $${m} < \\sqrt[3]{${w}} < ${m + 1}$.`, `所以 $${m} < \\sqrt[3]{${w}} < ${m + 1}$。`),
        ],
        t(
          `$\\sqrt[3]{${w}} \\approx ${Math.cbrt(w).toFixed(2)}$, between $${m}$ and $${m + 1}$.`,
          `$\\sqrt[3]{${w}} \\approx ${Math.cbrt(w).toFixed(2)}$，在 $${m}$ 与 $${m + 1}$ 之间。`,
        ),
        [
          t(
            `$${m}^3 = ${m ** 3}$ is already less than $${w}$, so the root is more than $${m}$.`,
            `$${m}^3 = ${m ** 3}$ 已经小于 $${w}$，所以立方根大于 $${m}$。`,
          ),
          t(
            `$${m + 1}^3 = ${(m + 1) ** 3}$ is more than $${w}$, so the root is less than $${m + 1}$.`,
            `$${m + 1}^3 = ${(m + 1) ** 3}$ 大于 $${w}$，所以立方根小于 $${m + 1}$。`,
          ),
          t(`$${m + 2}^3 = ${(m + 2) ** 3}$ is far more than $${w}$.`, `$${m + 2}^3 = ${(m + 2) ** 3}$ 远大于 $${w}$。`),
        ],
      ),
    );
  }),
  spec("Identifying Characteristics of Powers", "判断幂的特征", ["powers-of-integers"], (rng, hard) => {
    const [a, b, n] = [rng.int(2, 9), rng.int(2, 9), rng.int(1, 6)];
    if (!hard)
      return words(
        rng,
        t(
          `If $x < 0$, which of $${a}x^{${2 * n}}$, $${a}x^{${2 * n + 1}}$, $-${a}x^{${2 * n}}$ and $${a}x$ must be positive?`,
          `若 $x < 0$，$${a}x^{${2 * n}}$、$${a}x^{${2 * n + 1}}$、$-${a}x^{${2 * n}}$ 和 $${a}x$ 中哪个一定为正？`,
        ),
        t(`$${a}x^{${2 * n}}$`, `$${a}x^{${2 * n}}$`),
        [t(`$${a}x^{${2 * n + 1}}$`, `$${a}x^{${2 * n + 1}}$`), t(`$-${a}x^{${2 * n}}$`, `$-${a}x^{${2 * n}}$`), t(`$${a}x$`, `$${a}x$`)],
        worked(
          [
            step(
              "Use the parity of the exponent",
              "看指数的奇偶",
              `A negative number to an even power is positive, and to an odd power is negative.`,
              `负数的偶次幂为正，奇次幂为负。`,
            ),
            step(
              "Apply it",
              "应用",
              `$x^{${2 * n}}$ has an even exponent, so it is positive, and $${a}x^{${2 * n}}$ is positive too.`,
              `$x^{${2 * n}}$ 的指数是偶数，所以为正，$${a}x^{${2 * n}}$ 也为正。`,
            ),
          ],
          t(
            `With $x = -1$: $${a}(-1)^{${2 * n}} = ${a}$, $${a}(-1)^{${2 * n + 1}} = -${a}$, $-${a}(-1)^{${2 * n}} = -${a}$ and $${a}(-1) = -${a}$.`,
            `取 $x = -1$：$${a}(-1)^{${2 * n}} = ${a}$，$${a}(-1)^{${2 * n + 1}} = -${a}$，$-${a}(-1)^{${2 * n}} = -${a}$，$${a}(-1) = -${a}$。`,
          ),
          [
            t(`The exponent $${2 * n + 1}$ is odd, so this is negative.`, `指数 $${2 * n + 1}$ 是奇数，所以它为负。`),
            t(`$x^{${2 * n}}$ is positive, so the minus sign in front makes this negative.`, `$x^{${2 * n}}$ 为正，前面的负号使它为负。`),
            t(`$${a}$ times a negative number is negative.`, `$${a}$ 乘负数得负数。`),
          ],
        ),
      );
    return ask(
      rng,
      `If $2^{x} = ${a}$, what is the value of $2^{x + ${b}}$?`,
      `当 $2^{x} = ${a}$ 时，$2^{x + ${b}}$ 是多少？`,
      a * 2 ** b,
      [a + 2 ** b, a * 2 * b, a + b, a ** b],
      worked(
        [
          step("Split the exponent", "拆分指数", `$2^{x + ${b}} = 2^{x} \\cdot 2^{${b}}$.`, `$2^{x + ${b}} = 2^{x} \\cdot 2^{${b}}$。`),
          step("Substitute", "代入", `$${a} \\cdot ${2 ** b} = ${a * 2 ** b}$.`, `$${a} \\cdot ${2 ** b} = ${a * 2 ** b}$。`),
        ],
        t(
          `Each $1$ added to the exponent doubles the value: $${a}$ doubled $${b}$ times is $${a * 2 ** b}$.`,
          `指数每加 $1$，值就翻一倍：$${a}$ 翻 $${b}$ 倍得 $${a * 2 ** b}$。`,
        ),
        [
          t(`This adds $2^{${b}}$; adding exponents multiplies the powers.`, `这里加上了 $2^{${b}}$；指数相加对应幂相乘。`),
          t(`This multiplies by $2 \\cdot ${b}$ instead of $2^{${b}}$.`, `这里乘的是 $2 \\cdot ${b}$，而不是 $2^{${b}}$。`),
          t(`This adds $${b}$ to the value; it is added to the exponent.`, `这里把 $${b}$ 加到了值上；它是加在指数上的。`),
          t(
            `This raises $${a}$ to the power $${b}$; $2^{x + ${b}}$ is $2^{x}$ times $2^{${b}}$.`,
            `这里把 $${a}$ 取了 $${b}$ 次方；$2^{x + ${b}}$ 是 $2^{x}$ 乘 $2^{${b}}$。`,
          ),
        ],
      ),
    );
  }),
  spec(
    "Solving Exponential Equations",
    "解指数方程",
    ["solving-exponential-equations-using-logarithms", "negative-exponents"],
    (rng, hard) => {
      const [b, a, c, x] = [rng.pick([2, 3, 5]), rng.int(2, 5), rng.int(-5, 8), rng.int(1, 6)];
      const e = rng.pick([2, 3]);
      const C = c === 0 ? 1 : c;
      if (!hard)
        return ask(
          rng,
          `What value of $x$ satisfies $${b}^{${a}x ${sg(c === 0 ? 1 : c)}} = ${b}^{${a * x + (c === 0 ? 1 : c)}}$?`,
          `哪个 $x$ 满足 $${b}^{${a}x ${sg(c === 0 ? 1 : c)}} = ${b}^{${a * x + (c === 0 ? 1 : c)}}$？`,
          x,
          [x + 1, a * x, Q.of(a * x + (c === 0 ? 1 : c), a), x + a],
          worked(
            [
              step(
                "Set the exponents equal",
                "令指数相等",
                `The bases are both $${b}$, so the exponents are equal: $${a}x ${sg(C)} = ${a * x + C}$.`,
                `两边底数都是 $${b}$，所以指数相等：$${a}x ${sg(C)} = ${a * x + C}$。`,
              ),
              step(
                "Isolate the x-term",
                "移项",
                `$${a}x = ${a * x + C} ${sg(-C)} = ${a * x}$.`,
                `$${a}x = ${a * x + C} ${sg(-C)} = ${a * x}$。`,
              ),
              step("Divide", "相除", `$x = ${a * x} \\div ${a} = ${x}$.`, `$x = ${a * x} \\div ${a} = ${x}$。`),
            ],
            t(
              `$${a} \\cdot ${x} ${sg(C)} = ${a * x + C}$, so both sides are $${b}^{${a * x + C}}$.`,
              `$${a} \\cdot ${x} ${sg(C)} = ${a * x + C}$，两边都是 $${b}^{${a * x + C}}$。`,
            ),
            [
              t(
                `With $x = ${x + 1}$ the left exponent is $${a * (x + 1) + C}$, not $${a * x + C}$.`,
                `$x = ${x + 1}$ 时左边的指数是 $${a * (x + 1) + C}$，不是 $${a * x + C}$。`,
              ),
              t(`This is $${a}x$; divide by $${a}$ to find $x$.`, `这是 $${a}x$；还要除以 $${a}$ 才得 $x$。`),
              t(`This divides before removing the constant $${C}$.`, `这里在去掉常数 $${C}$ 之前就相除了。`),
              t(
                `With $x = ${x + a}$ the left exponent is $${a * (x + a) + C}$, not $${a * x + C}$.`,
                `$x = ${x + a}$ 时左边的指数是 $${a * (x + a) + C}$，不是 $${a * x + C}$。`,
              ),
            ],
          ),
        );
      return ask(
        rng,
        `What value of $x$ satisfies $${b ** e}^{x} = ${b}^{${e * x + a}} \\cdot ${b}^{-${a}}$?`,
        `哪个 $x$ 满足 $${b ** e}^{x} = ${b}^{${e * x + a}} \\cdot ${b}^{-${a}}$？`,
        x,
        [e * x, x + a, x + e, Q.of(x, e)],
        worked(
          [
            step(
              "Rewrite the left side",
              "改写左边",
              `$${b ** e} = ${b}^{${e}}$, so $${b ** e}^{x} = (${b}^{${e}})^{x} = ${b}^{${e}x}$.`,
              `$${b ** e} = ${b}^{${e}}$，所以 $${b ** e}^{x} = (${b}^{${e}})^{x} = ${b}^{${e}x}$。`,
            ),
            step(
              "Simplify the right side",
              "化简右边",
              `$${b}^{${e * x + a}} \\cdot ${b}^{-${a}} = ${b}^{${e * x + a} - ${a}} = ${b}^{${e * x}}$.`,
              `$${b}^{${e * x + a}} \\cdot ${b}^{-${a}} = ${b}^{${e * x + a} - ${a}} = ${b}^{${e * x}}$。`,
            ),
            step("Set the exponents equal", "令指数相等", `$${e}x = ${e * x}$, so $x = ${x}$.`, `$${e}x = ${e * x}$，所以 $x = ${x}$。`),
          ],
          t(
            `With $x = ${x}$ the left side is $${b}^{${e} \\cdot ${x}} = ${b}^{${e * x}}$, the same as the right.`,
            `$x = ${x}$ 时左边是 $${b}^{${e} \\cdot ${x}} = ${b}^{${e * x}}$，与右边相同。`,
          ),
          [
            t(`This is the exponent $${e}x$; divide by $${e}$ to find $x$.`, `这是指数 $${e}x$；还要除以 $${e}$ 才得 $x$。`),
            t(`This ignores the factor $${b}^{-${a}}$ on the right.`, `这里忽略了右边的因数 $${b}^{-${a}}$。`),
            t(
              `With $x = ${x + e}$ the left side is $${b}^{${e * (x + e)}}$, not $${b}^{${e * x}}$.`,
              `$x = ${x + e}$ 时左边是 $${b}^{${e * (x + e)}}$，不是 $${b}^{${e * x}}$。`,
            ),
            t(
              `This divides by $${e}$ twice; $${e}x = ${e * x}$ gives $x = ${x}$.`,
              `这里除了两次 $${e}$；由 $${e}x = ${e * x}$ 得 $x = ${x}$。`,
            ),
          ],
        ),
      );
    },
  ),
  spec("Finding a Greatest Common Factor", "求最大公因数", ["greatest-common-factor"], (rng, hard) => {
    const [g, p, q] = [rng.int(2, 15), rng.pick([2, 3, 5, 7]), rng.pick([4, 9, 11, 13, 25])];
    const [a, b] = [g * p, g * q];
    const f = gcd(a, b);
    const [ra, rb] = [a / f, b / f];
    const split = (lang: "en" | "zh") =>
      lang === "en"
        ? `$${a} = ${f} \\cdot ${ra}$ and $${b} = ${f} \\cdot ${rb}$, and $${ra}$ and $${rb}$ share no factor greater than $1$.`
        : `$${a} = ${f} \\cdot ${ra}$，$${b} = ${f} \\cdot ${rb}$，而 $${ra}$ 与 $${rb}$ 没有大于 $1$ 的公因数。`;
    if (!hard)
      return ask(
        rng,
        `What is the greatest common factor of $${a}$ and $${b}$?`,
        `$${a}$ 和 $${b}$ 的最大公因数是多少？`,
        f,
        [(a * b) / f, f * 2, a + b, Math.abs(b - a) + 1 === f ? 1 : Math.abs(b - a) + 1],
        worked(
          [
            step("Factor both numbers", "分解两个数", split("en"), split("zh")),
            step("Read the GCF", "读出最大公因数", `The largest factor they share is $${f}$.`, `它们最大的公因数是 $${f}$。`),
          ],
          t(
            `$${a} \\div ${f} = ${ra}$ and $${b} \\div ${f} = ${rb}$ are both whole numbers.`,
            `$${a} \\div ${f} = ${ra}$ 和 $${b} \\div ${f} = ${rb}$ 都是整数。`,
          ),
          [
            t(`This is the least common multiple, a multiple of both numbers, not a factor.`, `这是最小公倍数，是两数的倍数，不是因数。`),
            t(`$${2 * f}$ does not divide both $${a}$ and $${b}$.`, `$${2 * f}$ 不能同时整除 $${a}$ 和 $${b}$。`),
            t(`This adds the numbers; a common factor is no larger than either one.`, `这里把两数相加了；公因数不会比其中任何一个大。`),
            Math.abs(b - a) + 1 === f
              ? t(`$1$ divides both numbers, but $${f}$ is a larger common factor.`, `$1$ 能整除两数，但 $${f}$ 是更大的公因数。`)
              : t(
                  `$${Math.abs(b - a) + 1}$ does not divide both $${a}$ and $${b}$.`,
                  `$${Math.abs(b - a) + 1}$ 不能同时整除 $${a}$ 和 $${b}$。`,
                ),
          ],
        ),
      );
    return ask(
      rng,
      `A teacher splits $${a}$ pencils and $${b}$ erasers into identical kits with nothing left over. What is the greatest number of kits?`,
      `老师把 $${a}$ 支铅笔和 $${b}$ 块橡皮分成相同的文具包，没有剩余。最多能分成多少包？`,
      f,
      [(a * b) / f, a + b, f + 1, Math.max(1, f - 1)],
      worked(
        [
          step(
            "See what the kits need",
            "分析文具包的要求",
            `Identical kits with nothing left over means the number of kits divides both $${a}$ and $${b}$.`,
            `相同且没有剩余，意味着包数同时整除 $${a}$ 和 $${b}$。`,
          ),
          step("Factor both numbers", "分解两个数", split("en"), split("zh")),
          step("Take the greatest", "取最大值", `The greatest number of kits is the GCF, $${f}$.`, `最多的包数是最大公因数 $${f}$。`),
        ],
        t(
          `Each of the $${f}$ kits gets $${ra}$ pencils and $${rb}$ erasers: $${f} \\cdot ${ra} = ${a}$ and $${f} \\cdot ${rb} = ${b}$.`,
          `$${f}$ 个包每包有 $${ra}$ 支铅笔和 $${rb}$ 块橡皮：$${f} \\cdot ${ra} = ${a}$，$${f} \\cdot ${rb} = ${b}$。`,
        ),
        [
          t(`This is the least common multiple; there cannot be more kits than pencils.`, `这是最小公倍数；包数不可能比铅笔还多。`),
          t(`This adds the counts; there cannot be more kits than pencils.`, `这里把数量相加了；包数不可能比铅笔还多。`),
          t(`$${f + 1}$ kits would leave some pencils or erasers over.`, `分成 $${f + 1}$ 包会有铅笔或橡皮剩下。`),
          a % Math.max(1, f - 1) === 0 && b % Math.max(1, f - 1) === 0
            ? t(`$${Math.max(1, f - 1)}$ kits works, but $${f}$ kits is more.`, `分成 $${Math.max(1, f - 1)}$ 包可以，但 $${f}$ 包更多。`)
            : t(
                `$${Math.max(1, f - 1)}$ kits would leave some pencils or erasers over.`,
                `分成 $${Math.max(1, f - 1)}$ 包会有铅笔或橡皮剩下。`,
              ),
        ],
      ),
    );
  }),
  spec("Applying Divisibility Conditions", "应用整除条件", ["divisibility-rules"], (rng, hard) => {
    const [k, m] = [rng.int(5, 90), rng.pick([3, 4, 6, 9])];
    const n = m * k;
    // Four consecutive numbers around n, and for 3 never both n and a neighbor three away.
    const start = n - (m === 3 ? rng.int(1, 2) : rng.int(0, 3));
    const others = [start, start + 1, start + 2, start + 3].filter((v) => v !== n);
    const shown = rng.shuffle([n, ...others]).join(", ");
    const [a, b] = [rng.int(1, 9), rng.int(0, 9)];
    const s = a + b;
    const d = (3 - (s % 3)) % 3;
    const rule =
      m === 3 || m === 9
        ? t(`A number is divisible by $${m}$ when its digit sum is.`, `一个数的各位数字之和能被 $${m}$ 整除时，这个数能被 $${m}$ 整除。`)
        : m === 4
          ? t(
              `A number is divisible by $4$ when its last two digits form a multiple of $4$.`,
              `一个数的末两位组成的数是 $4$ 的倍数时，这个数能被 $4$ 整除。`,
            )
          : t(
              `A number is divisible by $6$ when it is even and its digit sum is divisible by $3$.`,
              `一个数是偶数且各位数字之和能被 $3$ 整除时，这个数能被 $6$ 整除。`,
            );
    if (!hard)
      return askExact(
        rng,
        `Which of the numbers $${shown}$ is divisible by $${m}$?`,
        `$${shown}$ 中哪个数能被 $${m}$ 整除？`,
        n,
        others,
        worked(
          [
            step("Recall the rule", "回忆法则", rule.en, rule["zh-CN"]),
            step(
              "Test the numbers",
              "检验各数",
              `$${n} = ${m} \\cdot ${k}$, so $${n}$ is divisible by $${m}$.`,
              `$${n} = ${m} \\cdot ${k}$，所以 $${n}$ 能被 $${m}$ 整除。`,
            ),
          ],
          t(`$${n} \\div ${m} = ${k}$ with no remainder.`, `$${n} \\div ${m} = ${k}$，没有余数。`),
          others.map((o) =>
            t(`$${o} \\div ${m} = ${Math.floor(o / m)}$ remainder $${o % m}$.`, `$${o} \\div ${m} = ${Math.floor(o / m)}$ 余 $${o % m}$。`),
          ),
        ),
      );
    return askExact(
      rng,
      `The three-digit number $${a}${b}d$ is divisible by $3$, where $d$ is its last digit. What is the smallest possible value of $d$?`,
      `三位数 $${a}${b}d$ 能被 $3$ 整除，$d$ 是末位数字。$d$ 的最小可能值是多少？`,
      d,
      [0, 1, 2, 3].filter((v) => v !== d),
      worked(
        [
          step(
            "Use the digit sum",
            "利用数字之和",
            `A number is divisible by $3$ when its digit sum is. Here the digit sum is $${a} + ${b} + d = ${s} + d$.`,
            `各位数字之和能被 $3$ 整除时，该数能被 $3$ 整除。这里数字之和是 $${a} + ${b} + d = ${s} + d$。`,
          ),
          step(
            "Try the smallest digits",
            "从最小的数字试起",
            `${d === 0 ? `$${s}$ is already a multiple of $3$, so $d = 0$ works.` : `$${s}$ leaves remainder $${s % 3}$ when divided by $3$, so the first $d$ that works is $${d}$: $${s} + ${d} = ${s + d}$.`}`,
            `${d === 0 ? `$${s}$ 已经是 $3$ 的倍数，所以 $d = 0$ 就可以。` : `$${s}$ 除以 $3$ 余 $${s % 3}$，所以第一个可行的 $d$ 是 $${d}$：$${s} + ${d} = ${s + d}$。`}`,
          ),
        ],
        t(
          `$${a}${b}${d} \\div 3 = ${(100 * a + 10 * b + d) / 3}$ with no remainder.`,
          `$${a}${b}${d} \\div 3 = ${(100 * a + 10 * b + d) / 3}$，没有余数。`,
        ),
        [0, 1, 2, 3]
          .filter((v) => v !== d)
          .map((v) =>
            (s + v) % 3 === 0
              ? t(`$d = ${v}$ also works, but $${d}$ is smaller.`, `$d = ${v}$ 也可以，但 $${d}$ 更小。`)
              : t(`The digit sum would be $${s + v}$, which is not a multiple of $3$.`, `数字之和会是 $${s + v}$，不是 $3$ 的倍数。`),
          ),
      ),
    );
  }),
  spec("Finding a Least Common Multiple", "求最小公倍数", ["least-common-multiple"], (rng, hard) => {
    const [g, p, q] = [rng.int(2, 8), rng.pick([2, 3, 5]), rng.pick([3, 4, 7, 9, 11])];
    const [a, b] = [g * p, g * q];
    const l = (a * b) / gcd(a, b);
    const f = gcd(a, b);
    const notCommon = (v: number) =>
      v % a === 0 && v % b === 0
        ? t(
            `$${v}$ is a common multiple of $${a}$ and $${b}$, but $${l}$ is a smaller one.`,
            `$${v}$ 是 $${a}$ 和 $${b}$ 的公倍数，但 $${l}$ 更小。`,
          )
        : t(`$${v}$ is not a multiple of $${v % a === 0 ? b : a}$.`, `$${v}$ 不是 $${v % a === 0 ? b : a}$ 的倍数。`);
    const product =
      a * b === l
        ? notCommon(l + a)
        : t(
            `The product $${a} \\cdot ${b} = ${a * b}$ is a common multiple, but $${a}$ and $${b}$ share the factor $${f}$, so a smaller one exists.`,
            `乘积 $${a} \\cdot ${b} = ${a * b}$ 是公倍数，但 $${a}$ 和 $${b}$ 有公因数 $${f}$，所以存在更小的公倍数。`,
          );
    const steps = [
      step(
        "Find the common factor",
        "找公因数",
        `$${a} = ${f} \\cdot ${a / f}$ and $${b} = ${f} \\cdot ${b / f}$, so the greatest common factor is $${f}$.`,
        `$${a} = ${f} \\cdot ${a / f}$，$${b} = ${f} \\cdot ${b / f}$，所以最大公因数是 $${f}$。`,
      ),
      step(
        "Divide the product by it",
        "用乘积除以它",
        `$\\frac{${a} \\cdot ${b}}{${f}} = \\frac{${a * b}}{${f}} = ${l}$.`,
        `$\\frac{${a} \\cdot ${b}}{${f}} = \\frac{${a * b}}{${f}} = ${l}$。`,
      ),
    ];
    const check = t(
      `$${l} \\div ${a} = ${l / a}$ and $${l} \\div ${b} = ${l / b}$, and no smaller multiple of $${b}$ is a multiple of $${a}$.`,
      `$${l} \\div ${a} = ${l / a}$，$${l} \\div ${b} = ${l / b}$，且比它小的 $${b}$ 的倍数都不是 $${a}$ 的倍数。`,
    );
    if (!hard)
      return ask(
        rng,
        `What is the least common multiple of $${a}$ and $${b}$?`,
        `$${a}$ 和 $${b}$ 的最小公倍数是多少？`,
        l,
        [a * b === l ? l + a : a * b, gcd(a, b), a + b, l + b],
        worked(steps, check, [
          product,
          t(
            `This is the greatest common factor, which divides both numbers; a multiple is divisible by both.`,
            `这是最大公因数，它整除两数；公倍数应能被两数整除。`,
          ),
          notCommon(a + b),
          notCommon(l + b),
        ]),
      );
    return ask(
      rng,
      `Two lights flash together, one every $${a}$ seconds and the other every $${b}$ seconds. After how many seconds do they next flash together?`,
      `两盏灯同时闪烁，一盏每 $${a}$ 秒闪一次，另一盏每 $${b}$ 秒闪一次。多少秒后它们再次同时闪烁？`,
      l,
      [a * b === l ? l + a : a * b, a + b, Math.abs(a - b) + 1, l + b],
      worked(
        [
          step(
            "See what is asked",
            "分析问题",
            `The first light flashes at multiples of $${a}$ and the second at multiples of $${b}$, so they flash together at common multiples; the next time is the least one.`,
            `第一盏灯在 $${a}$ 的倍数时刻闪，第二盏在 $${b}$ 的倍数时刻闪，所以它们在公倍数时刻同时闪；下一次是最小公倍数。`,
          ),
          ...steps,
        ],
        check,
        [product, notCommon(a + b), notCommon(Math.abs(a - b) + 1), notCommon(l + b)],
      ),
    );
  }),
  spec("Using Remainders", "运用余数", ["finding-remainders"], (rng, hard) => {
    const [d, q] = [rng.int(3, 12), rng.int(3, 30)];
    const r = rng.int(1, d - 1);
    const n = d * q + r;
    const k = rng.int(2, 5);
    if (!hard) {
      const rem = (v: number) =>
        v < d
          ? t(`$${d}(${q}) + ${v} = ${d * q + v}$, not $${n}$.`, `$${d}(${q}) + ${v} = ${d * q + v}$，不是 $${n}$。`)
          : t(`A remainder must be less than the divisor $${d}$.`, `余数必须小于除数 $${d}$。`);
      return ask(
        rng,
        `What is the remainder when $${n}$ is divided by $${d}$?`,
        `$${n}$ 除以 $${d}$ 的余数是多少？`,
        r,
        [q, r + 1, d - r === r ? r + 2 : d - r, Math.max(0, r - 1) === r ? r + 3 : r - 1],
        worked(
          [
            step(
              "Find the largest multiple",
              "找最大的倍数",
              `The largest multiple of $${d}$ that is at most $${n}$ is $${d} \\cdot ${q} = ${d * q}$, since $${d} \\cdot ${q + 1} = ${d * (q + 1)}$ is too big.`,
              `不超过 $${n}$ 的 $${d}$ 的最大倍数是 $${d} \\cdot ${q} = ${d * q}$，因为 $${d} \\cdot ${q + 1} = ${d * (q + 1)}$ 太大。`,
            ),
            step("Subtract", "相减", `$${n} - ${d * q} = ${r}$.`, `$${n} - ${d * q} = ${r}$。`),
          ],
          t(`$${n} = ${d}(${q}) + ${r}$, and $${r}$ is less than $${d}$.`, `$${n} = ${d}(${q}) + ${r}$，且 $${r}$ 小于 $${d}$。`),
          [
            t(
              `This is the quotient $${q}$, the number of whole groups of $${d}$; the remainder is what is left over.`,
              `这是商 $${q}$，即 $${d}$ 的整组数；余数是剩下的部分。`,
            ),
            rem(r + 1),
            d - r === r
              ? rem(r + 2)
              : t(
                  `$${d - r}$ is how far $${n}$ is below the next multiple, $${d * (q + 1)}$; the remainder is how far it is above $${d * q}$.`,
                  `$${d - r}$ 是 $${n}$ 距下一个倍数 $${d * (q + 1)}$ 的差；余数是它超过 $${d * q}$ 的部分。`,
                ),
            rem(r - 1),
          ],
        ),
      );
    }
    return ask(
      rng,
      `When a positive integer $n$ is divided by $${d}$, the remainder is $${r}$. What is the remainder when $n + ${d * k}$ is divided by $${d}$?`,
      `正整数 $n$ 除以 $${d}$ 余 $${r}$。$n + ${d * k}$ 除以 $${d}$ 的余数是多少？`,
      r,
      [r + 1, d * k, k, 0, d - r],
      worked(
        [
          step("Write n", "写出 n", `$n = ${d}m + ${r}$ for some whole number $m$.`, `存在整数 $m$，使 $n = ${d}m + ${r}$。`),
          step(
            "Add the multiple",
            "加上倍数",
            `$${d * k} = ${d} \\cdot ${k}$, so $n + ${d * k} = ${d}m + ${d} \\cdot ${k} + ${r} = ${d}(m + ${k}) + ${r}$.`,
            `$${d * k} = ${d} \\cdot ${k}$，所以 $n + ${d * k} = ${d}m + ${d} \\cdot ${k} + ${r} = ${d}(m + ${k}) + ${r}$。`,
          ),
          step("Read the remainder", "读出余数", `Since $${r} < ${d}$, the remainder is $${r}$.`, `因为 $${r} < ${d}$，余数是 $${r}$。`),
        ],
        t(
          `Try $n = ${d + r}$, which leaves $${r}$: $${d + r} + ${d * k} = ${d + r + d * k} = ${d}(${k + 1}) + ${r}$.`,
          `取 $n = ${d + r}$，它余 $${r}$：$${d + r} + ${d * k} = ${d + r + d * k} = ${d}(${k + 1}) + ${r}$。`,
        ),
        [
          t(
            `The remainder does not go up: $${d * k}$ is $${k}$ whole groups of $${d}$, which leave nothing over.`,
            `余数不会增加：$${d * k}$ 是 $${k}$ 个整组的 $${d}$，没有剩余。`,
          ),
          t(`$${d * k}$ is the amount added; a remainder is less than $${d}$.`, `$${d * k}$ 是加上的数；余数要小于 $${d}$。`),
          t(`$${k}$ counts the extra groups of $${d}$, not what is left over.`, `$${k}$ 是多出的 $${d}$ 的组数，不是剩下的部分。`),
          t(`$${d * k}$ divides evenly by $${d}$, but $n$ still leaves $${r}$.`, `$${d * k}$ 能被 $${d}$ 整除，但 $n$ 仍然余 $${r}$。`),
          t(
            `$${d - r}$ is how far $n$ is below the next multiple of $${d}$, not the remainder.`,
            `$${d - r}$ 是 $n$ 距下一个 $${d}$ 的倍数的差，不是余数。`,
          ),
        ],
      ),
    );
  }),
  spec(
    "Finding a Digit in a Repeating Decimal",
    "求循环小数的某一位",
    ["rational-numbers-as-finite-or-repeating-decimals"],
    (rng, hard) => {
      const dig = [rng.int(1, 4), rng.int(5, 9), rng.int(1, 9)] as const;
      const pos = rng.int(10, 200);
      const at = dig[(pos - 1) % 3]!;
      const near = dig.filter((d) => d !== at);
      const period4 = [rng.int(1, 3), rng.int(4, 5), rng.int(6, 7), rng.int(8, 9)] as const;
      const solve = (cyc: readonly number[], v: number) => {
        const L = cyc.length;
        const full = Math.floor((pos - 1) / L);
        const j = ((pos - 1) % L) + 1;
        const seq = full <= 3 ? Array.from({ length: full }, (_, i) => L * (i + 1)).join(", ") : `${L}, ${2 * L}, \\ldots, ${L * full}`;
        const whyOf = (w: number) =>
          cyc.includes(w)
            ? t(
                `$${w}$ is digit $${cyc.indexOf(w) + 1}$ of the cycle $${cyc.join("")}$, but the ${ordinal(pos)} place is digit $${j}$.`,
                `$${w}$ 是循环节 $${cyc.join("")}$ 的第 $${cyc.indexOf(w) + 1}$ 个数字，但第 $${pos}$ 位是第 $${j}$ 个。`,
              )
            : t(`$${w}$ does not appear in the cycle $${cyc.join("")}$.`, `$${w}$ 不在循环节 $${cyc.join("")}$ 中。`);
        return {
          whyOf,
          sol: (wrong: readonly number[]) =>
            worked(
              [
                step(
                  "Find the cycle",
                  "找循环节",
                  `The digits $${cyc.join("")}$ repeat, so the cycle has length $${L}$.`,
                  `数字 $${cyc.join("")}$ 不断重复，所以循环节长为 $${L}$。`,
                ),
                step(
                  "Divide the place by the length",
                  "用位数除以周期",
                  `$${pos} = ${L}(${full}) + ${j}$: after $${full}$ full cycles, the ${ordinal(pos)} place is digit $${j}$ of the next cycle.`,
                  `$${pos} = ${L}(${full}) + ${j}$：经过 $${full}$ 个完整的循环节后，第 $${pos}$ 位是下一个循环节的第 $${j}$ 个数字。`,
                ),
                step(
                  "Read the digit",
                  "读出数字",
                  `Digit $${j}$ of $${cyc.join("")}$ is $${v}$.`,
                  `$${cyc.join("")}$ 的第 $${j}$ 个数字是 $${v}$。`,
                ),
              ],
              t(
                `Places $${seq}$ each end a cycle, so place $${pos}$ is $${j}$ places into the next one.`,
                `第 $${seq}$ 位各是一个循环节的末位，所以第 $${pos}$ 位是下一个循环节的第 $${j}$ 位。`,
              ),
              wrong.map(whyOf),
            ),
        };
      };
      if (!hard) {
        const wrong = [...near, at + 1 > 9 ? 0 : at + 1, at === 1 ? 2 : at - 1];
        return askExact(
          rng,
          `In the repeating decimal $0.\\overline{${dig.join("")}}$, what digit is in the ${ordinal(pos)} place after the decimal point?`,
          `循环小数 $0.\\overline{${dig.join("")}}$ 小数点后第 $${pos}$ 位是什么数字？`,
          at,
          wrong,
          solve(dig, at).sol(wrong),
        );
      }
      const v = period4[(pos - 1) % 4]!;
      const wrong = period4.filter((d) => d !== v);
      return askExact(
        rng,
        `In the repeating decimal $0.\\overline{${period4.join("")}}$, what digit is in the ${ordinal(pos)} place after the decimal point?`,
        `循环小数 $0.\\overline{${period4.join("")}}$ 小数点后第 $${pos}$ 位是什么数字？`,
        v,
        wrong,
        solve(period4, v).sol(wrong),
      );
    },
  ),
  spec("Comparing Repeating Decimals", "比较循环小数", ["writing-repeating-decimals-as-fractions"], (rng, hard) => {
    const [a, b, w] = [rng.int(1, 8), rng.int(12, 98), rng.int(1, 5)];
    const c = b % 11 === 0 ? b + 1 : b;
    if (!hard) {
      const ans = Q.of(9 * w + a, 9).toLatex();
      const raw = `\\frac{${9 * w + a}}{9}`;
      return ask(
        rng,
        `Which fraction equals $${w}.\\overline{${a}}$?`,
        `哪个分数等于 $${w}.\\overline{${a}}$？`,
        Q.of(9 * w + a, 9),
        [Q.of(10 * w + a, 10), Q.of(9 * w + a, 10), Q.of(99 * w + a, 99), Q.of(9 * w + a + 1, 9)],
        worked(
          [
            step(
              "Name the number",
              "设出这个数",
              `Let $x = ${w}.\\overline{${a}}$, so $10x = ${10 * w + a}.\\overline{${a}}$.`,
              `设 $x = ${w}.\\overline{${a}}$，则 $10x = ${10 * w + a}.\\overline{${a}}$。`,
            ),
            step(
              "Subtract to remove the cycle",
              "相减消去循环部分",
              `$10x - x = ${10 * w + a}.\\overline{${a}} - ${w}.\\overline{${a}}$, so $9x = ${9 * w + a}$.`,
              `$10x - x = ${10 * w + a}.\\overline{${a}} - ${w}.\\overline{${a}}$，所以 $9x = ${9 * w + a}$。`,
            ),
            step("Divide", "相除", `$x = ${raw}${raw === ans ? "" : ` = ${ans}`}$.`, `$x = ${raw}${raw === ans ? "" : ` = ${ans}`}$。`),
          ],
          t(
            `$${raw} = ${w} + \\frac{${a}}{9}$, and $\\frac{${a}}{9} = ${a} \\div 9 = 0.${a}${a}${a}\\ldots$.`,
            `$${raw} = ${w} + \\frac{${a}}{9}$，而 $\\frac{${a}}{9} = ${a} \\div 9 = 0.${a}${a}${a}\\ldots$。`,
          ),
          [
            t(
              `This is $${w}.${a}$, which stops after one digit; the bar means the $${a}$ repeats forever.`,
              `这是 $${w}.${a}$，只有一位小数；横线表示 $${a}$ 无限重复。`,
            ),
            t(
              `This puts $${9 * w + a}$ over $10$; subtracting $x$ from $10x$ leaves $9x$, so the denominator is $9$.`,
              `这里把 $${9 * w + a}$ 放在 $10$ 上；$10x$ 减 $x$ 得 $9x$，所以分母是 $9$。`,
            ),
            t(
              `This is $${w}.\\overline{0${a}}$; a one-digit cycle goes over $9$, not $99$.`,
              `这是 $${w}.\\overline{0${a}}$；一位的循环节对应分母 $9$，不是 $99$。`,
            ),
            t(`This is $${w} + \\frac{${a + 1}}{9}$, one ninth too large.`, `这是 $${w} + \\frac{${a + 1}}{9}$，多了九分之一。`),
          ],
        ),
      );
    }
    const s = `${c}`;
    const third =
      s[0] === "1"
        ? t(`the third digits are both $1$, and the fourth are $0$ and $${s[1]}$`, `第三位都是 $1$，第四位是 $0$ 和 $${s[1]}$`)
        : t(`the third digits are $1$ and $${s[0]}$`, `第三位是 $1$ 和 $${s[0]}$`);
    return ask(
      rng,
      `Which of these numbers is the greatest?`,
      `这些数中哪个最大？`,
      `0.\\overline{${c}}`,
      [`0.${c}`, `0.${c}1`, `0.\\overline{${c - 1}}`],
      worked(
        [
          step(
            "Write out the digits",
            "写出各位数字",
            `$0.\\overline{${c}} = 0.${c}${c}\\ldots$, $0.${c} = 0.${c}00\\ldots$, $0.${c}1 = 0.${c}10\\ldots$ and $0.\\overline{${c - 1}} = 0.${c - 1}${c - 1}\\ldots$.`,
            `$0.\\overline{${c}} = 0.${c}${c}\\ldots$，$0.${c} = 0.${c}00\\ldots$，$0.${c}1 = 0.${c}10\\ldots$，$0.\\overline{${c - 1}} = 0.${c - 1}${c - 1}\\ldots$。`,
          ),
          step(
            "Compare the first two digits",
            "比较前两位",
            `$0.\\overline{${c - 1}}$ starts with $${c - 1}$, less than $${c}$, so it is the smallest; the other three start with $${c}$.`,
            `$0.\\overline{${c - 1}}$ 以 $${c - 1}$ 开头，小于 $${c}$，所以最小；其余三个都以 $${c}$ 开头。`,
          ),
          step(
            "Compare the next digits",
            "比较后面的数位",
            `Against $0.${c}1$, ${third.en}, so $0.\\overline{${c}}$ is greater; and it is greater than $0.${c}$, which has only zeros after.`,
            `与 $0.${c}1$ 相比，${third["zh-CN"]}，所以 $0.\\overline{${c}}$ 更大；它也大于后面全是零的 $0.${c}$。`,
          ),
        ],
        t(
          `$0.\\overline{${c}} - 0.${c} = \\frac{${c}}{99} - \\frac{${c}}{100} = \\frac{${c}}{9900}$, which is more than $0.001 = 0.${c}1 - 0.${c}$.`,
          `$0.\\overline{${c}} - 0.${c} = \\frac{${c}}{99} - \\frac{${c}}{100} = \\frac{${c}}{9900}$，大于 $0.001 = 0.${c}1 - 0.${c}$。`,
        ),
        [
          t(
            `$0.${c}$ stops after two digits, while $0.\\overline{${c}}$ starts the same way and keeps going.`,
            `$0.${c}$ 两位后就结束了，而 $0.\\overline{${c}}$ 开头相同并继续下去。`,
          ),
          t(
            `$0.${c}1$ and $0.\\overline{${c}}$ agree for two digits; after that, ${third.en}.`,
            `$0.${c}1$ 和 $0.\\overline{${c}}$ 前两位相同；之后${third["zh-CN"]}。`,
          ),
          t(`Its first two digits, $${c - 1}$, are less than $${c}$.`, `它的前两位 $${c - 1}$ 小于 $${c}$。`),
        ],
      ),
    );
  }),
  spec("Using Prime Factorizations", "运用质因数分解", ["prime-factorization"], (rng, hard) => {
    const [a, b, c] = [rng.int(1, 5), rng.int(1, 4), rng.int(1, 3)];
    const n = 2 ** a * 3 ** b * 5 ** c;
    const pf = (x: number, y: number, z: number) => `${pw(2, x)} \\cdot ${pw(3, y)} \\cdot ${pw(5, z)}`;
    if (!hard)
      return ask(
        rng,
        `What is the prime factorization of $${n}$?`,
        `$${n}$ 的质因数分解是什么？`,
        pf(a, b, c),
        [pf(a + 1, b, c), pf(a, b + 1, c), pf(a, b, c + 1)],
        worked(
          [
            step(
              "Divide out 2",
              "除去 2",
              `Halving $${n}$ ${a === 1 ? "once" : `$${a}$ times`} gives $${n / 2 ** a}$, which is odd, so there ${a === 1 ? "is one factor" : `are $${a}$ factors`} of $2$.`,
              `$${n}$ 除以 $2$ ${a === 1 ? "一次" : `$${a}$ 次`}得 $${n / 2 ** a}$，是奇数，所以有 $${a}$ 个因数 $2$。`,
            ),
            step(
              "Divide out 3",
              "除去 3",
              `Dividing $${n / 2 ** a}$ by $3$ ${b === 1 ? "once" : `$${b}$ times`} gives $${5 ** c}$, so there ${b === 1 ? "is one factor" : `are $${b}$ factors`} of $3$.`,
              `$${n / 2 ** a}$ 除以 $3$ ${b === 1 ? "一次" : `$${b}$ 次`}得 $${5 ** c}$，所以有 $${b}$ 个因数 $3$。`,
            ),
            step(
              "Finish with 5",
              "最后是 5",
              `$${5 ** c} = ${pw(5, c)}$, so $${n} = ${pf(a, b, c)}$.`,
              `$${5 ** c} = ${pw(5, c)}$，所以 $${n} = ${pf(a, b, c)}$。`,
            ),
          ],
          t(`$${2 ** a} \\cdot ${3 ** b} \\cdot ${5 ** c} = ${n}$.`, `$${2 ** a} \\cdot ${3 ** b} \\cdot ${5 ** c} = ${n}$。`),
          [
            t(`This has one $2$ too many; it equals $${2 * n}$.`, `这里多了一个 $2$；它等于 $${2 * n}$。`),
            t(`This has one $3$ too many; it equals $${3 * n}$.`, `这里多了一个 $3$；它等于 $${3 * n}$。`),
            t(`This has one $5$ too many; it equals $${5 * n}$.`, `这里多了一个 $5$；它等于 $${5 * n}$。`),
          ],
        ),
      );
    const N = (a + 1) * (b + 1) * (c + 1);
    return ask(
      rng,
      `How many positive factors does $${pf(a, b, c)}$ have?`,
      `$${pf(a, b, c)}$ 有多少个正因数？`,
      (a + 1) * (b + 1) * (c + 1),
      [a * b * c, a + b + c, a + b + c + 3, (a + 1) * (b + 1) * (c + 1) + 2],
      worked(
        [
          step(
            "Describe a factor",
            "描述因数的形式",
            `Every positive factor is $2^x \\cdot 3^y \\cdot 5^z$ with $0 \\le x \\le ${a}$, $0 \\le y \\le ${b}$ and $0 \\le z \\le ${c}$.`,
            `每个正因数都形如 $2^x \\cdot 3^y \\cdot 5^z$，其中 $0 \\le x \\le ${a}$，$0 \\le y \\le ${b}$，$0 \\le z \\le ${c}$。`,
          ),
          step(
            "Count the choices",
            "数选择",
            `There are $${a + 1}$ choices for $x$, $${b + 1}$ for $y$ and $${c + 1}$ for $z$.`,
            `$x$ 有 $${a + 1}$ 种选择，$y$ 有 $${b + 1}$ 种，$z$ 有 $${c + 1}$ 种。`,
          ),
          step(
            "Multiply",
            "相乘",
            `$${a + 1} \\cdot ${b + 1} \\cdot ${c + 1} = ${N}$.`,
            `$${a + 1} \\cdot ${b + 1} \\cdot ${c + 1} = ${N}$。`,
          ),
        ],
        t(
          `Each choice of $x$ goes with every choice of $y$ and $z$, and different choices give different factors, since a prime factorization is unique.`,
          `每种 $x$ 都可以与任意的 $y$、$z$ 搭配，而质因数分解唯一，不同的选择给出不同的因数。`,
        ),
        [
          t(
            `This multiplies the exponents; each exponent can also be $0$, so add one to each first.`,
            `这里直接把指数相乘了；每个指数也可以取 $0$，所以要先各加一。`,
          ),
          t(`This adds the exponents; the choices multiply.`, `这里把指数相加了；选择数应相乘。`),
          t(`This adds one to each exponent but then adds instead of multiplying.`, `这里每个指数加了一，但随后相加而不是相乘。`),
          t(
            `The count is $${a + 1} \\cdot ${b + 1} \\cdot ${c + 1} = ${N}$; this is two more.`,
            `个数是 $${a + 1} \\cdot ${b + 1} \\cdot ${c + 1} = ${N}$；这里多了 $2$。`,
          ),
        ],
      ),
    );
  }),
  spec("Identifying Prime Numbers", "识别质数", ["prime-and-composite-numbers"], (rng, hard) => {
    const p = rng.pick([23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]);
    const w = rng.shuffle(composites).slice(0, 3);
    const listed = rng.shuffle([p, ...w]).join(", ");
    const lo = rng.int(10, 80);
    const count = Array.from({ length: 10 }, (_, i) => lo + i).filter((v) => {
      for (let d = 2; d * d <= v; d++) if (v % d === 0) return false;
      return true;
    }).length;
    const sp = (v: number) => [2, 3, 5, 7].find((d) => v % d === 0) ?? v;
    const split = (v: number) => `${v} = ${sp(v)} \\cdot ${v / sp(v)}`;
    if (!hard)
      return askExact(
        rng,
        `Which of the numbers $${listed}$ is prime?`,
        `$${listed}$ 中哪个数是质数？`,
        p,
        w,
        worked(
          [
            step(
              "Know which primes to test",
              "确定要试的质数",
              `Each number is less than $11^2 = 121$, so a composite one has a prime factor of $2$, $3$, $5$ or $7$.`,
              `每个数都小于 $11^2 = 121$，所以合数一定有质因数 $2$、$3$、$5$ 或 $7$。`,
            ),
            step(
              "Test the numbers",
              "逐个检验",
              `$${w.map(split).join("$, $")}$, but $${p}$ is not divisible by $2$, $3$, $5$ or $7$.`,
              `$${w.map(split).join("$，$")}$，而 $${p}$ 不能被 $2$、$3$、$5$、$7$ 整除。`,
            ),
          ],
          t(
            `$${p} \\div 3$, $${p} \\div 7$ and the others all leave remainders, so $${p}$ has only the factors $1$ and $${p}$.`,
            `$${p} \\div 3$、$${p} \\div 7$ 等都有余数，所以 $${p}$ 只有因数 $1$ 和 $${p}$。`,
          ),
          w.map((v) => t(`$${split(v)}$, so it is composite.`, `$${split(v)}$，所以它是合数。`)),
        ),
      );
    const nums = Array.from({ length: 10 }, (_, i) => lo + i);
    const isP = (v: number) => sp(v) === v;
    const primes = nums.filter(isP);
    const cands = nums.filter((v) => v % 2 !== 0 && v % 5 !== 0);
    const odd = cands.filter((v) => !isP(v));
    const more = (k: number) =>
      odd[k - 1] === undefined
        ? t(`Only $${count}$ numbers here are prime: $${primes.join(", ")}$.`, `这里只有 $${count}$ 个质数：$${primes.join("$、$")}$。`)
        : t(
            `This counts ${k === 1 ? "a composite number" : `$${k}$ composite numbers`} as prime; for instance $${split(odd[k - 1]!)}$.`,
            `这里把 $${k}$ 个合数当成了质数；例如 $${split(odd[k - 1]!)}$。`,
          );
    return ask(
      rng,
      `How many prime numbers are there from $${lo}$ through $${lo + 9}$?`,
      `从 $${lo}$ 到 $${lo + 9}$ 有多少个质数？`,
      count,
      [count + 1, count + 2, count + 3],
      worked(
        [
          step(
            "Remove the easy composites",
            "去掉明显的合数",
            `The even numbers and the multiples of $5$ are composite here, which leaves $${cands.join(", ")}$.`,
            `这里的偶数和 $5$ 的倍数都是合数，剩下 $${cands.join("$、$")}$。`,
          ),
          step(
            "Test by 3 and 7",
            "用 3 和 7 检验",
            odd.length === 0
              ? `Every number is less than $100$, so testing $3$ and $7$ is enough, and none of these is divisible by either.`
              : `Every number is less than $100$, so testing $3$ and $7$ is enough: $${odd.map(split).join("$, $")}$.`,
            odd.length === 0
              ? `每个数都小于 $100$，只需试 $3$ 和 $7$，这些数都不能被它们整除。`
              : `每个数都小于 $100$，只需试 $3$ 和 $7$：$${odd.map(split).join("$，$")}$。`,
          ),
          step(
            "Count",
            "计数",
            `The primes are $${primes.join(", ")}$, which makes $${count}$.`,
            `质数是 $${primes.join("$、$")}$，共 $${count}$ 个。`,
          ),
        ],
        t(
          `Each of $${primes.join(", ")}$ leaves a remainder when divided by $2$, $3$, $5$ and $7$, and $10^2 = 100$ is more than $${lo + 9}$.`,
          `$${primes.join("$、$")}$ 除以 $2$、$3$、$5$、$7$ 都有余数，而 $10^2 = 100$ 大于 $${lo + 9}$。`,
        ),
        [more(1), more(2), more(3)],
      ),
    );
  }),
  spec("Determining Parity", "判断奇偶性", ["parity"], (rng, hard) => {
    const [a, b] = [rng.int(2, 9), rng.int(2, 9)];
    const c = 2 * a + 1;
    if (!hard)
      return ask(
        rng,
        `If $n$ is an odd integer, which of $${c}n + ${2 * b + 1}$, $${c}n + ${2 * b}$, $${c}n$ and $n + ${2 * b}$ must be even?`,
        `若 $n$ 是奇数，$${c}n + ${2 * b + 1}$、$${c}n + ${2 * b}$、$${c}n$ 和 $n + ${2 * b}$ 中哪个一定是偶数？`,
        `${c}n + ${2 * b + 1}`,
        [`${c}n + ${2 * b}`, `${c}n`, `n + ${2 * b}`],
        worked(
          [
            step(
              "Find the parity of the product",
              "判断积的奇偶",
              `$${c}$ and $n$ are both odd, and odd times odd is odd, so $${c}n$ is odd.`,
              `$${c}$ 和 $n$ 都是奇数，奇数乘奇数是奇数，所以 $${c}n$ 是奇数。`,
            ),
            step(
              "Add the constant",
              "加上常数",
              `$${2 * b + 1}$ is odd, and odd plus odd is even, so $${c}n + ${2 * b + 1}$ is even.`,
              `$${2 * b + 1}$ 是奇数，奇数加奇数是偶数，所以 $${c}n + ${2 * b + 1}$ 是偶数。`,
            ),
          ],
          t(
            `With $n = 1$: $${c} + ${2 * b + 1} = ${c + 2 * b + 1}$ is even, while $${c + 2 * b}$, $${c}$ and $${1 + 2 * b}$ are odd.`,
            `取 $n = 1$：$${c} + ${2 * b + 1} = ${c + 2 * b + 1}$ 是偶数，而 $${c + 2 * b}$、$${c}$、$${1 + 2 * b}$ 都是奇数。`,
          ),
          [
            t(`$${c}n$ is odd and $${2 * b}$ is even; odd plus even is odd.`, `$${c}n$ 是奇数，$${2 * b}$ 是偶数；奇数加偶数是奇数。`),
            t(`Odd times odd is odd.`, `奇数乘奇数是奇数。`),
            t(`$n$ is odd and $${2 * b}$ is even; odd plus even is odd.`, `$n$ 是奇数，$${2 * b}$ 是偶数；奇数加偶数是奇数。`),
          ],
        ),
      );
    return ask(
      rng,
      `If $m$ is even and $n$ is odd, which of $m + ${c}n^{${b}}$, $mn + ${2 * a}$, $${c}m$ and $n + ${c}$ must be odd?`,
      `若 $m$ 是偶数、$n$ 是奇数，$m + ${c}n^{${b}}$、$mn + ${2 * a}$、$${c}m$ 和 $n + ${c}$ 中哪个一定是奇数？`,
      `m + ${c}n^{${b}}`,
      [`mn + ${2 * a}`, `${c}m`, `n + ${c}`],
      worked(
        [
          step(
            "Find the parity of the power",
            "判断幂的奇偶",
            `A product of odd numbers is odd, so $n^{${b}}$ is odd, and $${c}n^{${b}}$ is odd too.`,
            `奇数的积是奇数，所以 $n^{${b}}$ 是奇数，$${c}n^{${b}}$ 也是奇数。`,
          ),
          step(
            "Add m",
            "加上 m",
            `$m$ is even, and even plus odd is odd, so $m + ${c}n^{${b}}$ is odd.`,
            `$m$ 是偶数，偶数加奇数是奇数，所以 $m + ${c}n^{${b}}$ 是奇数。`,
          ),
        ],
        t(
          `With $m = 2$ and $n = 1$: $2 + ${c} = ${2 + c}$ is odd, while $2 + ${2 * a} = ${2 + 2 * a}$, $${2 * c}$ and $${1 + c}$ are even.`,
          `取 $m = 2$，$n = 1$：$2 + ${c} = ${2 + c}$ 是奇数，而 $2 + ${2 * a} = ${2 + 2 * a}$、$${2 * c}$、$${1 + c}$ 都是偶数。`,
        ),
        [
          t(`$m$ is even, so $mn$ is even, and even plus $${2 * a}$ is even.`, `$m$ 是偶数，所以 $mn$ 是偶数，再加 $${2 * a}$ 仍是偶数。`),
          t(`Any number times the even number $m$ is even.`, `任何数乘偶数 $m$ 都是偶数。`),
          t(`$n$ and $${c}$ are both odd, and odd plus odd is even.`, `$n$ 和 $${c}$ 都是奇数，奇数加奇数是偶数。`),
        ],
      ),
    );
  }),
  spec(
    "Identifying Irrational Numbers",
    "识别无理数",
    ["classifying-square-roots-and-cube-roots-as-rational-or-irrational"],
    (rng, hard) => {
      const [k, r, c] = [rng.int(2, 12), rng.pick([2, 3, 5, 6, 7, 10]), rng.int(2, 6)];
      if (!hard) {
        const s = Math.floor(Math.sqrt(k * k * r));
        return ask(
          rng,
          `Which of $\\sqrt{${k * k * r}}$, $\\sqrt{${k * k}}$, $\\frac{${k}}{${r}}$ and $\\sqrt[3]{${k ** 3}}$ is irrational?`,
          `$\\sqrt{${k * k * r}}$、$\\sqrt{${k * k}}$、$\\frac{${k}}{${r}}$ 和 $\\sqrt[3]{${k ** 3}}$ 中哪个是无理数？`,
          `\\sqrt{${k * k * r}}`,
          [`\\sqrt{${k * k}}`, `\\frac{${k}}{${r}}`, `\\sqrt[3]{${k ** 3}}`],
          worked(
            [
              step(
                "Simplify each number",
                "化简每个数",
                `$\\sqrt{${k * k}} = ${k}$, $\\sqrt[3]{${k ** 3}} = ${k}$ and $\\frac{${k}}{${r}}$ is a fraction of integers, so these three are rational.`,
                `$\\sqrt{${k * k}} = ${k}$，$\\sqrt[3]{${k ** 3}} = ${k}$，$\\frac{${k}}{${r}}$ 是整数之比，所以这三个都是有理数。`,
              ),
              step(
                "Look at the last root",
                "看剩下的根",
                `$\\sqrt{${k * k * r}} = ${k}\\sqrt{${r}}$, and $${r}$ is not a perfect square, so $\\sqrt{${r}}$ and $${k}\\sqrt{${r}}$ are irrational.`,
                `$\\sqrt{${k * k * r}} = ${k}\\sqrt{${r}}$，而 $${r}$ 不是完全平方数，所以 $\\sqrt{${r}}$ 和 $${k}\\sqrt{${r}}$ 都是无理数。`,
              ),
            ],
            t(
              `$${k * k * r}$ lies strictly between the squares $${s}^2 = ${s * s}$ and $${s + 1}^2 = ${(s + 1) ** 2}$, so it is not a perfect square.`,
              `$${k * k * r}$ 严格介于平方数 $${s}^2 = ${s * s}$ 与 $${s + 1}^2 = ${(s + 1) ** 2}$ 之间，所以不是完全平方数。`,
            ),
            [
              t(`$\\sqrt{${k * k}} = ${k}$, a whole number.`, `$\\sqrt{${k * k}} = ${k}$，是整数。`),
              t(`A fraction of two integers is rational.`, `两个整数之比是有理数。`),
              t(`$\\sqrt[3]{${k ** 3}} = ${k}$, since $${k}^3 = ${k ** 3}$.`, `$\\sqrt[3]{${k ** 3}} = ${k}$，因为 $${k}^3 = ${k ** 3}$。`),
            ],
          ),
        );
      }
      return ask(
        rng,
        `Which of $\\sqrt{${r}} \\cdot \\sqrt{${r * c * c}}$, $\\sqrt{${r}} + ${c}$, $${c}\\sqrt{${r}}$ and $\\sqrt{${r}} + \\sqrt{${r * c * c}}$ is rational?`,
        `$\\sqrt{${r}} \\cdot \\sqrt{${r * c * c}}$、$\\sqrt{${r}} + ${c}$、$${c}\\sqrt{${r}}$ 和 $\\sqrt{${r}} + \\sqrt{${r * c * c}}$ 中哪个是有理数？`,
        `\\sqrt{${r}} \\cdot \\sqrt{${r * c * c}}`,
        [`\\sqrt{${r}} + ${c}`, `${c}\\sqrt{${r}}`, `\\sqrt{${r}} + \\sqrt{${r * c * c}}`],
        worked(
          [
            step(
              "Combine the product",
              "合并乘积",
              `$\\sqrt{${r}} \\cdot \\sqrt{${r * c * c}} = \\sqrt{${r} \\cdot ${r * c * c}} = \\sqrt{${r * r * c * c}}$.`,
              `$\\sqrt{${r}} \\cdot \\sqrt{${r * c * c}} = \\sqrt{${r} \\cdot ${r * c * c}} = \\sqrt{${r * r * c * c}}$。`,
            ),
            step(
              "Take the root",
              "开方",
              `$${r * r * c * c} = ${r * c}^2$, so the product is $${r * c}$, a whole number.`,
              `$${r * r * c * c} = ${r * c}^2$，所以乘积是整数 $${r * c}$。`,
            ),
          ],
          t(
            `$${r * c}^2 = ${r * r * c * c}$, and $\\sqrt{${r}}\\sqrt{${r * c * c}} = \\sqrt{${r}} \\cdot ${c}\\sqrt{${r}} = ${c} \\cdot ${r}$.`,
            `$${r * c}^2 = ${r * r * c * c}$，且 $\\sqrt{${r}}\\sqrt{${r * c * c}} = \\sqrt{${r}} \\cdot ${c}\\sqrt{${r}} = ${c} \\cdot ${r}$。`,
          ),
          [
            t(
              `$\\sqrt{${r}}$ is irrational, and an irrational number plus a whole number is irrational.`,
              `$\\sqrt{${r}}$ 是无理数，无理数加整数仍是无理数。`,
            ),
            t(`A nonzero whole number times the irrational $\\sqrt{${r}}$ is irrational.`, `非零整数乘无理数 $\\sqrt{${r}}$ 仍是无理数。`),
            t(
              `$\\sqrt{${r * c * c}} = ${c}\\sqrt{${r}}$, so the sum is $${c + 1}\\sqrt{${r}}$, which is irrational.`,
              `$\\sqrt{${r * c * c}} = ${c}\\sqrt{${r}}$，所以和是 $${c + 1}\\sqrt{${r}}$，是无理数。`,
            ),
          ],
        ),
      );
    },
  ),
  spec("Using Properties of Consecutive Integers", "运用连续整数的性质", ["consecutive-integer-problems"], (rng, hard) => {
    const n = rng.int(5, 60);
    if (!hard)
      return ask(
        rng,
        `The sum of three consecutive integers is $${3 * n + 3}$. What is the greatest of the three?`,
        `三个连续整数之和是 $${3 * n + 3}$。其中最大的是多少？`,
        n + 2,
        [n, n + 1, n + 3, n + 4],
        worked(
          [
            step(
              "Name the integers",
              "设出整数",
              `Call the middle one $m$; the three are $m - 1$, $m$ and $m + 1$, whose sum is $3m$.`,
              `设中间的数为 $m$；三个数是 $m - 1$、$m$、$m + 1$，和为 $3m$。`,
            ),
            step("Solve", "求解", `$3m = ${3 * n + 3}$, so $m = ${n + 1}$.`, `$3m = ${3 * n + 3}$，所以 $m = ${n + 1}$。`),
            step("Take the greatest", "取最大的数", `The greatest is $m + 1 = ${n + 2}$.`, `最大的是 $m + 1 = ${n + 2}$。`),
          ],
          t(`$${n} + ${n + 1} + ${n + 2} = ${3 * n + 3}$.`, `$${n} + ${n + 1} + ${n + 2} = ${3 * n + 3}$。`),
          [
            t(`$${n}$ is the least of the three.`, `$${n}$ 是三个数中最小的。`),
            t(`$${n + 1}$ is the middle one, the sum divided by $3$.`, `$${n + 1}$ 是中间的数，即和除以 $3$。`),
            t(
              `Then the integers would be $${n + 1}$, $${n + 2}$, $${n + 3}$, whose sum is $${3 * n + 6}$.`,
              `那样三个数是 $${n + 1}$、$${n + 2}$、$${n + 3}$，和为 $${3 * n + 6}$。`,
            ),
            t(
              `Then the integers would be $${n + 2}$, $${n + 3}$, $${n + 4}$, whose sum is $${3 * n + 9}$.`,
              `那样三个数是 $${n + 2}$、$${n + 3}$、$${n + 4}$，和为 $${3 * n + 9}$。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `The sum of four consecutive even integers is $${4 * (2 * n) + 12}$. What is the least of the four?`,
      `四个连续偶数之和是 $${4 * (2 * n) + 12}$。其中最小的是多少？`,
      2 * n,
      [2 * n + 2, 2 * n + 3, 2 * n + 6, 2 * n - 2],
      worked(
        [
          step(
            "Name the integers",
            "设出整数",
            `Consecutive even integers differ by $2$: call them $x$, $x + 2$, $x + 4$ and $x + 6$, whose sum is $4x + 12$.`,
            `连续偶数相差 $2$：设为 $x$、$x + 2$、$x + 4$、$x + 6$，和为 $4x + 12$。`,
          ),
          step(
            "Solve",
            "求解",
            `$4x + 12 = ${8 * n + 12}$, so $4x = ${8 * n}$ and $x = ${2 * n}$.`,
            `$4x + 12 = ${8 * n + 12}$，所以 $4x = ${8 * n}$，$x = ${2 * n}$。`,
          ),
        ],
        t(
          `$${2 * n} + ${2 * n + 2} + ${2 * n + 4} + ${2 * n + 6} = ${8 * n + 12}$.`,
          `$${2 * n} + ${2 * n + 2} + ${2 * n + 4} + ${2 * n + 6} = ${8 * n + 12}$。`,
        ),
        [
          t(`$${2 * n + 2}$ is the second of the four.`, `$${2 * n + 2}$ 是第二个数。`),
          t(`$${2 * n + 3}$ is odd, and the integers are even.`, `$${2 * n + 3}$ 是奇数，而这些数都是偶数。`),
          t(`$${2 * n + 6}$ is the greatest of the four, not the least.`, `$${2 * n + 6}$ 是四个数中最大的，不是最小的。`),
          t(`Starting at $${2 * n - 2}$ gives a sum of $${8 * n + 4}$.`, `从 $${2 * n - 2}$ 开始，和是 $${8 * n + 4}$。`),
        ],
      ),
    );
  }),
  spec("Identifying True Statements About Integers", "判断关于整数的命题", ["comparing-quantities-under-constraints"], (rng, hard) => {
    const [_a, _b] = [rng.int(2, 9), rng.int(2, 9)];
    const c = rng.int(10, 40);
    if (!hard) {
      const pair = t(
        `$x = ${c + 1}, y = ${c}$ and $x = ${c + 2}, y = ${c - 1}$ both fit`,
        `$x = ${c + 1}, y = ${c}$ 与 $x = ${c + 2}, y = ${c - 1}$ 都符合`,
      );
      return words(
        rng,
        t(
          `If $x$ and $y$ are positive integers with $x > y$ and $x + y = ${2 * c + 1}$, which statement must be true?`,
          `若 $x$、$y$ 是正整数，$x > y$，且 $x + y = ${2 * c + 1}$，哪个说法一定正确？`,
        ),
        t(`$x$ is greater than $${c}$.`, `$x$ 大于 $${c}$。`),
        [t(`$y$ is greater than $${c}$.`, `$y$ 大于 $${c}$。`), t(`$x$ is even.`, `$x$ 是偶数。`), t(`$y$ is odd.`, `$y$ 是奇数。`)],
        worked(
          [
            step(
              "Compare x with half the sum",
              "把 x 与和的一半比较",
              `Since $x > y$, $2x > x + y = ${2 * c + 1}$, so $x > ${c}.5$.`,
              `因为 $x > y$，$2x > x + y = ${2 * c + 1}$，所以 $x > ${c}.5$。`,
            ),
            step(
              "Use whole numbers",
              "利用整数",
              `$x$ is an integer, so $x \\ge ${c + 1}$, which is greater than $${c}$.`,
              `$x$ 是整数，所以 $x \\ge ${c + 1}$，大于 $${c}$。`,
            ),
          ],
          t(
            `If $x \\le ${c}$, then $y < x \\le ${c}$ and the sum would be less than $${2 * c}$, not $${2 * c + 1}$.`,
            `若 $x \\le ${c}$，则 $y < x \\le ${c}$，和会小于 $${2 * c}$，而不是 $${2 * c + 1}$。`,
          ),
          [
            t(
              `$y$ is less than $x$, so $y$ is less than half of $${2 * c + 1}$, at most $${c}$.`,
              `$y$ 小于 $x$，所以 $y$ 小于 $${2 * c + 1}$ 的一半，至多是 $${c}$。`,
            ),
            t(`${pair.en}, and $x$ is odd in one and even in the other.`, `${pair["zh-CN"]}，其中 $x$ 一个是奇数一个是偶数。`),
            t(`${pair.en}, and $y$ is even in one and odd in the other.`, `${pair["zh-CN"]}，其中 $y$ 一个是偶数一个是奇数。`),
          ],
        ),
      );
    }
    // Each pair shares a factor, so the least common multiple is less than the product.
    const [u0, v0, l0] = rng.pick([
      [4, 6, 12],
      [4, 10, 20],
      [6, 8, 24],
      [6, 9, 18],
      [6, 10, 30],
      [8, 12, 24],
      [9, 12, 36],
      [10, 15, 30],
      [12, 18, 36],
    ] as const);
    const scale = rng.int(1, 4);
    const [u, v, l] = [u0 * scale, v0 * scale, l0 * scale];
    const f = gcd(u, v);
    return words(
      rng,
      t(
        `If $n$ is a positive integer divisible by both $${u}$ and $${v}$, which statement must be true?`,
        `若正整数 $n$ 同时能被 $${u}$ 和 $${v}$ 整除，哪个说法一定正确？`,
      ),
      t(`$n$ is divisible by $${l}$.`, `$n$ 能被 $${l}$ 整除。`),
      [
        t(`$n$ is divisible by $${u * v}$.`, `$n$ 能被 $${u * v}$ 整除。`),
        t(`$n$ equals $${l}$.`, `$n$ 等于 $${l}$。`),
        t(`$n$ is divisible by $${u + v}$.`, `$n$ 能被 $${u + v}$ 整除。`),
      ],
      worked(
        [
          step(
            "Read the condition",
            "理解条件",
            `$n$ is a multiple of both $${u}$ and $${v}$, so it is a common multiple.`,
            `$n$ 同时是 $${u}$ 和 $${v}$ 的倍数，所以是它们的公倍数。`,
          ),
          step(
            "Find the least common multiple",
            "求最小公倍数",
            `$${u}$ and $${v}$ share the factor $${f}$, so their least common multiple is $\\frac{${u} \\cdot ${v}}{${f}} = ${l}$.`,
            `$${u}$ 和 $${v}$ 的最大公因数是 $${f}$，所以最小公倍数是 $\\frac{${u} \\cdot ${v}}{${f}} = ${l}$。`,
          ),
          step(
            "Use it",
            "应用",
            `Every common multiple is a multiple of the least one, so $n$ is divisible by $${l}$.`,
            `每个公倍数都是最小公倍数的倍数，所以 $n$ 能被 $${l}$ 整除。`,
          ),
        ],
        t(
          `$n = ${l}$ and $n = ${2 * l}$ are both divisible by $${u}$ and $${v}$, and both are divisible by $${l}$.`,
          `$n = ${l}$ 和 $n = ${2 * l}$ 都能被 $${u}$ 和 $${v}$ 整除，也都能被 $${l}$ 整除。`,
        ),
        [
          t(
            `$n = ${l}$ is divisible by $${u}$ and $${v}$ but not by the larger number $${u * v}$.`,
            `$n = ${l}$ 能被 $${u}$ 和 $${v}$ 整除，却不能被更大的 $${u * v}$ 整除。`,
          ),
          t(`$n$ could also be $${2 * l}$, which is divisible by both.`, `$n$ 也可以是 $${2 * l}$，它同样能被两数整除。`),
          t(
            `$n = ${l}$ fits the condition, and $${l} \\div ${u + v}$ is not a whole number.`,
            `$n = ${l}$ 符合条件，而 $${l} \\div ${u + v}$ 不是整数。`,
          ),
        ],
      ),
    );
  }),
  spec(
    "Simplifying Expressions With the Imaginary Unit",
    "化简含虚数单位的式子",
    ["cyclic-property-of-the-imaginary-unit"],
    (rng, hard) => {
      const n = rng.int(5, 80);
      const vals = ["1", "i", "-1", "-i"];
      const [a, b] = [rng.int(2, 9), rng.int(2, 9)];
      if (!hard) {
        const [q4, r4] = [Math.floor(n / 4), n % 4];
        const v = vals[r4]!;
        return ask(
          rng,
          `What is the value of $i^{${n}}$?`,
          `$i^{${n}}$ 的值是多少？`,
          vals[n % 4]!,
          vals.filter((_, k) => k !== n % 4),
          worked(
            [
              step(
                "Know the cycle",
                "记住循环",
                `$i^1 = i$, $i^2 = -1$, $i^3 = -i$ and $i^4 = 1$, and then the powers repeat every $4$.`,
                `$i^1 = i$，$i^2 = -1$，$i^3 = -i$，$i^4 = 1$，之后每 $4$ 次重复。`,
              ),
              step("Divide the exponent by 4", "指数除以 4", `$${n} = 4(${q4}) + ${r4}$.`, `$${n} = 4(${q4}) + ${r4}$。`),
              step(
                "Use the remainder",
                "利用余数",
                r4 === 0
                  ? `$i^{${n}} = (i^4)^{${q4}} = 1^{${q4}} = 1$.`
                  : `$i^{${n}} = (i^4)^{${q4}} \\cdot i^{${r4}} = 1 \\cdot i^{${r4}} = ${v}$.`,
                r4 === 0
                  ? `$i^{${n}} = (i^4)^{${q4}} = 1^{${q4}} = 1$。`
                  : `$i^{${n}} = (i^4)^{${q4}} \\cdot i^{${r4}} = 1 \\cdot i^{${r4}} = ${v}$。`,
              ),
            ],
            t(
              `$i^{${4 * q4}} = 1$, and counting on ${r4 === 0 ? "no more steps" : `$${r4}$ more step${r4 === 1 ? "" : "s"}`} around $1, i, -1, -i$ lands on $${v}$.`,
              `$i^{${4 * q4}} = 1$，再沿 $1, i, -1, -i$ 往后数 $${r4}$ 步，落在 $${v}$。`,
            ),
            vals
              .map((w, k) => [w, k] as const)
              .filter(([, k]) => k !== n % 4)
              .map(([w, k]) =>
                t(
                  `$${w}$ is $i^{${k === 0 ? 4 : k}}$, for a remainder of $${k}$; $${n}$ leaves a remainder of $${r4}$.`,
                  `$${w}$ 是 $i^{${k === 0 ? 4 : k}}$，对应余数 $${k}$；而 $${n}$ 除以 $4$ 余 $${r4}$。`,
                ),
              ),
          ),
        );
      }
      return ask(
        rng,
        `What is the value of $${a}i^{2} + ${b}i^{4}$?`,
        `$${a}i^{2} + ${b}i^{4}$ 的值是多少？`,
        b - a,
        [a + b, a - b === b - a ? a + b + 1 : a - b, -a - b, a * b],
        worked(
          [
            step(
              "Evaluate the powers",
              "计算幂",
              `$i^2 = -1$ and $i^4 = (i^2)^2 = (-1)^2 = 1$.`,
              `$i^2 = -1$，$i^4 = (i^2)^2 = (-1)^2 = 1$。`,
            ),
            step(
              "Substitute",
              "代入",
              `$${a}(-1) + ${b}(1) = ${-a} + ${b} = ${b - a}$.`,
              `$${a}(-1) + ${b}(1) = ${-a} + ${b} = ${b - a}$。`,
            ),
          ],
          t(
            `$${a}i^{2} = ${-a}$ is real and $${b}i^{4} = ${b}$ is real, and their sum is $${b - a}$.`,
            `$${a}i^{2} = ${-a}$ 是实数，$${b}i^{4} = ${b}$ 是实数，和为 $${b - a}$。`,
          ),
          [
            t(`This treats $i^2$ as $1$; $i^2 = -1$.`, `这里把 $i^2$ 当成了 $1$；$i^2 = -1$。`),
            a - b === b - a
              ? t(`The value is $-${a} + ${b} = 0$.`, `值是 $-${a} + ${b} = 0$。`)
              : t(`This swaps the values: $i^2 = -1$ and $i^4 = 1$.`, `这里把两个值弄反了：$i^2 = -1$，$i^4 = 1$。`),
            t(`This treats $i^4$ as $-1$; $i^4 = (-1)^2 = 1$.`, `这里把 $i^4$ 当成了 $-1$；$i^4 = (-1)^2 = 1$。`),
            t(`This multiplies the coefficients; the two terms add.`, `这里把系数相乘了；两项应相加。`),
          ],
        ),
      );
    },
  ),
  spec("Computing With Complex Numbers", "复数运算", ["cyclic-property-of-the-imaginary-unit"], (rng, hard) => {
    const [a, b, c, d] = four(rng, 1, 9);
    const k = rng.int(2, 5);
    if (!hard)
      return ask(
        rng,
        `What is $(${cplx(a, b)}) + (${cplx(c, -d)})$?`,
        `$(${cplx(a, b)}) + (${cplx(c, -d)})$ 等于什么？`,
        cplx(a + c, b - d),
        [cplx(a + c, b + d), cplx(a - c, b - d), im(a + c + b - d || a + c + b + d), cplx(a + c + 1, b - d)],
        worked(
          [
            step("Add the real parts", "实部相加", `$${a} + ${c} = ${a + c}$.`, `$${a} + ${c} = ${a + c}$。`),
            step(
              "Add the imaginary parts",
              "虚部相加",
              `$${im(b)} - ${im(d)} = ${im(b - d).replace(/^0i$/, "0")}$.`,
              `$${im(b)} - ${im(d)} = ${im(b - d).replace(/^0i$/, "0")}$。`,
            ),
          ],
          t(
            `Subtracting $(${cplx(c, -d)})$ from $${cplx(a + c, b - d)}$ gives back $${cplx(a, b)}$.`,
            `$${cplx(a + c, b - d)}$ 减去 $(${cplx(c, -d)})$ 又得到 $${cplx(a, b)}$。`,
          ),
          [
            t(`This adds $${im(d)}$; the second number has $-${im(d)}$.`, `这里加上了 $${im(d)}$；第二个数是 $-${im(d)}$。`),
            t(`This subtracts the real parts; they add.`, `这里把实部相减了；应当相加。`),
            t(
              `This puts the real and imaginary parts into one term; they are unlike terms and stay apart.`,
              `这里把实部和虚部合成了一项；它们不是同类项，要分开。`,
            ),
            t(`The real part is one too large; $${a} + ${c} = ${a + c}$.`, `实部多了 $1$；$${a} + ${c} = ${a + c}$。`),
          ],
        ),
      );
    return ask(
      rng,
      `What is $${k}(${cplx(a, b)}) - (${cplx(c, -d)})$?`,
      `$${k}(${cplx(a, b)}) - (${cplx(c, -d)})$ 等于什么？`,
      cplx(k * a - c, k * b + d),
      [cplx(k * a - c, k * b - d), cplx(k * a + c, k * b + d), cplx(a - c, b + d), cplx(k * a - c + 1, k * b + d)],
      worked(
        [
          step(
            `Distribute the ${k}`,
            `分配 ${k}`,
            `$${k}(${cplx(a, b)}) = ${cplx(k * a, k * b)}$.`,
            `$${k}(${cplx(a, b)}) = ${cplx(k * a, k * b)}$。`,
          ),
          step(
            "Distribute the minus sign",
            "去括号变号",
            `$-(${cplx(c, -d)}) = ${cplx(-c, d)}$.`,
            `$-(${cplx(c, -d)}) = ${cplx(-c, d)}$。`,
          ),
          step(
            "Combine",
            "合并",
            `$${k * a} - ${c} = ${k * a - c}$ and $${im(k * b)} + ${im(d)} = ${im(k * b + d)}$, so the result is $${cplx(k * a - c, k * b + d)}$.`,
            `$${k * a} - ${c} = ${k * a - c}$，$${im(k * b)} + ${im(d)} = ${im(k * b + d)}$，所以结果是 $${cplx(k * a - c, k * b + d)}$。`,
          ),
        ],
        t(
          `Adding $(${cplx(c, -d)})$ back to $${cplx(k * a - c, k * b + d)}$ gives $${cplx(k * a, k * b)}$, which is $${k}(${cplx(a, b)})$.`,
          `$${cplx(k * a - c, k * b + d)}$ 加回 $(${cplx(c, -d)})$ 得 $${cplx(k * a, k * b)}$，正是 $${k}(${cplx(a, b)})$。`,
        ),
        [
          t(
            `This subtracts $${im(d)}$; subtracting $-${im(d)}$ adds $${im(d)}$.`,
            `这里减去了 $${im(d)}$；减去 $-${im(d)}$ 就是加上 $${im(d)}$。`,
          ),
          t(`This adds $${c}$; the minus sign applies to the real part $${c}$ too.`, `这里加上了 $${c}$；负号对实部 $${c}$ 同样适用。`),
          t(`This forgets to multiply the first number by $${k}$.`, `这里忘了把第一个数乘以 $${k}$。`),
          t(`The real part is one too large; $${k * a} - ${c} = ${k * a - c}$.`, `实部多了 $1$；$${k * a} - ${c} = ${k * a - c}$。`),
        ],
      ),
    );
  }),
  spec("Multiplying Complex Numbers", "复数乘法", ["multiplying-binomials"], (rng, hard) => {
    const [a, b, c, d] = four(rng, 1, 9);
    if (!hard)
      return ask(
        rng,
        `What is $${im(a)}(${cplx(c, d)})$?`,
        `$${im(a)}(${cplx(c, d)})$ 等于什么？`,
        cplx(-a * d, a * c),
        [cplx(a * d, a * c), im(a * c), cplx(a * c, a * d), cplx(-a * d, a * d), cplx(-a * d + 1, a * c), cplx(a * d, a * c + 1)],
        worked(
          [
            step(
              "Distribute",
              "分配",
              `$${im(a)} \\cdot ${c} = ${im(a * c)}$ and $${im(a)} \\cdot ${im(d)} = ${a * d}i^2$.`,
              `$${im(a)} \\cdot ${c} = ${im(a * c)}$，$${im(a)} \\cdot ${im(d)} = ${a * d}i^2$。`,
            ),
            step(
              "Use i squared",
              "利用 i 的平方",
              `$i^2 = -1$, so $${a * d}i^2 = ${-a * d}$.`,
              `$i^2 = -1$，所以 $${a * d}i^2 = ${-a * d}$。`,
            ),
            step("Write it in standard form", "写成标准形式", `$${cplx(-a * d, a * c)}$.`, `$${cplx(-a * d, a * c)}$。`),
          ],
          t(
            `The sizes agree: $${a}\\sqrt{${c * c + d * d}}$ for the factors and $\\sqrt{${a * a * d * d} + ${a * a * c * c}} = \\sqrt{${a * a * (c * c + d * d)}}$ for the product.`,
            `模相符：两个因数的模之积是 $${a}\\sqrt{${c * c + d * d}}$，积的模是 $\\sqrt{${a * a * d * d} + ${a * a * c * c}} = \\sqrt{${a * a * (c * c + d * d)}}$。`,
          ),
          [
            t(`This treats $i^2$ as $1$; $${a * d}i^2 = ${-a * d}$.`, `这里把 $i^2$ 当成了 $1$；$${a * d}i^2 = ${-a * d}$。`),
            t(`This drops the $${a * d}i^2$ term.`, `这里漏掉了 $${a * d}i^2$ 这一项。`),
            t(
              `This swaps the parts: $${im(a * c)}$ is imaginary and $${a * d}i^2$ is the real part.`,
              `这里把两部分弄反了：$${im(a * c)}$ 是虚部，$${a * d}i^2$ 才是实部。`,
            ),
            t(
              `The imaginary part is $${a} \\cdot ${c} = ${a * c}$, from $${im(a)} \\cdot ${c}$.`,
              `虚部是 $${a} \\cdot ${c} = ${a * c}$，来自 $${im(a)} \\cdot ${c}$。`,
            ),
            t(`The real part is $${-a * d}$; this is one more.`, `实部是 $${-a * d}$；这里多了 $1$。`),
            t(`This treats $i^2$ as $1$ and makes the imaginary part one too large.`, `这里把 $i^2$ 当成了 $1$，虚部也多了 $1$。`),
          ],
        ),
      );
    const [re, imv] = [a * c - b * d, a * d + b * c];
    return ask(
      rng,
      `What is $(${cplx(a, b)})(${cplx(c, d)})$?`,
      `$(${cplx(a, b)})(${cplx(c, d)})$ 等于什么？`,
      cplx(a * c - b * d, a * d + b * c),
      [cplx(a * c + b * d, a * d + b * c), cplx(a * c, b * d), cplx(a * c - b * d, a * d - b * c), cplx(0, a * c - b * d + a * d + b * c)],
      worked(
        [
          step(
            "Expand",
            "展开",
            `$(${cplx(a, b)})(${cplx(c, d)}) = ${a * c} + ${im(a * d)} + ${im(b * c)} + ${b * d}i^2$.`,
            `$(${cplx(a, b)})(${cplx(c, d)}) = ${a * c} + ${im(a * d)} + ${im(b * c)} + ${b * d}i^2$。`,
          ),
          step("Use i squared", "利用 i 的平方", `$${b * d}i^2 = ${-b * d}$.`, `$${b * d}i^2 = ${-b * d}$。`),
          step(
            "Combine like terms",
            "合并同类项",
            `$${a * c} - ${b * d} = ${re}$ and $${im(a * d)} + ${im(b * c)} = ${im(imv)}$, so the product is $${cplx(re, imv)}$.`,
            `$${a * c} - ${b * d} = ${re}$，$${im(a * d)} + ${im(b * c)} = ${im(imv)}$，所以积是 $${cplx(re, imv)}$。`,
          ),
        ],
        t(
          `The squared sizes agree: $(${a * a + b * b})(${c * c + d * d}) = ${(a * a + b * b) * (c * c + d * d)}$ and $${pn(re)}^2 + ${imv}^2 = ${re * re + imv * imv}$.`,
          `模的平方相符：$(${a * a + b * b})(${c * c + d * d}) = ${(a * a + b * b) * (c * c + d * d)}$，而 $${pn(re)}^2 + ${imv}^2 = ${re * re + imv * imv}$。`,
        ),
        [
          t(`This treats $i^2$ as $1$; $${b * d}i^2 = ${-b * d}$.`, `这里把 $i^2$ 当成了 $1$；$${b * d}i^2 = ${-b * d}$。`),
          t(
            `This multiplies only the matching parts and leaves out the cross terms $${im(a * d)}$ and $${im(b * c)}$.`,
            `这里只把对应部分相乘，漏掉了交叉项 $${im(a * d)}$ 和 $${im(b * c)}$。`,
          ),
          t(`This subtracts the cross terms; both are added.`, `这里把交叉项相减了；两者都应相加。`),
          t(`This puts the real and imaginary parts into one term; they are unlike terms.`, `这里把实部和虚部合成了一项；它们不是同类项。`),
        ],
      ),
    );
  }),
  spec("Using Complex Conjugates", "运用共轭复数", ["the-complex-conjugate"], (rng, hard) => {
    const [a, b] = [rng.int(1, 12), rng.int(1, 12)];
    if (!hard)
      return ask(
        rng,
        `What is the complex conjugate of $${cplx(a, b)}$?`,
        `$${cplx(a, b)}$ 的共轭复数是什么？`,
        cplx(a, -b),
        [cplx(-a, b), cplx(-a, -b), cplx(b, a), cplx(b, -a)],
        worked(
          [
            step(
              "Recall the conjugate",
              "回忆共轭复数",
              `The conjugate of $x + yi$ is $x - yi$: the real part stays and the imaginary part changes sign.`,
              `$x + yi$ 的共轭复数是 $x - yi$：实部不变，虚部变号。`,
            ),
            step(
              "Apply it",
              "应用",
              `The conjugate of $${cplx(a, b)}$ is $${cplx(a, -b)}$.`,
              `$${cplx(a, b)}$ 的共轭复数是 $${cplx(a, -b)}$。`,
            ),
          ],
          t(
            `$(${cplx(a, b)}) + (${cplx(a, -b)}) = ${2 * a}$ and $(${cplx(a, b)})(${cplx(a, -b)}) = ${a * a + b * b}$ are both real, as for a number and its conjugate.`,
            `$(${cplx(a, b)}) + (${cplx(a, -b)}) = ${2 * a}$，$(${cplx(a, b)})(${cplx(a, -b)}) = ${a * a + b * b}$，都是实数，符合共轭复数的性质。`,
          ),
          [
            t(`This changes the sign of the real part; only the imaginary part changes.`, `这里改变了实部的符号；应只改变虚部。`),
            t(`This changes both signs; that is the opposite, not the conjugate.`, `这里两个符号都改了；那是相反数，不是共轭复数。`),
            t(`This swaps the real and imaginary parts.`, `这里把实部和虚部交换了。`),
            t(`This swaps the parts as well as changing a sign.`, `这里不仅改了符号，还把两部分交换了。`),
          ],
        ),
      );
    return ask(
      rng,
      `What is $(${cplx(a, b)})(${cplx(a, -b)})$?`,
      `$(${cplx(a, b)})(${cplx(a, -b)})$ 等于什么？`,
      a * a + b * b,
      [a * a - b * b === a * a + b * b ? 1 : a * a - b * b, cplx(a * a, b * b), a + b, 2 * a * b + 1],
      worked(
        [
          step(
            "Expand",
            "展开",
            `$(${cplx(a, b)})(${cplx(a, -b)}) = ${a * a} - ${im(a * b)} + ${im(a * b)} - ${b * b}i^2$.`,
            `$(${cplx(a, b)})(${cplx(a, -b)}) = ${a * a} - ${im(a * b)} + ${im(a * b)} - ${b * b}i^2$。`,
          ),
          step("Cancel the middle terms", "消去中间项", `$-${im(a * b)} + ${im(a * b)} = 0$.`, `$-${im(a * b)} + ${im(a * b)} = 0$。`),
          step(
            "Use i squared",
            "利用 i 的平方",
            `$-${b * b}i^2 = ${b * b}$, so the product is $${a * a} + ${b * b} = ${a * a + b * b}$.`,
            `$-${b * b}i^2 = ${b * b}$，所以积是 $${a * a} + ${b * b} = ${a * a + b * b}$。`,
          ),
        ],
        t(
          `A number times its conjugate is $x^2 + y^2$: here $${a}^2 + ${b}^2 = ${a * a + b * b}$.`,
          `一个复数乘它的共轭等于 $x^2 + y^2$：这里 $${a}^2 + ${b}^2 = ${a * a + b * b}$。`,
        ),
        [
          t(
            `This treats $-${b * b}i^2$ as $-${b * b}$; since $i^2 = -1$, it is $+${b * b}$.`,
            `这里把 $-${b * b}i^2$ 当成了 $-${b * b}$；因为 $i^2 = -1$，它是 $+${b * b}$。`,
          ),
          t(`$${b * b}i^2$ is real, not imaginary, and the middle terms cancel.`, `$${b * b}i^2$ 是实数，不是虚数，而中间项相互抵消。`),
          t(`This adds the parts instead of multiplying.`, `这里把各部分相加了，而不是相乘。`),
          t(
            `The middle terms $-${im(a * b)}$ and $+${im(a * b)}$ cancel; nothing of $${2 * a * b}$ is left.`,
            `中间项 $-${im(a * b)}$ 与 $+${im(a * b)}$ 相互抵消；不会留下 $${2 * a * b}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Dividing Complex Numbers", "复数除法", ["the-complex-conjugate"], (rng, hard) => {
    const [a, b, n] = [rng.int(1, 9), rng.int(1, 9), rng.int(2, 9)];
    const [p, q] = [rng.int(1, 6), rng.int(1, 6)];
    const num = [a * p - b * q, a * q + b * p] as const;
    if (!hard)
      return ask(
        rng,
        `What is $\\frac{${n * a} + ${n * b}i}{${n}}$?`,
        `$\\frac{${n * a} + ${n * b}i}{${n}}$ 等于什么？`,
        cplx(a, b),
        [cplx(n * a, b), cplx(a, n * b), cplx(a + 1, b), cplx(a, b + 1)],
        worked(
          [
            step(
              "Split the fraction",
              "拆分分数",
              `$\\frac{${n * a} + ${n * b}i}{${n}} = \\frac{${n * a}}{${n}} + \\frac{${n * b}}{${n}}i$.`,
              `$\\frac{${n * a} + ${n * b}i}{${n}} = \\frac{${n * a}}{${n}} + \\frac{${n * b}}{${n}}i$。`,
            ),
            step(
              "Divide each part",
              "分别相除",
              `$${n * a} \\div ${n} = ${a}$ and $${n * b} \\div ${n} = ${b}$, giving $${cplx(a, b)}$.`,
              `$${n * a} \\div ${n} = ${a}$，$${n * b} \\div ${n} = ${b}$，得 $${cplx(a, b)}$。`,
            ),
          ],
          t(`$${n}(${cplx(a, b)}) = ${n * a} + ${n * b}i$.`, `$${n}(${cplx(a, b)}) = ${n * a} + ${n * b}i$。`),
          [
            t(`This divides only the imaginary part by $${n}$.`, `这里只把虚部除以了 $${n}$。`),
            t(`This divides only the real part by $${n}$.`, `这里只把实部除以了 $${n}$。`),
            t(`The real part is $${n * a} \\div ${n} = ${a}$.`, `实部是 $${n * a} \\div ${n} = ${a}$。`),
            t(`The imaginary part is $${n * b} \\div ${n} = ${b}$.`, `虚部是 $${n * b} \\div ${n} = ${b}$。`),
          ],
        ),
      );
    const N = p * p + q * q;
    const times = (x: number, y: number) =>
      t(
        `$(${cplx(x, y)})(${cplx(p, q)}) = ${cplx(x * p - y * q, x * q + y * p)}$, not $${cplx(num[0], num[1])}$.`,
        `$(${cplx(x, y)})(${cplx(p, q)}) = ${cplx(x * p - y * q, x * q + y * p)}$，不是 $${cplx(num[0], num[1])}$。`,
      );
    return ask(
      rng,
      `What is $\\frac{${cplx(num[0], num[1])}}{${cplx(p, q)}}$?`,
      `$\\frac{${cplx(num[0], num[1])}}{${cplx(p, q)}}$ 等于什么？`,
      cplx(a, b),
      [cplx(a, -b), cplx(b, a), cplx(a + 1, b), cplx(a, b + 1)],
      worked(
        [
          step(
            "Multiply by the conjugate",
            "乘以共轭复数",
            `Multiply the top and bottom by $${cplx(p, -q)}$, the conjugate of the denominator.`,
            `分子分母同乘分母的共轭复数 $${cplx(p, -q)}$。`,
          ),
          step(
            "Simplify the denominator",
            "化简分母",
            `$(${cplx(p, q)})(${cplx(p, -q)}) = ${p * p} + ${q * q} = ${N}$.`,
            `$(${cplx(p, q)})(${cplx(p, -q)}) = ${p * p} + ${q * q} = ${N}$。`,
          ),
          step(
            "Simplify the numerator",
            "化简分子",
            `$(${cplx(num[0], num[1])})(${cplx(p, -q)}) = ${cplx(N * a, N * b)}$.`,
            `$(${cplx(num[0], num[1])})(${cplx(p, -q)}) = ${cplx(N * a, N * b)}$。`,
          ),
          step(
            "Divide",
            "相除",
            `$\\frac{${cplx(N * a, N * b)}}{${N}} = ${cplx(a, b)}$.`,
            `$\\frac{${cplx(N * a, N * b)}}{${N}} = ${cplx(a, b)}$。`,
          ),
        ],
        t(
          `$(${cplx(a, b)})(${cplx(p, q)}) = ${cplx(num[0], num[1])}$, the numerator.`,
          `$(${cplx(a, b)})(${cplx(p, q)}) = ${cplx(num[0], num[1])}$，正是分子。`,
        ),
        [times(a, -b), times(b, a), times(a + 1, b), times(a, b + 1)],
      ),
    );
  }),
  spec("Combining Matrices", "矩阵加减", ["adding-and-subtracting-matrices"], (rng, hard) => {
    const [a, b, c, d] = four(rng, 1, 9);
    const [e, f, g, h] = four(rng, 1, 9);
    if (!hard)
      return ask(
        rng,
        `What is $${mat(a, b, c, d)} + ${mat(e, f, g, h)}$?`,
        `$${mat(a, b, c, d)} + ${mat(e, f, g, h)}$ 等于什么？`,
        mat(a + e, b + f, c + g, d + h),
        [
          mat(a + e, b + g, c + f, d + h),
          mat(a - e, b - f, c - g, d - h),
          mat(a * e, b * f, c * g, d * h),
          mat(a + e + 1, b + f, c + g, d + h),
        ],
        worked(
          [
            step(
              "Match the positions",
              "对应位置",
              `Matrices of the same size add entry by entry: each entry of the sum is the sum of the entries in the same row and column.`,
              `同型矩阵逐项相加：和的每一项是同一行同一列两项之和。`,
            ),
            step(
              "Add",
              "相加",
              `Top row: $${a} + ${e} = ${a + e}$ and $${b} + ${f} = ${b + f}$; bottom row: $${c} + ${g} = ${c + g}$ and $${d} + ${h} = ${d + h}$.`,
              `第一行：$${a} + ${e} = ${a + e}$，$${b} + ${f} = ${b + f}$；第二行：$${c} + ${g} = ${c + g}$，$${d} + ${h} = ${d + h}$。`,
            ),
          ],
          t(
            `Subtracting the second matrix from the answer gives back the first: $${a + e} - ${e} = ${a}$, $${b + f} - ${f} = ${b}$, $${c + g} - ${g} = ${c}$, $${d + h} - ${h} = ${d}$.`,
            `答案减去第二个矩阵得回第一个：$${a + e} - ${e} = ${a}$，$${b + f} - ${f} = ${b}$，$${c + g} - ${g} = ${c}$，$${d + h} - ${h} = ${d}$。`,
          ),
          [
            t(
              `This adds $${b}$ to $${g}$ and $${c}$ to $${f}$; entries add only in matching positions.`,
              `这里把 $${b}$ 与 $${g}$、$${c}$ 与 $${f}$ 相加了；只有对应位置的项才相加。`,
            ),
            t(`This subtracts the entries; the matrices are added.`, `这里把各项相减了；应当相加。`),
            t(`This multiplies the entries; the matrices are added.`, `这里把各项相乘了；应当相加。`),
            t(`The top-left entry is $${a} + ${e} = ${a + e}$.`, `左上角的项是 $${a} + ${e} = ${a + e}$。`),
          ],
        ),
      );
    return ask(
      rng,
      `What is $${mat(a, b, c, d)} - ${mat(e, f, g, h)}$?`,
      `$${mat(a, b, c, d)} - ${mat(e, f, g, h)}$ 等于什么？`,
      mat(a - e, b - f, c - g, d - h),
      [
        mat(e - a, f - b, g - c, h - d),
        mat(a + e, b + f, c + g, d + h),
        mat(a - e, b - f, c - g, d + h),
        mat(a - e + 1, b - f, c - g, d - h),
      ],
      worked(
        [
          step(
            "Match the positions",
            "对应位置",
            `Subtract entry by entry, the second matrix's entry from the first's in each position.`,
            `逐项相减，每个位置都用第一个矩阵的项减去第二个矩阵的项。`,
          ),
          step(
            "Subtract",
            "相减",
            `Top row: $${a} - ${e} = ${a - e}$ and $${b} - ${f} = ${b - f}$; bottom row: $${c} - ${g} = ${c - g}$ and $${d} - ${h} = ${d - h}$.`,
            `第一行：$${a} - ${e} = ${a - e}$，$${b} - ${f} = ${b - f}$；第二行：$${c} - ${g} = ${c - g}$，$${d} - ${h} = ${d - h}$。`,
          ),
        ],
        t(
          `Adding the second matrix to the answer gives back the first: $${a - e} + ${e} = ${a}$, $${b - f} + ${f} = ${b}$, $${c - g} + ${g} = ${c}$, $${d - h} + ${h} = ${d}$.`,
          `答案加上第二个矩阵得回第一个：$${a - e} + ${e} = ${a}$，$${b - f} + ${f} = ${b}$，$${c - g} + ${g} = ${c}$，$${d - h} + ${h} = ${d}$。`,
        ),
        [
          t(
            `This subtracts the first matrix from the second; the order of subtraction matters.`,
            `这里用第二个矩阵减去了第一个；减法的顺序不能颠倒。`,
          ),
          t(`This adds the matrices; they are subtracted.`, `这里把矩阵相加了；应当相减。`),
          t(`The bottom-right entry is $${d} - ${h} = ${d - h}$; this adds.`, `右下角的项是 $${d} - ${h} = ${d - h}$；这里却相加了。`),
          t(`The top-left entry is $${a} - ${e} = ${a - e}$.`, `左上角的项是 $${a} - ${e} = ${a - e}$。`),
        ],
      ),
    );
  }),
  spec("Multiplying a Matrix by a Scalar", "矩阵的数乘", ["scalar-multiplication-of-matrices"], (rng, hard) => {
    const [a, b, c, d] = four(rng, 1, 9);
    const [k, m] = [rng.int(2, 6), rng.int(2, 5)];
    if (!hard)
      return ask(
        rng,
        `What is $${k}${mat(a, b, c, d)}$?`,
        `$${k}${mat(a, b, c, d)}$ 等于什么？`,
        mat(k * a, k * b, k * c, k * d),
        [mat(k * a, b, c, d), mat(k * a, k * b, c, d), mat(k + a, k + b, k + c, k + d), mat(k * a, b, k * c, d)],
        worked(
          [
            step("Apply the rule", "运用法则", `A scalar multiplies every entry of the matrix.`, `数乘矩阵时，矩阵的每一项都乘以这个数。`),
            step(
              "Multiply",
              "相乘",
              `$${k} \\cdot ${a} = ${k * a}$, $${k} \\cdot ${b} = ${k * b}$, $${k} \\cdot ${c} = ${k * c}$ and $${k} \\cdot ${d} = ${k * d}$.`,
              `$${k} \\cdot ${a} = ${k * a}$，$${k} \\cdot ${b} = ${k * b}$，$${k} \\cdot ${c} = ${k * c}$，$${k} \\cdot ${d} = ${k * d}$。`,
            ),
          ],
          t(
            `$${k}${mat(a, b, c, d)}$ is the sum of $${k}$ copies of the matrix, and adding $${k}$ copies of each entry gives the same entries.`,
            `$${k}${mat(a, b, c, d)}$ 是 $${k}$ 个该矩阵之和，每一项加 $${k}$ 次得到相同的结果。`,
          ),
          [
            t(`This multiplies only the top-left entry; every entry is multiplied.`, `这里只乘了左上角的项；每一项都要乘。`),
            t(`This multiplies only the top row; every entry is multiplied.`, `这里只乘了第一行；每一项都要乘。`),
            t(`This adds $${k}$ to each entry instead of multiplying.`, `这里给每一项加了 $${k}$，而不是相乘。`),
            t(`This multiplies only the first column; every entry is multiplied.`, `这里只乘了第一列；每一项都要乘。`),
          ],
        ),
      );
    return ask(
      rng,
      `The matrix $X$ satisfies $${k}X = ${mat(k * a, k * b, k * m * c, k * d)}$. What is the entry in the second row and first column of $X$?`,
      `矩阵 $X$ 满足 $${k}X = ${mat(k * a, k * b, k * m * c, k * d)}$。$X$ 第二行第一列的项是多少？`,
      m * c,
      [k * m * c, b, c, m * c + k],
      worked(
        [
          step(
            "Undo the scalar",
            "去掉数乘",
            `Each entry of $${k}X$ is $${k}$ times the entry of $X$ in the same place, so divide by $${k}$.`,
            `$${k}X$ 的每一项都是 $X$ 中同一位置的项的 $${k}$ 倍，所以除以 $${k}$。`,
          ),
          step(
            "Read the entry",
            "读出该项",
            `The second row, first column of $${k}X$ is $${k * m * c}$, and $${k * m * c} \\div ${k} = ${m * c}$.`,
            `$${k}X$ 第二行第一列的项是 $${k * m * c}$，$${k * m * c} \\div ${k} = ${m * c}$。`,
          ),
        ],
        t(`$${k} \\cdot ${m * c} = ${k * m * c}$.`, `$${k} \\cdot ${m * c} = ${k * m * c}$。`),
        [
          t(`This is the entry of $${k}X$; divide by $${k}$ to get the entry of $X$.`, `这是 $${k}X$ 的项；除以 $${k}$ 才是 $X$ 的项。`),
          t(`$${b}$ is in the first row and second column of $X$.`, `$${b}$ 在 $X$ 的第一行第二列。`),
          t(`This divides by $${k * m}$; only the scalar $${k}$ is undone.`, `这里除以了 $${k * m}$；只需去掉数 $${k}$。`),
          t(
            `$${k} \\cdot ${m * c + k} = ${k * (m * c + k)}$, not $${k * m * c}$.`,
            `$${k} \\cdot ${m * c + k} = ${k * (m * c + k)}$，不是 $${k * m * c}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Multiplying Matrices", "矩阵乘法", ["multiplying-matrices"], (rng, hard) => {
    const [a, b, c, d] = four(rng, 1, 6);
    const [e, f, g, h] = four(rng, 1, 6);
    if (!hard)
      return ask(
        rng,
        `What is the entry in the first row and first column of the product $${mat(a, b, c, d)}${mat(e, f, g, h)}$?`,
        `乘积 $${mat(a, b, c, d)}${mat(e, f, g, h)}$ 第一行第一列的项是多少？`,
        a * e + b * g,
        [a * e, a * e + b * f, a * e + c * g, a + e + b + g],
        worked(
          [
            step(
              "Pick the row and column",
              "选出行和列",
              `The entry in row $1$, column $1$ uses row $1$ of the first matrix, $(${a}, ${b})$, and column $1$ of the second, $(${e}, ${g})$.`,
              `第一行第一列的项用第一个矩阵的第一行 $(${a}, ${b})$ 和第二个矩阵的第一列 $(${e}, ${g})$。`,
            ),
            step(
              "Multiply in pairs and add",
              "对应相乘再相加",
              `$${a} \\cdot ${e} + ${b} \\cdot ${g} = ${a * e} + ${b * g} = ${a * e + b * g}$.`,
              `$${a} \\cdot ${e} + ${b} \\cdot ${g} = ${a * e} + ${b * g} = ${a * e + b * g}$。`,
            ),
          ],
          t(
            `The first matrix times the column $(${e}, ${g})$ has top entry $${a}(${e}) + ${b}(${g}) = ${a * e + b * g}$.`,
            `第一个矩阵乘列 $(${e}, ${g})$，上方的项是 $${a}(${e}) + ${b}(${g}) = ${a * e + b * g}$。`,
          ),
          [
            t(
              `This uses only the first pair; the row has two entries, so add $${b} \\cdot ${g}$.`,
              `这里只用了第一对；该行有两项，还要加上 $${b} \\cdot ${g}$。`,
            ),
            t(
              `This uses row $1$ of both matrices; take column $1$ of the second, $(${e}, ${g})$.`,
              `这里用了两个矩阵的第一行；第二个矩阵应取第一列 $(${e}, ${g})$。`,
            ),
            t(
              `This uses column $1$ of both matrices; take row $1$ of the first, $(${a}, ${b})$.`,
              `这里用了两个矩阵的第一列；第一个矩阵应取第一行 $(${a}, ${b})$。`,
            ),
            t(`This adds the four numbers; multiply in pairs, then add.`, `这里把四个数相加了；应先对应相乘再相加。`),
          ],
        ),
      );
    const [p11, p12, p21, p22] = [a * e + b * g, a * f + b * h, c * e + d * g, c * f + d * h];
    return ask(
      rng,
      `What is $${mat(a, b, c, d)}${mat(e, f, g, h)}$?`,
      `$${mat(a, b, c, d)}${mat(e, f, g, h)}$ 等于什么？`,
      mat(a * e + b * g, a * f + b * h, c * e + d * g, c * f + d * h),
      [
        mat(a * e, b * f, c * g, d * h),
        mat(a * e + c * f, b * e + d * f, a * g + c * h, b * g + d * h),
        mat(a * e + b * f, a * g + b * h, c * e + d * f, c * g + d * h),
        mat(a * e + b * g + 1, a * f + b * h, c * e + d * g, c * f + d * h),
        mat(a * e + b * g, a * f + b * h + 1, c * e + d * g, c * f + d * h),
      ],
      worked(
        [
          step(
            "Know the rule",
            "掌握法则",
            `The entry in row $r$, column $s$ combines row $r$ of the first matrix with column $s$ of the second: multiply in pairs and add.`,
            `第 $r$ 行第 $s$ 列的项由第一个矩阵的第 $r$ 行与第二个矩阵的第 $s$ 列组合：对应相乘再相加。`,
          ),
          step(
            "Top row",
            "第一行",
            `$${a}(${e}) + ${b}(${g}) = ${p11}$ and $${a}(${f}) + ${b}(${h}) = ${p12}$.`,
            `$${a}(${e}) + ${b}(${g}) = ${p11}$，$${a}(${f}) + ${b}(${h}) = ${p12}$。`,
          ),
          step(
            "Bottom row",
            "第二行",
            `$${c}(${e}) + ${d}(${g}) = ${p21}$ and $${c}(${f}) + ${d}(${h}) = ${p22}$.`,
            `$${c}(${e}) + ${d}(${g}) = ${p21}$，$${c}(${f}) + ${d}(${h}) = ${p22}$。`,
          ),
        ],
        t(
          `The determinants agree: $(${a * d - b * c})(${e * h - f * g}) = ${(a * d - b * c) * (e * h - f * g)}$, and $${p11}(${p22}) - ${p12}(${p21}) = ${p11 * p22 - p12 * p21}$.`,
          `行列式相符：$(${a * d - b * c})(${e * h - f * g}) = ${(a * d - b * c) * (e * h - f * g)}$，而 $${p11}(${p22}) - ${p12}(${p21}) = ${p11 * p22 - p12 * p21}$。`,
        ),
        [
          t(
            `This multiplies entries in matching positions; a matrix product combines rows with columns.`,
            `这里把对应位置的项相乘了；矩阵乘法是行与列的组合。`,
          ),
          t(
            `This combines columns of the first matrix with rows of the second; it is rows of the first with columns of the second.`,
            `这里把第一个矩阵的列与第二个矩阵的行组合了；应是第一个的行与第二个的列。`,
          ),
          t(
            `This combines rows of the first matrix with rows of the second; use the columns of the second.`,
            `这里把第一个矩阵的行与第二个矩阵的行组合了；第二个矩阵应取列。`,
          ),
          t(`The top-left entry is $${a}(${e}) + ${b}(${g}) = ${p11}$.`, `左上角的项是 $${a}(${e}) + ${b}(${g}) = ${p11}$。`),
          t(`The top-right entry is $${a}(${f}) + ${b}(${h}) = ${p12}$.`, `右上角的项是 $${a}(${f}) + ${b}(${h}) = ${p12}$。`),
        ],
      ),
    );
  }),
  spec("Finding Determinants", "求行列式", ["the-determinant-of-a-2x2-matrix"], (rng, hard) => {
    const [a, b, c, d] = four(rng, 1, 9);
    const x = rng.int(1, 9);
    if (!hard) {
      const D = a * d - b * c;
      return ask(
        rng,
        `What is the determinant of $${mat(a, b, c, d)}$?`,
        `$${mat(a, b, c, d)}$ 的行列式是多少？`,
        a * d - b * c,
        [
          a * d + b * c,
          b * c - a * d === a * d - b * c ? 1 : b * c - a * d,
          a * b - c * d === a * d - b * c ? 2 : a * b - c * d,
          a * c - b * d === a * d - b * c ? 3 : a * c - b * d,
        ],
        worked(
          [
            step(
              "Recall the rule",
              "回忆法则",
              `For $\\begin{bmatrix} p & q \\\\ r & s \\end{bmatrix}$ the determinant is $ps - qr$: the main diagonal product minus the other diagonal product.`,
              `$\\begin{bmatrix} p & q \\\\ r & s \\end{bmatrix}$ 的行列式是 $ps - qr$：主对角线之积减去另一条对角线之积。`,
            ),
            step(
              "Compute",
              "计算",
              `$${a}(${d}) - ${b}(${c}) = ${a * d} - ${b * c} = ${D}$.`,
              `$${a}(${d}) - ${b}(${c}) = ${a * d} - ${b * c} = ${D}$。`,
            ),
          ],
          t(
            `The main diagonal holds $${a}$ and $${d}$, the other holds $${b}$ and $${c}$, and $${a * d} - ${b * c} = ${D}$.`,
            `主对角线上是 $${a}$ 和 $${d}$，另一条上是 $${b}$ 和 $${c}$，$${a * d} - ${b * c} = ${D}$。`,
          ),
          [
            t(`This adds the diagonal products; the second is subtracted.`, `这里把两条对角线之积相加了；第二个应减去。`),
            b * c - a * d === D
              ? t(`The determinant is $${D}$, not $1$.`, `行列式是 $${D}$，不是 $1$。`)
              : t(
                  `This subtracts in the wrong order: the main diagonal $${a} \\cdot ${d}$ comes first.`,
                  `这里减的顺序反了：主对角线 $${a} \\cdot ${d}$ 在前。`,
                ),
            a * b - c * d === D
              ? t(`The determinant is $${D}$, not $2$.`, `行列式是 $${D}$，不是 $2$。`)
              : t(
                  `This multiplies along the rows; the determinant multiplies along the diagonals.`,
                  `这里按行相乘了；行列式应按对角线相乘。`,
                ),
            a * c - b * d === D
              ? t(`The determinant is $${D}$, not $3$.`, `行列式是 $${D}$，不是 $3$。`)
              : t(
                  `This multiplies down the columns; the determinant multiplies along the diagonals.`,
                  `这里按列相乘了；行列式应按对角线相乘。`,
                ),
          ],
        ),
      );
    }
    const det = a * x - b * c;
    return ask(
      rng,
      `The determinant of $\\begin{bmatrix} ${a} & ${b} \\\\ ${c} & x \\end{bmatrix}$ is $${det}$. What is the value of $x$?`,
      `$\\begin{bmatrix} ${a} & ${b} \\\\ ${c} & x \\end{bmatrix}$ 的行列式是 $${det}$。$x$ 的值是多少？`,
      x,
      [Q.of(det - b * c, a), Q.of(det + a * c, b), x + 1, x + 2],
      worked(
        [
          step(
            "Write the determinant",
            "写出行列式",
            `The determinant is $${a}x - ${b}(${c}) = ${a}x - ${b * c}$.`,
            `行列式是 $${a}x - ${b}(${c}) = ${a}x - ${b * c}$。`,
          ),
          step(
            "Set it equal",
            "列方程",
            `$${a}x - ${b * c} = ${det}$, so $${a}x = ${det + b * c}$.`,
            `$${a}x - ${b * c} = ${det}$，所以 $${a}x = ${det + b * c}$。`,
          ),
          step("Divide", "相除", `$x = ${det + b * c} \\div ${a} = ${x}$.`, `$x = ${det + b * c} \\div ${a} = ${x}$。`),
        ],
        t(`$${a}(${x}) - ${b}(${c}) = ${a * x} - ${b * c} = ${det}$.`, `$${a}(${x}) - ${b}(${c}) = ${a * x} - ${b * c} = ${det}$。`),
        [
          t(
            `This subtracts $${b * c}$ from $${pn(det)}$; it is added to both sides.`,
            `这里从 $${pn(det)}$ 中减去了 $${b * c}$；应当两边同加。`,
          ),
          t(
            `This pairs the entries wrongly, as $${b}x - ${a * c}$; the determinant pairs $${a}$ with $x$.`,
            `这里配对错了，写成了 $${b}x - ${a * c}$；行列式中 $${a}$ 与 $x$ 相乘。`,
          ),
          t(`With $x = ${x + 1}$ the determinant is $${a * (x + 1) - b * c}$.`, `$x = ${x + 1}$ 时行列式是 $${a * (x + 1) - b * c}$。`),
          t(`With $x = ${x + 2}$ the determinant is $${a * (x + 2) - b * c}$.`, `$x = ${x + 2}$ 时行列式是 $${a * (x + 2) - b * c}$。`),
        ],
      ),
    );
  }),
  spec("Finding Components of a Vector", "求向量的分量", ["two-dimensional-vectors-expressed-in-component-form"], (rng, hard) => {
    const [a, b, c, d] = four(rng, -9, 9);
    const [p, q] = rng.pick([
      [3, 4],
      [5, 12],
      [6, 8],
      [8, 15],
      [9, 12],
      [7, 24],
    ] as const);
    if (!hard)
      return ask(
        rng,
        `A vector starts at $(${a}, ${b})$ and ends at $(${c}, ${d})$. What is its component form?`,
        `一个向量从 $(${a}, ${b})$ 指向 $(${c}, ${d})$。它的分量形式是什么？`,
        `\\langle ${c - a}, ${d - b} \\rangle`,
        [
          `\\langle ${a - c}, ${b - d} \\rangle`,
          `\\langle ${c + a}, ${d + b} \\rangle`,
          `\\langle ${d - b}, ${c - a} \\rangle`,
          `\\langle ${c - a + 1}, ${d - b + 1} \\rangle`,
          `\\langle ${c - a + 2}, ${d - b} \\rangle`,
        ],
        worked(
          [
            step(
              "Subtract the start from the end",
              "终点减起点",
              `The components are the end minus the start, coordinate by coordinate.`,
              `分量是终点坐标减起点坐标，逐个坐标计算。`,
            ),
            step(
              "Compute",
              "计算",
              `$${c} - ${pn(a)} = ${c - a}$ and $${d} - ${pn(b)} = ${d - b}$.`,
              `$${c} - ${pn(a)} = ${c - a}$，$${d} - ${pn(b)} = ${d - b}$。`,
            ),
          ],
          t(
            `Starting at $(${a}, ${b})$ and moving $${c - a}$ across and $${d - b}$ up lands on $(${a} + ${pn(c - a)}, ${b} + ${pn(d - b)}) = (${c}, ${d})$.`,
            `从 $(${a}, ${b})$ 出发，横向移动 $${c - a}$，纵向移动 $${d - b}$，到达 $(${a} + ${pn(c - a)}, ${b} + ${pn(d - b)}) = (${c}, ${d})$。`,
          ),
          [
            t(
              `This subtracts the end from the start; the vector points from the start to the end.`,
              `这里用起点减了终点；向量是从起点指向终点。`,
            ),
            t(`This adds the coordinates; the components are differences.`, `这里把坐标相加了；分量是差。`),
            t(`This swaps the components; the horizontal one comes first.`, `这里把两个分量交换了；水平分量在前。`),
            t(`Both components are one too large.`, `两个分量都多了 $1$。`),
            t(`The horizontal component is $${c} - ${pn(a)} = ${c - a}$.`, `水平分量是 $${c} - ${pn(a)} = ${c - a}$。`),
          ],
        ),
      );
    const r = Math.round(Math.sqrt(p * p + q * q));
    return ask(
      rng,
      `A vector starts at $(${a}, ${b})$ and ends at $(${a + p}, ${b + q})$. What is its magnitude?`,
      `一个向量从 $(${a}, ${b})$ 指向 $(${a + p}, ${b + q})$。它的模是多少？`,
      Math.round(Math.sqrt(p * p + q * q)),
      [p + q, Math.abs(q - p), p * q, Math.round(Math.sqrt(p * p + q * q)) + 1],
      worked(
        [
          step(
            "Find the components",
            "求分量",
            `$${a + p} - ${pn(a)} = ${p}$ and $${b + q} - ${pn(b)} = ${q}$, so the vector is $\\langle ${p}, ${q} \\rangle$.`,
            `$${a + p} - ${pn(a)} = ${p}$，$${b + q} - ${pn(b)} = ${q}$，所以向量是 $\\langle ${p}, ${q} \\rangle$。`,
          ),
          step(
            "Use the Pythagorean theorem",
            "用勾股定理",
            `The magnitude is $\\sqrt{${p}^2 + ${q}^2} = \\sqrt{${p * p} + ${q * q}} = \\sqrt{${p * p + q * q}} = ${r}$.`,
            `模是 $\\sqrt{${p}^2 + ${q}^2} = \\sqrt{${p * p} + ${q * q}} = \\sqrt{${p * p + q * q}} = ${r}$。`,
          ),
        ],
        t(`$${r}^2 = ${r * r} = ${p * p} + ${q * q}$.`, `$${r}^2 = ${r * r} = ${p * p} + ${q * q}$。`),
        [
          t(
            `This adds the components; the magnitude is the hypotenuse, $\\sqrt{${p}^2 + ${q}^2}$.`,
            `这里把分量相加了；模是斜边 $\\sqrt{${p}^2 + ${q}^2}$。`,
          ),
          t(
            `This subtracts the components; the magnitude is $\\sqrt{${p}^2 + ${q}^2}$.`,
            `这里把分量相减了；模是 $\\sqrt{${p}^2 + ${q}^2}$。`,
          ),
          t(
            `This multiplies the components; the magnitude is $\\sqrt{${p}^2 + ${q}^2}$.`,
            `这里把分量相乘了；模是 $\\sqrt{${p}^2 + ${q}^2}$。`,
          ),
          t(`$${r + 1}^2 = ${(r + 1) ** 2}$, not $${p * p + q * q}$.`, `$${r + 1}^2 = ${(r + 1) ** 2}$，不是 $${p * p + q * q}$。`),
        ],
      ),
    );
  }),
  spec("Combining Vectors", "向量的合成", ["addition-and-scalar-multiplication-of-cartesian-vectors-in-2d"], (rng, hard) => {
    const [a, b, c, d] = four(rng, -9, 9);
    const k = rng.int(2, 5);
    if (!hard)
      return ask(
        rng,
        `If $\\mathbf{u} = \\langle ${a}, ${b} \\rangle$ and $\\mathbf{v} = \\langle ${c}, ${d} \\rangle$, what is $\\mathbf{u} + \\mathbf{v}$?`,
        `若 $\\mathbf{u} = \\langle ${a}, ${b} \\rangle$，$\\mathbf{v} = \\langle ${c}, ${d} \\rangle$，则 $\\mathbf{u} + \\mathbf{v}$ 是什么？`,
        `\\langle ${a + c}, ${b + d} \\rangle`,
        [
          `\\langle ${a - c}, ${b - d} \\rangle`,
          `\\langle ${a * c}, ${b * d} \\rangle`,
          `\\langle ${a + b}, ${c + d} \\rangle`,
          `\\langle ${a + c + 1}, ${b + d} \\rangle`,
          `\\langle ${a + c}, ${b + d + 1} \\rangle`,
        ],
        worked(
          [
            step(
              "Add matching components",
              "对应分量相加",
              `Vectors add component by component: first with first, second with second.`,
              `向量按分量相加：第一个与第一个相加，第二个与第二个相加。`,
            ),
            step(
              "Compute",
              "计算",
              `$${a} + ${pn(c)} = ${a + c}$ and $${b} + ${pn(d)} = ${b + d}$.`,
              `$${a} + ${pn(c)} = ${a + c}$，$${b} + ${pn(d)} = ${b + d}$。`,
            ),
          ],
          t(
            `Subtracting $\\mathbf{v}$ gives back $\\mathbf{u}$: $${a + c} - ${pn(c)} = ${a}$ and $${b + d} - ${pn(d)} = ${b}$.`,
            `再减去 $\\mathbf{v}$ 得回 $\\mathbf{u}$：$${a + c} - ${pn(c)} = ${a}$，$${b + d} - ${pn(d)} = ${b}$。`,
          ),
          [
            t(`This subtracts the components; the vectors are added.`, `这里把分量相减了；应当相加。`),
            t(`This multiplies the components; the vectors are added.`, `这里把分量相乘了；应当相加。`),
            t(
              `This adds the two components within each vector; add $\\mathbf{u}$'s components to $\\mathbf{v}$'s.`,
              `这里把同一个向量的两个分量相加了；应把 $\\mathbf{u}$ 与 $\\mathbf{v}$ 的对应分量相加。`,
            ),
            t(`The first component is $${a} + ${pn(c)} = ${a + c}$.`, `第一个分量是 $${a} + ${pn(c)} = ${a + c}$。`),
            t(`The second component is $${b} + ${pn(d)} = ${b + d}$.`, `第二个分量是 $${b} + ${pn(d)} = ${b + d}$。`),
          ],
        ),
      );
    return ask(
      rng,
      `If $\\mathbf{u} = \\langle ${a}, ${b} \\rangle$ and $\\mathbf{v} = \\langle ${c}, ${d} \\rangle$, what is $${k}\\mathbf{u} - \\mathbf{v}$?`,
      `若 $\\mathbf{u} = \\langle ${a}, ${b} \\rangle$，$\\mathbf{v} = \\langle ${c}, ${d} \\rangle$，则 $${k}\\mathbf{u} - \\mathbf{v}$ 是什么？`,
      `\\langle ${k * a - c}, ${k * b - d} \\rangle`,
      [
        `\\langle ${k * a + c}, ${k * b + d} \\rangle`,
        `\\langle ${k * (a - c)}, ${k * (b - d)} \\rangle`,
        `\\langle ${a - c}, ${b - d} \\rangle`,
        `\\langle ${k * a - c + 1}, ${k * b - d} \\rangle`,
        `\\langle ${k * a - c}, ${k * b - d + 1} \\rangle`,
      ],
      worked(
        [
          step(
            "Scale u",
            "数乘 u",
            `$${k}\\mathbf{u} = \\langle ${k}(${a}), ${k}(${b}) \\rangle = \\langle ${k * a}, ${k * b} \\rangle$.`,
            `$${k}\\mathbf{u} = \\langle ${k}(${a}), ${k}(${b}) \\rangle = \\langle ${k * a}, ${k * b} \\rangle$。`,
          ),
          step(
            "Subtract v",
            "减去 v",
            `$${k * a} - ${pn(c)} = ${k * a - c}$ and $${k * b} - ${pn(d)} = ${k * b - d}$.`,
            `$${k * a} - ${pn(c)} = ${k * a - c}$，$${k * b} - ${pn(d)} = ${k * b - d}$。`,
          ),
        ],
        t(
          `Adding $\\mathbf{v}$ back gives $\\langle ${k * a - c} + ${pn(c)}, ${k * b - d} + ${pn(d)} \\rangle = \\langle ${k * a}, ${k * b} \\rangle$, which is $${k}\\mathbf{u}$.`,
          `加回 $\\mathbf{v}$ 得 $\\langle ${k * a - c} + ${pn(c)}, ${k * b - d} + ${pn(d)} \\rangle = \\langle ${k * a}, ${k * b} \\rangle$，正是 $${k}\\mathbf{u}$。`,
        ),
        [
          t(`This adds $\\mathbf{v}$; it is subtracted.`, `这里加上了 $\\mathbf{v}$；应当减去。`),
          t(
            `This multiplies $\\mathbf{v}$ by $${k}$ as well; only $\\mathbf{u}$ is scaled.`,
            `这里把 $\\mathbf{v}$ 也乘了 $${k}$；只有 $\\mathbf{u}$ 要数乘。`,
          ),
          t(`This forgets to multiply $\\mathbf{u}$ by $${k}$.`, `这里忘了把 $\\mathbf{u}$ 乘以 $${k}$。`),
          t(`The first component is $${k * a} - ${pn(c)} = ${k * a - c}$.`, `第一个分量是 $${k * a} - ${pn(c)} = ${k * a - c}$。`),
          t(`The second component is $${k * b} - ${pn(d)} = ${k * b - d}$.`, `第二个分量是 $${k * b} - ${pn(d)} = ${k * b - d}$。`),
        ],
      ),
    );
  }),
];

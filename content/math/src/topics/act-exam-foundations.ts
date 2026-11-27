import { t } from "@ga/content";
import { Q } from "@ga/subject-math";

import type { ExamSpec } from "../exam.ts";
import { lowest, spec, step, words, worked } from "../exam.ts";
import { heightFigure, nestedSquaresFigure, numberLineFigure, polyFigure, rightPts, stripFigure } from "../exam-figures.ts";
import { ask, askText, opt } from "./act-exam-kit.ts";

// ACT Math Prep, Foundations: arithmetic, fractions, ratios and rates, word problems, and basic data and geometry.

const facts = [1, 1, 2, 6, 24, 120, 720, 5040, 40320] as const;

function sortedOf(xs: readonly number[]) {
  return [...xs].sort((a, b) => a - b);
}

/** fr writes the fraction n/d as LaTeX in lowest terms, or a whole number when it is one. */
const fr = (n: number, d: number): string => Q.of(n, d).toLatex();

/** off1 explains a distractor that is one more than the answer. */
const off1 = (what: string, whatZh: string) =>
  t(`This is one more than ${what}; recheck the arithmetic.`, `这比${whatZh}多 $1$；请重新检查计算。`);

/** actExamFoundations are the exam-style questions of the ACT Foundations unit that have no SAT counterpart. */
export const actExamFoundations: ExamSpec[] = [
  spec("Evaluating Absolute-Value Expressions", "计算绝对值表达式", ["absolute-value"], (rng, hard) => {
    const [a, b, c] = [rng.int(2, 15), rng.int(16, 30), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `What is the value of $|${a} - ${b}|$?`,
        `$|${a} - ${b}|$ 的值是多少？`,
        b - a,
        [a - b, a + b, -(a + b), b - a + 1],
        worked(
          [
            step("Work inside the bars", "先算绝对值符号内", `$${a} - ${b} = ${a - b}$.`, `$${a} - ${b} = ${a - b}$。`),
            step(
              "Take the absolute value",
              "取绝对值",
              `The absolute value is the distance from $0$, so $|${a - b}| = ${b - a}$.`,
              `绝对值是到 $0$ 的距离，所以 $|${a - b}| = ${b - a}$。`,
            ),
          ],
          t(
            `On a number line, $${a}$ and $${b}$ are $${b - a}$ apart: $${a} + ${b - a} = ${b}$.`,
            `在数轴上 $${a}$ 与 $${b}$ 相距 $${b - a}$：$${a} + ${b - a} = ${b}$。`,
          ),
          [
            t(`This is the value inside the bars; an absolute value is never negative.`, `这是绝对值符号内的值；绝对值不会是负数。`),
            t(`This adds $${a}$ and $${b}$; the bars hold a difference.`, `这里把 $${a}$ 与 $${b}$ 相加了；绝对值符号内是差。`),
            t(
              `This adds the numbers and keeps a minus sign; subtract first, then take the distance from $0$.`,
              `这里相加后还带了负号；应先相减，再取到 $0$ 的距离。`,
            ),
            t(
              `This counts the whole numbers from $${a}$ to $${b}$, which is one more than the distance between them.`,
              `这是从 $${a}$ 到 $${b}$ 的整数个数，比两者的距离多 $1$。`,
            ),
          ],
        ),
      );
    const v = c * (b - a) - c;
    return ask(
      rng,
      `What is the value of $${c}|${a} - ${b}| - |${-c}|$?`,
      `$${c}|${a} - ${b}| - |${-c}|$ 的值是多少？`,
      v,
      [c * (a - b) - c, c * (b - a) + c, c * (a + b) - c, c * (b - a)],
      worked(
        [
          step(
            "Evaluate the first bars",
            "计算第一个绝对值",
            `$|${a} - ${b}| = |${a - b}| = ${b - a}$.`,
            `$|${a} - ${b}| = |${a - b}| = ${b - a}$。`,
          ),
          step("Evaluate the second bars", "计算第二个绝对值", `$|${-c}| = ${c}$.`, `$|${-c}| = ${c}$。`),
          step(
            "Multiply, then subtract",
            "先乘后减",
            `$${c}(${b - a}) - ${c} = ${c * (b - a)} - ${c} = ${v}$.`,
            `$${c}(${b - a}) - ${c} = ${c * (b - a)} - ${c} = ${v}$。`,
          ),
        ],
        t(
          `Factoring out $${c}$: $${c}(${b - a} - 1) = ${c}(${b - a - 1}) = ${v}$.`,
          `提出 $${c}$：$${c}(${b - a} - 1) = ${c}(${b - a - 1}) = ${v}$。`,
        ),
        [
          t(
            `This keeps $${a} - ${b} = ${a - b}$ negative; its absolute value is $${b - a}$.`,
            `这里保留了负的 $${a} - ${b} = ${a - b}$；它的绝对值是 $${b - a}$。`,
          ),
          t(`This adds $${c}$ at the end; $|${-c}| = ${c}$ is subtracted.`, `这里最后加了 $${c}$；$|${-c}| = ${c}$ 应被减去。`),
          t(
            `This adds $${a}$ and $${b}$ inside the bars instead of subtracting.`,
            `这里在绝对值符号内把 $${a}$ 和 $${b}$ 相加了，而不是相减。`,
          ),
          t(`This leaves out the term $-|${-c}|$.`, `这里漏掉了 $-|${-c}|$ 这一项。`),
        ],
      ),
    );
  }),
  spec("Evaluating Numeric Expressions", "计算数值表达式", ["evaluating-rational-number-expressions-without-exponents"], (rng, hard) => {
    const [a, b, c, d] = [rng.int(2, 15), rng.int(2, 9), rng.int(2, 9), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `What is the value of $${a} + ${b} \\times ${c}$?`,
        `$${a} + ${b} \\times ${c}$ 的值是多少？`,
        a + b * c,
        [(a + b) * c, a * b + c, a + b + c, a + b * c + 1],
        worked(
          [
            step("Multiply first", "先算乘法", `$${b} \\times ${c} = ${b * c}$.`, `$${b} \\times ${c} = ${b * c}$。`),
            step("Then add", "再算加法", `$${a} + ${b * c} = ${a + b * c}$.`, `$${a} + ${b * c} = ${a + b * c}$。`),
          ],
          t(
            `$${a + b * c} - ${a} = ${b * c}$, which is $${b} \\times ${c}$.`,
            `$${a + b * c} - ${a} = ${b * c}$，正是 $${b} \\times ${c}$。`,
          ),
          [
            t(`This adds before multiplying; multiplication comes first.`, `这里先做了加法；应先算乘法。`),
            t(
              `This multiplies $${a}$ by $${b}$; the product in the expression is $${b} \\times ${c}$.`,
              `这里用 $${a}$ 乘 $${b}$；式子中的乘积是 $${b} \\times ${c}$。`,
            ),
            t(`This adds all three numbers; $${b} \\times ${c}$ is a product.`, `这里把三个数都相加了；$${b} \\times ${c}$ 是乘积。`),
            off1(`$${a} + ${b * c}$`, ` $${a} + ${b * c}$ `),
          ],
        ),
      );
    const v = a - b * d * d;
    return ask(
      rng,
      `What is the value of $${a} - ${b}(${c} - ${c + d})^2$?`,
      `$${a} - ${b}(${c} - ${c + d})^2$ 的值是多少？`,
      v,
      [(a - b) * d * d, a + b * d * d, a - b * d, v + 1],
      worked(
        [
          step("Work inside the parentheses", "先算括号内", `$${c} - ${c + d} = ${-d}$.`, `$${c} - ${c + d} = ${-d}$。`),
          step("Square", "平方", `$(${-d})^2 = ${d * d}$.`, `$(${-d})^2 = ${d * d}$。`),
          step("Multiply", "乘法", `$${b}(${d * d}) = ${b * d * d}$.`, `$${b}(${d * d}) = ${b * d * d}$。`),
          step("Subtract", "减法", `$${a} - ${b * d * d} = ${v}$.`, `$${a} - ${b * d * d} = ${v}$。`),
        ],
        t(`$${a} - (${v}) = ${b * d * d} = ${b} \\times ${d * d}$.`, `$${a} - (${v}) = ${b * d * d} = ${b} \\times ${d * d}$。`),
        [
          t(
            `This subtracts $${a} - ${b}$ first; the product $${b}(\\dots)^2$ comes before the subtraction.`,
            `这里先算了 $${a} - ${b}$；乘积 $${b}(\\dots)^2$ 应在减法之前算。`,
          ),
          t(`This adds the product; the expression subtracts $${b}$ times the square.`, `这里加上了乘积；式子是减去 $${b}$ 乘平方。`),
          t(`This forgets to square: $(${-d})^2 = ${d * d}$, not $${d}$.`, `这里忘了平方：$(${-d})^2 = ${d * d}$，不是 $${d}$。`),
          off1(`$${a} - ${b * d * d}$`, ` $${a} - ${b * d * d}$ `),
        ],
      ),
    );
  }),
  spec("Evaluating Factorials and Quotients", "计算阶乘和商", ["factorials"], (rng, hard) => {
    const n = rng.int(3, 8);
    const k = rng.int(2, 9);
    const m = rng.int(6, 14);
    const r = rng.int(1, 3);
    if (!hard) {
      const f = facts[n] ?? 1;
      const chain = Array.from({ length: n }, (_, i) => n - i).join(" \\times ");
      return ask(
        rng,
        `What is the value of $${n}! + ${k}$?`,
        `$${n}! + ${k}$ 的值是多少？`,
        f + k,
        [n * (n - 1) + k, n + k, (facts[n - 1] ?? 1) + k, (n + k) * 2 + 1],
        worked(
          [
            step("Expand the factorial", "展开阶乘", `$${n}! = ${chain} = ${f}$.`, `$${n}! = ${chain} = ${f}$。`),
            step("Add", "相加", `$${f} + ${k} = ${f + k}$.`, `$${f} + ${k} = ${f + k}$。`),
          ],
          t(
            `$${n}! = ${n} \\times ${n - 1}!$, and $${n} \\times ${facts[n - 1] ?? 1} = ${f}$.`,
            `$${n}! = ${n} \\times ${n - 1}!$，而 $${n} \\times ${facts[n - 1] ?? 1} = ${f}$。`,
          ),
          [
            t(
              `This multiplies only $${n} \\times ${n - 1}$; the factorial runs all the way down to $1$.`,
              `这里只算了 $${n} \\times ${n - 1}$；阶乘要一直乘到 $1$。`,
            ),
            t(
              `This treats $${n}!$ as $${n}$; the factorial is the product $${chain}$.`,
              `这里把 $${n}!$ 当作 $${n}$；阶乘是乘积 $${chain}$。`,
            ),
            t(`This uses $${n - 1}!$; the factorial starts at $${n}$.`, `这里用了 $${n - 1}!$；阶乘应从 $${n}$ 开始。`),
            t(
              `This doubles $${n} + ${k}$ and adds $1$; it never forms the product $${n}!$.`,
              `这里把 $${n} + ${k}$ 加倍再加 $1$；根本没有算乘积 $${n}!$。`,
            ),
          ],
        ),
      );
    }
    const down = r === 1 ? m : r === 2 ? m * (m - 1) : m * (m - 1) * (m - 2);
    const left = Array.from({ length: r }, (_, i) => m - i).join(" \\times ");
    return ask(
      rng,
      `What is the value of $\\frac{${m}!}{${m - r}!}$?`,
      `$\\frac{${m}!}{${m - r}!}$ 的值是多少？`,
      down,
      [r === 1 ? m - 1 : m, down * (m - r), m * r, down + 1],
      worked(
        [
          step(
            "Write the numerator in pieces",
            "把分子拆开",
            `$${m}! = ${left} \\times ${m - r}!$.`,
            `$${m}! = ${left} \\times ${m - r}!$。`,
          ),
          step("Cancel", "约分", `The $${m - r}!$ cancels, leaving $${left}$.`, `约去 $${m - r}!$，剩下 $${left}$。`),
          step("Multiply", "相乘", `$${left} = ${down}$.`, `$${left} = ${down}$。`),
        ],
        t(
          `$${down} \\times ${m - r}! = ${m}!$, because the two pieces together hold every factor from $1$ to $${m}$.`,
          `$${down} \\times ${m - r}! = ${m}!$，因为两部分合起来正好是从 $1$ 到 $${m}$ 的每个因数。`,
        ),
        [
          r === 1
            ? t(
                `This keeps $${m - 1}$; it is part of $${m - 1}!$ and cancels, leaving $${m}$.`,
                `这里保留了 $${m - 1}$；它属于 $${m - 1}!$，会被约去，剩下 $${m}$。`,
              )
            : t(
                `This keeps only the first factor; after canceling, $${r}$ factors remain: $${left}$.`,
                `这里只保留了第一个因数；约分后剩下 $${r}$ 个因数：$${left}$。`,
              ),
          t(
            `This keeps one factor too many; $${m - r}$ is part of $${m - r}!$ and cancels.`,
            `这里多保留了一个因数；$${m - r}$ 属于 $${m - r}!$，会被约去。`,
          ),
          t(
            `This multiplies $${m}$ by $${r}$; the quotient is a product of $${r}$ consecutive factors.`,
            `这里用 $${m}$ 乘 $${r}$；商是 $${r}$ 个连续因数的乘积。`,
          ),
          off1(`$${left}$`, ` $${left}$ `),
        ],
      ),
    );
  }),
  spec(
    "Comparing Signed Number Changes",
    "比较有符号数的变化",
    ["solving-problems-using-addition-and-subtraction-of-rational-numbers"],
    (rng, hard) => {
      const [a, b, c, d] = [rng.int(-20, -2), rng.int(2, 25), rng.int(-25, -2), rng.int(2, 25)];
      if (!hard)
        return ask(
          rng,
          `The temperature was $${a}^\\circ$ at dawn and $${b}^\\circ$ at noon. By how many degrees did it rise?`,
          `黎明时气温 $${a}^\\circ$，中午 $${b}^\\circ$。气温上升了多少度？`,
          b - a,
          [b + a === b - a ? b + 1 : b + a, -a, b, b - a + 1],
          worked(
            [
              step(
                "Subtract the earlier reading",
                "用后来的读数减去先前的读数",
                `The rise is $${b} - (${a}) = ${b} + ${-a} = ${b - a}$.`,
                `上升量是 $${b} - (${a}) = ${b} + ${-a} = ${b - a}$。`,
              ),
            ],
            t(
              `From $${a}^\\circ$ up to $0^\\circ$ is $${-a}^\\circ$, and from $0^\\circ$ up to $${b}^\\circ$ is $${b}^\\circ$: $${-a} + ${b} = ${b - a}$.`,
              `从 $${a}^\\circ$ 升到 $0^\\circ$ 是 $${-a}^\\circ$，从 $0^\\circ$ 升到 $${b}^\\circ$ 是 $${b}^\\circ$：$${-a} + ${b} = ${b - a}$。`,
            ),
            [
              t(
                `This adds the readings; a rise is the later reading minus the earlier one.`,
                `这里把两个读数相加了；上升量是后来的读数减去先前的读数。`,
              ),
              t(
                `This is only the rise from $${a}^\\circ$ up to $0^\\circ$; the temperature kept rising to $${b}^\\circ$.`,
                `这只是从 $${a}^\\circ$ 升到 $0^\\circ$ 的部分；气温还继续升到了 $${b}^\\circ$。`,
              ),
              t(
                `This is only the rise from $0^\\circ$ to $${b}^\\circ$; it leaves out the rise from $${a}^\\circ$ up to $0^\\circ$.`,
                `这只是从 $0^\\circ$ 到 $${b}^\\circ$ 的部分；漏掉了从 $${a}^\\circ$ 升到 $0^\\circ$ 的部分。`,
              ),
              t(
                `This counts the whole-degree marks from $${a}$ to $${b}$, one more than the rise.`,
                `这是从 $${a}$ 到 $${b}$ 的整度刻度数，比上升量多 $1$。`,
              ),
            ],
          ),
        );
      const [u, w] = [b - a, d - c];
      const g = Math.abs(u - w);
      return ask(
        rng,
        `One city's temperature changed from $${a}^\\circ$ to $${b}^\\circ$, and another's changed from $${c}^\\circ$ to $${d}^\\circ$. What is the difference between the sizes of the two changes, in degrees?`,
        `一座城市气温从 $${a}^\\circ$ 变到 $${b}^\\circ$，另一座从 $${c}^\\circ$ 变到 $${d}^\\circ$。两次变化幅度相差多少度？`,
        g,
        [u + w, Math.abs(b - d), Math.abs(a - c), g + 1],
        worked(
          [
            step("Find the first change", "求第一次变化", `$${b} - (${a}) = ${u}$.`, `$${b} - (${a}) = ${u}$。`),
            step("Find the second change", "求第二次变化", `$${d} - (${c}) = ${w}$.`, `$${d} - (${c}) = ${w}$。`),
            step("Compare them", "比较两者", `$|${u} - ${w}| = ${g}$.`, `$|${u} - ${w}| = ${g}$。`),
          ],
          t(
            `The smaller change plus the difference gives the larger: $${Math.min(u, w)} + ${g} = ${Math.max(u, w)}$.`,
            `较小的变化加上差等于较大的变化：$${Math.min(u, w)} + ${g} = ${Math.max(u, w)}$。`,
          ),
          [
            t(`This adds the two changes; the question asks how far apart they are.`, `这里把两次变化相加了；题目问的是两者相差多少。`),
            t(`This compares only the final readings, not the changes.`, `这里只比较了最终读数，而不是变化量。`),
            t(`This compares only the starting readings, not the changes.`, `这里只比较了起始读数，而不是变化量。`),
            off1(`$|${u} - ${w}|$`, ` $|${u} - ${w}|$ `),
          ],
        ),
      );
    },
  ),
  spec(
    "Computing Integer Amounts in Context",
    "在情境中计算整数量",
    ["solving-problems-using-the-four-operations-on-rational-numbers"],
    (rng, hard) => {
      const [w, n, f] = [rng.int(10, 40), rng.int(2, 9), rng.int(2, 9)];
      const b = n * (w + f) + rng.int(20, 200);
      if (!hard)
        return ask(
          rng,
          `An account holds $\\$${b}$. The owner makes $${n}$ withdrawals of $\\$${w}$ each. What is the balance, in dollars?`,
          `账户有 $${b}$ 美元。户主取款 $${n}$ 次，每次 $${w}$ 美元。余额是多少美元？`,
          b - n * w,
          [b + n * w, b - w, b - n - w, b - n * w + w],
          worked(
            [
              step(
                "Total the withdrawals",
                "求取款总额",
                `$${n} \\times ${w} = ${n * w}$ dollars.`,
                `$${n} \\times ${w} = ${n * w}$ 美元。`,
              ),
              step("Subtract from the balance", "从余额中减去", `$${b} - ${n * w} = ${b - n * w}$.`, `$${b} - ${n * w} = ${b - n * w}$。`),
            ],
            t(`Adding the withdrawals back: $${b - n * w} + ${n * w} = ${b}$.`, `把取款加回去：$${b - n * w} + ${n * w} = ${b}$。`),
            [
              t(`This adds the withdrawals; withdrawals take money out.`, `这里把取款加上了；取款是把钱取出。`),
              t(`This subtracts only one withdrawal; there are $${n}$.`, `这里只减了一次取款；共有 $${n}$ 次。`),
              t(
                `This subtracts $${n}$ and $${w}$ separately instead of their product.`,
                `这里分别减去了 $${n}$ 和 $${w}$，而不是它们的乘积。`,
              ),
              t(`This subtracts only $${n - 1}$ withdrawals; all $${n}$ come out.`, `这里只减了 $${n - 1}$ 次取款；$${n}$ 次都要减。`),
            ],
          ),
        );
      const v = b - n * (w + f) + 2 * w;
      return ask(
        rng,
        `An account holds $\\$${b}$. The owner makes $${n}$ withdrawals of $\\$${w}$ each, is charged a fee of $\\$${f}$ on each withdrawal, and then deposits $\\$${2 * w}$. What is the balance, in dollars?`,
        `账户有 $${b}$ 美元。户主取款 $${n}$ 次，每次 $${w}$ 美元，每次收手续费 $${f}$ 美元，然后存入 $${2 * w}$ 美元。余额是多少美元？`,
        v,
        [b - n * w + 2 * w, b - n * (w + f), b - n * w - f + 2 * w, b - n * (w + f) - 2 * w],
        worked(
          [
            step("Cost of one withdrawal", "一次取款的花费", `$${w} + ${f} = ${w + f}$ dollars.`, `$${w} + ${f} = ${w + f}$ 美元。`),
            step(
              "Cost of all of them",
              "全部取款的花费",
              `$${n} \\times ${w + f} = ${n * (w + f)}$ dollars.`,
              `$${n} \\times ${w + f} = ${n * (w + f)}$ 美元。`,
            ),
            step(
              "Subtract, then add the deposit",
              "先减，再加上存款",
              `$${b} - ${n * (w + f)} + ${2 * w} = ${v}$.`,
              `$${b} - ${n * (w + f)} + ${2 * w} = ${v}$。`,
            ),
          ],
          t(
            `Working back: $${v} - ${2 * w} + ${n * (w + f)} = ${b}$, the starting balance.`,
            `倒推：$${v} - ${2 * w} + ${n * (w + f)} = ${b}$，正是起始余额。`,
          ),
          [
            t(`This leaves out the fees of $\\$${f}$ on each withdrawal.`, `这里漏掉了每次取款 $${f}$ 美元的手续费。`),
            t(`This leaves out the deposit of $\\$${2 * w}$.`, `这里漏掉了 $${2 * w}$ 美元的存款。`),
            t(
              `This charges the fee only once; it is charged on each of the $${n}$ withdrawals.`,
              `这里只收了一次手续费；$${n}$ 次取款每次都收。`,
            ),
            t(`This subtracts the deposit; a deposit adds money.`, `这里把存款减去了；存款是把钱存入。`),
          ],
        ),
      );
    },
  ),
  spec("Identifying Place Value and Properties", "判断位值和运算性质", ["properties-of-real-number-operations"], (rng, hard) => {
    const [a, b, c, d] = [rng.int(1, 9), rng.int(0, 9), rng.int(1, 9), rng.int(1, 9)];
    const [x, y, z] = [rng.int(2, 15), rng.int(2, 15), rng.int(2, 15)];
    if (!hard)
      return ask(
        rng,
        `What is the digit in the hundreds place of $${a}{,}${b}${c}${d}$ plus the digit in its ones place?`,
        `$${a}{,}${b}${c}${d}$ 的百位数字加个位数字等于多少？`,
        b + d,
        [a + d, c + d, a + b, b + c === b + d ? b + d + 1 : b + c],
        worked(
          [
            step(
              "Name the places",
              "写出各数位",
              `Thousands $${a}$, hundreds $${b}$, tens $${c}$, ones $${d}$.`,
              `千位 $${a}$，百位 $${b}$，十位 $${c}$，个位 $${d}$。`,
            ),
            step("Add the two digits", "两个数字相加", `$${b} + ${d} = ${b + d}$.`, `$${b} + ${d} = ${b + d}$。`),
          ],
          t(
            `$${a}(1000) + ${b}(100) + ${c}(10) + ${d} = ${a * 1000 + b * 100 + c * 10 + d}$, so the hundreds digit is $${b}$ and the ones digit is $${d}$.`,
            `$${a}(1000) + ${b}(100) + ${c}(10) + ${d} = ${a * 1000 + b * 100 + c * 10 + d}$，所以百位是 $${b}$，个位是 $${d}$。`,
          ),
          [
            t(`This uses the thousands digit $${a}$ instead of the hundreds digit.`, `这里用了千位数字 $${a}$，而不是百位数字。`),
            t(`This uses the tens digit $${c}$ instead of the hundreds digit.`, `这里用了十位数字 $${c}$，而不是百位数字。`),
            t(
              `This adds the thousands and hundreds digits; the second digit is the ones digit $${d}$.`,
              `这里把千位和百位相加了；第二个数字应是个位 $${d}$。`,
            ),
            b + c === b + d
              ? off1(`$${b} + ${d}$`, ` $${b} + ${d}$ `)
              : t(`This uses the tens digit $${c}$ instead of the ones digit.`, `这里用了十位数字 $${c}$，而不是个位数字。`),
          ],
        ),
      );
    return words(
      rng,
      t(
        `Which property is shown by $${x}(${y} + ${z}) = ${x}(${y}) + ${x}(${z})$?`,
        `$${x}(${y} + ${z}) = ${x}(${y}) + ${x}(${z})$ 体现了哪个性质？`,
      ),
      t("distributive", "分配律"),
      [t("commutative", "交换律"), t("associative", "结合律"), t("identity", "单位元性质")],
      worked(
        [
          step(
            "See what changes",
            "看哪里变了",
            `The factor $${x}$ outside the parentheses is multiplied by each term of the sum $${y} + ${z}$.`,
            `括号外的因数 $${x}$ 分别乘以和 $${y} + ${z}$ 的每一项。`,
          ),
          step(
            "Name the property",
            "说出性质",
            `Multiplying across a sum is the distributive property.`,
            `把乘法分配到和的每一项上就是分配律。`,
          ),
        ],
        t(
          `Both sides equal $${x * (y + z)}$: $${x}(${y + z}) = ${x * (y + z)}$ and $${x * y} + ${x * z} = ${x * (y + z)}$.`,
          `两边都等于 $${x * (y + z)}$：$${x}(${y + z}) = ${x * (y + z)}$，$${x * y} + ${x * z} = ${x * (y + z)}$。`,
        ),
        [
          t(
            `The commutative property swaps the order, as in $a + b = b + a$; nothing is swapped here.`,
            `交换律是交换顺序，如 $a + b = b + a$；这里没有交换。`,
          ),
          t(
            `The associative property regroups, as in $(a + b) + c = a + (b + c)$; it does not multiply across a sum.`,
            `结合律是改变分组，如 $(a + b) + c = a + (b + c)$；它不把乘法分配到和上。`,
          ),
          t(`An identity property adds $0$ or multiplies by $1$; neither happens here.`, `单位元性质是加 $0$ 或乘 $1$；这里都没有。`),
        ],
      ),
    );
  }),
  spec("Adding Fractions", "分数加法", ["adding-fractions-with-unlike-denominators"], (rng, hard) => {
    const [a0, b, c0, d] = [rng.int(1, 7), rng.int(2, 9), rng.int(1, 7), rng.int(2, 9)];
    const [a, c] = [lowest(a0, b), lowest(c0, d)];
    const p = rng.int(1, 3);
    if (!hard) {
      const s = Q.of(a * d + c * b, b * d);
      return ask(
        rng,
        `What is $\\frac{${a}}{${b}} + \\frac{${c}}{${d}}$?`,
        `$\\frac{${a}}{${b}} + \\frac{${c}}{${d}}$ 等于多少？`,
        s,
        [Q.of(a + c, b + d), Q.of(a + c, b * d), Q.of(a * c, b * d), Q.of(a * d + c * b + 1, b * d)],
        worked(
          [
            step(
              "Use a common denominator",
              "通分",
              `With denominator $${b * d}$: $\\frac{${a}}{${b}} = \\frac{${a * d}}{${b * d}}$ and $\\frac{${c}}{${d}} = \\frac{${c * b}}{${b * d}}$.`,
              `以 $${b * d}$ 为分母：$\\frac{${a}}{${b}} = \\frac{${a * d}}{${b * d}}$，$\\frac{${c}}{${d}} = \\frac{${c * b}}{${b * d}}$。`,
            ),
            step(
              "Add the numerators",
              "分子相加",
              `$\\frac{${a * d} + ${c * b}}{${b * d}} = \\frac{${a * d + c * b}}{${b * d}} = ${s.toLatex()}$.`,
              `$\\frac{${a * d} + ${c * b}}{${b * d}} = \\frac{${a * d + c * b}}{${b * d}} = ${s.toLatex()}$。`,
            ),
          ],
          t(
            `Subtracting back: $${s.toLatex()} - \\frac{${c}}{${d}} = ${fr(a, b)}$.`,
            `减回去：$${s.toLatex()} - \\frac{${c}}{${d}} = ${fr(a, b)}$。`,
          ),
          [
            t(
              `This adds the numerators and the denominators; fractions are added over a common denominator.`,
              `这里分子加分子、分母加分母；分数要先通分再相加。`,
            ),
            t(
              `This puts $${a} + ${c}$ over $${b * d}$ without scaling the numerators.`,
              `这里把 $${a} + ${c}$ 放在 $${b * d}$ 上，却没有把分子相应扩大。`,
            ),
            t(`This multiplies the fractions instead of adding them.`, `这里把分数相乘了，而不是相加。`),
            t(
              `This has one too many in the numerator; $${a * d} + ${c * b} = ${a * d + c * b}$.`,
              `这里分子多了 $1$；$${a * d} + ${c * b} = ${a * d + c * b}$。`,
            ),
          ],
        ),
      );
    }
    const whole = Q.of(p * (a + 1) + a, a + 1);
    const part = Q.of(a, a + 1).add(Q.of(c, d));
    const s = whole.add(Q.of(c, d));
    return ask(
      rng,
      `What is $${p}\\frac{${a}}{${a + 1}} + \\frac{${c}}{${d}}$?`,
      `$${p}\\frac{${a}}{${a + 1}} + \\frac{${c}}{${d}}$ 等于多少？`,
      s,
      [Q.of(p + a + c, a + 1 + d), part, s.add(Q.of(1)), Q.of(p * a + c, a + 1 + d)],
      worked(
        [
          step(
            "Add the fractional parts",
            "分数部分相加",
            `$\\frac{${a}}{${a + 1}} + \\frac{${c}}{${d}} = \\frac{${a * d} + ${c * (a + 1)}}{${(a + 1) * d}} = ${part.toLatex()}$.`,
            `$\\frac{${a}}{${a + 1}} + \\frac{${c}}{${d}} = \\frac{${a * d} + ${c * (a + 1)}}{${(a + 1) * d}} = ${part.toLatex()}$。`,
          ),
          step(
            "Add the whole part",
            "加上整数部分",
            `$${p} + ${part.toLatex()} = ${s.toLatex()}$.`,
            `$${p} + ${part.toLatex()} = ${s.toLatex()}$。`,
          ),
        ],
        t(
          `As an improper fraction, $${p}\\frac{${a}}{${a + 1}} = ${whole.toLatex()}$, and $${whole.toLatex()} + \\frac{${c}}{${d}} = ${s.toLatex()}$.`,
          `写成假分数 $${p}\\frac{${a}}{${a + 1}} = ${whole.toLatex()}$，而 $${whole.toLatex()} + \\frac{${c}}{${d}} = ${s.toLatex()}$。`,
        ),
        [
          t(
            `This adds every number on top and every number below; fractions do not add that way.`,
            `这里把上面的数全加、下面的数全加；分数不能这样相加。`,
          ),
          t(`This drops the whole part $${p}$.`, `这里丢掉了整数部分 $${p}$。`),
          t(`This adds one whole too many; the whole part is $${p}$.`, `这里多加了一个整数 $1$；整数部分是 $${p}$。`),
          t(
            `This multiplies the whole part by the numerator and adds the denominators; neither step is valid.`,
            `这里用整数部分乘分子，又把分母相加；这两步都不成立。`,
          ),
        ],
      ),
    );
  }),
  spec("Subtracting Fractions", "分数减法", ["adding-and-subtracting-fractions"], (rng, hard) => {
    const [a0, b, c0, d] = [rng.int(5, 12), rng.int(2, 6), rng.int(1, 4), rng.int(7, 11)];
    const [a, c] = [lowest(a0, b), lowest(c0, d)];
    const p = rng.int(2, 6);
    if (!hard) {
      const s = Q.of(a * d - c * b, b * d);
      return ask(
        rng,
        `What is $\\frac{${a}}{${b}} - \\frac{${c}}{${d}}$?`,
        `$\\frac{${a}}{${b}} - \\frac{${c}}{${d}}$ 等于多少？`,
        s,
        [Q.of(a - c, b - d), Q.of(a - c, b * d), Q.of(a * d + c * b, b * d), Q.of(a * d - c * b + 1, b * d)],
        worked(
          [
            step(
              "Use a common denominator",
              "通分",
              `With denominator $${b * d}$: $\\frac{${a}}{${b}} = \\frac{${a * d}}{${b * d}}$ and $\\frac{${c}}{${d}} = \\frac{${c * b}}{${b * d}}$.`,
              `以 $${b * d}$ 为分母：$\\frac{${a}}{${b}} = \\frac{${a * d}}{${b * d}}$，$\\frac{${c}}{${d}} = \\frac{${c * b}}{${b * d}}$。`,
            ),
            step(
              "Subtract the numerators",
              "分子相减",
              `$\\frac{${a * d} - ${c * b}}{${b * d}} = \\frac{${a * d - c * b}}{${b * d}} = ${s.toLatex()}$.`,
              `$\\frac{${a * d} - ${c * b}}{${b * d}} = \\frac{${a * d - c * b}}{${b * d}} = ${s.toLatex()}$。`,
            ),
          ],
          t(
            `Adding back: $${s.toLatex()} + \\frac{${c}}{${d}} = ${fr(a, b)}$.`,
            `加回去：$${s.toLatex()} + \\frac{${c}}{${d}} = ${fr(a, b)}$。`,
          ),
          [
            t(
              `This subtracts the numerators and the denominators separately; fractions need a common denominator.`,
              `这里分子减分子、分母减分母；分数要先通分。`,
            ),
            t(
              `This puts $${a} - ${c}$ over $${b * d}$ without scaling the numerators.`,
              `这里把 $${a} - ${c}$ 放在 $${b * d}$ 上，却没有把分子相应扩大。`,
            ),
            t(`This adds the fractions instead of subtracting.`, `这里把分数相加了，而不是相减。`),
            t(
              `This has one too many in the numerator; $${a * d} - ${c * b} = ${a * d - c * b}$.`,
              `这里分子多了 $1$；$${a * d} - ${c * b} = ${a * d - c * b}$。`,
            ),
          ],
        ),
      );
    }
    const len = Q.of(p * b + 1, b);
    const s = len.sub(Q.of(c, d));
    return ask(
      rng,
      `A rope is $${p}\\frac{1}{${b}}$ feet long, and a piece $\\frac{${c}}{${d}}$ feet long is cut off. How many feet are left?`,
      `绳子长 $${p}\\frac{1}{${b}}$ 英尺，剪掉 $\\frac{${c}}{${d}}$ 英尺。还剩多少英尺？`,
      s,
      [len.add(Q.of(c, d)), Q.of(1, b).sub(Q.of(c, d)), s.add(Q.of(1)), Q.of(p * b + 1 - c, b + d)],
      worked(
        [
          step(
            "Write the length as a fraction",
            "把长度写成分数",
            `$${p}\\frac{1}{${b}} = \\frac{${p * b + 1}}{${b}}$.`,
            `$${p}\\frac{1}{${b}} = \\frac{${p * b + 1}}{${b}}$。`,
          ),
          step(
            "Use a common denominator",
            "通分",
            `$\\frac{${(p * b + 1) * d}}{${b * d}} - \\frac{${c * b}}{${b * d}} = \\frac{${(p * b + 1) * d - c * b}}{${b * d}}$.`,
            `$\\frac{${(p * b + 1) * d}}{${b * d}} - \\frac{${c * b}}{${b * d}} = \\frac{${(p * b + 1) * d - c * b}}{${b * d}}$。`,
          ),
          step(
            "Simplify",
            "化简",
            `$\\frac{${(p * b + 1) * d - c * b}}{${b * d}} = ${s.toLatex()}$.`,
            `$\\frac{${(p * b + 1) * d - c * b}}{${b * d}} = ${s.toLatex()}$。`,
          ),
        ],
        t(
          `The piece and the rest make the whole rope: $${s.toLatex()} + \\frac{${c}}{${d}} = \\frac{${p * b + 1}}{${b}}$.`,
          `剪下的和剩下的合起来是整根绳子：$${s.toLatex()} + \\frac{${c}}{${d}} = \\frac{${p * b + 1}}{${b}}$。`,
        ),
        [
          t(`This adds the piece; cutting it off subtracts.`, `这里把剪下的部分加上了；剪掉应该相减。`),
          t(`This drops the whole part $${p}$ of the length.`, `这里丢掉了长度的整数部分 $${p}$。`),
          t(`This counts one foot too many; the whole part is $${p}$.`, `这里多算了 $1$ 英尺；整数部分是 $${p}$。`),
          t(
            `This subtracts across the numerators and adds the denominators; fractions need a common denominator.`,
            `这里分子相减而分母相加；分数要先通分。`,
          ),
        ],
      ),
    );
  }),
  spec("Multiplying Fractions", "分数乘法", ["fractions-of-fractions"], (rng, hard) => {
    const [a0, b, c0, d] = [rng.int(1, 8), rng.int(2, 9), rng.int(1, 8), rng.int(2, 9)];
    const [a, c] = [lowest(a0, b), lowest(c0, d)];
    const k = rng.int(2, 9);
    if (!hard) {
      const s = Q.of(a * c, b * d);
      return ask(
        rng,
        `What is $\\frac{${a}}{${b}} \\times \\frac{${c}}{${d}}$?`,
        `$\\frac{${a}}{${b}} \\times \\frac{${c}}{${d}}$ 等于多少？`,
        s,
        [Q.of(a * d, b * c), Q.of(a + c, b + d), Q.of(a + c, b * d), Q.of(a * c + 1, b * d)],
        worked(
          [
            step(
              "Multiply straight across",
              "分子乘分子，分母乘分母",
              `$\\frac{${a} \\times ${c}}{${b} \\times ${d}} = \\frac{${a * c}}{${b * d}}$.`,
              `$\\frac{${a} \\times ${c}}{${b} \\times ${d}} = \\frac{${a * c}}{${b * d}}$。`,
            ),
            step("Simplify", "化简", `$\\frac{${a * c}}{${b * d}} = ${s.toLatex()}$.`, `$\\frac{${a * c}}{${b * d}} = ${s.toLatex()}$。`),
          ],
          t(
            `Dividing back: $${s.toLatex()} \\div \\frac{${c}}{${d}} = ${fr(a, b)}$.`,
            `除回去：$${s.toLatex()} \\div \\frac{${c}}{${d}} = ${fr(a, b)}$。`,
          ),
          [
            t(
              `This multiplies by the reciprocal of $\\frac{${c}}{${d}}$, which divides instead.`,
              `这里乘了 $\\frac{${c}}{${d}}$ 的倒数，那是除法。`,
            ),
            t(`This adds the numerators and the denominators; the question multiplies.`, `这里分子相加、分母相加；题目是乘法。`),
            t(`This adds the numerators instead of multiplying them.`, `这里把分子相加了，而不是相乘。`),
            t(
              `This has one too many in the numerator; $${a} \\times ${c} = ${a * c}$.`,
              `这里分子多了 $1$；$${a} \\times ${c} = ${a * c}$。`,
            ),
          ],
        ),
      );
    }
    const s = Q.of(a * c * k, d);
    return ask(
      rng,
      `What is $\\frac{${a}}{${b}} \\times \\frac{${c}}{${d}} \\times ${k * b}$?`,
      `$\\frac{${a}}{${b}} \\times \\frac{${c}}{${d}} \\times ${k * b}$ 等于多少？`,
      s,
      [Q.of(a * c, b * d), Q.of(a * c * k, b), Q.of(a * c * k + 1, d), Q.of(a * c * k * b, d)],
      worked(
        [
          step(
            "Cancel the first denominator",
            "约去第一个分母",
            `$\\frac{${a}}{${b}} \\times ${k * b} = ${a} \\times ${k} = ${a * k}$.`,
            `$\\frac{${a}}{${b}} \\times ${k * b} = ${a} \\times ${k} = ${a * k}$。`,
          ),
          step(
            "Multiply by the other fraction",
            "再乘另一个分数",
            `$${a * k} \\times \\frac{${c}}{${d}} = \\frac{${a * k * c}}{${d}} = ${s.toLatex()}$.`,
            `$${a * k} \\times \\frac{${c}}{${d}} = \\frac{${a * k * c}}{${d}} = ${s.toLatex()}$。`,
          ),
        ],
        t(
          `Multiplying everything across: $\\frac{${a} \\times ${c} \\times ${k * b}}{${b} \\times ${d}} = \\frac{${a * c * k * b}}{${b * d}} = ${s.toLatex()}$.`,
          `全部直接相乘：$\\frac{${a} \\times ${c} \\times ${k * b}}{${b} \\times ${d}} = \\frac{${a * c * k * b}}{${b * d}} = ${s.toLatex()}$。`,
        ),
        [
          t(`This leaves out the factor $${k * b}$.`, `这里漏掉了因数 $${k * b}$。`),
          t(
            `This cancels $${b}$ against the wrong denominator; $${k * b}$ cancels the $${b}$, and $${d}$ stays below.`,
            `这里约错了分母；$${k * b}$ 约去的是 $${b}$，$${d}$ 留在分母。`,
          ),
          t(
            `This has one too many in the numerator; $${a} \\times ${c} \\times ${k} = ${a * c * k}$.`,
            `这里分子多了 $1$；$${a} \\times ${c} \\times ${k} = ${a * c * k}$。`,
          ),
          t(`This multiplies by $${k * b}$ but never divides by the denominator $${b}$.`, `这里乘了 $${k * b}$，却没有除以分母 $${b}$。`),
        ],
      ),
    );
  }),
  spec("Dividing With Fractions", "分数除法", ["dividing-fractions"], (rng, hard) => {
    const [a0, b, c0, d] = [rng.int(1, 8), rng.int(2, 9), rng.int(1, 8), rng.int(2, 9)];
    const [a, c] = [lowest(a0, b), lowest(c0, d)];
    const [n, k] = [rng.int(2, 9), rng.int(2, 6)];
    if (!hard) {
      const s = Q.of(a * d, b * c);
      const flip = fr(d, c);
      return ask(
        rng,
        `What is $\\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}$?`,
        `$\\frac{${a}}{${b}} \\div \\frac{${c}}{${d}}$ 等于多少？`,
        s,
        [Q.of(a * c, b * d), Q.of(b * c, a * d), Q.of(a + d, b + c), Q.of(a * d + 1, b * c)],
        worked(
          [
            step(
              "Flip the divisor",
              "把除数颠倒",
              `The reciprocal of $\\frac{${c}}{${d}}$ is $${flip}$.`,
              `$\\frac{${c}}{${d}}$ 的倒数是 $${flip}$。`,
            ),
            step(
              "Multiply",
              "相乘",
              `$\\frac{${a}}{${b}} \\times ${flip} = \\frac{${a * d}}{${b * c}} = ${s.toLatex()}$.`,
              `$\\frac{${a}}{${b}} \\times ${flip} = \\frac{${a * d}}{${b * c}} = ${s.toLatex()}$。`,
            ),
          ],
          t(
            `Multiplying back: $${s.toLatex()} \\times \\frac{${c}}{${d}} = ${fr(a, b)}$.`,
            `乘回去：$${s.toLatex()} \\times \\frac{${c}}{${d}} = ${fr(a, b)}$。`,
          ),
          [
            t(`This multiplies the fractions without flipping the divisor.`, `这里直接相乘，没有把除数颠倒。`),
            t(
              `This flips the first fraction instead of the second, which gives the reciprocal of the answer.`,
              `这里颠倒的是第一个分数而不是第二个，得到的是答案的倒数。`,
            ),
            t(
              `This adds across after flipping; dividing by a fraction multiplies by its reciprocal.`,
              `这里颠倒后却交叉相加；除以分数等于乘它的倒数。`,
            ),
            t(
              `This has one too many in the numerator; $${a} \\times ${d} = ${a * d}$.`,
              `这里分子多了 $1$；$${a} \\times ${d} = ${a * d}$。`,
            ),
          ],
        ),
      );
    }
    return ask(
      rng,
      `A ribbon $${n * a}$ feet long is cut into pieces each $\\frac{${a}}{${k}}$ feet long. How many pieces are there?`,
      `一条 $${n * a}$ 英尺长的丝带被剪成每段 $\\frac{${a}}{${k}}$ 英尺。共有多少段？`,
      n * k,
      [n, Q.of(n * a * a, k), n * a * k, n * k + 1],
      worked(
        [
          step(
            "Divide the length by the piece",
            "总长除以每段长",
            `$${n * a} \\div \\frac{${a}}{${k}} = ${n * a} \\times ${a === 1 ? k : `\\frac{${k}}{${a}}`}$.`,
            `$${n * a} \\div \\frac{${a}}{${k}} = ${n * a} \\times ${a === 1 ? k : `\\frac{${k}}{${a}}`}$。`,
          ),
          a === 1
            ? step("Multiply", "相乘", `$${n} \\times ${k} = ${n * k}$.`, `$${n} \\times ${k} = ${n * k}$。`)
            : step(
                "Simplify",
                "化简",
                `$\\frac{${n * a} \\times ${k}}{${a}} = ${n} \\times ${k} = ${n * k}$.`,
                `$\\frac{${n * a} \\times ${k}}{${a}} = ${n} \\times ${k} = ${n * k}$。`,
              ),
        ],
        t(
          `$${n * k}$ pieces of $\\frac{${a}}{${k}}$ feet make $\\frac{${n * k * a}}{${k}} = ${n * a}$ feet.`,
          `$${n * k}$ 段、每段 $\\frac{${a}}{${k}}$ 英尺，合计 $\\frac{${n * k * a}}{${k}} = ${n * a}$ 英尺。`,
        ),
        [
          t(
            `This divides by $${a}$ only and leaves out the $${k}$ in the piece length.`,
            `这里只除以了 $${a}$，漏掉了每段长度中的 $${k}$。`,
          ),
          t(`This multiplies the length by the piece length instead of dividing.`, `这里用总长乘每段长，而不是相除。`),
          t(`This multiplies by $${k}$ but does not divide by $${a}$.`, `这里乘了 $${k}$，却没有除以 $${a}$。`),
          off1(`$${n} \\times ${k}$`, ` $${n} \\times ${k}$ `),
        ],
      ),
    );
  }),
  spec("Finding a Midpoint Between Fractions", "求两个分数的中点", ["adding-and-subtracting-fractions"], (rng, hard) => {
    const [a0, b, c0, d] = [rng.int(1, 8), rng.int(2, 9), rng.int(1, 8), rng.int(2, 9)];
    const [a, c] = [lowest(a0, b), lowest(c0, d)];
    const u = rng.int(1, 3);
    if (!hard) {
      const mid = Q.of(a + u, b);
      return ask(
        rng,
        `Which number is halfway between $\\frac{${a}}{${b}}$ and $\\frac{${a + 2 * u}}{${b}}$?`,
        `哪个数在 $\\frac{${a}}{${b}}$ 和 $\\frac{${a + 2 * u}}{${b}}$ 的正中间？`,
        mid,
        [Q.of(a + u, 2 * b), Q.of(2 * a + 2 * u, b), Q.of(a + u + 1, b), Q.of(u, b)],
        worked(
          [
            step(
              "Average the numerators",
              "取分子的平均数",
              `The denominators match, so average the numerators: $\\frac{${a} + ${a + 2 * u}}{2} = ${a + u}$.`,
              `分母相同，所以取分子的平均数：$\\frac{${a} + ${a + 2 * u}}{2} = ${a + u}$。`,
            ),
            step(
              "Write the midpoint",
              "写出中点",
              `$\\frac{${a + u}}{${b}} = ${mid.toLatex()}$.`,
              `$\\frac{${a + u}}{${b}} = ${mid.toLatex()}$。`,
            ),
          ],
          t(
            `The midpoint is $\\frac{${u}}{${b}}$ from each end: $\\frac{${a}}{${b}} + \\frac{${u}}{${b}} = \\frac{${a + u}}{${b}}$ and $\\frac{${a + u}}{${b}} + \\frac{${u}}{${b}} = \\frac{${a + 2 * u}}{${b}}$.`,
            `中点到两端都是 $\\frac{${u}}{${b}}$：$\\frac{${a}}{${b}} + \\frac{${u}}{${b}} = \\frac{${a + u}}{${b}}$，$\\frac{${a + u}}{${b}} + \\frac{${u}}{${b}} = \\frac{${a + 2 * u}}{${b}}$。`,
          ),
          [
            t(
              `This averages the numerators and then halves again by doubling the denominator.`,
              `这里取了分子的平均数，又把分母加倍，等于再除了一次 $2$。`,
            ),
            t(`This adds the two numbers but does not divide by $2$.`, `这里把两个数相加了，但没有除以 $2$。`),
            t(`This is $\\frac{1}{${b}}$ past the midpoint.`, `这比中点多了 $\\frac{1}{${b}}$。`),
            t(
              `This is half the distance between the numbers, not the point halfway between them.`,
              `这是两数距离的一半，而不是两数正中间的点。`,
            ),
          ],
        ),
      );
    }
    const mid = Q.of(a * d + c * b, 2 * b * d);
    const same = Q.of(a + c, b + d).eq(mid);
    return ask(
      rng,
      `Which number is halfway between $\\frac{${a}}{${b}}$ and $\\frac{${c}}{${d}}$?`,
      `哪个数在 $\\frac{${a}}{${b}}$ 和 $\\frac{${c}}{${d}}$ 的正中间？`,
      mid,
      [
        same ? Q.of(a + c + 1, b + d) : Q.of(a + c, b + d),
        Q.of(a * d + c * b, b * d),
        Q.of(a + c, 2 * b * d),
        Q.of(a * d + c * b + 1, 2 * b * d),
      ],
      worked(
        [
          step(
            "Add the fractions",
            "两分数相加",
            `$\\frac{${a}}{${b}} + \\frac{${c}}{${d}} = \\frac{${a * d} + ${c * b}}{${b * d}} = \\frac{${a * d + c * b}}{${b * d}}$.`,
            `$\\frac{${a}}{${b}} + \\frac{${c}}{${d}} = \\frac{${a * d} + ${c * b}}{${b * d}} = \\frac{${a * d + c * b}}{${b * d}}$。`,
          ),
          step(
            "Divide by 2",
            "除以 2",
            `$\\frac{${a * d + c * b}}{${b * d}} \\div 2 = \\frac{${a * d + c * b}}{${2 * b * d}} = ${mid.toLatex()}$.`,
            `$\\frac{${a * d + c * b}}{${b * d}} \\div 2 = \\frac{${a * d + c * b}}{${2 * b * d}} = ${mid.toLatex()}$。`,
          ),
        ],
        t(
          `The midpoint is the same distance from both ends: $${mid.toLatex()} - ${fr(a, b)} = ${fr(c, d)} - ${mid.toLatex()} = ${mid.sub(Q.of(a, b)).toLatex()}$.`,
          `中点到两端的距离相等：$${mid.toLatex()} - ${fr(a, b)} = ${fr(c, d)} - ${mid.toLatex()} = ${mid.sub(Q.of(a, b)).toLatex()}$。`,
        ),
        [
          same
            ? t(
                `This adds $1$ to the sum of the numerators and puts it over the sum of the denominators; fractions do not combine that way.`,
                `这里把分子之和加 $1$ 再放在分母之和上；分数不能这样合并。`,
              )
            : t(
                `This adds the numerators and the denominators; the midpoint is the sum of the fractions divided by $2$.`,
                `这里分子加分子、分母加分母；中点是两分数之和除以 $2$。`,
              ),
          t(`This adds the fractions but does not divide by $2$.`, `这里把两分数相加了，但没有除以 $2$。`),
          t(
            `This puts $${a} + ${c}$ over $${2 * b * d}$ without scaling the numerators to the common denominator.`,
            `这里把 $${a} + ${c}$ 放在 $${2 * b * d}$ 上，却没有把分子按公分母扩大。`,
          ),
          t(
            `This has one too many in the numerator; $${a * d} + ${c * b} = ${a * d + c * b}$.`,
            `这里分子多了 $1$；$${a * d} + ${c * b} = ${a * d + c * b}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Locating Numbers on a Number Line", "在数轴上定位", ["identifying-rational-numbers-on-a-number-line"], (rng, hard) => {
    const [a, d, k, n] = [rng.int(-9, 9), rng.int(2, 8), rng.int(1, 3), rng.pick([4, 5])];
    const m = rng.int(1, n - 1);
    if (!hard)
      return ask(
        rng,
        `On a number line, point $P$ is $${d}$ units to the left of $${a}$. What number is at $P$?`,
        `数轴上点 $P$ 在 $${a}$ 左边 $${d}$ 个单位处。$P$ 表示什么数？`,
        a - d,
        [a + d, d - a === a - d ? a - d + 1 : d - a, a, a - d - 1],
        worked(
          [step("Move left", "向左移动", `Moving left subtracts: $${a} - ${d} = ${a - d}$.`, `向左移就是减：$${a} - ${d} = ${a - d}$。`)],
          t(
            `Moving $${d}$ units right from $${a - d}$ returns to $${a - d} + ${d} = ${a}$.`,
            `从 $${a - d}$ 向右移 $${d}$ 个单位回到 $${a - d} + ${d} = ${a}$。`,
          ),
          [
            t(`This moves right; moving left subtracts.`, `这里向右移了；向左移应该减。`),
            d - a === a - d
              ? t(`This is $1$ unit to the right of $P$.`, `这在 $P$ 右边 $1$ 个单位处。`)
              : t(`This subtracts in the wrong order, $${d} - (${a})$.`, `这里减的顺序反了，算成了 $${d} - (${a})$。`),
            t(`This is the starting point; $P$ is $${d}$ units away from it.`, `这是起点；$P$ 离它 $${d}$ 个单位。`),
            t(`This is $1$ unit too far to the left.`, `这里向左多移了 $1$ 个单位。`),
          ],
        ),
      );
    return ask(
      rng,
      `On a number line, the distance from $${a}$ to $${a + k * n}$ is divided into $${n}$ equal parts. What number is $${m}$ parts to the right of $${a}$?`,
      `数轴上从 $${a}$ 到 $${a + k * n}$ 的距离被分成 $${n}$ 等份。$${a}$ 右边第 $${m}$ 份处是什么数？`,
      a + k * m,
      [a + m, a + k * n, k * m, a + k * m + 1],
      worked(
        [
          step("Find the length", "求总长", `$${a + k * n} - (${a}) = ${k * n}$.`, `$${a + k * n} - (${a}) = ${k * n}$。`),
          step("Find one part", "求一份的长", `$${k * n} \\div ${n} = ${k}$.`, `$${k * n} \\div ${n} = ${k}$。`),
          step("Count the parts", "数份数", `$${a} + ${m}(${k}) = ${a + k * m}$.`, `$${a} + ${m}(${k}) = ${a + k * m}$。`),
        ],
        t(
          `The remaining $${n - m}$ parts reach the far end: $${a + k * m} + ${n - m}(${k}) = ${a + k * n}$.`,
          `剩下的 $${n - m}$ 份到达另一端：$${a + k * m} + ${n - m}(${k}) = ${a + k * n}$。`,
        ),
        [
          t(
            `This takes each part as $1$ unit; each part is $${k * n} \\div ${n} = ${k}$.`,
            `这里把每份当作 $1$ 个单位；每份是 $${k * n} \\div ${n} = ${k}$。`,
          ),
          t(`This is the right end, $${n}$ parts from $${a}$, not $${m}$ parts.`, `这是右端点，离 $${a}$ 有 $${n}$ 份，而不是 $${m}$ 份。`),
          t(`This is the distance moved; it still has to be added to $${a}$.`, `这是移动的距离；还要加上 $${a}$。`),
          t(`This is $1$ unit past the point.`, `这比该点多了 $1$ 个单位。`),
        ],
      ),
      numberLineFigure(a, a + k * n, n, m),
    );
  }),
  spec("Ordering Rational Numbers", "给有理数排序", ["comparing-rational-numbers"], (rng, hard) => {
    const [a0, b, c] = [rng.int(1, 3), rng.int(5, 9), rng.int(1, 9)];
    const a = lowest(a0, b);
    const v1 = -c;
    const v2 = c * 10 + b;
    if (!hard)
      return words(
        rng,
        t(
          `Which number is greatest: $${v1}$, $\\frac{${a}}{${b}}$, $${c}$ or $${c}.${b}$?`,
          `哪个数最大：$${v1}$、$\\frac{${a}}{${b}}$、$${c}$，还是 $${c}.${b}$？`,
        ),
        t(`$${c}.${b}$`, `$${c}.${b}$`),
        [t(`$${v1}$`, `$${v1}$`), t(`$\\frac{${a}}{${b}}$`, `$\\frac{${a}}{${b}}$`), t(`$${c}$`, `$${c}$`)],
        worked(
          [
            step(
              "Set aside the negative",
              "排除负数",
              `$${v1}$ is the only negative number, so it is the least.`,
              `$${v1}$ 是唯一的负数，所以最小。`,
            ),
            step(
              "Compare with 1",
              "与 1 比较",
              `$\\frac{${a}}{${b}}$ has a numerator less than its denominator, so it is less than $1$, while $${c}$ and $${c}.${b}$ are at least $1$.`,
              `$\\frac{${a}}{${b}}$ 分子小于分母，所以小于 $1$，而 $${c}$ 和 $${c}.${b}$ 都不小于 $1$。`,
            ),
            step(
              "Compare the last two",
              "比较最后两个",
              `$${c}.${b} = ${c} + 0.${b}$, which is more than $${c}$.`,
              `$${c}.${b} = ${c} + 0.${b}$，比 $${c}$ 大。`,
            ),
          ],
          t(
            `In tenths: $${c} = \\frac{${c * 10}}{10}$ and $${c}.${b} = \\frac{${v2}}{10}$, and $${v2} > ${c * 10}$.`,
            `化成十分之几：$${c} = \\frac{${c * 10}}{10}$，$${c}.${b} = \\frac{${v2}}{10}$，而 $${v2} > ${c * 10}$。`,
          ),
          [
            t(`A negative number is less than every positive number in the list.`, `负数比列表中的每个正数都小。`),
            t(
              `$\\frac{${a}}{${b}}$ is less than $1$ because $${a} < ${b}$, so it is less than $${c}$.`,
              `因为 $${a} < ${b}$，$\\frac{${a}}{${b}}$ 小于 $1$，所以小于 $${c}$。`,
            ),
            t(
              `$${c}$ is less than $${c}.${b}$, which is $${c}$ plus $${b}$ tenths.`,
              `$${c}$ 比 $${c}.${b}$ 小，后者是 $${c}$ 再加 $${b}$ 个十分之一。`,
            ),
          ],
        ),
      );
    return words(
      rng,
      t(
        `Which list orders $-\\frac{${a}}{${b}}$, $0.${b}$, $-${c}$ and $\\frac{${b + 1}}{${b}}$ from least to greatest?`,
        `哪一列把 $-\\frac{${a}}{${b}}$、$0.${b}$、$-${c}$、$\\frac{${b + 1}}{${b}}$ 从小到大排列？`,
      ),
      t(`$-${c}, -\\frac{${a}}{${b}}, 0.${b}, \\frac{${b + 1}}{${b}}$`, `$-${c}, -\\frac{${a}}{${b}}, 0.${b}, \\frac{${b + 1}}{${b}}$`),
      [
        t(`$-\\frac{${a}}{${b}}, -${c}, 0.${b}, \\frac{${b + 1}}{${b}}$`, `$-\\frac{${a}}{${b}}, -${c}, 0.${b}, \\frac{${b + 1}}{${b}}$`),
        t(`$-${c}, -\\frac{${a}}{${b}}, \\frac{${b + 1}}{${b}}, 0.${b}$`, `$-${c}, -\\frac{${a}}{${b}}, \\frac{${b + 1}}{${b}}, 0.${b}$`),
        t(`$\\frac{${b + 1}}{${b}}, 0.${b}, -\\frac{${a}}{${b}}, -${c}$`, `$\\frac{${b + 1}}{${b}}, 0.${b}, -\\frac{${a}}{${b}}, -${c}$`),
      ],
      worked(
        [
          step(
            "Order the negatives",
            "给负数排序",
            `$\\frac{${a}}{${b}} < 1$, so $-${c} \\le -1 < -\\frac{${a}}{${b}}$.`,
            `$\\frac{${a}}{${b}} < 1$，所以 $-${c} \\le -1 < -\\frac{${a}}{${b}}$。`,
          ),
          step(
            "Order the positives",
            "给正数排序",
            `$0.${b} < 1 < \\frac{${b + 1}}{${b}}$, since $\\frac{${b + 1}}{${b}} = 1\\frac{1}{${b}}$.`,
            `$0.${b} < 1 < \\frac{${b + 1}}{${b}}$，因为 $\\frac{${b + 1}}{${b}} = 1\\frac{1}{${b}}$。`,
          ),
          step("Put them together", "合起来", `Negatives come first, then positives.`, `负数在前，正数在后。`),
        ],
        t(
          `As decimals: $-${c}$, $-\\frac{${a}}{${b}} \\approx ${(-a / b).toFixed(2)}$, $0.${b}$, $\\frac{${b + 1}}{${b}} \\approx ${((b + 1) / b).toFixed(2)}$, which increase from left to right.`,
          `化成小数：$-${c}$、$-\\frac{${a}}{${b}} \\approx ${(-a / b).toFixed(2)}$、$0.${b}$、$\\frac{${b + 1}}{${b}} \\approx ${((b + 1) / b).toFixed(2)}$，从左到右递增。`,
        ),
        [
          t(
            `This puts $-\\frac{${a}}{${b}}$ first, but $-${c}$ is farther left because $${c} > \\frac{${a}}{${b}}$.`,
            `这里把 $-\\frac{${a}}{${b}}$ 排在最前，但 $-${c}$ 更靠左，因为 $${c} > \\frac{${a}}{${b}}$。`,
          ),
          t(
            `This puts $\\frac{${b + 1}}{${b}}$ before $0.${b}$, but $0.${b}$ is less than $1$ and $\\frac{${b + 1}}{${b}}$ is more than $1$.`,
            `这里把 $\\frac{${b + 1}}{${b}}$ 排在 $0.${b}$ 前，但 $0.${b}$ 小于 $1$，$\\frac{${b + 1}}{${b}}$ 大于 $1$。`,
          ),
          t(`This lists the numbers from greatest to least.`, `这是从大到小的顺序。`),
        ],
      ),
    );
  }),
  spec("Estimating Square Roots", "估计平方根", ["approximating-square-roots"], (rng, hard) => {
    const n = rng.int(3, 15);
    const add = rng.int(1, 2 * n);
    const v = n * n + add;
    const bracket = step(
      "Find the nearby squares",
      "找相邻的平方数",
      `$${n}^2 = ${n * n}$ and $${n + 1}^2 = ${(n + 1) ** 2}$, and $${n * n} < ${v} < ${(n + 1) ** 2}$.`,
      `$${n}^2 = ${n * n}$，$${n + 1}^2 = ${(n + 1) ** 2}$，而 $${n * n} < ${v} < ${(n + 1) ** 2}$。`,
    );
    const below = t(
      `$${n}^2 = ${n * n}$ is less than $${v}$, so $\\sqrt{${v}}$ is more than $${n}$.`,
      `$${n}^2 = ${n * n}$ 小于 $${v}$，所以 $\\sqrt{${v}}$ 大于 $${n}$。`,
    );
    const above = t(
      `$${n + 1}^2 = ${(n + 1) ** 2}$ is already more than $${v}$, so $\\sqrt{${v}}$ is less than $${n + 1}$.`,
      `$${n + 1}^2 = ${(n + 1) ** 2}$ 已经大于 $${v}$，所以 $\\sqrt{${v}}$ 小于 $${n + 1}$。`,
    );
    const root = Math.sqrt(v).toFixed(2);
    if (!hard)
      return askText(
        rng,
        `The value of $\\sqrt{${v}}$ lies between which two consecutive whole numbers?`,
        `$\\sqrt{${v}}$ 的值在哪两个连续整数之间？`,
        opt(`${n} \\text{ and } ${n + 1}`),
        [
          opt(`${n - 1} \\text{ and } ${n}`),
          opt(`${n + 1} \\text{ and } ${n + 2}`),
          opt(`${n + 2} \\text{ and } ${n + 3}`),
          opt(`${2 * n} \\text{ and } ${2 * n + 1}`),
        ],
        worked(
          [bracket, step("Take square roots", "开平方", `So $${n} < \\sqrt{${v}} < ${n + 1}$.`, `所以 $${n} < \\sqrt{${v}} < ${n + 1}$。`)],
          t(`A calculator gives $\\sqrt{${v}} \\approx ${root}$.`, `计算器给出 $\\sqrt{${v}} \\approx ${root}$。`),
          [
            below,
            above,
            t(
              `$${n + 2}^2 = ${(n + 2) ** 2}$ is far more than $${v}$, so the root is smaller than these.`,
              `$${n + 2}^2 = ${(n + 2) ** 2}$ 远大于 $${v}$，所以平方根比这些数小。`,
            ),
            t(
              `This doubles $${n}$; squaring these numbers gives $${4 * n * n}$ or more, far above $${v}$.`,
              `这里把 $${n}$ 加倍了；这些数的平方至少是 $${4 * n * n}$，远大于 $${v}$。`,
            ),
          ],
        ),
      );
    const near = add <= n ? n : n + 1;
    const half = `${n * n + n}.25`;
    return ask(
      rng,
      `To the nearest whole number, what is $\\sqrt{${v}}$?`,
      `$\\sqrt{${v}}$ 四舍五入到整数是多少？`,
      near,
      [near === n ? n + 1 : n, near + 1 === n + 1 ? n + 2 : near + 1, Math.round(v / 2), near - 1 === n ? n - 1 : near - 1],
      worked(
        [
          bracket,
          step(
            "Test the halfway point",
            "检验中间值",
            `$(${n}.5)^2 = ${half}$, and $${v}$ is ${near === n ? "less" : "more"} than that, so $\\sqrt{${v}}$ is ${near === n ? "below" : "above"} $${n}.5$.`,
            `$(${n}.5)^2 = ${half}$，而 $${v}$ ${near === n ? "小于" : "大于"}它，所以 $\\sqrt{${v}}$ ${near === n ? "小于" : "大于"} $${n}.5$。`,
          ),
          step("Round", "取整", `$\\sqrt{${v}}$ rounds to $${near}$.`, `$\\sqrt{${v}}$ 取整为 $${near}$。`),
        ],
        t(
          `A calculator gives $\\sqrt{${v}} \\approx ${root}$, which rounds to $${near}$.`,
          `计算器给出 $\\sqrt{${v}} \\approx ${root}$，取整为 $${near}$。`,
        ),
        [
          near === n
            ? t(
                `$\\sqrt{${v}}$ is below $${n}.5$ because $(${n}.5)^2 = ${half}$ is more than $${v}$, so it rounds down.`,
                `因为 $(${n}.5)^2 = ${half}$ 大于 $${v}$，$\\sqrt{${v}}$ 小于 $${n}.5$，所以舍去。`,
              )
            : t(
                `$\\sqrt{${v}}$ is above $${n}.5$ because $(${n}.5)^2 = ${half}$ is less than $${v}$, so it rounds up.`,
                `因为 $(${n}.5)^2 = ${half}$ 小于 $${v}$，$\\sqrt{${v}}$ 大于 $${n}.5$，所以进一。`,
              ),
          above,
          t(`This halves $${v}$; a square root is not half the number.`, `这里把 $${v}$ 除以了 $2$；平方根不是这个数的一半。`),
          below,
        ],
      ),
    );
  }),
  spec("Finding a Whole From a Ratio", "由比求整体", ["reasoning-with-equivalent-ratios"], (rng, hard) => {
    const [a, b, u, c] = [rng.int(2, 9), rng.int(2, 9), rng.int(2, 12), rng.int(1, 5)];
    if (!hard)
      return ask(
        rng,
        `The ratio of cats to dogs at a shelter is $${a} : ${b}$. If there are $${a * u}$ cats, how many cats and dogs are there in all?`,
        `收容所猫与狗的比是 $${a} : ${b}$。若有 $${a * u}$ 只猫，猫和狗共有多少只？`,
        (a + b) * u,
        [b * u, a * u + b, (a + b) * a * u, (a + b) * u + 1],
        worked(
          [
            step(
              "Find one part",
              "求一份",
              `The cats are $${a}$ parts, so one part is $${a * u} \\div ${a} = ${u}$.`,
              `猫占 $${a}$ 份，所以一份是 $${a * u} \\div ${a} = ${u}$。`,
            ),
            step("Count all the parts", "数总份数", `$${a} + ${b} = ${a + b}$ parts.`, `$${a} + ${b} = ${a + b}$ 份。`),
            step("Multiply", "相乘", `$${a + b} \\times ${u} = ${(a + b) * u}$.`, `$${a + b} \\times ${u} = ${(a + b) * u}$。`),
          ],
          t(
            `$${a * u}$ cats and $${b} \\times ${u} = ${b * u}$ dogs make $${(a + b) * u}$, and $${a * u} : ${b * u} = ${a} : ${b}$.`,
            `$${a * u}$ 只猫加 $${b} \\times ${u} = ${b * u}$ 只狗共 $${(a + b) * u}$ 只，且 $${a * u} : ${b * u} = ${a} : ${b}$。`,
          ),
          [
            t(`This is the number of dogs only.`, `这只是狗的数量。`),
            t(
              `This adds $${b}$ dogs; $${b}$ is a number of parts, and each part is $${u}$ animals.`,
              `这里加了 $${b}$ 只狗；$${b}$ 是份数，每份是 $${u}$ 只。`,
            ),
            t(
              `This multiplies the parts by the number of cats instead of by the size of one part.`,
              `这里用份数乘猫的只数，而不是乘一份的大小。`,
            ),
            off1(`$${a + b} \\times ${u}$`, ` $${a + b} \\times ${u}$ `),
          ],
        ),
      );
    const total = (a + 2 * c + b) * u;
    return ask(
      rng,
      `The ratio of red to blue to green beads is $${a + c} : ${b} : ${c}$. If there are $${total}$ beads in all, how many more red beads are there than green beads?`,
      `红、蓝、绿珠子的比是 $${a + c} : ${b} : ${c}$。若共有 $${total}$ 颗，红珠比绿珠多多少颗？`,
      a * u,
      [(a + c) * u, b * u, (a + 2 * c) * u, a * u + 1],
      worked(
        [
          step(
            "Count the parts",
            "数总份数",
            `$${a + c} + ${b} + ${c} = ${a + b + 2 * c}$ parts.`,
            `$${a + c} + ${b} + ${c} = ${a + b + 2 * c}$ 份。`,
          ),
          step("Find one part", "求一份", `$${total} \\div ${a + b + 2 * c} = ${u}$.`, `$${total} \\div ${a + b + 2 * c} = ${u}$。`),
          step(
            "Compare red with green",
            "比较红与绿",
            `Red has $${a + c} - ${c} = ${a}$ more parts, so $${a} \\times ${u} = ${a * u}$ more beads.`,
            `红比绿多 $${a + c} - ${c} = ${a}$ 份，所以多 $${a} \\times ${u} = ${a * u}$ 颗。`,
          ),
        ],
        t(
          `Red $${(a + c) * u}$, blue $${b * u}$ and green $${c * u}$ total $${total}$, and $${(a + c) * u} - ${c * u} = ${a * u}$.`,
          `红 $${(a + c) * u}$、蓝 $${b * u}$、绿 $${c * u}$ 共 $${total}$ 颗，而 $${(a + c) * u} - ${c * u} = ${a * u}$。`,
        ),
        [
          t(`This is the number of red beads, not how many more than green.`, `这是红珠的数量，而不是比绿珠多的数量。`),
          t(`This is the number of blue beads.`, `这是蓝珠的数量。`),
          t(`This adds the red and green beads instead of subtracting.`, `这里把红珠和绿珠相加了，而不是相减。`),
          off1(`$${a} \\times ${u}$`, ` $${a} \\times ${u}$ `),
        ],
      ),
    );
  }),
  spec("Comparing Ratios", "比较比", ["further-reasoning-with-equivalent-ratios"], (rng, hard) => {
    const [a, b, c, k] = [rng.int(2, 9), rng.int(10, 15), rng.int(2, 9), rng.int(2, 5)];
    const d = rng.int(16, 20);
    const ac = a * d;
    const cb = c * b;
    if (!hard)
      return words(
        rng,
        t(
          `Mix $A$ uses $${a}$ cups of juice for every $${b}$ cups of water, and mix $B$ uses $${k * a}$ cups of juice for every $${k * b}$ cups of water. Which statement is true?`,
          `混合物 $A$ 每 $${b}$ 杯水用 $${a}$ 杯果汁，混合物 $B$ 每 $${k * b}$ 杯水用 $${k * a}$ 杯果汁。哪个说法正确？`,
        ),
        t("The two mixes have the same ratio.", "两种混合物的比相同。"),
        [
          t("Mix $A$ has more juice per cup of water.", "$A$ 每杯水含的果汁更多。"),
          t("Mix $B$ has more juice per cup of water.", "$B$ 每杯水含的果汁更多。"),
          t("The ratios cannot be compared.", "这两个比无法比较。"),
        ],
        worked(
          [
            step(
              "Simplify mix B",
              "化简 B 的比",
              `Divide both terms by $${k}$: $${k * a} : ${k * b} = ${a} : ${b}$.`,
              `两项都除以 $${k}$：$${k * a} : ${k * b} = ${a} : ${b}$。`,
            ),
            step(
              "Compare",
              "比较",
              `Both mixes use $${a}$ cups of juice for every $${b}$ cups of water.`,
              `两种混合物都是每 $${b}$ 杯水用 $${a}$ 杯果汁。`,
            ),
          ],
          t(
            `The cross products match: $${a} \\times ${k * b} = ${k * a * b}$ and $${k * a} \\times ${b} = ${k * a * b}$.`,
            `交叉乘积相等：$${a} \\times ${k * b} = ${k * a * b}$，$${k * a} \\times ${b} = ${k * a * b}$。`,
          ),
          [
            t(
              `Both mixes have $\\frac{${a}}{${b}}$ cup of juice per cup of water, so $A$ does not have more.`,
              `两种混合物每杯水都含 $\\frac{${a}}{${b}}$ 杯果汁，所以 $A$ 并不更多。`,
            ),
            t(
              `Mix $B$ uses more cups of each, but in the same proportion, so it is no stronger.`,
              `$B$ 两样都用得多，但比例相同，所以并不更浓。`,
            ),
            t(`Ratios can be compared by simplifying them or by cross products.`, `比可以通过化简或交叉乘积来比较。`),
          ],
        ),
      );
    const same = ac === cb;
    const c2 = same ? c + 1 : c;
    const greater = a * d > c2 * b;
    return words(
      rng,
      t(
        `Team $A$ won $${a}$ of $${b}$ games, and team $B$ won $${c2}$ of $${d}$ games. Which team has the higher ratio of wins to games?`,
        `$A$ 队 $${b}$ 场赢 $${a}$ 场，$B$ 队 $${d}$ 场赢 $${c2}$ 场。哪队胜率更高？`,
      ),
      greater ? t("Team $A$", "$A$ 队") : t("Team $B$", "$B$ 队"),
      [
        greater ? t("Team $B$", "$B$ 队") : t("Team $A$", "$A$ 队"),
        t("The ratios are equal.", "两者相等。"),
        t("Both ratios are greater than $1$.", "两队的胜率都大于 $1$。"),
      ],
      worked(
        [
          step(
            "Write the ratios",
            "写出两个比",
            `Team $A$: $\\frac{${a}}{${b}}$. Team $B$: $\\frac{${c2}}{${d}}$.`,
            `$A$ 队：$\\frac{${a}}{${b}}$。$B$ 队：$\\frac{${c2}}{${d}}$。`,
          ),
          step(
            "Cross multiply",
            "交叉相乘",
            `$${a} \\times ${d} = ${a * d}$ and $${c2} \\times ${b} = ${c2 * b}$.`,
            `$${a} \\times ${d} = ${a * d}$，$${c2} \\times ${b} = ${c2 * b}$。`,
          ),
          step(
            "Compare",
            "比较",
            `$${a * d} ${greater ? ">" : "<"} ${c2 * b}$, so team $${greater ? "A" : "B"}$ has the higher ratio.`,
            `$${a * d} ${greater ? ">" : "<"} ${c2 * b}$，所以 $${greater ? "A" : "B"}$ 队胜率更高。`,
          ),
        ],
        t(
          `Over the common denominator $${b * d}$: $\\frac{${a}}{${b}} = \\frac{${a * d}}{${b * d}}$ and $\\frac{${c2}}{${d}} = \\frac{${c2 * b}}{${b * d}}$.`,
          `化成公分母 $${b * d}$：$\\frac{${a}}{${b}} = \\frac{${a * d}}{${b * d}}$，$\\frac{${c2}}{${d}} = \\frac{${c2 * b}}{${b * d}}$。`,
        ),
        [
          t(
            `Team $${greater ? "B" : "A"}$ has the smaller ratio: its cross product is $${greater ? c2 * b : a * d}$, less than $${greater ? a * d : c2 * b}$.`,
            `$${greater ? "B" : "A"}$ 队的比更小：它的交叉乘积是 $${greater ? c2 * b : a * d}$，小于 $${greater ? a * d : c2 * b}$。`,
          ),
          t(
            `The cross products $${a * d}$ and $${c2 * b}$ differ, so the ratios are not equal.`,
            `交叉乘积 $${a * d}$ 和 $${c2 * b}$ 不同，所以两个比不相等。`,
          ),
          t(
            `Each team won fewer games than it played, so both ratios are less than $1$.`,
            `每队赢的场数都少于比赛场数，所以两个比都小于 $1$。`,
          ),
        ],
      ),
    );
  }),
  spec("Solving Fuel Mileage Problems", "解决油耗问题", ["solving-problems-using-unit-rates"], (rng, hard) => {
    const [m, g, p, k] = [rng.int(15, 45), rng.int(2, 20), rng.int(2, 6), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `A car travels $${m}$ miles per gallon. How many gallons does it need for a trip of $${m * g}$ miles?`,
        `一辆车每加仑行驶 $${m}$ 英里。行驶 $${m * g}$ 英里需要多少加仑？`,
        g,
        [m * m * g, m + g, g + 1, 2 * g],
        worked(
          [
            step(
              "Divide the distance by the mileage",
              "距离除以每加仑里程",
              `$${m * g} \\div ${m} = ${g}$ gallons.`,
              `$${m * g} \\div ${m} = ${g}$ 加仑。`,
            ),
          ],
          t(
            `$${g}$ gallons at $${m}$ miles each cover $${g} \\times ${m} = ${m * g}$ miles.`,
            `$${g}$ 加仑、每加仑 $${m}$ 英里，共 $${g} \\times ${m} = ${m * g}$ 英里。`,
          ),
          [
            t(`This multiplies the distance by the mileage instead of dividing.`, `这里用距离乘每加仑里程，而不是相除。`),
            t(
              `This adds $${m}$ and $${g}$; the gallons are the distance divided by the mileage.`,
              `这里把 $${m}$ 和 $${g}$ 相加了；加仑数是距离除以每加仑里程。`,
            ),
            t(
              `This is one gallon more than needed; $${g}$ gallons cover exactly $${m * g}$ miles.`,
              `这比需要的多 $1$ 加仑；$${g}$ 加仑正好行驶 $${m * g}$ 英里。`,
            ),
            t(`This doubles the gallons; $${g}$ gallons already cover the trip.`, `这里把加仑数加倍了；$${g}$ 加仑已经够全程。`),
          ],
        ),
      );
    return ask(
      rng,
      `A car travels $${m}$ miles per gallon, and gas costs $\\$${p}$ per gallon. How much does the fuel cost for a trip of $${m * g * k}$ miles, in dollars?`,
      `一辆车每加仑行驶 $${m}$ 英里，油价每加仑 $${p}$ 美元。行驶 $${m * g * k}$ 英里的油费是多少美元？`,
      g * k * p,
      [g * k, m * p, m * g * k * p, g * k * p + p],
      worked(
        [
          step(
            "Find the gallons",
            "求加仑数",
            `$${m * g * k} \\div ${m} = ${g * k}$ gallons.`,
            `$${m * g * k} \\div ${m} = ${g * k}$ 加仑。`,
          ),
          step(
            "Find the cost",
            "求费用",
            `$${g * k} \\times ${p} = ${g * k * p}$ dollars.`,
            `$${g * k} \\times ${p} = ${g * k * p}$ 美元。`,
          ),
        ],
        t(
          `Working back: $${g * k * p} \\div ${p} = ${g * k}$ gallons, and $${g * k} \\times ${m} = ${m * g * k}$ miles.`,
          `倒推：$${g * k * p} \\div ${p} = ${g * k}$ 加仑，$${g * k} \\times ${m} = ${m * g * k}$ 英里。`,
        ),
        [
          t(`This is the number of gallons, not the cost.`, `这是加仑数，不是费用。`),
          t(
            `This multiplies the mileage by the price; the gallons used are the distance divided by the mileage.`,
            `这里用每加仑里程乘油价；用油量是距离除以每加仑里程。`,
          ),
          t(`This multiplies the distance by the price without dividing by the mileage.`, `这里用距离乘油价，没有除以每加仑里程。`),
          t(`This pays for one gallon too many.`, `这里多付了 $1$ 加仑的钱。`),
        ],
      ),
    );
  }),
  spec("Working With a Rate of Change", "变化率", ["modeling-with-linear-functions"], (rng, hard) => {
    const [s, r, h, k] = [rng.int(20, 200), rng.int(2, 15), rng.int(2, 12), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `A tank holds $${s}$ gallons, and water is added at $${r}$ gallons per hour. How many gallons are in the tank after $${h}$ hours?`,
        `水箱有 $${s}$ 加仑水，每小时加入 $${r}$ 加仑。$${h}$ 小时后有多少加仑？`,
        s + r * h,
        [r * h, s - r * h, s + r, (s + r) * h],
        worked(
          [
            step(
              "Find the water added",
              "求加入的水量",
              `$${r} \\times ${h} = ${r * h}$ gallons.`,
              `$${r} \\times ${h} = ${r * h}$ 加仑。`,
            ),
            step("Add the starting amount", "加上原有水量", `$${s} + ${r * h} = ${s + r * h}$.`, `$${s} + ${r * h} = ${s + r * h}$。`),
          ],
          t(
            `The gain over $${h}$ hours is $${s + r * h} - ${s} = ${r * h}$, which is $${r}$ per hour.`,
            `$${h}$ 小时增加了 $${s + r * h} - ${s} = ${r * h}$，正是每小时 $${r}$。`,
          ),
          [
            t(`This is only the water added; the tank started with $${s}$ gallons.`, `这只是加入的水量；水箱原有 $${s}$ 加仑。`),
            t(`This subtracts; water is being added.`, `这里减了；水是在加入。`),
            t(`This adds only one hour of water; $${h}$ hours pass.`, `这里只加了一小时的水量；过了 $${h}$ 小时。`),
            t(
              `This multiplies the starting amount by $${h}$ as well; only the rate is multiplied by the time.`,
              `这里把原有水量也乘了 $${h}$；只有速率要乘时间。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `A tank held $${s}$ gallons and held $${s + r * k}$ gallons $${k}$ hours later. If the rate stays the same, how many gallons will it hold $${h}$ hours after the start?`,
      `水箱原有 $${s}$ 加仑，$${k}$ 小时后有 $${s + r * k}$ 加仑。若速率不变，从开始算起 $${h}$ 小时后有多少加仑？`,
      s + r * h,
      [s + r * k + r, s + r * k * h, r * h, s + r * h + k],
      worked(
        [
          step(
            "Find the rate",
            "求速率",
            `$\\frac{${s + r * k} - ${s}}{${k}} = \\frac{${r * k}}{${k}} = ${r}$ gallons per hour.`,
            `$\\frac{${s + r * k} - ${s}}{${k}} = \\frac{${r * k}}{${k}} = ${r}$ 加仑每小时。`,
          ),
          step(
            "Use the rate",
            "用速率计算",
            `$${s} + ${r}(${h}) = ${s} + ${r * h} = ${s + r * h}$.`,
            `$${s} + ${r}(${h}) = ${s} + ${r * h} = ${s + r * h}$。`,
          ),
        ],
        t(
          `The same rule gives the reading at $${k}$ hours: $${s} + ${r}(${k}) = ${s + r * k}$.`,
          `同一规则给出 $${k}$ 小时时的读数：$${s} + ${r}(${k}) = ${s + r * k}$。`,
        ),
        [
          t(
            `This adds one hour after the $${k}$-hour reading; the question asks about $${h}$ hours after the start.`,
            `这里在 $${k}$ 小时读数上又加了一小时；题目问的是开始后 $${h}$ 小时。`,
          ),
          t(`This uses the whole increase $${r * k}$ as if it were the hourly rate.`, `这里把总增加量 $${r * k}$ 当成了每小时的速率。`),
          t(`This leaves out the starting $${s}$ gallons.`, `这里漏掉了原有的 $${s}$ 加仑。`),
          t(`This adds $${k}$; the $${k}$ hours are used only to find the rate.`, `这里加了 $${k}$；$${k}$ 小时只用来求速率。`),
        ],
      ),
    );
  }),
  spec("Finding Position or Travel Time", "求位置或行驶时间", ["speed-distance-time", "units-of-time-and-elapsed-time"], (rng, hard) => {
    const [v, h, st, m] = [rng.int(4, 14) * 5, rng.int(2, 8), rng.int(1, 9), rng.pick([15, 30, 45])];
    if (!hard)
      return ask(
        rng,
        `A train travels at $${v}$ miles per hour. How many hours does it take to go $${v * h}$ miles?`,
        `火车每小时行驶 $${v}$ 英里。走 $${v * h}$ 英里需要多少小时？`,
        h,
        [v * v * h, v + h, h + 1, 2 * h],
        worked(
          [step("Divide distance by rate", "距离除以速度", `$${v * h} \\div ${v} = ${h}$ hours.`, `$${v * h} \\div ${v} = ${h}$ 小时。`)],
          t(
            `In $${h}$ hours at $${v}$ miles per hour the train goes $${v} \\times ${h} = ${v * h}$ miles.`,
            `以每小时 $${v}$ 英里行驶 $${h}$ 小时，火车走 $${v} \\times ${h} = ${v * h}$ 英里。`,
          ),
          [
            t(`This multiplies the distance by the speed instead of dividing.`, `这里用距离乘速度，而不是相除。`),
            t(`This adds $${v}$ and $${h}$; time is distance divided by rate.`, `这里把 $${v}$ 和 $${h}$ 相加了；时间等于距离除以速度。`),
            t(
              `In $${h + 1}$ hours the train would go $${v * (h + 1)}$ miles, more than $${v * h}$.`,
              `$${h + 1}$ 小时火车会走 $${v * (h + 1)}$ 英里，超过 $${v * h}$。`,
            ),
            t(
              `This doubles the time; in $${2 * h}$ hours the train would go $${2 * v * h}$ miles.`,
              `这里把时间加倍了；$${2 * h}$ 小时火车会走 $${2 * v * h}$ 英里。`,
            ),
          ],
        ),
      );
    const end = st * 60 + h * 60 + m;
    const hh = Math.floor(end / 60);
    const mm = end % 60;
    const fmt = (a: number, b: number) => `${a}{:}${b === 0 ? "00" : b}`;
    const wrongMin = t(
      `This has the wrong minutes; the bus leaves on the hour, so it arrives at $${m}$ minutes past.`,
      `这里分钟错了；车整点出发，所以到达时是过 $${m}$ 分。`,
    );
    return ask(
      rng,
      `A bus leaves at $${st}{:}00$, and the trip takes $${h}$ hours and $${m}$ minutes. Using a $24$-hour clock, at what time does it arrive?`,
      `公共汽车 $${st}{:}00$ 出发，行程 $${h}$ 小时 $${m}$ 分钟。按 $24$ 小时制，它几点到达？`,
      fmt(hh, mm),
      [fmt(hh + 1, mm), fmt(hh, (mm + 15) % 60), fmt(hh - 1, mm), fmt(st + h, (m + 30) % 60), fmt(hh + 2, mm)],
      worked(
        [
          step(
            "Add the hours",
            "加上小时",
            `$${st}{:}00$ plus $${h}$ hours is $${st + h}{:}00$.`,
            `$${st}{:}00$ 加 $${h}$ 小时是 $${st + h}{:}00$。`,
          ),
          step(
            "Add the minutes",
            "加上分钟",
            `$${st + h}{:}00$ plus $${m}$ minutes is $${fmt(hh, mm)}$.`,
            `$${st + h}{:}00$ 加 $${m}$ 分钟是 $${fmt(hh, mm)}$。`,
          ),
        ],
        t(
          `From $${st}{:}00$ to $${fmt(hh, mm)}$ is $${h} \\times 60 + ${m} = ${h * 60 + m}$ minutes, which is $${h}$ hours $${m}$ minutes.`,
          `从 $${st}{:}00$ 到 $${fmt(hh, mm)}$ 是 $${h} \\times 60 + ${m} = ${h * 60 + m}$ 分钟，即 $${h}$ 小时 $${m}$ 分钟。`,
        ),
        [
          t(`This adds an extra hour; $${m}$ minutes do not make a full hour.`, `这里多加了一小时；$${m}$ 分钟不满一小时。`),
          wrongMin,
          t(`This adds one hour too few.`, `这里少加了一小时。`),
          wrongMin,
          t(`This adds two extra hours.`, `这里多加了两小时。`),
        ],
      ),
    );
  }),
  spec("Finding an Average Speed", "求平均速度", ["further-speed-distance-time"], (rng, hard) => {
    const [d, h, v1, v2, t1, t2] = [
      rng.int(4, 12) * 10,
      rng.int(2, 8),
      rng.int(6, 12) * 5,
      rng.int(2, 5) * 5,
      rng.int(1, 4),
      rng.int(1, 4),
    ];
    if (!hard)
      return ask(
        rng,
        `A car travels $${d * h}$ miles in $${h}$ hours. What is the average speed, in miles per hour?`,
        `一辆汽车 $${h}$ 小时行驶了 $${d * h}$ 英里。平均速度是每小时多少英里？`,
        d,
        [d * h, d + h, Q.of(h, d), d + 10],
        worked(
          [
            step(
              "Divide distance by time",
              "距离除以时间",
              `$${d * h} \\div ${h} = ${d}$ miles per hour.`,
              `$${d * h} \\div ${h} = ${d}$ 英里每小时。`,
            ),
          ],
          t(
            `At $${d}$ miles per hour for $${h}$ hours the car goes $${d} \\times ${h} = ${d * h}$ miles.`,
            `以每小时 $${d}$ 英里行驶 $${h}$ 小时，汽车走 $${d} \\times ${h} = ${d * h}$ 英里。`,
          ),
          [
            t(`This is the distance, not the speed; divide it by the time.`, `这是距离，不是速度；要除以时间。`),
            t(
              `This adds $${h}$ to the speed; $${d * h} \\div ${h}$ is exactly $${d}$.`,
              `这里给速度加了 $${h}$；$${d * h} \\div ${h}$ 恰好是 $${d}$。`,
            ),
            t(
              `This divides the wrong way and drops a factor; speed is miles divided by hours.`,
              `这里除反了还丢了因数；速度是英里数除以小时数。`,
            ),
            t(`This is $10$ more than the quotient $${d * h} \\div ${h} = ${d}$.`, `这比商 $${d * h} \\div ${h} = ${d}$ 多 $10$。`),
          ],
        ),
      );
    const D = v1 * t1 + v2 * t2;
    const T = t1 + t2;
    const avg = Q.of(D, T);
    const same = Q.of(v1 + v2, 2).eq(avg);
    return ask(
      rng,
      `A car travels at $${v1}$ miles per hour for $${t1}$ hours and at $${v2}$ miles per hour for $${t2}$ hours. What is its average speed for the whole trip, in miles per hour?`,
      `汽车以每小时 $${v1}$ 英里行驶 $${t1}$ 小时，再以每小时 $${v2}$ 英里行驶 $${t2}$ 小时。全程平均速度是每小时多少英里？`,
      avg,
      [same ? Q.of(v1 + v2 + 5, 2) : Q.of(v1 + v2, 2), Q.of(D, 2), D, Q.of(D + 5, T)],
      worked(
        [
          step(
            "Find each distance",
            "求每段距离",
            `$${v1} \\times ${t1} = ${v1 * t1}$ and $${v2} \\times ${t2} = ${v2 * t2}$ miles.`,
            `$${v1} \\times ${t1} = ${v1 * t1}$ 和 $${v2} \\times ${t2} = ${v2 * t2}$ 英里。`,
          ),
          step(
            "Total the trip",
            "求全程",
            `$${v1 * t1} + ${v2 * t2} = ${D}$ miles in $${t1} + ${t2} = ${T}$ hours.`,
            `$${T}$ 小时共 $${v1 * t1} + ${v2 * t2} = ${D}$ 英里。`,
          ),
          step("Divide", "相除", `$\\frac{${D}}{${T}} = ${avg.toLatex()}$.`, `$\\frac{${D}}{${T}} = ${avg.toLatex()}$。`),
        ],
        t(
          `At $${avg.toLatex()}$ miles per hour, $${T}$ hours cover $${D}$ miles.`,
          `以每小时 $${avg.toLatex()}$ 英里，$${T}$ 小时正好走 $${D}$ 英里。`,
        ),
        [
          same
            ? t(
                `This is $\\frac{5}{2}$ more than the average speed; recheck the total distance.`,
                `这比平均速度多 $\\frac{5}{2}$；请重新检查总距离。`,
              )
            : t(
                `This averages the two speeds, which ignores that the car spends different times at them.`,
                `这里取了两个速度的平均数，忽略了两段用时不同。`,
              ),
          t(`This divides by $2$, the number of legs, instead of the total time $${T}$.`, `这里除以了段数 $2$，而不是总时间 $${T}$。`),
          t(`This is the total distance; it still has to be divided by the time.`, `这是总距离；还要除以时间。`),
          t(`This adds $5$ miles to the total distance of $${D}$.`, `这里给总距离 $${D}$ 多加了 $5$ 英里。`),
        ],
      ),
    );
  }),
  spec("Solving Multi-Leg Speed Problems", "解决多段速度问题", ["further-speed-distance-time"], (rng, hard) => {
    const [v, h, w, k] = [rng.int(6, 14) * 5, rng.int(1, 5), rng.int(4, 12) * 5, rng.int(1, 4)];
    const D = v * h + w * k;
    if (!hard)
      return ask(
        rng,
        `A driver goes $${v}$ miles per hour for $${h}$ hours and then $${w}$ miles per hour for $${k}$ hours. How many miles does the driver go in all?`,
        `司机以每小时 $${v}$ 英里开 $${h}$ 小时，再以每小时 $${w}$ 英里开 $${k}$ 小时。共开了多少英里？`,
        D,
        [(v + w) * (h + k), v * h, w * k, v * k + w * h === D ? D + 5 : v * k + w * h],
        worked(
          [
            step("First leg", "第一段", `$${v} \\times ${h} = ${v * h}$ miles.`, `$${v} \\times ${h} = ${v * h}$ 英里。`),
            step("Second leg", "第二段", `$${w} \\times ${k} = ${w * k}$ miles.`, `$${w} \\times ${k} = ${w * k}$ 英里。`),
            step("Add", "相加", `$${v * h} + ${w * k} = ${D}$.`, `$${v * h} + ${w * k} = ${D}$。`),
          ],
          t(
            `Taking away the first leg leaves $${D} - ${v * h} = ${w * k}$ miles, which is $${w}$ miles per hour for $${k}$ hours.`,
            `减去第一段剩 $${D} - ${v * h} = ${w * k}$ 英里，正是每小时 $${w}$ 英里行驶 $${k}$ 小时。`,
          ),
          [
            t(
              `This multiplies the sum of the speeds by the total time; each speed goes with its own time.`,
              `这里用速度之和乘总时间；每个速度要配它自己的时间。`,
            ),
            t(`This is the first leg only.`, `这只是第一段。`),
            t(`This is the second leg only.`, `这只是第二段。`),
            v * k + w * h === D
              ? t(`This is $5$ miles more than the total; recheck the addition.`, `这比总路程多 $5$ 英里；请重新检查加法。`)
              : t(`This pairs each speed with the other leg's time.`, `这里把每个速度配成了另一段的时间。`),
          ],
        ),
      );
    return ask(
      rng,
      `A trip of $${D}$ miles has two legs. The first takes $${h}$ hours at $${v}$ miles per hour. If the second leg is driven at $${w}$ miles per hour, how many hours does it take?`,
      `$${D}$ 英里的行程分两段。第一段以每小时 $${v}$ 英里走 $${h}$ 小时。第二段以每小时 $${w}$ 英里行驶，需要多少小时？`,
      k,
      [h, k + 1, h + k, Q.of(D, w)],
      worked(
        [
          step("First leg", "第一段", `$${v} \\times ${h} = ${v * h}$ miles.`, `$${v} \\times ${h} = ${v * h}$ 英里。`),
          step("Second leg", "第二段", `$${D} - ${v * h} = ${w * k}$ miles.`, `$${D} - ${v * h} = ${w * k}$ 英里。`),
          step("Find its time", "求用时", `$${w * k} \\div ${w} = ${k}$ hours.`, `$${w * k} \\div ${w} = ${k}$ 小时。`),
        ],
        t(`$${v * h} + ${w}(${k}) = ${v * h} + ${w * k} = ${D}$ miles.`, `$${v * h} + ${w}(${k}) = ${v * h} + ${w * k} = ${D}$ 英里。`),
        [
          t(`This is the time of the first leg.`, `这是第一段的用时。`),
          t(
            `In $${k + 1}$ hours at $${w}$ miles per hour the second leg would be $${w * (k + 1)}$ miles, more than $${w * k}$.`,
            `以每小时 $${w}$ 英里行驶 $${k + 1}$ 小时，第二段将是 $${w * (k + 1)}$ 英里，超过 $${w * k}$。`,
          ),
          t(`This is the time of the whole trip, not of the second leg.`, `这是全程用时，而不是第二段的用时。`),
          t(`This divides the whole trip by the second speed; subtract the first leg first.`, `这里用全程除以第二段速度；应先减去第一段。`),
        ],
      ),
    );
  }),
  spec("Combining Rates", "合并速率", ["work-problems"], (rng, hard) => {
    const [a, b, c, h] = [rng.int(2, 12), rng.int(2, 12), rng.int(2, 9), rng.int(2, 9)];
    const [p, q] = rng.pick([
      [3, 6],
      [4, 12],
      [6, 12],
      [10, 15],
      [12, 24],
      [6, 3],
      [12, 4],
      [20, 30],
      [8, 24],
      [5, 20],
    ] as const);
    if (!hard)
      return ask(
        rng,
        `One machine makes $${a}$ parts per minute and another makes $${b}$ parts per minute. Working together, how many parts do they make in $${c * h}$ minutes?`,
        `一台机器每分钟做 $${a}$ 个零件，另一台每分钟做 $${b}$ 个。一起工作 $${c * h}$ 分钟做多少个？`,
        (a + b) * c * h,
        [a * b * c * h, a * c * h, (a + b) * h, (a + b) * c * h + 1],
        worked(
          [
            step("Add the rates", "速率相加", `$${a} + ${b} = ${a + b}$ parts per minute.`, `$${a} + ${b} = ${a + b}$ 个每分钟。`),
            step(
              "Multiply by the time",
              "乘以时间",
              `$${a + b} \\times ${c * h} = ${(a + b) * c * h}$.`,
              `$${a + b} \\times ${c * h} = ${(a + b) * c * h}$。`,
            ),
          ],
          t(
            `Separately: $${a} \\times ${c * h} = ${a * c * h}$ and $${b} \\times ${c * h} = ${b * c * h}$, which total $${(a + b) * c * h}$.`,
            `分开算：$${a} \\times ${c * h} = ${a * c * h}$，$${b} \\times ${c * h} = ${b * c * h}$，合计 $${(a + b) * c * h}$。`,
          ),
          [
            t(`This multiplies the rates; machines working together add their rates.`, `这里把速率相乘了；一起工作时速率相加。`),
            t(`This counts only the first machine.`, `这里只算了第一台机器。`),
            t(`This uses $${h}$ minutes instead of $${c * h}$.`, `这里用了 $${h}$ 分钟，而不是 $${c * h}$ 分钟。`),
            off1(`$${a + b} \\times ${c * h}$`, ` $${a + b} \\times ${c * h}$ `),
          ],
        ),
      );
    const tm = Q.of(p * q * c, p + q);
    return ask(
      rng,
      `One pump fills a tank in $${p}$ hours, and another fills the same tank in $${q}$ hours. Working together, how many hours do they take to fill $${c}$ such tanks?`,
      `一台泵 $${p}$ 小时注满水箱，另一台 $${q}$ 小时注满同样的水箱。两台一起注满 $${c}$ 个这样的水箱要多少小时？`,
      tm,
      [Q.of((p + q) * c, 2), (p + q) * c, Q.of(c, p + q), Q.of(p * q * c + 1, p + q)],
      worked(
        [
          step(
            "Add the rates",
            "效率相加",
            `$\\frac{1}{${p}} + \\frac{1}{${q}} = \\frac{${p + q}}{${p * q}} = ${fr(p + q, p * q)}$ tank per hour.`,
            `$\\frac{1}{${p}} + \\frac{1}{${q}} = \\frac{${p + q}}{${p * q}} = ${fr(p + q, p * q)}$ 个水箱每小时。`,
          ),
          step(
            "Divide the work by the rate",
            "工作量除以效率",
            `$${c} \\div ${fr(p + q, p * q)} = \\frac{${c * p * q}}{${p + q}} = ${tm.toLatex()}$ hours.`,
            `$${c} \\div ${fr(p + q, p * q)} = \\frac{${c * p * q}}{${p + q}} = ${tm.toLatex()}$ 小时。`,
          ),
        ],
        t(
          `In $${tm.toLatex()}$ hours the pumps fill $${tm.div(Q.of(p)).toLatex()}$ and $${tm.div(Q.of(q)).toLatex()}$ tanks, which total $${c}$.`,
          `$${tm.toLatex()}$ 小时内两台泵分别注满 $${tm.div(Q.of(p)).toLatex()}$ 和 $${tm.div(Q.of(q)).toLatex()}$ 个水箱，合计 $${c}$ 个。`,
        ),
        [
          t(
            `This averages the two times; together the pumps are faster than either one alone.`,
            `这里取了两个时间的平均数；两台一起比任一台单独都快。`,
          ),
          t(`This adds the two times; working together takes less time, not more.`, `这里把两个时间相加了；一起工作用时更少，而不是更多。`),
          t(
            `This divides $${c}$ by $${p} + ${q}$; it is the rates that add, not the times.`,
            `这里用 $${c}$ 除以 $${p} + ${q}$；相加的是效率，不是时间。`,
          ),
          t(
            `This has one too many in the numerator; $${c} \\times ${p} \\times ${q} = ${c * p * q}$.`,
            `这里分子多了 $1$；$${c} \\times ${p} \\times ${q} = ${c * p * q}$。`,
          ),
        ],
      ),
    );
  }),
  spec("Finding a Percent in a Mixture", "求混合物中的百分比", ["percent-of-a-number"], (rng, hard) => {
    const [a, b, u, p, q] = [rng.int(1, 9), rng.int(1, 9), rng.int(2, 6), rng.int(2, 8) * 5, rng.int(2, 8) * 5];
    if (!hard) {
      const pct = Q.of(100 * a, a + b);
      return ask(
        rng,
        `A $${a + b}0$-ounce drink has $${a}0$ ounces of juice. What percent of the drink is juice?`,
        `$${a + b}0$ 盎司的饮料含 $${a}0$ 盎司果汁。果汁占百分之几？`,
        pct,
        [a, Q.of(100 * b, a + b), Q.of(100 * a, b), pct.add(Q.of(5))],
        worked(
          [
            step(
              "Divide the part by the whole",
              "部分除以整体",
              `$\\frac{${a}0}{${a + b}0} = ${fr(a, a + b)}$.`,
              `$\\frac{${a}0}{${a + b}0} = ${fr(a, a + b)}$。`,
            ),
            step(
              "Write it as a percent",
              "化成百分数",
              `$${fr(a, a + b)} \\times 100 = ${pct.toLatex()}$, so $${pct.toLatex()}\\%$.`,
              `$${fr(a, a + b)} \\times 100 = ${pct.toLatex()}$，即 $${pct.toLatex()}\\%$。`,
            ),
          ],
          t(
            `$${pct.toLatex()}\\%$ of $${a + b}0$ ounces is $\\frac{${pct.toLatex()}}{100} \\times ${a + b}0 = ${a}0$ ounces.`,
            `$${a + b}0$ 盎司的 $${pct.toLatex()}\\%$ 是 $\\frac{${pct.toLatex()}}{100} \\times ${a + b}0 = ${a}0$ 盎司。`,
          ),
          [
            t(
              `This drops the zero and gives a count of tens of ounces, not a percent.`,
              `这里去掉了零，得到的是几十盎司的个数，不是百分比。`,
            ),
            t(`This is the percent of the drink that is not juice.`, `这是饮料中不是果汁的部分所占的百分比。`),
            t(
              `This divides the juice by the rest of the drink instead of by the whole drink.`,
              `这里用果汁除以其余部分，而不是除以整杯饮料。`,
            ),
            t(
              `This is $5$ points more than the juice's share; recheck the division.`,
              `这比果汁所占的百分比多 $5$ 个百分点；请重新检查除法。`,
            ),
          ],
        ),
      );
    }
    const liters = u * 20;
    const [sp, sq] = [(liters * p) / 100, (liters * q) / 100];
    const mean = Q.of(p + q, 2);
    return ask(
      rng,
      `$${liters}$ liters of a $${p}\\%$ salt solution is mixed with $${liters}$ liters of a $${q}\\%$ salt solution. What is the percent of salt in the mixture?`,
      `$${liters}$ 升 $${p}\\%$ 的盐水与 $${liters}$ 升 $${q}\\%$ 的盐水混合。混合物中盐占百分之几？`,
      mean,
      [p + q, Math.max(p, q) + 5, Math.min(p, q) - 5, mean.add(Q.of(5))],
      worked(
        [
          step(
            "Find the salt in each",
            "求各自的盐量",
            `$${p}\\%$ of $${liters}$ is $${sp}$ liters, and $${q}\\%$ of $${liters}$ is $${sq}$ liters.`,
            `$${liters}$ 的 $${p}\\%$ 是 $${sp}$ 升，$${liters}$ 的 $${q}\\%$ 是 $${sq}$ 升。`,
          ),
          step(
            "Total the mixture",
            "求混合物总量",
            `$${sp + sq}$ liters of salt in $${2 * liters}$ liters.`,
            `$${2 * liters}$ 升中含盐 $${sp + sq}$ 升。`,
          ),
          step(
            "Find the percent",
            "求百分比",
            `$\\frac{${sp + sq}}{${2 * liters}} \\times 100 = ${mean.toLatex()}$, so $${mean.toLatex()}\\%$.`,
            `$\\frac{${sp + sq}}{${2 * liters}} \\times 100 = ${mean.toLatex()}$，即 $${mean.toLatex()}\\%$。`,
          ),
        ],
        t(
          `Equal amounts give the mean of the two percents: $\\frac{${p} + ${q}}{2} = ${mean.toLatex()}$.`,
          `等量混合时浓度是两个百分比的平均数：$\\frac{${p} + ${q}}{2} = ${mean.toLatex()}$。`,
        ),
        [
          t(`This adds the percents; the salt is spread through twice as much liquid.`, `这里把百分比相加了；盐分布在两倍的液体中。`),
          t(
            `A mixture cannot be saltier than the saltier solution, $${Math.max(p, q)}\\%$.`,
            `混合物不可能比较浓的那份 $${Math.max(p, q)}\\%$ 更浓。`,
          ),
          t(
            `A mixture cannot be less salty than the weaker solution, $${Math.min(p, q)}\\%$.`,
            `混合物不可能比较淡的那份 $${Math.min(p, q)}\\%$ 更淡。`,
          ),
          t(`This is $5$ points above the mean of the two percents.`, `这比两个百分比的平均数高 $5$ 个百分点。`),
        ],
      ),
    );
  }),
  spec("Converting a Rate", "换算速率", ["unit-conversions-using-units-of-time"], (rng, hard) => {
    const [v, w, k] = [rng.int(1, 30) * 60, rng.int(1, 20) * 5, rng.int(2, 5)];
    if (!hard)
      return ask(
        rng,
        `A runner covers $${v}$ feet per minute. How many feet is that per second?`,
        `跑者每分钟跑 $${v}$ 英尺。每秒是多少英尺？`,
        v / 60,
        [v * 60, v, v / 60 + 1, v / 30],
        worked(
          [
            step(
              "Relate the units",
              "联系单位",
              `One minute is $60$ seconds, so each second gets $\\frac{1}{60}$ of the distance.`,
              `$1$ 分钟是 $60$ 秒，所以每秒是距离的 $\\frac{1}{60}$。`,
            ),
            step("Divide", "相除", `$${v} \\div 60 = ${v / 60}$ feet per second.`, `$${v} \\div 60 = ${v / 60}$ 英尺每秒。`),
          ],
          t(
            `$${v / 60}$ feet each second for $60$ seconds is $${v / 60} \\times 60 = ${v}$ feet.`,
            `每秒 $${v / 60}$ 英尺，$60$ 秒是 $${v / 60} \\times 60 = ${v}$ 英尺。`,
          ),
          [
            t(
              `This multiplies by $60$; a second is shorter than a minute, so the runner covers less.`,
              `这里乘了 $60$；一秒比一分钟短，跑的距离应更少。`,
            ),
            t(`This is the distance per minute; it has not been converted.`, `这是每分钟的距离；还没有换算。`),
            t(`This is one foot per second more than $${v} \\div 60$.`, `这比 $${v} \\div 60$ 多 $1$ 英尺每秒。`),
            t(`This divides by $30$; a minute has $60$ seconds.`, `这里除以了 $30$；一分钟有 $60$ 秒。`),
          ],
        ),
      );
    return ask(
      rng,
      `A machine fills $${w}$ bottles per minute. How many bottles does it fill in $${k}$ hours?`,
      `机器每分钟装 $${w}$ 瓶。$${k}$ 小时装多少瓶？`,
      w * 60 * k,
      [w * k, w * 60, Q.of(w * k, 60), w * 3600 * k],
      worked(
        [
          step(
            "Convert the time",
            "换算时间",
            `$${k}$ hours is $${k} \\times 60 = ${60 * k}$ minutes.`,
            `$${k}$ 小时是 $${k} \\times 60 = ${60 * k}$ 分钟。`,
          ),
          step("Multiply", "相乘", `$${w} \\times ${60 * k} = ${w * 60 * k}$ bottles.`, `$${w} \\times ${60 * k} = ${w * 60 * k}$ 瓶。`),
        ],
        t(
          `Per hour the machine fills $${w} \\times 60 = ${w * 60}$, and $${w * 60} \\times ${k} = ${w * 60 * k}$.`,
          `每小时装 $${w} \\times 60 = ${w * 60}$ 瓶，$${w * 60} \\times ${k} = ${w * 60 * k}$。`,
        ),
        [
          t(`This treats each hour as one minute; an hour has $60$ minutes.`, `这里把每小时当成一分钟；一小时有 $60$ 分钟。`),
          t(`This is the number filled in one hour, not $${k}$ hours.`, `这是一小时装的瓶数，不是 $${k}$ 小时。`),
          t(`This divides by $60$; converting hours to minutes multiplies.`, `这里除以了 $60$；把小时换成分钟应该乘。`),
          t(`This uses $3600$, the seconds in an hour, but the rate is per minute.`, `这里用了 $3600$，即一小时的秒数，但速率是每分钟。`),
        ],
      ),
    );
  }),
  spec("Computing a Total From Unit Prices", "由单价计算总价", ["working-with-unit-prices"], (rng, hard) => {
    const [a, b, n, m] = [rng.int(2, 15), rng.int(2, 15), rng.int(2, 12), rng.int(2, 12)];
    const [c, l] = [rng.int(2, 9), rng.int(2, 9)];
    if (!hard) {
      const v = a * n + b * m;
      const swap = a * m + b * n === v;
      return ask(
        rng,
        `Pens cost $\\$${a}$ each and notebooks cost $\\$${b}$ each. What is the total cost, in dollars, of $${n}$ pens and $${m}$ notebooks?`,
        `钢笔每支 $${a}$ 美元，笔记本每本 $${b}$ 美元。$${n}$ 支钢笔和 $${m}$ 本笔记本共多少美元？`,
        v,
        [(a + b) * (n + m), swap ? v + 1 : a * m + b * n, a * n, a + b + n + m],
        worked(
          [
            step("Cost of the pens", "钢笔的费用", `$${n} \\times ${a} = ${a * n}$ dollars.`, `$${n} \\times ${a} = ${a * n}$ 美元。`),
            step(
              "Cost of the notebooks",
              "笔记本的费用",
              `$${m} \\times ${b} = ${b * m}$ dollars.`,
              `$${m} \\times ${b} = ${b * m}$ 美元。`,
            ),
            step("Add", "相加", `$${a * n} + ${b * m} = ${v}$.`, `$${a * n} + ${b * m} = ${v}$。`),
          ],
          t(
            `Taking the pens back out: $${v} - ${a * n} = ${b * m}$, which is $${m}$ notebooks at $\\$${b}$.`,
            `去掉钢笔：$${v} - ${a * n} = ${b * m}$，正是 $${m}$ 本每本 $${b}$ 美元。`,
          ),
          [
            t(
              `This multiplies the sum of the prices by the total count; each price goes with its own count.`,
              `这里用单价之和乘总数量；每个单价要配它自己的数量。`,
            ),
            swap
              ? off1(`$${a * n} + ${b * m}$`, ` $${a * n} + ${b * m}$ `)
              : t(`This pairs each price with the other item's count.`, `这里把每个单价配成了另一种物品的数量。`),
            t(`This is the cost of the pens only.`, `这只是钢笔的费用。`),
            t(
              `This adds the prices and the counts; each count has to be multiplied by its price.`,
              `这里把单价和数量都加起来了；每个数量要乘它的单价。`,
            ),
          ],
        ),
      );
    }
    const v = a * n + b * m + c * l;
    return ask(
      rng,
      `Pens cost $\\$${a}$ each, notebooks $\\$${b}$ each and folders $\\$${c}$ each. What is the total cost, in dollars, of $${n}$ pens, $${m}$ notebooks and $${l}$ folders?`,
      `钢笔每支 $${a}$ 美元，笔记本每本 $${b}$ 美元，文件夹每个 $${c}$ 美元。$${n}$ 支钢笔、$${m}$ 本笔记本和 $${l}$ 个文件夹共多少美元？`,
      v,
      [(a + b + c) * (n + m + l), a * n + b * m, a + b + c, v + c],
      worked(
        [
          step(
            "Price each kind",
            "分别计算",
            `$${n}(${a}) = ${a * n}$, $${m}(${b}) = ${b * m}$ and $${l}(${c}) = ${c * l}$.`,
            `$${n}(${a}) = ${a * n}$，$${m}(${b}) = ${b * m}$，$${l}(${c}) = ${c * l}$。`,
          ),
          step("Add", "相加", `$${a * n} + ${b * m} + ${c * l} = ${v}$.`, `$${a * n} + ${b * m} + ${c * l} = ${v}$。`),
        ],
        t(
          `Without the folders the cost is $${a * n + b * m}$, and the folders add $${c * l}$: $${a * n + b * m} + ${c * l} = ${v}$.`,
          `不含文件夹是 $${a * n + b * m}$，文件夹再加 $${c * l}$：$${a * n + b * m} + ${c * l} = ${v}$。`,
        ),
        [
          t(
            `This multiplies the sum of the prices by the total count; each price goes with its own count.`,
            `这里用单价之和乘总数量；每个单价要配它自己的数量。`,
          ),
          t(`This leaves out the folders.`, `这里漏掉了文件夹。`),
          t(`This is the price of one of each item, not the total.`, `这是每样各买一件的价格，不是总价。`),
          t(`This pays for one folder too many.`, `这里多付了一个文件夹的钱。`),
        ],
      ),
    );
  }),
  spec(
    "Finding a Total From Repeated Amounts",
    "由重复量求总量",
    ["solving-multistep-word-problems-using-number-operations"],
    (rng, hard) => {
      const [a, w, d, n] = [rng.int(3, 25), rng.int(2, 8), rng.int(2, 7), rng.int(5, 40)];
      if (!hard)
        return ask(
          rng,
          `A bakery sells $${a}$ loaves each day. How many loaves does it sell in $${w}$ weeks if it is open $7$ days a week?`,
          `面包店每天卖 $${a}$ 条面包。每周开 $7$ 天，$${w}$ 周卖多少条？`,
          7 * a * w,
          [a * w, 7 * a, 7 * w, 7 * a * w + a],
          worked(
            [
              step("Count the days", "数天数", `$${w} \\times 7 = ${7 * w}$ days.`, `$${w} \\times 7 = ${7 * w}$ 天。`),
              step("Multiply", "相乘", `$${7 * w} \\times ${a} = ${7 * a * w}$ loaves.`, `$${7 * w} \\times ${a} = ${7 * a * w}$ 条。`),
            ],
            t(
              `Each week brings $7 \\times ${a} = ${7 * a}$ loaves, and $${7 * a} \\times ${w} = ${7 * a * w}$.`,
              `每周卖 $7 \\times ${a} = ${7 * a}$ 条，$${7 * a} \\times ${w} = ${7 * a * w}$。`,
            ),
            [
              t(`This treats each week as one day; a week has $7$ days.`, `这里把每周当成一天；一周有 $7$ 天。`),
              t(`This is the sales of one week, not $${w}$ weeks.`, `这是一周的销量，不是 $${w}$ 周。`),
              t(`This is the number of days; it still has to be multiplied by $${a}$ loaves.`, `这是天数；还要乘每天的 $${a}$ 条。`),
              t(`This adds one extra day of sales.`, `这里多算了一天的销量。`),
            ],
          ),
        );
      const v = (a * d + n) * w;
      return ask(
        rng,
        `A student reads $${a}$ pages a day for $${d}$ days each week, plus $${n}$ extra pages each weekend. How many pages does the student read in $${w}$ weeks?`,
        `学生每周读 $${d}$ 天，每天 $${a}$ 页，每个周末再多读 $${n}$ 页。$${w}$ 周读多少页？`,
        v,
        [a * d * w + n, a * d * w, (a + n) * d * w, v + a],
        worked(
          [
            step(
              "Pages on reading days",
              "读书日的页数",
              `$${a} \\times ${d} = ${a * d}$ pages a week.`,
              `每周 $${a} \\times ${d} = ${a * d}$ 页。`,
            ),
            step(
              "Add the weekend",
              "加上周末",
              `$${a * d} + ${n} = ${a * d + n}$ pages a week.`,
              `每周 $${a * d} + ${n} = ${a * d + n}$ 页。`,
            ),
            step("Multiply by the weeks", "乘以周数", `$${a * d + n} \\times ${w} = ${v}$.`, `$${a * d + n} \\times ${w} = ${v}$。`),
          ],
          t(
            `Separately: $${a * d} \\times ${w} = ${a * d * w}$ on reading days and $${n} \\times ${w} = ${n * w}$ on weekends, which total $${v}$.`,
            `分开算：读书日 $${a * d} \\times ${w} = ${a * d * w}$ 页，周末 $${n} \\times ${w} = ${n * w}$ 页，合计 $${v}$ 页。`,
          ),
          [
            t(`This adds the weekend pages only once; there are $${w}$ weekends.`, `这里只加了一次周末的页数；共有 $${w}$ 个周末。`),
            t(`This leaves out the weekend pages.`, `这里漏掉了周末的页数。`),
            t(
              `This adds the weekend pages to every reading day; they come once a week.`,
              `这里把周末的页数加到了每个读书日上；它每周只有一次。`,
            ),
            t(`This adds one extra day of reading.`, `这里多算了一天的阅读量。`),
          ],
        ),
      );
    },
  ),
  spec("Computing a Cost From a Unit Rate", "由单位率计算费用", ["solving-multi-step-unit-price-problems"], (rng, hard) => {
    const [n, k, u, f] = [rng.int(2, 9), rng.int(2, 12), rng.int(2, 9), rng.int(5, 40)];
    if (!hard)
      return ask(
        rng,
        `$${n}$ pounds of apples cost $\\$${n * u}$. At this rate, how much do $${k}$ pounds cost, in dollars?`,
        `$${n}$ 磅苹果 $${n * u}$ 美元。按这个价格，$${k}$ 磅多少美元？`,
        k * u,
        [n * k * u, k + u, u, k * u + n],
        worked(
          [
            step(
              "Find the unit price",
              "求单价",
              `$${n * u} \\div ${n} = ${u}$ dollars per pound.`,
              `$${n * u} \\div ${n} = ${u}$ 美元每磅。`,
            ),
            step("Multiply", "相乘", `$${k} \\times ${u} = ${k * u}$.`, `$${k} \\times ${u} = ${k * u}$。`),
          ],
          t(
            `The ratios match: $\\frac{${n * u}}{${n}} = \\frac{${k * u}}{${k}} = ${u}$.`,
            `两个比相等：$\\frac{${n * u}}{${n}} = \\frac{${k * u}}{${k}} = ${u}$。`,
          ),
          [
            t(
              `This multiplies the whole price $\\$${n * u}$ by $${k}$; first divide it by $${n}$ pounds.`,
              `这里用总价 $${n * u}$ 乘 $${k}$；应先除以 $${n}$ 磅。`,
            ),
            t(`This adds the pounds and the unit price; they should be multiplied.`, `这里把磅数和单价相加了；应该相乘。`),
            t(`This is the price of one pound, not $${k}$ pounds.`, `这是一磅的价格，不是 $${k}$ 磅。`),
            t(`This adds $${n}$ to the cost; $${n}$ is a number of pounds.`, `这里给费用加了 $${n}$；$${n}$ 是磅数。`),
          ],
        ),
      );
    const rate = u * 5;
    const v = f + k * rate;
    return ask(
      rng,
      `A plumber charges a flat fee of $\\$${f}$. A job taking $${n}$ hours costs $\\$${f + n * rate}$ in all. At the same hourly rate, how much does a job taking $${k}$ hours cost, in dollars?`,
      `水管工收固定费 $${f}$ 美元。$${n}$ 小时的工作共 $${f + n * rate}$ 美元。按相同的时薪，$${k}$ 小时的工作多少美元？`,
      v,
      [k * rate, Q.of((f + n * rate) * k, n), f + k * u, v + f],
      worked(
        [
          step(
            "Remove the fee",
            "去掉固定费",
            `$${f + n * rate} - ${f} = ${n * rate}$ dollars for $${n}$ hours.`,
            `$${n}$ 小时的工钱是 $${f + n * rate} - ${f} = ${n * rate}$ 美元。`,
          ),
          step(
            "Find the hourly rate",
            "求时薪",
            `$${n * rate} \\div ${n} = ${rate}$ dollars per hour.`,
            `$${n * rate} \\div ${n} = ${rate}$ 美元每小时。`,
          ),
          step("Price the new job", "计算新工作", `$${f} + ${k} \\times ${rate} = ${v}$.`, `$${f} + ${k} \\times ${rate} = ${v}$。`),
        ],
        t(
          `The same rule gives the first job: $${f} + ${n} \\times ${rate} = ${f + n * rate}$.`,
          `同一规则给出第一份工作：$${f} + ${n} \\times ${rate} = ${f + n * rate}$。`,
        ),
        [
          t(`This leaves out the flat fee.`, `这里漏掉了固定费。`),
          t(
            `This scales the whole bill, fee included; the fee is charged only once.`,
            `这里把含固定费的总账单按比例放大了；固定费只收一次。`,
          ),
          t(
            `This uses $\\$${u}$ as the hourly rate; the rate is $(${f + n * rate} - ${f}) \\div ${n} = ${rate}$.`,
            `这里把 $${u}$ 美元当作时薪；时薪是 $(${f + n * rate} - ${f}) \\div ${n} = ${rate}$。`,
          ),
          t(`This charges the flat fee twice.`, `这里把固定费收了两次。`),
        ],
      ),
    );
  }),
  spec("Finding a Remaining Amount", "求剩余量", ["further-solving-multistep-word-problems-using-the-four-operations"], (rng, hard) => {
    const [t0, a, n, b, m] = [rng.int(200, 400), rng.int(3, 12), rng.int(2, 8), rng.int(2, 9), rng.int(2, 8)];
    if (!hard)
      return ask(
        rng,
        `A student has $\\$${t0}$ and buys $${n}$ shirts at $\\$${a}$ each. How much money is left, in dollars?`,
        `学生有 $${t0}$ 美元，买 $${n}$ 件衬衫，每件 $${a}$ 美元。还剩多少美元？`,
        t0 - n * a,
        [n * a, t0 - a, t0 + n * a, t0 - n * a - a],
        worked(
          [
            step("Find the amount spent", "求花费", `$${n} \\times ${a} = ${n * a}$ dollars.`, `$${n} \\times ${a} = ${n * a}$ 美元。`),
            step("Subtract", "相减", `$${t0} - ${n * a} = ${t0 - n * a}$.`, `$${t0} - ${n * a} = ${t0 - n * a}$。`),
          ],
          t(
            `What is left plus what was spent: $${t0 - n * a} + ${n * a} = ${t0}$.`,
            `剩下的加花掉的：$${t0 - n * a} + ${n * a} = ${t0}$。`,
          ),
          [
            t(`This is the amount spent, not the amount left.`, `这是花掉的钱，不是剩下的钱。`),
            t(`This pays for only one shirt; the student buys $${n}$.`, `这里只付了一件衬衫的钱；学生买了 $${n}$ 件。`),
            t(`This adds the cost; buying the shirts takes money away.`, `这里加上了花费；买衬衫是花钱。`),
            t(`This pays for one shirt too many.`, `这里多付了一件衬衫的钱。`),
          ],
        ),
      );
    const v = t0 - n * a - m * b;
    return ask(
      rng,
      `A student has $\\$${t0}$, buys $${n}$ shirts at $\\$${a}$ each and $${m}$ caps at $\\$${b}$ each. How much money is left, in dollars?`,
      `学生有 $${t0}$ 美元，买 $${n}$ 件衬衫每件 $${a}$ 美元，再买 $${m}$ 顶帽子每顶 $${b}$ 美元。还剩多少美元？`,
      v,
      [n * a + m * b, t0 - n * a, t0 - (n + m) * (a + b), v + b],
      worked(
        [
          step("Cost of the shirts", "衬衫的花费", `$${n} \\times ${a} = ${n * a}$ dollars.`, `$${n} \\times ${a} = ${n * a}$ 美元。`),
          step("Cost of the caps", "帽子的花费", `$${m} \\times ${b} = ${m * b}$ dollars.`, `$${m} \\times ${b} = ${m * b}$ 美元。`),
          step("Subtract both", "都减去", `$${t0} - ${n * a} - ${m * b} = ${v}$.`, `$${t0} - ${n * a} - ${m * b} = ${v}$。`),
        ],
        t(`What is left plus what was spent: $${v} + ${n * a + m * b} = ${t0}$.`, `剩下的加花掉的：$${v} + ${n * a + m * b} = ${t0}$。`),
        [
          t(`This is the amount spent, not the amount left.`, `这是花掉的钱，不是剩下的钱。`),
          t(`This leaves out the caps.`, `这里漏掉了帽子。`),
          t(
            `This multiplies the total count by the sum of the prices; each price goes with its own count.`,
            `这里用总件数乘单价之和；每个单价要配它自己的数量。`,
          ),
          t(`This pays for one cap too few.`, `这里少付了一顶帽子的钱。`),
        ],
      ),
    );
  }),
  spec("Comparing Two Totals", "比较两个总量", ["numerical-word-problems"], (rng, hard) => {
    const [a, b, n, f, g] = [rng.int(5, 15), rng.int(16, 25), rng.int(3, 12), rng.int(5, 30), rng.int(31, 70)];
    if (!hard)
      return ask(
        rng,
        `Plan $A$ costs $\\$${a}$ per month, and plan $B$ costs $\\$${b}$ per month. How much more does plan $B$ cost over $${n}$ months, in dollars?`,
        `方案 $A$ 每月 $${a}$ 美元，方案 $B$ 每月 $${b}$ 美元。$${n}$ 个月方案 $B$ 多花多少美元？`,
        (b - a) * n,
        [b * n, a * n, b - a, (b - a) * n + n],
        worked(
          [
            step("Find the monthly difference", "求每月差额", `$${b} - ${a} = ${b - a}$ dollars.`, `$${b} - ${a} = ${b - a}$ 美元。`),
            step(
              "Multiply by the months",
              "乘以月数",
              `$${b - a} \\times ${n} = ${(b - a) * n}$.`,
              `$${b - a} \\times ${n} = ${(b - a) * n}$。`,
            ),
          ],
          t(
            `The totals are $${b * n}$ and $${a * n}$, and $${b * n} - ${a * n} = ${(b - a) * n}$.`,
            `总费用是 $${b * n}$ 和 $${a * n}$，$${b * n} - ${a * n} = ${(b - a) * n}$。`,
          ),
          [
            t(`This is plan $B$'s total, not how much more it costs.`, `这是方案 $B$ 的总费用，不是多花的钱。`),
            t(`This is plan $A$'s total.`, `这是方案 $A$ 的总费用。`),
            t(`This is the difference for one month; there are $${n}$.`, `这是一个月的差额；共有 $${n}$ 个月。`),
            t(`This counts the difference for one month too many.`, `这里多算了一个月的差额。`),
          ],
        ),
      );
    const [A, B] = [g + a * n, f + b * n];
    const v = Math.abs(A - B);
    return ask(
      rng,
      `Plan $A$ has a $\\$${g}$ start fee and costs $\\$${a}$ per month. Plan $B$ has a $\\$${f}$ start fee and costs $\\$${b}$ per month. Over $${n}$ months, what is the difference between the total costs, in dollars?`,
      `方案 $A$ 开通费 $${g}$ 美元，每月 $${a}$ 美元。方案 $B$ 开通费 $${f}$ 美元，每月 $${b}$ 美元。$${n}$ 个月两者总费用相差多少美元？`,
      v,
      [(b - a) * n, g - f, A + B, v + n],
      worked(
        [
          step("Total for plan A", "方案 A 的总费用", `$${g} + ${a} \\times ${n} = ${A}$.`, `$${g} + ${a} \\times ${n} = ${A}$。`),
          step("Total for plan B", "方案 B 的总费用", `$${f} + ${b} \\times ${n} = ${B}$.`, `$${f} + ${b} \\times ${n} = ${B}$。`),
          step("Subtract", "相减", `$|${A} - ${B}| = ${v}$.`, `$|${A} - ${B}| = ${v}$。`),
        ],
        t(
          `By parts: the fees differ by $${g - f}$ and the monthly charges by $${(b - a) * n}$, and $|${g - f} - ${(b - a) * n}| = ${v}$.`,
          `分开算：开通费差 $${g - f}$，月费差 $${(b - a) * n}$，$|${g - f} - ${(b - a) * n}| = ${v}$。`,
        ),
        [
          t(`This compares only the monthly charges and leaves out the start fees.`, `这里只比较了月费，漏掉了开通费。`),
          t(`This compares only the start fees and leaves out the monthly charges.`, `这里只比较了开通费，漏掉了月费。`),
          t(`This adds the two totals instead of subtracting them.`, `这里把两个总费用相加了，而不是相减。`),
          t(`This is $${n}$ more than the difference; recheck the totals.`, `这比差额多 $${n}$；请重新检查总费用。`),
        ],
      ),
    );
  }),
  spec("Finding a Net Cost or Profit", "求净成本或利润", ["percentages-in-commerce-and-finance"], (rng, hard) => {
    const [c, p, n, f, d] = [rng.int(2, 9), rng.int(10, 25), rng.int(5, 40), rng.int(20, 90), rng.pick([10, 20, 25, 50])];
    if (!hard)
      return ask(
        rng,
        `A vendor buys $${n}$ items at $\\$${c}$ each and sells them all at $\\$${p}$ each. What is the profit, in dollars?`,
        `小贩以每件 $${c}$ 美元买入 $${n}$ 件，全部以每件 $${p}$ 美元卖出。利润是多少美元？`,
        n * (p - c),
        [n * p, n * c, n * (p + c), p - c],
        worked(
          [
            step("Profit on one item", "每件的利润", `$${p} - ${c} = ${p - c}$ dollars.`, `$${p} - ${c} = ${p - c}$ 美元。`),
            step(
              "Multiply by the items",
              "乘以件数",
              `$${n} \\times ${p - c} = ${n * (p - c)}$.`,
              `$${n} \\times ${p - c} = ${n * (p - c)}$。`,
            ),
          ],
          t(
            `Sales $${n * p}$ minus cost $${n * c}$: $${n * p} - ${n * c} = ${n * (p - c)}$.`,
            `销售额 $${n * p}$ 减成本 $${n * c}$：$${n * p} - ${n * c} = ${n * (p - c)}$。`,
          ),
          [
            t(`This is the money from sales; the cost of the items still has to be subtracted.`, `这是销售额；还要减去进货成本。`),
            t(`This is what the items cost, not the profit.`, `这是进货成本，不是利润。`),
            t(`This adds the cost to the price; profit is price minus cost.`, `这里把成本加到售价上了；利润是售价减成本。`),
            t(`This is the profit on one item; there are $${n}$.`, `这是一件的利润；共有 $${n}$ 件。`),
          ],
        ),
      );
    const list = 20 * ((p % 3) + 1);
    const sale = (list * (100 - d)) / 100;
    const fee = Math.min(f, n * 4 * (sale - c) - 1);
    const N = n * 4;
    const v = N * (sale - c) - fee;
    return ask(
      rng,
      `A vendor buys $${N}$ items at $\\$${c}$ each and pays a $\\$${fee}$ table fee. The vendor sells all the items at a list price of $\\$${list}$ each, less a discount of $${d}\\%$. What is the profit, in dollars?`,
      `小贩以每件 $${c}$ 美元买入 $${N}$ 件，并付 $${fee}$ 美元摊位费。全部按标价每件 $${list}$ 美元减 $${d}\\%$ 折扣卖出。利润是多少美元？`,
      v,
      [N * (list - c) - fee, N * (sale - c), N * ((list * d) / 100 - c) - fee, N * sale - fee],
      worked(
        [
          step(
            "Find the sale price",
            "求折后价",
            `$${list} - ${d}\\% \\times ${list} = ${list} - ${(list * d) / 100} = ${sale}$ dollars.`,
            `$${list} - ${d}\\% \\times ${list} = ${list} - ${(list * d) / 100} = ${sale}$ 美元。`,
          ),
          step(
            "Find the sales",
            "求销售额",
            `$${N} \\times ${sale} = ${N * sale}$ dollars.`,
            `$${N} \\times ${sale} = ${N * sale}$ 美元。`,
          ),
          step(
            "Find the costs",
            "求成本",
            `$${N} \\times ${c} = ${N * c}$ for the items, plus the $${fee}$ fee.`,
            `进货 $${N} \\times ${c} = ${N * c}$，再加摊位费 $${fee}$。`,
          ),
          step("Subtract", "相减", `$${N * sale} - ${N * c} - ${fee} = ${v}$.`, `$${N * sale} - ${N * c} - ${fee} = ${v}$。`),
        ],
        t(
          `Per item the vendor makes $${sale} - ${c} = ${sale - c}$, and $${N} \\times ${sale - c} - ${fee} = ${v}$.`,
          `每件赚 $${sale} - ${c} = ${sale - c}$，$${N} \\times ${sale - c} - ${fee} = ${v}$。`,
        ),
        [
          t(`This uses the list price and forgets the $${d}\\%$ discount.`, `这里用了标价，忘了 $${d}\\%$ 的折扣。`),
          t(`This leaves out the $\\$${fee}$ table fee.`, `这里漏掉了 $${fee}$ 美元摊位费。`),
          t(
            `This uses the discount amount $\\$${(list * d) / 100}$ as the selling price.`,
            `这里把折扣额 $${(list * d) / 100}$ 美元当成了售价。`,
          ),
          t(`This leaves out the cost of the items.`, `这里漏掉了进货成本。`),
        ],
      ),
    );
  }),
  spec("Computing Overtime Pay", "计算加班工资", ["multistep-numerical-word-problems"], (rng, hard) => {
    const [r, o, h] = [rng.int(5, 20) * 2, rng.int(2, 15), rng.int(30, 39)];
    if (!hard) {
      const ot = (3 * r) / 2;
      const v = 40 * r + o * ot;
      return ask(
        rng,
        `A worker earns $\\$${r}$ per hour for the first $40$ hours and time-and-a-half after that. How much does the worker earn for $${40 + o}$ hours, in dollars?`,
        `工人前 $40$ 小时每小时 $${r}$ 美元，之后按 $1.5$ 倍计算。工作 $${40 + o}$ 小时赚多少美元？`,
        v,
        [(40 + o) * r, 40 * r + o * r * 2, ((40 + o) * 3 * r) / 2, 40 * r + o],
        worked(
          [
            step("Regular pay", "正常工资", `$40 \\times ${r} = ${40 * r}$ dollars.`, `$40 \\times ${r} = ${40 * r}$ 美元。`),
            step(
              "Overtime rate",
              "加班时薪",
              `$1.5 \\times ${r} = ${ot}$ dollars per hour for $${o}$ hours.`,
              `$1.5 \\times ${r} = ${ot}$ 美元每小时，共 $${o}$ 小时。`,
            ),
            step(
              "Add",
              "相加",
              `$${40 * r} + ${o} \\times ${ot} = ${40 * r} + ${o * ot} = ${v}$.`,
              `$${40 * r} + ${o} \\times ${ot} = ${40 * r} + ${o * ot} = ${v}$。`,
            ),
          ],
          t(
            `All $${40 + o}$ hours at $\\$${r}$ give $${(40 + o) * r}$, and the overtime bonus of half the rate adds $${o} \\times ${r / 2} = ${(o * r) / 2}$: $${(40 + o) * r} + ${(o * r) / 2} = ${v}$.`,
            `$${40 + o}$ 小时都按 $${r}$ 美元是 $${(40 + o) * r}$，加班多出的半倍再加 $${o} \\times ${r / 2} = ${(o * r) / 2}$：$${(40 + o) * r} + ${(o * r) / 2} = ${v}$。`,
          ),
          [
            t(
              `This pays every hour at the regular rate; the hours past $40$ earn $1.5$ times as much.`,
              `这里每小时都按正常时薪；超过 $40$ 小时的部分按 $1.5$ 倍。`,
            ),
            t(`This pays overtime at double the rate; time-and-a-half is $1.5$ times.`, `这里加班按双倍计；“一倍半”是 $1.5$ 倍。`),
            t(
              `This pays every hour at the overtime rate; only the hours past $40$ earn it.`,
              `这里每小时都按加班时薪；只有超过 $40$ 小时的部分才按加班算。`,
            ),
            t(`This adds the overtime hours as dollars instead of paying for them.`, `这里把加班小时数当作美元加上，没有按时薪计算。`),
          ],
        ),
      );
    }
    const pay = h * r + 2 * o * r;
    return ask(
      rng,
      `A worker earns $\\$${r}$ per hour for the first $${h}$ hours and double that afterward. If the worker earned $\\$${pay}$ one week, how many hours did the worker work?`,
      `工人前 $${h}$ 小时每小时 $${r}$ 美元，之后按双倍计算。某周赚 $${pay}$ 美元，工作了多少小时？`,
      h + o,
      [h + 2 * o, o, h, h + o + 1],
      worked(
        [
          step("Regular pay", "正常工资", `$${h} \\times ${r} = ${h * r}$ dollars.`, `$${h} \\times ${r} = ${h * r}$ 美元。`),
          step(
            "Overtime pay",
            "加班工资",
            `$${pay} - ${h * r} = ${2 * o * r}$ dollars at $\\$${2 * r}$ per hour.`,
            `$${pay} - ${h * r} = ${2 * o * r}$ 美元，每小时 $${2 * r}$ 美元。`,
          ),
          step(
            "Count the hours",
            "数小时",
            `$${2 * o * r} \\div ${2 * r} = ${o}$ overtime hours, so $${h} + ${o} = ${h + o}$ hours.`,
            `加班 $${2 * o * r} \\div ${2 * r} = ${o}$ 小时，所以共 $${h} + ${o} = ${h + o}$ 小时。`,
          ),
        ],
        t(
          `$${h} \\times ${r} + ${o} \\times ${2 * r} = ${h * r} + ${2 * o * r} = ${pay}$.`,
          `$${h} \\times ${r} + ${o} \\times ${2 * r} = ${h * r} + ${2 * o * r} = ${pay}$。`,
        ),
        [
          t(
            `This divides the overtime pay by the regular rate; overtime pays $\\$${2 * r}$ per hour.`,
            `这里用正常时薪去除加班工资；加班每小时 $${2 * r}$ 美元。`,
          ),
          t(`This is only the overtime hours.`, `这只是加班的小时数。`),
          t(`This is only the regular hours.`, `这只是正常工作的小时数。`),
          t(`This is one hour more than the pay allows.`, `这比工资对应的小时数多 $1$ 小时。`),
        ],
      ),
    );
  }),
  spec("Finding a Unit Amount", "求单位量", ["unit-prices-and-speed"], (rng, hard) => {
    const [u, n, k, f] = [rng.int(2, 20), rng.int(3, 20), rng.int(2, 9), rng.int(2, 15)];
    if (!hard)
      return ask(
        rng,
        `$${n}$ identical tickets cost $\\$${u * n}$ in all. What is the price of one ticket, in dollars?`,
        `$${n}$ 张相同的票共 $${u * n}$ 美元。一张票多少美元？`,
        u,
        [u * n - n, u + n, u + 1, 2 * u],
        worked(
          [step("Divide", "相除", `$${u * n} \\div ${n} = ${u}$ dollars.`, `$${u * n} \\div ${n} = ${u}$ 美元。`)],
          t(
            `$${n}$ tickets at $\\$${u}$ cost $${n} \\times ${u} = ${u * n}$.`,
            `$${n}$ 张每张 $${u}$ 美元，共 $${n} \\times ${u} = ${u * n}$。`,
          ),
          [
            t(
              `This subtracts $${n}$ from the total; the total is shared among $${n}$ tickets by dividing.`,
              `这里从总价中减去了 $${n}$；总价应除以 $${n}$ 张。`,
            ),
            t(`This adds $${n}$ to the price of one ticket.`, `这里给一张票的价格加了 $${n}$。`),
            t(
              `At $\\$${u + 1}$ each, $${n}$ tickets would cost $${n * (u + 1)}$, not $${u * n}$.`,
              `若每张 $${u + 1}$ 美元，$${n}$ 张就是 $${n * (u + 1)}$，不是 $${u * n}$。`,
            ),
            t(
              `At $\\$${2 * u}$ each, $${n}$ tickets would cost $${2 * n * u}$, twice the total.`,
              `若每张 $${2 * u}$ 美元，$${n}$ 张就是 $${2 * n * u}$，是总价的两倍。`,
            ),
          ],
        ),
      );
    return ask(
      rng,
      `$${n}$ identical tickets and a $\\$${f}$ handling fee cost $\\$${u * n + f}$ in all. What is the price of $${k}$ tickets, in dollars?`,
      `$${n}$ 张相同的票加 $${f}$ 美元手续费共 $${u * n + f}$ 美元。$${k}$ 张票多少美元？`,
      u * k,
      [u * k + f, Q.of((u * n + f) * k, n), u, u * k + k],
      worked(
        [
          step(
            "Remove the fee",
            "去掉手续费",
            `$${u * n + f} - ${f} = ${u * n}$ dollars for the tickets.`,
            `票价共 $${u * n + f} - ${f} = ${u * n}$ 美元。`,
          ),
          step("Find one ticket", "求一张票", `$${u * n} \\div ${n} = ${u}$ dollars.`, `$${u * n} \\div ${n} = ${u}$ 美元。`),
          step("Multiply", "相乘", `$${k} \\times ${u} = ${u * k}$.`, `$${k} \\times ${u} = ${u * k}$。`),
        ],
        t(
          `$${n}$ tickets at $\\$${u}$ plus the fee: $${u * n} + ${f} = ${u * n + f}$.`,
          `$${n}$ 张每张 $${u}$ 美元再加手续费：$${u * n} + ${f} = ${u * n + f}$。`,
        ),
        [
          t(`This adds the handling fee; the question asks only for the tickets.`, `这里加上了手续费；题目只问票价。`),
          t(`This scales the whole bill, fee included; remove the fee first.`, `这里把含手续费的总账单按比例放大了；应先去掉手续费。`),
          t(`This is the price of one ticket, not $${k}$ tickets.`, `这是一张票的价格，不是 $${k}$ 张。`),
          t(`This adds one dollar per ticket.`, `这里每张票多加了 $1$ 美元。`),
        ],
      ),
    );
  }),
  spec("Finding a Fractional Part of a Whole", "求整体的几分之几", ["fractions-of-fractions"], (rng, hard) => {
    const [a0, b, u, k] = [rng.int(1, 8), rng.int(2, 9), rng.int(2, 20), rng.int(2, 9)];
    const a = lowest(a0, b);
    if (!hard)
      return ask(
        rng,
        `What is $\\frac{${a}}{${b}}$ of $${b * u}$?`,
        `$${b * u}$ 的 $\\frac{${a}}{${b}}$ 是多少？`,
        a * u,
        [u, b * u - a, a * b * u, a * u + 1],
        worked(
          [
            step(
              "Find one part",
              "求一份",
              `$\\frac{1}{${b}}$ of $${b * u}$ is $${b * u} \\div ${b} = ${u}$.`,
              `$${b * u}$ 的 $\\frac{1}{${b}}$ 是 $${b * u} \\div ${b} = ${u}$。`,
            ),
            step("Take the parts", "取若干份", `$${a} \\times ${u} = ${a * u}$.`, `$${a} \\times ${u} = ${a * u}$。`),
          ],
          t(
            `Multiplying straight across: $\\frac{${a} \\times ${b * u}}{${b}} = \\frac{${a * b * u}}{${b}} = ${a * u}$.`,
            `直接相乘：$\\frac{${a} \\times ${b * u}}{${b}} = \\frac{${a * b * u}}{${b}} = ${a * u}$。`,
          ),
          [
            t(
              `This is one part, $\\frac{1}{${b}}$ of the whole; the question asks for $${a}$ parts.`,
              `这是一份，即整体的 $\\frac{1}{${b}}$；题目要 $${a}$ 份。`,
            ),
            t(
              `This subtracts the numerator from the whole; a fraction of a number is found by multiplying.`,
              `这里用整体减去分子；求一个数的几分之几要用乘法。`,
            ),
            t(`This multiplies by $${a}$ but never divides by $${b}$.`, `这里乘了 $${a}$，却没有除以 $${b}$。`),
            off1(`$${a} \\times ${u}$`, ` $${a} \\times ${u}$ `),
          ],
        ),
      );
    const part = a * u * k;
    return ask(
      rng,
      `$\\frac{${a}}{${b}}$ of a number is $${part}$. What is the number?`,
      `一个数的 $\\frac{${a}}{${b}}$ 是 $${part}$。这个数是多少？`,
      b * u * k,
      [Q.of(a * a * u * k, b), part, u * k, b * u * k + 1],
      worked(
        [
          step(
            "Find one part",
            "求一份",
            `$${a}$ parts are $${part}$, so one part is $${part} \\div ${a} = ${u * k}$.`,
            `$${a}$ 份是 $${part}$，所以一份是 $${part} \\div ${a} = ${u * k}$。`,
          ),
          step(
            "Find the whole",
            "求整体",
            `The whole has $${b}$ parts: $${b} \\times ${u * k} = ${b * u * k}$.`,
            `整体有 $${b}$ 份：$${b} \\times ${u * k} = ${b * u * k}$。`,
          ),
        ],
        t(
          `$\\frac{${a}}{${b}} \\times ${b * u * k} = ${a} \\times ${u * k} = ${part}$.`,
          `$\\frac{${a}}{${b}} \\times ${b * u * k} = ${a} \\times ${u * k} = ${part}$。`,
        ),
        [
          t(
            `This multiplies $${part}$ by $\\frac{${a}}{${b}}$ again; to undo a fraction, divide by it.`,
            `这里又用 $${part}$ 乘 $\\frac{${a}}{${b}}$；要还原应除以这个分数。`,
          ),
          t(`This is the part that was given, not the whole number.`, `这是题目给出的部分，不是整个数。`),
          t(
            `This is one part, $\\frac{1}{${b}}$ of the number; the whole has $${b}$ parts.`,
            `这是一份，即这个数的 $\\frac{1}{${b}}$；整体有 $${b}$ 份。`,
          ),
          off1(`$${b} \\times ${u * k}$`, ` $${b} \\times ${u * k}$ `),
        ],
      ),
    );
  }),
  spec("Applying Successive Fractions", "连续应用分数", ["fractions-of-fractions-with-algebraic-expressions"], (rng, hard) => {
    const [a0, b, u, k] = [rng.int(1, 3), rng.int(4, 6), rng.int(2, 9), rng.int(2, 5)];
    const a = lowest(a0, b);
    const whole = b * k * u;
    if (!hard)
      return ask(
        rng,
        `A class has $${whole}$ students. $\\frac{1}{${b}}$ of them walk to school, and $\\frac{1}{${k}}$ of the walkers walk with a friend. How many walk with a friend?`,
        `班里有 $${whole}$ 名学生。$\\frac{1}{${b}}$ 走路上学，走路的学生中 $\\frac{1}{${k}}$ 与朋友同行。多少人与朋友同行？`,
        u,
        [k * u, b * u, whole - u, u + 1],
        worked(
          [
            step(
              "Find the walkers",
              "求走路的人数",
              `$\\frac{1}{${b}} \\times ${whole} = ${k * u}$ students walk.`,
              `$\\frac{1}{${b}} \\times ${whole} = ${k * u}$ 人走路。`,
            ),
            step(
              "Find those with a friend",
              "求与朋友同行的人数",
              `$\\frac{1}{${k}} \\times ${k * u} = ${u}$.`,
              `$\\frac{1}{${k}} \\times ${k * u} = ${u}$。`,
            ),
          ],
          t(
            `Together the fractions give $\\frac{1}{${k}} \\times \\frac{1}{${b}} = \\frac{1}{${b * k}}$ of the class, and $${whole} \\div ${b * k} = ${u}$.`,
            `两个分数合起来是全班的 $\\frac{1}{${k}} \\times \\frac{1}{${b}} = \\frac{1}{${b * k}}$，而 $${whole} \\div ${b * k} = ${u}$。`,
          ),
          [
            t(
              `This is the number of walkers; only $\\frac{1}{${k}}$ of them walk with a friend.`,
              `这是走路的人数；其中只有 $\\frac{1}{${k}}$ 与朋友同行。`,
            ),
            t(
              `This takes $\\frac{1}{${k}}$ of the whole class; the fraction applies to the walkers only.`,
              `这里取了全班的 $\\frac{1}{${k}}$；这个分数只针对走路的学生。`,
            ),
            t(`This is the number of students who do not walk with a friend.`, `这是不与朋友同行的人数。`),
            off1(`$${k * u} \\div ${k}$`, ` $${k * u} \\div ${k}$ `),
          ],
        ),
      );
    const spent = a * k * u;
    const left = whole - spent;
    const start = whole * k;
    const v = left * k - left;
    return ask(
      rng,
      `A student has $\\$${start}$, spends $\\frac{${a}}{${b}}$ of it, and then spends $\\frac{1}{${k}}$ of what remains. How much is left, in dollars?`,
      `学生有 $${start}$ 美元，花掉 $\\frac{${a}}{${b}}$，再花掉剩余部分的 $\\frac{1}{${k}}$。还剩多少美元？`,
      v,
      [left * k, start - left, left, v + k],
      worked(
        [
          step(
            "First purchase",
            "第一次花费",
            `$\\frac{${a}}{${b}} \\times ${start} = ${spent * k}$, leaving $${start} - ${spent * k} = ${left * k}$.`,
            `$\\frac{${a}}{${b}} \\times ${start} = ${spent * k}$，剩 $${start} - ${spent * k} = ${left * k}$。`,
          ),
          step(
            "Second purchase",
            "第二次花费",
            `$\\frac{1}{${k}} \\times ${left * k} = ${left}$.`,
            `$\\frac{1}{${k}} \\times ${left * k} = ${left}$。`,
          ),
          step("What is left", "还剩多少", `$${left * k} - ${left} = ${v}$.`, `$${left * k} - ${left} = ${v}$。`),
        ],
        t(
          `What is left is $\\frac{${k - 1}}{${k}}$ of $\\frac{${b - a}}{${b}}$ of the start: $${fr(k - 1, k)} \\times ${fr(b - a, b)} \\times ${start} = ${v}$.`,
          `剩下的是起始金额的 $\\frac{${b - a}}{${b}}$ 的 $\\frac{${k - 1}}{${k}}$：$${fr(k - 1, k)} \\times ${fr(b - a, b)} \\times ${start} = ${v}$。`,
        ),
        [
          t(`This is what remains after the first purchase only.`, `这只是第一次花费后剩下的钱。`),
          t(`This subtracts only the second purchase from the starting amount.`, `这里只从起始金额中减去了第二次花费。`),
          t(`This is the amount of the second purchase, not what is left.`, `这是第二次花掉的钱，不是剩下的钱。`),
          t(`This is $${k}$ dollars more than what is left; recheck the subtraction.`, `这比剩下的钱多 $${k}$ 美元；请重新检查减法。`),
        ],
      ),
    );
  }),
  spec("Packing Into Whole Groups", "装成整组", ["division-of-whole-numbers-with-decimal-quotients-and-rounding"], (rng, hard) => {
    const [g, q, r] = [rng.int(4, 15), rng.int(3, 15), rng.int(1, 3)];
    const n = g * q + r;
    const divide = step(
      "Divide",
      "相除",
      `$${n} \\div ${g} = ${q}$ remainder $${r}$, since $${g} \\times ${q} = ${g * q}$.`,
      `$${n} \\div ${g} = ${q}$ 余 $${r}$，因为 $${g} \\times ${q} = ${g * q}$。`,
    );
    if (!hard)
      return ask(
        rng,
        `A van holds $${g}$ people. What is the fewest vans needed to carry $${n}$ people?`,
        `一辆面包车可坐 $${g}$ 人。运 $${n}$ 人至少要多少辆？`,
        q + 1,
        [q, q + 2, n - g, r],
        worked(
          [
            divide,
            step(
              "Round up",
              "向上取整",
              `The $${r}$ people left over need one more van: $${q} + 1 = ${q + 1}$.`,
              `剩下的 $${r}$ 人还需一辆：$${q} + 1 = ${q + 1}$。`,
            ),
          ],
          t(
            `$${q + 1}$ vans hold up to $${g * (q + 1)}$ people, enough for $${n}$, while $${q}$ vans hold only $${g * q}$.`,
            `$${q + 1}$ 辆最多坐 $${g * (q + 1)}$ 人，够 $${n}$ 人，而 $${q}$ 辆只能坐 $${g * q}$ 人。`,
          ),
          [
            t(
              `$${q}$ vans hold only $${g * q}$ people, so $${r}$ would be left behind.`,
              `$${q}$ 辆只能坐 $${g * q}$ 人，会剩下 $${r}$ 人。`,
            ),
            t(`$${q + 1}$ vans are already enough; this is one more than needed.`, `$${q + 1}$ 辆已经够了；这里多了一辆。`),
            t(`This subtracts one van's load from the people; it is not a number of vans.`, `这里用人数减去一辆车的载客量；这不是车辆数。`),
            t(`This is the number of people left over, not the number of vans.`, `这是剩下的人数，不是车辆数。`),
          ],
        ),
      );
    // boxes is an option naming full boxes and cookies left, with the same English as before and the units in Chinese.
    const boxes = (b: number, l: number) => t(`$${b} \\text{ boxes}, ${l} \\text{ left}$`, `装满 $${b}$ 盒，剩 $${l}$ 块`);
    return askText(
      rng,
      `Cookies are packed in full boxes of $${g}$, and leftover cookies are not boxed. If a bakery has $${n}$ cookies, how many complete boxes can it fill, and how many cookies are left?`,
      `饼干按每盒 $${g}$ 块装满，不足一盒的不装。面包店有 $${n}$ 块饼干，能装满多少盒，剩多少块？`,
      boxes(q, r),
      [boxes(q + 1, r), boxes(q, r + 1), boxes(q + 1, 0), boxes(q - 1, r)],
      worked(
        [
          divide,
          step("Read the result", "读出结果", `$${q}$ full boxes, with $${r}$ cookies left over.`, `装满 $${q}$ 盒，剩 $${r}$ 块。`),
        ],
        t(
          `$${g}(${q}) + ${r} = ${g * q} + ${r} = ${n}$, and $${r} < ${g}$.`,
          `$${g}(${q}) + ${r} = ${g * q} + ${r} = ${n}$，且 $${r} < ${g}$。`,
        ),
        [
          t(
            `$${q + 1}$ full boxes would need $${g * (q + 1)}$ cookies, more than $${n}$.`,
            `装满 $${q + 1}$ 盒需要 $${g * (q + 1)}$ 块，超过 $${n}$。`,
          ),
          t(
            `$${q}$ boxes use $${g * q}$ cookies, which leaves $${n} - ${g * q} = ${r}$, not $${r + 1}$.`,
            `$${q}$ 盒用 $${g * q}$ 块，剩 $${n} - ${g * q} = ${r}$ 块，不是 $${r + 1}$。`,
          ),
          t(
            `This rounds up; a partly filled box is not complete, and leftover cookies are not boxed.`,
            `这里向上取整了；没装满的盒不算完整，剩下的饼干不装盒。`,
          ),
          t(
            `With $${q - 1}$ boxes, $${n - g * (q - 1)}$ cookies would be left, enough for another full box.`,
            `若只装 $${q - 1}$ 盒，会剩 $${n - g * (q - 1)}$ 块，足够再装满一盒。`,
          ),
        ],
      ),
    );
  }),
  spec("Finding Counts From Waste and Limits", "由损耗和限制求数量", ["multistep-numerical-word-problems"], (rng, hard) => {
    const [L, c, w, b, cap] = [rng.int(5, 20), rng.int(2, 6), rng.int(1, 4) * 10, rng.int(2, 9), rng.int(2, 5)];
    if (!hard)
      return ask(
        rng,
        `A board is $${L * c}$ feet long. How many $${c}$-foot pieces can be cut from $${b}$ such boards?`,
        `一块木板长 $${L * c}$ 英尺。$${b}$ 块这样的木板能切出多少段 $${c}$ 英尺的木料？`,
        L * b,
        [L, L * c * b, L + b, L * b + 1],
        worked(
          [
            step("Pieces from one board", "一块木板出几段", `$${L * c} \\div ${c} = ${L}$ pieces.`, `$${L * c} \\div ${c} = ${L}$ 段。`),
            step("Pieces from all boards", "所有木板共几段", `$${L} \\times ${b} = ${L * b}$.`, `$${L} \\times ${b} = ${L * b}$。`),
          ],
          t(
            `$${L * b}$ pieces of $${c}$ feet use $${L * b * c}$ feet, which is $${b}$ boards of $${L * c}$ feet.`,
            `$${L * b}$ 段、每段 $${c}$ 英尺共 $${L * b * c}$ 英尺，正是 $${b}$ 块 $${L * c}$ 英尺的木板。`,
          ),
          [
            t(`This is the number of pieces from one board; there are $${b}$ boards.`, `这是一块木板切出的段数；共有 $${b}$ 块木板。`),
            t(`This is the total length in feet, not the number of pieces.`, `这是总长度（英尺），不是段数。`),
            t(`This adds the boards to the pieces per board; they should be multiplied.`, `这里把木板数和每块的段数相加了；应该相乘。`),
            t(`This counts one piece more than the boards hold.`, `这比木板能切出的多了一段。`),
          ],
        ),
      );
    const start = L * 10 * 10;
    const kept = (start * (100 - w)) / 100;
    const count = Math.floor(kept / cap);
    return ask(
      rng,
      `A factory makes $${start}$ parts, and $${w}\\%$ are rejected as waste. The good parts are shipped in full crates of $${cap}$. How many full crates are shipped?`,
      `工厂生产 $${start}$ 个零件，$${w}\\%$ 作为废品被剔除。合格品按每箱 $${cap}$ 个整箱发运。发运多少整箱？`,
      count,
      [Math.floor(start / cap), Math.floor((start * w) / 100 / cap), count + 1, kept],
      worked(
        [
          step(
            "Find the waste",
            "求废品数",
            `$${w}\\%$ of $${start}$ is $${(start * w) / 100}$ parts.`,
            `$${start}$ 的 $${w}\\%$ 是 $${(start * w) / 100}$ 个。`,
          ),
          step(
            "Find the good parts",
            "求合格品数",
            `$${start} - ${(start * w) / 100} = ${kept}$.`,
            `$${start} - ${(start * w) / 100} = ${kept}$。`,
          ),
          step(
            "Fill whole crates",
            "装整箱",
            `$${kept} \\div ${cap} = ${count}$ remainder $${kept - count * cap}$, so $${count}$ full crates.`,
            `$${kept} \\div ${cap} = ${count}$ 余 $${kept - count * cap}$，所以装满 $${count}$ 箱。`,
          ),
        ],
        t(
          `$${count}$ crates hold $${count * cap}$ parts, and $${kept} - ${count * cap} = ${kept - count * cap}$ is less than a crate.`,
          `$${count}$ 箱装 $${count * cap}$ 个，$${kept} - ${count * cap} = ${kept - count * cap}$ 不足一箱。`,
        ),
        [
          t(`This crates every part made; the $${w}\\%$ waste is not shipped.`, `这里把所有零件都装箱了；$${w}\\%$ 的废品不发运。`),
          t(`This crates the waste instead of the good parts.`, `这里装箱的是废品，不是合格品。`),
          t(`This counts a partly filled crate; only full crates are shipped.`, `这里把没装满的一箱也算上了；只发运整箱。`),
          t(`This is the number of good parts, not the number of crates.`, `这是合格品数，不是箱数。`),
        ],
      ),
    );
  }),
  spec("Combining Segments of a Trip", "合并行程的各段", ["speed-distance-time"], (rng, hard) => {
    const [a, b, c, h] = [rng.int(5, 80), rng.int(5, 80), rng.int(5, 80), rng.int(2, 6)];
    const s = a + b + c;
    if (!hard)
      return ask(
        rng,
        `A delivery route has legs of $${a}$, $${b}$ and $${c}$ miles. What is its total length, in miles?`,
        `送货路线分为 $${a}$、$${b}$、$${c}$ 英里三段。总长是多少英里？`,
        s,
        [a + b, b + c, s + 5, 2 * (a + b)],
        worked(
          [step("Add the legs", "各段相加", `$${a} + ${b} + ${c} = ${s}$.`, `$${a} + ${b} + ${c} = ${s}$。`)],
          t(`Adding in another order: $${c} + ${b} + ${a} = ${s}$.`, `换个顺序相加：$${c} + ${b} + ${a} = ${s}$。`),
          [
            t(`This leaves out the third leg of $${c}$ miles.`, `这里漏掉了第三段 $${c}$ 英里。`),
            t(`This leaves out the first leg of $${a}$ miles.`, `这里漏掉了第一段 $${a}$ 英里。`),
            t(`This is $5$ miles more than the sum; recheck the addition.`, `这比总和多 $5$ 英里；请重新检查加法。`),
            t(`This doubles the first two legs and leaves out the third.`, `这里把前两段加倍了，又漏掉了第三段。`),
          ],
        ),
      );
    return ask(
      rng,
      `A delivery route has legs of $${a * h}$, $${b * h}$ and $${c * h}$ miles, and the van averages $${h}$ miles every minute. How many minutes does the route take?`,
      `送货路线分为 $${a * h}$、$${b * h}$、$${c * h}$ 英里三段，货车平均每分钟 $${h}$ 英里。全程要多少分钟？`,
      s,
      [s * h, a + b, s + h, s * h * h],
      worked(
        [
          step(
            "Total the distance",
            "求总距离",
            `$${a * h} + ${b * h} + ${c * h} = ${s * h}$ miles.`,
            `$${a * h} + ${b * h} + ${c * h} = ${s * h}$ 英里。`,
          ),
          step("Divide by the speed", "除以速度", `$${s * h} \\div ${h} = ${s}$ minutes.`, `$${s * h} \\div ${h} = ${s}$ 分钟。`),
        ],
        t(`Leg by leg: $${a} + ${b} + ${c} = ${s}$ minutes.`, `逐段计算：$${a} + ${b} + ${c} = ${s}$ 分钟。`),
        [
          t(`This is the total distance in miles, not the time.`, `这是总距离（英里），不是时间。`),
          t(`This leaves out the third leg.`, `这里漏掉了第三段。`),
          t(`This adds the speed $${h}$ to the time; the speed is used to divide.`, `这里把速度 $${h}$ 加到了时间上；速度应用来做除数。`),
          t(`This multiplies the distance by the speed instead of dividing.`, `这里用距离乘速度，而不是相除。`),
        ],
      ),
    );
  }),
  spec("Identifying a Necessary Conclusion", "判断必然结论", ["necessary-and-sufficient-conditions"], (rng, hard) => {
    const [n, k] = [rng.int(10, 60), rng.int(2, 9)];
    const [subject, zhSubject] = rng.pick([
      ["club", "俱乐部"],
      ["team", "球队"],
      ["band", "乐队"],
    ] as const);
    if (!hard)
      return words(
        rng,
        t(
          `Every member of a ${subject} of $${n}$ people plays chess. Pat is a member. Which statement must be true?`,
          `有 $${n}$ 人的${zhSubject}中每个成员都下棋。Pat 是成员。哪个说法一定正确？`,
        ),
        t("Pat plays chess.", "Pat 下棋。"),
        [
          t("Everyone who plays chess is a member.", "每个下棋的人都是成员。"),
          t("Pat plays chess better than most.", "Pat 比大多数人下得好。"),
          t("Only members play chess.", "只有成员才下棋。"),
        ],
        worked(
          [
            step("State the rule", "写出规则", `If a person is a member, then that person plays chess.`, `如果一个人是成员，那么他下棋。`),
            step("Apply it to Pat", "用于 Pat", `Pat is a member, so Pat plays chess.`, `Pat 是成员，所以 Pat 下棋。`),
          ],
          t(
            `The conclusion uses only the two given facts and adds nothing about people outside the ${subject}.`,
            `结论只用了题中两条事实，没有对${zhSubject}以外的人作任何断言。`,
          ),
          [
            t(
              `This reverses the rule; people outside the ${subject} may also play chess.`,
              `这里把规则倒过来了；${zhSubject}以外的人也可能下棋。`,
            ),
            t(`Nothing is said about how well anyone plays.`, `题中没有说任何人下得好不好。`),
            t(`The rule says nothing about people outside the ${subject}.`, `规则没有说明${zhSubject}以外的人。`),
          ],
        ),
      );
    let m = Math.floor(n / (2 * k)) + 1;
    if (m % 2 === 0) m += 1;
    let j = Math.floor(n / (2 * k)) + 1;
    while (j % (2 * k + 1) === 0) j += 1;
    return words(
      rng,
      t(
        `If a whole number greater than $${n}$ is divisible by $${2 * k}$, which statement about that number must be true?`,
        `如果一个大于 $${n}$ 的整数能被 $${2 * k}$ 整除，关于这个数哪个说法一定正确？`,
      ),
      t(`It is divisible by $${k}$.`, `它能被 $${k}$ 整除。`),
      [
        t(`It is divisible by $${4 * k}$.`, `它能被 $${4 * k}$ 整除。`),
        t(`It is divisible by $${k + 1 === 2 ? k + 2 : 2 * k + 1}$.`, `它能被 $${k + 1 === 2 ? k + 2 : 2 * k + 1}$ 整除。`),
        t(`It is odd.`, `它是奇数。`),
      ],
      worked(
        [
          step(
            "Write the number",
            "写出这个数",
            `The number is $${2 * k}m$ for some whole number $m$.`,
            `这个数可写成 $${2 * k}m$，$m$ 为整数。`,
          ),
          step("Regroup", "重新组合", `$${2 * k}m = ${k}(2m)$, a multiple of $${k}$.`, `$${2 * k}m = ${k}(2m)$，是 $${k}$ 的倍数。`),
        ],
        t(
          `For example, $${2 * k * j} = ${2 * k} \\times ${j}$ and $${2 * k * j} \\div ${k} = ${2 * j}$.`,
          `例如 $${2 * k * j} = ${2 * k} \\times ${j}$，而 $${2 * k * j} \\div ${k} = ${2 * j}$。`,
        ),
        [
          t(
            `Not always: $${2 * k * m} = ${2 * k} \\times ${m}$ is greater than $${n}$ but is not divisible by $${4 * k}$.`,
            `不一定：$${2 * k * m} = ${2 * k} \\times ${m}$ 大于 $${n}$，却不能被 $${4 * k}$ 整除。`,
          ),
          t(
            `Not always: $${2 * k * j} = ${2 * k} \\times ${j}$ is greater than $${n}$ but is not divisible by $${2 * k + 1}$.`,
            `不一定：$${2 * k * j} = ${2 * k} \\times ${j}$ 大于 $${n}$，却不能被 $${2 * k + 1}$ 整除。`,
          ),
          t(`Every multiple of $${2 * k}$ is even, so it is never odd.`, `$${2 * k}$ 的倍数都是偶数，不可能是奇数。`),
        ],
      ),
    );
  }),
  spec("Finding a Value From a Mean", "由平均数求值", ["mean-of-a-data-set"], (rng, hard) => {
    const [i, j, l, m] = [rng.int(-8, 8), rng.int(-8, 8), rng.int(-8, 8), rng.int(70, 75)];
    const [a, b, c] = [m + i, m + j, m + l];
    const e = rng.int(2, 6);
    if (!hard) {
      const S = a + b + c;
      const x = 4 * m - S;
      return ask(
        rng,
        `A student's three scores are $${a}$, $${b}$ and $${c}$, and the student's mean after a fourth test is $${m}$. What is the fourth score?`,
        `学生三次成绩是 $${a}$、$${b}$、$${c}$，第四次考试后平均分是 $${m}$。第四次成绩是多少？`,
        x,
        [m, 3 * m - S, 4 * m, x + 1],
        worked(
          [
            step(
              "Find the needed total",
              "求所需总分",
              `Four scores with mean $${m}$ total $4 \\times ${m} = ${4 * m}$.`,
              `四次平均 $${m}$，总分为 $4 \\times ${m} = ${4 * m}$。`,
            ),
            step("Add the known scores", "求已知成绩之和", `$${a} + ${b} + ${c} = ${S}$.`, `$${a} + ${b} + ${c} = ${S}$。`),
            step("Subtract", "相减", `$${4 * m} - ${S} = ${x}$.`, `$${4 * m} - ${S} = ${x}$。`),
          ],
          t(`$\\frac{${S} + ${x}}{4} = \\frac{${4 * m}}{4} = ${m}$.`, `$\\frac{${S} + ${x}}{4} = \\frac{${4 * m}}{4} = ${m}$。`),
          [
            t(
              `This is the mean itself; the fourth score must bring the total to $${4 * m}$.`,
              `这是平均分本身；第四次成绩要使总分达到 $${4 * m}$。`,
            ),
            t(
              `This uses $3 \\times ${m}$ as the total; after four tests the total is $4 \\times ${m}$.`,
              `这里用 $3 \\times ${m}$ 作总分；四次考试后总分是 $4 \\times ${m}$。`,
            ),
            t(`This is the total of all four scores, not the fourth one.`, `这是四次成绩的总分，不是第四次成绩。`),
            off1(`$${4 * m} - ${S}$`, ` $${4 * m} - ${S}$ `),
          ],
        ),
      );
    }
    const [T1, T2] = [(e + 3) * m, (e + 2) * (m - e)];
    return ask(
      rng,
      `A group of $${e + 3}$ numbers has a mean of $${m}$. When one number is removed, the mean of the rest is $${m - e}$. What number was removed?`,
      `$${e + 3}$ 个数的平均数是 $${m}$。去掉一个数后，其余数的平均数是 $${m - e}$。去掉的数是多少？`,
      T1 - T2,
      [m, e, T1, T1 - T2 + 1],
      worked(
        [
          step("Total before", "去掉前的总和", `$${e + 3} \\times ${m} = ${T1}$.`, `$${e + 3} \\times ${m} = ${T1}$。`),
          step("Total after", "去掉后的总和", `$${e + 2} \\times ${m - e} = ${T2}$.`, `$${e + 2} \\times ${m - e} = ${T2}$。`),
          step("Subtract", "相减", `$${T1} - ${T2} = ${T1 - T2}$.`, `$${T1} - ${T2} = ${T1 - T2}$。`),
        ],
        t(
          `Putting it back: $\\frac{${T2} + ${T1 - T2}}{${e + 3}} = \\frac{${T1}}{${e + 3}} = ${m}$.`,
          `放回去：$\\frac{${T2} + ${T1 - T2}}{${e + 3}} = \\frac{${T1}}{${e + 3}} = ${m}$。`,
        ),
        [
          t(`This is the mean of the group, not the number removed.`, `这是这组数的平均数，不是去掉的数。`),
          t(`This is how much the mean fell, not the number removed.`, `这是平均数下降的量，不是去掉的数。`),
          t(`This is the total of all $${e + 3}$ numbers.`, `这是全部 $${e + 3}$ 个数的总和。`),
          off1(`$${T1} - ${T2}$`, ` $${T1} - ${T2}$ `),
        ],
      ),
    );
  }),
  spec("Finding a Difference of Center Measures", "求集中量数之差", ["comparing-medians"], (rng, hard) => {
    const base = rng.int(2, 10);
    const steps = [rng.int(1, 4), rng.int(1, 4), rng.int(1, 4), rng.int(1, 4)] as const;
    const xs = [
      base,
      base + steps[0],
      base + steps[0] + steps[1],
      base + steps[0] + steps[1] + steps[2],
      base + steps[0] + steps[1] + steps[2] + steps[3],
    ];
    const sum = xs.reduce((p, c) => p + c, 0);
    const med = sortedOf(xs)[2] ?? 0;
    const shown = rng.shuffle(xs).join(", ");
    const extra = rng.int(10, 30);
    const sorted = xs.join(", ");
    if (!hard) {
      const meanIsMed = Q.of(sum, 5).eq(Q.of(med));
      return ask(
        rng,
        `What is the median of $${shown}$?`,
        `$${shown}$ 的中位数是多少？`,
        med,
        [meanIsMed ? med + 1 : Q.of(sum, 5), xs[1] ?? 0, xs[3] ?? 0, med + 2],
        worked(
          [
            step("Sort the values", "排序", `$${sorted}$.`, `$${sorted}$。`),
            step(
              "Take the middle one",
              "取中间的数",
              `With $5$ values the median is the third: $${med}$.`,
              `$5$ 个数的中位数是第三个：$${med}$。`,
            ),
          ],
          t(
            `Two values, $${xs[0]}$ and $${xs[1]}$, lie below $${med}$, and two, $${xs[3]}$ and $${xs[4]}$, lie above it.`,
            `有两个数 $${xs[0]}$ 和 $${xs[1]}$ 小于 $${med}$，两个数 $${xs[3]}$ 和 $${xs[4]}$ 大于它。`,
          ),
          [
            meanIsMed
              ? t(`This is one more than the middle value.`, `这比中间的数多 $1$。`)
              : t(`This is the mean, $\\frac{${sum}}{5}$, not the median.`, `这是平均数 $\\frac{${sum}}{5}$，不是中位数。`),
            t(`This is the second value in order, not the middle one.`, `这是排序后的第二个数，不是中间的数。`),
            t(`This is the fourth value in order, not the middle one.`, `这是排序后的第四个数，不是中间的数。`),
            t(`This is two more than the middle value.`, `这比中间的数多 $2$。`),
          ],
        ),
      );
    }
    const big = (xs[4] ?? 0) + extra;
    const rise = Q.of(extra, 5);
    return ask(
      rng,
      `The largest value of the data set $${shown}$ is increased by $${extra}$. By how much does the mean increase?`,
      `数据集 $${shown}$ 的最大值增加 $${extra}$。平均数增加多少？`,
      rise,
      [extra, 0, Q.of(extra, 4), Q.of(big, 5)],
      worked(
        [
          step(
            "See the change in the total",
            "看总和的变化",
            `The total rises from $${sum}$ to $${sum + extra}$, by $${extra}$.`,
            `总和从 $${sum}$ 增加到 $${sum + extra}$，增加了 $${extra}$。`,
          ),
          step(
            "Share it among the values",
            "分摊到每个数",
            `The mean rises by $\\frac{${extra}}{5} = ${rise.toLatex()}$.`,
            `平均数增加 $\\frac{${extra}}{5} = ${rise.toLatex()}$。`,
          ),
        ],
        t(
          `The means are $${Q.of(sum, 5).toLatex()}$ and $${Q.of(sum + extra, 5).toLatex()}$, which differ by $${rise.toLatex()}$; the median stays at $${med}$.`,
          `两个平均数是 $${Q.of(sum, 5).toLatex()}$ 和 $${Q.of(sum + extra, 5).toLatex()}$，相差 $${rise.toLatex()}$；中位数仍是 $${med}$。`,
        ),
        [
          t(`This is the rise in the total; the mean spreads it over $5$ values.`, `这是总和的增加量；平均数要把它分摊到 $5$ 个数上。`),
          t(`The median stays at $${med}$, but the mean does change.`, `中位数仍是 $${med}$，但平均数会变。`),
          t(`This divides by $4$; there are $5$ values.`, `这里除以了 $4$；共有 $5$ 个数。`),
          t(`This divides the new largest value by $5$; only the increase matters.`, `这里用新的最大值除以 $5$；只有增加量才起作用。`),
        ],
      ),
    );
  }),
  spec("Finding the Area of a Square", "求正方形的面积", ["area-of-rectangles-and-squares"], (rng, hard) => {
    const s = rng.int(2, 30);
    const k = rng.int(2, 6);
    if (!hard)
      return ask(
        rng,
        `What is the area of a square with side length $${s}$?`,
        `边长 $${s}$ 的正方形面积是多少？`,
        s * s,
        [4 * s, 2 * s, s * s + s, s],
        worked(
          [step("Multiply side by side", "边长乘边长", `$${s} \\times ${s} = ${s * s}$.`, `$${s} \\times ${s} = ${s * s}$。`)],
          t(`$${s * s} \\div ${s} = ${s}$, the side length.`, `$${s * s} \\div ${s} = ${s}$，正是边长。`),
          [
            t(`This is the perimeter, $4 \\times ${s}$.`, `这是周长 $4 \\times ${s}$。`),
            t(`This doubles the side instead of squaring it.`, `这里把边长加倍了，而不是平方。`),
            t(`This adds one more side length to the area.`, `这里在面积上又加了一条边长。`),
            t(`This is the side length, not the area.`, `这是边长，不是面积。`),
          ],
        ),
      );
    const side = s * k;
    return ask(
      rng,
      `A square has a perimeter of $${4 * side}$. What is its area?`,
      `正方形周长 $${4 * side}$。面积是多少？`,
      side * side,
      [4 * side, side, 16 * side * side, side * side + s],
      worked(
        [
          step("Find the side", "求边长", `$${4 * side} \\div 4 = ${side}$.`, `$${4 * side} \\div 4 = ${side}$。`),
          step("Square it", "平方", `$${side}^2 = ${side * side}$.`, `$${side}^2 = ${side * side}$。`),
        ],
        t(
          `A square of side $${side}$ has perimeter $4 \\times ${side} = ${4 * side}$.`,
          `边长 $${side}$ 的正方形周长是 $4 \\times ${side} = ${4 * side}$。`,
        ),
        [
          t(`This is the perimeter, not the area.`, `这是周长，不是面积。`),
          t(`This is the side length; it still has to be squared.`, `这是边长；还要平方。`),
          t(`This squares the perimeter instead of the side.`, `这里把周长平方了，而不是边长。`),
          t(`This adds $${s}$ to the area; recheck the squaring.`, `这里给面积加了 $${s}$；请重新检查平方。`),
        ],
      ),
    );
  }),
  spec("Finding the Area of a Triangle", "求三角形的面积", ["areas-of-triangles"], (rng, hard) => {
    const [b, h, k] = [rng.int(1, 15) * 2, rng.int(2, 20), rng.int(2, 5)];
    if (!hard)
      return ask(
        rng,
        `What is the area of a triangle with base $${b}$ and height $${h}$?`,
        `底 $${b}$、高 $${h}$ 的三角形面积是多少？`,
        (b * h) / 2,
        [b * h, b + h, 2 * (b + h), (b * h) / 2 + 2],
        worked(
          [
            step(
              "Use the formula",
              "用公式",
              `Area $= \\frac{1}{2} \\times \\text{base} \\times \\text{height}$.`,
              `面积 $= \\frac{1}{2} \\times$ 底 $\\times$ 高。`,
            ),
            step(
              "Substitute",
              "代入",
              `$\\frac{1}{2}(${b})(${h}) = ${b / 2} \\times ${h} = ${(b * h) / 2}$.`,
              `$\\frac{1}{2}(${b})(${h}) = ${b / 2} \\times ${h} = ${(b * h) / 2}$。`,
            ),
          ],
          t(
            `Two copies of the triangle make a $${b}$ by $${h}$ parallelogram of area $${b * h}$, and half of that is $${(b * h) / 2}$.`,
            `两个这样的三角形拼成底 $${b}$、高 $${h}$ 的平行四边形，面积 $${b * h}$，一半是 $${(b * h) / 2}$。`,
          ),
          [
            t(
              `This forgets the $\\frac{1}{2}$; it is the area of a parallelogram with that base and height.`,
              `这里忘了 $\\frac{1}{2}$；这是同底同高平行四边形的面积。`,
            ),
            t(`This adds the base and the height; area multiplies them.`, `这里把底和高相加了；面积要相乘。`),
            t(`This doubles the sum of the base and height, as if finding a perimeter.`, `这里把底与高之和加倍，像是在求周长。`),
            t(`This is $2$ more than the area; recheck the multiplication.`, `这比面积多 $2$；请重新检查乘法。`),
          ],
        ),
        heightFigure(`${b}`, `${h}`),
      );
    const H = k * h;
    return ask(
      rng,
      `A right triangle has legs of length $${b}$ and $${H}$. What is its area?`,
      `直角三角形两直角边长为 $${b}$ 和 $${H}$。面积是多少？`,
      (b * H) / 2,
      [b * H, b + H, (b * h) / 2, (b * H) / 2 + k],
      worked(
        [
          step(
            "Use the legs",
            "用两条直角边",
            `The legs are perpendicular, so they serve as base and height.`,
            `两条直角边互相垂直，所以可作底和高。`,
          ),
          step(
            "Substitute",
            "代入",
            `$\\frac{1}{2}(${b})(${H}) = ${b / 2} \\times ${H} = ${(b * H) / 2}$.`,
            `$\\frac{1}{2}(${b})(${H}) = ${b / 2} \\times ${H} = ${(b * H) / 2}$。`,
          ),
        ],
        t(
          `The triangle is half of a $${b}$ by $${H}$ rectangle, whose area is $${b * H}$.`,
          `这个三角形是 $${b}$ 乘 $${H}$ 长方形的一半，长方形面积是 $${b * H}$。`,
        ),
        [
          t(`This forgets the $\\frac{1}{2}$; it is the area of the whole rectangle.`, `这里忘了 $\\frac{1}{2}$；这是整个长方形的面积。`),
          t(`This adds the legs; area multiplies them.`, `这里把两条直角边相加了；面积要相乘。`),
          t(`This uses $${h}$ as the height; the leg is $${H}$.`, `这里把 $${h}$ 当作高；直角边是 $${H}$。`),
          t(`This is $${k}$ more than the area; recheck the multiplication.`, `这比面积多 $${k}$；请重新检查乘法。`),
        ],
      ),
      polyFigure(rightPts(b, H), { s: [`${H}`, `${b}`, null], right: 1 }),
    );
  }),
  spec(
    "Finding a Side From Equal Areas",
    "由相等面积求边",
    ["finding-side-lengths-of-squares-and-cubes-from-area-or-volume"],
    (rng, hard) => {
      const [a, u, s] = [rng.int(2, 6), rng.int(2, 8), rng.int(2, 20)];
      if (!hard) {
        const A = a * a * s * s;
        return ask(
          rng,
          `A rectangle measuring $${a * a * s}$ by $${s}$ has the same area as a square with side $x$. What is $x$?`,
          `长 $${a * a * s}$、宽 $${s}$ 的长方形与边长为 $x$ 的正方形面积相等。$x$ 是多少？`,
          a * s,
          [a * a * s, s, a * s + 1, A],
          worked(
            [
              step("Find the area", "求面积", `$${a * a * s} \\times ${s} = ${A}$.`, `$${a * a * s} \\times ${s} = ${A}$。`),
              step(
                "Take the square root",
                "开平方",
                `$x^2 = ${A}$, so $x = \\sqrt{${A}} = ${a * s}$.`,
                `$x^2 = ${A}$，所以 $x = \\sqrt{${A}} = ${a * s}$。`,
              ),
            ],
            t(`$${a * s} \\times ${a * s} = ${A}$, the rectangle's area.`, `$${a * s} \\times ${a * s} = ${A}$，正是长方形的面积。`),
            [
              t(
                `This is the rectangle's length; a square with that side has area $${a * a * s * a * a * s}$.`,
                `这是长方形的长；以它为边的正方形面积是 $${a * a * s * a * a * s}$。`,
              ),
              t(
                `This is the rectangle's width; a square with that side has area $${s * s}$.`,
                `这是长方形的宽；以它为边的正方形面积是 $${s * s}$。`,
              ),
              t(
                `A square of side $${a * s + 1}$ has area $${(a * s + 1) ** 2}$, more than $${A}$.`,
                `边长 $${a * s + 1}$ 的正方形面积是 $${(a * s + 1) ** 2}$，超过 $${A}$。`,
              ),
              t(`This is the area; the side is its square root.`, `这是面积；边长是它的平方根。`),
            ],
          ),
        );
      }
      const A = a * s * u * u;
      return ask(
        rng,
        `A triangle with base $${2 * a * u}$ and height $${s * u}$ has the same area as a rectangle of width $${u}$. What is the rectangle's length?`,
        `底 $${2 * a * u}$、高 $${s * u}$ 的三角形与宽 $${u}$ 的长方形面积相等。长方形的长是多少？`,
        a * s * u,
        [2 * a * s * u, a * s, A, a * s * u + 1],
        worked(
          [
            step(
              "Find the triangle's area",
              "求三角形面积",
              `$\\frac{1}{2}(${2 * a * u})(${s * u}) = ${a * u} \\times ${s * u} = ${A}$.`,
              `$\\frac{1}{2}(${2 * a * u})(${s * u}) = ${a * u} \\times ${s * u} = ${A}$。`,
            ),
            step("Divide by the width", "除以宽", `$${A} \\div ${u} = ${a * s * u}$.`, `$${A} \\div ${u} = ${a * s * u}$。`),
          ],
          t(`$${a * s * u} \\times ${u} = ${A}$, the triangle's area.`, `$${a * s * u} \\times ${u} = ${A}$，正是三角形的面积。`),
          [
            t(`This forgets the $\\frac{1}{2}$ in the triangle's area.`, `这里忘了三角形面积中的 $\\frac{1}{2}$。`),
            t(`This divides the area by $${u}$ twice; the width is $${u}$.`, `这里用面积除了两次 $${u}$；宽只是 $${u}$。`),
            t(`This is the area, not the length; divide it by the width.`, `这是面积，不是长；还要除以宽。`),
            off1(`$${A} \\div ${u}$`, ` $${A} \\div ${u}$ `),
          ],
        ),
      );
    },
  ),
  spec("Combining Rectangle Areas", "合并长方形面积", ["composite-shapes"], (rng, hard) => {
    const [a, b, c, d, e, f] = [rng.int(2, 15), rng.int(2, 15), rng.int(2, 15), rng.int(2, 15), rng.int(2, 9), rng.int(2, 9)];
    if (!hard)
      return ask(
        rng,
        `A floor consists of a $${a}$ by $${b}$ room and a $${c}$ by $${d}$ room. What is the total floor area?`,
        `地面由 $${a}$ 乘 $${b}$ 和 $${c}$ 乘 $${d}$ 两个房间组成。总面积是多少？`,
        a * b + c * d,
        [(a + c) * (b + d), a + b + c + d, a * b, c * d],
        worked(
          [
            step(
              "Find each area",
              "求各自面积",
              `$${a} \\times ${b} = ${a * b}$ and $${c} \\times ${d} = ${c * d}$.`,
              `$${a} \\times ${b} = ${a * b}$，$${c} \\times ${d} = ${c * d}$。`,
            ),
            step("Add", "相加", `$${a * b} + ${c * d} = ${a * b + c * d}$.`, `$${a * b} + ${c * d} = ${a * b + c * d}$。`),
          ],
          t(
            `Taking the first room away leaves $${a * b + c * d} - ${a * b} = ${c * d}$, the second room.`,
            `去掉第一个房间剩 $${a * b + c * d} - ${a * b} = ${c * d}$，正是第二个房间。`,
          ),
          [
            t(
              `This multiplies the summed sides, which counts area that belongs to neither room.`,
              `这里把边长相加后再相乘，多算了不属于任何房间的面积。`,
            ),
            t(`This adds the side lengths; area multiplies them.`, `这里把边长相加了；面积要相乘。`),
            t(`This is the first room only.`, `这只是第一个房间。`),
            t(`This is the second room only.`, `这只是第二个房间。`),
          ],
        ),
      );
    const [R1, R2, C] = [(a + e) * (b + f), c * d, e * f];
    const v = R1 + R2 - C;
    return ask(
      rng,
      `A floor consists of a $${a + e}$ by $${b + f}$ room and a $${c}$ by $${d}$ room. A $${e}$ by $${f}$ closet inside the first room is not carpeted. What area is carpeted?`,
      `地面由 $${a + e}$ 乘 $${b + f}$ 和 $${c}$ 乘 $${d}$ 两个房间组成。第一个房间内 $${e}$ 乘 $${f}$ 的壁橱不铺地毯。铺地毯的面积是多少？`,
      v,
      [R1 + R2, R1 - C, a * b + c * d, R1 + R2 - 2 * C],
      worked(
        [
          step(
            "Find each room",
            "求各房间面积",
            `$${a + e} \\times ${b + f} = ${R1}$ and $${c} \\times ${d} = ${R2}$.`,
            `$${a + e} \\times ${b + f} = ${R1}$，$${c} \\times ${d} = ${R2}$。`,
          ),
          step("Find the closet", "求壁橱面积", `$${e} \\times ${f} = ${C}$.`, `$${e} \\times ${f} = ${C}$。`),
          step("Add and subtract", "先加后减", `$${R1} + ${R2} - ${C} = ${v}$.`, `$${R1} + ${R2} - ${C} = ${v}$。`),
        ],
        t(
          `The carpet and the closet together cover both rooms: $${v} + ${C} = ${R1 + R2}$.`,
          `地毯与壁橱合起来覆盖两个房间：$${v} + ${C} = ${R1 + R2}$。`,
        ),
        [
          t(`This leaves the closet in; it is not carpeted.`, `这里没有去掉壁橱；壁橱不铺地毯。`),
          t(`This leaves out the second room.`, `这里漏掉了第二个房间。`),
          t(
            `This shortens the first room's sides by $${e}$ and $${f}$, which removes more than the closet.`,
            `这里把第一个房间的边分别减去 $${e}$ 和 $${f}$，去掉的比壁橱多。`,
          ),
          t(`This subtracts the closet twice.`, `这里把壁橱减了两次。`),
        ],
      ),
    );
  }),
  spec("Finding a Shaded Fractional Area", "求阴影部分占的比例", ["finding-areas-between-shapes"], (rng, hard) => {
    const [n, m, k] = [rng.int(6, 16), rng.int(2, 12), rng.int(2, 4)];
    const cells = rng.int(1, n - 1);
    if (!hard) {
      const half = cells === n - cells;
      const v = Q.of(n - cells, n);
      return ask(
        rng,
        `A rectangle is divided into $${n}$ equal parts, and $${cells}$ of them are shaded. What fraction of the rectangle is not shaded?`,
        `长方形被分成 $${n}$ 等份，其中 $${cells}$ 份涂色。没有涂色的部分占多少？`,
        v,
        [Q.of(half ? cells + 1 : cells, n), Q.of(1, n), Q.of(cells, half ? n + 1 : n - cells), Q.of(n - cells + 1, n + 1)],
        worked(
          [
            step(
              "Count the unshaded parts",
              "数未涂色的份数",
              `$${n} - ${cells} = ${n - cells}$ parts are not shaded.`,
              `$${n} - ${cells} = ${n - cells}$ 份没有涂色。`,
            ),
            step(
              "Write the fraction",
              "写出分数",
              `$\\frac{${n - cells}}{${n}} = ${v.toLatex()}$.`,
              `$\\frac{${n - cells}}{${n}} = ${v.toLatex()}$。`,
            ),
          ],
          t(
            `Shaded and unshaded make the whole: $\\frac{${cells}}{${n}} + \\frac{${n - cells}}{${n}} = 1$.`,
            `涂色与未涂色合起来是整体：$\\frac{${cells}}{${n}} + \\frac{${n - cells}}{${n}} = 1$。`,
          ),
          [
            half
              ? t(`This counts one part too many.`, `这里多数了一份。`)
              : t(`This is the shaded fraction, not the unshaded one.`, `这是涂色部分所占的比例，不是未涂色部分。`),
            t(`This is one part only.`, `这只是一份。`),
            half
              ? t(`This divides by $${n + 1}$; there are $${n}$ parts.`, `这里除以了 $${n + 1}$；共有 $${n}$ 份。`)
              : t(
                  `This compares shaded parts with unshaded parts; the fraction is out of all $${n}$ parts.`,
                  `这里用涂色份数比未涂色份数；比例应以全部 $${n}$ 份为分母。`,
                ),
            t(
              `This adds $1$ to both the numerator and the denominator, which changes the fraction.`,
              `这里分子分母各加了 $1$，分数的值就变了。`,
            ),
          ],
        ),
        stripFigure(n, cells),
      );
    }
    const big = m * k;
    return ask(
      rng,
      `A square of side $${big}$ has a shaded square of side $${m}$ inside it. What fraction of the large square is shaded?`,
      `边长 $${big}$ 的正方形内有一个边长 $${m}$ 的阴影正方形。阴影占大正方形的多少？`,
      Q.of(1, k * k),
      [Q.of(1, k), Q.of(k * k - 1, k * k), Q.of(1, 2 * k), Q.of(2, k * k + 1)],
      worked(
        [
          step(
            "Find both areas",
            "求两个面积",
            `$${m}^2 = ${m * m}$ and $${big}^2 = ${big * big}$.`,
            `$${m}^2 = ${m * m}$，$${big}^2 = ${big * big}$。`,
          ),
          step(
            "Divide",
            "相除",
            `$\\frac{${m * m}}{${big * big}} = \\frac{1}{${k * k}}$.`,
            `$\\frac{${m * m}}{${big * big}} = \\frac{1}{${k * k}}$。`,
          ),
        ],
        t(
          `The side ratio is $\\frac{1}{${k}}$, and the area ratio is its square: $\\left(\\frac{1}{${k}}\\right)^2 = \\frac{1}{${k * k}}$.`,
          `边长比是 $\\frac{1}{${k}}$，面积比是它的平方：$\\left(\\frac{1}{${k}}\\right)^2 = \\frac{1}{${k * k}}$。`,
        ),
        [
          t(`This is the ratio of the sides; areas compare by its square.`, `这是边长之比；面积之比是它的平方。`),
          t(`This is the fraction that is not shaded.`, `这是未涂色部分所占的比例。`),
          t(`This doubles the side ratio's denominator instead of squaring it.`, `这里把边长比的分母加倍了，而不是平方。`),
          t(
            `This adds to both parts of $\\frac{1}{${k * k}}$, which changes its value.`,
            `这里在 $\\frac{1}{${k * k}}$ 的分子分母上都加了数，值就变了。`,
          ),
        ],
      ),
      nestedSquaresFigure(`${big}`, `${m}`, k),
    );
  }),
  spec("Finding the Perimeter of a Rectangle", "求长方形的周长", ["perimeter"], (rng, hard) => {
    const [l, w, k] = [rng.int(3, 25), rng.int(2, 15), rng.int(2, 5)];
    if (!hard)
      return ask(
        rng,
        `What is the perimeter of a rectangle measuring $${l}$ by $${w}$?`,
        `长 $${l}$、宽 $${w}$ 的长方形周长是多少？`,
        2 * (l + w),
        [l + w, l * w, 2 * l + w, 4 * l],
        worked(
          [
            step("Add a length and a width", "长加宽", `$${l} + ${w} = ${l + w}$.`, `$${l} + ${w} = ${l + w}$。`),
            step(
              "Double it",
              "乘以 2",
              `Each side appears twice: $2(${l + w}) = ${2 * (l + w)}$.`,
              `每条边各有两条：$2(${l + w}) = ${2 * (l + w)}$。`,
            ),
          ],
          t(
            `Around the rectangle: $${l} + ${w} + ${l} + ${w} = ${2 * (l + w)}$.`,
            `绕长方形一周：$${l} + ${w} + ${l} + ${w} = ${2 * (l + w)}$。`,
          ),
          [
            t(`This is half the perimeter; each side appears twice.`, `这是周长的一半；每条边各有两条。`),
            t(`This is the area, not the perimeter.`, `这是面积，不是周长。`),
            t(`This counts the width only once.`, `这里宽只算了一次。`),
            t(`This treats the rectangle as a square of side $${l}$.`, `这里把长方形当成了边长 $${l}$ 的正方形。`),
          ],
        ),
      );
    const L = k * w;
    return ask(
      rng,
      `A rectangle has an area of $${k * w * w}$ and a width of $${w}$. What is its perimeter?`,
      `长方形面积 $${k * w * w}$，宽 $${w}$。周长是多少？`,
      2 * (k + 1) * w,
      [(k + 1) * w, k * w * w, 2 * k * w, 2 * (k + 1) * w + 2],
      worked(
        [
          step("Find the length", "求长", `$${k * w * w} \\div ${w} = ${L}$.`, `$${k * w * w} \\div ${w} = ${L}$。`),
          step("Find the perimeter", "求周长", `$2(${L} + ${w}) = ${2 * (L + w)}$.`, `$2(${L} + ${w}) = ${2 * (L + w)}$。`),
        ],
        t(`$${L} \\times ${w} = ${k * w * w}$, the given area.`, `$${L} \\times ${w} = ${k * w * w}$，正是已知面积。`),
        [
          t(`This is half the perimeter; each side appears twice.`, `这是周长的一半；每条边各有两条。`),
          t(`This is the area, not the perimeter.`, `这是面积，不是周长。`),
          t(`This counts only the two lengths and leaves out the widths.`, `这里只算了两条长，漏掉了两条宽。`),
          t(`This is $2$ more than the perimeter; recheck the addition.`, `这比周长多 $2$；请重新检查加法。`),
        ],
      ),
    );
  }),
  spec("Finding the Perimeter of a Square", "求正方形的周长", ["perimeter"], (rng, hard) => {
    const [s, k] = [rng.int(3, 40), rng.int(2, 5)];
    if (!hard)
      return ask(
        rng,
        `What is the perimeter of a square with side length $${s}$?`,
        `边长 $${s}$ 的正方形周长是多少？`,
        4 * s,
        [2 * s, s * s === 4 * s ? 5 * s : s * s, s, 4 * s + 4],
        worked(
          [
            step(
              "Add the four sides",
              "四边相加",
              `A square has four equal sides: $4 \\times ${s} = ${4 * s}$.`,
              `正方形四边相等：$4 \\times ${s} = ${4 * s}$。`,
            ),
          ],
          t(`$${s} + ${s} + ${s} + ${s} = ${4 * s}$.`, `$${s} + ${s} + ${s} + ${s} = ${4 * s}$。`),
          [
            t(`This counts only two sides.`, `这里只算了两条边。`),
            s * s === 4 * s
              ? t(`This counts five sides; a square has four.`, `这里算了五条边；正方形只有四条。`)
              : t(`This is the area, not the perimeter.`, `这是面积，不是周长。`),
            t(`This is one side, not the distance around.`, `这只是一条边，不是一周的长度。`),
            t(`This adds $4$ to the perimeter; recheck the multiplication.`, `这里给周长多加了 $4$；请重新检查乘法。`),
          ],
        ),
      );
    const side = s * k;
    return ask(
      rng,
      `A square has an area of $${side ** 2}$. What is its perimeter?`,
      `正方形面积 $${side ** 2}$。周长是多少？`,
      4 * side,
      [side, 2 * side, side ** 2, 4 * side + 4],
      worked(
        [
          step("Find the side", "求边长", `$\\sqrt{${side ** 2}} = ${side}$.`, `$\\sqrt{${side ** 2}} = ${side}$。`),
          step("Multiply by 4", "乘以 4", `$4 \\times ${side} = ${4 * side}$.`, `$4 \\times ${side} = ${4 * side}$。`),
        ],
        t(
          `A square of side $${side}$ has area $${side} \\times ${side} = ${side ** 2}$.`,
          `边长 $${side}$ 的正方形面积是 $${side} \\times ${side} = ${side ** 2}$。`,
        ),
        [
          t(`This is the side length, not the perimeter.`, `这是边长，不是周长。`),
          t(`This counts only two sides.`, `这里只算了两条边。`),
          t(`This is the area, not the perimeter.`, `这是面积，不是周长。`),
          t(`This adds $4$ to the perimeter; recheck the multiplication.`, `这里给周长多加了 $4$；请重新检查乘法。`),
        ],
      ),
    );
  }),
  spec("Scaling a Rectangular Prism Volume", "按比例缩放长方体体积", ["volumes-of-right-rectangular-prisms-word-problems"], (rng, hard) => {
    const [l, w, h, k] = [rng.int(2, 12), rng.int(2, 12), rng.int(2, 12), rng.int(2, 4)];
    const V = l * w * h;
    if (!hard)
      return ask(
        rng,
        `A box measures $${l}$ by $${w}$ by $${h}$. If its height is multiplied by $${k}$, what is the new volume?`,
        `盒子长宽高为 $${l}$、$${w}$、$${h}$。若高乘 $${k}$，新体积是多少？`,
        V * k,
        [V, V + k, k ** 3 * V, k * k * V],
        worked(
          [
            step("Find the new height", "求新的高", `$${h} \\times ${k} = ${h * k}$.`, `$${h} \\times ${k} = ${h * k}$。`),
            step(
              "Multiply",
              "相乘",
              `$${l} \\times ${w} \\times ${h * k} = ${V * k}$.`,
              `$${l} \\times ${w} \\times ${h * k} = ${V * k}$。`,
            ),
          ],
          t(
            `The old volume is $${V}$, and only one dimension grows, so the volume is $${k}$ times as large: $${V} \\times ${k} = ${V * k}$.`,
            `原体积 $${V}$，只有一个尺寸变大，所以体积变为 $${k}$ 倍：$${V} \\times ${k} = ${V * k}$。`,
          ),
          [
            t(`This is the old volume; the height changed.`, `这是原来的体积；高已经变了。`),
            t(`This adds $${k}$ to the volume instead of multiplying.`, `这里给体积加了 $${k}$，而不是相乘。`),
            t(`This multiplies all three dimensions by $${k}$; only the height changes.`, `这里把三个尺寸都乘了 $${k}$；只有高变了。`),
            t(`This multiplies two dimensions by $${k}$; only the height changes.`, `这里把两个尺寸乘了 $${k}$；只有高变了。`),
          ],
        ),
      );
    return ask(
      rng,
      `A box measures $${l}$ by $${w}$ by $${h}$. If each dimension is multiplied by $${k}$, what is the new volume?`,
      `盒子长宽高为 $${l}$、$${w}$、$${h}$。若每个尺寸都乘 $${k}$，新体积是多少？`,
      k ** 3 * V,
      [k * V, k * k * V, 3 * k * V, k ** 3 * V + k],
      worked(
        [
          step("Find the new dimensions", "求新尺寸", `$${l * k}$, $${w * k}$ and $${h * k}$.`, `$${l * k}$、$${w * k}$、$${h * k}$。`),
          step(
            "Multiply",
            "相乘",
            `$${l * k} \\times ${w * k} \\times ${h * k} = ${k ** 3 * V}$.`,
            `$${l * k} \\times ${w * k} \\times ${h * k} = ${k ** 3 * V}$。`,
          ),
        ],
        t(
          `Each of the three dimensions contributes a factor of $${k}$, so the volume grows by $${k}^3 = ${k ** 3}$: $${V} \\times ${k ** 3} = ${k ** 3 * V}$.`,
          `三个尺寸各贡献一个因数 $${k}$，所以体积乘 $${k}^3 = ${k ** 3}$：$${V} \\times ${k ** 3} = ${k ** 3 * V}$。`,
        ),
        [
          t(`This scales only one dimension; all three are multiplied by $${k}$.`, `这里只放大了一个尺寸；三个尺寸都乘了 $${k}$。`),
          t(`This scales only two dimensions; all three are multiplied by $${k}$.`, `这里只放大了两个尺寸；三个尺寸都乘了 $${k}$。`),
          t(
            `This multiplies the volume by $3 \\times ${k}$; the factors of $${k}$ multiply, they do not add.`,
            `这里把体积乘了 $3 \\times ${k}$；三个 $${k}$ 应相乘，而不是相加。`,
          ),
          t(`This adds $${k}$ to the scaled volume; recheck the multiplication.`, `这里在放大后的体积上又加了 $${k}$；请重新检查乘法。`),
        ],
      ),
    );
  }),
  spec("Counting Packed Rectangular Units", "计算装入的长方体单位数", ["packing-rectangular-boxes"], (rng, hard) => {
    const [a, b, c, u] = [rng.int(2, 8), rng.int(2, 8), rng.int(2, 8), rng.int(2, 4)];
    if (!hard)
      return ask(
        rng,
        `How many $1$-inch cubes fill a box measuring $${a}$ by $${b}$ by $${c}$ inches?`,
        `长宽高为 $${a}$、$${b}$、$${c}$ 英寸的盒子能装多少个 $1$ 英寸的立方体？`,
        a * b * c,
        [a + b + c, 2 * (a * b + a * c + b * c), a * b, a * b * c + 1],
        worked(
          [
            step(
              "Fill one layer",
              "铺一层",
              `A layer holds $${a} \\times ${b} = ${a * b}$ cubes.`,
              `一层放 $${a} \\times ${b} = ${a * b}$ 个。`,
            ),
            step(
              "Stack the layers",
              "叠起各层",
              `There are $${c}$ layers: $${a * b} \\times ${c} = ${a * b * c}$.`,
              `共 $${c}$ 层：$${a * b} \\times ${c} = ${a * b * c}$。`,
            ),
          ],
          t(
            `The box's volume is $${a} \\times ${b} \\times ${c} = ${a * b * c}$ cubic inches, and each cube takes $1$.`,
            `盒子体积是 $${a} \\times ${b} \\times ${c} = ${a * b * c}$ 立方英寸，每个立方体占 $1$。`,
          ),
          [
            t(`This adds the dimensions; the count is their product.`, `这里把三个尺寸相加了；个数是它们的乘积。`),
            t(
              `This is the surface area, the squares covering the outside, not the cubes inside.`,
              `这是表面积，即覆盖外表面的正方形数，不是里面的立方体数。`,
            ),
            t(`This is one layer only; there are $${c}$ layers.`, `这只是一层；共有 $${c}$ 层。`),
            t(`This is one cube more than the box holds.`, `这比盒子能装的多一个。`),
          ],
        ),
      );
    return ask(
      rng,
      `How many blocks measuring $${u}$ by $${2 * u}$ by $${3 * u}$ inches fill a box measuring $${a * u}$ by $${b * 2 * u}$ by $${c * 3 * u}$ inches, with all blocks facing the same way?`,
      `尺寸为 $${u}$、$${2 * u}$、$${3 * u}$ 英寸的积木朝向相同，填满长宽高为 $${a * u}$、$${b * 2 * u}$、$${c * 3 * u}$ 英寸的盒子需要多少块？`,
      a * b * c,
      [a * b * c * u, a + b + c, a * b * c * 2, a * b * c + 1],
      worked(
        [
          step(
            "Count along each edge",
            "数每条棱上的块数",
            `$${a * u} \\div ${u} = ${a}$, $${b * 2 * u} \\div ${2 * u} = ${b}$ and $${c * 3 * u} \\div ${3 * u} = ${c}$.`,
            `$${a * u} \\div ${u} = ${a}$，$${b * 2 * u} \\div ${2 * u} = ${b}$，$${c * 3 * u} \\div ${3 * u} = ${c}$。`,
          ),
          step("Multiply", "相乘", `$${a} \\times ${b} \\times ${c} = ${a * b * c}$.`, `$${a} \\times ${b} \\times ${c} = ${a * b * c}$。`),
        ],
        t(
          `By volume: $\\frac{${a * u} \\times ${b * 2 * u} \\times ${c * 3 * u}}{${u} \\times ${2 * u} \\times ${3 * u}} = \\frac{${a * b * c * 6 * u ** 3}}{${6 * u ** 3}} = ${a * b * c}$.`,
          `用体积算：$\\frac{${a * u} \\times ${b * 2 * u} \\times ${c * 3 * u}}{${u} \\times ${2 * u} \\times ${3 * u}} = \\frac{${a * b * c * 6 * u ** 3}}{${6 * u ** 3}} = ${a * b * c}$。`,
        ),
        [
          t(
            `This multiplies by $${u}$ again; each edge count already divides out the block size.`,
            `这里又乘了 $${u}$；每条棱的块数已经除去了积木尺寸。`,
          ),
          t(`This adds the edge counts; the number of blocks is their product.`, `这里把各棱的块数相加了；总块数是它们的乘积。`),
          t(`This doubles the count; each block fills its own space once.`, `这里把块数加倍了；每块积木只占一个位置。`),
          t(`This is one block more than the box holds.`, `这比盒子能装的多一块。`),
        ],
      ),
    );
  }),
];

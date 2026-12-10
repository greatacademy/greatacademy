import type { KnowledgePointDef, Rng, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q, roundSignificant } from "@ga/subject-math";
import { fixed, quantityProblem, show, u } from "@ga/subject-physics";

/** Measured names a quantity a measurement gives, with its unit. */
interface Measured {
  readonly en: string;
  readonly zh: string;
  readonly unit: string;
}

const measured: readonly Measured[] = [
  { en: "the length of a pencil", zh: "一支铅笔的长度", unit: "m" },
  { en: "the mass of a stone", zh: "一块石头的质量", unit: "kg" },
  { en: "the time of a swing of a pendulum", zh: "单摆摆动一次的时间", unit: "s" },
  { en: "the current in a lamp", zh: "通过灯泡的电流", unit: "A" },
  { en: "the width of a desk", zh: "一张课桌的宽度", unit: "m" },
  { en: "the mass of a coin", zh: "一枚硬币的质量", unit: "kg" },
];

/** digitString draws n digits, the first nonzero and the last nonzero. */
function digitString(rng: Rng, n: number): string {
  let s = String(rng.int(1, 9));
  for (let i = 1; i < n - 1; i++) s += String(rng.int(0, 9));
  if (n > 1) s += String(rng.int(1, 9));
  return s;
}

/** FiguresCase is a way of writing a number that tests one rule of significant figures. */
type FiguresCase = "leading" | "trailing" | "between" | "scientific";

const countingFigures: KnowledgePointDef = {
  id: "counting-significant-figures",
  title: t("Counting significant figures", "数有效数字"),
  explanation: t(
    `The **significant figures** of a measurement are its digits from the first nonzero digit to the last digit written:

- zeros **before** the first nonzero digit only place the decimal point and do not count: $0.0305$ has three, $3$, $0$, $5$;
- zeros **between** nonzero digits count: $40.07$ has four;
- zeros **at the end, after the decimal point**, count, because someone measured them: $12.50$ has four;
- in scientific notation, count the digits of the number before $\\times 10^{n}$: $3.20 \\times 10^{4}$ has three.

> **Watch out.** $12.50\\ \\mathrm{m}$ and $12.5\\ \\mathrm{m}$ are the same length but not the same measurement: the final zero says the length was measured to the hundredth of a metre. Do not drop it when counting.`,
    `测量值的**有效数字**，是从第一个非零数字起到最后一位数字为止的所有数字：

- 第一个非零数字**前面**的零只用来定小数点的位置，不算有效数字：$0.0305$ 有三位，即 $3$、$0$、$5$；
- 非零数字**之间**的零要算：$40.07$ 有四位；
- **小数点后末尾**的零要算，因为它是测出来的：$12.50$ 有四位；
- 科学记数法中，数 $\\times 10^{n}$ 前面那个数的数字：$3.20 \\times 10^{4}$ 有三位。

> **注意。** $12.50\\ \\mathrm{m}$ 和 $12.5\\ \\mathrm{m}$ 长度相同，却不是同一个测量结果：末尾的零说明长度测到了百分之一米。数有效数字时不能把它丢掉。`,
  ),
  generate(rng) {
    const kind = rng.cycle<FiguresCase>(["leading", "trailing", "between", "scientific"]);
    const what = rng.pick(measured);
    let written: string;
    let figures: number;
    let rule: Text;
    const mistakes: { value: number; why: Text }[] = [];
    if (kind === "leading") {
      const zeros = rng.int(1, 3);
      const core = digitString(rng, rng.int(2, 3));
      written = `0.${"0".repeat(zeros - 1)}${core}`;
      figures = core.length;
      rule = t(
        `The zeros before $${core[0]}$ only place the decimal point, so they do not count. The figures are $${core.split("").join("$, $")}$.`,
        `$${core[0]}$ 前面的零只用来定小数点的位置，不算有效数字。有效数字是 $${core.split("").join("$、$")}$。`,
      );
      mistakes.push({
        value: written.replace(".", "").length,
        why: t(
          "The zeros before the first nonzero digit only place the decimal point; they are not significant.",
          "第一个非零数字前面的零只用来定小数点的位置，不是有效数字。",
        ),
      });
      mistakes.push({
        value: zeros + core.length - 1,
        why: t("Start counting at the first nonzero digit, not at the decimal point.", "从第一个非零数字数起，而不是从小数点数起。"),
      });
    } else if (kind === "trailing") {
      const whole = String(rng.int(1, 99));
      const places = rng.int(1, 2);
      const dec = places === 1 ? "" : String(rng.int(1, 9));
      written = `${whole}.${dec}0`;
      figures = whole.length + dec.length + 1;
      rule = t(
        `Every digit counts: none is a leading zero, and the final $0$, after the decimal point, was measured.`,
        `每一位都算：没有前导零，小数点后末尾的 $0$ 是测出来的。`,
      );
      mistakes.push({
        value: figures - 1,
        why: t(
          "A zero at the end, after the decimal point, is significant: it was measured.",
          "小数点后末尾的零是有效数字：它是测出来的。",
        ),
      });
    } else if (kind === "between") {
      const a = rng.int(1, 9);
      const zeros = "0".repeat(rng.int(1, 2));
      const b = rng.int(1, 9);
      const point = rng.bool();
      written = point ? `${a}${zeros}.${b}${rng.int(1, 9)}` : `${a}.${zeros}${b}`;
      figures = written.replace(".", "").length;
      rule = t(
        `The zeros lie between nonzero digits, so they count, as every digit here does.`,
        `这些零夹在非零数字之间，所以要算，这里每一位都是有效数字。`,
      );
      mistakes.push({
        value: written.replace(/[.0]/g, "").length,
        why: t("Zeros between nonzero digits are significant.", "非零数字之间的零是有效数字。"),
      });
    } else {
      const a = rng.int(1, 9);
      const mid = rng.bool() ? String(rng.int(1, 9)) : "";
      const mantissa = `${a}.${mid}0`;
      const e = rng.pick([-5, -3, 3, 4, 6]);
      written = `${mantissa}\\times 10^{${e}}`;
      figures = mantissa.replace(".", "").length;
      rule = t(
        `Count the digits of $${mantissa}$, the final zero among them; the power of ten only places the decimal point.`,
        `数 $${mantissa}$ 的数字，末尾的零也算；$10$ 的幂只决定小数点的位置。`,
      );
      mistakes.push({
        value: figures - 1,
        why: t("The final zero of the number before the power of ten is significant.", "$10$ 的幂前面那个数末尾的零是有效数字。"),
      });
    }
    return quantityProblem({
      prompt: t(
        `A student measures ${what.en} as $${written}\\ ${u(what.unit)}$. How many significant figures does the measurement have?`,
        `一名学生测得${what.zh}为 $${written}\\ ${u(what.unit)}$。这个测量值有几位有效数字？`,
      ),
      answer: figures,
      unit: "",
      tolerance: "0",
      mistakes,
      solution: t(
        `${rule.en}

The measurement $${written}\\ ${u(what.unit)}$ has **${figures}** significant figures.

**Check.** Written in scientific notation, the number keeps exactly its significant figures before the power of ten.`,
        `${rule["zh-CN"]}

测量值 $${written}\\ ${u(what.unit)}$ 有 **${figures}** 位有效数字。

**检验。** 把这个数写成科学记数法，$10$ 的幂前面那个数恰好保留了它的有效数字。`,
      ),
    });
  },
};

const rounding: KnowledgePointDef = {
  id: "rounding-to-significant-figures",
  title: t("Rounding to significant figures", "按有效数字取近似值"),
  explanation: t(
    `To round to $n$ significant figures, keep $n$ digits counted from the **first nonzero digit**, and look at the next one: if it is $5$ or more, add one to the last digit kept. Zeros that only place the decimal point stay.

$0.046385\\ \\mathrm{m}$ to three significant figures: the kept digits are $4$, $6$, $3$; the next is $8$, so $0.0464\\ \\mathrm{m}$. And $2847\\ \\mathrm{s}$ to two is $2800\\ \\mathrm{s}$, better written $2.8 \\times 10^{3}\\ \\mathrm{s}$.

> **Watch out.** Rounding to significant figures is not rounding to decimal places: $0.046385$ to three decimal places is $0.046$, which has only two significant figures.`,
    `保留 $n$ 位有效数字，要从**第一个非零数字**起保留 $n$ 位，再看后一位：后一位是 $5$ 或更大，保留的最后一位加一。只定小数点位置的零照写。

$0.046385\\ \\mathrm{m}$ 保留三位有效数字：保留的数字是 $4$、$6$、$3$，后一位是 $8$，所以是 $0.0464\\ \\mathrm{m}$。$2847\\ \\mathrm{s}$ 保留两位是 $2800\\ \\mathrm{s}$，最好写成 $2.8 \\times 10^{3}\\ \\mathrm{s}$。

> **注意。** 保留有效数字不是保留小数位数：$0.046385$ 保留三位小数是 $0.046$，只有两位有效数字。`,
  ),
  generate(rng) {
    const n = rng.cycle([3, 2, 3, 2, 4]);
    const what = rng.pick(measured);
    // n kept digits, then a digit that rounds up or down, then more nonzero digits so that no tie occurs.
    const up = rng.cycle([true, false, true]);
    const kept = digitString(rng, n).replace(/9$/, "8");
    const next = up ? rng.int(5, 9) : rng.int(1, 4);
    const digits = `${kept}${next}${rng.int(1, 9)}`;
    const e = rng.pick([-3, -2, -1, 0, 1]);
    const value = Q.parse(`0.${digits}`).mul(Q.of(10).pow(e + 1));
    const answer = roundSignificant(value, n);
    const written = show(value, 10);
    const truncated = Q.parse(`0.${kept}`).mul(Q.of(10).pow(e + 1));
    // Rounding to n decimal places keeps n + e + 1 significant figures, the same as n only when the value is between 0.1 and 1.
    const byPlaces = n + e + 1;
    const mistakes: { value: Q; figures: number; why: Text }[] =
      byPlaces >= 1 && byPlaces !== n
        ? [
            {
              value: roundSignificant(value, byPlaces),
              figures: byPlaces,
              why: t(
                `This keeps ${n} decimal places. Count ${n} digits from the first nonzero digit instead.`,
                `这是保留了 ${n} 位小数。应当从第一个非零数字起数 ${n} 位。`,
              ),
            },
          ]
        : [];
    if (up)
      mistakes.push({
        value: truncated,
        figures: n,
        why: t(
          `The next digit is $${next}$, $5$ or more, so the last digit kept goes up by one.`,
          `后一位是 $${next}$，不小于 $5$，保留的最后一位要加一。`,
        ),
      });
    return quantityProblem({
      prompt: t(
        `A calculation gives ${what.en} as $${written}\\ ${u(what.unit)}$. Round it to ${n} significant figures.`,
        `计算得到${what.zh}为 $${written}\\ ${u(what.unit)}$。把它保留 ${n} 位有效数字。`,
      ),
      answer,
      unit: what.unit,
      sigFigs: n,
      mistakes,
      solution: t(
        `Counting from the first nonzero digit, the ${n} digits kept are $${kept.split("").join("$, $")}$, and the next digit is $${next}$, ${up ? "$5$ or more, so the last kept digit goes up by one" : "less than $5$, so the kept digits stay as they are"}.

$$${written}\\ ${u(what.unit)} \\approx ${fixed(answer, n)}\\ ${u(what.unit)}.$$

**Check.** The rounded value differs from $${written}$ by less than half a unit in its last place, and has ${n} significant figures. ✓`,
        `从第一个非零数字数起，保留的 ${n} 位是 $${kept.split("").join("$、$")}$，后一位是 $${next}$，${up ? "不小于 $5$，保留的最后一位加一" : "小于 $5$，保留的数字不变"}。

$$${written}\\ ${u(what.unit)} \\approx ${fixed(answer, n)}\\ ${u(what.unit)}.$$

**检验。** 近似值与 $${written}$ 相差不到它最后一位的半个单位，并且有 ${n} 位有效数字。✓`,
      ),
    });
  },
};

/** Calculation is a quantity found by multiplying or dividing two measurements. */
interface Calculation {
  readonly en: string;
  readonly zh: string;
  readonly a: { readonly en: string; readonly zh: string; readonly unit: string };
  readonly b: { readonly en: string; readonly zh: string; readonly unit: string };
  readonly unit: string;
  /** after ends the English sentence after the second measurement. */
  readonly after?: string;
  readonly divide: boolean;
  readonly formula: string;
}

const calculations: readonly Calculation[] = [
  {
    en: "the average speed",
    zh: "平均速率",
    a: { en: "travels", zh: "通过的路程为", unit: "m" },
    b: { en: "in", zh: "所用时间为", unit: "s" },
    unit: "m/s",
    divide: true,
    formula: "v = \\frac{s}{t}",
  },
  {
    en: "the density",
    zh: "密度",
    a: { en: "has a mass of", zh: "质量为", unit: "g" },
    b: { en: "and a volume of", zh: "体积为", unit: "cm^3" },
    unit: "g/cm^3",
    divide: true,
    formula: "\\rho = \\frac{m}{V}",
  },
  {
    en: "the area",
    zh: "面积",
    a: { en: "is", zh: "长", unit: "m" },
    b: { en: "long and", zh: "宽", unit: "m" },
    unit: "m^2",
    after: " wide",
    divide: false,
    formula: "A = l w",
  },
];

const thing = (c: Calculation): Text =>
  c.unit === "m/s"
    ? t("A trolley", "一辆小车")
    : c.unit === "m^2"
      ? t("A rectangular floor", "一块长方形地板")
      : t("A metal block", "一块金属");

const inCalculations: KnowledgePointDef = {
  id: "significant-figures-in-calculations",
  title: t("Significant figures of a product or quotient", "积和商的有效数字"),
  explanation: t(
    `A result calculated from measurements cannot be more precise than they are. When measurements are **multiplied or divided**, round the result to the **fewest** significant figures among them.

A trolley travels $12.5\\ \\mathrm{m}$ (three figures) in $3.2\\ \\mathrm{s}$ (two figures). The calculator shows $\\dfrac{12.5}{3.2} = 3.90625$, but the speed is given to two figures: $3.9\\ \\mathrm{m/s}$.

> **Watch out.** Copying every digit of the calculator, $3.90625\\ \\mathrm{m/s}$, claims a precision of a hundred-thousandth of a metre per second that a time measured to a tenth of a second cannot give.`,
    `由测量值算出的结果，不会比测量值更精确。测量值**相乘或相除**时，结果保留的有效数字位数，与其中有效数字**最少**的那个相同。

小车在 $3.2\\ \\mathrm{s}$（两位）内通过 $12.5\\ \\mathrm{m}$（三位）。计算器显示 $\\dfrac{12.5}{3.2} = 3.90625$，速度却只能写两位：$3.9\\ \\mathrm{m/s}$。

> **注意。** 把计算器上的数字全抄下来，$3.90625\\ \\mathrm{m/s}$，相当于声称速度精确到十万分之一米每秒，而只测到十分之一秒的时间给不出这样的精度。`,
  ),
  generate(rng) {
    const c = rng.cycle(calculations);
    const [na, nb] = rng.pick([
      [3, 2],
      [2, 3],
      [4, 2],
      [3, 4],
      [4, 3],
    ] as const);
    const draw = (n: number, e: number) => Q.parse(`0.${digitString(rng, n)}`).mul(Q.of(10).pow(e));
    const a = draw(na, c.unit === "m/s" ? 2 : c.unit === "g/cm^3" ? 3 : 1);
    const b = draw(nb, c.unit === "m/s" ? 1 : c.unit === "g/cm^3" ? 2 : 1);
    const exact = c.divide ? a.div(b) : a.mul(b);
    const n = Math.min(na, nb);
    const more = Math.max(na, nb);
    const shownA = fixed(a, na);
    const shownB = fixed(b, nb);
    const what = thing(c);
    const op = c.divide ? "\\div" : "\\times";
    return quantityProblem({
      prompt: t(
        `${what.en} ${c.a.en} $${shownA}\\ ${u(c.a.unit)}$ ${c.b.en} $${shownB}\\ ${u(c.b.unit)}$${c.after ?? ""}. Find ${c.en}, to the right number of significant figures.`,
        `${what["zh-CN"]}${c.a.zh} $${shownA}\\ ${u(c.a.unit)}$，${c.b.zh} $${shownB}\\ ${u(c.b.unit)}$。求它的${c.zh}，保留正确的有效数字位数。`,
      ),
      answer: exact,
      unit: c.unit,
      sigFigs: n,
      mistakes: [
        {
          value: exact,
          figures: more,
          why: t(
            `This keeps ${more} significant figures, as many as the more precise measurement. A product or quotient keeps as many as the less precise one, ${n}.`,
            `这里保留了 ${more} 位，与较精确的测量值相同。积或商的有效数字位数应与较不精确的测量值相同，为 ${n} 位。`,
          ),
        },
        ...(c.divide
          ? [
              {
                value: b.div(a),
                why: t("The quotient is the wrong way up: check the formula.", "除反了：检查公式。"),
              },
            ]
          : []),
      ],
      solution: t(
        `$${c.formula}$ gives $${shownA} ${op} ${shownB} = ${show(exact, 8)}$ on a calculator.

The measurements have ${na} and ${nb} significant figures, so the result keeps ${n}:

$$${fixed(roundSignificant(exact, n), n)}\\ ${u(c.unit)}.$$

**Check.** The answer has ${n} significant figures, the fewer of ${na} and ${nb}, and lies within half a unit of its last place of $${show(exact, 8)}$. ✓`,
        `由 $${c.formula}$，计算器给出 $${shownA} ${op} ${shownB} = ${show(exact, 8)}$。

两个测量值分别有 ${na} 位和 ${nb} 位有效数字，所以结果保留 ${n} 位：

$$${fixed(roundSignificant(exact, n), n)}\\ ${u(c.unit)}.$$

**检验。** 答案有 ${n} 位有效数字，即 ${na} 和 ${nb} 中较少的一个，并且与 $${show(exact, 8)}$ 相差不到其最后一位的半个单位。✓`,
      ),
    });
  },
};

/** significantFigures teaches the significant figures of measurements and of results calculated from them. */
export const significantFigures: TopicDef = {
  id: "significant-figures",
  title: t("Significant Figures", "有效数字"),
  summary: t(
    "Count the significant figures of a measurement, round to a number of them, and give a product or quotient of measurements to the right number.",
    "数测量值的有效数字，按要求保留有效数字，并给出测量值之积或商应保留的位数。",
  ),
  strand: "methods",
  prerequisites: ["si-units-and-prefixes"],
  encompasses: [],
  intro: t(
    `No measurement is exact. A ruler marked in millimetres gives a length such as $12.4\\ \\mathrm{cm}$: the $1$ and the $2$ are certain, and the $4$ is read as well as the marks allow. The digits a measurement is written with show how precise it is, and they are called its **significant figures**.

$12.4\\ \\mathrm{cm}$ has three significant figures; $12.40\\ \\mathrm{cm}$, measured with a finer instrument, has four. Writing the same length in metres, $0.124\\ \\mathrm{m}$, adds zeros that only place the decimal point, and does not change its precision: it still has three.

Results calculated from measurements carry their imprecision with them, so physics gives an answer to as many significant figures as its data justify, not to every digit a calculator shows.

In this lesson we count significant figures, round to a number of them, and round products and quotients of measurements.`,
    `测量都不是绝对准确的。用毫米刻度的尺子量出的长度如 $12.4\\ \\mathrm{cm}$：$1$ 和 $2$ 是准确的，$4$ 是在刻度允许的范围内估读的。测量值写出的这些数字反映了它的精确程度，叫作**有效数字**。

$12.4\\ \\mathrm{cm}$ 有三位有效数字；用更精密的仪器测得的 $12.40\\ \\mathrm{cm}$ 有四位。把同一长度写成以米为单位的 $0.124\\ \\mathrm{m}$，添上的零只定小数点的位置，不改变精确程度：仍是三位。

由测量值算出的结果带着测量的误差，所以物理题的答案保留数据所允许的有效数字位数，而不是计算器显示的每一位。

这节课学习数有效数字、按要求保留有效数字，以及测量值之积和商的有效数字。`,
  ),
  knowledgePoints: [countingFigures, rounding, inCalculations],
};

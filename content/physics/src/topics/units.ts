import type { Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { approx, choiceProblem, qty, quantityProblem, show, u } from "@ga/subject-physics";

/** Prefix is an SI prefix with its power of ten and its names. */
interface Prefix {
  readonly symbol: string;
  readonly power: number;
  readonly en: string;
  readonly zh: string;
}

const prefix = (symbol: string, power: number, en: string, zh: string): Prefix => ({ symbol, power, en, zh });

/** tex writes a prefix's symbol for LaTeX: micro as \\mu. */
const tex = (p: Prefix): string => (p.symbol === "µ" ? "\\mu" : p.symbol);
const kilo = prefix("k", 3, "kilo", "千");
const mega = prefix("M", 6, "mega", "兆");
const giga = prefix("G", 9, "giga", "吉");
const centi = prefix("c", -2, "centi", "厘");
const milli = prefix("m", -3, "milli", "毫");
const micro = prefix("µ", -6, "micro", "微");
const nano = prefix("n", -9, "nano", "纳");

/** Prefixed is a unit written with a prefix, as it is met in physics, with the names of the base unit. */
interface Prefixed {
  readonly prefix: Prefix;
  readonly base: string;
  readonly en: string;
  readonly zh: string;
}

const pairs: readonly Prefixed[] = [
  { prefix: kilo, base: "m", en: "metres", zh: "米" },
  { prefix: centi, base: "m", en: "metres", zh: "米" },
  { prefix: milli, base: "m", en: "metres", zh: "米" },
  { prefix: micro, base: "m", en: "metres", zh: "米" },
  { prefix: nano, base: "m", en: "metres", zh: "米" },
  { prefix: milli, base: "g", en: "grams", zh: "克" },
  { prefix: kilo, base: "g", en: "grams", zh: "克" },
  { prefix: milli, base: "s", en: "seconds", zh: "秒" },
  { prefix: micro, base: "s", en: "seconds", zh: "秒" },
  { prefix: kilo, base: "W", en: "watts", zh: "瓦" },
  { prefix: mega, base: "W", en: "watts", zh: "瓦" },
  { prefix: mega, base: "J", en: "joules", zh: "焦" },
  { prefix: milli, base: "A", en: "amperes", zh: "安" },
  { prefix: kilo, base: "V", en: "volts", zh: "伏" },
  { prefix: mega, base: "Hz", en: "hertz", zh: "赫" },
  { prefix: giga, base: "Hz", en: "hertz", zh: "赫" },
];

const mantissas = ["2.5", "3.6", "4.8", "12", "0.75", "150", "6.2", "45", "1.25", "8", "0.3", "27"];

const ten = Q.of(10);
const pow = (e: number) => ten.pow(e);
const power = (e: number) => `10^{${e}}`;

/** slip is the power of ten a learner who mixes the prefix up with its neighbour uses: milli for centi, kilo for mega. */
const slip = (p: Prefix): number => (p.power === -2 ? -3 : p.power > 0 ? p.power - 3 : p.power + 3);

const prefixToBase: TopicDef["knowledgePoints"][number] = {
  id: "prefix-to-base-unit",
  title: t("From a prefixed unit to the base unit", "从带词头的单位化为基本单位"),
  explanation: t(
    `A prefix is a power of ten written in front of a unit. To write a quantity in the unit without its prefix, **replace the prefix by its power of ten**:

$$3.6\\ \\mathrm{km} = 3.6 \\times 10^{3}\\ \\mathrm{m} = 3600\\ \\mathrm{m}, \\qquad 45\\ \\mathrm{ms} = 45 \\times 10^{-3}\\ \\mathrm{s} = 0.045\\ \\mathrm{s}.$$

The quantity has not changed: only the unit it is counted in has.

> **Watch out.** A smaller unit needs a larger number. A metre is smaller than a kilometre, so $3.6\\ \\mathrm{km}$ is more than $3.6$ metres, not less; a second is larger than a millisecond, so $45\\ \\mathrm{ms}$ is less than $45$ seconds. Check the direction before multiplying.`,
    `词头是写在单位前面的 $10$ 的乘方。要把一个量化为不带词头的单位，**把词头换成它所代表的 $10$ 的乘方**：

$$3.6\\ \\mathrm{km} = 3.6 \\times 10^{3}\\ \\mathrm{m} = 3600\\ \\mathrm{m}, \\qquad 45\\ \\mathrm{ms} = 45 \\times 10^{-3}\\ \\mathrm{s} = 0.045\\ \\mathrm{s}.$$

量本身没有变，变的只是计量它的单位。

> **注意。** 单位越小，数值越大。米比千米小，所以 $3.6\\ \\mathrm{km}$ 比 $3.6$ 米多，而不是少；秒比毫秒大，所以 $45\\ \\mathrm{ms}$ 比 $45$ 秒少。相乘之前先想清楚方向。`,
  ),
  generate(rng) {
    const pair = rng.cycle(pairs);
    const m = Q.parse(rng.pick(mantissas));
    const { prefix: p, base } = pair;
    const given = qty(m, `${p.symbol}${base}`);
    const answer = m.mul(pow(p.power));
    const bigger = p.power > 0;
    return quantityProblem({
      prompt: t(`Write $${given}$ in ${pair.en} ($${u(base)}$).`, `把 $${given}$ 换算成以${pair.zh}（$${u(base)}$）为单位。`),
      answer,
      unit: base,
      strict: true,
      mistakes: [
        {
          value: m.mul(pow(-p.power)),
          why: t(
            `This divides by the prefix instead of multiplying: $\\mathrm{${tex(p)}}$ stands for $${power(p.power)}$, so multiply by it.`,
            `这里除以了词头，而应该乘：$\\mathrm{${tex(p)}}$ 代表 $${power(p.power)}$，应乘以它。`,
          ),
        },
        {
          value: m.mul(pow(slip(p))),
          why: t(
            `The prefix ${p.en} ($\\mathrm{${tex(p)}}$) is $${power(p.power)}$, not $${power(slip(p))}$.`,
            `词头${p.zh}（$\\mathrm{${tex(p)}}$）是 $${power(p.power)}$，不是 $${power(slip(p))}$。`,
          ),
        },
      ],
      solution: t(
        `The prefix ${p.en}, $\\mathrm{${tex(p)}}$, stands for $${power(p.power)}$, so $1\\ ${u(p.symbol + base)} = ${power(p.power)}\\ ${u(base)}$. Replace the prefix by its power of ten:

$$${given} = ${show(m)} \\times ${power(p.power)}\\ ${u(base)} = ${qty(answer, base)}.$$

**Check.** ${bigger ? `A ${pair.en.replace(/s$/, "")} is smaller than a $${u(p.symbol + base)}$, so the same quantity takes a larger number: $${show(answer)} > ${show(m)}$. ✓` : `A ${pair.en.replace(/s$/, "")} is larger than a $${u(p.symbol + base)}$, so the same quantity takes a smaller number: $${show(answer)} < ${show(m)}$. ✓`}`,
        `词头${p.zh}（$\\mathrm{${tex(p)}}$）代表 $${power(p.power)}$，所以 $1\\ ${u(p.symbol + base)} = ${power(p.power)}\\ ${u(base)}$。把词头换成 $10$ 的乘方：

$$${given} = ${show(m)} \\times ${power(p.power)}\\ ${u(base)} = ${qty(answer, base)}.$$

**检验。** ${bigger ? `$${u(base)}$ 比 $${u(p.symbol + base)}$ 小，同一个量的数值就更大：$${show(answer)} > ${show(m)}$。✓` : `$${u(base)}$ 比 $${u(p.symbol + base)}$ 大，同一个量的数值就更小：$${show(answer)} < ${show(m)}$。✓`}`,
      ),
    });
  },
};

const baseToPrefix: TopicDef["knowledgePoints"][number] = {
  id: "base-unit-to-prefix",
  title: t("From the base unit to a prefixed unit", "从基本单位化为带词头的单位"),
  explanation: t(
    `To write a quantity in a prefixed unit, ask how many of the prefixed unit make it. Since $1\\ \\mathrm{mm} = 10^{-3}\\ \\mathrm{m}$, one metre is $10^{3}$ millimetres, so **divide by the prefix's power of ten**:

$$0.045\\ \\mathrm{m} = \\frac{0.045}{10^{-3}}\\ \\mathrm{mm} = 0.045 \\times 10^{3}\\ \\mathrm{mm} = 45\\ \\mathrm{mm}.$$

Dividing by $10^{-3}$ is multiplying by $10^{3}$: the decimal point moves three places to the right. Into kilo, dividing by $10^{3}$ moves it three places to the left: $4500\\ \\mathrm{g} = 4.5\\ \\mathrm{kg}$.

> **Watch out.** This is the reverse of removing a prefix. Writing $0.045\\ \\mathrm{m}$ as $0.045 \\times 10^{-3}\\ \\mathrm{mm}$ makes it a millionth of its size. Check: millimetres are small, so a length takes many of them.`,
    `要把一个量化为带词头的单位，就问：它等于多少个这种单位。因为 $1\\ \\mathrm{mm} = 10^{-3}\\ \\mathrm{m}$，$1$ 米等于 $10^{3}$ 毫米，所以**除以词头所代表的 $10$ 的乘方**：

$$0.045\\ \\mathrm{m} = \\frac{0.045}{10^{-3}}\\ \\mathrm{mm} = 0.045 \\times 10^{3}\\ \\mathrm{mm} = 45\\ \\mathrm{mm}.$$

除以 $10^{-3}$ 就是乘以 $10^{3}$：小数点向右移三位。化为千，除以 $10^{3}$，小数点向左移三位：$4500\\ \\mathrm{g} = 4.5\\ \\mathrm{kg}$。

> **注意。** 这与去掉词头的方向相反。把 $0.045\\ \\mathrm{m}$ 写成 $0.045 \\times 10^{-3}\\ \\mathrm{mm}$，就把它缩小到了原来的百万分之一。检验：毫米很小，一段长度要用很多个毫米来量。`,
  ),
  generate(rng) {
    const pair = rng.cycle([...pairs].reverse());
    const m = Q.parse(rng.pick(mantissas));
    const { prefix: p, base } = pair;
    const unit = `${p.symbol}${base}`;
    const amount = m.mul(pow(p.power));
    const given = qty(amount, base);
    return quantityProblem({
      prompt: t(`Write $${given}$ in $${u(unit)}$.`, `把 $${given}$ 换算成以 $${u(unit)}$ 为单位。`),
      answer: m,
      unit,
      strict: true,
      mistakes: [
        {
          value: amount.mul(pow(p.power)),
          why: t(
            `This multiplies by $${power(p.power)}$. One $${u(base)}$ is $${power(-p.power)}\\ ${u(unit)}$, so divide by $${power(p.power)}$.`,
            `这里乘了 $${power(p.power)}$。$1\\ ${u(base)}$ 等于 $${power(-p.power)}\\ ${u(unit)}$，所以应除以 $${power(p.power)}$。`,
          ),
        },
        {
          value: amount.div(pow(slip(p))),
          why: t(
            `The prefix ${p.en} ($\\mathrm{${tex(p)}}$) is $${power(p.power)}$, not $${power(slip(p))}$.`,
            `词头${p.zh}（$\\mathrm{${tex(p)}}$）是 $${power(p.power)}$，不是 $${power(slip(p))}$。`,
          ),
        },
      ],
      solution: t(
        `Since $1\\ ${u(unit)} = ${power(p.power)}\\ ${u(base)}$, one $${u(base)}$ is $${power(-p.power)}\\ ${u(unit)}$. Divide by the prefix's power of ten:

$$${given} = \\frac{${show(amount)}}{${power(p.power)}}\\ ${u(unit)} = ${qty(m, unit)}.$$

**Check.** Turn it back: $${show(m)} \\times ${power(p.power)}\\ ${u(base)} = ${given}$. ✓`,
        `因为 $1\\ ${u(unit)} = ${power(p.power)}\\ ${u(base)}$，$1\\ ${u(base)}$ 等于 $${power(-p.power)}\\ ${u(unit)}$。除以词头所代表的 $10$ 的乘方：

$$${given} = \\frac{${show(amount)}}{${power(p.power)}}\\ ${u(unit)} = ${qty(m, unit)}.$$

**检验。** 反过来换算：$${show(m)} \\times ${power(p.power)}\\ ${u(base)} = ${given}$。✓`,
      ),
    });
  },
};

/** AreaCase is a conversion of a unit raised to a power: of area, of volume or of density. */
interface AreaCase {
  readonly from: string;
  readonly to: string;
  /** factor is what one `from` is in `to`, and wrong is the factor a learner who forgets the power uses. */
  readonly factor: Q;
  /** exponent is the power of ten of `factor`. */
  readonly exponent: number;
  readonly wrong: readonly { readonly factor: Q; readonly en: string; readonly zh: string }[];
  readonly values: readonly string[];
  readonly en: string;
  readonly zh: string;
}

const areaCases: readonly AreaCase[] = [
  {
    from: "cm^2",
    to: "m^2",
    factor: pow(-4),
    exponent: -4,
    values: ["25", "150", "4.5", "360", "80"],
    en: "$1\\ \\mathrm{cm} = 10^{-2}\\ \\mathrm{m}$, so $1\\ \\mathrm{cm^{2}} = (10^{-2}\\ \\mathrm{m})^{2} = 10^{-4}\\ \\mathrm{m^{2}}$",
    zh: "$1\\ \\mathrm{cm} = 10^{-2}\\ \\mathrm{m}$，所以 $1\\ \\mathrm{cm^{2}} = (10^{-2}\\ \\mathrm{m})^{2} = 10^{-4}\\ \\mathrm{m^{2}}$",
    wrong: [
      {
        factor: pow(-2),
        en: "$10^{-2}$ converts centimetres, but an area needs it squared: $10^{-4}$",
        zh: "$10^{-2}$ 换算的是厘米，面积要把它平方：$10^{-4}$",
      },
    ],
  },
  {
    from: "m^2",
    to: "cm^2",
    factor: pow(4),
    exponent: 4,
    values: ["0.25", "1.5", "0.08", "3", "0.6"],
    en: "$1\\ \\mathrm{m} = 10^{2}\\ \\mathrm{cm}$, so $1\\ \\mathrm{m^{2}} = (10^{2}\\ \\mathrm{cm})^{2} = 10^{4}\\ \\mathrm{cm^{2}}$",
    zh: "$1\\ \\mathrm{m} = 10^{2}\\ \\mathrm{cm}$，所以 $1\\ \\mathrm{m^{2}} = (10^{2}\\ \\mathrm{cm})^{2} = 10^{4}\\ \\mathrm{cm^{2}}$",
    wrong: [
      {
        factor: pow(2),
        en: "$10^{2}$ converts metres, but an area needs it squared: $10^{4}$",
        zh: "$10^{2}$ 换算的是米，面积要把它平方：$10^{4}$",
      },
    ],
  },
  {
    from: "mm^2",
    to: "m^2",
    factor: pow(-6),
    exponent: -6,
    values: ["2.5", "1.5", "4", "6", "0.5"],
    en: "$1\\ \\mathrm{mm} = 10^{-3}\\ \\mathrm{m}$, so $1\\ \\mathrm{mm^{2}} = (10^{-3}\\ \\mathrm{m})^{2} = 10^{-6}\\ \\mathrm{m^{2}}$",
    zh: "$1\\ \\mathrm{mm} = 10^{-3}\\ \\mathrm{m}$，所以 $1\\ \\mathrm{mm^{2}} = (10^{-3}\\ \\mathrm{m})^{2} = 10^{-6}\\ \\mathrm{m^{2}}$",
    wrong: [
      {
        factor: pow(-3),
        en: "$10^{-3}$ converts millimetres, but an area needs it squared: $10^{-6}$",
        zh: "$10^{-3}$ 换算的是毫米，面积要把它平方：$10^{-6}$",
      },
    ],
  },
  {
    from: "cm^3",
    to: "m^3",
    factor: pow(-6),
    exponent: -6,
    values: ["500", "1500", "250", "2000", "75"],
    en: "$1\\ \\mathrm{cm} = 10^{-2}\\ \\mathrm{m}$, so $1\\ \\mathrm{cm^{3}} = (10^{-2}\\ \\mathrm{m})^{3} = 10^{-6}\\ \\mathrm{m^{3}}$",
    zh: "$1\\ \\mathrm{cm} = 10^{-2}\\ \\mathrm{m}$，所以 $1\\ \\mathrm{cm^{3}} = (10^{-2}\\ \\mathrm{m})^{3} = 10^{-6}\\ \\mathrm{m^{3}}$",
    wrong: [
      {
        factor: pow(-2),
        en: "$10^{-2}$ converts centimetres, but a volume needs it cubed: $10^{-6}$",
        zh: "$10^{-2}$ 换算的是厘米，体积要把它立方：$10^{-6}$",
      },
      {
        factor: pow(-4),
        en: "$10^{-4}$ is the factor of an area; a volume needs the cube: $10^{-6}$",
        zh: "$10^{-4}$ 是面积的换算系数，体积要立方：$10^{-6}$",
      },
    ],
  },
  {
    from: "g/cm^3",
    to: "kg/m^3",
    factor: pow(3),
    exponent: 3,
    values: ["0.8", "1.2", "2.7", "7.9", "13.6", "0.9", "11.3"],
    en: "$1\\ \\mathrm{g} = 10^{-3}\\ \\mathrm{kg}$ and $1\\ \\mathrm{cm^{3}} = 10^{-6}\\ \\mathrm{m^{3}}$, so $1\\ \\mathrm{g/cm^{3}} = \\dfrac{10^{-3}\\ \\mathrm{kg}}{10^{-6}\\ \\mathrm{m^{3}}} = 10^{3}\\ \\mathrm{kg/m^{3}}$",
    zh: "$1\\ \\mathrm{g} = 10^{-3}\\ \\mathrm{kg}$，$1\\ \\mathrm{cm^{3}} = 10^{-6}\\ \\mathrm{m^{3}}$，所以 $1\\ \\mathrm{g/cm^{3}} = \\dfrac{10^{-3}\\ \\mathrm{kg}}{10^{-6}\\ \\mathrm{m^{3}}} = 10^{3}\\ \\mathrm{kg/m^{3}}$",
    wrong: [
      {
        factor: pow(-3),
        en: "Converting grams to kilograms alone divides by $10^{3}$; the volume in the denominator also changes, by $10^{-6}$",
        zh: "只把克化成千克是除以 $10^{3}$；分母里的体积也要换算，系数是 $10^{-6}$",
      },
      {
        factor: pow(6),
        en: "Converting the volume alone multiplies by $10^{6}$; the grams must also become kilograms",
        zh: "只换算体积是乘以 $10^{6}$；克也要化成千克",
      },
    ],
  },
];

const squaredUnits: TopicDef["knowledgePoints"][number] = {
  id: "squared-and-cubed-units",
  title: t("Units of area, volume and density", "面积、体积和密度的单位"),
  explanation: t(
    `A unit raised to a power is converted by raising the conversion to the same power. Since $1\\ \\mathrm{cm} = 10^{-2}\\ \\mathrm{m}$,

$$1\\ \\mathrm{cm^{2}} = (10^{-2}\\ \\mathrm{m})^{2} = 10^{-4}\\ \\mathrm{m^{2}}, \\qquad 1\\ \\mathrm{cm^{3}} = (10^{-2}\\ \\mathrm{m})^{3} = 10^{-6}\\ \\mathrm{m^{3}}.$$

A square of side $1\\ \\mathrm{m}$ holds $100 \\times 100 = 10^{4}$ squares of side $1\\ \\mathrm{cm}$. A unit made of several units, such as the density unit $\\mathrm{g/cm^{3}}$, is converted one part at a time:

$$1\\ \\mathrm{g/cm^{3}} = \\frac{10^{-3}\\ \\mathrm{kg}}{10^{-6}\\ \\mathrm{m^{3}}} = 10^{3}\\ \\mathrm{kg/m^{3}}.$$

So water's $1\\ \\mathrm{g/cm^{3}}$ is $1000\\ \\mathrm{kg/m^{3}}$.

> **Watch out.** $1\\ \\mathrm{cm^{2}}$ is not $10^{-2}\\ \\mathrm{m^{2}}$. The square in $\\mathrm{cm^{2}}$ applies to the prefix too, so the factor $10^{-2}$ is squared.`,
    `单位带乘方时，换算系数也要取同样的乘方。因为 $1\\ \\mathrm{cm} = 10^{-2}\\ \\mathrm{m}$，

$$1\\ \\mathrm{cm^{2}} = (10^{-2}\\ \\mathrm{m})^{2} = 10^{-4}\\ \\mathrm{m^{2}}, \\qquad 1\\ \\mathrm{cm^{3}} = (10^{-2}\\ \\mathrm{m})^{3} = 10^{-6}\\ \\mathrm{m^{3}}.$$

边长 $1\\ \\mathrm{m}$ 的正方形里能放 $100 \\times 100 = 10^{4}$ 个边长 $1\\ \\mathrm{cm}$ 的正方形。由几个单位组成的单位，例如密度单位 $\\mathrm{g/cm^{3}}$，逐个部分换算：

$$1\\ \\mathrm{g/cm^{3}} = \\frac{10^{-3}\\ \\mathrm{kg}}{10^{-6}\\ \\mathrm{m^{3}}} = 10^{3}\\ \\mathrm{kg/m^{3}}.$$

所以水的 $1\\ \\mathrm{g/cm^{3}}$ 就是 $1000\\ \\mathrm{kg/m^{3}}$。

> **注意。** $1\\ \\mathrm{cm^{2}}$ 不等于 $10^{-2}\\ \\mathrm{m^{2}}$。$\\mathrm{cm^{2}}$ 中的平方也作用在词头上，所以系数 $10^{-2}$ 要平方。`,
  ),
  generate(rng) {
    const c = rng.cycle(areaCases);
    const v = Q.parse(rng.pick(c.values));
    const answer = v.mul(c.factor);
    const given = qty(v, c.from);
    return quantityProblem({
      prompt: t(`Write $${given}$ in $${u(c.to)}$.`, `把 $${given}$ 换算成以 $${u(c.to)}$ 为单位。`),
      answer,
      unit: c.to,
      strict: true,
      mistakes: c.wrong.map((w) => ({ value: v.mul(w.factor), why: t(`${w.en}.`, `${w.zh}。`) })),
      solution: t(
        `${c.en}. Multiply by this factor:

$$${given} = ${show(v)} \\times 10^{${c.exponent}}\\ ${u(c.to)} = ${qty(answer, c.to)}.$$

**Check.** ${c.factor.cmp(Q.one) < 0 ? `$${u(c.to)}$ is the larger unit, so the number gets smaller` : `$${u(c.to)}$ is the smaller unit, so the number gets larger`}: $${show(v)}$ becomes $${show(answer)}$. ✓`,
        `${c.zh}。乘以这个系数：

$$${given} = ${show(v)} \\times 10^{${c.exponent}}\\ ${u(c.to)} = ${qty(answer, c.to)}.$$

**检验。** ${c.factor.cmp(Q.one) < 0 ? `$${u(c.to)}$ 是较大的单位，数值变小` : `$${u(c.to)}$ 是较小的单位，数值变大`}：$${show(v)}$ 变为 $${show(answer)}$。✓`,
      ),
    });
  },
};

/** siUnitsAndPrefixes teaches the SI prefixes and converting with them. */
export const siUnitsAndPrefixes: TopicDef = {
  id: "si-units-and-prefixes",
  title: t("SI Units and Prefixes", "国际单位制与词头"),
  summary: t(
    "Convert quantities between units with SI prefixes, including units of area, volume and density.",
    "用国际单位制词头换算单位，包括面积、体积和密度的单位。",
  ),
  strand: "methods",
  prerequisites: [],
  encompasses: [],
  intro: t(
    `A physical quantity is a number **times a unit**: a length of $3\\ \\mathrm{m}$ is three times the metre. Without its unit the number says nothing, since $3$ could be metres, kilometres or seconds.

Physics uses the International System of Units, the SI. Seven quantities have **base units**: the metre ($\\mathrm{m}$) for length, the kilogram ($\\mathrm{kg}$) for mass, the second ($\\mathrm{s}$) for time, the ampere ($\\mathrm{A}$) for electric current, the kelvin ($\\mathrm{K}$) for temperature, the mole ($\\mathrm{mol}$) for amount of substance and the candela ($\\mathrm{cd}$) for luminous intensity. Every other unit is built from them: the newton is $\\mathrm{kg \\cdot m/s^{2}}$, the joule $\\mathrm{N \\cdot m}$.

Very large and very small quantities are written with **prefixes**, each a power of ten:

| Prefix | Symbol | Factor |
| :--- | :---: | :---: |
| giga | $\\mathrm{G}$ | $10^{9}$ |
| mega | $\\mathrm{M}$ | $10^{6}$ |
| kilo | $\\mathrm{k}$ | $10^{3}$ |
| centi | $\\mathrm{c}$ | $10^{-2}$ |
| milli | $\\mathrm{m}$ | $10^{-3}$ |
| micro | $\\mathrm{\\mu}$ | $10^{-6}$ |
| nano | $\\mathrm{n}$ | $10^{-9}$ |

So $1\\ \\mathrm{km} = 10^{3}\\ \\mathrm{m}$ and $1\\ \\mathrm{\\mu s} = 10^{-6}\\ \\mathrm{s}$. Letter case matters: $\\mathrm{M}$ is mega and $\\mathrm{m}$ is milli.

In this lesson we remove prefixes, add them, and convert units of area, volume and density, whose prefixes are raised to a power.`,
    `物理量是一个数**乘以一个单位**：$3\\ \\mathrm{m}$ 的长度是 $1$ 米的三倍。离开单位，这个数就没有意义，因为 $3$ 可以是米、千米，也可以是秒。

物理学使用国际单位制（SI）。七个量有**基本单位**：长度的米（$\\mathrm{m}$）、质量的千克（$\\mathrm{kg}$）、时间的秒（$\\mathrm{s}$）、电流的安培（$\\mathrm{A}$）、热力学温度的开尔文（$\\mathrm{K}$）、物质的量的摩尔（$\\mathrm{mol}$）和发光强度的坎德拉（$\\mathrm{cd}$）。其他单位都由它们组成：牛顿是 $\\mathrm{kg \\cdot m/s^{2}}$，焦耳是 $\\mathrm{N \\cdot m}$。

很大和很小的量用**词头**表示，每个词头是 $10$ 的一个乘方：

| 词头 | 符号 | 因数 |
| :--- | :---: | :---: |
| 吉 | $\\mathrm{G}$ | $10^{9}$ |
| 兆 | $\\mathrm{M}$ | $10^{6}$ |
| 千 | $\\mathrm{k}$ | $10^{3}$ |
| 厘 | $\\mathrm{c}$ | $10^{-2}$ |
| 毫 | $\\mathrm{m}$ | $10^{-3}$ |
| 微 | $\\mathrm{\\mu}$ | $10^{-6}$ |
| 纳 | $\\mathrm{n}$ | $10^{-9}$ |

所以 $1\\ \\mathrm{km} = 10^{3}\\ \\mathrm{m}$，$1\\ \\mathrm{\\mu s} = 10^{-6}\\ \\mathrm{s}$。字母大小写有区别：$\\mathrm{M}$ 是兆，$\\mathrm{m}$ 是毫。

这节课先去掉词头，再加上词头，最后换算面积、体积和密度的单位，它们的词头带着乘方。`,
  ),
  knowledgePoints: [prefixToBase, baseToPrefix, squaredUnits],
};

/** Mover is something whose speed a problem gives, named in both locales. */
interface Mover {
  readonly en: string;
  readonly zh: string;
}

const movers: readonly Mover[] = [
  { en: "A car", zh: "一辆汽车" },
  { en: "A train", zh: "一列火车" },
  { en: "A cyclist", zh: "一名骑自行车的人" },
  { en: "A bus", zh: "一辆公交车" },
  { en: "A boat", zh: "一艘船" },
  { en: "A runner", zh: "一名跑步者" },
];

const metresPerSecond = ["5", "10", "12.5", "15", "20", "25", "30", "2.5", "7.5", "17.5", "35", "40"];

const toMetresPerSecond: TopicDef["knowledgePoints"][number] = {
  id: "kilometres-per-hour-to-metres-per-second",
  title: t("From km/h to m/s", "从 km/h 化为 m/s"),
  explanation: t(
    `Convert the kilometres and the hours separately: $1\\ \\mathrm{km} = 1000\\ \\mathrm{m}$ and $1\\ \\mathrm{h} = 3600\\ \\mathrm{s}$, so

$$1\\ \\mathrm{km/h} = \\frac{1000\\ \\mathrm{m}}{3600\\ \\mathrm{s}} = \\frac{1}{3.6}\\ \\mathrm{m/s}.$$

To turn kilometres per hour into metres per second, **divide by $3.6$**: $72\\ \\mathrm{km/h} = \\dfrac{72}{3.6}\\ \\mathrm{m/s} = 20\\ \\mathrm{m/s}$.

> **Watch out.** The number in $\\mathrm{m/s}$ is the smaller one. A metre per second covers $3.6\\ \\mathrm{km}$ in an hour, so it is the larger unit; multiplying $72$ by $3.6$ gives a speed $13$ times too large.`,
    `把千米和小时分别换算：$1\\ \\mathrm{km} = 1000\\ \\mathrm{m}$，$1\\ \\mathrm{h} = 3600\\ \\mathrm{s}$，所以

$$1\\ \\mathrm{km/h} = \\frac{1000\\ \\mathrm{m}}{3600\\ \\mathrm{s}} = \\frac{1}{3.6}\\ \\mathrm{m/s}.$$

把千米每时化为米每秒，**除以 $3.6$**：$72\\ \\mathrm{km/h} = \\dfrac{72}{3.6}\\ \\mathrm{m/s} = 20\\ \\mathrm{m/s}$。

> **注意。** 以 $\\mathrm{m/s}$ 为单位的数值较小。$1$ 米每秒一小时走 $3.6\\ \\mathrm{km}$，它是较大的单位；把 $72$ 乘以 $3.6$，得到的速度就大了 $13$ 倍。`,
  ),
  generate(rng) {
    const v = Q.parse(rng.cycle(metresPerSecond));
    const kmh = v.mul(Q.parse("3.6"));
    const who = rng.pick(movers);
    const given = qty(kmh, "km/h");
    return quantityProblem({
      prompt: t(
        `${who.en} moves at $${given}$. Write its speed in $${u("m/s")}$.`,
        `${who.zh}的速度是 $${given}$。把这个速度换算成以 $${u("m/s")}$ 为单位。`,
      ),
      answer: v,
      unit: "m/s",
      strict: true,
      mistakes: [
        {
          value: kmh.mul(Q.parse("3.6")),
          why: t(
            "This multiplies by $3.6$. A metre per second is the larger unit, so the number in it is smaller: divide by $3.6$.",
            "这里乘了 $3.6$。米每秒是较大的单位，数值应更小：应除以 $3.6$。",
          ),
        },
        {
          value: kmh.div(Q.of(60)),
          why: t(
            "An hour is $3600$ seconds, not $60$, and the kilometres must become metres too: the factor is $\\dfrac{1000}{3600} = \\dfrac{1}{3.6}$.",
            "一小时是 $3600$ 秒，不是 $60$ 秒，千米也要化成米：系数是 $\\dfrac{1000}{3600} = \\dfrac{1}{3.6}$。",
          ),
        },
        {
          value: kmh.div(Q.of(3600)),
          why: t(
            "Dividing by $3600$ turns the hours into seconds, but the kilometres must also become metres, which multiplies by $1000$.",
            "除以 $3600$ 把小时化成了秒，但千米也要化成米，还要乘以 $1000$。",
          ),
        },
      ],
      solution: t(
        `Since $1\\ \\mathrm{km/h} = \\dfrac{1000\\ \\mathrm{m}}{3600\\ \\mathrm{s}} = \\dfrac{1}{3.6}\\ \\mathrm{m/s}$, divide by $3.6$:

$$${given} = \\frac{${show(kmh)}}{3.6}\\ \\mathrm{m/s} = ${qty(v, "m/s")}.$$

**Check.** At $${qty(v, "m/s")}$, an hour of $3600\\ \\mathrm{s}$ covers $${show(v)} \\times 3600 = ${show(v.mul(Q.of(3600)))}\\ \\mathrm{m}$, which is $${show(kmh)}\\ \\mathrm{km}$. ✓`,
        `因为 $1\\ \\mathrm{km/h} = \\dfrac{1000\\ \\mathrm{m}}{3600\\ \\mathrm{s}} = \\dfrac{1}{3.6}\\ \\mathrm{m/s}$，所以除以 $3.6$：

$$${given} = \\frac{${show(kmh)}}{3.6}\\ \\mathrm{m/s} = ${qty(v, "m/s")}.$$

**检验。** 以 $${qty(v, "m/s")}$ 运动，$1$ 小时即 $3600\\ \\mathrm{s}$ 内通过 $${show(v)} \\times 3600 = ${show(v.mul(Q.of(3600)))}\\ \\mathrm{m}$，也就是 $${show(kmh)}\\ \\mathrm{km}$。✓`,
      ),
    });
  },
};

const toKilometresPerHour: TopicDef["knowledgePoints"][number] = {
  id: "metres-per-second-to-kilometres-per-hour",
  title: t("From m/s to km/h", "从 m/s 化为 km/h"),
  explanation: t(
    `The conversion runs the other way: $1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}$, so to turn metres per second into kilometres per hour, **multiply by $3.6$**:

$$15\\ \\mathrm{m/s} = 15 \\times 3.6\\ \\mathrm{km/h} = 54\\ \\mathrm{km/h}.$$

Why $3.6$: in an hour, $3600$ seconds, a speed of $1\\ \\mathrm{m/s}$ covers $3600\\ \\mathrm{m} = 3.6\\ \\mathrm{km}$.

> **Watch out.** Multiplying by $3600$ alone turns the seconds into hours but leaves the distance in metres: $15\\ \\mathrm{m/s}$ is $54\\,000$ metres an hour, which is $54$ kilometres an hour, not $54\\,000$.`,
    `换算方向相反：$1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}$，所以把米每秒化为千米每时，**乘以 $3.6$**：

$$15\\ \\mathrm{m/s} = 15 \\times 3.6\\ \\mathrm{km/h} = 54\\ \\mathrm{km/h}.$$

为什么是 $3.6$：一小时有 $3600$ 秒，$1\\ \\mathrm{m/s}$ 的速度一小时通过 $3600\\ \\mathrm{m} = 3.6\\ \\mathrm{km}$。

> **注意。** 只乘以 $3600$，是把秒化成了小时，距离却还是米：$15\\ \\mathrm{m/s}$ 是每小时 $54\\,000$ 米，也就是每小时 $54$ 千米，而不是 $54\\,000$ 千米。`,
  ),
  generate(rng) {
    const v = Q.parse(rng.cycle([...metresPerSecond].reverse()));
    const kmh = v.mul(Q.parse("3.6"));
    const who = rng.pick(movers);
    const given = qty(v, "m/s");
    return quantityProblem({
      prompt: t(
        `${who.en} moves at $${given}$. Write its speed in $${u("km/h")}$.`,
        `${who.zh}的速度是 $${given}$。把这个速度换算成以 $${u("km/h")}$ 为单位。`,
      ),
      answer: kmh,
      unit: "km/h",
      strict: true,
      mistakes: [
        {
          value: v.div(Q.parse("3.6")),
          why: t(
            "This divides by $3.6$. A kilometre per hour is the smaller unit, so the number in it is larger: multiply by $3.6$.",
            "这里除以了 $3.6$。千米每时是较小的单位，数值应更大：应乘以 $3.6$。",
          ),
        },
        {
          value: v.mul(Q.of(3600)),
          why: t(
            "Multiplying by $3600$ gives metres per hour; the metres must also become kilometres, dividing by $1000$.",
            "乘以 $3600$ 得到的是米每时；米还要化成千米，再除以 $1000$。",
          ),
        },
      ],
      solution: t(
        `In an hour, $3600\\ \\mathrm{s}$, a speed of $1\\ \\mathrm{m/s}$ covers $3600\\ \\mathrm{m} = 3.6\\ \\mathrm{km}$, so $1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}$. Multiply by $3.6$:

$$${given} = ${show(v)} \\times 3.6\\ \\mathrm{km/h} = ${qty(kmh, "km/h")}.$$

**Check.** Dividing back, $\\dfrac{${show(kmh)}}{3.6} = ${show(v)}$. ✓`,
        `一小时即 $3600\\ \\mathrm{s}$ 内，$1\\ \\mathrm{m/s}$ 的速度通过 $3600\\ \\mathrm{m} = 3.6\\ \\mathrm{km}$，所以 $1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}$。乘以 $3.6$：

$$${given} = ${show(v)} \\times 3.6\\ \\mathrm{km/h} = ${qty(kmh, "km/h")}.$$

**检验。** 反过来除：$\\dfrac{${show(kmh)}}{3.6} = ${show(v)}$。✓`,
      ),
    });
  },
};

/** Race is a pair of things whose speeds are compared. */
interface Race {
  readonly a: Mover;
  readonly b: Mover;
}

const races: readonly Race[] = [
  { a: { en: "a cheetah", zh: "猎豹" }, b: { en: "a car", zh: "汽车" } },
  { a: { en: "a cyclist", zh: "骑车人" }, b: { en: "a scooter", zh: "电动车" } },
  { a: { en: "a train", zh: "火车" }, b: { en: "a car", zh: "汽车" } },
  { a: { en: "a boat", zh: "船" }, b: { en: "a bus", zh: "公交车" } },
  { a: { en: "a horse", zh: "马" }, b: { en: "a tractor", zh: "拖拉机" } },
];

const compareSpeeds: TopicDef["knowledgePoints"][number] = {
  id: "comparing-speeds-in-different-units",
  title: t("Comparing speeds in different units", "比较不同单位的速度"),
  explanation: t(
    `Two speeds can be compared only in the same unit. Which is faster, $20\\ \\mathrm{m/s}$ or $65\\ \\mathrm{km/h}$? Convert one of them:

$$20\\ \\mathrm{m/s} = 20 \\times 3.6\\ \\mathrm{km/h} = 72\\ \\mathrm{km/h} > 65\\ \\mathrm{km/h}.$$

So $20\\ \\mathrm{m/s}$ is faster, although $20$ is less than $65$.

> **Watch out.** Comparing the numbers $20$ and $65$ compares nothing: they count different units. Convert first, then compare.`,
    `两个速度只有化为同一单位才能比较。$20\\ \\mathrm{m/s}$ 和 $65\\ \\mathrm{km/h}$ 哪个快？换算其中一个：

$$20\\ \\mathrm{m/s} = 20 \\times 3.6\\ \\mathrm{km/h} = 72\\ \\mathrm{km/h} > 65\\ \\mathrm{km/h}.$$

所以 $20\\ \\mathrm{m/s}$ 更快，尽管 $20$ 比 $65$ 小。

> **注意。** 直接比较 $20$ 和 $65$ 这两个数没有意义：它们计量的单位不同。先换算，再比较。`,
  ),
  generate(rng) {
    const race = rng.pick(races);
    const v = Q.of(rng.cycle([10, 15, 20, 25, 30]));
    const kmh = v.mul(Q.parse("3.6"));
    const delta = rng.cycle([-1, 0, 1, -1, 1, 0, 1, -1]) * rng.pick([4, 6, 9]);
    const other = kmh.add(Q.of(delta));
    const first = qty(v, "m/s");
    const second = qty(other, "km/h");
    const aFaster: Text = t(`The ${race.a.en.replace(/^an? /, "")} is faster.`, `${race.a.zh}更快。`);
    const bFaster: Text = t(`The ${race.b.en.replace(/^an? /, "")} is faster.`, `${race.b.zh}更快。`);
    const same = t("They are equally fast.", "两者一样快。");
    const correct = delta < 0 ? aFaster : delta > 0 ? bFaster : same;
    const sign = delta < 0 ? ">" : delta > 0 ? "<" : "=";
    const naive = v.cmp(other) > 0 ? aFaster : bFaster;
    const options = [aFaster, bFaster, same];
    return choiceProblem(rng, {
      prompt: t(
        `${race.a.en[0]?.toUpperCase()}${race.a.en.slice(1)} moves at $${first}$ and ${race.b.en} at $${second}$. Which is faster?`,
        `${race.a.zh}的速度是 $${first}$，${race.b.zh}的速度是 $${second}$。哪个更快？`,
      ),
      correct,
      wrong: options
        .filter((o) => o !== correct)
        .map((o) => ({
          text: o,
          ...(o === naive && {
            why: t(
              `This compares $${show(v)}$ with $${show(other)}$, numbers in different units. Convert $${first}$ to $${u("km/h")}$ first.`,
              `这是在比较不同单位下的 $${show(v)}$ 和 $${show(other)}$。先把 $${first}$ 换算成 $${u("km/h")}$。`,
            ),
          }),
        })),
      order: options,
      solution: t(
        `Write both speeds in $${u("km/h")}$. Since $1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}$,

$$${first} = ${show(v)} \\times 3.6\\ \\mathrm{km/h} = ${qty(kmh, "km/h")}.$$

Now compare in the same unit: $${qty(kmh, "km/h")} ${sign} ${second}$. ${correct.en}

**Check.** In $${u("m/s")}$ instead, $${second} = \\dfrac{${show(other)}}{3.6}\\ \\mathrm{m/s} ${approx(other.div(Q.parse("3.6")), 3)} ${qty(other.div(Q.parse("3.6")), "m/s", 3)}$, and $${first} ${sign} ${qty(other.div(Q.parse("3.6")), "m/s", 3)}$ too. ✓`,
        `把两个速度都写成以 $${u("km/h")}$ 为单位。因为 $1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}$，

$$${first} = ${show(v)} \\times 3.6\\ \\mathrm{km/h} = ${qty(kmh, "km/h")}.$$

在同一单位下比较：$${qty(kmh, "km/h")} ${sign} ${second}$。${correct["zh-CN"]}

**检验。** 改用 $${u("m/s")}$：$${second} = \\dfrac{${show(other)}}{3.6}\\ \\mathrm{m/s} ${approx(other.div(Q.parse("3.6")), 3)} ${qty(other.div(Q.parse("3.6")), "m/s", 3)}$，同样有 $${first} ${sign} ${qty(other.div(Q.parse("3.6")), "m/s", 3)}$。✓`,
      ),
    });
  },
};

/** convertingSpeedUnits teaches converting between metres per second and kilometres per hour. */
export const convertingSpeedUnits: TopicDef = {
  id: "converting-speed-units",
  title: t("Converting Units of Speed", "速度单位的换算"),
  summary: t(
    "Convert speeds between m/s and km/h, and compare speeds given in different units.",
    "在 m/s 和 km/h 之间换算速度，并比较以不同单位给出的速度。",
  ),
  strand: "methods",
  prerequisites: ["si-units-and-prefixes"],
  encompasses: [{ topic: "si-units-and-prefixes", weight: 0.3 }],
  intro: t(
    `A speed says how far something goes in a unit of time. Physics measures it in **metres per second**, $\\mathrm{m/s}$, the SI unit; road signs and timetables use **kilometres per hour**, $\\mathrm{km/h}$. A car on a city street at $54\\ \\mathrm{km/h}$ covers $54$ kilometres in an hour, and $15$ metres in each second: the same speed in two units.

A unit made of two units is converted one part at a time. The kilometre is $1000$ metres and the hour $3600$ seconds, so

$$1\\ \\mathrm{km/h} = \\frac{1000\\ \\mathrm{m}}{3600\\ \\mathrm{s}} = \\frac{1}{3.6}\\ \\mathrm{m/s}, \\qquad 1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}.$$

In this lesson we convert in both directions, and compare speeds given in different units.`,
    `速度表示物体在单位时间内运动的距离。物理学用**米每秒**（$\\mathrm{m/s}$）计量速度，这是国际单位；交通标志和时刻表用**千米每时**（$\\mathrm{km/h}$）。在城市街道上以 $54\\ \\mathrm{km/h}$ 行驶的汽车，一小时行驶 $54$ 千米，每秒行驶 $15$ 米：同一个速度，两种单位。

由两个单位组成的单位，逐个部分换算。$1$ 千米是 $1000$ 米，$1$ 小时是 $3600$ 秒，所以

$$1\\ \\mathrm{km/h} = \\frac{1000\\ \\mathrm{m}}{3600\\ \\mathrm{s}} = \\frac{1}{3.6}\\ \\mathrm{m/s}, \\qquad 1\\ \\mathrm{m/s} = 3.6\\ \\mathrm{km/h}.$$

这节课在两个方向上换算，并比较以不同单位给出的速度。`,
  ),
  knowledgePoints: [toMetresPerSecond, toKilometresPerHour, compareSpeeds],
};

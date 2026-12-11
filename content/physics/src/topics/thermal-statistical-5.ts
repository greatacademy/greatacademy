import type { KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
/** sh writes a number as LaTeX to `digits` significant figures. */
const sh = (x: number, digits = 3): string => show(num(x), digits);
/** qv writes a number with its unit as LaTeX to `digits` significant figures. */
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);

/** R_GAS is the gas constant in J/(mol·K). */
const R_GAS = 8.314;
/** K_B is Boltzmann's constant in J/K, and K_EV the same in eV/K. */
const K_B = 1.381e-23;
const K_EV = 8.617e-5;
/** rTex and kEvTex state the gas constant and Boltzmann's constant as inline math. */
const rTex = "$R = 8.314\\ \\mathrm{J/(mol \\cdot K)}$";
const kEvTex = "$k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$";

/** Miss is a likely wrong value with what went wrong. */
interface Miss {
  readonly x: number;
  readonly why: Text;
}
/** miss makes a likely wrong value with its reason in both locales. */
const miss = (x: number, en: string, zh: string): Miss => ({ x, why: t(en, zh) });

/** Worked is one worked quantity problem: its prompt, answer, likely mistakes, the reasoning and the check. */
interface Worked {
  readonly prompt: Text;
  readonly answer: number;
  readonly unit: string;
  readonly mistakes?: readonly Miss[];
  readonly reason: Text;
  readonly check: Text;
}

/** apart tells whether two values differ by more than a thousandth, so that a mistake never equals the answer. */
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b), 1e-30);

/** quantityKP makes a knowledge point that works the case the seed selects into a quantity problem. */
const quantityKP = <C>(id: string, title: Text, explanation: Text, cases: readonly C[], build: (c: C) => Worked): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate(rng): Problem {
    const w = build(rng.cycle(cases));
    const kept: Miss[] = [];
    for (const m of w.mistakes ?? []) {
      if (Number.isFinite(m.x) && apart(m.x, w.answer) && kept.every((k) => apart(k.x, m.x))) kept.push(m);
    }
    return quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(kept.length > 0 && { mistakes: kept.map((m) => ({ value: num(m.x), why: m.why })) }),
      solution: withCheck(w.reason, w.check),
    });
  },
});

/** both joins an explanation's shared opening with the parts that differ, in both locales. */
const both = (intro: Text, en: string, zh: string): Text => t(`${intro.en}\n\n${en}`, `${intro["zh-CN"]}\n\n${zh}`);

/** bisect finds a root of f between lo and hi, where f changes sign, to well beyond eight figures. */
const bisect = (f: (x: number) => number, lo: number, hi: number): number => {
  let a = lo;
  let b = hi;
  const fa = f(a);
  for (let i = 0; i < 200; i++) {
    const m = (a + b) / 2;
    if (f(m) * fa > 0) a = m;
    else b = m;
  }
  return (a + b) / 2;
};

// The Stirling cycle

const stirlingIntro = t(
  `A **Stirling engine** takes a fixed amount of gas round four steps between a hot reservoir at $T_h$ and a cold one at $T_c$:

1. isothermal expansion at $T_h$ from $V_1$ to $V_2$, taking in heat $nRT_h\\ln r$, where $r = \\frac{V_2}{V_1}$;
2. cooling at constant volume $V_2$ from $T_h$ to $T_c$;
3. isothermal compression at $T_c$, giving out heat $nRT_c\\ln r$;
4. warming at constant volume $V_1$ back to $T_h$.

The heat given out in step 2 is exactly the heat needed in step 4. A **regenerator**, a mesh the gas passes through, stores it on the way out and hands it back on the way in, so that only the isothermal steps exchange heat with the reservoirs.`,
  `**斯特林发动机**让一定量的气体在温度为 $T_h$ 的高温热源和 $T_c$ 的低温热源之间经历四个过程：

1. 在 $T_h$ 下从 $V_1$ 等温膨胀到 $V_2$，吸热 $nRT_h\\ln r$，其中 $r = \\frac{V_2}{V_1}$；
2. 在体积 $V_2$ 下等容冷却，从 $T_h$ 降到 $T_c$；
3. 在 $T_c$ 下等温压缩，放热 $nRT_c\\ln r$；
4. 在体积 $V_1$ 下等容加热，回到 $T_h$。

过程 2 放出的热恰好等于过程 4 所需的热。**回热器**是气体流经的一团金属网，在气体出去时把这些热存起来，回来时再交还，于是只有两个等温过程与热源交换热量。`,
);

/** stirlingCases are moles of helium, the hot and cold temperatures in K and the ratio of volumes. */
const stirlingCases: readonly (readonly [number, number, number, number])[] = [
  [0.05, 600, 300, 2],
  [0.1, 800, 350, 3],
  [0.02, 500, 290, 1.5],
  [0.2, 900, 320, 2.5],
  [0.08, 700, 300, 4],
  [0.03, 650, 280, 2],
  [0.15, 1000, 400, 3],
  [0.04, 550, 300, 1.8],
  [0.25, 750, 310, 2.2],
  [0.06, 850, 330, 3.5],
  [0.12, 600, 270, 1.6],
  [0.01, 950, 300, 5],
];

/** stirling works out a Stirling cycle of helium: the net work, the heat taken from the hot side with and without a regenerator, and the heat the regenerator stores. */
const stirling = (n: number, th: number, tc: number, r: number) => {
  const work = n * R_GAS * (th - tc) * Math.log(r);
  const qIso = n * R_GAS * th * Math.log(r);
  const regen = 1.5 * n * R_GAS * (th - tc);
  return { work, qIso, regen };
};

const stirlingWorkKP = quantityKP(
  "work-of-a-stirling-cycle",
  t("The work of a Stirling cycle", "斯特林循环的功"),
  both(
    stirlingIntro,
    `The two constant-volume steps do no work, so the net work is the difference between the isothermal steps:

$$W = nR(T_h - T_c)\\ln r.$$

> **Watch out.** The logarithm is **natural**, and it is of the volume ratio $r$, the same on both isotherms.`,
    `两个等容过程不做功，所以净功是两个等温过程之差：

$$W = nR(T_h - T_c)\\ln r。$$

> **注意。** 对数是**自然**对数，取的是体积比 $r$，两条等温线上相同。`,
  ),
  stirlingCases,
  ([n, th, tc, r]) => {
    const { work, qIso } = stirling(n, th, tc, r);
    return {
      prompt: t(
        `A Stirling engine holds $${n}\\ \\mathrm{mol}$ of helium and works between $${th}\\ \\mathrm{K}$ and $${tc}\\ \\mathrm{K}$, its volume changing by a factor of $${r}$. How much work does it do in one ideal cycle? (${rTex}.)`,
        `一台斯特林发动机内有 $${n}\\ \\mathrm{mol}$ 氦气，工作于 $${th}\\ \\mathrm{K}$ 与 $${tc}\\ \\mathrm{K}$ 之间，体积变化的倍数为 $${r}$。一个理想循环做功多少？（${rTex}。）`,
      ),
      answer: work,
      unit: "J",
      mistakes: [
        miss(
          qIso,
          "That is the heat taken in at T_h; the cold isotherm gives back nRT_c ln r.",
          "这是在 T_h 吸收的热；低温等温过程还要放出 nRT_c ln r。",
        ),
        miss(n * R_GAS * (th - tc) * Math.log10(r), "Use the natural logarithm.", "要用自然对数。"),
        miss(
          n * R_GAS * (th - tc) * (r - 1),
          "Isothermal work is nRT ln(V₂/V₁), not nRT(r − 1).",
          "等温功是 nRT ln(V₂/V₁)，不是 nRT(r − 1)。",
        ),
      ],
      reason: t(
        `$$W = nR(T_h - T_c)\\ln r = ${n} \\times 8.314 \\times ${th - tc} \\times \\ln ${r} = ${qv(work, "J")}.$$`,
        `$$W = nR(T_h - T_c)\\ln r = ${n} \\times 8.314 \\times ${th - tc} \\times \\ln ${r} = ${qv(work, "J")}。$$`,
      ),
      check: t(
        `The hot isotherm takes in $${sh(qIso)}\\ \\mathrm{J}$ and the cold one gives out $${sh(qIso - work)}\\ \\mathrm{J}$; their difference is the work. ✓`,
        `高温等温过程吸热 $${sh(qIso)}\\ \\mathrm{J}$，低温等温过程放热 $${sh(qIso - work)}\\ \\mathrm{J}$；二者之差就是功。✓`,
      ),
    };
  },
);

const stirlingEfficiencyKP = quantityKP(
  "efficiency-of-a-stirling-engine-without-a-regenerator",
  t("The efficiency of a Stirling engine without a regenerator", "无回热器的斯特林发动机的效率"),
  both(
    stirlingIntro,
    `With a perfect regenerator the hot reservoir supplies only $nRT_h\\ln r$, and the efficiency is Carnot's, $1 - \\frac{T_c}{T_h}$. Without one, the hot reservoir must also warm the gas in step 4, $nC_V(T_h - T_c)$ with $C_V = \\frac{3}{2}R$ for helium:

$$\\eta = \\frac{nR(T_h - T_c)\\ln r}{nRT_h\\ln r + \\frac{3}{2}nR(T_h - T_c)}.$$

> **Watch out.** The warming is at constant **volume**, so it takes $C_V$, not $C_P$.`,
    `有理想回热器时，高温热源只提供 $nRT_h\\ln r$，效率等于卡诺效率 $1 - \\frac{T_c}{T_h}$。没有回热器时，高温热源还要在过程 4 中加热气体，需 $nC_V(T_h - T_c)$，氦气 $C_V = \\frac{3}{2}R$：

$$\\eta = \\frac{nR(T_h - T_c)\\ln r}{nRT_h\\ln r + \\frac{3}{2}nR(T_h - T_c)}。$$

> **注意。** 加热是在**等容**下进行的，所以用 $C_V$，不是 $C_P$。`,
  ),
  stirlingCases,
  ([n, th, tc, r]) => {
    const { work, qIso, regen } = stirling(n, th, tc, r);
    const value = (work / (qIso + regen)) * 100;
    return {
      prompt: t(
        `A Stirling engine with no regenerator holds $${n}\\ \\mathrm{mol}$ of helium and works between $${th}\\ \\mathrm{K}$ and $${tc}\\ \\mathrm{K}$, its volume changing by a factor of $${r}$. What is its efficiency?`,
        `一台没有回热器的斯特林发动机内有 $${n}\\ \\mathrm{mol}$ 氦气，工作于 $${th}\\ \\mathrm{K}$ 与 $${tc}\\ \\mathrm{K}$ 之间，体积变化的倍数为 $${r}$。它的效率是多少？`,
      ),
      answer: value,
      unit: "%",
      mistakes: [
        miss(
          (1 - tc / th) * 100,
          "That needs a perfect regenerator; without one the hot side also warms the gas at constant volume.",
          "那需要理想回热器；没有回热器时，高温热源还要等容加热气体。",
        ),
        miss(
          (work / (qIso + (5 / 3) * regen)) * 100,
          "The warming is at constant volume: C_V = 3R/2, not C_P.",
          "加热是等容的：C_V = 3R/2，不是 C_P。",
        ),
        miss(
          (work / (qIso + 2 * regen)) * 100,
          "Only step 4 takes heat from the hot side; step 2 gives heat out.",
          "只有过程 4 从高温热源吸热；过程 2 是放热。",
        ),
      ],
      reason: t(
        `$W = ${sh(work)}\\ \\mathrm{J}$; the hot side supplies $nRT_h\\ln r = ${sh(qIso)}\\ \\mathrm{J}$ and $\\frac{3}{2}nR(T_h - T_c) = ${sh(regen)}\\ \\mathrm{J}$, so

$$\\eta = \\frac{${sh(work)}}{${sh(qIso)} + ${sh(regen)}} = ${qv(value, "%")}.$$`,
        `$W = ${sh(work)}\\ \\mathrm{J}$；高温热源提供 $nRT_h\\ln r = ${sh(qIso)}\\ \\mathrm{J}$ 和 $\\frac{3}{2}nR(T_h - T_c) = ${sh(regen)}\\ \\mathrm{J}$，所以

$$\\eta = \\frac{${sh(work)}}{${sh(qIso)} + ${sh(regen)}} = ${qv(value, "%")}。$$`,
      ),
      check: t(
        `It is below the Carnot efficiency $1 - \\frac{${tc}}{${th}} = ${sh((1 - tc / th) * 100)}\\%$, which a perfect regenerator would reach. ✓`,
        `它低于卡诺效率 $1 - \\frac{${tc}}{${th}} = ${sh((1 - tc / th) * 100)}\\%$；有理想回热器才能达到后者。✓`,
      ),
    };
  },
);

const regeneratorKP = quantityKP(
  "heat-stored-in-a-regenerator",
  t("The heat stored in a regenerator", "回热器储存的热量"),
  both(
    stirlingIntro,
    `In step 2 the gas, at constant volume, gives up

$$Q_{\\mathrm{reg}} = nC_V(T_h - T_c) = \\frac{3}{2}nR(T_h - T_c)$$

for helium, which the regenerator stores and returns in step 4. It does not depend on the volume ratio.

> **Watch out.** Use $C_V$: the volume is fixed while the gas passes through.`,
    `在过程 2 中，气体在等容下放出

$$Q_{\\mathrm{reg}} = nC_V(T_h - T_c) = \\frac{3}{2}nR(T_h - T_c)$$

（氦气），回热器把它储存起来，在过程 4 中交还。它与体积比无关。

> **注意。** 要用 $C_V$：气体流经时体积不变。`,
  ),
  stirlingCases,
  ([n, th, tc, r]) => {
    const { work, regen } = stirling(n, th, tc, r);
    return {
      prompt: t(
        `A Stirling engine holds $${n}\\ \\mathrm{mol}$ of helium and works between $${th}\\ \\mathrm{K}$ and $${tc}\\ \\mathrm{K}$, its volume changing by a factor of $${r}$. How much heat must its regenerator store on each pass of the gas from the hot side to the cold? (${rTex}.)`,
        `一台斯特林发动机内有 $${n}\\ \\mathrm{mol}$ 氦气，工作于 $${th}\\ \\mathrm{K}$ 与 $${tc}\\ \\mathrm{K}$ 之间，体积变化的倍数为 $${r}$。气体每次从热端流向冷端时，回热器必须储存多少热量？（${rTex}。）`,
      ),
      answer: regen,
      unit: "J",
      mistakes: [
        miss((5 / 3) * regen, "The volume is fixed: use C_V = 3R/2, not C_P = 5R/2.", "体积不变：要用 C_V = 3R/2，不是 C_P = 5R/2。"),
        miss(
          work,
          "That is the work of the cycle; the regenerator handles the constant-volume heat.",
          "这是循环的功；回热器处理的是等容过程的热。",
        ),
        miss(n * R_GAS * (th - tc), "Helium's C_V is 3R/2, not R.", "氦气的 C_V 是 3R/2，不是 R。"),
      ],
      reason: t(
        `$$Q_{\\mathrm{reg}} = \\frac{3}{2}nR(T_h - T_c) = 1.5 \\times ${n} \\times 8.314 \\times ${th - tc} = ${qv(regen, "J")}.$$`,
        `$$Q_{\\mathrm{reg}} = \\frac{3}{2}nR(T_h - T_c) = 1.5 \\times ${n} \\times 8.314 \\times ${th - tc} = ${qv(regen, "J")}。$$`,
      ),
      check: t(
        `It is $${sh(regen / work)}$ times the work of a cycle: without the regenerator this much more heat would have to come from the hot side every cycle. ✓`,
        `它是一个循环做功的 $${sh(regen / work)}$ 倍：没有回热器，每个循环高温热源就要多提供这么多热。✓`,
      ),
    };
  },
);

/** stirlingCycle teaches the Stirling cycle: its work, its efficiency without a regenerator and the heat its regenerator stores. */
export const stirlingCycle: TopicDef = {
  id: "stirling-cycle",
  title: t("The Stirling Cycle", "斯特林循环"),
  summary: t(
    "Take a gas round two isotherms and two constant-volume steps: find the work nR(T_h − T_c) ln r, the efficiency without a regenerator, and the heat a regenerator stores to reach Carnot's efficiency.",
    "让气体经历两个等温过程和两个等容过程：求功 nR(T_h − T_c) ln r、无回热器时的效率，以及回热器为达到卡诺效率而储存的热量。",
  ),
  strand: "thermal",
  prerequisites: ["carnot-cycles-and-refrigerators"],
  encompasses: [],
  intro: t(
    `Robert Stirling patented his hot-air engine in 1816, as a safer rival to the bursting steam boilers of his day. It burns fuel outside the cylinder, runs quietly on any heat source, and in principle reaches Carnot's efficiency.

The trick is the regenerator, which recycles the heat of the constant-volume steps. Stirling machines now cool infrared sensors, power space probes from radioactive heat, and turn concentrated sunlight into electricity.

In this lesson you find the work of a Stirling cycle, its efficiency without a regenerator, and the heat the regenerator stores.`,
    `罗伯特·斯特林在 1816 年为他的热气发动机申请了专利，想用它取代当时常会爆炸的蒸汽锅炉。它在气缸外燃烧燃料，可以安静地利用任何热源，原则上能达到卡诺效率。

诀窍在于回热器，它把等容过程的热回收再用。如今斯特林机用于冷却红外探测器、用放射性热源为太空探测器供电，以及把汇聚的阳光变成电能。

这节课求斯特林循环的功、无回热器时的效率，以及回热器储存的热量。`,
  ),
  knowledgePoints: [stirlingWorkKP, stirlingEfficiencyKP, regeneratorKP],
};

// The Brayton cycle

const braytonIntro = t(
  `A **gas turbine** runs the **Brayton cycle**: air is compressed adiabatically, heated at constant pressure in a combustion chamber, expanded adiabatically through a turbine, and cooled at constant pressure (in a jet, by leaving into the atmosphere). With pressure ratio $r_p = \\frac{P_2}{P_1}$, each adiabatic step changes the temperature by the factor

$$x = r_p^{(\\gamma - 1)/\\gamma},$$

with $\\gamma = 1.4$ for air. The turbine drives the compressor and what is left over is the useful work.`,
  `**燃气轮机**按**布雷顿循环**工作：空气被绝热压缩，在燃烧室中等压加热，在涡轮中绝热膨胀，再等压冷却（喷气发动机中是排入大气）。设压比 $r_p = \\frac{P_2}{P_1}$，每个绝热过程使温度改变的倍数为

$$x = r_p^{(\\gamma - 1)/\\gamma}，$$

空气 $\\gamma = 1.4$。涡轮带动压气机，余下的才是有用功。`,
);

/** braytonCases are a pressure ratio, the intake temperature and the turbine inlet temperature in K. */
const braytonCases: readonly (readonly [number, number, number])[] = [
  [10, 300, 1400],
  [15, 290, 1500],
  [8, 300, 1200],
  [20, 288, 1600],
  [12, 295, 1300],
  [25, 288, 1700],
  [6, 300, 1100],
  [30, 280, 1800],
  [18, 300, 1450],
  [5, 310, 1000],
  [40, 288, 1900],
  [14, 300, 1350],
];

/** braytonFactor is the temperature factor of an adiabatic step of air at the pressure ratio rp. */
const braytonFactor = (rp: number): number => rp ** (0.4 / 1.4);

const braytonEfficiencyKP = quantityKP(
  "efficiency-of-a-brayton-cycle",
  t("The efficiency of a Brayton cycle", "布雷顿循环的效率"),
  both(
    braytonIntro,
    `Heat enters as $c_P(T_3 - T_2)$ and leaves as $c_P(T_4 - T_1)$, and both adiabats scale the temperature by the same $x$, so $T_4 - T_1 = \\frac{T_3 - T_2}{x}$:

$$\\eta = 1 - \\frac{1}{x} = 1 - r_p^{-(\\gamma - 1)/\\gamma}.$$

It depends only on the pressure ratio, which is why engines push $r_p$ ever higher.

> **Watch out.** The exponent is $\\frac{\\gamma - 1}{\\gamma}$ for a pressure ratio, not $\\gamma - 1$, which belongs to a volume ratio.`,
    `热量以 $c_P(T_3 - T_2)$ 进入，以 $c_P(T_4 - T_1)$ 离开，两条绝热线使温度改变同样的倍数 $x$，所以 $T_4 - T_1 = \\frac{T_3 - T_2}{x}$：

$$\\eta = 1 - \\frac{1}{x} = 1 - r_p^{-(\\gamma - 1)/\\gamma}。$$

它只取决于压比，所以发动机不断提高 $r_p$。

> **注意。** 对压比，指数是 $\\frac{\\gamma - 1}{\\gamma}$，不是 $\\gamma - 1$；后者用于体积比。`,
  ),
  braytonCases,
  ([rp, t1, t3]) => {
    const x = braytonFactor(rp);
    const value = (1 - 1 / x) * 100;
    return {
      prompt: t(
        `A gas turbine compresses air ($\\gamma = 1.4$) by a pressure ratio of $${rp}$, taking it in at $${t1}\\ \\mathrm{K}$ and heating it to $${t3}\\ \\mathrm{K}$ before the turbine. What is the efficiency of its ideal Brayton cycle?`,
        `一台燃气轮机把空气（$\\gamma = 1.4$）压缩到压比 $${rp}$，进气温度 $${t1}\\ \\mathrm{K}$，进入涡轮前加热到 $${t3}\\ \\mathrm{K}$。它的理想布雷顿循环效率是多少？`,
      ),
      answer: value,
      unit: "%",
      mistakes: [
        miss(
          (1 - t1 / t3) * 100,
          "That is Carnot's limit between the extreme temperatures; heat enters over a range of temperatures.",
          "这是最高、最低温度之间的卡诺极限；热量是在一段温度范围内进入的。",
        ),
        miss((1 - rp ** -0.4) * 100, "For a pressure ratio the exponent is (γ − 1)/γ.", "对压比，指数是 (γ − 1)/γ。"),
        miss((1 - 1 / rp) * 100, "The temperature ratio is r_p^((γ−1)/γ), not r_p.", "温度比是 r_p^((γ−1)/γ)，不是 r_p。"),
      ],
      reason: t(
        `$x = ${rp}^{0.4/1.4} = ${sh(x, 4)}$, so

$$\\eta = 1 - \\frac{1}{${sh(x, 4)}} = ${qv(value, "%")}.$$`,
        `$x = ${rp}^{0.4/1.4} = ${sh(x, 4)}$，所以

$$\\eta = 1 - \\frac{1}{${sh(x, 4)}} = ${qv(value, "%")}。$$`,
      ),
      check: t(
        `It is below Carnot's $1 - \\frac{${t1}}{${t3}} = ${sh((1 - t1 / t3) * 100)}\\%$, as it must be. ✓`,
        `它低于卡诺效率 $1 - \\frac{${t1}}{${t3}} = ${sh((1 - t1 / t3) * 100)}\\%$，理应如此。✓`,
      ),
    };
  },
);

const compressorKP = quantityKP(
  "temperature-after-the-compressor",
  t("The temperature after the compressor", "压气机出口温度"),
  both(
    braytonIntro,
    `For an adiabatic compression, $TP^{(1 - \\gamma)/\\gamma}$ stays the same, so the air leaves the compressor at

$$T_2 = T_1\\,r_p^{(\\gamma - 1)/\\gamma}.$$

Fuel then heats it from $T_2$, not from $T_1$.

> **Watch out.** Use kelvins, and the exponent $\\frac{\\gamma - 1}{\\gamma} = 0.286$.`,
    `对绝热压缩，$TP^{(1 - \\gamma)/\\gamma}$ 保持不变，所以空气离开压气机时

$$T_2 = T_1\\,r_p^{(\\gamma - 1)/\\gamma}。$$

燃料再从 $T_2$ 而不是 $T_1$ 开始加热它。

> **注意。** 用开尔文，指数 $\\frac{\\gamma - 1}{\\gamma} = 0.286$。`,
  ),
  braytonCases,
  ([rp, t1]) => {
    const x = braytonFactor(rp);
    const value = t1 * x;
    return {
      prompt: t(
        `A gas turbine takes in air ($\\gamma = 1.4$) at $${t1}\\ \\mathrm{K}$ and compresses it adiabatically by a pressure ratio of $${rp}$. At what temperature does the air leave the compressor?`,
        `一台燃气轮机吸入 $${t1}\\ \\mathrm{K}$ 的空气（$\\gamma = 1.4$），把它绝热压缩到压比 $${rp}$。空气离开压气机时温度多高？`,
      ),
      answer: value,
      unit: "K",
      mistakes: [
        miss(t1 * rp ** 0.4, "For a pressure ratio the exponent is (γ − 1)/γ, not γ − 1.", "对压比，指数是 (γ − 1)/γ，不是 γ − 1。"),
        miss(t1 * rp ** (1 / 1.4), "The exponent is (γ − 1)/γ = 0.286, not 1/γ.", "指数是 (γ − 1)/γ = 0.286，不是 1/γ。"),
        miss((t1 - 273.15) * x + 273.15, "Scale the kelvin temperature, not the Celsius one.", "要按开尔文温度放大，不是摄氏温度。"),
      ],
      reason: t(
        `$$T_2 = T_1\\,r_p^{0.4/1.4} = ${t1} \\times ${rp}^{0.286} = ${t1} \\times ${sh(x, 4)} = ${qv(value, "K")}.$$`,
        `$$T_2 = T_1\\,r_p^{0.4/1.4} = ${t1} \\times ${rp}^{0.286} = ${t1} \\times ${sh(x, 4)} = ${qv(value, "K")}。$$`,
      ),
      check: t(
        `The pressure rises $${rp}$-fold, so the volume falls by $\\frac{${rp}}{${sh(x, 4)}} = ${sh(rp / x)}$, and $PV \\propto T$ grows by $${sh(x, 4)}$. ✓`,
        `压强升高 $${rp}$ 倍，体积缩小 $\\frac{${rp}}{${sh(x, 4)}} = ${sh(rp / x)}$ 倍，$PV \\propto T$ 增大 $${sh(x, 4)}$ 倍。✓`,
      ),
    };
  },
);

const backWorkKP = quantityKP(
  "back-work-ratio-of-a-gas-turbine",
  t("The back-work ratio of a gas turbine", "燃气轮机的回功比"),
  both(
    braytonIntro,
    `The compressor takes $c_P(T_2 - T_1) = c_PT_1(x - 1)$ and the turbine gives $c_P(T_3 - T_4) = c_PT_3\\left(1 - \\frac{1}{x}\\right)$ per kilogram. Their ratio, the **back-work ratio**, is

$$\\frac{W_{\\mathrm{comp}}}{W_{\\mathrm{turb}}} = \\frac{T_1\\,x}{T_3}.$$

Often close to half the turbine's work goes back into the compressor; that is why gas turbines needed hot, efficient turbines before they could work at all.

> **Watch out.** The compressor works between $T_1$ and $T_2$, the turbine between $T_3$ and $T_4$: the ratio is not simply $\\frac{T_1}{T_3}$.`,
    `每千克空气，压气机耗功 $c_P(T_2 - T_1) = c_PT_1(x - 1)$，涡轮做功 $c_P(T_3 - T_4) = c_PT_3\\left(1 - \\frac{1}{x}\\right)$。二者之比即**回功比**：

$$\\frac{W_{\\mathrm{comp}}}{W_{\\mathrm{turb}}} = \\frac{T_1\\,x}{T_3}。$$

涡轮的功常有近一半回到压气机；所以燃气轮机要等到有了耐高温、高效率的涡轮才能运转。

> **注意。** 压气机工作于 $T_1$ 与 $T_2$ 之间，涡轮工作于 $T_3$ 与 $T_4$ 之间：比值不是简单的 $\\frac{T_1}{T_3}$。`,
  ),
  braytonCases,
  ([rp, t1, t3]) => {
    const x = braytonFactor(rp);
    const value = ((t1 * x) / t3) * 100;
    return {
      prompt: t(
        `A gas turbine takes in air ($\\gamma = 1.4$) at $${t1}\\ \\mathrm{K}$, compresses it by a pressure ratio of $${rp}$ and heats it to $${t3}\\ \\mathrm{K}$ before the turbine. In the ideal cycle, what fraction of the turbine's work goes to drive the compressor?`,
        `一台燃气轮机吸入 $${t1}\\ \\mathrm{K}$ 的空气（$\\gamma = 1.4$），压缩到压比 $${rp}$，进入涡轮前加热到 $${t3}\\ \\mathrm{K}$。在理想循环中，涡轮的功有多大比例用来带动压气机？`,
      ),
      answer: value,
      unit: "%",
      mistakes: [
        miss(
          (t1 / t3) * 100,
          "The compressor's work is c_P T₁(x − 1), the turbine's c_P T₃(1 − 1/x): their ratio is T₁x/T₃.",
          "压气机的功是 c_P T₁(x − 1)，涡轮的是 c_P T₃(1 − 1/x)：比值为 T₁x/T₃。",
        ),
        miss(((t1 * (x - 1)) / t3) * 100, "Divide by the turbine's work, T₃(1 − 1/x), not by T₃.", "要除以涡轮的功 T₃(1 − 1/x)，不是 T₃。"),
        miss((1 / x) * 100, "1/x is the fraction of heat rejected, not the back-work ratio.", "1/x 是放出热量所占的比例，不是回功比。"),
      ],
      reason: t(
        `$x = ${rp}^{0.4/1.4} = ${sh(x, 4)}$, so

$$\\frac{W_{\\mathrm{comp}}}{W_{\\mathrm{turb}}} = \\frac{${t1} \\times ${sh(x, 4)}}{${t3}} = ${qv(value, "%")}.$$`,
        `$x = ${rp}^{0.4/1.4} = ${sh(x, 4)}$，所以

$$\\frac{W_{\\mathrm{comp}}}{W_{\\mathrm{turb}}} = \\frac{${t1} \\times ${sh(x, 4)}}{${t3}} = ${qv(value, "%")}。$$`,
      ),
      check: t(
        `Per unit $c_P$: the compressor takes $${sh(t1 * (x - 1))}\\ \\mathrm{K}$ of temperature rise, the turbine gives $${sh(t3 * (1 - 1 / x))}\\ \\mathrm{K}$ of temperature drop; their ratio is the same. ✓`,
        `按单位 $c_P$ 计：压气机使温度升高 $${sh(t1 * (x - 1))}\\ \\mathrm{K}$，涡轮使温度降低 $${sh(t3 * (1 - 1 / x))}\\ \\mathrm{K}$；比值相同。✓`,
      ),
    };
  },
);

/** braytonCycleAndGasTurbines teaches the Brayton cycle of gas turbines and jet engines. */
export const braytonCycleAndGasTurbines: TopicDef = {
  id: "brayton-cycle-and-gas-turbines",
  title: t("The Brayton Cycle and Gas Turbines", "布雷顿循环与燃气轮机"),
  summary: t(
    "Take air round two adiabats and two constant-pressure steps: find the efficiency 1 − r_p^(−(γ−1)/γ), the temperature after the compressor, and the share of the turbine's work the compressor takes back.",
    "让空气经历两个绝热过程和两个等压过程：求效率 1 − r_p^(−(γ−1)/γ)、压气机出口温度，以及压气机取回的涡轮功所占比例。",
  ),
  strand: "thermal",
  prerequisites: ["otto-and-diesel-cycles"],
  encompasses: [],
  intro: t(
    `Every jet airliner and most new power stations run on a gas turbine. A compressor squeezes air, fuel burns in it at steady pressure, and the hot gas spins a turbine on the same shaft before it leaves.

Its ideal cycle, the Brayton cycle, swaps the Otto cycle's constant-volume steps for constant-pressure ones. Its efficiency depends only on the pressure ratio, but a large part of the turbine's work goes straight back into the compressor.

In this lesson you find the efficiency of a Brayton cycle, the temperature after the compressor, and the back-work ratio.`,
    `每架喷气客机和多数新建电站都靠燃气轮机运转。压气机压缩空气，燃料在其中等压燃烧，高温燃气推动同一根轴上的涡轮后排出。

它的理想循环即布雷顿循环，把奥托循环的等容过程换成了等压过程。它的效率只取决于压比，但涡轮的功有很大一部分直接回到了压气机。

这节课求布雷顿循环的效率、压气机出口温度和回功比。`,
  ),
  knowledgePoints: [braytonEfficiencyKP, compressorKP, backWorkKP],
};

// The third law and residual entropy

const thirdIntro = t(
  `The **third law** says that the entropy of a system approaches a constant as $T \\to 0$, and for a perfect crystal in a single ground state that constant is zero: $\\Omega = 1$, $S = k\\ln 1 = 0$. Two consequences follow:

- every heat capacity must fall to zero as $T \\to 0$, or $S = \\int\\frac{C}{T}\\,dT$ would diverge;
- a crystal that freezes with its molecules in many equivalent arrangements keeps a **residual entropy** $S_0 = k\\ln\\Omega_0$, which measurements of $\\int\\frac{C}{T}\\,dT$ miss.`,
  `**热力学第三定律**指出，当 $T \\to 0$ 时系统的熵趋于常数；对处于唯一基态的完美晶体，这个常数为零：$\\Omega = 1$，$S = k\\ln 1 = 0$。由此得出两点：

- 所有热容都必须在 $T \\to 0$ 时降为零，否则 $S = \\int\\frac{C}{T}\\,dT$ 会发散；
- 如果晶体冻结时分子有许多等价的排列方式，就会保留**残余熵** $S_0 = k\\ln\\Omega_0$，测量 $\\int\\frac{C}{T}\\,dT$ 时会漏掉它。`,
);

/** residualCases are a crystal's names in English and Chinese, the arrangements open to each molecule and the moles in the sample. */
const residualCases: readonly (readonly [string, string, number, number])[] = [
  ["carbon monoxide, whose molecules can point either way", "一氧化碳（分子可朝两个方向之一）", 2, 1],
  ["ice, with Pauling's 3/2 arrangements per molecule", "冰（按鲍林的估计每个分子有 3/2 种排列）", 1.5, 1],
  ["nitrous oxide, whose molecules can point either way", "一氧化二氮（分子可朝两个方向之一）", 2, 2],
  ["CH₃D, whose D can sit at any of 4 corners", "CH₃D（D 可位于 4 个角中的任一个）", 4, 0.5],
  ["FClO₃, with 4 orientations per molecule", "FClO₃（每个分子有 4 种取向）", 4, 1],
  ["ice, with Pauling's 3/2 arrangements per molecule", "冰（按鲍林的估计每个分子有 3/2 种排列）", 1.5, 3],
  ["carbon monoxide, whose molecules can point either way", "一氧化碳（分子可朝两个方向之一）", 2, 0.25],
  ["a crystal with 3 equivalent orientations per molecule", "每个分子有 3 种等价取向的晶体", 3, 1],
  ["CH₃D, whose D can sit at any of 4 corners", "CH₃D（D 可位于 4 个角中的任一个）", 4, 2],
  ["a crystal with 6 equivalent orientations per molecule", "每个分子有 6 种等价取向的晶体", 6, 0.5],
  ["heavy ice D₂O, with Pauling's 3/2 arrangements per molecule", "重冰 D₂O（按鲍林的估计每个分子有 3/2 种排列）", 1.5, 0.2],
  ["nitrous oxide, whose molecules can point either way", "一氧化二氮（分子可朝两个方向之一）", 2, 5],
];

const residualKP = quantityKP(
  "residual-entropy-of-a-crystal",
  t("The residual entropy of a crystal", "晶体的残余熵"),
  both(
    thirdIntro,
    `If each of $N$ molecules can freeze into any of $w$ arrangements independently, $\\Omega_0 = w^{N}$ and

$$S_0 = k\\ln w^{N} = Nk\\ln w = nR\\ln w.$$

For carbon monoxide $w = 2$ gives $R\\ln 2 = 5.76\\ \\mathrm{J/(mol \\cdot K)}$, close to the $4.6$ measured. For ice the rules for hydrogen bonds leave $w \\approx \\frac{3}{2}$, as Pauling showed.

> **Watch out.** The logarithm of $w^{N}$ is $N\\ln w$: entropy is **proportional** to the amount, with $\\ln w$, not $w$.`,
    `如果 $N$ 个分子中每一个都能独立地冻结成 $w$ 种排列之一，则 $\\Omega_0 = w^{N}$，

$$S_0 = k\\ln w^{N} = Nk\\ln w = nR\\ln w。$$

对一氧化碳，$w = 2$ 给出 $R\\ln 2 = 5.76\\ \\mathrm{J/(mol \\cdot K)}$，与测得的 $4.6$ 接近。对冰，氢键的规则使 $w \\approx \\frac{3}{2}$，这是鲍林证明的。

> **注意。** $w^{N}$ 的对数是 $N\\ln w$：熵与物质的量**成正比**，乘的是 $\\ln w$ 而不是 $w$。`,
  ),
  residualCases,
  ([en, zh, w, n]) => {
    const value = n * R_GAS * Math.log(w);
    return {
      prompt: t(
        `A sample of $${n}\\ \\mathrm{mol}$ of ${en}, is cooled towards absolute zero with its molecules frozen in random arrangements. What residual entropy does it keep? (${rTex}.)`,
        `$${n}\\ \\mathrm{mol}$ 的${zh}被冷却到接近绝对零度，分子冻结在随机排列中。它保留多少残余熵？（${rTex}。）`,
      ),
      answer: value,
      unit: "J/K",
      mistakes: [
        miss(n * R_GAS * Math.log10(w), "S = k ln Ω uses the natural logarithm.", "S = k ln Ω 用的是自然对数。"),
        miss(n * R_GAS * w, "The entropy is nR ln w, not nRw.", "熵是 nR ln w，不是 nRw。"),
        miss(R_GAS * Math.log(w), "Multiply by the number of moles: each molecule adds k ln w.", "要乘以物质的量：每个分子都贡献 k ln w。"),
        miss(
          n * R_GAS * Math.log(2),
          w === 2 ? "" : "Use the arrangements open to this crystal, not 2.",
          w === 2 ? "" : "要用这种晶体的排列数，不是 2。",
        ),
      ].filter((m) => m.why.en !== ""),
      reason: t(
        `$$S_0 = nR\\ln w = ${n} \\times 8.314 \\times \\ln ${w} = ${qv(value, "J/K")}.$$`,
        `$$S_0 = nR\\ln w = ${n} \\times 8.314 \\times \\ln ${w} = ${qv(value, "J/K")}。$$`,
      ),
      check: t(
        `Per mole it is $R\\ln ${w} = ${sh(R_GAS * Math.log(w))}\\ \\mathrm{J/(mol \\cdot K)}$, a few joules per kelvin, the size residual entropies have when they are measured. ✓`,
        `每摩尔为 $R\\ln ${w} = ${sh(R_GAS * Math.log(w))}\\ \\mathrm{J/(mol \\cdot K)}$，几焦每开，与实测残余熵的大小相当。✓`,
      ),
    };
  },
);

/** coldCases are a solid's molar heat capacity in J/(mol·K) at the first temperature, and the two temperatures in K. */
const coldCases: readonly (readonly [number, number, number])[] = [
  [0.05, 4, 8],
  [0.02, 2, 6],
  [0.1, 5, 10],
  [0.008, 1, 4],
  [0.3, 8, 12],
  [0.04, 3, 9],
  [0.2, 6, 10],
  [0.012, 2, 5],
  [0.5, 10, 15],
  [0.07, 4, 7],
  [0.15, 5, 12],
  [0.03, 3, 6],
];

const coldEntropyKP = quantityKP(
  "entropy-of-a-solid-near-absolute-zero",
  t("The entropy of a solid near absolute zero", "接近绝对零度时固体的熵"),
  both(
    thirdIntro,
    `At low temperature an insulating solid has $C = aT^{3}$ (Debye). Starting from $S = 0$ at $T = 0$,

$$S(T) = \\int_0^{T}\\frac{aT'^{3}}{T'}\\,dT' = \\frac{aT^{3}}{3} = \\frac{C(T)}{3},$$

and warming it from $T_1$ to $T_2$ adds

$$\\Delta S = \\frac{a}{3}\\left(T_2^{3} - T_1^{3}\\right).$$

> **Watch out.** $C$ is not constant here: do not use $C\\ln\\frac{T_2}{T_1}$.`,
    `低温下绝缘固体的 $C = aT^{3}$（德拜）。从 $T = 0$ 时的 $S = 0$ 出发，

$$S(T) = \\int_0^{T}\\frac{aT'^{3}}{T'}\\,dT' = \\frac{aT^{3}}{3} = \\frac{C(T)}{3}，$$

从 $T_1$ 加热到 $T_2$ 增加

$$\\Delta S = \\frac{a}{3}\\left(T_2^{3} - T_1^{3}\\right)。$$

> **注意。** 这里 $C$ 不是常数：不能用 $C\\ln\\frac{T_2}{T_1}$。`,
  ),
  coldCases,
  ([c1, t1, t2]) => {
    const a = c1 / t1 ** 3;
    const value = (a / 3) * (t2 ** 3 - t1 ** 3);
    return {
      prompt: t(
        `At $${t1}\\ \\mathrm{K}$ the molar heat capacity of an insulating crystal is $${c1}\\ \\mathrm{J/(mol \\cdot K)}$, and it follows the $T^{3}$ law. By how much does its molar entropy rise when it is warmed to $${t2}\\ \\mathrm{K}$?`,
        `某绝缘晶体在 $${t1}\\ \\mathrm{K}$ 时的摩尔热容为 $${c1}\\ \\mathrm{J/(mol \\cdot K)}$，并服从 $T^{3}$ 定律。把它加热到 $${t2}\\ \\mathrm{K}$，摩尔熵增加多少？`,
      ),
      answer: value,
      unit: "J/(mol·K)",
      mistakes: [
        miss(
          c1 * Math.log(t2 / t1),
          "C grows as T³, so it cannot be taken out of the integral as a constant.",
          "C 按 T³ 增长，不能作为常数提到积分号外。",
        ),
        miss(a * (t2 ** 3 - t1 ** 3), "∫aT² dT = aT³/3: keep the 1/3.", "∫aT² dT = aT³/3：要保留 1/3。"),
        miss((a / 3) * t2 ** 3, "That is the whole entropy at T₂; subtract what it had at T₁.", "这是 T₂ 时的全部熵；要减去 T₁ 时已有的。"),
      ],
      reason: t(
        `$a = \\frac{${c1}}{${t1}^{3}} = ${sh(a)}\\ \\mathrm{J/(mol \\cdot K^4)}$, so

$$\\Delta S = \\frac{${sh(a)}}{3}\\left(${t2}^{3} - ${t1}^{3}\\right) = ${qv(value, "J/(mol·K)")}.$$`,
        `$a = \\frac{${c1}}{${t1}^{3}} = ${sh(a)}\\ \\mathrm{J/(mol \\cdot K^4)}$，所以

$$\\Delta S = \\frac{${sh(a)}}{3}\\left(${t2}^{3} - ${t1}^{3}\\right) = ${qv(value, "J/(mol·K)")}。$$`,
      ),
      check: t(
        `At $${t2}\\ \\mathrm{K}$ the heat capacity has grown to $${sh(a * t2 ** 3)}\\ \\mathrm{J/(mol \\cdot K)}$; the rise is a third of the change in $C$, $\\frac{${sh(a * t2 ** 3)} - ${c1}}{3}$. ✓`,
        `到 $${t2}\\ \\mathrm{K}$ 时热容增大到 $${sh(a * t2 ** 3)}\\ \\mathrm{J/(mol \\cdot K)}$；熵的增量是 $C$ 变化量的三分之一，$\\frac{${sh(a * t2 ** 3)} - ${c1}}{3}$。✓`,
      ),
    };
  },
);

/** saltCases are a paramagnetic salt's ion names in English and Chinese, the ion's angular momentum quantum number and the moles of ions. */
const saltCases: readonly (readonly [string, string, number, number])[] = [
  ["cerium magnesium nitrate, with an effective J = 1/2", "硝酸铈镁（有效 J = 1/2）", 0.5, 1],
  ["chromium potassium alum, with J = 3/2", "铬钾矾（J = 3/2）", 1.5, 0.5],
  ["ferric ammonium alum, with J = 5/2", "铁铵矾（J = 5/2）", 2.5, 0.2],
  ["gadolinium sulfate, with J = 7/2", "硫酸钆（J = 7/2）", 3.5, 0.1],
  ["cerium magnesium nitrate, with an effective J = 1/2", "硝酸铈镁（有效 J = 1/2）", 0.5, 0.3],
  ["chromium potassium alum, with J = 3/2", "铬钾矾（J = 3/2）", 1.5, 2],
  ["ferric ammonium alum, with J = 5/2", "铁铵矾（J = 5/2）", 2.5, 1],
  ["gadolinium sulfate, with J = 7/2", "硫酸钆（J = 7/2）", 3.5, 0.5],
  ["a salt of ions with J = 1", "离子 J = 1 的盐", 1, 1],
  ["a salt of ions with J = 2", "离子 J = 2 的盐", 2, 0.4],
  ["ferric ammonium alum, with J = 5/2", "铁铵矾（J = 5/2）", 2.5, 0.05],
  ["gadolinium sulfate, with J = 7/2", "硫酸钆（J = 7/2）", 3.5, 2],
];

const saltKP = quantityKP(
  "spin-entropy-of-a-paramagnetic-salt",
  t("The spin entropy of a paramagnetic salt", "顺磁盐的自旋熵"),
  both(
    thirdIntro,
    `In a paramagnetic salt well above its ordering temperature, each ion's moment can take any of its $2J + 1$ orientations with nearly equal chance, so the spins carry

$$S = nR\\ln(2J + 1).$$

The third law demands that this entropy be removed as $T \\to 0$: the spins must order, and they do, at a temperature set by their weak interactions. That entropy is what **adiabatic demagnetization** spends to cool a sample below $1\\ \\mathrm{K}$.

> **Watch out.** There are $2J + 1$ states, not $2J$ or $J$: a spin-$\\frac{1}{2}$ has two.`,
    `在远高于有序化温度的顺磁盐中，每个离子的磁矩可以几乎等概率地取 $2J + 1$ 种取向之一，所以自旋带有

$$S = nR\\ln(2J + 1)。$$

第三定律要求这部分熵在 $T \\to 0$ 时被消除：自旋必须有序化，它们确实会在由微弱相互作用决定的温度下有序化。**绝热去磁**正是消耗这部分熵把样品冷却到 $1\\ \\mathrm{K}$ 以下。

> **注意。** 状态数是 $2J + 1$，不是 $2J$ 或 $J$：自旋 $\\frac{1}{2}$ 有两个态。`,
  ),
  saltCases,
  ([en, zh, j, n]) => {
    const value = n * R_GAS * Math.log(2 * j + 1);
    return {
      prompt: t(
        `A sample holds $${n}\\ \\mathrm{mol}$ of magnetic ions in ${en}. At a few kelvin, far above the temperature where the spins order, how much entropy do the spins carry? (${rTex}.)`,
        `样品含 $${n}\\ \\mathrm{mol}$ 磁性离子，为${zh}。在几开时，远高于自旋有序化的温度，自旋带有多少熵？（${rTex}。）`,
      ),
      answer: value,
      unit: "J/K",
      mistakes: [
        miss(n * R_GAS * Math.log(2 * j), "There are 2J + 1 orientations, not 2J.", "取向数是 2J + 1，不是 2J。"),
        miss(
          n * R_GAS * Math.log(2),
          j === 0.5 ? "" : "Only a spin-1/2 has two states; this ion has 2J + 1.",
          j === 0.5 ? "" : "只有自旋 1/2 才有两个态；这种离子有 2J + 1 个。",
        ),
        miss(n * R_GAS * (2 * j + 1), "The entropy is nR ln(2J + 1), not nR(2J + 1).", "熵是 nR ln(2J + 1)，不是 nR(2J + 1)。"),
        miss(n * R_GAS * Math.log10(2 * j + 1), "Use the natural logarithm.", "要用自然对数。"),
      ].filter((m) => m.why.en !== ""),
      reason: t(
        `$$S = nR\\ln(2J + 1) = ${n} \\times 8.314 \\times \\ln ${2 * j + 1} = ${qv(value, "J/K")}.$$`,
        `$$S = nR\\ln(2J + 1) = ${n} \\times 8.314 \\times \\ln ${2 * j + 1} = ${qv(value, "J/K")}。$$`,
      ),
      check: t(
        `Per mole that is $${sh(R_GAS * Math.log(2 * j + 1))}\\ \\mathrm{J/(mol \\cdot K)}$, far more than the lattice holds at a few kelvin, which is why the spins dominate a demagnetization refrigerator. ✓`,
        `每摩尔为 $${sh(R_GAS * Math.log(2 * j + 1))}\\ \\mathrm{J/(mol \\cdot K)}$，远大于晶格在几开时的熵，所以去磁制冷机中起主导作用的是自旋。✓`,
      ),
    };
  },
);

/** theThirdLawAndResidualEntropy teaches the third law: residual entropy, entropy near absolute zero and the entropy of spins that must order. */
export const theThirdLawAndResidualEntropy: TopicDef = {
  id: "the-third-law-and-residual-entropy",
  title: t("The Third Law and Residual Entropy", "热力学第三定律与残余熵"),
  summary: t(
    "Use the third law, S → 0 for a perfect crystal at T → 0: find the residual entropy nR ln w of a disordered crystal, the entropy aT³/3 of a solid near absolute zero, and the spin entropy nR ln(2J + 1) of a paramagnetic salt.",
    "运用第三定律（完美晶体在 T → 0 时 S → 0）：求无序晶体的残余熵 nR ln w、接近绝对零度时固体的熵 aT³/3，以及顺磁盐的自旋熵 nR ln(2J + 1)。",
  ),
  strand: "thermal",
  prerequisites: ["entropy-as-k-ln-omega"],
  encompasses: [],
  intro: t(
    `The second law fixes only changes of entropy. Nernst found in 1906 that reactions between solids change their entropy less and less as they are cooled, and that pointed to an absolute zero of entropy.

Statistics explains it: a perfect crystal at absolute zero has one arrangement, so $S = k\\ln 1 = 0$. Crystals that freeze in disorder keep a residual entropy, and every heat capacity must vanish at absolute zero.

In this lesson you find the residual entropy of a disordered crystal, the entropy of a solid near absolute zero, and the spin entropy that a paramagnetic salt must shed.`,
    `第二定律只确定熵的变化。能斯特在 1906 年发现，固体之间的反应在冷却时熵的变化越来越小，这指向熵的绝对零点。

统计解释了这一点：绝对零度下的完美晶体只有一种排列，所以 $S = k\\ln 1 = 0$。在无序中冻结的晶体保留残余熵，而一切热容都必须在绝对零度时消失。

这节课求无序晶体的残余熵、接近绝对零度时固体的熵，以及顺磁盐必须释放的自旋熵。`,
  ),
  knowledgePoints: [residualKP, coldEntropyKP, saltKP],
};

// The Schottky anomaly

/** X_PEAK is the value of ε/kT where the heat capacity of a two-level system peaks, the root of x·tanh(x/2) = 2. */
const X_PEAK = bisect((x) => x * Math.tanh(x / 2) - 2, 1, 4);

const schottkyIntro = t(
  `A system with two levels, $0$ and $\\varepsilon$, has average energy $\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} + 1}$. Differentiating with respect to $T$, with $x = \\frac{\\varepsilon}{kT}$, gives the heat capacity per mole

$$C = R\\,\\frac{x^{2}e^{x}}{\\left(e^{x} + 1\\right)^{2}}.$$

It is small at low $T$, when hardly any system can be excited, and small at high $T$, when the two levels are already equally filled. In between it has a peak, the **Schottky anomaly**, seen in salts with split levels and in nuclear spins.`,
  `能级为 $0$ 和 $\\varepsilon$ 的二能级系统，平均能量为 $\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} + 1}$。对 $T$ 求导，记 $x = \\frac{\\varepsilon}{kT}$，得摩尔热容

$$C = R\\,\\frac{x^{2}e^{x}}{\\left(e^{x} + 1\\right)^{2}}。$$

低温时几乎没有系统能被激发，它很小；高温时两个能级已经填充得一样多，它也很小。两者之间有一个峰，即**肖特基反常**，在能级劈裂的盐和核自旋中都能看到。`,
);

/** schottkyCases are a gap in meV and a temperature in K. */
const schottkyCases: readonly (readonly [number, number])[] = [
  [1, 5],
  [2, 8],
  [0.5, 3],
  [5, 18],
  [10, 30],
  [3, 11],
  [0.2, 0.5],
  [8, 50],
  [1.5, 4],
  [4, 7],
  [0.8, 1.5],
  [20, 90],
];

const schottkyHeatKP = quantityKP(
  "heat-capacity-of-a-two-level-system",
  t("The heat capacity of a two-level system", "二能级系统的热容"),
  both(
    schottkyIntro,
    `Work out $x = \\frac{\\varepsilon}{kT}$ first, with $\\varepsilon$ in eV and $k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$, then put it into the formula.

> **Watch out.** The denominator is $\\left(e^{x} + 1\\right)^{2}$, squared; and $x$ appears squared in the numerator.`,
    `先求 $x = \\frac{\\varepsilon}{kT}$（$\\varepsilon$ 用 eV，$k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$），再代入公式。

> **注意。** 分母是 $\\left(e^{x} + 1\\right)^{2}$，要平方；分子中的 $x$ 也是平方。`,
  ),
  schottkyCases,
  ([eps, temp]) => {
    const x = eps / 1000 / (K_EV * temp);
    const ex = Math.exp(x);
    const value = (R_GAS * x * x * ex) / (ex + 1) ** 2;
    return {
      prompt: t(
        `Each ion in a salt has two levels $${eps}\\ \\mathrm{meV}$ apart, and nothing else can be excited. What is the molar heat capacity of these ions at $${temp}\\ \\mathrm{K}$? (${kEvTex}, ${rTex}.)`,
        `某种盐中每个离子有相距 $${eps}\\ \\mathrm{meV}$ 的两个能级，此外没有别的激发。这些离子在 $${temp}\\ \\mathrm{K}$ 时的摩尔热容是多少？（${kEvTex}，${rTex}。）`,
      ),
      answer: value,
      unit: "J/(mol·K)",
      mistakes: [
        miss((R_GAS * x * x * ex) / (ex + 1), "Square the denominator: C = R x²eˣ/(eˣ + 1)².", "分母要平方：C = R x²eˣ/(eˣ + 1)²。"),
        miss(
          (R_GAS * x * ex) / (ex + 1) ** 2,
          "x appears squared: one factor from dĒ/dx, one from dx/dT.",
          "x 要平方：一个来自 dĒ/dx，一个来自 dx/dT。",
        ),
        miss(R_GAS * x * x * Math.exp(-x), "x²e⁻ˣ holds only when x ≫ 1; use the full formula.", "x²e⁻ˣ 只在 x ≫ 1 时成立；要用完整公式。"),
      ],
      reason: t(
        `$x = \\frac{${eps} \\times 10^{-3}}{8.617 \\times 10^{-5} \\times ${temp}} = ${sh(x, 4)}$, so

$$C = 8.314 \\times \\frac{${sh(x, 4)}^{2} \\times e^{${sh(x, 4)}}}{\\left(e^{${sh(x, 4)}} + 1\\right)^{2}} = ${qv(value, "J/(mol·K)")}.$$`,
        `$x = \\frac{${eps} \\times 10^{-3}}{8.617 \\times 10^{-5} \\times ${temp}} = ${sh(x, 4)}$，所以

$$C = 8.314 \\times \\frac{${sh(x, 4)}^{2} \\times e^{${sh(x, 4)}}}{\\left(e^{${sh(x, 4)}} + 1\\right)^{2}} = ${qv(value, "J/(mol·K)")}。$$`,
      ),
      check: t(
        `The greatest possible value, at the peak, is $0.439R = 3.65\\ \\mathrm{J/(mol \\cdot K)}$; here $x = ${sh(x, 3)}$ ${Math.abs(x - X_PEAK) < 0.5 ? "is near the peak's 2.40" : x > X_PEAK ? "is above the peak's 2.40, on the cold side" : "is below the peak's 2.40, on the warm side"}. ✓`,
        `峰值处的最大可能值为 $0.439R = 3.65\\ \\mathrm{J/(mol \\cdot K)}$；这里 $x = ${sh(x, 3)}$${Math.abs(x - X_PEAK) < 0.5 ? "，接近峰值处的 2.40" : x > X_PEAK ? "，大于峰值处的 2.40，位于低温一侧" : "，小于峰值处的 2.40，位于高温一侧"}。✓`,
      ),
    };
  },
);

const schottkyPeakKP = quantityKP(
  "temperature-of-the-schottky-peak",
  t("The temperature of the Schottky peak", "肖特基峰的温度"),
  both(
    schottkyIntro,
    `Setting $\\frac{dC}{dx} = 0$ gives $x\\tanh\\frac{x}{2} = 2$, whose root is $x = 2.40$. So the peak comes at

$$T_{\\mathrm{peak}} = \\frac{\\varepsilon}{2.40\\,k} = 0.417\\,\\frac{\\varepsilon}{k},$$

where $C = 0.439R$. Measuring where the peak lies gives the splitting $\\varepsilon$.

> **Watch out.** The peak is not at $kT = \\varepsilon$: it comes at well under half that temperature.`,
    `令 $\\frac{dC}{dx} = 0$ 得 $x\\tanh\\frac{x}{2} = 2$，其根为 $x = 2.40$。所以峰值出现在

$$T_{\\mathrm{peak}} = \\frac{\\varepsilon}{2.40\\,k} = 0.417\\,\\frac{\\varepsilon}{k}，$$

此时 $C = 0.439R$。测出峰的位置就得到劈裂 $\\varepsilon$。

> **注意。** 峰不在 $kT = \\varepsilon$ 处：它出现的温度远低于那个温度的一半。`,
  ),
  schottkyCases,
  ([eps]) => {
    const scale = eps / 1000 / K_EV;
    const value = scale / X_PEAK;
    return {
      prompt: t(
        `The ions of a salt have two levels $${eps}\\ \\mathrm{meV}$ apart. At what temperature does their heat capacity peak? (${kEvTex}.)`,
        `某种盐的离子有相距 $${eps}\\ \\mathrm{meV}$ 的两个能级。它们的热容在什么温度达到峰值？（${kEvTex}。）`,
      ),
      answer: value,
      unit: "K",
      mistakes: [
        miss(scale, "The peak is not at kT = ε but at ε/kT = 2.40.", "峰不在 kT = ε 处，而在 ε/kT = 2.40 处。"),
        miss(
          scale / 2,
          "The peak is at ε/kT = 2.40, found from x tanh(x/2) = 2, not at 2.",
          "峰在 ε/kT = 2.40 处，由 x tanh(x/2) = 2 得出，不是 2。",
        ),
        miss(scale * 1000, "Turn meV into eV before dividing by k in eV/K.", "除以以 eV/K 计的 k 之前，先把 meV 换成 eV。"),
      ],
      reason: t(
        `$\\frac{\\varepsilon}{k} = \\frac{${eps} \\times 10^{-3}}{8.617 \\times 10^{-5}} = ${sh(scale, 4)}\\ \\mathrm{K}$, so

$$T_{\\mathrm{peak}} = \\frac{${sh(scale, 4)}}{2.40} = ${qv(value, "K")}.$$`,
        `$\\frac{\\varepsilon}{k} = \\frac{${eps} \\times 10^{-3}}{8.617 \\times 10^{-5}} = ${sh(scale, 4)}\\ \\mathrm{K}$，所以

$$T_{\\mathrm{peak}} = \\frac{${sh(scale, 4)}}{2.40} = ${qv(value, "K")}。$$`,
      ),
      check: t(
        `At $x = 2.40$: $x\\tanh\\frac{x}{2} = 2.40 \\times ${sh(Math.tanh(X_PEAK / 2), 4)} = ${sh(X_PEAK * Math.tanh(X_PEAK / 2), 4)}$. ✓`,
        `在 $x = 2.40$ 处：$x\\tanh\\frac{x}{2} = 2.40 \\times ${sh(Math.tanh(X_PEAK / 2), 4)} = ${sh(X_PEAK * Math.tanh(X_PEAK / 2), 4)}$。✓`,
      ),
    };
  },
);

/** degeneracyCases are the degeneracies of the lower and upper levels and the moles of ions. */
const degeneracyCases: readonly (readonly [number, number, number])[] = [
  [1, 1, 1],
  [1, 2, 1],
  [1, 3, 0.5],
  [2, 1, 1],
  [2, 2, 2],
  [1, 4, 0.2],
  [2, 6, 1],
  [3, 1, 0.5],
  [1, 2, 3],
  [2, 3, 0.1],
  [1, 5, 1],
  [4, 4, 0.25],
];

const anomalyEntropyKP = quantityKP(
  "entropy-under-a-schottky-peak",
  t("The entropy under a Schottky peak", "肖特基峰下的熵"),
  both(
    schottkyIntro,
    `Far below the peak every ion sits in its lower level, which has $g_0$ states; far above, all $g_0 + g_1$ states are equally likely. So passing through the anomaly adds

$$\\Delta S = \\int\\frac{C}{T}\\,dT = nR\\ln\\frac{g_0 + g_1}{g_0}.$$

For two single levels that is $R\\ln 2$ per mole. Measuring the area under $\\frac{C}{T}$ counts the states.

> **Watch out.** The lower level's states are already open at low temperature: divide by $g_0$.`,
    `远低于峰值时，每个离子都处在有 $g_0$ 个态的下能级；远高于峰值时，全部 $g_0 + g_1$ 个态等概率。所以经过反常增加

$$\\Delta S = \\int\\frac{C}{T}\\,dT = nR\\ln\\frac{g_0 + g_1}{g_0}。$$

对两个非简并能级，每摩尔为 $R\\ln 2$。测量 $\\frac{C}{T}$ 曲线下的面积就能数出态数。

> **注意。** 下能级的态在低温时已经可用：要除以 $g_0$。`,
  ),
  degeneracyCases,
  ([g0, g1, n]) => {
    const value = n * R_GAS * Math.log((g0 + g1) / g0);
    return {
      prompt: t(
        `Each of $${n}\\ \\mathrm{mol}$ of ions has a lower level with $${g0}$ state${g0 > 1 ? "s" : ""} and an upper level with $${g1}$ state${g1 > 1 ? "s" : ""}. How much entropy do the ions gain on being warmed from far below their Schottky peak to far above it? (${rTex}.)`,
        `$${n}\\ \\mathrm{mol}$ 离子中每个都有一个含 $${g0}$ 个态的下能级和一个含 $${g1}$ 个态的上能级。从远低于肖特基峰加热到远高于它，这些离子获得多少熵？（${rTex}。）`,
      ),
      answer: value,
      unit: "J/K",
      mistakes: [
        miss(
          n * R_GAS * Math.log(g0 + g1),
          "The g₀ lower states are already open at low T: ΔS = nR ln((g₀ + g₁)/g₀).",
          "低温时 g₀ 个下能级态已经可用：ΔS = nR ln((g₀ + g₁)/g₀)。",
        ),
        miss(n * R_GAS * Math.log(2), "Count the states of each level, not just the two levels.", "要数每个能级的态，而不只是两个能级。"),
        miss(
          n * R_GAS * Math.log(g1 / g0),
          "At high T all g₀ + g₁ states share the ions, not just the g₁ upper ones.",
          "高温时离子分布在全部 g₀ + g₁ 个态上，不只是 g₁ 个上能级态。",
        ),
        miss(n * R_GAS * Math.log10((g0 + g1) / g0), "S = k ln Ω uses the natural logarithm.", "S = k ln Ω 用的是自然对数。"),
      ],
      reason: t(
        `$$\\Delta S = nR\\ln\\frac{g_0 + g_1}{g_0} = ${n} \\times 8.314 \\times \\ln\\frac{${g0 + g1}}{${g0}} = ${qv(value, "J/K")}.$$`,
        `$$\\Delta S = nR\\ln\\frac{g_0 + g_1}{g_0} = ${n} \\times 8.314 \\times \\ln\\frac{${g0 + g1}}{${g0}} = ${qv(value, "J/K")}。$$`,
      ),
      check: t(
        `The states open to each ion grow from $${g0}$ to $${g0 + g1}$, a factor of $${sh((g0 + g1) / g0)}$; the entropy grows by $k$ times its logarithm per ion. ✓`,
        `每个离子可用的态从 $${g0}$ 个增加到 $${g0 + g1}$ 个，倍数为 $${sh((g0 + g1) / g0)}$；每个离子的熵增加 $k$ 乘以它的对数。✓`,
      ),
    };
  },
);

/** theSchottkyAnomaly teaches the heat capacity of a two-level system: its value, its peak and the entropy under it. */
export const theSchottkyAnomaly: TopicDef = {
  id: "the-schottky-anomaly",
  title: t("The Schottky Anomaly", "肖特基反常"),
  summary: t(
    "Find the heat capacity Rx²eˣ/(eˣ + 1)² of a two-level system, the temperature ε/(2.40k) of its peak, and the entropy nR ln((g₀ + g₁)/g₀) under the peak.",
    "求二能级系统的热容 Rx²eˣ/(eˣ + 1)²、峰值温度 ε/(2.40k)，以及峰下的熵 nR ln((g₀ + g₁)/g₀)。",
  ),
  strand: "thermal",
  prerequisites: ["average-energy-and-equipartition"],
  encompasses: [],
  intro: t(
    `Most heat capacities rise with temperature and level off. A system with only a few levels does something else: its heat capacity rises to a peak and then falls away, because once every level is equally filled there is nothing more to excite.

Walter Schottky explained the bump in 1922. It shows up in rare-earth salts, in defects in crystals and in nuclear spins, and its position and area tell how far apart the levels lie and how many states they hold.

In this lesson you find the heat capacity of a two-level system, the temperature of its peak and the entropy under it.`,
    `大多数热容随温度升高而增大并趋于平稳。只有少数几个能级的系统却不同：它的热容升到一个峰值后又下降，因为一旦各能级填充得一样多，就没有什么可激发的了。

瓦尔特·肖特基在 1922 年解释了这个隆起。它出现在稀土盐、晶体缺陷和核自旋中，峰的位置和面积告诉我们能级相距多远、各有多少个态。

这节课求二能级系统的热容、峰值温度和峰下的熵。`,
  ),
  knowledgePoints: [schottkyHeatKP, schottkyPeakKP, anomalyEntropyKP],
};

// Arrhenius rates and the Boltzmann factor

const arrheniusIntro = t(
  `A reaction goes only when colliding molecules carry at least an **activation energy** $E_a$ between them. The Boltzmann factor gives the fraction that do, so the rate constant follows the **Arrhenius law**

$$k = A\\,e^{-E_a/RT},$$

with $E_a$ per mole and $A$ nearly independent of temperature. Comparing two temperatures removes $A$:

$$\\frac{k_2}{k_1} = \\exp\\left[\\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right].$$`,
  `只有当碰撞的分子之间至少具有**活化能** $E_a$ 时，反应才会发生。玻尔兹曼因子给出这样的分子所占的比例，所以速率常数服从**阿伦尼乌斯定律**

$$k = A\\,e^{-E_a/RT}，$$

$E_a$ 按每摩尔计，$A$ 几乎与温度无关。比较两个温度可消去 $A$：

$$\\frac{k_2}{k_1} = \\exp\\left[\\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right]。$$`,
);

/** rateCases are an activation energy in kJ/mol and two temperatures in °C. */
const rateCases: readonly (readonly [number, number, number])[] = [
  [50, 20, 30],
  [80, 25, 37],
  [100, 20, 60],
  [60, 4, 20],
  [120, 100, 150],
  [40, 10, 40],
  [75, 25, 35],
  [90, 37, 42],
  [55, 0, 25],
  [150, 200, 250],
  [65, 15, 25],
  [110, 60, 90],
];

/** kelvin turns °C into K. */
const kelvin = (c: number): number => c + 273.15;

/** arrhenius is the factor by which a rate grows from c1 to c2 (°C) for an activation energy in kJ/mol. */
const arrhenius = (ea: number, c1: number, c2: number): number => Math.exp(((ea * 1000) / R_GAS) * (1 / kelvin(c1) - 1 / kelvin(c2)));

const rateRatioKP = quantityKP(
  "speed-up-of-a-reaction-on-warming",
  t("The speed-up of a reaction on warming", "升温时反应的加快"),
  both(
    arrheniusIntro,
    `Because the temperature sits in an exponent, a modest warming can multiply a rate many times; the old rule that ten degrees doubles a rate fits $E_a \\approx 50\\ \\mathrm{kJ/mol}$ near room temperature.

> **Watch out.** Use kelvins, and $E_a$ in J/mol to match $R$ in J/(mol·K).`,
    `由于温度出现在指数中，适度升温就能使速率成倍增长；"升温十度速率加倍"的老规则在室温附近对应 $E_a \\approx 50\\ \\mathrm{kJ/mol}$。

> **注意。** 用开尔文；$E_a$ 用 J/mol，与以 J/(mol·K) 计的 $R$ 配合。`,
  ),
  rateCases,
  ([ea, c1, c2]) => {
    const value = arrhenius(ea, c1, c2);
    return {
      prompt: t(
        `A reaction has an activation energy of $${ea}\\ \\mathrm{kJ/mol}$. By what factor does its rate grow when it is warmed from $${c1}\\ ^{\\circ}\\mathrm{C}$ to $${c2}\\ ^{\\circ}\\mathrm{C}$? (${rTex}.)`,
        `某反应的活化能为 $${ea}\\ \\mathrm{kJ/mol}$。从 $${c1}\\ ^{\\circ}\\mathrm{C}$ 加热到 $${c2}\\ ^{\\circ}\\mathrm{C}$，它的速率增大为原来的多少倍？（${rTex}。）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(kelvin(c2) / kelvin(c1), "The rate grows exponentially, not in proportion to T.", "速率按指数增长，不是与 T 成正比。"),
        miss(
          Math.exp((ea / R_GAS) * (1 / kelvin(c1) - 1 / kelvin(c2))),
          "Turn kJ/mol into J/mol to match R.",
          "要把 kJ/mol 换成 J/mol，与 R 配合。",
        ),
        miss(
          2 ** ((c2 - c1) / 10),
          "Doubling every ten degrees is only a rule of thumb; use this activation energy.",
          "每升十度加倍只是经验规则；要用这里的活化能。",
        ),
      ],
      reason: t(
        `$T_1 = ${sh(kelvin(c1), 5)}\\ \\mathrm{K}$ and $T_2 = ${sh(kelvin(c2), 5)}\\ \\mathrm{K}$, so

$$\\frac{k_2}{k_1} = \\exp\\left[\\frac{${ea * 1000}}{8.314}\\left(\\frac{1}{${sh(kelvin(c1), 5)}} - \\frac{1}{${sh(kelvin(c2), 5)}}\\right)\\right] = e^{${sh(Math.log(value), 4)}} = ${qv(value, "")}.$$`,
        `$T_1 = ${sh(kelvin(c1), 5)}\\ \\mathrm{K}$，$T_2 = ${sh(kelvin(c2), 5)}\\ \\mathrm{K}$，所以

$$\\frac{k_2}{k_1} = \\exp\\left[\\frac{${ea * 1000}}{8.314}\\left(\\frac{1}{${sh(kelvin(c1), 5)}} - \\frac{1}{${sh(kelvin(c2), 5)}}\\right)\\right] = e^{${sh(Math.log(value), 4)}} = ${qv(value, "")}。$$`,
      ),
      check: t(
        `A larger activation energy makes the rate more sensitive: at $${ea / 2}\\ \\mathrm{kJ/mol}$ the same warming would give only $${sh(arrhenius(ea / 2, c1, c2))}$, the square root. ✓`,
        `活化能越大，速率对温度越敏感：若为 $${ea / 2}\\ \\mathrm{kJ/mol}$，同样的升温只给出 $${sh(arrhenius(ea / 2, c1, c2))}$ 倍，即平方根。✓`,
      ),
    };
  },
);

/** fitCases are two temperatures in °C and the factor by which a rate grows between them. */
const fitCases: readonly (readonly [number, number, number])[] = [
  [20, 30, 2],
  [25, 35, 3],
  [0, 20, 10],
  [37, 47, 2.5],
  [100, 120, 4],
  [10, 30, 5],
  [50, 70, 6],
  [20, 40, 8],
  [5, 15, 1.8],
  [200, 250, 20],
  [25, 45, 12],
  [60, 80, 3.5],
];

const activationKP = quantityKP(
  "activation-energy-from-two-rates",
  t("Activation energy from two rates", "由两个速率求活化能"),
  both(
    arrheniusIntro,
    `Take logarithms of the ratio and solve for $E_a$:

$$E_a = \\frac{R\\ln\\frac{k_2}{k_1}}{\\frac{1}{T_1} - \\frac{1}{T_2}}.$$

On an **Arrhenius plot** of $\\ln k$ against $\\frac{1}{T}$ the points fall on a line of slope $-\\frac{E_a}{R}$; this is the two-point version.

> **Watch out.** Natural logarithm, and kelvins in $\\frac{1}{T}$.`,
    `对比值取对数并解出 $E_a$：

$$E_a = \\frac{R\\ln\\frac{k_2}{k_1}}{\\frac{1}{T_1} - \\frac{1}{T_2}}。$$

在 $\\ln k$ 对 $\\frac{1}{T}$ 的**阿伦尼乌斯图**上，各点落在斜率为 $-\\frac{E_a}{R}$ 的直线上；这是两点的版本。

> **注意。** 用自然对数，$\\frac{1}{T}$ 中用开尔文。`,
  ),
  fitCases,
  ([c1, c2, f]) => {
    const inv = 1 / kelvin(c1) - 1 / kelvin(c2);
    const value = (R_GAS * Math.log(f)) / inv / 1000;
    return {
      prompt: t(
        `A reaction runs $${f}$ times as fast at $${c2}\\ ^{\\circ}\\mathrm{C}$ as at $${c1}\\ ^{\\circ}\\mathrm{C}$. What is its activation energy? (${rTex}.)`,
        `某反应在 $${c2}\\ ^{\\circ}\\mathrm{C}$ 时的速率是 $${c1}\\ ^{\\circ}\\mathrm{C}$ 时的 $${f}$ 倍。它的活化能是多少？（${rTex}。）`,
      ),
      answer: value,
      unit: "kJ/mol",
      mistakes: [
        miss((R_GAS * Math.log10(f)) / inv / 1000, "Use the natural logarithm of the ratio.", "要对比值取自然对数。"),
        miss((R_GAS * Math.log(f)) / (1 / (c1 || 1) - 1 / c2) / 1000, "Use kelvins in 1/T.", "1/T 中要用开尔文。"),
        miss((R_GAS * f) / inv / 1000, "Take the logarithm of the ratio of rates.", "要取速率之比的对数。"),
      ],
      reason: t(
        `$\\frac{1}{T_1} - \\frac{1}{T_2} = \\frac{1}{${sh(kelvin(c1), 5)}} - \\frac{1}{${sh(kelvin(c2), 5)}} = ${sh(inv)}\\ \\mathrm{K^{-1}}$, so

$$E_a = \\frac{8.314 \\times \\ln ${f}}{${sh(inv)}} = ${sh(value * 1000)}\\ \\mathrm{J/mol} = ${qv(value, "kJ/mol")}.$$`,
        `$\\frac{1}{T_1} - \\frac{1}{T_2} = \\frac{1}{${sh(kelvin(c1), 5)}} - \\frac{1}{${sh(kelvin(c2), 5)}} = ${sh(inv)}\\ \\mathrm{K^{-1}}$，所以

$$E_a = \\frac{8.314 \\times \\ln ${f}}{${sh(inv)}} = ${sh(value * 1000)}\\ \\mathrm{J/mol} = ${qv(value, "kJ/mol")}。$$`,
      ),
      check: t(
        `Put back: $\\exp\\left[\\frac{${sh(value * 1000)}}{8.314} \\times ${sh(inv)}\\right] = ${sh(Math.exp(((value * 1000) / R_GAS) * inv))}$, the given ratio. ✓`,
        `代回：$\\exp\\left[\\frac{${sh(value * 1000)}}{8.314} \\times ${sh(inv)}\\right] = ${sh(Math.exp(((value * 1000) / R_GAS) * inv))}$，即所给比值。✓`,
      ),
    };
  },
);

/** shelfCases are a food or drug's names in English and Chinese, the activation energy of its spoiling in kJ/mol, the stored and new temperatures in °C and the time it lasts when stored, in h. */
const shelfCases: readonly (readonly [string, string, number, number, number, number])[] = [
  ["Milk", "牛奶", 80, 4, 20, 240],
  ["A vaccine", "一种疫苗", 100, 5, 25, 8760],
  ["Bread", "面包", 50, 20, 30, 96],
  ["A medicine", "一种药品", 90, 25, 40, 17520],
  ["Fresh fish", "鲜鱼", 70, 0, 10, 120],
  ["Orange juice", "橙汁", 60, 4, 25, 336],
  ["A battery's electrolyte", "电池的电解液", 55, 25, 45, 43800],
  ["An enzyme solution", "一种酶溶液", 110, 4, 37, 2160],
  ["Cooked rice", "米饭", 65, 25, 5, 24],
  ["Lettuce", "生菜", 75, 20, 2, 48],
  ["Yoghurt", "酸奶", 85, 30, 4, 12],
  ["A blood sample", "一份血样", 95, 20, 4, 72],
];

const shelfKP = quantityKP(
  "shelf-life-at-another-temperature",
  t("Shelf life at another temperature", "另一温度下的保质期"),
  both(
    arrheniusIntro,
    `A process that takes time $t$ to reach a fixed point, such as spoiling, runs at a rate proportional to $\\frac{1}{t}$. So

$$\\frac{t_2}{t_1} = \\frac{k_1}{k_2} = \\exp\\left[-\\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right].$$

This is why refrigeration works, and why drug makers test stability at raised temperatures to predict shelf lives.

> **Watch out.** A faster rate means a **shorter** time: divide by the rate ratio, do not multiply.`,
    `需要时间 $t$ 才达到某一固定程度（如变质）的过程，其速率与 $\\frac{1}{t}$ 成正比。所以

$$\\frac{t_2}{t_1} = \\frac{k_1}{k_2} = \\exp\\left[-\\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right]。$$

这就是冷藏有效的原因，也是药厂用升温测试稳定性来预测保质期的依据。

> **注意。** 速率越快，时间越**短**：要除以速率之比，不是乘。`,
  ),
  shelfCases,
  ([en, zh, ea, c1, c2, life]) => {
    const ratio = arrhenius(ea, c1, c2);
    const value = life / ratio;
    return {
      prompt: t(
        `${en} lasts $${life}\\ \\mathrm{h}$ at $${c1}\\ ^{\\circ}\\mathrm{C}$, and the reactions that spoil it have an activation energy of $${ea}\\ \\mathrm{kJ/mol}$. How long does it last at $${c2}\\ ^{\\circ}\\mathrm{C}$? (${rTex}.)`,
        `${zh}在 $${c1}\\ ^{\\circ}\\mathrm{C}$ 下可保存 $${life}\\ \\mathrm{h}$，使其变质的反应活化能为 $${ea}\\ \\mathrm{kJ/mol}$。在 $${c2}\\ ^{\\circ}\\mathrm{C}$ 下能保存多久？（${rTex}。）`,
      ),
      answer: value,
      unit: "h",
      mistakes: [
        miss(life * ratio, "A faster rate means a shorter time: divide by the rate ratio.", "速率越快时间越短：要除以速率之比。"),
        miss(
          life * (kelvin(c1) / kelvin(c2)),
          "The rate depends exponentially on temperature, not in proportion.",
          "速率随温度按指数变化，不是成正比。",
        ),
        miss(life / Math.exp(((ea * 1000) / R_GAS) * (1 / (c1 || 1) - 1 / (c2 || 1))), "Use kelvins in 1/T.", "1/T 中要用开尔文。"),
      ],
      reason: t(
        `The rate changes by $\\exp\\left[\\frac{${ea * 1000}}{8.314}\\left(\\frac{1}{${sh(kelvin(c1), 5)}} - \\frac{1}{${sh(kelvin(c2), 5)}}\\right)\\right] = ${sh(ratio)}$, so

$$t_2 = \\frac{${life}}{${sh(ratio)}} = ${qv(value, "h")}.$$`,
        `速率变为原来的 $\\exp\\left[\\frac{${ea * 1000}}{8.314}\\left(\\frac{1}{${sh(kelvin(c1), 5)}} - \\frac{1}{${sh(kelvin(c2), 5)}}\\right)\\right] = ${sh(ratio)}$ 倍，所以

$$t_2 = \\frac{${life}}{${sh(ratio)}} = ${qv(value, "h")}。$$`,
      ),
      check: t(
        `${c2 > c1 ? "Warmer, so it spoils sooner" : "Colder, so it keeps longer"}: $${sh(value)}\\ \\mathrm{h}$ against $${life}\\ \\mathrm{h}$. ✓`,
        `${c2 > c1 ? "温度更高，变质更快" : "温度更低，保存更久"}：$${sh(value)}\\ \\mathrm{h}$ 对比 $${life}\\ \\mathrm{h}$。✓`,
      ),
    };
  },
);

/** arrheniusRates teaches the Boltzmann factor in chemistry: how rates grow with temperature, activation energies and shelf lives. */
export const arrheniusRates: TopicDef = {
  id: "arrhenius-rates-and-activation-energy",
  title: t("Arrhenius Rates and Activation Energy", "阿伦尼乌斯速率与活化能"),
  summary: t(
    "Use the Boltzmann factor in the Arrhenius law k = A e^(−E_a/RT): find how much a rate grows on warming, an activation energy from two rates, and a shelf life at another temperature.",
    "在阿伦尼乌斯定律 k = A e^(−E_a/RT) 中运用玻尔兹曼因子：求升温时速率增大的倍数、由两个速率求活化能，以及另一温度下的保质期。",
  ),
  strand: "thermal",
  prerequisites: ["boltzmann-factor-and-partition-function"],
  encompasses: [],
  intro: t(
    `Milk keeps for days in the fridge and sours in hours on a summer table. Fireflies flash faster on warm nights, and crickets chirp faster too. A few degrees make a large difference because chemical reactions need an energetic collision, and the Boltzmann factor makes those rare and steeply temperature-dependent.

Svante Arrhenius wrote the law in 1889. It sets cooking times, shelf lives, the stability of medicines and the ageing of batteries.

In this lesson you find how much a rate grows on warming, an activation energy from two measured rates, and a shelf life at another temperature.`,
    `牛奶在冰箱里能放几天，放在夏天的桌上几小时就酸了。萤火虫在温暖的夜晚闪得更快，蟋蟀也叫得更快。几度的温差影响这么大，是因为化学反应需要高能碰撞，而玻尔兹曼因子使这种碰撞稀少，并且对温度极为敏感。

斯万特·阿伦尼乌斯在 1889 年写下了这条定律。它决定烹饪时间、保质期、药品的稳定性和电池的老化。

这节课求升温时速率增大的倍数、由两个测得的速率求活化能，以及另一温度下的保质期。`,
  ),
  knowledgePoints: [rateRatioKP, activationKP, shelfKP],
};

// Sedimentation and centrifuges

const sedimentIntro = t(
  `In equilibrium at temperature $T$, the chance of finding a particle where its potential energy is $U$ goes as the Boltzmann factor $e^{-U/kT}$. That gives two cases of one law:

- Small particles in a liquid feel gravity reduced by buoyancy, $U = m_{\\mathrm{eff}}gz$ with $m_{\\mathrm{eff}} = V(\\rho_p - \\rho_f)$, so their concentration falls with height as $e^{-z/h}$, with **sedimentation height** $h = \\frac{kT}{m_{\\mathrm{eff}}g}$.
- In a centrifuge spinning at $\\omega$, the centrifugal potential is $U = -\\frac{1}{2}m\\omega^{2}r^{2}$, so heavier molecules crowd towards the wall: per mole, $\\frac{n(r)}{n(0)} = \\exp\\frac{M\\omega^{2}r^{2}}{2RT}$.`,
  `温度为 $T$ 的平衡态中，在势能为 $U$ 处找到粒子的概率正比于玻尔兹曼因子 $e^{-U/kT}$。由此得到同一规律的两种情形：

- 液体中的小颗粒受到被浮力削弱的重力，$U = m_{\\mathrm{eff}}gz$，$m_{\\mathrm{eff}} = V(\\rho_p - \\rho_f)$，所以浓度随高度按 $e^{-z/h}$ 减小，**沉降高度** $h = \\frac{kT}{m_{\\mathrm{eff}}g}$。
- 在以 $\\omega$ 旋转的离心机中，离心势能为 $U = -\\frac{1}{2}m\\omega^{2}r^{2}$，所以较重的分子聚向器壁：按摩尔计，$\\frac{n(r)}{n(0)} = \\exp\\frac{M\\omega^{2}r^{2}}{2RT}$。`,
);

/** sedimentCases are a sphere's radius in µm, its density in kg/m³ and the temperature in K, suspended in water of density 1000 kg/m³. */
const sedimentCases: readonly (readonly [number, number, number])[] = [
  [0.2, 1050, 293],
  [0.1, 1200, 293],
  [0.5, 1050, 300],
  [0.21, 1206, 290],
  [0.05, 2000, 293],
  [0.3, 1100, 310],
  [1, 1020, 293],
  [0.15, 1500, 288],
  [0.4, 1030, 298],
  [0.08, 2650, 293],
  [0.25, 1060, 280],
  [0.6, 1010, 300],
];

/** G_SED is the acceleration of free fall in m/s² used for sedimentation. */
const G_SED = 9.8;

const sedimentKP = quantityKP(
  "sedimentation-height-of-a-suspension",
  t("The sedimentation height of a suspension", "悬浮液的沉降高度"),
  both(
    sedimentIntro,
    `For spheres of radius $a$,

$$h = \\frac{kT}{\\frac{4}{3}\\pi a^{3}(\\rho_p - \\rho_f)g}.$$

Perrin measured such heights in 1908 for resin spheres in water, and from them got Boltzmann's constant and Avogadro's number.

> **Watch out.** Use the density **difference**: buoyancy cancels most of the weight. And cube the radius, not the diameter.`,
    `对半径为 $a$ 的小球，

$$h = \\frac{kT}{\\frac{4}{3}\\pi a^{3}(\\rho_p - \\rho_f)g}。$$

佩兰在 1908 年测量了水中树脂小球的这一高度，并由此得到玻尔兹曼常量和阿伏伽德罗常数。

> **注意。** 要用密度**差**：浮力抵消了大部分重量。还要用半径而不是直径的立方。`,
  ),
  sedimentCases,
  ([a, rho, temp]) => {
    const vol = (4 / 3) * Math.PI * (a * 1e-6) ** 3;
    const value = ((K_B * temp) / (vol * (rho - 1000) * G_SED)) * 1e6;
    return {
      prompt: t(
        `Spheres of radius $${a}\\ \\mathrm{\\mu m}$ and density $${rho}\\ \\mathrm{kg/m^3}$ are suspended in water ($1000\\ \\mathrm{kg/m^3}$) at $${temp}\\ \\mathrm{K}$. Over what height does their concentration fall by a factor of $e$? ($k = 1.381 \\times 10^{-23}\\ \\mathrm{J/K}$, $g = 9.8\\ \\mathrm{m/s^2}$.)`,
        `半径 $${a}\\ \\mathrm{\\mu m}$、密度 $${rho}\\ \\mathrm{kg/m^3}$ 的小球悬浮在 $${temp}\\ \\mathrm{K}$ 的水（$1000\\ \\mathrm{kg/m^3}$）中。它们的浓度在多大高度内减小为 $\\frac{1}{e}$？（$k = 1.381 \\times 10^{-23}\\ \\mathrm{J/K}$，$g = 9.8\\ \\mathrm{m/s^2}$。）`,
      ),
      answer: value,
      unit: "µm",
      mistakes: [
        miss(
          ((K_B * temp) / (vol * rho * G_SED)) * 1e6,
          "Buoyancy cancels most of the weight: use ρ_p − ρ_f.",
          "浮力抵消了大部分重量：要用 ρ_p − ρ_f。",
        ),
        miss(value / 8, "a is the radius: cube the radius, not the diameter.", "a 是半径：要对半径而不是直径取立方。"),
        miss(
          ((K_B * temp) / ((a * 1e-6) ** 3 * (rho - 1000) * G_SED)) * 1e6,
          "The volume of a sphere is (4/3)πa³.",
          "球的体积是 (4/3)πa³。",
        ),
      ],
      reason: t(
        `$m_{\\mathrm{eff}} = \\frac{4}{3}\\pi(${a} \\times 10^{-6})^{3} \\times ${rho - 1000} = ${sh(vol * (rho - 1000))}\\ \\mathrm{kg}$, so

$$h = \\frac{1.381 \\times 10^{-23} \\times ${temp}}{${sh(vol * (rho - 1000))} \\times 9.8} = ${sh(value * 1e-6)}\\ \\mathrm{m} = ${qv(value, "µm")}.$$`,
        `$m_{\\mathrm{eff}} = \\frac{4}{3}\\pi(${a} \\times 10^{-6})^{3} \\times ${rho - 1000} = ${sh(vol * (rho - 1000))}\\ \\mathrm{kg}$，所以

$$h = \\frac{1.381 \\times 10^{-23} \\times ${temp}}{${sh(vol * (rho - 1000))} \\times 9.8} = ${sh(value * 1e-6)}\\ \\mathrm{m} = ${qv(value, "µm")}。$$`,
      ),
      check: t(
        `Lifting one sphere through $h$ against its effective weight takes $m_{\\mathrm{eff}}gh = ${sh(vol * (rho - 1000) * G_SED * value * 1e-6)}\\ \\mathrm{J}$, which is $kT$. Large or dense particles settle in a thin layer; small ones stay spread. ✓`,
        `把一个小球克服有效重量提升 $h$ 需要 $m_{\\mathrm{eff}}gh = ${sh(vol * (rho - 1000) * G_SED * value * 1e-6)}\\ \\mathrm{J}$，正是 $kT$。大或密的颗粒沉在薄层中，小颗粒则保持分散。✓`,
      ),
    };
  },
);

/** spinGasCases are a gas's names in English and Chinese, its molar mass in kg/mol, the speed of the wall in m/s and the temperature in K. */
const spinGasCases: readonly (readonly [string, string, number, number, number])[] = [
  ["uranium hexafluoride", "六氟化铀", 0.352, 500, 300],
  ["xenon", "氙气", 0.1313, 600, 300],
  ["sulfur hexafluoride", "六氟化硫", 0.146, 400, 293],
  ["krypton", "氪气", 0.0838, 700, 300],
  ["carbon dioxide", "二氧化碳", 0.044, 600, 280],
  ["argon", "氩气", 0.0399, 800, 300],
  ["uranium hexafluoride", "六氟化铀", 0.352, 600, 320],
  ["xenon", "氙气", 0.1313, 400, 250],
  ["tungsten hexafluoride", "六氟化钨", 0.298, 450, 300],
  ["nitrogen", "氮气", 0.028, 900, 300],
  ["sulfur hexafluoride", "六氟化硫", 0.146, 550, 310],
  ["krypton", "氪气", 0.0838, 500, 290],
];

const centrifugeKP = quantityKP(
  "pressure-ratio-in-a-gas-centrifuge",
  t("The pressure ratio in a gas centrifuge", "气体离心机中的压强比"),
  both(
    sedimentIntro,
    `At the wall, $\\omega r = v$, the wall's speed, so the pressure at the wall compared with the axis is

$$\\frac{P_{\\mathrm{wall}}}{P_{\\mathrm{axis}}} = \\exp\\frac{Mv^{2}}{2RT}.$$

The exponent is the molecule's kinetic energy at the wall's speed over $kT$.

> **Watch out.** The centrifugal potential is $\\frac{1}{2}m\\omega^{2}r^{2}$, with the $\\frac{1}{2}$, and $M$ is in kg/mol.`,
    `器壁处 $\\omega r = v$ 即器壁的速率，所以器壁处与轴线处的压强之比为

$$\\frac{P_{\\mathrm{wall}}}{P_{\\mathrm{axis}}} = \\exp\\frac{Mv^{2}}{2RT}。$$

指数是分子以器壁速率运动的动能与 $kT$ 之比。

> **注意。** 离心势能是 $\\frac{1}{2}m\\omega^{2}r^{2}$，有 $\\frac{1}{2}$；$M$ 用 kg/mol。`,
  ),
  spinGasCases,
  ([en, zh, molar, v, temp]) => {
    const expo = (molar * v * v) / (2 * R_GAS * temp);
    const value = Math.exp(expo);
    return {
      prompt: t(
        `A centrifuge filled with ${en} ($M = ${molar}\\ \\mathrm{kg/mol}$) at $${temp}\\ \\mathrm{K}$ spins so that its wall moves at $${v}\\ \\mathrm{m/s}$. How many times the pressure on the axis is the pressure at the wall? (${rTex}.)`,
        `一台装有${zh}（$M = ${molar}\\ \\mathrm{kg/mol}$）的离心机温度为 $${temp}\\ \\mathrm{K}$，转动时器壁的速率为 $${v}\\ \\mathrm{m/s}$。器壁处的压强是轴线处的多少倍？（${rTex}。）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(Math.exp(2 * expo), "The centrifugal potential is ½mω²r²: keep the ½.", "离心势能是 ½mω²r²：要保留 ½。"),
        miss(1 + expo, "The ratio is the exponential of Mv²/(2RT), not 1 plus it.", "比值是 Mv²/(2RT) 的指数函数，不是 1 加上它。"),
        miss(Math.exp(expo / 2), "The exponent is Mv²/(2RT), with v the wall's speed.", "指数是 Mv²/(2RT)，v 是器壁的速率。"),
      ],
      reason: t(
        `$$\\frac{Mv^{2}}{2RT} = \\frac{${molar} \\times ${v}^{2}}{2 \\times 8.314 \\times ${temp}} = ${sh(expo, 4)},$$

so the ratio is $e^{${sh(expo, 4)}} = ${qv(value, "")}$.`,
        `$$\\frac{Mv^{2}}{2RT} = \\frac{${molar} \\times ${v}^{2}}{2 \\times 8.314 \\times ${temp}} = ${sh(expo, 4)}，$$

所以比值为 $e^{${sh(expo, 4)}} = ${qv(value, "")}$。`,
      ),
      check: t(
        `The typical speed of the molecules, $\\sqrt{\\frac{2RT}{M}} = ${sh(Math.sqrt((2 * R_GAS * temp) / molar))}\\ \\mathrm{m/s}$, is ${v > Math.sqrt((2 * R_GAS * temp) / molar) ? "slower" : "faster"} than the wall, so the gas is ${expo > 1 ? "strongly" : "only mildly"} crowded outwards. ✓`,
        `分子的典型速率 $\\sqrt{\\frac{2RT}{M}} = ${sh(Math.sqrt((2 * R_GAS * temp) / molar))}\\ \\mathrm{m/s}$ ${v > Math.sqrt((2 * R_GAS * temp) / molar) ? "低于" : "高于"}器壁速率，所以气体被${expo > 1 ? "强烈地" : "只是轻微地"}挤向外侧。✓`,
      ),
    };
  },
);

/** isotopeCases are the speed of a centrifuge's wall in m/s and the temperature in K. */
const isotopeCases: readonly (readonly [number, number])[] = [
  [500, 300],
  [600, 300],
  [700, 320],
  [400, 290],
  [800, 330],
  [550, 310],
  [650, 300],
  [450, 300],
  [750, 340],
  [900, 350],
  [350, 280],
  [1000, 360],
];

const isotopeKP = quantityKP(
  "isotope-separation-in-a-centrifuge",
  t("Isotope separation in a centrifuge", "离心机中的同位素分离"),
  both(
    sedimentIntro,
    `Two isotopes of molar masses $M_1 < M_2$ each follow their own Boltzmann law, so the ratio of light to heavy at the axis, compared with at the wall, is improved by the **separation factor**

$$\\alpha = \\exp\\frac{(M_2 - M_1)v^{2}}{2RT}.$$

For uranium hexafluoride, $^{235}\\mathrm{UF_6}$ and $^{238}\\mathrm{UF_6}$ differ by $0.003\\ \\mathrm{kg/mol}$. Unlike effusion, whose factor is fixed at $\\sqrt{\\frac{352}{349}} = 1.0043$, a faster centrifuge separates better.

> **Watch out.** Only the **difference** of molar masses enters.`,
    `摩尔质量为 $M_1 < M_2$ 的两种同位素各自服从玻尔兹曼规律，所以轴线处轻、重同位素之比与器壁处相比，提高了**分离因子**

$$\\alpha = \\exp\\frac{(M_2 - M_1)v^{2}}{2RT}。$$

对六氟化铀，$^{235}\\mathrm{UF_6}$ 与 $^{238}\\mathrm{UF_6}$ 的摩尔质量相差 $0.003\\ \\mathrm{kg/mol}$。与因子固定为 $\\sqrt{\\frac{352}{349}} = 1.0043$ 的泻流法不同，离心机转得越快分离越好。

> **注意。** 只有摩尔质量之**差**进入公式。`,
  ),
  isotopeCases,
  ([v, temp]) => {
    const expo = (0.003 * v * v) / (2 * R_GAS * temp);
    const value = Math.exp(expo);
    return {
      prompt: t(
        `A centrifuge separating uranium hexafluoride at $${temp}\\ \\mathrm{K}$ has a wall speed of $${v}\\ \\mathrm{m/s}$. What is its separation factor between $^{235}\\mathrm{UF_6}$ and $^{238}\\mathrm{UF_6}$, whose molar masses differ by $0.003\\ \\mathrm{kg/mol}$? (${rTex}.)`,
        `一台在 $${temp}\\ \\mathrm{K}$ 下分离六氟化铀的离心机，器壁速率为 $${v}\\ \\mathrm{m/s}$。$^{235}\\mathrm{UF_6}$ 与 $^{238}\\mathrm{UF_6}$ 的摩尔质量相差 $0.003\\ \\mathrm{kg/mol}$，它的分离因子是多少？（${rTex}。）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          Math.sqrt(352 / 349),
          "That is the factor for effusion; a centrifuge's depends on its speed.",
          "这是泻流法的因子；离心机的因子取决于转速。",
        ),
        miss(Math.exp(2 * expo), "The centrifugal potential is ½mω²r²: keep the ½.", "离心势能是 ½mω²r²：要保留 ½。"),
        miss(
          Math.exp((0.352 * v * v) / (2 * R_GAS * temp)),
          "Only the difference of molar masses enters the separation factor.",
          "分离因子中只出现摩尔质量之差。",
        ),
      ],
      reason: t(
        `$$\\frac{\\Delta M\\,v^{2}}{2RT} = \\frac{0.003 \\times ${v}^{2}}{2 \\times 8.314 \\times ${temp}} = ${sh(expo, 4)},$$

so $\\alpha = e^{${sh(expo, 4)}} = ${qv(value, "", 4)}$.`,
        `$$\\frac{\\Delta M\\,v^{2}}{2RT} = \\frac{0.003 \\times ${v}^{2}}{2 \\times 8.314 \\times ${temp}} = ${sh(expo, 4)}，$$

所以 $\\alpha = e^{${sh(expo, 4)}} = ${qv(value, "", 4)}$。`,
      ),
      check: t(
        `One stage enriches by $${sh((value - 1) * 100)}\\%$, against $0.43\\%$ for one stage of effusion; that is why centrifuges replaced diffusion plants. ✓`,
        `一级富集 $${sh((value - 1) * 100)}\\%$，而泻流法一级只有 $0.43\\%$；所以离心机取代了扩散工厂。✓`,
      ),
    };
  },
);

/** sedimentationAndCentrifuges teaches the Boltzmann factor in a gravitational or centrifugal field: sedimentation, gas centrifuges and isotope separation. */
export const sedimentationAndCentrifuges: TopicDef = {
  id: "sedimentation-and-centrifuges",
  title: t("Sedimentation and Centrifuges", "沉降与离心机"),
  summary: t(
    "Apply the Boltzmann factor to particles in gravity and in a spinning centrifuge: find the sedimentation height kT/(m_eff g), the pressure ratio exp(Mv²/2RT) in a gas centrifuge, and its separation factor for isotopes.",
    "把玻尔兹曼因子用于重力场和旋转离心机中的粒子：求沉降高度 kT/(m_eff g)、气体离心机中的压强比 exp(Mv²/2RT)，以及它对同位素的分离因子。",
  ),
  strand: "thermal",
  prerequisites: ["exponential-atmosphere"],
  encompasses: [],
  intro: t(
    `Fine mud stays clouded in a glass of water while sand sinks at once. Both feel gravity, but tiny particles are also kicked about by the water's molecules, and the Boltzmann factor decides how high the kicks can hold them.

Spin the sample and the same law works with a far stronger field. Ultracentrifuges sort proteins by mass, and gas centrifuges enrich uranium by exploiting a one-percent difference in the mass of its molecules.

In this lesson you find the sedimentation height of a suspension, the pressure ratio in a gas centrifuge and its separation factor for isotopes.`,
    `细泥在一杯水中长时间浑浊，沙子却立即沉底。二者都受重力，但微小颗粒还受到水分子的不断撞击，玻尔兹曼因子决定这些撞击能把它们托到多高。

让样品旋转，同一规律在强得多的场中起作用。超速离心机按质量分离蛋白质，气体离心机利用铀分子质量约百分之一的差别来浓缩铀。

这节课求悬浮液的沉降高度、气体离心机中的压强比，以及它对同位素的分离因子。`,
  ),
  knowledgePoints: [sedimentKP, centrifugeKP, isotopeKP],
};

// Effusion

const effusionIntro = t(
  `Molecules of a gas at number density $n$ strike each unit area of a wall at the rate

$$\\Phi = \\frac{1}{4}n\\bar v, \\qquad \\bar v = \\sqrt{\\frac{8RT}{\\pi M}}.$$

If the wall has a hole smaller than the mean free path, molecules leave through it one by one without any flow of the gas as a whole: **effusion**. Faster molecules hit the hole more often, so effusing gas favours light molecules and fast ones.`,
  `数密度为 $n$ 的气体分子撞击器壁单位面积的速率为

$$\\Phi = \\frac{1}{4}n\\bar v, \\qquad \\bar v = \\sqrt{\\frac{8RT}{\\pi M}}。$$

如果器壁上有比平均自由程还小的孔，分子就一个个地从孔中跑出，气体并没有整体流动：这就是**泻流**。速率快的分子更常撞到孔上，所以泻出的气体偏向轻分子和快分子。`,
);

/** leakCases are a gas's names in English and Chinese, its molar mass in kg/mol, the vessel's volume in L, the hole's area in mm² and the temperature in K. */
const leakCases: readonly (readonly [string, string, number, number, number, number])[] = [
  ["helium", "氦气", 0.004, 1, 0.01, 300],
  ["nitrogen", "氮气", 0.028, 2, 0.01, 300],
  ["argon", "氩气", 0.04, 0.5, 0.005, 293],
  ["hydrogen", "氢气", 0.002, 5, 0.02, 300],
  ["oxygen", "氧气", 0.032, 1, 0.002, 280],
  ["carbon dioxide", "二氧化碳", 0.044, 3, 0.01, 310],
  ["neon", "氖气", 0.0202, 0.2, 0.001, 300],
  ["xenon", "氙气", 0.1313, 1, 0.02, 300],
  ["methane", "甲烷", 0.016, 10, 0.05, 290],
  ["helium", "氦气", 0.004, 0.1, 0.0005, 77],
  ["nitrogen", "氮气", 0.028, 20, 0.1, 350],
  ["krypton", "氪气", 0.0838, 2, 0.003, 300],
];

const leakKP = quantityKP(
  "half-life-of-a-leaking-vessel",
  t("The half-life of a leaking vessel", "漏气容器的半衰期"),
  both(
    effusionIntro,
    `For a vessel of volume $V$ with a hole of area $A$, $\\frac{dN}{dt} = -\\frac{1}{4}\\frac{N}{V}\\bar vA$, so the number of molecules, and the pressure, decay exponentially with time constant

$$\\tau = \\frac{4V}{A\\bar v},$$

and fall to half in $t_{1/2} = \\tau\\ln 2$.

> **Watch out.** The factor $\\frac{1}{4}$ in the flux: not every molecule moves towards the wall, and those that do strike it at a slant.`,
    `体积为 $V$、开有面积为 $A$ 的小孔的容器，$\\frac{dN}{dt} = -\\frac{1}{4}\\frac{N}{V}\\bar vA$，所以分子数和压强随时间指数衰减，时间常数为

$$\\tau = \\frac{4V}{A\\bar v}，$$

在 $t_{1/2} = \\tau\\ln 2$ 内减半。

> **注意。** 通量中有因子 $\\frac{1}{4}$：并非每个分子都朝器壁运动，朝器壁运动的也是斜着撞上去。`,
  ),
  leakCases,
  ([en, zh, molar, litres, mm2, temp]) => {
    const vbar = Math.sqrt((8 * R_GAS * temp) / (Math.PI * molar));
    const tau = (4 * litres * 1e-3) / (mm2 * 1e-6 * vbar);
    const value = (tau * Math.LN2) / 60;
    return {
      prompt: t(
        `A $${litres}\\ \\mathrm{L}$ vessel of ${en} at $${temp}\\ \\mathrm{K}$ leaks through a pinhole of area $${mm2}\\ \\mathrm{mm^2}$, small compared with the mean free path. How long does the pressure take to fall to half, in minutes? (${rTex}.)`,
        `一个 $${litres}\\ \\mathrm{L}$ 的容器装有 $${temp}\\ \\mathrm{K}$ 的${zh}，通过面积 $${mm2}\\ \\mathrm{mm^2}$ 的针孔漏气，孔远小于平均自由程。压强降到一半需要多少分钟？（${rTex}。）`,
      ),
      answer: value,
      unit: "min",
      mistakes: [
        miss(tau / 60, "That is the time constant τ; the half-life is τ ln 2.", "这是时间常数 τ；半衰期是 τ ln 2。"),
        miss((tau * Math.LN2) / 240, "The flux is ¼ n v̄ A, so τ = 4V/(A v̄).", "通量是 ¼ n v̄ A，所以 τ = 4V/(A v̄)。"),
        miss(
          (((4 * litres * 1e-3) / (mm2 * 1e-6 * Math.sqrt((3 * R_GAS * temp) / molar))) * Math.LN2) / 60,
          "Use the mean speed √(8RT/πM), not the rms speed.",
          "要用平均速率 √(8RT/πM)，不是方均根速率。",
        ),
      ],
      reason: t(
        `$\\bar v = \\sqrt{\\frac{8 \\times 8.314 \\times ${temp}}{\\pi \\times ${molar}}} = ${sh(vbar)}\\ \\mathrm{m/s}$, so

$$\\tau = \\frac{4 \\times ${litres} \\times 10^{-3}}{${mm2} \\times 10^{-6} \\times ${sh(vbar)}} = ${sh(tau)}\\ \\mathrm{s},$$

and $t_{1/2} = \\tau\\ln 2 = ${sh(tau * Math.LN2)}\\ \\mathrm{s} = ${qv(value, "min")}$.`,
        `$\\bar v = \\sqrt{\\frac{8 \\times 8.314 \\times ${temp}}{\\pi \\times ${molar}}} = ${sh(vbar)}\\ \\mathrm{m/s}$，所以

$$\\tau = \\frac{4 \\times ${litres} \\times 10^{-3}}{${mm2} \\times 10^{-6} \\times ${sh(vbar)}} = ${sh(tau)}\\ \\mathrm{s}，$$

$t_{1/2} = \\tau\\ln 2 = ${sh(tau * Math.LN2)}\\ \\mathrm{s} = ${qv(value, "min")}$。`,
      ),
      check: t(
        `The time does not depend on the starting pressure, only on the vessel, the hole and $\\bar v$; a light gas such as helium leaks out faster. ✓`,
        `时间与初始压强无关，只取决于容器、小孔和 $\\bar v$；氦这样的轻气体漏得更快。✓`,
      ),
    };
  },
);

/** grahamCases are two gases' names in English and Chinese with their molar masses in g/mol. */
const grahamCases: readonly (readonly [string, string, number, string, string, number])[] = [
  ["hydrogen", "氢气", 2.016, "oxygen", "氧气", 32],
  ["helium", "氦气", 4.003, "argon", "氩气", 39.95],
  ["neon", "氖气", 20.18, "argon", "氩气", 39.95],
  ["nitrogen", "氮气", 28.01, "oxygen", "氧气", 32],
  ["methane", "甲烷", 16.04, "carbon dioxide", "二氧化碳", 44.01],
  ["hydrogen", "氢气", 2.016, "deuterium", "氘气", 4.028],
  ["hydrogen", "氢气", 2.016, "carbon dioxide", "二氧化碳", 44.01],
  ["helium", "氦气", 4.003, "nitrogen", "氮气", 28.01],
  ["ammonia", "氨气", 17.03, "hydrogen chloride", "氯化氢", 36.46],
  ["carbon monoxide", "一氧化碳", 28.01, "carbon dioxide", "二氧化碳", 44.01],
  ["water vapour", "水蒸气", 18.02, "heavy water vapour", "重水蒸气", 20.03],
  ["xenon", "氙气", 131.3, "krypton", "氪气", 83.8],
];

const grahamKP = quantityKP(
  "grahams-law-of-effusion",
  t("Graham's law of effusion", "格雷厄姆泻流定律"),
  both(
    effusionIntro,
    `At the same temperature and number density, two gases effuse at rates in proportion to their mean speeds, so

$$\\frac{\\Phi_1}{\\Phi_2} = \\sqrt{\\frac{M_2}{M_1}}.$$

Graham found this by experiment in 1846. It enriched uranium for decades: each stage of effusion through porous barriers enriches $^{235}\\mathrm{UF_6}$ by $0.43\\%$, so thousands of stages were needed.

> **Watch out.** The **lighter** gas effuses faster: its molar mass goes in the denominator of the square root.`,
    `在相同温度和数密度下，两种气体的泻流速率与平均速率成正比，所以

$$\\frac{\\Phi_1}{\\Phi_2} = \\sqrt{\\frac{M_2}{M_1}}。$$

格雷厄姆在 1846 年由实验发现了这一点。它曾用于浓缩铀数十年：通过多孔膜的每一级泻流只能使 $^{235}\\mathrm{UF_6}$ 富集 $0.43\\%$，所以需要成千上万级。

> **注意。** **较轻**的气体泻流更快：它的摩尔质量在平方根的分母上。`,
  ),
  grahamCases,
  ([en1, zh1, m1, en2, zh2, m2]) => {
    const value = Math.sqrt(m2 / m1);
    return {
      prompt: t(
        `Equal amounts of ${en1} ($${m1}\\ \\mathrm{g/mol}$) and ${en2} ($${m2}\\ \\mathrm{g/mol}$) at the same temperature effuse through the same pinhole. How many times as fast does the ${en1} escape as the ${en2}?`,
        `等量的${zh1}（$${m1}\\ \\mathrm{g/mol}$）和${zh2}（$${m2}\\ \\mathrm{g/mol}$）在相同温度下通过同一针孔泻流。${zh1}逃逸的速率是${zh2}的多少倍？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          m2 / m1,
          "The rate goes as the mean speed, which goes as 1/√M: take the square root.",
          "速率与平均速率成正比，而平均速率正比于 1/√M：要开平方。",
        ),
        miss(Math.sqrt(m1 / m2), "The lighter gas is faster: Φ₁/Φ₂ = √(M₂/M₁).", "较轻的气体更快：Φ₁/Φ₂ = √(M₂/M₁)。"),
        miss((m2 / m1) ** 0.25, "Speeds go as 1/√M, so the ratio is √(M₂/M₁).", "速率正比于 1/√M，所以比值是 √(M₂/M₁)。"),
      ],
      reason: t(
        `$$\\frac{\\Phi_1}{\\Phi_2} = \\sqrt{\\frac{${m2}}{${m1}}} = ${qv(value, "", 4)}.$$`,
        `$$\\frac{\\Phi_1}{\\Phi_2} = \\sqrt{\\frac{${m2}}{${m1}}} = ${qv(value, "", 4)}。$$`,
      ),
      check: t(
        `${m1 < m2 ? "The lighter gas escapes faster, so the ratio is above 1." : "The first gas is the heavier, so the ratio is below 1."} ✓`,
        `${m1 < m2 ? "较轻的气体逃逸得更快，所以比值大于 1。" : "第一种气体较重，所以比值小于 1。"}✓`,
      ),
    };
  },
);

/** beamTemps are temperatures of an oven in K. */
const beamTemps: readonly number[] = [300, 77, 500, 1000, 1500, 200, 4.2, 700, 2000, 350, 20, 1200];

const beamKP = quantityKP(
  "mean-energy-of-effusing-molecules",
  t("The mean energy of effusing molecules", "泻流分子的平均能量"),
  both(
    effusionIntro,
    `Fast molecules reach the hole more often, in proportion to their speed, so the stream leaving the hole is weighted by an extra factor of $v$. Its mean kinetic energy is

$$\\bar E_{\\mathrm{beam}} = 2kT,$$

more than the $\\frac{3}{2}kT$ of the gas inside, which therefore cools as it leaks. Atomic beams for spectroscopy and atomic clocks come from such ovens.

> **Watch out.** It is $2kT$, not $\\frac{3}{2}kT$: the beam is not a fair sample of the gas.`,
    `快分子到达孔的机会更多，与速率成正比，所以从孔中出来的束流多了一个因子 $v$ 的权重。它的平均动能为

$$\\bar E_{\\mathrm{beam}} = 2kT，$$

大于容器内气体的 $\\frac{3}{2}kT$，所以容器内的气体在漏气时会冷却。光谱学和原子钟用的原子束就来自这样的炉子。

> **注意。** 是 $2kT$，不是 $\\frac{3}{2}kT$：束流不是气体的公平样本。`,
  ),
  beamTemps,
  (temp) => {
    const value = 2 * K_EV * temp * 1000;
    return {
      prompt: t(
        `An oven at $${temp}\\ \\mathrm{K}$ lets atoms effuse through a small hole to form a beam. What is the mean kinetic energy of the atoms in the beam, in meV? (${kEvTex}.)`,
        `温度为 $${temp}\\ \\mathrm{K}$ 的炉子让原子从小孔泻流出来形成原子束。束中原子的平均动能是多少 meV？（${kEvTex}。）`,
      ),
      answer: value,
      unit: "meV",
      mistakes: [
        miss(
          1.5 * K_EV * temp * 1000,
          "That is the mean in the oven; the beam favours fast atoms and carries 2kT.",
          "这是炉内的平均值；束流偏向快原子，平均为 2kT。",
        ),
        miss(K_EV * temp * 1000, "The beam's mean energy is 2kT.", "束流的平均能量是 2kT。"),
        miss(2 * K_EV * temp, "Turn eV into meV.", "要把 eV 换成 meV。"),
      ],
      reason: t(
        `$$\\bar E_{\\mathrm{beam}} = 2kT = 2 \\times 8.617 \\times 10^{-5} \\times ${temp} = ${sh(value / 1000)}\\ \\mathrm{eV} = ${qv(value, "meV")}.$$`,
        `$$\\bar E_{\\mathrm{beam}} = 2kT = 2 \\times 8.617 \\times 10^{-5} \\times ${temp} = ${sh(value / 1000)}\\ \\mathrm{eV} = ${qv(value, "meV")}。$$`,
      ),
      check: t(
        `It is $\\frac{4}{3}$ of the oven's mean, $\\frac{3}{2}kT = ${sh(1.5 * K_EV * temp * 1000)}\\ \\mathrm{meV}$. ✓`,
        `它是炉内平均值 $\\frac{3}{2}kT = ${sh(1.5 * K_EV * temp * 1000)}\\ \\mathrm{meV}$ 的 $\\frac{4}{3}$ 倍。✓`,
      ),
    };
  },
);

/** effusion teaches gas escaping through a small hole: leak rates, Graham's law and the energy of a molecular beam. */
export const effusion: TopicDef = {
  id: "effusion-and-molecular-beams",
  title: t("Effusion and Molecular Beams", "泻流与分子束"),
  summary: t(
    "Use the flux ¼nv̄ of molecules onto a wall to find how fast a vessel leaks through a pinhole, the ratio √(M₂/M₁) of Graham's law, and the mean energy 2kT of an effusing beam.",
    "用分子撞击器壁的通量 ¼nv̄ 求容器通过针孔漏气的快慢、格雷厄姆定律的比值 √(M₂/M₁)，以及泻流束的平均能量 2kT。",
  ),
  strand: "thermal",
  prerequisites: ["mean-free-path"],
  encompasses: [],
  intro: t(
    `A helium balloon goes limp in a day while an air balloon lasts a week. Helium atoms are light and fast, so they find the tiny pores in the rubber more often.

When a hole is smaller than the mean free path, molecules leave through it one at a time, and the rate depends on how often they hit it. That simple count explains leak rates in vacuum systems, separated the isotopes of uranium for the first atomic reactors, and makes the atomic beams of atomic clocks.

In this lesson you find how fast a vessel leaks, the ratio of Graham's law, and the energy of an effusing beam.`,
    `氦气球一天就瘪了，充空气的气球却能撑一周。氦原子又轻又快，更常碰到橡胶上的微孔。

当孔比平均自由程还小时，分子一个个从孔中离开，速率取决于它们撞到孔上的频繁程度。这个简单的计数解释了真空系统的漏率，为最早的核反应堆分离了铀同位素，也产生了原子钟所用的原子束。

这节课求容器漏气的快慢、格雷厄姆定律的比值，以及泻流束的能量。`,
  ),
  knowledgePoints: [leakKP, grahamKP, beamKP],
};

// Radiative equilibrium of planets

/** SIGMA_SB is the Stefan–Boltzmann constant in W/(m²·K⁴), and SOLAR the Sun's flux at 1 AU in W/m². */
const SIGMA_SB = 5.67e-8;
const SOLAR = 1361;
/** sigmaTex states the Stefan–Boltzmann constant. */
const sigmaTex = "$\\sigma = 5.67 \\times 10^{-8}\\ \\mathrm{W/(m^2 \\cdot K^4)}$";

const planetIntro = t(
  `A planet at distance $d$ from its star absorbs sunlight on a disc of area $\\pi R^{2}$ and, in steady state, radiates the same power as a blackbody from its whole surface $4\\pi R^{2}$. With albedo $A$, the fraction reflected, and stellar flux $S$ at the planet,

$$(1 - A)S\\pi R^{2} = 4\\pi R^{2}\\sigma T_{\\mathrm{eq}}^{4} \\quad\\Rightarrow\\quad T_{\\mathrm{eq}} = \\left[\\frac{(1 - A)S}{4\\sigma}\\right]^{1/4}.$$

The planet's size cancels. For the Sun, $S = \\frac{1361\\ \\mathrm{W/m^2}}{d^{2}}$ with $d$ in AU.`,
  `距恒星 $d$ 的行星以面积为 $\\pi R^{2}$ 的圆盘吸收阳光，在稳态下又以整个表面 $4\\pi R^{2}$ 像黑体一样辐射出相同的功率。设反照率（被反射的比例）为 $A$，行星处的恒星辐射通量为 $S$，

$$(1 - A)S\\pi R^{2} = 4\\pi R^{2}\\sigma T_{\\mathrm{eq}}^{4} \\quad\\Rightarrow\\quad T_{\\mathrm{eq}} = \\left[\\frac{(1 - A)S}{4\\sigma}\\right]^{1/4}。$$

行星的大小消去了。对太阳，$S = \\frac{1361\\ \\mathrm{W/m^2}}{d^{2}}$，$d$ 以 AU 计。`,
);

/** planetCases are a body's names in English and Chinese, its distance from the Sun in AU and its albedo. */
const planetCases: readonly (readonly [string, string, number, number])[] = [
  ["Earth", "地球", 1, 0.3],
  ["Mars", "火星", 1.524, 0.25],
  ["Venus", "金星", 0.723, 0.76],
  ["Jupiter", "木星", 5.2, 0.34],
  ["Mercury", "水星", 0.387, 0.09],
  ["the Moon", "月球", 1, 0.11],
  ["Saturn", "土星", 9.54, 0.34],
  ["Ceres", "谷神星", 2.77, 0.09],
  ["Titan", "土卫六", 9.54, 0.22],
  ["Uranus", "天王星", 19.2, 0.3],
  ["Neptune", "海王星", 30.1, 0.29],
  ["Pluto", "冥王星", 39.5, 0.5],
];

/** equilibrium is the radiative equilibrium temperature in K of a body d AU from the Sun with albedo a. */
const equilibrium = (d: number, a: number): number => (((1 - a) * SOLAR) / (d * d) / (4 * SIGMA_SB)) ** 0.25;

const planetTempKP = quantityKP(
  "equilibrium-temperature-of-a-planet",
  t("The equilibrium temperature of a planet", "行星的平衡温度"),
  both(
    planetIntro,
    `Work out $S$ at the planet, take off the reflected part, divide by $4\\sigma$ and take the fourth root. For Earth this gives $255\\ \\mathrm{K}$, well below the $288\\ \\mathrm{K}$ measured: the difference is the greenhouse effect.

> **Watch out.** The factor $4$ is the ratio of the surface that radiates to the disc that absorbs.`,
    `先求行星处的 $S$，去掉被反射的部分，除以 $4\\sigma$ 再开四次方。对地球得 $255\\ \\mathrm{K}$，远低于测得的 $288\\ \\mathrm{K}$：差别来自温室效应。

> **注意。** 因子 $4$ 是辐射表面与吸收圆盘的面积之比。`,
  ),
  planetCases,
  ([en, zh, d, a]) => {
    const s = SOLAR / (d * d);
    const value = equilibrium(d, a);
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)} is $${d}\\ \\mathrm{AU}$ from the Sun and has albedo $${a}$. What is its radiative equilibrium temperature, averaged over its surface? (The solar flux at $1\\ \\mathrm{AU}$ is $1361\\ \\mathrm{W/m^2}$; ${sigmaTex}.)`,
        `${zh}距太阳 $${d}\\ \\mathrm{AU}$，反照率为 $${a}$。它在整个表面上平均的辐射平衡温度是多少？（$1\\ \\mathrm{AU}$ 处的太阳辐射通量为 $1361\\ \\mathrm{W/m^2}$；${sigmaTex}。）`,
      ),
      answer: value,
      unit: "K",
      mistakes: [
        miss(
          (((1 - a) * s) / SIGMA_SB) ** 0.25,
          "Sunlight falls on a disc πR² but the planet radiates from 4πR²: divide by 4.",
          "阳光落在圆盘 πR² 上，行星却从 4πR² 上辐射：要除以 4。",
        ),
        miss((s / (4 * SIGMA_SB)) ** 0.25, "Only the fraction 1 − A is absorbed.", "只有 1 − A 的部分被吸收。"),
        miss(
          ((a * s) / (4 * SIGMA_SB)) ** 0.25,
          "The albedo is the reflected fraction; the absorbed fraction is 1 − A.",
          "反照率是反射的比例；吸收的比例是 1 − A。",
        ),
        miss((((1 - a) * SOLAR) / d / (4 * SIGMA_SB)) ** 0.25, "The flux falls as 1/d².", "辐射通量按 1/d² 减小。"),
      ],
      reason: t(
        `$S = \\frac{1361}{${d}^{2}} = ${sh(s)}\\ \\mathrm{W/m^2}$, so

$$T_{\\mathrm{eq}} = \\left[\\frac{(1 - ${a}) \\times ${sh(s)}}{4 \\times 5.67 \\times 10^{-8}}\\right]^{1/4} = ${qv(value, "K")}.$$`,
        `$S = \\frac{1361}{${d}^{2}} = ${sh(s)}\\ \\mathrm{W/m^2}$，所以

$$T_{\\mathrm{eq}} = \\left[\\frac{(1 - ${a}) \\times ${sh(s)}}{4 \\times 5.67 \\times 10^{-8}}\\right]^{1/4} = ${qv(value, "K")}。$$`,
      ),
      check: t(
        `It scales as $\\frac{1}{\\sqrt d}$: a dark body at $1\\ \\mathrm{AU}$ would be at $278\\ \\mathrm{K}$, and $\\frac{278 \\times (1 - ${a})^{1/4}}{\\sqrt{${d}}} = ${sh((278.3 * (1 - a) ** 0.25) / Math.sqrt(d))}\\ \\mathrm{K}$. ✓`,
        `它按 $\\frac{1}{\\sqrt d}$ 变化：$1\\ \\mathrm{AU}$ 处的黑体温度为 $278\\ \\mathrm{K}$，$\\frac{278 \\times (1 - ${a})^{1/4}}{\\sqrt{${d}}} = ${sh((278.3 * (1 - a) ** 0.25) / Math.sqrt(d))}\\ \\mathrm{K}$。✓`,
      ),
    };
  },
);

/** layerCases are a planet's names in English and Chinese, its distance in AU, its albedo and the number of opaque layers in its atmosphere. */
const layerCases: readonly (readonly [string, string, number, number, number])[] = [
  ["an Earth-like planet", "类地行星", 1, 0.3, 1],
  ["a planet like Mars", "类火星行星", 1.524, 0.25, 1],
  ["a planet like Venus", "类金星行星", 0.723, 0.76, 60],
  ["an Earth-like planet", "类地行星", 1, 0.3, 2],
  ["a planet", "一颗行星", 0.8, 0.4, 3],
  ["a moon like Titan", "类土卫六的卫星", 9.54, 0.22, 1],
  ["a planet", "一颗行星", 1.2, 0.35, 2],
  ["a planet like Venus", "类金星行星", 0.723, 0.76, 80],
  ["a planet", "一颗行星", 2, 0.2, 4],
  ["a planet", "一颗行星", 0.5, 0.5, 5],
  ["an Earth-like planet", "类地行星", 1, 0.2, 1],
  ["a planet", "一颗行星", 1.5, 0.3, 10],
];

const greenhouseKP = quantityKP(
  "surface-temperature-under-a-greenhouse-layer",
  t("The surface temperature under a greenhouse layer", "温室层下的地表温度"),
  both(
    planetIntro,
    `In the simplest model, an atmosphere is a layer transparent to sunlight but opaque to infrared. The layer radiates $\\sigma T_{\\mathrm{eq}}^{4}$ to space and as much again down to the ground, so the ground must radiate $2\\sigma T_{\\mathrm{eq}}^{4}$. With $n$ such layers stacked, the ground radiates $(n + 1)\\sigma T_{\\mathrm{eq}}^{4}$:

$$T_s = (n + 1)^{1/4}\\,T_{\\mathrm{eq}}.$$

For Earth one layer gives $303\\ \\mathrm{K}$, a little too warm because the real atmosphere leaks some infrared; Venus's thick atmosphere acts like dozens of layers.

> **Watch out.** Powers add, not temperatures: take the fourth root of $n + 1$.`,
    `最简单的模型中，大气是一层对阳光透明、对红外不透明的气层。它向太空辐射 $\\sigma T_{\\mathrm{eq}}^{4}$，又向地面辐射同样多，所以地面必须辐射 $2\\sigma T_{\\mathrm{eq}}^{4}$。叠放 $n$ 层时，地面辐射 $(n + 1)\\sigma T_{\\mathrm{eq}}^{4}$：

$$T_s = (n + 1)^{1/4}\\,T_{\\mathrm{eq}}。$$

对地球，一层给出 $303\\ \\mathrm{K}$，偏暖了一些，因为真实大气会漏掉部分红外；金星的厚大气相当于几十层。

> **注意。** 相加的是功率而不是温度：要对 $n + 1$ 开四次方。`,
  ),
  layerCases,
  ([en, zh, d, a, n]) => {
    const te = equilibrium(d, a);
    const value = (n + 1) ** 0.25 * te;
    return {
      prompt: t(
        `For ${en} at $${d}\\ \\mathrm{AU}$ from the Sun with albedo $${a}$, model the atmosphere as $${n}$ layer${n > 1 ? "s" : ""} transparent to sunlight and opaque to infrared. What is the surface temperature? (The solar flux at $1\\ \\mathrm{AU}$ is $1361\\ \\mathrm{W/m^2}$; ${sigmaTex}.)`,
        `对距太阳 $${d}\\ \\mathrm{AU}$、反照率为 $${a}$ 的${zh}，把大气看作 $${n}$ 层对阳光透明、对红外不透明的气层。地表温度是多少？（$1\\ \\mathrm{AU}$ 处的太阳辐射通量为 $1361\\ \\mathrm{W/m^2}$；${sigmaTex}。）`,
      ),
      answer: value,
      unit: "K",
      mistakes: [
        miss(
          te,
          "That is the temperature seen from space; the ground under the layers is warmer.",
          "这是从太空看到的温度；气层下的地面更热。",
        ),
        miss((n + 1) * te, "Powers add, not temperatures: T_s = (n + 1)^(1/4) T_eq.", "相加的是功率而不是温度：T_s = (n + 1)^(1/4) T_eq。"),
        miss(
          Math.sqrt(n + 1) * te,
          "Radiated power goes as T⁴: take the fourth root of n + 1.",
          "辐射功率正比于 T⁴：要对 n + 1 开四次方。",
        ),
        miss(
          n ** 0.25 * te,
          "The ground radiates what came from the Sun plus the back-radiation: (n + 1)σT_eq⁴.",
          "地面辐射的是来自太阳的部分加上逆辐射：(n + 1)σT_eq⁴。",
        ),
      ],
      reason: t(
        `$T_{\\mathrm{eq}} = \\left[\\frac{(1 - ${a}) \\times 1361 / ${d}^{2}}{4\\sigma}\\right]^{1/4} = ${sh(te)}\\ \\mathrm{K}$, so

$$T_s = ${n + 1}^{1/4} \\times ${sh(te)} = ${qv(value, "K")}.$$`,
        `$T_{\\mathrm{eq}} = \\left[\\frac{(1 - ${a}) \\times 1361 / ${d}^{2}}{4\\sigma}\\right]^{1/4} = ${sh(te)}\\ \\mathrm{K}$，所以

$$T_s = ${n + 1}^{1/4} \\times ${sh(te)} = ${qv(value, "K")}。$$`,
      ),
      check: t(
        `The top layer still radiates $\\sigma T_{\\mathrm{eq}}^{4}$ to space, balancing the absorbed sunlight; each layer below is warmer by the same step in $T^{4}$. ✓`,
        `最上层仍向太空辐射 $\\sigma T_{\\mathrm{eq}}^{4}$，与吸收的阳光平衡；往下每一层的 $T^{4}$ 都增加相同的量。✓`,
      ),
    };
  },
);

/** R_SUN is the Sun's radius in m, and AU the astronomical unit in m. */
const R_SUN = 6.96e8;
const AU = 1.496e11;

/** exoCases are a planet's names in English and Chinese, its star's temperature in K and radius in solar radii, its orbit in AU and its albedo. */
const exoCases: readonly (readonly [string, string, number, number, number, number])[] = [
  ["Proxima Centauri b", "比邻星 b", 3040, 0.154, 0.0485, 0.3],
  ["TRAPPIST-1e", "TRAPPIST-1e", 2566, 0.119, 0.029, 0.3],
  ["Kepler-186f", "开普勒-186f", 3755, 0.52, 0.432, 0.3],
  ["51 Pegasi b", "飞马座 51b", 5768, 1.24, 0.0527, 0.1],
  ["a planet of a Sun-like star", "类太阳恒星的一颗行星", 5772, 1, 1, 0.3],
  ["HD 209458 b", "HD 209458 b", 6065, 1.2, 0.0475, 0.05],
  ["TRAPPIST-1d", "TRAPPIST-1d", 2566, 0.119, 0.0223, 0.3],
  ["Kepler-452b", "开普勒-452b", 5757, 1.11, 1.046, 0.3],
  ["LHS 1140 b", "LHS 1140 b", 3216, 0.21, 0.0936, 0.3],
  ["a planet of an A-type star", "一颗 A 型星的行星", 9000, 2, 5, 0.3],
  ["Gliese 581c", "格利泽 581c", 3480, 0.3, 0.073, 0.5],
  ["Kepler-22b", "开普勒-22b", 5518, 0.98, 0.85, 0.3],
];

const exoplanetKP = quantityKP(
  "equilibrium-temperature-of-an-exoplanet",
  t("The equilibrium temperature of an exoplanet", "系外行星的平衡温度"),
  both(
    planetIntro,
    `For another star, the flux at distance $d$ is $S = \\sigma T_*^{4}\\frac{R_*^{2}}{d^{2}}$, and $\\sigma$ cancels:

$$T_{\\mathrm{eq}} = T_*\\sqrt{\\frac{R_*}{2d}}\\,(1 - A)^{1/4}.$$

Astronomers use it to judge whether a planet lies in its star's habitable zone.

> **Watch out.** $R_*$ and $d$ must be in the same unit: a solar radius is $6.96 \\times 10^{8}\\ \\mathrm{m}$ and an AU $1.496 \\times 10^{11}\\ \\mathrm{m}$.`,
    `对其他恒星，距离 $d$ 处的辐射通量为 $S = \\sigma T_*^{4}\\frac{R_*^{2}}{d^{2}}$，$\\sigma$ 消去：

$$T_{\\mathrm{eq}} = T_*\\sqrt{\\frac{R_*}{2d}}\\,(1 - A)^{1/4}。$$

天文学家用它判断行星是否位于恒星的宜居带内。

> **注意。** $R_*$ 和 $d$ 必须用同一单位：太阳半径为 $6.96 \\times 10^{8}\\ \\mathrm{m}$，1 AU 为 $1.496 \\times 10^{11}\\ \\mathrm{m}$。`,
  ),
  exoCases,
  ([en, zh, ts, rs, d, a]) => {
    const ratio = (rs * R_SUN) / (d * AU);
    const value = ts * Math.sqrt(ratio / 2) * (1 - a) ** 0.25;
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)} orbits a star of surface temperature $${ts}\\ \\mathrm{K}$ and radius $${rs}\\,R_\\odot$ at $${d}\\ \\mathrm{AU}$. Taking its albedo as $${a}$, what is its equilibrium temperature? ($R_\\odot = 6.96 \\times 10^{8}\\ \\mathrm{m}$, $1\\ \\mathrm{AU} = 1.496 \\times 10^{11}\\ \\mathrm{m}$.)`,
        `${zh}在 $${d}\\ \\mathrm{AU}$ 处绕一颗表面温度 $${ts}\\ \\mathrm{K}$、半径 $${rs}\\,R_\\odot$ 的恒星运行。取反照率为 $${a}$，它的平衡温度是多少？（$R_\\odot = 6.96 \\times 10^{8}\\ \\mathrm{m}$，$1\\ \\mathrm{AU} = 1.496 \\times 10^{11}\\ \\mathrm{m}$。）`,
      ),
      answer: value,
      unit: "K",
      mistakes: [
        miss(
          ts * Math.sqrt(ratio) * (1 - a) ** 0.25,
          "The planet radiates from 4πR² but absorbs on πR²: that brings the 2 under the root.",
          "行星从 4πR² 辐射，却只在 πR² 上吸收：根号下因此有 2。",
        ),
        miss(ts * Math.sqrt(ratio / 2), "Only the fraction 1 − A is absorbed.", "只有 1 − A 的部分被吸收。"),
        miss(ts * (ratio / 2) * (1 - a) ** 0.25, "Take the square root of R*/(2d).", "要对 R*/(2d) 开平方。"),
      ],
      reason: t(
        `$\\frac{R_*}{d} = \\frac{${rs} \\times 6.96 \\times 10^{8}}{${d} \\times 1.496 \\times 10^{11}} = ${sh(ratio)}$, so

$$T_{\\mathrm{eq}} = ${ts}\\sqrt{\\frac{${sh(ratio)}}{2}} \\times (1 - ${a})^{1/4} = ${qv(value, "K")}.$$`,
        `$\\frac{R_*}{d} = \\frac{${rs} \\times 6.96 \\times 10^{8}}{${d} \\times 1.496 \\times 10^{11}} = ${sh(ratio)}$，所以

$$T_{\\mathrm{eq}} = ${ts}\\sqrt{\\frac{${sh(ratio)}}{2}} \\times (1 - ${a})^{1/4} = ${qv(value, "K")}。$$`,
      ),
      check: t(
        `For the Sun and Earth the same formula gives $5772\\sqrt{\\frac{0.004652}{2}} \\times 0.7^{1/4} = 255\\ \\mathrm{K}$, as before. ✓`,
        `对太阳和地球，同一公式给出 $5772\\sqrt{\\frac{0.004652}{2}} \\times 0.7^{1/4} = 255\\ \\mathrm{K}$，与前面相同。✓`,
      ),
    };
  },
);

/** radiativeEquilibriumOfPlanets teaches the temperatures of planets from the balance of sunlight and thermal radiation. */
export const radiativeEquilibriumOfPlanets: TopicDef = {
  id: "radiative-equilibrium-of-planets",
  title: t("Radiative Equilibrium of Planets", "行星的辐射平衡"),
  summary: t(
    "Balance absorbed starlight against blackbody radiation: find a planet's equilibrium temperature [(1 − A)S/4σ]^(1/4), the surface temperature under n greenhouse layers, and the temperature of an exoplanet from its star.",
    "使吸收的星光与黑体辐射平衡：求行星的平衡温度 [(1 − A)S/4σ]^(1/4)、n 层温室层下的地表温度，以及由恒星参数求系外行星的温度。",
  ),
  strand: "thermal",
  prerequisites: ["blackbody-radiation-from-statistics"],
  encompasses: [],
  intro: t(
    `Why is Mars frozen and Venus hot enough to melt lead? To a first answer, every planet is a blackbody warmed by its star. It settles at the temperature where the thermal radiation it sends to space matches the sunlight it absorbs.

That balance gives Earth $255\\ \\mathrm{K}$, too cold for oceans; the greenhouse effect makes up the difference. The same reasoning lets astronomers estimate the temperatures of planets around other stars from three numbers.

In this lesson you find a planet's equilibrium temperature, the surface temperature under a greenhouse atmosphere, and the temperature of an exoplanet.`,
    `为什么火星冰冻，金星却热得能熔化铅？初步的回答是：每颗行星都是被恒星加热的黑体。它稳定在这样一个温度：向太空发出的热辐射恰好等于吸收的阳光。

这一平衡给出地球的温度为 $255\\ \\mathrm{K}$，冷得容不下海洋；温室效应补上了差额。同样的推理让天文学家能用三个数估算其他恒星周围行星的温度。

这节课求行星的平衡温度、温室大气下的地表温度，以及系外行星的温度。`,
  ),
  knowledgePoints: [planetTempKP, greenhouseKP, exoplanetKP],
};

// The density of states

/** H_BAR is the reduced Planck constant in J·s, M_E the electron's mass in kg, Q_E the elementary charge in C and C_LIGHT the speed of light in m/s. */
const H_BAR = 1.0546e-34;
const M_E = 9.109e-31;
const Q_E = 1.602e-19;
const C_LIGHT = 2.998e8;

const dosIntro = t(
  `In a box of volume $V$, the allowed wave vectors form a lattice with one point per $\\frac{(2\\pi)^{3}}{V}$ of $k$-space. Counting the points inside a sphere of radius $k$ and multiplying by the number of states at each point (two spin states for an electron, two polarizations for a photon) gives the number of states below $k$, and from $E(k)$ the **density of states** $g(E) = \\frac{dN}{dE}$:

- free electrons, $E = \\frac{\\hbar^{2}k^{2}}{2m}$: $N(E) = \\frac{V}{3\\pi^{2}}\\left(\\frac{2mE}{\\hbar^{2}}\\right)^{3/2}$, so $g(E) \\propto \\sqrt E$;
- photons, $E = h\\nu$, $k = \\frac{2\\pi\\nu}{c}$: modes between $\\nu$ and $\\nu + d\\nu$ number $\\frac{8\\pi\\nu^{2}V}{c^{3}}\\,d\\nu$.`,
  `在体积为 $V$ 的盒子中，允许的波矢构成格点，每个格点占 $k$ 空间中 $\\frac{(2\\pi)^{3}}{V}$ 的体积。数出半径为 $k$ 的球内的格点，再乘以每个格点上的态数（电子有两种自旋态，光子有两种偏振），就得到 $k$ 以下的态数，再由 $E(k)$ 得到**态密度** $g(E) = \\frac{dN}{dE}$：

- 自由电子，$E = \\frac{\\hbar^{2}k^{2}}{2m}$：$N(E) = \\frac{V}{3\\pi^{2}}\\left(\\frac{2mE}{\\hbar^{2}}\\right)^{3/2}$，所以 $g(E) \\propto \\sqrt E$；
- 光子，$E = h\\nu$，$k = \\frac{2\\pi\\nu}{c}$：频率在 $\\nu$ 与 $\\nu + d\\nu$ 之间的模式数为 $\\frac{8\\pi\\nu^{2}V}{c^{3}}\\,d\\nu$。`,
);

/** countCases are an energy in eV and a volume in cubic micrometres. */
const countCases: readonly (readonly [number, number])[] = [
  [1, 1],
  [5, 0.001],
  [0.1, 10],
  [7, 0.01],
  [3, 0.1],
  [0.5, 2],
  [2, 0.05],
  [10, 0.001],
  [0.02, 100],
  [4, 0.2],
  [1.5, 0.3],
  [0.25, 5],
];

const stateCountKP = quantityKP(
  "electron-states-below-an-energy",
  t("Electron states below an energy", "某能量以下的电子态数"),
  both(
    dosIntro,
    `The sphere of radius $k$ holds $\\frac{\\frac{4}{3}\\pi k^{3}}{(2\\pi)^{3}/V} = \\frac{Vk^{3}}{6\\pi^{2}}$ points; two spin states each give $\\frac{Vk^{3}}{3\\pi^{2}}$, and $k = \\frac{\\sqrt{2mE}}{\\hbar}$.

> **Watch out.** Count both spin states, and raise $\\frac{2mE}{\\hbar^{2}}$ to the power $\\frac{3}{2}$.`,
    `半径为 $k$ 的球内有 $\\frac{\\frac{4}{3}\\pi k^{3}}{(2\\pi)^{3}/V} = \\frac{Vk^{3}}{6\\pi^{2}}$ 个格点；每个有两种自旋态，得 $\\frac{Vk^{3}}{3\\pi^{2}}$，而 $k = \\frac{\\sqrt{2mE}}{\\hbar}$。

> **注意。** 要计入两种自旋态，并把 $\\frac{2mE}{\\hbar^{2}}$ 取 $\\frac{3}{2}$ 次方。`,
  ),
  countCases,
  ([ev, um3]) => {
    const vol = um3 * 1e-18;
    const k2 = (2 * M_E * ev * Q_E) / (H_BAR * H_BAR);
    const value = (vol / (3 * Math.PI ** 2)) * k2 ** 1.5;
    return {
      prompt: t(
        `How many electron states, counting both spins, have kinetic energy below $${ev}\\ \\mathrm{eV}$ in a box of $${um3}\\ \\mathrm{\\mu m^3}$, treating the electrons as free? ($m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$, $\\hbar = 1.0546 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $1\\ \\mathrm{eV} = 1.602 \\times 10^{-19}\\ \\mathrm{J}$.)`,
        `把电子看作自由电子，在 $${um3}\\ \\mathrm{\\mu m^3}$ 的盒子中，动能低于 $${ev}\\ \\mathrm{eV}$ 的电子态（计入两种自旋）有多少个？（$m_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}$，$\\hbar = 1.0546 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$1\\ \\mathrm{eV} = 1.602 \\times 10^{-19}\\ \\mathrm{J}$。）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(value / 2, "Each wave vector holds two spin states.", "每个波矢上有两种自旋态。"),
        miss(
          (vol / (3 * Math.PI ** 2)) * k2,
          "N goes as k³, so raise 2mE/ħ² to the power 3/2.",
          "N 正比于 k³，所以要把 2mE/ħ² 取 3/2 次方。",
        ),
        miss(value * 8, "Each point takes (2π)³/V of k-space, not π³/V.", "每个格点占 k 空间 (2π)³/V，不是 π³/V。"),
      ],
      reason: t(
        `$k^{2} = \\frac{2mE}{\\hbar^{2}} = \\frac{2 \\times 9.109 \\times 10^{-31} \\times ${ev} \\times 1.602 \\times 10^{-19}}{(1.0546 \\times 10^{-34})^{2}} = ${sh(k2)}\\ \\mathrm{m^{-2}}$, so

$$N = \\frac{V}{3\\pi^{2}}k^{3} = \\frac{${um3} \\times 10^{-18}}{3\\pi^{2}} \\times (${sh(k2)})^{3/2} = ${qv(value, "")}.$$`,
        `$k^{2} = \\frac{2mE}{\\hbar^{2}} = \\frac{2 \\times 9.109 \\times 10^{-31} \\times ${ev} \\times 1.602 \\times 10^{-19}}{(1.0546 \\times 10^{-34})^{2}} = ${sh(k2)}\\ \\mathrm{m^{-2}}$，所以

$$N = \\frac{V}{3\\pi^{2}}k^{3} = \\frac{${um3} \\times 10^{-18}}{3\\pi^{2}} \\times (${sh(k2)})^{3/2} = ${qv(value, "")}。$$`,
      ),
      check: t(
        `Per cubic metre that is $${sh(value / vol)}\\ \\mathrm{m^{-3}}$; metals, with $E_F$ of a few eV, hold about $10^{28}$–$10^{29}$ electrons per cubic metre. ✓`,
        `每立方米为 $${sh(value / vol)}\\ \\mathrm{m^{-3}}$；费米能为几 eV 的金属每立方米约有 $10^{28}$–$10^{29}$ 个电子。✓`,
      ),
    };
  },
);

/** fermiCases are a metal's names in English and Chinese, its Fermi energy in eV and a temperature in K. */
const fermiCases: readonly (readonly [string, string, number, number])[] = [
  ["copper", "铜", 7.0, 300],
  ["sodium", "钠", 3.24, 300],
  ["aluminium", "铝", 11.7, 300],
  ["silver", "银", 5.49, 1000],
  ["potassium", "钾", 2.12, 77],
  ["gold", "金", 5.53, 300],
  ["lithium", "锂", 4.74, 400],
  ["iron", "铁", 11.1, 1000],
  ["caesium", "铯", 1.59, 300],
  ["zinc", "锌", 9.47, 600],
  ["copper", "铜", 7.0, 1300],
  ["magnesium", "镁", 7.08, 4.2],
];

const nearFermiKP = quantityKP(
  "fraction-of-electrons-near-the-fermi-level",
  t("The fraction of electrons near the Fermi level", "费米能级附近电子所占比例"),
  both(
    dosIntro,
    `Since $N \\propto E^{3/2}$, the density of states at the Fermi level is $g(E_F) = \\frac{3N}{2E_F}$. Only electrons within about $kT$ of $E_F$ can be excited, so the fraction that take part is

$$\\frac{g(E_F)\\,kT}{N} = \\frac{3kT}{2E_F}.$$

This tiny fraction is why the electrons of a metal add so little to its heat capacity.

> **Watch out.** $g(E_F)$ is $\\frac{3N}{2E_F}$, the slope of $N(E)$, not $\\frac{N}{E_F}$.`,
    `由于 $N \\propto E^{3/2}$，费米能级处的态密度为 $g(E_F) = \\frac{3N}{2E_F}$。只有在 $E_F$ 附近约 $kT$ 范围内的电子能被激发，所以参与的比例为

$$\\frac{g(E_F)\\,kT}{N} = \\frac{3kT}{2E_F}。$$

这个极小的比例说明了为什么金属中的电子对热容贡献如此之小。

> **注意。** $g(E_F)$ 是 $N(E)$ 的斜率 $\\frac{3N}{2E_F}$，不是 $\\frac{N}{E_F}$。`,
  ),
  fermiCases,
  ([en, zh, ef, temp]) => {
    const kt = K_EV * temp;
    const value = ((3 * kt) / (2 * ef)) * 100;
    return {
      prompt: t(
        `In ${en} ($E_F = ${ef}\\ \\mathrm{eV}$) at $${temp}\\ \\mathrm{K}$, what fraction of the conduction electrons lie within $kT$ of the Fermi level, using the free-electron density of states? (${kEvTex}.)`,
        `在 $${temp}\\ \\mathrm{K}$ 的${zh}（$E_F = ${ef}\\ \\mathrm{eV}$）中，按自由电子态密度，传导电子中位于费米能级附近 $kT$ 范围内的占多大比例？（${kEvTex}。）`,
      ),
      answer: value,
      unit: "%",
      mistakes: [
        miss(
          (kt / ef) * 100,
          "g(E_F) = 3N/(2E_F), the slope of N ∝ E^(3/2), not N/E_F.",
          "g(E_F) = 3N/(2E_F)，即 N ∝ E^(3/2) 的斜率，不是 N/E_F。",
        ),
        miss(((3 * kt) / ef) * 100, "dN/dE of N ∝ E^(3/2) is 3N/(2E), with the 2.", "N ∝ E^(3/2) 的 dN/dE 是 3N/(2E)，有 2。"),
        miss(((9 * kt) / (4 * ef)) * 100, "The width is kT, not (3/2)kT.", "宽度是 kT，不是 (3/2)kT。"),
      ],
      reason: t(
        `$kT = 8.617 \\times 10^{-5} \\times ${temp} = ${sh(kt)}\\ \\mathrm{eV}$, so

$$\\frac{3kT}{2E_F} = \\frac{3 \\times ${sh(kt)}}{2 \\times ${ef}} = ${qv(value, "%")}.$$`,
        `$kT = 8.617 \\times 10^{-5} \\times ${temp} = ${sh(kt)}\\ \\mathrm{eV}$，所以

$$\\frac{3kT}{2E_F} = \\frac{3 \\times ${sh(kt)}}{2 \\times ${ef}} = ${qv(value, "%")}。$$`,
      ),
      check: t(
        `The Fermi temperature is $\\frac{E_F}{k} = ${sh(ef / K_EV)}\\ \\mathrm{K}$, far above $${temp}\\ \\mathrm{K}$, so only a small sliver of electrons is thermally active. ✓`,
        `费米温度 $\\frac{E_F}{k} = ${sh(ef / K_EV)}\\ \\mathrm{K}$，远高于 $${temp}\\ \\mathrm{K}$，所以只有一小部分电子受热激发。✓`,
      ),
    };
  },
);

/** modeCases are a cavity's names in English and Chinese, a frequency in Hz, its volume in m³ and a bandwidth in Hz. */
const modeCases: readonly (readonly [string, string, number, number, number])[] = [
  ["a microwave oven's cavity", "微波炉腔体", 2.45e9, 0.03, 1e8],
  ["a metal box", "金属盒", 1e10, 1e-3, 1e9],
  ["a laser cavity", "一个激光谐振腔", 5e14, 1e-6, 1e9],
  ["a room", "一个房间", 1e9, 50, 1e6],
  ["a superconducting cavity", "一个超导腔", 3e9, 5e-3, 1e7],
  ["a terahertz resonator", "一个太赫兹谐振器", 1e12, 1e-9, 1e10],
  ["a metal cube", "金属立方体", 3e13, 1e-6, 1e11],
  ["a laser cavity", "一个激光谐振腔", 4.7e14, 2e-7, 1.5e9],
  ["a waveguide section", "一段波导", 2e10, 1e-4, 5e8],
  ["a microwave oven's cavity", "微波炉腔体", 2.45e9, 0.04, 5e7],
  ["an optical microcavity", "一个光学微腔", 3.8e14, 1e-15, 1e12],
  ["a radio telescope's horn", "一个射电望远镜的喇叭", 1.42e9, 2, 1e6],
];

const photonModeKP = quantityKP(
  "photon-modes-in-a-cavity",
  t("Photon modes in a cavity", "腔中的光子模式"),
  both(
    dosIntro,
    `The shell between $k$ and $k + dk$ holds $\\frac{4\\pi k^{2}dk}{(2\\pi)^{3}/V}$ points, and two polarizations double it. With $k = \\frac{2\\pi\\nu}{c}$,

$$dN = \\frac{8\\pi\\nu^{2}V}{c^{3}}\\,d\\nu.$$

This count, times the mean energy of each mode, gives Planck's law; laser designers use it to judge how many modes a gain medium can feed.

> **Watch out.** Two polarizations, and $\\nu^{2}$: the number of modes grows steeply with frequency.`,
    `$k$ 到 $k + dk$ 之间的球壳内有 $\\frac{4\\pi k^{2}dk}{(2\\pi)^{3}/V}$ 个格点，两种偏振使之加倍。由 $k = \\frac{2\\pi\\nu}{c}$，

$$dN = \\frac{8\\pi\\nu^{2}V}{c^{3}}\\,d\\nu。$$

这个模式数乘以每个模式的平均能量就得到普朗克定律；激光设计者用它判断增益介质能为多少个模式提供能量。

> **注意。** 两种偏振，以及 $\\nu^{2}$：模式数随频率急剧增长。`,
  ),
  modeCases,
  ([en, zh, nu, vol, dnu]) => {
    const value = (8 * Math.PI * nu * nu * vol * dnu) / C_LIGHT ** 3;
    return {
      prompt: t(
        `How many electromagnetic modes does ${en} of volume $${sh(vol, 3)}\\ \\mathrm{m^3}$ hold in a band $${sh(dnu, 3)}\\ \\mathrm{Hz}$ wide around $${sh(nu, 3)}\\ \\mathrm{Hz}$, counting both polarizations? ($c = 2.998 \\times 10^{8}\\ \\mathrm{m/s}$.)`,
        `体积为 $${sh(vol, 3)}\\ \\mathrm{m^3}$ 的${zh}中，在 $${sh(nu, 3)}\\ \\mathrm{Hz}$ 附近宽 $${sh(dnu, 3)}\\ \\mathrm{Hz}$ 的频带内有多少个电磁模式（计入两种偏振）？（$c = 2.998 \\times 10^{8}\\ \\mathrm{m/s}$。）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(value / 2, "Count both polarizations: the factor is 8π, not 4π.", "要计入两种偏振：因子是 8π，不是 4π。"),
        miss(
          (nu * nu * vol * dnu) / C_LIGHT ** 3,
          "The shell's volume is 4πk²dk, and two polarizations double it: 8π.",
          "球壳体积为 4πk²dk，两种偏振使之加倍：8π。",
        ),
        miss((8 * Math.PI * nu * vol * dnu) / C_LIGHT ** 3, "The modes per unit frequency grow as ν².", "单位频率内的模式数正比于 ν²。"),
      ],
      reason: t(
        `$$dN = \\frac{8\\pi\\nu^{2}V\\,d\\nu}{c^{3}} = \\frac{8\\pi \\times (${sh(nu)})^{2} \\times ${sh(vol)} \\times ${sh(dnu)}}{(2.998 \\times 10^{8})^{3}} = ${qv(value, "")}.$$`,
        `$$dN = \\frac{8\\pi\\nu^{2}V\\,d\\nu}{c^{3}} = \\frac{8\\pi \\times (${sh(nu)})^{2} \\times ${sh(vol)} \\times ${sh(dnu)}}{(2.998 \\times 10^{8})^{3}} = ${qv(value, "")}。$$`,
      ),
      check: t(
        `The wavelength is $${sh(C_LIGHT / nu)}\\ \\mathrm{m}$; ${value < 100 ? "a cavity only a few wavelengths across holds few modes in the band, so they can be told apart" : "a cavity many wavelengths across holds many modes in the band"}. ✓`,
        `波长为 $${sh(C_LIGHT / nu)}\\ \\mathrm{m}$；${value < 100 ? "只有几个波长大小的腔在频带内模式很少，可以一个个区分" : "大小为许多个波长的腔在频带内有很多模式"}。✓`,
      ),
    };
  },
);

/** densityOfStates teaches how to count quantum states in a box: electrons below an energy, electrons near the Fermi level, and photon modes. */
export const densityOfStates: TopicDef = {
  id: "density-of-states",
  title: t("The Density of States", "态密度"),
  summary: t(
    "Count the states in a box from the lattice of allowed wave vectors: the electron states below an energy, the fraction 3kT/2E_F of electrons near the Fermi level, and the photon modes 8πν²VΔν/c³ in a cavity.",
    "由允许波矢的格点数出盒中的态：某能量以下的电子态数、费米能级附近电子所占比例 3kT/2E_F，以及腔中的光子模式数 8πν²VΔν/c³。",
  ),
  strand: "thermal",
  prerequisites: ["degenerate-fermi-gas"],
  encompasses: [],
  intro: t(
    `Every quantum gas calculation needs one count: how many states lie at each energy. In a box the allowed waves are fixed by the walls, and counting them is a matter of geometry in the space of wave vectors.

The answer decides the heat capacity of metals, the colour of a hot oven and the number of modes a laser can run on. Its shape, $\\sqrt E$ for electrons and $\\nu^{2}$ for light, carries over to all of solid-state and statistical physics.

In this lesson you count the electron states below an energy, the electrons near the Fermi level, and the photon modes in a cavity.`,
    `每个量子气体的计算都需要一个计数：每个能量上有多少个态。在盒子中，允许的波由器壁决定，数它们就是波矢空间中的几何问题。

这个结果决定了金属的热容、高温炉的颜色，以及激光能运行的模式数。它的形状，电子为 $\\sqrt E$，光为 $\\nu^{2}$，贯穿整个固体物理和统计物理。

这节课数某能量以下的电子态、费米能级附近的电子，以及腔中的光子模式。`,
  ),
  knowledgePoints: [stateCountKP, nearFermiKP, photonModeKP],
};

// Bose–Einstein condensates in traps

const trapIntro = t(
  `Atoms in a magnetic or optical trap sit in a harmonic potential with frequencies $\\omega_x, \\omega_y, \\omega_z$, whose geometric mean is $\\bar\\omega = (\\omega_x\\omega_y\\omega_z)^{1/3}$. The levels are spaced by $\\hbar\\omega$ rather than packed as in a box, the density of states grows as $E^{2}$, and the condensation temperature becomes

$$kT_c = \\left[\\frac{N}{\\zeta(3)}\\right]^{1/3}\\hbar\\bar\\omega = 0.94\\,\\hbar\\bar\\omega\\,N^{1/3}.$$

Below $T_c$ the fraction of atoms in the ground state is $1 - \\left(\\frac{T}{T_c}\\right)^{3}$, not $1 - \\left(\\frac{T}{T_c}\\right)^{3/2}$ as in a box.`,
  `磁阱或光阱中的原子处于频率为 $\\omega_x, \\omega_y, \\omega_z$ 的谐振势中，几何平均频率为 $\\bar\\omega = (\\omega_x\\omega_y\\omega_z)^{1/3}$。能级间距为 $\\hbar\\omega$，而不像盒子中那样密集，态密度按 $E^{2}$ 增长，凝聚温度变为

$$kT_c = \\left[\\frac{N}{\\zeta(3)}\\right]^{1/3}\\hbar\\bar\\omega = 0.94\\,\\hbar\\bar\\omega\\,N^{1/3}。$$

在 $T_c$ 以下，处于基态的原子比例为 $1 - \\left(\\frac{T}{T_c}\\right)^{3}$，而不是盒子中的 $1 - \\left(\\frac{T}{T_c}\\right)^{3/2}$。`,
);

/** hbarTex and kTex state the reduced Planck constant and Boltzmann's constant in SI units. */
const hbarTex = "$\\hbar = 1.0546 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$";
const kTex = "$k = 1.381 \\times 10^{-23}\\ \\mathrm{J/K}$";

/** trapCases are an atom's names in English and Chinese, the number of atoms and the trap's mean frequency ω̄/2π in Hz. */
const trapCases: readonly (readonly [string, string, number, number])[] = [
  ["rubidium-87", "铷-87", 1e6, 100],
  ["sodium-23", "钠-23", 5e6, 200],
  ["lithium-7", "锂-7", 3e5, 500],
  ["rubidium-87", "铷-87", 2e4, 50],
  ["potassium-41", "钾-41", 1e5, 150],
  ["caesium-133", "铯-133", 4e5, 30],
  ["sodium-23", "钠-23", 1e7, 120],
  ["hydrogen", "氢", 1e9, 400],
  ["rubidium-87", "铷-87", 8e5, 75],
  ["ytterbium-174", "镱-174", 1e5, 90],
  ["strontium-84", "锶-84", 1.5e5, 60],
  ["helium-4 (metastable)", "亚稳态氦-4", 2e6, 1000],
];

const trapTcKP = quantityKP(
  "condensation-temperature-in-a-harmonic-trap",
  t("The condensation temperature in a harmonic trap", "谐振阱中的凝聚温度"),
  both(
    trapIntro,
    `Turn the frequency in hertz into an angular frequency, $\\bar\\omega = 2\\pi\\bar f$, then

$$T_c = \\frac{0.94\\,\\hbar\\bar\\omega\\,N^{1/3}}{k}.$$

The atoms' mass does not appear: the trap sets the level spacing.

> **Watch out.** $\\hbar\\omega$, not $h f$ times something else: $\\hbar\\bar\\omega = h\\bar f$, and only the cube root of $N$ enters.`,
    `把以赫兹计的频率换成角频率 $\\bar\\omega = 2\\pi\\bar f$，于是

$$T_c = \\frac{0.94\\,\\hbar\\bar\\omega\\,N^{1/3}}{k}。$$

原子质量不出现：能级间距由阱决定。

> **注意。** $\\hbar\\bar\\omega = h\\bar f$，而 $N$ 只以立方根进入。`,
  ),
  trapCases,
  ([en, zh, n, f]) => {
    const level = H_BAR * 2 * Math.PI * f;
    const value = ((0.94 * level * Math.cbrt(n)) / K_B) * 1e9;
    return {
      prompt: t(
        `A cloud of $${sh(n)}$ ${en} atoms is held in a harmonic trap whose mean frequency is $\\bar f = ${f}\\ \\mathrm{Hz}$. At what temperature does it begin to form a Bose–Einstein condensate? (${hbarTex}, ${kTex}.)`,
        `$${sh(n)}$ 个${zh}原子被束缚在平均频率为 $\\bar f = ${f}\\ \\mathrm{Hz}$ 的谐振阱中。它在什么温度开始形成玻色–爱因斯坦凝聚体？（${hbarTex}，${kTex}。）`,
      ),
      answer: value,
      unit: "nK",
      mistakes: [
        miss(
          value / 0.94,
          "kT_c = [N/ζ(3)]^(1/3) ħω̄ = 0.94 ħω̄ N^(1/3): keep the 0.94.",
          "kT_c = [N/ζ(3)]^(1/3) ħω̄ = 0.94 ħω̄ N^(1/3)：要保留 0.94。",
        ),
        miss(value / (2 * Math.PI), "ω̄ = 2πf̄: turn hertz into an angular frequency.", "ω̄ = 2πf̄：要把赫兹换成角频率。"),
        miss(((0.94 * level * Math.sqrt(n)) / K_B) * 1e9, "In a harmonic trap T_c grows as N^(1/3).", "谐振阱中 T_c 正比于 N^(1/3)。"),
      ],
      reason: t(
        `$\\hbar\\bar\\omega = 1.0546 \\times 10^{-34} \\times 2\\pi \\times ${f} = ${sh(level)}\\ \\mathrm{J}$ and $N^{1/3} = ${sh(Math.cbrt(n))}$, so

$$T_c = \\frac{0.94 \\times ${sh(level)} \\times ${sh(Math.cbrt(n))}}{1.381 \\times 10^{-23}} = ${sh(value * 1e-9)}\\ \\mathrm{K} = ${qv(value, "nK")}.$$`,
        `$\\hbar\\bar\\omega = 1.0546 \\times 10^{-34} \\times 2\\pi \\times ${f} = ${sh(level)}\\ \\mathrm{J}$，$N^{1/3} = ${sh(Math.cbrt(n))}$，所以

$$T_c = \\frac{0.94 \\times ${sh(level)} \\times ${sh(Math.cbrt(n))}}{1.381 \\times 10^{-23}} = ${sh(value * 1e-9)}\\ \\mathrm{K} = ${qv(value, "nK")}。$$`,
      ),
      check: t(
        `The level spacing is $\\frac{\\hbar\\bar\\omega}{k} = ${sh((level / K_B) * 1e9)}\\ \\mathrm{nK}$; condensation sets in when $kT$ is about $N^{1/3}$ such spacings. ✓`,
        `能级间距为 $\\frac{\\hbar\\bar\\omega}{k} = ${sh((level / K_B) * 1e9)}\\ \\mathrm{nK}$；当 $kT$ 约为 $N^{1/3}$ 个间距时开始凝聚。✓`,
      ),
    };
  },
);

/** trapFractionCases are a temperature and a condensation temperature, both in nK. */
const trapFractionCases: readonly (readonly [number, number])[] = [
  [200, 400],
  [100, 450],
  [300, 350],
  [50, 120],
  [400, 700],
  [150, 180],
  [80, 500],
  [250, 320],
  [600, 1000],
  [20, 90],
  [350, 380],
  [120, 220],
];

const trapFractionKP = quantityKP(
  "condensate-fraction-in-a-harmonic-trap",
  t("The condensate fraction in a harmonic trap", "谐振阱中的凝聚比例"),
  both(
    trapIntro,
    `The excited states can hold at most $N\\left(\\frac{T}{T_c}\\right)^{3}$ atoms at temperature $T$, the power $3$ coming from the $E^{2}$ density of states. The rest are in the condensate:

$$\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3}.$$

Experiments read this fraction off the sharp central peak of a cloud released from the trap.

> **Watch out.** The power is $3$ in a harmonic trap, not the $\\frac{3}{2}$ of a box.`,
    `在温度 $T$ 下，激发态最多能容纳 $N\\left(\\frac{T}{T_c}\\right)^{3}$ 个原子，指数 $3$ 来自 $E^{2}$ 的态密度。其余原子在凝聚体中：

$$\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3}。$$

实验中从释放出阱的原子云中央的尖峰读出这一比例。

> **注意。** 谐振阱中的指数是 $3$，不是盒子中的 $\\frac{3}{2}$。`,
  ),
  trapFractionCases,
  ([temp, tc]) => {
    const value = (1 - (temp / tc) ** 3) * 100;
    return {
      prompt: t(
        `A gas of bosons in a harmonic trap has condensation temperature $${tc}\\ \\mathrm{nK}$. What fraction of the atoms are in the condensate at $${temp}\\ \\mathrm{nK}$?`,
        `谐振阱中的玻色气体凝聚温度为 $${tc}\\ \\mathrm{nK}$。在 $${temp}\\ \\mathrm{nK}$ 时，有多大比例的原子处于凝聚体中？`,
      ),
      answer: value,
      unit: "%",
      mistakes: [
        miss(
          (1 - (temp / tc) ** 1.5) * 100,
          "That is the result for a box; in a harmonic trap the power is 3.",
          "这是盒子中的结果；谐振阱中的指数是 3。",
        ),
        miss(
          (temp / tc) ** 3 * 100,
          "(T/T_c)³ is the fraction in excited states; the condensate holds the rest.",
          "(T/T_c)³ 是激发态中的比例；凝聚体中是其余部分。",
        ),
        miss((1 - temp / tc) * 100, "The excited states fill as (T/T_c)³, not linearly.", "激发态按 (T/T_c)³ 填充，不是线性的。"),
      ],
      reason: t(
        `$$\\frac{N_0}{N} = 1 - \\left(\\frac{${temp}}{${tc}}\\right)^{3} = 1 - ${sh((temp / tc) ** 3)} = ${qv(value, "%")}.$$`,
        `$$\\frac{N_0}{N} = 1 - \\left(\\frac{${temp}}{${tc}}\\right)^{3} = 1 - ${sh((temp / tc) ** 3)} = ${qv(value, "%")}。$$`,
      ),
      check: t(
        `The fraction is zero at $T_c$ and one at $T = 0$; here $\\frac{T}{T_c} = ${sh(temp / tc)}$. ✓`,
        `比例在 $T_c$ 时为零，在 $T = 0$ 时为一；这里 $\\frac{T}{T_c} = ${sh(temp / tc)}$。✓`,
      ),
    };
  },
);

/** neededCases are a target condensation temperature in nK and a trap's mean frequency in Hz. */
const neededCases: readonly (readonly [number, number])[] = [
  [500, 100],
  [200, 50],
  [1000, 300],
  [100, 30],
  [300, 80],
  [800, 150],
  [50, 15],
  [400, 60],
  [2000, 450],
  [150, 40],
  [600, 200],
  [250, 30],
];

const atomsNeededKP = quantityKP(
  "atoms-needed-for-condensation",
  t("The atoms needed for condensation", "凝聚所需的原子数"),
  both(
    trapIntro,
    `Solve $kT_c = 0.94\\,\\hbar\\bar\\omega\\,N^{1/3}$ for $N$:

$$N = \\left(\\frac{kT_c}{0.94\\,\\hbar\\bar\\omega}\\right)^{3}.$$

Since $N$ goes as the cube, halving the temperature you can reach needs only an eighth as many atoms.

> **Watch out.** Cube the whole ratio, the $0.94$ included.`,
    `由 $kT_c = 0.94\\,\\hbar\\bar\\omega\\,N^{1/3}$ 解出 $N$：

$$N = \\left(\\frac{kT_c}{0.94\\,\\hbar\\bar\\omega}\\right)^{3}。$$

由于 $N$ 按立方变化，能达到的温度减半时，只需八分之一的原子。

> **注意。** 要对整个比值取立方，包括 $0.94$。`,
  ),
  neededCases,
  ([tcn, f]) => {
    const level = H_BAR * 2 * Math.PI * f;
    const ratio = (K_B * tcn * 1e-9) / (0.94 * level);
    const value = ratio ** 3;
    return {
      prompt: t(
        `A trap has mean frequency $\\bar f = ${f}\\ \\mathrm{Hz}$. How many atoms must it hold for them to condense at $${tcn}\\ \\mathrm{nK}$? (${hbarTex}, ${kTex}.)`,
        `某阱的平均频率为 $\\bar f = ${f}\\ \\mathrm{Hz}$。它必须容纳多少个原子，才能使它们在 $${tcn}\\ \\mathrm{nK}$ 时凝聚？（${hbarTex}，${kTex}。）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(ratio ** 3 * 0.94 ** 3, "Cube the whole ratio: the 0.94 is inside the cube.", "要对整个比值取立方：0.94 在立方之内。"),
        miss(ratio ** 2, "T_c ∝ N^(1/3), so N goes as the cube of the ratio.", "T_c ∝ N^(1/3)，所以 N 正比于比值的立方。"),
        miss(
          ((K_B * tcn * 1e-9) / (0.94 * H_BAR * f)) ** 3,
          "ω̄ = 2πf̄: turn hertz into an angular frequency.",
          "ω̄ = 2πf̄：要把赫兹换成角频率。",
        ),
      ],
      reason: t(
        `$\\hbar\\bar\\omega = 1.0546 \\times 10^{-34} \\times 2\\pi \\times ${f} = ${sh(level)}\\ \\mathrm{J}$, so

$$N = \\left(\\frac{1.381 \\times 10^{-23} \\times ${tcn} \\times 10^{-9}}{0.94 \\times ${sh(level)}}\\right)^{3} = (${sh(ratio)})^{3} = ${qv(value, "")}.$$`,
        `$\\hbar\\bar\\omega = 1.0546 \\times 10^{-34} \\times 2\\pi \\times ${f} = ${sh(level)}\\ \\mathrm{J}$，所以

$$N = \\left(\\frac{1.381 \\times 10^{-23} \\times ${tcn} \\times 10^{-9}}{0.94 \\times ${sh(level)}}\\right)^{3} = (${sh(ratio)})^{3} = ${qv(value, "")}。$$`,
      ),
      check: t(
        `Put back: $0.94 \\times ${sh(level)} \\times ${sh(Math.cbrt(value))} / k = ${sh(((0.94 * level * Math.cbrt(value)) / K_B) * 1e9)}\\ \\mathrm{nK}$. ✓`,
        `代回：$0.94 \\times ${sh(level)} \\times ${sh(Math.cbrt(value))} / k = ${sh(((0.94 * level * Math.cbrt(value)) / K_B) * 1e9)}\\ \\mathrm{nK}$。✓`,
      ),
    };
  },
);

/** boseCondensatesInTraps teaches Bose–Einstein condensation of atoms in harmonic traps. */
export const boseCondensatesInTraps: TopicDef = {
  id: "bose-condensates-in-traps",
  title: t("Bose–Einstein Condensates in Traps", "阱中的玻色–爱因斯坦凝聚体"),
  summary: t(
    "Condense atoms in a harmonic trap: find the condensation temperature 0.94ħω̄N^(1/3)/k, the condensate fraction 1 − (T/T_c)³, and the number of atoms needed to condense at a given temperature.",
    "在谐振阱中凝聚原子：求凝聚温度 0.94ħω̄N^(1/3)/k、凝聚比例 1 − (T/T_c)³，以及在给定温度下凝聚所需的原子数。",
  ),
  strand: "thermal",
  prerequisites: ["bose-einstein-condensation"],
  encompasses: [],
  intro: t(
    `In 1995 two groups in Colorado and Massachusetts cooled clouds of rubidium and sodium atoms to a few hundred nanokelvin and saw a sharp peak of atoms appear in the middle: the first Bose–Einstein condensates in a gas, seventy years after Einstein predicted them.

The atoms were not in a box but in a magnetic trap, a bowl-shaped potential. That changes the counting of states, and with it the temperature at which condensation begins and how fast the condensate grows.

In this lesson you find the condensation temperature in a trap, the condensate fraction below it, and the number of atoms needed.`,
    `1995 年，科罗拉多和马萨诸塞的两个小组把铷原子和钠原子云冷却到几百纳开，看到中央出现了尖锐的原子峰：这是气体中最早的玻色–爱因斯坦凝聚体，距爱因斯坦预言它已经七十年。

原子不在盒子中，而在磁阱中，一个碗状的势。这改变了态的计数，也随之改变了开始凝聚的温度和凝聚体增长的快慢。

这节课求阱中的凝聚温度、其下的凝聚比例，以及所需的原子数。`,
  ),
  knowledgePoints: [trapTcKP, trapFractionKP, atomsNeededKP],
};

// Thermionic emission

/** RICHARDSON is the Richardson constant in A/(m²·K²). */
const RICHARDSON = 1.2e6;
/** richardsonTex states the Richardson constant. */
const richardsonTex = "$A_0 = 1.20 \\times 10^{6}\\ \\mathrm{A/(m^2 \\cdot K^2)}$";

const thermionicIntro = t(
  `In a hot metal the electrons fill states up to the Fermi level, and a few in the tail of the Fermi–Dirac distribution have enough energy to escape over the barrier, the **work function** $W$. Counting those that reach the surface moving outwards gives the **Richardson–Dushman law**

$$J = A_0T^{2}e^{-W/kT},$$

with $A_0 = \\frac{4\\pi mek^{2}}{h^{3}} = 1.20 \\times 10^{6}\\ \\mathrm{A/(m^2 \\cdot K^2)}$. Because $W \\gg kT$, the exponential makes the current very sensitive to temperature.`,
  `高温金属中电子填充到费米能级，费米–狄拉克分布尾部的少数电子有足够的能量越过势垒即**逸出功** $W$ 而逃逸。数出向外运动到达表面的电子，得到**理查森–杜什曼定律**

$$J = A_0T^{2}e^{-W/kT}，$$

$A_0 = \\frac{4\\pi mek^{2}}{h^{3}} = 1.20 \\times 10^{6}\\ \\mathrm{A/(m^2 \\cdot K^2)}$。由于 $W \\gg kT$，指数使电流对温度非常敏感。`,
);

/** emitterCases are a cathode's names in English and Chinese, its work function in eV, its temperature in K and its area in mm². */
const emitterCases: readonly (readonly [string, string, number, number, number])[] = [
  ["tungsten", "钨", 4.5, 2500, 10],
  ["thoriated-tungsten", "钍钨", 2.6, 1900, 1],
  ["oxide-coated", "氧化物涂层", 1.2, 1100, 0.1],
  ["lanthanum hexaboride", "六硼化镧", 2.7, 1800, 2],
  ["tantalum", "钽", 4.1, 2400, 5],
  ["tungsten", "钨", 4.5, 2800, 2],
  ["molybdenum", "钼", 4.3, 2200, 20],
  ["caesium-on-tungsten", "覆铯钨", 1.5, 900, 1],
  ["thoriated-tungsten", "钍钨", 2.6, 2000, 0.5],
  ["oxide-coated", "氧化物涂层", 1.2, 1000, 0.2],
  ["tantalum", "钽", 4.1, 2600, 1],
  ["lanthanum hexaboride", "六硼化镧", 2.7, 1700, 1],
];

const emissionKP = quantityKP(
  "current-from-a-hot-cathode",
  t("The current from a hot cathode", "热阴极的发射电流"),
  both(
    thermionicIntro,
    `Work out $\\frac{W}{kT}$ with $k$ in eV/K, then $J$, and multiply by the area in square metres.

> **Watch out.** Keep the $T^{2}$ in front, and turn mm² into m²: $1\\ \\mathrm{mm^2} = 10^{-6}\\ \\mathrm{m^2}$.`,
    `先用以 eV/K 计的 $k$ 算出 $\\frac{W}{kT}$，再求 $J$，乘以以平方米计的面积。

> **注意。** 前面的 $T^{2}$ 要保留，并把 mm² 换成 m²：$1\\ \\mathrm{mm^2} = 10^{-6}\\ \\mathrm{m^2}$。`,
  ),
  emitterCases,
  ([en, zh, w, temp, mm2]) => {
    const x = w / (K_EV * temp);
    const j = RICHARDSON * temp * temp * Math.exp(-x);
    const value = j * mm2 * 1e-6 * 1000;
    return {
      prompt: t(
        `A ${en} cathode (work function $${w}\\ \\mathrm{eV}$) with an emitting area of $${mm2}\\ \\mathrm{mm^2}$ is heated to $${temp}\\ \\mathrm{K}$. What current does it emit, by the Richardson–Dushman law? (${richardsonTex}, ${kEvTex}.)`,
        `一个${zh}阴极（逸出功 $${w}\\ \\mathrm{eV}$），发射面积 $${mm2}\\ \\mathrm{mm^2}$，被加热到 $${temp}\\ \\mathrm{K}$。按理查森–杜什曼定律，它发射多大的电流？（${richardsonTex}，${kEvTex}。）`,
      ),
      answer: value,
      unit: "mA",
      mistakes: [
        miss(RICHARDSON * Math.exp(-x) * mm2 * 1e-6 * 1000, "The law has T² in front of the exponential.", "定律中指数前有 T²。"),
        miss(
          RICHARDSON * temp * temp * Math.exp(-x / 2) * mm2 * 1e-6 * 1000,
          "The exponent is W/kT, not W/2kT.",
          "指数是 W/kT，不是 W/2kT。",
        ),
        miss(RICHARDSON * temp * Math.exp(-x) * mm2 * 1e-6 * 1000, "The prefactor goes as T², not T.", "前因子正比于 T²，不是 T。"),
      ],
      reason: t(
        `$\\frac{W}{kT} = \\frac{${w}}{8.617 \\times 10^{-5} \\times ${temp}} = ${sh(x, 4)}$, so

$$J = 1.20 \\times 10^{6} \\times ${temp}^{2} \\times e^{-${sh(x, 4)}} = ${sh(j)}\\ \\mathrm{A/m^2},$$

and $I = JA = ${sh(j)} \\times ${mm2} \\times 10^{-6} = ${qv(value, "mA")}$.`,
        `$\\frac{W}{kT} = \\frac{${w}}{8.617 \\times 10^{-5} \\times ${temp}} = ${sh(x, 4)}$，所以

$$J = 1.20 \\times 10^{6} \\times ${temp}^{2} \\times e^{-${sh(x, 4)}} = ${sh(j)}\\ \\mathrm{A/m^2}，$$

$I = JA = ${sh(j)} \\times ${mm2} \\times 10^{-6} = ${qv(value, "mA")}$。`,
      ),
      check: t(
        `$\\frac{W}{kT} = ${sh(x, 3)}$ is large, so only a tiny fraction $e^{-${sh(x, 3)}}$ of the electrons arriving at the surface escape; the huge prefactor $A_0T^{2} = ${sh(RICHARDSON * temp * temp)}\\ \\mathrm{A/m^2}$ makes up for it. ✓`,
        `$\\frac{W}{kT} = ${sh(x, 3)}$ 很大，所以到达表面的电子中只有极小比例 $e^{-${sh(x, 3)}}$ 能逃逸；巨大的前因子 $A_0T^{2} = ${sh(RICHARDSON * temp * temp)}\\ \\mathrm{A/m^2}$ 弥补了这一点。✓`,
      ),
    };
  },
);

/** heatingCases are a cathode's names in English and Chinese, its work function in eV and two temperatures in K. */
const heatingCases: readonly (readonly [string, string, number, number, number])[] = [
  ["tungsten", "钨", 4.5, 2400, 2500],
  ["thoriated-tungsten", "钍钨", 2.6, 1800, 2000],
  ["oxide-coated", "氧化物涂层", 1.2, 1000, 1100],
  ["tantalum", "钽", 4.1, 2200, 2400],
  ["lanthanum hexaboride", "六硼化镧", 2.7, 1700, 1800],
  ["tungsten", "钨", 4.5, 2500, 2700],
  ["molybdenum", "钼", 4.3, 2000, 2100],
  ["caesium-on-tungsten", "覆铯钨", 1.5, 800, 900],
  ["tungsten", "钨", 4.5, 2600, 2500],
  ["thoriated-tungsten", "钍钨", 2.6, 1900, 1950],
  ["oxide-coated", "氧化物涂层", 1.2, 1100, 950],
  ["lanthanum hexaboride", "六硼化镧", 2.7, 1600, 1900],
];

const heatingKP = quantityKP(
  "change-of-emission-with-temperature",
  t("The change of emission with temperature", "发射电流随温度的变化"),
  both(
    thermionicIntro,
    `Comparing two temperatures removes $A_0$:

$$\\frac{J_2}{J_1} = \\left(\\frac{T_2}{T_1}\\right)^{2}\\exp\\left[\\frac{W}{k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right].$$

The exponential dominates: a few per cent more temperature can double the current, which is why cathode heaters are regulated closely.

> **Watch out.** Both factors count, but the exponential carries most of the change.`,
    `比较两个温度可消去 $A_0$：

$$\\frac{J_2}{J_1} = \\left(\\frac{T_2}{T_1}\\right)^{2}\\exp\\left[\\frac{W}{k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right]。$$

指数起主导作用：温度提高几个百分点就能使电流加倍，所以阴极加热器要严格稳定。

> **注意。** 两个因子都要计入，但变化主要来自指数。`,
  ),
  heatingCases,
  ([en, zh, w, t1, t2]) => {
    const expo = (w / K_EV) * (1 / t1 - 1 / t2);
    const value = (t2 / t1) ** 2 * Math.exp(expo);
    return {
      prompt: t(
        `A ${en} cathode (work function $${w}\\ \\mathrm{eV}$) is changed from $${t1}\\ \\mathrm{K}$ to $${t2}\\ \\mathrm{K}$. By what factor does its emission current change? (${kEvTex}.)`,
        `一个${zh}阴极（逸出功 $${w}\\ \\mathrm{eV}$）的温度从 $${t1}\\ \\mathrm{K}$ 变为 $${t2}\\ \\mathrm{K}$。它的发射电流变为原来的多少倍？（${kEvTex}。）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(Math.exp(expo), "Keep the factor (T₂/T₁)² from the prefactor.", "要保留前因子带来的 (T₂/T₁)²。"),
        miss((t2 / t1) ** 2, "The exponential factor carries most of the change.", "变化主要来自指数因子。"),
        miss((t2 / t1) ** 2 * Math.exp(-expo), "Mind the sign: a hotter cathode emits more.", "注意符号：温度越高发射越多。"),
      ],
      reason: t(
        `$\\frac{W}{k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right) = \\frac{${w}}{8.617 \\times 10^{-5}}\\left(\\frac{1}{${t1}} - \\frac{1}{${t2}}\\right) = ${sh(expo, 4)}$, so

$$\\frac{J_2}{J_1} = \\left(\\frac{${t2}}{${t1}}\\right)^{2} \\times e^{${sh(expo, 4)}} = ${sh((t2 / t1) ** 2, 4)} \\times ${sh(Math.exp(expo), 4)} = ${qv(value, "")}.$$`,
        `$\\frac{W}{k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right) = \\frac{${w}}{8.617 \\times 10^{-5}}\\left(\\frac{1}{${t1}} - \\frac{1}{${t2}}\\right) = ${sh(expo, 4)}$，所以

$$\\frac{J_2}{J_1} = \\left(\\frac{${t2}}{${t1}}\\right)^{2} \\times e^{${sh(expo, 4)}} = ${sh((t2 / t1) ** 2, 4)} \\times ${sh(Math.exp(expo), 4)} = ${qv(value, "")}。$$`,
      ),
      check: t(
        `${t2 > t1 ? "Hotter, so the current grows" : "Cooler, so the current falls"}, and the exponential factor $${sh(Math.exp(expo), 3)}$ outweighs the $T^{2}$ factor $${sh((t2 / t1) ** 2, 3)}$. ✓`,
        `${t2 > t1 ? "温度升高，电流增大" : "温度降低，电流减小"}，指数因子 $${sh(Math.exp(expo), 3)}$ 远比 $T^{2}$ 因子 $${sh((t2 / t1) ** 2, 3)}$ 重要。✓`,
      ),
    };
  },
);

/** measuredCases are a temperature in K and a measured current density in A/m². */
const measuredCases: readonly (readonly [number, number])[] = [
  [2500, 5000],
  [2000, 300],
  [1500, 1e4],
  [1200, 50],
  [1800, 2e5],
  [2200, 3000],
  [1000, 2000],
  [2700, 1e5],
  [1600, 0.5],
  [900, 10],
  [2400, 800],
  [1100, 3e3],
];

const workFunctionKP = quantityKP(
  "work-function-from-emission",
  t("The work function from emission", "由发射电流求逸出功"),
  both(
    thermionicIntro,
    `Solve the Richardson–Dushman law for $W$:

$$W = kT\\ln\\frac{A_0T^{2}}{J}.$$

In practice one plots $\\ln\\frac{J}{T^{2}}$ against $\\frac{1}{T}$ (a **Richardson plot**), whose slope is $-\\frac{W}{k}$; a single measurement with the ideal $A_0$ gives an estimate.

> **Watch out.** Include $T^{2}$ inside the logarithm, and use the natural logarithm.`,
    `由理查森–杜什曼定律解出 $W$：

$$W = kT\\ln\\frac{A_0T^{2}}{J}。$$

实际中画 $\\ln\\frac{J}{T^{2}}$ 对 $\\frac{1}{T}$ 的图（**理查森图**），斜率为 $-\\frac{W}{k}$；用理想的 $A_0$ 做一次测量可以得到估计值。

> **注意。** 对数内要包括 $T^{2}$，并且用自然对数。`,
  ),
  measuredCases,
  ([temp, j]) => {
    const kt = K_EV * temp;
    const value = kt * Math.log((RICHARDSON * temp * temp) / j);
    return {
      prompt: t(
        `A cathode at $${temp}\\ \\mathrm{K}$ emits a current density of $${sh(j)}\\ \\mathrm{A/m^2}$. Taking the ideal Richardson constant, what is its work function? (${richardsonTex}, ${kEvTex}.)`,
        `一个 $${temp}\\ \\mathrm{K}$ 的阴极发射电流密度为 $${sh(j)}\\ \\mathrm{A/m^2}$。取理想的理查森常数，它的逸出功是多少？（${richardsonTex}，${kEvTex}。）`,
      ),
      answer: value,
      unit: "eV",
      mistakes: [
        miss(kt * Math.log(RICHARDSON / j), "Include T² inside the logarithm: W = kT ln(A₀T²/J).", "对数内要包括 T²：W = kT ln(A₀T²/J)。"),
        miss(kt * Math.log10((RICHARDSON * temp * temp) / j), "Use the natural logarithm.", "要用自然对数。"),
        miss(kt * Math.log((RICHARDSON * temp) / j), "The prefactor is A₀T², not A₀T.", "前因子是 A₀T²，不是 A₀T。"),
      ],
      reason: t(
        `$kT = ${sh(kt)}\\ \\mathrm{eV}$ and $\\frac{A_0T^{2}}{J} = \\frac{1.20 \\times 10^{6} \\times ${temp}^{2}}{${sh(j)}} = ${sh((RICHARDSON * temp * temp) / j)}$, so

$$W = ${sh(kt)} \\times \\ln ${sh((RICHARDSON * temp * temp) / j)} = ${qv(value, "eV")}.$$`,
        `$kT = ${sh(kt)}\\ \\mathrm{eV}$，$\\frac{A_0T^{2}}{J} = \\frac{1.20 \\times 10^{6} \\times ${temp}^{2}}{${sh(j)}} = ${sh((RICHARDSON * temp * temp) / j)}$，所以

$$W = ${sh(kt)} \\times \\ln ${sh((RICHARDSON * temp * temp) / j)} = ${qv(value, "eV")}。$$`,
      ),
      check: t(
        `Put back: $1.20 \\times 10^{6} \\times ${temp}^{2} \\times e^{-${sh(value / kt, 4)}} = ${sh(RICHARDSON * temp * temp * Math.exp(-value / kt))}\\ \\mathrm{A/m^2}$. Work functions of metals lie between about 2 and 6 eV. ✓`,
        `代回：$1.20 \\times 10^{6} \\times ${temp}^{2} \\times e^{-${sh(value / kt, 4)}} = ${sh(RICHARDSON * temp * temp * Math.exp(-value / kt))}\\ \\mathrm{A/m^2}$。金属的逸出功大约在 2 到 6 eV 之间。✓`,
      ),
    };
  },
);

/** thermionicEmission teaches the Richardson–Dushman law of electrons boiling off a hot metal. */
export const thermionicEmission: TopicDef = {
  id: "thermionic-emission",
  title: t("Thermionic Emission", "热电子发射"),
  summary: t(
    "Use the Richardson–Dushman law J = A₀T²e^(−W/kT): find the current from a hot cathode, how it changes with temperature, and a work function from a measured current.",
    "运用理查森–杜什曼定律 J = A₀T²e^(−W/kT)：求热阴极的发射电流、电流随温度的变化，以及由测得的电流求逸出功。",
  ),
  strand: "thermal",
  prerequisites: ["degenerate-fermi-gas"],
  encompasses: [],
  intro: t(
    `Heat a metal filament white-hot and electrons boil off it. Edison saw this in 1883 without understanding it; it became the basis of radio valves, cathode-ray television, X-ray tubes and the electron guns of electron microscopes.

The electrons that escape are the rare ones in the high-energy tail of the Fermi–Dirac distribution, so the current depends on temperature through a Boltzmann-like factor. Owen Richardson won the 1928 Nobel Prize for the law.

In this lesson you find the current from a hot cathode, how it changes with temperature, and a work function from a measurement.`,
    `把金属灯丝加热到白炽，电子就会从中"蒸发"出来。爱迪生在 1883 年看到了这一现象却不理解它；后来它成为电子管收音机、阴极射线电视、X 射线管和电子显微镜电子枪的基础。

逃逸的电子是费米–狄拉克分布高能尾部中少有的那些，所以电流通过一个类似玻尔兹曼的因子依赖于温度。欧文·理查森因这条定律获得 1928 年诺贝尔奖。

这节课求热阴极的发射电流、电流随温度的变化，以及由测量求逸出功。`,
  ),
  knowledgePoints: [emissionKP, heatingKP, workFunctionKP],
};

// Landau theory of phase transitions

const landauIntro = t(
  `Near a continuous phase transition, Landau wrote the free energy per mole as a power series in the **order parameter** $m$, which is zero above $T_c$ and grows below it:

$$f(m) = f_0 + a(T - T_c)m^{2} + bm^{4},$$

with $a > 0$ and $b > 0$. Above $T_c$ the minimum is at $m = 0$; below it the $m^{2}$ term turns negative and the minimum moves to

$$m_0 = \\sqrt{\\frac{a(T_c - T)}{2b}}.$$

The same picture fits magnets, liquid crystals, superconductors and alloys that order.`,
  `在连续相变附近，朗道把每摩尔的自由能写成**序参量** $m$ 的幂级数，$m$ 在 $T_c$ 以上为零，在其下增大：

$$f(m) = f_0 + a(T - T_c)m^{2} + bm^{4}，$$

$a > 0$，$b > 0$。在 $T_c$ 以上，极小值在 $m = 0$；在其下，$m^{2}$ 项变为负，极小值移到

$$m_0 = \\sqrt{\\frac{a(T_c - T)}{2b}}。$$

同一图像适用于磁体、液晶、超导体和有序化的合金。`,
);

/** landauCases are the coefficients a in J/(mol·K) and b in J/mol, the critical temperature and a temperature below it, both in K. */
const landauCases: readonly (readonly [number, number, number, number])[] = [
  [2, 50, 300, 280],
  [5, 200, 600, 550],
  [1, 20, 120, 100],
  [8, 500, 1000, 900],
  [3, 100, 400, 390],
  [0.5, 10, 50, 40],
  [4, 300, 750, 700],
  [10, 1000, 1200, 1100],
  [1.5, 40, 200, 150],
  [6, 250, 500, 480],
  [2.5, 80, 350, 300],
  [0.8, 15, 90, 60],
];

const orderKP = quantityKP(
  "order-parameter-below-the-transition",
  t("The order parameter below the transition", "相变以下的序参量"),
  both(
    landauIntro,
    `Set $\\frac{df}{dm} = 2a(T - T_c)m + 4bm^{3} = 0$: either $m = 0$ or $m^{2} = \\frac{a(T_c - T)}{2b}$. Below $T_c$ the second is the minimum, so $m_0 \\propto (T_c - T)^{1/2}$: Landau theory gives the critical exponent $\\beta = \\frac{1}{2}$.

> **Watch out.** The $2$ and the $4$ from differentiating give a $2b$ in the denominator, not $b$.`,
    `令 $\\frac{df}{dm} = 2a(T - T_c)m + 4bm^{3} = 0$：或 $m = 0$，或 $m^{2} = \\frac{a(T_c - T)}{2b}$。在 $T_c$ 以下后者是极小值，所以 $m_0 \\propto (T_c - T)^{1/2}$：朗道理论给出临界指数 $\\beta = \\frac{1}{2}$。

> **注意。** 求导得到的 $2$ 和 $4$ 使分母中为 $2b$，不是 $b$。`,
  ),
  landauCases,
  ([a, b, tc, temp]) => {
    const value = Math.sqrt((a * (tc - temp)) / (2 * b));
    return {
      prompt: t(
        `A material's Landau free energy per mole is $f = f_0 + a(T - T_c)m^{2} + bm^{4}$ with $a = ${a}\\ \\mathrm{J/(mol \\cdot K)}$, $b = ${b}\\ \\mathrm{J/mol}$ and $T_c = ${tc}\\ \\mathrm{K}$. What is the equilibrium order parameter $m$ at $${temp}\\ \\mathrm{K}$?`,
        `某材料每摩尔的朗道自由能为 $f = f_0 + a(T - T_c)m^{2} + bm^{4}$，$a = ${a}\\ \\mathrm{J/(mol \\cdot K)}$，$b = ${b}\\ \\mathrm{J/mol}$，$T_c = ${tc}\\ \\mathrm{K}$。在 $${temp}\\ \\mathrm{K}$ 时平衡序参量 $m$ 是多少？`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(
          Math.sqrt((a * (tc - temp)) / b),
          "df/dm = 2a(T − T_c)m + 4bm³ gives m² = a(T_c − T)/(2b).",
          "df/dm = 2a(T − T_c)m + 4bm³ 给出 m² = a(T_c − T)/(2b)。",
        ),
        miss((a * (tc - temp)) / (2 * b), "That is m²; take the square root.", "这是 m²；要开平方。"),
        miss(
          Math.sqrt((a * (tc - temp)) / (4 * b)),
          "Differentiating m⁴ gives 4m³ and m² gives 2m: the ratio is 2b.",
          "m⁴ 求导得 4m³，m² 求导得 2m：比值给出 2b。",
        ),
      ],
      reason: t(
        `$$m_0 = \\sqrt{\\frac{a(T_c - T)}{2b}} = \\sqrt{\\frac{${a} \\times ${tc - temp}}{2 \\times ${b}}} = ${qv(value, "")}.$$`,
        `$$m_0 = \\sqrt{\\frac{a(T_c - T)}{2b}} = \\sqrt{\\frac{${a} \\times ${tc - temp}}{2 \\times ${b}}} = ${qv(value, "")}。$$`,
      ),
      check: t(
        `At $m_0$, $\\frac{df}{dm} = 2 \\times ${a} \\times (${temp - tc}) \\times ${sh(value, 4)} + 4 \\times ${b} \\times ${sh(value, 4)}^{3} = ${sh(Math.abs(2 * a * (temp - tc) * value + 4 * b * value ** 3) < 1e-9 ? 0 : 2 * a * (temp - tc) * value + 4 * b * value ** 3)}$. ✓`,
        `在 $m_0$ 处，$\\frac{df}{dm} = 2 \\times ${a} \\times (${temp - tc}) \\times ${sh(value, 4)} + 4 \\times ${b} \\times ${sh(value, 4)}^{3} = ${sh(Math.abs(2 * a * (temp - tc) * value + 4 * b * value ** 3) < 1e-9 ? 0 : 2 * a * (temp - tc) * value + 4 * b * value ** 3)}$。✓`,
      ),
    };
  },
);

const jumpKP = quantityKP(
  "jump-in-heat-capacity-at-the-transition",
  t("The jump in heat capacity at the transition", "相变处的热容跃变"),
  both(
    landauIntro,
    `Below $T_c$, putting $m_0$ back gives $f = f_0 - \\frac{a^{2}(T_c - T)^{2}}{4b}$. Then $S = -\\frac{\\partial f}{\\partial T}$ gains $-\\frac{a^{2}(T_c - T)}{2b}$ and $C = T\\frac{\\partial S}{\\partial T}$ gains $\\frac{a^{2}T}{2b}$. So at $T_c$ the heat capacity jumps by

$$\\Delta C = \\frac{a^{2}T_c}{2b},$$

with no latent heat: the transition is of second order.

> **Watch out.** The jump is at $T_c$: use $T_c$, and square $a$.`,
    `在 $T_c$ 以下代回 $m_0$ 得 $f = f_0 - \\frac{a^{2}(T_c - T)^{2}}{4b}$。于是 $S = -\\frac{\\partial f}{\\partial T}$ 多出 $-\\frac{a^{2}(T_c - T)}{2b}$，$C = T\\frac{\\partial S}{\\partial T}$ 多出 $\\frac{a^{2}T}{2b}$。所以在 $T_c$ 处热容跃变

$$\\Delta C = \\frac{a^{2}T_c}{2b}，$$

没有潜热：这是二级相变。

> **注意。** 跃变发生在 $T_c$：用 $T_c$，并把 $a$ 平方。`,
  ),
  landauCases,
  ([a, b, tc]) => {
    const value = (a * a * tc) / (2 * b);
    return {
      prompt: t(
        `A material's Landau free energy per mole is $f = f_0 + a(T - T_c)m^{2} + bm^{4}$ with $a = ${a}\\ \\mathrm{J/(mol \\cdot K)}$, $b = ${b}\\ \\mathrm{J/mol}$ and $T_c = ${tc}\\ \\mathrm{K}$. By how much does its molar heat capacity jump on cooling through $T_c$?`,
        `某材料每摩尔的朗道自由能为 $f = f_0 + a(T - T_c)m^{2} + bm^{4}$，$a = ${a}\\ \\mathrm{J/(mol \\cdot K)}$，$b = ${b}\\ \\mathrm{J/mol}$，$T_c = ${tc}\\ \\mathrm{K}$。冷却经过 $T_c$ 时，它的摩尔热容跃变多少？`,
      ),
      answer: value,
      unit: "J/(mol·K)",
      mistakes: [
        miss(
          (a * a * tc) / (4 * b),
          "f gains −a²(T_c − T)²/(4b), and C = −T ∂²f/∂T² doubles the 1/4 to 1/2.",
          "f 多出 −a²(T_c − T)²/(4b)，C = −T ∂²f/∂T² 使 1/4 变成 1/2。",
        ),
        miss((a * a) / (2 * b), "C = T ∂S/∂T: multiply by T_c.", "C = T ∂S/∂T：要乘以 T_c。"),
        miss((a * tc) / (2 * b), "Square a: the free energy gained goes as a².", "要把 a 平方：自由能的变化正比于 a²。"),
      ],
      reason: t(
        `$$\\Delta C = \\frac{a^{2}T_c}{2b} = \\frac{${a}^{2} \\times ${tc}}{2 \\times ${b}} = ${qv(value, "J/(mol·K)")}.$$`,
        `$$\\Delta C = \\frac{a^{2}T_c}{2b} = \\frac{${a}^{2} \\times ${tc}}{2 \\times ${b}} = ${qv(value, "J/(mol·K)")}。$$`,
      ),
      check: t(
        `The ordered phase has the extra heat capacity, since ordering releases entropy as it cools; mean-field theory predicts a jump, not the divergence real magnets show. ✓`,
        `有序相有额外的热容，因为冷却时有序化释放熵；平均场理论预言的是跃变，而不是真实磁体中的发散。✓`,
      ),
    };
  },
);

/** targetCases are the coefficients a in J/(mol·K) and b in J/mol, the critical temperature in K and a target order parameter. */
const targetCases: readonly (readonly [number, number, number, number])[] = [
  [2, 50, 300, 0.5],
  [5, 200, 600, 0.8],
  [1, 20, 120, 0.6],
  [8, 500, 1000, 0.4],
  [3, 100, 400, 0.3],
  [0.5, 10, 50, 0.9],
  [4, 300, 750, 0.5],
  [10, 1000, 1200, 0.7],
  [1.5, 40, 200, 0.75],
  [6, 250, 500, 0.2],
  [2.5, 80, 350, 0.65],
  [0.8, 15, 90, 1],
];

const targetKP = quantityKP(
  "temperature-for-a-given-order",
  t("The temperature for a given order", "达到给定序参量的温度"),
  both(
    landauIntro,
    `Turn $m_0^{2} = \\frac{a(T_c - T)}{2b}$ round:

$$T = T_c - \\frac{2bm^{2}}{a}.$$

The further below $T_c$, the larger the order; a small $a$ or a large $b$ means the order grows slowly.

> **Watch out.** Subtract from $T_c$: order grows on **cooling**.`,
    `把 $m_0^{2} = \\frac{a(T_c - T)}{2b}$ 反过来：

$$T = T_c - \\frac{2bm^{2}}{a}。$$

越低于 $T_c$，序参量越大；$a$ 小或 $b$ 大意味着序参量增长得慢。

> **注意。** 要从 $T_c$ 中减去：序在**冷却**时增长。`,
  ),
  targetCases,
  ([a, b, tc, m]) => {
    const value = tc - (2 * b * m * m) / a;
    return {
      prompt: t(
        `A material's Landau free energy per mole is $f = f_0 + a(T - T_c)m^{2} + bm^{4}$ with $a = ${a}\\ \\mathrm{J/(mol \\cdot K)}$, $b = ${b}\\ \\mathrm{J/mol}$ and $T_c = ${tc}\\ \\mathrm{K}$. At what temperature does the equilibrium order parameter reach $m = ${m}$?`,
        `某材料每摩尔的朗道自由能为 $f = f_0 + a(T - T_c)m^{2} + bm^{4}$，$a = ${a}\\ \\mathrm{J/(mol \\cdot K)}$，$b = ${b}\\ \\mathrm{J/mol}$，$T_c = ${tc}\\ \\mathrm{K}$。在什么温度平衡序参量达到 $m = ${m}$？`,
      ),
      answer: value,
      unit: "K",
      mistakes: [
        miss(tc - (b * m * m) / a, "m² = a(T_c − T)/(2b), so T_c − T = 2bm²/a.", "m² = a(T_c − T)/(2b)，所以 T_c − T = 2bm²/a。"),
        miss(tc + (2 * b * m * m) / a, "Order grows below T_c: subtract.", "序在 T_c 以下增长：要减去。"),
        miss(tc - (2 * b * m) / a, "The order parameter enters squared.", "序参量要平方。"),
      ],
      reason: t(
        `$$T = T_c - \\frac{2bm^{2}}{a} = ${tc} - \\frac{2 \\times ${b} \\times ${m}^{2}}{${a}} = ${qv(value, "K")}.$$`,
        `$$T = T_c - \\frac{2bm^{2}}{a} = ${tc} - \\frac{2 \\times ${b} \\times ${m}^{2}}{${a}} = ${qv(value, "K")}。$$`,
      ),
      check: t(
        `Put back: $\\sqrt{\\frac{${a} \\times ${sh(tc - value)}}{2 \\times ${b}}} = ${sh(Math.sqrt((a * (tc - value)) / (2 * b)))}$. ✓`,
        `代回：$\\sqrt{\\frac{${a} \\times ${sh(tc - value)}}{2 \\times ${b}}} = ${sh(Math.sqrt((a * (tc - value)) / (2 * b)))}$。✓`,
      ),
    };
  },
);

/** landauTheory teaches Landau's free energy of a continuous phase transition: the order parameter, the jump in heat capacity and the temperature for a given order. */
export const landauTheory: TopicDef = {
  id: "landau-theory-of-phase-transitions",
  title: t("Landau Theory of Phase Transitions", "朗道相变理论"),
  summary: t(
    "Expand the free energy as a(T − T_c)m² + bm⁴: find the order parameter √(a(T_c − T)/2b) below the transition, the jump a²T_c/2b in heat capacity, and the temperature at which the order reaches a given value.",
    "把自由能展开为 a(T − T_c)m² + bm⁴：求相变以下的序参量 √(a(T_c − T)/2b)、热容跃变 a²T_c/2b，以及序参量达到给定值时的温度。",
  ),
  strand: "thermal",
  prerequisites: ["critical-exponents"],
  encompasses: [],
  intro: t(
    `A magnet, a superconductor and a brass alloy that orders on cooling look nothing alike, yet near their transitions they behave the same way. In 1937 Lev Landau saw why: near the transition only the order parameter and the symmetry matter, and the free energy can be expanded in powers of it.

Two coefficients then predict how the order grows, the jump in heat capacity, and the critical exponents of mean-field theory. Landau theory is the starting point for the modern theory of critical phenomena.

In this lesson you find the order parameter below the transition, the jump in heat capacity, and the temperature at which the order reaches a given value.`,
    `磁体、超导体和冷却时有序化的黄铜合金看上去毫无共同之处，但在相变附近它们的行为却相同。1937 年列夫·朗道看出了原因：在相变附近只有序参量和对称性起作用，自由能可以按序参量的幂展开。

于是两个系数就能预言序如何增长、热容的跃变，以及平均场理论的临界指数。朗道理论是现代临界现象理论的出发点。

这节课求相变以下的序参量、热容的跃变，以及序参量达到给定值时的温度。`,
  ),
  knowledgePoints: [orderKP, jumpKP, targetKP],
};

// Nucleation and supercooling

const nucleationIntro = t(
  `A liquid cooled by $\\Delta T$ below its melting point $T_m$ gains free energy $\\Delta g = \\frac{L\\,\\Delta T}{T_m}$ per unit volume by freezing, where $L$ is the latent heat per unit volume. But a small solid nucleus also creates an interface of energy $\\sigma$ per unit area. A sphere of radius $r$ therefore changes the free energy by

$$\\Delta G(r) = -\\frac{4}{3}\\pi r^{3}\\Delta g + 4\\pi r^{2}\\sigma.$$

This rises to a maximum at the **critical radius** $r^* = \\frac{2\\sigma}{\\Delta g}$, where $\\Delta G^* = \\frac{16\\pi\\sigma^{3}}{3\\Delta g^{2}}$. Smaller nuclei melt again; larger ones grow.`,
  `液体冷却到熔点 $T_m$ 以下 $\\Delta T$ 时，凝固使单位体积的自由能降低 $\\Delta g = \\frac{L\\,\\Delta T}{T_m}$，$L$ 是单位体积的潜热。但小的固体晶核还会产生单位面积能量为 $\\sigma$ 的界面。所以半径为 $r$ 的球使自由能改变

$$\\Delta G(r) = -\\frac{4}{3}\\pi r^{3}\\Delta g + 4\\pi r^{2}\\sigma。$$

它在**临界半径** $r^* = \\frac{2\\sigma}{\\Delta g}$ 处达到最大值 $\\Delta G^* = \\frac{16\\pi\\sigma^{3}}{3\\Delta g^{2}}$。更小的晶核会重新熔化；更大的会长大。`,
);

/** meltCases are a substance's names in English and Chinese, its solid–liquid interface energy in J/m², latent heat in J/m³, melting point in K, supercooling in K and molar volume of the solid in cm³/mol. */
const meltCases: readonly (readonly [string, string, number, number, number, number, number])[] = [
  ["water", "水", 0.033, 3.06e8, 273, 40, 19.6],
  ["copper", "铜", 0.177, 1.88e9, 1356, 236, 7.11],
  ["nickel", "镍", 0.255, 2.53e9, 1728, 319, 6.59],
  ["aluminium", "铝", 0.093, 1.07e9, 933, 130, 10],
  ["gold", "金", 0.132, 1.23e9, 1336, 230, 10.2],
  ["lead", "铅", 0.033, 2.6e8, 600, 80, 18.3],
  ["iron", "铁", 0.204, 1.97e9, 1810, 295, 7.09],
  ["water", "水", 0.033, 3.06e8, 273, 20, 19.6],
  ["copper", "铜", 0.177, 1.88e9, 1356, 150, 7.11],
  ["aluminium", "铝", 0.093, 1.07e9, 933, 60, 10],
  ["tin", "锡", 0.055, 4.2e8, 505, 105, 16.3],
  ["silver", "银", 0.126, 1.1e9, 1235, 227, 10.3],
];

/** nucleus works out the free energy gain per volume, the critical radius and the barrier of a case of nucleation. */
const nucleus = (sigma: number, latent: number, tm: number, dt: number) => {
  const dg = (latent * dt) / tm;
  const rStar = (2 * sigma) / dg;
  const barrier = (16 * Math.PI * sigma ** 3) / (3 * dg * dg);
  return { dg, rStar, barrier };
};

const radiusKP = quantityKP(
  "critical-radius-of-a-nucleus",
  t("The critical radius of a nucleus", "晶核的临界半径"),
  both(
    nucleationIntro,
    `Setting $\\frac{d\\Delta G}{dr} = -4\\pi r^{2}\\Delta g + 8\\pi r\\sigma = 0$ gives $r^* = \\frac{2\\sigma}{\\Delta g} = \\frac{2\\sigma T_m}{L\\,\\Delta T}$. The deeper the supercooling, the smaller the nucleus that can survive.

> **Watch out.** $\\Delta g$ is the latent heat times $\\frac{\\Delta T}{T_m}$, not the latent heat itself: just below the melting point the driving force is tiny.`,
    `令 $\\frac{d\\Delta G}{dr} = -4\\pi r^{2}\\Delta g + 8\\pi r\\sigma = 0$ 得 $r^* = \\frac{2\\sigma}{\\Delta g} = \\frac{2\\sigma T_m}{L\\,\\Delta T}$。过冷越深，能存活的晶核越小。

> **注意。** $\\Delta g$ 是潜热乘以 $\\frac{\\Delta T}{T_m}$，不是潜热本身：刚低于熔点时驱动力极小。`,
  ),
  meltCases,
  ([en, zh, sigma, latent, tm, dt]) => {
    const { dg, rStar } = nucleus(sigma, latent, tm, dt);
    const value = rStar * 1e9;
    return {
      prompt: t(
        `Liquid ${en} (melting point $${tm}\\ \\mathrm{K}$, latent heat $${sh(latent)}\\ \\mathrm{J/m^3}$, solid–liquid interface energy $${sigma}\\ \\mathrm{J/m^2}$) is supercooled by $${dt}\\ \\mathrm{K}$. What is the critical radius of a solid nucleus?`,
        `液态${zh}（熔点 $${tm}\\ \\mathrm{K}$，潜热 $${sh(latent)}\\ \\mathrm{J/m^3}$，固液界面能 $${sigma}\\ \\mathrm{J/m^2}$）过冷 $${dt}\\ \\mathrm{K}$。固体晶核的临界半径是多少？`,
      ),
      answer: value,
      unit: "nm",
      mistakes: [
        miss((sigma / dg) * 1e9, "dΔG/dr = 0 gives r* = 2σ/Δg.", "dΔG/dr = 0 给出 r* = 2σ/Δg。"),
        miss(((2 * sigma) / latent) * 1e9, "The driving force is Δg = LΔT/T_m, not L.", "驱动力是 Δg = LΔT/T_m，不是 L。"),
        miss(
          ((3 * sigma) / dg) * 1e9,
          "Volume gains as r³ and surface costs as r²: the maximum is at 2σ/Δg.",
          "体积项正比于 r³，表面项正比于 r²：极大值在 2σ/Δg 处。",
        ),
      ],
      reason: t(
        `$\\Delta g = \\frac{L\\,\\Delta T}{T_m} = \\frac{${sh(latent)} \\times ${dt}}{${tm}} = ${sh(dg)}\\ \\mathrm{J/m^3}$, so

$$r^* = \\frac{2\\sigma}{\\Delta g} = \\frac{2 \\times ${sigma}}{${sh(dg)}} = ${sh(rStar)}\\ \\mathrm{m} = ${qv(value, "nm")}.$$`,
        `$\\Delta g = \\frac{L\\,\\Delta T}{T_m} = \\frac{${sh(latent)} \\times ${dt}}{${tm}} = ${sh(dg)}\\ \\mathrm{J/m^3}$，所以

$$r^* = \\frac{2\\sigma}{\\Delta g} = \\frac{2 \\times ${sigma}}{${sh(dg)}} = ${sh(rStar)}\\ \\mathrm{m} = ${qv(value, "nm")}。$$`,
      ),
      check: t(
        `A nanometre or so, a few atoms across: nuclei this small form only by chance, which is why pure liquids can stay supercooled. ✓`,
        `约一纳米，几个原子宽：这么小的晶核只能偶然形成，所以纯净液体能保持过冷。✓`,
      ),
    };
  },
);

const barrierKP = quantityKP(
  "barrier-to-nucleation",
  t("The barrier to nucleation", "成核势垒"),
  both(
    nucleationIntro,
    `Putting $r^*$ back,

$$\\Delta G^* = \\frac{16\\pi\\sigma^{3}}{3\\Delta g^{2}} = \\frac{16\\pi\\sigma^{3}T_m^{2}}{3L^{2}\\Delta T^{2}}.$$

The rate of nucleation goes as $e^{-\\Delta G^*/kT}$, and nuclei appear quickly once $\\Delta G^*$ falls to some $60$–$80\\,kT$; since $\\Delta G^* \\propto \\frac{1}{\\Delta T^{2}}$, that happens fairly suddenly as the liquid is cooled.

> **Watch out.** $\\sigma$ is cubed and $\\Delta g$ squared; turn joules into eV with $1\\ \\mathrm{eV} = 1.602 \\times 10^{-19}\\ \\mathrm{J}$.`,
    `代回 $r^*$，

$$\\Delta G^* = \\frac{16\\pi\\sigma^{3}}{3\\Delta g^{2}} = \\frac{16\\pi\\sigma^{3}T_m^{2}}{3L^{2}\\Delta T^{2}}。$$

成核速率正比于 $e^{-\\Delta G^*/kT}$，当 $\\Delta G^*$ 降到约 $60$–$80\\,kT$ 时晶核会迅速出现；由于 $\\Delta G^* \\propto \\frac{1}{\\Delta T^{2}}$，液体冷却时这会相当突然地发生。

> **注意。** $\\sigma$ 取立方，$\\Delta g$ 取平方；用 $1\\ \\mathrm{eV} = 1.602 \\times 10^{-19}\\ \\mathrm{J}$ 把焦耳换成 eV。`,
  ),
  meltCases,
  ([en, zh, sigma, latent, tm, dt]) => {
    const { dg, rStar, barrier } = nucleus(sigma, latent, tm, dt);
    const value = barrier / Q_E;
    return {
      prompt: t(
        `Liquid ${en} (melting point $${tm}\\ \\mathrm{K}$, latent heat $${sh(latent)}\\ \\mathrm{J/m^3}$, solid–liquid interface energy $${sigma}\\ \\mathrm{J/m^2}$) is supercooled by $${dt}\\ \\mathrm{K}$. How high is the free-energy barrier to forming a solid nucleus, in eV? ($1\\ \\mathrm{eV} = 1.602 \\times 10^{-19}\\ \\mathrm{J}$.)`,
        `液态${zh}（熔点 $${tm}\\ \\mathrm{K}$，潜热 $${sh(latent)}\\ \\mathrm{J/m^3}$，固液界面能 $${sigma}\\ \\mathrm{J/m^2}$）过冷 $${dt}\\ \\mathrm{K}$。形成固体晶核的自由能势垒有多高（以 eV 计）？（$1\\ \\mathrm{eV} = 1.602 \\times 10^{-19}\\ \\mathrm{J}$。）`,
      ),
      answer: value,
      unit: "eV",
      mistakes: [
        miss((barrier * 3) / Q_E, "ΔG* = 16πσ³/(3Δg²): keep the 3 in the denominator.", "ΔG* = 16πσ³/(3Δg²)：分母中的 3 要保留。"),
        miss(
          (4 * Math.PI * rStar * rStar * sigma) / Q_E,
          "That is the surface energy alone; the volume term takes back two thirds of it.",
          "这只是表面能；体积项抵消了其中的三分之二。",
        ),
        miss((16 * Math.PI * sigma ** 3) / (3 * latent * latent) / Q_E, "Use Δg = LΔT/T_m, not L.", "要用 Δg = LΔT/T_m，不是 L。"),
      ],
      reason: t(
        `$\\Delta g = \\frac{${sh(latent)} \\times ${dt}}{${tm}} = ${sh(dg)}\\ \\mathrm{J/m^3}$, so

$$\\Delta G^* = \\frac{16\\pi \\times ${sigma}^{3}}{3 \\times (${sh(dg)})^{2}} = ${sh(barrier)}\\ \\mathrm{J} = ${qv(value, "eV")}.$$`,
        `$\\Delta g = \\frac{${sh(latent)} \\times ${dt}}{${tm}} = ${sh(dg)}\\ \\mathrm{J/m^3}$，所以

$$\\Delta G^* = \\frac{16\\pi \\times ${sigma}^{3}}{3 \\times (${sh(dg)})^{2}} = ${sh(barrier)}\\ \\mathrm{J} = ${qv(value, "eV")}。$$`,
      ),
      check: t(
        `It is a third of the surface energy of the critical nucleus, $\\frac{1}{3} \\times 4\\pi r^{*2}\\sigma$; at $${tm - dt}\\ \\mathrm{K}$, $kT = ${sh(K_EV * (tm - dt))}\\ \\mathrm{eV}$, so the barrier is $${sh(value / (K_EV * (tm - dt)))}\\,kT$. ✓`,
        `它是临界晶核表面能 $4\\pi r^{*2}\\sigma$ 的三分之一；在 $${tm - dt}\\ \\mathrm{K}$ 时 $kT = ${sh(K_EV * (tm - dt))}\\ \\mathrm{eV}$，所以势垒为 $${sh(value / (K_EV * (tm - dt)))}\\,kT$。✓`,
      ),
    };
  },
);

/** N_A is Avogadro's number per mole. */
const N_A = 6.022e23;

const atomsKP = quantityKP(
  "atoms-in-a-critical-nucleus",
  t("The atoms in a critical nucleus", "临界晶核中的原子数"),
  both(
    nucleationIntro,
    `The critical nucleus holds its volume divided by the volume of one atom or molecule, $v = \\frac{V_m}{N_A}$:

$$n^* = \\frac{\\frac{4}{3}\\pi r^{*3}}{V_m/N_A}.$$

It comes to a few hundred: small enough to form by chance in a supercooled liquid, too large to form near the melting point.

> **Watch out.** Turn the molar volume from cm³/mol into m³/mol ($10^{-6}$), and cube the radius.`,
    `临界晶核中的原子（或分子）数等于它的体积除以一个原子的体积 $v = \\frac{V_m}{N_A}$：

$$n^* = \\frac{\\frac{4}{3}\\pi r^{*3}}{V_m/N_A}。$$

结果约几百个：小到能在过冷液体中偶然形成，又大到在熔点附近无法形成。

> **注意。** 要把摩尔体积从 cm³/mol 换成 m³/mol（$10^{-6}$），并把半径取立方。`,
  ),
  meltCases,
  ([en, zh, sigma, latent, tm, dt, vm]) => {
    const { rStar } = nucleus(sigma, latent, tm, dt);
    const per = (vm * 1e-6) / N_A;
    const value = ((4 / 3) * Math.PI * rStar ** 3) / per;
    return {
      prompt: t(
        `Liquid ${en} (melting point $${tm}\\ \\mathrm{K}$, latent heat $${sh(latent)}\\ \\mathrm{J/m^3}$, solid–liquid interface energy $${sigma}\\ \\mathrm{J/m^2}$, molar volume of the solid $${vm}\\ \\mathrm{cm^3/mol}$) is supercooled by $${dt}\\ \\mathrm{K}$. About how many ${en === "water" ? "molecules" : "atoms"} are in a critical nucleus? ($N_A = 6.022 \\times 10^{23}\\ \\mathrm{mol^{-1}}$.)`,
        `液态${zh}（熔点 $${tm}\\ \\mathrm{K}$，潜热 $${sh(latent)}\\ \\mathrm{J/m^3}$，固液界面能 $${sigma}\\ \\mathrm{J/m^2}$，固体摩尔体积 $${vm}\\ \\mathrm{cm^3/mol}$）过冷 $${dt}\\ \\mathrm{K}$。临界晶核中大约有多少个${en === "water" ? "分子" : "原子"}？（$N_A = 6.022 \\times 10^{23}\\ \\mathrm{mol^{-1}}$。）`,
      ),
      answer: value,
      unit: "",
      mistakes: [
        miss(value / 8, "r* = 2σ/Δg, not σ/Δg.", "r* = 2σ/Δg，不是 σ/Δg。"),
        miss(rStar ** 3 / per, "A sphere's volume is (4/3)πr³.", "球的体积是 (4/3)πr³。"),
        miss(
          (4 * Math.PI * rStar ** 2) / per ** (2 / 3),
          "Count the atoms in the volume, not on the surface.",
          "要数体积中的原子，不是表面上的。",
        ),
      ],
      reason: t(
        `$r^* = \\frac{2\\sigma T_m}{L\\,\\Delta T} = ${sh(rStar)}\\ \\mathrm{m}$ and $v = \\frac{${vm} \\times 10^{-6}}{6.022 \\times 10^{23}} = ${sh(per)}\\ \\mathrm{m^3}$, so

$$n^* = \\frac{\\frac{4}{3}\\pi(${sh(rStar)})^{3}}{${sh(per)}} = ${qv(value, "")}.$$`,
        `$r^* = \\frac{2\\sigma T_m}{L\\,\\Delta T} = ${sh(rStar)}\\ \\mathrm{m}$，$v = \\frac{${vm} \\times 10^{-6}}{6.022 \\times 10^{23}} = ${sh(per)}\\ \\mathrm{m^3}$，所以

$$n^* = \\frac{\\frac{4}{3}\\pi(${sh(rStar)})^{3}}{${sh(per)}} = ${qv(value, "")}。$$`,
      ),
      check: t(
        `Each ${en === "water" ? "molecule" : "atom"} is about $${sh(Math.cbrt(per) * 1e9)}\\ \\mathrm{nm}$ across, so the nucleus is about $${sh((2 * rStar) / Math.cbrt(per))}$ of them in diameter. ✓`,
        `每个${en === "water" ? "分子" : "原子"}约 $${sh(Math.cbrt(per) * 1e9)}\\ \\mathrm{nm}$ 宽，所以晶核直径约为 $${sh((2 * rStar) / Math.cbrt(per))}$ 个${en === "water" ? "分子" : "原子"}。✓`,
      ),
    };
  },
);

/** nucleationAndSupercooling teaches classical nucleation: the critical radius, the barrier and the size of a critical nucleus. */
export const nucleationAndSupercooling: TopicDef = {
  id: "nucleation-and-supercooling",
  title: t("Nucleation and Supercooling", "成核与过冷"),
  summary: t(
    "Balance the bulk gain against the surface cost of a solid nucleus: find the critical radius 2σ/Δg, the barrier 16πσ³/(3Δg²), and the number of atoms in a critical nucleus.",
    "使固体晶核的体积收益与表面代价平衡：求临界半径 2σ/Δg、势垒 16πσ³/(3Δg²)，以及临界晶核中的原子数。",
  ),
  strand: "thermal",
  prerequisites: ["clausius-clapeyron-and-phase-diagrams"],
  encompasses: [],
  intro: t(
    `Pure water in a clean bottle can be cooled well below $0\\ ^{\\circ}\\mathrm{C}$ without freezing, then freeze in a flash when it is tapped. Clouds hold droplets of liquid water at $-30\\ ^{\\circ}\\mathrm{C}$. The phase diagram says ice is stable, but the ice has to start somewhere.

A tiny crystal costs surface energy that its small volume cannot repay, so below a critical size it melts again. That barrier explains supercooling, cloud seeding, the grain size of cast metals and why hand warmers click.

In this lesson you find the critical radius of a nucleus, the barrier to nucleation and the number of atoms in a critical nucleus.`,
    `干净瓶子里的纯水可以冷却到远低于 $0\\ ^{\\circ}\\mathrm{C}$ 而不结冰，一敲瓶子却瞬间冻结。云中有 $-30\\ ^{\\circ}\\mathrm{C}$ 的液态水滴。相图说冰是稳定的，但冰总得从某处开始形成。

微小的晶体要付出表面能，而它很小的体积无法偿还，所以小于临界尺寸时它会重新熔化。这个势垒解释了过冷、人工降雨、铸造金属的晶粒大小，以及暖手袋为什么一按就发热。

这节课求晶核的临界半径、成核势垒，以及临界晶核中的原子数。`,
  ),
  knowledgePoints: [radiusKP, barrierKP, atomsKP],
};

// The Ising model in two dimensions

/** ONSAGER is ln(1 + √2)/2, so that kT_c = J / ONSAGER for the square lattice. */
const ONSAGER = Math.log(1 + Math.SQRT2) / 2;

const onsagerIntro = t(
  `On a square lattice of spins $s = \\pm 1$ with energy $-J\\sum s_is_j$ over neighbouring pairs, mean-field theory predicts $kT_c = zJ = 4J$. In 1944 Lars Onsager solved the model exactly and found a lower temperature,

$$kT_c = \\frac{2J}{\\ln(1 + \\sqrt 2)} = 2.269\\,J,$$

because fluctuations, which mean-field theory ignores, disorder the spins sooner. Below $T_c$ the spontaneous magnetization per spin is, as Yang later proved,

$$M = \\left[1 - \\sinh^{-4}\\left(\\frac{2J}{kT}\\right)\\right]^{1/8}.$$`,
  `在自旋 $s = \\pm 1$ 的正方晶格上，相邻对的能量为 $-J\\sum s_is_j$，平均场理论预言 $kT_c = zJ = 4J$。1944 年拉斯·昂萨格严格求解了这个模型，得到更低的温度

$$kT_c = \\frac{2J}{\\ln(1 + \\sqrt 2)} = 2.269\\,J，$$

因为平均场理论忽略的涨落会更早地使自旋无序。在 $T_c$ 以下，每个自旋的自发磁化强度为（后由杨振宁证明）

$$M = \\left[1 - \\sinh^{-4}\\left(\\frac{2J}{kT}\\right)\\right]^{1/8}。$$`,
);

/** couplingCases are a coupling energy in meV. */
const couplingCases: readonly number[] = [1, 2.5, 0.5, 5, 10, 0.2, 3, 7.5, 1.5, 20, 0.8, 4];

const onsagerTcKP = quantityKP(
  "critical-temperature-of-the-square-lattice",
  t("The critical temperature of the square lattice", "正方晶格的临界温度"),
  both(
    onsagerIntro,
    `Divide $2.269J$ by $k$, with $J$ in eV and $k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$. Mean-field theory overestimates the critical temperature by the factor $\\frac{4}{2.269} = 1.76$.

> **Watch out.** Each spin has four neighbours, but the exact answer is not $4J$: that is the mean-field value.`,
    `把 $2.269J$ 除以 $k$，$J$ 用 eV，$k = 8.617 \\times 10^{-5}\\ \\mathrm{eV/K}$。平均场理论把临界温度高估了 $\\frac{4}{2.269} = 1.76$ 倍。

> **注意。** 每个自旋有四个近邻，但精确答案不是 $4J$：那是平均场的值。`,
  ),
  couplingCases,
  (j) => {
    const value = j / 1000 / ONSAGER / K_EV;
    return {
      prompt: t(
        `A two-dimensional magnet is described by the Ising model on a square lattice with coupling $J = ${j}\\ \\mathrm{meV}$. What is its exact critical temperature? (${kEvTex}.)`,
        `某二维磁体可用正方晶格上的伊辛模型描述，耦合 $J = ${j}\\ \\mathrm{meV}$。它的精确临界温度是多少？（${kEvTex}。）`,
      ),
      answer: value,
      unit: "K",
      mistakes: [
        miss(
          (4 * j) / 1000 / K_EV,
          "kT_c = 4J is mean-field theory; Onsager's exact result is 2.269J.",
          "kT_c = 4J 是平均场理论；昂萨格的精确结果是 2.269J。",
        ),
        miss((2 * j) / 1000 / K_EV, "kT_c = 2J/ln(1 + √2), not 2J.", "kT_c = 2J/ln(1 + √2)，不是 2J。"),
        miss(
          (2 * j) / 1000 / Math.log10(1 + Math.SQRT2) / K_EV,
          "ln is the natural logarithm: ln(1 + √2) = 0.881.",
          "ln 是自然对数：ln(1 + √2) = 0.881。",
        ),
      ],
      reason: t(
        `$$T_c = \\frac{2J}{k\\ln(1 + \\sqrt 2)} = \\frac{2.269 \\times ${j} \\times 10^{-3}}{8.617 \\times 10^{-5}} = ${qv(value, "K")}.$$`,
        `$$T_c = \\frac{2J}{k\\ln(1 + \\sqrt 2)} = \\frac{2.269 \\times ${j} \\times 10^{-3}}{8.617 \\times 10^{-5}} = ${qv(value, "K")}。$$`,
      ),
      check: t(
        `Mean-field theory would give $\\frac{4J}{k} = ${sh((4 * j) / 1000 / K_EV)}\\ \\mathrm{K}$, $1.76$ times higher. ✓`,
        `平均场理论会给出 $\\frac{4J}{k} = ${sh((4 * j) / 1000 / K_EV)}\\ \\mathrm{K}$，高 $1.76$ 倍。✓`,
      ),
    };
  },
);

/** magnetCases are a coupling in meV and a temperature as a fraction of the exact critical temperature. */
const magnetCases: readonly (readonly [number, number])[] = [
  [1, 0.88],
  [2, 0.8],
  [5, 0.9],
  [1.5, 0.95],
  [3, 0.96],
  [0.5, 0.93],
  [10, 0.99],
  [4, 0.92],
  [2.5, 0.85],
  [8, 0.75],
  [1, 0.97],
  [6, 0.98],
];

const magnetizationKP = quantityKP(
  "spontaneous-magnetization-of-the-square-lattice",
  t("The spontaneous magnetization of the square lattice", "正方晶格的自发磁化"),
  both(
    onsagerIntro,
    `Work out $\\frac{2J}{kT}$, then $\\sinh$ of it, raise to the power $-4$, take from $1$ and raise to $\\frac{1}{8}$. The small exponent means $M$ stays close to $1$ until very near $T_c$ and then drops steeply: $M \\propto (T_c - T)^{1/8}$, so $\\beta = \\frac{1}{8}$, not mean-field's $\\frac{1}{2}$.

> **Watch out.** It is $\\sinh^{-4}$, the fourth power of $\\frac{1}{\\sinh}$, and the whole bracket goes to the power $\\frac{1}{8}$.`,
    `先求 $\\frac{2J}{kT}$，再求它的 $\\sinh$，取 $-4$ 次方，用 $1$ 减去，再取 $\\frac{1}{8}$ 次方。小的指数意味着 $M$ 一直接近 $1$，直到非常接近 $T_c$ 时才急剧下降：$M \\propto (T_c - T)^{1/8}$，所以 $\\beta = \\frac{1}{8}$，而不是平均场的 $\\frac{1}{2}$。

> **注意。** 是 $\\sinh^{-4}$，即 $\\frac{1}{\\sinh}$ 的四次方，整个方括号取 $\\frac{1}{8}$ 次方。`,
  ),
  magnetCases,
  ([j, frac]) => {
    const tc = j / 1000 / ONSAGER / K_EV;
    const temp = Number((frac * tc).toPrecision(3));
    const x = (2 * j) / 1000 / (K_EV * temp);
    const inner = 1 - Math.sinh(x) ** -4;
    const value = inner ** 0.125 * 100;
    return {
      prompt: t(
        `A two-dimensional Ising magnet on a square lattice has coupling $J = ${j}\\ \\mathrm{meV}$. What is its spontaneous magnetization at $${temp}\\ \\mathrm{K}$, as a percentage of full alignment? (${kEvTex}.)`,
        `正方晶格上的二维伊辛磁体耦合 $J = ${j}\\ \\mathrm{meV}$。在 $${temp}\\ \\mathrm{K}$ 时，它的自发磁化强度是完全排列时的百分之几？（${kEvTex}。）`,
      ),
      answer: value,
      unit: "%",
      mistakes: [
        miss(inner * 100, "Raise the bracket to the power 1/8.", "方括号要取 1/8 次方。"),
        miss((1 - Math.sinh(x) ** -2) ** 0.125 * 100, "The power of sinh is −4, not −2.", "sinh 的指数是 −4，不是 −2。"),
        miss(
          Math.sqrt(Math.max(0, 1 - frac)) * 100,
          "That is the mean-field shape near T_c; the exact result has exponent 1/8.",
          "这是 T_c 附近平均场的形式；精确结果的指数是 1/8。",
        ),
      ],
      reason: t(
        `$\\frac{2J}{kT} = \\frac{2 \\times ${j} \\times 10^{-3}}{8.617 \\times 10^{-5} \\times ${temp}} = ${sh(x, 4)}$ and $\\sinh ${sh(x, 4)} = ${sh(Math.sinh(x), 4)}$, so

$$M = \\left[1 - ${sh(Math.sinh(x), 4)}^{-4}\\right]^{1/8} = ${sh(inner, 4)}^{1/8} = ${qv(value, "%")}.$$`,
        `$\\frac{2J}{kT} = \\frac{2 \\times ${j} \\times 10^{-3}}{8.617 \\times 10^{-5} \\times ${temp}} = ${sh(x, 4)}$，$\\sinh ${sh(x, 4)} = ${sh(Math.sinh(x), 4)}$，所以

$$M = \\left[1 - ${sh(Math.sinh(x), 4)}^{-4}\\right]^{1/8} = ${sh(inner, 4)}^{1/8} = ${qv(value, "%")}。$$`,
      ),
      check: t(
        `$T_c = ${sh(tc)}\\ \\mathrm{K}$, so $\\frac{T}{T_c} = ${sh(temp / tc)}$; even this close the magnetization is large, the mark of the small exponent $\\frac{1}{8}$. ✓`,
        `$T_c = ${sh(tc)}\\ \\mathrm{K}$，所以 $\\frac{T}{T_c} = ${sh(temp / tc)}$；即使这么接近，磁化强度仍然很大，这正是小指数 $\\frac{1}{8}$ 的标志。✓`,
      ),
    };
  },
);

/** curieCases are a measured critical temperature of a two-dimensional magnet in K. */
const curieCases: readonly number[] = [42, 100, 15, 68, 230, 8.5, 130, 35, 300, 22, 55, 180];

const couplingKP = quantityKP(
  "coupling-from-the-critical-temperature",
  t("The coupling from the critical temperature", "由临界温度求耦合"),
  both(
    onsagerIntro,
    `Turn Onsager's result round:

$$J = \\frac{kT_c\\ln(1 + \\sqrt 2)}{2} = 0.4407\\,kT_c.$$

Fitting with mean-field theory instead, $J = \\frac{kT_c}{4}$, underestimates the coupling by the factor $1.76$.

> **Watch out.** Use the exact relation for a two-dimensional magnet; $\\frac{kT_c}{4}$ belongs to mean-field theory.`,
    `把昂萨格的结果反过来：

$$J = \\frac{kT_c\\ln(1 + \\sqrt 2)}{2} = 0.4407\\,kT_c。$$

若改用平均场理论拟合，$J = \\frac{kT_c}{4}$，会把耦合低估 $1.76$ 倍。

> **注意。** 对二维磁体要用精确关系；$\\frac{kT_c}{4}$ 属于平均场理论。`,
  ),
  curieCases,
  (tc) => {
    const value = K_EV * tc * ONSAGER * 1000;
    return {
      prompt: t(
        `A layered magnet behaves as a two-dimensional Ising model on a square lattice and orders at $${tc}\\ \\mathrm{K}$. What is the coupling $J$ between neighbouring spins? (${kEvTex}.)`,
        `某层状磁体的行为如同正方晶格上的二维伊辛模型，在 $${tc}\\ \\mathrm{K}$ 有序化。相邻自旋之间的耦合 $J$ 是多少？（${kEvTex}。）`,
      ),
      answer: value,
      unit: "meV",
      mistakes: [
        miss(
          (K_EV * tc * 1000) / 4,
          "kT_c/4 is the mean-field estimate; the exact factor is ln(1 + √2)/2 = 0.4407.",
          "kT_c/4 是平均场估计；精确因子是 ln(1 + √2)/2 = 0.4407。",
        ),
        miss((K_EV * tc * 1000) / 2, "J = kT_c ln(1 + √2)/2, not kT_c/2.", "J = kT_c ln(1 + √2)/2，不是 kT_c/2。"),
        miss(K_EV * tc * 1000, "The coupling is less than kT_c: J = 0.4407 kT_c.", "耦合小于 kT_c：J = 0.4407 kT_c。"),
      ],
      reason: t(
        `$kT_c = 8.617 \\times 10^{-5} \\times ${tc} = ${sh(K_EV * tc)}\\ \\mathrm{eV}$, so

$$J = 0.4407 \\times ${sh(K_EV * tc)} = ${sh(value / 1000)}\\ \\mathrm{eV} = ${qv(value, "meV")}.$$`,
        `$kT_c = 8.617 \\times 10^{-5} \\times ${tc} = ${sh(K_EV * tc)}\\ \\mathrm{eV}$，所以

$$J = 0.4407 \\times ${sh(K_EV * tc)} = ${sh(value / 1000)}\\ \\mathrm{eV} = ${qv(value, "meV")}。$$`,
      ),
      check: t(
        `Put back: $\\frac{2.269 \\times ${sh(value, 4)} \\times 10^{-3}}{8.617 \\times 10^{-5}} = ${sh(value / 1000 / ONSAGER / K_EV)}\\ \\mathrm{K}$. ✓`,
        `代回：$\\frac{2.269 \\times ${sh(value, 4)} \\times 10^{-3}}{8.617 \\times 10^{-5}} = ${sh(value / 1000 / ONSAGER / K_EV)}\\ \\mathrm{K}$。✓`,
      ),
    };
  },
);

/** isingModelInTwoDimensions teaches Onsager's exact solution of the square-lattice Ising model. */
export const isingModelInTwoDimensions: TopicDef = {
  id: "ising-model-in-two-dimensions",
  title: t("The Ising Model in Two Dimensions", "二维伊辛模型"),
  summary: t(
    "Use Onsager's exact solution of the square lattice: find the critical temperature 2.269J/k, the spontaneous magnetization [1 − sinh⁻⁴(2J/kT)]^(1/8), and the coupling from a measured critical temperature.",
    "运用正方晶格的昂萨格严格解：求临界温度 2.269J/k、自发磁化 [1 − sinh⁻⁴(2J/kT)]^(1/8)，以及由测得的临界温度求耦合。",
  ),
  strand: "thermal",
  prerequisites: ["ising-model-mean-field"],
  encompasses: [],
  intro: t(
    `Mean-field theory gets the broad picture of a magnet right but the details wrong: its critical temperature is too high and its magnetization vanishes the wrong way. Whether any model with short-range forces could really have a phase transition was an open question until 1944.

Then Lars Onsager solved the two-dimensional Ising model exactly, a landmark of mathematical physics. His answer showed a true transition, at a temperature well below the mean-field one, with critical exponents no simple theory predicted.

In this lesson you find the exact critical temperature, the spontaneous magnetization below it, and the coupling from a measured critical temperature.`,
    `平均场理论对磁体的大致图像是对的，细节却错了：它的临界温度太高，磁化强度消失的方式也不对。只有短程力的模型能否真正发生相变，直到 1944 年仍是悬而未决的问题。

那一年拉斯·昂萨格严格求解了二维伊辛模型，这是数学物理的一座里程碑。他的答案表明确实存在相变，温度远低于平均场的值，临界指数也是任何简单理论都未预言的。

这节课求精确的临界温度、其下的自发磁化，以及由测得的临界温度求耦合。`,
  ),
  knowledgePoints: [onsagerTcKP, magnetizationKP, couplingKP],
};

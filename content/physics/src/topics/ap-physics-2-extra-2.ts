import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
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

/** GAS_R is the gas constant in J/(mol·K). */
const GAS_R = 8.31;
/** rTex states the gas constant learners are given. */
const rTex = "$R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$";
/** K_E is the Coulomb constant in N·m²/C². */
const K_E = 9.0e9;
/** kTex states the Coulomb constant learners are given. */
const kTex = "$k = 9.0 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}$";
/** G is the gravitational field strength in m/s² that AP problems take. */
const G = 9.8;
/** gTex states the gravitational field strength learners are given. */
const gTex = "$g = 9.8\\ \\mathrm{m/s^2}$";
/** WIRE is μ₀/2π in T·m/A, so that a long wire's field is WIRE·I/r. */
const WIRE = 2e-7;
/** E_CHARGE is the elementary charge in C. */
const E_CHARGE = 1.6e-19;
/** M_E is the mass of the electron in kg. */
const M_E = 9.11e-31;
/** H is Planck's constant in J·s. */
const H = 6.63e-34;
/** C_LIGHT is the speed of light in m/s. */
const C_LIGHT = 3.0e8;
/** RAD turns degrees into radians. */
const RAD = Math.PI / 180;

/** Miss is a likely wrong value with what went wrong. */
interface Miss {
  readonly x: number;
  readonly why: Text;
}
/** miss makes a likely wrong value with its reason in both locales. */
const miss = (x: number, en: string, zh: string): Miss => ({ x, why: t(en, zh) });

/** Worked is one worked quantity problem: its prompt, answer, likely mistakes, the reasoning, the check and any figure. */
interface Worked {
  readonly prompt: Text;
  readonly answer: number;
  readonly unit: string;
  readonly mistakes?: readonly Miss[];
  readonly reason: Text;
  readonly check: Text;
  readonly figure?: Figure;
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
    const p = quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(kept.length > 0 && { mistakes: kept.map((m) => ({ value: num(m.x), why: m.why })) }),
      solution: withCheck(w.reason, w.check),
    });
    return w.figure ? { ...p, figure: w.figure } : p;
  },
});

/** both joins an explanation's shared opening with the parts that differ, in both locales. */
const both = (intro: Text, en: string, zh: string): Text => t(`${intro.en}\n\n${en}`, `${intro["zh-CN"]}\n\n${zh}`);

/** same writes the same text in both locales, for formulas that need no translation. */
const same = (s: string): Text => t(s, s);

/** fig makes a figure from its drawing and its description in both locales. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });

/** svgOpen starts a drawing of the given size in the house style. */
const svgOpen = (w: number, h: number): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">`;
/** ln draws a line segment. */
const ln = (x1: number, y1: number, x2: number, y2: number, extra = ""): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"${extra}/>`;
/** tx writes a label. */
const tx = (x: number, y: number, s: string, anchor = "middle"): string =>
  `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" stroke="none" fill="currentColor" text-anchor="${anchor}">${s}</text>`;

// Gases joined by a valve

/** valveIntro is the shared opening of the knowledge points on two tanks of gas joined by a valve. */
const valveIntro = t(
  `Two tanks of gas are joined by a pipe with a closed valve. When the valve opens, gas flows from the tank at the higher pressure into the other until the pressure is the same everywhere: the gases come to **equilibrium**. No gas is lost, so the total amount of gas stays the same. From $pV = nRT$, with $n = \\frac{pV}{RT}$ for each tank,

$$\\frac{p_1V_1}{RT_1} + \\frac{p_2V_2}{RT_2} = \\frac{p(V_1 + V_2)}{RT}$$

A useful shortcut: with pressure in kPa and volume in L, the product $pV$ comes out in joules, because $1\\ \\mathrm{kPa} \\times 1\\ \\mathrm{L} = 10^{3}\\ \\mathrm{Pa} \\times 10^{-3}\\ \\mathrm{m^3} = 1\\ \\mathrm{J}$.`,
  `两个装有气体的容器用带阀门的细管连接，阀门关闭。打开阀门后，气体从压强较大的容器流向另一个容器，直到各处压强相同：气体达到**平衡**。气体没有漏掉，所以气体的总量不变。由 $pV = nRT$，每个容器中 $n = \\frac{pV}{RT}$，

$$\\frac{p_1V_1}{RT_1} + \\frac{p_2V_2}{RT_2} = \\frac{p(V_1 + V_2)}{RT}$$

一个方便的办法：压强用 kPa、体积用 L 时，乘积 $pV$ 的单位就是焦耳，因为 $1\\ \\mathrm{kPa} \\times 1\\ \\mathrm{L} = 10^{3}\\ \\mathrm{Pa} \\times 10^{-3}\\ \\mathrm{m^3} = 1\\ \\mathrm{J}$。`,
);

/** valvePCases are the first tank's pressure in kPa and volume in L, then the second tank's. */
const valvePCases: readonly (readonly [number, number, number, number])[] = [
  [200, 3, 100, 2],
  [300, 2, 100, 6],
  [250, 4, 50, 1],
  [400, 1, 100, 3],
  [150, 5, 300, 2],
  [240, 3, 0, 2],
  [120, 6, 360, 2],
  [600, 1, 200, 4],
  [180, 2, 90, 4],
  [320, 5, 80, 3],
  [450, 2, 150, 1],
  [100, 7, 400, 1],
];

const valvePKP = quantityKP(
  "pressure-after-a-valve-opens",
  t("The pressure after a valve opens", "打开阀门后的压强"),
  both(
    valveIntro,
    `When both tanks are at the same temperature, and stay at it, the temperatures cancel and the total of $pV$ is kept:

$$p = \\frac{p_1V_1 + p_2V_2}{V_1 + V_2}$$

> **Watch out.** Pressures do not simply add or average: each tank's gas spreads into the whole volume $V_1 + V_2$, so weight each pressure by its volume.`,
    `两个容器温度相同并保持不变时，温度可以约去，$pV$ 的总和不变：

$$p = \\frac{p_1V_1 + p_2V_2}{V_1 + V_2}$$

> **注意。** 压强不能直接相加或取平均：每个容器里的气体都扩散到整个体积 $V_1 + V_2$ 中，所以每个压强要按体积加权。`,
  ),
  valvePCases,
  ([p1, V1, p2, V2]) => {
    const p = (p1 * V1 + p2 * V2) / (V1 + V2);
    const second =
      p2 === 0
        ? t(`a second tank of $${V2}\\ \\mathrm{L}$ that has been emptied (a vacuum)`, `另一个容积 $${V2}\\ \\mathrm{L}$、已抽成真空的容器`)
        : t(
            `a second tank of $${V2}\\ \\mathrm{L}$ holds gas at $${p2}\\ \\mathrm{kPa}$`,
            `另一个容积 $${V2}\\ \\mathrm{L}$ 的容器中气体压强为 $${p2}\\ \\mathrm{kPa}$`,
          );
    return {
      prompt: t(
        `A tank of $${V1}\\ \\mathrm{L}$ holds gas at $${p1}\\ \\mathrm{kPa}$; it is joined through a closed valve to ${second.en}. The valve is opened and the gas comes to equilibrium at the starting temperature. What is the final pressure?`,
        `一个容积 $${V1}\\ \\mathrm{L}$ 的容器中气体压强为 $${p1}\\ \\mathrm{kPa}$，它通过关闭的阀门与${second["zh-CN"]}相连。打开阀门，气体在原来的温度下达到平衡。最后的压强是多少？`,
      ),
      answer: p,
      unit: "kPa",
      mistakes: [
        miss(
          (p1 + p2) / 2,
          "Averaging the pressures ignores the volumes: weight each pressure by its tank's volume.",
          "直接平均压强忽略了体积：每个压强要按所在容器的体积加权。",
        ),
        miss(p1 + p2, "Pressures do not add: the gases share one larger volume.", "压强不能相加：两部分气体共同占据一个更大的体积。"),
        miss(
          (p1 * V1 + p2 * V2) / V1,
          "The gas fills both tanks afterwards: divide by the total volume.",
          "打开阀门后气体充满两个容器：要除以总体积。",
        ),
      ],
      reason: same(
        `$$p = \\frac{p_1V_1 + p_2V_2}{V_1 + V_2} = \\frac{${p1} \\times ${V1} + ${p2} \\times ${V2}}{${V1} + ${V2}} = ${qv(p, "kPa")}$$`,
      ),
      check: t(
        `$${sh(p)} \\times ${V1 + V2} = ${sh(p * (V1 + V2))}$, the same total of $pV$ as $${p1 * V1} + ${p2 * V2}$ before. ✓`,
        `$${sh(p)} \\times ${V1 + V2} = ${sh(p * (V1 + V2))}$，与原来 $pV$ 的总和 $${p1 * V1} + ${p2 * V2}$ 相同。✓`,
      ),
    };
  },
);

/** valveTCases are the amount in mol and temperature in K of the first gas, then of the second. */
const valveTCases: readonly (readonly [number, number, number, number])[] = [
  [2, 300, 1, 450],
  [1, 280, 3, 360],
  [3, 400, 2, 300],
  [2, 320, 3, 420],
  [4, 290, 1, 390],
  [1, 500, 4, 320],
  [5, 273, 1, 393],
  [2, 350, 3, 250],
  [1, 600, 2, 300],
  [3, 310, 1, 450],
  [2, 380, 6, 300],
  [2, 450, 1, 270],
];

const valveTKP = quantityKP(
  "temperature-after-two-gases-mix",
  t("The temperature after two gases mix", "两部分气体混合后的温度"),
  both(
    valveIntro,
    `If the tanks are insulated and the gases are monatomic, no heat comes in and no work is done on the outside, so the total internal energy $U = \\frac{3}{2}nRT$ is kept:

$$\\tfrac{3}{2}n_1RT_1 + \\tfrac{3}{2}n_2RT_2 = \\tfrac{3}{2}(n_1 + n_2)RT \\quad\\Rightarrow\\quad T = \\frac{n_1T_1 + n_2T_2}{n_1 + n_2}$$

The final temperature is an average weighted by the amounts of gas, just as in mixing hot and cold water.

> **Watch out.** Weight each temperature by its own gas's amount: the larger amount pulls the final temperature towards its own.`,
    `如果容器绝热、气体是单原子气体，那么既不吸热也不对外做功，总内能 $U = \\frac{3}{2}nRT$ 保持不变：

$$\\tfrac{3}{2}n_1RT_1 + \\tfrac{3}{2}n_2RT_2 = \\tfrac{3}{2}(n_1 + n_2)RT \\quad\\Rightarrow\\quad T = \\frac{n_1T_1 + n_2T_2}{n_1 + n_2}$$

最后的温度是按气体的物质的量加权的平均值，就像冷水和热水混合一样。

> **注意。** 每个温度要乘它自己那部分气体的物质的量：量多的气体把最后的温度拉向自己的温度。`,
  ),
  valveTCases,
  ([n1, T1, n2, T2]) => {
    const T = (n1 * T1 + n2 * T2) / (n1 + n2);
    return {
      prompt: t(
        `Two insulated tanks are joined by a closed valve. One holds $${n1}\\ \\mathrm{mol}$ of helium at $${T1}\\ \\mathrm{K}$, the other $${n2}\\ \\mathrm{mol}$ of helium at $${T2}\\ \\mathrm{K}$. The valve is opened and the gas mixes. What is the final temperature?`,
        `两个绝热容器用关闭的阀门连接。一个装有 $${n1}\\ \\mathrm{mol}$、$${T1}\\ \\mathrm{K}$ 的氦气，另一个装有 $${n2}\\ \\mathrm{mol}$、$${T2}\\ \\mathrm{K}$ 的氦气。打开阀门，气体混合。最后的温度是多少？`,
      ),
      answer: T,
      unit: "K",
      mistakes: [
        miss(
          (T1 + T2) / 2,
          "A plain average treats the two gases as equal amounts: weight each temperature by its amount.",
          "简单平均把两部分气体当成等量：每个温度要按物质的量加权。",
        ),
        miss(
          (n1 * T2 + n2 * T1) / (n1 + n2),
          "Each temperature goes with its own gas's amount, not the other's.",
          "每个温度要乘它自己那部分气体的物质的量，不能交叉。",
        ),
        miss(
          (n1 * T1 + n2 * T2) / n1,
          "Share the energy among all the gas: divide by the total amount.",
          "能量要分给全部气体：应除以总的物质的量。",
        ),
      ],
      reason: same(
        `$$T = \\frac{n_1T_1 + n_2T_2}{n_1 + n_2} = \\frac{${n1} \\times ${T1} + ${n2} \\times ${T2}}{${n1} + ${n2}} = ${qv(T, "K")}$$`,
      ),
      check: t(
        `$${sh(T)}\\ \\mathrm{K}$ lies between $${Math.min(T1, T2)}\\ \\mathrm{K}$ and $${Math.max(T1, T2)}\\ \\mathrm{K}$, nearer the temperature of the larger amount. ✓`,
        `$${sh(T)}\\ \\mathrm{K}$ 在 $${Math.min(T1, T2)}\\ \\mathrm{K}$ 和 $${Math.max(T1, T2)}\\ \\mathrm{K}$ 之间，更接近量多的那部分气体的温度。✓`,
      ),
    };
  },
);

/** flowCases are the first tank's pressure in kPa and volume in L, the second tank's, and the common temperature in °C. */
const flowCases: readonly (readonly [number, number, number, number, number])[] = [
  [300, 4, 100, 4, 27],
  [400, 2, 100, 6, 17],
  [250, 6, 50, 4, 7],
  [500, 3, 200, 3, 47],
  [200, 5, 0, 5, 27],
  [350, 2, 150, 8, 3],
  [600, 1, 100, 4, 127],
  [180, 5, 60, 1, 37],
  [450, 3, 150, 6, 57],
  [240, 4, 0, 2, 77],
  [320, 2, 80, 2, 13],
  [150, 6, 50, 2, 7],
];

const flowKP = quantityKP(
  "gas-that-flows-through-a-valve",
  t("How much gas flows through the valve", "流过阀门的气体有多少"),
  both(
    valveIntro,
    `To find how much gas flows from the first tank, compare its amount before and after, both at the same temperature $T$:

$$\\Delta n = \\frac{p_1V_1}{RT} - \\frac{pV_1}{RT} = \\frac{(p_1 - p)V_1}{RT}, \\qquad p = \\frac{p_1V_1 + p_2V_2}{V_1 + V_2}$$

> **Watch out.** $T$ in $pV = nRT$ is always in kelvins: add $273$ to a temperature in degrees Celsius.`,
    `要求从第一个容器流出多少气体，比较它前后的物质的量，温度都为 $T$：

$$\\Delta n = \\frac{p_1V_1}{RT} - \\frac{pV_1}{RT} = \\frac{(p_1 - p)V_1}{RT}, \\qquad p = \\frac{p_1V_1 + p_2V_2}{V_1 + V_2}$$

> **注意。** $pV = nRT$ 中的 $T$ 一定用开尔文：摄氏温度要加 $273$。`,
  ),
  flowCases,
  ([p1, V1, p2, V2, tc]) => {
    const T = tc + 273;
    const p = (p1 * V1 + p2 * V2) / (V1 + V2);
    const dn = ((p1 - p) * V1) / (GAS_R * T);
    const second =
      p2 === 0
        ? t(`an empty tank of $${V2}\\ \\mathrm{L}$`, `一个容积 $${V2}\\ \\mathrm{L}$ 的真空容器`)
        : t(
            `a tank of $${V2}\\ \\mathrm{L}$ at $${p2}\\ \\mathrm{kPa}$`,
            `一个容积 $${V2}\\ \\mathrm{L}$、压强 $${p2}\\ \\mathrm{kPa}$ 的容器`,
          );
    return {
      prompt: t(
        `A tank of $${V1}\\ \\mathrm{L}$ holds gas at $${p1}\\ \\mathrm{kPa}$ and is joined through a closed valve to ${second.en}. Everything stays at $${tc}\\ ^{\\circ}\\mathrm{C}$. When the valve is opened, how many moles of gas flow out of the first tank? (Take ${rTex}.)`,
        `一个容积 $${V1}\\ \\mathrm{L}$、压强 $${p1}\\ \\mathrm{kPa}$ 的容器通过关闭的阀门与${second["zh-CN"]}相连，温度始终为 $${tc}\\ ^{\\circ}\\mathrm{C}$。打开阀门后，从第一个容器流出多少摩尔气体？（取 ${rTex}）`,
      ),
      answer: dn,
      unit: "mol",
      mistakes: [
        miss(
          ((p1 - p2) * V1) / (GAS_R * T),
          "The first tank ends at the common pressure, not at the second tank's starting pressure.",
          "第一个容器最后的压强是共同的压强，而不是第二个容器原来的压强。",
        ),
        miss(
          (p1 * V1) / (GAS_R * T),
          "Not all the gas leaves: the first tank keeps gas at the final pressure.",
          "气体不会全部流走：第一个容器里还留着最后压强下的气体。",
        ),
        miss(((p1 - p) * V1) / (GAS_R * tc), "The temperature in $pV = nRT$ must be in kelvins.", "$pV = nRT$ 中的温度必须用开尔文。"),
      ],
      reason: same(
        `$$p = \\frac{${p1} \\times ${V1} + ${p2} \\times ${V2}}{${V1 + V2}} = ${qv(p, "kPa")}, \\quad \\Delta n = \\frac{(${p1} - ${sh(p)}) \\times ${V1}}{8.31 \\times ${T}} = ${qv(dn, "mol")}$$`,
      ),
      check: t(
        `The second tank gains $\\frac{(${sh(p)} - ${p2}) \\times ${V2}}{8.31 \\times ${T}} = ${sh(((p - p2) * V2) / (GAS_R * T))}\\ \\mathrm{mol}$, the same amount. ✓`,
        `第二个容器增加了 $\\frac{(${sh(p)} - ${p2}) \\times ${V2}}{8.31 \\times ${T}} = ${sh(((p - p2) * V2) / (GAS_R * T))}\\ \\mathrm{mol}$，数量相同。✓`,
      ),
    };
  },
);

/** gasesJoinedByAValve teaches tanks of gas joined by a valve: the common pressure, the temperature of mixed monatomic gases, and the gas that flows. */
export const gasesJoinedByAValve: TopicDef = {
  id: "gases-joined-by-a-valve",
  title: t("Gases Joined by a Valve", "用阀门连通的气体"),
  summary: t(
    "Use the ideal gas law and the conservation of gas and energy for two tanks joined by a valve: the common pressure at one temperature, the final temperature of two monatomic gases that mix, and the amount of gas that flows from one tank to the other.",
    "对用阀门连通的两个容器运用理想气体状态方程以及气体总量和能量守恒：同一温度下的共同压强、两部分单原子气体混合后的温度，以及从一个容器流到另一个容器的气体量。",
  ),
  strand: "thermal",
  prerequisites: ["ideal-gas-law"],
  encompasses: [],
  intro: t(
    `A diver's spare cylinder is joined to an empty one to share the air; a laboratory fills a bulb from a high-pressure bottle. Each time, opening a valve lets gas rush from high pressure to low until the two sides come to equilibrium.

What stays the same is the amount of gas, and, if the tanks are insulated, its energy. With $pV = nRT$ those two facts give the final state without following the rush of gas itself.

In this lesson you find the pressure after a valve opens, the temperature after two monatomic gases mix, and how much gas flows through the valve.`,
    `潜水员把备用气瓶和一个空瓶连起来分享空气；实验室从高压气瓶给一个玻璃泡充气。每一次，打开阀门都让气体从高压处冲向低压处，直到两边达到平衡。

不变的是气体的总量；如果容器绝热，气体的能量也不变。利用 $pV = nRT$，这两个事实不必追踪气体流动的过程就能给出最后的状态。

这节课求打开阀门后的压强、两部分单原子气体混合后的温度，以及流过阀门的气体有多少。`,
  ),
  knowledgePoints: [valvePKP, valveTKP, flowKP],
};

// Internal energy of a monatomic gas

/** monoIntro is the shared opening of the knowledge points on the internal energy of a monatomic ideal gas. */
const monoIntro = t(
  `In a monatomic ideal gas, such as helium or argon, the atoms have no energy but their kinetic energy, and the average kinetic energy of an atom is $\\frac{3}{2}k_BT$. Adding up all the atoms, the gas's **internal energy** is

$$U = \\tfrac{3}{2}nRT = \\tfrac{3}{2}pV$$

So the internal energy depends on the temperature alone, and any change in it follows from the change in temperature, or in $pV$: $\\Delta U = \\frac{3}{2}nR\\Delta T$.`,
  `单原子理想气体（如氦气、氩气）中，原子除了动能没有别的能量，一个原子的平均动能为 $\\frac{3}{2}k_BT$。把所有原子加起来，气体的**内能**为

$$U = \\tfrac{3}{2}nRT = \\tfrac{3}{2}pV$$

所以内能只取决于温度，它的变化由温度（或 $pV$）的变化决定：$\\Delta U = \\frac{3}{2}nR\\Delta T$。`,
);

/** monoUCases are the amount of gas in mol and its temperature in °C. */
const monoUCases: readonly (readonly [number, number])[] = [
  [2, 27],
  [0.5, 100],
  [1, 0],
  [3, -23],
  [1.5, 147],
  [4, 7],
  [0.2, 227],
  [2.5, 57],
  [0.8, -73],
  [5, 17],
  [1.2, 37],
  [0.3, 327],
];

const monoUKP = quantityKP(
  "internal-energy-from-the-temperature",
  t("Internal energy from the temperature", "由温度求内能"),
  both(
    monoIntro,
    `For $n$ moles at a temperature $T$ in kelvins, $U = \\frac{3}{2}nRT$.

> **Watch out.** The $\\frac{3}{2}$ belongs to a monatomic gas, and $T$ must be in kelvins: at $0\\ ^{\\circ}\\mathrm{C}$ the atoms still move.`,
    `$n$ 摩尔、温度为 $T$（开尔文）的气体，$U = \\frac{3}{2}nRT$。

> **注意。** $\\frac{3}{2}$ 属于单原子气体；$T$ 必须用开尔文：$0\\ ^{\\circ}\\mathrm{C}$ 时原子仍在运动。`,
  ),
  monoUCases,
  ([n, tc]) => {
    const T = tc + 273;
    const U = 1.5 * n * GAS_R * T;
    return {
      prompt: t(
        `A sealed container holds $${n}\\ \\mathrm{mol}$ of argon, a monatomic gas, at $${tc}\\ ^{\\circ}\\mathrm{C}$. What is the internal energy of the gas? (Take ${rTex}.)`,
        `一个密封容器中有 $${n}\\ \\mathrm{mol}$ 氩气（单原子气体），温度为 $${tc}\\ ^{\\circ}\\mathrm{C}$。气体的内能是多少？（取 ${rTex}）`,
      ),
      answer: U,
      unit: "J",
      mistakes: [
        miss(
          n * GAS_R * T,
          "That is $nRT$; a monatomic gas has $U = \\frac{3}{2}nRT$.",
          "这是 $nRT$；单原子气体的 $U = \\frac{3}{2}nRT$。",
        ),
        miss(1.5 * n * GAS_R * tc, "Use the temperature in kelvins, not in degrees Celsius.", "温度要用开尔文，不能用摄氏度。"),
        miss(
          2.5 * n * GAS_R * T,
          "The $\\frac{5}{2}$ is for heating at constant pressure; $U$ itself is $\\frac{3}{2}nRT$.",
          "$\\frac{5}{2}$ 用于等压加热；内能本身是 $\\frac{3}{2}nRT$。",
        ),
      ],
      reason: same(`$$U = \\tfrac{3}{2}nRT = 1.5 \\times ${n} \\times 8.31 \\times ${T} = ${qv(U, "J")}$$`),
      check: t(
        `Each mole carries $1.5 \\times 8.31 \\times ${T} = ${sh(1.5 * GAS_R * T)}\\ \\mathrm{J}$, and $${n}$ moles carry $${sh(U)}\\ \\mathrm{J}$. ✓`,
        `每摩尔内能为 $1.5 \\times 8.31 \\times ${T} = ${sh(1.5 * GAS_R * T)}\\ \\mathrm{J}$，$${n}$ 摩尔为 $${sh(U)}\\ \\mathrm{J}$。✓`,
      ),
    };
  },
);

/** monoDCases are the starting pressure in kPa and volume in L, then the final ones. */
const monoDCases: readonly (readonly [number, number, number, number])[] = [
  [100, 2, 200, 3],
  [150, 4, 150, 6],
  [300, 1, 100, 2],
  [200, 5, 200, 2],
  [120, 3, 80, 6],
  [250, 2, 100, 3],
  [80, 5, 160, 4],
  [400, 1, 200, 3],
  [100, 6, 300, 1],
  [60, 8, 210, 3],
  [90, 4, 90, 9],
  [500, 2, 250, 1],
];

const monoDKP = quantityKP(
  "change-in-internal-energy-between-two-states",
  t("Change in internal energy between two states", "两个状态间内能的变化"),
  both(
    monoIntro,
    `Read the pressure and volume at the start and at the end, on a $p$–$V$ graph or from a table. Whatever path the gas took between them,

$$\\Delta U = \\tfrac{3}{2}(p_2V_2 - p_1V_1)$$

With $p$ in kPa and $V$ in L the result is in joules. A negative $\\Delta U$ means the gas cooled.

> **Watch out.** $\\Delta U$ depends only on the two states, not on the path; and it is the change in the **product** $pV$, not the product of the changes.`,
    `读出开始和结束时的压强和体积（从 $p$–$V$ 图或表格）。无论气体经过怎样的过程，

$$\\Delta U = \\tfrac{3}{2}(p_2V_2 - p_1V_1)$$

$p$ 用 kPa、$V$ 用 L 时，结果的单位是焦耳。$\\Delta U$ 为负表示气体降温了。

> **注意。** $\\Delta U$ 只取决于始末两个状态，与过程无关；它是**乘积** $pV$ 的变化，而不是变化量的乘积。`,
  ),
  monoDCases,
  ([p1, V1, p2, V2]) => {
    const dU = 1.5 * (p2 * V2 - p1 * V1);
    return {
      prompt: t(
        `A sample of helium goes from $${p1}\\ \\mathrm{kPa}$ and $${V1}\\ \\mathrm{L}$ to $${p2}\\ \\mathrm{kPa}$ and $${V2}\\ \\mathrm{L}$. What is the change in its internal energy? (Give a negative value for a decrease.)`,
        `一定质量的氦气从 $${p1}\\ \\mathrm{kPa}$、$${V1}\\ \\mathrm{L}$ 变到 $${p2}\\ \\mathrm{kPa}$、$${V2}\\ \\mathrm{L}$。它的内能变化了多少？（减少时填负值）`,
      ),
      answer: dU,
      unit: "J",
      mistakes: [
        miss(
          p2 * V2 - p1 * V1,
          "That is the change in $pV$; the internal energy is $\\frac{3}{2}pV$.",
          "这是 $pV$ 的变化；内能是 $\\frac{3}{2}pV$。",
        ),
        miss(
          1.5 * (p2 - p1) * (V2 - V1),
          "Take the change in the product $pV$, not the product of the two changes.",
          "要求乘积 $pV$ 的变化，而不是两个变化量的乘积。",
        ),
        miss(-dU, "Final minus initial: the sign tells whether the gas warmed or cooled.", "用末态减初态：符号表示气体是升温还是降温。"),
      ],
      reason: same(
        `$$\\Delta U = \\tfrac{3}{2}(${p2} \\times ${V2} - ${p1} \\times ${V1}) = \\tfrac{3}{2}(${p2 * V2} - ${p1 * V1}) = ${qv(dU, "J")}$$`,
      ),
      check: t(
        `$pV$ ${p2 * V2 > p1 * V1 ? "rose" : "fell"}, so the temperature ${p2 * V2 > p1 * V1 ? "rose and $\\Delta U > 0$" : "fell and $\\Delta U < 0$"}. ✓`,
        `$pV$ ${p2 * V2 > p1 * V1 ? "增大" : "减小"}，所以温度${p2 * V2 > p1 * V1 ? "升高，$\\Delta U > 0$" : "降低，$\\Delta U < 0$"}。✓`,
      ),
    };
  },
);

/** monoWCases are the amount of gas in mol, the work done on it in J and its starting temperature in K. */
const monoWCases: readonly (readonly [number, number, number])[] = [
  [1, 800, 290],
  [2, 1500, 300],
  [0.5, 600, 280],
  [3, 2000, 310],
  [1.5, 900, 273],
  [4, 5000, 300],
  [0.2, 250, 350],
  [2, 600, 320],
  [1, 1200, 260],
  [0.8, 400, 300],
  [2.5, 3000, 290],
  [5, 4000, 295],
];

const monoWKP = quantityKP(
  "temperature-rise-from-work-on-an-insulated-gas",
  t("Temperature rise from work on an insulated gas", "绝热气体被做功后的温度"),
  both(
    monoIntro,
    `If a gas is insulated, $Q = 0$, and by the first law all the work $W$ done **on** it goes into internal energy:

$$\\Delta U = W = \\tfrac{3}{2}nR\\Delta T \\quad\\Rightarrow\\quad \\Delta T = \\frac{2W}{3nR}$$

> **Watch out.** Work done on the gas, as in a quick compression, **raises** its temperature; add $\\Delta T$ to the starting temperature.`,
    `如果气体绝热，$Q = 0$，由热力学第一定律，外界对气体做的功 $W$ 全部变为内能：

$$\\Delta U = W = \\tfrac{3}{2}nR\\Delta T \\quad\\Rightarrow\\quad \\Delta T = \\frac{2W}{3nR}$$

> **注意。** 外界对气体做功（例如迅速压缩）使气体温度**升高**；要把 $\\Delta T$ 加到初温上。`,
  ),
  monoWCases,
  ([n, W, T1]) => {
    const dT = (2 * W) / (3 * n * GAS_R);
    const T2 = T1 + dT;
    return {
      prompt: t(
        `A cylinder with insulated walls holds $${n}\\ \\mathrm{mol}$ of neon, a monatomic gas, at $${T1}\\ \\mathrm{K}$. A piston quickly compresses it, doing $${W}\\ \\mathrm{J}$ of work on the gas. What is the gas's final temperature? (Take ${rTex}.)`,
        `一个器壁绝热的气缸中有 $${n}\\ \\mathrm{mol}$ 氖气（单原子气体），温度为 $${T1}\\ \\mathrm{K}$。活塞迅速压缩气体，对它做功 $${W}\\ \\mathrm{J}$。气体最后的温度是多少？（取 ${rTex}）`,
      ),
      answer: T2,
      unit: "K",
      mistakes: [
        miss(
          T1 + W / (n * GAS_R),
          "The internal energy is $\\frac{3}{2}nRT$: divide the work by $\\frac{3}{2}nR$.",
          "内能是 $\\frac{3}{2}nRT$：功要除以 $\\frac{3}{2}nR$。",
        ),
        miss(T1 - dT, "Work done on an insulated gas raises its temperature.", "外界对绝热气体做功，气体温度升高。"),
        miss(dT, "That is the rise; add it to the starting temperature.", "这是升高的温度；还要加上初温。"),
      ],
      reason: same(
        `$$\\Delta T = \\frac{2W}{3nR} = \\frac{2 \\times ${W}}{3 \\times ${n} \\times 8.31} = ${qv(dT, "K")}, \\quad T_2 = ${T1} + ${sh(dT)} = ${qv(T2, "K")}$$`,
      ),
      check: t(
        `$\\tfrac{3}{2} \\times ${n} \\times 8.31 \\times ${sh(dT)} = ${sh(1.5 * n * GAS_R * dT)}\\ \\mathrm{J}$, the work done. ✓`,
        `$\\tfrac{3}{2} \\times ${n} \\times 8.31 \\times ${sh(dT)} = ${sh(1.5 * n * GAS_R * dT)}\\ \\mathrm{J}$，等于所做的功。✓`,
      ),
    };
  },
);

/** internalEnergyOfAMonatomicGas teaches U = 3/2 nRT for a monatomic ideal gas: its value, its change between two states and the temperature rise from work on an insulated gas. */
export const internalEnergyOfAMonatomicGas: TopicDef = {
  id: "internal-energy-of-a-monatomic-gas",
  title: t("Internal Energy of a Monatomic Gas", "单原子气体的内能"),
  summary: t(
    "Use U = 3/2 nRT = 3/2 pV for a monatomic ideal gas: the internal energy from the temperature, its change between two states read from pressure and volume, and the temperature after work is done on an insulated gas.",
    "对单原子理想气体运用 U = 3/2 nRT = 3/2 pV：由温度求内能、由压强和体积求两个状态间内能的变化，以及外界对绝热气体做功后的温度。",
  ),
  strand: "thermal",
  prerequisites: ["first-law-of-thermodynamics"],
  encompasses: [],
  intro: t(
    `The first law, $\\Delta U = Q + W$, balances heat and work against a change in internal energy. To use it with numbers, you need the internal energy itself.

For a monatomic ideal gas that is simple: the atoms only move, each carries $\\frac{3}{2}k_BT$ on average, and the whole gas holds $U = \\frac{3}{2}nRT$. Because $pV = nRT$, the same energy is $\\frac{3}{2}pV$, which can be read straight off a $p$–$V$ graph.

In this lesson you find the internal energy from the temperature, its change between two states, and the temperature an insulated gas reaches when work is done on it.`,
    `热力学第一定律 $\\Delta U = Q + W$ 把热量和功与内能的变化联系起来。要用它做计算，需要知道内能本身。

对单原子理想气体这很简单：原子只做平动，平均每个原子具有 $\\frac{3}{2}k_BT$，整个气体的内能为 $U = \\frac{3}{2}nRT$。因为 $pV = nRT$，这个能量也等于 $\\frac{3}{2}pV$，可以直接从 $p$–$V$ 图上读出。

这节课由温度求内能，求两个状态间内能的变化，并求外界对绝热气体做功后它达到的温度。`,
  ),
  knowledgePoints: [monoUKP, monoDKP, monoWKP],
};

// Potential energy of systems of charges

/** systemIntro is the shared opening of the knowledge points on the electric potential energy of several charges. */
const systemIntro = t(
  `Two point charges $q_1$ and $q_2$ a distance $r$ apart have the electric potential energy

$$U = \\frac{kq_1q_2}{r}$$

positive for like charges, which push apart, and negative for unlike charges, which pull together. For three or more charges, add this energy for **every pair**, each pair once:

$$U = \\sum_{\\text{pairs}} \\frac{kq_iq_j}{r_{ij}}$$

$U$ is the work needed to bring the charges in from far apart, where $U = 0$, to where they are.`,
  `相距 $r$ 的两个点电荷 $q_1$、$q_2$ 的电势能为

$$U = \\frac{kq_1q_2}{r}$$

同种电荷相互排斥，$U$ 为正；异种电荷相互吸引，$U$ 为负。对三个或更多电荷，把**每一对**电荷的电势能相加，每对只算一次：

$$U = \\sum_{\\text{每对}} \\frac{kq_iq_j}{r_{ij}}$$

$U$ 等于把这些电荷从相距很远处（$U = 0$）移到现在位置所需的功。`,
);

/** lineCases are three charges in µC on a line, then the gap from the first to the second and from the second to the third in cm. */
const lineCases: readonly (readonly [number, number, number, number, number])[] = [
  [2, 3, -1, 10, 20],
  [1, -2, 4, 5, 15],
  [3, 3, 3, 10, 10],
  [-2, 4, 1, 20, 10],
  [5, -1, 2, 10, 30],
  [1, 1, -4, 6, 12],
  [4, -3, 2, 15, 15],
  [2, 2, -2, 8, 8],
  [-1, 5, -3, 10, 40],
  [3, -2, -1, 12, 18],
  [6, 1, 1, 20, 20],
  [1, -4, 2, 25, 5],
];

/** signed writes a charge with an explicit sign. */
const signed = (q: number): string => (q > 0 ? `+${q}` : `${q}`);

const lineKP = quantityKP(
  "potential-energy-of-three-charges-on-a-line",
  t("Potential energy of three charges on a line", "直线上三个电荷的电势能"),
  both(
    systemIntro,
    `Three charges on a line make three pairs: first and second, second and third, and first and third, whose distance is the **sum** of the two gaps.

> **Watch out.** Keep the signs of the charges in each product, and do not forget the pair of the two outer charges.`,
    `直线上的三个电荷组成三对：第一与第二、第二与第三，以及第一与第三，后者的距离是两段间距的**和**。

> **注意。** 每个乘积都要带上电荷的符号，也不要漏掉两端那两个电荷组成的一对。`,
  ),
  lineCases,
  ([a1, a2, a3, a, b]) => {
    const [q1, q2, q3] = [a1 * 1e-6, a2 * 1e-6, a3 * 1e-6];
    const [r12, r23, r13] = [a / 100, b / 100, (a + b) / 100];
    const U12 = (K_E * q1 * q2) / r12;
    const U23 = (K_E * q2 * q3) / r23;
    const U13 = (K_E * q1 * q3) / r13;
    const U = U12 + U23 + U13;
    return {
      prompt: t(
        `Charges of $${signed(a1)}\\ \\mu\\mathrm{C}$, $${signed(a2)}\\ \\mu\\mathrm{C}$ and $${signed(a3)}\\ \\mu\\mathrm{C}$ sit in that order on a straight line, with $${a}\\ \\mathrm{cm}$ between the first and second and $${b}\\ \\mathrm{cm}$ between the second and third. What is the electric potential energy of the three? (Take ${kTex}.)`,
        `电荷 $${signed(a1)}\\ \\mu\\mathrm{C}$、$${signed(a2)}\\ \\mu\\mathrm{C}$、$${signed(a3)}\\ \\mu\\mathrm{C}$ 依次放在一条直线上，第一与第二相距 $${a}\\ \\mathrm{cm}$，第二与第三相距 $${b}\\ \\mathrm{cm}$。这三个电荷的电势能是多少？（取 ${kTex}）`,
      ),
      answer: U,
      unit: "J",
      mistakes: [
        miss(
          U12 + U23,
          "Every pair counts: add the pair of the two outer charges as well.",
          "每一对都要算：还要加上两端两个电荷组成的一对。",
        ),
        miss(U12 + U23 + (K_E * q1 * q3) / r12, "The outer charges are $a + b$ apart, not $a$.", "两端电荷相距 $a + b$，而不是 $a$。"),
        miss(
          Math.abs(U12) + Math.abs(U23) + Math.abs(U13),
          "Keep the signs: an unlike pair has negative energy.",
          "要保留符号：异种电荷对的电势能为负。",
        ),
      ],
      reason: same(
        `$$U = k\\left(\\frac{q_1q_2}{${sh(r12)}} + \\frac{q_2q_3}{${sh(r23)}} + \\frac{q_1q_3}{${sh(r13)}}\\right) = ${sh(U12)} + (${sh(U23)}) + (${sh(U13)}) = ${qv(U, "J")}$$`,
      ),
      check: t(`Three pairs, three terms, each with the sign of its product of charges. ✓`, `三对电荷，三项，每项的符号与电荷乘积相同。✓`),
    };
  },
);

/** triCases are three charges in µC at the corners of an equilateral triangle and its side in cm. */
const triCases: readonly (readonly [number, number, number, number])[] = [
  [1, 2, 3, 10],
  [2, -1, 3, 20],
  [3, 3, -2, 15],
  [4, 1, 1, 5],
  [-2, -3, 5, 30],
  [1, 1, 1, 3],
  [5, -2, -2, 25],
  [2, 2, 6, 12],
  [3, -4, 2, 40],
  [6, 1, -1, 18],
  [1, -3, -3, 9],
  [4, 4, -1, 16],
];

const triKP = quantityKP(
  "work-to-assemble-charges-at-the-corners-of-a-triangle",
  t("Work to assemble charges at the corners of a triangle", "把电荷放到三角形顶点所需的功"),
  both(
    systemIntro,
    `Bring the charges in one at a time. The first costs nothing; the second costs $\\frac{kq_1q_2}{s}$; the third works against both, costing $\\frac{kq_1q_3}{s} + \\frac{kq_2q_3}{s}$. At the corners of an equilateral triangle every pair is a side $s$ apart, so

$$W = \\frac{k(q_1q_2 + q_2q_3 + q_1q_3)}{s}$$

A negative answer means the charges pull themselves together: work must be done to keep them from rushing in.

> **Watch out.** Each pair counts once: three charges have three pairs, not six.`,
    `把电荷一个一个地移来。第一个不需要做功；第二个需要 $\\frac{kq_1q_2}{s}$；第三个要克服前两个的作用，需要 $\\frac{kq_1q_3}{s} + \\frac{kq_2q_3}{s}$。在等边三角形的顶点上，每对电荷都相距边长 $s$，所以

$$W = \\frac{k(q_1q_2 + q_2q_3 + q_1q_3)}{s}$$

结果为负表示电荷自己会相互吸引靠拢：需要外力阻止它们冲过来。

> **注意。** 每对只算一次：三个电荷有三对，而不是六对。`,
  ),
  triCases,
  ([a, b, c, s]) => {
    const r = s / 100;
    const W = (K_E * 1e-12 * (a * b + b * c + a * c)) / r;
    return {
      prompt: t(
        `Charges of $${signed(a)}\\ \\mu\\mathrm{C}$, $${signed(b)}\\ \\mu\\mathrm{C}$ and $${signed(c)}\\ \\mu\\mathrm{C}$, starting far apart, are brought to the corners of an equilateral triangle of side $${s}\\ \\mathrm{cm}$. How much work must be done? (Take ${kTex}; give a negative value if the field does the work.)`,
        `把原来相距很远的电荷 $${signed(a)}\\ \\mu\\mathrm{C}$、$${signed(b)}\\ \\mu\\mathrm{C}$、$${signed(c)}\\ \\mu\\mathrm{C}$ 移到边长 $${s}\\ \\mathrm{cm}$ 的等边三角形的三个顶点上。需要做多少功？（取 ${kTex}；如果是电场做功，填负值）`,
      ),
      answer: W,
      unit: "J",
      mistakes: [
        miss((K_E * 1e-12 * (a * b + b * c)) / r, "The first and third charges also form a pair.", "第一个和第三个电荷也组成一对。"),
        miss(
          2 * W,
          "Each pair counts once; counting every charge with every other counts each pair twice.",
          "每对只算一次；每个电荷都与其他电荷各算一次会把每对算两遍。",
        ),
        miss(
          (K_E * 1e-12 * a * b) / r,
          "The third charge also costs work against the first two.",
          "移来第三个电荷还要克服前两个电荷做功。",
        ),
      ],
      reason: same(
        `$$W = \\frac{k(q_1q_2 + q_2q_3 + q_1q_3)}{s} = \\frac{9.0 \\times 10^{9} \\times (${a * b} + (${b * c}) + (${a * c})) \\times 10^{-12}}{${sh(r)}} = ${qv(W, "J")}$$`,
      ),
      check: t(
        `The sum of the products is $${a * b + b * c + a * c}\\ (\\mu\\mathrm{C})^2$, ${a * b + b * c + a * c > 0 ? "positive: the pushes win, and work must be done" : "negative: the pulls win, and the field does the work"}. ✓`,
        `乘积之和为 $${a * b + b * c + a * c}\\ (\\mu\\mathrm{C})^2$，${a * b + b * c + a * c > 0 ? "为正：斥力占优，需要外力做功" : "为负：引力占优，电场做功"}。✓`,
      ),
    };
  },
);

/** squareCases are the size of each charge in µC, the side of the square in cm, and 1 if all four have the same sign or −1 if the signs alternate round the square. */
const squareCases: readonly (readonly [number, number, number])[] = [
  [2, 10, 1],
  [1, 5, 1],
  [3, 20, -1],
  [4, 30, 1],
  [1, 8, -1],
  [5, 25, 1],
  [2, 12, -1],
  [6, 40, 1],
  [3, 15, -1],
  [0.5, 4, 1],
  [4, 50, -1],
  [2, 6, 1],
];

const squareKP = quantityKP(
  "potential-energy-of-charges-at-the-corners-of-a-square",
  t("Potential energy of charges at the corners of a square", "正方形顶点上电荷的电势能"),
  both(
    systemIntro,
    `Four charges make **six** pairs: four along the sides, a distance $s$ apart, and two along the diagonals, a distance $\\sqrt{2}\\,s$ apart. For four equal charges $q$,

$$U = \\frac{kq^2}{s}\\left(4 + \\frac{2}{\\sqrt{2}}\\right) = \\frac{kq^2}{s}\\left(4 + \\sqrt{2}\\right)$$

If the signs alternate round the square, the four side pairs are unlike and the two diagonal pairs like, so $U = \\frac{kq^2}{s}(\\sqrt{2} - 4)$.

> **Watch out.** Count the diagonals, at the longer distance $\\sqrt{2}\\,s$.`,
    `四个电荷组成**六**对：沿四条边的四对，相距 $s$；沿两条对角线的两对，相距 $\\sqrt{2}\\,s$。四个相同的电荷 $q$：

$$U = \\frac{kq^2}{s}\\left(4 + \\frac{2}{\\sqrt{2}}\\right) = \\frac{kq^2}{s}\\left(4 + \\sqrt{2}\\right)$$

如果沿正方形一圈正负交替，四条边上的四对是异种电荷，两条对角线上的两对是同种电荷，所以 $U = \\frac{kq^2}{s}(\\sqrt{2} - 4)$。

> **注意。** 别漏掉对角线，它们的距离是较长的 $\\sqrt{2}\\,s$。`,
  ),
  squareCases,
  ([q, s, sg]) => {
    const base = (K_E * q * q * 1e-12) / (s / 100);
    const U = sg > 0 ? base * (4 + Math.SQRT2) : base * (Math.SQRT2 - 4);
    return {
      prompt:
        sg > 0
          ? t(
              `Four charges of $+${q}\\ \\mu\\mathrm{C}$ sit at the corners of a square of side $${s}\\ \\mathrm{cm}$. What is their electric potential energy? (Take ${kTex}.)`,
              `四个 $+${q}\\ \\mu\\mathrm{C}$ 的电荷位于边长 $${s}\\ \\mathrm{cm}$ 的正方形的四个顶点上。它们的电势能是多少？（取 ${kTex}）`,
            )
          : t(
              `Charges of $+${q}\\ \\mu\\mathrm{C}$ and $-${q}\\ \\mu\\mathrm{C}$ alternate round the corners of a square of side $${s}\\ \\mathrm{cm}$. What is their electric potential energy? (Take ${kTex}.)`,
              `$+${q}\\ \\mu\\mathrm{C}$ 和 $-${q}\\ \\mu\\mathrm{C}$ 的电荷沿边长 $${s}\\ \\mathrm{cm}$ 的正方形的四个顶点交替放置。它们的电势能是多少？（取 ${kTex}）`,
            ),
      answer: U,
      unit: "J",
      mistakes: [
        miss(sg * 4 * base, "Four charges make six pairs: add the two diagonals.", "四个电荷组成六对：还要加上两条对角线。"),
        miss(
          sg > 0 ? 6 * base : -2 * base,
          "The diagonal pairs are $\\sqrt{2}\\,s$ apart, not $s$.",
          "对角线上的两个电荷相距 $\\sqrt{2}\\,s$，而不是 $s$。",
        ),
        miss(2 * U, "Each pair counts once.", "每对只算一次。"),
      ],
      reason: same(
        `$$\\frac{kq^2}{s} = \\frac{9.0 \\times 10^{9} \\times (${q} \\times 10^{-6})^2}{${sh(s / 100)}} = ${sh(base)}\\ \\mathrm{J}, \\quad U = ${sh(base)} \\times (${sg > 0 ? "4 + \\sqrt{2}" : "\\sqrt{2} - 4"}) = ${qv(U, "J")}$$`,
      ),
      check: t(
        sg > 0
          ? `All six pairs are alike and push apart, so $U > 0$. ✓`
          : `The four near pairs are unlike and outweigh the two far like pairs, so $U < 0$. ✓`,
        sg > 0 ? `六对都是同种电荷、相互排斥，所以 $U > 0$。✓` : `近处的四对是异种电荷，胜过远处的两对同种电荷，所以 $U < 0$。✓`,
      ),
    };
  },
);

/** potentialEnergyOfSystemsOfCharges teaches the electric potential energy of several point charges as the sum over pairs: on a line, on a triangle and on a square. */
export const potentialEnergyOfSystemsOfCharges: TopicDef = {
  id: "potential-energy-of-systems-of-charges",
  title: t("Potential Energy of Systems of Charges", "电荷系统的电势能"),
  summary: t(
    "Add kq₁q₂/r over every pair of charges, each pair once: the electric potential energy of three charges on a line, the work to assemble charges at the corners of a triangle, and the energy of four charges at the corners of a square.",
    "对每一对电荷各计算一次 kq₁q₂/r 并相加：直线上三个电荷的电势能、把电荷放到三角形顶点所需的功，以及正方形四个顶点上电荷的电势能。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["potential-of-point-charges"],
  encompasses: [],
  intro: t(
    `A single charge has no electric potential energy of its own: energy belongs to a **system**, to charges and the positions they hold relative to one another. For two charges it is $\\frac{kq_1q_2}{r}$.

With more charges, every pair contributes its own term. Bringing the charges in one by one shows why: each new charge does work against all those already there, and in the end every pair has been paid for exactly once.

In this lesson you find the potential energy of three charges on a line, the work to assemble charges at the corners of a triangle, and the energy of four charges at the corners of a square.`,
    `单个电荷本身没有电势能：电势能属于一个**系统**，属于这些电荷以及它们彼此的相对位置。两个电荷的电势能是 $\\frac{kq_1q_2}{r}$。

电荷更多时，每一对都贡献自己的一项。把电荷一个一个移来就能看出原因：每个新来的电荷都要克服已有的所有电荷做功，最后每一对恰好计算一次。

这节课求直线上三个电荷的电势能、把电荷放到三角形顶点所需的功，以及正方形四个顶点上电荷的电势能。`,
  ),
  knowledgePoints: [lineKP, triKP, squareKP],
};

// Where the potential is zero

/** zeroIntro is the shared opening of the knowledge points on the points where the potential of two charges is zero. */
const zeroIntro = t(
  `The potential of a point charge, $V = \\frac{kQ}{r}$, has the sign of the charge. Near a positive charge $Q_1$ and a negative charge $-Q_2$ the two potentials cancel where

$$\\frac{Q_1}{r_1} = \\frac{Q_2}{r_2}$$

that is, where the distances are in the same ratio as the charges. On the line through two charges a distance $d$ apart there are two such points: one **between** them, and one **outside**, beyond the smaller charge.

Potential is a scalar: no directions are involved, only signs.`,
  `点电荷的电势 $V = \\frac{kQ}{r}$ 与电荷同号。在正电荷 $Q_1$ 和负电荷 $-Q_2$ 附近，两个电势相互抵消的地方满足

$$\\frac{Q_1}{r_1} = \\frac{Q_2}{r_2}$$

即到两电荷的距离之比等于电荷量之比。在相距 $d$ 的两个电荷的连线上有两个这样的点：一个在两电荷**之间**，一个在**外侧**，位于较小电荷的外边。

电势是标量：不涉及方向，只涉及正负。`,
);

/** zeroInCases are the positive charge and the size of the negative charge in nC, and their separation in cm. */
const zeroInCases: readonly (readonly [number, number, number])[] = [
  [4, 2, 30],
  [1, 3, 20],
  [5, 1, 12],
  [2, 3, 40],
  [6, 2, 16],
  [3, 5, 24],
  [3, 1, 28],
  [7, 3, 50],
  [2, 6, 32],
  [9, 1, 40],
  [3, 2, 45],
  [8, 1, 27],
];

const zeroInKP = quantityKP(
  "zero-potential-between-two-unlike-charges",
  t("Zero potential between two unlike charges", "两个异种电荷之间电势为零的点"),
  both(
    zeroIntro,
    `Between the charges, $r_1 + r_2 = d$. With $\\frac{Q_1}{r_1} = \\frac{Q_2}{d - r_1}$,

$$r_1 = \\frac{Q_1}{Q_1 + Q_2}\\,d$$

The point lies nearer the **smaller** charge.

> **Watch out.** The larger charge gets the larger share of the distance: $r_1$ goes with $Q_1$.`,
    `在两电荷之间，$r_1 + r_2 = d$。由 $\\frac{Q_1}{r_1} = \\frac{Q_2}{d - r_1}$，

$$r_1 = \\frac{Q_1}{Q_1 + Q_2}\\,d$$

这个点离**较小**的电荷较近。

> **注意。** 电荷量大的一方分到较大的距离：$r_1$ 与 $Q_1$ 对应。`,
  ),
  zeroInCases,
  ([Q1, Q2, d]) => {
    const r1 = (Q1 * d) / (Q1 + Q2);
    return {
      prompt: t(
        `A charge of $+${Q1}\\ \\mathrm{nC}$ and a charge of $-${Q2}\\ \\mathrm{nC}$ are $${d}\\ \\mathrm{cm}$ apart. How far from the positive charge, on the segment between them, is the electric potential zero?`,
        `电荷 $+${Q1}\\ \\mathrm{nC}$ 和 $-${Q2}\\ \\mathrm{nC}$ 相距 $${d}\\ \\mathrm{cm}$。在它们之间的线段上，距正电荷多远处电势为零？`,
      ),
      answer: r1,
      unit: "cm",
      mistakes: [
        miss(
          d / 2,
          "The charges differ, so the point is not halfway: it lies nearer the smaller charge.",
          "两个电荷大小不同，这个点不在中点：它离较小的电荷较近。",
        ),
        miss(
          (Q2 * d) / (Q1 + Q2),
          "That is the distance from the negative charge; the larger charge gets the larger share.",
          "这是到负电荷的距离；电荷量大的一方分到较大的距离。",
        ),
        miss((Q1 * d) / Q2, "Use $r_1 + r_2 = d$ between the charges.", "在两电荷之间要用 $r_1 + r_2 = d$。"),
      ],
      reason: same(`$$r_1 = \\frac{Q_1}{Q_1 + Q_2}\\,d = \\frac{${Q1}}{${Q1} + ${Q2}} \\times ${d} = ${qv(r1, "cm")}$$`),
      check: t(
        `$\\frac{${Q1}}{${sh(r1)}} = ${sh(Q1 / r1)}$ and $\\frac{${Q2}}{${sh(d - r1)}} = ${sh(Q2 / (d - r1))}$: the two potentials cancel. ✓`,
        `$\\frac{${Q1}}{${sh(r1)}} = ${sh(Q1 / r1)}$，$\\frac{${Q2}}{${sh(d - r1)}} = ${sh(Q2 / (d - r1))}$：两个电势抵消。✓`,
      ),
    };
  },
);

/** zeroOutCases are the larger positive charge and the size of the smaller negative charge in nC, and their separation in cm. */
const zeroOutCases: readonly (readonly [number, number, number])[] = [
  [3, 1, 20],
  [2, 1, 15],
  [5, 3, 16],
  [4, 1, 27],
  [5, 2, 21],
  [3, 2, 10],
  [6, 1, 25],
  [7, 3, 16],
  [9, 4, 10],
  [4, 3, 6],
  [10, 1, 27],
  [6, 5, 5],
];

const zeroOutKP = quantityKP(
  "zero-potential-outside-two-unlike-charges",
  t("Zero potential outside two unlike charges", "两个异种电荷外侧电势为零的点"),
  both(
    zeroIntro,
    `Outside, beyond the smaller charge $Q_2$, let $x$ be the distance from $Q_2$; then $r_2 = x$ and $r_1 = d + x$. From $\\frac{Q_1}{d + x} = \\frac{Q_2}{x}$,

$$x = \\frac{Q_2}{Q_1 - Q_2}\\,d$$

There is no such point beyond the larger charge: there the larger charge is both nearer and stronger.

> **Watch out.** Zero **potential** is not zero **field**. The field of these two charges vanishes at a different point, where $\\frac{Q_1}{r_1^2} = \\frac{Q_2}{r_2^2}$.`,
    `在外侧、较小电荷 $Q_2$ 的外边，设到 $Q_2$ 的距离为 $x$，则 $r_2 = x$，$r_1 = d + x$。由 $\\frac{Q_1}{d + x} = \\frac{Q_2}{x}$，

$$x = \\frac{Q_2}{Q_1 - Q_2}\\,d$$

较大电荷的外侧没有这样的点：那里较大的电荷既更近、又更强。

> **注意。** 电势为零不等于场强为零。这两个电荷的场强在另一个点为零，那里 $\\frac{Q_1}{r_1^2} = \\frac{Q_2}{r_2^2}$。`,
  ),
  zeroOutCases,
  ([Q1, Q2, d]) => {
    const x = (Q2 * d) / (Q1 - Q2);
    const xField = (d * Math.sqrt(Q2)) / (Math.sqrt(Q1) - Math.sqrt(Q2));
    return {
      prompt: t(
        `A charge of $+${Q1}\\ \\mathrm{nC}$ and a charge of $-${Q2}\\ \\mathrm{nC}$ are $${d}\\ \\mathrm{cm}$ apart. On the line through them, outside the segment, there is a point where the electric potential is zero. How far is it from the negative charge?`,
        `电荷 $+${Q1}\\ \\mathrm{nC}$ 和 $-${Q2}\\ \\mathrm{nC}$ 相距 $${d}\\ \\mathrm{cm}$。在它们连线上、线段外侧有一点电势为零。它距负电荷多远？`,
      ),
      answer: x,
      unit: "cm",
      mistakes: [
        miss((Q1 * d) / (Q1 - Q2), "That is the distance from the positive charge; subtract $d$.", "这是到正电荷的距离；还要减去 $d$。"),
        miss(
          (Q2 * d) / (Q1 + Q2),
          "That point is between the charges; outside, $r_1 = d + x$.",
          "那个点在两电荷之间；在外侧，$r_1 = d + x$。",
        ),
        miss(
          xField,
          "That is where the field is zero; for the potential use $\\frac{Q}{r}$, not $\\frac{Q}{r^2}$.",
          "那是场强为零的点；求电势要用 $\\frac{Q}{r}$，而不是 $\\frac{Q}{r^2}$。",
        ),
      ],
      reason: same(`$$x = \\frac{Q_2}{Q_1 - Q_2}\\,d = \\frac{${Q2}}{${Q1} - ${Q2}} \\times ${d} = ${qv(x, "cm")}$$`),
      check: t(
        `$\\frac{${Q1}}{${sh(d + x)}} = ${sh(Q1 / (d + x))}$ and $\\frac{${Q2}}{${sh(x)}} = ${sh(Q2 / x)}$: the two potentials cancel. ✓`,
        `$\\frac{${Q1}}{${sh(d + x)}} = ${sh(Q1 / (d + x))}$，$\\frac{${Q2}}{${sh(x)}} = ${sh(Q2 / x)}$：两个电势抵消。✓`,
      ),
    };
  },
);

/** zeroFieldCases are the positive charge and the size of the negative charge in nC, and their separation in cm. */
const zeroFieldCases: readonly (readonly [number, number, number])[] = [
  [4, 2, 30],
  [1, 3, 20],
  [8, 2, 25],
  [3, 6, 18],
  [5, 1, 24],
  [2, 5, 35],
  [9, 3, 40],
  [6, 4, 15],
  [1, 2, 12],
  [7, 7, 20],
  [3, 1, 16],
  [10, 5, 45],
];

const zeroFieldKP = quantityKP(
  "field-at-a-point-of-zero-potential",
  t("The field at a point of zero potential", "电势为零处的场强"),
  both(
    zeroIntro,
    `At the point between the charges where $V = 0$, the field is **not** zero. Both fields point the same way, away from the positive charge and towards the negative one, so their sizes add:

$$E = \\frac{kQ_1}{r_1^2} + \\frac{kQ_2}{r_2^2}$$

A charge placed there has no potential energy, yet it feels a force.

> **Watch out.** Potentials add with signs; fields add as vectors. Between unlike charges the fields reinforce each other.`,
    `在两电荷之间 $V = 0$ 的点，场强**不**为零。两个场强方向相同，都背离正电荷、指向负电荷，所以大小相加：

$$E = \\frac{kQ_1}{r_1^2} + \\frac{kQ_2}{r_2^2}$$

放在那里的电荷没有电势能，却受到电场力。

> **注意。** 电势带符号相加；场强按矢量相加。在异种电荷之间，两个场强相互加强。`,
  ),
  zeroFieldCases,
  ([Q1, Q2, d]) => {
    const r1 = (Q1 * d) / (Q1 + Q2) / 100;
    const r2 = d / 100 - r1;
    const E1 = (K_E * Q1 * 1e-9) / (r1 * r1);
    const E2 = (K_E * Q2 * 1e-9) / (r2 * r2);
    const E = E1 + E2;
    return {
      prompt: t(
        `A charge of $+${Q1}\\ \\mathrm{nC}$ and a charge of $-${Q2}\\ \\mathrm{nC}$ are $${d}\\ \\mathrm{cm}$ apart. Find the size of the electric field at the point between them where the electric potential is zero. (Take ${kTex}.)`,
        `电荷 $+${Q1}\\ \\mathrm{nC}$ 和 $-${Q2}\\ \\mathrm{nC}$ 相距 $${d}\\ \\mathrm{cm}$。求它们之间电势为零的点处的场强大小。（取 ${kTex}）`,
      ),
      answer: E,
      unit: "N/C",
      mistakes: [
        miss(
          0,
          "Zero potential does not mean zero field: the two fields point the same way here.",
          "电势为零不等于场强为零：这里两个场强方向相同。",
        ),
        miss(
          Math.abs(E1 - E2),
          "Between unlike charges both fields point towards the negative charge: add them.",
          "在异种电荷之间，两个场强都指向负电荷：应相加。",
        ),
        miss(
          (K_E * Q1 * 1e-9) / r1 + (K_E * Q2 * 1e-9) / r2,
          "A field goes as $\\frac{kQ}{r^2}$, not $\\frac{kQ}{r}$.",
          "场强是 $\\frac{kQ}{r^2}$，而不是 $\\frac{kQ}{r}$。",
        ),
      ],
      reason: same(
        `$$r_1 = \\frac{${Q1}}{${Q1 + Q2}} \\times ${d}\\ \\mathrm{cm} = ${qv(r1 * 100, "cm")}, \\quad E = \\frac{kQ_1}{r_1^2} + \\frac{kQ_2}{r_2^2} = ${sh(E1)} + ${sh(E2)} = ${qv(E, "N/C")}$$`,
      ),
      check: t(
        `At $r_1 = ${sh(r1 * 100)}\\ \\mathrm{cm}$ and $r_2 = ${sh(r2 * 100)}\\ \\mathrm{cm}$, $\\frac{${Q1}}{${sh(r1 * 100)}} = \\frac{${Q2}}{${sh(r2 * 100)}}$, so $V = 0$ there. ✓`,
        `在 $r_1 = ${sh(r1 * 100)}\\ \\mathrm{cm}$、$r_2 = ${sh(r2 * 100)}\\ \\mathrm{cm}$ 处，$\\frac{${Q1}}{${sh(r1 * 100)}} = \\frac{${Q2}}{${sh(r2 * 100)}}$，所以那里 $V = 0$。✓`,
      ),
    };
  },
);

/** whereThePotentialIsZero teaches the points near two unlike charges where the potential is zero, between them and outside them, and the field that remains there. */
export const whereThePotentialIsZero: TopicDef = {
  id: "where-the-potential-is-zero",
  title: t("Where the Potential Is Zero", "电势为零的位置"),
  summary: t(
    "Find where the potentials of a positive and a negative charge cancel: the point between them, the point outside beyond the smaller charge, and the electric field at a point of zero potential, which is not zero.",
    "求正、负两个电荷的电势相互抵消的位置：两电荷之间的点、较小电荷外侧的点，以及电势为零处的场强（它不为零）。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["potential-of-point-charges"],
  encompasses: [],
  intro: t(
    `Near a positive charge the potential is high; near a negative one it is low. Somewhere in between the two must balance, and there the potential is zero.

Because potentials are scalars, finding that place takes only ratios: the distances must stand in the same ratio as the charges. The same ratio picks out a second place, outside the pair, beyond the smaller charge.

In this lesson you find the point of zero potential between two unlike charges, the one outside them, and the electric field at a point of zero potential.`,
    `正电荷附近电势高，负电荷附近电势低。在两者之间某处，两个电势必定相互平衡，那里的电势为零。

因为电势是标量，找这个位置只需要比例：距离之比必须等于电荷量之比。同样的比例还确定了第二个位置，在这对电荷的外侧、较小电荷的外边。

这节课求两个异种电荷之间电势为零的点、它们外侧电势为零的点，以及电势为零处的场强。`,
  ),
  knowledgePoints: [zeroInKP, zeroOutKP, zeroFieldKP],
};

// Charged balls on threads

/** threadIntro is the shared opening of the knowledge points on charged balls hanging from threads. */
const threadIntro = t(
  `A small charged ball hanging from a thread is in equilibrium under three forces: its weight $mg$ straight down, the tension $T$ along the thread, and a sideways electric force $F$. If the thread makes an angle $\\theta$ with the vertical,

$$T\\cos\\theta = mg, \\qquad T\\sin\\theta = F \\qquad\\Rightarrow\\qquad \\tan\\theta = \\frac{F}{mg}$$

The electric force may come from another charged ball, $F = \\frac{kq_1q_2}{r^2}$, or from a uniform field, $F = qE$.`,
  `用细线悬挂的带电小球在三个力作用下平衡：竖直向下的重力 $mg$、沿细线的拉力 $T$ 和水平方向的电场力 $F$。若细线与竖直方向成 $\\theta$ 角，

$$T\\cos\\theta = mg, \\qquad T\\sin\\theta = F \\qquad\\Rightarrow\\qquad \\tan\\theta = \\frac{F}{mg}$$

电场力可以来自另一个带电小球，$F = \\frac{kq_1q_2}{r^2}$，也可以来自匀强电场，$F = qE$。`,
);

/** threadFigure draws two balls hanging from one point on threads of length L, each at θ to the vertical. */
const threadFigure = (L: number, th: number): Figure => {
  const len = 150;
  const [cx, cy] = [170, 22];
  const a = th * RAD;
  const dx = len * Math.sin(a) * (th < 12 ? 1.8 : 1);
  const dy = Math.sqrt(len * len - dx * dx);
  const [lx, rx, by] = [cx - dx, cx + dx, cy + dy];
  return fig(
    `${svgOpen(340, 210)}${ln(90, cy, 250, cy, ' stroke-width="3"')}${ln(cx, cy, lx, by)}${ln(cx, cy, rx, by)}${ln(cx, cy, cx, by + 10, ' stroke-dasharray="4 4" stroke-opacity="0.6"')}<circle cx="${lx.toFixed(1)}" cy="${by.toFixed(1)}" r="8" class="accent"/><circle cx="${rx.toFixed(1)}" cy="${by.toFixed(1)}" r="8" class="accent"/>${tx(lx, by + 4, "+")}${tx(rx, by + 4, "+")}${tx(cx + 10, cy + 58, "θ", "start")}${tx(cx - 10, cy + 58, "θ", "end")}${tx((cx + rx) / 2 + 14, (cy + by) / 2, `${L} cm`, "start")}${ln(lx, by + 22, rx, by + 22, ' stroke-width="1"')}${tx(cx, by + 36, "r")}</svg>`,
    `Two equal charged balls hang from one point on threads ${L} cm long; each thread makes the angle θ with the vertical, and the balls are a distance r apart.`,
    `两个相同的带电小球用 ${L} cm 长的细线挂在同一点；每根细线与竖直方向成 θ 角，两球相距 r。`,
  );
};

/** threadQCases are the mass of each ball in g, the length of each thread in cm and the angle of each thread to the vertical in degrees. */
const threadQCases: readonly (readonly [number, number, number])[] = [
  [2, 50, 10],
  [1, 40, 15],
  [5, 30, 20],
  [3, 60, 8],
  [0.5, 25, 12],
  [4, 80, 5],
  [1.5, 35, 18],
  [2.5, 45, 14],
  [1, 100, 6],
  [6, 50, 9],
  [0.8, 20, 22],
  [3.5, 70, 11],
];

const threadQKP = quantityKP(
  "charge-from-the-angle-of-the-threads",
  t("Charge from the angle of the threads", "由细线张角求电荷量"),
  both(
    threadIntro,
    `Two equal balls with equal charges $q$ hang from one point on threads of length $L$. They push each other apart until each thread makes the angle $\\theta$. Then:

1. their separation is $r = 2L\\sin\\theta$;
2. the electric force is $F = mg\\tan\\theta$;
3. from $F = \\frac{kq^2}{r^2}$, the charge is $q = r\\sqrt{\\frac{F}{k}}$.

> **Watch out.** The balls are $2L\\sin\\theta$ apart, not $L\\sin\\theta$: each moves out by $L\\sin\\theta$ from the vertical.`,
    `两个相同的小球带相同的电荷 $q$，用长 $L$ 的细线挂在同一点。它们相互排斥，直到每根细线与竖直方向成 $\\theta$ 角。于是：

1. 两球距离 $r = 2L\\sin\\theta$；
2. 电场力 $F = mg\\tan\\theta$；
3. 由 $F = \\frac{kq^2}{r^2}$，电荷量 $q = r\\sqrt{\\frac{F}{k}}$。

> **注意。** 两球相距 $2L\\sin\\theta$，而不是 $L\\sin\\theta$：每个球都偏离竖直线 $L\\sin\\theta$。`,
  ),
  threadQCases,
  ([m, L, th]) => {
    const r = ((2 * L) / 100) * Math.sin(th * RAD);
    const F = (m / 1000) * G * Math.tan(th * RAD);
    const q = r * Math.sqrt(F / K_E) * 1e9;
    return {
      prompt: t(
        `Two small balls, each of mass $${m}\\ \\mathrm{g}$ and carrying the same charge, hang from one point on insulating threads $${L}\\ \\mathrm{cm}$ long. They repel until each thread makes $${th}^{\\circ}$ with the vertical. What is the charge on each ball? (Take ${kTex} and ${gTex}.)`,
        `两个质量都为 $${m}\\ \\mathrm{g}$、带相同电荷的小球，用 $${L}\\ \\mathrm{cm}$ 长的绝缘细线挂在同一点。它们相互排斥，直到每根细线与竖直方向成 $${th}^{\\circ}$ 角。每个小球带多少电荷？（取 ${kTex}，${gTex}）`,
      ),
      answer: q,
      unit: "nC",
      mistakes: [
        miss(
          q / 2,
          "The balls are $2L\\sin\\theta$ apart: each swings out by $L\\sin\\theta$.",
          "两球相距 $2L\\sin\\theta$：每个球各偏出 $L\\sin\\theta$。",
        ),
        miss(
          r * Math.sqrt(((m / 1000) * G) / Math.tan(th * RAD) / K_E) * 1e9,
          "The sideways force is $mg\\tan\\theta$: the force is to the weight as the side opposite $\\theta$ is to the side next to it.",
          "水平方向的力是 $mg\\tan\\theta$：电场力与重力之比等于 $\\theta$ 的对边与邻边之比。",
        ),
        miss(
          (L / 100) * Math.sqrt(F / K_E) * 1e9,
          "The thread's length is not the separation: $r = 2L\\sin\\theta$.",
          "细线长度不是两球间距：$r = 2L\\sin\\theta$。",
        ),
      ],
      reason: same(
        `$$r = 2 \\times ${sh(L / 100)} \\times \\sin ${th}^{\\circ} = ${qv(r, "m")}, \\quad F = mg\\tan\\theta = ${qv(F, "N")}, \\quad q = r\\sqrt{\\frac{F}{k}} = ${qv(q, "nC")}$$`,
      ),
      check: t(
        `$\\frac{kq^2}{r^2} = \\frac{9.0 \\times 10^{9} \\times (${sh(q)} \\times 10^{-9})^2}{${sh(r)}^2} = ${sh((K_E * (q * 1e-9) ** 2) / (r * r))}\\ \\mathrm{N}$, equal to $mg\\tan\\theta$. ✓`,
        `$\\frac{kq^2}{r^2} = \\frac{9.0 \\times 10^{9} \\times (${sh(q)} \\times 10^{-9})^2}{${sh(r)}^2} = ${sh((K_E * (q * 1e-9) ** 2) / (r * r))}\\ \\mathrm{N}$，等于 $mg\\tan\\theta$。✓`,
      ),
      figure: threadFigure(L, th),
    };
  },
);

/** threadTCases are the charge on each ball in nC, their separation in cm and the mass of one ball in g. */
const threadTCases: readonly (readonly [number, number, number])[] = [
  [100, 10, 1],
  [200, 15, 2],
  [50, 5, 0.5],
  [150, 12, 3],
  [80, 6, 1.5],
  [300, 20, 4],
  [120, 8, 2.5],
  [60, 4, 1.2],
  [250, 18, 2],
  [90, 9, 0.8],
  [180, 10, 5],
  [40, 3, 0.6],
];

const threadTKP = quantityKP(
  "tension-in-a-thread-holding-a-charged-ball",
  t("Tension in a thread holding a charged ball", "悬挂带电小球的细线的拉力"),
  both(
    threadIntro,
    `The tension balances both the weight and the electric force at once. They are at right angles, so

$$T = \\sqrt{(mg)^2 + F^2}$$

> **Watch out.** The tension is more than the weight but less than $mg + F$: forces at right angles add like the sides of a right triangle.`,
    `拉力同时与重力和电场力平衡。这两个力互相垂直，所以

$$T = \\sqrt{(mg)^2 + F^2}$$

> **注意。** 拉力大于重力，但小于 $mg + F$：互相垂直的力像直角三角形的两条直角边那样合成。`,
  ),
  threadTCases,
  ([q, r, m]) => {
    const F = (K_E * (q * 1e-9) ** 2) / (r / 100) ** 2;
    const W = (m / 1000) * G;
    const T = Math.hypot(W, F);
    return {
      prompt: t(
        `Two small balls carry $+${q}\\ \\mathrm{nC}$ each. One is held fixed; the other, of mass $${m}\\ \\mathrm{g}$, hangs from an insulating thread and comes to rest level with the first ball, $${r}\\ \\mathrm{cm}$ away from it. What is the tension in the thread? (Take ${kTex} and ${gTex}.)`,
        `两个小球各带 $+${q}\\ \\mathrm{nC}$ 的电荷。一个固定不动；另一个质量为 $${m}\\ \\mathrm{g}$，用绝缘细线悬挂，静止时与第一个小球在同一高度，相距 $${r}\\ \\mathrm{cm}$。细线的拉力是多少？（取 ${kTex}，${gTex}）`,
      ),
      answer: T,
      unit: "N",
      mistakes: [
        miss(W, "The thread holds the ball against the electric push as well as its weight.", "细线不仅要平衡重力，还要平衡电场的推力。"),
        miss(
          W + F,
          "The two forces are at right angles: combine them as $\\sqrt{(mg)^2 + F^2}$.",
          "两个力互相垂直：要用 $\\sqrt{(mg)^2 + F^2}$ 合成。",
        ),
        miss(F, "That is the electric force alone; the thread also carries the weight.", "这只是电场力；细线还要承担重力。"),
      ],
      reason: same(`$$F = \\frac{kq^2}{r^2} = ${qv(F, "N")}, \\quad mg = ${qv(W, "N")}, \\quad T = \\sqrt{(mg)^2 + F^2} = ${qv(T, "N")}$$`),
      check: t(
        `$${sh(T)}\\ \\mathrm{N}$ lies between $mg = ${sh(W)}\\ \\mathrm{N}$ and $mg + F = ${sh(W + F)}\\ \\mathrm{N}$. ✓`,
        `$${sh(T)}\\ \\mathrm{N}$ 在 $mg = ${sh(W)}\\ \\mathrm{N}$ 和 $mg + F = ${sh(W + F)}\\ \\mathrm{N}$ 之间。✓`,
      ),
    };
  },
);

/** threadECases are the ball's charge in µC, the horizontal field in N/C and the ball's mass in g. */
const threadECases: readonly (readonly [number, number, number])[] = [
  [2, 1e4, 5],
  [1, 2e4, 4],
  [3, 5e3, 2],
  [5, 4e3, 6],
  [0.5, 4e4, 3],
  [4, 1.5e4, 10],
  [1.5, 2.5e4, 8],
  [2.5, 6e3, 1.2],
  [0.8, 5e4, 7],
  [6, 2e3, 2.5],
  [1.2, 3.5e4, 5],
  [3.5, 8e3, 4],
];

/** sci writes a number such as 15000 as 1.5 × 10⁴ in LaTeX. */
const sci = (x: number): string => {
  const e = Math.floor(Math.log10(x));
  const m = Number((x / 10 ** e).toPrecision(3));
  return m === 1 ? `10^{${e}}` : `${m} \\times 10^{${e}}`;
};

const threadEKP = quantityKP(
  "charged-ball-held-aside-by-a-field",
  t("A charged ball held aside by a field", "被电场推开的带电小球"),
  both(
    threadIntro,
    `In a uniform horizontal field $E$, a ball with charge $q$ feels a steady sideways force $qE$. It hangs at the angle where

$$\\tan\\theta = \\frac{qE}{mg}$$

> **Watch out.** $\\theta$ is measured from the vertical: the bigger the electric force compared with the weight, the further the thread swings out.`,
    `在水平方向的匀强电场 $E$ 中，带电 $q$ 的小球受到恒定的水平力 $qE$。它静止时细线的偏角满足

$$\\tan\\theta = \\frac{qE}{mg}$$

> **注意。** $\\theta$ 是与竖直方向的夹角：电场力相对重力越大，细线偏得越远。`,
  ),
  threadECases,
  ([q, E, m]) => {
    const ratio = (q * 1e-6 * E) / ((m / 1000) * G);
    const th = Math.atan(ratio) / RAD;
    return {
      prompt: t(
        `A small ball of mass $${m}\\ \\mathrm{g}$ with a charge of $+${q}\\ \\mu\\mathrm{C}$ hangs from an insulating thread in a uniform horizontal electric field of $${sci(E)}\\ \\mathrm{N/C}$. At what angle to the vertical does the thread hang? (Take ${gTex}.)`,
        `质量为 $${m}\\ \\mathrm{g}$、带电 $+${q}\\ \\mu\\mathrm{C}$ 的小球用绝缘细线悬挂在场强为 $${sci(E)}\\ \\mathrm{N/C}$ 的水平匀强电场中。细线静止时与竖直方向的夹角是多少？（取 ${gTex}）`,
      ),
      answer: th,
      unit: "°",
      mistakes: [
        ...(ratio < 1
          ? [
              miss(
                Math.asin(ratio) / RAD,
                "The forces' ratio is the tangent of the angle, not its sine.",
                "两个力之比是偏角的正切，而不是正弦。",
              ),
            ]
          : []),
        miss(90 - th, "That angle is from the horizontal; measure from the vertical.", "这是与水平方向的夹角；应从竖直方向量起。"),
        miss(
          Math.atan((q * 1e-6 * E) / (m * G)) / RAD,
          "Change the mass to kilograms before finding the weight.",
          "求重力前要把质量换算成千克。",
        ),
      ],
      reason: same(
        `$$\\tan\\theta = \\frac{qE}{mg} = \\frac{${sh(q * 1e-6 * E)}}{${sh((m / 1000) * G)}} = ${sh(ratio)}, \\quad \\theta = ${qv(th, "°")}$$`,
      ),
      check: t(
        `$\\tan ${sh(th)}^{\\circ} = ${sh(Math.tan(th * RAD))}$, the ratio of the electric force to the weight. ✓`,
        `$\\tan ${sh(th)}^{\\circ} = ${sh(Math.tan(th * RAD))}$，等于电场力与重力之比。✓`,
      ),
    };
  },
);

/** chargedBallsOnThreads teaches charged balls hanging in equilibrium: the charge from the angle of two threads, the tension in a thread, and the angle in a uniform field. */
export const chargedBallsOnThreads: TopicDef = {
  id: "charged-balls-on-threads",
  title: t("Charged Balls on Threads", "细线悬挂的带电小球"),
  summary: t(
    "Balance weight, tension and an electric force on a hanging charged ball: the charge from the angle two repelling balls hang at, the tension in a thread, and the angle a ball hangs at in a uniform horizontal field.",
    "对悬挂的带电小球平衡重力、拉力和电场力：由两个相斥小球的悬线张角求电荷量、求细线的拉力，以及求小球在水平匀强电场中的偏角。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-field-strength"],
  encompasses: [],
  intro: t(
    `Charge two pith balls hanging side by side and they spring apart, settling with their threads at an angle. The angle is a measurement: it tells how strong the electric force is compared with the balls' weight.

Each ball is in equilibrium under three forces, its weight, the tension and the electric force, and a right triangle of forces gives $\\tan\\theta = \\frac{F}{mg}$. Coulomb's law or $F = qE$ then turns the force into a charge or a field.

In this lesson you find the charge from the angle of two threads, the tension in a thread holding a charged ball, and the angle at which a charged ball hangs in a uniform field.`,
    `让并排悬挂的两个通草球带上电，它们会弹开，细线最后停在某个角度。这个角度就是一种测量：它告诉我们电场力与小球重力相比有多大。

每个小球在重力、拉力和电场力三个力作用下平衡，力的直角三角形给出 $\\tan\\theta = \\frac{F}{mg}$。再用库仑定律或 $F = qE$，就能由力求出电荷量或场强。

这节课由两根细线的张角求电荷量，求悬挂带电小球的细线的拉力，并求带电小球在匀强电场中悬挂的偏角。`,
  ),
  knowledgePoints: [threadQKP, threadTKP, threadEKP],
};

// Inserting a dielectric

/** dielIntro is the shared opening of the knowledge points on sliding a dielectric into a capacitor. */
const dielIntro = t(
  `Filling the space between a capacitor's plates with an insulator of **dielectric constant** $\\kappa$ multiplies its capacitance:

$$C' = \\kappa C$$

What happens next depends on what the capacitor is joined to:

- **joined to a battery**, the voltage $V$ stays the same, so the charge grows to $Q' = \\kappa CV$ and the battery pushes in more charge;
- **isolated**, the charge $Q$ stays the same, so the voltage falls to $V' = \\frac{V}{\\kappa}$.

The energy stored is $U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}$.`,
  `在电容器两板之间充满**相对介电常数**为 $\\kappa$ 的绝缘介质，电容变为原来的 $\\kappa$ 倍：

$$C' = \\kappa C$$

接下来的变化取决于电容器连接的情况：

- **与电源相连**，电压 $V$ 不变，电荷量增加到 $Q' = \\kappa CV$，电源再送入电荷；
- **断开电源**，电荷量 $Q$ 不变，电压降为 $V' = \\frac{V}{\\kappa}$。

储存的能量为 $U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}$。`,
);

/** dielQCases are the capacitance in pF, the battery's voltage in V and the dielectric constant. */
const dielQCases: readonly (readonly [number, number, number])[] = [
  [100, 12, 3],
  [50, 9, 2.5],
  [200, 6, 4],
  [80, 24, 2],
  [150, 10, 5],
  [40, 30, 3.5],
  [120, 15, 2.2],
  [250, 5, 6],
  [60, 20, 4.5],
  [300, 3, 3],
  [90, 40, 1.8],
  [25, 100, 2.8],
];

const dielQKP = quantityKP(
  "charge-that-flows-when-a-dielectric-goes-in",
  t("Charge that flows when a dielectric goes in", "插入电介质时流过的电荷"),
  both(
    dielIntro,
    `With the battery joined, the charge on the plates goes from $CV$ to $\\kappa CV$. The battery supplies the difference:

$$\\Delta Q = (\\kappa - 1)CV$$

> **Watch out.** The question is how much **more** charge flows, not how much the plates end up with.`,
    `与电源相连时，极板上的电荷从 $CV$ 变为 $\\kappa CV$。电源补充了二者之差：

$$\\Delta Q = (\\kappa - 1)CV$$

> **注意。** 问的是**又**流入多少电荷，而不是极板最后带多少电荷。`,
  ),
  dielQCases,
  ([C, V, k]) => {
    const dQ = ((k - 1) * C * V) / 1000;
    return {
      prompt: t(
        `A $${C}\\ \\mathrm{pF}$ air-filled capacitor stays joined to a $${V}\\ \\mathrm{V}$ battery while a slab with dielectric constant $${k}$ is slid in to fill the space between its plates. How much charge flows from the battery onto the capacitor?`,
        `一个 $${C}\\ \\mathrm{pF}$ 的空气电容器始终与 $${V}\\ \\mathrm{V}$ 的电源相连，把相对介电常数为 $${k}$ 的介质板插入并充满两板之间。从电源流到电容器上的电荷有多少？`,
      ),
      answer: dQ,
      unit: "nC",
      mistakes: [
        miss(
          (k * C * V) / 1000,
          "That is the final charge; subtract the charge $CV$ already there.",
          "这是最后的电荷量；要减去原有的 $CV$。",
        ),
        miss((C * V) / 1000, "That is the charge before the slab went in.", "这是插入介质前的电荷量。"),
        miss(
          ((k - 1) * C * V) / k / 1000,
          "With the battery joined the voltage stays $V$, and the charge grows to $\\kappa CV$.",
          "与电源相连时电压保持 $V$，电荷量增加到 $\\kappa CV$。",
        ),
      ],
      reason: same(`$$\\Delta Q = (\\kappa - 1)CV = (${k} - 1) \\times ${C} \\times 10^{-12} \\times ${V} = ${qv(dQ, "nC")}$$`),
      check: t(
        `The charge goes from $${sh((C * V) / 1000)}\\ \\mathrm{nC}$ to $${sh((k * C * V) / 1000)}\\ \\mathrm{nC}$, a rise of $${sh(dQ)}\\ \\mathrm{nC}$. ✓`,
        `电荷量从 $${sh((C * V) / 1000)}\\ \\mathrm{nC}$ 增加到 $${sh((k * C * V) / 1000)}\\ \\mathrm{nC}$，增加了 $${sh(dQ)}\\ \\mathrm{nC}$。✓`,
      ),
    };
  },
);

/** dielUCases are the capacitance in µF, the voltage it was charged to in V and the dielectric constant. */
const dielUCases: readonly (readonly [number, number, number])[] = [
  [10, 12, 3],
  [5, 20, 2],
  [20, 9, 4],
  [2, 50, 2.5],
  [50, 6, 5],
  [8, 15, 3.5],
  [100, 4, 2],
  [1, 100, 4],
  [15, 10, 6],
  [4, 30, 1.5],
  [30, 8, 2.5],
  [6, 25, 3],
];

const dielUKP = quantityKP(
  "energy-of-an-isolated-capacitor-after-a-dielectric-goes-in",
  t("Energy of an isolated capacitor after a dielectric goes in", "断开电源的电容器插入电介质后的能量"),
  both(
    dielIntro,
    `Isolated, the charge cannot change, so use the form of the energy with $Q$:

$$U' = \\frac{Q^2}{2\\kappa C} = \\frac{U}{\\kappa}$$

The energy **falls**: the plates' charges pull the slab in, doing work on it.

> **Watch out.** $\\frac{1}{2}C'V^2$ would need the old voltage, but the voltage has fallen to $\\frac{V}{\\kappa}$.`,
    `断开电源后电荷量不能变化，所以用含 $Q$ 的能量公式：

$$U' = \\frac{Q^2}{2\\kappa C} = \\frac{U}{\\kappa}$$

能量**减少**：极板上的电荷把介质板吸进去，对它做了功。

> **注意。** 用 $\\frac{1}{2}C'V^2$ 就要用原来的电压，但电压已经降为 $\\frac{V}{\\kappa}$。`,
  ),
  dielUCases,
  ([C, V, k]) => {
    const U0 = 0.5 * C * V * V;
    const U = U0 / k;
    return {
      prompt: t(
        `A $${C}\\ \\mu\\mathrm{F}$ air capacitor is charged to $${V}\\ \\mathrm{V}$ and then disconnected from the battery. A slab with dielectric constant $${k}$ is slid in to fill the space between the plates. How much energy is now stored?`,
        `一个 $${C}\\ \\mu\\mathrm{F}$ 的空气电容器充电到 $${V}\\ \\mathrm{V}$ 后断开电源。把相对介电常数为 $${k}$ 的介质板插入并充满两板之间。现在储存的能量是多少？`,
      ),
      answer: U,
      unit: "µJ",
      mistakes: [
        miss(
          k * U0,
          "Isolated, the voltage falls to $\\frac{V}{\\kappa}$: the energy falls, it does not grow.",
          "断开电源后电压降为 $\\frac{V}{\\kappa}$：能量减少，而不是增加。",
        ),
        miss(U0, "The capacitance changed, so the energy changed too.", "电容变了，能量也随之变化。"),
        miss(
          U0 / (k * k),
          "With $Q$ fixed, $U = \\frac{Q^2}{2C}$ falls by $\\kappa$, not $\\kappa^2$.",
          "$Q$ 不变时，$U = \\frac{Q^2}{2C}$ 变为原来的 $\\frac{1}{\\kappa}$，而不是 $\\frac{1}{\\kappa^2}$。",
        ),
      ],
      reason: same(
        `$$U = \\tfrac{1}{2}CV^2 = \\tfrac{1}{2} \\times ${C} \\times ${V}^2 = ${qv(U0, "µJ")}, \\quad U' = \\frac{U}{\\kappa} = ${qv(U, "µJ")}$$`,
      ),
      check: t(
        `$\\frac{1}{2}(\\kappa C)\\left(\\frac{V}{\\kappa}\\right)^2 = \\frac{1}{2} \\times ${sh(k * C)} \\times ${sh(V / k)}^2 = ${sh(U)}\\ \\mu\\mathrm{J}$. ✓`,
        `$\\frac{1}{2}(\\kappa C)\\left(\\frac{V}{\\kappa}\\right)^2 = \\frac{1}{2} \\times ${sh(k * C)} \\times ${sh(V / k)}^2 = ${sh(U)}\\ \\mu\\mathrm{J}$。✓`,
      ),
    };
  },
);

/** dielBCases are the capacitance in µF, the battery's voltage in V and the dielectric constant. */
const dielBCases: readonly (readonly [number, number, number])[] = [
  [10, 12, 3],
  [5, 20, 2],
  [20, 9, 4],
  [2, 50, 2.5],
  [50, 6, 5],
  [8, 15, 3.5],
  [100, 4, 2],
  [1, 100, 4],
  [12, 10, 6],
  [4, 30, 1.5],
  [30, 8, 2.2],
  [6, 20, 3],
];

const dielBKP = quantityKP(
  "energy-gained-with-the-battery-joined",
  t("Energy gained with the battery joined", "与电源相连时增加的能量"),
  both(
    dielIntro,
    `Joined to the battery, $V$ stays fixed and $U = \\frac{1}{2}CV^2$ grows with $C$:

$$\\Delta U = \\tfrac{1}{2}(\\kappa - 1)CV^2$$

The battery does twice this much work, $(\\kappa - 1)CV^2$, pushing the extra charge through $V$; the other half goes into pulling the slab in.

> **Watch out.** With the battery joined the energy **rises**; it is the isolated capacitor whose energy falls.`,
    `与电源相连时 $V$ 不变，$U = \\frac{1}{2}CV^2$ 随 $C$ 增大：

$$\\Delta U = \\tfrac{1}{2}(\\kappa - 1)CV^2$$

电源把多出的电荷送过电压 $V$，做功 $(\\kappa - 1)CV^2$，是能量增量的两倍；另一半用于把介质板吸进去。

> **注意。** 与电源相连时能量**增加**；断开电源的电容器能量才减少。`,
  ),
  dielBCases,
  ([C, V, k]) => {
    const U0 = 0.5 * C * V * V;
    const dU = (k - 1) * U0;
    return {
      prompt: t(
        `A $${C}\\ \\mu\\mathrm{F}$ air capacitor stays joined to a $${V}\\ \\mathrm{V}$ battery while a slab with dielectric constant $${k}$ is slid in to fill the space between its plates. By how much does the energy stored in the capacitor increase?`,
        `一个 $${C}\\ \\mu\\mathrm{F}$ 的空气电容器始终与 $${V}\\ \\mathrm{V}$ 的电源相连，把相对介电常数为 $${k}$ 的介质板插入并充满两板之间。电容器储存的能量增加了多少？`,
      ),
      answer: dU,
      unit: "µJ",
      mistakes: [
        miss(2 * dU, "That is the work done by the battery; only half of it is stored.", "这是电源做的功；只有一半储存在电容器中。"),
        miss(k * U0, "That is the final energy; subtract the energy stored before.", "这是最后的能量；要减去原来储存的能量。"),
        miss(
          (1 - 1 / k) * U0,
          "That is the fall in energy of an isolated capacitor; with the battery joined $V$ is fixed.",
          "这是断开电源时能量的减少量；与电源相连时 $V$ 不变。",
        ),
      ],
      reason: same(
        `$$\\Delta U = \\tfrac{1}{2}(\\kappa - 1)CV^2 = \\tfrac{1}{2} \\times (${k} - 1) \\times ${C} \\times ${V}^2 = ${qv(dU, "µJ")}$$`,
      ),
      check: t(
        `The energy goes from $${sh(U0)}\\ \\mu\\mathrm{J}$ to $${sh(k * U0)}\\ \\mu\\mathrm{J}$, a rise of $${sh(dU)}\\ \\mu\\mathrm{J}$. ✓`,
        `能量从 $${sh(U0)}\\ \\mu\\mathrm{J}$ 增加到 $${sh(k * U0)}\\ \\mu\\mathrm{J}$，增加了 $${sh(dU)}\\ \\mu\\mathrm{J}$。✓`,
      ),
    };
  },
);

/** insertingADielectric teaches what a dielectric slab does to a capacitor joined to a battery and to one left isolated: the charge that flows and the energy stored. */
export const insertingADielectric: TopicDef = {
  id: "inserting-a-dielectric",
  title: t("Inserting a Dielectric", "插入电介质"),
  summary: t(
    "Slide a dielectric of constant κ into a capacitor: the charge the battery supplies when it stays joined, the energy left in an isolated capacitor, and the energy gained with the battery joined.",
    "把相对介电常数为 κ 的电介质插入电容器：与电源相连时电源送入的电荷、断开电源时剩下的能量，以及与电源相连时增加的能量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["capacitors"],
  encompasses: [],
  intro: t(
    `Nearly every real capacitor has an insulator between its plates: plastic film, ceramic or oil. The insulator lets the plates sit close without touching, and it multiplies the capacitance by its dielectric constant $\\kappa$.

Sliding a dielectric in is a good test of thinking about capacitors, because the answer depends on what is held fixed. Joined to a battery, the voltage is fixed; cut off from it, the charge is.

In this lesson you find the charge that flows when a dielectric goes in with the battery joined, the energy of an isolated capacitor after the dielectric goes in, and the energy gained with the battery joined.`,
    `几乎所有实际的电容器两板之间都有绝缘介质：塑料薄膜、陶瓷或油。介质让极板靠得很近而不接触，还使电容变为原来的 $\\kappa$ 倍，$\\kappa$ 是它的相对介电常数。

插入电介质很能检验对电容器的理解，因为结果取决于什么保持不变。与电源相连时电压不变；断开电源时电荷量不变。

这节课求与电源相连时插入电介质流过的电荷、断开电源的电容器插入电介质后的能量，以及与电源相连时增加的能量。`,
  ),
  knowledgePoints: [dielQKP, dielUKP, dielBKP],
};

// Magnetic fields of several wires

/** wiresIntro is the shared opening of the knowledge points on adding the magnetic fields of long straight wires. */
const wiresIntro = t(
  `A long straight wire carrying a current $I$ makes a field that circles the wire, of size

$$B = \\frac{\\mu_0 I}{2\\pi r}, \\qquad \\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}$$

at a distance $r$; its direction is given by the right-hand rule: thumb along the current, fingers curl with the field. Where several fields meet, they add as **vectors**: find each field's size and direction at the point, then combine them.`,
  `通有电流 $I$ 的长直导线周围的磁场环绕导线，在距离 $r$ 处的大小为

$$B = \\frac{\\mu_0 I}{2\\pi r}, \\qquad \\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}$$

方向由右手螺旋定则确定：大拇指指向电流，弯曲的四指指向磁场。几个磁场在同一点相遇时按**矢量**相加：先求出每个磁场在该点的大小和方向，再合成。`,
);

/** perpCases are the two wires' currents in A and the point's distances from them in cm, chosen so that the lines to the wires meet at a right angle. */
const perpCases: readonly (readonly [number, number, number, number])[] = [
  [10, 20, 3, 4],
  [5, 5, 6, 8],
  [20, 10, 9, 12],
  [8, 15, 4, 3],
  [12, 6, 5, 12],
  [30, 10, 8, 6],
  [15, 25, 12, 16],
  [6, 9, 3, 4],
  [40, 20, 15, 20],
  [25, 5, 10, 24],
  [4, 12, 6, 8],
  [18, 24, 12, 9],
];

const perpKP = quantityKP(
  "field-from-two-wires-at-right-angles",
  t("Field of two wires seen at right angles", "两根导线在直角处的合磁场"),
  both(
    wiresIntro,
    `Each wire's field at a point is perpendicular to the line from the wire to the point. If the lines from two parallel wires to the point meet at a right angle, the two fields are at right angles too, and

$$B = \\sqrt{B_1^2 + B_2^2}$$

> **Watch out.** Fields at right angles do not add as numbers; nor do they cancel.`,
    `每根导线在某点的磁场都垂直于从导线到该点的连线。如果两根平行导线到该点的连线互相垂直，两个磁场也互相垂直，于是

$$B = \\sqrt{B_1^2 + B_2^2}$$

> **注意。** 互相垂直的磁场既不能直接相加，也不会相互抵消。`,
  ),
  perpCases,
  ([I1, I2, r1, r2]) => {
    const B1 = ((WIRE * I1) / (r1 / 100)) * 1e6;
    const B2 = ((WIRE * I2) / (r2 / 100)) * 1e6;
    const B = Math.hypot(B1, B2);
    const d = Math.hypot(r1, r2);
    return {
      prompt: t(
        `Two long parallel wires $${sh(d)}\\ \\mathrm{cm}$ apart carry currents of $${I1}\\ \\mathrm{A}$ and $${I2}\\ \\mathrm{A}$. A point P is $${r1}\\ \\mathrm{cm}$ from the first wire and $${r2}\\ \\mathrm{cm}$ from the second, so the lines from P to the wires meet at a right angle. What is the size of the magnetic field at P?`,
        `两根相距 $${sh(d)}\\ \\mathrm{cm}$ 的长直平行导线分别通有 $${I1}\\ \\mathrm{A}$ 和 $${I2}\\ \\mathrm{A}$ 的电流。点 P 距第一根导线 $${r1}\\ \\mathrm{cm}$、距第二根导线 $${r2}\\ \\mathrm{cm}$，所以 P 到两根导线的连线互相垂直。P 点磁感应强度的大小是多少？`,
      ),
      answer: B,
      unit: "µT",
      mistakes: [
        miss(
          B1 + B2,
          "The two fields are at right angles: combine them as $\\sqrt{B_1^2 + B_2^2}$.",
          "两个磁场互相垂直：要用 $\\sqrt{B_1^2 + B_2^2}$ 合成。",
        ),
        miss(
          Math.abs(B1 - B2),
          "The fields are at right angles, not opposite: they cannot cancel.",
          "两个磁场互相垂直而不是相反：不能相互抵消。",
        ),
        miss(
          B / (2 * Math.PI),
          "$\\frac{\\mu_0}{2\\pi} = 2 \\times 10^{-7}$; the $2\\pi$ has been divided out twice.",
          "$\\frac{\\mu_0}{2\\pi} = 2 \\times 10^{-7}$；$2\\pi$ 被除了两次。",
        ),
      ],
      reason: same(
        `$$B_1 = \\frac{2 \\times 10^{-7} \\times ${I1}}{${sh(r1 / 100)}} = ${qv(B1, "µT")}, \\quad B_2 = ${qv(B2, "µT")}, \\quad B = \\sqrt{B_1^2 + B_2^2} = ${qv(B, "µT")}$$`,
      ),
      check: t(
        `$${sh(r1)}^2 + ${sh(r2)}^2 = ${sh(d)}^2$, so the angle at P is a right angle, and $B$ is larger than either field but less than their sum. ✓`,
        `$${sh(r1)}^2 + ${sh(r2)}^2 = ${sh(d)}^2$，所以 P 处是直角；$B$ 比任一分量大，又比二者之和小。✓`,
      ),
    };
  },
);

/** earthCases are the current in A in a vertical wire and the horizontal part of the Earth's field in µT. */
const earthCases: readonly (readonly [number, number])[] = [
  [10, 40],
  [6, 30],
  [15, 25],
  [8, 20],
  [12, 32],
  [30, 24],
  [9, 40],
  [25, 50],
  [21, 30],
  [40, 25],
  [5, 50],
  [16, 20],
];

const earthKP = quantityKP(
  "where-a-wire-cancels-the-earths-field",
  t("Where a wire cancels the Earth's field", "导线磁场抵消地磁场的位置"),
  both(
    wiresIntro,
    `A vertical wire's field is horizontal, so on one side of the wire it points against the horizontal part $B_h$ of the Earth's field. There, at the distance where the two are equal,

$$\\frac{\\mu_0 I}{2\\pi r} = B_h \\quad\\Rightarrow\\quad r = \\frac{\\mu_0 I}{2\\pi B_h}$$

the horizontal field is zero, and a compass needle placed there points nowhere in particular.

> **Watch out.** Change $B_h$ from microteslas to teslas before dividing.`,
    `竖直导线的磁场是水平的，所以在导线的某一侧，它与地磁场的水平分量 $B_h$ 方向相反。在二者大小相等的距离处，

$$\\frac{\\mu_0 I}{2\\pi r} = B_h \\quad\\Rightarrow\\quad r = \\frac{\\mu_0 I}{2\\pi B_h}$$

水平方向的磁场为零，放在那里的小磁针不指向任何特定方向。

> **注意。** 相除之前要把 $B_h$ 从微特斯拉换算成特斯拉。`,
  ),
  earthCases,
  ([I, Bh]) => {
    const r = ((WIRE * I) / (Bh * 1e-6)) * 100;
    return {
      prompt: t(
        `A long vertical wire carries $${I}\\ \\mathrm{A}$ where the horizontal part of the Earth's magnetic field is $${Bh}\\ \\mu\\mathrm{T}$. On one side of the wire the two horizontal fields cancel. How far from the wire is that place?`,
        `一根竖直长导线通有 $${I}\\ \\mathrm{A}$ 的电流，该处地磁场的水平分量为 $${Bh}\\ \\mu\\mathrm{T}$。在导线的某一侧，两个水平磁场相互抵消。那个位置距导线多远？`,
      ),
      answer: r,
      unit: "cm",
      mistakes: [
        miss(2 * Math.PI * r, "$B = \\frac{\\mu_0 I}{2\\pi r}$: keep the $2\\pi$.", "$B = \\frac{\\mu_0 I}{2\\pi r}$：不能漏掉 $2\\pi$。"),
        miss(
          r / 2,
          "That uses $\\frac{\\mu_0}{4\\pi}$; a long wire's field has $\\frac{\\mu_0}{2\\pi}$.",
          "那用了 $\\frac{\\mu_0}{4\\pi}$；长直导线的磁场是 $\\frac{\\mu_0}{2\\pi}$。",
        ),
        miss(r / 100, "That is in metres; the answer is asked in centimetres.", "这是以米为单位的数值；要求的单位是厘米。"),
      ],
      reason: same(
        `$$r = \\frac{\\mu_0 I}{2\\pi B_h} = \\frac{2 \\times 10^{-7} \\times ${I}}{${Bh} \\times 10^{-6}} = ${qv(r / 100, "m")} = ${qv(r, "cm")}$$`,
      ),
      check: t(
        `At $${sh(r)}\\ \\mathrm{cm}$ the wire's field is $\\frac{2 \\times 10^{-7} \\times ${I}}{${sh(r / 100)}} = ${sh(Bh)}\\ \\mu\\mathrm{T}$, equal to the Earth's. ✓`,
        `在 $${sh(r)}\\ \\mathrm{cm}$ 处导线的磁场为 $\\frac{2 \\times 10^{-7} \\times ${I}}{${sh(r / 100)}} = ${sh(Bh)}\\ \\mu\\mathrm{T}$，与地磁场相等。✓`,
      ),
    };
  },
);

/** beyondCases are the currents in A in the first and second wires, their separation in cm, the point's distance beyond the second wire in cm, and 1 if the currents run the same way or −1 if opposite. */
const beyondCases: readonly (readonly [number, number, number, number, number])[] = [
  [10, 10, 4, 6, 1],
  [20, 10, 5, 10, -1],
  [5, 15, 10, 10, 1],
  [12, 8, 6, 3, -1],
  [30, 20, 10, 5, 1],
  [8, 8, 2, 4, -1],
  [15, 5, 5, 10, 1],
  [25, 25, 8, 2, -1],
  [6, 12, 3, 4, 1],
  [40, 10, 10, 10, -1],
  [9, 18, 4, 2, -1],
  [16, 6, 8, 4, 1],
];

const beyondKP = quantityKP(
  "field-beside-a-pair-of-wires",
  t("Field beside a pair of wires", "两根导线外侧的磁场"),
  both(
    wiresIntro,
    `At a point on the line through two parallel wires but **outside** them, both wires lie on the same side. Then:

- currents the **same** way make fields the same way, which add;
- currents **opposite** ways make opposite fields, which subtract.

Between the wires it is the other way round. Each field uses its own distance: here $x$ from the near wire and $x + d$ from the far one.

> **Watch out.** Outside the pair, parallel currents reinforce and antiparallel currents oppose.`,
    `在两根平行导线连线上、但在它们**外侧**的点，两根导线在同一边。于是：

- 电流**同向**时两个磁场同向，相加；
- 电流**反向**时两个磁场反向，相减。

在两根导线之间情况正好相反。每个磁场用各自的距离：这里到近处导线为 $x$，到远处导线为 $x + d$。

> **注意。** 在两根导线外侧，同向电流的磁场相互加强，反向电流的磁场相互削弱。`,
  ),
  beyondCases,
  ([I1, I2, d, x, s]) => {
    const B1 = ((WIRE * I1) / ((x + d) / 100)) * 1e6;
    const B2 = ((WIRE * I2) / (x / 100)) * 1e6;
    const B = s > 0 ? B1 + B2 : Math.abs(B2 - B1);
    const other = s > 0 ? Math.abs(B2 - B1) : B1 + B2;
    return {
      prompt: t(
        `Two long parallel wires $${d}\\ \\mathrm{cm}$ apart carry $${I1}\\ \\mathrm{A}$ and $${I2}\\ \\mathrm{A}$ ${s > 0 ? "in the same direction" : "in opposite directions"}. A point P lies on the line through the wires, outside them, $${x}\\ \\mathrm{cm}$ beyond the $${I2}\\ \\mathrm{A}$ wire. What is the size of the magnetic field at P?`,
        `两根相距 $${d}\\ \\mathrm{cm}$ 的长直平行导线分别通有 $${I1}\\ \\mathrm{A}$ 和 $${I2}\\ \\mathrm{A}$ 的${s > 0 ? "同向" : "反向"}电流。点 P 在两导线的连线上、两导线外侧，在 $${I2}\\ \\mathrm{A}$ 导线外 $${x}\\ \\mathrm{cm}$ 处。P 点磁感应强度的大小是多少？`,
      ),
      answer: B,
      unit: "µT",
      mistakes: [
        miss(
          other,
          s > 0
            ? "Outside the pair, currents the same way give fields the same way: add them."
            : "Outside the pair, opposite currents give opposite fields: subtract them.",
          s > 0 ? "在两导线外侧，同向电流的磁场方向相同：应相加。" : "在两导线外侧，反向电流的磁场方向相反：应相减。",
        ),
        miss(((WIRE * (I1 + I2)) / (x / 100)) * 1e6, "The far wire is $x + d$ away, not $x$.", "远处的导线相距 $x + d$，而不是 $x$。"),
        miss(B2, "The far wire's field reaches P too.", "远处导线的磁场也到达 P 点。"),
      ],
      reason: same(
        `$$B_1 = \\frac{2 \\times 10^{-7} \\times ${I1}}{${sh((x + d) / 100)}} = ${qv(B1, "µT")}, \\quad B_2 = \\frac{2 \\times 10^{-7} \\times ${I2}}{${sh(x / 100)}} = ${qv(B2, "µT")}, \\quad B = ${s > 0 ? "B_1 + B_2" : "|B_2 - B_1|"} = ${qv(B, "µT")}$$`,
      ),
      check: t(
        s > 0
          ? `Same-way currents, a point outside: both fields point the same way, so they add. ✓`
          : `Opposite currents, a point outside: the fields point opposite ways, so they subtract. ✓`,
        s > 0 ? `电流同向、点在外侧：两个磁场同向，相加。✓` : `电流反向、点在外侧：两个磁场反向，相减。✓`,
      ),
    };
  },
);

/** magneticFieldsOfSeveralWires teaches adding the fields of long straight wires as vectors: at right angles, against the Earth's field, and beside a pair of wires. */
export const magneticFieldsOfSeveralWires: TopicDef = {
  id: "magnetic-fields-of-several-wires",
  title: t("Magnetic Fields of Several Wires", "几根导线的合磁场"),
  summary: t(
    "Add the fields μ₀I/2πr of long straight wires as vectors: two fields at right angles, the place where a vertical wire cancels the Earth's horizontal field, and the field outside a pair of parallel wires.",
    "把长直导线的磁场 μ₀I/2πr 按矢量相加：两个互相垂直的磁场、竖直导线抵消地磁场水平分量的位置，以及两根平行导线外侧的磁场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["field-of-long-straight-wires"],
  encompasses: [],
  intro: t(
    `Power cables run in pairs, circuit boards carry many tracks side by side, and every one of them sits in the Earth's own magnetic field. The field at any point is the sum of all of these.

Each long wire contributes $\\frac{\\mu_0 I}{2\\pi r}$, circling the wire. Adding them means taking care of directions: fields at right angles combine like the sides of a right triangle, opposite fields subtract, and two wires seen from outside behave differently from two seen from between.

In this lesson you find the field of two wires seen at right angles, the place where a wire cancels the Earth's field, and the field beside a pair of parallel wires.`,
    `电缆成对铺设，电路板上许多导线并排排列，而它们都处在地球自身的磁场中。任何一点的磁场都是所有这些磁场的和。

每根长直导线贡献 $\\frac{\\mu_0 I}{2\\pi r}$ 的环绕磁场。把它们相加时要注意方向：互相垂直的磁场像直角三角形的两条直角边那样合成，反向的磁场相减，从两根导线外侧看与从两导线之间看情况不同。

这节课求两根导线在直角处的合磁场、导线磁场抵消地磁场的位置，以及两根平行导线外侧的磁场。`,
  ),
  knowledgePoints: [perpKP, earthKP, beyondKP],
};

// Charges moving beside a current

/** besideIntro is the shared opening of the knowledge points on the force on a charge moving near a current-carrying wire. */
const besideIntro = t(
  `A charge $q$ moving at speed $v$ through a magnetic field $B$ at right angles to it feels the force

$$F = qvB$$

Near a long straight wire the field is $B = \\frac{\\mu_0 I}{2\\pi r}$, so a charge moving parallel to the wire feels

$$F = qv\\frac{\\mu_0 I}{2\\pi r}$$

directed towards or away from the wire. For a positive charge moving the same way as the current, the force is towards the wire, just as parallel currents attract.`,
  `电荷 $q$ 以速度 $v$ 垂直于磁场 $B$ 运动时受到的力为

$$F = qvB$$

在长直导线附近 $B = \\frac{\\mu_0 I}{2\\pi r}$，所以平行于导线运动的电荷受力

$$F = qv\\frac{\\mu_0 I}{2\\pi r}$$

方向指向导线或背离导线。正电荷与电流同向运动时，力指向导线，就像同向电流相互吸引一样。`,
);

/** besideFCases are the current in A, the electron's distance from the wire in cm and its speed in m/s. */
const besideFCases: readonly (readonly [number, number, number])[] = [
  [10, 2, 1e6],
  [5, 1, 3e6],
  [20, 4, 5e5],
  [8, 5, 3e6],
  [15, 3, 1.5e6],
  [30, 6, 8e5],
  [12, 2.4, 2.5e6],
  [25, 10, 3.5e6],
  [6, 1.5, 1.5e6],
  [40, 8, 6e5],
  [18, 4.5, 2e6],
  [50, 5, 1e5],
];

const besideFKP = quantityKP(
  "force-on-an-electron-moving-beside-a-wire",
  t("Force on an electron moving beside a wire", "沿导线运动的电子受到的力"),
  both(
    besideIntro,
    `Find the wire's field at the electron's distance, then multiply by $ev$ with $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.

> **Watch out.** Put the distance in metres; a distance left in centimetres makes the field a hundred times too big.`,
    `先求导线在电子所在距离处的磁场，再乘以 $ev$，其中 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。

> **注意。** 距离要用米；距离仍用厘米会使磁场大一百倍。`,
  ),
  besideFCases,
  ([I, r, v]) => {
    const B = (WIRE * I) / (r / 100);
    const F = E_CHARGE * v * B;
    return {
      prompt: t(
        `An electron moves at $${sci(v)}\\ \\mathrm{m/s}$ parallel to a long straight wire carrying $${I}\\ \\mathrm{A}$, $${r}\\ \\mathrm{cm}$ from the wire. What is the size of the magnetic force on the electron? (Take $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `一个电子以 $${sci(v)}\\ \\mathrm{m/s}$ 的速度平行于通有 $${I}\\ \\mathrm{A}$ 电流的长直导线运动，距导线 $${r}\\ \\mathrm{cm}$。电子受到的磁场力有多大？（取 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$）`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        miss(
          F * 2 * Math.PI,
          "The wire's field is $\\frac{\\mu_0 I}{2\\pi r}$: divide by $2\\pi$.",
          "导线的磁场是 $\\frac{\\mu_0 I}{2\\pi r}$：要除以 $2\\pi$。",
        ),
        miss(F * 100, "Put the distance in metres.", "距离要用米。"),
        miss(
          F / 2,
          "That uses $\\frac{\\mu_0}{4\\pi}$; a long wire's field has $\\frac{\\mu_0}{2\\pi}$.",
          "那用了 $\\frac{\\mu_0}{4\\pi}$；长直导线的磁场是 $\\frac{\\mu_0}{2\\pi}$。",
        ),
      ],
      reason: same(
        `$$B = \\frac{2 \\times 10^{-7} \\times ${I}}{${sh(r / 100)}} = ${qv(B, "T")}, \\quad F = evB = 1.6 \\times 10^{-19} \\times ${sci(v)} \\times ${sh(B)} = ${qv(F, "N")}$$`,
      ),
      check: t(
        `$\\frac{F}{ev} = \\frac{${sh(F)}}{1.6 \\times 10^{-19} \\times ${sci(v)}} = ${sh(B)}\\ \\mathrm{T}$, the wire's field there. ✓`,
        `$\\frac{F}{ev} = \\frac{${sh(F)}}{1.6 \\times 10^{-19} \\times ${sci(v)}} = ${sh(B)}\\ \\mathrm{T}$，正是导线在那里的磁场。✓`,
      ),
    };
  },
);

/** besideICases are the force on the proton as a mantissa and a power of ten in N, its distance from the wire in cm and its speed in m/s. */
const besideICases: readonly (readonly [number, number, number, number])[] = [
  [3.2, -18, 2, 4e5],
  [6.4, -18, 5, 2e5],
  [1.6, -17, 1.5, 1e6],
  [4.8, -18, 3, 5e5],
  [2.4, -18, 4, 3e5],
  [8, -18, 2.5, 8e5],
  [1.2, -17, 6, 2.5e5],
  [9.6, -19, 1.5, 6e5],
  [5.6, -18, 8, 7e5],
  [2, -17, 2, 2e6],
  [3.6, -18, 10, 9e5],
  [7.2, -18, 5, 4.5e5],
];

const besideIKP = quantityKP(
  "current-for-a-given-force-on-a-moving-proton",
  t("Current for a given force on a moving proton", "由运动质子受的力求电流"),
  both(
    besideIntro,
    `Turn the relation round: the force gives the field, $B = \\frac{F}{qv}$, and the field gives the current,

$$I = \\frac{2\\pi rB}{\\mu_0} = \\frac{2\\pi rF}{\\mu_0 qv}$$

> **Watch out.** $\\frac{\\mu_0}{2\\pi} = 2 \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}$, so $I = \\frac{rB}{2 \\times 10^{-7}}$.`,
    `把关系式反过来用：由力求磁场 $B = \\frac{F}{qv}$，再由磁场求电流，

$$I = \\frac{2\\pi rB}{\\mu_0} = \\frac{2\\pi rF}{\\mu_0 qv}$$

> **注意。** $\\frac{\\mu_0}{2\\pi} = 2 \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}$，所以 $I = \\frac{rB}{2 \\times 10^{-7}}$。`,
  ),
  besideICases,
  ([fm, fe, r, v]) => {
    const F = fm * 10 ** fe;
    const B = F / (E_CHARGE * v);
    const I = (B * (r / 100)) / WIRE;
    return {
      prompt: t(
        `A proton moves at $${sci(v)}\\ \\mathrm{m/s}$ parallel to a long straight wire, $${r}\\ \\mathrm{cm}$ from it, and feels a magnetic force of $${fm} \\times 10^{${fe}}\\ \\mathrm{N}$. What current does the wire carry? (Take $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `一个质子以 $${sci(v)}\\ \\mathrm{m/s}$ 的速度平行于长直导线运动，距导线 $${r}\\ \\mathrm{cm}$，受到 $${fm} \\times 10^{${fe}}\\ \\mathrm{N}$ 的磁场力。导线中的电流是多少？（取 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$）`,
      ),
      answer: I,
      unit: "A",
      mistakes: [
        miss(
          I / (2 * Math.PI),
          "$B = \\frac{\\mu_0 I}{2\\pi r}$, so $I = \\frac{2\\pi rB}{\\mu_0}$: keep the $2\\pi$.",
          "$B = \\frac{\\mu_0 I}{2\\pi r}$，所以 $I = \\frac{2\\pi rB}{\\mu_0}$：不能漏掉 $2\\pi$。",
        ),
        miss(I * 100, "Put the distance in metres.", "距离要用米。"),
        miss(
          B / WIRE / (r / 100),
          "Solve $B = \\frac{\\mu_0 I}{2\\pi r}$ for $I$: multiply by $r$, do not divide.",
          "由 $B = \\frac{\\mu_0 I}{2\\pi r}$ 解出 $I$：要乘以 $r$，而不是除以 $r$。",
        ),
      ],
      reason: same(
        `$$B = \\frac{F}{ev} = \\frac{${fm} \\times 10^{${fe}}}{1.6 \\times 10^{-19} \\times ${sci(v)}} = ${qv(B, "T")}, \\quad I = \\frac{rB}{2 \\times 10^{-7}} = \\frac{${sh(r / 100)} \\times ${sh(B)}}{2 \\times 10^{-7}} = ${qv(I, "A")}$$`,
      ),
      check: t(
        `$${sh(I)}\\ \\mathrm{A}$ gives $\\frac{2 \\times 10^{-7} \\times ${sh(I)}}{${sh(r / 100)}} = ${sh(B)}\\ \\mathrm{T}$, and $evB = ${sh(F)}\\ \\mathrm{N}$. ✓`,
        `$${sh(I)}\\ \\mathrm{A}$ 产生 $\\frac{2 \\times 10^{-7} \\times ${sh(I)}}{${sh(r / 100)}} = ${sh(B)}\\ \\mathrm{T}$，$evB = ${sh(F)}\\ \\mathrm{N}$。✓`,
      ),
    };
  },
);

/** betweenCases are the two currents in A, the wires' separation in cm, the ion's distance from the first wire in cm, −1 for opposite currents or 1 for the same way, the ion's charge in units of e, and its speed in m/s. */
const betweenCases: readonly (readonly [number, number, number, number, number, number, number])[] = [
  [10, 10, 10, 4, -1, 1, 1e6],
  [20, 10, 8, 2, 1, 1, 6e5],
  [5, 15, 12, 6, -1, 2, 2e6],
  [30, 10, 20, 5, 1, 1, 1e6],
  [8, 8, 6, 2, -1, 1, 3e6],
  [15, 5, 10, 5, 1, 2, 8e5],
  [12, 24, 9, 3, -1, 1, 1.5e6],
  [25, 5, 10, 8, 1, 1, 2e6],
  [6, 6, 4, 1, 1, 2, 4e6],
  [40, 20, 16, 4, -1, 1, 6e5],
  [18, 6, 12, 9, -1, 2, 1e6],
  [16, 4, 10, 2, 1, 1, 2.5e6],
];

const betweenKP = quantityKP(
  "force-on-an-ion-between-two-wires",
  t("Force on an ion between two wires", "两根导线之间的离子受到的力"),
  both(
    besideIntro,
    `Between two parallel wires, first add the two fields at the ion:

- currents in **opposite** directions make fields the same way between the wires, which add;
- currents the **same** way make opposite fields between the wires, which subtract.

Then $F = qvB$ with the total field, for an ion moving parallel to the wires.

> **Watch out.** An ion with charge $2e$ feels twice the force of one with charge $e$.`,
    `在两根平行导线之间，先把两个磁场在离子处相加：

- 电流**反向**时，两导线之间的磁场同向，相加；
- 电流**同向**时，两导线之间的磁场反向，相减。

然后对平行于导线运动的离子用合磁场求 $F = qvB$。

> **注意。** 带电 $2e$ 的离子受到的力是带电 $e$ 的两倍。`,
  ),
  betweenCases,
  ([I1, I2, d, a, s, z, v]) => {
    const b1 = (WIRE * I1) / (a / 100);
    const b2 = (WIRE * I2) / ((d - a) / 100);
    const B = s < 0 ? b1 + b2 : Math.abs(b1 - b2);
    const Bwrong = s < 0 ? Math.abs(b1 - b2) : b1 + b2;
    const q = z * E_CHARGE;
    const F = q * v * B;
    const ion = z === 1 ? t("singly charged positive ion", "带一个正电荷的离子") : t("doubly charged positive ion", "带两个正电荷的离子");
    return {
      prompt: t(
        `Two long parallel wires $${d}\\ \\mathrm{cm}$ apart carry $${I1}\\ \\mathrm{A}$ and $${I2}\\ \\mathrm{A}$ ${s < 0 ? "in opposite directions" : "in the same direction"}. A ${ion.en} moves at $${sci(v)}\\ \\mathrm{m/s}$ parallel to them, between them, $${a}\\ \\mathrm{cm}$ from the $${I1}\\ \\mathrm{A}$ wire. What is the size of the magnetic force on it? (Take $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.)`,
        `两根相距 $${d}\\ \\mathrm{cm}$ 的长直平行导线分别通有 $${I1}\\ \\mathrm{A}$ 和 $${I2}\\ \\mathrm{A}$ 的${s < 0 ? "反向" : "同向"}电流。一个${ion["zh-CN"]}以 $${sci(v)}\\ \\mathrm{m/s}$ 的速度在两导线之间平行于导线运动，距 $${I1}\\ \\mathrm{A}$ 的导线 $${a}\\ \\mathrm{cm}$。它受到的磁场力有多大？（取 $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$）`,
      ),
      answer: F,
      unit: "N",
      mistakes: [
        miss(
          q * v * Bwrong,
          s < 0
            ? "Between the wires, opposite currents give fields the same way: add them."
            : "Between the wires, currents the same way give opposite fields: subtract them.",
          s < 0 ? "在两导线之间，反向电流的磁场方向相同：应相加。" : "在两导线之间，同向电流的磁场方向相反：应相减。",
        ),
        miss(q * v * b1, "The other wire's field acts on the ion too.", "另一根导线的磁场也作用在离子上。"),
        ...(z === 2 ? [miss(F / 2, "The ion carries $2e$.", "这个离子带电 $2e$。")] : []),
      ],
      reason: same(
        `$$B_1 = ${qv(b1, "T")}, \\quad B_2 = ${qv(b2, "T")}, \\quad B = ${s < 0 ? "B_1 + B_2" : "|B_1 - B_2|"} = ${qv(B, "T")}, \\quad F = qvB = ${qv(F, "N")}$$`,
      ),
      check: t(
        s < 0 ? `Opposite currents, a point between: the fields add. ✓` : `Currents the same way, a point between: the fields subtract. ✓`,
        s < 0 ? `电流反向、点在两导线之间：磁场相加。✓` : `电流同向、点在两导线之间：磁场相减。✓`,
      ),
    };
  },
);

/** chargesMovingBesideACurrent teaches the magnetic force on a charge moving parallel to a current-carrying wire: from one wire, the current from the force, and between two wires. */
export const chargesMovingBesideACurrent: TopicDef = {
  id: "charges-moving-beside-a-current",
  title: t("Charges Moving Beside a Current", "沿电流运动的电荷"),
  summary: t(
    "Combine a long wire's field μ₀I/2πr with the force qvB on a moving charge: the force on an electron moving beside a wire, the current from the force on a proton, and the force on an ion between two wires.",
    "把长直导线的磁场 μ₀I/2πr 与运动电荷受的力 qvB 结合起来：沿导线运动的电子受的力、由质子受的力求电流，以及两根导线之间的离子受的力。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lorentz-force", "field-of-long-straight-wires"],
  encompasses: [],
  intro: t(
    `A current in a wire makes a magnetic field, and a magnetic field pushes on moving charges. Put the two together and a wire can steer a beam of electrons or ions flying past it without touching them.

The recipe has two steps. First find the field where the charge is, $B = \\frac{\\mu_0 I}{2\\pi r}$, adding fields if there are several wires; then the force is $F = qvB$ for a charge moving at right angles to the field.

In this lesson you find the force on an electron moving beside a wire, the current that gives a proton a measured force, and the force on an ion moving between two wires.`,
    `导线中的电流产生磁场，磁场对运动电荷有作用力。把二者结合起来，导线可以不接触地使从旁飞过的电子束或离子束偏转。

方法分两步。先求电荷所在处的磁场 $B = \\frac{\\mu_0 I}{2\\pi r}$，有几根导线就把磁场相加；然后对垂直于磁场运动的电荷，受力为 $F = qvB$。

这节课求沿导线运动的电子受到的力，由质子受到的力求导线中的电流，并求在两根导线之间运动的离子受到的力。`,
  ),
  knowledgePoints: [besideFKP, besideIKP, betweenKP],
};

// Magnification by curved mirrors

/** mirrorIntro is the shared opening of the knowledge points on the size of images in curved mirrors. */
const mirrorIntro = t(
  `A curved mirror of focal length $f$ forms the image of an object at distance $d_o$ at the distance $d_i$ given by the mirror equation, and with the magnification $m$:

$$\\frac{1}{d_o} + \\frac{1}{d_i} = \\frac{1}{f}, \\qquad m = \\frac{h_i}{h_o} = -\\frac{d_i}{d_o}$$

Take $f$ positive for a concave mirror and negative for a convex one; a positive $d_i$ is a real image in front of the mirror, a negative $d_i$ a virtual image behind it. A negative $m$ means the image is inverted, a positive $m$ that it is upright.`,
  `焦距为 $f$ 的曲面镜对距离为 $d_o$ 的物体成像，像距 $d_i$ 由镜面公式给出，放大率为 $m$：

$$\\frac{1}{d_o} + \\frac{1}{d_i} = \\frac{1}{f}, \\qquad m = \\frac{h_i}{h_o} = -\\frac{d_i}{d_o}$$

凹面镜的 $f$ 取正，凸面镜的 $f$ 取负；$d_i$ 为正表示镜前的实像，为负表示镜后的虚像。$m$ 为负表示倒立的像，为正表示正立的像。`,
);

/** heightCases are the focal length of a concave mirror, the object's distance and the object's height, all in cm. */
const heightCases: readonly (readonly [number, number, number])[] = [
  [10, 30, 4],
  [15, 20, 3],
  [20, 60, 5],
  [12, 8, 2],
  [25, 40, 6],
  [8, 12, 1.5],
  [30, 90, 10],
  [16, 10, 2.4],
  [20, 25, 1],
  [10, 6, 3],
  [40, 50, 8],
  [24, 32, 5],
];

const heightKP = quantityKP(
  "image-height-in-a-concave-mirror",
  t("Image height in a concave mirror", "凹面镜成像的高度"),
  both(
    mirrorIntro,
    `First find $d_i$ from the mirror equation, then the magnification $|m| = \\frac{|d_i|}{d_o}$, and the image's height $|h_i| = |m|\\,h_o$.

- object beyond $f$: a real, inverted image;
- object inside $f$: a virtual, upright, enlarged image behind the mirror.

> **Watch out.** The magnification is image distance over object distance, not the other way round.`,
    `先由镜面公式求 $d_i$，再求放大率 $|m| = \\frac{|d_i|}{d_o}$ 和像高 $|h_i| = |m|\\,h_o$。

- 物体在焦点以外：成倒立的实像；
- 物体在焦点以内：在镜后成正立、放大的虚像。

> **注意。** 放大率是像距比物距，不能颠倒。`,
  ),
  heightCases,
  ([f, d, h]) => {
    const di = (f * d) / (d - f);
    const hi = (h * Math.abs(di)) / d;
    return {
      prompt: t(
        `An object $${h}\\ \\mathrm{cm}$ tall stands $${d}\\ \\mathrm{cm}$ in front of a concave mirror of focal length $${f}\\ \\mathrm{cm}$. How tall is its image?`,
        `一个高 $${h}\\ \\mathrm{cm}$ 的物体立在焦距 $${f}\\ \\mathrm{cm}$ 的凹面镜前 $${d}\\ \\mathrm{cm}$ 处。它的像有多高？`,
      ),
      answer: hi,
      unit: "cm",
      mistakes: [
        miss(
          (h * d) / Math.abs(di),
          "The magnification is $\\frac{d_i}{d_o}$, not $\\frac{d_o}{d_i}$.",
          "放大率是 $\\frac{d_i}{d_o}$，而不是 $\\frac{d_o}{d_i}$。",
        ),
        miss((h * f) / d, "Find the image distance first; the focal length is not the image distance.", "先求像距；焦距不是像距。"),
        miss(
          h,
          "A curved mirror changes the size; only a plane mirror gives an image the same size.",
          "曲面镜会改变像的大小；只有平面镜成等大的像。",
        ),
      ],
      reason: same(
        `$$\\frac{1}{d_i} = \\frac{1}{${f}} - \\frac{1}{${d}} \\Rightarrow d_i = ${qv(di, "cm")}, \\quad |h_i| = \\frac{|d_i|}{d_o}h_o = \\frac{${sh(Math.abs(di))}}{${d}} \\times ${h} = ${qv(hi, "cm")}$$`,
      ),
      check: t(
        di > 0
          ? `The object is beyond $f$: the image is real and inverted, $${sh(hi)}\\ \\mathrm{cm}$ tall. ✓`
          : `The object is inside $f$: the image is virtual, upright and larger, $${sh(hi)}\\ \\mathrm{cm}$ tall. ✓`,
        di > 0
          ? `物体在焦点以外：成倒立的实像，高 $${sh(hi)}\\ \\mathrm{cm}$。✓`
          : `物体在焦点以内：成正立、放大的虚像，高 $${sh(hi)}\\ \\mathrm{cm}$。✓`,
      ),
    };
  },
);

/** placeCases are the focal length of a concave mirror in cm, the size of the magnification wanted, and 1 for a real inverted image or −1 for a virtual upright one. */
const placeCases: readonly (readonly [number, number, number])[] = [
  [20, 2, 1],
  [15, 3, 1],
  [10, 4, -1],
  [30, 0.5, 1],
  [25, 2, -1],
  [12, 3, -1],
  [40, 1.5, 1],
  [18, 2, -1],
  [50, 4, 1],
  [24, 5, -1],
  [16, 0.25, 1],
  [36, 3, -1],
];

const placeKP = quantityKP(
  "object-distance-for-a-given-magnification",
  t("Object distance for a given magnification", "由放大率求物距"),
  both(
    mirrorIntro,
    `Write $d_i = -m\\,d_o$ and put it into the mirror equation:

- a **real, inverted** image of size $M$ has $m = -M$, so $d_o = f\\left(1 + \\frac{1}{M}\\right)$;
- a **virtual, upright** image of size $M$ has $m = +M$, so $d_o = f\\left(1 - \\frac{1}{M}\\right)$.

> **Watch out.** An upright image from a concave mirror needs the object inside the focal length; an inverted one, beyond it.`,
    `把 $d_i = -m\\,d_o$ 代入镜面公式：

- 放大率大小为 $M$ 的**倒立实像**，$m = -M$，所以 $d_o = f\\left(1 + \\frac{1}{M}\\right)$；
- 放大率大小为 $M$ 的**正立虚像**，$m = +M$，所以 $d_o = f\\left(1 - \\frac{1}{M}\\right)$。

> **注意。** 凹面镜要成正立的像，物体必须在焦点以内；成倒立的像，物体在焦点以外。`,
  ),
  placeCases,
  ([f, M, real]) => {
    const d = real > 0 ? f * (1 + 1 / M) : f * (1 - 1 / M);
    const other = real > 0 ? f * (1 - 1 / M) : f * (1 + 1 / M);
    const kind =
      real > 0
        ? t(`a real, inverted image $${M}$ times as tall as the object`, `一个倒立的实像，像高是物高的 $${M}$ 倍`)
        : t(`an upright image $${M}$ times as tall as the object`, `一个正立的像，像高是物高的 $${M}$ 倍`);
    return {
      prompt: t(
        `A concave mirror has a focal length of $${f}\\ \\mathrm{cm}$. How far in front of it must an object be placed to form ${kind.en}?`,
        `一个凹面镜的焦距为 $${f}\\ \\mathrm{cm}$。物体应放在镜前多远处，才能得到${kind["zh-CN"]}？`,
      ),
      answer: d,
      unit: "cm",
      mistakes: [
        miss(
          other,
          real > 0
            ? "A real image is inverted: $m = -M$, so $d_o = f(1 + \\frac{1}{M})$."
            : "An upright image is virtual: $m = +M$, so $d_o = f(1 - \\frac{1}{M})$.",
          real > 0
            ? "实像是倒立的：$m = -M$，所以 $d_o = f(1 + \\frac{1}{M})$。"
            : "正立的像是虚像：$m = +M$，所以 $d_o = f(1 - \\frac{1}{M})$。",
        ),
        miss(
          f * (1 + M),
          "Put $d_i = -m\\,d_o$ into the mirror equation and solve for $d_o$.",
          "把 $d_i = -m\\,d_o$ 代入镜面公式，再解出 $d_o$。",
        ),
      ],
      reason: same(
        `$$d_o = f\\left(1 ${real > 0 ? "+" : "-"} \\frac{1}{M}\\right) = ${f} \\times \\left(1 ${real > 0 ? "+" : "-"} \\frac{1}{${M}}\\right) = ${qv(d, "cm")}$$`,
      ),
      check: t(
        `Then $d_i = ${sh((f * d) / (d - f))}\\ \\mathrm{cm}$ and $m = -\\frac{d_i}{d_o} = ${sh(-f / (d - f))}$. ✓`,
        `此时 $d_i = ${sh((f * d) / (d - f))}\\ \\mathrm{cm}$，$m = -\\frac{d_i}{d_o} = ${sh(-f / (d - f))}$。✓`,
      ),
    };
  },
);

/** convexCases are the size of a convex mirror's focal length and the object's distance, both in cm. */
const convexCases: readonly (readonly [number, number])[] = [
  [20, 30],
  [15, 45],
  [40, 60],
  [25, 100],
  [10, 40],
  [30, 50],
  [50, 150],
  [12, 60],
  [60, 90],
  [18, 54],
  [45, 90],
  [8, 24],
];

const convexKP = quantityKP(
  "image-distance-in-a-convex-mirror",
  t("Image distance in a convex mirror", "凸面镜的像距"),
  both(
    mirrorIntro,
    `A convex mirror has $f < 0$. For any real object, the mirror equation then gives a negative $d_i$: the image is always virtual, upright and smaller, behind the mirror and closer to it than the focal point:

$$|d_i| = \\frac{d_o|f|}{d_o + |f|}$$

That is why convex mirrors watch over shops and road junctions: they show a wide view, shrunk.

> **Watch out.** Put $f$ in as a negative number; treated as positive it gives the image of a concave mirror.`,
    `凸面镜 $f < 0$。对任何实物体，镜面公式都给出负的 $d_i$：像总是正立、缩小的虚像，在镜后、比焦点更靠近镜面：

$$|d_i| = \\frac{d_o|f|}{d_o + |f|}$$

所以商店和路口用凸面镜监视：它显示的视野宽，但像缩小了。

> **注意。** $f$ 要代入负值；当作正值算出的是凹面镜的像。`,
  ),
  convexCases,
  ([F, d]) => {
    const di = (d * F) / (d + F);
    return {
      prompt: t(
        `A convex security mirror has a focal length of size $${F}\\ \\mathrm{cm}$. A customer stands $${d}\\ \\mathrm{cm}$ in front of it. How far behind the mirror is the customer's image?`,
        `一面凸面安全镜的焦距大小为 $${F}\\ \\mathrm{cm}$。一位顾客站在镜前 $${d}\\ \\mathrm{cm}$ 处。顾客的像在镜后多远处？`,
      ),
      answer: di,
      unit: "cm",
      mistakes: [
        miss(
          (d * F) / (d - F),
          "A convex mirror's focal length is negative; with $f > 0$ you get a concave mirror's image.",
          "凸面镜的焦距为负；用 $f > 0$ 算出的是凹面镜的像。",
        ),
        miss(
          F,
          "The image is not at the focal point; it lies between the mirror and the focal point.",
          "像不在焦点上；它在镜面和焦点之间。",
        ),
        miss(d, "Only a plane mirror puts the image as far behind as the object is in front.", "只有平面镜成像的像距才等于物距。"),
      ],
      reason: same(
        `$$\\frac{1}{d_i} = \\frac{1}{-${F}} - \\frac{1}{${d}} \\Rightarrow d_i = -\\frac{${d} \\times ${F}}{${d} + ${F}} = ${qv(-di, "cm")}$$`,
      ),
      check: t(
        `$${sh(di)}\\ \\mathrm{cm}$ is less than $${F}\\ \\mathrm{cm}$: the image is behind the mirror, inside the focal point. ✓`,
        `$${sh(di)}\\ \\mathrm{cm}$ 小于 $${F}\\ \\mathrm{cm}$：像在镜后、焦点以内。✓`,
      ),
    };
  },
);

/** magnificationByCurvedMirrors teaches the size and place of images in curved mirrors: the image height in a concave mirror, the object distance for a given magnification, and the image in a convex mirror. */
export const magnificationByCurvedMirrors: TopicDef = {
  id: "magnification-by-curved-mirrors",
  title: t("Magnification by Curved Mirrors", "曲面镜的放大率"),
  summary: t(
    "Use the mirror equation with m = −dᵢ/dₒ: the height of an image in a concave mirror, where to place an object for a given real or virtual magnification, and how far behind a convex mirror its image lies.",
    "把镜面公式和 m = −dᵢ/dₒ 结合起来：凹面镜成像的高度、要得到给定放大率的实像或虚像物体应放在哪里，以及凸面镜的像在镜后多远。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["spherical-mirrors"],
  encompasses: [],
  intro: t(
    `A make-up mirror shows your face larger; a shop's security mirror shows the whole aisle small; a telescope's mirror throws a tiny inverted image of the Moon. All three follow the same mirror equation, and the magnification tells which is which.

The magnification $m = -\\frac{d_i}{d_o}$ gives both the size and the orientation of an image: its size is how much larger or smaller the image is, and its sign whether the image is upright or inverted.

In this lesson you find the height of an image in a concave mirror, where to put an object for a given magnification, and how far behind a convex mirror the image lies.`,
    `化妆镜把脸放大；商店的安全镜把整条过道缩小显示；望远镜的反射镜把月亮成一个很小的倒立的像。三者遵循同一个镜面公式，放大率告诉我们是哪一种情况。

放大率 $m = -\\frac{d_i}{d_o}$ 同时给出像的大小和方向：它的大小表示像放大或缩小了多少，它的符号表示像是正立还是倒立。

这节课求凹面镜成像的高度、得到给定放大率时物体的位置，以及凸面镜的像在镜后多远。`,
  ),
  knowledgePoints: [heightKP, placeKP, convexKP],
};

// A lens between object and screen

/** screenIntro is the shared opening of the knowledge points on a converging lens between a fixed object and a fixed screen. */
const screenIntro = t(
  `Fix an object and a screen a distance $D$ apart and slide a converging lens of focal length $f$ between them. A sharp image appears where $d_o + d_i = D$ and $\\frac{1}{d_o} + \\frac{1}{d_i} = \\frac{1}{f}$. Together these give a quadratic,

$$d_o^2 - Dd_o + Df = 0 \\quad\\Rightarrow\\quad d_o = \\frac{D \\pm \\sqrt{D^2 - 4Df}}{2}$$

So there are **two** positions of the lens, as long as $D > 4f$. They are mirror images of each other: at one $d_o$ and $d_i$ are swapped compared with the other. Nearer the object the image is enlarged; nearer the screen it is reduced.`,
  `把物体和光屏固定，相距 $D$，在它们之间移动焦距为 $f$ 的凸透镜。在 $d_o + d_i = D$ 且 $\\frac{1}{d_o} + \\frac{1}{d_i} = \\frac{1}{f}$ 的位置，屏上出现清晰的像。二者合起来得到一个二次方程，

$$d_o^2 - Dd_o + Df = 0 \\quad\\Rightarrow\\quad d_o = \\frac{D \\pm \\sqrt{D^2 - 4Df}}{2}$$

所以只要 $D > 4f$，透镜就有**两个**位置。它们彼此对称：一个位置的 $d_o$ 和 $d_i$ 恰好是另一个位置的 $d_i$ 和 $d_o$。靠近物体时成放大的像，靠近光屏时成缩小的像。`,
);

/** nearCases are the object-to-screen distance and the lens's focal length, both in cm. */
const nearCases: readonly (readonly [number, number])[] = [
  [100, 16],
  [90, 20],
  [120, 25],
  [80, 18],
  [150, 30],
  [60, 10],
  [200, 40],
  [45, 8],
  [125, 24],
  [160, 35],
  [72, 12],
  [250, 60],
];

const nearKP = quantityKP(
  "lens-position-for-an-enlarged-image",
  t("Lens position for an enlarged image", "成放大像时透镜的位置"),
  both(
    screenIntro,
    `The enlarged image needs the lens close to the object, so take the smaller root:

$$d_o = \\frac{D - \\sqrt{D^2 - 4Df}}{2}$$

> **Watch out.** The larger root puts the lens near the screen and gives the reduced image.`,
    `成放大的像，透镜要靠近物体，所以取较小的根：

$$d_o = \\frac{D - \\sqrt{D^2 - 4Df}}{2}$$

> **注意。** 较大的根使透镜靠近光屏，成缩小的像。`,
  ),
  nearCases,
  ([D, f]) => {
    const s = Math.sqrt(D * D - 4 * D * f);
    const near = (D - s) / 2;
    return {
      prompt: t(
        `A lamp and a screen are $${D}\\ \\mathrm{cm}$ apart. A converging lens of focal length $${f}\\ \\mathrm{cm}$ is placed between them so that an enlarged, sharp image of the lamp falls on the screen. How far is the lens from the lamp?`,
        `灯和光屏相距 $${D}\\ \\mathrm{cm}$。在它们之间放一个焦距为 $${f}\\ \\mathrm{cm}$ 的凸透镜，使屏上得到灯的放大、清晰的像。透镜距灯多远？`,
      ),
      answer: near,
      unit: "cm",
      mistakes: [
        miss((D + s) / 2, "That position, near the screen, gives a reduced image.", "那个位置靠近光屏，成缩小的像。"),
        miss(D / 2, "Halfway gives a sharp image only when $D = 4f$.", "只有当 $D = 4f$ 时，放在正中间才能成清晰的像。"),
        miss(
          2 * f,
          "At $2f$ the image is the same size, and the screen would have to be $4f$ away.",
          "物距为 $2f$ 时成等大的像，光屏要在 $4f$ 远处。",
        ),
      ],
      reason: same(
        `$$d_o = \\frac{D - \\sqrt{D^2 - 4Df}}{2} = \\frac{${D} - \\sqrt{${D}^2 - 4 \\times ${D} \\times ${f}}}{2} = ${qv(near, "cm")}$$`,
      ),
      check: t(
        `$\\frac{1}{${sh(near)}} + \\frac{1}{${sh(D - near)}} = ${sh(1 / near + 1 / (D - near))} = \\frac{1}{${f}}$, and $d_i > d_o$, so the image is enlarged. ✓`,
        `$\\frac{1}{${sh(near)}} + \\frac{1}{${sh(D - near)}} = ${sh(1 / near + 1 / (D - near))} = \\frac{1}{${f}}$，且 $d_i > d_o$，所以像是放大的。✓`,
      ),
    };
  },
);

/** shiftCases are the object-to-screen distance and the distance between the two sharp positions of the lens, both in cm. */
const shiftCases: readonly (readonly [number, number])[] = [
  [100, 60],
  [90, 30],
  [120, 40],
  [80, 20],
  [150, 90],
  [60, 30],
  [200, 120],
  [45, 15],
  [110, 50],
  [160, 80],
  [75, 25],
  [240, 96],
];

const shiftKP = quantityKP(
  "focal-length-from-the-two-lens-positions",
  t("Focal length from the two lens positions", "由透镜的两个位置求焦距"),
  both(
    screenIntro,
    `The two positions are $s = \\sqrt{D^2 - 4Df}$ apart. Measuring $D$ and $s$ therefore gives the focal length:

$$f = \\frac{D^2 - s^2}{4D}$$

This is a good way to measure $f$, because it needs only distances along the bench, not the position of the lens's centre.

> **Watch out.** Square both distances before subtracting, and divide by $4D$.`,
    `两个位置相距 $s = \\sqrt{D^2 - 4Df}$。所以测出 $D$ 和 $s$ 就能求出焦距：

$$f = \\frac{D^2 - s^2}{4D}$$

这是测焦距的好方法，因为只需要测光具座上的距离，不必确定透镜光心的位置。

> **注意。** 两个距离先平方再相减，然后除以 $4D$。`,
  ),
  shiftCases,
  ([D, s]) => {
    const f = (D * D - s * s) / (4 * D);
    return {
      prompt: t(
        `An object and a screen are fixed $${D}\\ \\mathrm{cm}$ apart. A converging lens between them gives a sharp image on the screen in two positions, $${s}\\ \\mathrm{cm}$ apart. What is the focal length of the lens?`,
        `物体和光屏固定，相距 $${D}\\ \\mathrm{cm}$。在它们之间移动凸透镜，有两个位置能在屏上得到清晰的像，这两个位置相距 $${s}\\ \\mathrm{cm}$。透镜的焦距是多少？`,
      ),
      answer: f,
      unit: "cm",
      mistakes: [
        miss((D * D - s * s) / (2 * D), "Divide by $4D$, not $2D$.", "要除以 $4D$，而不是 $2D$。"),
        miss((D - s) / 4, "Square the distances before subtracting.", "距离要先平方再相减。"),
        miss(
          D / 4,
          "$\\frac{D}{4}$ is the focal length only when the two positions coincide, $s = 0$.",
          "只有两个位置重合（$s = 0$）时，焦距才是 $\\frac{D}{4}$。",
        ),
      ],
      reason: same(`$$f = \\frac{D^2 - s^2}{4D} = \\frac{${D}^2 - ${s}^2}{4 \\times ${D}} = ${qv(f, "cm")}$$`),
      check: t(
        `The two positions are $d_o = \\frac{D \\mp s}{2} = ${sh((D - s) / 2)}$ and $${sh((D + s) / 2)}\\ \\mathrm{cm}$, and $\\frac{1}{${sh((D - s) / 2)}} + \\frac{1}{${sh((D + s) / 2)}} = \\frac{1}{${sh(f)}}$. ✓`,
        `两个位置是 $d_o = \\frac{D \\mp s}{2} = ${sh((D - s) / 2)}$ 和 $${sh((D + s) / 2)}\\ \\mathrm{cm}$，$\\frac{1}{${sh((D - s) / 2)}} + \\frac{1}{${sh((D + s) / 2)}} = \\frac{1}{${sh(f)}}$。✓`,
      ),
    };
  },
);

/** bigCases are the object-to-screen distance and the focal length in cm, and the object's height in cm. */
const bigCases: readonly (readonly [number, number, number])[] = [
  [100, 16, 2],
  [90, 20, 3],
  [120, 25, 1.5],
  [80, 15, 4],
  [150, 30, 2.5],
  [60, 10, 1],
  [200, 40, 5],
  [45, 8, 0.8],
  [125, 24, 3.2],
  [160, 35, 6],
  [72, 12, 2],
  [250, 60, 1.2],
];

const bigKP = quantityKP(
  "height-of-the-enlarged-image",
  t("Height of the enlarged image", "放大的像的高度"),
  both(
    screenIntro,
    `At the position near the object, the magnification is $\\frac{d_i}{d_o}$ with the larger distance on top. Because the two positions swap $d_o$ and $d_i$, the two images have magnifications that multiply to $1$, so the object's height is the geometric mean of the two images' heights: $h_o = \\sqrt{h_1h_2}$.

> **Watch out.** The enlarged image has the larger distance on top of the fraction.`,
    `在靠近物体的位置，放大率为 $\\frac{d_i}{d_o}$，分子是较大的距离。因为两个位置的 $d_o$ 和 $d_i$ 互换，两个像的放大率之积为 $1$，所以物高是两个像高的几何平均：$h_o = \\sqrt{h_1h_2}$。

> **注意。** 放大的像，分数的分子是较大的距离。`,
  ),
  bigCases,
  ([D, f, h]) => {
    const s = Math.sqrt(D * D - 4 * D * f);
    const near = (D - s) / 2;
    const far = (D + s) / 2;
    const big = (h * far) / near;
    return {
      prompt: t(
        `An object $${h}\\ \\mathrm{cm}$ tall and a screen are $${D}\\ \\mathrm{cm}$ apart. A converging lens of focal length $${f}\\ \\mathrm{cm}$ is moved between them until a sharp, enlarged image forms on the screen. How tall is that image?`,
        `一个高 $${h}\\ \\mathrm{cm}$ 的物体与光屏相距 $${D}\\ \\mathrm{cm}$。在它们之间移动焦距为 $${f}\\ \\mathrm{cm}$ 的凸透镜，直到屏上出现放大、清晰的像。这个像有多高？`,
      ),
      answer: big,
      unit: "cm",
      mistakes: [
        miss((h * near) / far, "That is the reduced image, from the other position of the lens.", "这是透镜在另一个位置时成的缩小的像。"),
        miss(h, "Only at $D = 4f$ is the image the same size as the object.", "只有 $D = 4f$ 时像才与物等大。"),
        miss(
          (h * (D - f)) / f,
          "Find the two distances from the quadratic; the magnification is $\\frac{d_i}{d_o}$.",
          "先由二次方程求出两个距离；放大率是 $\\frac{d_i}{d_o}$。",
        ),
      ],
      reason: same(
        `$$d_o = \\frac{${D} - \\sqrt{${D}^2 - 4 \\times ${D} \\times ${f}}}{2} = ${qv(near, "cm")}, \\quad d_i = ${qv(far, "cm")}, \\quad h_i = \\frac{d_i}{d_o}h_o = ${qv(big, "cm")}$$`,
      ),
      check: t(
        `The reduced image at the other position is $${sh((h * near) / far)}\\ \\mathrm{cm}$, and $\\sqrt{${sh(big)} \\times ${sh((h * near) / far)}} = ${sh(h)}\\ \\mathrm{cm}$, the object's height. ✓`,
        `另一个位置的缩小的像高 $${sh((h * near) / far)}\\ \\mathrm{cm}$，$\\sqrt{${sh(big)} \\times ${sh((h * near) / far)}} = ${sh(h)}\\ \\mathrm{cm}$，正是物高。✓`,
      ),
    };
  },
);

/** lensBetweenObjectAndScreen teaches a converging lens between a fixed object and screen: the position for an enlarged image, the focal length from the two positions, and the height of the enlarged image. */
export const lensBetweenObjectAndScreen: TopicDef = {
  id: "lens-between-object-and-screen",
  title: t("A Lens Between Object and Screen", "物体与光屏之间的透镜"),
  summary: t(
    "With the object and screen fixed a distance D apart, a converging lens gives a sharp image in two positions: the position for the enlarged image, the focal length from the distance between the positions, and the height of the enlarged image.",
    "物体和光屏固定、相距 D 时，凸透镜在两个位置能成清晰的像：成放大像时透镜的位置、由两个位置的距离求焦距，以及放大的像的高度。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["thin-lens-equation"],
  encompasses: [],
  intro: t(
    `A projector sits at the back of the room and the screen hangs on the far wall: the distance between them is fixed, and only the lens can move. Turn the focus ring and, at one setting, the picture is sharp.

With the object and screen fixed, the thin lens equation and $d_o + d_i = D$ give a quadratic for the lens's position. It has two answers when $D > 4f$, one giving an enlarged image and one a reduced image, and the gap between them measures the focal length.

In this lesson you find the lens position for an enlarged image, the focal length from the two lens positions, and the height of the enlarged image.`,
    `投影仪放在教室后面，屏幕挂在对面墙上：二者的距离是固定的，只有镜头能移动。转动调焦环，在某个位置画面就清晰了。

物体和光屏固定时，透镜成像公式和 $d_o + d_i = D$ 给出关于透镜位置的二次方程。当 $D > 4f$ 时它有两个解，一个成放大的像，一个成缩小的像，两者之间的距离可以用来测焦距。

这节课求成放大像时透镜的位置，由透镜的两个位置求焦距，并求放大的像的高度。`,
  ),
  knowledgePoints: [nearKP, shiftKP, bigKP],
};

// Rotating and angled mirrors

/** turnIntro is the shared opening of the knowledge points on turning mirrors and mirrors set at an angle. */
const turnIntro = t(
  `By the law of reflection, a ray leaves a plane mirror at the same angle to the normal as it arrived. Two consequences follow:

- turn a mirror through an angle $\\alpha$ while the incoming ray stays put, and the normal turns by $\\alpha$, so the angle of incidence and the angle of reflection each change by $\\alpha$: the **reflected ray turns through $2\\alpha$**;
- two mirrors at an angle $\\theta$ to each other turn a ray that meets both through $2\\theta$ in all, whatever the angle at which it arrives.`,
  `由反射定律，光线离开平面镜时与法线的夹角等于入射时的夹角。由此得到两个结论：

- 入射光线不动，把平面镜转过角 $\\alpha$，法线也转过 $\\alpha$，入射角和反射角各变化 $\\alpha$：**反射光线转过 $2\\alpha$**；
- 两面互成 $\\theta$ 角的平面镜，使先后经两镜反射的光线共转过 $2\\theta$，与入射方向无关。`,
);

/** spotFigure draws a mirror turned through α, a fixed incoming ray, and the light spot moving along a wall. */
const spotFigure = (D: number): Figure => {
  const [mx, my] = [60, 110];
  const wall = 300;
  return fig(
    `${svgOpen(340, 220)}${ln(mx - 28, my + 28, mx + 28, my - 28, ' stroke-width="3" stroke-opacity="0.4"')}${ln(mx - 24, my + 32, mx + 24, my - 32, ' stroke-width="3"')}${ln(wall, 20, wall, 200, ' stroke-width="3"')}${ln(mx, my, wall, my, ' stroke-dasharray="5 4"')}${ln(mx, my, wall, 40, ' class="accent"')}<circle cx="${wall}" cy="${my}" r="3" fill="currentColor"/><circle cx="${wall}" cy="40" r="4" class="accent" fill="currentColor"/>${ln(mx, 210, mx, my, ' class="action"')}${ln(mx - 5, 170, mx, 160, ' class="action"')}${ln(mx + 5, 170, mx, 160, ' class="action"')}${tx(mx + 10, 200, "incoming ray", "start")}${tx((mx + wall) / 2, my + 18, `${D} m`)}${ln(wall + 14, 40, wall + 14, my, ' stroke-width="1"')}${tx(wall + 20, 80, "x", "start")}${tx(mx + 34, my - 34, "α", "start")}</svg>`,
    `A plane mirror ${D} m from a wall reflects a fixed upward ray straight across to the wall; turned through an angle α, it sends the spot up the wall by x.`,
    `平面镜距墙 ${D} m，把一束固定的竖直向上的光线水平反射到墙上；平面镜转过角 α 后，光斑沿墙向上移动 x。`,
  );
};

/** spotCases are the mirror's distance from the wall in m and the angle it turns through in degrees. */
const spotCases: readonly (readonly [number, number])[] = [
  [2, 10],
  [3, 9],
  [1.5, 15],
  [4, 8],
  [2.5, 12],
  [5, 8],
  [1, 20],
  [3.5, 6],
  [6, 11],
  [2, 18],
  [1.2, 25],
  [0.8, 22],
];

const spotKP = quantityKP(
  "turning-a-mirror-turns-the-ray-twice",
  t("Turning a mirror turns the ray twice as far", "平面镜转动，反射光线转过两倍的角"),
  both(
    turnIntro,
    `If the reflected ray first hits a wall at right angles, a distance $D$ away, then after the mirror turns through $\\alpha$ the ray makes $2\\alpha$ with its old path, and the spot moves along the wall by

$$x = D\\tan 2\\alpha$$

> **Watch out.** The ray turns through **twice** the mirror's angle.`,
    `如果反射光线原来垂直射到距离为 $D$ 的墙上，那么平面镜转过 $\\alpha$ 后，光线与原来的方向成 $2\\alpha$，光斑沿墙移动

$$x = D\\tan 2\\alpha$$

> **注意。** 光线转过的角是平面镜转角的**两倍**。`,
  ),
  spotCases,
  ([D, a]) => {
    const x = D * Math.tan(2 * a * RAD) * 100;
    return {
      prompt: t(
        `A narrow beam reflects off a plane mirror and hits a wall $${D}\\ \\mathrm{m}$ away at right angles. The mirror is turned through $${a}^{\\circ}$ while the incoming beam stays fixed. How far does the spot move along the wall?`,
        `一束细光经平面镜反射后垂直射到 $${D}\\ \\mathrm{m}$ 远的墙上。入射光不动，把平面镜转过 $${a}^{\\circ}$。光斑沿墙移动多远？`,
      ),
      answer: x,
      unit: "cm",
      mistakes: [
        miss(
          D * Math.tan(a * RAD) * 100,
          "The reflected ray turns through twice the mirror's angle.",
          "反射光线转过的角是平面镜转角的两倍。",
        ),
        miss(
          D * Math.sin(2 * a * RAD) * 100,
          "The wall is $D$ away along the old ray: the spot moves $D\\tan 2\\alpha$.",
          "墙沿原光线方向距离 $D$：光斑移动 $D\\tan 2\\alpha$。",
        ),
        miss(
          D * Math.tan(4 * a * RAD) * 100,
          "Turn the ray through $2\\alpha$, not $4\\alpha$.",
          "光线转过 $2\\alpha$，而不是 $4\\alpha$。",
        ),
      ],
      reason: same(`$$x = D\\tan 2\\alpha = ${D} \\times \\tan ${2 * a}^{\\circ} = ${qv(x / 100, "m")} = ${qv(x, "cm")}$$`),
      check: t(
        `$\\tan^{-1}\\frac{${sh(x / 100)}}{${D}} = ${sh(2 * a)}^{\\circ}$, twice the mirror's $${a}^{\\circ}$. ✓`,
        `$\\tan^{-1}\\frac{${sh(x / 100)}}{${D}} = ${sh(2 * a)}^{\\circ}$，是平面镜转角 $${a}^{\\circ}$ 的两倍。✓`,
      ),
      figure: spotFigure(D),
    };
  },
);

/** pairCases are the angle between the mirrors and the first angle of incidence, both in degrees. */
const pairCases: readonly (readonly [number, number])[] = [
  [60, 20],
  [70, 32],
  [80, 25],
  [50, 15],
  [75, 27],
  [45, 12],
  [85, 43],
  [65, 18],
  [55, 26],
  [40, 9],
  [88, 36],
  [72, 22],
];

const pairKP = quantityKP(
  "angle-of-incidence-at-the-second-mirror",
  t("Angle of incidence at the second mirror", "第二面镜子上的入射角"),
  both(
    turnIntro,
    `Follow a ray from one mirror to the other. It leaves the first mirror at $90^{\\circ} - i_1$ to the mirror's surface. With the angle $\\theta$ between the mirrors, the triangle formed by the two mirrors and the ray gives the angle between the ray and the second surface as $180^{\\circ} - \\theta - (90^{\\circ} - i_1)$, so the angle of incidence there is

$$i_2 = \\theta - i_1$$

> **Watch out.** Angles of incidence are measured from the **normal**, not from the mirror's surface.`,
    `追踪光线从一面镜子到另一面镜子。它离开第一面镜子时与镜面成 $90^{\\circ} - i_1$。两镜夹角为 $\\theta$，由两面镜子和光线组成的三角形，光线与第二个镜面的夹角为 $180^{\\circ} - \\theta - (90^{\\circ} - i_1)$，所以那里的入射角为

$$i_2 = \\theta - i_1$$

> **注意。** 入射角从**法线**量起，而不是从镜面量起。`,
  ),
  pairCases,
  ([th, i1]) => {
    const i2 = th - i1;
    return {
      prompt: t(
        `Two plane mirrors meet at an angle of $${th}^{\\circ}$. A ray strikes the first mirror at an angle of incidence of $${i1}^{\\circ}$ and, after reflecting, strikes the second mirror. What is its angle of incidence at the second mirror?`,
        `两面平面镜的夹角为 $${th}^{\\circ}$。一条光线以 $${i1}^{\\circ}$ 的入射角射到第一面镜子上，反射后射到第二面镜子上。它在第二面镜子上的入射角是多少？`,
      ),
      answer: i2,
      unit: "°",
      mistakes: [
        miss(
          90 - th + i1,
          "That is the angle to the mirror's surface; the angle of incidence is from the normal.",
          "这是与镜面的夹角；入射角要从法线量起。",
        ),
        miss(i1, "The second mirror is tilted by $\\theta$, so the angle changes.", "第二面镜子倾斜了 $\\theta$，所以入射角会变。"),
        miss(
          180 - th - i1,
          "Use the triangle with the angle between the ray and each surface, $90^{\\circ}$ minus the angle of incidence.",
          "三角形中要用光线与镜面的夹角，即 $90^{\\circ}$ 减去入射角。",
        ),
      ],
      reason: same(`$$i_2 = \\theta - i_1 = ${th}^{\\circ} - ${i1}^{\\circ} = ${qv(i2, "°")}$$`),
      check: t(
        `The triangle's angles: $${th}^{\\circ} + ${90 - i1}^{\\circ} + ${90 - i2}^{\\circ} = 180^{\\circ}$. ✓`,
        `三角形的内角：$${th}^{\\circ} + ${90 - i1}^{\\circ} + ${90 - i2}^{\\circ} = 180^{\\circ}$。✓`,
      ),
    };
  },
);

/** sweepCases are the mirror's rate of turning in revolutions per second and the distance to the wall in m. */
const sweepCases: readonly (readonly [number, number])[] = [
  [2, 3],
  [5, 1.5],
  [10, 2],
  [0.5, 4],
  [3, 5],
  [8, 0.6],
  [1.5, 2.5],
  [4, 3.5],
  [12, 1.2],
  [6, 0.9],
  [0.8, 10],
  [20, 0.5],
];

const sweepKP = quantityKP(
  "speed-of-a-spot-from-a-spinning-mirror",
  t("Speed of a spot from a spinning mirror", "旋转平面镜反射光斑的速度"),
  both(
    turnIntro,
    `A mirror spinning at $n$ revolutions a second turns at $\\omega = 2\\pi n$ radians a second, so the reflected ray sweeps round at $2\\omega$. Where the ray meets a wall at right angles, a distance $D$ away, the spot moves along the wall at

$$v = 2\\omega D = 4\\pi nD$$

> **Watch out.** The ray turns twice as fast as the mirror.`,
    `每秒转 $n$ 圈的平面镜，角速度为 $\\omega = 2\\pi n$ 弧度每秒，所以反射光线以 $2\\omega$ 旋转。光线垂直射到距离为 $D$ 的墙上时，光斑沿墙移动的速度为

$$v = 2\\omega D = 4\\pi nD$$

> **注意。** 光线转动的角速度是平面镜的两倍。`,
  ),
  sweepCases,
  ([n, D]) => {
    const v = 4 * Math.PI * n * D;
    return {
      prompt: t(
        `A plane mirror spins at $${n}$ revolutions per second about an axis in its surface, reflecting a fixed laser beam. At the moment the reflected beam meets a wall $${D}\\ \\mathrm{m}$ away at right angles, how fast does the spot move along the wall?`,
        `一面平面镜绕镜面内的轴每秒转 $${n}$ 圈，反射一束固定的激光。在反射光垂直射到 $${D}\\ \\mathrm{m}$ 远的墙上的瞬间，光斑沿墙移动的速度是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(2 * Math.PI * n * D, "The reflected ray turns twice as fast as the mirror.", "反射光线转动得比平面镜快一倍。"),
        miss(4 * n * D, "Turn revolutions into radians: one revolution is $2\\pi$.", "要把圈数换成弧度：一圈是 $2\\pi$。"),
        miss(2 * n * D, "Use radians, and the ray's angular speed $2\\omega$.", "要用弧度，并用光线的角速度 $2\\omega$。"),
      ],
      reason: same(`$$v = 4\\pi nD = 4\\pi \\times ${n} \\times ${D} = ${qv(v, "m/s")}$$`),
      check: t(
        `The ray turns at $2 \\times 2\\pi \\times ${n} = ${sh(4 * Math.PI * n)}\\ \\mathrm{rad/s}$, and $${sh(4 * Math.PI * n)} \\times ${D} = ${sh(v)}\\ \\mathrm{m/s}$. ✓`,
        `光线的角速度为 $2 \\times 2\\pi \\times ${n} = ${sh(4 * Math.PI * n)}\\ \\mathrm{rad/s}$，$${sh(4 * Math.PI * n)} \\times ${D} = ${sh(v)}\\ \\mathrm{m/s}$。✓`,
      ),
    };
  },
);

/** rotatingAndAngledMirrors teaches the reflection of a ray by a turning mirror and by two mirrors at an angle: the spot's movement, the angle at the second mirror, and the speed of a sweeping spot. */
export const rotatingAndAngledMirrors: TopicDef = {
  id: "rotating-and-angled-mirrors",
  title: t("Rotating and Angled Mirrors", "转动的平面镜和成角的平面镜"),
  summary: t(
    "Apply the law of reflection to mirrors that turn or meet at an angle: how far a reflected spot moves when the mirror turns, the angle of incidence at the second of two mirrors, and the speed of a spot from a spinning mirror.",
    "对转动的或互成角度的平面镜运用反射定律：平面镜转动时反射光斑移动多远、两面镜子中第二面上的入射角，以及旋转平面镜反射光斑的速度。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["plane-mirror-images"],
  encompasses: [],
  intro: t(
    `Old laboratory meters read tiny currents by a mirror on the moving coil: a beam of light bounced off it onto a scale far away, and a small twist of the coil swept the spot a long way. Rotating mirrors sweep the beams of laser scanners and once timed the speed of light.

Behind them is one fact: turn a mirror by $\\alpha$ and the reflected ray turns by $2\\alpha$. Two mirrors at an angle add their turns, which is why a corner of two mirrors at right angles sends light straight back.

In this lesson you find how far a reflected spot moves when the mirror turns, the angle of incidence at the second of two angled mirrors, and the speed of a spot swept by a spinning mirror.`,
    `过去实验室的电表用装在线圈上的小镜子读出微小电流：一束光从镜子反射到远处的刻度上，线圈稍微一转，光斑就移动很远。旋转的平面镜扫动激光扫描仪的光束，还曾用来测光速。

背后只有一个事实：平面镜转过 $\\alpha$，反射光线转过 $2\\alpha$。两面成角的平面镜把各自的转动相加，所以两面互相垂直的镜子组成的角能把光沿原方向送回。

这节课求平面镜转动时反射光斑移动的距离、两面成角镜子中第二面上的入射角，以及旋转平面镜扫动的光斑的速度。`,
  ),
  knowledgePoints: [spotKP, pairKP, sweepKP],
};

// Moving an object near a lens

/** moveIntro is the shared opening of the knowledge points on images that move as the object moves. */
const moveIntro = t(
  `For a converging lens of focal length $f$, an object at $d_o > f$ has a real image at

$$d_i = \\frac{fd_o}{d_o - f}, \\qquad |m| = \\frac{d_i}{d_o} = \\frac{f}{d_o - f}$$

As the object comes in towards the focal point, $d_o - f$ shrinks: the image moves **away** from the lens and grows, slowly at first and then very fast. Far from the lens, moving the object hardly moves the image at all.`,
  `对焦距为 $f$ 的凸透镜，物距 $d_o > f$ 的物体成实像，

$$d_i = \\frac{fd_o}{d_o - f}, \\qquad |m| = \\frac{d_i}{d_o} = \\frac{f}{d_o - f}$$

物体向焦点靠近时，$d_o - f$ 变小：像向**远离**透镜的方向移动并变大，开始慢，后来非常快。物体离透镜很远时，移动物体几乎不改变像的位置。`,
);

/** moveCases are the lens's focal length and the object's first and second distances, all in cm. */
const moveCases: readonly (readonly [number, number, number])[] = [
  [10, 30, 20],
  [20, 60, 40],
  [15, 25, 60],
  [12, 20, 36],
  [25, 50, 40],
  [8, 12, 40],
  [30, 40, 60],
  [16, 24, 80],
  [40, 50, 90],
  [5, 8, 15],
  [18, 27, 36],
  [50, 60, 100],
];

const moveKP = quantityKP(
  "how-far-the-image-moves",
  t("How far the image moves", "像移动的距离"),
  both(
    moveIntro,
    `Work out the image distance for each position of the object and subtract. The image does not move by the same amount as the object.

> **Watch out.** Near the focal point a small movement of the object makes a large movement of the image.`,
    `分别求出物体在两个位置时的像距，再相减。像移动的距离与物体移动的距离不同。

> **注意。** 在焦点附近，物体移动一点，像就移动很多。`,
  ),
  moveCases,
  ([f, d1, d2]) => {
    const i1 = (f * d1) / (d1 - f);
    const i2 = (f * d2) / (d2 - f);
    const dd = Math.abs(i1 - i2);
    return {
      prompt: t(
        `An object is moved from $${d1}\\ \\mathrm{cm}$ to $${d2}\\ \\mathrm{cm}$ from a converging lens of focal length $${f}\\ \\mathrm{cm}$. How far does its real image move?`,
        `把物体从距焦距 $${f}\\ \\mathrm{cm}$ 的凸透镜 $${d1}\\ \\mathrm{cm}$ 处移到 $${d2}\\ \\mathrm{cm}$ 处。它的实像移动了多远？`,
      ),
      answer: dd,
      unit: "cm",
      mistakes: [
        miss(
          Math.abs(d1 - d2),
          "The image does not move as far as the object: work out both image distances.",
          "像移动的距离不等于物体移动的距离：要分别求出两个像距。",
        ),
        miss(i2, "That is the new image distance; subtract the old one.", "这是新的像距；还要减去原来的像距。"),
        miss(
          i1 + i2,
          "Subtract the image distances; the image moves from one to the other.",
          "两个像距要相减；像从一个位置移到另一个位置。",
        ),
      ],
      reason: same(
        `$$d_{i1} = \\frac{${f} \\times ${d1}}{${d1} - ${f}} = ${qv(i1, "cm")}, \\quad d_{i2} = \\frac{${f} \\times ${d2}}{${d2} - ${f}} = ${qv(i2, "cm")}, \\quad |\\Delta d_i| = ${qv(dd, "cm")}$$`,
      ),
      check: t(
        `The object moved ${d2 < d1 ? "towards" : "away from"} the lens, so the image moved ${d2 < d1 ? "away from" : "towards"} it: $${sh(i1)} \\to ${sh(i2)}\\ \\mathrm{cm}$. ✓`,
        `物体${d2 < d1 ? "靠近" : "远离"}透镜，所以像${d2 < d1 ? "远离" : "靠近"}透镜：$${sh(i1)} \\to ${sh(i2)}\\ \\mathrm{cm}$。✓`,
      ),
    };
  },
);

/** growCases are the lens's focal length and the object's first and second distances, all in cm. */
const growCases: readonly (readonly [number, number, number])[] = [
  [10, 30, 20],
  [20, 60, 30],
  [15, 25, 60],
  [12, 20, 36],
  [25, 50, 40],
  [8, 12, 40],
  [30, 45, 60],
  [16, 20, 80],
  [40, 50, 90],
  [5, 8, 15],
  [18, 21, 30],
  [50, 70, 100],
];

const growKP = quantityKP(
  "how-much-the-image-grows",
  t("How much the image grows", "像变大的倍数"),
  both(
    moveIntro,
    `Since $|m| = \\frac{f}{d_o - f}$, the ratio of the image's new height to its old one is

$$\\frac{h_2}{h_1} = \\frac{m_2}{m_1} = \\frac{d_1 - f}{d_2 - f}$$

A ratio above $1$ means the image grew; below $1$, it shrank.

> **Watch out.** The ratio of the object distances is not the ratio of the magnifications: subtract $f$ from each.`,
    `因为 $|m| = \\frac{f}{d_o - f}$，像的新高度与原高度之比为

$$\\frac{h_2}{h_1} = \\frac{m_2}{m_1} = \\frac{d_1 - f}{d_2 - f}$$

比值大于 $1$ 表示像变大了；小于 $1$ 表示像变小了。

> **注意。** 物距之比不是放大率之比：每个物距都要先减去 $f$。`,
  ),
  growCases,
  ([f, d1, d2]) => {
    const ratio = (d1 - f) / (d2 - f);
    return {
      prompt: t(
        `An object is moved from $${d1}\\ \\mathrm{cm}$ to $${d2}\\ \\mathrm{cm}$ from a converging lens of focal length $${f}\\ \\mathrm{cm}$. What is the ratio of the height of the new real image to the height of the old one?`,
        `把物体从距焦距 $${f}\\ \\mathrm{cm}$ 的凸透镜 $${d1}\\ \\mathrm{cm}$ 处移到 $${d2}\\ \\mathrm{cm}$ 处。新的实像高度与原来实像高度之比是多少？`,
      ),
      answer: ratio,
      unit: "",
      mistakes: [
        miss(
          d1 / d2,
          "The magnification is $\\frac{f}{d_o - f}$: subtract $f$ from each distance.",
          "放大率是 $\\frac{f}{d_o - f}$：每个距离都要减去 $f$。",
        ),
        miss(
          (d2 - f) / (d1 - f),
          "That is the old height over the new; the question asks new over old.",
          "这是原高度比新高度；题目要的是新高度比原高度。",
        ),
      ],
      reason: same(`$$\\frac{h_2}{h_1} = \\frac{d_1 - f}{d_2 - f} = \\frac{${d1} - ${f}}{${d2} - ${f}} = ${sh(ratio)}$$`),
      check: t(
        `$|m_1| = \\frac{${f}}{${d1 - f}} = ${sh(f / (d1 - f))}$ and $|m_2| = \\frac{${f}}{${d2 - f}} = ${sh(f / (d2 - f))}$; their ratio is $${sh(ratio)}$. ✓`,
        `$|m_1| = \\frac{${f}}{${d1 - f}} = ${sh(f / (d1 - f))}$，$|m_2| = \\frac{${f}}{${d2 - f}} = ${sh(f / (d2 - f))}$；二者之比为 $${sh(ratio)}$。✓`,
      ),
    };
  },
);

/** speedCases are the lens's focal length, the object's first and second distances in cm, and its steady speed in cm/s. */
const speedCases: readonly (readonly [number, number, number, number])[] = [
  [10, 30, 20, 5],
  [20, 60, 40, 10],
  [15, 25, 60, 4],
  [12, 20, 36, 8],
  [25, 50, 40, 4],
  [8, 12, 40, 6],
  [30, 40, 60, 15],
  [16, 24, 80, 2],
  [40, 50, 90, 20],
  [5, 8, 15, 1.5],
  [18, 27, 36, 0.8],
  [50, 60, 100, 2.5],
];

const speedKP = quantityKP(
  "average-speed-of-a-moving-image",
  t("Average speed of a moving image", "移动的像的平均速度"),
  both(
    moveIntro,
    `If the object moves at a steady speed $v$ from $d_1$ to $d_2$, it takes $t = \\frac{|d_1 - d_2|}{v}$. In that time the image moves $|d_{i1} - d_{i2}|$, so its average speed is

$$\\bar{v}_i = \\frac{|d_{i1} - d_{i2}|}{t}$$

> **Watch out.** The image does not keep pace with the object; near the focal point it races ahead.`,
    `如果物体以恒定速度 $v$ 从 $d_1$ 移到 $d_2$，所用时间为 $t = \\frac{|d_1 - d_2|}{v}$。这段时间内像移动 $|d_{i1} - d_{i2}|$，所以它的平均速度为

$$\\bar{v}_i = \\frac{|d_{i1} - d_{i2}|}{t}$$

> **注意。** 像的速度并不等于物体的速度；在焦点附近，像跑得快得多。`,
  ),
  speedCases,
  ([f, d1, d2, v]) => {
    const i1 = (f * d1) / (d1 - f);
    const i2 = (f * d2) / (d2 - f);
    const time = Math.abs(d1 - d2) / v;
    const vi = Math.abs(i1 - i2) / time;
    return {
      prompt: t(
        `An object moves at a steady $${v}\\ \\mathrm{cm/s}$ from $${d1}\\ \\mathrm{cm}$ to $${d2}\\ \\mathrm{cm}$ from a converging lens of focal length $${f}\\ \\mathrm{cm}$. What is the average speed of its real image over this time?`,
        `物体以 $${v}\\ \\mathrm{cm/s}$ 的恒定速度从距焦距 $${f}\\ \\mathrm{cm}$ 的凸透镜 $${d1}\\ \\mathrm{cm}$ 处移到 $${d2}\\ \\mathrm{cm}$ 处。这段时间内它的实像的平均速度是多少？`,
      ),
      answer: vi,
      unit: "cm/s",
      mistakes: [
        miss(v, "The image does not move at the object's speed: find how far it moves.", "像的速度不等于物体的速度：要求出像移动的距离。"),
        miss(
          (f / (d1 - f)) ** 2 * v,
          "That is the image's speed at the start only; it changes as the object moves.",
          "这只是开始时像的速度；物体移动时它会变化。",
        ),
        miss(
          Math.abs(i1 - i2) * v,
          "Divide the image's movement by the time, $\\frac{|d_1 - d_2|}{v}$.",
          "像移动的距离要除以时间 $\\frac{|d_1 - d_2|}{v}$。",
        ),
      ],
      reason: same(
        `$$t = \\frac{${Math.abs(d1 - d2)}}{${v}} = ${qv(time, "s")}, \\quad |\\Delta d_i| = |${sh(i1)} - ${sh(i2)}| = ${qv(Math.abs(i1 - i2), "cm")}, \\quad \\bar{v}_i = ${qv(vi, "cm/s")}$$`,
      ),
      check: t(
        `$${sh(vi)} \\times ${sh(time)} = ${sh(Math.abs(i1 - i2))}\\ \\mathrm{cm}$, the image's movement. ✓`,
        `$${sh(vi)} \\times ${sh(time)} = ${sh(Math.abs(i1 - i2))}\\ \\mathrm{cm}$，正是像移动的距离。✓`,
      ),
    };
  },
);

/** movingAnObjectNearALens teaches how the real image of a converging lens moves and grows as the object moves: the image's shift, its change of size, and its average speed. */
export const movingAnObjectNearALens: TopicDef = {
  id: "moving-an-object-near-a-lens",
  title: t("Moving an Object Near a Lens", "物体在透镜前移动"),
  summary: t(
    "Follow the real image of a converging lens as the object moves: how far the image moves, how much it grows or shrinks, and its average speed when the object moves steadily.",
    "物体移动时追踪凸透镜所成的实像：像移动的距离、像变大或变小的倍数，以及物体匀速移动时像的平均速度。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["thin-lens-equation"],
  encompasses: [],
  intro: t(
    `A camera focuses on a runner coming towards it: as she approaches, the lens must move further from the sensor to keep the picture sharp. A slide projector moved closer to its screen must be refocused the other way.

The thin lens equation says why. The image distance $d_i = \\frac{fd_o}{d_o - f}$ changes slowly while the object is far away and very fast as it nears the focal point, and the magnification $\\frac{f}{d_o - f}$ changes with it.

In this lesson you find how far the image moves when the object moves, how much the image grows or shrinks, and the average speed of the image when the object moves steadily.`,
    `相机对准迎面跑来的运动员对焦：她越来越近，镜头必须离传感器越来越远，画面才能保持清晰。幻灯机移近屏幕后，也要朝另一个方向重新调焦。

透镜成像公式说明了原因。物体很远时，像距 $d_i = \\frac{fd_o}{d_o - f}$ 变化很慢；物体接近焦点时变化非常快，放大率 $\\frac{f}{d_o - f}$ 也随之变化。

这节课求物体移动时像移动的距离、像变大或变小的倍数，以及物体匀速移动时像的平均速度。`,
  ),
  knowledgePoints: [moveKP, growKP, speedKP],
};

// Light escaping from under water

/** waterIntro is the shared opening of the knowledge points on light from a source under water. */
const waterIntro = t(
  `Light from a small lamp under water can leave through the surface only where it meets the surface at less than the **critical angle** $\\theta_c$, where

$$\\sin\\theta_c = \\frac{1}{n}$$

Rays striking the surface more steeply than that are totally reflected back. So the light escapes through a bright **circle** directly above the lamp, the base of a cone of half-angle $\\theta_c$. If the lamp is at depth $h$, the circle's radius is

$$r = h\\tan\\theta_c = \\frac{h}{\\sqrt{n^2 - 1}}$$`,
  `水下小灯发出的光，只有在射到水面时入射角小于**临界角** $\\theta_c$ 的地方才能射出水面，

$$\\sin\\theta_c = \\frac{1}{n}$$

入射角更大的光线发生全反射，回到水中。所以光从灯正上方的一个明亮的**圆**中射出，这个圆是半顶角为 $\\theta_c$ 的圆锥的底面。若灯在深 $h$ 处，圆的半径为

$$r = h\\tan\\theta_c = \\frac{h}{\\sqrt{n^2 - 1}}$$`,
);

/** waterFigure draws a lamp under water and the cone of light that escapes through a circle on the surface. */
const waterFigure = (h: number, n: number): Figure => {
  const [cx, sy] = [170, 50];
  const depth = 120;
  const half = Math.min(depth / Math.sqrt(n * n - 1), 150);
  return fig(
    `${svgOpen(340, 200)}${ln(10, sy, 330, sy, ' stroke-width="2"')}${tx(325, sy - 8, "air", "end")}${tx(325, sy + 100, "water", "end")}${ln(cx, sy + depth, cx - half, sy, ' class="accent"')}${ln(cx, sy + depth, cx + half, sy, ' class="accent"')}${ln(cx - half, sy, cx + half, sy, ' class="result" stroke-width="5"')}${ln(cx, sy + depth, cx, sy, ' stroke-dasharray="4 4" stroke-opacity="0.6"')}<circle cx="${cx}" cy="${sy + depth}" r="5" fill="currentColor"/>${tx(cx + 8, sy + depth / 2 + 6, `${h} m`, "start")}${tx(cx + half / 2, sy - 8, "r")}${tx(cx - 4, sy + depth - 30, "θc", "end")}</svg>`,
    `A lamp ${h} m below the surface of a liquid of index ${n}; the light escapes through a circle of radius r on the surface, the edge rays meeting the surface at the critical angle θc.`,
    `灯在折射率为 ${n} 的液面下 ${h} m 处；光从液面上半径为 r 的圆中射出，边缘的光线以临界角 θc 射到液面上。`,
  );
};

/** litCases are the lamp's depth in m and the liquid's refractive index. */
const litCases: readonly (readonly [number, number])[] = [
  [2, 1.33],
  [3, 1.5],
  [1.5, 1.36],
  [4, 1.33],
  [0.8, 1.47],
  [5, 1.4],
  [1.2, 1.5],
  [2.5, 1.36],
  [6, 1.47],
  [0.5, 1.33],
  [3.5, 1.4],
  [1, 1.6],
];

const litKP = quantityKP(
  "radius-of-the-lit-circle-on-the-surface",
  t("Radius of the lit circle on the surface", "水面上亮圆的半径"),
  both(
    waterIntro,
    `Find $\\theta_c$ from $\\sin\\theta_c = \\frac{1}{n}$, then $r = h\\tan\\theta_c$.

> **Watch out.** The radius uses the **tangent** of the critical angle: the depth and the radius are the two sides of a right triangle that meet at the right angle.`,
    `由 $\\sin\\theta_c = \\frac{1}{n}$ 求出 $\\theta_c$，再求 $r = h\\tan\\theta_c$。

> **注意。** 半径用临界角的**正切**：深度和半径是直角三角形的两条直角边。`,
  ),
  litCases,
  ([h, n]) => {
    const thc = Math.asin(1 / n) / RAD;
    const r = h / Math.sqrt(n * n - 1);
    return {
      prompt: t(
        `A small lamp lies $${h}\\ \\mathrm{m}$ deep in a liquid of refractive index $${n}$. Light escapes through a bright circle on the surface directly above it. What is the circle's radius?`,
        `一盏小灯在折射率为 $${n}$ 的液体中，深 $${h}\\ \\mathrm{m}$。光从它正上方液面上的一个亮圆中射出。这个圆的半径是多少？`,
      ),
      answer: r,
      unit: "m",
      mistakes: [
        miss(h / n, "That is $h\\sin\\theta_c$; the radius is $h\\tan\\theta_c$.", "这是 $h\\sin\\theta_c$；半径是 $h\\tan\\theta_c$。"),
        miss(
          h * Math.sqrt(n * n - 1),
          "That is $\\frac{h}{\\tan\\theta_c}$: the radius is the side opposite $\\theta_c$.",
          "这是 $\\frac{h}{\\tan\\theta_c}$：半径是 $\\theta_c$ 的对边。",
        ),
        miss(
          h * Math.tan(Math.acos(1 / n)),
          "The critical angle has $\\sin\\theta_c = \\frac{1}{n}$, not $\\cos\\theta_c$.",
          "临界角满足 $\\sin\\theta_c = \\frac{1}{n}$，而不是 $\\cos\\theta_c$。",
        ),
      ],
      reason: same(
        `$$\\theta_c = \\sin^{-1}\\frac{1}{${n}} = ${sh(thc)}^{\\circ}, \\quad r = h\\tan\\theta_c = ${h} \\times \\tan ${sh(thc)}^{\\circ} = ${qv(r, "m")}$$`,
      ),
      check: t(
        `$\\frac{h}{\\sqrt{n^2 - 1}} = \\frac{${h}}{\\sqrt{${n}^2 - 1}} = ${sh(r)}\\ \\mathrm{m}$. ✓`,
        `$\\frac{h}{\\sqrt{n^2 - 1}} = \\frac{${h}}{\\sqrt{${n}^2 - 1}} = ${sh(r)}\\ \\mathrm{m}$。✓`,
      ),
      figure: waterFigure(h, n),
    };
  },
);

/** hideCases are the radius of the floating disc in m and the liquid's refractive index. */
const hideCases: readonly (readonly [number, number])[] = [
  [0.5, 1.33],
  [1, 1.5],
  [0.3, 1.36],
  [0.8, 1.33],
  [1.2, 1.47],
  [0.6, 1.4],
  [0.25, 1.5],
  [1.5, 1.36],
  [0.4, 1.47],
  [2, 1.33],
  [0.9, 1.4],
  [0.7, 1.6],
];

const hideKP = quantityKP(
  "deepest-lamp-hidden-by-a-floating-disc",
  t("Deepest lamp hidden by a floating disc", "浮在水面的圆板能遮住的最深的灯"),
  both(
    waterIntro,
    `An opaque disc of radius $R$ floating with its centre over the lamp hides the lamp completely if the lit circle is no larger than the disc, $r \\le R$. Since $r$ grows with depth, the lamp is hidden down to the depth where $r = R$:

$$h = R\\sqrt{n^2 - 1}$$

Any deeper and light escapes round the rim of the disc.

> **Watch out.** Deeper lamps make **larger** circles: the disc hides only lamps that are shallow enough.`,
    `半径为 $R$ 的不透明圆板浮在水面上、圆心在灯的正上方。若亮圆不大于圆板，$r \\le R$，灯就被完全遮住。$r$ 随深度增大，所以灯在 $r = R$ 的深度以内都被遮住：

$$h = R\\sqrt{n^2 - 1}$$

再深一些，光就会从圆板边缘射出。

> **注意。** 灯越深，亮圆**越大**：圆板只能遮住足够浅的灯。`,
  ),
  hideCases,
  ([R, n]) => {
    const h = R * Math.sqrt(n * n - 1);
    return {
      prompt: t(
        `An opaque disc of radius $${R}\\ \\mathrm{m}$ floats on a liquid of refractive index $${n}$. A small lamp is directly below its centre. What is the greatest depth of the lamp for which no light escapes from the surface?`,
        `一块半径为 $${R}\\ \\mathrm{m}$ 的不透明圆板浮在折射率为 $${n}$ 的液面上，一盏小灯在它圆心的正下方。灯在多深以内，液面上没有光射出？`,
      ),
      answer: h,
      unit: "m",
      mistakes: [
        miss(
          R / Math.sqrt(n * n - 1),
          "That is $R\\tan\\theta_c$; the depth is $\\frac{R}{\\tan\\theta_c}$.",
          "这是 $R\\tan\\theta_c$；深度是 $\\frac{R}{\\tan\\theta_c}$。",
        ),
        miss(
          R * n,
          "Use the right triangle: $\\tan\\theta_c = \\frac{R}{h}$ with $\\sin\\theta_c = \\frac{1}{n}$.",
          "用直角三角形：$\\tan\\theta_c = \\frac{R}{h}$，其中 $\\sin\\theta_c = \\frac{1}{n}$。",
        ),
        miss(R, "The cone's half-angle is $\\theta_c$, not $45^{\\circ}$.", "圆锥的半顶角是 $\\theta_c$，而不是 $45^{\\circ}$。"),
      ],
      reason: same(`$$h = R\\sqrt{n^2 - 1} = ${R} \\times \\sqrt{${n}^2 - 1} = ${qv(h, "m")}$$`),
      check: t(
        `At that depth the lit circle has radius $\\frac{${sh(h)}}{\\sqrt{${n}^2 - 1}} = ${sh(R)}\\ \\mathrm{m}$, exactly the disc. ✓`,
        `在这个深度，亮圆半径为 $\\frac{${sh(h)}}{\\sqrt{${n}^2 - 1}} = ${sh(R)}\\ \\mathrm{m}$，正好等于圆板。✓`,
      ),
    };
  },
);

/** indexCases are the radius of the lit circle and the lamp's depth, both in m. */
const indexCases: readonly (readonly [number, number])[] = [
  [1.2, 1],
  [2, 1.8],
  [3, 2.8],
  [0.9, 0.8],
  [1.5, 1.6],
  [4, 3.2],
  [2.4, 2.1],
  [1, 0.7],
  [5, 5.2],
  [0.6, 0.45],
  [3.6, 2.9],
  [2.2, 2.4],
];

const indexKP = quantityKP(
  "refractive-index-from-the-lit-circle",
  t("Refractive index from the lit circle", "由亮圆求折射率"),
  both(
    waterIntro,
    `Measuring the circle gives the index. The edge ray runs from the lamp to the rim of the circle, a distance $\\sqrt{r^2 + h^2}$, and makes $\\theta_c$ with the vertical, so

$$\\sin\\theta_c = \\frac{r}{\\sqrt{r^2 + h^2}} \\quad\\Rightarrow\\quad n = \\frac{1}{\\sin\\theta_c} = \\frac{\\sqrt{r^2 + h^2}}{r}$$

> **Watch out.** $\\sin\\theta_c$ is the radius over the slant length of the edge ray, not over the depth.`,
    `测出亮圆就能求折射率。边缘光线从灯射到圆的边缘，长度为 $\\sqrt{r^2 + h^2}$，与竖直方向成 $\\theta_c$，所以

$$\\sin\\theta_c = \\frac{r}{\\sqrt{r^2 + h^2}} \\quad\\Rightarrow\\quad n = \\frac{1}{\\sin\\theta_c} = \\frac{\\sqrt{r^2 + h^2}}{r}$$

> **注意。** $\\sin\\theta_c$ 是半径与边缘光线斜长之比，而不是与深度之比。`,
  ),
  indexCases,
  ([r, h]) => {
    const n = Math.hypot(r, h) / r;
    return {
      prompt: t(
        `A small lamp is $${h}\\ \\mathrm{m}$ deep in a tank of liquid. Light escapes through a bright circle of radius $${r}\\ \\mathrm{m}$ on the surface above it. What is the refractive index of the liquid?`,
        `一盏小灯在液体中深 $${h}\\ \\mathrm{m}$ 处。光从它上方液面上一个半径为 $${r}\\ \\mathrm{m}$ 的亮圆中射出。液体的折射率是多少？`,
      ),
      answer: n,
      unit: "",
      mistakes: [
        miss(
          Math.hypot(r, h) / h,
          "That is $\\frac{1}{\\cos\\theta_c}$; the index is $\\frac{1}{\\sin\\theta_c}$, with the radius on the bottom.",
          "这是 $\\frac{1}{\\cos\\theta_c}$；折射率是 $\\frac{1}{\\sin\\theta_c}$，分母是半径。",
        ),
        miss(
          h / r,
          "That is $\\frac{1}{\\tan\\theta_c}$; the index is $\\frac{1}{\\sin\\theta_c}$.",
          "这是 $\\frac{1}{\\tan\\theta_c}$；折射率是 $\\frac{1}{\\sin\\theta_c}$。",
        ),
      ],
      reason: same(`$$n = \\frac{\\sqrt{r^2 + h^2}}{r} = \\frac{\\sqrt{${r}^2 + ${h}^2}}{${r}} = ${sh(n)}$$`),
      check: t(
        `$\\frac{h}{\\sqrt{n^2 - 1}} = \\frac{${h}}{\\sqrt{${sh(n)}^2 - 1}} = ${sh(h / Math.sqrt(n * n - 1))}\\ \\mathrm{m}$, the radius of the circle. ✓`,
        `$\\frac{h}{\\sqrt{n^2 - 1}} = \\frac{${h}}{\\sqrt{${sh(n)}^2 - 1}} = ${sh(h / Math.sqrt(n * n - 1))}\\ \\mathrm{m}$，正是亮圆的半径。✓`,
      ),
    };
  },
);

/** lightEscapingFromUnderWater teaches the cone of light that leaves a liquid through its surface: the radius of the lit circle, the deepest lamp a floating disc hides, and the index from the circle. */
export const lightEscapingFromUnderWater: TopicDef = {
  id: "light-escaping-from-under-water",
  title: t("Light Escaping from Under Water", "从水下射出的光"),
  summary: t(
    "Use the critical angle for a lamp under a liquid's surface: the radius of the bright circle through which its light escapes, the greatest depth at which a floating disc hides the lamp, and the refractive index from the circle's size.",
    "对液面下的灯运用临界角：光射出液面的亮圆的半径、浮在液面上的圆板能遮住灯的最大深度，以及由亮圆的大小求折射率。",
  ),
  strand: "waves-and-optics",
  prerequisites: ["total-internal-reflection"],
  encompasses: [],
  intro: t(
    `At night, a lamp at the bottom of a swimming pool lights only a round patch of the surface above it; beyond that patch the surface is dark. Look up from under water and the whole sky shrinks into the same kind of circle overhead.

The edge of the patch is set by total internal reflection. Light reaching the surface at more than the critical angle cannot leave, so the light that escapes fills a cone of half-angle $\\theta_c$ standing on the lamp.

In this lesson you find the radius of the lit circle on the surface, the deepest lamp that a floating disc hides, and the refractive index of a liquid from the circle's size.`,
    `夜里，泳池底部的灯只照亮它上方水面的一个圆形区域；区域以外的水面是暗的。从水下往上看，整个天空也缩成头顶上这样一个圆。

这个区域的边缘由全反射决定。射到水面时入射角大于临界角的光不能射出，所以射出的光充满一个以灯为顶点、半顶角为 $\\theta_c$ 的圆锥。

这节课求水面上亮圆的半径、浮在水面上的圆板能遮住的最深的灯，以及由亮圆的大小求液体的折射率。`,
  ),
  knowledgePoints: [litKP, hideKP, indexKP],
};

// Photons and electrons of the same wavelength

/** sameIntro is the shared opening of the knowledge points comparing photons and electrons. */
const sameIntro = t(
  `Light and electrons both behave as waves and as particles, and for both the momentum and the wavelength are tied by de Broglie's relation:

$$p = \\frac{h}{\\lambda}$$

But energy and momentum are related differently. A photon has no mass and $E = pc$. A slow electron has $K = \\frac{p^2}{2m}$. So a photon and an electron with the **same** wavelength have the same momentum but very different energies, and an electron of the same energy as a photon has a much shorter wavelength.

Take $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$, $m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$ and $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$.`,
  `光和电子都既表现为波、又表现为粒子，二者的动量和波长都由德布罗意关系联系：

$$p = \\frac{h}{\\lambda}$$

但能量与动量的关系不同。光子没有质量，$E = pc$。低速电子的 $K = \\frac{p^2}{2m}$。所以波长**相同**的光子和电子动量相同，能量却相差很大；与光子能量相同的电子波长要短得多。

取 $h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$c = 3.0 \\times 10^{8}\\ \\mathrm{m/s}$，$m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$，$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$。`,
);

/** ratioCases are the common wavelength in nm. */
const ratioCases: readonly number[] = [0.05, 0.1, 0.2, 0.5, 1, 2, 0.08, 0.3, 5, 0.15, 0.4, 10];

const ratioKP = quantityKP(
  "energy-of-a-photon-and-an-electron-of-the-same-wavelength",
  t("Energies of a photon and an electron of the same wavelength", "波长相同的光子和电子的能量"),
  both(
    sameIntro,
    `With the same wavelength, both have $p = \\frac{h}{\\lambda}$. Then

$$\\frac{E_{\\text{photon}}}{K_{\\text{electron}}} = \\frac{pc}{p^2/2m} = \\frac{2mc}{p} = \\frac{2mc\\lambda}{h}$$

The photon always carries more energy, and the ratio grows with the wavelength.

> **Watch out.** The electron's kinetic energy is $\\frac{p^2}{2m}$; the factor $2$ goes on top of the ratio.`,
    `波长相同时，二者都有 $p = \\frac{h}{\\lambda}$。于是

$$\\frac{E_{\\text{光子}}}{K_{\\text{电子}}} = \\frac{pc}{p^2/2m} = \\frac{2mc}{p} = \\frac{2mc\\lambda}{h}$$

光子的能量总是更大，而且波长越长，这个比值越大。

> **注意。** 电子的动能是 $\\frac{p^2}{2m}$；因数 $2$ 在比值的分子上。`,
  ),
  ratioCases,
  (lam) => {
    const ratio = (2 * M_E * C_LIGHT * lam * 1e-9) / H;
    return {
      prompt: t(
        `A photon and an electron both have a wavelength of $${lam}\\ \\mathrm{nm}$. How many times the electron's kinetic energy is the photon's energy?`,
        `一个光子和一个电子的波长都是 $${lam}\\ \\mathrm{nm}$。光子的能量是电子动能的多少倍？`,
      ),
      answer: ratio,
      unit: "",
      mistakes: [
        miss(
          ratio / 2,
          "The electron's kinetic energy is $\\frac{p^2}{2m}$: the $2$ ends up on top.",
          "电子的动能是 $\\frac{p^2}{2m}$：$2$ 应在分子上。",
        ),
        miss(
          1 / ratio,
          "That is the electron's energy over the photon's; the photon has more.",
          "这是电子能量与光子能量之比；光子的能量更大。",
        ),
        miss(
          1,
          "The momenta are equal, but energy depends on momentum differently for light and for matter.",
          "二者动量相等，但光和实物粒子的能量与动量的关系不同。",
        ),
      ],
      reason: same(
        `$$\\frac{E}{K} = \\frac{2mc\\lambda}{h} = \\frac{2 \\times 9.11 \\times 10^{-31} \\times 3.0 \\times 10^{8} \\times ${lam} \\times 10^{-9}}{6.63 \\times 10^{-34}} = ${sh(ratio)}$$`,
      ),
      check: t(
        `$E = \\frac{hc}{\\lambda} = ${sh((H * C_LIGHT) / (lam * 1e-9))}\\ \\mathrm{J}$ and $K = \\frac{h^2}{2m\\lambda^2} = ${sh((H * H) / (2 * M_E * (lam * 1e-9) ** 2))}\\ \\mathrm{J}$; their ratio is $${sh(ratio)}$. ✓`,
        `$E = \\frac{hc}{\\lambda} = ${sh((H * C_LIGHT) / (lam * 1e-9))}\\ \\mathrm{J}$，$K = \\frac{h^2}{2m\\lambda^2} = ${sh((H * H) / (2 * M_E * (lam * 1e-9) ** 2))}\\ \\mathrm{J}$；二者之比为 $${sh(ratio)}$。✓`,
      ),
    };
  },
);

/** matchCases are the photon's wavelength in nm. */
const matchCases: readonly number[] = [0.5, 1, 2, 5, 10, 100, 400, 0.2, 50, 600, 20, 3];

const matchKP = quantityKP(
  "speed-of-an-electron-with-a-photons-momentum",
  t("Speed of an electron with a photon's momentum", "与光子动量相同的电子的速度"),
  both(
    sameIntro,
    `An electron with the same momentum as a photon of wavelength $\\lambda$ has $mv = \\frac{h}{\\lambda}$, so

$$v = \\frac{h}{m\\lambda}$$

> **Watch out.** Matching the momentum is not matching the speed: the photon moves at $c$, the electron far slower.`,
    `与波长为 $\\lambda$ 的光子动量相同的电子满足 $mv = \\frac{h}{\\lambda}$，所以

$$v = \\frac{h}{m\\lambda}$$

> **注意。** 动量相同不等于速度相同：光子以 $c$ 运动，电子慢得多。`,
  ),
  matchCases,
  (lam) => {
    const v = H / (M_E * lam * 1e-9);
    return {
      prompt: t(
        `A photon has a wavelength of $${lam}\\ \\mathrm{nm}$. How fast must an electron move to have the same momentum?`,
        `一个光子的波长为 $${lam}\\ \\mathrm{nm}$。电子要以多大的速度运动，才与它的动量相同？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss(
          C_LIGHT,
          "Equal momentum does not mean equal speed: $v = \\frac{h}{m\\lambda}$.",
          "动量相同不等于速度相同：$v = \\frac{h}{m\\lambda}$。",
        ),
        miss(
          Math.sqrt((2 * H * C_LIGHT) / (M_E * lam * 1e-9)),
          "That matches the energies; the question matches the momenta.",
          "那是使能量相同；题目要求动量相同。",
        ),
        miss(H / (M_E * lam), "Put the wavelength in metres.", "波长要用米。"),
      ],
      reason: same(
        `$$v = \\frac{h}{m\\lambda} = \\frac{6.63 \\times 10^{-34}}{9.11 \\times 10^{-31} \\times ${lam} \\times 10^{-9}} = ${qv(v, "m/s")}$$`,
      ),
      check: t(
        `$mv = ${sh(M_E * v)}\\ \\mathrm{kg \\cdot m/s}$ and $\\frac{h}{\\lambda} = ${sh(H / (lam * 1e-9))}\\ \\mathrm{kg \\cdot m/s}$, and $v$ is well below $c$. ✓`,
        `$mv = ${sh(M_E * v)}\\ \\mathrm{kg \\cdot m/s}$，$\\frac{h}{\\lambda} = ${sh(H / (lam * 1e-9))}\\ \\mathrm{kg \\cdot m/s}$，且 $v$ 远小于 $c$。✓`,
      ),
    };
  },
);

/** voltCases are the photon's energy in keV. */
const voltCases: readonly number[] = [10, 5, 20, 50, 2, 100, 1, 30, 8, 15, 3, 40];

const voltKP = quantityKP(
  "voltage-that-gives-an-electron-a-photons-wavelength",
  t("Voltage that gives an electron a photon's wavelength", "使电子与光子波长相同的加速电压"),
  both(
    sameIntro,
    `To match a photon of energy $E$, the electron needs the photon's momentum $p = \\frac{E}{c}$, so its kinetic energy must be $K = \\frac{p^2}{2m}$. An electron accelerated from rest through a voltage $V$ gains $K = eV$, so

$$V = \\frac{p^2}{2me} = \\frac{(E/c)^2}{2me}$$

> **Watch out.** The electron needs far less energy than the photon: equal wavelengths mean equal momenta, not equal energies.`,
    `要与能量为 $E$ 的光子波长相同，电子需要光子的动量 $p = \\frac{E}{c}$，所以它的动能必须是 $K = \\frac{p^2}{2m}$。电子从静止经电压 $V$ 加速获得 $K = eV$，所以

$$V = \\frac{p^2}{2me} = \\frac{(E/c)^2}{2me}$$

> **注意。** 电子需要的能量比光子少得多：波长相同意味着动量相同，而不是能量相同。`,
  ),
  voltCases,
  (keV) => {
    const p = (keV * 1e3 * E_CHARGE) / C_LIGHT;
    const V = (p * p) / (2 * M_E * E_CHARGE);
    return {
      prompt: t(
        `An X-ray photon has an energy of $${keV}\\ \\mathrm{keV}$. Through what voltage must an electron be accelerated from rest to have the same wavelength?`,
        `一个 X 射线光子的能量为 $${keV}\\ \\mathrm{keV}$。电子要从静止经过多大的电压加速，才与它的波长相同？`,
      ),
      answer: V,
      unit: "V",
      mistakes: [
        miss(keV * 1000, "Equal wavelengths mean equal momenta, not equal energies.", "波长相同意味着动量相同，而不是能量相同。"),
        miss(2 * V, "The electron's kinetic energy is $\\frac{p^2}{2m}$: keep the $2$.", "电子的动能是 $\\frac{p^2}{2m}$：不能漏掉 $2$。"),
        miss(
          V / 2,
          "$K = \\frac{p^2}{2m}$ already has the $2$; do not halve again.",
          "$K = \\frac{p^2}{2m}$ 中已经有 $2$；不要再除以 $2$。",
        ),
      ],
      reason: same(
        `$$p = \\frac{E}{c} = \\frac{${keV} \\times 10^{3} \\times 1.6 \\times 10^{-19}}{3.0 \\times 10^{8}} = ${qv(p, "kg·m/s")}, \\quad V = \\frac{p^2}{2me} = ${qv(V, "V")}$$`,
      ),
      check: t(
        `The electron's wavelength $\\frac{h}{p} = ${sh(H / p)}\\ \\mathrm{m}$ equals the photon's $\\frac{hc}{E} = ${sh((H * C_LIGHT) / (keV * 1e3 * E_CHARGE))}\\ \\mathrm{m}$. ✓`,
        `电子的波长 $\\frac{h}{p} = ${sh(H / p)}\\ \\mathrm{m}$ 等于光子的波长 $\\frac{hc}{E} = ${sh((H * C_LIGHT) / (keV * 1e3 * E_CHARGE))}\\ \\mathrm{m}$。✓`,
      ),
    };
  },
);

/** photonsAndElectronsOfTheSameWavelength teaches how photons and electrons of equal wavelength share a momentum but not an energy: the ratio of their energies, an electron's speed for a photon's momentum, and the voltage that matches a photon's wavelength. */
export const photonsAndElectronsOfTheSameWavelength: TopicDef = {
  id: "photons-and-electrons-of-the-same-wavelength",
  title: t("Photons and Electrons of the Same Wavelength", "波长相同的光子和电子"),
  summary: t(
    "Compare light and matter through p = h/λ: the ratio of the energies of a photon and an electron of the same wavelength, the speed of an electron with a photon's momentum, and the voltage that gives an electron an X-ray photon's wavelength.",
    "通过 p = h/λ 比较光和实物粒子：波长相同的光子和电子的能量之比、与光子动量相同的电子的速度，以及使电子与 X 射线光子波长相同的加速电压。",
  ),
  strand: "modern",
  prerequisites: ["matter-waves"],
  encompasses: [],
  intro: t(
    `X-rays and electron beams can both reveal the arrangement of atoms in a crystal, because both have wavelengths about as long as the spacing of the atoms. Yet an electron microscope does the job with electrons of a few hundred volts, while the X-rays need thousands of electronvolts.

The reason is that photons and electrons share the rule $p = \\frac{h}{\\lambda}$ but not the link between energy and momentum: $E = pc$ for light, $K = \\frac{p^2}{2m}$ for a slow electron. Equal wavelengths mean equal momenta and very different energies.

In this lesson you compare the energies of a photon and an electron of the same wavelength, find the speed of an electron with a photon's momentum, and find the voltage that gives an electron a photon's wavelength.`,
    `X 射线和电子束都能揭示晶体中原子的排列，因为它们的波长都与原子间距差不多。但电子用几百伏的电压加速就够了，而 X 射线需要几千电子伏的能量。

原因在于光子和电子遵循同一个规律 $p = \\frac{h}{\\lambda}$，能量与动量的关系却不同：光是 $E = pc$，低速电子是 $K = \\frac{p^2}{2m}$。波长相同意味着动量相同，能量却相差很大。

这节课比较波长相同的光子和电子的能量，求与光子动量相同的电子的速度，并求使电子与光子波长相同的加速电压。`,
  ),
  knowledgePoints: [ratioKP, matchKP, voltKP],
};

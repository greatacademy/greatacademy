import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show } from "@ga/subject-physics";
import type { Case } from "./sound.ts";
import { classify, withCheck } from "./sound.ts";

/** ten is a power of ten as an exact Q. */
const ten = (n: number) => Q.of(10).pow(n);
/** sci reads a floating-point result as an exact Q to ten significant figures. */
function sci(x: number): Q {
  const [m = "0", ex = "0"] = x.toExponential(9).split("e");
  return Q.parse(m).mul(ten(Number(ex)));
}
/** s writes a floating-point value as LaTeX to `d` significant figures, three by default. */
const s = (x: number, d = 3) => show(sci(x), d);
/** sq writes a floating-point value with its unit as LaTeX to `d` significant figures, three by default. */
const sq = (x: number, unit: string, d = 3) => qty(sci(x), unit, d);

/** kB is Boltzmann's constant in J/K, kEv the same in eV/K, R the gas constant in J/(mol·K), h Planck's constant in J·s, u the atomic mass unit in kg, me the electron's mass, and mp the proton's, in kg. */
const kB = 1.38e-23;
const kEv = 8.62e-5;
const R = 8.31;
const h = 6.63e-34;
const u = 1.66e-27;
const me = 9.11e-31;
const mp = 1.67e-27;
const kTex = "k = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}";
const kEvTex = "k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}";
const RTex = "R = 8.31\\ \\mathrm{J/(mol \\cdot K)}";
const hTex = "h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}";
const uTex = "1\\ \\mathrm{u} = 1.66 \\times 10^{-27}\\ \\mathrm{kg}";

/** Mistake is a wrong value a typical slip gives, with why. */
interface Mistake {
  readonly value: Q;
  readonly why: Text;
}
/** slip builds a Mistake from a floating-point value. */
const slip = (x: number, why: Text): Mistake => ({ value: sci(x), why });

/** ask builds a quantity problem from a floating-point answer, dropping mistakes that equal it or are not finite. */
function ask(prompt: Text, answer: number, unit: string, mistakes: readonly Mistake[], solution: Text, sigFigs = 3): Problem {
  const a = sci(answer);
  const kept = mistakes.filter((m) => !m.value.isZero() && !m.value.eq(a) && Number.isFinite(m.value.toNumber()));
  return quantityProblem({ prompt, answer: a, unit, sigFigs, mistakes: kept, solution });
}

/** fig builds a Figure. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });

// Maxwell relations

const maxwellCats = {
  u: {
    name: t(
      "$\\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial P}{\\partial S}\\right)_V$",
      "$\\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial P}{\\partial S}\\right)_V$",
    ),
    not: t(
      "This one comes from $dU = T\\,dS - P\\,dV$, with natural variables $S$ and $V$.",
      "这一个来自 $dU = T\\,dS - P\\,dV$，自然变量是 $S$ 和 $V$。",
    ),
  },
  h: {
    name: t(
      "$\\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P$",
      "$\\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P$",
    ),
    not: t(
      "This one comes from $dH = T\\,dS + V\\,dP$, with natural variables $S$ and $P$.",
      "这一个来自 $dH = T\\,dS + V\\,dP$，自然变量是 $S$ 和 $P$。",
    ),
  },
  f: {
    name: t(
      "$\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$",
      "$\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$",
    ),
    not: t(
      "This one comes from $dF = -S\\,dT - P\\,dV$, with natural variables $T$ and $V$.",
      "这一个来自 $dF = -S\\,dT - P\\,dV$，自然变量是 $T$ 和 $V$。",
    ),
  },
  g: {
    name: t(
      "$\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P$",
      "$\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P$",
    ),
    not: t(
      "This one comes from $dG = -S\\,dT + V\\,dP$, with natural variables $T$ and $P$.",
      "这一个来自 $dG = -S\\,dT + V\\,dP$，自然变量是 $T$ 和 $P$。",
    ),
  },
} as const;

const maxwellCases: readonly Case<keyof typeof maxwellCats>[] = [
  {
    q: t("Which Maxwell relation follows from the energy, $dU = T\\,dS - P\\,dV$?", "哪个麦克斯韦关系由内能 $dU = T\\,dS - P\\,dV$ 得到？"),
    k: "u",
    reason: t(
      "The mixed second derivatives of $U(S, V)$ are equal: $\\frac{\\partial T}{\\partial V}$ at fixed $S$ equals $-\\frac{\\partial P}{\\partial S}$ at fixed $V$.",
      "$U(S, V)$ 的混合二阶偏导数相等：$S$ 不变时的 $\\frac{\\partial T}{\\partial V}$ 等于 $V$ 不变时的 $-\\frac{\\partial P}{\\partial S}$。",
    ),
  },
  {
    q: t(
      "Which Maxwell relation involves the temperature change in a reversible adiabatic change of volume, $\\left(\\frac{\\partial T}{\\partial V}\\right)_S$?",
      "哪个麦克斯韦关系含有可逆绝热改变体积时的温度变化 $\\left(\\frac{\\partial T}{\\partial V}\\right)_S$？",
    ),
    k: "u",
    reason: t("A derivative at fixed $S$ with $V$ varying belongs to $U(S, V)$.", "$S$ 不变、$V$ 变化的偏导数属于 $U(S, V)$。"),
  },
  {
    q: t("Which Maxwell relation has $S$ and $V$ as its natural variables?", "哪个麦克斯韦关系以 $S$ 和 $V$ 为自然变量？"),
    k: "u",
    reason: t("$S$ and $V$ are the natural variables of the energy $U$.", "$S$ 和 $V$ 是内能 $U$ 的自然变量。"),
  },
  {
    q: t("Which Maxwell relation follows from the enthalpy, $dH = T\\,dS + V\\,dP$?", "哪个麦克斯韦关系由焓 $dH = T\\,dS + V\\,dP$ 得到？"),
    k: "h",
    reason: t(
      "The mixed derivatives of $H(S, P)$ give $\\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P$.",
      "$H(S, P)$ 的混合偏导数给出 $\\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P$。",
    ),
  },
  {
    q: t(
      "Which Maxwell relation involves the temperature change in a reversible adiabatic compression, $\\left(\\frac{\\partial T}{\\partial P}\\right)_S$?",
      "哪个麦克斯韦关系含有可逆绝热压缩时的温度变化 $\\left(\\frac{\\partial T}{\\partial P}\\right)_S$？",
    ),
    k: "h",
    reason: t("A derivative at fixed $S$ with $P$ varying belongs to $H(S, P)$.", "$S$ 不变、$P$ 变化的偏导数属于 $H(S, P)$。"),
  },
  {
    q: t("Which Maxwell relation has $S$ and $P$ as its natural variables?", "哪个麦克斯韦关系以 $S$ 和 $P$ 为自然变量？"),
    k: "h",
    reason: t("$S$ and $P$ are the natural variables of the enthalpy $H$.", "$S$ 和 $P$ 是焓 $H$ 的自然变量。"),
  },
  {
    q: t(
      "Which Maxwell relation follows from the Helmholtz free energy, $dF = -S\\,dT - P\\,dV$?",
      "哪个麦克斯韦关系由亥姆霍兹自由能 $dF = -S\\,dT - P\\,dV$ 得到？",
    ),
    k: "f",
    reason: t(
      "The mixed derivatives of $F(T, V)$ give $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$.",
      "$F(T, V)$ 的混合偏导数给出 $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$。",
    ),
  },
  {
    q: t(
      "To find how a gas's entropy changes as it expands at constant temperature, from its equation of state, which Maxwell relation do you use?",
      "要由物态方程求气体等温膨胀时熵的变化，用哪个麦克斯韦关系？",
    ),
    k: "f",
    reason: t(
      "$\\left(\\frac{\\partial S}{\\partial V}\\right)_T$ is replaced by $\\left(\\frac{\\partial P}{\\partial T}\\right)_V$, read off the equation of state; for an ideal gas it is $\\frac{nR}{V}$.",
      "把 $\\left(\\frac{\\partial S}{\\partial V}\\right)_T$ 换成可由物态方程读出的 $\\left(\\frac{\\partial P}{\\partial T}\\right)_V$；理想气体为 $\\frac{nR}{V}$。",
    ),
  },
  {
    q: t("Which Maxwell relation has $T$ and $V$ as its natural variables?", "哪个麦克斯韦关系以 $T$ 和 $V$ 为自然变量？"),
    k: "f",
    reason: t("$T$ and $V$ are the natural variables of the Helmholtz free energy $F$.", "$T$ 和 $V$ 是亥姆霍兹自由能 $F$ 的自然变量。"),
  },
  {
    q: t(
      "Which Maxwell relation follows from the Gibbs free energy, $dG = -S\\,dT + V\\,dP$?",
      "哪个麦克斯韦关系由吉布斯自由能 $dG = -S\\,dT + V\\,dP$ 得到？",
    ),
    k: "g",
    reason: t(
      "The mixed derivatives of $G(T, P)$ give $\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P$.",
      "$G(T, P)$ 的混合偏导数给出 $\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P$。",
    ),
  },
  {
    q: t(
      "To find how a liquid's entropy changes when it is compressed at constant temperature, from its thermal expansion, which Maxwell relation do you use?",
      "要由液体的热膨胀求它等温压缩时熵的变化，用哪个麦克斯韦关系？",
    ),
    k: "g",
    reason: t(
      "$\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P = -V\\beta$, where $\\beta$ is the thermal expansion coefficient.",
      "$\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P = -V\\beta$，$\\beta$ 是体膨胀系数。",
    ),
  },
  {
    q: t("Which Maxwell relation has $T$ and $P$ as its natural variables?", "哪个麦克斯韦关系以 $T$ 和 $P$ 为自然变量？"),
    k: "g",
    reason: t("$T$ and $P$ are the natural variables of the Gibbs free energy $G$.", "$T$ 和 $P$ 是吉布斯自由能 $G$ 的自然变量。"),
  },
];

const whichMaxwell: KnowledgePointDef = {
  id: "the-four-maxwell-relations",
  title: t("The four Maxwell relations", "四个麦克斯韦关系"),
  explanation: t(
    `Each thermodynamic potential is a function of two natural variables, and its mixed second derivatives are equal. That gives one **Maxwell relation** per potential:

| potential | differential | Maxwell relation |
| :--- | :--- | :--- |
| $U(S, V)$ | $dU = T\\,dS - P\\,dV$ | $\\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial P}{\\partial S}\\right)_V$ |
| $H(S, P)$ | $dH = T\\,dS + V\\,dP$ | $\\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P$ |
| $F(T, V)$ | $dF = -S\\,dT - P\\,dV$ | $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$ |
| $G(T, P)$ | $dG = -S\\,dT + V\\,dP$ | $\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P$ |

The last two are the useful ones: they turn derivatives of entropy, which cannot be measured directly, into derivatives of $P$, $V$ and $T$, which can.

> **Watch out.** Read the variables held fixed: they name the potential. A derivative at constant $T$ with $P$ varying belongs to $G$.`,
    `每个热力学势都是两个自然变量的函数，它的混合二阶偏导数相等。由此每个势给出一个**麦克斯韦关系**：

| 热力学势 | 微分式 | 麦克斯韦关系 |
| :--- | :--- | :--- |
| $U(S, V)$ | $dU = T\\,dS - P\\,dV$ | $\\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial P}{\\partial S}\\right)_V$ |
| $H(S, P)$ | $dH = T\\,dS + V\\,dP$ | $\\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P$ |
| $F(T, V)$ | $dF = -S\\,dT - P\\,dV$ | $\\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$ |
| $G(T, P)$ | $dG = -S\\,dT + V\\,dP$ | $\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P$ |

后两个最有用：它们把无法直接测量的熵的偏导数，换成可以测量的 $P$、$V$、$T$ 的偏导数。

> **注意。** 看清保持不变的变量：它们决定了是哪个势。$T$ 不变、$P$ 变化的偏导数属于 $G$。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      maxwellCats,
      maxwellCases,
      t(
        "Name the two variables in the derivatives; the potential with those natural variables gives the relation.",
        "找出偏导数中的两个变量，以它们为自然变量的热力学势就给出所求的关系。",
      ),
    ),
};

/** materials are a substance's names, its molar volume in m³/mol, thermal expansion coefficient in 1/K and isothermal compressibility in 1/Pa. */
const materials = [
  ["water", "水", 1.8e-5, 2.1e-4, 4.6e-10],
  ["mercury", "水银", 1.48e-5, 1.81e-4, 4.0e-11],
  ["copper", "铜", 7.1e-6, 5.0e-5, 7.3e-12],
  ["ethanol", "乙醇", 5.8e-5, 1.1e-3, 1.1e-9],
  ["aluminium", "铝", 1.0e-5, 6.9e-5, 1.4e-11],
  ["iron", "铁", 7.1e-6, 3.5e-5, 6.0e-12],
] as const;

/** compressions are an index into materials, a temperature in K, a pressure rise in MPa, and whether the entropy decrease or the heat given out is asked. */
const compressions = [
  [0, 300, 100, "S"],
  [1, 300, 50, "Q"],
  [2, 300, 200, "S"],
  [3, 290, 20, "Q"],
  [4, 300, 100, "S"],
  [5, 300, 500, "Q"],
  [0, 280, 50, "Q"],
  [1, 350, 100, "S"],
  [2, 400, 100, "Q"],
  [3, 300, 50, "S"],
  [4, 350, 200, "Q"],
  [5, 300, 300, "S"],
] as const;

const entropyOnCompression: KnowledgePointDef = {
  id: "entropy-change-on-isothermal-compression",
  title: t("Entropy change on isothermal compression", "等温压缩时的熵变"),
  explanation: t(
    `Squeeze a liquid or solid at constant temperature: how much does its entropy change? The Maxwell relation from $G$ answers it with the thermal expansion coefficient $\\beta = \\frac{1}{V}\\left(\\frac{\\partial V}{\\partial T}\\right)_P$:

$$\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P = -V\\beta.$$

For a liquid or solid $V$ and $\\beta$ hardly change with pressure, so $\\Delta S = -V\\beta\\,\\Delta P$. A substance that expands on heating loses entropy when squeezed, and gives out heat $Q = T|\\Delta S| = TV\\beta\\,\\Delta P$ to its surroundings.

> **Watch out.** Use the volume of the amount of substance asked about, here one mole, and $\\Delta P$ in pascals.`,
    `在温度不变时压缩液体或固体，它的熵改变多少？由 $G$ 得到的麦克斯韦关系用体膨胀系数 $\\beta = \\frac{1}{V}\\left(\\frac{\\partial V}{\\partial T}\\right)_P$ 给出答案：

$$\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P = -V\\beta.$$

液体和固体的 $V$ 和 $\\beta$ 几乎不随压强变化，所以 $\\Delta S = -V\\beta\\,\\Delta P$。受热膨胀的物质被压缩时熵减小，并向外界放出热量 $Q = T|\\Delta S| = TV\\beta\\,\\Delta P$。

> **注意。** 体积要用所问物质的量（这里是一摩尔）的体积，$\\Delta P$ 用帕斯卡。`,
  ),
  generate(rng) {
    const [i, T, dPm, what] = rng.cycle(compressions);
    const [en, zh, V, beta] = materials[i] ?? materials[0];
    const dP = dPm * 1e6;
    const dS = V * beta * dP;
    const Q = T * dS;
    const S = what === "S";
    const given = t(
      `Its molar volume is $${s(V, 3)}\\ \\mathrm{m^3/mol}$ and its thermal expansion coefficient $${s(beta, 3)}\\ \\mathrm{K^{-1}}$.`,
      `它的摩尔体积为 $${s(V, 3)}\\ \\mathrm{m^3/mol}$，体膨胀系数为 $${s(beta, 3)}\\ \\mathrm{K^{-1}}$。`,
    );
    return ask(
      t(
        `One mole of ${en} at $${T}\\ \\mathrm{K}$ is slowly compressed at constant temperature, its pressure rising by $${dPm}\\ \\mathrm{MPa}$. ${given.en} ${S ? "By how much does its entropy decrease?" : "How much heat does it give out?"}`,
        `$${T}\\ \\mathrm{K}$ 的一摩尔${zh}在温度不变时被缓慢压缩，压强增大 $${dPm}\\ \\mathrm{MPa}$。${given["zh-CN"]}${S ? "它的熵减少多少？" : "它放出多少热量？"}`,
      ),
      S ? dS : Q,
      S ? "J/K" : "J",
      S
        ? [
            slip(
              dS / beta,
              t(
                "The relation is $\\Delta S = -V\\beta\\,\\Delta P$: include $\\beta$.",
                "关系式是 $\\Delta S = -V\\beta\\,\\Delta P$：要乘以 $\\beta$。",
              ),
            ),
            slip(
              Q,
              t("That is the heat $T|\\Delta S|$; the entropy change has no factor $T$.", "那是热量 $T|\\Delta S|$；熵变中没有因子 $T$。"),
            ),
            slip(dS / 1e6, t("Convert megapascals to pascals.", "要把兆帕换算成帕。")),
          ]
        : [
            slip(dS, t("That is the entropy change; the heat is $T|\\Delta S|$.", "那是熵变；热量是 $T|\\Delta S|$。")),
            slip(Q / beta, t("Include the thermal expansion coefficient $\\beta$.", "要乘以体膨胀系数 $\\beta$。")),
            slip(
              V * dP,
              t(
                "$V\\Delta P$ is work-like; the heat comes from the entropy change $V\\beta\\,\\Delta P$ times $T$.",
                "$V\\Delta P$ 不是热量；热量是熵变 $V\\beta\\,\\Delta P$ 乘以 $T$。",
              ),
            ),
          ],
      withCheck(
        t(
          `By the Maxwell relation from $G$, $\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -V\\beta$, so $|\\Delta S| = V\\beta\\,\\Delta P = ${s(V, 2)} \\times ${s(beta, 2)} \\times ${s(dP, 2)} ${S ? "=" : "\\approx"} ${sq(dS, "J/K")}$.

${S ? `The entropy decreases by $${sq(dS, "J/K")}$.` : `The heat given out is $Q = T|\\Delta S| = ${T} \\times ${s(dS)} \\approx ${sq(Q, "J")}$.`}`,
          `由 $G$ 的麦克斯韦关系，$\\left(\\frac{\\partial S}{\\partial P}\\right)_T = -V\\beta$，所以 $|\\Delta S| = V\\beta\\,\\Delta P = ${s(V, 2)} \\times ${s(beta, 2)} \\times ${s(dP, 2)} ${S ? "=" : "\\approx"} ${sq(dS, "J/K")}$。

${S ? `熵减少 $${sq(dS, "J/K")}$。` : `放出的热量 $Q = T|\\Delta S| = ${T} \\times ${s(dS)} \\approx ${sq(Q, "J")}$。`}`,
        ),
        t(
          `The ${en} expands when heated ($\\beta > 0$), so squeezing it orders it a little: the entropy falls and heat flows out, as found. ✓`,
          `${zh}受热膨胀（$\\beta > 0$），压缩使它稍微更有序：熵减小，热量流出，与结果一致。✓`,
        ),
      ),
    );
  },
};

/** heatCapacityGaps are a substance's names, its molar volume in m³/mol, β in 1/K, κ in 1/Pa and a temperature in K. */
const heatCapacityGaps = [
  ["water", "水", 1.8e-5, 2.1e-4, 4.6e-10, 293],
  ["copper", "铜", 7.1e-6, 5.0e-5, 7.3e-12, 300],
  ["mercury", "水银", 1.48e-5, 1.81e-4, 4.0e-11, 300],
  ["ethanol", "乙醇", 5.8e-5, 1.1e-3, 1.1e-9, 300],
  ["aluminium", "铝", 1.0e-5, 6.9e-5, 1.4e-11, 300],
  ["iron", "铁", 7.1e-6, 3.5e-5, 6.0e-12, 300],
  ["air (an ideal gas at 100 kPa)", "空气（$100\\ \\mathrm{kPa}$ 下的理想气体）", 2.493e-2, 1 / 300, 1e-5, 300],
  ["water", "水", 1.8e-5, 3.0e-4, 4.5e-10, 323],
  ["copper", "铜", 7.1e-6, 5.4e-5, 7.4e-12, 600],
  ["mercury", "水银", 1.48e-5, 1.81e-4, 4.0e-11, 250],
  ["aluminium", "铝", 1.0e-5, 7.5e-5, 1.5e-11, 500],
  ["iron", "铁", 7.1e-6, 3.7e-5, 6.1e-12, 600],
] as const;

const cpMinusCv: KnowledgePointDef = {
  id: "cp-minus-cv-for-any-substance",
  title: t("$C_P - C_V$ for any substance", "任意物质的 $C_P - C_V$"),
  explanation: t(
    `Maxwell relations give a general result for the gap between the two heat capacities:

$$C_P - C_V = \\frac{TV\\beta^{2}}{\\kappa_T},$$

where $\\beta = \\frac{1}{V}\\left(\\frac{\\partial V}{\\partial T}\\right)_P$ is the thermal expansion coefficient and $\\kappa_T = -\\frac{1}{V}\\left(\\frac{\\partial V}{\\partial P}\\right)_T$ the isothermal compressibility. For an ideal gas $\\beta = \\frac{1}{T}$ and $\\kappa_T = \\frac{1}{P}$, and per mole it gives $C_P - C_V = R$.

For solids and liquids the gap is small, a few percent of $C_P$, which is why tables list only $C_P$ and theories compute $C_V$.

> **Watch out.** $\\beta$ is **squared**: forgetting the square gives a number hundreds of times too large for a solid.`,
    `由麦克斯韦关系可以得到两种热容之差的普遍结果：

$$C_P - C_V = \\frac{TV\\beta^{2}}{\\kappa_T},$$

其中 $\\beta = \\frac{1}{V}\\left(\\frac{\\partial V}{\\partial T}\\right)_P$ 是体膨胀系数，$\\kappa_T = -\\frac{1}{V}\\left(\\frac{\\partial V}{\\partial P}\\right)_T$ 是等温压缩系数。理想气体 $\\beta = \\frac{1}{T}$，$\\kappa_T = \\frac{1}{P}$，每摩尔得 $C_P - C_V = R$。

固体和液体的差值很小，只有 $C_P$ 的百分之几，所以数据表只列 $C_P$，而理论计算的是 $C_V$。

> **注意。** $\\beta$ 要**平方**：忘了平方，对固体会大几百倍。`,
  ),
  generate(rng) {
    const [en, zh, V, beta, kappa, T] = rng.cycle(heatCapacityGaps);
    const gap = (T * V * beta * beta) / kappa;
    return ask(
      t(
        `For ${en} at $${T}\\ \\mathrm{K}$ the molar volume is $${s(V, 4)}\\ \\mathrm{m^3/mol}$, the thermal expansion coefficient $${s(beta, 3)}\\ \\mathrm{K^{-1}}$ and the isothermal compressibility $${s(kappa, 2)}\\ \\mathrm{Pa^{-1}}$. What is $C_P - C_V$ per mole?`,
        `${zh}在 $${T}\\ \\mathrm{K}$ 时的摩尔体积为 $${s(V, 4)}\\ \\mathrm{m^3/mol}$，体膨胀系数为 $${s(beta, 3)}\\ \\mathrm{K^{-1}}$，等温压缩系数为 $${s(kappa, 2)}\\ \\mathrm{Pa^{-1}}$。每摩尔的 $C_P - C_V$ 是多少？`,
      ),
      gap,
      "J/(mol·K)",
      [
        slip((T * V * beta) / kappa, t("$\\beta$ appears squared.", "$\\beta$ 要平方。")),
        slip((V * beta * beta) / kappa, t("Multiply by the temperature $T$.", "还要乘以温度 $T$。")),
        slip(T * V * beta * beta * kappa, t("Divide by the compressibility, don't multiply.", "要除以压缩系数，不是乘以。")),
      ],
      withCheck(
        t(
          `Put the numbers into $C_P - C_V = \\frac{TV\\beta^{2}}{\\kappa_T}$:

$$C_P - C_V = \\frac{${T} \\times ${s(V, 4)} \\times (${s(beta, 3)})^{2}}{${s(kappa, 2)}} \\approx ${sq(gap, "J/(mol·K)")}.$$`,
          `代入 $C_P - C_V = \\frac{TV\\beta^{2}}{\\kappa_T}$：

$$C_P - C_V = \\frac{${T} \\times ${s(V, 4)} \\times (${s(beta, 3)})^{2}}{${s(kappa, 2)}} \\approx ${sq(gap, "J/(mol·K)")}.$$`,
        ),
        t(
          `Compare with $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$ for an ideal gas: ${gap > 8 ? "this is the ideal-gas value, as it must be" : "a condensed phase barely expands, so its gap is smaller, as expected"}. ✓`,
          `与理想气体的 $R = 8.31\\ \\mathrm{J/(mol \\cdot K)}$ 比较：${gap > 8 ? "这正是理想气体的值，理应如此" : "凝聚态物质几乎不膨胀，差值较小，符合预期"}。✓`,
        ),
      ),
    );
  },
};

/** maxwellRelations teaches the four Maxwell relations, the entropy change of a compressed liquid or solid, and the general difference of heat capacities. */
export const maxwellRelations: TopicDef = {
  id: "maxwell-relations",
  title: t("Maxwell Relations", "麦克斯韦关系"),
  summary: t(
    "Derive the four Maxwell relations from the thermodynamic potentials, use them to find the entropy change of a liquid or solid compressed at constant temperature, and find $C_P - C_V = TV\\beta^{2}/\\kappa_T$.",
    "由热力学势导出四个麦克斯韦关系，用它们求液体或固体等温压缩时的熵变，求 $C_P - C_V = TV\\beta^{2}/\\kappa_T$。",
  ),
  strand: "thermal",
  prerequisites: ["helmholtz-and-gibbs-free-energies"],
  encompasses: [],
  intro: t(
    `Entropy cannot be read off a gauge. Yet we often need to know how it changes when a substance is squeezed or stretched at constant temperature.

The thermodynamic potentials come to the rescue. Each is a function of two natural variables, and the order of differentiation does not matter. Equating the mixed second derivatives of $U$, $H$, $F$ and $G$ gives four identities, the Maxwell relations.

They trade derivatives of entropy for derivatives of pressure, volume and temperature, which are measured every day: the thermal expansion and the compressibility of a material are enough to find how its entropy and heat capacity behave.`,
    `熵无法从仪表上直接读出。但我们经常需要知道，物质在等温下被压缩或拉伸时熵怎样变化。

热力学势可以帮忙。每个势都是两个自然变量的函数，求导的次序无关紧要。令 $U$、$H$、$F$、$G$ 的混合二阶偏导数相等，就得到四个恒等式，即麦克斯韦关系。

它们把熵的偏导数换成压强、体积和温度的偏导数，而后者每天都在测量：只要知道材料的热膨胀和压缩系数，就能知道它的熵和热容怎样变化。`,
  ),
  knowledgePoints: [whichMaxwell, entropyOnCompression, cpMinusCv],
};

// The Joule–Thomson effect

/** vdwGases are a gas's names, van der Waals a in Pa·m⁶/mol² and b in m³/mol, and its molar heat capacity at constant pressure in units of R. */
const vdwGases = {
  n2: ["nitrogen", "氮气", 0.137, 3.87e-5, 3.5],
  o2: ["oxygen", "氧气", 0.138, 3.18e-5, 3.5],
  co2: ["carbon dioxide", "二氧化碳", 0.364, 4.27e-5, 4.5],
  ar: ["argon", "氩气", 0.136, 3.2e-5, 2.5],
  ch4: ["methane", "甲烷", 0.23, 4.31e-5, 4.3],
  h2: ["hydrogen", "氢气", 0.0248, 2.66e-5, 3.5],
  he: ["helium", "氦气", 0.00346, 2.38e-5, 2.5],
  ne: ["neon", "氖气", 0.0208, 1.67e-5, 2.5],
} as const;
type VdwGas = keyof typeof vdwGases;

/** gasData gives the numbers of a van der Waals gas. */
const gasData = (g: VdwGas) => {
  const [en, zh, a, b, cp] = vdwGases[g];
  return { en, zh, a, b, cp };
};

/** throttlings are a gas, a temperature in K and a pressure drop in MPa. */
const throttlings: readonly (readonly [VdwGas, number, number])[] = [
  ["n2", 300, 2],
  ["o2", 300, 5],
  ["co2", 300, 1],
  ["ar", 290, 3],
  ["ch4", 300, 2],
  ["h2", 300, 5],
  ["he", 300, 10],
  ["n2", 200, 4],
  ["co2", 350, 2],
  ["ar", 150, 1],
  ["ne", 150, 5],
  ["h2", 77, 1],
];

const jtCoefficientKP: KnowledgePointDef = {
  id: "temperature-change-on-throttling",
  title: t("Temperature change on throttling", "节流时的温度变化"),
  explanation: t(
    `When a gas is pushed through a porous plug or valve from high pressure to low, with no heat exchanged, its **enthalpy** stays fixed. An ideal gas's enthalpy depends on temperature alone, so its temperature does not change. A real gas's does: this is the **Joule–Thomson effect**, measured by the coefficient $\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_H$.

For a van der Waals gas at low density,

$$\\mu_{JT} \\approx \\frac{1}{C_{P,m}}\\left(\\frac{2a}{RT} - b\\right).$$

The attraction $a$ makes the gas cool as it expands, since the molecules climb out of one another's pull; the size $b$ makes it warm. The temperature change for a pressure drop $\\Delta P$ is $\\Delta T = \\mu_{JT}\\,\\Delta P$, a fall when $\\mu_{JT} > 0$.

> **Watch out.** The attraction term carries a factor **2**, and the heat capacity is $C_P$, not $C_V$.`,
    `气体在不与外界交换热量的情况下，被从高压推过多孔塞或阀门到低压时，它的**焓**保持不变。理想气体的焓只与温度有关，所以温度不变。实际气体则不然：这就是**焦耳–汤姆孙效应**，用系数 $\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_H$ 来衡量。

对于低密度的范德瓦耳斯气体，

$$\\mu_{JT} \\approx \\frac{1}{C_{P,m}}\\left(\\frac{2a}{RT} - b\\right).$$

吸引项 $a$ 使气体膨胀时降温，因为分子要克服彼此的吸引；体积项 $b$ 使它升温。压强下降 $\\Delta P$ 时温度变化 $\\Delta T = \\mu_{JT}\\,\\Delta P$，$\\mu_{JT} > 0$ 时温度下降。

> **注意。** 吸引项带有因子 **2**，热容用 $C_P$，不是 $C_V$。`,
  ),
  generate(rng) {
    const [g, T, dPm] = rng.cycle(throttlings);
    const { en, zh, a, b, cp } = gasData(g);
    const dP = dPm * 1e6;
    const Cp = cp * R;
    const inner = (2 * a) / (R * T) - b;
    const dT = (inner / Cp) * dP;
    const cools = dT > 0;
    const ans = Math.abs(dT);
    return ask(
      t(
        `${en[0]?.toUpperCase()}${en.slice(1)} at $${T}\\ \\mathrm{K}$ is throttled, its pressure falling by $${dPm}\\ \\mathrm{MPa}$. Treat it as a van der Waals gas with $a = ${s(a)}\\ \\mathrm{Pa \\cdot m^6/mol^2}$, $b = ${s(b)}\\ \\mathrm{m^3/mol}$ and $C_{P,m} = ${cp}R$, at low density. By how much does its temperature ${cools ? "fall" : "rise"}? ($${RTex}$)`,
        `$${T}\\ \\mathrm{K}$ 的${zh}经过节流，压强下降 $${dPm}\\ \\mathrm{MPa}$。把它看作低密度的范德瓦耳斯气体，$a = ${s(a)}\\ \\mathrm{Pa \\cdot m^6/mol^2}$，$b = ${s(b)}\\ \\mathrm{m^3/mol}$，$C_{P,m} = ${cp}R$。它的温度${cools ? "下降" : "升高"}多少？（$${RTex}$）`,
      ),
      ans,
      "K",
      [
        slip(
          Math.abs(((a / (R * T) - b) / Cp) * dP),
          t("The attraction term is $\\frac{2a}{RT}$, with a factor 2.", "吸引项是 $\\frac{2a}{RT}$，有因子 2。"),
        ),
        slip(
          Math.abs((inner / ((cp - 1) * R)) * dP),
          t("Use $C_P$, not $C_V = C_P - R$: the enthalpy is what stays fixed.", "要用 $C_P$，不是 $C_V = C_P - R$：保持不变的是焓。"),
        ),
        slip(Math.abs(((2 * a) / (R * T) / Cp) * dP), t("Subtract the volume term $b$.", "还要减去体积项 $b$。")),
        slip(Math.abs(inner * dP), t("Divide by the molar heat capacity $C_{P,m}$.", "要除以摩尔热容 $C_{P,m}$。")),
      ],
      withCheck(
        t(
          `First the bracket: $\\frac{2a}{RT} - b = \\frac{2 \\times ${s(a)}}{8.31 \\times ${T}} - ${s(b)} \\approx ${s(inner)}\\ \\mathrm{m^3/mol}$, and $C_{P,m} = ${cp} \\times 8.31 \\approx ${s(Cp)}\\ \\mathrm{J/(mol \\cdot K)}$.

So $\\mu_{JT} \\approx ${s(inner / Cp)}\\ \\mathrm{K/Pa}$ and $\\Delta T = \\mu_{JT}\\,\\Delta P \\approx ${s(inner / Cp)} \\times ${s(dP)} \\approx ${s(dT)}\\ \\mathrm{K}$: the temperature ${cools ? "falls" : "rises"} by $${sq(ans, "K")}$.`,
          `先算括号：$\\frac{2a}{RT} - b = \\frac{2 \\times ${s(a)}}{8.31 \\times ${T}} - ${s(b)} \\approx ${s(inner)}\\ \\mathrm{m^3/mol}$，$C_{P,m} = ${cp} \\times 8.31 \\approx ${s(Cp)}\\ \\mathrm{J/(mol \\cdot K)}$。

所以 $\\mu_{JT} \\approx ${s(inner / Cp)}\\ \\mathrm{K/Pa}$，$\\Delta T = \\mu_{JT}\\,\\Delta P \\approx ${s(inner / Cp)} \\times ${s(dP)} \\approx ${s(dT)}\\ \\mathrm{K}$：温度${cools ? "下降" : "升高"} $${sq(ans, "K")}$。`,
        ),
        t(
          cools
            ? `Here $\\frac{2a}{RT} > b$: attraction wins, and the gas cools, as throttled ${en} does in practice. ✓`
            : `Here $\\frac{2a}{RT} < b$: the weak attraction of ${en} loses to the size of its molecules, so it warms, as ${en} does above its inversion temperature. ✓`,
          cools
            ? `这里 $\\frac{2a}{RT} > b$：吸引占优，气体降温，与实际节流${zh}时一致。✓`
            : `这里 $\\frac{2a}{RT} < b$：${zh}的吸引很弱，敌不过分子本身的大小，所以升温，正如${zh}在转变温度以上节流时那样。✓`,
        ),
      ),
    );
  },
};

/** inversions are a gas and whether its inversion temperature or the bracket's zero is asked in a different form. */
const inversions: readonly (readonly [VdwGas, "T" | "C"])[] = [
  ["n2", "T"],
  ["o2", "T"],
  ["co2", "T"],
  ["ar", "T"],
  ["ch4", "T"],
  ["h2", "T"],
  ["he", "T"],
  ["co2", "C"],
  ["n2", "C"],
  ["h2", "C"],
  ["he", "C"],
  ["ar", "C"],
];

const inversionKP: KnowledgePointDef = {
  id: "inversion-temperature",
  title: t("The inversion temperature", "转变温度"),
  explanation: t(
    `The Joule–Thomson coefficient changes sign where the attraction and the size terms balance, $\\frac{2a}{RT} = b$. That is the **inversion temperature**

$$T_{\\text{inv}} = \\frac{2a}{Rb}.$$

Below it a throttled gas cools, above it the gas warms. In the van der Waals model $T_{\\text{inv}} = \\frac{27}{4}T_c$, where $T_c = \\frac{8a}{27Rb}$ is the critical temperature. The model overestimates the measured values, but it gets the order right: hundreds of kelvin for nitrogen and oxygen, so they cool from room temperature; about $200\\ \\mathrm{K}$ for hydrogen and tens of kelvin for helium, which must be precooled before throttling can liquefy them.

> **Watch out.** $T_{\\text{inv}}$ has $2a$ on top: it is not $\\frac{a}{Rb}$, which belongs to no formula, nor the critical temperature.`,
    `当吸引项与体积项平衡，即 $\\frac{2a}{RT} = b$ 时，焦耳–汤姆孙系数改变符号。这个温度叫**转变温度**

$$T_{\\text{inv}} = \\frac{2a}{Rb}.$$

低于它，节流使气体降温；高于它，气体升温。在范德瓦耳斯模型中 $T_{\\text{inv}} = \\frac{27}{4}T_c$，$T_c = \\frac{8a}{27Rb}$ 是临界温度。这个模型高估了实测值，但数量级是对的：氮气和氧气约为几百开，所以从室温节流就会降温；氢气约 $200\\ \\mathrm{K}$，氦气只有几十开，必须先预冷，节流才能使它们液化。

> **注意。** $T_{\\text{inv}}$ 分子上是 $2a$：不是 $\\frac{a}{Rb}$，也不是临界温度。`,
  ),
  generate(rng) {
    const [g, form] = rng.cycle(inversions);
    const { en, zh, a, b } = gasData(g);
    const Tinv = (2 * a) / (R * b);
    const Tc = (8 * a) / (27 * R * b);
    const byTc = form === "C";
    return ask(
      byTc
        ? t(
            `In the van der Waals model, the critical temperature of ${en} is $${sq(Tc, "K")}$. What does the model give for its Joule–Thomson inversion temperature at low density?`,
            `在范德瓦耳斯模型中，${zh}的临界温度为 $${sq(Tc, "K")}$。这个模型给出的它在低密度下的焦耳–汤姆孙转变温度是多少？`,
          )
        : t(
            `For ${en}, the van der Waals constants are $a = ${s(a)}\\ \\mathrm{Pa \\cdot m^6/mol^2}$ and $b = ${s(b)}\\ \\mathrm{m^3/mol}$. What is its Joule–Thomson inversion temperature at low density, in this model? ($${RTex}$)`,
            `${zh}的范德瓦耳斯常量 $a = ${s(a)}\\ \\mathrm{Pa \\cdot m^6/mol^2}$，$b = ${s(b)}\\ \\mathrm{m^3/mol}$。在这个模型中，它在低密度下的焦耳–汤姆孙转变温度是多少？（$${RTex}$）`,
          ),
      Tinv,
      "K",
      byTc
        ? [
            slip(
              Tc,
              t(
                "The critical temperature is not the inversion temperature: $T_{\\text{inv}} = \\frac{27}{4}T_c$.",
                "临界温度不是转变温度：$T_{\\text{inv}} = \\frac{27}{4}T_c$。",
              ),
            ),
            slip(
              (27 / 8) * Tc,
              t(
                "$T_{\\text{inv}} = \\frac{2a}{Rb}$, and $T_c = \\frac{8a}{27Rb}$, so the ratio is $\\frac{27}{4}$, not $\\frac{27}{8}$.",
                "$T_{\\text{inv}} = \\frac{2a}{Rb}$，$T_c = \\frac{8a}{27Rb}$，比值是 $\\frac{27}{4}$，不是 $\\frac{27}{8}$。",
              ),
            ),
          ]
        : [
            slip(
              a / (R * b),
              t(
                "The balance is $\\frac{2a}{RT} = b$, so $T = \\frac{2a}{Rb}$.",
                "平衡条件是 $\\frac{2a}{RT} = b$，所以 $T = \\frac{2a}{Rb}$。",
              ),
            ),
            slip(Tc, t("That is the critical temperature $\\frac{8a}{27Rb}$.", "那是临界温度 $\\frac{8a}{27Rb}$。")),
            slip((2 * a * R) / b, t("Divide by $R$; don't multiply.", "要除以 $R$，不是乘以。")),
          ],
      withCheck(
        byTc
          ? t(
              `Since $T_{\\text{inv}} = \\frac{2a}{Rb}$ and $T_c = \\frac{8a}{27Rb}$, their ratio is $\\frac{2 \\times 27}{8} = \\frac{27}{4}$.

$$T_{\\text{inv}} = \\frac{27}{4} \\times ${s(Tc)} \\approx ${sq(Tinv, "K")}.$$`,
              `由 $T_{\\text{inv}} = \\frac{2a}{Rb}$ 和 $T_c = \\frac{8a}{27Rb}$，两者之比为 $\\frac{2 \\times 27}{8} = \\frac{27}{4}$。

$$T_{\\text{inv}} = \\frac{27}{4} \\times ${s(Tc)} \\approx ${sq(Tinv, "K")}.$$`,
            )
          : t(
              `The coefficient changes sign where $\\frac{2a}{RT} = b$:

$$T_{\\text{inv}} = \\frac{2a}{Rb} = \\frac{2 \\times ${s(a)}}{8.31 \\times ${s(b)}} \\approx ${sq(Tinv, "K")}.$$`,
              `系数在 $\\frac{2a}{RT} = b$ 处改变符号：

$$T_{\\text{inv}} = \\frac{2a}{Rb} = \\frac{2 \\times ${s(a)}}{8.31 \\times ${s(b)}} \\approx ${sq(Tinv, "K")}.$$`,
            ),
        t(
          Tinv > 300
            ? `It is above room temperature, so ${en} cools when throttled from room temperature, as it does in practice. ✓`
            : `It is below room temperature, so ${en} must be precooled below $${s(Tinv)}\\ \\mathrm{K}$ before throttling cools it, as it must be in practice. ✓`,
          Tinv > 300
            ? `它高于室温，所以${zh}从室温节流会降温，与实际一致。✓`
            : `它低于室温，所以${zh}必须先预冷到 $${s(Tinv)}\\ \\mathrm{K}$ 以下，节流才能使它降温，与实际一致。✓`,
        ),
      ),
    );
  },
};

const coolOrWarmCats = {
  cool: {
    name: t("It cools", "降温"),
    not: t(
      "Above the inversion temperature the size of the molecules wins, and the gas warms.",
      "高于转变温度时分子本身的大小占优，气体升温。",
    ),
  },
  warm: {
    name: t("It warms", "升温"),
    not: t("Below the inversion temperature the attraction wins, and the gas cools.", "低于转变温度时吸引占优，气体降温。"),
  },
} as const;

const coolOrWarmCases: readonly Case<keyof typeof coolOrWarmCats>[] = [
  {
    q: t(
      "Nitrogen at $300\\ \\mathrm{K}$ (inversion temperature about $620\\ \\mathrm{K}$) is throttled from high pressure. What happens to its temperature?",
      "$300\\ \\mathrm{K}$ 的氮气（转变温度约 $620\\ \\mathrm{K}$）从高压节流。它的温度怎样变化？",
    ),
    k: "cool",
    reason: t(
      "$300\\ \\mathrm{K}$ is below $620\\ \\mathrm{K}$, so $\\mu_{JT} > 0$ and the gas cools.",
      "$300\\ \\mathrm{K}$ 低于 $620\\ \\mathrm{K}$，所以 $\\mu_{JT} > 0$，气体降温。",
    ),
  },
  {
    q: t(
      "Hydrogen at $300\\ \\mathrm{K}$ (inversion temperature about $200\\ \\mathrm{K}$) leaks through a valve from a high-pressure tank. What happens to its temperature?",
      "$300\\ \\mathrm{K}$ 的氢气（转变温度约 $200\\ \\mathrm{K}$）从高压罐经阀门泄出。它的温度怎样变化？",
    ),
    k: "warm",
    reason: t(
      "$300\\ \\mathrm{K}$ is above $200\\ \\mathrm{K}$, so $\\mu_{JT} < 0$ and the gas warms.",
      "$300\\ \\mathrm{K}$ 高于 $200\\ \\mathrm{K}$，所以 $\\mu_{JT} < 0$，气体升温。",
    ),
  },
  {
    q: t(
      "Hydrogen precooled with liquid nitrogen to $77\\ \\mathrm{K}$ (inversion temperature about $200\\ \\mathrm{K}$) is throttled. What happens to its temperature?",
      "用液氮预冷到 $77\\ \\mathrm{K}$ 的氢气（转变温度约 $200\\ \\mathrm{K}$）经过节流。它的温度怎样变化？",
    ),
    k: "cool",
    reason: t(
      "$77\\ \\mathrm{K}$ is below $200\\ \\mathrm{K}$, so it now cools: this is why hydrogen is precooled before liquefaction.",
      "$77\\ \\mathrm{K}$ 低于 $200\\ \\mathrm{K}$，所以它会降温：这就是液化氢之前要预冷的原因。",
    ),
  },
  {
    q: t(
      "Helium at $77\\ \\mathrm{K}$ (inversion temperature about $40\\ \\mathrm{K}$) is throttled. What happens to its temperature?",
      "$77\\ \\mathrm{K}$ 的氦气（转变温度约 $40\\ \\mathrm{K}$）经过节流。它的温度怎样变化？",
    ),
    k: "warm",
    reason: t(
      "$77\\ \\mathrm{K}$ is still above $40\\ \\mathrm{K}$, so helium warms; it must be cooled further, for example with liquid hydrogen.",
      "$77\\ \\mathrm{K}$ 仍高于 $40\\ \\mathrm{K}$，所以氦气升温；它还需要进一步冷却，例如用液氢。",
    ),
  },
  {
    q: t(
      "Helium at $15\\ \\mathrm{K}$ (inversion temperature about $40\\ \\mathrm{K}$) is throttled. What happens to its temperature?",
      "$15\\ \\mathrm{K}$ 的氦气（转变温度约 $40\\ \\mathrm{K}$）经过节流。它的温度怎样变化？",
    ),
    k: "cool",
    reason: t(
      "$15\\ \\mathrm{K}$ is below $40\\ \\mathrm{K}$, so helium cools, and can be liquefied.",
      "$15\\ \\mathrm{K}$ 低于 $40\\ \\mathrm{K}$，所以氦气降温，可以被液化。",
    ),
  },
  {
    q: t(
      "Carbon dioxide at $290\\ \\mathrm{K}$ (inversion temperature about $1500\\ \\mathrm{K}$) escapes from a fire extinguisher. What happens to its temperature?",
      "$290\\ \\mathrm{K}$ 的二氧化碳（转变温度约 $1500\\ \\mathrm{K}$）从灭火器喷出。它的温度怎样变化？",
    ),
    k: "cool",
    reason: t(
      "$290\\ \\mathrm{K}$ is far below $1500\\ \\mathrm{K}$, so it cools strongly, enough to form dry ice snow.",
      "$290\\ \\mathrm{K}$ 远低于 $1500\\ \\mathrm{K}$，所以强烈降温，足以形成干冰雪。",
    ),
  },
  {
    q: t(
      "Neon at $300\\ \\mathrm{K}$ (inversion temperature about $230\\ \\mathrm{K}$) is throttled. What happens to its temperature?",
      "$300\\ \\mathrm{K}$ 的氖气（转变温度约 $230\\ \\mathrm{K}$）经过节流。它的温度怎样变化？",
    ),
    k: "warm",
    reason: t(
      "$300\\ \\mathrm{K}$ is above $230\\ \\mathrm{K}$, so neon warms.",
      "$300\\ \\mathrm{K}$ 高于 $230\\ \\mathrm{K}$，所以氖气升温。",
    ),
  },
  {
    q: t(
      "Argon at $300\\ \\mathrm{K}$ (inversion temperature about $790\\ \\mathrm{K}$) is throttled. What happens to its temperature?",
      "$300\\ \\mathrm{K}$ 的氩气（转变温度约 $790\\ \\mathrm{K}$）经过节流。它的温度怎样变化？",
    ),
    k: "cool",
    reason: t(
      "$300\\ \\mathrm{K}$ is below $790\\ \\mathrm{K}$, so argon cools.",
      "$300\\ \\mathrm{K}$ 低于 $790\\ \\mathrm{K}$，所以氩气降温。",
    ),
  },
  {
    q: t(
      "Nitrogen heated to $800\\ \\mathrm{K}$ (inversion temperature about $620\\ \\mathrm{K}$) is throttled. What happens to its temperature?",
      "加热到 $800\\ \\mathrm{K}$ 的氮气（转变温度约 $620\\ \\mathrm{K}$）经过节流。它的温度怎样变化？",
    ),
    k: "warm",
    reason: t(
      "$800\\ \\mathrm{K}$ is above $620\\ \\mathrm{K}$, so even nitrogen warms.",
      "$800\\ \\mathrm{K}$ 高于 $620\\ \\mathrm{K}$，所以连氮气也会升温。",
    ),
  },
  {
    q: t(
      "A van der Waals gas at temperature $T$ has $\\frac{2a}{RT} < b$. It is throttled at low density. What happens to its temperature?",
      "某范德瓦耳斯气体在温度 $T$ 时 $\\frac{2a}{RT} < b$。它在低密度下节流。它的温度怎样变化？",
    ),
    k: "warm",
    reason: t(
      "Then $\\mu_{JT} = \\frac{1}{C_P}\\left(\\frac{2a}{RT} - b\\right) < 0$: the pressure falls, so the temperature rises.",
      "这时 $\\mu_{JT} = \\frac{1}{C_P}\\left(\\frac{2a}{RT} - b\\right) < 0$：压强下降，温度升高。",
    ),
  },
  {
    q: t(
      "A van der Waals gas at temperature $T$ has $\\frac{2a}{RT} > b$. It is throttled at low density. What happens to its temperature?",
      "某范德瓦耳斯气体在温度 $T$ 时 $\\frac{2a}{RT} > b$。它在低密度下节流。它的温度怎样变化？",
    ),
    k: "cool",
    reason: t("Then $\\mu_{JT} > 0$: the pressure falls, so the temperature falls too.", "这时 $\\mu_{JT} > 0$：压强下降，温度也下降。"),
  },
  {
    q: t(
      "A gas of hard spheres with no attraction at all ($a = 0$) is throttled. What happens to its temperature?",
      "完全没有吸引（$a = 0$）的硬球气体经过节流。它的温度怎样变化？",
    ),
    k: "warm",
    reason: t(
      "With $a = 0$, $\\mu_{JT} = -\\frac{b}{C_P} < 0$ at every temperature: it always warms.",
      "$a = 0$ 时 $\\mu_{JT} = -\\frac{b}{C_P} < 0$，在任何温度下都成立：它总是升温。",
    ),
  },
];

const coolOrWarmKP: KnowledgePointDef = {
  id: "cooling-or-warming-on-throttling",
  title: t("Cooling or warming on throttling", "节流时降温还是升温"),
  explanation: t(
    `Whether a throttled gas cools or warms depends only on which side of its inversion temperature it starts:

| start | $\\mu_{JT}$ | as the pressure falls |
| :--- | :--- | :--- |
| $T < T_{\\text{inv}}$ | positive | the gas **cools** |
| $T > T_{\\text{inv}}$ | negative | the gas **warms** |

This is how air and nitrogen are liquefied (the Linde process), and why hydrogen and helium, whose inversion temperatures lie far below room temperature, must first be precooled.

> **Watch out.** Expanding through a valve is not an adiabatic expansion against a piston: no work is taken out, so an ideal gas would not cool at all.`,
    `节流时气体降温还是升温，只取决于它的初始温度在转变温度的哪一侧：

| 初态 | $\\mu_{JT}$ | 压强下降时 |
| :--- | :--- | :--- |
| $T < T_{\\text{inv}}$ | 正 | 气体**降温** |
| $T > T_{\\text{inv}}$ | 负 | 气体**升温** |

空气和氮气就是这样液化的（林德法）；氢和氦的转变温度远低于室温，所以必须先预冷。

> **注意。** 经阀门膨胀不同于推动活塞的绝热膨胀：没有对外做功，理想气体根本不会降温。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      coolOrWarmCats,
      coolOrWarmCases,
      t(
        "Compare the starting temperature with the inversion temperature: below it the gas cools.",
        "比较初始温度与转变温度：低于转变温度时气体降温。",
      ),
    ),
};

/** jouleThomsonEffect teaches the temperature change of a throttled van der Waals gas, its inversion temperature, and when throttling cools or warms. */
export const jouleThomsonEffect: TopicDef = {
  id: "joule-thomson-effect",
  title: t("The Joule–Thomson Effect", "焦耳–汤姆孙效应"),
  summary: t(
    "Find the temperature change of a throttled van der Waals gas from $\\mu_{JT} \\approx (2a/RT - b)/C_P$, its inversion temperature $2a/Rb$, and tell whether throttling cools or warms a gas.",
    "由 $\\mu_{JT} \\approx (2a/RT - b)/C_P$ 求范德瓦耳斯气体节流时的温度变化，求转变温度 $2a/Rb$，判断节流使气体降温还是升温。",
  ),
  strand: "thermal",
  prerequisites: ["van-der-waals-gas", "rankine-cycle-and-steam-engines"],
  encompasses: [],
  intro: t(
    `Let air out of a bicycle tyre and the valve feels cold. Open a carbon dioxide extinguisher and snow comes out. Yet hydrogen leaking from a tank gets warmer.

All are cases of throttling: a gas forced from high pressure to low through a narrow opening, keeping its enthalpy. For an ideal gas nothing would happen. For a real gas the attraction between molecules and their size pull in opposite directions, and which one wins depends on the temperature.

The van der Waals equation turns this into numbers: how much a gas cools, and the inversion temperature above which it warms instead. The same numbers explain how air, hydrogen and helium are liquefied.`,
    `给自行车轮胎放气，气门会变冷；打开二氧化碳灭火器，会喷出雪来。可是氢气从罐中泄漏时却会变热。

这些都是节流：气体保持焓不变，从高压经狭窄通道流向低压。对理想气体什么也不会发生。对实际气体，分子间的吸引和分子本身的大小作用相反，谁占优取决于温度。

范德瓦耳斯方程把这一点变成数字：气体降温多少，以及高于哪个转变温度时它反而升温。同样的数字解释了空气、氢和氦是怎样液化的。`,
  ),
  knowledgePoints: [jtCoefficientKP, inversionKP, coolOrWarmKP],
};

// Fuel cells and batteries

/** F is the Faraday constant in C/mol. */
const F = 96500;
const FTex = "F = 96\\,500\\ \\mathrm{C/mol}";

/** reactions are a cell's names, its reaction in LaTeX, ΔH and ΔG in kJ per mole of reaction at 298 K, and the electrons transferred, n. */
const reactions = {
  h2l: ["a hydrogen fuel cell", "氢燃料电池", "\\mathrm{H_2 + \\tfrac{1}{2}O_2 \\to H_2O\\,(l)}", -285.8, -237.1, 2],
  h2g: [
    "a hot hydrogen fuel cell, whose water leaves as vapour",
    "生成水蒸气的高温氢燃料电池",
    "\\mathrm{H_2 + \\tfrac{1}{2}O_2 \\to H_2O\\,(g)}",
    -241.8,
    -228.6,
    2,
  ],
  ch4: ["a methane fuel cell", "甲烷燃料电池", "\\mathrm{CH_4 + 2O_2 \\to CO_2 + 2H_2O\\,(l)}", -890.3, -818.0, 8],
  meoh: [
    "a direct methanol fuel cell",
    "直接甲醇燃料电池",
    "\\mathrm{CH_3OH + \\tfrac{3}{2}O_2 \\to CO_2 + 2H_2O\\,(l)}",
    -726.0,
    -702.0,
    6,
  ],
  co: ["a carbon monoxide fuel cell", "一氧化碳燃料电池", "\\mathrm{CO + \\tfrac{1}{2}O_2 \\to CO_2}", -283.0, -257.2, 2],
  pb: ["a lead–acid cell", "铅酸电池", "\\mathrm{Pb + PbO_2 + 4H^+ + 2SO_4^{2-} \\to 2PbSO_4 + 2H_2O}", -315.9, -393.9, 2],
  dan: ["a Daniell cell", "丹尼尔电池", "\\mathrm{Zn + Cu^{2+} \\to Zn^{2+} + Cu}", -218.7, -212.3, 2],
} as const;
type Reaction = keyof typeof reactions;

/** cell gives the numbers of a reaction, with ΔS in J/K at 298 K found from ΔH and ΔG. */
const cell = (r: Reaction) => {
  const [en, zh, eq, dH, dG, n] = reactions[r];
  return { en, zh, eq, dH, dG, n, dS: ((dH - dG) * 1000) / 298 };
};

/** voltages are a reaction and whether the voltage is asked from ΔG ("E") or ΔG from the voltage ("G"). */
const voltages: readonly (readonly [Reaction, "E" | "G"])[] = [
  ["h2l", "E"],
  ["ch4", "E"],
  ["meoh", "E"],
  ["pb", "E"],
  ["dan", "E"],
  ["co", "E"],
  ["h2g", "E"],
  ["h2l", "G"],
  ["pb", "G"],
  ["dan", "G"],
  ["ch4", "G"],
  ["meoh", "G"],
];

const cellVoltageKP: KnowledgePointDef = {
  id: "voltage-from-gibbs-free-energy",
  title: t("The voltage of a cell from the Gibbs free energy", "由吉布斯自由能求电池电压"),
  explanation: t(
    `A fuel cell or battery turns the Gibbs free energy of a reaction straight into electrical work, without burning anything. At constant $T$ and $P$ the most electrical work one mole of reaction can give is $-\\Delta G$. If the reaction moves $n$ moles of electrons through a voltage $\\mathcal{E}$, that work is $nF\\mathcal{E}$, so

$$\\mathcal{E} = \\frac{-\\Delta G}{nF},$$

where $F = N_A e = 96\\,500\\ \\mathrm{C/mol}$ is the Faraday constant. This is the cell's voltage with no current drawn; a real cell under load gives a little less.

> **Watch out.** Convert $\\Delta G$ from kJ to J, and count $n$ per mole of the reaction **as written**: methane gives up 8 electrons per molecule.`,
    `燃料电池或蓄电池把反应的吉布斯自由能直接变成电功，而不需要燃烧。在恒温恒压下，一摩尔反应最多能提供的电功是 $-\\Delta G$。若反应让 $n$ 摩尔电子通过电压 $\\mathcal{E}$，电功为 $nF\\mathcal{E}$，所以

$$\\mathcal{E} = \\frac{-\\Delta G}{nF},$$

其中 $F = N_A e = 96\\,500\\ \\mathrm{C/mol}$ 是法拉第常量。这是不取电流时的电池电压；实际电池带负载时略低。

> **注意。** $\\Delta G$ 要从 kJ 换成 J；$n$ 按**所写的**一摩尔反应计数：每个甲烷分子交出 8 个电子。`,
  ),
  generate(rng) {
    const [r, form] = rng.cycle(voltages);
    const { en, zh, eq, dG, n } = cell(r);
    const E = (-dG * 1000) / (n * F);
    const askE = form === "E";
    const Et = E.toFixed(3);
    return askE
      ? ask(
          t(
            `In ${en} the reaction is $${eq}$, with $\\Delta G = ${dG}\\ \\mathrm{kJ}$ per mole of reaction at $298\\ \\mathrm{K}$, and $n = ${n}$ electrons move per reaction. What is the cell's voltage with no current drawn? ($${FTex}$)`,
            `${zh}中的反应为 $${eq}$，$298\\ \\mathrm{K}$ 时每摩尔反应 $\\Delta G = ${dG}\\ \\mathrm{kJ}$，每次反应转移 $n = ${n}$ 个电子。不取电流时电池的电压是多少？（$${FTex}$）`,
          ),
          E,
          "V",
          [
            slip((-dG * 1000) / F, t(`Divide by $n = ${n}$ as well as by $F$.`, `除以 $F$ 的同时还要除以 $n = ${n}$。`)),
            slip((-dG * 1000 * n) / F, t("Divide by $n$; don't multiply.", "要除以 $n$，不是乘以。")),
            slip(-dG / (n * F), t("Convert kJ to J before dividing.", "相除之前要把 kJ 换成 J。")),
          ],
          withCheck(
            t(
              `The electrical work per mole of reaction is $-\\Delta G = nF\\mathcal{E}$, so

$$\\mathcal{E} = \\frac{-\\Delta G}{nF} = \\frac{${s(-dG * 1000, 4)}}{${n} \\times 96\\,500} \\approx ${sq(E, "V")}.$$`,
              `每摩尔反应的电功 $-\\Delta G = nF\\mathcal{E}$，所以

$$\\mathcal{E} = \\frac{-\\Delta G}{nF} = \\frac{${s(-dG * 1000, 4)}}{${n} \\times 96\\,500} \\approx ${sq(E, "V")}.$$`,
            ),
            t(
              "Chemical cells give one or two volts each, which is why batteries are stacked in series for higher voltages. ✓",
              "化学电池每节只有一两伏，所以要得到更高电压就把电池串联起来。✓",
            ),
          ),
        )
      : ask(
          t(
            `In ${en} the reaction is $${eq}$, with $n = ${n}$ electrons per reaction, and the voltage with no current drawn is $${Et}\\ \\mathrm{V}$. What is $-\\Delta G$, the most electrical work per mole of reaction? ($${FTex}$)`,
            `${zh}中的反应为 $${eq}$，每次反应转移 $n = ${n}$ 个电子，不取电流时电压为 $${Et}\\ \\mathrm{V}$。每摩尔反应最多能提供的电功 $-\\Delta G$ 是多少？（$${FTex}$）`,
          ),
          (n * F * Number(Et)) / 1000,
          "kJ",
          [
            slip(
              (F * Number(Et)) / 1000,
              t(`Multiply by $n = ${n}$: each reaction moves ${n} electrons.`, `要乘以 $n = ${n}$：每次反应转移 ${n} 个电子。`),
            ),
            slip(
              (n * F * Number(Et)) / 1e6,
              t(
                "$nF\\mathcal{E}$ comes out in joules: divide by 1000 for kJ, not by a million.",
                "$nF\\mathcal{E}$ 的单位是焦：换成 kJ 要除以 1000，不是一百万。",
              ),
            ),
          ],
          withCheck(
            t(
              `The work is the charge moved times the voltage: $nF$ coulombs per mole of reaction through $\\mathcal{E}$.

$$-\\Delta G = nF\\mathcal{E} = ${n} \\times 96\\,500 \\times ${Et} \\approx ${s((n * F * Number(Et)) / 1000)}\\ \\mathrm{kJ}.$$`,
              `电功等于转移的电量乘以电压：每摩尔反应转移 $nF$ 库仑，通过电压 $\\mathcal{E}$。

$$-\\Delta G = nF\\mathcal{E} = ${n} \\times 96\\,500 \\times ${Et} \\approx ${s((n * F * Number(Et)) / 1000)}\\ \\mathrm{kJ}.$$`,
            ),
            t(
              `Tables give $\\Delta G = ${dG}\\ \\mathrm{kJ}$ for this reaction, the same to rounding. ✓`,
              `数据表给出这个反应 $\\Delta G = ${dG}\\ \\mathrm{kJ}$，在舍入范围内相同。✓`,
            ),
          ),
        );
  },
};

/** efficiencies are a reaction and whether the efficiency ("eta") or the heat given out per mole of reaction ("Q") is asked. */
const efficiencies: readonly (readonly [Reaction, "eta" | "Q"])[] = [
  ["h2l", "eta"],
  ["h2g", "eta"],
  ["ch4", "eta"],
  ["meoh", "eta"],
  ["co", "eta"],
  ["dan", "eta"],
  ["h2l", "Q"],
  ["h2g", "Q"],
  ["ch4", "Q"],
  ["meoh", "Q"],
  ["co", "Q"],
  ["dan", "Q"],
];

const fuelCellEfficiencyKP: KnowledgePointDef = {
  id: "efficiency-of-a-fuel-cell",
  title: t("The efficiency of a fuel cell", "燃料电池的效率"),
  explanation: t(
    `Burning a fuel releases the enthalpy $-\\Delta H$ as heat. A fuel cell running slowly and reversibly turns $-\\Delta G$ of it into electrical work, and the rest, $T\\,\\Delta S$, must leave as heat, because the products have less entropy than the reactants. So the most efficiency it can reach is

$$\\eta_{\\max} = \\frac{\\Delta G}{\\Delta H},\\qquad Q_{\\text{out}} = \\Delta G - \\Delta H = -T\\,\\Delta S.$$

For hydrogen with liquid water as product this is $83\\%$, far above a heat engine's Carnot limit at the same temperatures; the cell is not a heat engine.

> **Watch out.** The heat given out is the **difference** of the two, not $-\\Delta H$; and both $\\Delta H$ and $\\Delta G$ are negative, so their ratio is positive.`,
    `燃料燃烧时以热的形式放出焓 $-\\Delta H$。燃料电池缓慢可逆地运行时，把其中的 $-\\Delta G$ 变成电功，其余的 $T\\,\\Delta S$ 必须以热的形式排出，因为生成物的熵比反应物小。所以它最高能达到的效率是

$$\\eta_{\\max} = \\frac{\\Delta G}{\\Delta H},\\qquad Q_{\\text{放}} = \\Delta G - \\Delta H = -T\\,\\Delta S.$$

对生成液态水的氢燃料电池，这个值是 $83\\%$，远高于同样温度下热机的卡诺极限；燃料电池不是热机。

> **注意。** 放出的热量是两者之**差**，不是 $-\\Delta H$；$\\Delta H$ 和 $\\Delta G$ 都是负的，所以它们的比值为正。`,
  ),
  generate(rng) {
    const [r, form] = rng.cycle(efficiencies);
    const { en, zh, eq, dH, dG } = cell(r);
    const eta = (dG / dH) * 100;
    const Qout = dG - dH;
    const isEta = form === "eta";
    const given = t(
      `In ${en}, $${eq}$, with $\\Delta H = ${dH}\\ \\mathrm{kJ}$ and $\\Delta G = ${dG}\\ \\mathrm{kJ}$ per mole of reaction at $298\\ \\mathrm{K}$.`,
      `${zh}中的反应为 $${eq}$，$298\\ \\mathrm{K}$ 时每摩尔反应 $\\Delta H = ${dH}\\ \\mathrm{kJ}$，$\\Delta G = ${dG}\\ \\mathrm{kJ}$。`,
    );
    return isEta
      ? ask(
          t(
            `${given.en} What is the most efficiency the cell can reach, as electrical work over the enthalpy released?`,
            `${given["zh-CN"]}以电功与放出的焓之比计，电池最高能达到的效率是多少？`,
          ),
          eta,
          "%",
          [
            slip(
              (dH / dG) * 100,
              t(
                "Efficiency is work over enthalpy, $\\frac{\\Delta G}{\\Delta H}$, which is below 100%.",
                "效率是电功除以焓，$\\frac{\\Delta G}{\\Delta H}$，小于 100%。",
              ),
            ),
            slip(((dH - dG) / dH) * 100, t("That is the fraction lost as heat.", "那是以热的形式损失的比例。")),
          ],
          withCheck(
            t(
              `The work is $-\\Delta G$ and the enthalpy released is $-\\Delta H$:

$$\\eta_{\\max} = \\frac{\\Delta G}{\\Delta H} = \\frac{${dG}}{${dH}} \\approx ${s(eta)}\\%.$$`,
              `电功为 $-\\Delta G$，放出的焓为 $-\\Delta H$：

$$\\eta_{\\max} = \\frac{\\Delta G}{\\Delta H} = \\frac{${dG}}{${dH}} \\approx ${s(eta)}\\%.$$`,
            ),
            t(
              "The rest, $\\Delta G - \\Delta H$, leaves as heat because the entropy falls; the efficiency is below 100%, as it must be. ✓",
              "其余的 $\\Delta G - \\Delta H$ 因熵减小而以热的形式排出；效率低于 100%，理应如此。✓",
            ),
          ),
        )
      : ask(
          t(
            `${given.en} Running slowly and reversibly, how much heat does it give out per mole of reaction?`,
            `${given["zh-CN"]}缓慢可逆地运行时，每摩尔反应放出多少热量？`,
          ),
          Qout,
          "kJ",
          [
            slip(
              -dH,
              t(
                "Not all the enthalpy becomes heat: $-\\Delta G$ of it becomes electrical work.",
                "焓并不全部变成热：其中 $-\\Delta G$ 变成了电功。",
              ),
            ),
            slip(-dG, t("That is the electrical work, not the heat.", "那是电功，不是热量。")),
          ],
          withCheck(
            t(
              `Of the enthalpy $-\\Delta H = ${s(-dH, 4)}\\ \\mathrm{kJ}$ released, $-\\Delta G = ${s(-dG, 4)}\\ \\mathrm{kJ}$ becomes electrical work. The rest is heat:

$$Q_{\\text{out}} = \\Delta G - \\Delta H = ${dG} - (${dH}) \\approx ${sq(Qout, "kJ")}.$$`,
              `放出的焓 $-\\Delta H = ${s(-dH, 4)}\\ \\mathrm{kJ}$ 中，$-\\Delta G = ${s(-dG, 4)}\\ \\mathrm{kJ}$ 变成电功，其余是热量：

$$Q_{\\text{放}} = \\Delta G - \\Delta H = ${dG} - (${dH}) \\approx ${sq(Qout, "kJ")}.$$`,
            ),
            t(
              `It equals $-T\\,\\Delta S = 298 \\times ${s(-cell(r).dS)}\\ \\mathrm{J/K}$, the entropy the products lack. ✓`,
              `它等于 $-T\\,\\Delta S = 298 \\times ${s(-cell(r).dS)}\\ \\mathrm{J/K}$，即生成物比反应物少的熵。✓`,
            ),
          ),
        );
  },
};

/** warmings are a reaction and the cell's new temperature in K. */
const warmings: readonly (readonly [Reaction, number])[] = [
  ["h2l", 348],
  ["h2l", 358],
  ["h2g", 398],
  ["h2g", 473],
  ["ch4", 348],
  ["ch4", 323],
  ["meoh", 343],
  ["meoh", 363],
  ["co", 398],
  ["pb", 318],
  ["pb", 278],
  ["dan", 318],
];

const cellTemperatureKP: KnowledgePointDef = {
  id: "voltage-of-a-cell-at-another-temperature",
  title: t("The voltage of a cell at another temperature", "电池在另一温度下的电压"),
  explanation: t(
    `Since $\\left(\\frac{\\partial G}{\\partial T}\\right)_P = -S$, the voltage $\\mathcal{E} = -\\frac{\\Delta G}{nF}$ changes with temperature at the rate

$$\\frac{d\\mathcal{E}}{dT} = \\frac{\\Delta S}{nF}.$$

Over tens of kelvin $\\Delta S$ hardly changes, so $\\mathcal{E}(T) \\approx \\mathcal{E}(298\\ \\mathrm{K}) + \\frac{\\Delta S}{nF}(T - 298\\ \\mathrm{K})$. A reaction that lowers the entropy, such as hydrogen and oxygen making water, gives **less** voltage when hot; the lead–acid reaction raises the entropy, so it absorbs heat as it runs and its voltage rises with temperature.

> **Watch out.** The sign of $\\Delta S$ fixes the direction: do not add a fall in voltage as a rise.`,
    `由于 $\\left(\\frac{\\partial G}{\\partial T}\\right)_P = -S$，电压 $\\mathcal{E} = -\\frac{\\Delta G}{nF}$ 随温度变化的快慢为

$$\\frac{d\\mathcal{E}}{dT} = \\frac{\\Delta S}{nF}.$$

在几十开的范围内 $\\Delta S$ 几乎不变，所以 $\\mathcal{E}(T) \\approx \\mathcal{E}(298\\ \\mathrm{K}) + \\frac{\\Delta S}{nF}(T - 298\\ \\mathrm{K})$。使熵减小的反应，例如氢和氧生成水，在高温下电压**更低**；铅酸电池的反应使熵增大，所以它运行时吸收热量，电压随温度升高。

> **注意。** $\\Delta S$ 的正负决定方向：不要把电压的下降当作上升。`,
  ),
  generate(rng) {
    const [r, T] = rng.cycle(warmings);
    const { en, zh, eq, dG, n } = cell(r);
    const dS = Math.round(cell(r).dS * 10) / 10;
    const E0 = Number(((-dG * 1000) / (n * F)).toFixed(3));
    const slope = dS / (n * F);
    const E = E0 + slope * (T - 298);
    return ask(
      t(
        `In ${en}, $${eq}$, the voltage at $298\\ \\mathrm{K}$ is $${E0.toFixed(3)}\\ \\mathrm{V}$, with $n = ${n}$ and $\\Delta S = ${dS}\\ \\mathrm{J/K}$ per mole of reaction. Taking $\\Delta S$ as constant, what is its voltage at $${T}\\ \\mathrm{K}$? ($${FTex}$)`,
        `${zh}中的反应为 $${eq}$，$298\\ \\mathrm{K}$ 时电压为 $${E0.toFixed(3)}\\ \\mathrm{V}$，$n = ${n}$，每摩尔反应 $\\Delta S = ${dS}\\ \\mathrm{J/K}$。把 $\\Delta S$ 看作常量，它在 $${T}\\ \\mathrm{K}$ 时的电压是多少？（$${FTex}$）`,
      ),
      E,
      "V",
      [
        slip(
          E0 - slope * (T - 298),
          t(
            `$\\frac{d\\mathcal{E}}{dT} = +\\frac{\\Delta S}{nF}$: with $\\Delta S ${dS < 0 ? "< 0" : "> 0"}$ the voltage ${dS < 0 ? "falls" : "rises"}.`,
            `$\\frac{d\\mathcal{E}}{dT} = +\\frac{\\Delta S}{nF}$：$\\Delta S ${dS < 0 ? "< 0" : "> 0"}$，电压${dS < 0 ? "下降" : "上升"}。`,
          ),
        ),
        slip(E0 + (dS / F) * (T - 298), t(`Divide by $n = ${n}$ too.`, `还要除以 $n = ${n}$。`)),
        slip(
          E0 + slope * T,
          t(
            "Multiply by the change of temperature, $T - 298\\ \\mathrm{K}$, not by $T$.",
            "要乘以温度的变化 $T - 298\\ \\mathrm{K}$，不是 $T$。",
          ),
        ),
      ],
      withCheck(
        t(
          `The voltage changes at $\\frac{\\Delta S}{nF} = \\frac{${dS}}{${n} \\times 96\\,500} \\approx ${s(slope)}\\ \\mathrm{V/K}$. Over $${T - 298}\\ \\mathrm{K}$:

$$\\mathcal{E} \\approx ${E0.toFixed(3)} + (${s(slope)}) \\times (${T - 298}) \\approx ${sq(E, "V", 4)}.$$`,
          `电压的变化率为 $\\frac{\\Delta S}{nF} = \\frac{${dS}}{${n} \\times 96\\,500} \\approx ${s(slope)}\\ \\mathrm{V/K}$。温度变化 $${T - 298}\\ \\mathrm{K}$：

$$\\mathcal{E} \\approx ${E0.toFixed(3)} + (${s(slope)}) \\times (${T - 298}) \\approx ${sq(E, "V", 4)}.$$`,
        ),
        t(
          `${(dS < 0) === (T > 298) ? "The voltage is lower" : "The voltage is higher"}, as the sign of $\\Delta S$ and of $T - 298\\ \\mathrm{K}$ say; the change is a few hundredths of a volt at most. ✓`,
          `电压${(dS < 0) === (T > 298) ? "变低" : "变高"}，与 $\\Delta S$ 和 $T - 298\\ \\mathrm{K}$ 的正负一致；变化最多几百分之一伏。✓`,
        ),
      ),
      4,
    );
  },
};

/** fuelCellsAndBatteries teaches the voltage of a cell from ΔG, the most efficiency of a fuel cell and the heat it gives out, and how a cell's voltage changes with temperature. */
export const fuelCellsAndBatteries: TopicDef = {
  id: "fuel-cells-and-batteries",
  title: t("Fuel Cells and Batteries", "燃料电池与蓄电池"),
  summary: t(
    "Find a cell's voltage $-\\Delta G/nF$, the most efficiency $\\Delta G/\\Delta H$ of a fuel cell and the heat it gives out, and the change of voltage with temperature $\\Delta S/nF$.",
    "求电池电压 $-\\Delta G/nF$、燃料电池的最高效率 $\\Delta G/\\Delta H$ 和它放出的热量，以及电压随温度的变化率 $\\Delta S/nF$。",
  ),
  strand: "thermal",
  prerequisites: ["helmholtz-and-gibbs-free-energies"],
  encompasses: [],
  intro: t(
    `A power station burns fuel, makes steam and runs a turbine, and the second law caps its efficiency at the Carnot limit. A fuel cell takes a different road: it lets hydrogen and oxygen react on two electrodes, sending the electrons round an outside circuit.

No heat engine is involved, so Carnot's limit does not apply. What caps the electrical work is the Gibbs free energy of the reaction, and what must still leave as heat is the entropy the products lack, times the temperature.

The same accounting gives the voltage of every battery, from a car's lead–acid cell to the Daniell cell of the school laboratory, and tells how that voltage drifts as the cell warms.`,
    `发电厂燃烧燃料，产生蒸汽，推动汽轮机，热力学第二定律把它的效率限制在卡诺极限以内。燃料电池走的是另一条路：让氢和氧在两个电极上反应，使电子经外电路流动。

这里没有热机，所以卡诺极限不适用。限制电功的是反应的吉布斯自由能，而仍须以热的形式排出的，是生成物所缺的熵乘以温度。

同样的计算给出每种电池的电压，从汽车的铅酸电池到学校实验室的丹尼尔电池，并说明电池变热时电压怎样漂移。`,
  ),
  knowledgePoints: [cellVoltageKP, fuelCellEfficiencyKP, cellTemperatureKP],
};

// The exponential atmosphere

/** worlds are a planet's or moon's names, the gas of its atmosphere, the gas's molar mass in kg/mol, the temperature in K, and the gravity in m/s². */
const worlds = [
  ["the Earth", "地球", "air", "空气", 0.029, 288, 9.8],
  ["Mars", "火星", "carbon dioxide", "二氧化碳", 0.044, 210, 3.71],
  ["Venus, high above the clouds", "金星云层以上", "carbon dioxide", "二氧化碳", 0.044, 240, 8.87],
  ["Titan", "土卫六", "nitrogen", "氮气", 0.028, 94, 1.35],
  ["Jupiter, near the cloud tops", "木星云顶附近", "hydrogen and helium", "氢和氦", 0.0023, 165, 24.8],
  ["the Earth's stratosphere", "地球平流层", "air", "空气", 0.029, 220, 9.8],
  ["Neptune, near the cloud tops", "海王星云顶附近", "hydrogen and helium", "氢和氦", 0.0023, 72, 11.2],
  ["Pluto", "冥王星", "nitrogen", "氮气", 0.028, 40, 0.62],
  ["Triton", "海卫一", "nitrogen", "氮气", 0.028, 38, 0.78],
  ["the Earth, on a hot day", "炎热天气下的地球", "air", "空气", 0.029, 310, 9.8],
  ["Saturn, near the cloud tops", "土星云顶附近", "hydrogen and helium", "氢和氦", 0.0023, 134, 10.4],
  ["Uranus, near the cloud tops", "天王星云顶附近", "hydrogen and helium", "氢和氦", 0.0023, 76, 8.7],
] as const;

const scaleHeightKP: KnowledgePointDef = {
  id: "scale-height-of-an-atmosphere",
  title: t("The scale height of an atmosphere", "大气的标高"),
  explanation: t(
    `In an atmosphere at one temperature $T$, a molecule of mass $m$ at height $z$ has potential energy $mgz$. By the Boltzmann factor the number of molecules per unit volume, and so the pressure, falls off as

$$P(z) = P(0)\\,e^{-mgz/kT} = P(0)\\,e^{-z/H},\\qquad H = \\frac{kT}{mg} = \\frac{RT}{Mg},$$

where $M$ is the molar mass. The **scale height** $H$ is the climb over which the pressure falls by a factor $e$. A warm atmosphere, a light gas or weak gravity all stretch it.

> **Watch out.** Use the molar mass in **kilograms** per mole: air is $0.029\\ \\mathrm{kg/mol}$, not $29$.`,
    `在温度处处为 $T$ 的大气中，质量为 $m$ 的分子在高度 $z$ 处的势能为 $mgz$。由玻尔兹曼因子，单位体积内的分子数，从而压强，随高度衰减为

$$P(z) = P(0)\\,e^{-mgz/kT} = P(0)\\,e^{-z/H},\\qquad H = \\frac{kT}{mg} = \\frac{RT}{Mg},$$

其中 $M$ 是摩尔质量。**标高** $H$ 是压强减小为 $\\frac{1}{e}$ 所需升高的高度。大气越热、气体越轻、重力越弱，标高越大。

> **注意。** 摩尔质量要用**千克**每摩尔：空气是 $0.029\\ \\mathrm{kg/mol}$，不是 $29$。`,
  ),
  generate(rng) {
    const [en, zh, gEn, gZh, M, T, g] = rng.cycle(worlds);
    const H = (R * T) / (M * g) / 1000;
    return ask(
      t(
        `The atmosphere of ${en} is mostly ${gEn}, of molar mass $${M}\\ \\mathrm{kg/mol}$, at about $${T}\\ \\mathrm{K}$, and the gravity there is $${g}\\ \\mathrm{m/s^2}$. Treating the atmosphere as isothermal, what is its scale height? ($${RTex}$)`,
        `${zh}的大气主要是${gZh}，摩尔质量为 $${M}\\ \\mathrm{kg/mol}$，温度约 $${T}\\ \\mathrm{K}$，那里的重力加速度为 $${g}\\ \\mathrm{m/s^2}$。把大气看作等温的，它的标高是多少？（$${RTex}$）`,
      ),
      H,
      "km",
      [
        slip(H / 1000, t("Use the molar mass in kg/mol, not g/mol.", "摩尔质量要用 kg/mol，不是 g/mol。")),
        slip(
          (M * g) / (R * T) / 1000,
          t("The scale height is $\\frac{RT}{Mg}$, not its inverse.", "标高是 $\\frac{RT}{Mg}$，不是它的倒数。"),
        ),
        slip((R * T * g) / M / 1000, t("Divide by $g$; don't multiply.", "要除以 $g$，不是乘以。")),
      ],
      withCheck(
        t(
          `The pressure falls as $e^{-Mgz/RT}$, so the scale height is

$$H = \\frac{RT}{Mg} = \\frac{8.31 \\times ${T}}{${M} \\times ${g}} \\approx ${s(H * 1000)}\\ \\mathrm{m} \\approx ${sq(H, "km")}.$$`,
          `压强按 $e^{-Mgz/RT}$ 衰减，所以标高为

$$H = \\frac{RT}{Mg} = \\frac{8.31 \\times ${T}}{${M} \\times ${g}} \\approx ${s(H * 1000)}\\ \\mathrm{m} \\approx ${sq(H, "km")}.$$`,
        ),
        t(
          "The units work out: $\\frac{\\mathrm{J/mol}}{\\mathrm{kg/mol} \\cdot \\mathrm{m/s^2}} = \\mathrm{m}$. Planetary atmospheres have scale heights of a few to a few tens of kilometres; the Earth's is about $8\\ \\mathrm{km}$. ✓",
          "单位正确：$\\frac{\\mathrm{J/mol}}{\\mathrm{kg/mol} \\cdot \\mathrm{m/s^2}} = \\mathrm{m}$。行星大气的标高在几千米到几十千米之间；地球约 $8\\ \\mathrm{km}$。✓",
        ),
      ),
    );
  },
};

/** heights are a place's names, its height in m, a temperature in K, and whether the pressure or the height is asked. */
const heights = [
  ["the summit of Everest", "珠穆朗玛峰顶", 8850, 250, "P"],
  ["Lhasa", "拉萨", 3650, 280, "P"],
  ["the summit of Mont Blanc", "勃朗峰顶", 4810, 260, "P"],
  ["a jet airliner at cruising height", "巡航高度的喷气客机", 11000, 230, "P"],
  ["Denver", "丹佛", 1610, 288, "P"],
  ["the summit of Kilimanjaro", "乞力马扎罗山顶", 5895, 260, "P"],
  ["a weather balloon", "探空气球", 0, 250, "z50"],
  ["a climber", "登山者", 0, 270, "z70"],
  ["an aircraft", "飞机", 0, 240, "z25"],
  ["a hiker", "徒步者", 0, 280, "z60"],
  ["a stratospheric balloon", "平流层气球", 0, 220, "z10"],
  ["a glider", "滑翔机", 0, 285, "z80"],
] as const;

const pressureAtHeightKP: KnowledgePointDef = {
  id: "pressure-at-a-height",
  title: t("Pressure at a height", "某高度处的气压"),
  explanation: t(
    `With the scale height $H = \\frac{RT}{Mg}$ known, the isothermal atmosphere gives

$$P(z) = P_0\\,e^{-z/H},\\qquad z = H\\ln\\frac{P_0}{P}.$$

The real atmosphere cools with height in the lowest ten kilometres, but using a mean temperature gives pressures within a few percent.

> **Watch out.** The fall is exponential, not linear: after two scale heights the pressure is $e^{-2} \\approx 14\\%$ of its value at the ground, not zero.`,
    `知道标高 $H = \\frac{RT}{Mg}$ 后，等温大气给出

$$P(z) = P_0\\,e^{-z/H},\\qquad z = H\\ln\\frac{P_0}{P}.$$

实际大气在最低的十千米内温度随高度降低，但用平均温度算出的气压误差只有百分之几。

> **注意。** 压强按指数减小，不是线性减小：升高两个标高后，压强是地面的 $e^{-2} \\approx 14\\%$，不是零。`,
  ),
  generate(rng) {
    const [en, zh, z, T, what] = rng.cycle(heights);
    const M = 0.029;
    const g = 9.8;
    const H = (R * T) / (M * g);
    const P0 = 101;
    const given = `$M = 0.029\\ \\mathrm{kg/mol}$, $g = 9.8\\ \\mathrm{m/s^2}$, $P_0 = 101\\ \\mathrm{kPa}$, $${RTex}$`;
    if (what === "P") {
      const P = P0 * Math.exp(-z / H);
      return ask(
        t(
          `Treat the air below ${en}, at height $${z}\\ \\mathrm{m}$, as isothermal at $${T}\\ \\mathrm{K}$. What is the air pressure there? (${given})`,
          `把${zh}（高度 $${z}\\ \\mathrm{m}$）以下的空气看作 $${T}\\ \\mathrm{K}$ 的等温大气。那里的气压是多少？（${given}）`,
        ),
        P,
        "kPa",
        [
          ...(z < H
            ? [slip(P0 * (1 - z / H), t("The fall is exponential, $e^{-z/H}$, not linear.", "压强按指数 $e^{-z/H}$ 减小，不是线性减小。"))]
            : []),
          slip(
            P0 * Math.exp(-z / (H * 1000)),
            t("Use $M$ in kg/mol: the scale height is a few kilometres, not thousands.", "$M$ 要用 kg/mol：标高是几千米，不是几千千米。"),
          ),
          slip(
            P0 * Math.exp(-z / H / 2),
            t("The exponent is $\\frac{Mgz}{RT}$, with no factor $\\frac{1}{2}$.", "指数是 $\\frac{Mgz}{RT}$，没有因子 $\\frac{1}{2}$。"),
          ),
        ],
        withCheck(
          t(
            `The scale height is $H = \\frac{RT}{Mg} = \\frac{8.31 \\times ${T}}{0.029 \\times 9.8} \\approx ${sq(H, "m")}$.

$$P = P_0\\,e^{-z/H} = 101 \\times e^{-${z}/${s(H)}} \\approx ${sq(P, "kPa")}.$$`,
            `标高 $H = \\frac{RT}{Mg} = \\frac{8.31 \\times ${T}}{0.029 \\times 9.8} \\approx ${sq(H, "m")}$。

$$P = P_0\\,e^{-z/H} = 101 \\times e^{-${z}/${s(H)}} \\approx ${sq(P, "kPa")}.$$`,
          ),
          t(
            "The pressure is below $101\\ \\mathrm{kPa}$ and falls by a factor $e$ for each scale height climbed. ✓",
            "压强低于 $101\\ \\mathrm{kPa}$，每升高一个标高减小为 $\\frac{1}{e}$。✓",
          ),
        ),
      );
    }
    const pct = Number(what.slice(1));
    const P = (P0 * pct) / 100;
    const zz = H * Math.log(P0 / P);
    return ask(
      t(
        `At what height does ${en} find the air pressure at $${pct}\\%$ of its value at sea level? Treat the air as isothermal at $${T}\\ \\mathrm{K}$. (${given})`,
        `${zh}在多高处气压为海平面的 $${pct}\\%$？把空气看作 $${T}\\ \\mathrm{K}$ 的等温大气。（${given}）`,
      ),
      zz,
      "m",
      [
        slip(H * (1 - pct / 100), t("Invert the exponential: $z = H\\ln\\frac{P_0}{P}$.", "要反解指数：$z = H\\ln\\frac{P_0}{P}$。")),
        slip(H * Math.log10(100 / pct), t("Use the natural logarithm, not $\\log_{10}$.", "要用自然对数，不是 $\\log_{10}$。")),
        slip(
          H * Math.log(pct / 100),
          t("$\\ln\\frac{P_0}{P}$ is positive; the height is above sea level.", "$\\ln\\frac{P_0}{P}$ 为正；高度在海平面以上。"),
        ),
      ],
      withCheck(
        t(
          `The scale height is $H = \\frac{RT}{Mg} \\approx ${sq(H, "m")}$. From $P = P_0 e^{-z/H}$,

$$z = H\\ln\\frac{P_0}{P} = ${s(H)} \\times \\ln\\frac{100}{${pct}} \\approx ${sq(zz, "m")}.$$`,
          `标高 $H = \\frac{RT}{Mg} \\approx ${sq(H, "m")}$。由 $P = P_0 e^{-z/H}$，

$$z = H\\ln\\frac{P_0}{P} = ${s(H)} \\times \\ln\\frac{100}{${pct}} \\approx ${sq(zz, "m")}.$$`,
        ),
        t(
          `Half the pressure lies about $0.69H$ up; ${pct < 50 ? "a smaller fraction lies higher" : "a larger fraction lies lower"}, as found. ✓`,
          `气压减半处约在 $0.69H$ 高；${pct < 50 ? "比例更小则更高" : "比例更大则更低"}，与结果一致。✓`,
        ),
      ),
    );
  },
};

/** separations are two gases' names and molar masses in kg/mol, a temperature in K, gravity in m/s² and a height in km. */
const separations = [
  ["oxygen", "氧气", 0.032, "nitrogen", "氮气", 0.028, 250, 9.8, 10],
  ["oxygen", "氧气", 0.032, "nitrogen", "氮气", 0.028, 250, 9.8, 50],
  ["argon", "氩气", 0.04, "nitrogen", "氮气", 0.028, 250, 9.8, 20],
  ["carbon dioxide", "二氧化碳", 0.044, "nitrogen", "氮气", 0.028, 250, 9.8, 30],
  ["nitrogen", "氮气", 0.028, "helium", "氦气", 0.004, 250, 9.8, 20],
  ["nitrogen", "氮气", 0.028, "hydrogen", "氢气", 0.002, 300, 9.8, 15],
  ["methane", "甲烷", 0.016, "hydrogen", "氢气", 0.002, 94, 1.35, 20],
  ["argon", "氩气", 0.04, "nitrogen", "氮气", 0.028, 94, 1.35, 40],
  ["oxygen", "氧气", 0.032, "nitrogen", "氮气", 0.028, 300, 9.8, 100],
  ["argon", "氩气", 0.04, "carbon dioxide", "二氧化碳", 0.044, 210, 3.71, 20],
  ["krypton", "氪气", 0.084, "argon", "氩气", 0.04, 250, 9.8, 10],
  ["nitrogen", "氮气", 0.028, "helium", "氦气", 0.004, 300, 9.8, 5],
] as const;

const gasSeparationKP: KnowledgePointDef = {
  id: "gases-sorting-by-mass",
  title: t("Gases sorting by mass", "气体按质量分层"),
  explanation: t(
    `If nothing stirs an atmosphere, each gas spreads with its own scale height $\\frac{RT}{M_ig}$. The ratio of the numbers of a heavy gas A and a light gas B therefore changes with height as

$$\\frac{n_A(z)/n_B(z)}{n_A(0)/n_B(0)} = e^{-(M_A - M_B)gz/RT}.$$

Above about $100\\ \\mathrm{km}$, where winds no longer mix the Earth's air, the heavier gases do thin out faster; below it, mixing keeps the proportions fixed. Perrin used the same law for tiny particles in water to count Avogadro's number.

> **Watch out.** Only the **difference** of the molar masses enters, and a value below 1 means the heavy gas grows rarer.`,
    `如果没有扰动，大气中每种气体按自己的标高 $\\frac{RT}{M_ig}$ 分布。所以重气体 A 与轻气体 B 的数密度之比随高度变化为

$$\\frac{n_A(z)/n_B(z)}{n_A(0)/n_B(0)} = e^{-(M_A - M_B)gz/RT}.$$

在地球上约 $100\\ \\mathrm{km}$ 以上，风不再把空气混匀，较重的气体确实更快变稀；在此以下，混合使比例保持不变。佩兰用同样的规律研究水中的微粒，测定了阿伏伽德罗常量。

> **注意。** 只有摩尔质量之**差**进入公式；小于 1 的值表示重气体变得更稀少。`,
  ),
  generate(rng) {
    const [aEn, aZh, Ma, bEn, bZh, Mb, T, g, zk] = rng.cycle(separations);
    const z = zk * 1000;
    const f = Math.exp(-((Ma - Mb) * g * z) / (R * T));
    return ask(
      t(
        `In an unmixed isothermal atmosphere at $${T}\\ \\mathrm{K}$ with $g = ${g}\\ \\mathrm{m/s^2}$, by what factor does the ratio of ${aEn} ($${Ma}\\ \\mathrm{kg/mol}$) to ${bEn} ($${Mb}\\ \\mathrm{kg/mol}$) change between the ground and $${zk}\\ \\mathrm{km}$ up? ($${RTex}$)`,
        `在未混合的 $${T}\\ \\mathrm{K}$ 等温大气中，$g = ${g}\\ \\mathrm{m/s^2}$。从地面到 $${zk}\\ \\mathrm{km}$ 高处，${aZh}（$${Ma}\\ \\mathrm{kg/mol}$）与${bZh}（$${Mb}\\ \\mathrm{kg/mol}$）的数密度之比变为原来的多少倍？（$${RTex}$）`,
      ),
      f,
      "",
      [
        slip(
          Math.exp(-(Ma * g * z) / (R * T)),
          t("Each gas falls off; the ratio depends on the **difference** $M_A - M_B$.", "两种气体都在变稀；比值取决于**差** $M_A - M_B$。"),
        ),
        slip(1 / f, t("The heavier gas thins out faster, so the factor is below 1.", "较重的气体变稀得更快，所以倍数小于 1。")),
        slip(Math.exp(-((Ma - Mb) * g * zk) / (R * T)), t("Convert the height to metres.", "高度要换算成米。")),
      ],
      withCheck(
        t(
          `The exponent is $\\frac{(M_A - M_B)gz}{RT} = \\frac{${s(Ma - Mb)} \\times ${g} \\times ${s(z)}}{8.31 \\times ${T}} \\approx ${s(((Ma - Mb) * g * z) / (R * T))}$.

$$\\text{factor} = e^{-${s(((Ma - Mb) * g * z) / (R * T))}} \\approx ${s(f)}.$$`,
          `指数为 $\\frac{(M_A - M_B)gz}{RT} = \\frac{${s(Ma - Mb)} \\times ${g} \\times ${s(z)}}{8.31 \\times ${T}} \\approx ${s(((Ma - Mb) * g * z) / (R * T))}$。

$$\\text{倍数} = e^{-${s(((Ma - Mb) * g * z) / (R * T))}} \\approx ${s(f)}.$$`,
        ),
        t(
          `The factor is below 1: the heavier ${aEn} becomes rarer relative to ${bEn} with height. ✓`,
          `倍数小于 1：随高度升高，较重的${aZh}相对${bZh}变得更稀少。✓`,
        ),
      ),
    );
  },
};

/** exponentialAtmosphere teaches the scale height of an isothermal atmosphere, the pressure at a height and the height of a given pressure, and how unmixed gases sort by mass. */
export const exponentialAtmosphere: TopicDef = {
  id: "exponential-atmosphere",
  title: t("The Exponential Atmosphere", "指数大气"),
  summary: t(
    "Apply the Boltzmann factor to molecules in gravity: the scale height $RT/Mg$, the pressure $P_0e^{-z/H}$ at a height and the height of a given pressure, and how unmixed gases sort by mass.",
    "把玻尔兹曼因子用于重力场中的分子：标高 $RT/Mg$，某高度处的压强 $P_0e^{-z/H}$ 和给定压强的高度，以及未混合的气体怎样按质量分层。",
  ),
  strand: "thermal",
  prerequisites: ["boltzmann-factor-and-partition-function"],
  encompasses: [],
  intro: t(
    `Why does the air thin out as you climb a mountain, and why does it not simply fall to the ground? Gravity pulls every molecule down; thermal motion scatters them up again.

The Boltzmann factor settles the contest. A molecule at height $z$ has extra energy $mgz$, so it is found there less often by the factor $e^{-mgz/kT}$. The density, and the pressure, fall off exponentially, by a factor $e$ for every scale height.

The same law gives the thin air on Everest, the deep hazy atmosphere of Titan, and, high above the Earth where winds no longer mix the air, the slow sorting of gases by mass.`,
    `登山时空气为什么越来越稀薄？它为什么不干脆落到地面上？重力把每个分子往下拉，热运动又把它们往上抛。

玻尔兹曼因子决定了这场竞争的结果。高度 $z$ 处的分子多出能量 $mgz$，因而在那里出现的概率要乘以因子 $e^{-mgz/kT}$。密度和压强随高度按指数减小，每升高一个标高减小为 $\\frac{1}{e}$。

同一规律解释了珠穆朗玛峰上稀薄的空气、土卫六深厚朦胧的大气，以及在地球高空风不再混合空气的地方，气体按质量缓慢分层。`,
  ),
  knowledgePoints: [scaleHeightKP, pressureAtHeightKP, gasSeparationKP],
};

// The Gibbs factor and adsorption

/** sites are a binding site's names, the binding energy ε and the chemical potential μ in eV, and the temperature in K. */
const sites = [
  ["a haemoglobin site binding oxygen in the lungs", "肺中与氧结合的血红蛋白位点", -0.7, -0.6, 310],
  ["a haemoglobin site binding oxygen in a working muscle", "工作肌肉中与氧结合的血红蛋白位点", -0.7, -0.66, 310],
  ["a site on a catalyst holding a hydrogen atom", "催化剂表面吸附氢原子的位点", -0.45, -0.5, 400],
  ["a site on charcoal holding a nitrogen molecule", "活性炭上吸附氮分子的位点", -0.2, -0.25, 77],
  ["a site on a metal surface holding a carbon monoxide molecule", "金属表面吸附一氧化碳分子的位点", -1.2, -1.0, 500],
  ["a site on a sensor holding a water molecule", "传感器上吸附水分子的位点", -0.45, -0.5, 300],
  ["a site on a zeolite holding a carbon dioxide molecule", "沸石上吸附二氧化碳分子的位点", -0.4, -0.35, 300],
  ["a site on glass holding an argon atom", "玻璃上吸附氩原子的位点", -0.1, -0.12, 90],
  ["a site on a protein holding a calcium ion", "蛋白质上结合钙离子的位点", -0.5, -0.52, 310],
  ["a site on a protein holding a drug molecule", "蛋白质上结合药物分子的位点", -0.6, -0.55, 310],
  ["a site on a catalyst holding an oxygen atom", "催化剂表面吸附氧原子的位点", -0.9, -1.0, 600],
  ["a site on graphite holding a helium atom", "石墨上吸附氦原子的位点", -0.013, -0.012, 4],
] as const;

const gibbsFactorKP: KnowledgePointDef = {
  id: "occupancy-from-gibbs-factors",
  title: t("Occupancy from Gibbs factors", "由吉布斯因子求占据概率"),
  explanation: t(
    `When a small system can exchange particles as well as energy with a large reservoir at temperature $T$ and chemical potential $\\mu$, the probability of a state with energy $E$ and $N$ particles is proportional to its **Gibbs factor**

$$e^{-(E - \\mu N)/kT}.$$

The sum of all Gibbs factors is the **grand partition function** $\\mathcal{Z}$. A binding site that is either empty ($E = 0$, $N = 0$) or holds one molecule with binding energy $\\varepsilon$ ($N = 1$) has $\\mathcal{Z} = 1 + e^{-(\\varepsilon - \\mu)/kT}$, so the chance it is occupied is

$$P_{\\text{occ}} = \\frac{e^{-(\\varepsilon - \\mu)/kT}}{1 + e^{-(\\varepsilon - \\mu)/kT}} = \\frac{1}{e^{(\\varepsilon - \\mu)/kT} + 1}.$$

> **Watch out.** Both $\\varepsilon$ and $\\mu$ are usually negative: work out $\\varepsilon - \\mu$ with its sign before dividing by $kT$.`,
    `当一个小系统能与温度为 $T$、化学势为 $\\mu$ 的大热库交换能量和粒子时，能量为 $E$、粒子数为 $N$ 的状态出现的概率正比于它的**吉布斯因子**

$$e^{-(E - \\mu N)/kT}.$$

所有吉布斯因子之和叫**巨配分函数** $\\mathcal{Z}$。一个结合位点要么空着（$E = 0$，$N = 0$），要么结合一个结合能为 $\\varepsilon$ 的分子（$N = 1$），于是 $\\mathcal{Z} = 1 + e^{-(\\varepsilon - \\mu)/kT}$，被占据的概率为

$$P_{\\text{占}} = \\frac{e^{-(\\varepsilon - \\mu)/kT}}{1 + e^{-(\\varepsilon - \\mu)/kT}} = \\frac{1}{e^{(\\varepsilon - \\mu)/kT} + 1}.$$

> **注意。** $\\varepsilon$ 和 $\\mu$ 通常都是负的：先连同符号算出 $\\varepsilon - \\mu$，再除以 $kT$。`,
  ),
  generate(rng) {
    const [en, zh, eps, mu, T] = rng.cycle(sites);
    const kT = kEv * T;
    const x = (eps - mu) / kT;
    const P = 100 / (Math.exp(x) + 1);
    return ask(
      t(
        `For ${en}, the binding energy is $\\varepsilon = ${eps}\\ \\mathrm{eV}$, the chemical potential of the molecules around it is $\\mu = ${mu}\\ \\mathrm{eV}$, and $T = ${T}\\ \\mathrm{K}$. The site holds at most one molecule. What is the probability that it is occupied? ($${kEvTex}$)`,
        `对于${zh}，结合能 $\\varepsilon = ${eps}\\ \\mathrm{eV}$，周围分子的化学势 $\\mu = ${mu}\\ \\mathrm{eV}$，$T = ${T}\\ \\mathrm{K}$。这个位点最多结合一个分子。它被占据的概率是多少？（$${kEvTex}$）`,
      ),
      P,
      "%",
      [
        slip(
          100 / (Math.exp(-x) + 1),
          t("The exponent is $(\\varepsilon - \\mu)/kT$: check its sign.", "指数是 $(\\varepsilon - \\mu)/kT$：检查它的符号。"),
        ),
        slip(
          100 * Math.exp(-x),
          t(
            "Divide by the grand partition function $1 + e^{-(\\varepsilon - \\mu)/kT}$.",
            "要除以巨配分函数 $1 + e^{-(\\varepsilon - \\mu)/kT}$。",
          ),
        ),
        slip(
          100 / (Math.exp(eps / kT) + 1),
          t(
            "Include the chemical potential: the Gibbs factor is $e^{-(\\varepsilon - \\mu)/kT}$.",
            "要计入化学势：吉布斯因子是 $e^{-(\\varepsilon - \\mu)/kT}$。",
          ),
        ),
      ],
      withCheck(
        t(
          `Here $kT = 8.62 \\times 10^{-5} \\times ${T} \\approx ${s(kT)}\\ \\mathrm{eV}$ and $\\frac{\\varepsilon - \\mu}{kT} = \\frac{${s(eps - mu)}}{${s(kT)}} \\approx ${s(x)}$.

$$P_{\\text{occ}} = \\frac{1}{e^{${s(x)}} + 1} \\approx ${s(P)}\\%.$$`,
          `这里 $kT = 8.62 \\times 10^{-5} \\times ${T} \\approx ${s(kT)}\\ \\mathrm{eV}$，$\\frac{\\varepsilon - \\mu}{kT} = \\frac{${s(eps - mu)}}{${s(kT)}} \\approx ${s(x)}$。

$$P_{\\text{占}} = \\frac{1}{e^{${s(x)}} + 1} \\approx ${s(P)}\\%.$$`,
        ),
        t(
          x < 0
            ? "Binding lowers $E - \\mu N$ ($\\varepsilon < \\mu$), so the site is more often full than empty: above 50%. ✓"
            : "Here $\\varepsilon > \\mu$, so the empty site has the larger Gibbs factor: below 50%. ✓",
          x < 0
            ? "结合使 $E - \\mu N$ 降低（$\\varepsilon < \\mu$），所以位点被占据的时候多于空着的时候：超过 50%。✓"
            : "这里 $\\varepsilon > \\mu$，空位点的吉布斯因子更大：低于 50%。✓",
        ),
      ),
    );
  },
};

/** isotherms are a gas's names, a measured coverage in percent at a pressure in kPa, and a new pressure in kPa. */
const isotherms = [
  ["nitrogen on charcoal", "活性炭上的氮气", 50, 20, 60],
  ["nitrogen on charcoal", "活性炭上的氮气", 50, 20, 5],
  ["hydrogen on platinum", "铂上的氢气", 80, 10, 1],
  ["hydrogen on platinum", "铂上的氢气", 80, 10, 40],
  ["carbon monoxide on copper", "铜上的一氧化碳", 30, 5, 50],
  ["carbon monoxide on copper", "铜上的一氧化碳", 30, 5, 1],
  ["water vapour on silica gel", "硅胶上的水蒸气", 60, 1.5, 3],
  ["water vapour on silica gel", "硅胶上的水蒸气", 60, 1.5, 0.5],
  ["argon on glass", "玻璃上的氩气", 20, 50, 100],
  ["methane on a zeolite", "沸石上的甲烷", 40, 100, 300],
  ["oxygen on haemoglobin", "血红蛋白上的氧", 97, 13, 5],
  ["carbon dioxide on a zeolite", "沸石上的二氧化碳", 25, 10, 80],
] as const;

const langmuirKP: KnowledgePointDef = {
  id: "langmuir-adsorption-isotherm",
  title: t("The Langmuir adsorption isotherm", "朗缪尔吸附等温线"),
  explanation: t(
    `For a gas, the chemical potential rises with pressure as $\\mu = kT\\ln(P/P_Q)$, where $P_Q$ depends only on $T$. So $e^{\\mu/kT}$ is proportional to $P$, and the occupancy of a site becomes

$$\\theta = \\frac{P/P_0}{1 + P/P_0} = \\frac{P}{P + P_0},$$

where $P_0$ is the pressure at which half the sites are full; it depends on the temperature and the binding energy, not on the pressure. This is the **Langmuir isotherm**. One measurement fixes $P_0 = P\\frac{1 - \\theta}{\\theta}$; then $\\theta$ at any other pressure follows.

At low pressure the coverage grows in proportion to $P$; at high pressure it saturates at $100\\%$.

> **Watch out.** Doubling the pressure does not double the coverage once a good share of the sites is full.`,
    `对气体，化学势随压强增大，$\\mu = kT\\ln(P/P_Q)$，$P_Q$ 只与 $T$ 有关。所以 $e^{\\mu/kT}$ 正比于 $P$，位点的占据率变为

$$\\theta = \\frac{P/P_0}{1 + P/P_0} = \\frac{P}{P + P_0},$$

其中 $P_0$ 是一半位点被占据时的压强；它与温度和结合能有关，与压强无关。这就是**朗缪尔等温线**。一次测量确定 $P_0 = P\\frac{1 - \\theta}{\\theta}$，然后就能求出任何其他压强下的 $\\theta$。

低压时覆盖率与 $P$ 成正比；高压时趋于饱和，达到 $100\\%$。

> **注意。** 当相当一部分位点已被占据时，压强加倍并不会使覆盖率加倍。`,
  ),
  generate(rng) {
    const [en, zh, th1, P1, P2] = rng.cycle(isotherms);
    const f1 = th1 / 100;
    const P0 = (P1 * (1 - f1)) / f1;
    const th2 = (100 * P2) / (P2 + P0);
    return ask(
      t(
        `At a fixed temperature, ${en} covers $${th1}\\%$ of the sites at $${P1}\\ \\mathrm{kPa}$. Assuming the Langmuir isotherm, what fraction is covered at $${P2}\\ \\mathrm{kPa}$?`,
        `在某一固定温度下，${zh}在 $${P1}\\ \\mathrm{kPa}$ 时覆盖 $${th1}\\%$ 的位点。按朗缪尔等温线，在 $${P2}\\ \\mathrm{kPa}$ 时覆盖率是多少？`,
      ),
      th2,
      "%",
      [
        ...(th1 * (P2 / P1) < 100
          ? [slip(th1 * (P2 / P1), t("The coverage is not proportional to $P$: it saturates.", "覆盖率不与 $P$ 成正比：它会饱和。"))]
          : []),
        slip((100 * P0) / (P2 + P0), t("That is the empty fraction, $\\frac{P_0}{P + P_0}$.", "那是空位比例 $\\frac{P_0}{P + P_0}$。")),
        slip(
          (100 * P2) / (P2 + P1),
          t(
            "$P_0$ is the half-coverage pressure, found from the measurement, not the measured pressure itself.",
            "$P_0$ 是覆盖一半时的压强，要由测量求出，不是测量时的压强本身。",
          ),
        ),
      ],
      withCheck(
        t(
          `From $\\theta = \\frac{P}{P + P_0}$, the measurement gives $P_0 = P\\frac{1 - \\theta}{\\theta} = ${P1} \\times \\frac{${s(1 - f1)}}{${s(f1)}} \\approx ${s(P0)}\\ \\mathrm{kPa}$.

$$\\theta = \\frac{${P2}}{${P2} + ${s(P0)}} \\approx ${s(th2)}\\%.$$`,
          `由 $\\theta = \\frac{P}{P + P_0}$，测量给出 $P_0 = P\\frac{1 - \\theta}{\\theta} = ${P1} \\times \\frac{${s(1 - f1)}}{${s(f1)}} \\approx ${s(P0)}\\ \\mathrm{kPa}$。

$$\\theta = \\frac{${P2}}{${P2} + ${s(P0)}} \\approx ${s(th2)}\\%.$$`,
        ),
        t(
          `The pressure ${P2 > P1 ? "rose, so the coverage rose" : "fell, so the coverage fell"}, and it stays between $0$ and $100\\%$. ✓`,
          `压强${P2 > P1 ? "升高，覆盖率随之升高" : "降低，覆盖率随之降低"}，并且保持在 $0$ 到 $100\\%$ 之间。✓`,
        ),
      ),
    );
  },
};

/** competitions are the binding energy and chemical potential in eV of oxygen, then of carbon monoxide, and whether the fraction holding oxygen ("O") or carbon monoxide ("C") is asked. */
const competitions = [
  [-0.7, -0.6, -0.85, -0.72, "O"],
  [-0.7, -0.6, -0.85, -0.72, "C"],
  [-0.7, -0.6, -0.85, -0.75, "O"],
  [-0.7, -0.6, -0.85, -0.75, "C"],
  [-0.7, -0.6, -0.85, -0.7, "O"],
  [-0.7, -0.6, -0.85, -0.7, "C"],
  [-0.7, -0.65, -0.85, -0.72, "O"],
  [-0.7, -0.65, -0.85, -0.72, "C"],
  [-0.7, -0.6, -0.85, -0.8, "O"],
  [-0.7, -0.6, -0.85, -0.68, "C"],
  [-0.7, -0.62, -0.85, -0.74, "O"],
  [-0.7, -0.62, -0.85, -0.74, "C"],
] as const;

const competitionKP: KnowledgePointDef = {
  id: "competing-molecules-at-a-site",
  title: t("Competing molecules at a site", "竞争同一位点的分子"),
  explanation: t(
    `A site that can hold either of two kinds of molecule, but not both, has three states: empty, holding A, holding B. Each has its own Gibbs factor:

$$\\mathcal{Z} = 1 + e^{-(\\varepsilon_A - \\mu_A)/kT} + e^{-(\\varepsilon_B - \\mu_B)/kT},\\qquad P_A = \\frac{e^{-(\\varepsilon_A - \\mu_A)/kT}}{\\mathcal{Z}}.$$

This is why carbon monoxide is poisonous. A haemoglobin site binds it more strongly than oxygen, so even a trace of it, with a low chemical potential, takes many of the sites and the share left for oxygen drops sharply.

> **Watch out.** Each Gibbs factor uses its own molecule's $\\mu$, and the empty state's factor, 1, stays in the sum.`,
    `一个位点能结合两种分子中的任一种，但不能同时结合两种，它有三个状态：空着、结合 A、结合 B。每个状态有自己的吉布斯因子：

$$\\mathcal{Z} = 1 + e^{-(\\varepsilon_A - \\mu_A)/kT} + e^{-(\\varepsilon_B - \\mu_B)/kT},\\qquad P_A = \\frac{e^{-(\\varepsilon_A - \\mu_A)/kT}}{\\mathcal{Z}}.$$

这就是一氧化碳有毒的原因。血红蛋白位点与它结合得比与氧更牢，所以即使只有微量一氧化碳，化学势很低，它也能占据许多位点，留给氧的份额急剧下降。

> **注意。** 每个吉布斯因子用各自分子的 $\\mu$；空状态的因子 1 也要计入总和。`,
  ),
  generate(rng) {
    const [eO, mO, eC, mC, which] = rng.cycle(competitions);
    const kT = kEv * 310;
    const gO = Math.exp(-(eO - mO) / kT);
    const gC = Math.exp(-(eC - mC) / kT);
    const Z = 1 + gO + gC;
    const isO = which === "O";
    const ans = (100 * (isO ? gO : gC)) / Z;
    return ask(
      t(
        `A haemoglobin site at $310\\ \\mathrm{K}$ can hold one oxygen molecule ($\\varepsilon = ${eO}\\ \\mathrm{eV}$, $\\mu = ${mO}\\ \\mathrm{eV}$) or one carbon monoxide molecule ($\\varepsilon = ${eC}\\ \\mathrm{eV}$, $\\mu = ${mC}\\ \\mathrm{eV}$), or be empty. What is the probability that it holds ${isO ? "oxygen" : "carbon monoxide"}? ($${kEvTex}$)`,
        `$310\\ \\mathrm{K}$ 的血红蛋白位点可以结合一个氧分子（$\\varepsilon = ${eO}\\ \\mathrm{eV}$，$\\mu = ${mO}\\ \\mathrm{eV}$）或一个一氧化碳分子（$\\varepsilon = ${eC}\\ \\mathrm{eV}$，$\\mu = ${mC}\\ \\mathrm{eV}$），也可以空着。它结合${isO ? "氧" : "一氧化碳"}的概率是多少？（$${kEvTex}$）`,
      ),
      ans,
      "%",
      [
        slip(
          (100 * (isO ? gO : gC)) / (1 + (isO ? gO : gC)),
          t("Include the other molecule's Gibbs factor in $\\mathcal{Z}$.", "$\\mathcal{Z}$ 中要计入另一种分子的吉布斯因子。"),
        ),
        slip(
          (100 * (isO ? gO : gC)) / (gO + gC),
          t("Keep the empty state's factor 1 in $\\mathcal{Z}$.", "$\\mathcal{Z}$ 中要保留空状态的因子 1。"),
        ),
        slip((100 * (isO ? gC : gO)) / Z, t("That is the other molecule's share.", "那是另一种分子的份额。")),
      ],
      withCheck(
        t(
          `With $kT = ${s(kT)}\\ \\mathrm{eV}$, the Gibbs factors are $e^{-(${eO} - (${mO}))/kT} \\approx ${s(gO)}$ for oxygen and $e^{-(${eC} - (${mC}))/kT} \\approx ${s(gC)}$ for carbon monoxide, so $\\mathcal{Z} = 1 + ${s(gO)} + ${s(gC)} \\approx ${s(Z)}$.

$$P = \\frac{${s(isO ? gO : gC)}}{${s(Z)}} \\approx ${s(ans)}\\%.$$`,
          `$kT = ${s(kT)}\\ \\mathrm{eV}$，氧的吉布斯因子 $e^{-(${eO} - (${mO}))/kT} \\approx ${s(gO)}$，一氧化碳的 $e^{-(${eC} - (${mC}))/kT} \\approx ${s(gC)}$，所以 $\\mathcal{Z} = 1 + ${s(gO)} + ${s(gC)} \\approx ${s(Z)}$。

$$P = \\frac{${s(isO ? gO : gC)}}{${s(Z)}} \\approx ${s(ans)}\\%.$$`,
        ),
        t(
          `With no carbon monoxide the oxygen share would be $\\frac{${s(gO)}}{1 + ${s(gO)}} \\approx ${s((100 * gO) / (1 + gO))}\\%$; the competitor ${isO ? "lowers it, as expected" : "takes its share from it, as expected"}. ✓`,
          `如果没有一氧化碳，氧的份额将是 $\\frac{${s(gO)}}{1 + ${s(gO)}} \\approx ${s((100 * gO) / (1 + gO))}\\%$；竞争者${isO ? "使它降低，符合预期" : "从中夺走了份额，符合预期"}。✓`,
        ),
      ),
    );
  },
};

/** gibbsFactorAndAdsorption teaches the Gibbs factor and the occupancy of a binding site, the Langmuir isotherm, and two kinds of molecule competing for one site. */
export const gibbsFactorAndAdsorption: TopicDef = {
  id: "gibbs-factor-and-adsorption",
  title: t("The Gibbs Factor and Adsorption", "吉布斯因子与吸附"),
  summary: t(
    "Use the Gibbs factor $e^{-(E-\\mu N)/kT}$ and the grand partition function to find the occupancy of a binding site, the Langmuir isotherm $\\theta = P/(P+P_0)$, and the shares of two molecules competing for one site, as oxygen and carbon monoxide do in haemoglobin.",
    "用吉布斯因子 $e^{-(E-\\mu N)/kT}$ 和巨配分函数求结合位点的占据概率、朗缪尔等温线 $\\theta = P/(P+P_0)$，以及两种分子竞争同一位点时各自的份额，如血红蛋白中的氧和一氧化碳。",
  ),
  strand: "thermal",
  prerequisites: ["boltzmann-factor-and-partition-function", "pressure-and-chemical-potential"],
  encompasses: [],
  intro: t(
    `The Boltzmann factor answers how likely a state is when a system trades only energy with its surroundings. But many small systems trade particles too: a site on a catalyst that a gas molecule can land on, or a haemoglobin molecule in the blood that can pick up oxygen.

For them the Boltzmann factor gains a term with the chemical potential, $\\mu$, which measures how eager the surroundings are to give particles away. The result is the Gibbs factor, and the sum of them the grand partition function.

With it you can find how full a surface is at a given pressure, how the coverage saturates, and why a trace of carbon monoxide can starve the blood of oxygen.`,
    `玻尔兹曼因子回答了系统只与外界交换能量时某个状态出现的可能性。但许多小系统还交换粒子：催化剂上可供气体分子落脚的位点，或血液中能携带氧的血红蛋白分子。

对它们，玻尔兹曼因子要加上含化学势 $\\mu$ 的一项；$\\mu$ 衡量外界向系统给出粒子的意愿。这样就得到吉布斯因子，它们的和叫巨配分函数。

有了它，就能求出一定压强下表面被覆盖的程度、覆盖率怎样饱和，以及为什么微量一氧化碳就能让血液缺氧。`,
  ),
  knowledgePoints: [gibbsFactorKP, langmuirKP, competitionKP],
};

// The Saha equation

/** nQe is the quantum concentration (2πm_e kT/h²)^{3/2} of electrons at temperature T, in m⁻³. */
const nQe = (T: number) => ((2 * Math.PI * me * kB * T) / (h * h)) ** 1.5;
/** ionH is hydrogen's ionization energy in eV. */
const ionH = 13.6;
const meTex = "m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}";

/** quantumConcentrations are a temperature in K and whether the electrons' ("e") or a proton's ("p") quantum concentration is asked. */
const quantumConcentrations = [
  [5000, "e"],
  [6000, "e"],
  [8000, "e"],
  [10000, "e"],
  [15000, "e"],
  [300, "e"],
  [1e6, "e"],
  [20000, "e"],
  [6000, "p"],
  [10000, "p"],
  [300, "p"],
  [1.5e7, "p"],
] as const;

const quantumConcentrationKP: KnowledgePointDef = {
  id: "quantum-concentration",
  title: t("The quantum concentration", "量子浓度"),
  explanation: t(
    `Each particle of a gas at temperature $T$ has a thermal de Broglie wavelength about $\\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}}$, the quantum length. One particle per cube of that size is the **quantum concentration**

$$n_Q = \\frac{1}{\\ell_Q^{3}} = \\left(\\frac{2\\pi mkT}{h^{2}}\\right)^{3/2}.$$

It counts the translational states open to a particle per unit volume, and it appears in every equilibrium that makes or destroys free particles. A gas far below $n_Q$ behaves classically; one near it, such as the electrons in a metal, is quantum.

> **Watch out.** The power is $\\frac{3}{2}$, so a heavy proton has $n_Q$ larger by $\\left(\\frac{m_p}{m_e}\\right)^{3/2} \\approx 79\\,000$ than an electron at the same temperature.`,
    `温度为 $T$ 的气体中，每个粒子的热德布罗意波长约为 $\\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}}$，即量子长度。每个这样大小的立方体中一个粒子，就是**量子浓度**

$$n_Q = \\frac{1}{\\ell_Q^{3}} = \\left(\\frac{2\\pi mkT}{h^{2}}\\right)^{3/2}.$$

它计数单位体积内粒子可占据的平动状态，出现在每一个产生或消灭自由粒子的平衡中。浓度远低于 $n_Q$ 的气体表现为经典的；接近 $n_Q$ 的气体，如金属中的电子，是量子的。

> **注意。** 幂次是 $\\frac{3}{2}$，所以在同一温度下，较重的质子的 $n_Q$ 比电子大 $\\left(\\frac{m_p}{m_e}\\right)^{3/2} \\approx 79\\,000$ 倍。`,
  ),
  generate(rng) {
    const [T, who] = rng.cycle(quantumConcentrations);
    const e = who === "e";
    const m = e ? me : mp;
    const nQ = ((2 * Math.PI * m * kB * T) / (h * h)) ** 1.5;
    const mTex = e ? meTex : "m_p = 1.67 \\times 10^{-27}\\ \\mathrm{kg}";
    return ask(
      t(
        `What is the quantum concentration of ${e ? "electrons" : "protons"} at $${s(T)}\\ \\mathrm{K}$? ($${mTex}$, $${kTex}$, $${hTex}$)`,
        `$${s(T)}\\ \\mathrm{K}$ 时${e ? "电子" : "质子"}的量子浓度是多少？（$${mTex}$，$${kTex}$，$${hTex}$）`,
      ),
      nQ,
      "m^-3",
      [
        slip(
          ((2 * Math.PI * m * kB * T) / (h * h)) ** 0.5,
          t(
            "Raise to the power $\\frac{3}{2}$, not $\\frac{1}{2}$: that is one over a length, not a volume.",
            "要取 $\\frac{3}{2}$ 次方，不是 $\\frac{1}{2}$ 次方：那是长度的倒数，不是体积的倒数。",
          ),
        ),
        slip(((m * kB * T) / (h * h)) ** 1.5, t("Keep the factor $2\\pi$ inside the bracket.", "括号里要保留因子 $2\\pi$。")),
        slip((2 * Math.PI * m * kB * T) / (h * h), t("Raise the bracket to the power $\\frac{3}{2}$.", "括号要取 $\\frac{3}{2}$ 次方。")),
      ],
      withCheck(
        t(
          `Inside the bracket, $\\frac{2\\pi mkT}{h^{2}} = \\frac{2\\pi \\times ${e ? "9.11 \\times 10^{-31}" : "1.67 \\times 10^{-27}"} \\times 1.38 \\times 10^{-23} \\times ${s(T)}}{(6.63 \\times 10^{-34})^{2}} \\approx ${s((2 * Math.PI * m * kB * T) / (h * h))}\\ \\mathrm{m^{-2}}$.

$$n_Q = \\left(${s((2 * Math.PI * m * kB * T) / (h * h))}\\right)^{3/2} \\approx ${s(nQ)}\\ \\mathrm{m^{-3}}.$$`,
          `括号内 $\\frac{2\\pi mkT}{h^{2}} = \\frac{2\\pi \\times ${e ? "9.11 \\times 10^{-31}" : "1.67 \\times 10^{-27}"} \\times 1.38 \\times 10^{-23} \\times ${s(T)}}{(6.63 \\times 10^{-34})^{2}} \\approx ${s((2 * Math.PI * m * kB * T) / (h * h))}\\ \\mathrm{m^{-2}}$。

$$n_Q = \\left(${s((2 * Math.PI * m * kB * T) / (h * h))}\\right)^{3/2} \\approx ${s(nQ)}\\ \\mathrm{m^{-3}}.$$`,
        ),
        t(
          `A quantum length of $n_Q^{-1/3} \\approx ${s(nQ ** (-1 / 3))}\\ \\mathrm{m}$ is ${e ? "a few nanometres or less" : "far below a nanometre"}, as a thermal de Broglie wavelength should be. ✓`,
          `量子长度 $n_Q^{-1/3} \\approx ${s(nQ ** (-1 / 3))}\\ \\mathrm{m}$，${e ? "不超过几纳米" : "远小于一纳米"}，热德布罗意波长理应如此。✓`,
        ),
      ),
    );
  },
};

/** sahaCases are a place's names, a temperature in K and an electron density in m⁻³. */
const sahaCases = [
  ["the Sun's photosphere", "太阳光球", 5800, 1e20],
  ["the Sun's photosphere", "太阳光球", 6000, 1e20],
  ["the atmosphere of a hot A star", "高温 A 型星的大气", 10000, 1e20],
  ["the atmosphere of a hot A star", "高温 A 型星的大气", 9000, 1e21],
  ["the atmosphere of a B star", "B 型星的大气", 15000, 1e21],
  ["the atmosphere of a B star", "B 型星的大气", 20000, 1e22],
  ["a cool K star's atmosphere", "低温 K 型星的大气", 4500, 1e19],
  ["a red dwarf's atmosphere", "红矮星的大气", 3500, 1e20],
  ["a gas discharge lamp", "气体放电灯", 8000, 1e22],
  ["an interstellar cloud near a hot star", "热星附近的星际云", 8000, 1e9],
  ["the early universe at recombination", "复合时期的早期宇宙", 3700, 1e9],
  ["the solar chromosphere", "太阳色球", 7000, 1e17],
] as const;

const sahaKP: KnowledgePointDef = {
  id: "saha-equation-for-hydrogen",
  title: t("The Saha equation for hydrogen", "氢的萨哈方程"),
  explanation: t(
    `Ionization, $\\mathrm{H} \\rightleftharpoons \\mathrm{p} + \\mathrm{e}$, is a reaction, and in equilibrium the chemical potentials balance: $\\mu_H = \\mu_p + \\mu_e$. Writing each $\\mu$ for an ideal gas, and remembering that the atom lies $I = 13.6\\ \\mathrm{eV}$ below a free proton and electron, gives the **Saha equation**

$$\\frac{n_p}{n_H} = \\frac{n_{Q,e}}{n_e}\\,e^{-I/kT},\\qquad n_{Q,e} = \\left(\\frac{2\\pi m_ekT}{h^{2}}\\right)^{3/2}.$$

(The spins of proton, electron and atom cancel for hydrogen in its ground state.) The Boltzmann factor $e^{-I/kT}$ is tiny, but the large factor $\\frac{n_{Q,e}}{n_e}$, the room a freed electron has, more than makes up for it at modest temperatures.

> **Watch out.** Use $kT$ in eV in the exponent, and the **electron** density $n_e$, not the total, in the denominator.`,
    `电离 $\\mathrm{H} \\rightleftharpoons \\mathrm{p} + \\mathrm{e}$ 是一个反应，平衡时化学势相等：$\\mu_H = \\mu_p + \\mu_e$。把每个 $\\mu$ 写成理想气体的形式，并记住原子比自由的质子和电子低 $I = 13.6\\ \\mathrm{eV}$，就得到**萨哈方程**

$$\\frac{n_p}{n_H} = \\frac{n_{Q,e}}{n_e}\\,e^{-I/kT},\\qquad n_{Q,e} = \\left(\\frac{2\\pi m_ekT}{h^{2}}\\right)^{3/2}.$$

（对处于基态的氢，质子、电子和原子的自旋因子相互抵消。）玻尔兹曼因子 $e^{-I/kT}$ 很小，但大因子 $\\frac{n_{Q,e}}{n_e}$，即自由电子拥有的空间，在不太高的温度下就足以弥补。

> **注意。** 指数中的 $kT$ 用 eV；分母用**电子**数密度 $n_e$，不是总数密度。`,
  ),
  generate(rng) {
    const [en, zh, T, ne] = rng.cycle(sahaCases);
    const kT = kEv * T;
    const nq = nQe(T);
    const boltz = Math.exp(-ionH / kT);
    const ratio = (nq / ne) * boltz;
    return ask(
      t(
        `In ${en} the temperature is $${s(T)}\\ \\mathrm{K}$ and the electron density $${s(ne)}\\ \\mathrm{m^{-3}}$. By the Saha equation, what is the ratio $n_p/n_H$ of ionized to neutral hydrogen? ($I = 13.6\\ \\mathrm{eV}$, $${kEvTex}$, $n_{Q,e} = ${s(nq)}\\ \\mathrm{m^{-3}}$ at this temperature)`,
        `${zh}的温度为 $${s(T)}\\ \\mathrm{K}$，电子数密度为 $${s(ne)}\\ \\mathrm{m^{-3}}$。由萨哈方程，电离氢与中性氢之比 $n_p/n_H$ 是多少？（$I = 13.6\\ \\mathrm{eV}$，$${kEvTex}$，此温度下 $n_{Q,e} = ${s(nq)}\\ \\mathrm{m^{-3}}$）`,
      ),
      ratio,
      "",
      [
        slip(
          boltz,
          t(
            "The Boltzmann factor alone misses the factor $\\frac{n_{Q,e}}{n_e}$, the room a freed electron has.",
            "只用玻尔兹曼因子会漏掉因子 $\\frac{n_{Q,e}}{n_e}$，即自由电子拥有的空间。",
          ),
        ),
        slip(
          (ne / nq) * boltz,
          t("The quantum concentration goes on top: $\\frac{n_{Q,e}}{n_e}$.", "量子浓度在分子上：$\\frac{n_{Q,e}}{n_e}$。"),
        ),
        slip(
          (nq / ne) * Math.exp(-ionH / (2 * kT)),
          t("The exponent is $-\\frac{I}{kT}$, with no factor $\\frac{1}{2}$.", "指数是 $-\\frac{I}{kT}$，没有因子 $\\frac{1}{2}$。"),
        ),
      ],
      withCheck(
        t(
          `Here $kT = 8.62 \\times 10^{-5} \\times ${s(T)} \\approx ${s(kT)}\\ \\mathrm{eV}$, so $e^{-I/kT} = e^{-${s(ionH / kT)}} \\approx ${s(boltz)}$, and $\\frac{n_{Q,e}}{n_e} \\approx ${s(nq / ne)}$.

$$\\frac{n_p}{n_H} = ${s(nq / ne)} \\times ${s(boltz)} \\approx ${s(ratio)}.$$`,
          `这里 $kT = 8.62 \\times 10^{-5} \\times ${s(T)} \\approx ${s(kT)}\\ \\mathrm{eV}$，所以 $e^{-I/kT} = e^{-${s(ionH / kT)}} \\approx ${s(boltz)}$，$\\frac{n_{Q,e}}{n_e} \\approx ${s(nq / ne)}$。

$$\\frac{n_p}{n_H} = ${s(nq / ne)} \\times ${s(boltz)} \\approx ${s(ratio)}.$$`,
        ),
        t(
          ratio > 1
            ? `Ionized hydrogen outnumbers neutral even though $kT$ is only ${s(kT)} eV, far below $13.6\\ \\mathrm{eV}$: the freed electrons' room wins. ✓`
            : `Most hydrogen stays neutral at $kT \\approx ${s(kT)}\\ \\mathrm{eV}$, far below $13.6\\ \\mathrm{eV}$, yet the ratio is far larger than the Boltzmann factor alone, ${s(boltz)}. ✓`,
          ratio > 1
            ? `尽管 $kT$ 只有 ${s(kT)} eV，远低于 $13.6\\ \\mathrm{eV}$，电离氢仍多于中性氢：自由电子拥有的空间占了上风。✓`
            : `在 $kT \\approx ${s(kT)}\\ \\mathrm{eV}$，远低于 $13.6\\ \\mathrm{eV}$ 时，大部分氢仍是中性的，但这个比值仍远大于单独的玻尔兹曼因子 ${s(boltz)}。✓`,
        ),
      ),
    );
  },
};

/** halfIonized solves n_Q,e(T) e^{−I/kT} = n_e for T by bisection, the temperature at which hydrogen is half ionized. */
function halfIonized(ne: number): number {
  let lo = 1000;
  let hi = 1e6;
  for (let i = 0; i < 200; i++) {
    const mid = Math.sqrt(lo * hi);
    if (nQe(mid) * Math.exp(-ionH / (kEv * mid)) > ne) hi = mid;
    else lo = mid;
  }
  return (lo + hi) / 2;
}

/** halfCases are a place's names and an electron density in m⁻³. */
const halfCases = [
  ["a stellar atmosphere", "恒星大气", 1e20],
  ["a dense stellar atmosphere", "稠密的恒星大气", 1e22],
  ["a thin stellar atmosphere", "稀薄的恒星大气", 1e18],
  ["the solar chromosphere", "太阳色球", 1e17],
  ["a white dwarf's atmosphere", "白矮星的大气", 1e24],
  ["the early universe", "早期宇宙", 1e9],
  ["a laboratory plasma", "实验室等离子体", 1e21],
  ["an interstellar cloud", "星际云", 1e6],
  ["a stellar atmosphere", "恒星大气", 1e19],
  ["a dense stellar atmosphere", "稠密的恒星大气", 1e23],
  ["the solar corona's base", "日冕底部", 1e15],
  ["a nebula", "星云", 1e8],
] as const;

const halfIonizationKP: KnowledgePointDef = {
  id: "temperature-of-half-ionization",
  title: t("The temperature of half ionization", "一半电离的温度"),
  explanation: t(
    `Hydrogen is half ionized when $n_p = n_H$, that is when

$$n_{Q,e}(T)\\,e^{-I/kT} = n_e.$$

The left side grows so steeply with $T$ that trying a few temperatures finds the root quickly. The answer is far below $\\frac{I}{k} \\approx 158\\,000\\ \\mathrm{K}$: about $10^{4}\\ \\mathrm{K}$ in a stellar atmosphere, and lower still in thin gas, where a freed electron has more room and is less likely to be recaptured. This is why the hydrogen lines of stars are strongest near $10\\,000\\ \\mathrm{K}$, and why the universe became transparent at about $3000\\ \\mathrm{K}$, not $158\\,000\\ \\mathrm{K}$.

> **Watch out.** Setting $kT = I$ overestimates the temperature tenfold or more; the room factor $\\frac{n_{Q,e}}{n_e}$ cannot be left out.`,
    `当 $n_p = n_H$ 时，氢一半被电离，即

$$n_{Q,e}(T)\\,e^{-I/kT} = n_e.$$

左边随 $T$ 增大得极快，试几个温度就能很快找到根。结果远低于 $\\frac{I}{k} \\approx 158\\,000\\ \\mathrm{K}$：在恒星大气中约为 $10^{4}\\ \\mathrm{K}$，在稀薄气体中更低，因为自由电子有更多空间，更不容易被重新俘获。这就是恒星的氢谱线在 $10\\,000\\ \\mathrm{K}$ 附近最强的原因，也是宇宙在约 $3000\\ \\mathrm{K}$ 而不是 $158\\,000\\ \\mathrm{K}$ 时变得透明的原因。

> **注意。** 令 $kT = I$ 会把温度高估十倍以上；不能省去空间因子 $\\frac{n_{Q,e}}{n_e}$。`,
  ),
  generate(rng) {
    const [en, zh, ne] = rng.cycle(halfCases);
    const T = halfIonized(ne);
    const nq = nQe(T);
    return ask(
      t(
        `In ${en} the electron density is $${s(ne)}\\ \\mathrm{m^{-3}}$. At what temperature is the hydrogen half ionized? Use $n_{Q,e} = 2.41 \\times 10^{21}\\,(T/\\mathrm{K})^{3/2}\\ \\mathrm{m^{-3}}$, $I = 13.6\\ \\mathrm{eV}$ and $${kEvTex}$.`,
        `${zh}的电子数密度为 $${s(ne)}\\ \\mathrm{m^{-3}}$。在什么温度下氢一半被电离？取 $n_{Q,e} = 2.41 \\times 10^{21}\\,(T/\\mathrm{K})^{3/2}\\ \\mathrm{m^{-3}}$，$I = 13.6\\ \\mathrm{eV}$，$${kEvTex}$。`,
      ),
      T,
      "K",
      [
        slip(
          ionH / kEv,
          t("Setting $kT = I$ leaves out the room factor $\\frac{n_{Q,e}}{n_e}$.", "令 $kT = I$ 漏掉了空间因子 $\\frac{n_{Q,e}}{n_e}$。"),
        ),
        slip(ionH / kEv / 1.5, t("$\\frac{3}{2}kT = I$ also leaves out the room factor.", "$\\frac{3}{2}kT = I$ 同样漏掉了空间因子。")),
      ],
      withCheck(
        t(
          `Set $\\frac{n_{Q,e}}{n_e}e^{-I/kT} = 1$, or $\\frac{I}{kT} = \\ln\\frac{n_{Q,e}}{n_e}$. Since $n_{Q,e}$ changes slowly, try a temperature, solve for $T$, and repeat; it settles at $T \\approx ${sq(T, "K")}$.

There, $n_{Q,e} \\approx ${s(nq)}\\ \\mathrm{m^{-3}}$ and $\\frac{I}{kT} = \\frac{13.6}{${s(kEv * T)}} \\approx ${s(ionH / (kEv * T))}$, while $\\ln\\frac{n_{Q,e}}{n_e} \\approx ${s(Math.log(nq / ne))}$: the two agree.`,
          `令 $\\frac{n_{Q,e}}{n_e}e^{-I/kT} = 1$，即 $\\frac{I}{kT} = \\ln\\frac{n_{Q,e}}{n_e}$。$n_{Q,e}$ 变化缓慢，可以先猜一个温度，解出 $T$，再重复；结果稳定在 $T \\approx ${sq(T, "K")}$。

此时 $n_{Q,e} \\approx ${s(nq)}\\ \\mathrm{m^{-3}}$，$\\frac{I}{kT} = \\frac{13.6}{${s(kEv * T)}} \\approx ${s(ionH / (kEv * T))}$，而 $\\ln\\frac{n_{Q,e}}{n_e} \\approx ${s(Math.log(nq / ne))}$：两者相符。`,
        ),
        t(
          "The temperature is far below $\\frac{I}{k} \\approx 158\\,000\\ \\mathrm{K}$, and a thinner gas ionizes at a lower temperature, as the freed electron has more room. ✓",
          "这个温度远低于 $\\frac{I}{k} \\approx 158\\,000\\ \\mathrm{K}$；气体越稀薄，电离温度越低，因为自由电子有更多空间。✓",
        ),
      ),
    );
  },
};

/** sahaEquation teaches the quantum concentration, the Saha equation for the ionization of hydrogen, and the temperature at which hydrogen is half ionized. */
export const sahaEquation: TopicDef = {
  id: "saha-equation",
  title: t("Ionization and the Saha Equation", "电离与萨哈方程"),
  summary: t(
    "Find the quantum concentration $(2\\pi mkT/h^2)^{3/2}$, the ratio of ionized to neutral hydrogen from the Saha equation, and the temperature at which hydrogen is half ionized.",
    "求量子浓度 $(2\\pi mkT/h^2)^{3/2}$，由萨哈方程求电离氢与中性氢之比，求氢一半电离时的温度。",
  ),
  strand: "thermal",
  prerequisites: ["chemical-equilibrium-and-equilibrium-constant"],
  encompasses: [],
  intro: t(
    `It takes $13.6\\ \\mathrm{eV}$ to tear the electron from a hydrogen atom, and at the Sun's surface $kT$ is only half an electronvolt. The Boltzmann factor $e^{-I/kT}$ is about $10^{-12}$. Yet a good share of the hydrogen in hot stars is ionized.

The missing piece is entropy. A freed electron can roam the whole volume, and the number of states open to it, measured by the quantum concentration, is enormous compared with the density of electrons.

Treating ionization as a chemical reaction and balancing the chemical potentials gives the Saha equation. It sets the spectra of stars, the glow of nebulae, and the moment the early universe turned transparent.`,
    `把电子从氢原子中剥离需要 $13.6\\ \\mathrm{eV}$，而太阳表面的 $kT$ 只有半个电子伏。玻尔兹曼因子 $e^{-I/kT}$ 约为 $10^{-12}$。然而热恒星中相当一部分氢是电离的。

缺少的一环是熵。自由电子能在整个体积中游荡，它可占据的状态数，用量子浓度衡量，比电子的数密度大得多。

把电离看作化学反应，令化学势平衡，就得到萨哈方程。它决定了恒星的光谱、星云的辉光，以及早期宇宙变得透明的时刻。`,
  ),
  knowledgePoints: [quantumConcentrationKP, sahaKP, halfIonizationKP],
};

// The electronic heat capacity of metals

/** metals are a metal's names, its free-electron Fermi energy in eV, its valence z and its Debye temperature in K. */
const metals = {
  na: ["sodium", "钠", 3.24, 1, 158],
  k: ["potassium", "钾", 2.12, 1, 91],
  cu: ["copper", "铜", 7.0, 1, 343],
  ag: ["silver", "银", 5.49, 1, 225],
  au: ["gold", "金", 5.53, 1, 165],
  al: ["aluminium", "铝", 11.7, 3, 428],
  li: ["lithium", "锂", 4.74, 1, 344],
  mg: ["magnesium", "镁", 7.08, 2, 400],
  zn: ["zinc", "锌", 9.47, 2, 327],
  pb: ["lead", "铅", 9.47, 4, 105],
  ca: ["calcium", "钙", 4.69, 2, 230],
  cs: ["caesium", "铯", 1.59, 1, 38],
} as const;
type Metal = keyof typeof metals;

/** metal gives a metal's numbers, with γ in J/(mol·K²) and the Debye coefficient A in J/(mol·K⁴). */
const metal = (k: Metal) => {
  const [en, zh, EF, z, thD] = metals[k];
  const gamma = (Math.PI ** 2 * z * R * kEv) / (2 * EF);
  const A = (12 * Math.PI ** 4 * R) / (5 * thD ** 3);
  return { en, zh, EF, z, thD, gamma, A };
};

/** electronCases are a metal and a temperature in K. */
const electronCases: readonly (readonly [Metal, number])[] = [
  ["cu", 300],
  ["cu", 4],
  ["na", 300],
  ["k", 10],
  ["al", 300],
  ["ag", 2],
  ["au", 1],
  ["pb", 300],
  ["mg", 77],
  ["zn", 20],
  ["li", 300],
  ["cs", 5],
];

const electronicHeatCapacityKP: KnowledgePointDef = {
  id: "heat-capacity-of-conduction-electrons",
  title: t("The heat capacity of conduction electrons", "传导电子的热容"),
  explanation: t(
    `If the conduction electrons of a metal were a classical gas, each would add $\\frac{3}{2}k$ to the heat capacity. They add far less. Only electrons within about $kT$ of the Fermi energy can be excited, a fraction about $\\frac{kT}{E_F}$ of them, and the careful count (Sommerfeld's) gives, per mole of metal with $z$ conduction electrons per atom,

$$C_{\\text{el}} = \\frac{\\pi^{2}}{2}\\,zR\\,\\frac{kT}{E_F} = \\gamma T.$$

At room temperature this is about $1\\%$ of the lattice's $3R$, which is why the Dulong–Petit law works for metals. It grows only in proportion to $T$.

> **Watch out.** Put $kT$ and $E_F$ in the same unit, both in eV or both in J.`,
    `如果金属中的传导电子是经典气体，每个电子会给热容贡献 $\\frac{3}{2}k$。实际贡献要小得多。只有能量在费米能附近约 $kT$ 范围内的电子才能被激发，约占 $\\frac{kT}{E_F}$，仔细的计算（索末菲的）给出，每个原子有 $z$ 个传导电子的金属，每摩尔

$$C_{\\text{电}} = \\frac{\\pi^{2}}{2}\\,zR\\,\\frac{kT}{E_F} = \\gamma T.$$

室温下它约为晶格热容 $3R$ 的 $1\\%$，所以杜隆–珀蒂定律对金属同样适用。它只与 $T$ 成正比地增大。

> **注意。** $kT$ 和 $E_F$ 要用同一单位，都用 eV 或都用 J。`,
  ),
  generate(rng) {
    const [k, T] = rng.cycle(electronCases);
    const { en, zh, EF, z } = metal(k);
    const kT = kEv * T;
    const C = (Math.PI ** 2 / 2) * z * R * (kT / EF);
    return ask(
      t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has $z = ${z}$ conduction electron${z > 1 ? "s" : ""} per atom and a Fermi energy of $${EF}\\ \\mathrm{eV}$. What is the electrons' molar heat capacity at $${T}\\ \\mathrm{K}$? ($${RTex}$, $${kEvTex}$)`,
        `${zh}每个原子有 $z = ${z}$ 个传导电子，费米能为 $${EF}\\ \\mathrm{eV}$。在 $${T}\\ \\mathrm{K}$ 时电子的摩尔热容是多少？（$${RTex}$，$${kEvTex}$）`,
      ),
      C,
      "J/(mol·K)",
      [
        slip(
          1.5 * z * R,
          t(
            "That is the classical value; only electrons within about $kT$ of $E_F$ can take up heat.",
            "那是经典值；只有费米能附近约 $kT$ 范围内的电子才能吸收热量。",
          ),
        ),
        ...(z > 1
          ? [slip(C / z, t(`Count all $z = ${z}$ conduction electrons per atom.`, `要计入每个原子的全部 $z = ${z}$ 个传导电子。`))]
          : []),
        slip(z * R * (kT / EF), t("Keep the factor $\\frac{\\pi^{2}}{2}$.", "要保留因子 $\\frac{\\pi^{2}}{2}$。")),
      ],
      withCheck(
        t(
          `Here $kT = 8.62 \\times 10^{-5} \\times ${T} \\approx ${s(kT)}\\ \\mathrm{eV}$, so $\\frac{kT}{E_F} \\approx ${s(kT / EF)}$.

$$C_{\\text{el}} = \\frac{\\pi^{2}}{2} \\times ${z} \\times 8.31 \\times ${s(kT / EF)} \\approx ${sq(C, "J/(mol·K)")}.$$`,
          `这里 $kT = 8.62 \\times 10^{-5} \\times ${T} \\approx ${s(kT)}\\ \\mathrm{eV}$，所以 $\\frac{kT}{E_F} \\approx ${s(kT / EF)}$。

$$C_{\\text{电}} = \\frac{\\pi^{2}}{2} \\times ${z} \\times 8.31 \\times ${s(kT / EF)} \\approx ${sq(C, "J/(mol·K)")}.$$`,
        ),
        t(
          `It is a small fraction of the classical $\\frac{3}{2}zR = ${s(1.5 * z * R)}\\ \\mathrm{J/(mol \\cdot K)}$, because $kT \\ll E_F$. ✓`,
          `它只是经典值 $\\frac{3}{2}zR = ${s(1.5 * z * R)}\\ \\mathrm{J/(mol \\cdot K)}$ 的一小部分，因为 $kT \\ll E_F$。✓`,
        ),
      ),
    );
  },
};

/** crossovers are the metals whose crossover temperature is asked. */
const crossovers: readonly Metal[] = ["cu", "na", "k", "ag", "au", "al", "li", "mg", "zn", "pb", "ca", "cs"];

const crossoverKP: KnowledgePointDef = {
  id: "electrons-versus-lattice",
  title: t("Electrons versus the lattice", "电子与晶格的比较"),
  explanation: t(
    `At low temperature a metal's heat capacity has two parts: the electrons' $\\gamma T$ and the lattice's Debye law $AT^{3}$,

$$C = \\gamma T + AT^{3},\\qquad \\gamma = \\frac{\\pi^{2}zRk}{2E_F},\\qquad A = \\frac{12\\pi^{4}R}{5\\theta_D^{3}}.$$

The lattice wins at ordinary temperatures, but $T^{3}$ falls much faster than $T$. Below the crossover temperature where the two are equal,

$$T^{*} = \\sqrt{\\frac{\\gamma}{A}},$$

the electrons carry most of the heat capacity. For most metals $T^{*}$ is a few kelvin.

> **Watch out.** Setting $\\gamma T = AT^{3}$ gives $T^{2} = \\frac{\\gamma}{A}$: take the square root.`,
    `低温下金属的热容有两部分：电子的 $\\gamma T$ 和晶格的德拜定律 $AT^{3}$，

$$C = \\gamma T + AT^{3},\\qquad \\gamma = \\frac{\\pi^{2}zRk}{2E_F},\\qquad A = \\frac{12\\pi^{4}R}{5\\theta_D^{3}}.$$

在通常温度下晶格占优，但 $T^{3}$ 比 $T$ 下降得快得多。在两者相等的交叉温度

$$T^{*} = \\sqrt{\\frac{\\gamma}{A}}$$

以下，热容主要来自电子。对大多数金属，$T^{*}$ 只有几开。

> **注意。** 令 $\\gamma T = AT^{3}$ 得到 $T^{2} = \\frac{\\gamma}{A}$：要开平方。`,
  ),
  generate(rng) {
    const k = rng.cycle(crossovers);
    const { en, zh, EF, z, thD, gamma, A } = metal(k);
    const Ts = Math.sqrt(gamma / A);
    return ask(
      t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has $z = ${z}$, $E_F = ${EF}\\ \\mathrm{eV}$ and Debye temperature $\\theta_D = ${thD}\\ \\mathrm{K}$. Below what temperature does the electrons' heat capacity exceed the lattice's? ($${RTex}$, $${kEvTex}$)`,
        `${zh}的 $z = ${z}$，$E_F = ${EF}\\ \\mathrm{eV}$，德拜温度 $\\theta_D = ${thD}\\ \\mathrm{K}$。在什么温度以下电子的热容超过晶格的热容？（$${RTex}$，$${kEvTex}$）`,
      ),
      Ts,
      "K",
      [
        slip(
          gamma / A,
          t(
            "$\\gamma T = AT^{3}$ gives $T^{2} = \\frac{\\gamma}{A}$: take the square root.",
            "$\\gamma T = AT^{3}$ 给出 $T^{2} = \\frac{\\gamma}{A}$：要开平方。",
          ),
        ),
        slip(Math.sqrt(A / gamma), t("It is $\\sqrt{\\gamma/A}$, not its inverse.", "是 $\\sqrt{\\gamma/A}$，不是它的倒数。")),
        slip(
          (gamma / A) ** (1 / 3),
          t(
            "The powers differ by two, $T$ and $T^{3}$, so take a square root, not a cube root.",
            "幂次 $T$ 与 $T^{3}$ 相差 2，所以开平方，不是开立方。",
          ),
        ),
      ],
      withCheck(
        t(
          `The coefficients are $\\gamma = \\frac{\\pi^{2} \\times ${z} \\times 8.31 \\times 8.62 \\times 10^{-5}}{2 \\times ${EF}} \\approx ${s(gamma)}\\ \\mathrm{J/(mol \\cdot K^2)}$ and $A = \\frac{12\\pi^{4} \\times 8.31}{5 \\times ${thD}^{3}} \\approx ${s(A)}\\ \\mathrm{J/(mol \\cdot K^4)}$.

$$T^{*} = \\sqrt{\\frac{\\gamma}{A}} = \\sqrt{\\frac{${s(gamma)}}{${s(A)}}} \\approx ${sq(Ts, "K")}.$$`,
          `系数 $\\gamma = \\frac{\\pi^{2} \\times ${z} \\times 8.31 \\times 8.62 \\times 10^{-5}}{2 \\times ${EF}} \\approx ${s(gamma)}\\ \\mathrm{J/(mol \\cdot K^2)}$，$A = \\frac{12\\pi^{4} \\times 8.31}{5 \\times ${thD}^{3}} \\approx ${s(A)}\\ \\mathrm{J/(mol \\cdot K^4)}$。

$$T^{*} = \\sqrt{\\frac{\\gamma}{A}} = \\sqrt{\\frac{${s(gamma)}}{${s(A)}}} \\approx ${sq(Ts, "K")}.$$`,
        ),
        t(
          `At $T^{*}$ the two parts are equal: $\\gamma T^{*} \\approx ${s(gamma * Ts)}$ and $A T^{*3} \\approx ${s(A * Ts ** 3)}\\ \\mathrm{J/(mol \\cdot K)}$. ✓`,
          `在 $T^{*}$ 处两部分相等：$\\gamma T^{*} \\approx ${s(gamma * Ts)}$，$A T^{*3} \\approx ${s(A * Ts ** 3)}\\ \\mathrm{J/(mol \\cdot K)}$。✓`,
        ),
      ),
    );
  },
};

/** plots are a metal and whether its Debye temperature ("D") or its Fermi energy ("F") is asked from the plot. */
const plots: readonly (readonly [Metal, "D" | "F"])[] = [
  ["cu", "D"],
  ["ag", "D"],
  ["au", "D"],
  ["na", "D"],
  ["al", "D"],
  ["zn", "D"],
  ["cu", "F"],
  ["k", "F"],
  ["li", "F"],
  ["mg", "F"],
  ["ca", "F"],
  ["al", "F"],
];

/** niceStep picks a grid step from 1, 2 and 5 times a power of ten so that `top` spans about four to six steps. */
function niceStep(top: number): number {
  const p = 10 ** Math.floor(Math.log10(top / 5));
  for (const m of [1, 2, 5, 10]) if (top / (m * p) <= 6) return m * p;
  return 10 * p;
}

const ctPlotKP: KnowledgePointDef = {
  id: "reading-a-c-over-t-plot",
  title: t("Reading a plot of $C/T$ against $T^2$", "读 $C/T$–$T^2$ 图"),
  explanation: t(
    `Divide $C = \\gamma T + AT^{3}$ by $T$:

$$\\frac{C}{T} = \\gamma + AT^{2}.$$

Plotted against $T^{2}$, low-temperature measurements fall on a straight line. Its **intercept** is the electronic coefficient $\\gamma$, and its **slope** is the lattice coefficient $A$. From them,

$$E_F = \\frac{\\pi^{2}zRk}{2\\gamma},\\qquad \\theta_D = \\left(\\frac{12\\pi^{4}R}{5A}\\right)^{1/3}.$$

This is how both numbers are measured for real metals.

> **Watch out.** The plot is usually in millijoules: convert $\\gamma$ to $\\mathrm{J/(mol \\cdot K^2)}$ and $A$ to $\\mathrm{J/(mol \\cdot K^4)}$ first.`,
    `把 $C = \\gamma T + AT^{3}$ 除以 $T$：

$$\\frac{C}{T} = \\gamma + AT^{2}.$$

以 $T^{2}$ 为横轴作图，低温测量值落在一条直线上。它的**截距**是电子系数 $\\gamma$，**斜率**是晶格系数 $A$。由它们得到

$$E_F = \\frac{\\pi^{2}zRk}{2\\gamma},\\qquad \\theta_D = \\left(\\frac{12\\pi^{4}R}{5A}\\right)^{1/3}.$$

实际金属的这两个量就是这样测出的。

> **注意。** 图的单位通常是毫焦：先把 $\\gamma$ 换成 $\\mathrm{J/(mol \\cdot K^2)}$，把 $A$ 换成 $\\mathrm{J/(mol \\cdot K^4)}$。`,
  ),
  generate(rng) {
    const [k, what] = rng.cycle(plots);
    const { en, zh, z, gamma, A } = metal(k);
    const y = (x: number) => (gamma + A * x) * 1000;
    const y1 = Number(y(4).toPrecision(3));
    const y2 = Number(y(16).toPrecision(3));
    const slopeM = (y2 - y1) / 12;
    const g0 = y1 - 4 * slopeM;
    const top = y(20);
    const step = niceStep(top);
    const yMax = step * Math.ceil(top / step + 0.2);
    const figure = fig(
      graph({ xMax: 20, xStep: 4, yMin: 0, yMax, yStep: step, xName: "T²", yName: "C/T" }, [
        {
          kind: "line",
          points: [
            [0, y(0)],
            [20, y(20)],
          ],
          accent: true,
        },
        { kind: "point", at: [4, y1], label: `(4, ${y1})`, dir: "se" },
        { kind: "point", at: [16, y2], label: `(16, ${y2})`, dir: "se" },
      ]),
      `A straight line of C over T, in millijoules per mole per kelvin squared, against T squared, in kelvin squared, for ${en}. It meets the vertical axis above zero and passes through (4, ${y1}) and (16, ${y2}).`,
      `${zh}的 C/T（单位 mJ/(mol·K²)）对 T²（单位 K²）的直线。它与纵轴交于零以上，经过点 (4, ${y1}) 和 (16, ${y2})。`,
    );
    const isD = what === "D";
    const Aj = slopeM / 1000;
    const gj = g0 / 1000;
    const thD = ((12 * Math.PI ** 4 * R) / (5 * Aj)) ** (1 / 3);
    const EF = (Math.PI ** 2 * z * R * kEv) / (2 * gj);
    const fit = t(
      `The slope is $A = \\frac{${y2} - ${y1}}{16 - 4} \\approx ${s(slopeM)}\\ \\mathrm{mJ/(mol \\cdot K^4)}$ and the intercept $\\gamma = ${y1} - 4 \\times ${s(slopeM)} \\approx ${s(g0)}\\ \\mathrm{mJ/(mol \\cdot K^2)}$.`,
      `斜率 $A = \\frac{${y2} - ${y1}}{16 - 4} \\approx ${s(slopeM)}\\ \\mathrm{mJ/(mol \\cdot K^4)}$，截距 $\\gamma = ${y1} - 4 \\times ${s(slopeM)} \\approx ${s(g0)}\\ \\mathrm{mJ/(mol \\cdot K^2)}$。`,
    );
    const prompt = t(
      `The graph shows low-temperature measurements of the heat capacity of ${en}, plotted as $C/T$ in $\\mathrm{mJ/(mol \\cdot K^2)}$ against $T^{2}$ in $\\mathrm{K^2}$. ${isD ? "What Debye temperature do they give?" : `With $z = ${z}$, what Fermi energy do they give?`} ($${RTex}$, $${kEvTex}$)`,
      `图中是${zh}热容的低温测量值，以 $C/T$（单位 $\\mathrm{mJ/(mol \\cdot K^2)}$）对 $T^{2}$（单位 $\\mathrm{K^2}$）作图。${isD ? "由此得到的德拜温度是多少？" : `取 $z = ${z}$，由此得到的费米能是多少？`}（$${RTex}$，$${kEvTex}$）`,
    );
    const p = isD
      ? ask(
          prompt,
          thD,
          "K",
          [
            slip(((12 * Math.PI ** 4 * R) / (5 * slopeM)) ** (1 / 3), t("Convert the slope from mJ to J first.", "先把斜率从 mJ 换成 J。")),
            slip(
              ((12 * Math.PI ** 4 * R) / (5 * (y2 / 16 / 1000))) ** (1 / 3),
              t(
                "The slope is the rise between the two points, not a point's height over its $T^{2}$: the line does not pass through the origin.",
                "斜率是两点之间的升高量除以间距，不是某一点的高度除以它的 $T^{2}$：直线不过原点。",
              ),
            ),
          ],
          withCheck(
            t(
              `${fit.en}

$$\\theta_D = \\left(\\frac{12\\pi^{4}R}{5A}\\right)^{1/3} = \\left(\\frac{12\\pi^{4} \\times 8.31}{5 \\times ${s(Aj)}}\\right)^{1/3} \\approx ${sq(thD, "K")}.$$`,
              `${fit["zh-CN"]}

$$\\theta_D = \\left(\\frac{12\\pi^{4}R}{5A}\\right)^{1/3} = \\left(\\frac{12\\pi^{4} \\times 8.31}{5 \\times ${s(Aj)}}\\right)^{1/3} \\approx ${sq(thD, "K")}.$$`,
            ),
            t(
              "Debye temperatures of metals lie between tens and hundreds of kelvin; a steeper slope means a softer lattice and a lower $\\theta_D$. ✓",
              "金属的德拜温度在几十到几百开之间；斜率越大，晶格越软，$\\theta_D$ 越低。✓",
            ),
          ),
        )
      : ask(
          prompt,
          EF,
          "eV",
          [
            slip(
              (Math.PI ** 2 * z * R * kEv) / (2 * (y1 / 1000)),
              t(
                "Use the intercept at $T^{2} = 0$, not the height of a measured point.",
                "要用 $T^{2} = 0$ 处的截距，不是某个测量点的高度。",
              ),
            ),
            slip((Math.PI ** 2 * z * R * kEv) / (2 * g0), t("Convert $\\gamma$ from mJ to J first.", "先把 $\\gamma$ 从 mJ 换成 J。")),
            ...(z > 1 ? [slip(EF / z, t(`Include $z = ${z}$ electrons per atom.`, `要计入每个原子的 $z = ${z}$ 个电子。`))] : []),
          ],
          withCheck(
            t(
              `${fit.en}

$$E_F = \\frac{\\pi^{2}zRk}{2\\gamma} = \\frac{\\pi^{2} \\times ${z} \\times 8.31 \\times 8.62 \\times 10^{-5}}{2 \\times ${s(gj)}} \\approx ${sq(EF, "eV")}.$$`,
              `${fit["zh-CN"]}

$$E_F = \\frac{\\pi^{2}zRk}{2\\gamma} = \\frac{\\pi^{2} \\times ${z} \\times 8.31 \\times 8.62 \\times 10^{-5}}{2 \\times ${s(gj)}} \\approx ${sq(EF, "eV")}.$$`,
            ),
            t("Fermi energies of metals are a few electronvolts, as found. ✓", "金属的费米能为几个电子伏，与结果一致。✓"),
          ),
        );
    return { ...p, figure };
  },
};

/** electronicHeatCapacityOfMetals teaches the Sommerfeld heat capacity of conduction electrons, the crossover with the lattice's Debye law, and reading γ and A from a plot of C/T against T². */
export const electronicHeatCapacityOfMetals: TopicDef = {
  id: "electronic-heat-capacity-of-metals",
  title: t("The Heat Capacity of Metals at Low Temperature", "金属的低温热容"),
  summary: t(
    "Find the heat capacity $\\frac{\\pi^2}{2}zR\\,kT/E_F$ of a metal's conduction electrons, the temperature $\\sqrt{\\gamma/A}$ below which they outweigh the lattice, and the Fermi energy and Debye temperature from a plot of $C/T$ against $T^2$.",
    "求金属传导电子的热容 $\\frac{\\pi^2}{2}zR\\,kT/E_F$，电子热容超过晶格热容的温度 $\\sqrt{\\gamma/A}$，以及由 $C/T$–$T^2$ 图求费米能和德拜温度。",
  ),
  strand: "thermal",
  prerequisites: ["degenerate-fermi-gas", "debye-theory-of-solids"],
  encompasses: [],
  intro: t(
    `A metal is full of free electrons, a gas of about one per atom. Classical physics says they should add $\\frac{3}{2}R$ per mole to the heat capacity, half again as much as the lattice. Measurements found almost nothing: one of the puzzles that classical physics could not solve.

The Pauli principle solves it. The electrons fill every state up to the Fermi energy, several electronvolts, and only those within about $kT$ of the top can be excited. Their heat capacity is smaller by a factor of about $\\frac{kT}{E_F}$, and grows only in proportion to $T$.

Near absolute zero, though, the lattice's $T^{3}$ law falls faster still, and the electrons take over. Plotting $C/T$ against $T^{2}$ separates the two and measures both.`,
    `金属中充满自由电子，大约每个原子一个，构成一种气体。经典物理说它们应当给每摩尔的热容增加 $\\frac{3}{2}R$，相当于晶格的一半。测量却几乎什么也没发现：这是经典物理无法解开的难题之一。

泡利原理解开了它。电子填满了直到费米能（几个电子伏）的所有状态，只有能量在顶部附近约 $kT$ 范围内的电子才能被激发。它们的热容小了约 $\\frac{kT}{E_F}$ 倍，并且只与 $T$ 成正比地增大。

不过在接近绝对零度时，晶格的 $T^{3}$ 定律下降得更快，电子就占了上风。以 $C/T$ 对 $T^{2}$ 作图，就能把两者分开，并同时测出它们。`,
  ),
  knowledgePoints: [electronicHeatCapacityKP, crossoverKP, ctPlotKP],
};

// Heat capacity of diatomic gases

/** diatomics are a molecule's names, its reduced mass in u and its bond length in pm. */
const diatomics = [
  ["hydrogen, H₂", "氢分子 H₂", 0.504, 74.1],
  ["hydrogen deuteride, HD", "氘化氢 HD", 0.672, 74.1],
  ["deuterium, D₂", "氘分子 D₂", 1.007, 74.1],
  ["nitrogen, N₂", "氮分子 N₂", 7.0, 109.8],
  ["oxygen, O₂", "氧分子 O₂", 8.0, 120.7],
  ["carbon monoxide, CO", "一氧化碳 CO", 6.86, 112.8],
  ["hydrogen chloride, HCl", "氯化氢 HCl", 0.98, 127.5],
  ["nitric oxide, NO", "一氧化氮 NO", 7.47, 115.1],
  ["chlorine, Cl₂", "氯分子 Cl₂", 17.5, 198.8],
  ["hydrogen fluoride, HF", "氟化氢 HF", 0.957, 91.7],
  ["hydrogen bromide, HBr", "溴化氢 HBr", 0.995, 141.4],
  ["iodine, I₂", "碘分子 I₂", 63.5, 266.6],
] as const;

const rotationalTemperatureKP: KnowledgePointDef = {
  id: "rotational-temperature",
  title: t("The rotational temperature", "转动特征温度"),
  explanation: t(
    `A diatomic molecule with moment of inertia $I = \\mu r^{2}$, where $\\mu = \\frac{m_1m_2}{m_1 + m_2}$ is the reduced mass and $r$ the bond length, has rotational levels $E_j = j(j + 1)\\frac{\\hbar^{2}}{2I}$. The spacing sets a **rotational temperature**

$$\\theta_r = \\frac{\\hbar^{2}}{2Ik} = \\frac{h^{2}}{8\\pi^{2}Ik}.$$

Well above $\\theta_r$ rotation takes its full equipartition share, $kT$ per molecule; well below it, rotation is frozen. For most molecules $\\theta_r$ is a few kelvin, so rotation is always active in the gas; hydrogen, light and small, is the exception, with $\\theta_r \\approx 88\\ \\mathrm{K}$.

> **Watch out.** Use the **reduced** mass, not the total mass, and the bond length in metres.`,
    `转动惯量为 $I = \\mu r^{2}$ 的双原子分子（$\\mu = \\frac{m_1m_2}{m_1 + m_2}$ 是约化质量，$r$ 是键长）的转动能级为 $E_j = j(j + 1)\\frac{\\hbar^{2}}{2I}$。能级间隔决定了**转动特征温度**

$$\\theta_r = \\frac{\\hbar^{2}}{2Ik} = \\frac{h^{2}}{8\\pi^{2}Ik}.$$

远高于 $\\theta_r$ 时，转动按能量均分获得完整的份额，每个分子 $kT$；远低于它时，转动被冻结。大多数分子的 $\\theta_r$ 只有几开，所以在气态中转动总是激发的；又轻又小的氢是例外，$\\theta_r \\approx 88\\ \\mathrm{K}$。

> **注意。** 要用**约化**质量，不是总质量；键长用米。`,
  ),
  generate(rng) {
    const [en, zh, mu, r] = rng.cycle(diatomics);
    const I = mu * u * (r * 1e-12) ** 2;
    const th = (h * h) / (8 * Math.PI ** 2 * I * kB);
    return ask(
      t(
        `For ${en}, the reduced mass is $${mu}\\ \\mathrm{u}$ and the bond length $${r}\\ \\mathrm{pm}$. What is its rotational temperature $\\theta_r$? ($${uTex}$, $${hTex}$, $${kTex}$)`,
        `${zh}的约化质量为 $${mu}\\ \\mathrm{u}$，键长为 $${r}\\ \\mathrm{pm}$。它的转动特征温度 $\\theta_r$ 是多少？（$${uTex}$，$${hTex}$，$${kTex}$）`,
      ),
      th,
      "K",
      [
        slip(
          (h * h) / (8 * I * kB),
          t(
            "$\\hbar = \\frac{h}{2\\pi}$, so $\\frac{\\hbar^{2}}{2I}$ has $8\\pi^{2}$ under $h^{2}$.",
            "$\\hbar = \\frac{h}{2\\pi}$，所以 $\\frac{\\hbar^{2}}{2I}$ 中 $h^{2}$ 下面有 $8\\pi^{2}$。",
          ),
        ),
        slip(
          (h * h) / (4 * Math.PI ** 2 * I * kB),
          t(
            "The level spacing scale is $\\frac{\\hbar^{2}}{2I}$, with the factor 2.",
            "能级间隔的尺度是 $\\frac{\\hbar^{2}}{2I}$，有因子 2。",
          ),
        ),
        slip(
          (h * h) / (8 * Math.PI ** 2 * mu * u * (r * 1e-12) * kB),
          t("$I = \\mu r^{2}$: square the bond length.", "$I = \\mu r^{2}$：键长要平方。"),
        ),
      ],
      withCheck(
        t(
          `The moment of inertia is $I = \\mu r^{2} = ${mu} \\times 1.66 \\times 10^{-27} \\times (${r} \\times 10^{-12})^{2} \\approx ${s(I)}\\ \\mathrm{kg \\cdot m^2}$.

$$\\theta_r = \\frac{h^{2}}{8\\pi^{2}Ik} = \\frac{(6.63 \\times 10^{-34})^{2}}{8\\pi^{2} \\times ${s(I)} \\times 1.38 \\times 10^{-23}} \\approx ${sq(th, "K")}.$$`,
          `转动惯量 $I = \\mu r^{2} = ${mu} \\times 1.66 \\times 10^{-27} \\times (${r} \\times 10^{-12})^{2} \\approx ${s(I)}\\ \\mathrm{kg \\cdot m^2}$。

$$\\theta_r = \\frac{h^{2}}{8\\pi^{2}Ik} = \\frac{(6.63 \\times 10^{-34})^{2}}{8\\pi^{2} \\times ${s(I)} \\times 1.38 \\times 10^{-23}} \\approx ${sq(th, "K")}.$$`,
        ),
        t(
          th > 10
            ? "A light hydrogen atom makes $I$ small and $\\theta_r$ large, tens of kelvin, as for every hydride. ✓"
            : "Two heavy atoms make $I$ large and $\\theta_r$ a few kelvin or less, so rotation is fully active in the gas. ✓",
          th > 10
            ? "轻的氢原子使 $I$ 很小、$\\theta_r$ 很大，达到几十开，所有氢化物都是如此。✓"
            : "两个重原子使 $I$ 很大、$\\theta_r$ 只有几开或更低，所以气态中转动完全激发。✓",
        ),
      ),
    );
  },
};

/** vibrations are a molecule's names, its vibrational frequency in Hz and a temperature in K. */
const vibrations = [
  ["chlorine", "氯气", 1.68e13, 300],
  ["chlorine", "氯气", 1.68e13, 1000],
  ["iodine vapour", "碘蒸气", 6.43e12, 300],
  ["iodine vapour", "碘蒸气", 6.43e12, 600],
  ["bromine vapour", "溴蒸气", 9.79e12, 400],
  ["oxygen", "氧气", 4.74e13, 1000],
  ["oxygen", "氧气", 4.74e13, 2000],
  ["nitrogen", "氮气", 7.07e13, 1000],
  ["nitrogen", "氮气", 7.07e13, 3000],
  ["carbon monoxide", "一氧化碳", 6.5e13, 1500],
  ["hydrogen chloride", "氯化氢", 8.97e13, 2000],
  ["fluorine", "氟气", 2.75e13, 500],
] as const;

const vibrationalHeatCapacityKP: KnowledgePointDef = {
  id: "vibrational-heat-capacity-of-a-gas",
  title: t("The vibrational heat capacity of a gas", "气体的振动热容"),
  explanation: t(
    `The bond of a diatomic molecule vibrates like a quantum oscillator with levels spaced $hf$. Its **vibrational temperature** is $\\theta_v = \\frac{hf}{k}$, usually thousands of kelvin. With $x = \\frac{\\theta_v}{T}$, the vibration adds to the molar heat capacity

$$C_{\\text{vib}} = R\\,\\frac{x^{2}e^{x}}{(e^{x} - 1)^{2}}.$$

This tends to the full equipartition value $R$ (kinetic plus potential) when $T \\gg \\theta_v$, and to zero, exponentially, when $T \\ll \\theta_v$. That is why the molar $C_V$ of nitrogen at room temperature is $\\frac{5}{2}R$, not $\\frac{7}{2}R$.

> **Watch out.** One vibrating bond gives up to $R$, not $\\frac{1}{2}R$: it has both kinetic and potential energy.`,
    `双原子分子的化学键像量子谐振子一样振动，能级间隔为 $hf$。它的**振动特征温度** $\\theta_v = \\frac{hf}{k}$，通常为几千开。令 $x = \\frac{\\theta_v}{T}$，振动给摩尔热容的贡献为

$$C_{\\text{振}} = R\\,\\frac{x^{2}e^{x}}{(e^{x} - 1)^{2}}.$$

$T \\gg \\theta_v$ 时它趋于能量均分的完整值 $R$（动能加势能）；$T \\ll \\theta_v$ 时它按指数趋于零。所以室温下氮气的摩尔 $C_V$ 是 $\\frac{5}{2}R$，而不是 $\\frac{7}{2}R$。

> **注意。** 一个振动的键最多贡献 $R$，不是 $\\frac{1}{2}R$：它既有动能又有势能。`,
  ),
  generate(rng) {
    const [en, zh, f, T] = rng.cycle(vibrations);
    const th = (h * f) / kB;
    const x = th / T;
    const ein = (y: number) => (y * y * Math.exp(y)) / (Math.exp(y) - 1) ** 2;
    const C = R * ein(x);
    return ask(
      t(
        `The molecules of ${en} vibrate at $${s(f)}\\ \\mathrm{Hz}$. What does vibration add to the gas's molar heat capacity at $${T}\\ \\mathrm{K}$? ($${hTex}$, $${kTex}$, $${RTex}$)`,
        `${zh}分子的振动频率为 $${s(f)}\\ \\mathrm{Hz}$。在 $${T}\\ \\mathrm{K}$ 时振动给这种气体的摩尔热容贡献多少？（$${hTex}$，$${kTex}$，$${RTex}$）`,
      ),
      C,
      "J/(mol·K)",
      [
        slip(
          R,
          t(
            "$R$ is the high-temperature limit; here $T$ is not far above $\\theta_v$.",
            "$R$ 是高温极限；这里 $T$ 并不远高于 $\\theta_v$。",
          ),
        ),
        slip(
          R * x * x * Math.exp(-x),
          t(
            "Keep the full $\\frac{x^{2}e^{x}}{(e^{x} - 1)^{2}}$; dropping the $-1$ only works when $x \\gg 1$.",
            "要用完整的 $\\frac{x^{2}e^{x}}{(e^{x} - 1)^{2}}$；只有 $x \\gg 1$ 时才能略去 $-1$。",
          ),
        ),
        slip(
          R * ein(1 / x),
          t("$x = \\frac{\\theta_v}{T}$, not $\\frac{T}{\\theta_v}$.", "$x = \\frac{\\theta_v}{T}$，不是 $\\frac{T}{\\theta_v}$。"),
        ),
        slip(
          0.5 * R * ein(x),
          t(
            "A vibration has potential as well as kinetic energy: the limit is $R$, not $\\frac{1}{2}R$.",
            "振动既有动能又有势能：极限是 $R$，不是 $\\frac{1}{2}R$。",
          ),
        ),
      ],
      withCheck(
        t(
          `The vibrational temperature is $\\theta_v = \\frac{hf}{k} = \\frac{6.63 \\times 10^{-34} \\times ${s(f)}}{1.38 \\times 10^{-23}} \\approx ${sq(th, "K")}$, so $x = \\frac{\\theta_v}{T} \\approx ${s(x)}$.

$$C_{\\text{vib}} = R\\,\\frac{x^{2}e^{x}}{(e^{x} - 1)^{2}} = 8.31 \\times ${s(ein(x))} \\approx ${sq(C, "J/(mol·K)")}.$$`,
          `振动特征温度 $\\theta_v = \\frac{hf}{k} = \\frac{6.63 \\times 10^{-34} \\times ${s(f)}}{1.38 \\times 10^{-23}} \\approx ${sq(th, "K")}$，所以 $x = \\frac{\\theta_v}{T} \\approx ${s(x)}$。

$$C_{\\text{振}} = R\\,\\frac{x^{2}e^{x}}{(e^{x} - 1)^{2}} = 8.31 \\times ${s(ein(x))} \\approx ${sq(C, "J/(mol·K)")}.$$`,
        ),
        t(
          x > 3
            ? "With $T$ well below $\\theta_v$, the vibration is mostly frozen: a small part of $R$. ✓"
            : "With $T$ comparable to or above $\\theta_v$, the vibration is mostly active: close to $R$, but below it. ✓",
          x > 3
            ? "$T$远低于 $\\theta_v$，振动基本被冻结：只有 $R$ 的一小部分。✓"
            : "$T$ 与 $\\theta_v$ 相当或更高，振动基本激发：接近 $R$，但低于它。✓",
        ),
      ),
    );
  },
};

/** einsteinC is the Einstein function x²eˣ/(eˣ − 1)², the share of R a mode with characteristic temperature θ gives at temperature T. */
const einsteinC = (theta: number, T: number) => {
  const x = theta / T;
  return x > 200 ? 0 : (x * x * Math.exp(x)) / (Math.exp(x) - 1) ** 2;
};

/** staircaseFigure is a sketch of the molar C_V of hydrogen gas, in units of R, against log₁₀ T. */
const staircaseFigure = fig(
  graph({ xMax: 4, xStep: 1, yMin: 0, yMax: 4, yStep: 0.5, xName: "log₁₀ T", yName: "Cᵥ/R", yLabelEvery: 2 }, [
    {
      kind: "line",
      points: [
        [0, 1.5],
        [4, 1.5],
      ],
      dashed: true,
    },
    {
      kind: "line",
      points: [
        [0, 2.5],
        [4, 2.5],
      ],
      dashed: true,
    },
    {
      kind: "line",
      points: [
        [0, 3.5],
        [4, 3.5],
      ],
      dashed: true,
    },
    {
      kind: "line",
      points: Array.from({ length: 121 }, (_, i) => {
        const lx = 0.6 + (3.4 * i) / 120;
        const T = 10 ** lx;
        return [lx, 1.5 + einsteinC(2 * 88, T) + einsteinC(6332, T)] as [number, number];
      }),
      accent: true,
    },
    { kind: "label", at: [0.7, 1.5], text: "3/2", dir: "n" },
    { kind: "label", at: [2.6, 2.5], text: "5/2", dir: "n" },
    { kind: "label", at: [3.9, 3.5], text: "7/2", dir: "n" },
    { kind: "label", at: [2.05, 1.85], text: "θᵣ", dir: "e" },
    { kind: "label", at: [3.8, 3], text: "θᵥ", dir: "w" },
  ]),
  "A sketch of the molar heat capacity at constant volume of hydrogen gas, in units of R, against the base-ten logarithm of the temperature. It sits at 3/2 at low temperature, climbs to 5/2 around the rotational temperature, near 100 K, stays flat, then climbs towards 7/2 around the vibrational temperature of several thousand kelvin. Dashed lines mark 3/2, 5/2 and 7/2.",
  "氢气等体摩尔热容（以 R 为单位）对温度常用对数的示意图。低温时为 3/2，在转动特征温度（约 100 K）附近升到 5/2 并保持平坦，在几千开的振动特征温度附近再向 7/2 上升。虚线标出 3/2、5/2 和 7/2。",
);

const stepCats = {
  three: {
    name: t("$\\frac{3}{2}R$", "$\\frac{3}{2}R$"),
    not: t("That needs $T \\ll \\theta_r$, with rotation frozen too.", "那需要 $T \\ll \\theta_r$，连转动也被冻结。"),
  },
  five: {
    name: t("$\\frac{5}{2}R$", "$\\frac{5}{2}R$"),
    not: t(
      "That needs $\\theta_r \\ll T \\ll \\theta_v$: rotation active, vibration frozen.",
      "那需要 $\\theta_r \\ll T \\ll \\theta_v$：转动激发，振动冻结。",
    ),
  },
  seven: {
    name: t("$\\frac{7}{2}R$", "$\\frac{7}{2}R$"),
    not: t("That needs $T \\gtrsim \\theta_v$, with vibration active too.", "那需要 $T \\gtrsim \\theta_v$，振动也被激发。"),
  },
} as const;

const stepCases: readonly Case<keyof typeof stepCats>[] = [
  {
    q: t(
      "Hydrogen gas ($\\theta_r = 88\\ \\mathrm{K}$, $\\theta_v = 6300\\ \\mathrm{K}$) at low pressure and $25\\ \\mathrm{K}$: about what is its molar $C_V$?",
      "低压下 $25\\ \\mathrm{K}$ 的氢气（$\\theta_r = 88\\ \\mathrm{K}$，$\\theta_v = 6300\\ \\mathrm{K}$）：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "three",
    reason: t(
      "$25\\ \\mathrm{K}$ is well below $\\theta_r$: only translation is active.",
      "$25\\ \\mathrm{K}$ 远低于 $\\theta_r$：只有平动被激发。",
    ),
  },
  {
    q: t(
      "Hydrogen deuteride gas ($\\theta_r = 66\\ \\mathrm{K}$, $\\theta_v = 5500\\ \\mathrm{K}$) at low pressure and $25\\ \\mathrm{K}$: about what is its molar $C_V$?",
      "低压下 $25\\ \\mathrm{K}$ 的氘化氢气体（$\\theta_r = 66\\ \\mathrm{K}$，$\\theta_v = 5500\\ \\mathrm{K}$）：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "three",
    reason: t("$25\\ \\mathrm{K}$ is well below $\\theta_r$: rotation is frozen.", "$25\\ \\mathrm{K}$ 远低于 $\\theta_r$：转动被冻结。"),
  },
  {
    q: t(
      "A diatomic gas with $\\theta_r = 50\\ \\mathrm{K}$ and $\\theta_v = 3000\\ \\mathrm{K}$ at $5\\ \\mathrm{K}$: about what is its molar $C_V$?",
      "某双原子气体 $\\theta_r = 50\\ \\mathrm{K}$，$\\theta_v = 3000\\ \\mathrm{K}$，温度 $5\\ \\mathrm{K}$：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "three",
    reason: t(
      "$5\\ \\mathrm{K}$ is a tenth of $\\theta_r$: only the three translational quadratic terms count.",
      "$5\\ \\mathrm{K}$ 只有 $\\theta_r$ 的十分之一：只有三个平动平方项起作用。",
    ),
  },
  {
    q: t(
      "Hydrogen gas ($\\theta_r = 88\\ \\mathrm{K}$, $\\theta_v = 6300\\ \\mathrm{K}$) at low pressure and $20\\ \\mathrm{K}$: about what is its molar $C_V$?",
      "低压下 $20\\ \\mathrm{K}$ 的氢气（$\\theta_r = 88\\ \\mathrm{K}$，$\\theta_v = 6300\\ \\mathrm{K}$）：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "three",
    reason: t(
      "$20\\ \\mathrm{K}$ is far below $\\theta_r$, so hydrogen behaves like a monatomic gas.",
      "$20\\ \\mathrm{K}$ 远低于 $\\theta_r$，所以氢气的表现像单原子气体。",
    ),
  },
  {
    q: t(
      "Nitrogen ($\\theta_r = 2.9\\ \\mathrm{K}$, $\\theta_v = 3400\\ \\mathrm{K}$) at $300\\ \\mathrm{K}$: about what is its molar $C_V$?",
      "$300\\ \\mathrm{K}$ 的氮气（$\\theta_r = 2.9\\ \\mathrm{K}$，$\\theta_v = 3400\\ \\mathrm{K}$）：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "five",
    reason: t(
      "$\\theta_r \\ll 300\\ \\mathrm{K} \\ll \\theta_v$: translation and rotation are active, vibration frozen.",
      "$\\theta_r \\ll 300\\ \\mathrm{K} \\ll \\theta_v$：平动和转动激发，振动冻结。",
    ),
  },
  {
    q: t(
      "Hydrogen gas ($\\theta_r = 88\\ \\mathrm{K}$, $\\theta_v = 6300\\ \\mathrm{K}$) at $600\\ \\mathrm{K}$: about what is its molar $C_V$?",
      "$600\\ \\mathrm{K}$ 的氢气（$\\theta_r = 88\\ \\mathrm{K}$，$\\theta_v = 6300\\ \\mathrm{K}$）：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "five",
    reason: t(
      "$600\\ \\mathrm{K}$ is well above $\\theta_r$ and well below $\\theta_v$.",
      "$600\\ \\mathrm{K}$ 远高于 $\\theta_r$，远低于 $\\theta_v$。",
    ),
  },
  {
    q: t(
      "Carbon monoxide ($\\theta_r = 2.8\\ \\mathrm{K}$, $\\theta_v = 3100\\ \\mathrm{K}$) at $350\\ \\mathrm{K}$: about what is its molar $C_V$?",
      "$350\\ \\mathrm{K}$ 的一氧化碳（$\\theta_r = 2.8\\ \\mathrm{K}$，$\\theta_v = 3100\\ \\mathrm{K}$）：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "five",
    reason: t("Rotation is fully active and vibration nearly frozen: $\\frac{5}{2}R$.", "转动完全激发，振动几乎冻结：$\\frac{5}{2}R$。"),
  },
  {
    q: t(
      "Hydrogen chloride ($\\theta_r = 15\\ \\mathrm{K}$, $\\theta_v = 4300\\ \\mathrm{K}$) at $400\\ \\mathrm{K}$: about what is its molar $C_V$?",
      "$400\\ \\mathrm{K}$ 的氯化氢（$\\theta_r = 15\\ \\mathrm{K}$，$\\theta_v = 4300\\ \\mathrm{K}$）：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "five",
    reason: t(
      "$400\\ \\mathrm{K}$ lies between $\\theta_r$ and $\\theta_v$, far from both.",
      "$400\\ \\mathrm{K}$ 在 $\\theta_r$ 与 $\\theta_v$ 之间，离两者都很远。",
    ),
  },
  {
    q: t(
      "Iodine vapour ($\\theta_r = 0.05\\ \\mathrm{K}$, $\\theta_v = 310\\ \\mathrm{K}$) at $1000\\ \\mathrm{K}$: about what is its molar $C_V$?",
      "$1000\\ \\mathrm{K}$ 的碘蒸气（$\\theta_r = 0.05\\ \\mathrm{K}$，$\\theta_v = 310\\ \\mathrm{K}$）：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "seven",
    reason: t(
      "$1000\\ \\mathrm{K}$ is three times $\\theta_v$: vibration is active, adding nearly $R$.",
      "$1000\\ \\mathrm{K}$ 是 $\\theta_v$ 的三倍：振动激发，增加将近 $R$。",
    ),
  },
  {
    q: t(
      "Chlorine ($\\theta_r = 0.35\\ \\mathrm{K}$, $\\theta_v = 810\\ \\mathrm{K}$) at $2500\\ \\mathrm{K}$: about what is its molar $C_V$?",
      "$2500\\ \\mathrm{K}$ 的氯气（$\\theta_r = 0.35\\ \\mathrm{K}$，$\\theta_v = 810\\ \\mathrm{K}$）：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "seven",
    reason: t(
      "$2500\\ \\mathrm{K}$ is about three times $\\theta_v$: all of translation, rotation and vibration are active.",
      "$2500\\ \\mathrm{K}$ 约为 $\\theta_v$ 的三倍：平动、转动和振动全部激发。",
    ),
  },
  {
    q: t(
      "Bromine vapour ($\\theta_r = 0.12\\ \\mathrm{K}$, $\\theta_v = 470\\ \\mathrm{K}$) at $1500\\ \\mathrm{K}$: about what is its molar $C_V$?",
      "$1500\\ \\mathrm{K}$ 的溴蒸气（$\\theta_r = 0.12\\ \\mathrm{K}$，$\\theta_v = 470\\ \\mathrm{K}$）：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "seven",
    reason: t(
      "$1500\\ \\mathrm{K}$ is about three times $\\theta_v$: vibration adds nearly $R$.",
      "$1500\\ \\mathrm{K}$ 约为 $\\theta_v$ 的三倍：振动增加将近 $R$。",
    ),
  },
  {
    q: t(
      "Potassium vapour molecules, K₂ ($\\theta_r = 0.08\\ \\mathrm{K}$, $\\theta_v = 130\\ \\mathrm{K}$), at $800\\ \\mathrm{K}$: about what is their molar $C_V$?",
      "$800\\ \\mathrm{K}$ 的钾蒸气分子 K₂（$\\theta_r = 0.08\\ \\mathrm{K}$，$\\theta_v = 130\\ \\mathrm{K}$）：它的摩尔 $C_V$ 约为多少？",
    ),
    k: "seven",
    reason: t(
      "$800\\ \\mathrm{K}$ is six times $\\theta_v$: the soft bond vibrates fully.",
      "$800\\ \\mathrm{K}$ 是 $\\theta_v$ 的六倍：这个软键完全振动。",
    ),
  },
];

const heatCapacityStepsKP: KnowledgePointDef = {
  id: "steps-in-the-heat-capacity-of-a-diatomic-gas",
  title: t("The steps in the heat capacity of a diatomic gas", "双原子气体热容的台阶"),
  explanation: t(
    `Put the pieces together. The molar $C_V$ of a diatomic gas climbs in steps as each kind of motion thaws:

| temperature | active | $C_V$ |
| :--- | :--- | :--- |
| $T \\ll \\theta_r$ | translation | $\\frac{3}{2}R$ |
| $\\theta_r \\ll T \\ll \\theta_v$ | translation, rotation | $\\frac{5}{2}R$ |
| $T \\gg \\theta_v$ | translation, rotation, vibration | $\\frac{7}{2}R$ |

Each step happens over a range of temperature around its characteristic temperature, roughly from a fifth of it to twice it. Hydrogen is the one gas that shows all three, as the figure sketches; most others dissociate or need thousands of kelvin to reach the last.

> **Watch out.** Equipartition holds only for motions whose level spacing is small next to $kT$.`,
    `把各部分合起来。双原子气体的摩尔 $C_V$ 随着各种运动逐一"解冻"而呈台阶式上升：

| 温度 | 激发的运动 | $C_V$ |
| :--- | :--- | :--- |
| $T \\ll \\theta_r$ | 平动 | $\\frac{3}{2}R$ |
| $\\theta_r \\ll T \\ll \\theta_v$ | 平动、转动 | $\\frac{5}{2}R$ |
| $T \\gg \\theta_v$ | 平动、转动、振动 | $\\frac{7}{2}R$ |

每个台阶出现在相应特征温度附近的一段温度范围内，大约从它的五分之一到它的两倍。氢是唯一能显示全部三个台阶的气体，如图所示；其他大多数气体会先分解，或要几千开才能到达最后一级。

> **注意。** 能量均分只适用于能级间隔远小于 $kT$ 的运动。`,
  ),
  generate: (rng) => ({
    ...classify(
      rng,
      stepCats,
      stepCases,
      t(
        "Place $T$ against $\\theta_r$ and $\\theta_v$; each motion well below its own temperature is frozen.",
        "把 $T$ 与 $\\theta_r$、$\\theta_v$ 比较；远低于各自特征温度的运动被冻结。",
      ),
    ),
    figure: staircaseFigure,
  }),
};

/** heatCapacityOfDiatomicGases teaches the rotational temperature, the vibrational heat capacity, and the steps of the heat capacity of a diatomic gas as rotation and vibration thaw. */
export const heatCapacityOfDiatomicGases: TopicDef = {
  id: "heat-capacity-of-diatomic-gases",
  title: t("Rotation, Vibration and the Heat Capacity of Gases", "转动、振动与气体的热容"),
  summary: t(
    "Find a molecule's rotational temperature $h^2/8\\pi^2Ik$, the vibrational heat capacity $R\\,x^2e^x/(e^x-1)^2$, and the steps $\\frac{3}{2}R$, $\\frac{5}{2}R$, $\\frac{7}{2}R$ of a diatomic gas's $C_V$ as rotation and vibration thaw.",
    "求分子的转动特征温度 $h^2/8\\pi^2Ik$、振动热容 $R\\,x^2e^x/(e^x-1)^2$，以及随转动和振动解冻，双原子气体 $C_V$ 的台阶 $\\frac{3}{2}R$、$\\frac{5}{2}R$、$\\frac{7}{2}R$。",
  ),
  strand: "thermal",
  prerequisites: ["average-energy-and-equipartition"],
  encompasses: [],
  intro: t(
    `Equipartition says a diatomic molecule has seven quadratic terms: three of translation, two of rotation and two of vibration. So the molar $C_V$ should be $\\frac{7}{2}R$. Air at room temperature has $\\frac{5}{2}R$, and hydrogen near $40\\ \\mathrm{K}$ only $\\frac{3}{2}R$. This puzzled physicists for half a century.

Quantum mechanics resolves it. Rotation and vibration have discrete levels, and a motion whose first step costs much more than $kT$ cannot take heat at all. Each motion has a characteristic temperature, and only above it does it receive its equipartition share.

The rotational temperature comes from the molecule's moment of inertia, the vibrational one from the stiffness of its bond. Between them they make the staircase that the heat capacity climbs.`,
    `能量均分定理说，双原子分子有七个平方项：三个平动、两个转动、两个振动。所以摩尔 $C_V$ 应当是 $\\frac{7}{2}R$。可是室温下空气只有 $\\frac{5}{2}R$，约 $40\\ \\mathrm{K}$ 的氢气只有 $\\frac{3}{2}R$。这让物理学家困惑了半个世纪。

量子力学解决了这个问题。转动和振动的能级是分立的，如果一种运动的第一级激发所需的能量远大于 $kT$，它就根本不能吸收热量。每种运动都有一个特征温度，只有在它之上才能获得能量均分的份额。

转动特征温度来自分子的转动惯量，振动特征温度来自化学键的刚度。两者一起构成热容攀升的台阶。`,
  ),
  knowledgePoints: [rotationalTemperatureKP, vibrationalHeatCapacityKP, heatCapacityStepsKP],
};

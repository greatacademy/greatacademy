import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show } from "@ga/subject-physics";

/** ten is a power of ten as an exact Q. */
const ten = (n: number) => Q.of(10).pow(n);
/** sci reads a floating-point result as an exact Q to ten significant figures. */
function sci(x: number): Q {
  const [m = "0", ex = "0"] = x.toExponential(9).split("e");
  return Q.parse(m).mul(ten(Number(ex)));
}
/** s writes a floating-point value as LaTeX to `d` significant figures, three by default. */
const s = (x: number, d = 3) => show(sci(x), d);
/** sq writes a floating-point value with its unit as LaTeX to three significant figures. */
const sq = (x: number, unit: string, d = 3) => qty(sci(x), unit, d);

/** kB is Boltzmann's constant in J/K, R the gas constant in J/(mol·K), NA Avogadro's number, h Planck's constant in J·s, eV the electronvolt in J, u the atomic mass unit in kg, me the electron's mass in kg and c the speed of light in m/s. */
const kB = 1.38e-23;
const R = 8.31;
const NA = 6.02e23;
const h = 6.63e-34;
const eV = 1.6e-19;
const u = 1.66e-27;
const me = 9.11e-31;
const c = 3e8;
const kTex = "k = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}";
const kEvTex = "k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}";
const RTex = "R = 8.31\\ \\mathrm{J/(mol \\cdot K)}";
const hTex = "h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}";
const uTex = "1\\ \\mathrm{u} = 1.66 \\times 10^{-27}\\ \\mathrm{kg}";
const meTex = "m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}";
const cTex = "c = 3.00 \\times 10^{8}\\ \\mathrm{m/s}";
const eVTex = "1\\ \\mathrm{eV} = 1.6 \\times 10^{-19}\\ \\mathrm{J}";
/** kEv is Boltzmann's constant in eV/K. */
const kEv = 8.62e-5;

/** Mistake is a wrong value a typical slip gives, with why, and its unit when it differs from the answer's. */
interface Mistake {
  readonly value: Q;
  readonly why: Text;
  readonly unit?: string;
}
/** slip builds a Mistake from a floating-point value. */
const slip = (x: number, why: Text, unit?: string): Mistake => ({ value: sci(x), why, ...(unit !== undefined && { unit }) });

/** ask builds a quantity problem from a floating-point answer, dropping mistakes that equal it. */
function ask(prompt: Text, answer: number, unit: string, mistakes: readonly Mistake[], solution: Text): Problem {
  const a = sci(answer);
  const kept = mistakes.filter((m) => (!m.value.isZero() || answer === 0) && (m.unit !== undefined || !m.value.eq(a)));
  return quantityProblem({ prompt, answer: a, unit, mistakes: kept, solution });
}

/** fig builds a Figure. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });

/** curve samples a function on [a, b] as graph points. */
const curve = (f: (x: number) => number, a: number, b: number, n = 60): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n;
    return [x, f(x)] as [number, number];
  });
/** choose is the binomial coefficient n choose r as a floating-point number. */
function choose(n: number, r: number): number {
  let out = 1;
  for (let i = 1; i <= r; i++) out = (out * (n - r + i)) / i;
  return Math.round(out);
}

// Heat capacities and degrees of freedom

/** solidCases are a metal (English and Chinese names), a mass in g and its molar mass in g/mol. */
const solidCases: readonly (readonly [string, string, number, number])[] = [
  ["aluminium", "铝", 100, 27],
  ["copper", "铜", 250, 63.5],
  ["iron", "铁", 1000, 55.8],
  ["lead", "铅", 500, 207],
  ["silver", "银", 50, 108],
  ["gold", "金", 20, 197],
  ["aluminium", "铝", 2000, 27],
  ["copper", "铜", 63.5, 63.5],
  ["iron", "铁", 300, 55.8],
  ["lead", "铅", 1000, 207],
  ["silver", "银", 400, 108],
  ["gold", "金", 150, 197],
];

const dulongPetitKP: KnowledgePointDef = {
  id: "dulong-petit-law",
  title: t("The heat capacity of a solid", "固体的热容"),
  explanation: t(
    `The equipartition theorem says that at temperature $T$ each **quadratic degree of freedom**, each term in the energy that goes as the square of a coordinate or a velocity, holds on average $\\frac12kT$. A gas molecule moving freely has three; an atom in a solid is also held by springs to its neighbours, so it has three of kinetic energy and three of elastic potential energy: six in all. So a solid has $U = 3NkT$ of thermal energy, and its heat capacity is

$$C = \\frac{dU}{dT} = 3Nk = 3nR,$$

about $25\\ \\mathrm{J/K}$ per mole, whatever the element. This is the **rule of Dulong and Petit**. It holds well for most metals at room temperature and fails at low temperature, where, as quantum statistics shows, the vibrations freeze out.

> **Watch out.** Six quadratic degrees of freedom, so $3R$ per mole, not $\\frac32R$. Count moles from the molar mass.`,
    `能量均分定理说，在温度 $T$ 下，每个**二次自由度**，即能量中与某个坐标或速度的平方成正比的每一项，平均拥有 $\\frac12kT$。自由运动的气体分子有三个；固体中的原子还被"弹簧"连在相邻原子上，所以有三个动能自由度和三个弹性势能自由度：共六个。所以固体的热能为 $U = 3NkT$，热容为

$$C = \\frac{dU}{dT} = 3Nk = 3nR,$$

每摩尔约 $25\\ \\mathrm{J/K}$，与元素种类无关。这就是**杜隆–珀蒂定律**。它对大多数金属在室温下符合得很好，在低温下失效：量子统计表明，那时振动被"冻结"了。

> **注意。** 六个二次自由度，所以每摩尔 $3R$，不是 $\\frac32R$。要用摩尔质量算出摩尔数。`,
  ),
  generate(rng) {
    const [en, zh, m, M] = rng.cycle(solidCases);
    const n = m / M;
    const C = 3 * n * R;
    return ask(
      t(
        `Using the equipartition theorem, estimate the heat capacity of a $${m}\\ \\mathrm{g}$ block of ${en} (molar mass $${M}\\ \\mathrm{g/mol}$) at room temperature, in J/K. (${RTex}.)`,
        `用能量均分定理估算一块 $${m}\\ \\mathrm{g}$ 的${zh}（摩尔质量 $${M}\\ \\mathrm{g/mol}$）在室温下的热容（J/K）。（${RTex}。）`,
      ),
      C,
      "J/K",
      [
        slip(
          1.5 * n * R,
          t(
            "An atom in a solid has six quadratic degrees of freedom, not three: $3R$ per mole.",
            "固体中的原子有六个二次自由度，不是三个：每摩尔 $3R$。",
          ),
        ),
        slip(3 * m * R, t("Use the number of moles, $n = \\frac{m}{M}$, not the mass.", "要用摩尔数 $n = \\frac{m}{M}$，不是质量。")),
        slip(
          6 * n * R,
          t(
            "Each quadratic degree of freedom holds $\\frac12kT$: six of them give $3kT$ per atom.",
            "每个二次自由度拥有 $\\frac12kT$：六个给出每个原子 $3kT$。",
          ),
        ),
      ],
      t(
        `The block holds $n = \\frac{m}{M} = \\frac{${m}}{${M}} \\approx ${s(n)}\\ \\mathrm{mol}$. Each atom has six quadratic degrees of freedom, so $U = 3nRT$ and

$$C = 3nR = 3 \\times ${s(n)} \\times 8.31 \\approx ${sq(C, "J/K")}.$$

**Check.** Per mole this is $3R \\approx 24.9\\ \\mathrm{J/(mol \\cdot K)}$, the measured value for most metals at room temperature. ✓`,
        `这块金属有 $n = \\frac{m}{M} = \\frac{${m}}{${M}} \\approx ${s(n)}\\ \\mathrm{mol}$。每个原子有六个二次自由度，所以 $U = 3nRT$，

$$C = 3nR = 3 \\times ${s(n)} \\times 8.31 \\approx ${sq(C, "J/K")}.$$

**检验。** 每摩尔为 $3R \\approx 24.9\\ \\mathrm{J/(mol \\cdot K)}$，正是大多数金属在室温下的实测值。✓`,
      ),
    );
  },
};

/** gammaCases are a gas (English and Chinese descriptions) and its number of active quadratic degrees of freedom per molecule. */
const gammaCases: readonly (readonly [string, string, number])[] = [
  ["helium at room temperature", "室温下的氦气", 3],
  ["nitrogen at room temperature", "室温下的氮气", 5],
  [
    "water vapour at $400\\ \\mathrm{K}$ (a non-linear molecule, vibrations frozen)",
    "$400\\ \\mathrm{K}$ 的水蒸气（非线形分子，振动冻结）",
    6,
  ],
  ["argon at room temperature", "室温下的氩气", 3],
  ["oxygen at room temperature", "室温下的氧气", 5],
  ["iodine vapour hot enough for its vibration to be fully active", "热到振动完全激发的碘蒸气", 7],
  ["methane at room temperature (a non-linear molecule, vibrations frozen)", "室温下的甲烷（非线形分子，振动冻结）", 6],
  ["hydrogen at room temperature", "室温下的氢气", 5],
  ["neon at room temperature", "室温下的氖气", 3],
  ["carbon monoxide at room temperature", "室温下的一氧化碳", 5],
  ["chlorine hot enough for its vibration to be fully active", "热到振动完全激发的氯气", 7],
  ["krypton at room temperature", "室温下的氪气", 3],
];

const gammaKP: KnowledgePointDef = {
  id: "degrees-of-freedom-and-gamma",
  title: t("Degrees of freedom and the ratio of heat capacities", "自由度与热容比"),
  explanation: t(
    `A gas molecule with $f$ active quadratic degrees of freedom has $U = \\frac f2NkT$, so $C_V = \\frac f2Nk$; at constant pressure the gas also does work $P\\,dV = Nk\\,dT$, so $C_P = C_V + Nk$. Their ratio is

$$\\gamma = \\frac{C_P}{C_V} = \\frac{f + 2}{f}.$$

Which degrees of freedom are active is a quantum question. Every molecule has three of translation. A linear molecule rotates about two axes, adding two; a non-linear one about three, adding three. A vibration adds two, kinetic and potential, but only at high temperature: at room temperature it is **frozen out**. So $f = 3$ for a monatomic gas, $5$ for most diatomic gases at room temperature, and $7$ for a diatomic gas whose vibration is fully active.

> **Watch out.** $\\gamma$ is $\\frac{C_P}{C_V}$, greater than one. A vibration counts **two**.`,
    `有 $f$ 个激发的二次自由度的气体分子，$U = \\frac f2NkT$，所以 $C_V = \\frac f2Nk$；在恒压下气体还要做功 $P\\,dV = Nk\\,dT$，所以 $C_P = C_V + Nk$。两者之比为

$$\\gamma = \\frac{C_P}{C_V} = \\frac{f + 2}{f}.$$

哪些自由度被激发是个量子问题。每个分子都有三个平动自由度。线形分子绕两个轴转动，增加两个；非线形分子绕三个轴转动，增加三个。一种振动增加两个（动能和势能），但只在高温下：在室温下它被**冻结**。所以单原子气体 $f = 3$，大多数双原子气体在室温下 $f = 5$，振动完全激发的双原子气体 $f = 7$。

> **注意。** $\\gamma$ 是 $\\frac{C_P}{C_V}$，大于一。一种振动算**两个**自由度。`,
  ),
  generate(rng) {
    const [en, zh, f] = rng.cycle(gammaCases);
    const g = (f + 2) / f;
    return ask(
      t(
        `What is the ratio of heat capacities $\\gamma = \\frac{C_P}{C_V}$ of ${en}, treated as an ideal gas?`,
        `把${zh}看作理想气体，它的热容比 $\\gamma = \\frac{C_P}{C_V}$ 是多少？`,
      ),
      g,
      "",
      [
        slip(f / (f + 2), t("$\\gamma = \\frac{C_P}{C_V}$, which is greater than one.", "$\\gamma = \\frac{C_P}{C_V}$，大于一。")),
        ...(f !== 3
          ? [slip(5 / 3, t("Rotations add degrees of freedom to a molecule of more than one atom.", "多原子分子的转动会增加自由度。"))]
          : []),
        ...(f === 5 ? [slip(9 / 7, t("At room temperature the vibration is frozen out.", "室温下振动被冻结。"))] : []),
        ...(f === 7
          ? [slip(1.4, t("This molecule's vibration is active: it adds two degrees of freedom.", "这个分子的振动已激发：增加两个自由度。"))]
          : []),
        ...(f === 6
          ? [slip(1.4, t("A non-linear molecule rotates about three axes, not two.", "非线形分子绕三个轴转动，不是两个。"))]
          : []),
        ...(f === 3
          ? [slip(1.4, t("A single atom has no rotational degrees of freedom that count.", "单个原子没有计入的转动自由度。"))]
          : []),
      ],
      t(
        `Counting active quadratic degrees of freedom: three of translation${f === 3 ? ", and none else for a single atom" : f === 5 ? ", two of rotation for a linear molecule, and none of vibration, which is frozen out" : f === 6 ? ", three of rotation for a non-linear molecule, and none of vibration" : ", two of rotation, and two of vibration, kinetic and potential"}: $f = ${f}$. So

$$\\gamma = \\frac{f + 2}{f} = \\frac{${f + 2}}{${f}} \\approx ${s(g)}.$$

**Check.** $\\gamma$ lies between one and $\\frac53$, and falls as more degrees of freedom share the energy. ✓`,
        `数一数激发的二次自由度：三个平动${f === 3 ? "，单原子没有其他自由度" : f === 5 ? "，线形分子两个转动，振动被冻结" : f === 6 ? "，非线形分子三个转动，没有振动" : "，两个转动，以及振动的动能和势能两个"}：$f = ${f}$。所以

$$\\gamma = \\frac{f + 2}{f} = \\frac{${f + 2}}{${f}} \\approx ${s(g)}.$$

**检验。** $\\gamma$ 在一与 $\\frac53$ 之间，并且分享能量的自由度越多，它越小。✓`,
      ),
    );
  },
};

/** heatingCases are a gas (English and Chinese names, active degrees of freedom), the amount in mol and the temperature rise in K. */
const heatingCases: readonly (readonly [string, string, number, number, number])[] = [
  ["helium", "氦气", 3, 2, 50],
  ["nitrogen", "氮气", 5, 1, 100],
  ["argon", "氩气", 3, 0.5, 200],
  ["oxygen", "氧气", 5, 3, 20],
  ["methane", "甲烷", 6, 1.5, 40],
  ["hydrogen", "氢气", 5, 4, 25],
  ["neon", "氖气", 3, 10, 5],
  ["air", "空气", 5, 0.2, 300],
  ["water vapour", "水蒸气", 6, 2, 30],
  ["helium", "氦气", 3, 0.1, 1000],
  ["nitrogen", "氮气", 5, 5, 12],
  ["oxygen", "氧气", 5, 0.8, 75],
];

const heatingKP: KnowledgePointDef = {
  id: "heating-a-gas-at-constant-pressure",
  title: t("Heating a gas at constant pressure", "恒压下加热气体"),
  explanation: t(
    `Heat added to a gas at constant pressure raises its thermal energy, $\\frac f2nR\\,\\Delta T$, and also pays for the work of expansion, $P\\,\\Delta V = nR\\,\\Delta T$. So

$$Q = C_P\\,\\Delta T = \\left(\\frac f2 + 1\\right)nR\\,\\Delta T.$$

For air at room temperature, $f = 5$ and $C_P = \\frac72nR$; for a monatomic gas, $\\frac52nR$. Room temperature freezes out vibrations; a non-linear molecule such as methane or water has $f = 6$.

> **Watch out.** At constant pressure add $nR\\,\\Delta T$ for the work done; at constant volume there is none.`,
    `恒压下加给气体的热既增加它的热能 $\\frac f2nR\\,\\Delta T$，也支付膨胀所做的功 $P\\,\\Delta V = nR\\,\\Delta T$。所以

$$Q = C_P\\,\\Delta T = \\left(\\frac f2 + 1\\right)nR\\,\\Delta T.$$

室温下的空气 $f = 5$，$C_P = \\frac72nR$；单原子气体为 $\\frac52nR$。室温下振动被冻结；甲烷、水这样的非线形分子 $f = 6$。

> **注意。** 恒压时要加上做功的 $nR\\,\\Delta T$；恒容时没有这一项。`,
  ),
  generate(rng) {
    const [en, zh, f, n, dT] = rng.cycle(heatingCases);
    const Q = (f / 2 + 1) * n * R * dT;
    return ask(
      t(
        `How much heat is needed to raise the temperature of $${n}\\ \\mathrm{mol}$ of ${en}, an ideal gas with vibrations frozen out, by $${dT}\\ \\mathrm{K}$ at constant pressure, in J? (${RTex}.)`,
        `在恒压下把 $${n}\\ \\mathrm{mol}$ ${zh}（理想气体，振动冻结）的温度升高 $${dT}\\ \\mathrm{K}$，需要多少热量（J）？（${RTex}。）`,
      ),
      Q,
      "J",
      [
        slip(
          (f / 2) * n * R * dT,
          t("At constant pressure the gas also does work $nR\\,\\Delta T$.", "恒压下气体还要做功 $nR\\,\\Delta T$。"),
        ),
        ...(f !== 3 ? [slip(2.5 * n * R * dT, t("A molecule also stores energy in rotation.", "分子还以转动储存能量。"))] : []),
        slip(
          f * n * R * dT,
          t("Each quadratic degree of freedom holds $\\frac12kT$, not $kT$.", "每个二次自由度拥有 $\\frac12kT$，不是 $kT$。"),
        ),
      ],
      t(
        `${en.charAt(0).toUpperCase() + en.slice(1)} has $f = ${f}$ active degrees of freedom, so $C_P = \\left(\\frac{${f}}{2} + 1\\right)nR$ and

$$Q = \\left(\\frac{${f}}{2} + 1\\right)nR\\,\\Delta T = ${s(f / 2 + 1)} \\times ${n} \\times 8.31 \\times ${dT} \\approx ${sq(Q, "J")}.$$

**Check.** Of this, $\\frac{f}{f + 2} = ${s(f / (f + 2))}$ goes into thermal energy and the rest into work. ✓`,
        `${zh}有 $f = ${f}$ 个激发的自由度，所以 $C_P = \\left(\\frac{${f}}{2} + 1\\right)nR$，

$$Q = \\left(\\frac{${f}}{2} + 1\\right)nR\\,\\Delta T = ${s(f / 2 + 1)} \\times ${n} \\times 8.31 \\times ${dT} \\approx ${sq(Q, "J")}.$$

**检验。** 其中 $\\frac{f}{f + 2} = ${s(f / (f + 2))}$ 变为热能，其余用于做功。✓`,
      ),
    );
  },
};

/** heatCapacities is the topic of equipartition applied to the heat capacities of gases and solids. */
export const heatCapacities: TopicDef = {
  id: "heat-capacities-and-degrees-of-freedom",
  title: t("Equipartition and heat capacities", "能量均分与热容"),
  summary: t(
    "Quadratic degrees of freedom and their freezing out; C = 3nR for solids; γ = (f + 2)/f; heat at constant pressure.",
    "二次自由度及其冻结；固体的 C = 3nR；γ = (f + 2)/f；恒压下的热量。",
  ),
  strand: "thermal",
  prerequisites: ["kinetic-theory-and-equipartition"],
  encompasses: [],
  intro: t(
    `The equipartition theorem shares thermal energy equally among the ways a system can hold it: $\\frac12kT$ for each quadratic degree of freedom.

Counting them explains why solids have nearly the same heat capacity per mole, and why diatomic gases are harder to heat than monatomic ones.

The counting also has puzzles: vibrations that should count at room temperature do not. They are frozen out, the first sign in thermal physics that energy is quantized.`,
    `能量均分定理把热能平均分给系统储存能量的各种方式：每个二次自由度 $\\frac12kT$。

数一数这些自由度，就能解释为什么各种固体每摩尔的热容几乎相同，为什么双原子气体比单原子气体更难加热。

计数中也有疑点：本应在室温下计入的振动并没有计入。它们被冻结了，这是热物理中能量量子化的最早迹象。`,
  ),
  knowledgePoints: [dulongPetitKP, gammaKP, heatingKP],
};

// The second law and multiplicity: two-state systems

/** coinCases are a number of coins or dipoles, the number showing heads or pointing up, and which system is described. */
const coinCases: readonly (readonly [number, number, "coins" | "dipoles"])[] = [
  [4, 2, "coins"],
  [10, 5, "dipoles"],
  [10, 3, "coins"],
  [20, 10, "dipoles"],
  [6, 1, "coins"],
  [50, 25, "dipoles"],
  [8, 4, "coins"],
  [12, 6, "dipoles"],
  [100, 50, "coins"],
  [30, 10, "dipoles"],
  [16, 8, "coins"],
  [40, 20, "dipoles"],
];

const coinKP: KnowledgePointDef = {
  id: "multiplicity-of-a-two-state-system",
  title: t("Multiplicity of a two-state system", "二态系统的多重度"),
  explanation: t(
    `A **microstate** says what every part of a system is doing: which of $N$ coins show heads, or which of $N$ magnetic dipoles point up. A **macrostate** says only the overall result: how many heads, or the total magnetic energy. The number of microstates in a macrostate is its **multiplicity** $\\Omega$. For $N$ two-state parts with $n$ in one state,

$$\\Omega(N, n) = \\binom{N}{n} = \\frac{N!}{n!\\,(N - n)!}.$$

A **two-state paramagnet**, $N$ dipoles each pointing with or against a field, counts exactly like coins: its energy fixes how many point up, and $\\Omega$ counts which ones.

> **Watch out.** Divide by **both** $n!$ and $(N - n)!$. The total number of microstates, $2^N$, belongs to all the macrostates together.`,
    `**微观态**说明系统每一部分的状态：$N$ 枚硬币中哪些正面朝上，或 $N$ 个磁偶极子中哪些朝上。**宏观态**只说明总体结果：多少枚正面朝上，或总磁能是多少。一个宏观态包含的微观态数目就是它的**多重度** $\\Omega$。对于 $N$ 个二态部分中有 $n$ 个处于某一态，

$$\\Omega(N, n) = \\binom{N}{n} = \\frac{N!}{n!\\,(N - n)!}.$$

**二态顺磁体**，即 $N$ 个各自顺着或逆着磁场的偶极子，计数与硬币完全相同：它的能量决定有多少个朝上，$\\Omega$ 计算是哪些朝上。

> **注意。** 要同时除以 $n!$ **和** $(N - n)!$。微观态总数 $2^N$ 属于所有宏观态的总和。`,
  ),
  generate(rng) {
    const [N, n, kind] = rng.cycle(coinCases);
    const W = choose(N, n);
    const coins = kind === "coins";
    let partial = 1;
    for (let i = N - n + 1; i <= N; i++) partial *= i;
    return ask(
      t(
        coins
          ? `$${N}$ fair coins are flipped. How many microstates have exactly $${n}$ heads?`
          : `A two-state paramagnet has $${N}$ dipoles, each pointing up or down along the field. How many microstates have exactly $${n}$ dipoles pointing up?`,
        coins
          ? `抛 $${N}$ 枚均匀硬币。恰好 $${n}$ 枚正面朝上的微观态有多少个？`
          : `二态顺磁体有 $${N}$ 个偶极子，每个沿磁场朝上或朝下。恰好 $${n}$ 个朝上的微观态有多少个？`,
      ),
      W,
      "",
      [
        slip(
          2 ** N,
          t(
            "$2^N$ counts all microstates; this macrostate has only $\\binom{N}{n}$ of them.",
            "$2^N$ 是全部微观态；这个宏观态只有其中的 $\\binom{N}{n}$ 个。",
          ),
        ),
        slip(
          partial,
          t(
            "Also divide by $n!$: the order in which the chosen ones are picked does not matter.",
            "还要除以 $n!$：选出的那些的先后次序无关紧要。",
          ),
        ),
        slip(choose(N, n - 1), t("Choose $n$, not $n - 1$.", "要选 $n$ 个，不是 $n - 1$ 个。")),
      ],
      t(
        `A microstate is fixed by which $${n}$ of the $${N}$ ${coins ? "coins show heads" : "dipoles point up"}, so

$$\\Omega = \\binom{${N}}{${n}} = \\frac{${N}!}{${n}!\\,${N - n}!} = ${s(W, W < 1e6 ? 7 : 3)}.$$

**Check.** Out of $2^{${N}} = ${s(2 ** N, 2 ** N < 1e6 ? 7 : 3)}$ microstates in all, this macrostate holds a fraction $${s((W / 2 ** N) * 100)}\\%$. ✓`,
        `一个微观态由 $${N}$ 个${coins ? `硬币中哪 ${n} 枚正面朝上` : `偶极子中哪 ${n} 个朝上`}决定，所以

$$\\Omega = \\binom{${N}}{${n}} = \\frac{${N}!}{${n}!\\,${N - n}!} = ${s(W, W < 1e6 ? 7 : 3)}.$$

**检验。** 在全部 $2^{${N}} = ${s(2 ** N, 2 ** N < 1e6 ? 7 : 3)}$ 个微观态中，这个宏观态占 $${s((W / 2 ** N) * 100)}\\%$。✓`,
      ),
    );
  },
};

/** macrostateCases are a number of fair coins and a number of heads. */
const macrostateCases: readonly (readonly [number, number])[] = [
  [4, 2],
  [10, 5],
  [10, 2],
  [6, 3],
  [20, 10],
  [8, 2],
  [12, 4],
  [100, 50],
  [5, 1],
  [16, 6],
  [50, 20],
  [7, 3],
];

const macrostateKP: KnowledgePointDef = {
  id: "probability-of-a-macrostate",
  title: t("The probability of a macrostate", "宏观态的概率"),
  explanation: t(
    `The **fundamental assumption** of statistical mechanics is that an isolated system in equilibrium is equally likely to be in any of its accessible microstates. The probability of a macrostate is then its share of them:

$$P(n) = \\frac{\\Omega(n)}{\\Omega_{\\text{all}}},$$

which for $N$ fair coins is $\\frac{1}{2^N}\\binom{N}{n}$. Macrostates are not equally likely: those near half heads have far more microstates. Any **particular** sequence, all heads or a random-looking one, has the same small probability $\\frac{1}{2^N}$.

> **Watch out.** Every **microstate** is equally likely, not every macrostate. Count microstates, then divide by the total.`,
    `统计力学的**基本假设**是：处于平衡的孤立系统处在其每一个可达微观态的可能性相等。于是宏观态的概率就是它所占的份额：

$$P(n) = \\frac{\\Omega(n)}{\\Omega_{\\text{all}}},$$

对 $N$ 枚均匀硬币，这是 $\\frac{1}{2^N}\\binom{N}{n}$。宏观态的可能性并不相等：接近一半正面的宏观态有多得多的微观态。而任何**特定**序列，无论全是正面还是看起来杂乱的，概率都是同样小的 $\\frac{1}{2^N}$。

> **注意。** 可能性相等的是每个**微观态**，不是每个宏观态。先数微观态，再除以总数。`,
  ),
  generate(rng) {
    const [N, n] = rng.cycle(macrostateCases);
    const P = (choose(N, n) / 2 ** N) * 100;
    return ask(
      t(
        `$${N}$ fair coins are flipped. What is the probability of getting exactly $${n}$ heads, in percent?`,
        `抛 $${N}$ 枚均匀硬币。恰好得到 $${n}$ 枚正面的概率是百分之几？`,
      ),
      P,
      "%",
      [
        slip(
          100 / 2 ** N,
          t(
            "That is the probability of one particular sequence; this macrostate has $\\binom{N}{n}$ of them.",
            "那是某一个特定序列的概率；这个宏观态有 $\\binom{N}{n}$ 个序列。",
          ),
        ),
        slip(100 / (N + 1), t("Macrostates are not equally likely; microstates are.", "可能性相等的是微观态，不是宏观态。")),
        slip((n / N) * 100, t("Count the microstates with $n$ heads and divide by $2^N$.", "要数出有 $n$ 枚正面的微观态，再除以 $2^N$。")),
      ],
      t(
        `All $2^{${N}}$ sequences are equally likely, and $\\binom{${N}}{${n}} = ${s(choose(N, n), choose(N, n) < 1e6 ? 7 : 3)}$ of them have $${n}$ heads, so

$$P = \\frac{1}{2^{${N}}}\\binom{${N}}{${n}} \\approx ${sq(P, "%")}.$$

**Check.** The most likely result, $${N / 2}$ heads, has probability $${s((choose(N, Math.floor(N / 2)) / 2 ** N) * 100)}\\%$${n === N / 2 ? ", this one" : "; this result is less likely"}. ✓`,
        `全部 $2^{${N}}$ 个序列的可能性相等，其中 $\\binom{${N}}{${n}} = ${s(choose(N, n), choose(N, n) < 1e6 ? 7 : 3)}$ 个有 $${n}$ 枚正面，所以

$$P = \\frac{1}{2^{${N}}}\\binom{${N}}{${n}} \\approx ${sq(P, "%")}.$$

**检验。** 最可能的结果，$${N / 2}$ 枚正面，概率为 $${s((choose(N, Math.floor(N / 2)) / 2 ** N) * 100)}\\%$${n === N / 2 ? "，正是这一个" : "；这个结果的可能性更小"}。✓`,
      ),
    );
  },
};

/** widthCases are numbers of coins or dipoles, as a mantissa and a power of ten. */
const widthCases: readonly (readonly [number, number])[] = [
  [1, 2],
  [1, 4],
  [4, 2],
  [1, 6],
  [2.5, 3],
  [1, 20],
  [6, 23],
  [9, 4],
  [1, 10],
  [1.6, 5],
  [2.5, 7],
  [4, 12],
];

const widthKP: KnowledgePointDef = {
  id: "width-of-the-multiplicity-peak",
  title: t("The width of the peak", "峰的宽度"),
  explanation: t(
    `For large $N$ the multiplicity $\\binom{N}{n}$ is a sharp peak around $n = \\frac N2$, close to a Gaussian with standard deviation

$$\\sigma = \\frac{\\sqrt N}{2}.$$

Compared with the peak's position $\\frac N2$, its relative width is $\\frac{2\\sigma}{N} = \\frac{1}{\\sqrt N}$. With a hundred coins, results within about $10\\%$ of half are usual; with $10^{20}$ dipoles, the fraction pointing up never strays from a half by more than about $10^{-10}$ of it. This is why large systems have definite macroscopic properties and why the **second law** holds: a system wanders into the overwhelmingly most likely macrostates and stays there.

> **Watch out.** The width $\\sigma$ grows as $\\sqrt N$, but the **relative** width shrinks as $\\frac{1}{\\sqrt N}$.`,
    `$N$ 很大时，多重度 $\\binom{N}{n}$ 是 $n = \\frac N2$ 附近的一个尖峰，接近标准差为

$$\\sigma = \\frac{\\sqrt N}{2}$$

的高斯分布。与峰的位置 $\\frac N2$ 相比，相对宽度为 $\\frac{2\\sigma}{N} = \\frac{1}{\\sqrt N}$。一百枚硬币时，与一半相差约 $10\\%$ 的结果很常见；而 $10^{20}$ 个偶极子时，朝上的比例与一半的偏离从不超过一半的约 $10^{-10}$。所以大系统有确定的宏观性质，**第二定律**也因此成立：系统游荡进可能性压倒性最大的宏观态，并停留在那里。

> **注意。** 宽度 $\\sigma$ 按 $\\sqrt N$ 增大，但**相对**宽度按 $\\frac{1}{\\sqrt N}$ 减小。`,
  ),
  generate(rng) {
    const [m, p] = rng.cycle(widthCases);
    const N = m * 10 ** p;
    const rel = (1 / Math.sqrt(N)) * 100;
    return ask(
      t(
        `A two-state system has $N = ${m === 1 ? "" : `${m} \\times `}10^{${p}}$ coins or dipoles. The standard deviation of the number pointing up is $\\sigma = \\frac{\\sqrt N}{2}$. What is $\\sigma$ as a percentage of the average number up, $\\frac N2$?`,
        `二态系统有 $N = ${m === 1 ? "" : `${m} \\times `}10^{${p}}$ 个硬币或偶极子。朝上数目的标准差为 $\\sigma = \\frac{\\sqrt N}{2}$。$\\sigma$ 是平均朝上数 $\\frac N2$ 的百分之几？`,
      ),
      rel,
      "%",
      [
        slip(
          rel / 2,
          t(
            "$\\frac{\\sigma}{N/2} = \\frac{\\sqrt N/2}{N/2} = \\frac{1}{\\sqrt N}$.",
            "$\\frac{\\sigma}{N/2} = \\frac{\\sqrt N/2}{N/2} = \\frac{1}{\\sqrt N}$。",
          ),
        ),
        slip(
          (1 / N) * 100,
          t(
            "The relative width goes as $\\frac{1}{\\sqrt N}$, not $\\frac1N$.",
            "相对宽度按 $\\frac{1}{\\sqrt N}$ 变化，不是 $\\frac1N$。",
          ),
        ),
        slip(1 / Math.sqrt(N), t("Express the fraction as a percentage.", "要把比例表示为百分数。")),
      ],
      t(
        `The relative width is

$$\\frac{\\sigma}{N/2} = \\frac{\\sqrt N/2}{N/2} = \\frac{1}{\\sqrt N} = \\frac{1}{\\sqrt{${s(N)}}} \\approx ${s(rel / 100)} = ${sq(rel, "%")}.$$

**Check.** A hundred times as many parts makes the peak ten times narrower relative to its position. ✓`,
        `相对宽度为

$$\\frac{\\sigma}{N/2} = \\frac{\\sqrt N/2}{N/2} = \\frac{1}{\\sqrt N} = \\frac{1}{\\sqrt{${s(N)}}} \\approx ${s(rel / 100)} = ${sq(rel, "%")}.$$

**检验。** 部分数增大一百倍，峰相对于其位置窄十倍。✓`,
      ),
    );
  },
};

/** twoStateSystems is the topic of microstates, macrostates and multiplicity in two-state systems. */
export const twoStateSystems: TopicDef = {
  id: "two-state-systems-and-multiplicity",
  title: t("The second law and multiplicity: two-state systems", "第二定律与多重度：二态系统"),
  summary: t(
    "Microstates and macrostates; the multiplicity N!/(n!(N − n)!) of coins and a two-state paramagnet; probabilities; the sharpness of the peak.",
    "微观态与宏观态；硬币和二态顺磁体的多重度 N!/(n!(N − n)!)；概率；峰的尖锐程度。",
  ),
  strand: "thermal",
  prerequisites: ["second-law-and-heat-engines"],
  encompasses: [],
  intro: t(
    `Why does heat flow from hot to cold and never back? The second law is a statement about probability, and the probabilities come from counting.

A system's macrostate, what we measure, can be realized by many microstates, the detailed arrangements of its parts. The number of these is the multiplicity.

Coins and two-state magnetic dipoles are the simplest systems to count, and already show the key fact: for large systems, the multiplicity is so sharply peaked that the most likely macrostate is a certainty.`,
    `为什么热量从热流向冷，而从不倒流？第二定律是关于概率的陈述，而概率来自计数。

系统的宏观态，即我们所测量的，可以由许多微观态，即其各部分的具体排列来实现。这些微观态的数目就是多重度。

硬币和二态磁偶极子是最容易计数的系统，它们已经显示出关键的事实：对大系统，多重度的峰如此尖锐，最可能的宏观态就成了必然。`,
  ),
  knowledgePoints: [coinKP, macrostateKP, widthKP],
};

// The Einstein solid

/** einsteinCases are a number of oscillators and a number of energy units. */
const einsteinCases: readonly (readonly [number, number])[] = [
  [3, 3],
  [3, 4],
  [4, 2],
  [2, 5],
  [5, 5],
  [10, 4],
  [3, 6],
  [6, 3],
  [20, 10],
  [4, 6],
  [50, 50],
  [100, 20],
];

const einsteinKP: KnowledgePointDef = {
  id: "multiplicity-of-an-einstein-solid",
  title: t("Multiplicity of an Einstein solid", "爱因斯坦固体的多重度"),
  explanation: t(
    `An **Einstein solid** models a solid as $N$ independent quantum harmonic oscillators, all of the same frequency $f$. Each holds a whole number of energy units $\\varepsilon = hf$ above its ground state. A microstate says how many units each oscillator holds; with $q$ units in all, the multiplicity is

$$\\Omega(N, q) = \\binom{q + N - 1}{q} = \\frac{(q + N - 1)!}{q!\\,(N - 1)!}.$$

To see why, write the units as dots and separate the $N$ oscillators with $N - 1$ lines: every arrangement of $q$ dots and $N - 1$ lines in a row is one microstate. (Three dimensions of vibration per atom make $N = 3N_{\\text{atoms}}$.)

> **Watch out.** It is $N - 1$ dividers, so $q + N - 1$ objects in the row, not $q + N$.`,
    `**爱因斯坦固体**把固体看作 $N$ 个相互独立、频率同为 $f$ 的量子谐振子。每个振子在基态之上拥有整数个能量单元 $\\varepsilon = hf$。微观态说明每个振子拥有几个单元；总共有 $q$ 个单元时，多重度为

$$\\Omega(N, q) = \\binom{q + N - 1}{q} = \\frac{(q + N - 1)!}{q!\\,(N - 1)!}.$$

道理是：把能量单元画成点，用 $N - 1$ 条竖线把 $N$ 个振子隔开：把 $q$ 个点和 $N - 1$ 条竖线排成一行，每一种排法就是一个微观态。（每个原子有三个方向的振动，所以 $N = 3N_{\\text{原子}}$。）

> **注意。** 隔板是 $N - 1$ 条，所以一行里有 $q + N - 1$ 个对象，不是 $q + N$ 个。`,
  ),
  generate(rng) {
    const [N, q] = rng.cycle(einsteinCases);
    const W = choose(q + N - 1, q);
    return ask(
      t(
        `An Einstein solid has $${N}$ oscillators sharing $${q}$ units of energy. What is its multiplicity?`,
        `一个爱因斯坦固体有 $${N}$ 个振子，共享 $${q}$ 个能量单元。它的多重度是多少？`,
      ),
      W,
      "",
      [
        slip(
          choose(q + N, q),
          t(
            "There are $N - 1$ dividers between $N$ oscillators: $\\binom{q + N - 1}{q}$.",
            "$N$ 个振子之间有 $N - 1$ 条隔板：$\\binom{q + N - 1}{q}$。",
          ),
        ),
        slip(
          N ** q,
          t("The units are identical: only how many each oscillator holds matters.", "能量单元是全同的：只有每个振子拥有几个才有关系。"),
        ),
        slip(choose(N, q), t("An oscillator can hold more than one unit.", "一个振子可以拥有不止一个单元。")),
      ],
      t(
        `Arrange $q = ${q}$ units and $N - 1 = ${N - 1}$ dividers in a row; each arrangement is a microstate:

$$\\Omega = \\binom{q + N - 1}{q} = \\binom{${q + N - 1}}{${q}} = ${s(W, W < 1e6 ? 7 : 3)}.$$

**Check.** ${N === 2 ? "With two oscillators the units can be split $0, 1, \\ldots, q$ ways: $q + 1$." : "With one unit there would be $N$ microstates, one for each oscillator; more units, far more ways."} ✓`,
        `把 $q = ${q}$ 个单元和 $N - 1 = ${N - 1}$ 条隔板排成一行；每种排法是一个微观态：

$$\\Omega = \\binom{q + N - 1}{q} = \\binom{${q + N - 1}}{${q}} = ${s(W, W < 1e6 ? 7 : 3)}.$$

**检验。** ${N === 2 ? "两个振子时，单元的分法有 $0, 1, \\ldots, q$ 种：共 $q + 1$ 种。" : "只有一个单元时有 $N$ 个微观态，每个振子一个；单元越多，方式多得多。"} ✓`,
      ),
    );
  },
};

/** unitCases are a number of energy units and the oscillators' frequency in THz. */
const unitCases: readonly (readonly [number, number])[] = [
  [100, 5],
  [50, 10],
  [1000, 3],
  [20, 7.5],
  [300, 4],
  [5000, 6],
  [80, 12],
  [250, 2],
  [10, 8],
  [600, 5.5],
  [40, 9],
  [1500, 1.5],
];

const unitKP: KnowledgePointDef = {
  id: "energy-of-an-einstein-solid",
  title: t("Energy of an Einstein solid", "爱因斯坦固体的能量"),
  explanation: t(
    `A quantum harmonic oscillator of frequency $f$ has energies $\\left(n + \\frac12\\right)hf$, evenly spaced by $\\varepsilon = hf$. Measured from the ground state, an Einstein solid holding $q$ units has

$$U = q\\varepsilon = qhf.$$

For the atoms of a typical solid, $f$ is a few terahertz, so $\\varepsilon$ is a few hundredths of an electronvolt, comparable to $kT \\approx 0.025\\ \\mathrm{eV}$ at room temperature. That is why the quantization matters for heat capacities.

> **Watch out.** Use $h$, not $\\hbar$, with the frequency in hertz; and convert joules to electronvolts.`,
    `频率为 $f$ 的量子谐振子能量为 $\\left(n + \\frac12\\right)hf$，等间隔 $\\varepsilon = hf$。从基态算起，拥有 $q$ 个单元的爱因斯坦固体有

$$U = q\\varepsilon = qhf.$$

对一般固体中的原子，$f$ 为几太赫，所以 $\\varepsilon$ 为几百分之一电子伏，与室温下 $kT \\approx 0.025\\ \\mathrm{eV}$ 相当。所以量子化对热容很重要。

> **注意。** 频率以赫兹计时用 $h$，不是 $\\hbar$；并且要把焦耳化为电子伏。`,
  ),
  generate(rng) {
    const [q, fT] = rng.cycle(unitCases);
    const eps = h * fT * 1e12;
    const U = (q * eps) / eV;
    return ask(
      t(
        `The oscillators of an Einstein solid have frequency $${fT}\\ \\mathrm{THz}$. What energy above the ground state do $${q}$ units represent, in eV? (${hTex}, ${eVTex}.)`,
        `一个爱因斯坦固体的振子频率为 $${fT}\\ \\mathrm{THz}$。$${q}$ 个能量单元代表基态之上多少能量（eV）？（${hTex}，${eVTex}。）`,
      ),
      U,
      "eV",
      [
        slip(
          U / (2 * Math.PI),
          t("Use $h$ with a frequency in hertz; $\\hbar$ goes with angular frequency.", "频率以赫兹计时用 $h$；$\\hbar$ 与角频率搭配。"),
        ),
        slip(q * eps, t("Convert joules to electronvolts.", "要把焦耳化为电子伏。")),
        slip(eps / eV, t("That is one unit; multiply by $q$.", "那是一个单元；要乘以 $q$。")),
      ],
      t(
        `One unit is $\\varepsilon = hf = 6.63 \\times 10^{-34} \\times ${s(fT * 1e12)} \\approx ${sq(eps, "J")} = ${sq(eps / eV, "eV")}$. So

$$U = q\\varepsilon = ${q} \\times ${s(eps / eV)} \\approx ${sq(U, "eV")}.$$

**Check.** Each unit is $${s(eps / eV / 0.0259)}$ times $kT$ at room temperature, the same order of magnitude. ✓`,
        `一个单元 $\\varepsilon = hf = 6.63 \\times 10^{-34} \\times ${s(fT * 1e12)} \\approx ${sq(eps, "J")} = ${sq(eps / eV, "eV")}$。所以

$$U = q\\varepsilon = ${q} \\times ${s(eps / eV)} \\approx ${sq(U, "eV")}.$$

**检验。** 每个单元是室温下 $kT$ 的 $${s(eps / eV / 0.0259)}$ 倍，数量级相同。✓`,
      ),
    );
  },
};

/** ratioCases are a number of oscillators and a number of units before one more is added. */
const ratioCases: readonly (readonly [number, number])[] = [
  [100, 50],
  [10, 10],
  [1000, 100],
  [50, 200],
  [300, 300],
  [20, 5],
  [500, 1000],
  [40, 9],
  [1000, 4000],
  [8, 3],
  [200, 49],
  [60, 120],
];

const ratioKP: KnowledgePointDef = {
  id: "adding-a-unit-of-energy",
  title: t("Adding a unit of energy", "加入一个能量单元"),
  explanation: t(
    `How fast does the multiplicity of an Einstein solid grow with energy? From the formula,

$$\\frac{\\Omega(N, q + 1)}{\\Omega(N, q)} = \\frac{q + N}{q + 1}.$$

When the solid holds few units per oscillator, $q \\ll N$, one more unit multiplies $\\Omega$ by a large factor; when it holds many, $q \\gg N$, by little more than one. This factor measures how eager the solid is for energy: in the next topic, energy flows toward whichever solid's multiplicity grows faster, and the logarithm of the factor turns out to be $\\frac{\\varepsilon}{kT}$.

> **Watch out.** Add one to $q$ in both factorials; the ratio is $\\frac{q + N}{q + 1}$, not $\\frac{q + N}{q}$.`,
    `爱因斯坦固体的多重度随能量增长得多快？由公式，

$$\\frac{\\Omega(N, q + 1)}{\\Omega(N, q)} = \\frac{q + N}{q + 1}.$$

当固体中每个振子拥有的单元很少，$q \\ll N$ 时，再加一个单元使 $\\Omega$ 乘以一个大因子；拥有很多，$q \\gg N$ 时，只比一大一点。这个因子衡量固体对能量的"渴望"：在下一个主题中，能量流向多重度增长更快的固体，而这个因子的对数原来就是 $\\frac{\\varepsilon}{kT}$。

> **注意。** 两个阶乘中的 $q$ 都要加一；比值是 $\\frac{q + N}{q + 1}$，不是 $\\frac{q + N}{q}$。`,
  ),
  generate(rng) {
    const [N, q] = rng.cycle(ratioCases);
    const r = (q + N) / (q + 1);
    return ask(
      t(
        `An Einstein solid of $${N}$ oscillators holds $${q}$ units of energy. By what factor does its multiplicity grow when one more unit is added?`,
        `由 $${N}$ 个振子组成的爱因斯坦固体拥有 $${q}$ 个能量单元。再加入一个单元，它的多重度增大到原来的几倍？`,
      ),
      r,
      "",
      [
        slip(
          (q + N) / q,
          t(
            "The ratio is $\\frac{(q + N)!\\,q!}{(q + 1)!\\,(q + N - 1)!} = \\frac{q + N}{q + 1}$.",
            "比值是 $\\frac{(q + N)!\\,q!}{(q + 1)!\\,(q + N - 1)!} = \\frac{q + N}{q + 1}$。",
          ),
        ),
        slip(
          N,
          t(
            "Each oscillator could take the unit, but many arrangements coincide; use the formula.",
            "每个振子都能拿到这个单元，但许多排法重合；要用公式。",
          ),
        ),
        slip(
          (q + N - 1) / q,
          t("Write both multiplicities out: the ratio is $\\frac{q + N}{q + 1}$.", "把两个多重度都写出来：比值是 $\\frac{q + N}{q + 1}$。"),
        ),
      ],
      t(
        `With $\\Omega(N, q) = \\frac{(q + N - 1)!}{q!\\,(N - 1)!}$,

$$\\frac{\\Omega(N, q + 1)}{\\Omega(N, q)} = \\frac{(q + N)!}{(q + N - 1)!} \\cdot \\frac{q!}{(q + 1)!} = \\frac{q + N}{q + 1} = \\frac{${q + N}}{${q + 1}} \\approx ${s(r)}.$$

**Check.** Here $\\frac qN = ${s(q / N)}$: ${q < N ? "few units per oscillator, so the factor is large" : "many units per oscillator, so the factor is close to one"}. ✓`,
        `由 $\\Omega(N, q) = \\frac{(q + N - 1)!}{q!\\,(N - 1)!}$，

$$\\frac{\\Omega(N, q + 1)}{\\Omega(N, q)} = \\frac{(q + N)!}{(q + N - 1)!} \\cdot \\frac{q!}{(q + 1)!} = \\frac{q + N}{q + 1} = \\frac{${q + N}}{${q + 1}} \\approx ${s(r)}.$$

**检验。** 这里 $\\frac qN = ${s(q / N)}$：${q < N ? "每个振子单元少，所以因子大" : "每个振子单元多，所以因子接近一"}。✓`,
      ),
    );
  },
};

/** einsteinSolid is the topic of the Einstein solid: its energy and multiplicity. */
export const einsteinSolid: TopicDef = {
  id: "einstein-solid",
  title: t("The Einstein solid", "爱因斯坦固体"),
  summary: t(
    "N quantum oscillators sharing q units hf; the multiplicity (q + N − 1 choose q), and how it grows as energy is added.",
    "N 个量子振子共享 q 个单元 hf；多重度 (q + N − 1 选 q)，以及它随能量加入如何增长。",
  ),
  strand: "thermal",
  prerequisites: ["two-state-systems-and-multiplicity", "heat-capacities-and-degrees-of-freedom"],
  encompasses: [],
  intro: t(
    `To understand how energy spreads between systems, we need a system whose microstates can be counted with energy in the picture. The simplest is the Einstein solid.

It treats each atom of a solid as three quantum oscillators, each holding whole units of energy. Counting the ways to share the units gives its multiplicity in a single formula.

That multiplicity grows enormously with energy, and how fast it grows will turn out to be the solid's temperature.`,
    `要理解能量如何在系统之间散布，我们需要一个能计数微观态、又涉及能量的系统。最简单的是爱因斯坦固体。

它把固体的每个原子看作三个量子振子，每个振子拥有整数个能量单元。数一数分配单元的方式，就得到一个公式表示的多重度。

这个多重度随能量急剧增长，而它增长的快慢原来就是固体的温度。`,
  ),
  knowledgePoints: [einsteinKP, unitKP, ratioKP],
};

// Interacting systems and the approach to equilibrium

/** sharedFigure plots the total multiplicity of two Einstein solids of 100 oscillators each sharing 100 units against the units held by A. */
const sharedFigure = fig(
  graph({ xMax: 100, xStep: 10, yMin: 0, yMax: 1, yStep: 0.25, xName: "q (A)", yName: "Ω/Ωₘₐₓ", xLabelEvery: 2, yLabelEvery: 2 }, [
    {
      kind: "line",
      points: curve(
        (qa) => {
          const a = Math.round(qa);
          return (choose(a + 99, a) * choose(100 - a + 99, 100 - a)) / choose(149, 50) ** 2;
        },
        0,
        100,
        100,
      ),
      accent: true,
    },
  ]),
  "The total multiplicity of two Einstein solids of 100 oscillators each, sharing 100 energy units, against the units held by the first: a peak at an even split, already narrow, and narrower still for larger solids.",
  "两个各有 100 个振子、共享 100 个能量单元的爱因斯坦固体的总多重度随第一个固体所拥有单元数的变化：峰在平分处，已经很窄，固体越大越窄。",
);

/** pairCases are the oscillators of solids A and B, the units shared, and the units held by A. */
const pairCases: readonly (readonly [number, number, number, number])[] = [
  [3, 3, 6, 3],
  [3, 3, 6, 0],
  [2, 4, 5, 2],
  [4, 4, 4, 2],
  [3, 5, 6, 1],
  [5, 5, 10, 5],
  [2, 2, 6, 4],
  [6, 4, 8, 5],
  [3, 3, 6, 6],
  [10, 10, 10, 5],
  [4, 2, 7, 3],
  [5, 3, 9, 6],
];

const pairKP: KnowledgePointDef = {
  id: "multiplicity-of-two-solids",
  title: t("Multiplicity of two interacting solids", "两个相互作用的固体的多重度"),
  explanation: t(
    `Put two Einstein solids, $A$ and $B$, in thermal contact, so that energy can pass between them but the total $q = q_A + q_B$ is fixed. A macrostate is now a split of the energy, $q_A$; for it, any microstate of $A$ can go with any microstate of $B$, so the multiplicities **multiply**:

$$\\Omega_{\\text{total}}(q_A) = \\Omega_A(N_A, q_A)\\,\\Omega_B(N_B, q - q_A).$$

Summed over all splits, the total is the multiplicity of one solid of $N_A + N_B$ oscillators holding $q$ units.

> **Watch out.** Multiply the two multiplicities, do not add them; and give $B$ the remaining $q - q_A$ units.`,
    `把两个爱因斯坦固体 $A$ 和 $B$ 热接触，使能量能在它们之间传递，但总量 $q = q_A + q_B$ 固定。现在一个宏观态是能量的一种分配 $q_A$；对它，$A$ 的任一微观态都能与 $B$ 的任一微观态搭配，所以多重度**相乘**：

$$\\Omega_{\\text{总}}(q_A) = \\Omega_A(N_A, q_A)\\,\\Omega_B(N_B, q - q_A).$$

对所有分配求和，总数就是 $N_A + N_B$ 个振子拥有 $q$ 个单元的单个固体的多重度。

> **注意。** 两个多重度要相乘，不是相加；并且 $B$ 拥有余下的 $q - q_A$ 个单元。`,
  ),
  generate(rng) {
    const [NA, NB, q, qA] = rng.cycle(pairCases);
    const WA = choose(qA + NA - 1, qA);
    const WB = choose(q - qA + NB - 1, q - qA);
    const W = WA * WB;
    return ask(
      t(
        `Einstein solids $A$ (${NA} oscillators) and $B$ (${NB} oscillators) share $${q}$ units of energy. How many microstates of the combined system have $${qA}$ units in $A$?`,
        `爱因斯坦固体 $A$（${NA} 个振子）和 $B$（${NB} 个振子）共享 $${q}$ 个能量单元。组合系统中 $A$ 拥有 $${qA}$ 个单元的微观态有多少个？`,
      ),
      W,
      "",
      [
        slip(WA + WB, t("Any microstate of $A$ can go with any of $B$: multiply.", "$A$ 的任一微观态能与 $B$ 的任一微观态搭配：要相乘。")),
        slip(
          choose(q + NA + NB - 1, q),
          t(`That counts every split; this macrostate has $q_A = ${qA}$ only.`, `那计入了所有分配；这个宏观态只有 $q_A = ${qA}$。`),
        ),
        slip(WA * choose(qA + NB - 1, qA), t("Solid $B$ holds the rest, $q - q_A$ units.", "固体 $B$ 拥有余下的 $q - q_A$ 个单元。")),
      ],
      t(
        `$A$ holds $${qA}$ units and $B$ the other $${q - qA}$:

$$\\Omega_A = \\binom{${qA + NA - 1}}{${qA}} = ${WA},\\qquad \\Omega_B = \\binom{${q - qA + NB - 1}}{${q - qA}} = ${WB},\\qquad \\Omega_{\\text{total}} = ${WA} \\times ${WB} = ${W}.$$

**Check.** Over all splits the combined system has $\\binom{${q + NA + NB - 1}}{${q}} = ${choose(q + NA + NB - 1, q)}$ microstates, more than this one split's. ✓`,
        `$A$ 拥有 $${qA}$ 个单元，$B$ 拥有其余 $${q - qA}$ 个：

$$\\Omega_A = \\binom{${qA + NA - 1}}{${qA}} = ${WA},\\qquad \\Omega_B = \\binom{${q - qA + NB - 1}}{${q - qA}} = ${WB},\\qquad \\Omega_{\\text{总}} = ${WA} \\times ${WB} = ${W}.$$

**检验。** 对所有分配，组合系统共有 $\\binom{${q + NA + NB - 1}}{${q}} = ${choose(q + NA + NB - 1, q)}$ 个微观态，多于这一种分配的。✓`,
      ),
    );
  },
};

const splitKP: KnowledgePointDef = {
  id: "probability-of-an-energy-split",
  title: t("The probability of an energy split", "能量分配的概率"),
  explanation: t(
    `By the fundamental assumption, all microstates of the combined, isolated system are equally likely. So the probability of finding $q_A$ units in $A$ is

$$P(q_A) = \\frac{\\Omega_A(q_A)\\,\\Omega_B(q - q_A)}{\\Omega_{\\text{all}}},\\qquad \\Omega_{\\text{all}} = \\binom{q + N_A + N_B - 1}{q}.$$

Splits near the one that shares the energy in proportion to the numbers of oscillators are the most likely; for large solids they are overwhelmingly so. Energy flowing toward that split, and staying there, is the approach to **thermal equilibrium**.

{{figure 0}}

> **Watch out.** The splits are not equally likely. Divide by the microstates of **all** splits together.`,
    `由基本假设，组合起来的孤立系统的所有微观态可能性相等。所以发现 $A$ 拥有 $q_A$ 个单元的概率为

$$P(q_A) = \\frac{\\Omega_A(q_A)\\,\\Omega_B(q - q_A)}{\\Omega_{\\text{全}}},\\qquad \\Omega_{\\text{全}} = \\binom{q + N_A + N_B - 1}{q}.$$

按振子数目比例分配能量附近的分配最可能；对大固体，可能性压倒一切。能量流向这种分配并停留在那里，就是趋向**热平衡**。

{{figure 0}}

> **注意。** 各种分配的可能性并不相等。要除以**所有**分配的微观态总数。`,
  ),
  figures: [sharedFigure],
  generate(rng) {
    const [NA, NB, q, qA] = rng.cycle(pairCases);
    const W = choose(qA + NA - 1, qA) * choose(q - qA + NB - 1, q - qA);
    const all = choose(q + NA + NB - 1, q);
    const P = (W / all) * 100;
    return ask(
      t(
        `Einstein solids $A$ (${NA} oscillators) and $B$ (${NB} oscillators) share $${q}$ units of energy and have come to equilibrium. What is the probability, in percent, that $A$ holds exactly $${qA}$ units?`,
        `爱因斯坦固体 $A$（${NA} 个振子）和 $B$（${NB} 个振子）共享 $${q}$ 个能量单元，已达到平衡。$A$ 恰好拥有 $${qA}$ 个单元的概率是百分之几？`,
      ),
      P,
      "%",
      [
        slip(
          100 / (q + 1),
          t("The $q + 1$ splits are not equally likely; count their microstates.", "$q + 1$ 种分配的可能性不相等；要数它们的微观态。"),
        ),
        slip(
          (choose(qA + NA - 1, qA) / all) * 100,
          t(
            "Each microstate of $A$ goes with every microstate of $B$: multiply by $\\Omega_B$.",
            "$A$ 的每个微观态都与 $B$ 的每个微观态搭配：要乘以 $\\Omega_B$。",
          ),
        ),
        slip(
          (W / (W + all)) * 100,
          t(
            "Divide by the total over all splits, $\\binom{q + N_A + N_B - 1}{q}$.",
            "要除以所有分配的总数 $\\binom{q + N_A + N_B - 1}{q}$。",
          ),
        ),
      ],
      t(
        `This split has $\\Omega_A\\Omega_B = ${W}$ microstates, out of

$$\\Omega_{\\text{all}} = \\binom{${q + NA + NB - 1}}{${q}} = ${all}$$

in all. So $P = \\frac{${W}}{${all}} \\approx ${sq(P, "%")}$.

**Check.** Sharing in proportion to the oscillators would give $A$ about $${s((q * NA) / (NA + NB))}$ units; splits near that are the most probable. ✓`,
        `这种分配有 $\\Omega_A\\Omega_B = ${W}$ 个微观态，而总共有

$$\\Omega_{\\text{全}} = \\binom{${q + NA + NB - 1}}{${q}} = ${all}$$

个。所以 $P = \\frac{${W}}{${all}} \\approx ${sq(P, "%")}$。

**检验。** 按振子数比例分配，$A$ 约得 $${s((q * NA) / (NA + NB))}$ 个单元；这附近的分配最可能。✓`,
      ),
    );
  },
};

/** shareCases are the oscillators of two large solids, as multiples of 10²⁰, and the total energy in J. */
const shareCases: readonly (readonly [number, number, number])[] = [
  [3, 2, 100],
  [1, 1, 50],
  [2, 6, 40],
  [5, 1, 120],
  [4, 4, 10],
  [1, 9, 200],
  [7, 3, 30],
  [3, 5, 80],
  [6, 2, 16],
  [2, 3, 75],
  [9, 1, 500],
  [1, 4, 25],
];

const shareKP: KnowledgePointDef = {
  id: "most-probable-energy-split",
  title: t("The most probable split", "最可能的分配"),
  explanation: t(
    `For large solids at high temperature, $q \\gg N$, the multiplicity is $\\Omega \\approx \\left(\\frac{eq}{N}\\right)^N$, and the product $\\Omega_A\\Omega_B$ is greatest when the energy per oscillator is the same in both:

$$\\frac{q_A}{N_A} = \\frac{q_B}{N_B},\\qquad U_A = U\\,\\frac{N_A}{N_A + N_B}.$$

For solids of $10^{20}$ oscillators the peak is so sharp that the energy is never measurably away from this split. Equal energy per oscillator means equal temperature: this is the equilibrium that equipartition predicts, now derived from counting.

> **Watch out.** The energy divides in proportion to the numbers of oscillators, not equally between the two solids.`,
    `对高温下的大固体，$q \\gg N$，多重度为 $\\Omega \\approx \\left(\\frac{eq}{N}\\right)^N$，而乘积 $\\Omega_A\\Omega_B$ 在两者每个振子能量相同时最大：

$$\\frac{q_A}{N_A} = \\frac{q_B}{N_B},\\qquad U_A = U\\,\\frac{N_A}{N_A + N_B}.$$

对 $10^{20}$ 个振子的固体，峰如此尖锐，能量从不可测地偏离这种分配。每个振子能量相等就是温度相等：这正是能量均分所预言的平衡，现在由计数推出。

> **注意。** 能量按振子数目的比例分配，不是在两个固体之间平分。`,
  ),
  generate(rng) {
    const [a, b, U] = rng.cycle(shareCases);
    const UA = (U * a) / (a + b);
    return ask(
      t(
        `Two large Einstein solids, at high temperature, are in thermal contact. $A$ has $${a} \\times 10^{20}$ oscillators and $B$ has $${b} \\times 10^{20}$; together they hold $${U}\\ \\mathrm{J}$ of thermal energy. At equilibrium, how much of it is in $A$, in J?`,
        `两个处于高温的大爱因斯坦固体热接触。$A$ 有 $${a} \\times 10^{20}$ 个振子，$B$ 有 $${b} \\times 10^{20}$ 个；它们共有 $${U}\\ \\mathrm{J}$ 热能。平衡时 $A$ 中有多少（J）？`,
      ),
      UA,
      "J",
      [
        ...(a !== b
          ? [slip(U / 2, t("The energy divides in proportion to the oscillators, not equally.", "能量按振子数比例分配，不是平分。"))]
          : []),
        ...(a !== b
          ? [slip((U * b) / (a + b), t("$A$'s share is $\\frac{N_A}{N_A + N_B}$.", "$A$ 的份额是 $\\frac{N_A}{N_A + N_B}$。"))]
          : []),
        slip((U * a) / b, t("Divide by the total number of oscillators, $N_A + N_B$.", "要除以振子总数 $N_A + N_B$。")),
      ],
      t(
        `The total multiplicity peaks when the energy per oscillator is the same in both solids, so

$$U_A = U\\,\\frac{N_A}{N_A + N_B} = ${U} \\times \\frac{${a}}{${a + b}} \\approx ${sq(UA, "J")}.$$

**Check.** $B$ gets $${s(U - UA)}\\ \\mathrm{J}$, and $\\frac{U_A}{N_A} = \\frac{U_B}{N_B}$. ✓`,
        `当两个固体每个振子的能量相同时，总多重度最大，所以

$$U_A = U\\,\\frac{N_A}{N_A + N_B} = ${U} \\times \\frac{${a}}{${a + b}} \\approx ${sq(UA, "J")}.$$

**检验。** $B$ 得 $${s(U - UA)}\\ \\mathrm{J}$，且 $\\frac{U_A}{N_A} = \\frac{U_B}{N_B}$。✓`,
      ),
    );
  },
};

/** interactingSystems is the topic of two Einstein solids exchanging energy and coming to equilibrium. */
export const interactingSystems: TopicDef = {
  id: "interacting-systems-and-equilibrium",
  title: t("Interacting systems and the approach to equilibrium", "相互作用的系统与趋向平衡"),
  summary: t(
    "Two Einstein solids exchanging energy: multiplicities multiply, the probability of each split, and the sharp peak at equal energy per oscillator.",
    "交换能量的两个爱因斯坦固体：多重度相乘、每种分配的概率，以及每个振子能量相等处的尖峰。",
  ),
  strand: "thermal",
  prerequisites: ["einstein-solid"],
  encompasses: [],
  intro: t(
    `Put a hot solid against a cold one and energy flows until their temperatures are equal. Counting explains why, with no force pushing the energy along.

Every way of sharing the energy between the two solids is equally likely microstate by microstate, but some splits have vastly more microstates than others.

For large solids the most probable split is so dominant that the energy goes there and stays: the system reaches equilibrium. Heat flows from hot to cold because that is overwhelmingly likely.`,
    `把热的固体和冷的固体贴在一起，能量会流动，直到温度相等。计数解释了这一点，而不需要什么力推动能量。

就每个微观态而言，在两个固体间分配能量的每种方式可能性都相等，但有些分配的微观态比其他分配多得多。

对大固体，最可能的分配占绝对优势，能量流到那里并停留：系统达到平衡。热量从热流向冷，是因为这压倒性地更可能。`,
  ),
  knowledgePoints: [pairKP, splitKP, shareKP],
};

// Entropy and Stirling's approximation

/** entropyCases are multiplicities 10^(m × 10^p), as m and p. */
const entropyCases: readonly (readonly [number, number])[] = [
  [2, 23],
  [5, 22],
  [1, 24],
  [3, 23],
  [1.5, 23],
  [4, 21],
  [6, 22],
  [2.5, 24],
  [8, 22],
  [1, 23],
  [7, 20],
  [3, 25],
];

const entropyKP: KnowledgePointDef = {
  id: "entropy-from-multiplicity",
  title: t("Entropy from multiplicity", "由多重度求熵"),
  explanation: t(
    `Multiplicities of large systems are numbers like $10^{10^{23}}$, too large to handle. Their logarithm is not, and it adds where multiplicities multiply. Boltzmann defined the **entropy**

$$S = k\\ln\\Omega.$$

For two systems together, $\\Omega = \\Omega_A\\Omega_B$, so $S = S_A + S_B$. The second law becomes: an isolated system's entropy tends to increase, because it wanders into the macrostates with the most microstates. With $\\Omega = 10^x$, $\\ln\\Omega = x\\ln 10 \\approx 2.303x$.

> **Watch out.** $\\ln$ is the natural logarithm. $\\ln 10^x = 2.303x$, not $x$.`,
    `大系统的多重度是像 $10^{10^{23}}$ 这样大得无法处理的数。它们的对数则不然，而且在多重度相乘时对数相加。玻尔兹曼定义了**熵**

$$S = k\\ln\\Omega.$$

两个系统合在一起，$\\Omega = \\Omega_A\\Omega_B$，所以 $S = S_A + S_B$。第二定律成为：孤立系统的熵趋于增加，因为它游荡进微观态最多的宏观态。若 $\\Omega = 10^x$，则 $\\ln\\Omega = x\\ln 10 \\approx 2.303x$。

> **注意。** $\\ln$ 是自然对数。$\\ln 10^x = 2.303x$，不是 $x$。`,
  ),
  generate(rng) {
    const [m, p] = rng.cycle(entropyCases);
    const x = m * 10 ** p;
    const S = kB * Math.LN10 * x;
    const xTex = `${m === 1 ? "" : `${m} \\times `}10^{${p}}`;
    return ask(
      t(
        `A macrostate of a large system has multiplicity $\\Omega = 10^{${xTex}}$. What is its entropy, in J/K? (${kTex}.)`,
        `大系统的某个宏观态多重度为 $\\Omega = 10^{${xTex}}$。它的熵是多少（J/K）？（${kTex}。）`,
      ),
      S,
      "J/K",
      [
        slip(
          kB * x,
          t("$\\ln 10^x = x\\ln 10$: the natural logarithm, not the common one.", "$\\ln 10^x = x\\ln 10$：是自然对数，不是常用对数。"),
        ),
        slip((kB * x) / Math.LN10, t("Multiply by $\\ln 10$, do not divide.", "要乘以 $\\ln 10$，不是除以。")),
        slip(
          kB * Math.log(x),
          t(
            "$\\ln\\Omega = x\\ln 10$; do not take the logarithm of the exponent $x$.",
            "$\\ln\\Omega = x\\ln 10$；不要对指数 $x$ 取对数。",
          ),
        ),
      ],
      t(
        `With $\\Omega = 10^{${xTex}}$, $\\ln\\Omega = ${xTex} \\times \\ln 10 \\approx ${s(Math.LN10 * x)}$, so

$$S = k\\ln\\Omega = 1.38 \\times 10^{-23} \\times ${s(Math.LN10 * x)} \\approx ${sq(S, "J/K")}.$$

**Check.** Everyday amounts of matter have entropies of joules per kelvin, as here: the huge multiplicity becomes a modest number. ✓`,
        `由 $\\Omega = 10^{${xTex}}$，$\\ln\\Omega = ${xTex} \\times \\ln 10 \\approx ${s(Math.LN10 * x)}$，所以

$$S = k\\ln\\Omega = 1.38 \\times 10^{-23} \\times ${s(Math.LN10 * x)} \\approx ${sq(S, "J/K")}.$$

**检验。** 日常数量的物质熵为每开尔文若干焦，正如这里：巨大的多重度变成了不大的数。✓`,
      ),
    );
  },
};

/** stirlingCases are the numbers whose factorials are estimated. */
const stirlingCases: readonly number[] = [10, 20, 50, 100, 200, 500, 1000, 30, 60, 5000, 10000, 15];

const stirlingKP: KnowledgePointDef = {
  id: "stirlings-approximation",
  title: t("Stirling's approximation", "斯特林近似"),
  explanation: t(
    `Multiplicities are built from factorials of huge numbers. For large $N$, **Stirling's approximation** gives

$$N! \\approx N^Ne^{-N}\\sqrt{2\\pi N},\\qquad \\ln N! \\approx N\\ln N - N.$$

The second form drops $\\ln\\sqrt{2\\pi N}$, which is negligible next to $N$ for large numbers: its relative error falls as $N$ grows. It turns formulas such as $\\ln\\binom{q + N}{q}$ into simple expressions.

> **Watch out.** Do not forget the $-N$: $\\ln N! \\approx N\\ln N - N$, not $N\\ln N$.`,
    `多重度由巨大数的阶乘构成。对很大的 $N$，**斯特林近似**给出

$$N! \\approx N^Ne^{-N}\\sqrt{2\\pi N},\\qquad \\ln N! \\approx N\\ln N - N.$$

第二个形式舍去了 $\\ln\\sqrt{2\\pi N}$，对大数而言它与 $N$ 相比可以忽略：其相对误差随 $N$ 增大而减小。它把 $\\ln\\binom{q + N}{q}$ 这样的公式化为简单的表达式。

> **注意。** 不要漏掉 $-N$：$\\ln N! \\approx N\\ln N - N$，不是 $N\\ln N$。`,
  ),
  generate(rng) {
    const N = rng.cycle(stirlingCases);
    const est = N * Math.log(N) - N;
    let exact = 0;
    for (let i = 2; i <= N; i++) exact += Math.log(i);
    return ask(
      t(
        `Use Stirling's approximation $\\ln N! \\approx N\\ln N - N$ to estimate $\\ln(${N}!)$.`,
        `用斯特林近似 $\\ln N! \\approx N\\ln N - N$ 估算 $\\ln(${N}!)$。`,
      ),
      est,
      "",
      [
        slip(N * Math.log(N), t("Subtract $N$: $\\ln N! \\approx N\\ln N - N$.", "要减去 $N$：$\\ln N! \\approx N\\ln N - N$。")),
        slip(N * Math.log10(N) - N, t("Use the natural logarithm.", "要用自然对数。")),
        slip(
          N * (Math.log(N) - 1) * Math.LN10,
          t("This is already a natural logarithm; do not multiply by $\\ln 10$.", "这已经是自然对数了；不要再乘以 $\\ln 10$。"),
        ),
      ],
      t(
        `With $N = ${N}$,

$$\\ln(${N}!) \\approx N\\ln N - N = ${N} \\times ${s(Math.log(N))} - ${N} \\approx ${s(est)}.$$

**Check.** The exact value is $${s(exact)}$; the estimate is off by $${s(((exact - est) / exact) * 100, 2)}\\%$, and the error shrinks as $N$ grows. ✓`,
        `$N = ${N}$ 时，

$$\\ln(${N}!) \\approx N\\ln N - N = ${N} \\times ${s(Math.log(N))} - ${N} \\approx ${s(est)}.$$

**检验。** 精确值为 $${s(exact)}$；估计值偏差 $${s(((exact - est) / exact) * 100, 2)}\\%$，并且 $N$ 越大误差越小。✓`,
      ),
    );
  },
};

/** solidEntropyCases are the oscillators of an Einstein solid as a × 10^b, and the units per oscillator q/N. */
const solidEntropyCases: readonly (readonly [number, number, number])[] = [
  [3, 23, 10],
  [6, 23, 100],
  [1.5, 23, 20],
  [3, 22, 50],
  [9, 23, 5],
  [1, 24, 1000],
  [2, 23, 30],
  [4.5, 23, 8],
  [6, 22, 200],
  [1.2, 24, 15],
  [3, 23, 400],
  [7.5, 22, 40],
];

const solidEntropyKP: KnowledgePointDef = {
  id: "entropy-of-a-large-einstein-solid",
  title: t("Entropy of a large Einstein solid", "大爱因斯坦固体的熵"),
  explanation: t(
    `Apply Stirling's approximation to $\\Omega = \\frac{(q + N)!}{q!\\,N!}$ in the high-temperature limit $q \\gg N$, and

$$\\Omega \\approx \\left(\\frac{eq}{N}\\right)^N,\\qquad S = k\\ln\\Omega \\approx Nk\\left[\\ln\\frac qN + 1\\right].$$

The entropy grows with the number of oscillators and with the logarithm of the energy per oscillator. Since $\\frac qN = \\frac{kT}{\\varepsilon}$ at high temperature, heating raises it only logarithmically.

> **Watch out.** The bracket is $\\ln\\frac qN + 1$: the $+1$ comes from the $e$ in $\\left(\\frac{eq}{N}\\right)^N$.`,
    `在高温极限 $q \\gg N$ 下对 $\\Omega = \\frac{(q + N)!}{q!\\,N!}$ 应用斯特林近似，得

$$\\Omega \\approx \\left(\\frac{eq}{N}\\right)^N,\\qquad S = k\\ln\\Omega \\approx Nk\\left[\\ln\\frac qN + 1\\right].$$

熵随振子数增长，也随每个振子能量的对数增长。由于高温下 $\\frac qN = \\frac{kT}{\\varepsilon}$，加热只使它按对数增长。

> **注意。** 方括号里是 $\\ln\\frac qN + 1$：$+1$ 来自 $\\left(\\frac{eq}{N}\\right)^N$ 中的 $e$。`,
  ),
  generate(rng) {
    const [a, b, r] = rng.cycle(solidEntropyCases);
    const N = a * 10 ** b;
    const S = N * kB * (Math.log(r) + 1);
    return ask(
      t(
        `An Einstein solid of $${a === 1 ? "" : `${a} \\times `}10^{${b}}$ oscillators holds $${r}$ energy units per oscillator on average, so $q \\gg N$. What is its entropy, in J/K? (${kTex}.)`,
        `一个由 $${a === 1 ? "" : `${a} \\times `}10^{${b}}$ 个振子组成的爱因斯坦固体平均每个振子拥有 $${r}$ 个能量单元，所以 $q \\gg N$。它的熵是多少（J/K）？（${kTex}。）`,
      ),
      S,
      "J/K",
      [
        slip(
          N * kB * Math.log(r),
          t(
            "Add one inside the bracket: $\\Omega \\approx \\left(\\frac{eq}{N}\\right)^N$.",
            "方括号内要加一：$\\Omega \\approx \\left(\\frac{eq}{N}\\right)^N$。",
          ),
        ),
        slip(N * kB * (Math.log(r) - 1), t("It is $+1$, from the factor $e$.", "是 $+1$，来自因子 $e$。")),
        slip(kB * (Math.log(r) + 1), t("That is the entropy per oscillator; multiply by $N$.", "那是每个振子的熵；要乘以 $N$。")),
      ],
      t(
        `In the high-temperature limit,

$$S \\approx Nk\\left[\\ln\\frac qN + 1\\right] = ${s(N)} \\times 1.38 \\times 10^{-23} \\times (\\ln ${r} + 1) \\approx ${sq(S, "J/K")}.$$

**Check.** That is $${s(S / ((N / NA) * R))}R$ per mole of oscillators: a few times $R$, typical of solids. ✓`,
        `在高温极限下，

$$S \\approx Nk\\left[\\ln\\frac qN + 1\\right] = ${s(N)} \\times 1.38 \\times 10^{-23} \\times (\\ln ${r} + 1) \\approx ${sq(S, "J/K")}.$$

**检验。** 每摩尔振子为 $${s(S / ((N / NA) * R))}R$：几倍于 $R$，是固体的典型值。✓`,
      ),
    );
  },
};

/** entropyAndStirling is the topic of entropy as k ln Ω and Stirling's approximation. */
export const entropyAndStirling: TopicDef = {
  id: "entropy-as-k-ln-omega",
  title: t("Entropy as k ln Ω", "熵 S = k ln Ω"),
  summary: t(
    "Boltzmann's entropy S = k ln Ω; Stirling's approximation ln N! ≈ N ln N − N; the entropy of a large Einstein solid.",
    "玻尔兹曼熵 S = k ln Ω；斯特林近似 ln N! ≈ N ln N − N；大爱因斯坦固体的熵。",
  ),
  strand: "thermal",
  prerequisites: ["interacting-systems-and-equilibrium", "entropy-changes"],
  encompasses: [],
  intro: t(
    `The multiplicities of real systems are so large that only their logarithms are useful. The logarithm of the multiplicity, times Boltzmann's constant, is the entropy.

With it the second law reads simply: entropy tends to increase. And it is the same entropy as the heat-engine entropy $\\frac QT$, as the next topic shows.

To compute it we need logarithms of huge factorials, which Stirling's approximation provides.`,
    `真实系统的多重度大到只有它们的对数才有用。多重度的对数乘以玻尔兹曼常量，就是熵。

有了它，第二定律读来很简单：熵趋于增加。而这正是热机理论中的熵 $\\frac QT$，下一个主题会说明。

要计算它，需要巨大阶乘的对数，这由斯特林近似提供。`,
  ),
  knowledgePoints: [entropyKP, stirlingKP, solidEntropyKP],
};

// Temperature from entropy

/** tempCases are a small amount of energy added, in J, and the entropy gained, in J/K. */
const tempCases: readonly (readonly [number, number])[] = [
  [10, 0.033],
  [100, 0.25],
  [5, 0.0125],
  [50, 0.2],
  [1, 0.0025],
  [20, 0.1],
  [30, 0.075],
  [200, 0.5],
  [8, 0.02],
  [60, 0.12],
  [15, 0.06],
  [400, 1.6],
];

const tempKP: KnowledgePointDef = {
  id: "temperature-as-a-slope-of-entropy",
  title: t("Temperature as a slope of entropy", "温度是熵的斜率"),
  explanation: t(
    `Two systems exchanging energy reach equilibrium when the total entropy is greatest, that is, when $\\frac{\\partial S_A}{\\partial U_A} = \\frac{\\partial S_B}{\\partial U_B}$. Whatever is equal at equilibrium is temperature, and the units fix the definition:

$$\\frac1T = \\left(\\frac{\\partial S}{\\partial U}\\right)_{N, V}.$$

Energy flows toward the system that gains more entropy from it, the one with the larger $\\frac{\\partial S}{\\partial U}$: the colder one. For a small energy $\\Delta U$ added with no work done, $T \\approx \\frac{\\Delta U}{\\Delta S}$, the same as $\\Delta S = \\frac QT$.

> **Watch out.** The slope $\\frac{\\partial S}{\\partial U}$ is $\\frac1T$, not $T$: $T = \\frac{\\Delta U}{\\Delta S}$.`,
    `两个交换能量的系统在总熵最大时达到平衡，即 $\\frac{\\partial S_A}{\\partial U_A} = \\frac{\\partial S_B}{\\partial U_B}$ 时。平衡时相等的量就是温度，量纲决定了定义：

$$\\frac1T = \\left(\\frac{\\partial S}{\\partial U}\\right)_{N, V}.$$

能量流向从中获得更多熵的系统，即 $\\frac{\\partial S}{\\partial U}$ 较大者：较冷者。在不做功时加入少量能量 $\\Delta U$，$T \\approx \\frac{\\Delta U}{\\Delta S}$，与 $\\Delta S = \\frac QT$ 一致。

> **注意。** 斜率 $\\frac{\\partial S}{\\partial U}$ 是 $\\frac1T$，不是 $T$：$T = \\frac{\\Delta U}{\\Delta S}$。`,
  ),
  generate(rng) {
    const [dU, dS] = rng.cycle(tempCases);
    const T = dU / dS;
    return ask(
      t(
        `Adding $${dU}\\ \\mathrm{J}$ of energy to a large system, at fixed volume and with no work done, raises its entropy by $${dS}\\ \\mathrm{J/K}$. What is its temperature, in K?`,
        `在体积不变、不做功的情况下，给一个大系统加入 $${dU}\\ \\mathrm{J}$ 能量，它的熵增加 $${dS}\\ \\mathrm{J/K}$。它的温度是多少（K）？`,
      ),
      T,
      "K",
      [
        slip(
          dS / dU,
          t(
            "$\\frac{\\partial S}{\\partial U} = \\frac1T$, so $T = \\frac{\\Delta U}{\\Delta S}$.",
            "$\\frac{\\partial S}{\\partial U} = \\frac1T$，所以 $T = \\frac{\\Delta U}{\\Delta S}$。",
          ),
        ),
        slip(dU * dS, t("Divide the energy by the entropy gained.", "要用能量除以增加的熵。")),
        slip(T - 273.15, t("This is the absolute temperature, in kelvin.", "这是热力学温度，单位开尔文。")),
      ],
      t(
        `Since $\\frac1T = \\frac{\\partial S}{\\partial U}$,

$$T \\approx \\frac{\\Delta U}{\\Delta S} = \\frac{${dU}}{${dS}} \\approx ${sq(T, "K")}.$$

**Check.** The same result follows from $\\Delta S = \\frac QT$ with $Q = \\Delta U$. ✓`,
        `由于 $\\frac1T = \\frac{\\partial S}{\\partial U}$，

$$T \\approx \\frac{\\Delta U}{\\Delta S} = \\frac{${dU}}{${dS}} \\approx ${sq(T, "K")}.$$

**检验。** 由 $\\Delta S = \\frac QT$、$Q = \\Delta U$ 得到同样结果。✓`,
      ),
    );
  },
};

/** solidTempCases are the energy unit of an Einstein solid in meV and the units per oscillator q/N. */
const solidTempCases: readonly (readonly [number, number])[] = [
  [20, 1],
  [10, 2],
  [30, 0.5],
  [25, 5],
  [15, 0.2],
  [40, 3],
  [5, 10],
  [35, 0.1],
  [12, 1.5],
  [50, 0.8],
  [8, 4],
  [18, 0.3],
];

const solidTempKP: KnowledgePointDef = {
  id: "temperature-of-an-einstein-solid",
  title: t("Temperature of an Einstein solid", "爱因斯坦固体的温度"),
  explanation: t(
    `Adding one unit $\\varepsilon$ to an Einstein solid multiplies $\\Omega$ by $\\frac{q + N}{q + 1} \\approx 1 + \\frac Nq$ for large $q$, so $S$ rises by $k\\ln\\left(1 + \\frac Nq\\right)$ and

$$\\frac1T = \\frac{\\Delta S}{\\Delta U} = \\frac k\\varepsilon\\ln\\left(1 + \\frac Nq\\right),\\qquad T = \\frac{\\varepsilon}{k\\ln(1 + N/q)}.$$

At high temperature, $q \\gg N$, the logarithm is about $\\frac Nq$, giving $T = \\frac{q\\varepsilon}{Nk}$, that is $U = NkT$: equipartition. At low temperature the solid is colder than equipartition would say for its energy.

> **Watch out.** Use $\\ln\\left(1 + \\frac Nq\\right)$, with $N$ over $q$; the high-temperature form holds only when $q \\gg N$.`,
    `给爱因斯坦固体加入一个单元 $\\varepsilon$，对大的 $q$，$\\Omega$ 乘以 $\\frac{q + N}{q + 1} \\approx 1 + \\frac Nq$，所以 $S$ 增加 $k\\ln\\left(1 + \\frac Nq\\right)$，

$$\\frac1T = \\frac{\\Delta S}{\\Delta U} = \\frac k\\varepsilon\\ln\\left(1 + \\frac Nq\\right),\\qquad T = \\frac{\\varepsilon}{k\\ln(1 + N/q)}.$$

高温下 $q \\gg N$，对数约为 $\\frac Nq$，给出 $T = \\frac{q\\varepsilon}{Nk}$，即 $U = NkT$：能量均分。低温下，固体比按其能量由能量均分算出的更冷。

> **注意。** 用 $\\ln\\left(1 + \\frac Nq\\right)$，是 $N$ 比 $q$；高温形式只在 $q \\gg N$ 时成立。`,
  ),
  generate(rng) {
    const [epsMeV, r] = rng.cycle(solidTempCases);
    const eps = epsMeV / 1000;
    const T = eps / (kEv * Math.log(1 + 1 / r));
    return ask(
      t(
        `The oscillators of an Einstein solid have energy unit $\\varepsilon = ${epsMeV}\\ \\mathrm{meV}$, and the solid holds $\\frac qN = ${r}$ units per oscillator (both large numbers). What is its temperature, in K? (${kEvTex}.)`,
        `一个爱因斯坦固体振子的能量单元为 $\\varepsilon = ${epsMeV}\\ \\mathrm{meV}$，固体平均每个振子拥有 $\\frac qN = ${r}$ 个单元（两者都是大数）。它的温度是多少（K）？（${kEvTex}。）`,
      ),
      T,
      "K",
      [
        slip(
          (r * eps) / kEv,
          t(
            "That is the high-temperature limit, $U = NkT$; use the logarithm unless $q \\gg N$.",
            "那是高温极限 $U = NkT$；除非 $q \\gg N$，否则要用对数。",
          ),
        ),
        ...(r !== 1
          ? [
              slip(
                eps / (kEv * Math.log(1 + r)),
                t("It is $\\ln\\left(1 + \\frac Nq\\right)$: $N$ over $q$.", "是 $\\ln\\left(1 + \\frac Nq\\right)$：$N$ 比 $q$。"),
              ),
            ]
          : []),
        slip(
          epsMeV / (kEv * Math.log(1 + 1 / r)),
          t("Convert meV to eV before dividing by $k$ in eV/K.", "先把 meV 化为 eV，再除以以 eV/K 计的 $k$。"),
        ),
      ],
      t(
        `With $\\frac Nq = ${s(1 / r)}$,

$$T = \\frac{\\varepsilon}{k\\ln(1 + N/q)} = \\frac{${s(eps)}}{8.62 \\times 10^{-5} \\times \\ln ${s(1 + 1 / r)}} \\approx ${sq(T, "K")}.$$

**Check.** Equipartition would give $\\frac{q\\varepsilon}{Nk} = ${sq((r * eps) / kEv, "K")}$, ${r >= 3 ? "close, since $q \\gg N$" : "too low, since $q$ is not much larger than $N$"}. ✓`,
        `由 $\\frac Nq = ${s(1 / r)}$，

$$T = \\frac{\\varepsilon}{k\\ln(1 + N/q)} = \\frac{${s(eps)}}{8.62 \\times 10^{-5} \\times \\ln ${s(1 + 1 / r)}} \\approx ${sq(T, "K")}.$$

**检验。** 能量均分给出 $\\frac{q\\varepsilon}{Nk} = ${sq((r * eps) / kEv, "K")}$，${r >= 3 ? "相近，因为 $q \\gg N$" : "偏低，因为 $q$ 并不远大于 $N$"}。✓`,
      ),
    );
  },
};

/** flowCases are the heat that flows, in J, and the temperatures of the hot and the cold system, in K. */
const flowCases: readonly (readonly [number, number, number])[] = [
  [1, 400, 300],
  [0.01, 373, 273],
  [1e-18, 400, 300],
  [5, 600, 300],
  [1e-20, 310, 300],
  [0.1, 500, 250],
  [2, 350, 340],
  [1e-19, 1000, 300],
  [0.5, 800, 400],
  [1e-21, 300, 299],
  [10, 1200, 300],
  [0.001, 77, 4],
];

const flowKP: KnowledgePointDef = {
  id: "why-heat-flows-from-hot-to-cold",
  title: t("Why heat flows from hot to cold", "为什么热量从热流向冷"),
  explanation: t(
    `When heat $Q$ leaves a system at $T_h$ and enters one at $T_c$, the total entropy changes by $\\Delta S = Q\\left(\\frac{1}{T_c} - \\frac{1}{T_h}\\right)$, and the total multiplicity is multiplied by

$$\\frac{\\Omega_{\\text{after}}}{\\Omega_{\\text{before}}} = e^{\\Delta S/k},\\qquad \\ln\\frac{\\Omega_{\\text{after}}}{\\Omega_{\\text{before}}} = \\frac Qk\\left(\\frac{1}{T_c} - \\frac{1}{T_h}\\right).$$

For an everyday joule this logarithm is about $10^{20}$: the flow from hot to cold is more likely than the reverse by a factor $e^{10^{20}}$, and the reverse never happens. For a single molecule's energy, $Q \\sim 10^{-20}\\ \\mathrm{J}$, the factor is modest and reverse flows are common: the second law is a law of large numbers.

> **Watch out.** It is $\\frac{1}{T_c} - \\frac{1}{T_h}$, positive when the heat flows from hot to cold.`,
    `热量 $Q$ 离开温度为 $T_h$ 的系统、进入温度为 $T_c$ 的系统时，总熵变化 $\\Delta S = Q\\left(\\frac{1}{T_c} - \\frac{1}{T_h}\\right)$，总多重度乘以

$$\\frac{\\Omega_{\\text{后}}}{\\Omega_{\\text{前}}} = e^{\\Delta S/k},\\qquad \\ln\\frac{\\Omega_{\\text{后}}}{\\Omega_{\\text{前}}} = \\frac Qk\\left(\\frac{1}{T_c} - \\frac{1}{T_h}\\right).$$

对日常的一焦耳，这个对数约为 $10^{20}$：从热到冷的流动比反向流动可能 $e^{10^{20}}$ 倍，反向流动从不发生。对单个分子的能量，$Q \\sim 10^{-20}\\ \\mathrm{J}$，这个因子不大，反向流动很常见：第二定律是大数定律。

> **注意。** 是 $\\frac{1}{T_c} - \\frac{1}{T_h}$，热量从热流向冷时为正。`,
  ),
  generate(rng) {
    const [Q, Th, Tc] = rng.cycle(flowCases);
    const L = (Q / kB) * (1 / Tc - 1 / Th);
    return ask(
      t(
        `Heat $Q = ${sq(Q, "J")}$ flows from a large system at $${Th}\\ \\mathrm{K}$ to one at $${Tc}\\ \\mathrm{K}$. By what factor $F$ does the total multiplicity grow? Give $\\ln F$. (${kTex}.)`,
        `热量 $Q = ${sq(Q, "J")}$ 从温度为 $${Th}\\ \\mathrm{K}$ 的大系统流向 $${Tc}\\ \\mathrm{K}$ 的大系统。总多重度增大到原来的 $F$ 倍，求 $\\ln F$。（${kTex}。）`,
      ),
      L,
      "",
      [
        slip(
          (Q / kB) * (1 / Tc),
          t("The hot system loses entropy $\\frac{Q}{T_h}$: subtract it.", "热系统失去熵 $\\frac{Q}{T_h}$：要减去。"),
        ),
        slip(
          Q / (kB * (Th - Tc)),
          t("Subtract the reciprocals of the temperatures, not the temperatures.", "要减的是温度的倒数，不是温度。"),
        ),
        slip(
          Q * (1 / Tc - 1 / Th),
          t("This is $\\Delta S$ in J/K; divide by $k$ for $\\ln F$.", "这是以 J/K 计的 $\\Delta S$；除以 $k$ 才是 $\\ln F$。"),
        ),
      ],
      t(
        `The total entropy rises by $\\Delta S = Q\\left(\\frac{1}{T_c} - \\frac{1}{T_h}\\right) = ${sq(Q * (1 / Tc - 1 / Th), "J/K")}$, so

$$\\ln F = \\frac{\\Delta S}{k} = \\frac{${s(Q * (1 / Tc - 1 / Th))}}{1.38 \\times 10^{-23}} \\approx ${s(L)}.$$

**Check.** ${L > 100 ? "So large a logarithm means the reverse flow is never seen." : "So small a logarithm means a reverse flow of this much energy is not rare."} ✓`,
        `总熵增加 $\\Delta S = Q\\left(\\frac{1}{T_c} - \\frac{1}{T_h}\\right) = ${sq(Q * (1 / Tc - 1 / Th), "J/K")}$，所以

$$\\ln F = \\frac{\\Delta S}{k} = \\frac{${s(Q * (1 / Tc - 1 / Th))}}{1.38 \\times 10^{-23}} \\approx ${s(L)}.$$

**检验。** ${L > 100 ? "这么大的对数意味着从不会看到反向流动。" : "这么小的对数意味着这么多能量的反向流动并不罕见。"} ✓`,
      ),
    );
  },
};

/** temperatureFromEntropy is the topic of temperature defined as the slope of entropy against energy. */
export const temperatureFromEntropy: TopicDef = {
  id: "temperature-from-entropy",
  title: t("Temperature from entropy", "由熵定义温度"),
  summary: t(
    "1/T = ∂S/∂U; the temperature of an Einstein solid; why heat flows from hot to cold, by a factor e^{ΔS/k}.",
    "1/T = ∂S/∂U；爱因斯坦固体的温度；热量为什么从热流向冷，几率之比为 e^{ΔS/k}。",
  ),
  strand: "thermal",
  prerequisites: ["entropy-as-k-ln-omega"],
  encompasses: [],
  intro: t(
    `What is temperature? Not average energy: equipartition fails for frozen-out systems. Temperature is what two systems share at equilibrium, and counting tells us what that is.

The total entropy is greatest when the systems' entropies rise equally fast with energy. That rate is $\\frac1T$.

This definition gives the familiar temperature of everyday systems, explains the direction of heat flow, and lets us compute the temperature of any system we can count.`,
    `什么是温度？不是平均能量：对冻结的系统，能量均分并不成立。温度是两个系统平衡时共有的东西，而计数告诉我们它是什么。

当两个系统的熵随能量增长得一样快时，总熵最大。这个增长率就是 $\\frac1T$。

这个定义给出日常系统熟悉的温度，解释了热流的方向，并使我们能算出任何可计数系统的温度。`,
  ),
  knowledgePoints: [tempKP, solidTempKP, flowKP],
};

// The entropy of an ideal gas

/** gasEntropyCases are a monatomic gas (English and Chinese names), its mass number, the temperature in K and the pressure in kPa. */
const gasEntropyCases: readonly (readonly [string, string, number, number, number])[] = [
  ["helium", "氦气", 4, 298, 100],
  ["neon", "氖气", 20, 298, 100],
  ["argon", "氩气", 40, 298, 100],
  ["krypton", "氪气", 84, 298, 100],
  ["xenon", "氙气", 131, 298, 100],
  ["helium", "氦气", 4, 1000, 100],
  ["argon", "氩气", 40, 100, 100],
  ["neon", "氖气", 20, 298, 1000],
  ["helium", "氦气", 4, 298, 10],
  ["argon", "氩气", 40, 500, 200],
  ["krypton", "氪气", 84, 200, 50],
  ["xenon", "氙气", 131, 400, 100],
];

const sackurKP: KnowledgePointDef = {
  id: "sackur-tetrode-equation",
  title: t("The Sackur–Tetrode equation", "萨克尔–特多罗德方程"),
  explanation: t(
    `Counting the microstates of $N$ identical atoms in a box, each with a position and a momentum, and using quantum mechanics to fix the size of a cell, gives the entropy of a monatomic ideal gas, the **Sackur–Tetrode equation**:

$$S = Nk\\left[\\ln\\left(\\frac VN\\left(\\frac{4\\pi mU}{3Nh^2}\\right)^{3/2}\\right) + \\frac52\\right].$$

With $U = \\frac32NkT$ and $\\frac VN = \\frac{kT}{P}$, the logarithm is $\\ln\\left[\\frac{kT}{P}\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}\\right]$. Per mole, $Nk = R$. The result agrees with entropies measured by heating from absolute zero.

> **Watch out.** Add $\\frac52$, not $\\frac32$; and $m$ is the mass of one atom in kilograms.`,
    `数一数盒中 $N$ 个全同原子（每个有位置和动量）的微观态，并用量子力学确定一个格子的大小，就得到单原子理想气体的熵，即**萨克尔–特多罗德方程**：

$$S = Nk\\left[\\ln\\left(\\frac VN\\left(\\frac{4\\pi mU}{3Nh^2}\\right)^{3/2}\\right) + \\frac52\\right].$$

代入 $U = \\frac32NkT$ 和 $\\frac VN = \\frac{kT}{P}$，对数为 $\\ln\\left[\\frac{kT}{P}\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2}\\right]$。每摩尔 $Nk = R$。结果与从绝对零度加热测得的熵相符。

> **注意。** 加的是 $\\frac52$，不是 $\\frac32$；$m$ 是一个原子的质量，以千克计。`,
  ),
  generate(rng) {
    const [en, zh, A, T, P] = rng.cycle(gasEntropyCases);
    const m = A * u;
    const L = Math.log(((kB * T) / (P * 1000)) * ((2 * Math.PI * m * kB * T) / h ** 2) ** 1.5);
    const S = R * (L + 2.5);
    return ask(
      t(
        `Use the Sackur–Tetrode equation to find the molar entropy of ${en} (mass number $${A}$) at $${T}\\ \\mathrm{K}$ and $${P}\\ \\mathrm{kPa}$, in J/(mol·K). (${kTex}, ${hTex}, ${uTex}, ${RTex}.)`,
        `用萨克尔–特多罗德方程求${zh}（质量数 $${A}$）在 $${T}\\ \\mathrm{K}$、$${P}\\ \\mathrm{kPa}$ 下的摩尔熵（J/(mol·K)）。（${kTex}，${hTex}，${uTex}，${RTex}。）`,
      ),
      S,
      "J/(mol·K)",
      [
        slip(R * (L + 1.5), t("The constant is $\\frac52$, not $\\frac32$.", "常数是 $\\frac52$，不是 $\\frac32$。")),
        slip(R * L, t("Add $\\frac52$ to the logarithm.", "对数之外还要加 $\\frac52$。")),
        slip(R * (L / Math.LN10 + 2.5), t("Use the natural logarithm.", "要用自然对数。")),
      ],
      t(
        `With $m = ${A} \\times 1.66 \\times 10^{-27}\\ \\mathrm{kg}$, $\\frac{kT}{P} = ${sq((kB * T) / (P * 1000), "m^3")}$ and $\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2} = ${s(((2 * Math.PI * m * kB * T) / h ** 2) ** 1.5)}\\ \\mathrm{m^{-3}}$, the logarithm is $${s(L)}$, and

$$S_m = R\\left[${s(L)} + \\frac52\\right] = 8.31 \\times ${s(L + 2.5)} \\approx ${sq(S, "J/(mol·K)")}.$$

**Check.** Measured molar entropies of the noble gases at room conditions lie between about $126$ (helium) and $170\\ \\mathrm{J/(mol \\cdot K)}$ (xenon). ✓`,
        `由 $m = ${A} \\times 1.66 \\times 10^{-27}\\ \\mathrm{kg}$，$\\frac{kT}{P} = ${sq((kB * T) / (P * 1000), "m^3")}$，$\\left(\\frac{2\\pi mkT}{h^2}\\right)^{3/2} = ${s(((2 * Math.PI * m * kB * T) / h ** 2) ** 1.5)}\\ \\mathrm{m^{-3}}$，对数为 $${s(L)}$，

$$S_m = R\\left[${s(L)} + \\frac52\\right] = 8.31 \\times ${s(L + 2.5)} \\approx ${sq(S, "J/(mol·K)")}.$$

**检验。** 惰性气体在室温常压下的实测摩尔熵约在 $126$（氦）到 $170\\ \\mathrm{J/(mol \\cdot K)}$（氙）之间。✓`,
      ),
    );
  },
};

/** mixingCases are the amounts, in mol, of two different ideal gases mixed at the same temperature and pressure. */
const mixingCases: readonly (readonly [number, number])[] = [
  [1, 1],
  [2, 1],
  [1, 3],
  [0.5, 0.5],
  [2, 2],
  [3, 1],
  [1, 4],
  [0.2, 0.8],
  [5, 5],
  [1, 2],
  [4, 1],
  [0.5, 1.5],
];

const mixingKP: KnowledgePointDef = {
  id: "entropy-of-mixing",
  title: t("Entropy of mixing", "混合熵"),
  explanation: t(
    `Remove a partition between two **different** ideal gases at the same temperature and pressure. Each spreads into the whole volume, and by Sackur–Tetrode each gains $Nk\\ln\\frac{V_f}{V_i}$. With mole fractions $x_A$ and $x_B$,

$$\\Delta S_{\\text{mix}} = -R\\left(n_A\\ln x_A + n_B\\ln x_B\\right).$$

For one mole each, $\\Delta S = 2R\\ln 2 \\approx 11.5\\ \\mathrm{J/K}$. If the gases are **the same**, nothing changes and $\\Delta S = 0$: the atoms are identical, so swapping them is not a new microstate. That is why Sackur–Tetrode has the $N!$ that makes $\\frac VN$, not $V$, appear.

> **Watch out.** Weight each logarithm by its own amount $n$, and note $\\ln x < 0$, so the result is positive.`,
    `在温度和压强相同的两种**不同**理想气体之间撤去隔板。每种气体都扩散到整个体积，由萨克尔–特多罗德方程，每种增加 $Nk\\ln\\frac{V_f}{V_i}$。设摩尔分数为 $x_A$ 和 $x_B$，

$$\\Delta S_{\\text{混}} = -R\\left(n_A\\ln x_A + n_B\\ln x_B\\right).$$

各一摩尔时，$\\Delta S = 2R\\ln 2 \\approx 11.5\\ \\mathrm{J/K}$。如果两种气体**相同**，什么也没变，$\\Delta S = 0$：原子是全同的，交换它们不是新的微观态。所以萨克尔–特多罗德方程里有使 $\\frac VN$（而不是 $V$）出现的 $N!$。

> **注意。** 每个对数要乘以各自的量 $n$；注意 $\\ln x < 0$，所以结果为正。`,
  ),
  generate(rng) {
    const [nA, nB] = rng.cycle(mixingCases);
    const n = nA + nB;
    const xA = nA / n;
    const xB = nB / n;
    const dS = -R * (nA * Math.log(xA) + nB * Math.log(xB));
    return ask(
      t(
        `$${nA}\\ \\mathrm{mol}$ of helium and $${nB}\\ \\mathrm{mol}$ of argon, at the same temperature and pressure, are separated by a partition. The partition is removed and the gases mix. By how much does the entropy increase, in J/K? (${RTex}.)`,
        `温度和压强相同的 $${nA}\\ \\mathrm{mol}$ 氦气与 $${nB}\\ \\mathrm{mol}$ 氩气被隔板隔开。撤去隔板，气体混合。熵增加多少（J/K）？（${RTex}。）`,
      ),
      dS,
      "J/K",
      [
        slip(
          -R * (Math.log(xA) + Math.log(xB)),
          t("Weight each logarithm by its amount, $n_A$ or $n_B$.", "每个对数要乘以各自的量 $n_A$ 或 $n_B$。"),
        ),
        slip(-R * nA * Math.log(xA), t("Both gases spread out; add the term for argon.", "两种气体都扩散了；要加上氩气的项。")),
        slip(-R * (nA * Math.log10(xA) + nB * Math.log10(xB)), t("Use the natural logarithm.", "要用自然对数。")),
        ...(nA !== nB
          ? [
              slip(
                n * R * Math.LN2,
                t(
                  "$\\ln 2$ holds only when each gas doubles its volume; use the mole fractions.",
                  "只有每种气体体积都加倍时才是 $\\ln 2$；要用摩尔分数。",
                ),
              ),
            ]
          : []),
      ],
      t(
        `The mole fractions are $x_{\\mathrm{He}} = ${s(xA)}$ and $x_{\\mathrm{Ar}} = ${s(xB)}$, so

$$\\Delta S = -R\\left(n_A\\ln x_A + n_B\\ln x_B\\right) = -8.31 \\times \\left(${nA}\\ln ${s(xA)} + ${nB}\\ln ${s(xB)}\\right) \\approx ${sq(dS, "J/K")}.$$

**Check.** Each gas expands into a larger volume, so both terms are positive; mixing two portions of the same gas would give zero. ✓`,
        `摩尔分数为 $x_{\\mathrm{He}} = ${s(xA)}$，$x_{\\mathrm{Ar}} = ${s(xB)}$，所以

$$\\Delta S = -R\\left(n_A\\ln x_A + n_B\\ln x_B\\right) = -8.31 \\times \\left(${nA}\\ln ${s(xA)} + ${nB}\\ln ${s(xB)}\\right) \\approx ${sq(dS, "J/K")}.$$

**检验。** 每种气体都膨胀到更大体积，所以两项都为正；把同一种气体的两部分混合则为零。✓`,
      ),
    );
  },
};

/** quantumLengthCases are a gas (English and Chinese names), its mass number and the temperature in K. */
const quantumLengthCases: readonly (readonly [string, string, number, number])[] = [
  ["helium", "氦", 4, 300],
  ["helium", "氦", 4, 4],
  ["hydrogen molecules", "氢分子", 2, 20],
  ["neon", "氖", 20, 300],
  ["argon", "氩", 40, 300],
  ["nitrogen molecules", "氮分子", 28, 300],
  ["oxygen molecules", "氧分子", 32, 77],
  ["hydrogen molecules", "氢分子", 2, 300],
  ["helium", "氦", 4, 1],
  ["xenon", "氙", 131, 300],
  ["argon", "氩", 40, 90],
  ["neon", "氖", 20, 30],
];

const quantumLengthKP: KnowledgePointDef = {
  id: "quantum-length-of-a-gas",
  title: t("The quantum length", "量子长度"),
  explanation: t(
    `Inside the Sackur–Tetrode logarithm is the ratio of the volume per atom, $\\frac VN$, to the **quantum volume** $v_Q = \\ell_Q^3$, where

$$\\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}}$$

is roughly the de Broglie wavelength of an atom with thermal energy. The formula holds, and a gas behaves classically, only when $\\frac VN \\gg v_Q$: the atoms are much farther apart than their wavelengths. At room temperature and pressure the spacing is about $3\\ \\mathrm{nm}$ and $\\ell_Q$ is tens of picometres, so classical statistics is safe. For light atoms at very low temperature, or for electrons in a metal, it is not.

> **Watch out.** $m$ is one atom's mass in kilograms, not the molar mass; and keep the $2\\pi$.`,
    `萨克尔–特多罗德对数中是每个原子的体积 $\\frac VN$ 与**量子体积** $v_Q = \\ell_Q^3$ 之比，其中

$$\\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}}$$

大致是具有热能的原子的德布罗意波长。只有当 $\\frac VN \\gg v_Q$，即原子间距远大于其波长时，公式才成立，气体的行为才是经典的。室温常压下间距约 $3\\ \\mathrm{nm}$，而 $\\ell_Q$ 为几十皮米，所以经典统计是可靠的。对极低温下的轻原子，或金属中的电子，就不是这样。

> **注意。** $m$ 是一个原子的质量，以千克计，不是摩尔质量；并且不要漏掉 $2\\pi$。`,
  ),
  generate(rng) {
    const [en, zh, A, T] = rng.cycle(quantumLengthCases);
    const m = A * u;
    const l = h / Math.sqrt(2 * Math.PI * m * kB * T);
    const pm = l * 1e12;
    return ask(
      t(
        `What is the quantum length $\\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}}$ of ${en} (mass number $${A}$) at $${T}\\ \\mathrm{K}$, in pm? (${hTex}, ${kTex}, ${uTex}.)`,
        `${zh}（质量数 $${A}$）在 $${T}\\ \\mathrm{K}$ 时的量子长度 $\\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}}$ 是多少（pm）？（${hTex}，${kTex}，${uTex}。）`,
      ),
      pm,
      "pm",
      [
        slip((h / Math.sqrt(m * kB * T)) * 1e12, t("Keep the $2\\pi$ under the square root.", "根号下的 $2\\pi$ 不能漏。")),
        slip(
          (h / Math.sqrt(3 * m * kB * T)) * 1e12,
          t(
            "That is $\\frac{h}{mv_{\\text{rms}}}$; the quantum length has $2\\pi$ in place of $3$.",
            "那是 $\\frac{h}{mv_{\\text{rms}}}$；量子长度中是 $2\\pi$，不是 $3$。",
          ),
        ),
        slip(
          (h / Math.sqrt(2 * Math.PI * A * 1e-3 * kB * T)) * 1e12,
          t("Use the mass of one atom, not the molar mass.", "要用一个原子的质量，不是摩尔质量。"),
        ),
      ],
      t(
        `One ${en === "helium" || en === "neon" || en === "argon" || en === "xenon" ? "atom" : "molecule"} has $m = ${A} \\times 1.66 \\times 10^{-27} = ${sq(m, "kg")}$, so

$$\\ell_Q = \\frac{6.63 \\times 10^{-34}}{\\sqrt{2\\pi \\times ${s(m)} \\times 1.38 \\times 10^{-23} \\times ${T}}} \\approx ${sq(l, "m")} = ${sq(pm, "pm")}.$$

**Check.** At atmospheric pressure the spacing $\\left(\\frac{kT}{P}\\right)^{1/3}$ would be $${sq(Math.cbrt((kB * T) / 101325) * 1e12, "pm")}$, ${pm < (Math.cbrt((kB * T) / 101325) * 1e12) / 10 ? "far larger, so the gas is classical" : "not much larger, so quantum effects matter"}. ✓`,
        `一个${zh}${A === 2 || A === 28 || A === 32 ? "" : "原子"}的质量 $m = ${A} \\times 1.66 \\times 10^{-27} = ${sq(m, "kg")}$，所以

$$\\ell_Q = \\frac{6.63 \\times 10^{-34}}{\\sqrt{2\\pi \\times ${s(m)} \\times 1.38 \\times 10^{-23} \\times ${T}}} \\approx ${sq(l, "m")} = ${sq(pm, "pm")}.$$

**检验。** 在一个大气压下，间距 $\\left(\\frac{kT}{P}\\right)^{1/3}$ 为 $${sq(Math.cbrt((kB * T) / 101325) * 1e12, "pm")}$，${pm < (Math.cbrt((kB * T) / 101325) * 1e12) / 10 ? "大得多，所以气体是经典的" : "并不大很多，所以量子效应要紧"}。✓`,
      ),
    );
  },
};

/** idealGasEntropy is the topic of the Sackur–Tetrode entropy, mixing and the quantum length. */
export const idealGasEntropy: TopicDef = {
  id: "entropy-of-an-ideal-gas",
  title: t("The entropy of an ideal gas", "理想气体的熵"),
  summary: t(
    "The Sackur–Tetrode equation; the entropy of mixing and why identical gases do not mix; the quantum length and when a gas is classical.",
    "萨克尔–特多罗德方程；混合熵，以及相同气体为何不算混合；量子长度与气体何时是经典的。",
  ),
  strand: "thermal",
  prerequisites: ["temperature-from-entropy"],
  encompasses: [],
  intro: t(
    `The ideal gas is the other system whose microstates we can count. Each atom has a position in the box and a momentum, and quantum mechanics sets how finely they can be told apart.

The result, the Sackur–Tetrode equation, gives absolute entropies of monatomic gases that agree with measurement.

It also explains the entropy of mixing, and shows by its own terms when the classical picture of a gas breaks down.`,
    `理想气体是另一个可以计数微观态的系统。每个原子在盒中有一个位置和一个动量，而量子力学规定了它们能被分辨的精细程度。

结果，即萨克尔–特多罗德方程，给出与测量相符的单原子气体绝对熵。

它还解释了混合熵，并以自身的项表明气体的经典图像何时失效。`,
  ),
  knowledgePoints: [sackurKP, mixingKP, quantumLengthKP],
};

// Paramagnetism from statistics

/** muB is the Bohr magneton in J/T. */
const muB = 9.27e-24;
const muBTex = "\\mu = 9.27 \\times 10^{-24}\\ \\mathrm{J/T}";

/** magnetCases are the dipoles of a paramagnet as a × 10^b and the percentage pointing along the field. */
const magnetCases: readonly (readonly [number, number, number])[] = [
  [1, 22, 60],
  [5, 21, 55],
  [2, 23, 51],
  [1, 20, 90],
  [3, 22, 75],
  [6, 23, 50.5],
  [4, 21, 80],
  [1, 24, 52],
  [2.5, 22, 65],
  [8, 20, 99],
  [1.5, 23, 70],
  [5, 22, 51.5],
];

const magnetKP: KnowledgePointDef = {
  id: "magnetization-of-a-two-state-paramagnet",
  title: t("Magnetization and energy of a paramagnet", "顺磁体的磁化强度与能量"),
  explanation: t(
    `In a two-state paramagnet each dipole of moment $\\mu$ points along the field, energy $-\\mu B$, or against it, energy $+\\mu B$. With $N_\\uparrow$ along and $N_\\downarrow$ against, the total magnetic moment and energy are

$$M = \\mu\\left(N_\\uparrow - N_\\downarrow\\right),\\qquad U = -MB = \\mu B\\left(N_\\downarrow - N_\\uparrow\\right).$$

The moment of an electron spin is about the Bohr magneton, $9.27 \\times 10^{-24}\\ \\mathrm{J/T}$. All along gives the greatest moment, $N\\mu$; half and half gives none.

> **Watch out.** Subtract the dipoles pointing against the field: $N_\\uparrow - N_\\downarrow = N(2p - 1)$ for a fraction $p$ along.`,
    `在二态顺磁体中，磁矩为 $\\mu$ 的每个偶极子顺着磁场（能量 $-\\mu B$）或逆着磁场（能量 $+\\mu B$）。设 $N_\\uparrow$ 个顺着、$N_\\downarrow$ 个逆着，总磁矩和能量为

$$M = \\mu\\left(N_\\uparrow - N_\\downarrow\\right),\\qquad U = -MB = \\mu B\\left(N_\\downarrow - N_\\uparrow\\right).$$

电子自旋的磁矩约为玻尔磁子 $9.27 \\times 10^{-24}\\ \\mathrm{J/T}$。全部顺着时磁矩最大，为 $N\\mu$；一半对一半时为零。

> **注意。** 要减去逆着磁场的偶极子：顺着的比例为 $p$ 时，$N_\\uparrow - N_\\downarrow = N(2p - 1)$。`,
  ),
  generate(rng) {
    const [a, b, pct] = rng.cycle(magnetCases);
    const N = a * 10 ** b;
    const p = pct / 100;
    const M = muB * N * (2 * p - 1);
    return ask(
      t(
        `A paramagnet has $${a === 1 ? "" : `${a} \\times `}10^{${b}}$ electron-spin dipoles, each of moment ${muBTex.replace("\\mu = ", "$")}$; $${pct}\\%$ of them point along the field. What is its total magnetic moment, in A·m²?`,
        `一个顺磁体有 $${a === 1 ? "" : `${a} \\times `}10^{${b}}$ 个电子自旋偶极子，每个磁矩为 ${muBTex.replace("\\mu = ", "$")}$；其中 $${pct}\\%$ 顺着磁场。它的总磁矩是多少（A·m²）？`,
      ),
      M,
      "A·m^2",
      [
        slip(muB * N * p, t("Subtract the moment of the dipoles pointing against the field.", "要减去逆着磁场的偶极子的磁矩。")),
        slip(muB * N, t("Only if every dipole pointed along the field.", "只有全部偶极子都顺着磁场时才是这样。")),
        slip(
          muB * N * (p - 0.5),
          t(
            "$N_\\uparrow - N_\\downarrow = N(2p - 1)$, not $N(p - \\frac12)$.",
            "$N_\\uparrow - N_\\downarrow = N(2p - 1)$，不是 $N(p - \\frac12)$。",
          ),
        ),
      ],
      t(
        `The excess along the field is $N_\\uparrow - N_\\downarrow = N(2p - 1) = ${s(N)} \\times ${s(2 * p - 1)} = ${s(N * (2 * p - 1))}$, so

$$M = \\mu\\left(N_\\uparrow - N_\\downarrow\\right) = 9.27 \\times 10^{-24} \\times ${s(N * (2 * p - 1))} \\approx ${sq(M, "A·m^2")}.$$

**Check.** The moment is $${s((2 * p - 1) * 100)}\\%$ of its greatest value $N\\mu$; in a field $B$ the energy is $U = -MB$. ✓`,
        `顺着磁场的多出数为 $N_\\uparrow - N_\\downarrow = N(2p - 1) = ${s(N)} \\times ${s(2 * p - 1)} = ${s(N * (2 * p - 1))}$，所以

$$M = \\mu\\left(N_\\uparrow - N_\\downarrow\\right) = 9.27 \\times 10^{-24} \\times ${s(N * (2 * p - 1))} \\approx ${sq(M, "A·m^2")}.$$

**检验。** 磁矩是其最大值 $N\\mu$ 的 $${s((2 * p - 1) * 100)}\\%$；在磁场 $B$ 中能量为 $U = -MB$。✓`,
      ),
    );
  },
};

/** alignCases are a magnetic field in T and a temperature in K. */
const alignCases: readonly (readonly [number, number])[] = [
  [1, 300],
  [1, 1],
  [2, 4],
  [5, 2],
  [10, 1],
  [1, 0.5],
  [8, 4],
  [3, 1.5],
  [0.5, 0.2],
  [10, 10],
  [2, 0.3],
  [6, 77],
];

const alignKP: KnowledgePointDef = {
  id: "fraction-of-dipoles-aligned",
  title: t("How many dipoles align", "有多少偶极子顺着磁场"),
  explanation: t(
    `Counting microstates of the paramagnet and taking $\\frac1T = \\frac{\\partial S}{\\partial U}$ gives the fraction pointing along the field at temperature $T$:

$$\\frac{N_\\uparrow}{N} = \\frac{e^{x}}{e^{x} + e^{-x}} = \\frac{1}{1 + e^{-2x}},\\qquad x = \\frac{\\mu B}{kT},$$

and the net moment $M = N\\mu\\tanh x$. The two states differ in energy by $2\\mu B$. When $kT \\gg \\mu B$ the dipoles are nearly random; when $kT \\ll \\mu B$ almost all align. A paramagnet can even be prepared with more dipoles **against** the field than along it: then $\\frac{\\partial S}{\\partial U} < 0$, a **negative temperature**, hotter than any positive one.

> **Watch out.** The energy gap is $2\\mu B$, so the exponent is $2x$ in $\\frac{1}{1 + e^{-2x}}$.`,
    `数一数顺磁体的微观态，并取 $\\frac1T = \\frac{\\partial S}{\\partial U}$，得到温度 $T$ 下顺着磁场的比例：

$$\\frac{N_\\uparrow}{N} = \\frac{e^{x}}{e^{x} + e^{-x}} = \\frac{1}{1 + e^{-2x}},\\qquad x = \\frac{\\mu B}{kT},$$

净磁矩 $M = N\\mu\\tanh x$。两个态的能量相差 $2\\mu B$。当 $kT \\gg \\mu B$ 时偶极子几乎是随机的；当 $kT \\ll \\mu B$ 时几乎全部顺着。甚至可以把顺磁体制备成**逆着**磁场的偶极子多于顺着的：那时 $\\frac{\\partial S}{\\partial U} < 0$，是**负温度**，比任何正温度都热。

> **注意。** 能隙是 $2\\mu B$，所以 $\\frac{1}{1 + e^{-2x}}$ 中指数是 $2x$。`,
  ),
  generate(rng) {
    const [B, T] = rng.cycle(alignCases);
    const x = (muB * B) / (kB * T);
    const p = 100 / (1 + Math.exp(-2 * x));
    return ask(
      t(
        `Electron-spin dipoles (${muBTex}) in a paramagnet sit in a field of $${B}\\ \\mathrm{T}$ at $${T}\\ \\mathrm{K}$. What percentage of them point along the field? (${kTex}.)`,
        `顺磁体中的电子自旋偶极子（${muBTex}）处在 $${B}\\ \\mathrm{T}$ 的磁场中，温度 $${T}\\ \\mathrm{K}$。其中百分之几顺着磁场？（${kTex}。）`,
      ),
      p,
      "%",
      [
        slip(
          100 / (1 + Math.exp(-x)),
          t("The two states differ in energy by $2\\mu B$: the exponent is $2x$.", "两个态的能量相差 $2\\mu B$：指数是 $2x$。"),
        ),
        slip(
          100 * Math.tanh(x),
          t(
            "$\\tanh x$ is the net fraction $\\frac{N_\\uparrow - N_\\downarrow}{N}$, not $\\frac{N_\\uparrow}{N}$.",
            "$\\tanh x$ 是净比例 $\\frac{N_\\uparrow - N_\\downarrow}{N}$，不是 $\\frac{N_\\uparrow}{N}$。",
          ),
        ),
        slip(
          100 * Math.exp(-2 * x),
          t("That is the ratio $\\frac{N_\\downarrow}{N_\\uparrow}$.", "那是比值 $\\frac{N_\\downarrow}{N_\\uparrow}$。"),
        ),
      ],
      t(
        `Here $x = \\frac{\\mu B}{kT} = \\frac{9.27 \\times 10^{-24} \\times ${B}}{1.38 \\times 10^{-23} \\times ${T}} \\approx ${s(x)}$, so

$$\\frac{N_\\uparrow}{N} = \\frac{1}{1 + e^{-2x}} = \\frac{1}{1 + e^{-${s(2 * x)}}} \\approx ${sq(p, "%")}.$$

**Check.** ${x < 0.1 ? "With $kT \\gg \\mu B$ the dipoles are nearly random, just over half along." : x > 2 ? "With $kT \\ll \\mu B$ nearly all align." : "With $kT$ comparable to $\\mu B$ the alignment is partial."} ✓`,
        `这里 $x = \\frac{\\mu B}{kT} = \\frac{9.27 \\times 10^{-24} \\times ${B}}{1.38 \\times 10^{-23} \\times ${T}} \\approx ${s(x)}$，所以

$$\\frac{N_\\uparrow}{N} = \\frac{1}{1 + e^{-2x}} = \\frac{1}{1 + e^{-${s(2 * x)}}} \\approx ${sq(p, "%")}.$$

**检验。** ${x < 0.1 ? "$kT \\gg \\mu B$ 时偶极子几乎是随机的，顺着的略多于一半。" : x > 2 ? "$kT \\ll \\mu B$ 时几乎全部顺着。" : "$kT$ 与 $\\mu B$ 相当时部分顺着。"} ✓`,
      ),
    );
  },
};

/** curieCases are the amount of dipoles in mol, the field in T and the temperature in K, all with μB ≪ kT. */
const curieCases: readonly (readonly [number, number, number])[] = [
  [1, 1, 300],
  [0.5, 2, 300],
  [1, 0.5, 77],
  [2, 1, 20],
  [0.1, 5, 300],
  [1, 3, 100],
  [0.2, 1, 10],
  [3, 0.2, 4],
  [1, 2, 50],
  [0.5, 1, 30],
  [2, 4, 200],
  [1, 0.1, 1],
];

const curieKP: KnowledgePointDef = {
  id: "curies-law",
  title: t("Curie's law", "居里定律"),
  explanation: t(
    `At high temperature, $\\mu B \\ll kT$, $\\tanh x \\approx x$ and the moment becomes

$$M \\approx \\frac{N\\mu^2B}{kT}.$$

The moment is proportional to the field and inversely proportional to the temperature: **Curie's law**, found by experiment in 1895. Thermal agitation fights alignment; doubling the temperature halves the moment.

> **Watch out.** $\\mu$ appears **squared**: once in the energy that aligns each dipole, once in the moment it contributes. Count dipoles, $N = nN_A$.`,
    `在高温下，$\\mu B \\ll kT$，$\\tanh x \\approx x$，磁矩变为

$$M \\approx \\frac{N\\mu^2B}{kT}.$$

磁矩与磁场成正比，与温度成反比：这就是 1895 年由实验发现的**居里定律**。热扰动对抗取向；温度加倍，磁矩减半。

> **注意。** $\\mu$ 是**平方**：一次在使偶极子取向的能量中，一次在它贡献的磁矩中。要数偶极子，$N = nN_A$。`,
  ),
  generate(rng) {
    const [n, B, T] = rng.cycle(curieCases);
    const N = n * NA;
    const M = (N * muB ** 2 * B) / (kB * T);
    return ask(
      t(
        `A paramagnetic salt holds $${n}\\ \\mathrm{mol}$ of electron-spin dipoles (${muBTex}) in a field of $${B}\\ \\mathrm{T}$ at $${T}\\ \\mathrm{K}$, where $\\mu B \\ll kT$. Use Curie's law to find its magnetic moment, in A·m². (${kTex}, $N_A = 6.02 \\times 10^{23}$.)`,
        `一种顺磁盐含 $${n}\\ \\mathrm{mol}$ 电子自旋偶极子（${muBTex}），处在 $${B}\\ \\mathrm{T}$ 的磁场中，温度 $${T}\\ \\mathrm{K}$，满足 $\\mu B \\ll kT$。用居里定律求它的磁矩（A·m²）。（${kTex}，$N_A = 6.02 \\times 10^{23}$。）`,
      ),
      M,
      "A·m^2",
      [
        slip(
          N * muB,
          t(
            "That is saturation, every dipole aligned; at high temperature the alignment is slight.",
            "那是饱和，每个偶极子都顺着；高温下取向很微弱。",
          ),
        ),
        slip((n * muB ** 2 * B) / (kB * T), t("Count the dipoles: $N = nN_A$.", "要数偶极子：$N = nN_A$。")),
        slip(
          (N * muB ** 2 * B) / (2 * kB * T),
          t(
            "$\\tanh x \\approx x$ with $x = \\frac{\\mu B}{kT}$: no factor of a half.",
            "$\\tanh x \\approx x$，$x = \\frac{\\mu B}{kT}$：没有一半的因子。",
          ),
        ),
      ],
      t(
        `There are $N = ${n} \\times 6.02 \\times 10^{23} = ${s(N)}$ dipoles, and

$$M \\approx \\frac{N\\mu^2B}{kT} = \\frac{${s(N)} \\times (9.27 \\times 10^{-24})^2 \\times ${B}}{1.38 \\times 10^{-23} \\times ${T}} \\approx ${sq(M, "A·m^2")}.$$

**Check.** That is $\\frac{\\mu B}{kT} = ${s((muB * B) / (kB * T))}$ of the saturation moment $N\\mu = ${sq(N * muB, "A·m^2")}$: small, as Curie's law requires. ✓`,
        `偶极子数 $N = ${n} \\times 6.02 \\times 10^{23} = ${s(N)}$，

$$M \\approx \\frac{N\\mu^2B}{kT} = \\frac{${s(N)} \\times (9.27 \\times 10^{-24})^2 \\times ${B}}{1.38 \\times 10^{-23} \\times ${T}} \\approx ${sq(M, "A·m^2")}.$$

**检验。** 这是饱和磁矩 $N\\mu = ${sq(N * muB, "A·m^2")}$ 的 $\\frac{\\mu B}{kT} = ${s((muB * B) / (kB * T))}$ 倍：很小，正如居里定律所要求的。✓`,
      ),
    );
  },
};

/** paramagnetism is the topic of the two-state paramagnet treated by statistics. */
export const paramagnetism: TopicDef = {
  id: "paramagnetism-from-statistics",
  title: t("Paramagnetism from statistics", "由统计求顺磁性"),
  summary: t(
    "The moment and energy of a two-state paramagnet; the aligned fraction 1/(1 + e^{−2μB/kT}) and negative temperature; Curie's law M = Nμ²B/kT.",
    "二态顺磁体的磁矩与能量；顺着的比例 1/(1 + e^{−2μB/kT}) 与负温度；居里定律 M = Nμ²B/kT。",
  ),
  strand: "thermal",
  prerequisites: ["temperature-from-entropy"],
  encompasses: [],
  intro: t(
    `A two-state paramagnet is the system we first counted like coins. With the definition of temperature from entropy, we can now predict how it behaves when heated.

Counting gives how many dipoles align with the field at each temperature, and from that the magnetization measured in the laboratory.

The paramagnet also shows something no gas can: a negative temperature, where adding energy lowers the entropy.`,
    `二态顺磁体是我们最初像硬币一样计数的系统。有了由熵定义的温度，我们现在能预言它受热时的行为。

计数给出每个温度下有多少偶极子顺着磁场，进而给出实验室中测得的磁化。

顺磁体还显示了任何气体都不能显示的东西：负温度，此时加入能量反而使熵减少。`,
  ),
  knowledgePoints: [magnetKP, alignKP, curieKP],
};

// Pressure and chemical potential from entropy

/** pressureCases are a temperature in K, an entropy gain in J/K and a volume increase in cm³. */
const pressureCases: readonly (readonly [number, number, number])[] = [
  [300, 0.01, 30],
  [400, 0.005, 10],
  [250, 0.02, 50],
  [350, 0.003, 5],
  [273, 0.012, 40],
  [500, 0.001, 2],
  [320, 0.008, 25],
  [280, 0.015, 60],
  [600, 0.002, 8],
  [310, 0.004, 12],
  [450, 0.006, 20],
  [200, 0.009, 15],
];

const pressureKP: KnowledgePointDef = {
  id: "pressure-from-entropy",
  title: t("Pressure from entropy", "由熵求压强"),
  explanation: t(
    `Two systems that can exchange volume, through a movable piston, reach equilibrium when the total entropy is greatest: when $\\frac{\\partial S}{\\partial V}$ is the same for both. That shared quantity, times $T$, is the pressure:

$$P = T\\left(\\frac{\\partial S}{\\partial V}\\right)_{U, N}.$$

For an ideal gas, Sackur–Tetrode gives $\\frac{\\partial S}{\\partial V} = \\frac{Nk}{V}$, so $P = \\frac{NkT}{V}$: the ideal gas law, derived by counting. For a small expansion at fixed energy, $P \\approx T\\frac{\\Delta S}{\\Delta V}$.

> **Watch out.** Multiply by $T$, and convert cubic centimetres to cubic metres: $1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$.`,
    `两个能通过活塞交换体积的系统，在总熵最大时达到平衡：即两者的 $\\frac{\\partial S}{\\partial V}$ 相同时。这个共有的量乘以 $T$ 就是压强：

$$P = T\\left(\\frac{\\partial S}{\\partial V}\\right)_{U, N}.$$

对理想气体，萨克尔–特多罗德方程给出 $\\frac{\\partial S}{\\partial V} = \\frac{Nk}{V}$，所以 $P = \\frac{NkT}{V}$：理想气体定律，由计数推出。对能量不变的小膨胀，$P \\approx T\\frac{\\Delta S}{\\Delta V}$。

> **注意。** 要乘以 $T$，并把立方厘米化为立方米：$1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$。`,
  ),
  generate(rng) {
    const [T, dS, dV] = rng.cycle(pressureCases);
    const P = (T * dS) / (dV * 1e-6) / 1000;
    return ask(
      t(
        `A gas at $${T}\\ \\mathrm{K}$ is allowed to expand by $${dV}\\ \\mathrm{cm^3}$ while its energy is held fixed, and its entropy rises by $${dS}\\ \\mathrm{J/K}$. What is its pressure, in kPa?`,
        `温度为 $${T}\\ \\mathrm{K}$ 的气体在能量保持不变的情况下膨胀 $${dV}\\ \\mathrm{cm^3}$，熵增加 $${dS}\\ \\mathrm{J/K}$。它的压强是多少（kPa）？`,
      ),
      P,
      "kPa",
      [
        slip(
          dS / (dV * 1e-6) / 1000,
          t("$P = T\\frac{\\partial S}{\\partial V}$: multiply by $T$.", "$P = T\\frac{\\partial S}{\\partial V}$：要乘以 $T$。"),
        ),
        slip((T * dS) / dV / 1000, t("Convert $\\mathrm{cm^3}$ to $\\mathrm{m^3}$.", "要把 $\\mathrm{cm^3}$ 化为 $\\mathrm{m^3}$。")),
        slip(dS / (T * dV * 1e-6) / 1000, t("Multiply by $T$, do not divide.", "要乘以 $T$，不是除以。")),
      ],
      t(
        `With $\\Delta V = ${dV} \\times 10^{-6}\\ \\mathrm{m^3}$,

$$P \\approx T\\frac{\\Delta S}{\\Delta V} = ${T} \\times \\frac{${dS}}{${s(dV * 1e-6)}} \\approx ${sq(P * 1000, "Pa")} = ${sq(P, "kPa")}.$$

**Check.** Pressures near $100\\ \\mathrm{kPa}$, one atmosphere, are what a gas in a room has. ✓`,
        `$\\Delta V = ${dV} \\times 10^{-6}\\ \\mathrm{m^3}$，

$$P \\approx T\\frac{\\Delta S}{\\Delta V} = ${T} \\times \\frac{${dS}}{${s(dV * 1e-6)}} \\approx ${sq(P * 1000, "Pa")} = ${sq(P, "kPa")}.$$

**检验。** 约 $100\\ \\mathrm{kPa}$ 即一个大气压，正是房间里气体的压强。✓`,
      ),
    );
  },
};

/** identityCases are a temperature in K, an entropy change in J/K, a pressure in kPa and a volume change in L. */
const identityCases: readonly (readonly [number, number, number, number])[] = [
  [300, 2, 100, 1],
  [400, 1, 200, 0.5],
  [350, 3, 101, 2],
  [273, 1.5, 100, 0.8],
  [500, 0.5, 50, 1],
  [320, 4, 150, 3],
  [280, 2.5, 200, 1.5],
  [450, 1, 100, 2],
  [600, 0.8, 300, 0.4],
  [310, 5, 101, 5],
  [250, 1.2, 80, 1],
  [380, 2, 120, 2.5],
];

const identityKP: KnowledgePointDef = {
  id: "thermodynamic-identity",
  title: t("The thermodynamic identity", "热力学恒等式"),
  explanation: t(
    `Collecting how entropy depends on energy, volume and particle number gives the **thermodynamic identity**:

$$dU = T\\,dS - P\\,dV + \\mu\\,dN.$$

For a slow (quasistatic) change, $T\\,dS$ is the heat in and $-P\\,dV$ the work done on the system, so with $N$ fixed this is the first law. The identity holds for any small change between equilibrium states, slow or not, because $U$, $S$ and $V$ are all state functions.

> **Watch out.** Expansion, $\\Delta V > 0$, lowers $U$: the term is $-P\\,\\Delta V$. Convert litres: $1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$.`,
    `把熵对能量、体积和粒子数的依赖汇总起来，得到**热力学恒等式**：

$$dU = T\\,dS - P\\,dV + \\mu\\,dN.$$

对缓慢（准静态）的变化，$T\\,dS$ 是吸收的热量，$-P\\,dV$ 是对系统做的功，所以 $N$ 不变时这就是第一定律。由于 $U$、$S$、$V$ 都是态函数，这个恒等式对平衡态之间的任何小变化都成立，无论快慢。

> **注意。** 膨胀 $\\Delta V > 0$ 使 $U$ 减小：这一项是 $-P\\,\\Delta V$。要换算升：$1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$。`,
  ),
  generate(rng) {
    const [T, dS, P, dV] = rng.cycle(identityCases);
    const dU = T * dS - P * dV;
    return ask(
      t(
        `A gas at about $${T}\\ \\mathrm{K}$ and $${P}\\ \\mathrm{kPa}$ changes slightly: its entropy rises by $${dS}\\ \\mathrm{J/K}$ and its volume by $${dV}\\ \\mathrm{L}$, with no particles added. By how much does its energy change, in J?`,
        `约 $${T}\\ \\mathrm{K}$、$${P}\\ \\mathrm{kPa}$ 的气体发生微小变化：熵增加 $${dS}\\ \\mathrm{J/K}$，体积增加 $${dV}\\ \\mathrm{L}$，粒子数不变。它的能量变化多少（J）？`,
      ),
      dU,
      "J",
      [
        slip(
          T * dS + P * dV,
          t("Expansion does work on the surroundings: subtract $P\\,\\Delta V$.", "膨胀对外做功：要减去 $P\\,\\Delta V$。"),
        ),
        slip(T * dS, t("The gas also expands, doing work $P\\,\\Delta V$.", "气体还膨胀了，做功 $P\\,\\Delta V$。")),
        slip(
          T * dS - P * dV * 1000,
          t(
            "$1\\ \\mathrm{kPa \\cdot L} = 1\\ \\mathrm{J}$; do not multiply by another thousand.",
            "$1\\ \\mathrm{kPa \\cdot L} = 1\\ \\mathrm{J}$；不要再乘以一千。",
          ),
        ),
      ],
      t(
        `Here $T\\,\\Delta S = ${T} \\times ${dS} = ${s(T * dS)}\\ \\mathrm{J}$ and $P\\,\\Delta V = ${P} \\times 10^{3} \\times ${dV} \\times 10^{-3} = ${s(P * dV)}\\ \\mathrm{J}$, so

$$\\Delta U = T\\,\\Delta S - P\\,\\Delta V = ${s(T * dS)} - ${s(P * dV)} = ${sq(dU, "J")}.$$

**Check.** For a slow change this is the first law: heat $${s(T * dS)}\\ \\mathrm{J}$ in, work $${s(P * dV)}\\ \\mathrm{J}$ out. ✓`,
        `这里 $T\\,\\Delta S = ${T} \\times ${dS} = ${s(T * dS)}\\ \\mathrm{J}$，$P\\,\\Delta V = ${P} \\times 10^{3} \\times ${dV} \\times 10^{-3} = ${s(P * dV)}\\ \\mathrm{J}$，所以

$$\\Delta U = T\\,\\Delta S - P\\,\\Delta V = ${s(T * dS)} - ${s(P * dV)} = ${sq(dU, "J")}.$$

**检验。** 对缓慢变化，这就是第一定律：吸热 $${s(T * dS)}\\ \\mathrm{J}$，对外做功 $${s(P * dV)}\\ \\mathrm{J}$。✓`,
      ),
    );
  },
};

/** potentialCases are a temperature in K and the ratio of two concentrations of the same gas. */
const potentialCases: readonly (readonly [number, number])[] = [
  [300, 10],
  [300, 2],
  [77, 100],
  [500, 5],
  [1000, 1000],
  [300, 10000],
  [200, 3],
  [400, 20],
  [600, 50],
  [250, 8],
  [350, 1000],
  [150, 4],
];

const potentialKP: KnowledgePointDef = {
  id: "chemical-potential",
  title: t("Chemical potential", "化学势"),
  explanation: t(
    `Systems that can exchange particles reach equilibrium when $\\frac{\\partial S}{\\partial N}$ is the same for both. The **chemical potential** is

$$\\mu = -T\\left(\\frac{\\partial S}{\\partial N}\\right)_{U, V},$$

and particles flow from high $\\mu$ to low $\\mu$. For an ideal gas, Sackur–Tetrode gives $\\mu = -kT\\ln\\frac{V}{Nv_Q}$: the denser the gas, the higher its $\\mu$. Two samples of one gas at concentrations $n_1$ and $n_2$ differ by

$$\\mu_2 - \\mu_1 = kT\\ln\\frac{n_2}{n_1},$$

so particles diffuse from the denser to the sparser.

> **Watch out.** It is $kT$ times a **natural logarithm** of the ratio, not $kT$ times the ratio.`,
    `能交换粒子的系统在两者的 $\\frac{\\partial S}{\\partial N}$ 相同时达到平衡。**化学势**为

$$\\mu = -T\\left(\\frac{\\partial S}{\\partial N}\\right)_{U, V},$$

粒子从 $\\mu$ 高处流向 $\\mu$ 低处。对理想气体，萨克尔–特多罗德方程给出 $\\mu = -kT\\ln\\frac{V}{Nv_Q}$：气体越稠密，$\\mu$ 越高。同一种气体浓度为 $n_1$ 和 $n_2$ 的两份样品相差

$$\\mu_2 - \\mu_1 = kT\\ln\\frac{n_2}{n_1},$$

所以粒子从稠密处扩散到稀疏处。

> **注意。** 是 $kT$ 乘以比值的**自然对数**，不是 $kT$ 乘以比值。`,
  ),
  generate(rng) {
    const [T, r] = rng.cycle(potentialCases);
    const dmu = kEv * T * Math.log(r) * 1000;
    return ask(
      t(
        `Two samples of the same ideal gas are at $${T}\\ \\mathrm{K}$; the first is $${r}$ times as concentrated as the second. By how much is its chemical potential higher, in meV? (${kEvTex}.)`,
        `同一种理想气体的两份样品温度都是 $${T}\\ \\mathrm{K}$；第一份的浓度是第二份的 $${r}$ 倍。它的化学势高多少（meV）？（${kEvTex}。）`,
      ),
      dmu,
      "meV",
      [
        slip(kEv * T * r * 1000, t("Take the logarithm of the ratio.", "要取比值的对数。")),
        slip(kEv * T * Math.log10(r) * 1000, t("Use the natural logarithm.", "要用自然对数。")),
        slip(kEv * T * Math.log(r), t("Convert eV to meV.", "要把 eV 化为 meV。")),
      ],
      t(
        `At $${T}\\ \\mathrm{K}$, $kT = 8.62 \\times 10^{-5} \\times ${T} = ${sq(kEv * T * 1000, "meV")}$, so

$$\\mu_1 - \\mu_2 = kT\\ln\\frac{n_1}{n_2} = ${s(kEv * T * 1000)} \\times \\ln ${r} \\approx ${sq(dmu, "meV")}.$$

**Check.** The denser sample has the higher $\\mu$, so particles diffuse from it to the sparser one. ✓`,
        `在 $${T}\\ \\mathrm{K}$，$kT = 8.62 \\times 10^{-5} \\times ${T} = ${sq(kEv * T * 1000, "meV")}$，所以

$$\\mu_1 - \\mu_2 = kT\\ln\\frac{n_1}{n_2} = ${s(kEv * T * 1000)} \\times \\ln ${r} \\approx ${sq(dmu, "meV")}.$$

**检验。** 较稠密的样品 $\\mu$ 较高，所以粒子从它扩散到较稀疏的一份。✓`,
      ),
    );
  },
};

/** pressureAndPotential is the topic of pressure and chemical potential defined from entropy. */
export const pressureAndPotential: TopicDef = {
  id: "pressure-and-chemical-potential",
  title: t("Pressure and chemical potential from entropy", "由熵求压强与化学势"),
  summary: t(
    "P = T ∂S/∂V and the ideal gas law derived; the thermodynamic identity dU = T dS − P dV + μ dN; the chemical potential and diffusion.",
    "P = T ∂S/∂V 与理想气体定律的推导；热力学恒等式 dU = T dS − P dV + μ dN；化学势与扩散。",
  ),
  strand: "thermal",
  prerequisites: ["entropy-of-an-ideal-gas"],
  encompasses: [],
  intro: t(
    `Temperature governs the exchange of energy. Systems can also exchange volume, by pushing on a piston, and particles, by diffusing.

Each exchange stops when the total entropy is greatest, and each gives a quantity that must be equal at equilibrium: pressure for volume, chemical potential for particles.

Together they make the thermodynamic identity, the single equation that the rest of thermal physics builds on.`,
    `温度支配能量的交换。系统还能交换体积（推动活塞）和粒子（扩散）。

每种交换都在总熵最大时停止，每种都给出平衡时必须相等的量：体积对应压强，粒子对应化学势。

它们合起来构成热力学恒等式，热物理其余部分都建立在这一个方程上。`,
  ),
  knowledgePoints: [pressureKP, identityKP, potentialKP],
};

// The Boltzmann factor and the partition function

/** factorCases are an energy gap in eV, the degeneracies of the lower and the upper level, and a temperature in K. */
const factorCases: readonly (readonly [number, number, number, number])[] = [
  [10.2, 2, 8, 5800],
  [10.2, 2, 8, 10000],
  [10.2, 2, 8, 20000],
  [2.1, 2, 6, 3000],
  [2.1, 2, 6, 6000],
  [0.5, 1, 3, 1000],
  [0.1, 1, 3, 300],
  [0.05, 2, 6, 300],
  [1, 1, 5, 5000],
  [0.2, 4, 2, 600],
  [1.5, 2, 4, 2500],
  [0.03, 1, 3, 77],
];

const factorKP: KnowledgePointDef = {
  id: "boltzmann-factor-with-degeneracy",
  title: t("The Boltzmann factor", "玻尔兹曼因子"),
  explanation: t(
    `A small system in contact with a large reservoir at temperature $T$ is found in a particular state of energy $E$ with probability proportional to the **Boltzmann factor** $e^{-E/kT}$: giving the small system energy $E$ costs the reservoir entropy $\\frac ET$, and so a factor $e^{-E/kT}$ in multiplicity.

When a level has $g$ states of the same energy, its **degeneracy**, each counts separately, so the populations of two levels compare as

$$\\frac{N_2}{N_1} = \\frac{g_2}{g_1}\\,e^{-(E_2 - E_1)/kT}.$$

For hydrogen in the Sun's atmosphere, $g_1 = 2$, $g_2 = 8$ and $E_2 - E_1 = 10.2\\ \\mathrm{eV}$.

> **Watch out.** The factor is for one **state**; multiply by the degeneracies of the **levels**.`,
    `与温度为 $T$ 的大热库接触的小系统处在能量为 $E$ 的某个特定态的概率正比于**玻尔兹曼因子** $e^{-E/kT}$：给小系统能量 $E$ 使热库失去熵 $\\frac ET$，从而多重度乘以 $e^{-E/kT}$。

当一个能级有 $g$ 个同能量的态，即其**简并度**为 $g$ 时，每个态分别计数，所以两个能级的布居之比为

$$\\frac{N_2}{N_1} = \\frac{g_2}{g_1}\\,e^{-(E_2 - E_1)/kT}.$$

对太阳大气中的氢，$g_1 = 2$，$g_2 = 8$，$E_2 - E_1 = 10.2\\ \\mathrm{eV}$。

> **注意。** 因子是对一个**态**的；对**能级**要乘以简并度。`,
  ),
  generate(rng) {
    const [dE, g1, g2, T] = rng.cycle(factorCases);
    const x = dE / (kEv * T);
    const r = (g2 / g1) * Math.exp(-x);
    return ask(
      t(
        `An atom has a lower level of degeneracy $${g1}$ and an upper level of degeneracy $${g2}$, $${dE}\\ \\mathrm{eV}$ higher. In a gas at $${T}\\ \\mathrm{K}$, what is the ratio of the number of atoms in the upper level to the number in the lower? (${kEvTex}.)`,
        `某原子有简并度为 $${g1}$ 的下能级和简并度为 $${g2}$、高 $${dE}\\ \\mathrm{eV}$ 的上能级。在 $${T}\\ \\mathrm{K}$ 的气体中，处在上能级与下能级的原子数之比是多少？（${kEvTex}。）`,
      ),
      r,
      "",
      [
        slip(Math.exp(-x), t("Multiply by the ratio of degeneracies, $\\frac{g_2}{g_1}$.", "要乘以简并度之比 $\\frac{g_2}{g_1}$。")),
        slip(
          (g1 / g2) * Math.exp(-x),
          t("The upper level's degeneracy goes on top: $\\frac{g_2}{g_1}$.", "上能级的简并度在分子上：$\\frac{g_2}{g_1}$。"),
        ),
        slip((g2 / g1) * Math.exp(x), t("The exponent is negative: higher energy is less likely.", "指数为负：能量越高可能性越小。")),
      ],
      t(
        `Here $\\frac{\\Delta E}{kT} = \\frac{${dE}}{8.62 \\times 10^{-5} \\times ${T}} \\approx ${s(x)}$, so

$$\\frac{N_2}{N_1} = \\frac{g_2}{g_1}e^{-\\Delta E/kT} = \\frac{${g2}}{${g1}}e^{-${s(x)}} \\approx ${s(r)}.$$

**Check.** ${x > 5 ? "With $\\Delta E$ many times $kT$, very few atoms are excited." : "With $\\Delta E$ comparable to $kT$, a good share of atoms are excited."} ✓`,
        `这里 $\\frac{\\Delta E}{kT} = \\frac{${dE}}{8.62 \\times 10^{-5} \\times ${T}} \\approx ${s(x)}$，所以

$$\\frac{N_2}{N_1} = \\frac{g_2}{g_1}e^{-\\Delta E/kT} = \\frac{${g2}}{${g1}}e^{-${s(x)}} \\approx ${s(r)}.$$

**检验。** ${x > 5 ? "$\\Delta E$ 是 $kT$ 的许多倍，被激发的原子极少。" : "$\\Delta E$ 与 $kT$ 相当，相当多的原子被激发。"} ✓`,
      ),
    );
  },
};

/** levelCases are the spacing ε of a three-level ladder (0, ε, 2ε) in meV, a temperature in K, and the level asked about. */
const levelCases: readonly (readonly [number, number, 0 | 1 | 2])[] = [
  [10, 300, 0],
  [25, 300, 1],
  [50, 300, 2],
  [5, 77, 0],
  [20, 100, 1],
  [100, 1000, 2],
  [30, 500, 0],
  [8, 50, 1],
  [40, 200, 0],
  [15, 300, 2],
  [60, 600, 1],
  [2, 10, 2],
];

const levelKP: KnowledgePointDef = {
  id: "partition-function-and-probabilities",
  title: t("The partition function", "配分函数"),
  explanation: t(
    `To turn Boltzmann factors into probabilities, divide by their sum over all states, the **partition function**:

$$Z = \\sum_s e^{-E(s)/kT},\\qquad P(s) = \\frac{e^{-E(s)/kT}}{Z}.$$

$Z$ counts, roughly, how many states are accessible at temperature $T$: near $1$ when $kT$ is much smaller than the first excitation, so the system sits in its ground state; larger as $kT$ grows. Measuring energies from the ground state makes its factor $1$.

> **Watch out.** Divide by $Z$, which includes the ground state's $e^0 = 1$.`,
    `要把玻尔兹曼因子变为概率，要除以它们对所有态的和，即**配分函数**：

$$Z = \\sum_s e^{-E(s)/kT},\\qquad P(s) = \\frac{e^{-E(s)/kT}}{Z}.$$

$Z$ 粗略地数出温度 $T$ 下可达的态有多少：当 $kT$ 远小于第一激发能时，系统处在基态，$Z$ 接近 $1$；随 $kT$ 增大而变大。从基态算起能量，基态的因子为 $1$。

> **注意。** 要除以 $Z$，其中包括基态的 $e^0 = 1$。`,
  ),
  generate(rng) {
    const [eps, T, j] = rng.cycle(levelCases);
    const x = eps / 1000 / (kEv * T);
    const Z = 1 + Math.exp(-x) + Math.exp(-2 * x);
    const P = (Math.exp(-j * x) / Z) * 100;
    const names = ["the ground state, energy $0$", "the state of energy $\\varepsilon$", "the state of energy $2\\varepsilon$"] as const;
    const namesZh = ["基态（能量 $0$）", "能量为 $\\varepsilon$ 的态", "能量为 $2\\varepsilon$ 的态"] as const;
    return ask(
      t(
        `A molecule has three states, of energies $0$, $\\varepsilon$ and $2\\varepsilon$, with $\\varepsilon = ${eps}\\ \\mathrm{meV}$. At $${T}\\ \\mathrm{K}$, what is the probability that it is in ${names[j]}, in percent? (${kEvTex}.)`,
        `某分子有能量为 $0$、$\\varepsilon$、$2\\varepsilon$ 的三个态，$\\varepsilon = ${eps}\\ \\mathrm{meV}$。在 $${T}\\ \\mathrm{K}$，它处在${namesZh[j]}的概率是百分之几？（${kEvTex}。）`,
      ),
      P,
      "%",
      [
        ...(j !== 0 ? [slip(Math.exp(-j * x) * 100, t("Divide the Boltzmann factor by $Z$.", "玻尔兹曼因子要除以 $Z$。"))] : []),
        slip(
          100 / 3,
          t("The states are not equally likely; weight each by its Boltzmann factor.", "各态可能性不相等；每个态要按玻尔兹曼因子加权。"),
        ),
        slip(
          (Math.exp(-j * x) / (Math.exp(-x) + Math.exp(-2 * x))) * 100,
          t("$Z$ includes the ground state's factor, $1$.", "$Z$ 包括基态的因子 $1$。"),
        ),
        ...(j === 0
          ? [
              slip(
                (Math.exp(-x) / Z) * 100,
                t("That is the first excited state; the ground state's factor is $1$.", "那是第一激发态；基态的因子是 $1$。"),
              ),
            ]
          : []),
      ],
      t(
        `With $\\frac{\\varepsilon}{kT} = \\frac{${s(eps / 1000)}}{8.62 \\times 10^{-5} \\times ${T}} \\approx ${s(x)}$, the partition function is

$$Z = 1 + e^{-${s(x)}} + e^{-${s(2 * x)}} \\approx ${s(Z)},\\qquad P = \\frac{e^{-${j === 0 ? "0" : s(j * x)}}}{Z} \\approx ${sq(P, "%")}.$$

**Check.** The three probabilities, $${s(100 / Z)}\\%$, $${s((Math.exp(-x) / Z) * 100)}\\%$ and $${s((Math.exp(-2 * x) / Z) * 100)}\\%$, add up to $100\\%$, the lowest state the most likely. ✓`,
        `由 $\\frac{\\varepsilon}{kT} = \\frac{${s(eps / 1000)}}{8.62 \\times 10^{-5} \\times ${T}} \\approx ${s(x)}$，配分函数为

$$Z = 1 + e^{-${s(x)}} + e^{-${s(2 * x)}} \\approx ${s(Z)},\\qquad P = \\frac{e^{-${j === 0 ? "0" : s(j * x)}}}{Z} \\approx ${sq(P, "%")}.$$

**检验。** 三个概率 $${s(100 / Z)}\\%$、$${s((Math.exp(-x) / Z) * 100)}\\%$、$${s((Math.exp(-2 * x) / Z) * 100)}\\%$ 之和为 $100\\%$，最低的态最可能。✓`,
      ),
    );
  },
};

/** rotorCases are a diatomic molecule (English and Chinese names), its rotational constant ε in meV, the level j and a temperature in K. */
const rotorCases: readonly (readonly [string, string, number, number, number])[] = [
  ["CO", "CO", 0.239, 5, 300],
  ["HCl", "HCl", 1.31, 3, 300],
  ["H₂", "H₂", 7.36, 1, 300],
  ["H₂", "H₂", 7.36, 2, 300],
  ["N₂", "N₂", 0.248, 7, 300],
  ["O₂", "O₂", 0.178, 10, 300],
  ["CO", "CO", 0.239, 1, 10],
  ["HCl", "HCl", 1.31, 1, 77],
  ["H₂", "H₂", 7.36, 1, 77],
  ["N₂", "N₂", 0.248, 3, 77],
  ["CO", "CO", 0.239, 10, 1000],
  ["HCl", "HCl", 1.31, 5, 1000],
];

const rotorKP: KnowledgePointDef = {
  id: "rotational-level-populations",
  title: t("Populations of rotational levels", "转动能级的布居"),
  explanation: t(
    `A diatomic molecule's rotational energies are $E_j = j(j + 1)\\varepsilon$, $j = 0, 1, 2, \\ldots$, where $\\varepsilon = \\frac{\\hbar^2}{2I}$ is a fraction of a milli-electronvolt for most molecules and a few for the light ones. Level $j$ has $2j + 1$ states. Relative to the ground level,

$$\\frac{N_j}{N_0} = (2j + 1)\\,e^{-j(j + 1)\\varepsilon/kT}.$$

Degeneracy raises the population of higher levels while the Boltzmann factor lowers it, so the most populated level is not $j = 0$ when $kT \\gg \\varepsilon$. The populations show directly in infrared spectra.

> **Watch out.** The energy is $j(j + 1)\\varepsilon$, not $j\\varepsilon$; and multiply by $2j + 1$.`,
    `双原子分子的转动能量为 $E_j = j(j + 1)\\varepsilon$，$j = 0, 1, 2, \\ldots$，其中 $\\varepsilon = \\frac{\\hbar^2}{2I}$ 对大多数分子是零点几毫电子伏，对轻分子是几毫电子伏。能级 $j$ 有 $2j + 1$ 个态。相对于基能级，

$$\\frac{N_j}{N_0} = (2j + 1)\\,e^{-j(j + 1)\\varepsilon/kT}.$$

简并使较高能级的布居增加，而玻尔兹曼因子使它减少，所以当 $kT \\gg \\varepsilon$ 时布居最多的能级不是 $j = 0$。这些布居直接显示在红外光谱中。

> **注意。** 能量是 $j(j + 1)\\varepsilon$，不是 $j\\varepsilon$；并且要乘以 $2j + 1$。`,
  ),
  generate(rng) {
    const [en, zh, eps, j, T] = rng.cycle(rotorCases);
    const x = eps / 1000 / (kEv * T);
    const r = (2 * j + 1) * Math.exp(-j * (j + 1) * x);
    return ask(
      t(
        `The rotational levels of ${en} have $E_j = j(j + 1)\\varepsilon$ with $\\varepsilon = ${eps}\\ \\mathrm{meV}$, and level $j$ has $2j + 1$ states. At $${T}\\ \\mathrm{K}$, what is the ratio of molecules in level $j = ${j}$ to those in $j = 0$? (${kEvTex}.)`,
        `${zh} 的转动能级为 $E_j = j(j + 1)\\varepsilon$，$\\varepsilon = ${eps}\\ \\mathrm{meV}$，能级 $j$ 有 $2j + 1$ 个态。在 $${T}\\ \\mathrm{K}$，处在 $j = ${j}$ 能级与 $j = 0$ 能级的分子数之比是多少？（${kEvTex}。）`,
      ),
      r,
      "",
      [
        slip(Math.exp(-j * (j + 1) * x), t("Level $j$ has $2j + 1$ states: multiply by it.", "能级 $j$ 有 $2j + 1$ 个态：要乘以它。")),
        slip(
          (2 * j + 1) * Math.exp(-j * x),
          t("The energy is $j(j + 1)\\varepsilon$, not $j\\varepsilon$.", "能量是 $j(j + 1)\\varepsilon$，不是 $j\\varepsilon$。"),
        ),
        slip(2 * j * Math.exp(-j * (j + 1) * x), t("The degeneracy is $2j + 1$, not $2j$.", "简并度是 $2j + 1$，不是 $2j$。")),
      ],
      t(
        `Level $${j}$ lies at $${j * (j + 1)}\\varepsilon = ${s(j * (j + 1) * eps)}\\ \\mathrm{meV}$, and $kT = ${s(kEv * T * 1000)}\\ \\mathrm{meV}$, so

$$\\frac{N_{${j}}}{N_0} = ${2 * j + 1}\\,e^{-${s(j * (j + 1) * x)}} \\approx ${s(r)}.$$

**Check.** ${r > 1 ? "The ratio exceeds one: at this temperature degeneracy wins over the Boltzmann factor." : "The ratio is below one: the Boltzmann factor wins over degeneracy."} ✓`,
        `能级 $${j}$ 位于 $${j * (j + 1)}\\varepsilon = ${s(j * (j + 1) * eps)}\\ \\mathrm{meV}$，$kT = ${s(kEv * T * 1000)}\\ \\mathrm{meV}$，所以

$$\\frac{N_{${j}}}{N_0} = ${2 * j + 1}\\,e^{-${s(j * (j + 1) * x)}} \\approx ${s(r)}.$$

**检验。** ${r > 1 ? "比值大于一：在这个温度下简并胜过玻尔兹曼因子。" : "比值小于一：玻尔兹曼因子胜过简并。"} ✓`,
      ),
    );
  },
};

/** boltzmannFactor is the topic of the Boltzmann factor and the partition function. */
export const boltzmannFactor: TopicDef = {
  id: "boltzmann-factor-and-partition-function",
  title: t("The Boltzmann factor and the partition function", "玻尔兹曼因子与配分函数"),
  summary: t(
    "Probabilities e^{−E/kT}/Z of a system at temperature T; degeneracy and level populations; the populations of rotational levels.",
    "温度 T 下系统的概率 e^{−E/kT}/Z；简并与能级布居；转动能级的布居。",
  ),
  strand: "thermal",
  prerequisites: ["temperature-from-entropy"],
  encompasses: [],
  intro: t(
    `So far we have counted the microstates of isolated systems. Most systems, though, are held at a temperature by their surroundings, and their energy varies.

For such a system, the probability of each state falls exponentially with its energy, by the Boltzmann factor. Their sum, the partition function, turns the factors into probabilities.

This is the most useful tool of statistical mechanics: from atoms in stars to molecules in a gas, it says how many are in each state.`,
    `到目前为止我们计数的是孤立系统的微观态。然而大多数系统由环境维持在某个温度，它们的能量是变化的。

对这样的系统，每个态的概率随其能量按玻尔兹曼因子指数下降。这些因子之和，即配分函数，把因子变为概率。

这是统计力学最有用的工具：从恒星中的原子到气体中的分子，它说明每个态上有多少。`,
  ),
  knowledgePoints: [factorKP, levelKP, rotorKP],
};

// Average energy and equipartition derived

/** twoLevelCases are an energy gap in meV and a temperature in K. */
const twoLevelCases: readonly (readonly [number, number])[] = [
  [10, 300],
  [50, 300],
  [100, 300],
  [5, 10],
  [1, 4],
  [25, 77],
  [200, 1000],
  [2, 300],
  [30, 150],
  [80, 500],
  [0.5, 1],
  [15, 20],
];

const twoLevelKP: KnowledgePointDef = {
  id: "average-energy-of-a-two-level-system",
  title: t("Average energy of a two-level system", "二能级系统的平均能量"),
  explanation: t(
    `The average energy of a system in contact with a reservoir weights each state's energy by its probability:

$$\\bar E = \\sum_s E(s)\\,\\frac{e^{-E(s)/kT}}{Z} = -\\frac{\\partial\\ln Z}{\\partial\\beta},\\qquad \\beta = \\frac{1}{kT}.$$

For two states, at $0$ and $\\varepsilon$, $Z = 1 + e^{-\\varepsilon/kT}$ and

$$\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} + 1}.$$

It rises from $0$ at low temperature toward $\\frac\\varepsilon2$, half the systems excited, at high temperature, never more.

> **Watch out.** Divide by $Z$: the average is $\\frac{\\varepsilon e^{-\\varepsilon/kT}}{1 + e^{-\\varepsilon/kT}}$, not $\\varepsilon e^{-\\varepsilon/kT}$.`,
    `与热库接触的系统的平均能量，是每个态的能量按其概率加权：

$$\\bar E = \\sum_s E(s)\\,\\frac{e^{-E(s)/kT}}{Z} = -\\frac{\\partial\\ln Z}{\\partial\\beta},\\qquad \\beta = \\frac{1}{kT}.$$

对能量为 $0$ 和 $\\varepsilon$ 的两个态，$Z = 1 + e^{-\\varepsilon/kT}$，

$$\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} + 1}.$$

它从低温时的 $0$ 升到高温时的 $\\frac\\varepsilon2$（一半系统被激发），不会更多。

> **注意。** 要除以 $Z$：平均值是 $\\frac{\\varepsilon e^{-\\varepsilon/kT}}{1 + e^{-\\varepsilon/kT}}$，不是 $\\varepsilon e^{-\\varepsilon/kT}$。`,
  ),
  generate(rng) {
    const [eps, T] = rng.cycle(twoLevelCases);
    const x = eps / 1000 / (kEv * T);
    const E = eps / (Math.exp(x) + 1);
    return ask(
      t(
        `A two-level system has states at $0$ and $\\varepsilon = ${eps}\\ \\mathrm{meV}$. What is its average energy at $${T}\\ \\mathrm{K}$, in meV? (${kEvTex}.)`,
        `二能级系统的两个态能量为 $0$ 和 $\\varepsilon = ${eps}\\ \\mathrm{meV}$。它在 $${T}\\ \\mathrm{K}$ 的平均能量是多少（meV）？（${kEvTex}。）`,
      ),
      E,
      "meV",
      [
        slip(
          eps * Math.exp(-x),
          t("Divide by the partition function $Z = 1 + e^{-\\varepsilon/kT}$.", "要除以配分函数 $Z = 1 + e^{-\\varepsilon/kT}$。"),
        ),
        slip(eps / 2, t("Half is the limit at very high temperature only.", "一半只是极高温下的极限。")),
        slip(kEv * T * 1000, t("Equipartition does not apply to two discrete levels.", "能量均分不适用于两个分立能级。")),
      ],
      t(
        `With $\\frac{\\varepsilon}{kT} = \\frac{${s(eps / 1000)}}{8.62 \\times 10^{-5} \\times ${T}} \\approx ${s(x)}$,

$$\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} + 1} = \\frac{${eps}}{e^{${s(x)}} + 1} \\approx ${sq(E, "meV")}.$$

**Check.** The fraction excited is $${s((E / eps) * 100)}\\%$, below the high-temperature limit of $50\\%$. ✓`,
        `由 $\\frac{\\varepsilon}{kT} = \\frac{${s(eps / 1000)}}{8.62 \\times 10^{-5} \\times ${T}} \\approx ${s(x)}$，

$$\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} + 1} = \\frac{${eps}}{e^{${s(x)}} + 1} \\approx ${sq(E, "meV")}.$$

**检验。** 被激发的比例为 $${s((E / eps) * 100)}\\%$，低于高温极限 $50\\%$。✓`,
      ),
    );
  },
};

/** oscillatorCases are an oscillator's frequency in THz and a temperature in K. */
const oscillatorCases: readonly (readonly [number, number])[] = [
  [5, 300],
  [10, 300],
  [2, 300],
  [60, 300],
  [5, 50],
  [1, 4],
  [30, 1000],
  [20, 500],
  [8, 100],
  [3, 20],
  [40, 2000],
  [15, 77],
];

const oscillatorKP: KnowledgePointDef = {
  id: "average-energy-of-a-quantum-oscillator",
  title: t("Average energy of a quantum oscillator", "量子谐振子的平均能量"),
  explanation: t(
    `A quantum harmonic oscillator has levels $0, \\varepsilon, 2\\varepsilon, \\ldots$ above its ground state, $\\varepsilon = hf$. Its partition function is a geometric series, $Z = \\frac{1}{1 - e^{-\\varepsilon/kT}}$, and

$$\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} - 1}.$$

When $kT \\gg \\varepsilon$ this is close to $kT$: the oscillator's two quadratic degrees of freedom share $\\frac12kT$ each, which is **equipartition derived**. Equipartition holds whenever the level spacing is small next to $kT$. When $kT \\ll \\varepsilon$, $\\bar E$ is nearly $0$: the oscillator is frozen out.

> **Watch out.** $-1$ in the denominator here, for an oscillator; $+1$ for two levels.`,
    `量子谐振子在基态之上有能级 $0, \\varepsilon, 2\\varepsilon, \\ldots$，$\\varepsilon = hf$。它的配分函数是几何级数，$Z = \\frac{1}{1 - e^{-\\varepsilon/kT}}$，

$$\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} - 1}.$$

当 $kT \\gg \\varepsilon$ 时它接近 $kT$：振子的两个二次自由度各得 $\\frac12kT$，这就是**推导出的能量均分**。只要能级间隔比 $kT$ 小，能量均分就成立。当 $kT \\ll \\varepsilon$ 时，$\\bar E$ 几乎为 $0$：振子被冻结。

> **注意。** 振子的分母中是 $-1$；二能级系统是 $+1$。`,
  ),
  generate(rng) {
    const [fT, T] = rng.cycle(oscillatorCases);
    const eps = (h * fT * 1e12) / eV;
    const x = eps / (kEv * T);
    const E = (eps / Math.expm1(x)) * 1000;
    return ask(
      t(
        `A molecular vibration has frequency $${fT}\\ \\mathrm{THz}$. Treating it as a quantum harmonic oscillator, what is its average energy above the ground state at $${T}\\ \\mathrm{K}$, in meV? (${hTex}, ${eVTex}, ${kEvTex}.)`,
        `某分子振动频率为 $${fT}\\ \\mathrm{THz}$。把它看作量子谐振子，它在 $${T}\\ \\mathrm{K}$ 时基态之上的平均能量是多少（meV）？（${hTex}，${eVTex}，${kEvTex}。）`,
      ),
      E,
      "meV",
      [
        slip(kEv * T * 1000, t("$kT$ is the high-temperature limit; here the spacing matters.", "$kT$ 是高温极限；这里能级间隔有影响。")),
        slip(
          (eps / (Math.exp(x) + 1)) * 1000,
          t(
            "An oscillator has many levels: the denominator is $e^{\\varepsilon/kT} - 1$.",
            "振子有许多能级：分母是 $e^{\\varepsilon/kT} - 1$。",
          ),
        ),
        slip(
          eps * Math.exp(-x) * 1000,
          t(
            "Sum over all levels: $\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} - 1}$.",
            "要对所有能级求和：$\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} - 1}$。",
          ),
        ),
      ],
      t(
        `One quantum is $\\varepsilon = hf = ${sq(eps * 1000, "meV")}$ and $kT = ${sq(kEv * T * 1000, "meV")}$, so $\\frac{\\varepsilon}{kT} \\approx ${s(x)}$ and

$$\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} - 1} = \\frac{${s(eps * 1000)}}{e^{${s(x)}} - 1} \\approx ${sq(E, "meV")}.$$

**Check.** ${x < 0.5 ? "With $kT \\gg \\varepsilon$ the result is close to $kT$, as equipartition says." : x > 3 ? "With $kT \\ll \\varepsilon$ the vibration is nearly frozen out." : "With $kT$ comparable to $\\varepsilon$ the result is well below $kT$."} ✓`,
        `一个量子 $\\varepsilon = hf = ${sq(eps * 1000, "meV")}$，$kT = ${sq(kEv * T * 1000, "meV")}$，所以 $\\frac{\\varepsilon}{kT} \\approx ${s(x)}$，

$$\\bar E = \\frac{\\varepsilon}{e^{\\varepsilon/kT} - 1} = \\frac{${s(eps * 1000)}}{e^{${s(x)}} - 1} \\approx ${sq(E, "meV")}.$$

**检验。** ${x < 0.5 ? "$kT \\gg \\varepsilon$ 时结果接近 $kT$，正如能量均分所说。" : x > 3 ? "$kT \\ll \\varepsilon$ 时振动几乎被冻结。" : "$kT$ 与 $\\varepsilon$ 相当时结果远低于 $kT$。"} ✓`,
      ),
    );
  },
};

/** einsteinHeatCases are a solid (English and Chinese names), its Einstein temperature in K and a temperature in K. */
const einsteinHeatCases: readonly (readonly [string, string, number, number])[] = [
  ["diamond", "金刚石", 1320, 300],
  ["copper", "铜", 240, 300],
  ["aluminium", "铝", 290, 100],
  ["lead", "铅", 70, 20],
  ["silver", "银", 180, 50],
  ["diamond", "金刚石", 1320, 1000],
  ["iron", "铁", 340, 300],
  ["copper", "铜", 240, 30],
  ["diamond", "金刚石", 1320, 600],
  ["aluminium", "铝", 290, 500],
  ["lead", "铅", 70, 300],
  ["silver", "银", 180, 15],
];

const einsteinHeatKP: KnowledgePointDef = {
  id: "heat-capacity-of-an-einstein-solid",
  title: t("Heat capacity of an Einstein solid", "爱因斯坦固体的热容"),
  explanation: t(
    `A mole of solid is $3N_A$ oscillators. With the oscillator's average energy, $U = \\frac{3N_A\\varepsilon}{e^{\\varepsilon/kT} - 1}$, and differentiating,

$$C = 3R\\,\\frac{x^2e^x}{(e^x - 1)^2},\\qquad x = \\frac{\\varepsilon}{kT} = \\frac{\\theta_E}{T},$$

where $\\theta_E = \\frac{\\varepsilon}{k}$ is the solid's **Einstein temperature**. Well above $\\theta_E$, $C \\to 3R$, the rule of Dulong and Petit; well below, $C$ falls toward zero. Diamond, with $\\theta_E \\approx 1300\\ \\mathrm{K}$, falls far short of $3R$ at room temperature, as Einstein explained in 1907.

> **Watch out.** $e^x$ in the numerator, $(e^x - 1)^2$ in the denominator, with $x = \\frac{\\theta_E}{T}$, not $\\frac{T}{\\theta_E}$.`,
    `一摩尔固体是 $3N_A$ 个振子。由振子的平均能量，$U = \\frac{3N_A\\varepsilon}{e^{\\varepsilon/kT} - 1}$，求导得

$$C = 3R\\,\\frac{x^2e^x}{(e^x - 1)^2},\\qquad x = \\frac{\\varepsilon}{kT} = \\frac{\\theta_E}{T},$$

其中 $\\theta_E = \\frac{\\varepsilon}{k}$ 是固体的**爱因斯坦温度**。远高于 $\\theta_E$ 时，$C \\to 3R$，即杜隆–珀蒂定律；远低于时，$C$ 趋于零。金刚石的 $\\theta_E \\approx 1300\\ \\mathrm{K}$，室温下远不及 $3R$，这是爱因斯坦在 1907 年解释的。

> **注意。** 分子是 $e^x$，分母是 $(e^x - 1)^2$，$x = \\frac{\\theta_E}{T}$，不是 $\\frac{T}{\\theta_E}$。`,
  ),
  generate(rng) {
    const [en, zh, thE, T] = rng.cycle(einsteinHeatCases);
    const x = thE / T;
    const C = (3 * R * x * x * Math.exp(x)) / Math.expm1(x) ** 2;
    const y = T / thE;
    return ask(
      t(
        `Treat ${en} as an Einstein solid with Einstein temperature $\\theta_E = ${thE}\\ \\mathrm{K}$. What is its molar heat capacity at $${T}\\ \\mathrm{K}$, in J/(mol·K)? (${RTex}.)`,
        `把${zh}看作爱因斯坦温度 $\\theta_E = ${thE}\\ \\mathrm{K}$ 的爱因斯坦固体。它在 $${T}\\ \\mathrm{K}$ 时的摩尔热容是多少（J/(mol·K)）？（${RTex}。）`,
      ),
      C,
      "J/(mol·K)",
      [
        slip(3 * R, t("$3R$ holds only well above the Einstein temperature.", "$3R$ 只在远高于爱因斯坦温度时成立。")),
        slip(
          (R * x * x * Math.exp(x)) / Math.expm1(x) ** 2,
          t("A mole holds $3N_A$ oscillators: the factor is $3R$.", "一摩尔有 $3N_A$ 个振子：因子是 $3R$。"),
        ),
        slip(
          (3 * R * y * y * Math.exp(y)) / Math.expm1(y) ** 2,
          t("$x = \\frac{\\theta_E}{T}$, not $\\frac{T}{\\theta_E}$.", "$x = \\frac{\\theta_E}{T}$，不是 $\\frac{T}{\\theta_E}$。"),
        ),
      ],
      t(
        `Here $x = \\frac{\\theta_E}{T} = \\frac{${thE}}{${T}} \\approx ${s(x)}$, so

$$C = 3R\\,\\frac{x^2e^x}{(e^x - 1)^2} = 24.9 \\times \\frac{${s(x)}^2 \\times e^{${s(x)}}}{(e^{${s(x)}} - 1)^2} \\approx ${sq(C, "J/(mol·K)")}.$$

**Check.** That is $${s((C / (3 * R)) * 100)}\\%$ of $3R$: ${x < 1 ? "near the classical value, since $T > \\theta_E$" : "well below it, since $T < \\theta_E$ and the vibrations are partly frozen out"}. ✓`,
        `这里 $x = \\frac{\\theta_E}{T} = \\frac{${thE}}{${T}} \\approx ${s(x)}$，所以

$$C = 3R\\,\\frac{x^2e^x}{(e^x - 1)^2} = 24.9 \\times \\frac{${s(x)}^2 \\times e^{${s(x)}}}{(e^{${s(x)}} - 1)^2} \\approx ${sq(C, "J/(mol·K)")}.$$

**检验。** 这是 $3R$ 的 $${s((C / (3 * R)) * 100)}\\%$：${x < 1 ? "接近经典值，因为 $T > \\theta_E$" : "远低于经典值，因为 $T < \\theta_E$，振动部分被冻结"}。✓`,
      ),
    );
  },
};

/** averageEnergy is the topic of average energies from the partition function, and equipartition derived. */
export const averageEnergy: TopicDef = {
  id: "average-energy-and-equipartition",
  title: t("Average energy and equipartition derived", "平均能量与能量均分的推导"),
  summary: t(
    "Ē = −∂ln Z/∂β; the two-level system and the quantum oscillator; equipartition as the limit kT ≫ ε; the Einstein heat capacity of solids.",
    "Ē = −∂ln Z/∂β；二能级系统与量子振子；能量均分是 kT ≫ ε 的极限；固体的爱因斯坦热容。",
  ),
  strand: "thermal",
  prerequisites: ["boltzmann-factor-and-partition-function"],
  encompasses: [],
  intro: t(
    `The partition function gives more than probabilities: from it follow average energies, and from those heat capacities.

For a quantum oscillator the average energy is $kT$ when the levels are close together compared with $kT$: equipartition is not an assumption but a limit.

When the levels are far apart, the oscillator is frozen out, and the heat capacity of a solid falls below the classical $3R$, the puzzle at the start of this course resolved.`,
    `配分函数给出的不止是概率：由它得出平均能量，再得出热容。

对量子振子，当能级间隔比 $kT$ 小时平均能量为 $kT$：能量均分不是假设，而是一个极限。

当能级相距很远时，振子被冻结，固体的热容低于经典的 $3R$，本课程开头的疑点就此解决。`,
  ),
  knowledgePoints: [twoLevelKP, oscillatorKP, einsteinHeatKP],
};

// The Maxwell speed distribution

/** maxwellD is the Maxwell speed distribution in s/m for molecules of mass m (kg) at temperature T (K). */
const maxwellD = (v: number, m: number, T: number) =>
  4 * Math.PI * (m / (2 * Math.PI * kB * T)) ** 1.5 * v * v * Math.exp((-m * v * v) / (2 * kB * T));
/** mN2 is the mass of a nitrogen molecule in kg. */
const mN2 = 28 * u;
/** vp, vbar and vrms are the three characteristic speeds of nitrogen at 300 K, in m/s. */
const vp = Math.sqrt((2 * kB * 300) / mN2);
const vbar = Math.sqrt((8 * kB * 300) / (Math.PI * mN2));
const vrms = Math.sqrt((3 * kB * 300) / mN2);

/** maxwellFigure plots the Maxwell speed distribution of nitrogen at 300 K with its three characteristic speeds. */
const maxwellFigure = fig(
  graph({ xMax: 1500, xStep: 250, yMin: 0, yMax: 2.5, yStep: 0.5, xName: "v (m/s)", yName: "D (10⁻³ s/m)" }, [
    { kind: "line", points: curve((v) => maxwellD(v, mN2, 300) * 1000, 0, 1500, 100), accent: true },
    { kind: "guide", at: [vp, maxwellD(vp, mN2, 300) * 1000] },
    { kind: "guide", at: [vrms, maxwellD(vrms, mN2, 300) * 1000] },
    { kind: "label", at: [vp, 1], text: "vₚ", dir: "w" },
    { kind: "label", at: [vbar, 2.05], text: "v̄", dir: "n" },
    { kind: "label", at: [vrms, 1], text: "vᵣₘₛ", dir: "e" },
    {
      kind: "line",
      points: [
        [vbar, 0],
        [vbar, maxwellD(vbar, mN2, 300) * 1000],
      ],
      dashed: true,
    },
  ]),
  "The Maxwell speed distribution of nitrogen at 300 K: a skewed peak with the most probable speed at about 420 m/s, the average speed a little higher and the root-mean-square speed higher still, and a long tail toward high speeds.",
  "300 K 氮气的麦克斯韦速率分布：一个偏斜的峰，最概然速率约 420 m/s，平均速率略高，方均根速率更高，并有一条伸向高速的长尾。",
);

/** speedGases are a gas (English and Chinese names), its mass number and a temperature in K. */
const speedGases: readonly (readonly [string, string, number, number])[] = [
  ["nitrogen", "氮气", 28, 300],
  ["oxygen", "氧气", 32, 300],
  ["helium", "氦气", 4, 300],
  ["hydrogen", "氢气", 2, 300],
  ["argon", "氩气", 40, 500],
  ["carbon dioxide", "二氧化碳", 44, 300],
  ["nitrogen", "氮气", 28, 77],
  ["helium", "氦气", 4, 4],
  ["xenon", "氙气", 131, 300],
  ["neon", "氖气", 20, 1000],
  ["oxygen", "氧气", 32, 200],
  ["hydrogen", "氢气", 2, 5800],
];

const vpKP: KnowledgePointDef = {
  id: "most-probable-speed",
  title: t("The most probable speed", "最概然速率"),
  explanation: t(
    `The probability that a molecule has velocity components in a small range carries the Boltzmann factor $e^{-mv^2/2kT}$. Counting all the directions that give speed $v$, a shell of area $4\\pi v^2$ in velocity space, gives the **Maxwell speed distribution**:

$$D(v) = 4\\pi\\left(\\frac{m}{2\\pi kT}\\right)^{3/2}v^2e^{-mv^2/2kT}.$$

The $v^2$ makes $D(v)$ rise from zero; the exponential brings it down. Setting $\\frac{dD}{dv} = 0$ gives its peak, the **most probable speed**

$$v_p = \\sqrt{\\frac{2kT}{m}}.$$

{{figure 0}}

> **Watch out.** $v_p$ has $2kT$, $v_{\\text{rms}}$ has $3kT$; and $m$ is one molecule's mass in kilograms.`,
    `分子速度分量处于某个小范围内的概率带有玻尔兹曼因子 $e^{-mv^2/2kT}$。把给出速率 $v$ 的所有方向，即速度空间中面积为 $4\\pi v^2$ 的球壳计算在内，得到**麦克斯韦速率分布**：

$$D(v) = 4\\pi\\left(\\frac{m}{2\\pi kT}\\right)^{3/2}v^2e^{-mv^2/2kT}.$$

$v^2$ 使 $D(v)$ 从零上升；指数使它下降。令 $\\frac{dD}{dv} = 0$ 得到峰值，即**最概然速率**

$$v_p = \\sqrt{\\frac{2kT}{m}}.$$

{{figure 0}}

> **注意。** $v_p$ 中是 $2kT$，$v_{\\text{rms}}$ 中是 $3kT$；$m$ 是一个分子的质量，以千克计。`,
  ),
  figures: [maxwellFigure],
  generate(rng) {
    const [en, zh, A, T] = rng.cycle(speedGases);
    const m = A * u;
    const v = Math.sqrt((2 * kB * T) / m);
    return ask(
      t(
        `What is the most probable speed of ${en} molecules (mass number $${A}$) at $${T}\\ \\mathrm{K}$, in m/s? (${kTex}, ${uTex}.)`,
        `${zh}分子（质量数 $${A}$）在 $${T}\\ \\mathrm{K}$ 时的最概然速率是多少（m/s）？（${kTex}，${uTex}。）`,
      ),
      v,
      "m/s",
      [
        slip(
          Math.sqrt((3 * kB * T) / m),
          t(
            "That is $v_{\\text{rms}} = \\sqrt{\\frac{3kT}{m}}$; the peak is at $\\sqrt{\\frac{2kT}{m}}$.",
            "那是 $v_{\\text{rms}} = \\sqrt{\\frac{3kT}{m}}$；峰在 $\\sqrt{\\frac{2kT}{m}}$。",
          ),
        ),
        slip(Math.sqrt((8 * kB * T) / (Math.PI * m)), t("That is the average speed $\\bar v$.", "那是平均速率 $\\bar v$。")),
        slip(
          Math.sqrt((kB * T) / m),
          t(
            "Setting $\\frac{dD}{dv} = 0$ gives $\\frac{mv^2}{2kT} = 1$, so $v_p = \\sqrt{\\frac{2kT}{m}}$.",
            "令 $\\frac{dD}{dv} = 0$ 得 $\\frac{mv^2}{2kT} = 1$，所以 $v_p = \\sqrt{\\frac{2kT}{m}}$。",
          ),
        ),
      ],
      t(
        `One molecule has $m = ${A} \\times 1.66 \\times 10^{-27} = ${sq(m, "kg")}$, so

$$v_p = \\sqrt{\\frac{2kT}{m}} = \\sqrt{\\frac{2 \\times 1.38 \\times 10^{-23} \\times ${T}}{${s(m)}}} \\approx ${sq(v, "m/s")}.$$

**Check.** The average and rms speeds are larger, $${sq(v * 1.128, "m/s")}$ and $${sq(v * 1.2247, "m/s")}$, because of the long tail. ✓`,
        `一个分子的质量 $m = ${A} \\times 1.66 \\times 10^{-27} = ${sq(m, "kg")}$，所以

$$v_p = \\sqrt{\\frac{2kT}{m}} = \\sqrt{\\frac{2 \\times 1.38 \\times 10^{-23} \\times ${T}}{${s(m)}}} \\approx ${sq(v, "m/s")}.$$

**检验。** 由于长尾，平均速率和方均根速率更大，为 $${sq(v * 1.128, "m/s")}$ 和 $${sq(v * 1.2247, "m/s")}$。✓`,
      ),
    );
  },
};

/** speedKinds are the three characteristic speeds: a name in English and Chinese, LaTeX, and the coefficient c in √(c kT/m). */
const speedKinds = [
  ["most probable speed", "最概然速率", "v_p", 2],
  ["average speed", "平均速率", "\\bar v", 8 / Math.PI],
  ["rms speed", "方均根速率", "v_{\\text{rms}}", 3],
] as const;

/** ratioSpeedCases are the index of the speed given, its value in m/s, and the index of the speed asked for. */
const ratioSpeedCases: readonly (readonly [0 | 1 | 2, number, 0 | 1 | 2])[] = [
  [0, 400, 1],
  [0, 500, 2],
  [1, 450, 0],
  [1, 1200, 2],
  [2, 520, 0],
  [2, 1900, 1],
  [0, 1100, 2],
  [1, 380, 0],
  [2, 480, 1],
  [0, 250, 1],
  [1, 600, 2],
  [2, 300, 0],
];

const ratioSpeedKP: KnowledgePointDef = {
  id: "three-characteristic-speeds",
  title: t("The three characteristic speeds", "三种特征速率"),
  explanation: t(
    `Three speeds summarize the Maxwell distribution:

$$v_p = \\sqrt{\\frac{2kT}{m}},\\qquad \\bar v = \\sqrt{\\frac{8kT}{\\pi m}},\\qquad v_{\\text{rms}} = \\sqrt{\\frac{3kT}{m}}.$$

They stand in fixed ratios, $v_p : \\bar v : v_{\\text{rms}} = 1 : 1.128 : 1.225$, whatever the gas or temperature, so any one gives the others. The average speed exceeds the most probable because the distribution is skewed: the tail toward high speeds pulls the average up, and squaring before averaging pulls $v_{\\text{rms}}$ further.

> **Watch out.** The ratio of two speeds is the square root of the ratio of their coefficients, $2$, $\\frac8\\pi$ and $3$.`,
    `三种速率概括了麦克斯韦分布：

$$v_p = \\sqrt{\\frac{2kT}{m}},\\qquad \\bar v = \\sqrt{\\frac{8kT}{\\pi m}},\\qquad v_{\\text{rms}} = \\sqrt{\\frac{3kT}{m}}.$$

它们之比固定，$v_p : \\bar v : v_{\\text{rms}} = 1 : 1.128 : 1.225$，与气体和温度无关，所以知道一个就知道其余。平均速率大于最概然速率是因为分布是偏斜的：伸向高速的尾巴把平均值拉高，而先平方再平均把 $v_{\\text{rms}}$ 拉得更高。

> **注意。** 两种速率之比是它们系数 $2$、$\\frac8\\pi$、$3$ 之比的平方根。`,
  ),
  generate(rng) {
    const [gi, v, wi] = rng.cycle(ratioSpeedCases);
    const given = speedKinds[gi];
    const want = speedKinds[wi];
    const ans = v * Math.sqrt(want[3] / given[3]);
    return ask(
      t(
        `The ${given[0]} of the molecules of a gas is $${given[2]} = ${v}\\ \\mathrm{m/s}$. What is their ${want[0]} $${want[2]}$, in m/s?`,
        `某气体分子的${given[1]}为 $${given[2]} = ${v}\\ \\mathrm{m/s}$。它们的${want[1]} $${want[2]}$ 是多少（m/s）？`,
      ),
      ans,
      "m/s",
      [
        slip(
          v * Math.sqrt(given[3] / want[3]),
          t("The ratio is upside down: check which speed is larger.", "比值颠倒了：检查哪种速率更大。"),
        ),
        slip(v * (want[3] / given[3]), t("Take the square root of the ratio of coefficients.", "要取系数之比的平方根。")),
        slip(v, t("The three speeds differ, by fixed ratios.", "三种速率不同，按固定比例。")),
      ],
      t(
        `Both speeds go as $\\sqrt{\\frac{kT}{m}}$, with coefficients $${s(given[3])}$ and $${s(want[3])}$ under the root, so

$$${want[2]} = ${given[2]}\\sqrt{\\frac{${s(want[3])}}{${s(given[3])}}} = ${v} \\times ${s(Math.sqrt(want[3] / given[3]), 4)} \\approx ${sq(ans, "m/s")}.$$

**Check.** The order is $v_p < \\bar v < v_{\\text{rms}}$, and the answer fits it. ✓`,
        `两种速率都正比于 $\\sqrt{\\frac{kT}{m}}$，根号下系数为 $${s(given[3])}$ 和 $${s(want[3])}$，所以

$$${want[2]} = ${given[2]}\\sqrt{\\frac{${s(want[3])}}{${s(given[3])}}} = ${v} \\times ${s(Math.sqrt(want[3] / given[3]), 4)} \\approx ${sq(ans, "m/s")}.$$

**检验。** 次序为 $v_p < \\bar v < v_{\\text{rms}}$，答案与之相符。✓`,
      ),
    );
  },
};

/** bandCases are a gas (English and Chinese names), its mass number, a temperature in K, a speed in m/s and a narrow band width in m/s. */
const bandCases: readonly (readonly [string, string, number, number, number, number])[] = [
  ["nitrogen", "氮气", 28, 300, 400, 10],
  ["nitrogen", "氮气", 28, 300, 1000, 10],
  ["oxygen", "氧气", 32, 300, 200, 5],
  ["helium", "氦气", 4, 300, 1500, 20],
  ["hydrogen", "氢气", 2, 300, 3000, 50],
  ["argon", "氩气", 40, 300, 350, 10],
  ["nitrogen", "氮气", 28, 77, 200, 5],
  ["helium", "氦气", 4, 4, 100, 2],
  ["oxygen", "氧气", 32, 1000, 1200, 20],
  ["xenon", "氙气", 131, 300, 300, 5],
  ["nitrogen", "氮气", 28, 300, 1500, 10],
  ["neon", "氖气", 20, 500, 800, 10],
];

const bandKP: KnowledgePointDef = {
  id: "fraction-of-molecules-in-a-speed-range",
  title: t("Molecules in a range of speeds", "某速率范围内的分子"),
  explanation: t(
    `$D(v)$ is a probability **per unit speed**: the fraction of molecules with speeds between $v_1$ and $v_2$ is the area $\\int_{v_1}^{v_2}D(v)\\,dv$. For a narrow band of width $\\Delta v$ around $v$, it is close to

$$D(v)\\,\\Delta v = 4\\pi\\left(\\frac{m}{2\\pi kT}\\right)^{3/2}v^2e^{-mv^2/2kT}\\,\\Delta v.$$

Few molecules are much faster than $v_p$, because the exponential falls so steeply: at three times $v_p$ the factor $e^{-9}$ leaves only a trace. That tail still matters: it is the fastest molecules that escape from a planet's atmosphere or start a chemical reaction.

> **Watch out.** Keep the $4\\pi v^2$, and multiply by the width $\\Delta v$ to get a fraction.`,
    `$D(v)$ 是**单位速率**的概率：速率在 $v_1$ 与 $v_2$ 之间的分子所占比例是面积 $\\int_{v_1}^{v_2}D(v)\\,dv$。对 $v$ 附近宽为 $\\Delta v$ 的窄带，它接近

$$D(v)\\,\\Delta v = 4\\pi\\left(\\frac{m}{2\\pi kT}\\right)^{3/2}v^2e^{-mv^2/2kT}\\,\\Delta v.$$

比 $v_p$ 快得多的分子很少，因为指数下降得很陡：在 $v_p$ 的三倍处，因子 $e^{-9}$ 只剩一点点。这条尾巴依然重要：正是最快的分子逃离行星大气，或引发化学反应。

> **注意。** 不要漏掉 $4\\pi v^2$，并且要乘以宽度 $\\Delta v$ 才是比例。`,
  ),
  generate(rng) {
    const [en, zh, A, T, v, dv] = rng.cycle(bandCases);
    const m = A * u;
    const F = maxwellD(v, m, T) * dv * 100;
    const pre = (m / (2 * Math.PI * kB * T)) ** 1.5;
    const ex = Math.exp((-m * v * v) / (2 * kB * T));
    return ask(
      t(
        `In ${en} (mass number $${A}$) at $${T}\\ \\mathrm{K}$, what percentage of the molecules have speeds between $${v}$ and $${v + dv}\\ \\mathrm{m/s}$? Treat the band as narrow. (${kTex}, ${uTex}.)`,
        `在 $${T}\\ \\mathrm{K}$ 的${zh}（质量数 $${A}$）中，速率在 $${v}$ 与 $${v + dv}\\ \\mathrm{m/s}$ 之间的分子占百分之几？把这个范围看作窄带。（${kTex}，${uTex}。）`,
      ),
      F,
      "%",
      [
        slip(pre * ex * dv * 100, t("Include the $4\\pi v^2$ of the shell in velocity space.", "要包括速度空间中球壳的 $4\\pi v^2$。")),
        slip(maxwellD(v, m, T) * 100, t("Multiply by the width $\\Delta v$.", "要乘以宽度 $\\Delta v$。")),
        slip(
          4 * Math.PI * pre * v * v * Math.exp((-m * v * v) / (kB * T)) * dv * 100,
          t("The exponent is $-\\frac{mv^2}{2kT}$: kinetic energy over $kT$.", "指数是 $-\\frac{mv^2}{2kT}$：动能除以 $kT$。"),
        ),
      ],
      t(
        `With $m = ${sq(m, "kg")}$: $\\left(\\frac{m}{2\\pi kT}\\right)^{3/2} = ${s(pre)}\\ \\mathrm{s^3/m^3}$, $\\frac{mv^2}{2kT} = ${s((m * v * v) / (2 * kB * T))}$, so

$$D(v)\\,\\Delta v = 4\\pi \\times ${s(pre)} \\times ${v}^2 \\times e^{-${s((m * v * v) / (2 * kB * T))}} \\times ${dv} \\approx ${s(F / 100)} = ${sq(F, "%")}.$$

**Check.** The most probable speed is $${sq(Math.sqrt((2 * kB * T) / m), "m/s")}$; ${v > 2 * Math.sqrt((2 * kB * T) / m) ? "this band lies far out in the tail, so it holds very few molecules" : "this band lies near the peak, so it holds a fair share"}. ✓`,
        `由 $m = ${sq(m, "kg")}$：$\\left(\\frac{m}{2\\pi kT}\\right)^{3/2} = ${s(pre)}\\ \\mathrm{s^3/m^3}$，$\\frac{mv^2}{2kT} = ${s((m * v * v) / (2 * kB * T))}$，所以

$$D(v)\\,\\Delta v = 4\\pi \\times ${s(pre)} \\times ${v}^2 \\times e^{-${s((m * v * v) / (2 * kB * T))}} \\times ${dv} \\approx ${s(F / 100)} = ${sq(F, "%")}.$$

**检验。** 最概然速率为 $${sq(Math.sqrt((2 * kB * T) / m), "m/s")}$；${v > 2 * Math.sqrt((2 * kB * T) / m) ? "这个范围远在尾部，所以分子极少" : "这个范围靠近峰，所以分子占相当份额"}。✓`,
      ),
    );
  },
};

/** maxwellDistribution is the topic of the Maxwell speed distribution derived from the Boltzmann factor. */
export const maxwellDistribution: TopicDef = {
  id: "maxwell-speed-distribution",
  title: t("The Maxwell speed distribution", "麦克斯韦速率分布"),
  summary: t(
    "D(v) from the Boltzmann factor and the shell 4πv²; v_p, v̄ and v_rms and their fixed ratios; the fraction of molecules in a range of speeds.",
    "由玻尔兹曼因子和球壳 4πv² 得到 D(v)；v_p、v̄、v_rms 及其固定比例；某速率范围内的分子比例。",
  ),
  strand: "thermal",
  prerequisites: ["boltzmann-factor-and-partition-function"],
  encompasses: [],
  intro: t(
    `Kinetic theory gave the rms speed of gas molecules. But molecules do not all move at that speed: some are nearly at rest, some several times faster.

The Boltzmann factor gives the whole distribution. Combined with the number of velocity directions that give each speed, it yields Maxwell's distribution of 1860.

From it come the most probable, average and rms speeds, and the share of molecules fast enough to escape or react.`,
    `分子动理论给出了气体分子的方均根速率。但分子并不都以这个速率运动：有的几乎静止，有的快好几倍。

玻尔兹曼因子给出整个分布。再结合给出每个速率的速度方向数，就得到麦克斯韦 1860 年的分布。

由它得出最概然速率、平均速率和方均根速率，以及快到足以逃逸或反应的分子所占份额。`,
  ),
  knowledgePoints: [vpKP, ratioSpeedKP, bandKP],
};

// Helmholtz and Gibbs free energies

/** workCases are a process at fixed temperature: the energy change in kJ, the entropy change in J/K and the temperature in K. */
const workCases: readonly (readonly [number, number, number])[] = [
  [-100, 50, 300],
  [-50, -20, 300],
  [-200, 100, 400],
  [-80, -60, 350],
  [-10, 5, 273],
  [-150, -200, 298],
  [-30, 40, 500],
  [-500, 300, 1000],
  [-20, -10, 310],
  [-60, 80, 250],
  [-250, -150, 600],
  [-5, 2, 77],
];

const workKP: KnowledgePointDef = {
  id: "helmholtz-free-energy-and-work",
  title: t("Helmholtz free energy and available work", "亥姆霍兹自由能与可用功"),
  explanation: t(
    `For a system held at temperature $T$ by its surroundings, the **Helmholtz free energy**

$$F = U - TS$$

is the energy that can be taken out as work. In a change at constant $T$, the system may take heat $T\\,\\Delta S$ from the surroundings at no entropy cost, so the most work it can do is

$$W_{\\max} = -\\Delta F = -\\Delta U + T\\,\\Delta S.$$

If its entropy falls, it must give out heat $T\\,|\\Delta S|$, and less than $-\\Delta U$ is available. At fixed $T$ and $V$, a system tends toward lower $F$.

> **Watch out.** $W_{\\max} = -\\Delta U + T\\,\\Delta S$: an entropy **increase** adds to the work.`,
    `对由环境维持在温度 $T$ 的系统，**亥姆霍兹自由能**

$$F = U - TS$$

是能以功的形式取出的能量。在 $T$ 不变的变化中，系统可以无熵代价地从环境吸收热量 $T\\,\\Delta S$，所以它最多能做的功为

$$W_{\\max} = -\\Delta F = -\\Delta U + T\\,\\Delta S.$$

如果它的熵减少，就必须放出热量 $T\\,|\\Delta S|$，可用的功少于 $-\\Delta U$。在 $T$ 和 $V$ 固定时，系统趋向 $F$ 较低的态。

> **注意。** $W_{\\max} = -\\Delta U + T\\,\\Delta S$：熵**增加**使功增加。`,
  ),
  generate(rng) {
    const [dU, dS, T] = rng.cycle(workCases);
    const W = -dU + (T * dS) / 1000;
    return ask(
      t(
        `In a process at a constant $${T}\\ \\mathrm{K}$, a system's energy changes by $${dU}\\ \\mathrm{kJ}$ and its entropy by $${dS}\\ \\mathrm{J/K}$. What is the most work it can do, in kJ?`,
        `在恒温 $${T}\\ \\mathrm{K}$ 的过程中，某系统的能量变化 $${dU}\\ \\mathrm{kJ}$，熵变化 $${dS}\\ \\mathrm{J/K}$。它最多能做多少功（kJ）？`,
      ),
      W,
      "kJ",
      [
        slip(-dU, t("The entropy change also counts: add $T\\,\\Delta S$.", "熵变也要计入：加上 $T\\,\\Delta S$。")),
        slip(
          -dU - (T * dS) / 1000,
          t(
            "An entropy increase lets the system draw heat in: add $T\\,\\Delta S$, do not subtract it.",
            "熵增加使系统能吸收热量：要加上 $T\\,\\Delta S$，不是减去。",
          ),
        ),
        slip(-dU + T * dS, t("$T\\,\\Delta S$ is in joules: divide by $1000$ for kJ.", "$T\\,\\Delta S$ 以焦耳计：除以 $1000$ 化为 kJ。")),
      ],
      t(
        `Here $T\\,\\Delta S = ${T} \\times ${dS} = ${s((T * dS) / 1000)}\\ \\mathrm{kJ}$, so

$$W_{\\max} = -\\Delta F = -\\Delta U + T\\,\\Delta S = ${-dU} + (${s((T * dS) / 1000)}) \\approx ${sq(W, "kJ")}.$$

**Check.** ${dS > 0 ? "The entropy rises, so heat flows in and more than $-\\Delta U$ is available." : "The entropy falls, so some energy must leave as heat and less than $-\\Delta U$ is available."} ✓`,
        `这里 $T\\,\\Delta S = ${T} \\times ${dS} = ${s((T * dS) / 1000)}\\ \\mathrm{kJ}$，所以

$$W_{\\max} = -\\Delta F = -\\Delta U + T\\,\\Delta S = ${-dU} + (${s((T * dS) / 1000)}) \\approx ${sq(W, "kJ")}.$$

**检验。** ${dS > 0 ? "熵增加，热量流入，可用功多于 $-\\Delta U$。" : "熵减少，部分能量必须以热的形式离开，可用功少于 $-\\Delta U$。"} ✓`,
      ),
    );
  },
};

/** gibbsCases are a reaction (English and Chinese), its enthalpy change in kJ, its entropy change in J/K and a temperature in K. */
const gibbsCases: readonly (readonly [string, string, number, number, number])[] = [
  ["$\\mathrm{H_2 + \\frac12O_2 \\to H_2O}$ (liquid)", "$\\mathrm{H_2 + \\frac12O_2 \\to H_2O}$（液态）", -285.8, -163.3, 298],
  ["$\\mathrm{N_2 + 3H_2 \\to 2NH_3}$", "$\\mathrm{N_2 + 3H_2 \\to 2NH_3}$", -92.2, -198.7, 298],
  ["$\\mathrm{N_2 + 3H_2 \\to 2NH_3}$", "$\\mathrm{N_2 + 3H_2 \\to 2NH_3}$", -92.2, -198.7, 700],
  ["one mole of ice melting", "一摩尔冰熔化", 6.01, 22.0, 263],
  ["one mole of ice melting", "一摩尔冰熔化", 6.01, 22.0, 283],
  ["$\\mathrm{CaCO_3 \\to CaO + CO_2}$", "$\\mathrm{CaCO_3 \\to CaO + CO_2}$", 178.3, 160.6, 298],
  ["$\\mathrm{CaCO_3 \\to CaO + CO_2}$", "$\\mathrm{CaCO_3 \\to CaO + CO_2}$", 178.3, 160.6, 1200],
  ["$\\mathrm{CH_4 + 2O_2 \\to CO_2 + 2H_2O}$ (liquid)", "$\\mathrm{CH_4 + 2O_2 \\to CO_2 + 2H_2O}$（液态）", -890.4, -242.8, 298],
  ["$\\mathrm{N_2 + O_2 \\to 2NO}$", "$\\mathrm{N_2 + O_2 \\to 2NO}$", 180.5, 24.8, 298],
  ["$\\mathrm{N_2 + O_2 \\to 2NO}$", "$\\mathrm{N_2 + O_2 \\to 2NO}$", 180.5, 24.8, 3000],
  ["$\\mathrm{H_2 + Cl_2 \\to 2HCl}$", "$\\mathrm{H_2 + Cl_2 \\to 2HCl}$", -184.6, 20.0, 298],
  ["one mole of water boiling", "一摩尔水沸腾", 40.7, 109.0, 350],
];

const gibbsKP: KnowledgePointDef = {
  id: "gibbs-free-energy-of-a-reaction",
  title: t("Gibbs free energy", "吉布斯自由能"),
  explanation: t(
    `Most chemistry happens at constant temperature **and pressure**. Then the system must also push the atmosphere aside, and the useful quantity is the **Gibbs free energy**

$$G = U - TS + PV = H - TS,\\qquad \\Delta G = \\Delta H - T\\,\\Delta S.$$

At fixed $T$ and $P$ a system tends toward lower $G$: a reaction runs on its own only if $\\Delta G < 0$, and $-\\Delta G$ is the most non-expansion work, such as electrical work, it can give. A reaction that absorbs heat, $\\Delta H > 0$, can still go if it raises the entropy enough and $T$ is high enough.

> **Watch out.** Tables give $\\Delta H$ in kJ and $\\Delta S$ in J/K: convert before subtracting.`,
    `大多数化学过程在恒温**恒压**下发生。这时系统还必须推开大气，有用的量是**吉布斯自由能**

$$G = U - TS + PV = H - TS,\\qquad \\Delta G = \\Delta H - T\\,\\Delta S.$$

在 $T$ 和 $P$ 固定时，系统趋向 $G$ 较低的态：只有当 $\\Delta G < 0$ 时反应才自发进行，而 $-\\Delta G$ 是它能给出的最大非体积功，例如电功。吸热反应 $\\Delta H > 0$ 如果使熵增加得足够多、$T$ 足够高，仍然可以进行。

> **注意。** 表中 $\\Delta H$ 以 kJ 计，$\\Delta S$ 以 J/K 计：相减前要换算。`,
  ),
  generate(rng) {
    const [en, zh, dH, dS, T] = rng.cycle(gibbsCases);
    const dG = dH - (T * dS) / 1000;
    return ask(
      t(
        `For ${en}, $\\Delta H = ${dH}\\ \\mathrm{kJ}$ and $\\Delta S = ${dS}\\ \\mathrm{J/K}$. Taking these as fixed, what is $\\Delta G$ at $${T}\\ \\mathrm{K}$, in kJ?`,
        `对于${zh}，$\\Delta H = ${dH}\\ \\mathrm{kJ}$，$\\Delta S = ${dS}\\ \\mathrm{J/K}$。把它们看作不变，$${T}\\ \\mathrm{K}$ 时 $\\Delta G$ 是多少（kJ）？`,
      ),
      dG,
      "kJ",
      [
        slip(
          dH + (T * dS) / 1000,
          t(
            "Subtract $T\\,\\Delta S$: $\\Delta G = \\Delta H - T\\,\\Delta S$.",
            "要减去 $T\\,\\Delta S$：$\\Delta G = \\Delta H - T\\,\\Delta S$。",
          ),
        ),
        slip(
          dH - T * dS,
          t(
            "$\\Delta S$ is in J/K: divide $T\\,\\Delta S$ by $1000$ for kJ.",
            "$\\Delta S$ 以 J/K 计：$T\\,\\Delta S$ 要除以 $1000$ 化为 kJ。",
          ),
        ),
        slip(dH, t("The entropy term matters, especially at high temperature.", "熵项有影响，尤其是在高温下。")),
      ],
      t(
        `With $T\\,\\Delta S = ${T} \\times ${dS} = ${s(T * dS)}\\ \\mathrm{J} = ${s((T * dS) / 1000)}\\ \\mathrm{kJ}$,

$$\\Delta G = \\Delta H - T\\,\\Delta S = ${dH} - (${s((T * dS) / 1000)}) \\approx ${sq(dG, "kJ")}.$$

**Check.** $\\Delta G ${dG < 0 ? "< 0" : "> 0"}$, so at this temperature the change ${dG < 0 ? "runs on its own" : "does not run on its own"}. ✓`,
        `由 $T\\,\\Delta S = ${T} \\times ${dS} = ${s(T * dS)}\\ \\mathrm{J} = ${s((T * dS) / 1000)}\\ \\mathrm{kJ}$，

$$\\Delta G = \\Delta H - T\\,\\Delta S = ${dH} - (${s((T * dS) / 1000)}) \\approx ${sq(dG, "kJ")}.$$

**检验。** $\\Delta G ${dG < 0 ? "< 0" : "> 0"}$，所以在这个温度下这个变化${dG < 0 ? "自发进行" : "不自发进行"}。✓`,
      ),
    );
  },
};

/** freeCases are an energy gap of a two-level molecule in meV and a temperature in K. */
const freeCases: readonly (readonly [number, number])[] = [
  [10, 300],
  [25, 300],
  [50, 300],
  [5, 77],
  [20, 100],
  [1, 10],
  [1, 4],
  [100, 1000],
  [30, 500],
  [8, 50],
  [3, 20],
  [15, 300],
];

const freeKP: KnowledgePointDef = {
  id: "free-energy-from-the-partition-function",
  title: t("Free energy from the partition function", "由配分函数求自由能"),
  explanation: t(
    `The partition function and the free energy are one and the same information:

$$F = -kT\\ln Z.$$

From $F$ everything else follows by differentiating: $S = -\\frac{\\partial F}{\\partial T}$, $P = -\\frac{\\partial F}{\\partial V}$, $\\mu = \\frac{\\partial F}{\\partial N}$. So statistical mechanics needs only $Z$: compute it from the energy levels, take its logarithm, and the thermodynamics comes out. For a system that is almost surely in its ground state, $Z \\approx 1$ and $F \\approx 0$, with energies measured from that state.

> **Watch out.** The sign is negative, and it is the natural logarithm of $Z$.`,
    `配分函数和自由能是同一信息：

$$F = -kT\\ln Z.$$

由 $F$ 求导就得到其余一切：$S = -\\frac{\\partial F}{\\partial T}$，$P = -\\frac{\\partial F}{\\partial V}$，$\\mu = \\frac{\\partial F}{\\partial N}$。所以统计力学只需要 $Z$：由能级算出它，取对数，热力学就出来了。对几乎必定处在基态的系统，$Z \\approx 1$，$F \\approx 0$，能量从该态算起。

> **注意。** 符号为负，并且是 $Z$ 的自然对数。`,
  ),
  generate(rng) {
    const [eps, T] = rng.cycle(freeCases);
    const kT = kEv * T * 1000;
    const Z = 1 + Math.exp(-eps / kT);
    const F = -kT * Math.log(Z);
    return ask(
      t(
        `A molecule has two states, at $0$ and $\\varepsilon = ${eps}\\ \\mathrm{meV}$. What is its Helmholtz free energy at $${T}\\ \\mathrm{K}$, in meV? (${kEvTex}.)`,
        `某分子有能量为 $0$ 和 $\\varepsilon = ${eps}\\ \\mathrm{meV}$ 的两个态。它在 $${T}\\ \\mathrm{K}$ 时的亥姆霍兹自由能是多少（meV）？（${kEvTex}。）`,
      ),
      F,
      "meV",
      [
        slip(-F, t("$F = -kT\\ln Z$: the sign is negative.", "$F = -kT\\ln Z$：符号为负。")),
        slip(-kT * Math.log10(Z), t("Use the natural logarithm.", "要用自然对数。")),
        slip(-kT * Z, t("Take the logarithm of $Z$.", "要取 $Z$ 的对数。")),
      ],
      t(
        `Here $kT = ${sq(kT, "meV")}$ and $Z = 1 + e^{-\\varepsilon/kT} = 1 + e^{-${s(eps / kT)}} \\approx ${s(Z, 4)}$, so

$$F = -kT\\ln Z = -${s(kT)} \\times \\ln ${s(Z, 4)} \\approx ${sq(F, "meV")}.$$

**Check.** $F$ is negative and smaller in size than $kT\\ln 2 = ${sq(kT * Math.LN2, "meV")}$, its value if both states had the same energy. ✓`,
        `这里 $kT = ${sq(kT, "meV")}$，$Z = 1 + e^{-\\varepsilon/kT} = 1 + e^{-${s(eps / kT)}} \\approx ${s(Z, 4)}$，所以

$$F = -kT\\ln Z = -${s(kT)} \\times \\ln ${s(Z, 4)} \\approx ${sq(F, "meV")}.$$

**检验。** $F$ 为负，大小小于 $kT\\ln 2 = ${sq(kT * Math.LN2, "meV")}$，那是两个态能量相同时的值。✓`,
      ),
    );
  },
};

/** freeEnergies is the topic of the Helmholtz and Gibbs free energies and their link to the partition function. */
export const freeEnergies: TopicDef = {
  id: "helmholtz-and-gibbs-free-energies",
  title: t("Helmholtz and Gibbs free energies", "亥姆霍兹自由能与吉布斯自由能"),
  summary: t(
    "F = U − TS and the most work at fixed T; G = H − TS and whether a reaction runs; F = −kT ln Z.",
    "F = U − TS 与恒温下的最大功；G = H − TS 与反应能否进行；F = −kT ln Z。",
  ),
  strand: "thermal",
  prerequisites: ["average-energy-and-equipartition", "pressure-and-chemical-potential"],
  encompasses: [],
  intro: t(
    `An isolated system moves toward greater entropy. But a test tube on a bench, or a battery, sits at the temperature and pressure of its surroundings, and exchanges heat with them.

For such systems the free energies combine energy and entropy into one quantity that always decreases: Helmholtz's $F$ at fixed volume, Gibbs's $G$ at fixed pressure.

They say how much work can be had and which reactions will run, and statistical mechanics gives $F$ directly from the partition function.`,
    `孤立系统趋向更大的熵。但实验台上的试管或一块电池，处在环境的温度和压强下，并与环境交换热量。

对这样的系统，自由能把能量和熵合成一个总在减小的量：体积固定时用亥姆霍兹的 $F$，压强固定时用吉布斯的 $G$。

它们说明能得到多少功、哪些反应会进行，而统计力学直接由配分函数给出 $F$。`,
  ),
  knowledgePoints: [workKP, gibbsKP, freeKP],
};

// Quantum statistics: the Fermi–Dirac and Bose–Einstein distributions

/** occupancyFigure plots the Fermi–Dirac, Bose–Einstein and Boltzmann occupancies against (ε − μ)/kT. */
const occupancyFigure = fig(
  graph({ xMax: 4, xStep: 0.5, yMin: 0, yMax: 2, yStep: 0.5, xName: "(ε − μ)/kT", yName: "n̄", xLabelEvery: 2 }, [
    { kind: "line", points: curve((x) => 1 / (Math.exp(x) + 1), 0, 4), accent: true },
    { kind: "line", points: curve((x) => 1 / Math.expm1(x), Math.log(1.5), 4), tone: "result" },
    { kind: "line", points: curve((x) => Math.exp(-x), 0, 4), dashed: true },
    { kind: "label", at: [0.55, 1.75], text: "BE", dir: "e" },
    { kind: "label", at: [0.15, 1], text: "MB", dir: "ne" },
    { kind: "label", at: [1, 0.25], text: "FD", dir: "sw" },
  ]),
  "Average occupancy of a state against (ε − μ)/kT: the Bose–Einstein curve rises without limit as ε approaches μ, the Boltzmann curve starts at 1, and the Fermi–Dirac curve starts at one half; all three merge when ε − μ is several kT.",
  "一个态的平均占据数随 (ε − μ)/kT 的变化：ε 接近 μ 时玻色–爱因斯坦曲线无限上升，玻尔兹曼曲线从 1 开始，费米–狄拉克曲线从二分之一开始；当 ε − μ 为若干个 kT 时三者重合。",
);

/** fdCases are ε − μ in meV and a temperature in K. */
const fdCases: readonly (readonly [number, number])[] = [
  [50, 300],
  [-50, 300],
  [100, 300],
  [-25, 300],
  [10, 300],
  [200, 1000],
  [-100, 1000],
  [5, 77],
  [-5, 77],
  [30, 500],
  [0.5, 4],
  [-0.2, 4],
];

const fdKP: KnowledgePointDef = {
  id: "fermi-dirac-distribution",
  title: t("The Fermi–Dirac distribution", "费米–狄拉克分布"),
  explanation: t(
    `Treat a single-particle state of energy $\\varepsilon$ as a system that can hold $n$ particles, in contact with a reservoir of temperature $T$ and chemical potential $\\mu$; each occupancy has the **Gibbs factor** $e^{-n(\\varepsilon - \\mu)/kT}$. **Fermions**, such as electrons, obey the exclusion principle, so $n = 0$ or $1$, and the average occupancy is

$$\\bar n_{\\text{FD}} = \\frac{1}{e^{(\\varepsilon - \\mu)/kT} + 1}.$$

It is $\\frac12$ at $\\varepsilon = \\mu$, near $1$ for states well below $\\mu$ and near $0$ for states well above; the change happens over a few $kT$.

{{figure 0}}

> **Watch out.** $+1$ in the denominator for fermions; $\\bar n$ can never exceed $1$.`,
    `把能量为 $\\varepsilon$ 的单粒子态看作一个能容纳 $n$ 个粒子的系统，与温度为 $T$、化学势为 $\\mu$ 的热库接触；每种占据都有**吉布斯因子** $e^{-n(\\varepsilon - \\mu)/kT}$。电子这样的**费米子**服从不相容原理，所以 $n = 0$ 或 $1$，平均占据数为

$$\\bar n_{\\text{FD}} = \\frac{1}{e^{(\\varepsilon - \\mu)/kT} + 1}.$$

在 $\\varepsilon = \\mu$ 处为 $\\frac12$，对远低于 $\\mu$ 的态接近 $1$，对远高于 $\\mu$ 的态接近 $0$；变化发生在几个 $kT$ 的范围内。

{{figure 0}}

> **注意。** 费米子的分母中是 $+1$；$\\bar n$ 永远不超过 $1$。`,
  ),
  figures: [occupancyFigure],
  generate(rng) {
    const [d, T] = rng.cycle(fdCases);
    const x = d / 1000 / (kEv * T);
    const n = 100 / (Math.exp(x) + 1);
    const above = d > 0;
    return ask(
      t(
        `In a metal at $${T}\\ \\mathrm{K}$, a state for electrons lies $${Math.abs(d)}\\ \\mathrm{meV}$ ${above ? "above" : "below"} the chemical potential. What is the probability that it is occupied, in percent? (${kEvTex}.)`,
        `在 $${T}\\ \\mathrm{K}$ 的金属中，某电子态比化学势${above ? "高" : "低"} $${Math.abs(d)}\\ \\mathrm{meV}$。它被占据的概率是百分之几？（${kEvTex}。）`,
      ),
      n,
      "%",
      [
        slip(
          100 * Math.exp(-x),
          t(
            "Electrons are fermions: the denominator is $e^{(\\varepsilon - \\mu)/kT} + 1$.",
            "电子是费米子：分母是 $e^{(\\varepsilon - \\mu)/kT} + 1$。",
          ),
        ),
        slip(100 - n, t("That is the probability that the state is empty.", "那是这个态空着的概率。")),
        ...(above
          ? [slip(100 / Math.expm1(x), t("The $-1$ is for bosons; electrons take $+1$.", "$-1$ 是玻色子的；电子用 $+1$。"))]
          : [
              slip(
                100 / (1 + Math.exp(x / 2)),
                t(
                  "The exponent is $\\frac{\\varepsilon - \\mu}{kT}$, with no factor of a half.",
                  "指数是 $\\frac{\\varepsilon - \\mu}{kT}$，没有一半的因子。",
                ),
              ),
            ]),
      ],
      t(
        `Here $\\frac{\\varepsilon - \\mu}{kT} = \\frac{${s(d / 1000)}}{8.62 \\times 10^{-5} \\times ${T}} \\approx ${s(x)}$, so

$$\\bar n_{\\text{FD}} = \\frac{1}{e^{${s(x)}} + 1} \\approx ${sq(n, "%")}.$$

**Check.** The state lies ${above ? "above" : "below"} $\\mu$, so it is ${above ? "less" : "more"} than half occupied. ✓`,
        `这里 $\\frac{\\varepsilon - \\mu}{kT} = \\frac{${s(d / 1000)}}{8.62 \\times 10^{-5} \\times ${T}} \\approx ${s(x)}$，所以

$$\\bar n_{\\text{FD}} = \\frac{1}{e^{${s(x)}} + 1} \\approx ${sq(n, "%")}.$$

**检验。** 这个态${above ? "高于" : "低于"} $\\mu$，所以占据概率${above ? "小于" : "大于"}一半。✓`,
      ),
    );
  },
};

/** beCases are ε − μ in meV and a temperature in K, with ε > μ. */
const beCases: readonly (readonly [number, number])[] = [
  [5, 300],
  [25, 300],
  [100, 300],
  [1, 300],
  [0.1, 4],
  [2, 77],
  [50, 1000],
  [0.01, 1],
  [10, 100],
  [0.5, 20],
  [200, 600],
  [0.05, 0.5],
];

const beKP: KnowledgePointDef = {
  id: "bose-einstein-distribution",
  title: t("The Bose–Einstein distribution", "玻色–爱因斯坦分布"),
  explanation: t(
    `**Bosons**, such as photons and helium-4 atoms, may crowd any number into one state, $n = 0, 1, 2, \\ldots$ Summing the Gibbs factors as a geometric series gives

$$\\bar n_{\\text{BE}} = \\frac{1}{e^{(\\varepsilon - \\mu)/kT} - 1},$$

which needs $\\varepsilon > \\mu$ for every state. When $\\varepsilon - \\mu$ is small next to $kT$, $\\bar n$ is large, about $\\frac{kT}{\\varepsilon - \\mu}$: bosons pile into the lowest states, which at very low temperature becomes **Bose–Einstein condensation**. When $\\varepsilon - \\mu \\gg kT$, both quantum distributions approach the Boltzmann value $e^{-(\\varepsilon - \\mu)/kT}$.

> **Watch out.** $-1$ in the denominator for bosons; the occupancy can be much larger than $1$.`,
    `光子、氦-4 原子这样的**玻色子**可以有任意多个挤在同一个态，$n = 0, 1, 2, \\ldots$ 把吉布斯因子作为几何级数求和，得

$$\\bar n_{\\text{BE}} = \\frac{1}{e^{(\\varepsilon - \\mu)/kT} - 1},$$

这要求每个态都有 $\\varepsilon > \\mu$。当 $\\varepsilon - \\mu$ 比 $kT$ 小时，$\\bar n$ 很大，约为 $\\frac{kT}{\\varepsilon - \\mu}$：玻色子挤进最低的态，在极低温下成为**玻色–爱因斯坦凝聚**。当 $\\varepsilon - \\mu \\gg kT$ 时，两种量子分布都趋于玻尔兹曼值 $e^{-(\\varepsilon - \\mu)/kT}$。

> **注意。** 玻色子的分母中是 $-1$；占据数可以远大于 $1$。`,
  ),
  generate(rng) {
    const [d, T] = rng.cycle(beCases);
    const x = d / 1000 / (kEv * T);
    const n = 1 / Math.expm1(x);
    return ask(
      t(
        `A state for bosons lies $${d}\\ \\mathrm{meV}$ above the chemical potential, at $${T}\\ \\mathrm{K}$. What is its average occupancy? (${kEvTex}.)`,
        `某玻色子态比化学势高 $${d}\\ \\mathrm{meV}$，温度为 $${T}\\ \\mathrm{K}$。它的平均占据数是多少？（${kEvTex}。）`,
      ),
      n,
      "",
      [
        slip(1 / (Math.exp(x) + 1), t("That is for fermions; bosons take $-1$.", "那是费米子的；玻色子用 $-1$。")),
        slip(
          Math.exp(-x),
          t("The Boltzmann value holds only when $\\varepsilon - \\mu \\gg kT$.", "玻尔兹曼值只在 $\\varepsilon - \\mu \\gg kT$ 时成立。"),
        ),
        slip(
          Math.expm1(x),
          t(
            "Take the reciprocal: $\\bar n = \\frac{1}{e^{(\\varepsilon - \\mu)/kT} - 1}$.",
            "要取倒数：$\\bar n = \\frac{1}{e^{(\\varepsilon - \\mu)/kT} - 1}$。",
          ),
        ),
      ],
      t(
        `Here $\\frac{\\varepsilon - \\mu}{kT} = \\frac{${s(d / 1000)}}{8.62 \\times 10^{-5} \\times ${T}} \\approx ${s(x)}$, so

$$\\bar n_{\\text{BE}} = \\frac{1}{e^{${s(x)}} - 1} \\approx ${s(n)}.$$

**Check.** ${x < 0.3 ? `With $\\varepsilon - \\mu \\ll kT$, $\\bar n \\approx \\frac{kT}{\\varepsilon - \\mu} = ${s(1 / x)}$: many bosons share the state.` : x > 3 ? "With $\\varepsilon - \\mu \\gg kT$ the result is close to the Boltzmann value." : "The occupancy lies above the Boltzmann value, as for all bosons."} ✓`,
        `这里 $\\frac{\\varepsilon - \\mu}{kT} = \\frac{${s(d / 1000)}}{8.62 \\times 10^{-5} \\times ${T}} \\approx ${s(x)}$，所以

$$\\bar n_{\\text{BE}} = \\frac{1}{e^{${s(x)}} - 1} \\approx ${s(n)}.$$

**检验。** ${x < 0.3 ? `$\\varepsilon - \\mu \\ll kT$ 时 $\\bar n \\approx \\frac{kT}{\\varepsilon - \\mu} = ${s(1 / x)}$：许多玻色子共享这个态。` : x > 3 ? "$\\varepsilon - \\mu \\gg kT$ 时结果接近玻尔兹曼值。" : "占据数高于玻尔兹曼值，所有玻色子都是如此。"} ✓`,
      ),
    );
  },
};

/** planckCases are a mode's frequency, as a mantissa and a power of ten in Hz, and a temperature in K. */
const planckCases: readonly (readonly [number, number, number])[] = [
  [1, 14, 5800],
  [5, 14, 5800],
  [1, 11, 2.73],
  [1.6, 11, 2.73],
  [3, 13, 300],
  [1, 13, 300],
  [6, 14, 3000],
  [1, 10, 300],
  [5, 11, 2.73],
  [2, 14, 1000],
  [1.5, 15, 10000],
  [3, 14, 1500],
];

const planckKP: KnowledgePointDef = {
  id: "photons-in-a-mode",
  title: t("Photons in a mode", "一个模式中的光子"),
  explanation: t(
    `Photons are bosons that can be created and absorbed freely, so their number is not fixed and their chemical potential is $\\mu = 0$. A mode of the electromagnetic field of frequency $f$ holds on average

$$\\bar n_{\\text{Pl}} = \\frac{1}{e^{hf/kT} - 1}$$

photons: the **Planck distribution**. The same holds for sound quanta, phonons, in a solid. Modes with $hf \\ll kT$ hold many photons, about $\\frac{kT}{hf}$, and so energy about $kT$, the classical value; modes with $hf \\gg kT$ are nearly empty. That cut-off is what saves blackbody radiation from the infinite energy classical physics predicts.

> **Watch out.** $\\mu = 0$ for photons, so the exponent is $\\frac{hf}{kT}$, with $h$ and $f$ in hertz.`,
    `光子是可以自由产生和吸收的玻色子，所以它们的数目不固定，化学势 $\\mu = 0$。电磁场中频率为 $f$ 的一个模式平均拥有

$$\\bar n_{\\text{Pl}} = \\frac{1}{e^{hf/kT} - 1}$$

个光子：这就是**普朗克分布**。固体中的声量子即声子也是如此。$hf \\ll kT$ 的模式拥有许多光子，约 $\\frac{kT}{hf}$ 个，因而能量约为 $kT$，即经典值；$hf \\gg kT$ 的模式几乎是空的。正是这个截止使黑体辐射免于经典物理所预言的无穷大能量。

> **注意。** 光子的 $\\mu = 0$，所以指数是 $\\frac{hf}{kT}$，$h$ 与以赫兹计的 $f$ 搭配。`,
  ),
  generate(rng) {
    const [m, p, T] = rng.cycle(planckCases);
    const f = m * 10 ** p;
    const x = (h * f) / (kB * T);
    const n = 1 / Math.expm1(x);
    const fTex = `${m === 1 ? "" : `${m} \\times `}10^{${p}}`;
    return ask(
      t(
        `In blackbody radiation at $${T}\\ \\mathrm{K}$, what is the average number of photons in one mode of frequency $${fTex}\\ \\mathrm{Hz}$? (${hTex}, ${kTex}.)`,
        `在 $${T}\\ \\mathrm{K}$ 的黑体辐射中，频率为 $${fTex}\\ \\mathrm{Hz}$ 的一个模式中平均有多少个光子？（${hTex}，${kTex}。）`,
      ),
      n,
      "",
      [
        slip(
          Math.exp(-x),
          t("Photons are bosons: $\\bar n = \\frac{1}{e^{hf/kT} - 1}$.", "光子是玻色子：$\\bar n = \\frac{1}{e^{hf/kT} - 1}$。"),
        ),
        slip(
          1 / x,
          t(
            "$\\frac{kT}{hf}$ is the classical limit, valid only when $hf \\ll kT$.",
            "$\\frac{kT}{hf}$ 是经典极限，只在 $hf \\ll kT$ 时成立。",
          ),
        ),
        slip(1 / (Math.exp(x) + 1), t("The $+1$ is for fermions.", "$+1$ 是费米子的。")),
      ],
      t(
        `Here $\\frac{hf}{kT} = \\frac{6.63 \\times 10^{-34} \\times ${s(f)}}{1.38 \\times 10^{-23} \\times ${T}} \\approx ${s(x)}$, so

$$\\bar n_{\\text{Pl}} = \\frac{1}{e^{${s(x)}} - 1} \\approx ${s(n)}.$$

**Check.** ${x < 0.3 ? "With $hf \\ll kT$ the mode holds many photons, about $\\frac{kT}{hf}$." : x > 3 ? "With $hf \\gg kT$ the mode is nearly empty." : "With $hf$ comparable to $kT$ the mode holds about one photon or less."} ✓`,
        `这里 $\\frac{hf}{kT} = \\frac{6.63 \\times 10^{-34} \\times ${s(f)}}{1.38 \\times 10^{-23} \\times ${T}} \\approx ${s(x)}$，所以

$$\\bar n_{\\text{Pl}} = \\frac{1}{e^{${s(x)}} - 1} \\approx ${s(n)}.$$

**检验。** ${x < 0.3 ? "$hf \\ll kT$ 时模式中有许多光子，约 $\\frac{kT}{hf}$ 个。" : x > 3 ? "$hf \\gg kT$ 时模式几乎是空的。" : "$hf$ 与 $kT$ 相当时模式中约有一个或更少的光子。"} ✓`,
      ),
    );
  },
};

/** quantumStatistics is the topic of the Fermi–Dirac, Bose–Einstein and Planck distributions. */
export const quantumStatistics: TopicDef = {
  id: "quantum-statistics",
  title: t("Quantum statistics", "量子统计"),
  summary: t(
    "The Gibbs factor; the Fermi–Dirac occupancy 1/(e^{(ε−μ)/kT} + 1) and the Bose–Einstein 1/(e^{(ε−μ)/kT} − 1); photons with μ = 0 and the Planck distribution.",
    "吉布斯因子；费米–狄拉克占据数 1/(e^{(ε−μ)/kT} + 1) 与玻色–爱因斯坦占据数 1/(e^{(ε−μ)/kT} − 1)；μ = 0 的光子与普朗克分布。",
  ),
  strand: "thermal",
  prerequisites: ["boltzmann-factor-and-partition-function", "pressure-and-chemical-potential"],
  encompasses: [],
  intro: t(
    `When particles are packed so closely that their wavelengths overlap, the Boltzmann distribution fails: identical particles cannot be told apart, and how they share states depends on their kind.

Fermions, like electrons, never share a state; bosons, like photons, crowd together. Treating each state as a small system in contact with a reservoir gives the occupancy of each.

These two distributions explain metals and white dwarfs, lasers and superfluids, and the spectrum of every hot body.`,
    `当粒子挤得很近、波长相互重叠时，玻尔兹曼分布就失效了：全同粒子无法区分，它们如何分享态取决于它们的种类。

电子这样的费米子从不共享一个态；光子这样的玻色子挤在一起。把每个态看作与热库接触的小系统，就得到各自的占据数。

这两种分布解释了金属和白矮星、激光和超流体，以及每个热物体的光谱。`,
  ),
  knowledgePoints: [fdKP, beKP, planckKP],
};

// Blackbody radiation from statistics

/** sigma is the Stefan–Boltzmann constant in W/(m²·K⁴), built from k, h and c. */
const sigma = (2 * Math.PI ** 5 * kB ** 4) / (15 * h ** 3 * c ** 2);

/** stefanCases are a body (English and Chinese), its radiating area in m² and its temperature in K. */
const stefanCases: readonly (readonly [string, string, number, number])[] = [
  ["a lamp filament", "灯丝", 5e-5, 3000],
  ["a person's skin", "人的皮肤", 1.8, 306],
  ["a stove plate", "电炉盘", 0.03, 800],
  ["a hot coal", "一块炭火", 0.002, 1100],
  ["a steel ingot", "钢锭", 0.5, 1500],
  ["a teapot", "茶壶", 0.08, 360],
  ["a lamp filament", "灯丝", 2e-5, 2700],
  ["a frozen lake's surface, per square metre", "结冰湖面（每平方米）", 1, 263],
  ["a furnace opening", "炉口", 0.01, 1800],
  ["a radiator", "暖气片", 1.2, 330],
  ["a molten-glass gob", "熔融玻璃块", 0.004, 1400],
  ["a brick wall, per square metre", "砖墙（每平方米）", 1, 290],
];

const stefanKP: KnowledgePointDef = {
  id: "stefan-boltzmann-law-derived",
  title: t("The Stefan–Boltzmann law derived", "斯特藩–玻尔兹曼定律的推导"),
  explanation: t(
    `Summing the energy $hf\\,\\bar n_{\\text{Pl}}$ over all the modes of a box, with $\\frac{8\\pi f^2}{c^3}$ modes per unit volume and frequency, gives the energy density of blackbody radiation, $\\frac UV = \\frac{8\\pi^5(kT)^4}{15(hc)^3}$. The power leaving each square metre of a black surface is $\\frac c4$ times this:

$$\\frac PA = \\sigma T^4,\\qquad \\sigma = \\frac{2\\pi^5k^4}{15h^3c^2} = 5.67 \\times 10^{-8}\\ \\mathrm{W/(m^2 \\cdot K^4)}.$$

Stefan found the $T^4$ in measurements in 1879; statistics explains it and gives $\\sigma$ from $k$, $h$ and $c$. Real surfaces emit a fraction $e$, the emissivity, of this.

> **Watch out.** The fourth power: doubling the temperature multiplies the power by $16$. Use kelvin.`,
    `把能量 $hf\\,\\bar n_{\\text{Pl}}$ 对盒中所有模式求和（单位体积单位频率有 $\\frac{8\\pi f^2}{c^3}$ 个模式），得到黑体辐射的能量密度 $\\frac UV = \\frac{8\\pi^5(kT)^4}{15(hc)^3}$。离开黑色表面每平方米的功率是它的 $\\frac c4$ 倍：

$$\\frac PA = \\sigma T^4,\\qquad \\sigma = \\frac{2\\pi^5k^4}{15h^3c^2} = 5.67 \\times 10^{-8}\\ \\mathrm{W/(m^2 \\cdot K^4)}.$$

斯特藩于 1879 年从测量中发现了 $T^4$；统计学解释了它，并由 $k$、$h$、$c$ 给出 $\\sigma$。实际表面辐射的是其中的一个比例 $e$，即发射率。

> **注意。** 是四次方：温度加倍，功率乘以 $16$。要用开尔文。`,
  ),
  generate(rng) {
    const [en, zh, A, T] = rng.cycle(stefanCases);
    const P = sigma * A * T ** 4;
    return ask(
      t(
        `Treat ${en}, of area $${A}\\ \\mathrm{m^2}$ at $${T}\\ \\mathrm{K}$, as a blackbody. Using $\\sigma = \\frac{2\\pi^5k^4}{15h^3c^2}$, how much power does it radiate, in W? (${kTex}, ${hTex}, ${cTex}.)`,
        `把面积 $${A}\\ \\mathrm{m^2}$、温度 $${T}\\ \\mathrm{K}$ 的${zh}看作黑体。用 $\\sigma = \\frac{2\\pi^5k^4}{15h^3c^2}$，它辐射多少功率（W）？（${kTex}，${hTex}，${cTex}。）`,
      ),
      P,
      "W",
      [
        slip(sigma * A * T ** 2, t("The power goes as the **fourth** power of temperature.", "功率与温度的**四次方**成正比。")),
        slip(
          4 * sigma * A * T ** 4,
          t(
            "That is $c$ times the energy density; a surface emits $\\frac c4$ times it, $\\sigma T^4$.",
            "那是能量密度乘以 $c$；表面辐射的是它的 $\\frac c4$ 倍，即 $\\sigma T^4$。",
          ),
        ),
        slip(sigma * T ** 4, t("Multiply by the area.", "要乘以面积。")),
      ],
      t(
        `First $\\sigma = \\frac{2\\pi^5 \\times (1.38 \\times 10^{-23})^4}{15 \\times (6.63 \\times 10^{-34})^3 \\times (3.00 \\times 10^8)^2} \\approx ${sq(sigma, "W/m^2", 3)}\\ \\mathrm{K^{-4}}$. Then

$$P = \\sigma AT^4 = ${s(sigma)} \\times ${A} \\times ${T}^4 \\approx ${sq(P, "W")}.$$

**Check.** The constant comes out at $5.67 \\times 10^{-8}$, the value Stefan measured. ✓`,
        `先求 $\\sigma = \\frac{2\\pi^5 \\times (1.38 \\times 10^{-23})^4}{15 \\times (6.63 \\times 10^{-34})^3 \\times (3.00 \\times 10^8)^2} \\approx ${sq(sigma, "W/m^2", 3)}\\ \\mathrm{K^{-4}}$。于是

$$P = \\sigma AT^4 = ${s(sigma)} \\times ${A} \\times ${T}^4 \\approx ${sq(P, "W")}.$$

**检验。** 常量算出为 $5.67 \\times 10^{-8}$，正是斯特藩测得的值。✓`,
      ),
    );
  },
};

/** photonGasCases are a setting (English and Chinese) and its radiation temperature in K. */
const photonGasCases: readonly (readonly [string, string, number])[] = [
  ["the cosmic microwave background", "宇宙微波背景", 2.73],
  ["a room", "房间", 293],
  ["the Sun's surface", "太阳表面", 5800],
  ["a furnace", "熔炉", 1500],
  ["liquid nitrogen's surroundings", "液氮周围", 77],
  ["a lamp filament", "灯丝", 3000],
  ["the early universe at recombination", "复合时期的早期宇宙", 3000],
  ["liquid helium's surroundings", "液氦周围", 4.2],
  ["a hot star's surface", "热恒星表面", 20000],
  ["a kitchen oven", "厨房烤箱", 500],
  ["a red dwarf's surface", "红矮星表面", 3500],
  ["the Earth's surface", "地球表面", 288],
];

const photonGasKP: KnowledgePointDef = {
  id: "number-of-photons-in-blackbody-radiation",
  title: t("How many photons", "有多少光子"),
  explanation: t(
    `Summing $\\bar n_{\\text{Pl}}$ over all the modes gives the number of photons per unit volume in blackbody radiation:

$$\\frac NV = 8\\pi\\left(\\frac{kT}{hc}\\right)^3 \\times 2.404 \\approx 60.4\\left(\\frac{kT}{hc}\\right)^3.$$

It grows as $T^3$: roughly one photon in each cube of side $\\frac{hc}{kT}$, the typical wavelength. The cosmic microwave background, at $2.73\\ \\mathrm{K}$, fills space with about $4 \\times 10^8$ photons per cubic metre, far more than there are atoms. Since the energy density goes as $T^4$, the average photon energy, $2.70\\,kT$, goes as $T$.

> **Watch out.** Cube $\\frac{kT}{hc}$, and keep the factor $8\\pi \\times 2.404$.`,
    `把 $\\bar n_{\\text{Pl}}$ 对所有模式求和，得到黑体辐射中单位体积的光子数：

$$\\frac NV = 8\\pi\\left(\\frac{kT}{hc}\\right)^3 \\times 2.404 \\approx 60.4\\left(\\frac{kT}{hc}\\right)^3.$$

它按 $T^3$ 增长：大致在每个边长为 $\\frac{hc}{kT}$（典型波长）的立方体中有一个光子。$2.73\\ \\mathrm{K}$ 的宇宙微波背景使空间中每立方米约有 $4 \\times 10^8$ 个光子，远多于原子。由于能量密度按 $T^4$ 变化，光子的平均能量 $2.70\\,kT$ 按 $T$ 变化。

> **注意。** 要把 $\\frac{kT}{hc}$ 立方，并保留因子 $8\\pi \\times 2.404$。`,
  ),
  generate(rng) {
    const [en, zh, T] = rng.cycle(photonGasCases);
    const L = (kB * T) / (h * c);
    const n = 8 * Math.PI * 2.404 * L ** 3;
    return ask(
      t(
        `How many photons per cubic metre are there in blackbody radiation at the temperature of ${en}, $${T}\\ \\mathrm{K}$? Use $\\frac NV = 8\\pi \\times 2.404\\left(\\frac{kT}{hc}\\right)^3$. (${kTex}, ${hTex}, ${cTex}.)`,
        `温度为${zh}的温度 $${T}\\ \\mathrm{K}$ 的黑体辐射中，每立方米有多少光子？用 $\\frac NV = 8\\pi \\times 2.404\\left(\\frac{kT}{hc}\\right)^3$。（${kTex}，${hTex}，${cTex}。）`,
      ),
      n,
      "m^-3",
      [
        slip(L ** 3, t("Multiply by $8\\pi \\times 2.404 \\approx 60.4$.", "要乘以 $8\\pi \\times 2.404 \\approx 60.4$。")),
        slip(
          8 * Math.PI * 2.404 * L,
          t("Cube $\\frac{kT}{hc}$: the number goes as $T^3$.", "要把 $\\frac{kT}{hc}$ 立方：数目按 $T^3$ 变化。"),
        ),
        slip(
          8 * Math.PI * 2.404 * L ** 4,
          t("The number goes as $T^3$; it is the energy that goes as $T^4$.", "数目按 $T^3$ 变化；按 $T^4$ 变化的是能量。"),
        ),
      ],
      t(
        `Here $\\frac{kT}{hc} = \\frac{1.38 \\times 10^{-23} \\times ${T}}{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8} \\approx ${sq(L, "m^-1")}$, so

$$\\frac NV = 60.4 \\times (${s(L)})^3 \\approx ${sq(n, "m^-3")}.$$

**Check.** The typical wavelength $\\frac{hc}{kT} = ${sq(1 / L, "m")}$ cubed holds about one photon. ✓`,
        `这里 $\\frac{kT}{hc} = \\frac{1.38 \\times 10^{-23} \\times ${T}}{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8} \\approx ${sq(L, "m^-1")}$，所以

$$\\frac NV = 60.4 \\times (${s(L)})^3 \\approx ${sq(n, "m^-3")}.$$

**检验。** 以典型波长 $\\frac{hc}{kT} = ${sq(1 / L, "m")}$ 为边长的立方体中约有一个光子。✓`,
      ),
    );
  },
};

/** planckFigure plots the Planck spectrum x³/(eˣ − 1) against photon energy in units of kT, with its peak at 2.82. */
const planckFigure = fig(
  graph({ xMax: 12, xStep: 1, yMin: 0, yMax: 1.6, yStep: 0.4, xName: "ε/kT", yName: "u", xLabelEvery: 2 }, [
    { kind: "line", points: curve((x) => (x === 0 ? 0 : x ** 3 / Math.expm1(x)), 0, 12, 120), accent: true },
    { kind: "guide", at: [2.821, 2.821 ** 3 / Math.expm1(2.821)] },
    { kind: "label", at: [2.821, 1.42], text: "2.82", dir: "ne" },
  ]),
  "The Planck spectrum, energy density per unit photon energy against photon energy in units of kT: zero at zero energy, a peak at 2.82 kT, and an exponential fall at high energy.",
  "普朗克谱，单位光子能量的能量密度随以 kT 为单位的光子能量的变化：零能量处为零，在 2.82 kT 处达到峰值，高能处指数下降。",
);

/** peakCases are a source (English and Chinese) and its temperature in K. */
const peakCases: readonly (readonly [string, string, number])[] = [
  ["the Sun's surface", "太阳表面", 5800],
  ["the cosmic microwave background", "宇宙微波背景", 2.73],
  ["a person's skin", "人的皮肤", 306],
  ["a lamp filament", "灯丝", 3000],
  ["a hot star", "热恒星", 20000],
  ["a red dwarf", "红矮星", 3500],
  ["a stove plate", "电炉盘", 800],
  ["the Earth's surface", "地球表面", 288],
  ["a furnace", "熔炉", 1500],
  ["a white dwarf", "白矮星", 10000],
  ["liquid nitrogen", "液氮", 77],
  ["the solar corona", "日冕", 1e6],
];

const peakKP: KnowledgePointDef = {
  id: "peak-of-the-planck-spectrum",
  title: t("The peak of the Planck spectrum", "普朗克谱的峰"),
  explanation: t(
    `Writing the energy density per unit photon energy, the **Planck spectrum** has the shape

$$u(\\varepsilon) \\propto \\frac{x^3}{e^x - 1},\\qquad x = \\frac{\\varepsilon}{kT}.$$

The $x^3$ counts modes, which grow with energy; the Planck factor kills the modes with $\\varepsilon \\gg kT$. Setting the derivative to zero gives the peak at $x = 2.82$:

$$\\varepsilon_{\\text{peak}} = 2.82\\,kT.$$

This is **Wien's law** in photon energies. Plotted against wavelength the peak falls elsewhere, at $\\lambda T = 2.90 \\times 10^{-3}\\ \\mathrm{m \\cdot K}$, because equal steps of wavelength are not equal steps of energy.

{{figure 0}}

> **Watch out.** The factor is $2.82$, not $1$ or $3$; and $hc/\\lambda_{\\text{peak}}$ is not $\\varepsilon_{\\text{peak}}$.`,
    `写成单位光子能量的能量密度，**普朗克谱**的形状为

$$u(\\varepsilon) \\propto \\frac{x^3}{e^x - 1},\\qquad x = \\frac{\\varepsilon}{kT}.$$

$x^3$ 计数模式，模式随能量增多；普朗克因子消灭 $\\varepsilon \\gg kT$ 的模式。令导数为零，得峰在 $x = 2.82$：

$$\\varepsilon_{\\text{峰}} = 2.82\\,kT.$$

这就是以光子能量表示的**维恩定律**。若对波长作图，峰落在别处，在 $\\lambda T = 2.90 \\times 10^{-3}\\ \\mathrm{m \\cdot K}$，因为相等的波长间隔不是相等的能量间隔。

{{figure 0}}

> **注意。** 因子是 $2.82$，不是 $1$ 或 $3$；$hc/\\lambda_{\\text{峰}}$ 也不等于 $\\varepsilon_{\\text{峰}}$。`,
  ),
  figures: [planckFigure],
  generate(rng) {
    const [en, zh, T] = rng.cycle(peakCases);
    const E = 2.821 * kEv * T;
    return ask(
      t(
        `At what photon energy does the Planck spectrum of ${en}, at $${T === 1e6 ? "10^6" : T}\\ \\mathrm{K}$, peak, in eV? (${kEvTex}.)`,
        `${zh}（$${T === 1e6 ? "10^6" : T}\\ \\mathrm{K}$）的普朗克谱在多大的光子能量处达到峰值（eV）？（${kEvTex}。）`,
      ),
      E,
      "eV",
      [
        slip(kEv * T, t("The peak is at $2.82\\,kT$, not $kT$.", "峰在 $2.82\\,kT$，不在 $kT$。")),
        slip(
          3 * kEv * T,
          t(
            "Solving $\\frac{d}{dx}\\frac{x^3}{e^x - 1} = 0$ gives $x = 2.82$, a little below $3$.",
            "解 $\\frac{d}{dx}\\frac{x^3}{e^x - 1} = 0$ 得 $x = 2.82$，略小于 $3$。",
          ),
        ),
        slip(
          (h * c) / (2.9e-3 / T) / eV,
          t(
            "The wavelength spectrum peaks elsewhere: $\\frac{hc}{\\lambda_{\\text{peak}}} = 4.97\\,kT$.",
            "波长谱的峰在别处：$\\frac{hc}{\\lambda_{\\text{峰}}} = 4.97\\,kT$。",
          ),
        ),
      ],
      t(
        `With $kT = 8.62 \\times 10^{-5} \\times ${s(T)} = ${sq(kEv * T, "eV")}$,

$$\\varepsilon_{\\text{peak}} = 2.82\\,kT \\approx ${sq(E, "eV")}.$$

**Check.** A photon of energy $E$ has frequency $\\frac Eh = ${sq((E * eV) / h, "Hz")}$; ${E > 1.6 && E < 3.3 ? "this lies in visible light" : E < 1.6 ? "this lies below visible light, in the infrared or microwaves" : "this lies above visible light, in the ultraviolet or X-rays"}. ✓`,
        `由 $kT = 8.62 \\times 10^{-5} \\times ${s(T)} = ${sq(kEv * T, "eV")}$，

$$\\varepsilon_{\\text{峰}} = 2.82\\,kT \\approx ${sq(E, "eV")}.$$

**检验。** 能量为 $E$ 的光子频率为 $\\frac Eh = ${sq((E * eV) / h, "Hz")}$；${E > 1.6 && E < 3.3 ? "这在可见光范围内" : E < 1.6 ? "这低于可见光，在红外或微波范围" : "这高于可见光，在紫外或 X 射线范围"}。✓`,
      ),
    );
  },
};

/** blackbodyFromStatistics is the topic of blackbody radiation derived from the Planck distribution. */
export const blackbodyFromStatistics: TopicDef = {
  id: "blackbody-radiation-from-statistics",
  title: t("Blackbody radiation from statistics", "由统计求黑体辐射"),
  summary: t(
    "Summing the Planck distribution over modes: σ = 2π⁵k⁴/(15h³c²) and P = σAT⁴; photon numbers growing as T³; the spectrum's peak at 2.82 kT.",
    "对模式求和普朗克分布：σ = 2π⁵k⁴/(15h³c²) 与 P = σAT⁴；按 T³ 增长的光子数；谱的峰在 2.82 kT。",
  ),
  strand: "thermal",
  prerequisites: ["quantum-statistics", "blackbody-radiation-and-energy-quanta"],
  encompasses: [],
  intro: t(
    `A hot cavity is filled with photons, a gas of bosons with no fixed number. Each mode of the field holds photons by the Planck distribution.

Adding up all the modes gives the spectrum Planck found in 1900, and with it laws that were known only from measurement.

Stefan's $T^4$ and Wien's peak come out together, with their constants built from $k$, $h$ and $c$.`,
    `热的空腔中充满光子，这是一种数目不固定的玻色子气体。场的每个模式按普朗克分布拥有光子。

把所有模式加起来，就得到普朗克 1900 年发现的谱，以及过去只从测量中知道的定律。

斯特藩的 $T^4$ 和维恩的峰一起得出，它们的常量由 $k$、$h$、$c$ 构成。`,
  ),
  knowledgePoints: [stefanKP, photonGasKP, peakKP],
};

// The degenerate Fermi gas

/** metalCases are a metal (English and Chinese) and its density of conduction electrons in units of 10²⁸ m⁻³. */
const metalCases: readonly (readonly [string, string, number])[] = [
  ["copper", "铜", 8.47],
  ["aluminium", "铝", 18.1],
  ["sodium", "钠", 2.65],
  ["silver", "银", 5.86],
  ["gold", "金", 5.9],
  ["potassium", "钾", 1.4],
  ["lithium", "锂", 4.7],
  ["iron", "铁", 17.0],
  ["magnesium", "镁", 8.61],
  ["zinc", "锌", 13.2],
  ["caesium", "铯", 0.91],
  ["lead", "铅", 13.2],
];

/** fermiEnergy is the Fermi energy in J of electrons at number density n in m⁻³. */
const fermiEnergy = (n: number) => ((h * h) / (8 * me)) * ((3 * n) / Math.PI) ** (2 / 3);

const fermiKP: KnowledgePointDef = {
  id: "fermi-energy-of-a-metal",
  title: t("The Fermi energy", "费米能"),
  explanation: t(
    `At absolute zero, $N$ electrons in a box fill the lowest states one to a state, two spins to each spatial state, up to the **Fermi energy**

$$E_F = \\frac{h^2}{8m}\\left(\\frac{3N}{\\pi V}\\right)^{2/3}.$$

Below $E_F$ every state is full, above it every state is empty; $\\mu = E_F$ at $T = 0$. For the conduction electrons of a metal, $\\frac NV \\sim 10^{29}\\ \\mathrm{m^{-3}}$ and $E_F$ is several electronvolts, a hundred times $kT$ at room temperature. Such a gas, far colder than its Fermi energy, is **degenerate**.

> **Watch out.** Use the electron's mass, the power $\\frac23$, and the factor $\\frac{3}{\\pi}$ inside it.`,
    `在绝对零度，盒中的 $N$ 个电子一个态一个地填满最低的态（每个空间态两个自旋），直到**费米能**

$$E_F = \\frac{h^2}{8m}\\left(\\frac{3N}{\\pi V}\\right)^{2/3}.$$

$E_F$ 以下每个态都满，以上每个态都空；$T = 0$ 时 $\\mu = E_F$。对金属中的传导电子，$\\frac NV \\sim 10^{29}\\ \\mathrm{m^{-3}}$，$E_F$ 为几电子伏，是室温下 $kT$ 的一百倍。这种远比其费米能冷的气体是**简并的**。

> **注意。** 用电子质量、$\\frac23$ 次方，以及其中的因子 $\\frac{3}{\\pi}$。`,
  ),
  generate(rng) {
    const [en, zh, d] = rng.cycle(metalCases);
    const n = d * 1e28;
    const EF = fermiEnergy(n) / eV;
    return ask(
      t(
        `${en.charAt(0).toUpperCase() + en.slice(1)} has $${d} \\times 10^{28}$ conduction electrons per cubic metre. Treating them as a free Fermi gas, what is the Fermi energy, in eV? (${hTex}, ${meTex}, ${eVTex}.)`,
        `${zh}每立方米有 $${d} \\times 10^{28}$ 个传导电子。把它们看作自由费米气体，费米能是多少（eV）？（${hTex}，${meTex}，${eVTex}。）`,
      ),
      EF,
      "eV",
      [
        slip(
          (((h * h) / (8 * me)) * n ** (2 / 3)) / eV,
          t("Keep the factor $\\frac{3}{\\pi}$ inside the bracket.", "括号内的因子 $\\frac{3}{\\pi}$ 不能漏。"),
        ),
        slip(
          (4 * fermiEnergy(n)) / eV,
          t("The prefactor is $\\frac{h^2}{8m}$, not $\\frac{h^2}{2m}$.", "前面的因子是 $\\frac{h^2}{8m}$，不是 $\\frac{h^2}{2m}$。"),
        ),
        slip((((h * h) / (8 * me)) * ((3 * n) / Math.PI) ** (1 / 3)) / eV, t("The power is $\\frac23$.", "幂次是 $\\frac23$。")),
      ],
      t(
        `With $\\frac{h^2}{8m} = \\frac{(6.63 \\times 10^{-34})^2}{8 \\times 9.11 \\times 10^{-31}} = ${sq((h * h) / (8 * me), "J·m^2")}$ and $\\left(\\frac{3N}{\\pi V}\\right)^{2/3} = ${s(((3 * n) / Math.PI) ** (2 / 3))}\\ \\mathrm{m^{-2}}$,

$$E_F = ${sq(fermiEnergy(n), "J")} \\approx ${sq(EF, "eV")}.$$

**Check.** Measured Fermi energies of metals run from about $1.5\\ \\mathrm{eV}$ (caesium) to over $11\\ \\mathrm{eV}$ (aluminium, iron); denser electrons give a higher $E_F$. ✓`,
        `由 $\\frac{h^2}{8m} = \\frac{(6.63 \\times 10^{-34})^2}{8 \\times 9.11 \\times 10^{-31}} = ${sq((h * h) / (8 * me), "J·m^2")}$，$\\left(\\frac{3N}{\\pi V}\\right)^{2/3} = ${s(((3 * n) / Math.PI) ** (2 / 3))}\\ \\mathrm{m^{-2}}$，

$$E_F = ${sq(fermiEnergy(n), "J")} \\approx ${sq(EF, "eV")}.$$

**检验。** 金属的实测费米能从约 $1.5\\ \\mathrm{eV}$（铯）到 $11\\ \\mathrm{eV}$ 以上（铝、铁）；电子越密，$E_F$ 越高。✓`,
      ),
    );
  },
};

/** fermiTempCases are a Fermi gas (English and Chinese) and its Fermi energy in eV. */
const fermiTempCases: readonly (readonly [string, string, number])[] = [
  ["the electrons of copper", "铜中的电子", 7.0],
  ["the electrons of aluminium", "铝中的电子", 11.7],
  ["the electrons of sodium", "钠中的电子", 3.24],
  ["the electrons of silver", "银中的电子", 5.49],
  ["the electrons of potassium", "钾中的电子", 2.12],
  ["the electrons of caesium", "铯中的电子", 1.59],
  ["the electrons of a white dwarf", "白矮星中的电子", 3e5],
  ["helium-3 atoms in the liquid", "液态中的氦-3 原子", 4.2e-4],
  ["the electrons of lithium", "锂中的电子", 4.74],
  ["the electrons of iron", "铁中的电子", 11.1],
  ["the neutrons of a neutron star", "中子星中的中子", 3e7],
  ["the electrons of a doped semiconductor", "掺杂半导体中的电子", 0.01],
];

const fermiTempKP: KnowledgePointDef = {
  id: "fermi-temperature",
  title: t("The Fermi temperature", "费米温度"),
  explanation: t(
    `The **Fermi temperature** $T_F = \\frac{E_F}{k}$ measures how cold a Fermi gas is. When $T \\ll T_F$, the gas is degenerate: only electrons within a few $kT$ of $E_F$ can take up energy, because those deeper have no empty state to move into. That is why conduction electrons add almost nothing to a metal's heat capacity, the puzzle that classical physics could not solve. When $T \\gg T_F$, the gas behaves classically.

For metals $T_F$ is tens of thousands of kelvin; for the electrons of a white dwarf, billions.

> **Watch out.** With $E_F$ in eV, use $k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}$.`,
    `**费米温度** $T_F = \\frac{E_F}{k}$ 衡量费米气体有多冷。当 $T \\ll T_F$ 时，气体是简并的：只有 $E_F$ 附近几个 $kT$ 内的电子能吸收能量，因为更深处的电子没有空态可去。这就是为什么传导电子对金属的热容几乎没有贡献，这是经典物理无法解决的疑点。当 $T \\gg T_F$ 时，气体行为是经典的。

金属的 $T_F$ 为几万开尔文；白矮星中的电子为几十亿开尔文。

> **注意。** $E_F$ 以 eV 计时，用 $k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}$。`,
  ),
  generate(rng) {
    const [en, zh, EF] = rng.cycle(fermiTempCases);
    const TF = EF / kEv;
    return ask(
      t(
        `The Fermi energy of ${en} is $${s(EF)}\\ \\mathrm{eV}$. What is their Fermi temperature, in K? (${kEvTex}.)`,
        `${zh}的费米能为 $${s(EF)}\\ \\mathrm{eV}$。它们的费米温度是多少（K）？（${kEvTex}。）`,
      ),
      TF,
      "K",
      [
        slip(EF / kB, t("With $E_F$ in eV, use $k$ in eV/K.", "$E_F$ 以 eV 计时，要用以 eV/K 计的 $k$。")),
        slip(
          (2 * EF) / (3 * kEv),
          t("$T_F$ is defined as $\\frac{E_F}{k}$, with no factor $\\frac23$.", "$T_F$ 定义为 $\\frac{E_F}{k}$，没有因子 $\\frac23$。"),
        ),
        slip(EF * kEv, t("Divide by $k$, do not multiply.", "要除以 $k$，不是乘以。")),
      ],
      t(
        `By definition,

$$T_F = \\frac{E_F}{k} = \\frac{${s(EF)}}{8.62 \\times 10^{-5}} \\approx ${sq(TF, "K")}.$$

**Check.** ${TF > 3000 ? "Room temperature is far below this, so the gas is highly degenerate." : TF > 1 ? "Ordinary temperatures are comparable to this, so the gas is only partly degenerate." : "Only at temperatures below a kelvin does this gas become degenerate."} ✓`,
        `按定义，

$$T_F = \\frac{E_F}{k} = \\frac{${s(EF)}}{8.62 \\times 10^{-5}} \\approx ${sq(TF, "K")}.$$

**检验。** ${TF > 3000 ? "室温远低于此，所以气体高度简并。" : TF > 1 ? "普通温度与此相当，所以气体只是部分简并。" : "只有在低于一开尔文时这种气体才简并。"} ✓`,
      ),
    );
  },
};

const pressureFermiKP: KnowledgePointDef = {
  id: "degeneracy-pressure",
  title: t("Degeneracy pressure", "简并压"),
  explanation: t(
    `Even at absolute zero, a Fermi gas has energy: the electrons fill states up to $E_F$, with average energy $\\frac35E_F$, so

$$U = \\frac35NE_F,\\qquad P = \\frac{2U}{3V} = \\frac25\\,\\frac NV\\,E_F.$$

This **degeneracy pressure** comes from the exclusion principle, not from heat. In a metal it is tens of gigapascals, held in by the attraction of the ions; in a white dwarf it holds up a star against gravity.

> **Watch out.** The average energy is $\\frac35E_F$, and $P = \\frac{2U}{3V}$: together $\\frac25$, not $\\frac35$ or $\\frac23$.`,
    `即使在绝对零度，费米气体也有能量：电子填满直到 $E_F$ 的态，平均能量为 $\\frac35E_F$，所以

$$U = \\frac35NE_F,\\qquad P = \\frac{2U}{3V} = \\frac25\\,\\frac NV\\,E_F.$$

这种**简并压**来自不相容原理，而不是热。在金属中它为几十吉帕，被离子的吸引力约束住；在白矮星中它抵抗引力撑住整颗恒星。

> **注意。** 平均能量是 $\\frac35E_F$，$P = \\frac{2U}{3V}$：合起来是 $\\frac25$，不是 $\\frac35$ 或 $\\frac23$。`,
  ),
  generate(rng) {
    const [en, zh, d] = rng.cycle(metalCases);
    const n = d * 1e28;
    const EF = fermiEnergy(n);
    const P = (0.4 * n * EF) / 1e9;
    return ask(
      t(
        `The conduction electrons of ${en}, $${d} \\times 10^{28}$ per cubic metre, have Fermi energy $${sq(EF / eV, "eV")}$. What is their degeneracy pressure at absolute zero, in GPa? (${eVTex}.)`,
        `${zh}中的传导电子每立方米 $${d} \\times 10^{28}$ 个，费米能为 $${sq(EF / eV, "eV")}$。它们在绝对零度的简并压是多少（GPa）？（${eVTex}。）`,
      ),
      P,
      "GPa",
      [
        slip(
          (n * EF) / 1e9,
          t(
            "The average energy is $\\frac35E_F$ and $P = \\frac{2U}{3V}$: the factor is $\\frac25$.",
            "平均能量是 $\\frac35E_F$，$P = \\frac{2U}{3V}$：因子是 $\\frac25$。",
          ),
        ),
        slip(
          (0.6 * n * EF) / 1e9,
          t(
            "$\\frac35\\frac NVE_F$ is the energy density; the pressure is $\\frac23$ of it.",
            "$\\frac35\\frac NVE_F$ 是能量密度；压强是它的 $\\frac23$。",
          ),
        ),
        slip(((2 / 3) * n * EF) / 1e9, t("Use the average energy, $\\frac35E_F$, not $E_F$.", "要用平均能量 $\\frac35E_F$，不是 $E_F$。")),
      ],
      t(
        `With $E_F = ${s(EF / eV)} \\times 1.6 \\times 10^{-19} = ${sq(EF, "J")}$,

$$P = \\frac25\\,\\frac NV\\,E_F = 0.4 \\times ${s(n)} \\times ${s(EF)} \\approx ${sq(P * 1e9, "Pa")} = ${sq(P, "GPa")}.$$

**Check.** That is about $${s((P * 1e9) / 101325)}$ atmospheres: the metal's ions must hold the electrons in against it. ✓`,
        `由 $E_F = ${s(EF / eV)} \\times 1.6 \\times 10^{-19} = ${sq(EF, "J")}$，

$$P = \\frac25\\,\\frac NV\\,E_F = 0.4 \\times ${s(n)} \\times ${s(EF)} \\approx ${sq(P * 1e9, "Pa")} = ${sq(P, "GPa")}.$$

**检验。** 这约为 $${s((P * 1e9) / 101325)}$ 个大气压：金属的离子必须抵抗它把电子约束住。✓`,
      ),
    );
  },
};

/** degenerateFermiGas is the topic of the degenerate Fermi gas: Fermi energy, temperature and pressure. */
export const degenerateFermiGas: TopicDef = {
  id: "degenerate-fermi-gas",
  title: t("The degenerate Fermi gas", "简并费米气体"),
  summary: t(
    "Electrons filling states up to E_F = (h²/8m)(3N/πV)^{2/3}; the Fermi temperature and why electrons barely add to heat capacity; degeneracy pressure P = (2/5)(N/V)E_F.",
    "电子填满直到 E_F = (h²/8m)(3N/πV)^{2/3} 的态；费米温度，以及电子为何几乎不贡献热容；简并压 P = (2/5)(N/V)E_F。",
  ),
  strand: "thermal",
  prerequisites: ["quantum-statistics"],
  encompasses: [],
  intro: t(
    `The conduction electrons of a metal are a gas, but no ordinary one. They are so dense that, even at room temperature, they are packed into the lowest states the exclusion principle allows.

Such a degenerate Fermi gas is described by its Fermi energy, the top of the filled states, several electronvolts in a metal.

It explains why electrons barely add to a metal's heat capacity, and its pressure, from the exclusion principle alone, holds up white dwarf stars.`,
    `金属中的传导电子是一种气体，但不是普通的气体。它们如此稠密，即使在室温下也被挤进不相容原理所允许的最低态。

这样的简并费米气体由其费米能描述，即已填满的态的顶端，在金属中为几电子伏。

它解释了为什么电子几乎不增加金属的热容；而它仅由不相容原理产生的压强撑住了白矮星。`,
  ),
  knowledgePoints: [fermiKP, fermiTempKP, pressureFermiKP],
};

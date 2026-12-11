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

/** kB is Boltzmann's constant in J/K, R the gas constant in J/(mol·K), h Planck's constant in J·s and u the atomic mass unit in kg. */
const kB = 1.38e-23;
const R = 8.31;
const h = 6.63e-34;
const u = 1.66e-27;
const kTex = "k = 1.38 \\times 10^{-23}\\ \\mathrm{J/K}";
const kEvTex = "k = 8.62 \\times 10^{-5}\\ \\mathrm{eV/K}";
const RTex = "R = 8.31\\ \\mathrm{J/(mol \\cdot K)}";
const hTex = "h = 6.63 \\times 10^{-34}\\ \\mathrm{J \\cdot s}";
const uTex = "1\\ \\mathrm{u} = 1.66 \\times 10^{-27}\\ \\mathrm{kg}";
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

// Otto and Diesel cycles

/** ottoP is the pressure along an adiabat through (4, p4) with γ = 1.4, used to draw the Otto cycle. */
const ottoP = (v: number, p4: number) => p4 * (4 / v) ** 1.4;

/** ottoFigure is the P–V diagram of an Otto cycle with compression ratio 4. */
const ottoFigure = fig(
  graph({ xMax: 5, xStep: 1, yMin: 0, yMax: 70, yStep: 10, xName: "V", yName: "P" }, [
    { kind: "line", points: curve((v) => ottoP(v, 3), 1, 4, 50) },
    { kind: "line", points: curve((v) => ottoP(v, 9), 1, 4, 50), accent: true },
    {
      kind: "line",
      points: [
        [1, ottoP(1, 3)],
        [1, ottoP(1, 9)],
      ],
      tone: "action",
    },
    {
      kind: "line",
      points: [
        [4, 9],
        [4, 3],
      ],
      tone: "result",
    },
    { kind: "point", at: [4, 3], label: "1", dir: "e" },
    { kind: "point", at: [1, ottoP(1, 3)], label: "2", dir: "w" },
    { kind: "point", at: [1, ottoP(1, 9)], label: "3", dir: "w" },
    { kind: "point", at: [4, 9], label: "4", dir: "e" },
    { kind: "label", at: [1, 42], text: "Qₕ", dir: "w" },
    { kind: "label", at: [4, 6], text: "Qₗ", dir: "w" },
  ]),
  "The Otto cycle on a pressure–volume graph: from point 1 an adiabat rises steeply as the gas is compressed to a quarter of its volume, point 2; heat is added at constant volume up to point 3; a second, higher adiabat falls as the gas expands back to point 4; heat is let out at constant volume back to point 1.",
  "压强–体积图上的奥托循环：从点 1 出发，气体被绝热压缩到体积的四分之一，到达点 2，曲线陡升；在等体积下吸热升到点 3；沿另一条较高的绝热线膨胀回到点 4；在等体积下放热回到点 1。",
);

/** ottoCases are a compression ratio and a ratio of heat capacities. */
const ottoCases: readonly (readonly [number, number])[] = [
  [8, 1.4],
  [10, 1.4],
  [6, 1.4],
  [9, 1.4],
  [12, 1.4],
  [7, 1.4],
  [11, 1.4],
  [8.5, 1.4],
  [9.5, 1.4],
  [4, 1.67],
  [5, 1.67],
  [10.5, 1.4],
];

const ottoKP: KnowledgePointDef = {
  id: "otto-cycle-efficiency",
  title: t("The efficiency of the Otto cycle", "奥托循环的效率"),
  explanation: t(
    `A petrol engine runs, in idealized form, on the **Otto cycle** of four steps:

1. the air–fuel mixture is compressed adiabatically from volume $V_1$ to $V_2$;
2. the spark burns the fuel so fast that heat $Q_h$ enters at constant volume;
3. the hot gas expands adiabatically back to $V_1$, doing the work;
4. heat $Q_l$ leaves at constant volume, standing for the exhaust and fresh intake.

{{figure 0}}

No heat crosses the boundary on the adiabats, so $Q_h = C_V(T_3 - T_2)$ and $Q_l = C_V(T_4 - T_1)$. Along each adiabat $TV^{\\gamma - 1}$ is constant, which makes $\\frac{T_4}{T_3} = \\frac{T_1}{T_2} = r^{1-\\gamma}$, where $r = \\frac{V_1}{V_2}$ is the **compression ratio**. So

$$e = 1 - \\frac{Q_l}{Q_h} = 1 - \\frac{1}{r^{\\gamma - 1}}.$$

The efficiency depends only on $r$ and $\\gamma$: squeeze the mixture harder and the engine does better, until the mixture ignites by itself before the spark.

> **Watch out.** The exponent is $\\gamma - 1$, not $\\gamma$: it comes from $TV^{\\gamma-1} = $ constant. And $r$ is a ratio of volumes, not of pressures.`,
    `汽油机理想化后按**奥托循环**工作，分四步：

1. 油气混合物从体积 $V_1$ 被绝热压缩到 $V_2$；
2. 火花点燃燃料，燃烧极快，热量 $Q_h$ 在等体积下进入；
3. 高温气体绝热膨胀回到 $V_1$，对外做功；
4. 热量 $Q_l$ 在等体积下放出，代表排气和重新进气。

{{figure 0}}

绝热过程中没有热量出入，所以 $Q_h = C_V(T_3 - T_2)$，$Q_l = C_V(T_4 - T_1)$。沿每条绝热线 $TV^{\\gamma - 1}$ 不变，于是 $\\frac{T_4}{T_3} = \\frac{T_1}{T_2} = r^{1-\\gamma}$，其中 $r = \\frac{V_1}{V_2}$ 是**压缩比**。所以

$$e = 1 - \\frac{Q_l}{Q_h} = 1 - \\frac{1}{r^{\\gamma - 1}}.$$

效率只取决于 $r$ 和 $\\gamma$：压缩得越厉害，发动机效率越高，直到混合物在点火之前就自行燃烧。

> **注意。** 指数是 $\\gamma - 1$，不是 $\\gamma$：它来自 $TV^{\\gamma-1} = $ 常量。$r$ 是体积之比，不是压强之比。`,
  ),
  figures: [ottoFigure],
  generate(rng) {
    const [r, g] = rng.cycle(ottoCases);
    const e = 100 * (1 - r ** (1 - g));
    const gas = g === 1.4 ? t("air", "空气") : t("a monatomic gas", "单原子气体");
    return ask(
      t(
        `An ideal Otto cycle runs on ${gas.en} ($\\gamma = ${g}$) with compression ratio $r = ${r}$. What is its efficiency, in percent?`,
        `一个理想奥托循环以${gas["zh-CN"]}（$\\gamma = ${g}$）为工作物质，压缩比 $r = ${r}$。它的效率是百分之几？`,
      ),
      e,
      "%",
      [
        slip(100 * (1 - 1 / r), t("The ratio of temperatures is $r^{\\gamma - 1}$, not $r$.", "温度之比是 $r^{\\gamma - 1}$，不是 $r$。")),
        slip(
          100 * (1 - r ** -g),
          t(
            "The exponent is $\\gamma - 1$, from $TV^{\\gamma - 1} = $ constant.",
            "指数是 $\\gamma - 1$，来自 $TV^{\\gamma - 1} = $ 常量。",
          ),
        ),
        slip(
          100 * r ** (1 - g),
          t(
            "$r^{1-\\gamma}$ is the fraction of the heat let out; the efficiency is one minus it.",
            "$r^{1-\\gamma}$ 是放出热量所占的比例；效率是一减去它。",
          ),
        ),
      ],
      t(
        `The two constant-volume steps carry the heat, and the two adiabats link their temperatures: $\\frac{T_1}{T_2} = \\frac{T_4}{T_3} = r^{1-\\gamma}$. So $\\frac{Q_l}{Q_h} = r^{1-\\gamma} = ${r}^{${s(1 - g)}} \\approx ${s(r ** (1 - g))}$.

$$e = 1 - ${s(r ** (1 - g))} \\approx ${s(e)}\\%.$$

**Check.** A larger compression ratio would give a higher efficiency, and the value stays below the Carnot efficiency between the cycle's hottest and coldest temperatures. ✓`,
        `两个等体积过程传递热量，两条绝热线把它们的温度联系起来：$\\frac{T_1}{T_2} = \\frac{T_4}{T_3} = r^{1-\\gamma}$。所以 $\\frac{Q_l}{Q_h} = r^{1-\\gamma} = ${r}^{${s(1 - g)}} \\approx ${s(r ** (1 - g))}$。

$$e = 1 - ${s(r ** (1 - g))} \\approx ${s(e)}\\%.$$

**检验。** 压缩比越大效率越高；这个值也低于循环最高温度与最低温度之间的卡诺效率。✓`,
      ),
    );
  },
};

/** compressCases are an intake temperature in °C and a compression ratio, for air. */
const compressCases: readonly (readonly [number, number])[] = [
  [27, 8],
  [17, 10],
  [7, 9],
  [37, 7],
  [27, 18],
  [-3, 8],
  [20, 16],
  [47, 6],
  [27, 12],
  [0, 20],
  [10, 9.5],
  [30, 11],
];

const compressKP: KnowledgePointDef = {
  id: "temperatures-in-an-otto-cycle",
  title: t("Temperature after adiabatic compression", "绝热压缩后的温度"),
  explanation: t(
    `In an engine the compression stroke is quick: no time for heat to leak away, so it is adiabatic, and

$$T_2 = T_1\\left(\\frac{V_1}{V_2}\\right)^{\\gamma - 1} = T_1 r^{\\gamma - 1}.$$

For air, $\\gamma = 1.4$ and the exponent is $0.4$. A petrol engine with $r \\approx 8$ heats its mixture to about $700\\ \\mathrm{K}$, below where it would ignite by itself. A **Diesel** engine compresses air alone with $r \\approx 15$ to $22$, reaching more than $800\\ \\mathrm{K}$, hot enough to ignite fuel sprayed in at the end of the stroke: it needs no spark.

> **Watch out.** Use kelvins: $T_1$ in degrees Celsius gives nonsense. The temperature rises by $r^{\\gamma - 1}$, much less than the factor $r$ by which the volume falls.`,
    `发动机的压缩冲程很快，热量来不及散失，所以是绝热的：

$$T_2 = T_1\\left(\\frac{V_1}{V_2}\\right)^{\\gamma - 1} = T_1 r^{\\gamma - 1}.$$

空气的 $\\gamma = 1.4$，指数为 $0.4$。压缩比约为 $8$ 的汽油机把混合物加热到约 $700\\ \\mathrm{K}$，低于自燃温度。**柴油机**只压缩空气，压缩比约为 $15$ 到 $22$，温度超过 $800\\ \\mathrm{K}$，足以点燃冲程末喷入的燃料：它不需要火花塞。

> **注意。** 要用开尔文：用摄氏度的 $T_1$ 会得出荒谬的结果。温度升高的倍数是 $r^{\\gamma - 1}$，远小于体积缩小的倍数 $r$。`,
  ),
  generate(rng) {
    const [tc, r] = rng.cycle(compressCases);
    const T1 = tc + 273;
    const T2 = T1 * r ** 0.4;
    return ask(
      t(
        `Air ($\\gamma = 1.4$) enters a cylinder at $${tc}\\ {}^{\\circ}\\mathrm{C}$ and is compressed adiabatically to $\\frac{1}{${r}}$ of its volume. What is its temperature at the end of the compression, in kelvins?`,
        `空气（$\\gamma = 1.4$）在 $${tc}\\ {}^{\\circ}\\mathrm{C}$ 进入气缸，被绝热压缩到原体积的 $\\frac{1}{${r}}$。压缩结束时它的温度是多少开尔文？`,
      ),
      T2,
      "K",
      [
        slip(
          T1 * r,
          t(
            "That is the temperature rise at constant pressure; adiabatically it rises by $r^{\\gamma-1}$.",
            "那是等压时的升温倍数；绝热时温度升高 $r^{\\gamma-1}$ 倍。",
          ),
        ),
        slip(
          T1 * r ** 1.4,
          t(
            "$TV^{\\gamma - 1}$ is constant, not $TV^{\\gamma}$: the exponent is $0.4$.",
            "不变的是 $TV^{\\gamma - 1}$，不是 $TV^{\\gamma}$：指数是 $0.4$。",
          ),
        ),
        ...(tc > 0 ? [slip(tc * r ** 0.4, t("Convert the intake temperature to kelvins first.", "先把进气温度换算成开尔文。"))] : []),
      ],
      t(
        `The intake temperature is $T_1 = ${tc} + 273 = ${T1}\\ \\mathrm{K}$. On an adiabat $TV^{\\gamma - 1}$ is constant, so

$$T_2 = T_1 r^{\\gamma - 1} = ${T1} \\times ${r}^{0.4} \\approx ${T1} \\times ${s(r ** 0.4)} \\approx ${sq(T2, "K")}.$$

**Check.** The temperature has risen by a factor of ${s(r ** 0.4)}, far less than the factor ${r} by which the volume fell: the pressure has risen by $r^{\\gamma} \\approx ${s(r ** 1.4)}$, and ${s(r ** 1.4)} \\div ${r} \\approx ${s(r ** 0.4)}$ as the ideal gas law requires. ✓`,
        `进气温度 $T_1 = ${tc} + 273 = ${T1}\\ \\mathrm{K}$。绝热过程中 $TV^{\\gamma - 1}$ 不变，所以

$$T_2 = T_1 r^{\\gamma - 1} = ${T1} \\times ${r}^{0.4} \\approx ${T1} \\times ${s(r ** 0.4)} \\approx ${sq(T2, "K")}.$$

**检验。** 温度升高到原来的 ${s(r ** 0.4)} 倍，远小于体积缩小的倍数 ${r}：压强升高到 $r^{\\gamma} \\approx ${s(r ** 1.4)}$ 倍，而 ${s(r ** 1.4)} \\div ${r} \\approx ${s(r ** 0.4)}$，与理想气体定律一致。✓`,
      ),
    );
  },
};

/** dieselCases are a compression ratio and a cutoff ratio, for air with γ = 1.4. */
const dieselCases: readonly (readonly [number, number])[] = [
  [18, 2],
  [20, 2.5],
  [16, 1.8],
  [22, 3],
  [15, 2.2],
  [19, 1.5],
  [17, 2.4],
  [21, 2],
  [14, 1.6],
  [18, 3],
  [20, 1.7],
  [16, 2.6],
];

const dieselKP: KnowledgePointDef = {
  id: "diesel-cycle-efficiency",
  title: t("The efficiency of the Diesel cycle", "狄塞尔循环的效率"),
  explanation: t(
    `In the **Diesel cycle** the fuel burns as it is sprayed in, while the piston already moves out: heat enters at **constant pressure**, from $V_2$ to $V_3$, instead of at constant volume. The other steps are as in the Otto cycle. Two ratios describe it: the compression ratio $r = \\frac{V_1}{V_2}$ and the **cutoff ratio** $r_c = \\frac{V_3}{V_2}$, how far the piston moves while fuel burns. Then $Q_h = C_P(T_3 - T_2)$, $Q_l = C_V(T_4 - T_1)$, and working through the adiabats gives

$$e = 1 - \\frac{1}{r^{\\gamma - 1}}\\cdot\\frac{r_c^{\\gamma} - 1}{\\gamma\\,(r_c - 1)}.$$

The second factor is greater than one, so at the same $r$ a Diesel cycle is less efficient than an Otto cycle. It wins in practice because it can use a much higher $r$: only air is compressed, so nothing ignites too early.

> **Watch out.** Heat enters at constant pressure, so $Q_h$ uses $C_P$, and the $\\gamma$ in the denominator comes from $\\frac{C_P}{C_V}$. As $r_c \\to 1$ the formula becomes Otto's.`,
    `在**狄塞尔循环**中，燃料边喷入边燃烧，活塞同时已在外移：热量在**等压**下进入，体积从 $V_2$ 变到 $V_3$，而不是在等体积下进入。其余各步与奥托循环相同。描述它要两个比：压缩比 $r = \\frac{V_1}{V_2}$ 和**预胀比**（断油比）$r_c = \\frac{V_3}{V_2}$，即燃料燃烧期间活塞移动的程度。于是 $Q_h = C_P(T_3 - T_2)$，$Q_l = C_V(T_4 - T_1)$，借助两条绝热线算得

$$e = 1 - \\frac{1}{r^{\\gamma - 1}}\\cdot\\frac{r_c^{\\gamma} - 1}{\\gamma\\,(r_c - 1)}.$$

第二个因子大于一，所以在相同的 $r$ 下，狄塞尔循环比奥托循环效率低。它在实际中胜出，是因为可以用高得多的 $r$：被压缩的只有空气，不会过早着火。

> **注意。** 热量在等压下进入，所以 $Q_h$ 用 $C_P$；分母中的 $\\gamma$ 来自 $\\frac{C_P}{C_V}$。当 $r_c \\to 1$ 时公式变为奥托循环的。`,
  ),
  generate(rng) {
    const [r, rc] = rng.cycle(dieselCases);
    const g = 1.4;
    const factor = (rc ** g - 1) / (g * (rc - 1));
    const e = 100 * (1 - factor / r ** (g - 1));
    return ask(
      t(
        `An ideal Diesel cycle on air ($\\gamma = 1.4$) has compression ratio $${r}$ and cutoff ratio $${rc}$. What is its efficiency, in percent?`,
        `一个以空气（$\\gamma = 1.4$）为工作物质的理想狄塞尔循环，压缩比为 $${r}$，预胀比为 $${rc}$。它的效率是百分之几？`,
      ),
      e,
      "%",
      [
        slip(
          100 * (1 - 1 / r ** (g - 1)),
          t("That is the Otto efficiency; the cutoff ratio lowers it.", "那是奥托循环的效率；预胀比会使它降低。"),
        ),
        slip(
          100 * (1 - (rc ** g - 1) / (rc - 1) / r ** (g - 1)),
          t(
            "Heat enters at constant pressure, so $Q_h$ carries $C_P = \\gamma C_V$: divide by $\\gamma$.",
            "热量在等压下进入，$Q_h$ 中是 $C_P = \\gamma C_V$：要除以 $\\gamma$。",
          ),
        ),
        slip(
          100 * (1 - factor / r),
          t("The adiabats bring in $r^{\\gamma - 1}$, not $r$.", "绝热线带来的是 $r^{\\gamma - 1}$，不是 $r$。"),
        ),
      ],
      t(
        `First the cutoff factor:

$$\\frac{r_c^{\\gamma} - 1}{\\gamma\\,(r_c - 1)} = \\frac{${rc}^{1.4} - 1}{1.4 \\times ${s(rc - 1)}} \\approx \\frac{${s(rc ** g - 1)}}{${s(g * (rc - 1))}} \\approx ${s(factor)}.$$

Then with $r^{\\gamma - 1} = ${r}^{0.4} \\approx ${s(r ** 0.4)}$:

$$e = 1 - \\frac{${s(factor)}}{${s(r ** 0.4)}} \\approx ${s(e)}\\%.$$

**Check.** An Otto cycle with the same compression ratio would reach $${s(100 * (1 - r ** -0.4))}\\%$; the Diesel cycle falls a little short, as its factor greater than one says. ✓`,
        `先算预胀因子：

$$\\frac{r_c^{\\gamma} - 1}{\\gamma\\,(r_c - 1)} = \\frac{${rc}^{1.4} - 1}{1.4 \\times ${s(rc - 1)}} \\approx \\frac{${s(rc ** g - 1)}}{${s(g * (rc - 1))}} \\approx ${s(factor)}.$$

再用 $r^{\\gamma - 1} = ${r}^{0.4} \\approx ${s(r ** 0.4)}$：

$$e = 1 - \\frac{${s(factor)}}{${s(r ** 0.4)}} \\approx ${s(e)}\\%.$$

**检验。** 相同压缩比的奥托循环可达 $${s(100 * (1 - r ** -0.4))}\\%$；狄塞尔循环略低，正如那个大于一的因子所示。✓`,
      ),
    );
  },
};

/** ottoAndDiesel is the topic of the idealized cycles of petrol and Diesel engines. */
export const ottoAndDiesel: TopicDef = {
  id: "otto-and-diesel-cycles",
  title: t("Otto and Diesel cycles", "奥托循环与狄塞尔循环"),
  summary: t(
    "The idealized cycles of petrol and Diesel engines: e = 1 − r^(1−γ), the temperature after compression, and the cutoff ratio.",
    "汽油机和柴油机的理想循环：e = 1 − r^(1−γ)，压缩后的温度，以及预胀比。",
  ),
  strand: "thermal",
  prerequisites: ["carnot-cycles-and-refrigerators"],
  encompasses: [],
  intro: t(
    `A real car engine burns fuel inside its cylinders, takes in fresh air and throws out exhaust each cycle. Physics can still say a lot about it by replacing it with an idealized cycle of adiabats and steps at constant volume or pressure.

The petrol engine becomes the Otto cycle, whose efficiency depends only on how hard the mixture is compressed.

The Diesel engine heats its air by compression alone and burns its fuel at constant pressure. Its cycle shows why such engines are built with much higher compression ratios.`,
    `真实的汽车发动机在气缸内燃烧燃料，每个循环吸入新鲜空气、排出废气。尽管如此，用由绝热过程以及等体积、等压过程组成的理想循环来代替它，物理学仍能说出很多。

汽油机变成奥托循环，它的效率只取决于混合物被压缩的程度。

柴油机仅靠压缩加热空气，并在等压下燃烧燃料。它的循环说明了这类发动机为什么采用高得多的压缩比。`,
  ),
  knowledgePoints: [ottoKP, compressKP, dieselKP],
};

// Enthalpy and the Rankine cycle

/** boilCases are a liquid (English and Chinese names), a mass in g, its molar mass in g/mol, its boiling point at 1 atm in K and its latent heat of vaporization in kJ/kg. */
const boilCases: readonly (readonly [string, string, number, number, number, number])[] = [
  ["water", "水", 100, 18, 373, 2260],
  ["ethanol", "乙醇", 100, 46, 351, 841],
  ["liquid nitrogen", "液氮", 100, 28, 77, 199],
  ["water", "水", 250, 18, 373, 2260],
  ["ethanol", "乙醇", 500, 46, 351, 841],
  ["liquid nitrogen", "液氮", 1000, 28, 77, 199],
  ["water", "水", 18, 18, 373, 2260],
  ["ethanol", "乙醇", 46, 46, 351, 841],
  ["liquid nitrogen", "液氮", 280, 28, 77, 199],
  ["water", "水", 1000, 18, 373, 2260],
  ["ethanol", "乙醇", 200, 46, 351, 841],
  ["liquid nitrogen", "液氮", 50, 28, 77, 199],
];

const enthalpyKP: KnowledgePointDef = {
  id: "enthalpy-and-heat-at-constant-pressure",
  title: t("Enthalpy", "焓"),
  explanation: t(
    `Many processes happen open to the air, at constant pressure. Then a system that expands by $\\Delta V$ pushes the atmosphere back and does work $P\\,\\Delta V$, so by the first law the heat it takes in is $Q = \\Delta U + P\\,\\Delta V$. That is the change of the **enthalpy**

$$H = U + PV, \\qquad Q = \\Delta H \\quad \\text{at constant pressure.}$$

Enthalpy is the energy you would need to create the system out of nothing and also make room for it. Tables of latent heats, heats of reaction and the properties of steam list enthalpies, because they are measured at constant pressure.

When a liquid boils, its vapour takes up far more room than the liquid, so $P\\,\\Delta V \\approx PV_{\\text{gas}} = nRT$, and the change of internal energy is $\\Delta U = \\Delta H - nRT$.

> **Watch out.** The latent heat is $\\Delta H$, not $\\Delta U$: part of it goes into pushing the atmosphere back. The volume of the liquid is negligible next to that of the vapour.`,
    `许多过程在敞开的大气中、在等压下进行。系统膨胀 $\\Delta V$ 时推开大气，做功 $P\\,\\Delta V$，所以由第一定律，它吸收的热量是 $Q = \\Delta U + P\\,\\Delta V$。这就是**焓**的变化：

$$H = U + PV, \\qquad Q = \\Delta H \\quad \\text{（等压下）。}$$

焓是凭空造出这个系统、并为它腾出空间所需的能量。潜热、反应热和水蒸气性质的数据表列出的都是焓，因为它们都在等压下测量。

液体沸腾时，蒸气占的空间远大于液体，所以 $P\\,\\Delta V \\approx PV_{\\text{气}} = nRT$，内能的变化为 $\\Delta U = \\Delta H - nRT$。

> **注意。** 潜热是 $\\Delta H$，不是 $\\Delta U$：其中一部分用于推开大气。液体的体积与蒸气相比可以忽略。`,
  ),
  generate(rng) {
    const [en, zh, m, M, T, L] = rng.cycle(boilCases);
    const dH = (m / 1000) * L;
    const work = ((m / M) * R * T) / 1000;
    const dU = dH - work;
    return ask(
      t(
        `$${m}\\ \\mathrm{g}$ of ${en} (molar mass $${M}\\ \\mathrm{g/mol}$) boils away at its boiling point, $${T}\\ \\mathrm{K}$, at atmospheric pressure. Its latent heat of vaporization is $${L}\\ \\mathrm{kJ/kg}$. By how much does its internal energy increase, in kJ? Treat the vapour as an ideal gas. (${RTex}.)`,
        `$${m}\\ \\mathrm{g}$ ${zh}（摩尔质量 $${M}\\ \\mathrm{g/mol}$）在大气压下、在沸点 $${T}\\ \\mathrm{K}$ 全部汽化。它的汽化潜热为 $${L}\\ \\mathrm{kJ/kg}$。它的内能增加多少千焦？把蒸气看作理想气体。（${RTex}。）`,
      ),
      dU,
      "kJ",
      [
        slip(
          dH,
          t(
            "The latent heat is the change of enthalpy; part of it is the work of pushing the atmosphere back.",
            "潜热是焓的变化；其中一部分是推开大气所做的功。",
          ),
        ),
        slip(
          dH + work,
          t(
            "The vapour does work on the atmosphere: subtract $P\\,\\Delta V$, do not add it.",
            "蒸气对大气做功：要减去 $P\\,\\Delta V$，不是加上。",
          ),
        ),
        slip(
          dH - (m * R * T) / 1000,
          t(
            "$P\\,\\Delta V = nRT$ with $n$ in moles, $n = \\frac{m}{M}$.",
            "$P\\,\\Delta V = nRT$ 中的 $n$ 是摩尔数，$n = \\frac{m}{M}$。",
          ),
        ),
      ],
      t(
        `The heat taken in at constant pressure is the change of enthalpy: $\\Delta H = mL = ${s(m / 1000)}\\ \\mathrm{kg} \\times ${L}\\ \\mathrm{kJ/kg} \\approx ${sq(dH, "kJ")}$. The vapour, $n = \\frac{${m}}{${M}} \\approx ${s(m / M)}\\ \\mathrm{mol}$, pushes the atmosphere back by doing work

$$P\\,\\Delta V \\approx nRT = ${s(m / M)} \\times 8.31 \\times ${T} \\approx ${sq(work, "kJ")}.$$

So $\\Delta U = \\Delta H - P\\,\\Delta V \\approx ${s(dH)} - ${s(work)} \\approx ${sq(dU, "kJ")}$.

**Check.** The work is only a small fraction, $${s((100 * work) / dH)}\\%$, of the latent heat: most of it goes into pulling the molecules apart. ✓`,
        `等压下吸收的热量就是焓的变化：$\\Delta H = mL = ${s(m / 1000)}\\ \\mathrm{kg} \\times ${L}\\ \\mathrm{kJ/kg} \\approx ${sq(dH, "kJ")}$。蒸气的物质的量为 $n = \\frac{${m}}{${M}} \\approx ${s(m / M)}\\ \\mathrm{mol}$，它推开大气所做的功为

$$P\\,\\Delta V \\approx nRT = ${s(m / M)} \\times 8.31 \\times ${T} \\approx ${sq(work, "kJ")}.$$

所以 $\\Delta U = \\Delta H - P\\,\\Delta V \\approx ${s(dH)} - ${s(work)} \\approx ${sq(dU, "kJ")}$。

**检验。** 这部分功只占潜热的一小部分，$${s((100 * work) / dH)}\\%$：大部分用于把分子彼此拉开。✓`,
      ),
    );
  },
};

/** rankineCases are the enthalpies in kJ/kg of the water leaving the condenser, the steam leaving the boiler and the wet steam leaving the turbine. */
const rankineCases: readonly (readonly [number, number, number])[] = [
  [192, 3230, 2150],
  [192, 3375, 2210],
  [226, 3316, 2280],
  [251, 3422, 2340],
  [192, 3658, 2310],
  [289, 3448, 2400],
  [226, 3230, 2190],
  [251, 3375, 2270],
  [192, 3448, 2250],
  [289, 3316, 2380],
  [226, 3658, 2360],
  [251, 3230, 2220],
];

const rankineKP: KnowledgePointDef = {
  id: "efficiency-of-a-rankine-cycle",
  title: t("The efficiency of the Rankine cycle", "朗肯循环的效率"),
  explanation: t(
    `A power station boils water. Its idealized cycle, the **Rankine cycle**, has four steps:

1. a pump pushes water from the condenser into the boiler at high pressure;
2. the boiler heats it at constant pressure into hot steam, heat $Q_h$;
3. the steam expands adiabatically through a turbine, doing work, and leaves partly condensed;
4. the condenser turns it back to water at constant pressure, heat $Q_l$.

The boiler and condenser work at constant pressure, so their heats are differences of enthalpy, read from steam tables. Call the enthalpies per kilogram $H_1$ of water leaving the condenser, $H_3$ of steam leaving the boiler and $H_4$ of steam leaving the turbine. The pump does so little work that the water entering the boiler still has $H_2 \\approx H_1$. So

$$e = 1 - \\frac{Q_l}{Q_h} \\approx 1 - \\frac{H_4 - H_1}{H_3 - H_1} = \\frac{H_3 - H_4}{H_3 - H_1}.$$

> **Watch out.** Heat is a difference of enthalpies, never one enthalpy on its own: the zero of $H$ in a steam table is arbitrary. The numerator is the turbine's work, $H_3 - H_4$.`,
    `发电站靠烧开水发电。它的理想循环叫**朗肯循环**，分四步：

1. 水泵把冷凝器中的水以高压压入锅炉；
2. 锅炉在等压下把水加热成高温蒸汽，吸热 $Q_h$；
3. 蒸汽在汽轮机中绝热膨胀，对外做功，离开时已部分凝结；
4. 冷凝器在等压下把它变回水，放热 $Q_l$。

锅炉和冷凝器在等压下工作，所以它们的热量是焓的差值，可从水蒸气表中查得。把每千克的焓记为：离开冷凝器的水 $H_1$，离开锅炉的蒸汽 $H_3$，离开汽轮机的蒸汽 $H_4$。水泵做的功很少，进入锅炉的水仍有 $H_2 \\approx H_1$。所以

$$e = 1 - \\frac{Q_l}{Q_h} \\approx 1 - \\frac{H_4 - H_1}{H_3 - H_1} = \\frac{H_3 - H_4}{H_3 - H_1}.$$

> **注意。** 热量是焓的差值，从来不是单个焓值：水蒸气表中焓的零点是任意选定的。分子是汽轮机做的功 $H_3 - H_4$。`,
  ),
  generate(rng) {
    const [H1, H3, H4] = rng.cycle(rankineCases);
    const e = (100 * (H3 - H4)) / (H3 - H1);
    return ask(
      t(
        `In an idealized steam power plant, the water leaving the condenser has enthalpy $${H1}\\ \\mathrm{kJ/kg}$, the steam leaving the boiler $${H3}\\ \\mathrm{kJ/kg}$, and the steam leaving the turbine $${H4}\\ \\mathrm{kJ/kg}$. Neglecting the pump's work, what is the plant's efficiency, in percent?`,
        `在一座理想化的蒸汽发电站中，离开冷凝器的水的焓为 $${H1}\\ \\mathrm{kJ/kg}$，离开锅炉的蒸汽为 $${H3}\\ \\mathrm{kJ/kg}$，离开汽轮机的蒸汽为 $${H4}\\ \\mathrm{kJ/kg}$。忽略水泵的功，电站的效率是百分之几？`,
      ),
      e,
      "%",
      [
        slip(
          (100 * (H3 - H4)) / H3,
          t(
            "The heat from the boiler is $H_3 - H_1$, not $H_3$: only differences of enthalpy count.",
            "锅炉提供的热量是 $H_3 - H_1$，不是 $H_3$：只有焓的差值才有意义。",
          ),
        ),
        slip(
          (100 * (H4 - H1)) / (H3 - H1),
          t(
            "That is the fraction of the heat let out in the condenser; the efficiency is the rest.",
            "那是在冷凝器中放出的热量所占比例；效率是其余部分。",
          ),
        ),
        slip(
          (100 * (H3 - H4)) / (H4 - H1),
          t(
            "Divide the work by the heat put in, $H_3 - H_1$, not by the heat let out.",
            "要用功除以吸收的热量 $H_3 - H_1$，不是除以放出的热量。",
          ),
        ),
      ],
      t(
        `Per kilogram of water, the boiler supplies $Q_h = H_3 - H_1 = ${H3} - ${H1} = ${H3 - H1}\\ \\mathrm{kJ}$, and the turbine delivers $W = H_3 - H_4 = ${H3} - ${H4} = ${H3 - H4}\\ \\mathrm{kJ}$.

$$e = \\frac{W}{Q_h} = \\frac{${H3 - H4}}{${H3 - H1}} \\approx ${s(e)}\\%.$$

**Check.** The condenser takes $H_4 - H_1 = ${H4 - H1}\\ \\mathrm{kJ}$, and $${H3 - H4} + ${H4 - H1} = ${H3 - H1}$: energy balances. About a third is typical of a steam plant. ✓`,
        `每千克水，锅炉提供 $Q_h = H_3 - H_1 = ${H3} - ${H1} = ${H3 - H1}\\ \\mathrm{kJ}$，汽轮机输出 $W = H_3 - H_4 = ${H3} - ${H4} = ${H3 - H4}\\ \\mathrm{kJ}$。

$$e = \\frac{W}{Q_h} = \\frac{${H3 - H4}}{${H3 - H1}} \\approx ${s(e)}\\%.$$

**检验。** 冷凝器带走 $H_4 - H_1 = ${H4 - H1}\\ \\mathrm{kJ}$，而 $${H3 - H4} + ${H4 - H1} = ${H3 - H1}$：能量守恒。三分之一左右正是蒸汽电站的典型值。✓`,
      ),
    );
  },
};

/** turbineCases are a mass flow of steam in kg/s and the enthalpies in kJ/kg entering and leaving the turbine. */
const turbineCases: readonly (readonly [number, number, number])[] = [
  [100, 3230, 2150],
  [250, 3375, 2210],
  [50, 3316, 2280],
  [400, 3422, 2340],
  [80, 3658, 2310],
  [150, 3448, 2400],
  [300, 3230, 2190],
  [120, 3375, 2270],
  [500, 3448, 2250],
  [60, 3316, 2380],
  [200, 3658, 2360],
  [350, 3230, 2220],
];

const turbineKP: KnowledgePointDef = {
  id: "power-of-a-steam-turbine",
  title: t("The power of a steam turbine", "汽轮机的功率"),
  explanation: t(
    `Steam flows steadily through a turbine. Each kilogram enters with enthalpy $H_{\\text{in}}$ and leaves with $H_{\\text{out}}$; in between it does work on the blades. Why enthalpy and not internal energy? To push a kilogram in, the steam behind it does work $P_{\\text{in}}V_{\\text{in}}$ on it; to push it out, it does work $P_{\\text{out}}V_{\\text{out}}$ on the steam ahead. Adding these to $U$ gives $H$. With no heat lost, the **steady-flow energy equation** says the shaft power is

$$P = \\dot m\\,(H_{\\text{in}} - H_{\\text{out}}),$$

where $\\dot m$ is the mass of steam per second.

> **Watch out.** Enthalpies in tables are per kilogram in $\\mathrm{kJ/kg}$; with $\\dot m$ in $\\mathrm{kg/s}$ the power comes out in kilowatts. Divide by a thousand for megawatts.`,
    `蒸汽稳定地流过汽轮机。每千克蒸汽进入时焓为 $H_{\\text{进}}$，离开时为 $H_{\\text{出}}$；其间它对叶片做功。为什么用焓而不用内能？把一千克蒸汽推进来，后面的蒸汽对它做功 $P_{\\text{进}}V_{\\text{进}}$；把它推出去，它要对前面的蒸汽做功 $P_{\\text{出}}V_{\\text{出}}$。把这两项加到 $U$ 上就得到 $H$。没有热损失时，**稳定流动能量方程**说轴功率为

$$P = \\dot m\\,(H_{\\text{进}} - H_{\\text{出}}),$$

其中 $\\dot m$ 是每秒流过的蒸汽质量。

> **注意。** 表中的焓是每千克的值，单位为 $\\mathrm{kJ/kg}$；$\\dot m$ 用 $\\mathrm{kg/s}$ 时功率的单位是千瓦。要得到兆瓦，再除以一千。`,
  ),
  generate(rng) {
    const [m, Hin, Hout] = rng.cycle(turbineCases);
    const P = (m * (Hin - Hout)) / 1000;
    return ask(
      t(
        `Steam flows through a turbine at $${m}\\ \\mathrm{kg/s}$, entering with enthalpy $${Hin}\\ \\mathrm{kJ/kg}$ and leaving with $${Hout}\\ \\mathrm{kJ/kg}$. No heat is lost. What power does the turbine deliver, in MW?`,
        `蒸汽以 $${m}\\ \\mathrm{kg/s}$ 流过汽轮机，进入时焓为 $${Hin}\\ \\mathrm{kJ/kg}$，离开时为 $${Hout}\\ \\mathrm{kJ/kg}$。没有热损失。汽轮机输出的功率是多少兆瓦？`,
      ),
      P,
      "MW",
      [
        slip(
          (m * Hin) / 1000,
          t("Only the drop in enthalpy becomes work: use $H_{\\text{in}} - H_{\\text{out}}$.", "只有焓的减少量变成功：要用进、出焓之差。"),
        ),
        slip(
          m * (Hin - Hout),
          t(
            "$\\mathrm{kg/s} \\times \\mathrm{kJ/kg}$ gives kilowatts; divide by $1000$ for megawatts.",
            "$\\mathrm{kg/s} \\times \\mathrm{kJ/kg}$ 得到千瓦；除以 $1000$ 才是兆瓦。",
          ),
        ),
        slip((m * (Hin + Hout)) / 1000, t("The work is the difference of the enthalpies, not their sum.", "功是焓之差，不是焓之和。")),
      ],
      t(
        `Each kilogram gives up $H_{\\text{in}} - H_{\\text{out}} = ${Hin} - ${Hout} = ${Hin - Hout}\\ \\mathrm{kJ}$ to the blades. With $${m}\\ \\mathrm{kg}$ passing each second,

$$P = \\dot m\\,\\Delta H = ${m} \\times ${Hin - Hout}\\ \\mathrm{kW} = ${m * (Hin - Hout)}\\ \\mathrm{kW} \\approx ${sq(P, "MW")}.$$

**Check.** Units: $\\mathrm{kg/s} \\times \\mathrm{kJ/kg} = \\mathrm{kJ/s} = \\mathrm{kW}$. Large power-station turbines indeed deliver tens to hundreds of megawatts. ✓`,
        `每千克蒸汽交给叶片 $H_{\\text{进}} - H_{\\text{出}} = ${Hin} - ${Hout} = ${Hin - Hout}\\ \\mathrm{kJ}$。每秒流过 $${m}\\ \\mathrm{kg}$：

$$P = \\dot m\\,\\Delta H = ${m} \\times ${Hin - Hout}\\ \\mathrm{kW} = ${m * (Hin - Hout)}\\ \\mathrm{kW} \\approx ${sq(P, "MW")}.$$

**检验。** 单位：$\\mathrm{kg/s} \\times \\mathrm{kJ/kg} = \\mathrm{kJ/s} = \\mathrm{kW}$。大型电站汽轮机的功率确实是几十到几百兆瓦。✓`,
      ),
    );
  },
};

/** rankineCycle is the topic of enthalpy and the steam power plant. */
export const rankineCycle: TopicDef = {
  id: "rankine-cycle-and-steam-engines",
  title: t("Enthalpy and the Rankine cycle", "焓与朗肯循环"),
  summary: t(
    "H = U + PV and heat at constant pressure; the Rankine cycle of a steam power plant; turbine power from a drop in enthalpy.",
    "H = U + PV 与等压下的热量；蒸汽发电站的朗肯循环；由焓降算汽轮机功率。",
  ),
  strand: "thermal",
  prerequisites: ["otto-and-diesel-cycles"],
  encompasses: [],
  intro: t(
    `Most of the world's electricity still comes from boiling water: coal, gas, nuclear and solar-thermal plants all drive turbines with steam.

Steam is no ideal gas, so engineers describe it with measured tables. The quantity those tables give is the enthalpy, the energy that counts when a fluid works at constant pressure or flows through a machine.

With enthalpy, the cycle of a power station, the Rankine cycle, reduces to subtractions, and so does the power of its turbine.`,
    `世界上大部分电力仍然来自烧开水：煤电、燃气、核电和光热电站都用蒸汽推动汽轮机。

蒸汽不是理想气体，所以工程师用实测的数据表来描述它。这些表给出的量是焓：当流体在等压下工作或流过机器时，起作用的正是这种能量。

有了焓，发电站的循环，即朗肯循环，就化为几次减法，汽轮机的功率也是如此。`,
  ),
  knowledgePoints: [enthalpyKP, rankineKP, turbineKP],
};

// Refrigeration cycles

/** throttleCases are the enthalpies in kJ/kg of the liquid entering the valve, and of the saturated liquid and vapour on the cold side. */
const throttleCases: readonly (readonly [number, number, number])[] = [
  [256, 174, 387],
  [241, 174, 387],
  [227, 187, 393],
  [256, 187, 393],
  [272, 200, 399],
  [241, 166, 383],
  [287, 200, 399],
  [227, 166, 383],
  [272, 187, 393],
  [256, 166, 383],
  [287, 174, 387],
  [241, 200, 399],
];

const throttleKP: KnowledgePointDef = {
  id: "throttling-keeps-enthalpy",
  title: t("Throttling", "节流"),
  explanation: t(
    `A refrigerator cools its fluid, the **refrigerant**, by forcing it through a narrow valve or porous plug from high pressure to low. This is **throttling**. No heat flows and no shaft does work, so by the same accounting as for a turbine

$$H_{\\text{in}} = H_{\\text{out}}:$$

throttling keeps the enthalpy fixed. A liquid near its boiling point at high pressure comes out at low pressure as a cold mixture of liquid and vapour: some of it boils, and the energy to break it apart comes from the rest, which cools. If the mixture has a fraction $x$ of vapour, and the saturated liquid and vapour at the low pressure have enthalpies $H_l$ and $H_g$, then $H_{\\text{in}} = (1 - x)H_l + xH_g$, so

$$x = \\frac{H_{\\text{in}} - H_l}{H_g - H_l}.$$

> **Watch out.** Throttling is not adiabatic expansion against a piston: no work is extracted, so $H$, not $S$, stays fixed. The fraction $x$ is of vapour; the liquid is $1 - x$.`,
    `制冷机让它的工质，即**制冷剂**，从高压经过狭窄的阀门或多孔塞流向低压，使它变冷。这就是**节流**。没有热量流动，也没有轴做功，所以按照与汽轮机相同的能量账，

$$H_{\\text{进}} = H_{\\text{出}}$$

节流保持焓不变。高压下接近沸点的液体在低压下流出时，变成冷的液体与蒸气的混合物：一部分沸腾，拆开它所需的能量来自其余部分，后者因而变冷。设混合物中蒸气占比例 $x$，低压下饱和液体和饱和蒸气的焓分别为 $H_l$ 和 $H_g$，则 $H_{\\text{进}} = (1 - x)H_l + xH_g$，所以

$$x = \\frac{H_{\\text{进}} - H_l}{H_g - H_l}.$$

> **注意。** 节流不是推动活塞的绝热膨胀：没有取出功，所以保持不变的是 $H$，不是 $S$。$x$ 是蒸气的比例；液体占 $1 - x$。`,
  ),
  generate(rng) {
    const [Hin, Hl, Hg] = rng.cycle(throttleCases);
    const x = (100 * (Hin - Hl)) / (Hg - Hl);
    return ask(
      t(
        `Liquid refrigerant with enthalpy $${Hin}\\ \\mathrm{kJ/kg}$ is throttled to a low pressure, where the saturated liquid has enthalpy $${Hl}\\ \\mathrm{kJ/kg}$ and the saturated vapour $${Hg}\\ \\mathrm{kJ/kg}$. What percentage of the refrigerant leaves the valve as vapour?`,
        `焓为 $${Hin}\\ \\mathrm{kJ/kg}$ 的液态制冷剂被节流到低压；在该压强下饱和液体的焓为 $${Hl}\\ \\mathrm{kJ/kg}$，饱和蒸气的焓为 $${Hg}\\ \\mathrm{kJ/kg}$。离开阀门的制冷剂中有百分之几是蒸气？`,
      ),
      x,
      "%",
      [
        slip(
          (100 * Hin) / Hg,
          t(
            "Measure from the liquid's enthalpy: $x = \\frac{H_{\\text{in}} - H_l}{H_g - H_l}$.",
            "要从液体的焓量起：$x = \\frac{H_{\\text{进}} - H_l}{H_g - H_l}$。",
          ),
        ),
        slip((100 * (Hg - Hin)) / (Hg - Hl), t("That is the fraction left as liquid.", "那是仍为液体的比例。")),
        slip(
          (100 * (Hin - Hl)) / Hg,
          t("Divide by the latent heat, $H_g - H_l$, not by $H_g$.", "要除以潜热 $H_g - H_l$，不是除以 $H_g$。"),
        ),
      ],
      t(
        `Throttling keeps the enthalpy, so the mixture leaving the valve still has $${Hin}\\ \\mathrm{kJ/kg}$. Turning a kilogram of liquid at the low pressure entirely into vapour would take $H_g - H_l = ${Hg - Hl}\\ \\mathrm{kJ}$; the mixture has $${Hin} - ${Hl} = ${Hin - Hl}\\ \\mathrm{kJ}$ more than liquid.

$$x = \\frac{${Hin - Hl}}{${Hg - Hl}} \\approx ${s(x)}\\%.$$

**Check.** $(1 - x)H_l + xH_g = ${s(1 - x / 100)} \\times ${Hl} + ${s(x / 100)} \\times ${Hg} \\approx ${Hin}\\ \\mathrm{kJ/kg}$, the enthalpy that went in. ✓`,
        `节流保持焓不变，所以离开阀门的混合物仍有 $${Hin}\\ \\mathrm{kJ/kg}$。在低压下把一千克液体全部变成蒸气需要 $H_g - H_l = ${Hg - Hl}\\ \\mathrm{kJ}$；混合物比液体多 $${Hin} - ${Hl} = ${Hin - Hl}\\ \\mathrm{kJ}$。

$$x = \\frac{${Hin - Hl}}{${Hg - Hl}} \\approx ${s(x)}\\%.$$

**检验。** $(1 - x)H_l + xH_g = ${s(1 - x / 100)} \\times ${Hl} + ${s(x / 100)} \\times ${Hg} \\approx ${Hin}\\ \\mathrm{kJ/kg}$，正是进入时的焓。✓`,
      ),
    );
  },
};

/** fridgeCases are the enthalpies in kJ/kg leaving the evaporator, leaving the compressor and leaving the condenser, and whether the machine is a refrigerator. */
const fridgeCases: readonly (readonly [number, number, number, boolean])[] = [
  [386, 425, 256, true],
  [392, 422, 241, true],
  [398, 428, 256, false],
  [403, 427, 272, true],
  [386, 430, 287, false],
  [392, 420, 227, true],
  [398, 431, 272, false],
  [403, 433, 287, true],
  [386, 418, 241, false],
  [392, 426, 256, false],
  [398, 424, 227, true],
  [403, 436, 241, false],
];

const fridgeKP: KnowledgePointDef = {
  id: "cop-from-enthalpies",
  title: t("The coefficient of performance from enthalpies", "由焓算制冷系数"),
  explanation: t(
    `A real refrigerator cycles its refrigerant through four parts:

1. in the **evaporator**, inside the cold box, the cold liquid–vapour mixture boils at low pressure, absorbing $Q_c$, and leaves as vapour with enthalpy $H_1$;
2. the **compressor** squeezes the vapour adiabatically, doing work $W$; it leaves hot, with $H_2$;
3. in the **condenser**, the coils at the back, it gives out $Q_h$ and condenses to liquid with $H_3$;
4. the **throttling valve** drops its pressure, with $H_4 = H_3$.

Each part works at steady flow, so heats and work are drops or rises in enthalpy: $Q_c = H_1 - H_4 = H_1 - H_3$, $W = H_2 - H_1$, $Q_h = H_2 - H_3$. A refrigerator wants $Q_c$, a heat pump wants $Q_h$:

$$\\mathrm{COP}_{\\text{fridge}} = \\frac{H_1 - H_3}{H_2 - H_1}, \\qquad \\mathrm{COP}_{\\text{pump}} = \\frac{H_2 - H_3}{H_2 - H_1}.$$

> **Watch out.** The work is only the compressor's, $H_2 - H_1$: the valve does none. A heat pump's COP is one more than a refrigerator's on the same cycle.`,
    `真实的制冷机让制冷剂在四个部件中循环：

1. 在冷箱内部的**蒸发器**中，冷的液汽混合物在低压下沸腾，吸收 $Q_c$，变成焓为 $H_1$ 的蒸气离开；
2. **压缩机**绝热压缩蒸气，做功 $W$；它变热离开，焓为 $H_2$；
3. 在**冷凝器**，即背面的盘管中，它放出 $Q_h$，凝结成焓为 $H_3$ 的液体；
4. **节流阀**降低它的压强，$H_4 = H_3$。

每个部件都处于稳定流动，所以热量和功都是焓的降低或升高：$Q_c = H_1 - H_4 = H_1 - H_3$，$W = H_2 - H_1$，$Q_h = H_2 - H_3$。制冷机要的是 $Q_c$，热泵要的是 $Q_h$：

$$\\mathrm{COP}_{\\text{制冷}} = \\frac{H_1 - H_3}{H_2 - H_1}, \\qquad \\mathrm{COP}_{\\text{热泵}} = \\frac{H_2 - H_3}{H_2 - H_1}.$$

> **注意。** 功只是压缩机做的 $H_2 - H_1$：节流阀不做功。在同一循环上，热泵的制冷系数比制冷机的大一。`,
  ),
  generate(rng) {
    const [H1, H2, H3, fridge] = rng.cycle(fridgeCases);
    const W = H2 - H1;
    const cop = fridge ? (H1 - H3) / W : (H2 - H3) / W;
    const other = fridge ? (H2 - H3) / W : (H1 - H3) / W;
    const machine = fridge ? t("a refrigerator", "制冷机") : t("a heat pump heating a house", "给房屋供暖的热泵");
    return ask(
      t(
        `In ${machine.en}, the refrigerant leaves the evaporator with enthalpy $${H1}\\ \\mathrm{kJ/kg}$, leaves the compressor with $${H2}\\ \\mathrm{kJ/kg}$ and leaves the condenser with $${H3}\\ \\mathrm{kJ/kg}$. What is its coefficient of performance?`,
        `在${machine["zh-CN"]}中，制冷剂离开蒸发器时焓为 $${H1}\\ \\mathrm{kJ/kg}$，离开压缩机时为 $${H2}\\ \\mathrm{kJ/kg}$，离开冷凝器时为 $${H3}\\ \\mathrm{kJ/kg}$。它的制冷系数是多少？`,
      ),
      cop,
      "",
      [
        slip(
          other,
          fridge
            ? t(
                "A refrigerator wants the heat drawn from the cold box, $H_1 - H_3$, not the heat given out.",
                "制冷机要的是从冷箱中吸出的热量 $H_1 - H_3$，不是放出的热量。",
              )
            : t("A heat pump wants the heat given to the house, $H_2 - H_3$.", "热泵要的是给房屋的热量 $H_2 - H_3$。"),
        ),
        slip(fridge ? H1 / W : H2 / W, t("Heats are differences of enthalpy: subtract $H_3$.", "热量是焓的差值：要减去 $H_3$。")),
        slip(
          1 / cop,
          t("The COP is heat moved divided by work, not work divided by heat.", "制冷系数是搬运的热量除以功，不是功除以热量。"),
        ),
      ],
      t(
        `The compressor's work per kilogram is $W = H_2 - H_1 = ${H2} - ${H1} = ${W}\\ \\mathrm{kJ}$. ${fridge ? `The heat drawn from the cold box is $Q_c = H_1 - H_3 = ${H1} - ${H3} = ${H1 - H3}\\ \\mathrm{kJ}$, because the valve keeps $H_4 = H_3$.` : `The heat given to the house in the condenser is $Q_h = H_2 - H_3 = ${H2} - ${H3} = ${H2 - H3}\\ \\mathrm{kJ}$.`}

$$\\mathrm{COP} = \\frac{${fridge ? H1 - H3 : H2 - H3}}{${W}} \\approx ${s(cop)}.$$

**Check.** $Q_h = Q_c + W$: $${H2 - H3} = ${H1 - H3} + ${W}$, so the heat-pump COP exceeds the refrigerator COP by exactly one. ✓`,
        `压缩机对每千克做功 $W = H_2 - H_1 = ${H2} - ${H1} = ${W}\\ \\mathrm{kJ}$。${fridge ? `从冷箱中吸出的热量为 $Q_c = H_1 - H_3 = ${H1} - ${H3} = ${H1 - H3}\\ \\mathrm{kJ}$，因为节流阀保持 $H_4 = H_3$。` : `在冷凝器中给房屋的热量为 $Q_h = H_2 - H_3 = ${H2} - ${H3} = ${H2 - H3}\\ \\mathrm{kJ}$。`}

$$\\mathrm{COP} = \\frac{${fridge ? H1 - H3 : H2 - H3}}{${W}} \\approx ${s(cop)}.$$

**检验。** $Q_h = Q_c + W$：$${H2 - H3} = ${H1 - H3} + ${W}$，所以热泵的制冷系数恰好比制冷机的大一。✓`,
      ),
    );
  },
};

/** pumpCases are an indoor and an outdoor temperature in °C and a measured coefficient of performance of a heat pump. */
const pumpCases: readonly (readonly [number, number, number])[] = [
  [20, 0, 4],
  [22, -5, 3],
  [35, 7, 4.5],
  [20, -10, 2.5],
  [45, 5, 3.2],
  [21, 2, 3.8],
  [40, -2, 2.8],
  [25, 10, 5],
  [50, 0, 2.6],
  [20, -15, 2.2],
  [30, 5, 4.2],
  [55, 10, 3],
];

const pumpKP: KnowledgePointDef = {
  id: "real-and-ideal-heat-pumps",
  title: t("Real heat pumps against the Carnot limit", "真实热泵与卡诺极限"),
  explanation: t(
    `No heat pump can beat a reversible one, whose coefficient of performance is $\\frac{T_h}{T_h - T_c}$. A real one falls short: the refrigerant must be colder than the outdoor air to draw heat from it and hotter than the indoor water or air to give heat to it, the compressor has friction, and throttling is irreversible. Engineers rate a machine by the fraction of the Carnot limit it reaches,

$$\\eta_{\\text{II}} = \\frac{\\mathrm{COP}_{\\text{real}}}{\\mathrm{COP}_{\\text{Carnot}}},$$

its **second-law efficiency**. Good heat pumps reach about half.

> **Watch out.** Put kelvins in the Carnot formula, with $T_h$ on top for a heat pump. The real COP is still well above one: a heat pump with a COP of 3 delivers three joules of heat for each joule of electricity.`,
    `任何热泵都比不过可逆热泵，后者的制冷系数为 $\\frac{T_h}{T_h - T_c}$。真实的热泵达不到：制冷剂必须比室外空气更冷才能从中吸热，必须比室内的水或空气更热才能向其放热；压缩机有摩擦；节流是不可逆的。工程师用机器达到卡诺极限的比例来评价它，

$$\\eta_{\\text{II}} = \\frac{\\mathrm{COP}_{\\text{实际}}}{\\mathrm{COP}_{\\text{卡诺}}},$$

称为**第二定律效率**。好的热泵约能达到一半。

> **注意。** 卡诺公式中要用开尔文，热泵的分子是 $T_h$。真实的制冷系数仍远大于一：制冷系数为 3 的热泵每消耗一焦耳电能可提供三焦耳热量。`,
  ),
  generate(rng) {
    const [ti, to, cop] = rng.cycle(pumpCases);
    const Th = ti + 273;
    const Tc = to + 273;
    const carnot = Th / (Th - Tc);
    const eta = (100 * cop) / carnot;
    return ask(
      t(
        `A heat pump delivers heat at $${ti}\\ {}^{\\circ}\\mathrm{C}$ while drawing it from outdoor air at $${to}\\ {}^{\\circ}\\mathrm{C}$. Its measured coefficient of performance is $${cop}$. What percentage of the Carnot limit is that?`,
        `一台热泵在 $${ti}\\ {}^{\\circ}\\mathrm{C}$ 供热，同时从 $${to}\\ {}^{\\circ}\\mathrm{C}$ 的室外空气中吸热。实测的制冷系数为 $${cop}$。这是卡诺极限的百分之几？`,
      ),
      eta,
      "%",
      [
        slip(
          (100 * cop) / (Tc / (Th - Tc)),
          t("For a heat pump the Carnot COP has $T_h$ on top, not $T_c$.", "热泵的卡诺制冷系数分子是 $T_h$，不是 $T_c$。"),
        ),
        ...(ti > 0 ? [slip((100 * cop) / (ti / (ti - to)), t("Use kelvins in the Carnot formula.", "卡诺公式中要用开尔文。"))] : []),
        slip(
          (100 * carnot) / cop,
          t("Divide the real COP by the Carnot COP, not the other way round.", "要用实际制冷系数除以卡诺制冷系数，不是反过来。"),
        ),
      ],
      t(
        `In kelvins, $T_h = ${Th}\\ \\mathrm{K}$ and $T_c = ${Tc}\\ \\mathrm{K}$, so the best possible heat pump would have

$$\\mathrm{COP}_{\\text{Carnot}} = \\frac{T_h}{T_h - T_c} = \\frac{${Th}}{${Th - Tc}} \\approx ${s(carnot)}.$$

The real one reaches $\\frac{${cop}}{${s(carnot)}} \\approx ${s(eta)}\\%$ of it.

**Check.** The fraction is below $100\\%$, as the second law demands, and the real COP is still above one. ✓`,
        `换成开尔文，$T_h = ${Th}\\ \\mathrm{K}$，$T_c = ${Tc}\\ \\mathrm{K}$，所以最好的热泵有

$$\\mathrm{COP}_{\\text{卡诺}} = \\frac{T_h}{T_h - T_c} = \\frac{${Th}}{${Th - Tc}} \\approx ${s(carnot)}.$$

真实热泵达到它的 $\\frac{${cop}}{${s(carnot)}} \\approx ${s(eta)}\\%$。

**检验。** 这个比例低于 $100\\%$，符合第二定律的要求；真实的制冷系数仍大于一。✓`,
      ),
    );
  },
};

/** refrigerationCycles is the topic of real refrigerators and heat pumps worked out with enthalpies. */
export const refrigerationCycles: TopicDef = {
  id: "refrigeration-cycles",
  title: t("Real refrigerators and heat pumps", "真实的制冷机与热泵"),
  summary: t(
    "Throttling keeps enthalpy fixed; the vapour-compression cycle and its COP from enthalpies; real heat pumps against the Carnot limit.",
    "节流保持焓不变；蒸气压缩循环及由焓算出的制冷系数；真实热泵与卡诺极限的比较。",
  ),
  strand: "thermal",
  prerequisites: ["rankine-cycle-and-steam-engines"],
  encompasses: [],
  intro: t(
    `A Carnot refrigerator is a thought experiment. The one in a kitchen boils a refrigerant in the cold box, compresses the vapour, condenses it in coils at the back, and lets it through a valve to start again.

Each part is a steady flow, so enthalpy tells what each one does, and the coefficient of performance follows from four numbers in a table.

The same cycle run to warm a house is a heat pump, and comparing it with the Carnot limit shows how much room is left for engineers to improve it.`,
    `卡诺制冷机只是思想实验。厨房里的冰箱让制冷剂在冷箱中沸腾，压缩蒸气，在背面的盘管中使它凝结，再让它通过阀门重新开始。

每个部件都是稳定流动，所以焓说明了每个部件的作用，制冷系数可以由表中的几个数算出。

同样的循环用来给房屋供暖就是热泵；把它与卡诺极限比较，可以看出工程师还有多少改进的余地。`,
  ),
  knowledgePoints: [throttleKP, fridgeKP, pumpKP],
};

// The van der Waals gas

/** vdwGases are a gas (English and Chinese names) with its van der Waals constants a in Pa·m⁶/mol² and b in m³/mol. */
const vdwGases: readonly (readonly [string, string, number, number])[] = [
  ["carbon dioxide", "二氧化碳", 0.364, 4.27e-5],
  ["nitrogen", "氮气", 0.137, 3.87e-5],
  ["water vapour", "水蒸气", 0.553, 3.05e-5],
  ["oxygen", "氧气", 0.138, 3.18e-5],
  ["argon", "氩气", 0.136, 3.22e-5],
  ["methane", "甲烷", 0.23, 4.31e-5],
];

/** vdwCases index a gas in vdwGases, with an amount in mol, a volume in L and a temperature in K. */
const vdwCases: readonly (readonly [number, number, number, number])[] = [
  [0, 1, 0.5, 300],
  [1, 2, 0.5, 200],
  [2, 1, 1, 600],
  [3, 3, 1, 250],
  [4, 2, 0.4, 300],
  [5, 1, 0.3, 250],
  [0, 2, 1, 320],
  [1, 1, 0.2, 150],
  [2, 2, 2, 700],
  [3, 1, 0.25, 200],
  [4, 4, 1, 180],
  [5, 2, 0.8, 300],
];

const vdwPressureKP: KnowledgePointDef = {
  id: "van-der-waals-pressure",
  title: t("The van der Waals equation", "范德瓦耳斯方程"),
  explanation: t(
    `Real molecules are not points, and they attract each other. Johannes van der Waals patched the ideal gas law for both:

$$\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT, \\qquad P = \\frac{nRT}{V - nb} - \\frac{an^2}{V^2}.$$

- $b$ is the volume a mole of molecules takes up themselves; the room left to move in is $V - nb$, which **raises** the pressure.
- $a$ measures the attraction. A molecule about to hit the wall is pulled back by the others, in proportion to their density $\\frac nV$, and the number hitting is also proportional to $\\frac nV$: the pressure is **lowered** by $\\frac{an^2}{V^2}$.

At low density both corrections vanish and the ideal gas law returns.

> **Watch out.** The attraction term carries $n^2$ and $V^2$. With $a$ in $\\mathrm{Pa \\cdot m^6/mol^2}$ and $b$ in $\\mathrm{m^3/mol}$, put $V$ in cubic metres: $1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$.`,
    `真实分子不是质点，而且彼此吸引。范德瓦耳斯对理想气体定律同时作了两项修正：

$$\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT, \\qquad P = \\frac{nRT}{V - nb} - \\frac{an^2}{V^2}.$$

- $b$ 是一摩尔分子自身所占的体积；能供分子运动的空间是 $V - nb$，这使压强**升高**。
- $a$ 衡量吸引力。将要撞墙的分子被其他分子往回拉，拉力与它们的密度 $\\frac nV$ 成正比；撞墙的分子数也与 $\\frac nV$ 成正比：压强因此**降低** $\\frac{an^2}{V^2}$。

密度低时两项修正都消失，回到理想气体定律。

> **注意。** 吸引项中是 $n^2$ 和 $V^2$。$a$ 的单位是 $\\mathrm{Pa \\cdot m^6/mol^2}$，$b$ 的单位是 $\\mathrm{m^3/mol}$，所以 $V$ 要用立方米：$1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$。`,
  ),
  generate(rng) {
    const [gi, n, VL, T] = rng.cycle(vdwCases);
    const [en, zh, a, b] = vdwGases[gi] as (typeof vdwGases)[number];
    const V = VL / 1000;
    const rep = (n * R * T) / (V - n * b);
    const att = (a * n * n) / (V * V);
    const P = (rep - att) / 1e6;
    return ask(
      t(
        `$${n}\\ \\mathrm{mol}$ of ${en} fills $${VL}\\ \\mathrm{L}$ at $${T}\\ \\mathrm{K}$. Using the van der Waals equation with $a = ${a}\\ \\mathrm{Pa \\cdot m^6/mol^2}$ and $b = ${s(b)}\\ \\mathrm{m^3/mol}$, find its pressure in MPa. (${RTex}.)`,
        `$${n}\\ \\mathrm{mol}$ ${zh}充满 $${VL}\\ \\mathrm{L}$ 的容器，温度为 $${T}\\ \\mathrm{K}$。用范德瓦耳斯方程，取 $a = ${a}\\ \\mathrm{Pa \\cdot m^6/mol^2}$，$b = ${s(b)}\\ \\mathrm{m^3/mol}$，求它的压强（MPa）。（${RTex}。）`,
      ),
      P,
      "MPa",
      [
        slip(
          (n * R * T) / V / 1e6,
          t(
            "That is the ideal gas pressure; the van der Waals equation corrects it for size and attraction.",
            "那是理想气体的压强；范德瓦耳斯方程要对分子大小和吸引力作修正。",
          ),
        ),
        slip(
          (rep + att) / 1e6,
          t("Attraction pulls molecules back from the wall: it lowers the pressure.", "吸引力把分子从墙边拉回：它使压强降低。"),
        ),
        slip(
          ((n * R * T) / V - att) / 1e6,
          t("The molecules' own volume leaves only $V - nb$ to move in.", "分子自身的体积使可运动的空间只剩 $V - nb$。"),
        ),
        ...(n !== 1
          ? [
              slip(
                (rep - (a * n) / (V * V)) / 1e6,
                t("The attraction term is $\\frac{an^2}{V^2}$: square $n$.", "吸引项是 $\\frac{an^2}{V^2}$：$n$ 要平方。"),
              ),
            ]
          : []),
      ],
      t(
        `In SI units $V = ${s(V)}\\ \\mathrm{m^3}$ and $nb = ${s(n * b)}\\ \\mathrm{m^3}$. The two terms are

$$\\frac{nRT}{V - nb} = \\frac{${n} \\times 8.31 \\times ${T}}{${s(V - n * b)}} \\approx ${sq(rep / 1e6, "MPa")}, \\qquad \\frac{an^2}{V^2} = \\frac{${a} \\times ${n * n}}{(${s(V)})^2} \\approx ${sq(att / 1e6, "MPa")}.$$

So $P \\approx ${s(rep / 1e6)} - ${s(att / 1e6)} \\approx ${sq(P, "MPa")}$.

**Check.** The ideal gas law would give $\\frac{nRT}{V} \\approx ${sq((n * R * T) / V / 1e6, "MPa")}$; the corrections are a modest fraction of it at this density, as they should be. ✓`,
        `用国际单位，$V = ${s(V)}\\ \\mathrm{m^3}$，$nb = ${s(n * b)}\\ \\mathrm{m^3}$。两项分别为

$$\\frac{nRT}{V - nb} = \\frac{${n} \\times 8.31 \\times ${T}}{${s(V - n * b)}} \\approx ${sq(rep / 1e6, "MPa")}, \\qquad \\frac{an^2}{V^2} = \\frac{${a} \\times ${n * n}}{(${s(V)})^2} \\approx ${sq(att / 1e6, "MPa")}.$$

所以 $P \\approx ${s(rep / 1e6)} - ${s(att / 1e6)} \\approx ${sq(P, "MPa")}$。

**检验。** 理想气体定律给出 $\\frac{nRT}{V} \\approx ${sq((n * R * T) / V / 1e6, "MPa")}$；在这个密度下修正只占其中不大的一部分，理应如此。✓`,
      ),
    );
  },
};

/** criticalCases index a gas in vdwGases and say which critical quantity to find. */
const criticalCases: readonly (readonly [number, "T" | "P"])[] = [
  [0, "T"],
  [1, "P"],
  [2, "T"],
  [3, "P"],
  [4, "T"],
  [5, "P"],
  [0, "P"],
  [1, "T"],
  [2, "P"],
  [3, "T"],
  [4, "P"],
  [5, "T"],
];

const criticalKP: KnowledgePointDef = {
  id: "critical-point-of-a-van-der-waals-gas",
  title: t("The critical point", "临界点"),
  explanation: t(
    `Draw the van der Waals isotherms $P(V)$. At high temperature they fall steadily, like the ideal gas's. At low temperature the attraction wins over part of the range and each isotherm has a dip and a bump: there the fluid splits into liquid and gas. Between the two kinds lies one **critical isotherm**, which only flattens for an instant at the **critical point**, where both

$$\\frac{\\partial P}{\\partial V} = 0 \\quad \\text{and} \\quad \\frac{\\partial^2 P}{\\partial V^2} = 0.$$

Solving these with the van der Waals equation gives

$$V_c = 3nb, \\qquad T_c = \\frac{8a}{27Rb}, \\qquad P_c = \\frac{a}{27b^2}.$$

Above $T_c$ no pressure can liquefy the gas: liquid and gas are no longer different.

> **Watch out.** Keep the numbers $8$ and $27$ in their places: $T_c$ has $\\frac{8}{27}$, $P_c$ has $\\frac{1}{27}$, and $P_c$ has $b^2$. The van der Waals values are only rough: for real gases they are off by tens of percent.`,
    `画出范德瓦耳斯等温线 $P(V)$。高温时它们像理想气体的一样单调下降。低温时吸引力在某一段占了上风，每条等温线都有一个凹谷和一个凸峰：在那里流体分成液体和气体。在两类之间有一条**临界等温线**，它只在**临界点**处瞬间变平，在那里同时有

$$\\frac{\\partial P}{\\partial V} = 0 \\quad \\text{和} \\quad \\frac{\\partial^2 P}{\\partial V^2} = 0.$$

把它们与范德瓦耳斯方程联立，得到

$$V_c = 3nb, \\qquad T_c = \\frac{8a}{27Rb}, \\qquad P_c = \\frac{a}{27b^2}.$$

高于 $T_c$ 时，多大的压强也不能使气体液化：液体与气体已没有区别。

> **注意。** 记准 $8$ 和 $27$ 的位置：$T_c$ 中是 $\\frac{8}{27}$，$P_c$ 中是 $\\frac{1}{27}$，且 $P_c$ 中是 $b^2$。范德瓦耳斯给出的值只是粗略的：对真实气体会差几十个百分点。`,
  ),
  generate(rng) {
    const [gi, which] = rng.cycle(criticalCases);
    const [en, zh, a, b] = vdwGases[gi] as (typeof vdwGases)[number];
    const Tc = (8 * a) / (27 * R * b);
    const Pc = a / (27 * b * b) / 1e6;
    const consts = `a = ${a}\\ \\mathrm{Pa \\cdot m^6/mol^2}$, $b = ${s(b)}\\ \\mathrm{m^3/mol}`;
    if (which === "T")
      return ask(
        t(
          `For ${en} the van der Waals constants are $${consts}$. What critical temperature does the van der Waals model predict, in K? (${RTex}.)`,
          `${zh}的范德瓦耳斯常量为 $${consts}$。范德瓦耳斯模型预言的临界温度是多少开尔文？（${RTex}。）`,
        ),
        Tc,
        "K",
        [
          slip(
            a / (R * b),
            t("$T_c = \\frac{8a}{27Rb}$: keep the factor $\\frac{8}{27}$.", "$T_c = \\frac{8a}{27Rb}$：不要丢掉因子 $\\frac{8}{27}$。"),
          ),
          slip(
            (27 * a) / (8 * R * b),
            t("The factor is $\\frac{8}{27}$, not $\\frac{27}{8}$.", "因子是 $\\frac{8}{27}$，不是 $\\frac{27}{8}$。"),
          ),
          slip((8 * a) / (27 * R * b * b) / 1e6, t("$T_c$ has $b$ to the first power.", "$T_c$ 中 $b$ 是一次方。")),
        ],
        t(
          `Setting the first and second derivatives of $P(V)$ to zero gives $T_c = \\frac{8a}{27Rb}$. Here

$$T_c = \\frac{8 \\times ${a}}{27 \\times 8.31 \\times ${s(b)}} \\approx ${sq(Tc, "K")}.$$

**Check.** Units: $\\frac{\\mathrm{Pa \\cdot m^6/mol^2}}{\\mathrm{J/(mol \\cdot K)} \\cdot \\mathrm{m^3/mol}} = \\frac{\\mathrm{J}}{\\mathrm{J/K}} = \\mathrm{K}$. Gases with stronger attraction, larger $a$, must be cooled less to liquefy. ✓`,
          `令 $P(V)$ 的一阶和二阶导数为零，得 $T_c = \\frac{8a}{27Rb}$。这里

$$T_c = \\frac{8 \\times ${a}}{27 \\times 8.31 \\times ${s(b)}} \\approx ${sq(Tc, "K")}.$$

**检验。** 单位：$\\frac{\\mathrm{Pa \\cdot m^6/mol^2}}{\\mathrm{J/(mol \\cdot K)} \\cdot \\mathrm{m^3/mol}} = \\frac{\\mathrm{J}}{\\mathrm{J/K}} = \\mathrm{K}$。吸引力越强（$a$ 越大）的气体，液化所需的降温越少。✓`,
        ),
      );
    return ask(
      t(
        `For ${en} the van der Waals constants are $${consts}$. What critical pressure does the van der Waals model predict, in MPa?`,
        `${zh}的范德瓦耳斯常量为 $${consts}$。范德瓦耳斯模型预言的临界压强是多少兆帕？`,
      ),
      Pc,
      "MPa",
      [
        slip(a / (b * b) / 1e6, t("$P_c = \\frac{a}{27b^2}$: divide by $27$.", "$P_c = \\frac{a}{27b^2}$：要除以 $27$。")),
        slip(a / (27 * b) / 1e6, t("$P_c$ has $b^2$ in the denominator.", "$P_c$ 的分母中是 $b^2$。")),
        slip((8 * a) / (27 * b * b) / 1e6, t("The $8$ belongs to $T_c$, not to $P_c$.", "因子 $8$ 属于 $T_c$，不属于 $P_c$。")),
      ],
      t(
        `Putting $V_c = 3nb$ and $T_c = \\frac{8a}{27Rb}$ back into the van der Waals equation gives $P_c = \\frac{a}{27b^2}$. Here

$$P_c = \\frac{${a}}{27 \\times (${s(b)})^2} \\approx ${sq(Pc * 1e6, "Pa")} \\approx ${sq(Pc, "MPa")}.$$

**Check.** Measured critical pressures of common gases are a few megapascals, a few tens of atmospheres, as this is. ✓`,
        `把 $V_c = 3nb$ 和 $T_c = \\frac{8a}{27Rb}$ 代回范德瓦耳斯方程，得 $P_c = \\frac{a}{27b^2}$。这里

$$P_c = \\frac{${a}}{27 \\times (${s(b)})^2} \\approx ${sq(Pc * 1e6, "Pa")} \\approx ${sq(Pc, "MPa")}.$$

**检验。** 常见气体实测的临界压强都是几兆帕，即几十个大气压，与此相符。✓`,
      ),
    );
  },
};

/** measuredCritical are a gas (English and Chinese names) with its measured critical temperature in K and critical pressure in MPa, and which constant to find. */
const measuredCritical: readonly (readonly [string, string, number, number, "a" | "b"])[] = [
  ["carbon dioxide", "二氧化碳", 304, 7.38, "a"],
  ["nitrogen", "氮气", 126, 3.39, "b"],
  ["water", "水", 647, 22.1, "a"],
  ["oxygen", "氧气", 155, 5.04, "b"],
  ["argon", "氩气", 151, 4.86, "a"],
  ["methane", "甲烷", 191, 4.6, "b"],
  ["helium", "氦", 5.2, 0.227, "a"],
  ["hydrogen", "氢气", 33.2, 1.3, "b"],
  ["ammonia", "氨", 406, 11.3, "a"],
  ["carbon dioxide", "二氧化碳", 304, 7.38, "b"],
  ["water", "水", 647, 22.1, "b"],
  ["nitrogen", "氮气", 126, 3.39, "a"],
];

const constantsKP: KnowledgePointDef = {
  id: "van-der-waals-constants-from-the-critical-point",
  title: t("Constants from the critical point", "由临界点求常量"),
  explanation: t(
    `The critical temperature and pressure are easy to measure, so in practice the constants $a$ and $b$ are found from them. Divide $T_c = \\frac{8a}{27Rb}$ by $P_c = \\frac{a}{27b^2}$: $\\frac{T_c}{P_c} = \\frac{8b}{R}$, so

$$b = \\frac{RT_c}{8P_c}, \\qquad a = 27b^2P_c = \\frac{27R^2T_c^2}{64P_c}.$$

$b$ is the volume of a mole of molecules packed together, tens of cubic centimetres; from it you can estimate the size of a molecule.

> **Watch out.** Put $P_c$ in pascals. $b$ comes out in $\\mathrm{m^3/mol}$; $1\\ \\mathrm{L/mol} = 10^{-3}\\ \\mathrm{m^3/mol}$.`,
    `临界温度和临界压强容易测量，所以实际上常量 $a$ 和 $b$ 是由它们求出的。把 $T_c = \\frac{8a}{27Rb}$ 除以 $P_c = \\frac{a}{27b^2}$：$\\frac{T_c}{P_c} = \\frac{8b}{R}$，所以

$$b = \\frac{RT_c}{8P_c}, \\qquad a = 27b^2P_c = \\frac{27R^2T_c^2}{64P_c}.$$

$b$ 是一摩尔分子紧密堆积时的体积，几十立方厘米；由它可以估计分子的大小。

> **注意。** $P_c$ 要用帕斯卡。$b$ 的单位是 $\\mathrm{m^3/mol}$；$1\\ \\mathrm{L/mol} = 10^{-3}\\ \\mathrm{m^3/mol}$。`,
  ),
  generate(rng) {
    const [en, zh, Tc, PcM, which] = rng.cycle(measuredCritical);
    const Pc = PcM * 1e6;
    const b = (R * Tc) / (8 * Pc);
    const a = (27 * R * R * Tc * Tc) / (64 * Pc);
    const given = `T_c = ${Tc}\\ \\mathrm{K}$ and $P_c = ${PcM}\\ \\mathrm{MPa}`;
    if (which === "b")
      return ask(
        t(
          `${en[0]?.toUpperCase()}${en.slice(1)} has its critical point at $${given}$. What van der Waals constant $b$ do these give, in L/mol? (${RTex}.)`,
          `${zh}的临界点为 $${given}$。由此得出的范德瓦耳斯常量 $b$ 是多少（L/mol）？（${RTex}。）`,
        ),
        b * 1000,
        "L/mol",
        [
          slip(((R * Tc) / Pc) * 1000, t("$b = \\frac{RT_c}{8P_c}$: divide by $8$.", "$b = \\frac{RT_c}{8P_c}$：要除以 $8$。")),
          slip(((8 * R * Tc) / Pc) * 1000, t("The $8$ goes in the denominator.", "$8$ 在分母上。")),
          slip(
            ((R * Tc) / (8 * Pc)) * 1e6,
            t(
              "$1\\ \\mathrm{m^3/mol} = 1000\\ \\mathrm{L/mol}$, not $10^6$.",
              "$1\\ \\mathrm{m^3/mol} = 1000\\ \\mathrm{L/mol}$，不是 $10^6$。",
            ),
          ),
        ],
        t(
          `Dividing the two critical formulas eliminates $a$: $\\frac{T_c}{P_c} = \\frac{8b}{R}$. So

$$b = \\frac{RT_c}{8P_c} = \\frac{8.31 \\times ${Tc}}{8 \\times ${s(Pc)}} \\approx ${sq(b, "m^3/mol")} \\approx ${sq(b * 1000, "L/mol")}.$$

**Check.** That is $${s(b * 1e6)}\\ \\mathrm{cm^3}$ per mole, about the volume of the liquid or solid, where the molecules touch. ✓`,
          `两个临界公式相除消去 $a$：$\\frac{T_c}{P_c} = \\frac{8b}{R}$。所以

$$b = \\frac{RT_c}{8P_c} = \\frac{8.31 \\times ${Tc}}{8 \\times ${s(Pc)}} \\approx ${sq(b, "m^3/mol")} \\approx ${sq(b * 1000, "L/mol")}.$$

**检验。** 即每摩尔 $${s(b * 1e6)}\\ \\mathrm{cm^3}$，大约是分子彼此接触的液体或固体的体积。✓`,
        ),
      );
    return ask(
      t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has its critical point at $${given}$. What van der Waals constant $a$ do these give, in $\\mathrm{Pa \\cdot m^6/mol^2}$? (${RTex}.)`,
        `${zh}的临界点为 $${given}$。由此得出的范德瓦耳斯常量 $a$ 是多少（$\\mathrm{Pa \\cdot m^6/mol^2}$）？（${RTex}。）`,
      ),
      a,
      "Pa·m^6/mol^2",
      [
        slip(
          (27 * R * Tc * Tc) / (64 * Pc),
          t("$a = \\frac{27R^2T_c^2}{64P_c}$: square $R$ as well as $T_c$.", "$a = \\frac{27R^2T_c^2}{64P_c}$：$R$ 也要平方。"),
        ),
        slip(
          (27 * R * R * Tc * Tc) / (8 * Pc),
          t(
            "$a = 27b^2P_c$ with $b = \\frac{RT_c}{8P_c}$ gives $64$, not $8$, in the denominator.",
            "把 $b = \\frac{RT_c}{8P_c}$ 代入 $a = 27b^2P_c$，分母是 $64$，不是 $8$。",
          ),
        ),
        slip((27 * R * R * Tc * Tc) / (64 * PcM), t("Put $P_c$ in pascals.", "$P_c$ 要用帕斯卡。")),
      ],
      t(
        `First $b = \\frac{RT_c}{8P_c} = \\frac{8.31 \\times ${Tc}}{8 \\times ${s(Pc)}} \\approx ${s(b)}\\ \\mathrm{m^3/mol}$. Then from $P_c = \\frac{a}{27b^2}$,

$$a = 27b^2P_c = 27 \\times (${s(b)})^2 \\times ${s(Pc)} \\approx ${s(a)}\\ \\mathrm{Pa \\cdot m^6/mol^2}.$$

**Check.** The single formula $\\frac{27R^2T_c^2}{64P_c}$ gives the same. Gases that liquefy easily, with high $T_c$, have large $a$: strong attraction. ✓`,
        `先求 $b = \\frac{RT_c}{8P_c} = \\frac{8.31 \\times ${Tc}}{8 \\times ${s(Pc)}} \\approx ${s(b)}\\ \\mathrm{m^3/mol}$。再由 $P_c = \\frac{a}{27b^2}$，

$$a = 27b^2P_c = 27 \\times (${s(b)})^2 \\times ${s(Pc)} \\approx ${s(a)}\\ \\mathrm{Pa \\cdot m^6/mol^2}.$$

**检验。** 用单一公式 $\\frac{27R^2T_c^2}{64P_c}$ 也得到同样结果。容易液化（$T_c$ 高）的气体 $a$ 大：吸引力强。✓`,
      ),
    );
  },
};

/** vanDerWaals is the topic of the van der Waals equation and its critical point. */
export const vanDerWaals: TopicDef = {
  id: "van-der-waals-gas",
  title: t("The van der Waals gas", "范德瓦耳斯气体"),
  summary: t(
    "(P + an²/V²)(V − nb) = nRT; the critical point V_c = 3nb, T_c = 8a/27Rb, P_c = a/27b²; a and b from measured critical points.",
    "(P + an²/V²)(V − nb) = nRT；临界点 V_c = 3nb，T_c = 8a/27Rb，P_c = a/27b²；由实测临界点求 a 和 b。",
  ),
  strand: "thermal",
  prerequisites: ["kinetic-theory-and-equipartition"],
  encompasses: [],
  intro: t(
    `The ideal gas law ignores two facts: molecules take up room, and they attract each other. Dense gases and liquids exist because of both.

The van der Waals equation adds one constant for each. It is still simple, yet it predicts that a gas turns to liquid below a critical temperature.

Its critical point links the two constants to quantities measured in the laboratory, and gives a first estimate of how big molecules are.`,
    `理想气体定律忽略了两个事实：分子占据空间，分子之间彼此吸引。稠密气体和液体正是因为这两点而存在。

范德瓦耳斯方程为每一点各加一个常量。它仍然简单，却能预言气体在临界温度以下会变成液体。

它的临界点把这两个常量与实验室中测得的量联系起来，并给出分子大小的初步估计。`,
  ),
  knowledgePoints: [vdwPressureKP, criticalKP, constantsKP],
};

// Phase stability and the Gibbs free energy

/** pressureGCases are a phase (a gas or a liquid, with English and Chinese names), an amount in mol, a molar volume in cm³ for a liquid, a temperature in K, and a starting and final pressure in bar. */
const pressureGCases: readonly (readonly ["gas" | "liquid", string, string, number, number, number, number, number])[] = [
  ["gas", "nitrogen", "氮气", 1, 0, 300, 1, 10],
  ["liquid", "water", "水", 1, 18, 300, 1, 100],
  ["gas", "helium", "氦气", 2, 0, 300, 1, 5],
  ["liquid", "ethanol", "乙醇", 1, 58, 300, 1, 200],
  ["gas", "argon", "氩气", 1, 0, 400, 2, 20],
  ["liquid", "mercury", "汞", 5, 14.8, 300, 1, 1000],
  ["gas", "oxygen", "氧气", 3, 0, 250, 1, 3],
  ["liquid", "water", "水", 10, 18, 300, 1, 500],
  ["gas", "carbon dioxide", "二氧化碳", 1, 0, 350, 5, 1],
  ["liquid", "benzene", "苯", 2, 89, 300, 1, 50],
  ["gas", "nitrogen", "氮气", 0.5, 0, 500, 1, 100],
  ["liquid", "water", "水", 1, 18, 300, 100, 1],
];

const pressureGKP: KnowledgePointDef = {
  id: "gibbs-free-energy-and-pressure",
  title: t("How the Gibbs free energy depends on pressure", "吉布斯自由能随压强的变化"),
  explanation: t(
    `From $dG = -S\\,dT + V\\,dP$, at constant temperature

$$\\left(\\frac{\\partial G}{\\partial P}\\right)_T = V.$$

Squeezing anything raises its Gibbs free energy, by an amount set by its volume:

- a liquid or solid hardly changes volume, so $\\Delta G = V\\,\\Delta P$;
- an ideal gas has $V = \\frac{nRT}{P}$, and integrating gives $\\Delta G = nRT\\ln\\frac{P_2}{P_1}$.

A gas, with its large volume, gains far more than a liquid from the same squeeze. That is why high pressure favours dense phases.

> **Watch out.** Use the gas formula only for a gas: a liquid's $G$ grows linearly and slowly with $P$. Convert to SI: $1\\ \\mathrm{bar} = 10^5\\ \\mathrm{Pa}$, $1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$.`,
    `由 $dG = -S\\,dT + V\\,dP$，在恒温下

$$\\left(\\frac{\\partial G}{\\partial P}\\right)_T = V.$$

压缩任何东西都会使它的吉布斯自由能升高，升高多少由它的体积决定：

- 液体或固体的体积几乎不变，所以 $\\Delta G = V\\,\\Delta P$；
- 理想气体 $V = \\frac{nRT}{P}$，积分得 $\\Delta G = nRT\\ln\\frac{P_2}{P_1}$。

体积大的气体在同样的压缩下增加的自由能远多于液体。这就是高压有利于稠密相的原因。

> **注意。** 气体公式只能用于气体：液体的 $G$ 随 $P$ 线性而缓慢地增大。要换算成国际单位：$1\\ \\mathrm{bar} = 10^5\\ \\mathrm{Pa}$，$1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$。`,
  ),
  generate(rng) {
    const [kind, en, zh, n, Vm, T, P1, P2] = rng.cycle(pressureGCases);
    if (kind === "gas") {
      const dG = n * R * T * Math.log(P2 / P1);
      return ask(
        t(
          `$${n}\\ \\mathrm{mol}$ of ${en}, an ideal gas, is taken from $${P1}\\ \\mathrm{bar}$ to $${P2}\\ \\mathrm{bar}$ at a constant $${T}\\ \\mathrm{K}$. By how much does its Gibbs free energy change, in J? (${RTex}.)`,
          `$${n}\\ \\mathrm{mol}$ ${zh}（理想气体）在恒温 $${T}\\ \\mathrm{K}$ 下从 $${P1}\\ \\mathrm{bar}$ 变到 $${P2}\\ \\mathrm{bar}$。它的吉布斯自由能改变多少焦耳？（${RTex}。）`,
        ),
        dG,
        "J",
        [
          slip(
            -dG,
            t(
              "$G$ rises when the pressure rises: $\\Delta G = nRT\\ln\\frac{P_2}{P_1}$.",
              "压强升高时 $G$ 增大：$\\Delta G = nRT\\ln\\frac{P_2}{P_1}$。",
            ),
          ),
          slip(
            n * R * T * (P2 / P1 - 1),
            t(
              "$V$ changes with $P$ for a gas: integrate $\\frac{nRT}{P}$ to get a logarithm.",
              "气体的 $V$ 随 $P$ 变化：对 $\\frac{nRT}{P}$ 积分得到对数。",
            ),
          ),
          slip(
            n * R * Math.log(P2 / P1),
            t("$\\Delta G = nRT\\ln\\frac{P_2}{P_1}$: include the temperature.", "$\\Delta G = nRT\\ln\\frac{P_2}{P_1}$：别忘了温度。"),
          ),
        ],
        t(
          `For an ideal gas at constant temperature, $\\frac{\\partial G}{\\partial P} = V = \\frac{nRT}{P}$, so integrating from $P_1$ to $P_2$,

$$\\Delta G = nRT\\ln\\frac{P_2}{P_1} = ${n} \\times 8.31 \\times ${T} \\times \\ln\\frac{${P2}}{${P1}} \\approx ${sq(dG, "J")}.$$

**Check.** ${P2 > P1 ? "The gas was squeezed, so its free energy rose" : "The gas expanded, so its free energy fell"}, and only the ratio of pressures matters, so the unit of pressure need not be converted. ✓`,
          `对恒温的理想气体，$\\frac{\\partial G}{\\partial P} = V = \\frac{nRT}{P}$，从 $P_1$ 积分到 $P_2$：

$$\\Delta G = nRT\\ln\\frac{P_2}{P_1} = ${n} \\times 8.31 \\times ${T} \\times \\ln\\frac{${P2}}{${P1}} \\approx ${sq(dG, "J")}.$$

**检验。** ${P2 > P1 ? "气体被压缩，自由能升高" : "气体膨胀，自由能降低"}；只有压强之比起作用，所以压强单位不必换算。✓`,
        ),
      );
    }
    const V = n * Vm * 1e-6;
    const dG = V * (P2 - P1) * 1e5;
    return ask(
      t(
        `$${n}\\ \\mathrm{mol}$ of liquid ${en} (molar volume $${Vm}\\ \\mathrm{cm^3/mol}$) is taken from $${P1}\\ \\mathrm{bar}$ to $${P2}\\ \\mathrm{bar}$ at a constant $${T}\\ \\mathrm{K}$. Treating it as incompressible, by how much does its Gibbs free energy change, in J?`,
        `$${n}\\ \\mathrm{mol}$ 液态${zh}（摩尔体积 $${Vm}\\ \\mathrm{cm^3/mol}$）在恒温 $${T}\\ \\mathrm{K}$ 下从 $${P1}\\ \\mathrm{bar}$ 变到 $${P2}\\ \\mathrm{bar}$。把它看作不可压缩的，它的吉布斯自由能改变多少焦耳？`,
      ),
      dG,
      "J",
      [
        slip(
          n * R * T * Math.log(P2 / P1),
          t(
            "That is the formula for an ideal gas; a liquid's volume hardly changes, so $\\Delta G = V\\,\\Delta P$.",
            "那是理想气体的公式；液体的体积几乎不变，所以 $\\Delta G = V\\,\\Delta P$。",
          ),
        ),
        slip(V * P2 * 1e5, t("Use the change of pressure, $P_2 - P_1$.", "要用压强的变化 $P_2 - P_1$。")),
        slip(
          n * Vm * (P2 - P1) * 1e5,
          t(
            "Convert $\\mathrm{cm^3}$ to $\\mathrm{m^3}$: multiply by $10^{-6}$.",
            "要把 $\\mathrm{cm^3}$ 换算成 $\\mathrm{m^3}$：乘以 $10^{-6}$。",
          ),
        ),
      ],
      t(
        `The liquid's volume is $V = ${n} \\times ${Vm}\\ \\mathrm{cm^3} = ${s(V)}\\ \\mathrm{m^3}$, and it stays nearly fixed, so $\\frac{\\partial G}{\\partial P} = V$ integrates simply:

$$\\Delta G = V\\,\\Delta P = ${s(V)} \\times ${s((P2 - P1) * 1e5)}\\ \\mathrm{Pa} \\approx ${sq(dG, "J")}.$$

**Check.** An ideal gas squeezed by the same ratio would change by $nRT\\ln\\frac{P_2}{P_1} \\approx ${sq(n * R * T * Math.log(P2 / P1), "J")}$, far more: dense phases are hardly affected by pressure. ✓`,
        `液体的体积 $V = ${n} \\times ${Vm}\\ \\mathrm{cm^3} = ${s(V)}\\ \\mathrm{m^3}$，几乎不变，所以 $\\frac{\\partial G}{\\partial P} = V$ 的积分很简单：

$$\\Delta G = V\\,\\Delta P = ${s(V)} \\times ${s((P2 - P1) * 1e5)}\\ \\mathrm{Pa} \\approx ${sq(dG, "J")}.$$

**检验。** 理想气体按同样的比例压缩，改变量为 $nRT\\ln\\frac{P_2}{P_1} \\approx ${sq(n * R * T * Math.log(P2 / P1), "J")}$，大得多：稠密相受压强的影响很小。✓`,
      ),
    );
  },
};

/** minerals are a pair of forms of a solid (English and Chinese names of the stable and the dense form), the Gibbs free energy of the dense form above the stable one at 1 bar and 298 K in kJ/mol, and how much smaller its molar volume is in cm³/mol. */
const minerals: readonly (readonly [string, string, string, string, number, number])[] = [
  ["graphite", "石墨", "diamond", "金刚石", 2.9, 1.89],
  ["calcite", "方解石", "aragonite", "文石", 1.04, 2.78],
  ["quartz", "石英", "coesite", "柯石英", 2.9, 2.05],
];

/** mineralCases index a pair in minerals, with a pressure in GPa, or 0 to ask for the pressure where the two forms are equally stable. */
const mineralCases: readonly (readonly [number, number])[] = [
  [0, 0],
  [1, 0],
  [2, 0],
  [0, 1],
  [1, 0.2],
  [2, 1],
  [0, 2],
  [1, 0.5],
  [2, 2],
  [0, 0.5],
  [1, 1],
  [2, 0.5],
];

const mineralKP: KnowledgePointDef = {
  id: "graphite-and-diamond",
  title: t("Which form is stable under pressure", "高压下哪种形态稳定"),
  explanation: t(
    `At fixed temperature and pressure a system settles in the phase of **lowest Gibbs free energy**. At room conditions diamond's $G$ is $2.9\\ \\mathrm{kJ/mol}$ above graphite's, so graphite is the stable form of carbon; diamonds survive only because the change is immeasurably slow.

Squeeze both. Each one's $G$ rises at the rate $\\frac{\\partial G}{\\partial P} = V$, and diamond, being denser, rises more slowly. The difference

$$\\Delta G(P) = \\Delta G(P_0) + \\Delta V\\,(P - P_0), \\qquad \\Delta V = V_{\\text{dense}} - V_{\\text{stable}} < 0,$$

falls as the pressure grows, and reaches zero at $P = P_0 + \\frac{\\Delta G(P_0)}{|\\Delta V|}$. Above that the dense form wins. Natural diamonds form deep in the Earth, where the pressure is that high.

> **Watch out.** The denser form has the **smaller** molar volume, so $\\Delta V$ is negative. With $\\Delta G$ in $\\mathrm{J/mol}$ and $\\Delta V$ in $\\mathrm{m^3/mol}$ the pressure comes out in pascals.`,
    `在恒定的温度和压强下，系统停留在**吉布斯自由能最低**的相。在常温常压下，金刚石的 $G$ 比石墨高 $2.9\\ \\mathrm{kJ/mol}$，所以石墨是碳的稳定形态；金刚石之所以能保存，只是因为转变慢得无法察觉。

压缩两者。各自的 $G$ 以 $\\frac{\\partial G}{\\partial P} = V$ 的速率升高，金刚石更致密，升得更慢。两者之差

$$\\Delta G(P) = \\Delta G(P_0) + \\Delta V\\,(P - P_0), \\qquad \\Delta V = V_{\\text{致密}} - V_{\\text{稳定}} < 0,$$

随压强增大而减小，在 $P = P_0 + \\frac{\\Delta G(P_0)}{|\\Delta V|}$ 时为零。超过这个压强，致密形态胜出。天然金刚石形成于地球深处，那里的压强正有这么高。

> **注意。** 致密形态的摩尔体积**较小**，所以 $\\Delta V$ 为负。$\\Delta G$ 用 $\\mathrm{J/mol}$、$\\Delta V$ 用 $\\mathrm{m^3/mol}$ 时，压强的单位是帕斯卡。`,
  ),
  generate(rng) {
    const [mi, PG] = rng.cycle(mineralCases);
    const [aEn, aZh, bEn, bZh, dG0, dV] = minerals[mi] as (typeof minerals)[number];
    const given = t(
      `At $298\\ \\mathrm{K}$ and $1\\ \\mathrm{bar}$, ${bEn}'s Gibbs free energy is $${dG0}\\ \\mathrm{kJ/mol}$ above that of ${aEn}, and its molar volume is $${dV}\\ \\mathrm{cm^3/mol}$ smaller.`,
      `在 $298\\ \\mathrm{K}$ 和 $1\\ \\mathrm{bar}$ 下，${bZh}的吉布斯自由能比${aZh}高 $${dG0}\\ \\mathrm{kJ/mol}$，摩尔体积小 $${dV}\\ \\mathrm{cm^3/mol}$。`,
    );
    if (PG === 0) {
      const P = (dG0 * 1e3) / (dV * 1e-6) / 1e9;
      return ask(
        t(
          `${given.en} Treating the volumes as constant, above what pressure, in GPa, is ${bEn} the stable form at this temperature?`,
          `${given["zh-CN"]}把体积看作不变，在这个温度下压强高于多少吉帕时${bZh}是稳定形态？`,
        ),
        P,
        "GPa",
        [
          slip(
            (dG0 * 1e3) / (dV * 1e-6) / 1e6,
            t(
              "$\\frac{\\mathrm{J/mol}}{\\mathrm{m^3/mol}}$ is pascals; $1\\ \\mathrm{GPa} = 10^9\\ \\mathrm{Pa}$.",
              "$\\frac{\\mathrm{J/mol}}{\\mathrm{m^3/mol}}$ 是帕斯卡；$1\\ \\mathrm{GPa} = 10^9\\ \\mathrm{Pa}$。",
            ),
          ),
          slip(dG0 / (dV * 1e-6) / 1e9, t("Convert kilojoules to joules.", "要把千焦换算成焦耳。")),
          slip(
            (dG0 * 1e3) / dV / 1e9,
            t(
              "Convert $\\mathrm{cm^3}$ to $\\mathrm{m^3}$: multiply by $10^{-6}$.",
              "要把 $\\mathrm{cm^3}$ 换算成 $\\mathrm{m^3}$：乘以 $10^{-6}$。",
            ),
          ),
        ],
        t(
          `Squeezing raises each form's $G$ by $V\\,\\Delta P$; the denser ${bEn} rises by $|\\Delta V|\\,\\Delta P$ less, so the gap closes when

$$\\Delta P = \\frac{\\Delta G}{|\\Delta V|} = \\frac{${s(dG0 * 1e3)}\\ \\mathrm{J/mol}}{${s(dV * 1e-6)}\\ \\mathrm{m^3/mol}} \\approx ${sq(P * 1e9, "Pa")} \\approx ${sq(P, "GPa")}.$$

The starting $1\\ \\mathrm{bar}$ is negligible beside this.

**Check.** That is about $${s(P * 1e4)}$ times atmospheric pressure, the kind reached tens to hundreds of kilometres underground. ✓`,
          `压缩使每种形态的 $G$ 升高 $V\\,\\Delta P$；更致密的${bZh}少升高 $|\\Delta V|\\,\\Delta P$，所以差距在

$$\\Delta P = \\frac{\\Delta G}{|\\Delta V|} = \\frac{${s(dG0 * 1e3)}\\ \\mathrm{J/mol}}{${s(dV * 1e-6)}\\ \\mathrm{m^3/mol}} \\approx ${sq(P * 1e9, "Pa")} \\approx ${sq(P, "GPa")}$$

时消失。起始的 $1\\ \\mathrm{bar}$ 与此相比可以忽略。

**检验。** 这约是大气压的 $${s(P * 1e4)}$ 倍，地下几十到几百千米处才有这样的压强。✓`,
        ),
      );
    }
    const dG = dG0 - dV * 1e-6 * PG * 1e9 * 1e-3;
    return ask(
      t(
        `${given.en} Treating the volumes as constant, what is $G_{\\text{${bEn}}} - G_{\\text{${aEn}}}$ at $${PG}\\ \\mathrm{GPa}$ and $298\\ \\mathrm{K}$, in kJ/mol?`,
        `${given["zh-CN"]}把体积看作不变，在 $${PG}\\ \\mathrm{GPa}$ 和 $298\\ \\mathrm{K}$ 下，${bZh}与${aZh}的摩尔吉布斯自由能之差（前者减后者）是多少（kJ/mol）？`,
      ),
      dG,
      "kJ/mol",
      [
        slip(
          dG0 + dV * 1e-6 * PG * 1e9 * 1e-3,
          t(
            "The denser form's $G$ rises more slowly, so the difference shrinks: $\\Delta V$ is negative.",
            "致密形态的 $G$ 升得更慢，所以差值减小：$\\Delta V$ 为负。",
          ),
        ),
        slip(
          dG0,
          t(
            "Pressure changes each $G$ by $V\\,\\Delta P$; the difference changes by $\\Delta V\\,\\Delta P$.",
            "压强使每个 $G$ 改变 $V\\,\\Delta P$；差值改变 $\\Delta V\\,\\Delta P$。",
          ),
        ),
        slip(
          -dV * 1e-6 * PG * 1e9 * 1e-3,
          t(
            "Start from the difference at $1\\ \\mathrm{bar}$, then add the change.",
            "要从 $1\\ \\mathrm{bar}$ 时的差值出发，再加上变化量。",
          ),
        ),
      ],
      t(
        `The difference changes with pressure at the rate $\\Delta V = -${s(dV * 1e-6)}\\ \\mathrm{m^3/mol}$. Over $${PG}\\ \\mathrm{GPa}$ that is

$$\\Delta V\\,\\Delta P = -${s(dV * 1e-6)} \\times ${s(PG * 1e9)} \\approx ${s(-dV * PG)}\\ \\mathrm{kJ/mol}.$$

So $\\Delta G \\approx ${dG0} ${dV * PG >= 0 ? "-" : "+"} ${s(Math.abs(dV * PG))} \\approx ${sq(dG, "kJ/mol")}$.

**Check.** ${dG > 0 ? `The difference is still positive, so ${aEn} is still the stable form at this pressure.` : `The difference has turned negative: at this pressure ${bEn} is the stable form.`} ✓`,
        `差值随压强变化的速率为 $\\Delta V = -${s(dV * 1e-6)}\\ \\mathrm{m^3/mol}$。在 $${PG}\\ \\mathrm{GPa}$ 上，

$$\\Delta V\\,\\Delta P = -${s(dV * 1e-6)} \\times ${s(PG * 1e9)} \\approx ${s(-dV * PG)}\\ \\mathrm{kJ/mol}.$$

所以 $\\Delta G \\approx ${dG0} ${dV * PG >= 0 ? "-" : "+"} ${s(Math.abs(dV * PG))} \\approx ${sq(dG, "kJ/mol")}$。

**检验。** ${dG > 0 ? `差值仍为正，所以在这个压强下${aZh}仍是稳定形态。` : `差值已变为负：在这个压强下${bZh}是稳定形态。`}✓`,
      ),
    );
  },
};

/** swapCases are a change (English and Chinese descriptions), its enthalpy in kJ/mol and its entropy in J/(mol·K). */
const swapCases: readonly (readonly [string, string, number, number])[] = [
  ["grey tin turning into white tin", "灰锡变为白锡", 2.09, 7.4],
  ["ice melting", "冰熔化", 6.01, 22],
  ["water boiling at 1 atm", "水在一个大气压下沸腾", 40.7, 109],
  ["rhombic sulfur turning into monoclinic sulfur", "正交硫变为单斜硫", 0.4, 1.09],
  ["benzene melting", "苯熔化", 9.87, 35.3],
  ["ethanol boiling at 1 atm", "乙醇在一个大气压下沸腾", 38.6, 110],
  ["mercury melting", "汞熔化", 2.29, 9.8],
  ["nitrogen boiling at 1 atm", "氮在一个大气压下沸腾", 5.57, 72.1],
  ["lead melting", "铅熔化", 4.77, 7.95],
  ["ammonia boiling at 1 atm", "氨在一个大气压下沸腾", 23.3, 97.4],
  ["gold melting", "金熔化", 12.6, 9.4],
  ["iron changing from its body-centred to its face-centred form", "铁由体心结构变为面心结构", 0.9, 0.76],
];

const swapKP: KnowledgePointDef = {
  id: "temperature-where-two-phases-swap",
  title: t("The temperature where two phases swap", "两相交替的温度"),
  explanation: t(
    `At constant pressure $\\left(\\frac{\\partial G}{\\partial T}\\right)_P = -S$: every phase's Gibbs free energy falls as it warms, and the phase with **more entropy** falls faster. Liquid has more entropy than solid, vapour more than liquid. So however the two lines start, the high-entropy phase overtakes at some temperature $T^*$ and is stable above it.

For two phases, $\\Delta G = \\Delta H - T\\,\\Delta S$, with the changes of enthalpy and entropy nearly constant over a modest range. The phases are equally stable where $\\Delta G = 0$:

$$T^* = \\frac{\\Delta H}{\\Delta S}.$$

That is a melting point, a boiling point, or the temperature where one crystal form turns into another.

> **Watch out.** Put $\\Delta H$ in joules per mole to match $\\Delta S$ in $\\mathrm{J/(mol \\cdot K)}$. Below $T^*$ the low-entropy phase is stable, above it the high-entropy one.`,
    `在恒压下 $\\left(\\frac{\\partial G}{\\partial T}\\right)_P = -S$：每个相的吉布斯自由能都随温度升高而降低，**熵较大**的相降得更快。液体的熵比固体大，蒸气比液体大。所以无论两条线如何开始，高熵相总会在某个温度 $T^*$ 赶上，并在此温度以上稳定。

对两个相，$\\Delta G = \\Delta H - T\\,\\Delta S$，在不大的温度范围内焓变和熵变几乎不变。两相同样稳定处 $\\Delta G = 0$：

$$T^* = \\frac{\\Delta H}{\\Delta S}.$$

这就是熔点、沸点，或一种晶体形态变为另一种的温度。

> **注意。** $\\Delta H$ 要用每摩尔焦耳，与单位为 $\\mathrm{J/(mol \\cdot K)}$ 的 $\\Delta S$ 相配。低于 $T^*$ 时低熵相稳定，高于时高熵相稳定。`,
  ),
  generate(rng) {
    const [en, zh, dH, dS] = rng.cycle(swapCases);
    const T = (dH * 1000) / dS;
    return ask(
      t(
        `For ${en}, the change of enthalpy is $${dH}\\ \\mathrm{kJ/mol}$ and the change of entropy $${dS}\\ \\mathrm{J/(mol \\cdot K)}$. At what temperature, in K, are the two phases equally stable?`,
        `对于${zh}，焓变为 $${dH}\\ \\mathrm{kJ/mol}$，熵变为 $${dS}\\ \\mathrm{J/(mol \\cdot K)}$。在多少开尔文时两相同样稳定？`,
      ),
      T,
      "K",
      [
        slip(dH / dS, t("Convert $\\Delta H$ from kilojoules to joules first.", "先把 $\\Delta H$ 从千焦换算成焦耳。")),
        slip(
          (dS * 1e3) / (dH * 1e3),
          t("The temperature is $\\frac{\\Delta H}{\\Delta S}$, not the inverse.", "温度是 $\\frac{\\Delta H}{\\Delta S}$，不是它的倒数。"),
        ),
        ...(T > 300
          ? [slip(T - 273, t("The formula gives kelvins directly: do not subtract 273.", "公式直接给出开尔文：不要减去 273。"))]
          : []),
      ],
      t(
        `The two phases are equally stable where $\\Delta G = \\Delta H - T\\,\\Delta S = 0$:

$$T^* = \\frac{\\Delta H}{\\Delta S} = \\frac{${s(dH * 1000)}\\ \\mathrm{J/mol}}{${dS}\\ \\mathrm{J/(mol \\cdot K)}} \\approx ${sq(T, "K")}.$$

**Check.** That is $${s(T - 273)}\\ {}^{\\circ}\\mathrm{C}$, close to the measured transition temperature. Above it, $-T\\,\\Delta S$ outweighs $\\Delta H$ and the high-entropy phase wins. ✓`,
        `两相同样稳定处 $\\Delta G = \\Delta H - T\\,\\Delta S = 0$：

$$T^* = \\frac{\\Delta H}{\\Delta S} = \\frac{${s(dH * 1000)}\\ \\mathrm{J/mol}}{${dS}\\ \\mathrm{J/(mol \\cdot K)}} \\approx ${sq(T, "K")}.$$

**检验。** 即 $${s(T - 273)}\\ {}^{\\circ}\\mathrm{C}$，与实测的转变温度接近。高于它时 $-T\\,\\Delta S$ 超过 $\\Delta H$，高熵相胜出。✓`,
      ),
    );
  },
};

/** phaseStability is the topic of the Gibbs free energy deciding which phase is stable. */
export const phaseStability: TopicDef = {
  id: "phase-stability-and-free-energy",
  title: t("Phase stability and the Gibbs free energy", "相的稳定性与吉布斯自由能"),
  summary: t(
    "(∂G/∂P)_T = V and (∂G/∂T)_P = −S; the phase of lowest G is stable; graphite and diamond; transition temperatures T = ΔH/ΔS.",
    "(∂G/∂P)_T = V 与 (∂G/∂T)_P = −S；G 最低的相稳定；石墨与金刚石；转变温度 T = ΔH/ΔS。",
  ),
  strand: "thermal",
  prerequisites: ["helmholtz-and-gibbs-free-energies"],
  encompasses: [],
  intro: t(
    `Water freezes below $0\\ {}^{\\circ}\\mathrm{C}$, carbon becomes diamond deep underground, tin crumbles into grey powder in a cold winter. Each time, one phase gives way to another.

At fixed temperature and pressure the rule is simple: the phase with the lowest Gibbs free energy wins.

How $G$ changes with pressure and with temperature then explains which way each transition goes and where it happens.`,
    `水在 $0\\ {}^{\\circ}\\mathrm{C}$ 以下结冰，碳在地下深处变成金刚石，锡在寒冬中碎成灰色粉末。每一次都是一个相让位于另一个相。

在恒定的温度和压强下，规则很简单：吉布斯自由能最低的相胜出。

$G$ 如何随压强和温度变化，就说明了每种转变朝哪个方向进行、在哪里发生。`,
  ),
  knowledgePoints: [pressureGKP, mineralKP, swapKP],
};

// The Clausius–Clapeyron relation and phase diagrams

/** slopeCases are a transition (English and Chinese descriptions), its temperature in K, its latent heat in kJ/mol, its change of molar volume, and that volume's unit: cm³/mol for melting, L/mol for boiling. */
const slopeCases: readonly (readonly [string, string, number, number, number, "cm" | "L"])[] = [
  ["ice melting", "冰熔化", 273, 6.01, -1.63, "cm"],
  ["mercury melting", "汞熔化", 234, 2.29, 0.51, "cm"],
  ["lead melting", "铅熔化", 600, 4.77, 1.15, "cm"],
  ["benzene melting", "苯熔化", 279, 9.87, 10.6, "cm"],
  ["gallium melting", "镓熔化", 303, 5.59, -0.36, "cm"],
  ["bismuth melting", "铋熔化", 544, 11.3, -0.57, "cm"],
  ["water boiling", "水沸腾", 373, 40.7, 30.6, "L"],
  ["ethanol boiling", "乙醇沸腾", 351, 38.6, 28.8, "L"],
  ["nitrogen boiling", "氮沸腾", 77, 5.57, 6.3, "L"],
  ["ammonia boiling", "氨沸腾", 240, 23.3, 19.7, "L"],
  ["benzene boiling", "苯沸腾", 353, 30.7, 29, "L"],
  ["mercury boiling", "汞沸腾", 630, 59.1, 51.7, "L"],
];

const slopeKP: KnowledgePointDef = {
  id: "slope-of-a-phase-boundary",
  title: t("The Clausius–Clapeyron relation", "克劳修斯–克拉珀龙关系"),
  explanation: t(
    `Along the line where two phases coexist, their molar Gibbs free energies stay equal. Step along the line by $dT$ and $dP$: both change by $dG = -S\\,dT + V\\,dP$, so $-S_1\\,dT + V_1\\,dP = -S_2\\,dT + V_2\\,dP$, and

$$\\frac{dP}{dT} = \\frac{\\Delta S}{\\Delta V} = \\frac{L}{T\\,\\Delta V},$$

the **Clausius–Clapeyron relation**, with $L = T\\,\\Delta S$ the latent heat and $\\Delta V$ the change of volume, both per mole and both taken in the same direction.

For boiling, $\\Delta V$ is large and the slope gentle: a few kilopascals per kelvin. For melting, $\\Delta V$ is tiny and the line nearly vertical: megapascals per kelvin. Ice is less dense than water, so its $\\Delta V$ on melting is negative and its melting line leans backwards: pressure lowers its melting point.

> **Watch out.** Keep $T$ in the denominator and in kelvins. Convert the volume: $1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$, $1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$. The sign of the slope is the sign of $\\Delta V$.`,
    `在两相共存的线上，它们的摩尔吉布斯自由能保持相等。沿这条线走一步 $dT$、$dP$：两相都改变 $dG = -S\\,dT + V\\,dP$，所以 $-S_1\\,dT + V_1\\,dP = -S_2\\,dT + V_2\\,dP$，于是

$$\\frac{dP}{dT} = \\frac{\\Delta S}{\\Delta V} = \\frac{L}{T\\,\\Delta V},$$

这就是**克劳修斯–克拉珀龙关系**，其中 $L = T\\,\\Delta S$ 是潜热，$\\Delta V$ 是体积变化，两者都按每摩尔计，且取同一方向。

沸腾时 $\\Delta V$ 很大，斜率平缓：每开尔文几千帕。熔化时 $\\Delta V$ 很小，线几乎竖直：每开尔文几兆帕。冰的密度比水小，熔化时 $\\Delta V$ 为负，它的熔化线向后倾斜：压强使它的熔点降低。

> **注意。** $T$ 在分母上，要用开尔文。体积要换算：$1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$，$1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$。斜率的符号就是 $\\Delta V$ 的符号。`,
  ),
  generate(rng) {
    const [en, zh, T, L, dVn, vu] = rng.cycle(slopeCases);
    const dV = dVn * (vu === "cm" ? 1e-6 : 1e-3);
    const slope = (L * 1000) / (T * dV);
    const unit = vu === "cm" ? "MPa/K" : "kPa/K";
    const scale = vu === "cm" ? 1e6 : 1e3;
    const vTex = vu === "cm" ? "\\mathrm{cm^3/mol}" : "\\mathrm{L/mol}";
    return ask(
      t(
        `For ${en} at $${T}\\ \\mathrm{K}$, the latent heat is $${L}\\ \\mathrm{kJ/mol}$ and the molar volume changes by $${dVn}\\ ${vTex}$. What is the slope $\\frac{dP}{dT}$ of the phase boundary there, in ${unit}?`,
        `对于${zh}，在 $${T}\\ \\mathrm{K}$ 时潜热为 $${L}\\ \\mathrm{kJ/mol}$，摩尔体积变化 $${dVn}\\ ${vTex}$。那里相界线的斜率 $\\frac{dP}{dT}$ 是多少（${unit}）？`,
      ),
      slope / scale,
      unit,
      [
        slip(
          (L * 1000) / dV / scale,
          t(
            "$\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta V}$: divide by the temperature too.",
            "$\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta V}$：还要除以温度。",
          ),
        ),
        slip(slope / scale / 1000, t("Convert kilojoules to joules.", "要把千焦换算成焦耳。")),
        ...(dVn < 0
          ? [
              slip(
                -slope / scale,
                t(
                  "$\\Delta V$ is negative here, so the boundary leans backwards: the slope is negative.",
                  "这里 $\\Delta V$ 为负，相界线向后倾斜：斜率为负。",
                ),
              ),
            ]
          : [
              slip(
                (L * 1000) / (T * dV * 1000) / scale,
                t(
                  vu === "cm" ? "$1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$." : "$1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$.",
                  vu === "cm" ? "$1\\ \\mathrm{cm^3} = 10^{-6}\\ \\mathrm{m^3}$。" : "$1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$。",
                ),
              ),
            ]),
      ],
      t(
        `In SI units $L = ${s(L * 1000)}\\ \\mathrm{J/mol}$ and $\\Delta V = ${s(dV)}\\ \\mathrm{m^3/mol}$. The Clausius–Clapeyron relation gives

$$\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta V} = \\frac{${s(L * 1000)}}{${T} \\times ${s(dV)}} \\approx ${sq(slope, "Pa")}/\\mathrm{K} \\approx ${s(slope / scale)}\\ \\mathrm{${unit === "MPa/K" ? "MPa" : "kPa"}/K}.$$

**Check.** ${vu === "cm" ? "Melting changes the volume very little, so the line is steep, megapascals per kelvin" : "Boiling changes the volume a lot, so the line is gentle, kilopascals per kelvin"}${dVn < 0 ? ", and it leans backwards because this solid shrinks as it melts" : ""}. ✓`,
        `用国际单位，$L = ${s(L * 1000)}\\ \\mathrm{J/mol}$，$\\Delta V = ${s(dV)}\\ \\mathrm{m^3/mol}$。由克劳修斯–克拉珀龙关系，

$$\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta V} = \\frac{${s(L * 1000)}}{${T} \\times ${s(dV)}} \\approx ${sq(slope, "Pa")}/\\mathrm{K} \\approx ${s(slope / scale)}\\ \\mathrm{${unit === "MPa/K" ? "MPa" : "kPa"}/K}.$$

**检验。** ${vu === "cm" ? "熔化时体积变化很小，所以线很陡，每开尔文几兆帕" : "沸腾时体积变化很大，所以线很平缓，每开尔文几千帕"}${dVn < 0 ? "；它向后倾斜，因为这种固体熔化时体积缩小" : ""}。✓`,
      ),
    );
  },
};

/** vaporCases are a liquid (English and Chinese names), a known temperature in K and vapour pressure in kPa, its molar latent heat of vaporization in kJ/mol, and a new temperature in K. */
const vaporCases: readonly (readonly [string, string, number, number, number, number])[] = [
  ["water", "水", 373, 101.3, 40.7, 353],
  ["water", "水", 373, 101.3, 40.7, 393],
  ["ethanol", "乙醇", 351, 101.3, 38.6, 323],
  ["water", "水", 373, 101.3, 40.7, 333],
  ["benzene", "苯", 353, 101.3, 30.7, 373],
  ["nitrogen", "氮", 77, 101.3, 5.57, 70],
  ["ammonia", "氨", 240, 101.3, 23.3, 260],
  ["ethanol", "乙醇", 351, 101.3, 38.6, 370],
  ["water", "水", 373, 101.3, 40.7, 413],
  ["nitrogen", "氮", 77, 101.3, 5.57, 85],
  ["benzene", "苯", 353, 101.3, 30.7, 333],
  ["ammonia", "氨", 240, 101.3, 23.3, 220],
];

const vaporKP: KnowledgePointDef = {
  id: "vapor-pressure-and-temperature",
  title: t("How vapour pressure grows with temperature", "蒸气压随温度的增长"),
  explanation: t(
    `For boiling, the vapour's volume dwarfs the liquid's, so $\\Delta V \\approx V_{\\text{gas}} = \\frac{RT}{P}$ per mole. The Clausius–Clapeyron relation becomes

$$\\frac{dP}{dT} = \\frac{LP}{RT^2}, \\qquad \\frac{dP}{P} = \\frac{L}{R}\\frac{dT}{T^2}.$$

If the latent heat stays nearly constant, integrating gives

$$\\ln\\frac{P_2}{P_1} = -\\frac{L}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right), \\qquad P \\propto e^{-L/RT}.$$

The vapour pressure grows exponentially: it looks like a Boltzmann factor, because $L$ per mole is the energy a molecule needs to escape the liquid.

> **Watch out.** Watch the signs: a higher $T_2$ makes $\\frac{1}{T_2} - \\frac{1}{T_1}$ negative and $P_2$ larger. Use kelvins and $L$ in joules per mole.`,
    `沸腾时蒸气的体积远大于液体，所以每摩尔 $\\Delta V \\approx V_{\\text{气}} = \\frac{RT}{P}$。克劳修斯–克拉珀龙关系变为

$$\\frac{dP}{dT} = \\frac{LP}{RT^2}, \\qquad \\frac{dP}{P} = \\frac{L}{R}\\frac{dT}{T^2}.$$

若潜热近似不变，积分得

$$\\ln\\frac{P_2}{P_1} = -\\frac{L}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right), \\qquad P \\propto e^{-L/RT}.$$

蒸气压按指数增长：它像一个玻尔兹曼因子，因为每摩尔的 $L$ 正对应一个分子逃离液体所需的能量。

> **注意。** 注意符号：$T_2$ 更高时 $\\frac{1}{T_2} - \\frac{1}{T_1}$ 为负，$P_2$ 更大。要用开尔文，$L$ 用每摩尔焦耳。`,
  ),
  generate(rng) {
    const [en, zh, T1, P1, L, T2] = rng.cycle(vaporCases);
    const x = -((L * 1000) / R) * (1 / T2 - 1 / T1);
    const P2 = P1 * Math.exp(x);
    return ask(
      t(
        `${en[0]?.toUpperCase()}${en.slice(1)} boils at $${T1}\\ \\mathrm{K}$ under $${P1}\\ \\mathrm{kPa}$, and its latent heat of vaporization is $${L}\\ \\mathrm{kJ/mol}$. Taking the latent heat as constant, estimate its vapour pressure at $${T2}\\ \\mathrm{K}$, in kPa. (${RTex}.)`,
        `${zh}在 $${P1}\\ \\mathrm{kPa}$ 下于 $${T1}\\ \\mathrm{K}$ 沸腾，汽化潜热为 $${L}\\ \\mathrm{kJ/mol}$。把潜热看作不变，估算它在 $${T2}\\ \\mathrm{K}$ 时的蒸气压（kPa）。（${RTex}。）`,
      ),
      P2,
      "kPa",
      [
        slip(
          P1 * Math.exp(-x),
          t("A higher temperature gives a higher vapour pressure: check the sign of the exponent.", "温度越高蒸气压越高：检查指数的符号。"),
        ),
        slip(
          (P1 * T2) / T1,
          t(
            "The vapour pressure is no gas law in a closed box: it grows exponentially with $T$.",
            "蒸气压不服从密闭容器中的气体定律：它随 $T$ 指数增长。",
          ),
        ),
        slip(P1 * Math.exp(-(L / R) * (1 / T2 - 1 / T1)), t("Put the latent heat in joules per mole.", "潜热要用每摩尔焦耳。")),
      ],
      t(
        `The exponent is

$$-\\frac{L}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right) = -\\frac{${s(L * 1000)}}{8.31}\\left(\\frac{1}{${T2}} - \\frac{1}{${T1}}\\right) \\approx ${s(x)}.$$

So $P_2 = P_1 e^{${s(x)}} \\approx ${P1} \\times ${s(Math.exp(x))} \\approx ${sq(P2, "kPa")}$.

**Check.** ${T2 > T1 ? "Warmer than its boiling point, the liquid's vapour pressure exceeds the surrounding pressure" : "Cooler than its boiling point, the liquid's vapour pressure is below the surrounding pressure"}, as it should be. ✓`,
        `指数为

$$-\\frac{L}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right) = -\\frac{${s(L * 1000)}}{8.31}\\left(\\frac{1}{${T2}} - \\frac{1}{${T1}}\\right) \\approx ${s(x)}.$$

所以 $P_2 = P_1 e^{${s(x)}} \\approx ${P1} \\times ${s(Math.exp(x))} \\approx ${sq(P2, "kPa")}$。

**检验。** ${T2 > T1 ? "温度高于沸点时，液体的蒸气压超过了外界压强" : "温度低于沸点时，液体的蒸气压低于外界压强"}，理应如此。✓`,
      ),
    );
  },
};

/** phaseDiagram is a schematic phase diagram of water: the sublimation, vaporization and melting lines with the triple and critical points. */
const phaseDiagram = fig(
  graph({ xMax: 10, xStep: 1, yMin: 0, yMax: 10, yStep: 1, xName: "T", yName: "P", xLabelEvery: 20, yLabelEvery: 20 }, [
    { kind: "line", points: curve((x) => 1.5 * Math.exp(2.2 * (x - 4)), 1.2, 4, 30) },
    { kind: "line", points: curve((x) => 1.5 * Math.exp(0.45 * (x - 4)), 4, 8, 40), accent: true },
    {
      kind: "line",
      points: [
        [4, 1.5],
        [3.7, 10],
      ],
    },
    {
      kind: "line",
      points: [
        [0, 3],
        [10, 3],
      ],
      dashed: true,
    },
    { kind: "guide", at: [4 + Math.log(2) / 0.45, 3] },
    { kind: "point", at: [4, 1.5], label: "A", dir: "se" },
    { kind: "point", at: [8, 1.5 * Math.exp(1.8)], label: "C", dir: "e" },
  ]),
  "A phase diagram of water. A steep line rising from the triple point A, leaning slightly back, separates solid on the left from liquid; a curve rising from A to the critical point C separates liquid above from gas below; a lower curve to the left of A separates solid from gas. A dashed horizontal line at one pressure meets the liquid–gas curve at the boiling point for that pressure.",
  "水的相图。从三相点 A 向上的一条陡线略向后倾斜，左边是固体，右边是液体；从 A 升到临界点 C 的曲线上方是液体，下方是气体；A 左侧较低的曲线分开固体和气体。一条水平虚线在某一压强处与液气曲线相交，交点就是该压强下的沸点。",
);

/** boilCasesCC are a liquid (English and Chinese names), its normal boiling point in K, its latent heat in kJ/mol, a place or device (English and Chinese), and the pressure there in kPa. */
const boilCasesCC: readonly (readonly [string, string, number, number, string, string, number])[] = [
  ["water", "水", 373, 40.7, "on the summit of Everest", "珠穆朗玛峰顶上", 34],
  ["water", "水", 373, 40.7, "in a pressure cooker", "高压锅里", 200],
  ["water", "水", 373, 40.7, "in a city at high altitude", "高海拔城市中", 83],
  ["water", "水", 373, 40.7, "in a partly evacuated flask", "部分抽空的烧瓶中", 20],
  ["ethanol", "乙醇", 351, 38.6, "in a vacuum distillation flask", "真空蒸馏瓶中", 30],
  ["ethanol", "乙醇", 351, 38.6, "in a sealed vessel", "密闭容器中", 150],
  ["water", "水", 373, 40.7, "in a boiler", "锅炉中", 500],
  ["benzene", "苯", 353, 30.7, "in a vacuum distillation flask", "真空蒸馏瓶中", 40],
  ["nitrogen", "氮", 77, 5.57, "in a pumped dewar", "抽气的杜瓦瓶中", 30],
  ["water", "水", 373, 40.7, "on a high plateau", "高原上", 60],
  ["ammonia", "氨", 240, 23.3, "in a refrigeration coil", "制冷盘管中", 300],
  ["nitrogen", "氮", 77, 5.57, "in a pressurized dewar", "加压的杜瓦瓶中", 200],
];

const boilingPointKP: KnowledgePointDef = {
  id: "boiling-point-at-another-pressure",
  title: t("Reading a phase diagram: the boiling point", "读相图：沸点"),
  explanation: t(
    `A **phase diagram** maps which phase is stable at each temperature and pressure. Its lines are where two phases coexist, with slopes given by the Clausius–Clapeyron relation; the three lines meet at the **triple point** A, and the liquid–gas line ends at the **critical point** C.

{{figure 0}}

A liquid boils where a horizontal line at the surrounding pressure crosses the liquid–gas curve: where its vapour pressure equals that pressure. Turning the integrated relation around,

$$\\frac{1}{T_2} = \\frac{1}{T_1} - \\frac{R}{L}\\ln\\frac{P_2}{P_1}.$$

Lower pressure, on a mountain, means a lower boiling point; higher pressure, in a pressure cooker, a higher one.

> **Watch out.** Solve for $\\frac{1}{T_2}$ first, then invert. A higher pressure makes $\\ln\\frac{P_2}{P_1}$ positive, $\\frac{1}{T_2}$ smaller and $T_2$ larger.`,
    `**相图**标出了在每个温度和压强下哪个相是稳定的。图中的线是两相共存之处，斜率由克劳修斯–克拉珀龙关系给出；三条线交于**三相点** A，液气线终止于**临界点** C。

{{figure 0}}

在外界压强处画一条水平线，它与液气曲线的交点就是液体沸腾之处：液体的蒸气压等于外界压强。把积分后的关系倒过来，

$$\\frac{1}{T_2} = \\frac{1}{T_1} - \\frac{R}{L}\\ln\\frac{P_2}{P_1}.$$

压强低（如在山上）沸点就低；压强高（如在高压锅里）沸点就高。

> **注意。** 先求出 $\\frac{1}{T_2}$，再取倒数。压强更高时 $\\ln\\frac{P_2}{P_1}$ 为正，$\\frac{1}{T_2}$ 变小，$T_2$ 变大。`,
  ),
  figures: [phaseDiagram],
  generate(rng) {
    const [en, zh, T1, L, pEn, pZh, P2] = rng.cycle(boilCasesCC);
    const inv = 1 / T1 - (R / (L * 1000)) * Math.log(P2 / 101.3);
    const T2 = 1 / inv;
    return ask(
      t(
        `${en[0]?.toUpperCase()}${en.slice(1)} boils at $${T1}\\ \\mathrm{K}$ at $101.3\\ \\mathrm{kPa}$, with latent heat $${L}\\ \\mathrm{kJ/mol}$. At what temperature, in K, does it boil ${pEn}, where the pressure is $${P2}\\ \\mathrm{kPa}$? (${RTex}.)`,
        `${zh}在 $101.3\\ \\mathrm{kPa}$ 下于 $${T1}\\ \\mathrm{K}$ 沸腾，潜热为 $${L}\\ \\mathrm{kJ/mol}$。在压强为 $${P2}\\ \\mathrm{kPa}$ 的${pZh}，它在多少开尔文沸腾？（${RTex}。）`,
      ),
      T2,
      "K",
      [
        slip(
          1 / (1 / T1 + (R / (L * 1000)) * Math.log(P2 / 101.3)),
          t(
            "A higher pressure raises the boiling point: subtract $\\frac{R}{L}\\ln\\frac{P_2}{P_1}$ from $\\frac{1}{T_1}$.",
            "压强升高使沸点升高：要从 $\\frac{1}{T_1}$ 中减去 $\\frac{R}{L}\\ln\\frac{P_2}{P_1}$。",
          ),
        ),
        slip(
          (T1 * P2) / 101.3,
          t(
            "The boiling point does not scale with the pressure: use the Clausius–Clapeyron relation.",
            "沸点不与压强成正比：要用克劳修斯–克拉珀龙关系。",
          ),
        ),
        slip(
          T1 - (R / (L * 1000)) * Math.log(P2 / 101.3),
          t("The relation is for $\\frac{1}{T}$, not $T$: invert at the end.", "关系式是关于 $\\frac{1}{T}$ 的，不是 $T$：最后要取倒数。"),
        ),
      ],
      t(
        `From $\\ln\\frac{P_2}{P_1} = -\\frac{L}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$,

$$\\frac{1}{T_2} = \\frac{1}{${T1}} - \\frac{8.31}{${s(L * 1000)}}\\ln\\frac{${P2}}{101.3} \\approx ${s(1 / T1)} ${P2 > 101.3 ? "-" : "+"} ${s(Math.abs((R / (L * 1000)) * Math.log(P2 / 101.3)))} \\approx ${s(inv)}\\ \\mathrm{K^{-1}}.$$

So $T_2 \\approx ${sq(T2, "K")}$.

**Check.** ${P2 > 101.3 ? "The pressure is higher than atmospheric, so the boiling point has risen" : "The pressure is lower than atmospheric, so the boiling point has fallen"}: on the phase diagram, the horizontal line meets the liquid–gas curve ${P2 > 101.3 ? "further right" : "further left"}. ✓`,
        `由 $\\ln\\frac{P_2}{P_1} = -\\frac{L}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right)$，

$$\\frac{1}{T_2} = \\frac{1}{${T1}} - \\frac{8.31}{${s(L * 1000)}}\\ln\\frac{${P2}}{101.3} \\approx ${s(1 / T1)} ${P2 > 101.3 ? "-" : "+"} ${s(Math.abs((R / (L * 1000)) * Math.log(P2 / 101.3)))} \\approx ${s(inv)}\\ \\mathrm{K^{-1}}.$$

所以 $T_2 \\approx ${sq(T2, "K")}$。

**检验。** ${P2 > 101.3 ? "压强高于大气压，所以沸点升高" : "压强低于大气压，所以沸点降低"}：在相图上，水平线与液气曲线的交点${P2 > 101.3 ? "更靠右" : "更靠左"}。✓`,
      ),
    );
  },
};

/** clausiusClapeyron is the topic of phase boundaries and their slopes. */
export const clausiusClapeyron: TopicDef = {
  id: "clausius-clapeyron-and-phase-diagrams",
  title: t("The Clausius–Clapeyron relation and phase diagrams", "克劳修斯–克拉珀龙关系与相图"),
  summary: t(
    "dP/dT = L/(TΔV) along a phase boundary; vapour pressure growing as e^(−L/RT); boiling points at other pressures on a phase diagram.",
    "相界线上 dP/dT = L/(TΔV)；蒸气压按 e^(−L/RT) 增长；在相图上求其他压强下的沸点。",
  ),
  strand: "thermal",
  prerequisites: ["phase-stability-and-free-energy"],
  encompasses: [],
  intro: t(
    `A phase diagram is a map of the states of a substance: solid, liquid and gas, separated by lines where two of them coexist.

The equality of Gibbs free energies along those lines fixes their slopes, through one short relation named after Clausius and Clapeyron.

It explains why water boils at a lower temperature on a mountain, why a pressure cooker cooks faster, and why ice, unlike almost everything else, melts under pressure.`,
    `相图是物质状态的地图：固体、液体和气体由两相共存的线分开。

沿这些线吉布斯自由能相等，这通过一个以克劳修斯和克拉珀龙命名的简短关系确定了它们的斜率。

它解释了水为什么在山上沸点较低，高压锅为什么煮得快，以及冰为什么与几乎所有其他物质不同，在压力下会熔化。`,
  ),
  knowledgePoints: [slopeKP, vaporKP, boilingPointKP],
};

// The Maxwell construction

/** reducedP is the van der Waals pressure in units of the critical pressure, at reduced temperature tr and reduced volume vr. */
const reducedP = (tr: number, vr: number) => (8 * tr) / (3 * vr - 1) - 3 / (vr * vr);

/** isotherm samples a reduced van der Waals isotherm, keeping only points inside the graph. */
const isotherm = (tr: number, from: number): [number, number][] =>
  curve((v) => reducedP(tr, v), from, 4, 120).filter(([, p]) => p <= 2.5 && p >= 0);

/** isothermsFigure shows reduced van der Waals isotherms above, at and below the critical temperature. */
const isothermsFigure = fig(
  graph({ xMax: 4, xStep: 0.5, yMin: 0, yMax: 2.5, yStep: 0.5, xName: "V/Vc", yName: "P/Pc", xLabelEvery: 2, yLabelEvery: 1 }, [
    { kind: "line", points: isotherm(1.2, 0.5) },
    { kind: "line", points: isotherm(1.1, 0.5) },
    { kind: "line", points: isotherm(1, 0.5), accent: true },
    { kind: "line", points: isotherm(0.9, 0.5) },
    { kind: "line", points: isotherm(0.85, 0.5) },
    { kind: "point", at: [1, 1], label: "C", dir: "ne" },
  ]),
  "Van der Waals isotherms in units of the critical values. The upper curves, above the critical temperature, fall steadily; the critical isotherm flattens for an instant at the critical point C, at one on both axes; the lower curves, below the critical temperature, dip and rise again before falling.",
  "以临界值为单位的范德瓦耳斯等温线。上方高于临界温度的曲线单调下降；临界等温线在两轴都为一的临界点 C 处瞬间变平；下方低于临界温度的曲线先下凹、再回升，然后下降。",
);

/** reducedCases are a reduced temperature and a reduced volume. */
const reducedCases: readonly (readonly [number, number])[] = [
  [1.2, 2],
  [1.1, 1.5],
  [1, 3],
  [0.9, 4],
  [1.5, 1],
  [1.3, 0.8],
  [2, 2],
  [1.05, 1.2],
  [0.95, 3.5],
  [1.4, 1.5],
  [1.2, 0.9],
  [3, 5],
];

const reducedKP: KnowledgePointDef = {
  id: "reduced-van-der-waals-equation",
  title: t("The law of corresponding states", "对应态定律"),
  explanation: t(
    `Measure pressure, volume and temperature in units of their critical values: $P_r = \\frac{P}{P_c}$, $v_r = \\frac{V}{V_c}$, $T_r = \\frac{T}{T_c}$. Substituting $V_c = 3nb$, $T_c = \\frac{8a}{27Rb}$ and $P_c = \\frac{a}{27b^2}$, the constants $a$ and $b$ drop out of the van der Waals equation:

$$P_r = \\frac{8T_r}{3v_r - 1} - \\frac{3}{v_r^2}.$$

{{figure 0}}

Every van der Waals gas has the same isotherms in these units. This is the **law of corresponding states**, and real fluids follow it fairly well: two gases at the same $T_r$ and $v_r$ have nearly the same $P_r$.

> **Watch out.** The denominator is $3v_r - 1$, and the attraction term $\\frac{3}{v_r^2}$ is subtracted. At large $v_r$ the result approaches $\\frac{8T_r}{3v_r}$, the ideal gas law in these units.`,
    `用临界值作单位来量压强、体积和温度：$P_r = \\frac{P}{P_c}$，$v_r = \\frac{V}{V_c}$，$T_r = \\frac{T}{T_c}$。代入 $V_c = 3nb$、$T_c = \\frac{8a}{27Rb}$ 和 $P_c = \\frac{a}{27b^2}$，常量 $a$ 和 $b$ 就从范德瓦耳斯方程中消失：

$$P_r = \\frac{8T_r}{3v_r - 1} - \\frac{3}{v_r^2}.$$

{{figure 0}}

用这些单位，所有范德瓦耳斯气体的等温线都相同。这就是**对应态定律**，真实流体相当好地遵从它：$T_r$ 和 $v_r$ 相同的两种气体，$P_r$ 也几乎相同。

> **注意。** 分母是 $3v_r - 1$，吸引项 $\\frac{3}{v_r^2}$ 是减去的。$v_r$ 很大时结果趋于 $\\frac{8T_r}{3v_r}$，即这些单位下的理想气体定律。`,
  ),
  figures: [isothermsFigure],
  generate(rng) {
    const [tr, vr] = rng.cycle(reducedCases);
    const p = reducedP(tr, vr);
    return ask(
      t(
        `A van der Waals fluid is at $${tr}$ times its critical temperature and $${vr}$ times its critical volume. What is its pressure, in units of its critical pressure?`,
        `一种范德瓦耳斯流体的温度是其临界温度的 $${tr}$ 倍，体积是其临界体积的 $${vr}$ 倍。它的压强是临界压强的多少倍？`,
      ),
      p,
      "",
      [
        slip(
          (8 * tr) / (3 * vr),
          t(
            "That is the ideal gas law in these units; the van der Waals equation corrects it.",
            "那是这些单位下的理想气体定律；范德瓦耳斯方程要对它作修正。",
          ),
        ),
        slip(
          (8 * tr) / (3 * vr - 1) + 3 / (vr * vr),
          t("The attraction lowers the pressure: subtract $\\frac{3}{v_r^2}$.", "吸引力使压强降低：要减去 $\\frac{3}{v_r^2}$。"),
        ),
        slip(
          (8 * tr) / (3 * vr - 1) - 3 / vr,
          t("The attraction term is $\\frac{3}{v_r^2}$: square the volume.", "吸引项是 $\\frac{3}{v_r^2}$：体积要平方。"),
        ),
      ],
      t(
        `With $T_r = ${tr}$ and $v_r = ${vr}$, the two terms are $\\frac{8T_r}{3v_r - 1} = \\frac{${s(8 * tr)}}{${s(3 * vr - 1)}} \\approx ${s((8 * tr) / (3 * vr - 1))}$ and $\\frac{3}{v_r^2} = \\frac{3}{${s(vr * vr)}} \\approx ${s(3 / (vr * vr))}$. So

$$P_r \\approx ${s((8 * tr) / (3 * vr - 1))} - ${s(3 / (vr * vr))} \\approx ${s(p)}.$$

**Check.** At the critical point, $T_r = v_r = 1$ gives $\\frac{8}{2} - 3 = 1$, as it must. ✓`,
        `$T_r = ${tr}$，$v_r = ${vr}$，两项分别为 $\\frac{8T_r}{3v_r - 1} = \\frac{${s(8 * tr)}}{${s(3 * vr - 1)}} \\approx ${s((8 * tr) / (3 * vr - 1))}$ 和 $\\frac{3}{v_r^2} = \\frac{3}{${s(vr * vr)}} \\approx ${s(3 / (vr * vr))}$。所以

$$P_r \\approx ${s((8 * tr) / (3 * vr - 1))} - ${s(3 / (vr * vr))} \\approx ${s(p)}.$$

**检验。** 在临界点 $T_r = v_r = 1$，得 $\\frac{8}{2} - 3 = 1$，理应如此。✓`,
      ),
    );
  },
};

/** maxwellPv is the vapour pressure at reduced temperature 0.9 from the Maxwell construction, in units of the critical pressure. */
const maxwellPv = 0.647;

/** maxwellFigure shows the reduced van der Waals isotherm at 0.9 Tc with the flat line of the Maxwell construction cutting two equal areas. */
const maxwellFigure = fig(
  graph({ xMax: 3, xStep: 0.5, yMin: 0, yMax: 1.5, yStep: 0.25, xName: "V/Vc", yName: "P/Pc", xLabelEvery: 2, yLabelEvery: 2 }, [
    {
      kind: "area",
      points: [
        ...curve((v) => reducedP(0.9, v), 0.603, 1.09, 30).map(([v, p]) => [v, Math.min(p, maxwellPv)] as [number, number]),
        [1.09, maxwellPv],
      ],
      tone: "action",
    },
    {
      kind: "area",
      points: [
        [1.09, maxwellPv],
        ...curve((v) => reducedP(0.9, v), 1.09, 2.349, 60).map(([v, p]) => [v, Math.max(p, maxwellPv)] as [number, number]),
      ],
      tone: "result",
    },
    { kind: "line", points: curve((v) => reducedP(0.9, v), 0.56, 3, 160).filter(([, p]) => p <= 1.5 && p >= 0), accent: true },
    {
      kind: "line",
      points: [
        [0.603, maxwellPv],
        [2.349, maxwellPv],
      ],
      dashed: true,
    },
    { kind: "point", at: [0.603, maxwellPv], label: "l", dir: "w" },
    { kind: "point", at: [2.349, maxwellPv], label: "g", dir: "ne" },
  ]),
  "The van der Waals isotherm at nine tenths of the critical temperature. It falls steeply, dips to a minimum, rises to a maximum and falls again. A dashed horizontal line at about 0.65 times the critical pressure joins the liquid point l to the gas point g, cutting off a shaded area below it on the left equal to the shaded area above it on the right.",
  "临界温度十分之九时的范德瓦耳斯等温线。它陡降，下凹到极小，回升到极大，再下降。约 0.65 倍临界压强处的一条水平虚线连接液态点 l 和气态点 g，在左边切出线下的一块阴影，与右边线上的一块阴影面积相等。",
);

/** equalAreaCases are a reduced temperature and the reduced volumes of liquid and gas from the Maxwell construction. */
const equalAreaCases: readonly (readonly [number, number, number])[] = [
  [0.8, 0.517, 4.17],
  [0.82, 0.531, 3.71],
  [0.84, 0.545, 3.31],
  [0.85, 0.553, 3.13],
  [0.86, 0.562, 2.95],
  [0.88, 0.581, 2.64],
  [0.9, 0.603, 2.35],
  [0.92, 0.63, 2.09],
  [0.93, 0.646, 1.96],
  [0.94, 0.664, 1.84],
  [0.95, 0.684, 1.73],
  [0.96, 0.708, 1.61],
];

const equalAreaKP: KnowledgePointDef = {
  id: "vapor-pressure-from-equal-areas",
  title: t("The Maxwell construction", "麦克斯韦等面积作图"),
  explanation: t(
    `Below $T_c$ a van der Waals isotherm dips and rises. The rising part, where squeezing would lower the pressure, is unstable. A real fluid instead follows a **flat line**: liquid at $v_l$ and gas at $v_g$ coexist at the **vapour pressure** $P_v$, and compressing just turns gas into liquid.

Where is the line? Liquid and gas coexist only if their Gibbs free energies are equal. Along an isotherm $dG = V\\,dP$, so going from $l$ to $g$ along the curve, $\\int V\\,dP = 0$. Geometrically the flat line must cut off **equal areas** above and below the curve: this is the **Maxwell construction**.

{{figure 0}}

Equivalently, the work along the curve equals the work along the line, $\\int_{v_l}^{v_g} P_r\\,dv_r = P_v\\,(v_g - v_l)$. In reduced units the integral is $\\frac{8T_r}{3}\\ln\\frac{3v_g - 1}{3v_l - 1} + 3\\left(\\frac{1}{v_g} - \\frac{1}{v_l}\\right)$, so

$$P_v = \\frac{1}{v_g - v_l}\\left[\\frac{8T_r}{3}\\ln\\frac{3v_g - 1}{3v_l - 1} + 3\\left(\\frac{1}{v_g} - \\frac{1}{v_l}\\right)\\right].$$

> **Watch out.** The term $3\\left(\\frac{1}{v_g} - \\frac{1}{v_l}\\right)$ is negative, since $v_g > v_l$: the attraction lowers the vapour pressure. Divide the whole bracket by $v_g - v_l$.`,
    `在 $T_c$ 以下，范德瓦耳斯等温线先下凹再回升。回升的部分，即压缩反而使压强降低之处，是不稳定的。真实流体沿一条**水平线**变化：$v_l$ 处的液体与 $v_g$ 处的气体在**蒸气压** $P_v$ 下共存，压缩只是把气体变成液体。

这条线在哪里？只有当液体和气体的吉布斯自由能相等时它们才能共存。沿等温线 $dG = V\\,dP$，所以沿曲线从 $l$ 到 $g$，$\\int V\\,dP = 0$。在图上，这条水平线必须在曲线上、下切出**相等的面积**：这就是**麦克斯韦等面积作图**。

{{figure 0}}

等价地，沿曲线的功等于沿水平线的功，$\\int_{v_l}^{v_g} P_r\\,dv_r = P_v\\,(v_g - v_l)$。用约化单位，积分为 $\\frac{8T_r}{3}\\ln\\frac{3v_g - 1}{3v_l - 1} + 3\\left(\\frac{1}{v_g} - \\frac{1}{v_l}\\right)$，所以

$$P_v = \\frac{1}{v_g - v_l}\\left[\\frac{8T_r}{3}\\ln\\frac{3v_g - 1}{3v_l - 1} + 3\\left(\\frac{1}{v_g} - \\frac{1}{v_l}\\right)\\right].$$

> **注意。** 因为 $v_g > v_l$，项 $3\\left(\\frac{1}{v_g} - \\frac{1}{v_l}\\right)$ 为负：吸引力使蒸气压降低。整个方括号要除以 $v_g - v_l$。`,
  ),
  figures: [maxwellFigure],
  generate(rng) {
    const [tr, vl, vg] = rng.cycle(equalAreaCases);
    const lnPart = ((8 * tr) / 3) * Math.log((3 * vg - 1) / (3 * vl - 1));
    const attr = 3 * (1 / vg - 1 / vl);
    const area = lnPart + attr;
    const pv = area / (vg - vl);
    return ask(
      t(
        `At $T = ${tr}\\,T_c$ the Maxwell construction on the reduced van der Waals isotherm puts the liquid at $v_l = ${vl}$ and the gas at $v_g = ${vg}$, in units of $V_c$. What is the vapour pressure, in units of $P_c$?`,
        `在 $T = ${tr}\\,T_c$ 时，对约化范德瓦耳斯等温线作麦克斯韦等面积作图，得到液体在 $v_l = ${vl}$、气体在 $v_g = ${vg}$（以 $V_c$ 为单位）。蒸气压是 $P_c$ 的多少倍？`,
      ),
      pv,
      "",
      [
        slip(
          area,
          t(
            "That is the area under the curve; divide it by $v_g - v_l$ to get the height of the line.",
            "那是曲线下的面积；除以 $v_g - v_l$ 才得到水平线的高度。",
          ),
        ),
        slip(
          lnPart / (vg - vl),
          t(
            "Include the attraction term $3\\left(\\frac{1}{v_g} - \\frac{1}{v_l}\\right)$.",
            "要包括吸引项 $3\\left(\\frac{1}{v_g} - \\frac{1}{v_l}\\right)$。",
          ),
        ),
        slip(
          (lnPart - attr) / (vg - vl),
          t(
            "$\\frac{1}{v_g} - \\frac{1}{v_l}$ is negative: the attraction lowers the pressure.",
            "$\\frac{1}{v_g} - \\frac{1}{v_l}$ 为负：吸引力使压强降低。",
          ),
        ),
      ],
      t(
        `The area under the isotherm from $v_l$ to $v_g$ has two parts:

$$\\frac{8 \\times ${tr}}{3}\\ln\\frac{${s(3 * vg - 1)}}{${s(3 * vl - 1)}} \\approx ${s(lnPart)}, \\qquad 3\\left(\\frac{1}{${vg}} - \\frac{1}{${vl}}\\right) \\approx ${s(attr)}.$$

The area is $${s(area)}$, and the flat line must enclose the same area over a width $v_g - v_l = ${s(vg - vl)}$:

$$P_v = \\frac{${s(area)}}{${s(vg - vl)}} \\approx ${s(pv)}\\,P_c.$$

**Check.** The isotherm passes through this pressure at both ends: $P_r(v_l) \\approx ${s(reducedP(tr, vl))}$ and $P_r(v_g) \\approx ${s(reducedP(tr, vg))}$, both close to $${s(pv)}$. ✓`,
        `等温线从 $v_l$ 到 $v_g$ 下方的面积有两部分：

$$\\frac{8 \\times ${tr}}{3}\\ln\\frac{${s(3 * vg - 1)}}{${s(3 * vl - 1)}} \\approx ${s(lnPart)}, \\qquad 3\\left(\\frac{1}{${vg}} - \\frac{1}{${vl}}\\right) \\approx ${s(attr)}.$$

面积为 $${s(area)}$，水平线必须在宽度 $v_g - v_l = ${s(vg - vl)}$ 上围出同样的面积：

$$P_v = \\frac{${s(area)}}{${s(vg - vl)}} \\approx ${s(pv)}\\,P_c.$$

**检验。** 等温线在两端都经过这个压强：$P_r(v_l) \\approx ${s(reducedP(tr, vl))}$，$P_r(v_g) \\approx ${s(reducedP(tr, vg))}$，都接近 $${s(pv)}$。✓`,
      ),
    );
  },
};

/** leverCases are a substance (English and Chinese descriptions), the specific volumes of its saturated liquid and vapour in m³/kg, a container's volume in L, the mass inside in kg, and whether to ask for the vapour. */
const leverCases: readonly (readonly [string, string, number, number, number, number, boolean])[] = [
  ["water at $100\\ {}^{\\circ}\\mathrm{C}$", "$100\\ {}^{\\circ}\\mathrm{C}$ 的水", 0.00104, 1.67, 100, 0.5, true],
  ["water at $200\\ {}^{\\circ}\\mathrm{C}$", "$200\\ {}^{\\circ}\\mathrm{C}$ 的水", 0.00116, 0.127, 10, 0.5, false],
  ["carbon dioxide at $20\\ {}^{\\circ}\\mathrm{C}$", "$20\\ {}^{\\circ}\\mathrm{C}$ 的二氧化碳", 0.00129, 0.00515, 10, 4, true],
  ["propane at $20\\ {}^{\\circ}\\mathrm{C}$", "$20\\ {}^{\\circ}\\mathrm{C}$ 的丙烷", 0.002, 0.0556, 26, 10, false],
  ["water at $100\\ {}^{\\circ}\\mathrm{C}$", "$100\\ {}^{\\circ}\\mathrm{C}$ 的水", 0.00104, 1.67, 500, 1, false],
  ["water at $200\\ {}^{\\circ}\\mathrm{C}$", "$200\\ {}^{\\circ}\\mathrm{C}$ 的水", 0.00116, 0.127, 50, 1, true],
  ["carbon dioxide at $20\\ {}^{\\circ}\\mathrm{C}$", "$20\\ {}^{\\circ}\\mathrm{C}$ 的二氧化碳", 0.00129, 0.00515, 20, 6, false],
  ["propane at $20\\ {}^{\\circ}\\mathrm{C}$", "$20\\ {}^{\\circ}\\mathrm{C}$ 的丙烷", 0.002, 0.0556, 50, 5, true],
  ["water at $100\\ {}^{\\circ}\\mathrm{C}$", "$100\\ {}^{\\circ}\\mathrm{C}$ 的水", 0.00104, 1.67, 1000, 2, true],
  ["water at $200\\ {}^{\\circ}\\mathrm{C}$", "$200\\ {}^{\\circ}\\mathrm{C}$ 的水", 0.00116, 0.127, 20, 0.2, false],
  ["carbon dioxide at $20\\ {}^{\\circ}\\mathrm{C}$", "$20\\ {}^{\\circ}\\mathrm{C}$ 的二氧化碳", 0.00129, 0.00515, 40, 12, true],
  ["propane at $20\\ {}^{\\circ}\\mathrm{C}$", "$20\\ {}^{\\circ}\\mathrm{C}$ 的丙烷", 0.002, 0.0556, 100, 20, false],
];

const leverKP: KnowledgePointDef = {
  id: "lever-rule-on-a-flat-isotherm",
  title: t("The lever rule", "杠杆定则"),
  explanation: t(
    `On the flat part of an isotherm, liquid and vapour share a container. Each kilogram of liquid takes the volume $v_l$, each kilogram of vapour $v_g$, both fixed by the temperature. If the container's volume per kilogram of contents is $v = \\frac{V}{m}$, with a mass fraction $x$ of vapour, then $v = (1 - x)v_l + xv_g$, so

$$x = \\frac{v - v_l}{v_g - v_l}, \\qquad 1 - x = \\frac{v_g - v}{v_g - v_l}.$$

This is the **lever rule**: picture the flat line as a lever balanced at $v$; the nearer $v$ is to $v_g$, the more of the contents is vapour. Compressing the container slides $v$ towards $v_l$ and condenses vapour without changing the pressure.

> **Watch out.** Use the volume per kilogram of contents, $\\frac{V}{m}$, not the container's volume. The fraction is of mass: even when most of the mass is liquid, most of the volume may be vapour.`,
    `在等温线的水平段，液体和蒸气同处一个容器。每千克液体占体积 $v_l$，每千克蒸气占 $v_g$，两者都由温度决定。设容器中每千克物质的体积为 $v = \\frac{V}{m}$，其中蒸气的质量分数为 $x$，则 $v = (1 - x)v_l + xv_g$，所以

$$x = \\frac{v - v_l}{v_g - v_l}, \\qquad 1 - x = \\frac{v_g - v}{v_g - v_l}.$$

这就是**杠杆定则**：把水平线看作一根在 $v$ 处平衡的杠杆；$v$ 离 $v_g$ 越近，物质中蒸气越多。压缩容器使 $v$ 向 $v_l$ 移动，蒸气凝结而压强不变。

> **注意。** 要用每千克物质的体积 $\\frac{V}{m}$，不是容器的体积。这里的比例是质量比例：即使大部分质量是液体，大部分体积也可能是蒸气。`,
  ),
  generate(rng) {
    const [en, zh, vl, vg, VL, m, askVapour] = rng.cycle(leverCases);
    const v = VL / 1000 / m;
    const x = (v - vl) / (vg - vl);
    const ans = 100 * (askVapour ? x : 1 - x);
    const what = askVapour ? t("vapour", "蒸气") : t("liquid", "液体");
    return ask(
      t(
        `A rigid $${VL}\\ \\mathrm{L}$ container holds $${m}\\ \\mathrm{kg}$ of ${en}, partly liquid and partly vapour. At this temperature the saturated liquid takes $${s(vl)}\\ \\mathrm{m^3/kg}$ and the saturated vapour $${s(vg)}\\ \\mathrm{m^3/kg}$. What percentage of the mass is ${what.en}?`,
        `一个容积为 $${VL}\\ \\mathrm{L}$ 的刚性容器中装有 $${m}\\ \\mathrm{kg}$ ${zh}，一部分是液体，一部分是蒸气。在这个温度下，饱和液体的比体积为 $${s(vl)}\\ \\mathrm{m^3/kg}$，饱和蒸气为 $${s(vg)}\\ \\mathrm{m^3/kg}$。质量的百分之几是${what["zh-CN"]}？`,
      ),
      ans,
      "%",
      [
        slip(
          100 - ans,
          askVapour
            ? t(
                "That is the liquid's share; the vapour's is $\\frac{v - v_l}{v_g - v_l}$.",
                "那是液体所占的比例；蒸气的比例是 $\\frac{v - v_l}{v_g - v_l}$。",
              )
            : t(
                "That is the vapour's share; the liquid's is $\\frac{v_g - v}{v_g - v_l}$.",
                "那是蒸气所占的比例；液体的比例是 $\\frac{v_g - v}{v_g - v_l}$。",
              ),
        ),
        slip(
          100 * (askVapour ? v / vg : 1 - v / vg),
          t("Measure from the liquid's volume: subtract $v_l$.", "要从液体的比体积量起：减去 $v_l$。"),
        ),
        slip(
          100 * (askVapour ? (VL / 1000 - vl) / (vg - vl) : 1 - (VL / 1000 - vl) / (vg - vl)),
          t(
            "Use the volume per kilogram, $\\frac{V}{m}$, not the container's volume.",
            "要用每千克的体积 $\\frac{V}{m}$，不是容器的体积。",
          ),
        ),
      ],
      t(
        `The contents have $v = \\frac{V}{m} = \\frac{${s(VL / 1000)}\\ \\mathrm{m^3}}{${m}\\ \\mathrm{kg}} \\approx ${s(v)}\\ \\mathrm{m^3/kg}$, between $v_l$ and $v_g$. By the lever rule the vapour fraction is

$$x = \\frac{v - v_l}{v_g - v_l} = \\frac{${s(v)} - ${s(vl)}}{${s(vg)} - ${s(vl)}} \\approx ${s(x)},$$

so ${askVapour ? `$${s(ans)}\\%$ of the mass is vapour` : `the liquid is $1 - x \\approx ${s(ans)}\\%$ of the mass`}.

**Check.** $(1 - x)v_l + xv_g = ${s(1 - x)} \\times ${s(vl)} + ${s(x)} \\times ${s(vg)} \\approx ${s(v)}\\ \\mathrm{m^3/kg}$, filling the container exactly. ✓`,
        `物质的 $v = \\frac{V}{m} = \\frac{${s(VL / 1000)}\\ \\mathrm{m^3}}{${m}\\ \\mathrm{kg}} \\approx ${s(v)}\\ \\mathrm{m^3/kg}$，在 $v_l$ 与 $v_g$ 之间。由杠杆定则，蒸气的比例为

$$x = \\frac{v - v_l}{v_g - v_l} = \\frac{${s(v)} - ${s(vl)}}{${s(vg)} - ${s(vl)}} \\approx ${s(x)},$$

所以${askVapour ? `质量的 $${s(ans)}\\%$ 是蒸气` : `液体占质量的 $1 - x \\approx ${s(ans)}\\%$`}。

**检验。** $(1 - x)v_l + xv_g = ${s(1 - x)} \\times ${s(vl)} + ${s(x)} \\times ${s(vg)} \\approx ${s(v)}\\ \\mathrm{m^3/kg}$，恰好充满容器。✓`,
      ),
    );
  },
};

/** maxwellConstruction is the topic of liquid–gas coexistence in the van der Waals model. */
export const maxwellConstruction: TopicDef = {
  id: "maxwell-construction",
  title: t("Liquid and gas: the Maxwell construction", "液体与气体：麦克斯韦等面积作图"),
  summary: t(
    "Reduced van der Waals isotherms and corresponding states; the flat line of coexistence cutting equal areas; the lever rule for liquid and vapour.",
    "约化范德瓦耳斯等温线与对应态；切出相等面积的共存水平线；液体与蒸气的杠杆定则。",
  ),
  strand: "thermal",
  prerequisites: ["van-der-waals-gas", "clausius-clapeyron-and-phase-diagrams"],
  encompasses: [],
  intro: t(
    `Below its critical temperature a van der Waals isotherm has a wiggle that no real fluid follows: on part of it, squeezing would lower the pressure.

Maxwell saw how to fix it. The fluid splits into liquid and gas at a single pressure, set by equal Gibbs free energies, which on the graph means cutting off equal areas.

The same flat line tells how much of the contents is liquid and how much vapour, by a rule as simple as a balanced lever.`,
    `在临界温度以下，范德瓦耳斯等温线有一段弯曲，真实流体并不沿它变化：在其中一段上，压缩反而会使压强降低。

麦克斯韦找到了修正的办法。流体在某个压强下分成液体和气体，这个压强由吉布斯自由能相等决定，在图上就是切出相等的面积。

这条水平线还能告诉我们物质中有多少是液体、多少是蒸气，规则简单得像一根平衡的杠杆。`,
  ),
  knowledgePoints: [reducedKP, equalAreaKP, leverKP],
};

// Dilute solutions

/** osmoticCases are a solute (English and Chinese names), its molar mass in g/mol, the number of particles each unit splits into, a mass in g, a volume of solution in L and a temperature in °C. */
const osmoticCases: readonly (readonly [string, string, number, number, number, number, number])[] = [
  ["sucrose", "蔗糖", 342, 1, 34.2, 1, 25],
  ["glucose", "葡萄糖", 180, 1, 9, 1, 37],
  ["sodium chloride", "氯化钠", 58.5, 2, 9, 1, 37],
  ["urea", "尿素", 60, 1, 6, 0.5, 20],
  ["sucrose", "蔗糖", 342, 1, 100, 2, 20],
  ["sodium chloride", "氯化钠", 58.5, 2, 35, 1, 15],
  ["glucose", "葡萄糖", 180, 1, 50, 1, 25],
  ["a protein", "一种蛋白质", 60000, 1, 30, 1, 25],
  ["urea", "尿素", 60, 1, 30, 1, 37],
  ["calcium chloride", "氯化钙", 111, 3, 11.1, 1, 25],
  ["sucrose", "蔗糖", 342, 1, 171, 0.5, 30],
  ["glucose", "葡萄糖", 180, 1, 18, 0.25, 10],
];

const osmoticKP: KnowledgePointDef = {
  id: "osmotic-pressure",
  title: t("Osmotic pressure", "渗透压"),
  explanation: t(
    `Dissolving a little of a substance B in a solvent lowers the solvent's chemical potential: its molecules are diluted, and their entropy of mixing makes them more content to stay. Separate the solution from pure solvent by a **semipermeable membrane**, which lets only solvent through, and solvent flows into the solution until extra pressure on the solution raises its chemical potential back. For a dilute solution that extra pressure, the **osmotic pressure**, is

$$\\Pi = \\frac{n_B RT}{V} = cRT,$$

**van 't Hoff's formula**: exactly the ideal gas law for the solute, as if its molecules were a gas filling the solution. A salt that splits into ions counts every ion: $\\mathrm{NaCl}$ gives two particles.

> **Watch out.** Put the concentration in moles per cubic metre: $1\\ \\mathrm{mol/L} = 1000\\ \\mathrm{mol/m^3}$. Use kelvins, and count ions separately.`,
    `把少量物质 B 溶解在溶剂中会降低溶剂的化学势：溶剂分子被稀释，混合熵使它们更"愿意"留下。用只让溶剂通过的**半透膜**把溶液和纯溶剂隔开，溶剂就流入溶液，直到对溶液额外施加的压强把它的化学势升回去。对稀溶液，这个额外的压强，即**渗透压**，为

$$\\Pi = \\frac{n_B RT}{V} = cRT,$$

这就是**范托夫公式**：它恰是溶质的理想气体定律，仿佛溶质分子是充满溶液的气体。会电离的盐要计入每个离子：氯化钠给出两个粒子。

> **注意。** 浓度要用每立方米摩尔：$1\\ \\mathrm{mol/L} = 1000\\ \\mathrm{mol/m^3}$。要用开尔文，离子要分别计数。`,
  ),
  generate(rng) {
    const [en, zh, M, i, m, VL, tc] = rng.cycle(osmoticCases);
    const n = (i * m) / M;
    const T = tc + 273;
    const c = n / (VL / 1000);
    const Pi = (c * R * T) / 1000;
    return ask(
      t(
        `$${m}\\ \\mathrm{g}$ of ${en} (molar mass $${M}\\ \\mathrm{g/mol}$) is dissolved in water to make $${VL}\\ \\mathrm{L}$ of solution at $${tc}\\ {}^{\\circ}\\mathrm{C}$. ${i > 1 ? `Each unit splits into ${i} ions in water. ` : ""}What is the osmotic pressure, in kPa? (${RTex}.)`,
        `把 $${m}\\ \\mathrm{g}$ ${zh}（摩尔质量 $${M}\\ \\mathrm{g/mol}$）溶于水，配成 $${tc}\\ {}^{\\circ}\\mathrm{C}$ 的 $${VL}\\ \\mathrm{L}$ 溶液。${i > 1 ? `每个单元在水中电离成 ${i} 个离子。` : ""}渗透压是多少千帕？（${RTex}。）`,
      ),
      Pi,
      "kPa",
      [
        ...(i > 1
          ? [slip(Pi / i, t("Every ion counts as a particle of solute.", "每个离子都算作一个溶质粒子。"))]
          : [
              slip(
                (n * R * T) / VL / 1000,
                t(
                  "Convert litres to cubic metres: $1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$.",
                  "要把升换算成立方米：$1\\ \\mathrm{L} = 10^{-3}\\ \\mathrm{m^3}$。",
                ),
              ),
            ]),
        slip((c * R * tc) / 1000, t("Use the absolute temperature.", "要用热力学温度。")),
        slip(
          (i * m * R * T) / (VL / 1000) / 1000 / 1000,
          t("Count moles, $\\frac{m}{M}$, not grams.", "要用摩尔数 $\\frac{m}{M}$，不是克数。"),
        ),
      ],
      t(
        `The solution holds $n = ${i > 1 ? `${i} \\times ` : ""}\\frac{${m}}{${M}} \\approx ${s(n)}\\ \\mathrm{mol}$ of solute particles in $${s(VL / 1000)}\\ \\mathrm{m^3}$, a concentration $c \\approx ${s(c)}\\ \\mathrm{mol/m^3}$. At $T = ${T}\\ \\mathrm{K}$,

$$\\Pi = cRT = ${s(c)} \\times 8.31 \\times ${T} \\approx ${sq(Pi * 1000, "Pa")} \\approx ${sq(Pi, "kPa")}.$$

**Check.** A solution of one mole per litre at room temperature has about $2.5\\ \\mathrm{MPa}$, some 24 atmospheres; this one has ${s(c / 1000)} moles of particles per litre, and its pressure is in proportion. ✓`,
        `溶液中有 $n = ${i > 1 ? `${i} \\times ` : ""}\\frac{${m}}{${M}} \\approx ${s(n)}\\ \\mathrm{mol}$ 溶质粒子，体积为 $${s(VL / 1000)}\\ \\mathrm{m^3}$，浓度 $c \\approx ${s(c)}\\ \\mathrm{mol/m^3}$。在 $T = ${T}\\ \\mathrm{K}$ 时，

$$\\Pi = cRT = ${s(c)} \\times 8.31 \\times ${T} \\approx ${sq(Pi * 1000, "Pa")} \\approx ${sq(Pi, "kPa")}.$$

**检验。** 室温下每升一摩尔的溶液约有 $2.5\\ \\mathrm{MPa}$，约 24 个大气压；这里每升有 ${s(c / 1000)} 摩尔粒子，压强按比例算出。✓`,
      ),
    );
  },
};

/** raoultCases are a solute (English and Chinese names), its molar mass in g/mol, a mass in g dissolved in a mass of water in g, and the pure water's vapour pressure in kPa at the temperature in °C. */
const raoultCases: readonly (readonly [string, string, number, number, number, number, number])[] = [
  ["sucrose", "蔗糖", 342, 342, 1000, 3.17, 25],
  ["glucose", "葡萄糖", 180, 90, 500, 2.34, 20],
  ["urea", "尿素", 60, 60, 900, 3.17, 25],
  ["glycerol", "甘油", 92, 184, 1000, 7.38, 40],
  ["sucrose", "蔗糖", 342, 171, 250, 4.25, 30],
  ["glucose", "葡萄糖", 180, 360, 1000, 12.3, 50],
  ["urea", "尿素", 60, 30, 450, 2.34, 20],
  ["glycerol", "甘油", 92, 46, 900, 3.17, 25],
  ["sucrose", "蔗糖", 342, 684, 1000, 101.3, 100],
  ["glucose", "葡萄糖", 180, 180, 900, 4.25, 30],
  ["urea", "尿素", 60, 120, 1000, 7.38, 40],
  ["glycerol", "甘油", 92, 92, 450, 12.3, 50],
];

const raoultKP: KnowledgePointDef = {
  id: "vapor-pressure-of-a-solution",
  title: t("Raoult's law", "拉乌尔定律"),
  explanation: t(
    `A solvent with a dissolved solute that does not evaporate has a lower vapour pressure. Its chemical potential is lowered by $kT$ times the solute's fraction of molecules, and at equilibrium the vapour's chemical potential must follow, which takes a smaller pressure. For a dilute solution

$$P = (1 - x_B)P_0, \\qquad \\Delta P = x_B P_0, \\qquad x_B = \\frac{n_B}{n_A + n_B},$$

where $P_0$ is the pure solvent's vapour pressure and $x_B$ the **mole fraction** of solute: **Raoult's law**. It depends only on how many solute particles there are, not on what they are.

> **Watch out.** $x_B$ is a fraction of moles, not of masses: water's molar mass is $18\\ \\mathrm{g/mol}$, so a kilogram of water is $55.5\\ \\mathrm{mol}$. The lowering $\\Delta P$ is small; the vapour pressure $P$ itself is nearly $P_0$.`,
    `溶有不挥发溶质的溶剂，蒸气压较低。它的化学势降低了 $kT$ 乘以溶质的分子数分数；平衡时蒸气的化学势也必须随之降低，这就需要更小的压强。对稀溶液，

$$P = (1 - x_B)P_0, \\qquad \\Delta P = x_B P_0, \\qquad x_B = \\frac{n_B}{n_A + n_B},$$

其中 $P_0$ 是纯溶剂的蒸气压，$x_B$ 是溶质的**摩尔分数**：这就是**拉乌尔定律**。它只取决于溶质粒子有多少，而与它们是什么无关。

> **注意。** $x_B$ 是摩尔数的比例，不是质量的比例：水的摩尔质量为 $18\\ \\mathrm{g/mol}$，所以一千克水是 $55.5\\ \\mathrm{mol}$。降低量 $\\Delta P$ 很小；蒸气压 $P$ 本身接近 $P_0$。`,
  ),
  generate(rng) {
    const [en, zh, M, mB, mA, P0, tc] = rng.cycle(raoultCases);
    const nB = mB / M;
    const nA = mA / 18;
    const x = nB / (nA + nB);
    const dP = x * P0 * 1000;
    return ask(
      t(
        `$${mB}\\ \\mathrm{g}$ of ${en} (molar mass $${M}\\ \\mathrm{g/mol}$), which does not evaporate, is dissolved in $${mA}\\ \\mathrm{g}$ of water at $${tc}\\ {}^{\\circ}\\mathrm{C}$, where pure water's vapour pressure is $${P0}\\ \\mathrm{kPa}$. By how much is the vapour pressure lowered, in Pa?`,
        `把 $${mB}\\ \\mathrm{g}$ 不挥发的${zh}（摩尔质量 $${M}\\ \\mathrm{g/mol}$）溶于 $${tc}\\ {}^{\\circ}\\mathrm{C}$ 的 $${mA}\\ \\mathrm{g}$ 水中；在这个温度下纯水的蒸气压为 $${P0}\\ \\mathrm{kPa}$。蒸气压降低了多少帕？`,
      ),
      dP,
      "Pa",
      [
        slip((mB / (mA + mB)) * P0 * 1000, t("Use the fraction of moles, not of masses.", "要用摩尔数的比例，不是质量的比例。")),
        slip(
          (1 - x) * P0 * 1000,
          t("That is the vapour pressure of the solution; the lowering is $x_BP_0$.", "那是溶液的蒸气压；降低量是 $x_BP_0$。"),
        ),
        slip(x * P0, t("Convert kilopascals to pascals.", "要把千帕换算成帕。")),
      ],
      t(
        `The solution holds $n_B = \\frac{${mB}}{${M}} \\approx ${s(nB)}\\ \\mathrm{mol}$ of solute and $n_A = \\frac{${mA}}{18} \\approx ${s(nA)}\\ \\mathrm{mol}$ of water, so

$$x_B = \\frac{${s(nB)}}{${s(nA)} + ${s(nB)}} \\approx ${s(x)}, \\qquad \\Delta P = x_BP_0 \\approx ${s(x)} \\times ${s(P0 * 1000)}\\ \\mathrm{Pa} \\approx ${sq(dP, "Pa")}.$$

**Check.** The lowering is ${s(100 * x)} percent of $P_0$, small, as it should be for a dilute solution. ✓`,
        `溶液中有 $n_B = \\frac{${mB}}{${M}} \\approx ${s(nB)}\\ \\mathrm{mol}$ 溶质和 $n_A = \\frac{${mA}}{18} \\approx ${s(nA)}\\ \\mathrm{mol}$ 水，所以

$$x_B = \\frac{${s(nB)}}{${s(nA)} + ${s(nB)}} \\approx ${s(x)}, \\qquad \\Delta P = x_BP_0 \\approx ${s(x)} \\times ${s(P0 * 1000)}\\ \\mathrm{Pa} \\approx ${sq(dP, "Pa")}.$$

**检验。** 降低量是 $P_0$ 的百分之 ${s(100 * x)}，很小，正符合稀溶液的情形。✓`,
      ),
    );
  },
};

/** shiftCases are a solute (English and Chinese names), its molar mass in g/mol, the particles per unit, a mass in g per kg of water, and whether to find the boiling point's rise rather than the freezing point's drop. */
const shiftCases: readonly (readonly [string, string, number, number, number, boolean])[] = [
  ["sucrose", "蔗糖", 342, 1, 342, true],
  ["sodium chloride", "氯化钠", 58.5, 2, 58.5, false],
  ["glucose", "葡萄糖", 180, 1, 90, false],
  ["ethylene glycol", "乙二醇", 62, 1, 310, false],
  ["urea", "尿素", 60, 1, 120, true],
  ["sodium chloride", "氯化钠", 58.5, 2, 35, true],
  ["sucrose", "蔗糖", 342, 1, 171, false],
  ["glycerol", "甘油", 92, 1, 184, true],
  ["ethylene glycol", "乙二醇", 62, 1, 124, true],
  ["calcium chloride", "氯化钙", 111, 3, 55.5, false],
  ["glucose", "葡萄糖", 180, 1, 360, true],
  ["urea", "尿素", 60, 1, 30, false],
];

const shiftKP: KnowledgePointDef = {
  id: "boiling-and-freezing-point-shifts",
  title: t("Boiling-point rise and freezing-point drop", "沸点升高与凝固点降低"),
  explanation: t(
    `A solute lowers the solvent's chemical potential in the liquid but not in the pure vapour or the pure ice. So the liquid stays stable over a wider range: it boils higher and freezes lower. Balancing the chemical potentials, with $L$ the solvent's molar latent heat of vaporization or fusion, gives for a dilute solution

$$\\Delta T = \\frac{RT_0^2}{L}\\cdot\\frac{n_B}{n_A},$$

where $T_0$ is the pure solvent's boiling or freezing point. For water, $\\frac{RT_0^2}{L}$ divided by $55.5\\ \\mathrm{mol/kg}$ gives about $0.51\\ \\mathrm{K}$ for boiling and $1.86\\ \\mathrm{K}$ for freezing, per mole of solute particles in a kilogram of water. Salt on winter roads works this way.

> **Watch out.** Use the latent heat that matches the change: vaporization ($40.7\\ \\mathrm{kJ/mol}$ at $373\\ \\mathrm{K}$) for boiling, fusion ($6.01\\ \\mathrm{kJ/mol}$ at $273\\ \\mathrm{K}$) for freezing. Count every ion.`,
    `溶质降低了液体中溶剂的化学势，却不影响纯蒸气或纯冰。所以液体在更宽的范围内保持稳定：沸点更高，凝固点更低。令化学势相等，用 $L$ 表示溶剂的摩尔汽化热或熔化热，对稀溶液得

$$\\Delta T = \\frac{RT_0^2}{L}\\cdot\\frac{n_B}{n_A},$$

其中 $T_0$ 是纯溶剂的沸点或凝固点。对水，$\\frac{RT_0^2}{L}$ 除以 $55.5\\ \\mathrm{mol/kg}$，每千克水中每摩尔溶质粒子使沸点升高约 $0.51\\ \\mathrm{K}$，凝固点降低约 $1.86\\ \\mathrm{K}$。冬天往路上撒盐就是这个道理。

> **注意。** 潜热要与变化对应：沸腾用汽化热（$373\\ \\mathrm{K}$ 时 $40.7\\ \\mathrm{kJ/mol}$），凝固用熔化热（$273\\ \\mathrm{K}$ 时 $6.01\\ \\mathrm{kJ/mol}$）。每个离子都要计入。`,
  ),
  generate(rng) {
    const [en, zh, M, i, m, boil] = rng.cycle(shiftCases);
    const T0 = boil ? 373 : 273;
    const L = boil ? 40700 : 6010;
    const ratio = (i * m) / M / (1000 / 18);
    const dT = ((R * T0 * T0) / L) * ratio;
    const otherL = boil ? 6010 : 40700;
    return ask(
      t(
        `$${m}\\ \\mathrm{g}$ of ${en} (molar mass $${M}\\ \\mathrm{g/mol}$${i > 1 ? `, splitting into ${i} ions` : ""}) is dissolved in $1\\ \\mathrm{kg}$ of water. By how many kelvins is the ${boil ? "boiling point raised" : "freezing point lowered"}? Water's molar latent heat of ${boil ? "vaporization is $40.7\\ \\mathrm{kJ/mol}$ at $373\\ \\mathrm{K}$" : "fusion is $6.01\\ \\mathrm{kJ/mol}$ at $273\\ \\mathrm{K}$"}. (${RTex}.)`,
        `把 $${m}\\ \\mathrm{g}$ ${zh}（摩尔质量 $${M}\\ \\mathrm{g/mol}$${i > 1 ? `，电离成 ${i} 个离子` : ""}）溶于 $1\\ \\mathrm{kg}$ 水中。${boil ? "沸点升高" : "凝固点降低"}多少开尔文？水的摩尔${boil ? "汽化热在 $373\\ \\mathrm{K}$ 时为 $40.7\\ \\mathrm{kJ/mol}$" : "熔化热在 $273\\ \\mathrm{K}$ 时为 $6.01\\ \\mathrm{kJ/mol}$"}。（${RTex}。）`,
      ),
      dT,
      "K",
      [
        slip(((R * T0) / L) * ratio, t("The formula has $T_0^2$.", "公式中是 $T_0^2$。")),
        slip(
          ((R * T0 * T0) / otherL) * ratio,
          boil
            ? t("For boiling use the latent heat of vaporization.", "沸腾要用汽化热。")
            : t("For freezing use the latent heat of fusion.", "凝固要用熔化热。"),
        ),
        ...(i > 1
          ? [slip(dT / i, t("Every ion counts as a solute particle.", "每个离子都算作一个溶质粒子。"))]
          : [
              slip(
                ((R * T0 * T0) / L) * (m / M),
                t("Divide by the moles of water, $n_A = 55.5\\ \\mathrm{mol}$.", "要除以水的摩尔数 $n_A = 55.5\\ \\mathrm{mol}$。"),
              ),
            ]),
      ],
      t(
        `The solute gives $n_B = ${i > 1 ? `${i} \\times ` : ""}\\frac{${m}}{${M}} \\approx ${s((i * m) / M)}\\ \\mathrm{mol}$ of particles among $n_A = \\frac{1000}{18} \\approx 55.6\\ \\mathrm{mol}$ of water, a ratio $\\frac{n_B}{n_A} \\approx ${s(ratio)}$. Then

$$\\Delta T = \\frac{RT_0^2}{L}\\cdot\\frac{n_B}{n_A} = \\frac{8.31 \\times ${T0}^2}{${L}} \\times ${s(ratio)} \\approx ${s((R * T0 * T0) / L)} \\times ${s(ratio)} \\approx ${sq(dT, "K")}.$$

**Check.** Per mole of particles in a kilogram of water that is $${s(dT / ((i * m) / M))}\\ \\mathrm{K}$, the familiar constant of about $${boil ? "0.51" : "1.86"}\\ \\mathrm{K}$ for ${boil ? "boiling" : "freezing"}. ✓`,
        `溶质给出 $n_B = ${i > 1 ? `${i} \\times ` : ""}\\frac{${m}}{${M}} \\approx ${s((i * m) / M)}\\ \\mathrm{mol}$ 粒子，水有 $n_A = \\frac{1000}{18} \\approx 55.6\\ \\mathrm{mol}$，比值 $\\frac{n_B}{n_A} \\approx ${s(ratio)}$。于是

$$\\Delta T = \\frac{RT_0^2}{L}\\cdot\\frac{n_B}{n_A} = \\frac{8.31 \\times ${T0}^2}{${L}} \\times ${s(ratio)} \\approx ${s((R * T0 * T0) / L)} \\times ${s(ratio)} \\approx ${sq(dT, "K")}.$$

**检验。** 每千克水中每摩尔粒子对应 $${s(dT / ((i * m) / M))}\\ \\mathrm{K}$，正是熟知的${boil ? "沸点升高常数约 0.51" : "凝固点降低常数约 1.86"} K。✓`,
      ),
    );
  },
};

/** diluteSolutions is the topic of dilute solutions: osmotic pressure, Raoult's law and shifted boiling and freezing points. */
export const diluteSolutions: TopicDef = {
  id: "dilute-solutions-and-osmotic-pressure",
  title: t("Dilute solutions and osmotic pressure", "稀溶液与渗透压"),
  summary: t(
    "Π = cRT across a semipermeable membrane; Raoult's law ΔP = x_B P₀; boiling-point rise and freezing-point drop ΔT = (RT₀²/L)(n_B/n_A).",
    "半透膜两侧的 Π = cRT；拉乌尔定律 ΔP = x_B P₀；沸点升高与凝固点降低 ΔT = (RT₀²/L)(n_B/n_A)。",
  ),
  strand: "thermal",
  prerequisites: ["clausius-clapeyron-and-phase-diagrams"],
  encompasses: [],
  intro: t(
    `Water moves into a plant's roots, salt melts ice on a winter road, and seawater boils a little above $100\\ {}^{\\circ}\\mathrm{C}$. Each is a property of a dilute solution.

A dissolved substance lowers the solvent's chemical potential, by an amount that depends only on how many solute particles there are.

From that single fact follow the osmotic pressure, the lowering of the vapour pressure, and the shifts of the boiling and freezing points, all with formulas as simple as the ideal gas law.`,
    `水进入植物的根，盐使冬天路上的冰融化，海水的沸点略高于 $100\\ {}^{\\circ}\\mathrm{C}$。这些都是稀溶液的性质。

溶解的物质降低了溶剂的化学势，降低多少只取决于溶质粒子的数目。

由这一个事实就得出渗透压、蒸气压的降低，以及沸点和凝固点的移动，公式都像理想气体定律一样简单。`,
  ),
  knowledgePoints: [osmoticKP, raoultKP, shiftKP],
};

// Chemical equilibrium

/** gibbsCases are a reaction (as LaTeX), its standard Gibbs free energy change in kJ/mol and a temperature in K. */
const gibbsCases: readonly (readonly [string, number, number])[] = [
  ["\\mathrm{N_2 + 3H_2 \\rightleftharpoons 2NH_3}", -32.9, 298],
  ["\\mathrm{H_2O \\rightleftharpoons H^+ + OH^-}", 79.9, 298],
  ["\\mathrm{N_2O_4 \\rightleftharpoons 2NO_2}", 4.73, 298],
  ["\\mathrm{CO + H_2O \\rightleftharpoons CO_2 + H_2}", -28.6, 298],
  ["\\mathrm{CH_3COOH \\rightleftharpoons CH_3COO^- + H^+}", 27.1, 298],
  ["\\mathrm{N_2 + O_2 \\rightleftharpoons 2NO}", 173.2, 298],
  ["\\mathrm{N_2O_4 \\rightleftharpoons 2NO_2}", -4.33, 350],
  ["\\mathrm{N_2 + O_2 \\rightleftharpoons 2NO}", 125, 2000],
  ["\\mathrm{2SO_2 + O_2 \\rightleftharpoons 2SO_3}", -70.9, 800],
  ["\\mathrm{N_2 + 3H_2 \\rightleftharpoons 2NH_3}", 47.3, 700],
  ["\\mathrm{CO + H_2O \\rightleftharpoons CO_2 + H_2}", -2.6, 1000],
  ["\\mathrm{H_2 + I_2 \\rightleftharpoons 2HI}", -21.7, 700],
];

const gibbsKP: KnowledgePointDef = {
  id: "equilibrium-constant-from-gibbs-free-energy",
  title: t("The equilibrium constant", "平衡常数"),
  explanation: t(
    `A reaction at fixed temperature and pressure runs until the Gibbs free energy is as low as it can go. Then the chemical potentials of the reactants, each weighted by its coefficient, balance those of the products. For gases, $\\mu = \\mu^\\circ + RT\\ln\\frac{P}{P^\\circ}$ per mole, and the balance becomes the **law of mass action**: for $a\\mathrm{A} + b\\mathrm{B} \\rightleftharpoons c\\mathrm{C} + d\\mathrm{D}$,

$$\\frac{(P_C/P^\\circ)^c (P_D/P^\\circ)^d}{(P_A/P^\\circ)^a (P_B/P^\\circ)^b} = K, \\qquad K = e^{-\\Delta G^\\circ/RT},$$

where $\\Delta G^\\circ$ is the change of Gibbs free energy when the reaction runs once with everything at the standard pressure $P^\\circ = 1\\ \\mathrm{bar}$. In solution, concentrations in $\\mathrm{mol/L}$ take the place of pressures in bar.

A negative $\\Delta G^\\circ$ gives $K > 1$: products are favoured. A positive one gives $K < 1$. A few tens of kilojoules either way make $K$ enormous or tiny.

> **Watch out.** The exponent is $-\\frac{\\Delta G^\\circ}{RT}$ with $\\Delta G^\\circ$ in joules per mole. The sign matters: a reaction that releases free energy has a large $K$.`,
    `在恒定的温度和压强下，反应一直进行到吉布斯自由能降到最低为止。这时按系数加权的反应物化学势与生成物的相平衡。对气体，每摩尔 $\\mu = \\mu^\\circ + RT\\ln\\frac{P}{P^\\circ}$，平衡条件就成为**质量作用定律**：对 $a\\mathrm{A} + b\\mathrm{B} \\rightleftharpoons c\\mathrm{C} + d\\mathrm{D}$，

$$\\frac{(P_C/P^\\circ)^c (P_D/P^\\circ)^d}{(P_A/P^\\circ)^a (P_B/P^\\circ)^b} = K, \\qquad K = e^{-\\Delta G^\\circ/RT},$$

其中 $\\Delta G^\\circ$ 是所有物质都处于标准压强 $P^\\circ = 1\\ \\mathrm{bar}$ 时反应进行一次的吉布斯自由能变化。在溶液中，用以 $\\mathrm{mol/L}$ 为单位的浓度代替以 $\\mathrm{bar}$ 为单位的压强。

$\\Delta G^\\circ$ 为负时 $K > 1$：有利于生成物。为正时 $K < 1$。正负几十千焦就足以使 $K$ 极大或极小。

> **注意。** 指数是 $-\\frac{\\Delta G^\\circ}{RT}$，$\\Delta G^\\circ$ 要用每摩尔焦耳。符号很重要：释放自由能的反应 $K$ 大。`,
  ),
  generate(rng) {
    const [rx, dG, T] = rng.cycle(gibbsCases);
    const x = -(dG * 1000) / (R * T);
    const K = Math.exp(x);
    return ask(
      t(
        `For the reaction $${rx}$ at $${T}\\ \\mathrm{K}$, $\\Delta G^\\circ = ${dG}\\ \\mathrm{kJ/mol}$. What is the equilibrium constant $K$? (${RTex}.)`,
        `对反应 $${rx}$，在 $${T}\\ \\mathrm{K}$ 时 $\\Delta G^\\circ = ${dG}\\ \\mathrm{kJ/mol}$。平衡常数 $K$ 是多少？（${RTex}。）`,
      ),
      K,
      "",
      [
        slip(
          Math.exp(-x),
          t(
            "$K = e^{-\\Delta G^\\circ/RT}$: a negative $\\Delta G^\\circ$ gives a large $K$.",
            "$K = e^{-\\Delta G^\\circ/RT}$：$\\Delta G^\\circ$ 为负时 $K$ 大。",
          ),
        ),
        slip(Math.exp(-dG / (R * T)), t("Put $\\Delta G^\\circ$ in joules per mole.", "$\\Delta G^\\circ$ 要用每摩尔焦耳。")),
        slip(Math.exp(-(dG * 1000) / T), t("Divide by $RT$, not by $T$ alone.", "要除以 $RT$，不是只除以 $T$。")),
      ],
      t(
        `The exponent is

$$-\\frac{\\Delta G^\\circ}{RT} = -\\frac{${s(dG * 1000)}}{8.31 \\times ${T}} \\approx ${s(x)}.$$

So $K = e^{${s(x)}} \\approx ${s(K)}$.

**Check.** $\\Delta G^\\circ$ is ${dG < 0 ? "negative, so $K > 1$ and the products are favoured" : "positive, so $K < 1$ and the reactants are favoured"}. ✓`,
        `指数为

$$-\\frac{\\Delta G^\\circ}{RT} = -\\frac{${s(dG * 1000)}}{8.31 \\times ${T}} \\approx ${s(x)}.$$

所以 $K = e^{${s(x)}} \\approx ${s(K)}$。

**检验。** $\\Delta G^\\circ$ ${dG < 0 ? "为负，所以 $K > 1$，有利于生成物" : "为正，所以 $K < 1$，有利于反应物"}。✓`,
      ),
    );
  },
};

/** vantHoffCases are a reaction (as LaTeX), its equilibrium constant at a first temperature in K, its standard enthalpy change in kJ/mol, and a second temperature in K. */
const vantHoffCases: readonly (readonly [string, number, number, number, number])[] = [
  ["\\mathrm{N_2O_4 \\rightleftharpoons 2NO_2}", 0.148, 298, 57.2, 350],
  ["\\mathrm{N_2 + 3H_2 \\rightleftharpoons 2NH_3}", 5.8e5, 298, -92.2, 500],
  ["\\mathrm{H_2O \\rightleftharpoons H^+ + OH^-}", 1e-14, 298, 55.8, 333],
  ["\\mathrm{CO + H_2O \\rightleftharpoons CO_2 + H_2}", 1e5, 298, -41.2, 600],
  ["\\mathrm{N_2 + O_2 \\rightleftharpoons 2NO}", 4.5e-31, 298, 180.6, 1500],
  ["\\mathrm{N_2O_4 \\rightleftharpoons 2NO_2}", 0.148, 298, 57.2, 273],
  ["\\mathrm{2SO_2 + O_2 \\rightleftharpoons 2SO_3}", 7e24, 298, -197.8, 700],
  ["\\mathrm{H_2O \\rightleftharpoons H^+ + OH^-}", 1e-14, 298, 55.8, 273],
  ["\\mathrm{N_2 + 3H_2 \\rightleftharpoons 2NH_3}", 5.8e5, 298, -92.2, 400],
  ["\\mathrm{CO + H_2O \\rightleftharpoons CO_2 + H_2}", 1e5, 298, -41.2, 800],
  ["\\mathrm{H_2 + I_2 \\rightleftharpoons 2HI}", 54, 700, -9.5, 500],
  ["\\mathrm{N_2O_4 \\rightleftharpoons 2NO_2}", 0.148, 298, 57.2, 400],
];

const vantHoffKP: KnowledgePointDef = {
  id: "van-t-hoff-equation",
  title: t("How the equilibrium constant changes with temperature", "平衡常数随温度的变化"),
  explanation: t(
    `Write $\\ln K = -\\frac{\\Delta G^\\circ}{RT} = -\\frac{\\Delta H^\\circ}{RT} + \\frac{\\Delta S^\\circ}{R}$. If the standard changes of enthalpy and entropy hardly vary with temperature, only the first term changes, and

$$\\ln\\frac{K_2}{K_1} = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right),$$

the **van 't Hoff equation**. It has the same form as the Clausius–Clapeyron relation, and for the same reason: boiling is a reaction from liquid to vapour.

An **endothermic** reaction, $\\Delta H^\\circ > 0$, goes further when heated; an **exothermic** one, $\\Delta H^\\circ < 0$, goes less far. This is **Le Chatelier's principle** for temperature: heating favours the direction that absorbs heat. That is why ammonia is made at high pressure but only moderate temperature.

> **Watch out.** Use $\\Delta H^\\circ$ in joules per mole and temperatures in kelvins. Check the direction at the end: heating an exothermic reaction must lower $K$.`,
    `写出 $\\ln K = -\\frac{\\Delta G^\\circ}{RT} = -\\frac{\\Delta H^\\circ}{RT} + \\frac{\\Delta S^\\circ}{R}$。若标准焓变和标准熵变随温度变化很小，只有第一项变化，于是

$$\\ln\\frac{K_2}{K_1} = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right),$$

这就是**范托夫方程**。它与克劳修斯–克拉珀龙关系形式相同，原因也相同：沸腾就是从液体到蒸气的反应。

**吸热**反应（$\\Delta H^\\circ > 0$）加热后进行得更完全；**放热**反应（$\\Delta H^\\circ < 0$）则相反。这就是温度方面的**勒夏特列原理**：加热有利于吸热的方向。所以氨要在高压下、但只在适中的温度下合成。

> **注意。** $\\Delta H^\\circ$ 要用每摩尔焦耳，温度用开尔文。最后检查方向：加热放热反应必定使 $K$ 减小。`,
  ),
  generate(rng) {
    const [rx, K1, T1, dH, T2] = rng.cycle(vantHoffCases);
    const x = -((dH * 1000) / R) * (1 / T2 - 1 / T1);
    const K2 = K1 * Math.exp(x);
    return ask(
      t(
        `For $${rx}$, $K = ${s(K1)}$ at $${T1}\\ \\mathrm{K}$ and $\\Delta H^\\circ = ${dH}\\ \\mathrm{kJ/mol}$. Taking $\\Delta H^\\circ$ as constant, what is $K$ at $${T2}\\ \\mathrm{K}$? (${RTex}.)`,
        `对 $${rx}$，在 $${T1}\\ \\mathrm{K}$ 时 $K = ${s(K1)}$，$\\Delta H^\\circ = ${dH}\\ \\mathrm{kJ/mol}$。把 $\\Delta H^\\circ$ 看作不变，在 $${T2}\\ \\mathrm{K}$ 时 $K$ 是多少？（${RTex}。）`,
      ),
      K2,
      "",
      [
        slip(
          K1 * Math.exp(-x),
          t(
            dH > 0
              ? "An endothermic reaction goes further when heated: check the sign."
              : "An exothermic reaction goes less far when heated: check the sign.",
            dH > 0 ? "吸热反应加热后进行得更完全：检查符号。" : "放热反应加热后进行得不那么完全：检查符号。",
          ),
        ),
        slip(
          K1 * Math.exp(-(dH / R) * (1 / T2 - 1 / T1)),
          t("Put $\\Delta H^\\circ$ in joules per mole.", "$\\Delta H^\\circ$ 要用每摩尔焦耳。"),
        ),
        slip(
          K1 * 10 ** x,
          t(
            "The logarithm in the van 't Hoff equation is natural: $K_2 = K_1e^{\\ldots}$, not $K_1 \\times 10^{\\ldots}$.",
            "范托夫方程中的对数是自然对数：$K_2 = K_1e^{\\ldots}$，不是 $K_1 \\times 10^{\\ldots}$。",
          ),
        ),
      ],
      t(
        `The exponent is

$$-\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right) = -\\frac{${s(dH * 1000)}}{8.31}\\left(\\frac{1}{${T2}} - \\frac{1}{${T1}}\\right) \\approx ${s(x)}.$$

So $K_2 = K_1 e^{${s(x)}} \\approx ${s(K1)} \\times ${s(Math.exp(x))} \\approx ${s(K2)}$.

**Check.** The reaction is ${dH > 0 ? "endothermic" : "exothermic"} and was ${T2 > T1 ? "heated" : "cooled"}, so $K$ should ${(dH > 0) === T2 > T1 ? "grow" : "shrink"}, and it does. ✓`,
        `指数为

$$-\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_2} - \\frac{1}{T_1}\\right) = -\\frac{${s(dH * 1000)}}{8.31}\\left(\\frac{1}{${T2}} - \\frac{1}{${T1}}\\right) \\approx ${s(x)}.$$

所以 $K_2 = K_1 e^{${s(x)}} \\approx ${s(K1)} \\times ${s(Math.exp(x))} \\approx ${s(K2)}$。

**检验。** 反应是${dH > 0 ? "吸热" : "放热"}的，又被${T2 > T1 ? "加热" : "冷却"}，所以 $K$ 应当${(dH > 0) === T2 > T1 ? "增大" : "减小"}，结果正是如此。✓`,
      ),
    );
  },
};

/** dissociationCases are a molecule and its fragment (as LaTeX), a temperature in K, the equilibrium constant in bar and the total pressure in bar. */
const dissociationCases: readonly (readonly [string, string, number, number, number])[] = [
  ["N_2O_4", "NO_2", 298, 0.148, 1],
  ["N_2O_4", "NO_2", 298, 0.148, 0.1],
  ["N_2O_4", "NO_2", 350, 4.43, 1],
  ["N_2O_4", "NO_2", 298, 0.148, 5],
  ["H_2", "H", 3000, 0.0253, 1],
  ["H_2", "H", 3000, 0.0253, 0.01],
  ["I_2", "I", 1200, 0.0646, 1],
  ["I_2", "I", 1200, 0.0646, 0.1],
  ["N_2O_4", "NO_2", 350, 4.43, 10],
  ["O_2", "O", 3000, 0.0245, 1],
  ["Cl_2", "Cl", 1500, 1.05e-3, 0.1],
  ["N_2O_4", "NO_2", 320, 0.66, 2],
];

const dissociationKP: KnowledgePointDef = {
  id: "degree-of-dissociation",
  title: t("How far a molecule dissociates", "分子的解离度"),
  explanation: t(
    `Take a gas of molecules $\\mathrm{X_2}$ that split as $\\mathrm{X_2 \\rightleftharpoons 2X}$. Start with one mole and let a fraction $\\alpha$ split: there are $1 - \\alpha$ moles of $\\mathrm{X_2}$, $2\\alpha$ of $\\mathrm{X}$, and $1 + \\alpha$ in all. At total pressure $P$ (in bar) the partial pressures are $\\frac{1-\\alpha}{1+\\alpha}P$ and $\\frac{2\\alpha}{1+\\alpha}P$, so the law of mass action reads

$$K = \\frac{P_X^2}{P_{X_2}} = \\frac{4\\alpha^2}{1 - \\alpha^2}P, \\qquad \\alpha = \\sqrt{\\frac{K}{K + 4P}}.$$

Lowering the pressure raises $\\alpha$: splitting makes more molecules, and the system makes room for them when there is room to make. This is Le Chatelier's principle for pressure, and it is pure entropy at work.

> **Watch out.** The fragment's pressure is squared because two fragments form. Measure $P$ in bar, the same unit as $K$. $\\alpha$ is a fraction of the original molecules.`,
    `设气体分子 $\\mathrm{X_2}$ 按 $\\mathrm{X_2 \\rightleftharpoons 2X}$ 解离。从一摩尔出发，设比例 $\\alpha$ 发生解离：有 $1 - \\alpha$ 摩尔 $\\mathrm{X_2}$、$2\\alpha$ 摩尔 $\\mathrm{X}$，共 $1 + \\alpha$ 摩尔。总压强为 $P$（以 $\\mathrm{bar}$ 为单位）时，分压分别为 $\\frac{1-\\alpha}{1+\\alpha}P$ 和 $\\frac{2\\alpha}{1+\\alpha}P$，所以质量作用定律为

$$K = \\frac{P_X^2}{P_{X_2}} = \\frac{4\\alpha^2}{1 - \\alpha^2}P, \\qquad \\alpha = \\sqrt{\\frac{K}{K + 4P}}.$$

降低压强使 $\\alpha$ 增大：解离使分子变多，有空间时系统就会给它们腾出空间。这是压强方面的勒夏特列原理，纯粹是熵在起作用。

> **注意。** 碎片的压强要平方，因为生成两个碎片。$P$ 要用 $\\mathrm{bar}$，与 $K$ 的单位相同。$\\alpha$ 是原有分子中解离的比例。`,
  ),
  generate(rng) {
    const [mol, frag, T, K, P] = rng.cycle(dissociationCases);
    const a = Math.sqrt(K / (K + 4 * P));
    return ask(
      t(
        `At $${T}\\ \\mathrm{K}$ the reaction $\\mathrm{${mol} \\rightleftharpoons 2${frag}}$ has $K = ${s(K)}$ (pressures in bar). Pure $\\mathrm{${mol}}$ is allowed to come to equilibrium at a total pressure of $${P}\\ \\mathrm{bar}$. What percentage of the $\\mathrm{${mol}}$ molecules have split?`,
        `在 $${T}\\ \\mathrm{K}$ 时反应 $\\mathrm{${mol} \\rightleftharpoons 2${frag}}$ 的 $K = ${s(K)}$（压强以 $\\mathrm{bar}$ 为单位）。纯 $\\mathrm{${mol}}$ 在总压强 $${P}\\ \\mathrm{bar}$ 下达到平衡。$\\mathrm{${mol}}$ 分子有百分之几解离了？`,
      ),
      100 * a,
      "%",
      [
        slip(
          100 * Math.sqrt(K / (K + P)),
          t(
            "Two fragments form, so $P_X$ carries $2\\alpha$: $K = \\frac{4\\alpha^2}{1-\\alpha^2}P$.",
            "生成两个碎片，$P_X$ 中是 $2\\alpha$：$K = \\frac{4\\alpha^2}{1-\\alpha^2}P$。",
          ),
        ),
        slip(100 * (K / (K + 4 * P)), t("Take the square root: $K$ fixes $\\alpha^2$.", "要开平方：$K$ 决定的是 $\\alpha^2$。")),
        ...(a > 0.3
          ? [
              slip(
                100 * Math.sqrt(K / (4 * P)),
                t("$\\alpha$ is not small here: keep the $1 - \\alpha^2$.", "这里 $\\alpha$ 不小：要保留 $1 - \\alpha^2$。"),
              ),
            ]
          : [
              slip(
                100 * Math.sqrt((K * P) / (K + 4)),
                t("Lower pressure favours splitting: $P$ goes in the denominator.", "低压有利于解离：$P$ 在分母上。"),
              ),
            ]),
      ],
      t(
        `With a fraction $\\alpha$ split, $K = \\frac{4\\alpha^2}{1 - \\alpha^2}P$. Solving for $\\alpha$,

$$\\alpha = \\sqrt{\\frac{K}{K + 4P}} = \\sqrt{\\frac{${s(K)}}{${s(K)} + ${s(4 * P)}}} \\approx ${s(a)},$$

so about $${s(100 * a)}\\%$ of the molecules have split.

**Check.** $\\frac{4\\alpha^2}{1 - \\alpha^2}P = \\frac{4 \\times ${s(a * a)}}{${s(1 - a * a)}} \\times ${P} \\approx ${s((4 * a * a * P) / (1 - a * a))}$, the given $K$. ✓`,
        `设解离比例为 $\\alpha$，则 $K = \\frac{4\\alpha^2}{1 - \\alpha^2}P$。解出 $\\alpha$：

$$\\alpha = \\sqrt{\\frac{K}{K + 4P}} = \\sqrt{\\frac{${s(K)}}{${s(K)} + ${s(4 * P)}}} \\approx ${s(a)},$$

所以约 $${s(100 * a)}\\%$ 的分子解离了。

**检验。** $\\frac{4\\alpha^2}{1 - \\alpha^2}P = \\frac{4 \\times ${s(a * a)}}{${s(1 - a * a)}} \\times ${P} \\approx ${s((4 * a * a * P) / (1 - a * a))}$，正是给定的 $K$。✓`,
      ),
    );
  },
};

/** chemicalEquilibrium is the topic of the equilibrium constant from free energies. */
export const chemicalEquilibrium: TopicDef = {
  id: "chemical-equilibrium-and-equilibrium-constant",
  title: t("Chemical equilibrium", "化学平衡"),
  summary: t(
    "K = e^(−ΔG°/RT) and the law of mass action; the van 't Hoff equation for K at other temperatures; the fraction of molecules that dissociate.",
    "K = e^(−ΔG°/RT) 与质量作用定律；用范托夫方程求其他温度下的 K；分子解离的比例。",
  ),
  strand: "thermal",
  prerequisites: ["helmholtz-and-gibbs-free-energies"],
  encompasses: [],
  intro: t(
    `A reaction never runs entirely one way. It stops where the Gibbs free energy of the mixture is lowest, with reactants and products side by side.

Where it stops is summed up in one number, the equilibrium constant, fixed by the standard change of Gibbs free energy.

How that number shifts with temperature and how a mixture responds to pressure explain how chemists choose the conditions in an industrial reactor, and how far molecules fall apart in a hot gas.`,
    `反应从不完全朝一个方向进行。它停在混合物吉布斯自由能最低之处，反应物与生成物并存。

它停在哪里，可以用一个数概括，即平衡常数，它由标准吉布斯自由能变化决定。

这个数如何随温度移动，混合物如何响应压强，解释了化学家如何选择工业反应器的条件，以及热气体中分子会解离到什么程度。`,
  ),
  knowledgePoints: [gibbsKP, vantHoffKP, dissociationKP],
};

// The Ising model in mean-field theory

/** isingCases are a row of spins written with arrows and the coupling energy ε in meV. */
const isingCases: readonly (readonly [string, number])[] = [
  ["↑↑↓↑↓↓↑↑", 2],
  ["↑↑↑↑↑↑", 5],
  ["↑↓↑↓↑↓↑", 3],
  ["↑↑↑↓↓↓", 4],
  ["↓↑↑↓↓↑↑↓", 1.5],
  ["↑↑↓↓↑↑↓↓↑", 2.5],
  ["↑↓↓↓↓↑", 6],
  ["↓↓↑↓↓↓↑↓↓", 1],
  ["↑↑↑↑↓↑↑↑", 3.5],
  ["↑↓↑↑↓↑", 2],
  ["↓↓↓↓↓↓↓", 0.5],
  ["↑↓↓↑↑↓↓↑↑↓", 4],
];

const isingKP: KnowledgePointDef = {
  id: "energy-of-an-ising-chain",
  title: t("The energy of an Ising configuration", "伊辛组态的能量"),
  explanation: t(
    `The **Ising model** is the simplest model of a ferromagnet. Each atom carries a spin that can only point up, $s_i = +1$, or down, $s_i = -1$. Neighbours prefer to line up: each neighbouring pair contributes $-\\varepsilon$ if its two spins are parallel and $+\\varepsilon$ if they are antiparallel, so

$$U = -\\varepsilon \\sum_{\\text{neighbouring pairs}} s_is_j.$$

In a row of $N$ spins with free ends there are $N - 1$ neighbouring pairs. If $p$ of them are parallel and $a$ antiparallel, $U = -\\varepsilon(p - a)$. The lowest energy is all spins aligned; every boundary between an up region and a down region costs $2\\varepsilon$.

> **Watch out.** Count each neighbouring pair once, not once from each side. An antiparallel pair **raises** the energy by $\\varepsilon$.`,
    `**伊辛模型**是铁磁体最简单的模型。每个原子带一个自旋，只能向上 $s_i = +1$ 或向下 $s_i = -1$。相邻的自旋倾向于同向：每一对相邻自旋，平行时贡献 $-\\varepsilon$，反平行时贡献 $+\\varepsilon$，所以

$$U = -\\varepsilon \\sum_{\\text{相邻对}} s_is_j.$$

一排两端自由的 $N$ 个自旋有 $N - 1$ 对相邻自旋。若其中 $p$ 对平行、$a$ 对反平行，则 $U = -\\varepsilon(p - a)$。能量最低时所有自旋同向；向上区域与向下区域之间的每一个边界都要多花 $2\\varepsilon$。

> **注意。** 每对相邻自旋只算一次，不要从两边各算一次。反平行的一对使能量**升高** $\\varepsilon$。`,
  ),
  generate(rng) {
    const [row, eps] = rng.cycle(isingCases);
    const spins = [...row].map((ch) => (ch === "↑" ? 1 : -1));
    let p = 0;
    let a = 0;
    for (let i = 0; i + 1 < spins.length; i++) {
      if (spins[i] === spins[i + 1]) p++;
      else a++;
    }
    const U = -eps * (p - a);
    const N = spins.length;
    return ask(
      t(
        `A row of ${N} Ising spins with free ends is in the configuration ${row}. Each neighbouring pair contributes $-\\varepsilon$ when parallel and $+\\varepsilon$ when antiparallel, with $\\varepsilon = ${eps}\\ \\mathrm{meV}$. What is the energy of the row, in meV?`,
        `一排两端自由的 ${N} 个伊辛自旋处于组态 ${row}。每对相邻自旋平行时贡献 $-\\varepsilon$，反平行时贡献 $+\\varepsilon$，$\\varepsilon = ${eps}\\ \\mathrm{meV}$。这排自旋的能量是多少毫电子伏？`,
      ),
      U,
      "meV",
      [
        slip(-U, t("A parallel pair lowers the energy: $U = -\\varepsilon(p - a)$.", "平行的一对使能量降低：$U = -\\varepsilon(p - a)$。")),
        slip(2 * U, t("Count each neighbouring pair once.", "每对相邻自旋只算一次。")),
        slip(
          -eps * p,
          t("Antiparallel pairs add $+\\varepsilon$ each; do not leave them out.", "反平行的每一对加 $+\\varepsilon$；不能漏掉。"),
        ),
        slip(
          U - eps * (spins[0] ?? 1) * (spins[N - 1] ?? 1),
          t("The ends are free: the first and last spins are not neighbours.", "两端是自由的：第一个和最后一个自旋不相邻。"),
        ),
      ],
      t(
        `The row has $${N} - 1 = ${N - 1}$ neighbouring pairs. Going along it, $p = ${p}$ pairs are parallel and $a = ${a}$ antiparallel, the latter one at each boundary between an up region and a down region. So

$$U = -\\varepsilon(p - a) = -${eps} \\times (${p} - ${a}) = ${s(U)}\\ \\mathrm{meV}.$$

**Check.** All spins aligned would give $-${N - 1}\\varepsilon = ${s(-(N - 1) * eps)}\\ \\mathrm{meV}$; each of the ${a} boundaries raises that by $2\\varepsilon$, giving the same answer. ✓`,
        `这排有 $${N} - 1 = ${N - 1}$ 对相邻自旋。沿着它数，$p = ${p}$ 对平行，$a = ${a}$ 对反平行，后者正好在向上区域与向下区域的每个边界处。所以

$$U = -\\varepsilon(p - a) = -${eps} \\times (${p} - ${a}) = ${s(U)}\\ \\mathrm{meV}.$$

**检验。** 所有自旋同向时为 $-${N - 1}\\varepsilon = ${s(-(N - 1) * eps)}\\ \\mathrm{meV}$；${a} 个边界每个使它升高 $2\\varepsilon$，结果相同。✓`,
      ),
    );
  },
};

/** latticeCases are a lattice (English and Chinese names), its number of nearest neighbours, and the coupling energy ε in meV. */
const latticeCases: readonly (readonly [string, string, number, number])[] = [
  ["a square lattice", "正方晶格", 4, 10],
  ["a simple cubic lattice", "简单立方晶格", 6, 10],
  ["a body-centred cubic lattice", "体心立方晶格", 8, 5],
  ["a face-centred cubic lattice", "面心立方晶格", 12, 5],
  ["a triangular lattice", "三角晶格", 6, 2],
  ["a honeycomb lattice", "蜂窝晶格", 3, 20],
  ["a square lattice", "正方晶格", 4, 25],
  ["a simple cubic lattice", "简单立方晶格", 6, 1],
  ["a body-centred cubic lattice", "体心立方晶格", 8, 12],
  ["a face-centred cubic lattice", "面心立方晶格", 12, 0.5],
  ["a triangular lattice", "三角晶格", 6, 15],
  ["a honeycomb lattice", "蜂窝晶格", 3, 4],
];

const meanFieldTcKP: KnowledgePointDef = {
  id: "mean-field-critical-temperature",
  title: t("Mean-field theory and the critical temperature", "平均场理论与临界温度"),
  explanation: t(
    `The Ising model cannot be solved exactly in three dimensions, so we approximate. Fix one spin, and replace each of its $n$ neighbours by the **average** spin $\\bar s$. The chosen spin then feels an effective energy $\\mp n\\varepsilon\\bar s$, like a dipole in a field, and the Boltzmann factor gives its average:

$$\\bar s = \\tanh\\frac{n\\varepsilon\\bar s}{kT}.$$

This equation has to be solved **self-consistently**: the average that goes in must come out. $\\bar s = 0$ always works. A non-zero solution exists only if the slope of the right-hand side at zero, $\\frac{n\\varepsilon}{kT}$, exceeds one. So below the **critical temperature**

$$kT_c = n\\varepsilon$$

the spins line up on their own: **spontaneous magnetization**. Above it they do not.

> **Watch out.** $n$ is the number of nearest neighbours of one spin, not the number of spins. Convert: $\\varepsilon$ in meV divided by $k = 8.62 \\times 10^{-2}\\ \\mathrm{meV/K}$ gives kelvins. Mean-field theory overestimates $T_c$, badly so in low dimensions.`,
    `伊辛模型在三维中无法精确求解，所以要近似。固定一个自旋，把它的 $n$ 个相邻自旋都换成**平均**自旋 $\\bar s$。被选中的自旋于是感受到有效能量 $\\mp n\\varepsilon\\bar s$，就像磁场中的磁偶极子，由玻尔兹曼因子得到它的平均值：

$$\\bar s = \\tanh\\frac{n\\varepsilon\\bar s}{kT}.$$

这个方程必须**自洽地**求解：代进去的平均值必须等于算出来的。$\\bar s = 0$ 总是解。只有当右边在零处的斜率 $\\frac{n\\varepsilon}{kT}$ 大于一时，才存在非零解。所以在**临界温度**

$$kT_c = n\\varepsilon$$

以下，自旋会自发排齐：**自发磁化**。高于它则不会。

> **注意。** $n$ 是一个自旋的最近邻数目，不是自旋的总数。换算：以 meV 为单位的 $\\varepsilon$ 除以 $k = 8.62 \\times 10^{-2}\\ \\mathrm{meV/K}$ 得到开尔文。平均场理论高估了 $T_c$，在低维时尤其严重。`,
  ),
  generate(rng) {
    const [en, zh, n, eps] = rng.cycle(latticeCases);
    const Tc = (n * eps) / (kEv * 1000);
    return ask(
      t(
        `Ising spins sit on ${en}, where each spin has ${n} nearest neighbours, with coupling $\\varepsilon = ${eps}\\ \\mathrm{meV}$. What critical temperature does mean-field theory predict, in K? (${kEvTex}.)`,
        `伊辛自旋排在${zh}上，每个自旋有 ${n} 个最近邻，耦合能 $\\varepsilon = ${eps}\\ \\mathrm{meV}$。平均场理论预言的临界温度是多少开尔文？（${kEvTex}。）`,
      ),
      Tc,
      "K",
      [
        slip(
          eps / (kEv * 1000),
          t(
            "Each spin feels all $n$ of its neighbours: $kT_c = n\\varepsilon$.",
            "每个自旋感受到全部 $n$ 个相邻自旋：$kT_c = n\\varepsilon$。",
          ),
        ),
        slip(
          (n * eps) / (2 * kEv * 1000),
          t(
            "There is no factor $\\frac12$: the self-consistency condition is $\\frac{n\\varepsilon}{kT_c} = 1$.",
            "没有因子 $\\frac12$：自洽条件是 $\\frac{n\\varepsilon}{kT_c} = 1$。",
          ),
        ),
        slip(
          (n * eps) / kEv,
          t(
            "$\\varepsilon$ is in millielectronvolts: $1\\ \\mathrm{meV} = 10^{-3}\\ \\mathrm{eV}$.",
            "$\\varepsilon$ 以毫电子伏为单位：$1\\ \\mathrm{meV} = 10^{-3}\\ \\mathrm{eV}$。",
          ),
        ),
      ],
      t(
        `A non-zero average spin first appears when the slope of $\\tanh\\frac{n\\varepsilon\\bar s}{kT}$ at $\\bar s = 0$ reaches one, at $kT_c = n\\varepsilon = ${n} \\times ${eps}\\ \\mathrm{meV} = ${s(n * eps)}\\ \\mathrm{meV}$. So

$$T_c = \\frac{${s(n * eps)} \\times 10^{-3}\\ \\mathrm{eV}}{8.62 \\times 10^{-5}\\ \\mathrm{eV/K}} \\approx ${sq(Tc, "K")}.$$

**Check.** More neighbours give a stronger average pull on each spin, so order survives to a higher temperature: $T_c$ grows in proportion to $n$. ✓`,
        `当 $\\tanh\\frac{n\\varepsilon\\bar s}{kT}$ 在 $\\bar s = 0$ 处的斜率达到一时，非零平均自旋首次出现，此时 $kT_c = n\\varepsilon = ${n} \\times ${eps}\\ \\mathrm{meV} = ${s(n * eps)}\\ \\mathrm{meV}$。所以

$$T_c = \\frac{${s(n * eps)} \\times 10^{-3}\\ \\mathrm{eV}}{8.62 \\times 10^{-5}\\ \\mathrm{eV/K}} \\approx ${sq(Tc, "K")}.$$

**检验。** 相邻自旋越多，对每个自旋的平均拉力越强，有序就能保持到更高的温度：$T_c$ 与 $n$ 成正比。✓`,
      ),
    );
  },
};

/** meanFieldS solves s = tanh(s / t) for the positive average spin at reduced temperature t below one. */
function meanFieldS(tr: number): number {
  let lo = 1e-9;
  let hi = 1;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (Math.tanh(mid / tr) > mid) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** magnetizationFigure is the mean-field average spin against T/T꜀, falling from one to zero at the critical temperature. */
const magnetizationFigure = fig(
  graph({ xMax: 1.4, xStep: 0.2, yMin: 0, yMax: 1.2, yStep: 0.2, xName: "T/Tc", yName: "s̄", xLabelEvery: 1, yLabelEvery: 1 }, [
    { kind: "line", points: [[0, 1], ...curve((x) => meanFieldS(x), 0.02, 0.999, 80), [1, 0]], accent: true },
    {
      kind: "line",
      points: [
        [1, 0],
        [1.4, 0],
      ],
      accent: true,
    },
    { kind: "point", at: [1, 0], label: "Tc", dir: "n" },
  ]),
  "The mean-field average spin against temperature in units of the critical temperature. It starts at one at zero temperature, stays near one at first, then falls ever more steeply to zero at the critical temperature, and stays zero above it.",
  "平均场平均自旋随温度（以临界温度为单位）的变化。它在零温时为一，起初保持接近一，随后越来越陡地下降，在临界温度处降为零，此后一直为零。",
);

/** magnetizationCases are a mean-field critical temperature in K and an average spin. */
const magnetizationCases: readonly (readonly [number, number])[] = [
  [1040, 0.9],
  [630, 0.5],
  [1390, 0.8],
  [300, 0.3],
  [1040, 0.6],
  [630, 0.95],
  [77, 0.7],
  [1390, 0.2],
  [500, 0.85],
  [300, 0.75],
  [1040, 0.4],
  [200, 0.99],
];

const magnetizationKP: KnowledgePointDef = {
  id: "mean-field-magnetization",
  title: t("The magnetization below the critical temperature", "临界温度以下的磁化"),
  explanation: t(
    `With $kT_c = n\\varepsilon$, the self-consistency equation reads

$$\\bar s = \\tanh\\left(\\frac{T_c}{T}\\,\\bar s\\right).$$

It has no formula for $\\bar s$ in terms of $T$, but turned around it gives $T$ for each $\\bar s$ directly:

$$T = \\frac{T_c\\,\\bar s}{\\operatorname{artanh}\\bar s}, \\qquad \\operatorname{artanh} x = \\frac12\\ln\\frac{1+x}{1-x}.$$

{{figure 0}}

At low temperature $\\bar s$ is nearly one. Near $T_c$ it falls to zero as $\\bar s \\approx \\sqrt{3\\left(1 - \\frac{T}{T_c}\\right)}$, a square root, which is the mean-field prediction of how order vanishes at a **critical point**.

> **Watch out.** Solve for $T$, not for $\\bar s$: the equation cannot be inverted the other way in closed form. The answer must lie below $T_c$.`,
    `由于 $kT_c = n\\varepsilon$，自洽方程为

$$\\bar s = \\tanh\\left(\\frac{T_c}{T}\\,\\bar s\\right).$$

无法写出用 $T$ 表示 $\\bar s$ 的公式，但反过来，它直接给出每个 $\\bar s$ 对应的 $T$：

$$T = \\frac{T_c\\,\\bar s}{\\operatorname{artanh}\\bar s}, \\qquad \\operatorname{artanh} x = \\frac12\\ln\\frac{1+x}{1-x}.$$

{{figure 0}}

低温时 $\\bar s$ 接近一。在 $T_c$ 附近它按 $\\bar s \\approx \\sqrt{3\\left(1 - \\frac{T}{T_c}\\right)}$ 降为零，这个平方根就是平均场理论对有序在**临界点**处如何消失的预言。

> **注意。** 要解出 $T$，不是 $\\bar s$：方程无法以闭合形式朝另一个方向反解。答案必须低于 $T_c$。`,
  ),
  figures: [magnetizationFigure],
  generate(rng) {
    const [Tc, sbar] = rng.cycle(magnetizationCases);
    const at = 0.5 * Math.log((1 + sbar) / (1 - sbar));
    const T = (Tc * sbar) / at;
    return ask(
      t(
        `In mean-field theory a ferromagnet has $T_c = ${Tc}\\ \\mathrm{K}$. At what temperature, in K, is its average spin $\\bar s = ${sbar}$?`,
        `按平均场理论，某铁磁体的 $T_c = ${Tc}\\ \\mathrm{K}$。在多少开尔文时它的平均自旋 $\\bar s = ${sbar}$？`,
      ),
      T,
      "K",
      [
        slip(
          Tc * (1 - (sbar * sbar) / 3),
          t(
            "The square-root law holds only near $T_c$; use the full equation $T = \\frac{T_c\\bar s}{\\operatorname{artanh}\\bar s}$.",
            "平方根规律只在 $T_c$ 附近成立；要用完整的方程 $T = \\frac{T_c\\bar s}{\\operatorname{artanh}\\bar s}$。",
          ),
        ),
        slip(
          (Tc * at) / sbar,
          t(
            "$\\frac{T_c}{T} = \\frac{\\operatorname{artanh}\\bar s}{\\bar s}$, so $T$ has $\\bar s$ on top.",
            "$\\frac{T_c}{T} = \\frac{\\operatorname{artanh}\\bar s}{\\bar s}$，所以 $T$ 的分子是 $\\bar s$。",
          ),
        ),
        slip(
          Tc * sbar,
          t(
            "Self-consistency needs $\\operatorname{artanh}\\bar s$, not just $\\bar s$.",
            "自洽要求的是 $\\operatorname{artanh}\\bar s$，不只是 $\\bar s$。",
          ),
        ),
      ],
      t(
        `From $\\bar s = \\tanh\\left(\\frac{T_c}{T}\\bar s\\right)$, $\\frac{T_c}{T}\\bar s = \\operatorname{artanh}\\bar s = \\frac12\\ln\\frac{1 + ${sbar}}{1 - ${sbar}} \\approx ${s(at)}$. So

$$T = \\frac{T_c\\,\\bar s}{\\operatorname{artanh}\\bar s} = \\frac{${Tc} \\times ${sbar}}{${s(at)}} \\approx ${sq(T, "K")}.$$

**Check.** $\\tanh\\left(\\frac{${Tc}}{${s(T)}} \\times ${sbar}\\right) = \\tanh(${s(at)}) \\approx ${s(Math.tanh(at))}$, the assumed $\\bar s$, and $T$ is below $T_c$. ✓`,
        `由 $\\bar s = \\tanh\\left(\\frac{T_c}{T}\\bar s\\right)$，得 $\\frac{T_c}{T}\\bar s = \\operatorname{artanh}\\bar s = \\frac12\\ln\\frac{1 + ${sbar}}{1 - ${sbar}} \\approx ${s(at)}$。所以

$$T = \\frac{T_c\\,\\bar s}{\\operatorname{artanh}\\bar s} = \\frac{${Tc} \\times ${sbar}}{${s(at)}} \\approx ${sq(T, "K")}.$$

**检验。** $\\tanh\\left(\\frac{${Tc}}{${s(T)}} \\times ${sbar}\\right) = \\tanh(${s(at)}) \\approx ${s(Math.tanh(at))}$，正是假设的 $\\bar s$，且 $T$ 低于 $T_c$。✓`,
      ),
    );
  },
};

/** isingMeanField is the topic of the Ising model of a ferromagnet treated in mean-field theory. */
export const isingMeanField: TopicDef = {
  id: "ising-model-mean-field",
  title: t("The Ising model and mean-field theory", "伊辛模型与平均场理论"),
  summary: t(
    "U = −ε Σ s_i s_j for neighbouring spins; the self-consistent mean field s̄ = tanh(nεs̄/kT); spontaneous magnetization below kT_c = nε.",
    "相邻自旋的 U = −ε Σ s_i s_j；自洽平均场 s̄ = tanh(nεs̄/kT)；kT_c = nε 以下的自发磁化。",
  ),
  strand: "thermal",
  prerequisites: ["paramagnetism-from-statistics", "boltzmann-factor-and-partition-function"],
  encompasses: [],
  intro: t(
    `In a paramagnet each dipole lines up with an outside field on its own. In iron the dipoles line each other up, and the metal stays magnetized with no field at all, until it is heated past about $1040\\ \\mathrm{K}$.

The Ising model captures this with spins that can only point up or down and prefer to agree with their neighbours.

Mean-field theory replaces the neighbours with their average and asks for consistency. It predicts a critical temperature below which order appears by itself, the simplest example of a phase transition built from microscopic parts.`,
    `在顺磁体中，每个磁偶极子各自顺着外磁场排列。在铁中，偶极子相互使对方排齐，即使没有外磁场，金属也保持磁化，直到被加热超过约 $1040\\ \\mathrm{K}$。

伊辛模型用只能向上或向下、并倾向于与相邻自旋一致的自旋来描述这一点。

平均场理论把相邻自旋换成它们的平均值，并要求自洽。它预言存在一个临界温度，在此温度以下有序自发出现，这是由微观组成部分构建相变的最简单的例子。`,
  ),
  knowledgePoints: [isingKP, meanFieldTcKP, magnetizationKP],
};

// The Debye theory of solids

/** debyeSolids are a solid (English and Chinese names), its number of atoms per cubic metre, its average speed of sound in m/s and its Debye temperature in K. */
const debyeSolids: readonly (readonly [string, string, number, number, number])[] = [
  ["copper", "铜", 8.47e28, 2620, 343],
  ["aluminium", "铝", 6.02e28, 3670, 428],
  ["lead", "铅", 3.3e28, 1100, 105],
  ["silver", "银", 5.86e28, 1950, 225],
  ["iron", "铁", 8.49e28, 3590, 470],
  ["diamond", "金刚石", 1.76e29, 13400, 2230],
  ["gold", "金", 5.9e28, 1430, 165],
  ["sodium", "钠", 2.54e28, 1800, 158],
  ["silicon", "硅", 5e28, 5880, 645],
  ["zinc", "锌", 6.57e28, 2720, 327],
  ["potassium", "钾", 1.4e28, 1270, 91],
  ["nickel", "镍", 9.14e28, 3360, 450],
];

const debyeTempKP: KnowledgePointDef = {
  id: "debye-temperature",
  title: t("The Debye temperature", "德拜温度"),
  explanation: t(
    `Einstein treated every atom in a solid as a separate oscillator with one frequency. Peter Debye saw that the atoms move together, in **sound waves**. A solid of $N$ atoms has $3N$ modes of vibration, sound waves of every wavelength down to about the spacing of the atoms, each a quantum oscillator. Quantized, these waves are **phonons**, and counting them is like counting photons in a box, with sound speed $c_s$ in place of light speed and three polarizations.

The shortest wavelengths set a highest frequency. Debye cut the modes off so that there are exactly $3N$, which gives a top phonon energy, written $kT_D$:

$$T_D = \\frac{hc_s}{2k}\\left(\\frac{6N}{\\pi V}\\right)^{1/3}.$$

The **Debye temperature** $T_D$ divides high temperatures, where every mode is active and $C = 3Nk$, from low ones, where only long, low-energy waves are excited.

> **Watch out.** The factor is $\\frac{6N}{\\pi V}$ under a cube root, with $h$, not $\\hbar$, and a $2$ in the denominator. Hard, light solids with fast sound have high $T_D$.`,
    `爱因斯坦把固体中的每个原子当作频率相同的独立振子。德拜注意到原子是一起运动的，形成**声波**。由 $N$ 个原子组成的固体有 $3N$ 个振动模式，即各种波长、直到原子间距那么短的声波，每个模式都是一个量子振子。量子化后，这些波就是**声子**；计数声子就像计数箱中的光子，只是用声速 $c_s$ 代替光速，并有三种偏振。

最短的波长对应最高的频率。德拜截断模式，使它们恰好有 $3N$ 个，由此得到最高的声子能量，记为 $kT_D$：

$$T_D = \\frac{hc_s}{2k}\\left(\\frac{6N}{\\pi V}\\right)^{1/3}.$$

**德拜温度** $T_D$ 划分了高温与低温：高温时所有模式都被激发，$C = 3Nk$；低温时只有长波、低能的波被激发。

> **注意。** 立方根下是 $\\frac{6N}{\\pi V}$，用的是 $h$ 而不是 $\\hbar$，分母上有一个 $2$。坚硬、轻的固体声速快，$T_D$ 高。`,
  ),
  generate(rng) {
    const [en, zh, nV, cs] = rng.cycle(debyeSolids);
    const root = Math.cbrt((6 * nV) / Math.PI);
    const TD = ((h * cs) / (2 * kB)) * root;
    return ask(
      t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has $${s(nV)}$ atoms per cubic metre and an average speed of sound of $${cs}\\ \\mathrm{m/s}$. Estimate its Debye temperature, in K. (${hTex}, ${kTex}.)`,
        `${zh}每立方米有 $${s(nV)}$ 个原子，平均声速为 $${cs}\\ \\mathrm{m/s}$。估算它的德拜温度（K）。（${hTex}，${kTex}。）`,
      ),
      TD,
      "K",
      [
        slip(((h * cs) / kB) * root, t("The formula has $\\frac{hc_s}{2k}$: divide by $2$.", "公式中是 $\\frac{hc_s}{2k}$：要除以 $2$。")),
        slip(
          ((h * cs) / (2 * kB)) * Math.cbrt(nV),
          t("The cube root is of $\\frac{6N}{\\pi V}$, not of $\\frac NV$ alone.", "立方根下是 $\\frac{6N}{\\pi V}$，不只是 $\\frac NV$。"),
        ),
        slip(
          ((h * cs) / (4 * Math.PI * kB)) * root,
          t("Use $h$, not $\\hbar = \\frac{h}{2\\pi}$.", "要用 $h$，不是 $\\hbar = \\frac{h}{2\\pi}$。"),
        ),
      ],
      t(
        `First the cube root: $\\left(\\frac{6N}{\\pi V}\\right)^{1/3} = \\left(\\frac{6 \\times ${s(nV)}}{\\pi}\\right)^{1/3} \\approx ${s(root)}\\ \\mathrm{m^{-1}}$. Then

$$T_D = \\frac{hc_s}{2k}\\left(\\frac{6N}{\\pi V}\\right)^{1/3} = \\frac{6.63 \\times 10^{-34} \\times ${cs}}{2 \\times 1.38 \\times 10^{-23}} \\times ${s(root)} \\approx ${sq(TD, "K")}.$$

**Check.** The top phonon energy, $kT_D \\approx ${sq(kEv * TD * 1000, "meV")}$, is a few hundredths of an electronvolt, typical of lattice vibrations. ✓`,
        `先算立方根：$\\left(\\frac{6N}{\\pi V}\\right)^{1/3} = \\left(\\frac{6 \\times ${s(nV)}}{\\pi}\\right)^{1/3} \\approx ${s(root)}\\ \\mathrm{m^{-1}}$。于是

$$T_D = \\frac{hc_s}{2k}\\left(\\frac{6N}{\\pi V}\\right)^{1/3} = \\frac{6.63 \\times 10^{-34} \\times ${cs}}{2 \\times 1.38 \\times 10^{-23}} \\times ${s(root)} \\approx ${sq(TD, "K")}.$$

**检验。** 最高声子能量 $kT_D \\approx ${sq(kEv * TD * 1000, "meV")}$，为百分之几电子伏，正是晶格振动的典型值。✓`,
      ),
    );
  },
};

/** debyeC is the Debye heat capacity per mole divided by 3R, at temperature t in units of the Debye temperature. */
function debyeC(tr: number): number {
  const xm = 1 / tr;
  const n = 200;
  const f = (x: number) => (x < 1e-6 ? x * x : (x ** 4 * Math.exp(x)) / (Math.exp(x) - 1) ** 2);
  let sum = f(0) + f(xm);
  for (let i = 1; i < n; i++) sum += (i % 2 === 1 ? 4 : 2) * f((xm * i) / n);
  return 3 * tr ** 3 * ((sum * xm) / (3 * n));
}

/** debyeFigure is the Debye heat capacity against T/T_D, with the T³ law at low temperature dashed. */
const debyeFigure = fig(
  graph({ xMax: 1.5, xStep: 0.25, yMin: 0, yMax: 1.2, yStep: 0.2, xName: "T/TD", yName: "C/3Nk", xLabelEvery: 2, yLabelEvery: 1 }, [
    { kind: "line", points: [[0, 0], ...curve((x) => debyeC(x), 0.01, 1.5, 90)], accent: true },
    { kind: "line", points: curve((x) => (4 * Math.PI ** 4 * x ** 3) / 5, 0, 0.24, 30), dashed: true },
    {
      kind: "line",
      points: [
        [0, 1],
        [1.5, 1],
      ],
      dashed: true,
    },
  ]),
  "The Debye heat capacity against temperature in units of the Debye temperature. It starts at zero, rising as the cube of the temperature, shown by a dashed curve that fits only at the lowest temperatures; it then bends over and approaches the classical value, a dashed horizontal line, already reaching about 95 percent of it at the Debye temperature.",
  "德拜热容随温度（以德拜温度为单位）的变化。它从零开始按温度的三次方上升，虚线曲线表示三次方规律，只在最低温度下吻合；随后弯曲，趋近经典值（水平虚线），在德拜温度时已达到约百分之九十五。",
);

/** cubeCases index a solid in debyeSolids and give a temperature in K well below its Debye temperature. */
const cubeCases: readonly (readonly [number, number])[] = [
  [0, 10],
  [1, 20],
  [2, 5],
  [3, 8],
  [4, 15],
  [5, 100],
  [6, 4],
  [7, 6],
  [8, 30],
  [9, 12],
  [10, 3],
  [11, 25],
];

const cubeKP: KnowledgePointDef = {
  id: "debye-t-cubed-law",
  title: t("The Debye T³ law", "德拜 T³ 定律"),
  explanation: t(
    `Adding up the energies of all the phonon modes gives the heat capacity at every temperature:

{{figure 0}}

At high temperature it approaches the classical $3Nk$. At low temperature only phonons with energy below about $kT$ are excited. Like photons in a box, their number grows as $T^3$ and their energy as $T^4$, so

$$C_V = \\frac{12\\pi^4}{5}Nk\\left(\\frac{T}{T_D}\\right)^3 \\qquad (T \\ll T_D),$$

about $1944\\ \\mathrm{J/(mol \\cdot K)} \\times \\left(\\frac{T}{T_D}\\right)^3$ per mole. Einstein's model, with one frequency, predicted an exponential fall instead; measurements on insulators follow Debye's cube. In metals the conduction electrons add a small term proportional to $T$.

> **Watch out.** The law holds only well below $T_D$, under about $\\frac{T_D}{10}$. Cube the ratio $\\frac{T}{T_D}$, and use $Nk = nR$ per mole.`,
    `把所有声子模式的能量加起来，就得到每个温度下的热容：

{{figure 0}}

高温时它趋于经典值 $3Nk$。低温时只有能量低于约 $kT$ 的声子被激发。像箱中的光子一样，它们的数目按 $T^3$ 增长，能量按 $T^4$ 增长，所以

$$C_V = \\frac{12\\pi^4}{5}Nk\\left(\\frac{T}{T_D}\\right)^3 \\qquad (T \\ll T_D),$$

每摩尔约为 $1944\\ \\mathrm{J/(mol \\cdot K)} \\times \\left(\\frac{T}{T_D}\\right)^3$。只有一个频率的爱因斯坦模型预言的是指数下降；绝缘体的测量结果遵从德拜的三次方。在金属中，传导电子还会加上一个与 $T$ 成正比的小项。

> **注意。** 这个定律只在远低于 $T_D$ 时成立，大约低于 $\\frac{T_D}{10}$。比值 $\\frac{T}{T_D}$ 要立方，每摩尔用 $Nk = nR$。`,
  ),
  figures: [debyeFigure],
  generate(rng) {
    const [si, T] = rng.cycle(cubeCases);
    const [en, zh, , , TD] = debyeSolids[si] as (typeof debyeSolids)[number];
    const coef = (12 * Math.PI ** 4) / 5;
    const C = coef * R * (T / TD) ** 3;
    return ask(
      t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has a Debye temperature of $${TD}\\ \\mathrm{K}$. Using the Debye $T^3$ law, what is its heat capacity per mole at $${T}\\ \\mathrm{K}$, in $\\mathrm{J/(mol \\cdot K)}$? (${RTex}.)`,
        `${zh}的德拜温度为 $${TD}\\ \\mathrm{K}$。用德拜 $T^3$ 定律，它在 $${T}\\ \\mathrm{K}$ 时的摩尔热容是多少（$\\mathrm{J/(mol \\cdot K)}$）？（${RTex}。）`,
      ),
      C,
      "J/(mol·K)",
      [
        slip(
          3 * R,
          t(
            "Far below $T_D$ most modes are frozen out; the classical $3R$ holds only at high temperature.",
            "远低于 $T_D$ 时大部分模式被冻结；经典值 $3R$ 只在高温时成立。",
          ),
        ),
        slip(coef * R * (T / TD), t("The ratio $\\frac{T}{T_D}$ is cubed.", "比值 $\\frac{T}{T_D}$ 要立方。")),
        slip(
          ((4 * Math.PI ** 4) / 5) * R * (T / TD) ** 3,
          t(
            "The heat capacity carries $\\frac{12\\pi^4}{5}$; $\\frac{3\\pi^4}{5}$ belongs to the energy, and differentiating $T^4$ brings a factor $4$.",
            "热容中是 $\\frac{12\\pi^4}{5}$；$\\frac{3\\pi^4}{5}$ 属于能量，对 $T^4$ 求导要乘以 $4$。",
          ),
        ),
      ],
      t(
        `The temperature is well below $T_D$: $\\frac{T}{T_D} = \\frac{${T}}{${TD}} \\approx ${s(T / TD)}$, whose cube is $${s((T / TD) ** 3)}$. Per mole,

$$C_V = \\frac{12\\pi^4}{5}R\\left(\\frac{T}{T_D}\\right)^3 \\approx 1944 \\times ${s((T / TD) ** 3)} \\approx ${sq(C, "J/(mol·K)")}.$$

**Check.** That is a tiny fraction, $${s((100 * C) / (3 * R))}\\%$, of the classical $3R \\approx 24.9\\ \\mathrm{J/(mol \\cdot K)}$: at this temperature almost every mode is frozen. ✓`,
        `温度远低于 $T_D$：$\\frac{T}{T_D} = \\frac{${T}}{${TD}} \\approx ${s(T / TD)}$，它的立方为 $${s((T / TD) ** 3)}$。每摩尔

$$C_V = \\frac{12\\pi^4}{5}R\\left(\\frac{T}{T_D}\\right)^3 \\approx 1944 \\times ${s((T / TD) ** 3)} \\approx ${sq(C, "J/(mol·K)")}.$$

**检验。** 这只是经典值 $3R \\approx 24.9\\ \\mathrm{J/(mol \\cdot K)}$ 的很小一部分，$${s((100 * C) / (3 * R))}\\%$：在这个温度下几乎所有模式都被冻结了。✓`,
      ),
    );
  },
};

/** warmCases index a solid in debyeSolids, with an amount in mol and a starting and final temperature in K. */
const warmCases: readonly (readonly [number, number, number, number])[] = [
  [0, 1, 4, 10],
  [1, 2, 5, 20],
  [2, 0.5, 2, 8],
  [3, 1, 3, 12],
  [4, 5, 10, 30],
  [5, 1, 20, 100],
  [6, 2, 1, 6],
  [7, 1, 2, 10],
  [8, 3, 10, 40],
  [9, 1, 5, 15],
  [10, 0.2, 1, 5],
  [11, 4, 8, 25],
];

const warmKP: KnowledgePointDef = {
  id: "heat-to-warm-a-cold-solid",
  title: t("Heat to warm a cold solid", "加热低温固体所需的热量"),
  explanation: t(
    `Because $C_V \\propto T^3$ at low temperature, the heat needed to warm a solid from $T_1$ to $T_2$ is an integral, not a product:

$$Q = \\int_{T_1}^{T_2} C_V\\,dT = \\frac{3\\pi^4}{5}\\,nR\\,\\frac{T_2^4 - T_1^4}{T_D^3}.$$

This is just the change of the thermal energy of the phonons, $U = \\frac{3\\pi^4}{5}NkT^4/T_D^3$. The fourth power makes the warm end dominate: warming from $1$ to $2\\ \\mathrm{K}$ takes fifteen times the heat of warming from $0$ to $1\\ \\mathrm{K}$. Low-temperature physicists rely on this: a few microjoules can heat a cold sample by kelvins.

> **Watch out.** Do not multiply one heat capacity by $\\Delta T$: $C$ changes a lot across the range. Raise each temperature to the fourth power before subtracting.`,
    `因为低温时 $C_V \\propto T^3$，把固体从 $T_1$ 加热到 $T_2$ 所需的热量是一个积分，而不是乘积：

$$Q = \\int_{T_1}^{T_2} C_V\\,dT = \\frac{3\\pi^4}{5}\\,nR\\,\\frac{T_2^4 - T_1^4}{T_D^3}.$$

这就是声子热能 $U = \\frac{3\\pi^4}{5}NkT^4/T_D^3$ 的变化。四次方使温度高的一端占主导：从 $1\\ \\mathrm{K}$ 加热到 $2\\ \\mathrm{K}$ 所需的热量是从 $0$ 加热到 $1\\ \\mathrm{K}$ 的十五倍。低温物理学家正依赖这一点：几微焦就能把低温样品加热好几开尔文。

> **注意。** 不要用一个热容乘以 $\\Delta T$：在这个范围内 $C$ 变化很大。先把每个温度取四次方再相减。`,
  ),
  generate(rng) {
    const [si, n, T1, T2] = rng.cycle(warmCases);
    const [en, zh, , , TD] = debyeSolids[si] as (typeof debyeSolids)[number];
    const k3 = (3 * Math.PI ** 4) / 5;
    const Q = (k3 * n * R * (T2 ** 4 - T1 ** 4)) / TD ** 3;
    const mJ = Q * 1000;
    return ask(
      t(
        `$${n}\\ \\mathrm{mol}$ of ${en} ($T_D = ${TD}\\ \\mathrm{K}$) is warmed from $${T1}\\ \\mathrm{K}$ to $${T2}\\ \\mathrm{K}$. Using the Debye $T^3$ law, how much heat does it take, in mJ? (${RTex}.)`,
        `把 $${n}\\ \\mathrm{mol}$ ${zh}（$T_D = ${TD}\\ \\mathrm{K}$）从 $${T1}\\ \\mathrm{K}$ 加热到 $${T2}\\ \\mathrm{K}$。用德拜 $T^3$ 定律，需要多少毫焦热量？（${RTex}。）`,
      ),
      mJ,
      "mJ",
      [
        slip(
          ((12 * Math.PI ** 4) / 5) * n * R * (T2 / TD) ** 3 * (T2 - T1) * 1000,
          t(
            "$C$ grows as $T^3$ across the range: integrate instead of multiplying $C(T_2)$ by $\\Delta T$.",
            "$C$ 在这个范围内按 $T^3$ 增长：要积分，不能用 $C(T_2)$ 乘以 $\\Delta T$。",
          ),
        ),
        slip(
          ((k3 * n * R * (T2 - T1) ** 4) / TD ** 3) * 1000,
          t("Take the fourth powers first, then subtract: $T_2^4 - T_1^4$.", "要先取四次方再相减：$T_2^4 - T_1^4$。"),
        ),
        slip(
          3 * n * R * (T2 - T1) * 1000,
          t("At these temperatures the classical $3R$ is far too large.", "在这些温度下经典值 $3R$ 大得太多。"),
        ),
      ],
      t(
        `The phonon energy is $U = \\frac{3\\pi^4}{5}nR\\frac{T^4}{T_D^3}$, so the heat is its change:

$$Q = \\frac{3\\pi^4}{5}\\,nR\\,\\frac{T_2^4 - T_1^4}{T_D^3} = 58.4 \\times ${n} \\times 8.31 \\times \\frac{${T2 ** 4} - ${T1 ** 4}}{${TD}^3} \\approx ${sq(Q, "J")} = ${sq(mJ, "mJ")}.$$

**Check.** The heat capacity at the top, $C(T_2)$, times $\\Delta T$ would overstate it, since $C$ is smaller over most of the range; the exact integral is about a quarter of $C(T_2)\\,T_2$ when $T_1$ is small. ✓`,
        `声子能量为 $U = \\frac{3\\pi^4}{5}nR\\frac{T^4}{T_D^3}$，所以热量就是它的变化：

$$Q = \\frac{3\\pi^4}{5}\\,nR\\,\\frac{T_2^4 - T_1^4}{T_D^3} = 58.4 \\times ${n} \\times 8.31 \\times \\frac{${T2 ** 4} - ${T1 ** 4}}{${TD}^3} \\approx ${sq(Q, "J")} = ${sq(mJ, "mJ")}.$$

**检验。** 用最高温度时的热容 $C(T_2)$ 乘以 $\\Delta T$ 会高估，因为在大部分范围内 $C$ 更小；$T_1$ 很小时，精确的积分约为 $C(T_2)\\,T_2$ 的四分之一。✓`,
      ),
    );
  },
};

/** debyeSolid is the topic of the Debye theory of the heat capacity of solids. */
export const debyeSolid: TopicDef = {
  id: "debye-theory-of-solids",
  title: t("The Debye theory of solids", "固体的德拜理论"),
  summary: t(
    "Phonons as quantized sound waves; the Debye temperature T_D = (hc_s/2k)(6N/πV)^(1/3); C = (12π⁴/5)Nk(T/T_D)³ at low temperature and the heat to warm a cold solid.",
    "声子是量子化的声波；德拜温度 T_D = (hc_s/2k)(6N/πV)^(1/3)；低温下 C = (12π⁴/5)Nk(T/T_D)³，以及加热低温固体所需的热量。",
  ),
  strand: "thermal",
  prerequisites: ["average-energy-and-equipartition", "blackbody-radiation-from-statistics"],
  encompasses: [],
  intro: t(
    `Einstein's model of a solid explained why heat capacities fall at low temperature, but it fell too fast. Measurements showed a gentler law: the heat capacity of an insulator falls as the cube of the temperature.

Debye's insight was that atoms in a crystal do not vibrate alone: they move together in sound waves, with every wavelength down to the spacing of the atoms.

Quantized, those waves are phonons, and they are counted just like the photons of blackbody radiation. The result gives the right heat capacity at every temperature with a single parameter, the Debye temperature.`,
    `爱因斯坦的固体模型解释了热容为什么在低温下下降，但它下降得太快。测量显示的规律要平缓些：绝缘体的热容按温度的三次方下降。

德拜的洞见是：晶体中的原子并非各自振动，而是一起以声波的形式运动，波长从很长直到原子间距。

量子化后，这些波就是声子，计数它们的方法与计数黑体辐射中的光子完全相同。所得结果只用一个参数，即德拜温度，就给出了每个温度下正确的热容。`,
  ),
  knowledgePoints: [debyeTempKP, cubeKP, warmKP],
};

// Bose–Einstein condensation

/** becCases are an atom (English and Chinese names), its mass in u, a number density in m⁻³, and the unit to answer in. */
const becCases: readonly (readonly [string, string, number, number, "nK" | "µK" | "K"])[] = [
  ["rubidium-87", "铷 87", 87, 2.5e19, "nK"],
  ["sodium-23", "钠 23", 23, 1e20, "µK"],
  ["rubidium-87", "铷 87", 87, 1e20, "nK"],
  ["helium-4 at the density of the liquid", "密度与液氦相同的氦 4", 4, 2.2e28, "K"],
  ["lithium-7", "锂 7", 7, 1e19, "nK"],
  ["sodium-23", "钠 23", 23, 1e21, "µK"],
  ["rubidium-87", "铷 87", 87, 5e18, "nK"],
  ["potassium-39", "钾 39", 39, 3e19, "nK"],
  ["hydrogen", "氢原子", 1, 1.8e20, "µK"],
  ["caesium-133", "铯 133", 133, 1e20, "nK"],
  ["sodium-23", "钠 23", 23, 3e19, "nK"],
  ["helium-4 at a tenth of the liquid's density", "密度为液氦十分之一的氦 4", 4, 2.2e27, "K"],
];

/** becScale is the factor that turns kelvins into each answer unit. */
const becScale = { nK: 1e9, µK: 1e6, K: 1 } as const;

const becTempKP: KnowledgePointDef = {
  id: "condensation-temperature",
  title: t("The condensation temperature", "凝聚温度"),
  explanation: t(
    `In a gas of bosons the Bose–Einstein distribution $\\bar n = \\frac{1}{e^{(\\varepsilon - \\mu)/kT} - 1}$ needs $\\mu$ below the lowest energy, $0$. Fix the number $N$ of atoms and lower the temperature: $\\mu$ rises towards $0$. When it gets there, the excited states can hold at most

$$N_{\\text{exc}} = 2.612\\,\\frac{V}{v_Q}, \\qquad v_Q = \\left(\\frac{h}{\\sqrt{2\\pi mkT}}\\right)^3,$$

atoms. Below that temperature the excited states are full, and every further atom must go into the single **ground state**. This is **Bose–Einstein condensation**. Setting $N_{\\text{exc}} = N$ gives the condensation temperature

$$kT_c = 0.527\\,\\frac{h^2}{2\\pi m}\\left(\\frac NV\\right)^{2/3}.$$

For dilute atomic gases it lies below a microkelvin, reached with laser cooling and evaporation; for liquid helium-4 the formula gives about $3\\ \\mathrm{K}$, close to where it becomes a superfluid, $2.17\\ \\mathrm{K}$.

> **Watch out.** The density enters to the power $\\frac23$. Use the mass of one atom in kilograms: $1\\ \\mathrm{u} = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$.`,
    `在玻色子气体中，玻色–爱因斯坦分布 $\\bar n = \\frac{1}{e^{(\\varepsilon - \\mu)/kT} - 1}$ 要求 $\\mu$ 低于最低能量 $0$。固定原子数 $N$，降低温度：$\\mu$ 向 $0$ 升高。到达 $0$ 时，激发态最多只能容纳

$$N_{\\text{激}} = 2.612\\,\\frac{V}{v_Q}, \\qquad v_Q = \\left(\\frac{h}{\\sqrt{2\\pi mkT}}\\right)^3$$

个原子。低于这个温度，激发态已满，多出的每个原子都必须进入唯一的**基态**。这就是**玻色–爱因斯坦凝聚**。令 $N_{\\text{激}} = N$，得到凝聚温度

$$kT_c = 0.527\\,\\frac{h^2}{2\\pi m}\\left(\\frac NV\\right)^{2/3}.$$

对稀薄的原子气体，它低于一微开，要用激光冷却和蒸发冷却才能达到；对液氦 4，公式给出约 $3\\ \\mathrm{K}$，接近它成为超流体的温度 $2.17\\ \\mathrm{K}$。

> **注意。** 密度以 $\\frac23$ 次方出现。要用一个原子的质量（千克）：$1\\ \\mathrm{u} = 1.66 \\times 10^{-27}\\ \\mathrm{kg}$。`,
  ),
  generate(rng) {
    const [en, zh, A, n, unit] = rng.cycle(becCases);
    const m = A * u;
    const Tc = (0.527 * (h * h) * n ** (2 / 3)) / (2 * Math.PI * m * kB);
    const sc = becScale[unit];
    return ask(
      t(
        `A gas of ${en} atoms (mass $${A}\\ \\mathrm{u}$) has $${s(n)}$ atoms per cubic metre. At what temperature does it begin to form a Bose–Einstein condensate, in ${unit}? (${hTex}, ${kTex}, ${uTex}.)`,
        `一团${zh}原子气体（质量 $${A}\\ \\mathrm{u}$）每立方米有 $${s(n)}$ 个原子。它在多少 ${unit} 时开始形成玻色–爱因斯坦凝聚？（${hTex}，${kTex}，${uTex}。）`,
      ),
      Tc * sc,
      unit,
      [
        slip(
          (Tc / 0.527) * sc,
          t("Keep the factor $0.527$, which comes from $2.612^{-2/3}$.", "要保留因子 $0.527$，它来自 $2.612^{-2/3}$。"),
        ),
        slip(
          Tc * 2 * Math.PI * sc,
          t("The formula has $\\frac{h^2}{2\\pi m}$: divide by $2\\pi$.", "公式中是 $\\frac{h^2}{2\\pi m}$：要除以 $2\\pi$。"),
        ),
        slip(
          ((0.527 * (h * h) * Math.cbrt(n)) / (2 * Math.PI * m * kB)) * sc,
          t("The density enters to the power $\\frac23$, not $\\frac13$.", "密度以 $\\frac23$ 次方出现，不是 $\\frac13$。"),
        ),
      ],
      t(
        `The atom's mass is $m = ${A} \\times 1.66 \\times 10^{-27} \\approx ${s(m)}\\ \\mathrm{kg}$, and $\\left(\\frac NV\\right)^{2/3} = (${s(n)})^{2/3} \\approx ${s(n ** (2 / 3))}\\ \\mathrm{m^{-2}}$. Then

$$T_c = \\frac{0.527\\,h^2}{2\\pi mk}\\left(\\frac NV\\right)^{2/3} = \\frac{0.527 \\times (6.63 \\times 10^{-34})^2 \\times ${s(n ** (2 / 3))}}{2\\pi \\times ${s(m)} \\times 1.38 \\times 10^{-23}} \\approx ${sq(Tc, "K")} = ${sq(Tc * sc, unit)}.$$

**Check.** ${unit === "K" ? "At a liquid's density the condensation temperature is a few kelvins, near where helium-4 becomes a superfluid." : "For a dilute gas of atoms this is far below a millikelvin, the range reached by laser and evaporative cooling."} ✓`,
        `原子质量 $m = ${A} \\times 1.66 \\times 10^{-27} \\approx ${s(m)}\\ \\mathrm{kg}$，$\\left(\\frac NV\\right)^{2/3} = (${s(n)})^{2/3} \\approx ${s(n ** (2 / 3))}\\ \\mathrm{m^{-2}}$。于是

$$T_c = \\frac{0.527\\,h^2}{2\\pi mk}\\left(\\frac NV\\right)^{2/3} = \\frac{0.527 \\times (6.63 \\times 10^{-34})^2 \\times ${s(n ** (2 / 3))}}{2\\pi \\times ${s(m)} \\times 1.38 \\times 10^{-23}} \\approx ${sq(Tc, "K")} = ${sq(Tc * sc, unit)}.$$

**检验。** ${unit === "K" ? "在液体的密度下，凝聚温度是几开尔文，接近氦 4 成为超流体的温度。" : "对稀薄的原子气体，这远低于一毫开，正是激光冷却和蒸发冷却所能达到的范围。"}✓`,
      ),
    );
  },
};

/** becFigure is the fraction of atoms in the ground state against T/T꜀. */
const becFigure = fig(
  graph({ xMax: 1.4, xStep: 0.2, yMin: 0, yMax: 1.2, yStep: 0.2, xName: "T/Tc", yName: "N₀/N", xLabelEvery: 1, yLabelEvery: 1 }, [
    { kind: "line", points: curve((x) => 1 - x ** 1.5, 0, 1, 60), accent: true },
    {
      kind: "line",
      points: [
        [1, 0],
        [1.4, 0],
      ],
      accent: true,
    },
    { kind: "line", points: curve((x) => x ** 1.5, 0, 1, 60), dashed: true },
    { kind: "point", at: [1, 0], label: "Tc", dir: "n" },
  ]),
  "The fraction of atoms in the ground state against temperature in units of the condensation temperature. It is one at zero temperature and falls along a curve to zero at the condensation temperature, staying zero above it; a dashed curve rising from zero to one shows the fraction in excited states.",
  "处于基态的原子比例随温度（以凝聚温度为单位）的变化。零温时为一，沿曲线下降，在凝聚温度处降为零，此后保持为零；一条从零升到一的虚线表示处于激发态的比例。",
);

/** fractionCases are a condensation temperature and a temperature, both in nK. */
const fractionCases: readonly (readonly [number, number])[] = [
  [200, 100],
  [500, 400],
  [170, 50],
  [1000, 900],
  [300, 150],
  [800, 200],
  [150, 120],
  [400, 100],
  [250, 225],
  [600, 300],
  [1200, 600],
  [90, 30],
];

const fractionKP: KnowledgePointDef = {
  id: "condensate-fraction",
  title: t("The condensate fraction", "凝聚体所占比例"),
  explanation: t(
    `Below $T_c$ the excited states hold their maximum, $2.612\\,\\frac{V}{v_Q}$, which grows as $T^{3/2}$ because $v_Q \\propto T^{-3/2}$. At $T_c$ that maximum equals $N$, so at lower temperature the excited states hold $N\\left(\\frac{T}{T_c}\\right)^{3/2}$ and the rest sit in the ground state:

$$\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2} \\qquad (T < T_c).$$

{{figure 0}}

The condensate grows quickly below $T_c$: at half of $T_c$, nearly two thirds of the atoms are in the one lowest state, a single quantum wave large enough to photograph.

> **Watch out.** The exponent is $\\frac32$, and the formula gives the condensed fraction; the fraction in excited states is $\\left(\\frac{T}{T_c}\\right)^{3/2}$. Above $T_c$ the condensed fraction is zero.`,
    `在 $T_c$ 以下，激发态容纳的原子达到最大值 $2.612\\,\\frac{V}{v_Q}$，由于 $v_Q \\propto T^{-3/2}$，它按 $T^{3/2}$ 增长。在 $T_c$ 时这个最大值等于 $N$，所以温度更低时激发态容纳 $N\\left(\\frac{T}{T_c}\\right)^{3/2}$ 个原子，其余处于基态：

$$\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2} \\qquad (T < T_c).$$

{{figure 0}}

凝聚体在 $T_c$ 以下迅速增长：在 $T_c$ 的一半时，近三分之二的原子处于同一个最低态，成为一个大到可以拍照的量子波。

> **注意。** 指数是 $\\frac32$，公式给出的是凝聚的比例；处于激发态的比例是 $\\left(\\frac{T}{T_c}\\right)^{3/2}$。高于 $T_c$ 时凝聚比例为零。`,
  ),
  figures: [becFigure],
  generate(rng) {
    const [Tc, T] = rng.cycle(fractionCases);
    const r = T / Tc;
    const f = 100 * (1 - r ** 1.5);
    return ask(
      t(
        `A gas of bosons condenses at $T_c = ${Tc}\\ \\mathrm{nK}$. At $${T}\\ \\mathrm{nK}$, what percentage of the atoms are in the ground state?`,
        `一团玻色子气体在 $T_c = ${Tc}\\ \\mathrm{nK}$ 时开始凝聚。在 $${T}\\ \\mathrm{nK}$ 时，百分之几的原子处于基态？`,
      ),
      f,
      "%",
      [
        slip(
          100 * (1 - r),
          t("The excited states hold a share growing as $T^{3/2}$, not $T$.", "激发态容纳的比例按 $T^{3/2}$ 增长，不是按 $T$。"),
        ),
        slip(
          100 * r ** 1.5,
          t("That is the share in excited states; the condensate is the rest.", "那是处于激发态的比例；凝聚体是其余部分。"),
        ),
        slip(
          100 * (1 - r ** 3),
          t("The exponent is $\\frac32$, from $v_Q \\propto T^{-3/2}$.", "指数是 $\\frac32$，来自 $v_Q \\propto T^{-3/2}$。"),
        ),
      ],
      t(
        `The excited states hold a fraction $\\left(\\frac{T}{T_c}\\right)^{3/2} = \\left(\\frac{${T}}{${Tc}}\\right)^{3/2} \\approx ${s(r)}^{1.5} \\approx ${s(r ** 1.5)}$ of the atoms. The rest are in the ground state:

$$\\frac{N_0}{N} = 1 - ${s(r ** 1.5)} \\approx ${s(f)}\\%.$$

**Check.** The temperature is below $T_c$, so a condensate exists, and the closer $T$ is to $T_c$ the smaller it is. ✓`,
        `激发态中的原子比例为 $\\left(\\frac{T}{T_c}\\right)^{3/2} = \\left(\\frac{${T}}{${Tc}}\\right)^{3/2} \\approx ${s(r)}^{1.5} \\approx ${s(r ** 1.5)}$。其余处于基态：

$$\\frac{N_0}{N} = 1 - ${s(r ** 1.5)} \\approx ${s(f)}\\%.$$

**检验。** 温度低于 $T_c$，所以存在凝聚体；$T$ 越接近 $T_c$，凝聚体越少。✓`,
      ),
    );
  },
};

/** densityCases are an atom (English and Chinese names), its mass in u and a temperature in nK. */
const densityCases: readonly (readonly [string, string, number, number])[] = [
  ["rubidium-87", "铷 87", 87, 100],
  ["sodium-23", "钠 23", 23, 1000],
  ["lithium-7", "锂 7", 7, 500],
  ["rubidium-87", "铷 87", 87, 500],
  ["potassium-39", "钾 39", 39, 200],
  ["caesium-133", "铯 133", 133, 50],
  ["sodium-23", "钠 23", 23, 200],
  ["hydrogen", "氢原子", 1, 50000],
  ["rubidium-87", "铷 87", 87, 20],
  ["lithium-7", "锂 7", 7, 2000],
  ["potassium-39", "钾 39", 39, 1000],
  ["caesium-133", "铯 133", 133, 300],
];

const densityKP: KnowledgePointDef = {
  id: "density-for-condensation",
  title: t("How dense a gas must be to condense", "凝聚所需的密度"),
  explanation: t(
    `Read the condition the other way: at temperature $T$, a gas condenses once its density reaches

$$\\frac NV = \\frac{2.612}{v_Q} = \\frac{2.612}{\\ell_Q^3}, \\qquad \\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}}.$$

The **quantum length** $\\ell_Q$ is roughly the de Broglie wavelength of an atom at that temperature. Condensation begins when the wave packets of neighbouring atoms overlap, about $2.6$ atoms per cube of side $\\ell_Q$. Colder atoms have longer waves, so they condense at lower density.

> **Watch out.** Cube the quantum length, and keep the $2\\pi$ inside the square root. The required density falls as $T^{3/2}$ when the gas is colder.`,
    `把条件反过来读：在温度 $T$ 下，气体的密度达到

$$\\frac NV = \\frac{2.612}{v_Q} = \\frac{2.612}{\\ell_Q^3}, \\qquad \\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}}$$

时就会凝聚。**量子长度** $\\ell_Q$ 大约是原子在该温度下的德布罗意波长。当相邻原子的波包重叠，即边长为 $\\ell_Q$ 的立方体中约有 $2.6$ 个原子时，凝聚开始。原子越冷，波越长，凝聚所需的密度越低。

> **注意。** 量子长度要立方，平方根中的 $2\\pi$ 要保留。气体越冷，所需密度按 $T^{3/2}$ 下降。`,
  ),
  generate(rng) {
    const [en, zh, A, TnK] = rng.cycle(densityCases);
    const m = A * u;
    const T = TnK * 1e-9;
    const lq = h / Math.sqrt(2 * Math.PI * m * kB * T);
    const n = 2.612 / lq ** 3;
    return ask(
      t(
        `A gas of ${en} atoms (mass $${A}\\ \\mathrm{u}$) is held at $${TnK}\\ \\mathrm{nK}$. What number density, in $\\mathrm{m^{-3}}$, must it reach to begin Bose–Einstein condensation? (${hTex}, ${kTex}, ${uTex}.)`,
        `一团${zh}原子气体（质量 $${A}\\ \\mathrm{u}$）保持在 $${TnK}\\ \\mathrm{nK}$。它的数密度要达到多少（$\\mathrm{m^{-3}}$）才开始玻色–爱因斯坦凝聚？（${hTex}，${kTex}，${uTex}。）`,
      ),
      n,
      "m^-3",
      [
        slip(
          1 / lq ** 3,
          t("Condensation needs $2.612$ atoms per $\\ell_Q^3$, not one.", "凝聚需要每 $\\ell_Q^3$ 中 $2.612$ 个原子，不是一个。"),
        ),
        slip(
          2.612 / (h / Math.sqrt(m * kB * T)) ** 3,
          t(
            "The quantum length is $\\frac{h}{\\sqrt{2\\pi mkT}}$: keep the $2\\pi$.",
            "量子长度是 $\\frac{h}{\\sqrt{2\\pi mkT}}$：要保留 $2\\pi$。",
          ),
        ),
        slip(2.612 / lq ** 2, t("A density is per volume: cube the quantum length.", "密度是每单位体积的：量子长度要立方。")),
      ],
      t(
        `With $m = ${s(m)}\\ \\mathrm{kg}$ and $T = ${s(T)}\\ \\mathrm{K}$, the quantum length is

$$\\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}} = \\frac{6.63 \\times 10^{-34}}{\\sqrt{2\\pi \\times ${s(m)} \\times 1.38 \\times 10^{-23} \\times ${s(T)}}} \\approx ${sq(lq, "m")}.$$

So condensation needs $\\frac NV = \\frac{2.612}{\\ell_Q^3} \\approx \\frac{2.612}{${s(lq ** 3)}} \\approx ${sq(n, "m^-3")}$.

**Check.** That is about one atom per $(${sq(Math.cbrt(1 / n) * 1e6, "µm")})^3$, a spacing comparable to $\\ell_Q$ itself, as it must be when the waves overlap. ✓`,
        `$m = ${s(m)}\\ \\mathrm{kg}$，$T = ${s(T)}\\ \\mathrm{K}$，量子长度为

$$\\ell_Q = \\frac{h}{\\sqrt{2\\pi mkT}} = \\frac{6.63 \\times 10^{-34}}{\\sqrt{2\\pi \\times ${s(m)} \\times 1.38 \\times 10^{-23} \\times ${s(T)}}} \\approx ${sq(lq, "m")}.$$

所以凝聚需要 $\\frac NV = \\frac{2.612}{\\ell_Q^3} \\approx \\frac{2.612}{${s(lq ** 3)}} \\approx ${sq(n, "m^-3")}$。

**检验。** 这相当于每 $(${sq(Math.cbrt(1 / n) * 1e6, "µm")})^3$ 约一个原子，间距与 $\\ell_Q$ 本身相当，波发生重叠时理应如此。✓`,
      ),
    );
  },
};

/** boseEinsteinCondensation is the topic of the condensation of a gas of bosons into its ground state. */
export const boseEinsteinCondensation: TopicDef = {
  id: "bose-einstein-condensation",
  title: t("Bose–Einstein condensation", "玻色–爱因斯坦凝聚"),
  summary: t(
    "Excited states of a boson gas fill up; kT_c = 0.527(h²/2πm)(N/V)^(2/3); the condensate fraction 1 − (T/T_c)^(3/2); condensation where N/V = 2.612/ℓ_Q³.",
    "玻色子气体的激发态被填满；kT_c = 0.527(h²/2πm)(N/V)^(2/3)；凝聚比例 1 − (T/T_c)^(3/2)；在 N/V = 2.612/ℓ_Q³ 处凝聚。",
  ),
  strand: "thermal",
  prerequisites: ["quantum-statistics"],
  encompasses: [],
  intro: t(
    `Bosons, unlike fermions, may crowd into the same state. Einstein noticed in 1924 that a cold enough gas of them would do so on a grand scale: a large fraction of all the atoms would fall into the single lowest state.

It took seventy years to reach the temperatures needed, a few hundred nanokelvins, with lasers and magnetic traps. The condensates made in 1995 were a single quantum wave containing thousands of atoms.

The theory explains when this happens: when the atoms' quantum waves become as long as the distance between them.`,
    `与费米子不同，玻色子可以挤进同一个态。爱因斯坦在 1924 年注意到，足够冷的玻色子气体会大规模地这样做：所有原子中的很大一部分会落入同一个最低态。

人们用了七十年，借助激光和磁阱，才达到所需的几百纳开的温度。1995 年制成的凝聚体是一个包含数千个原子的单一量子波。

理论解释了这何时发生：当原子的量子波长与它们之间的距离相当时。`,
  ),
  knowledgePoints: [becTempKP, fractionKP, densityKP],
};

// Mean free path

/** gases are a gas (English and Chinese names), its molecular mass in u and its molecular diameter in nm. */
const gases: readonly (readonly [string, string, number, number])[] = [
  ["nitrogen", "氮气", 28, 0.37],
  ["oxygen", "氧气", 32, 0.36],
  ["helium", "氦气", 4, 0.22],
  ["argon", "氩气", 40, 0.36],
  ["hydrogen", "氢气", 2, 0.27],
  ["carbon dioxide", "二氧化碳", 44, 0.46],
  ["neon", "氖气", 20, 0.26],
  ["methane", "甲烷", 16, 0.41],
  ["krypton", "氪气", 84, 0.42],
  ["xenon", "氙气", 131, 0.49],
];

/** gasOf looks up a gas in gases by index. */
const gasOf = (i: number) => gases[i] as (typeof gases)[number];

/** meanFree is the mean free path in m of molecules of diameter d in m at temperature T in K and pressure P in Pa. */
const meanFree = (d: number, T: number, P: number) => (kB * T) / (Math.SQRT2 * Math.PI * d * d * P);

/** meanSpeed is the average speed in m/s of molecules of mass m in kg at temperature T in K. */
const meanSpeed = (m: number, T: number) => Math.sqrt((8 * kB * T) / (Math.PI * m));

/** lengthUnit picks nm, µm, mm or m for a length in m, with the factor that converts to it. */
function lengthUnit(x: number): readonly [string, number] {
  if (x < 1e-6) return ["nm", 1e9];
  if (x < 1e-3) return ["µm", 1e6];
  if (x < 1) return ["mm", 1e3];
  return ["m", 1];
}

/** mfpCases index a gas in gases, with a temperature in K and a pressure in Pa. */
const mfpCases: readonly (readonly [number, number, number])[] = [
  [0, 300, 101300],
  [1, 300, 101300],
  [2, 273, 101300],
  [3, 300, 1000],
  [4, 300, 101300],
  [5, 400, 50000],
  [0, 300, 10],
  [6, 77, 101300],
  [7, 500, 200000],
  [8, 300, 1],
  [9, 300, 101300],
  [3, 1000, 1e-3],
];

const mfpKP: KnowledgePointDef = {
  id: "mean-free-path-of-a-gas-molecule",
  title: t("The mean free path", "平均自由程"),
  explanation: t(
    `Picture a gas molecule as a sphere of diameter $d$. It hits another whenever their centres come within $d$, so as it moves it sweeps out a cylinder of cross-section $\\sigma = \\pi d^2$. It travels on average a **mean free path** $\\lambda$ between collisions, such that the cylinder of length $\\lambda$ contains about one other molecule. Allowing for the motion of the others, which adds a factor $\\sqrt2$,

$$\\lambda = \\frac{1}{\\sqrt2\\,\\pi d^2\\,(N/V)} = \\frac{kT}{\\sqrt2\\,\\pi d^2 P}.$$

In air at room conditions $\\lambda$ is about $70\\ \\mathrm{nm}$, some two hundred molecular diameters. It grows as the pressure falls: in a good vacuum molecules cross the whole chamber without meeting one another.

> **Watch out.** $d$ is the molecule's **diameter**, not its radius: the cross-section is $\\pi d^2$. Use the pressure in pascals and $d$ in metres.`,
    `把气体分子看作直径为 $d$ 的球。只要两个分子的中心相距不到 $d$ 就会相撞，所以分子运动时扫过一个截面为 $\\sigma = \\pi d^2$ 的圆柱。它在两次碰撞之间平均走过的距离叫**平均自由程** $\\lambda$：长为 $\\lambda$ 的圆柱中大约有另一个分子。考虑到其他分子也在运动（多出一个因子 $\\sqrt2$），

$$\\lambda = \\frac{1}{\\sqrt2\\,\\pi d^2\\,(N/V)} = \\frac{kT}{\\sqrt2\\,\\pi d^2 P}.$$

常温常压下空气中的 $\\lambda$ 约为 $70\\ \\mathrm{nm}$，约是分子直径的两百倍。压强降低时它变长：在良好的真空中，分子能穿过整个容器而不与其他分子相遇。

> **注意。** $d$ 是分子的**直径**，不是半径：截面是 $\\pi d^2$。压强用帕斯卡，$d$ 用米。`,
  ),
  generate(rng) {
    const [gi, T, P] = rng.cycle(mfpCases);
    const [en, zh, , dn] = gasOf(gi);
    const d = dn * 1e-9;
    const lam = meanFree(d, T, P);
    const [unit, f] = lengthUnit(lam);
    return ask(
      t(
        `Molecules of ${en} have a diameter of about $${dn}\\ \\mathrm{nm}$. What is their mean free path at $${T}\\ \\mathrm{K}$ and $${s(P)}\\ \\mathrm{Pa}$, in ${unit}? (${kTex}.)`,
        `${zh}分子的直径约为 $${dn}\\ \\mathrm{nm}$。在 $${T}\\ \\mathrm{K}$ 和 $${s(P)}\\ \\mathrm{Pa}$ 下，它们的平均自由程是多少（${unit}）？（${kTex}。）`,
      ),
      lam * f,
      unit,
      [
        slip(
          lam * Math.SQRT2 * f,
          t(
            "The other molecules move too, which shortens the path by $\\sqrt2$.",
            "其他分子也在运动，这使自由程缩短为 $\\frac{1}{\\sqrt2}$。",
          ),
        ),
        slip(
          lam * 4 * f,
          t(
            "The cross-section is $\\pi d^2$ with the diameter, not $\\pi r^2$ with the radius.",
            "截面是用直径算的 $\\pi d^2$，不是用半径算的 $\\pi r^2$。",
          ),
        ),
        slip(
          lam * Math.PI * f,
          t("The cross-section of the cylinder is $\\pi d^2$: include $\\pi$.", "圆柱的截面是 $\\pi d^2$：不要丢掉 $\\pi$。"),
        ),
      ],
      t(
        `The number density is $\\frac NV = \\frac{P}{kT} = \\frac{${s(P)}}{1.38 \\times 10^{-23} \\times ${T}} \\approx ${sq(P / (kB * T), "m^-3")}$, and the cross-section is $\\pi d^2 \\approx ${sq(Math.PI * d * d, "m^2")}$. So

$$\\lambda = \\frac{kT}{\\sqrt2\\,\\pi d^2 P} \\approx ${sq(lam, "m")} = ${sq(lam * f, unit)}.$$

**Check.** The molecules are spaced about $\\left(\\frac{V}{N}\\right)^{1/3} \\approx ${sq(Math.cbrt((kB * T) / P), "m")}$ apart; ${lam > Math.cbrt((kB * T) / P) ? "the mean free path is longer than that, as it is in any dilute gas" : "here the mean free path is shorter, a sign of a dense gas"}. ✓`,
        `数密度 $\\frac NV = \\frac{P}{kT} = \\frac{${s(P)}}{1.38 \\times 10^{-23} \\times ${T}} \\approx ${sq(P / (kB * T), "m^-3")}$，截面 $\\pi d^2 \\approx ${sq(Math.PI * d * d, "m^2")}$。所以

$$\\lambda = \\frac{kT}{\\sqrt2\\,\\pi d^2 P} \\approx ${sq(lam, "m")} = ${sq(lam * f, unit)}.$$

**检验。** 分子间距约为 $\\left(\\frac{V}{N}\\right)^{1/3} \\approx ${sq(Math.cbrt((kB * T) / P), "m")}$；${lam > Math.cbrt((kB * T) / P) ? "平均自由程比它长，稀薄气体都是如此" : "这里平均自由程更短，说明气体很稠密"}。✓`,
      ),
    );
  },
};

/** collisionCases index a gas in gases, with a temperature in K and a pressure in Pa. */
const collisionCases: readonly (readonly [number, number, number])[] = [
  [0, 300, 101300],
  [2, 300, 101300],
  [4, 300, 101300],
  [3, 500, 101300],
  [1, 273, 50000],
  [5, 300, 101300],
  [6, 400, 200000],
  [7, 300, 10000],
  [8, 600, 101300],
  [9, 300, 300000],
  [0, 77, 101300],
  [2, 1000, 20000],
];

const collisionKP: KnowledgePointDef = {
  id: "time-between-collisions",
  title: t("The time between collisions", "两次碰撞之间的时间"),
  explanation: t(
    `A molecule covers its mean free path at its average speed $\\bar v = \\sqrt{\\frac{8kT}{\\pi m}}$, so the average time between collisions is

$$\\tau = \\frac{\\lambda}{\\bar v},$$

and the **collision rate** is $\\frac1\\tau$. In air at room conditions a molecule moving at about $470\\ \\mathrm{m/s}$ collides some seven billion times a second, every tenth of a nanosecond or so. These collisions keep the speeds in a Maxwell distribution and carry momentum, energy and matter from place to place.

> **Watch out.** Use the average speed $\\bar v$, not $v_{\\text{rms}}$ or $v_p$. Use the mass of one molecule in kilograms: the mass number times $1.66 \\times 10^{-27}\\ \\mathrm{kg}$.`,
    `分子以平均速率 $\\bar v = \\sqrt{\\frac{8kT}{\\pi m}}$ 走过平均自由程，所以两次碰撞之间的平均时间为

$$\\tau = \\frac{\\lambda}{\\bar v},$$

**碰撞频率**为 $\\frac1\\tau$。常温常压下，空气中以约 $470\\ \\mathrm{m/s}$ 运动的分子每秒碰撞约七十亿次，大约每十分之一纳秒一次。正是这些碰撞使速率保持麦克斯韦分布，并把动量、能量和物质从一处带到另一处。

> **注意。** 要用平均速率 $\\bar v$，不是 $v_{\\text{rms}}$ 或 $v_p$。要用一个分子的质量（千克）：质量数乘以 $1.66 \\times 10^{-27}\\ \\mathrm{kg}$。`,
  ),
  generate(rng) {
    const [gi, T, P] = rng.cycle(collisionCases);
    const [en, zh, A, dn] = gasOf(gi);
    const m = A * u;
    const d = dn * 1e-9;
    const lam = meanFree(d, T, P);
    const v = meanSpeed(m, T);
    const tau = (lam / v) * 1e9;
    return ask(
      t(
        `${en[0]?.toUpperCase()}${en.slice(1)} (molecular mass $${A}\\ \\mathrm{u}$, diameter $${dn}\\ \\mathrm{nm}$) is at $${T}\\ \\mathrm{K}$ and $${s(P)}\\ \\mathrm{Pa}$. What is the average time between collisions of a molecule, in ns? (${kTex}, ${uTex}.)`,
        `${zh}（分子质量 $${A}\\ \\mathrm{u}$，直径 $${dn}\\ \\mathrm{nm}$）处于 $${T}\\ \\mathrm{K}$、$${s(P)}\\ \\mathrm{Pa}$。一个分子两次碰撞之间的平均时间是多少纳秒？（${kTex}，${uTex}。）`,
      ),
      tau,
      "ns",
      [
        slip(
          (lam / Math.sqrt((3 * kB * T) / m)) * 1e9,
          t(
            "Use the average speed $\\sqrt{\\frac{8kT}{\\pi m}}$, not the root-mean-square speed.",
            "要用平均速率 $\\sqrt{\\frac{8kT}{\\pi m}}$，不是方均根速率。",
          ),
        ),
        slip(tau * Math.SQRT2, t("The mean free path has $\\sqrt2$ in its denominator.", "平均自由程的分母中有 $\\sqrt2$。")),
        slip(tau * 4, t("The cross-section uses the diameter: $\\pi d^2$.", "截面用直径：$\\pi d^2$。")),
      ],
      t(
        `The mean free path is $\\lambda = \\frac{kT}{\\sqrt2\\,\\pi d^2P} \\approx ${sq(lam, "m")}$, and the average speed is

$$\\bar v = \\sqrt{\\frac{8kT}{\\pi m}} = \\sqrt{\\frac{8 \\times 1.38 \\times 10^{-23} \\times ${T}}{\\pi \\times ${s(m)}}} \\approx ${sq(v, "m/s")}.$$

So $\\tau = \\frac{\\lambda}{\\bar v} \\approx ${sq(lam / v, "s")} = ${sq(tau, "ns")}$.

**Check.** That is about $${s(1 / (tau * 1e-9))}$ collisions a second; at ordinary pressures a molecule collides billions of times a second. ✓`,
        `平均自由程 $\\lambda = \\frac{kT}{\\sqrt2\\,\\pi d^2P} \\approx ${sq(lam, "m")}$，平均速率为

$$\\bar v = \\sqrt{\\frac{8kT}{\\pi m}} = \\sqrt{\\frac{8 \\times 1.38 \\times 10^{-23} \\times ${T}}{\\pi \\times ${s(m)}}} \\approx ${sq(v, "m/s")}.$$

所以 $\\tau = \\frac{\\lambda}{\\bar v} \\approx ${sq(lam / v, "s")} = ${sq(tau, "ns")}$。

**检验。** 即每秒约 $${s(1 / (tau * 1e-9))}$ 次碰撞；在通常的压强下，分子每秒碰撞数十亿次。✓`,
      ),
    );
  },
};

/** vacuumCases index a gas in gases, with a temperature in K and a chamber size in cm. */
const vacuumCases: readonly (readonly [number, number, number])[] = [
  [0, 300, 10],
  [3, 300, 50],
  [2, 300, 1],
  [4, 300, 30],
  [1, 300, 100],
  [5, 300, 20],
  [6, 77, 5],
  [7, 300, 200],
  [8, 300, 2],
  [9, 400, 40],
  [0, 300, 300],
  [3, 1000, 10],
];

const vacuumKP: KnowledgePointDef = {
  id: "pressure-for-a-given-mean-free-path",
  title: t("How good a vacuum must be", "真空需要多好"),
  explanation: t(
    `In a vacuum chamber, an electron beam, a coating machine or a particle accelerator, the gas must be thin enough that molecules rarely meet each other on the way across. Turn the mean free path around to find the pressure at which $\\lambda$ equals a length $L$:

$$P = \\frac{kT}{\\sqrt2\\,\\pi d^2 L}.$$

The pressure falls in proportion as the required path grows. For a path of tens of centimetres in air the pressure must fall below about $0.1\\ \\mathrm{Pa}$, a millionth of an atmosphere: a **high vacuum**.

> **Watch out.** Convert $L$ to metres and $d$ from nanometres to metres; the pressure comes out in pascals. Lower pressures give longer paths.`,
    `在真空室、电子束装置、镀膜机或粒子加速器中，气体必须足够稀薄，使分子在穿越途中很少彼此相遇。把平均自由程反过来，求出 $\\lambda$ 等于长度 $L$ 时的压强：

$$P = \\frac{kT}{\\sqrt2\\,\\pi d^2 L}.$$

要求的自由程越长，压强就要成比例地越低。在空气中要有几十厘米的自由程，压强必须低于约 $0.1\\ \\mathrm{Pa}$，即百万分之一个大气压：**高真空**。

> **注意。** $L$ 要换算成米，$d$ 要从纳米换算成米；压强的单位是帕斯卡。压强越低，自由程越长。`,
  ),
  generate(rng) {
    const [gi, T, Lcm] = rng.cycle(vacuumCases);
    const [en, zh, , dn] = gasOf(gi);
    const d = dn * 1e-9;
    const L = Lcm / 100;
    const P = (kB * T) / (Math.SQRT2 * Math.PI * d * d * L);
    return ask(
      t(
        `A chamber $${Lcm}\\ \\mathrm{cm}$ across holds ${en} (molecular diameter $${dn}\\ \\mathrm{nm}$) at $${T}\\ \\mathrm{K}$. Below what pressure, in Pa, is the mean free path longer than the chamber? (${kTex}.)`,
        `一个宽 $${Lcm}\\ \\mathrm{cm}$ 的容器中有 $${T}\\ \\mathrm{K}$ 的${zh}（分子直径 $${dn}\\ \\mathrm{nm}$）。压强低于多少帕时，平均自由程比容器还长？（${kTex}。）`,
      ),
      P,
      "Pa",
      [
        slip(
          P * Math.SQRT2,
          t("Keep the $\\sqrt2$ that allows for the motion of the other molecules.", "要保留考虑其他分子运动的因子 $\\sqrt2$。"),
        ),
        slip(
          P / 100,
          t(
            "Convert the chamber size to metres: $1\\ \\mathrm{cm} = 0.01\\ \\mathrm{m}$.",
            "要把容器尺寸换算成米：$1\\ \\mathrm{cm} = 0.01\\ \\mathrm{m}$。",
          ),
        ),
        slip(P * 4, t("The cross-section uses the diameter, $\\pi d^2$, not the radius.", "截面用直径 $\\pi d^2$，不是半径。")),
      ],
      t(
        `Setting $\\lambda = L = ${s(L)}\\ \\mathrm{m}$ and solving for the pressure,

$$P = \\frac{kT}{\\sqrt2\\,\\pi d^2 L} = \\frac{1.38 \\times 10^{-23} \\times ${T}}{\\sqrt2\\,\\pi \\times (${s(d)})^2 \\times ${s(L)}} \\approx ${sq(P, "Pa")}.$$

**Check.** That is about $${s(P / 101300)}$ of an atmosphere. At atmospheric pressure the path would be only about $${sq(meanFree(d, T, 101300) * 1e9, "nm")}$; it must grow by the same factor. ✓`,
        `令 $\\lambda = L = ${s(L)}\\ \\mathrm{m}$，解出压强：

$$P = \\frac{kT}{\\sqrt2\\,\\pi d^2 L} = \\frac{1.38 \\times 10^{-23} \\times ${T}}{\\sqrt2\\,\\pi \\times (${s(d)})^2 \\times ${s(L)}} \\approx ${sq(P, "Pa")}.$$

**检验。** 这约是一个大气压的 $${s(P / 101300)}$。在大气压下自由程只有约 $${sq(meanFree(d, T, 101300) * 1e9, "nm")}$；它必须增大同样的倍数。✓`,
      ),
    );
  },
};

/** meanFreePath is the topic of the mean free path of gas molecules. */
export const meanFreePath: TopicDef = {
  id: "mean-free-path",
  title: t("The mean free path", "平均自由程"),
  summary: t(
    "λ = kT/(√2 πd²P); the time between collisions τ = λ/v̄; the pressure a vacuum needs for a given path.",
    "λ = kT/(√2 πd²P)；两次碰撞之间的时间 τ = λ/v̄；给定自由程所需的真空压强。",
  ),
  strand: "thermal",
  prerequisites: ["maxwell-speed-distribution"],
  encompasses: [],
  intro: t(
    `Air molecules move at about the speed of sound, yet a smell takes minutes to cross a room. They are always bumping into one another, and travel only a short way between collisions.

That short way, the mean free path, follows from the size of the molecules and how many there are.

It sets how often molecules collide, how good a vacuum must be, and, in the next topics, how gases carry momentum, heat and matter.`,
    `空气分子的运动速度约与声速相当，然而气味要几分钟才能穿过房间。分子总在彼此碰撞，两次碰撞之间只走很短的路程。

这段短路程，即平均自由程，由分子的大小和数目决定。

它决定了分子碰撞的频繁程度、真空需要多好，以及在接下来的主题中，气体如何传递动量、热量和物质。`,
  ),
  knowledgePoints: [mfpKP, collisionKP, vacuumKP],
};

// Viscosity and thermal conductivity of a gas

/** viscosityCases index a gas in gases and give a temperature in K. */
const viscosityCases: readonly (readonly [number, number])[] = [
  [0, 300],
  [1, 300],
  [2, 300],
  [3, 300],
  [4, 300],
  [5, 300],
  [6, 300],
  [7, 300],
  [8, 300],
  [9, 300],
  [0, 600],
  [2, 77],
];

const viscosityKP: KnowledgePointDef = {
  id: "viscosity-of-a-gas",
  title: t("The viscosity of a gas", "气体的黏度"),
  explanation: t(
    `Let a gas flow faster at the top than at the bottom. Molecules crossing a horizontal plane carry the momentum of the layer they last collided in, about a mean free path away, so faster molecules come down and slower ones go up: the layers drag on each other. Counting the crossings gives the **viscosity**, the drag force per area per velocity gradient,

$$\\eta = \\frac13\\,\\frac NV\\,m\\,\\bar v\\,\\lambda = \\frac{m\\bar v}{3\\sqrt2\\,\\pi d^2}.$$

A surprise, found by Maxwell: the density cancels. Denser gas has more carriers but a shorter path for each, so the viscosity does not depend on pressure. It grows with temperature, as $\\bar v \\propto \\sqrt T$, the opposite of a liquid. This simple estimate is within a factor of two of measured values.

> **Watch out.** Use the average speed $\\bar v$ and the mass of one molecule. The answer is in pascal-seconds; gases are in micropascal-seconds.`,
    `设气体上层比下层流得快。穿过一个水平面的分子带着它们最后一次碰撞所在层的动量，那一层约在一个平均自由程之外，所以较快的分子向下、较慢的分子向上：各层相互拖曳。计算穿过的分子，得到**黏度**，即单位面积、单位速度梯度的拖曳力：

$$\\eta = \\frac13\\,\\frac NV\\,m\\,\\bar v\\,\\lambda = \\frac{m\\bar v}{3\\sqrt2\\,\\pi d^2}.$$

麦克斯韦发现了一个出人意料的结果：密度消掉了。气体越密，携带动量的分子越多，但每个分子的自由程越短，所以黏度与压强无关。它随温度升高而增大，因为 $\\bar v \\propto \\sqrt T$，这与液体正好相反。这个简单的估计与实测值相差不到两倍。

> **注意。** 要用平均速率 $\\bar v$ 和一个分子的质量。答案的单位是帕秒；气体的黏度是微帕秒量级。`,
  ),
  generate(rng) {
    const [gi, T] = rng.cycle(viscosityCases);
    const [en, zh, A, dn] = gasOf(gi);
    const m = A * u;
    const d = dn * 1e-9;
    const v = meanSpeed(m, T);
    const eta = (m * v) / (3 * Math.SQRT2 * Math.PI * d * d);
    return ask(
      t(
        `Estimate from kinetic theory the viscosity of ${en} (molecular mass $${A}\\ \\mathrm{u}$, diameter $${dn}\\ \\mathrm{nm}$) at $${T}\\ \\mathrm{K}$, in µPa·s. (${kTex}, ${uTex}.)`,
        `用分子动理论估算 $${T}\\ \\mathrm{K}$ 时${zh}（分子质量 $${A}\\ \\mathrm{u}$，直径 $${dn}\\ \\mathrm{nm}$）的黏度（µPa·s）。（${kTex}，${uTex}。）`,
      ),
      eta * 1e6,
      "µPa·s",
      [
        slip(
          eta * 3 * 1e6,
          t(
            "Only a third of the molecules move, on average, along the direction across the layers: keep the $\\frac13$.",
            "平均只有三分之一的分子沿垂直于各层的方向运动：要保留 $\\frac13$。",
          ),
        ),
        slip(
          ((m * Math.sqrt((3 * kB * T) / m)) / (3 * Math.SQRT2 * Math.PI * d * d)) * 1e6,
          t("Use the average speed $\\sqrt{\\frac{8kT}{\\pi m}}$.", "要用平均速率 $\\sqrt{\\frac{8kT}{\\pi m}}$。"),
        ),
        slip(eta * 4 * 1e6, t("The cross-section uses the diameter: $\\pi d^2$.", "截面用直径：$\\pi d^2$。")),
      ],
      t(
        `The molecule's mass is $m = ${s(m)}\\ \\mathrm{kg}$ and its average speed $\\bar v = \\sqrt{\\frac{8kT}{\\pi m}} \\approx ${sq(v, "m/s")}$. The density cancels, leaving

$$\\eta = \\frac{m\\bar v}{3\\sqrt2\\,\\pi d^2} = \\frac{${s(m)} \\times ${s(v)}}{3\\sqrt2\\,\\pi \\times (${s(d)})^2} \\approx ${sq(eta, "Pa·s")} = ${sq(eta * 1e6, "µPa·s")}.$$

**Check.** Gases have viscosities of order $10\\ \\mathrm{\\mu Pa \\cdot s}$, about a hundredth of water's; this estimate is of that order, a little below measured values. ✓`,
        `分子质量 $m = ${s(m)}\\ \\mathrm{kg}$，平均速率 $\\bar v = \\sqrt{\\frac{8kT}{\\pi m}} \\approx ${sq(v, "m/s")}$。密度消掉后剩下

$$\\eta = \\frac{m\\bar v}{3\\sqrt2\\,\\pi d^2} = \\frac{${s(m)} \\times ${s(v)}}{3\\sqrt2\\,\\pi \\times (${s(d)})^2} \\approx ${sq(eta, "Pa·s")} = ${sq(eta * 1e6, "µPa·s")}.$$

**检验。** 气体的黏度在 $10\\ \\mathrm{\\mu Pa \\cdot s}$ 量级，约为水的百分之一；这个估计正是这个量级，略低于实测值。✓`,
      ),
    );
  },
};

/** conductivityCases index a gas in gases, give its number of degrees of freedom and a temperature in K. */
const conductivityCases: readonly (readonly [number, number, number])[] = [
  [0, 5, 300],
  [1, 5, 300],
  [2, 3, 300],
  [3, 3, 300],
  [4, 5, 300],
  [6, 3, 300],
  [8, 3, 300],
  [9, 3, 300],
  [0, 5, 500],
  [2, 3, 77],
  [3, 3, 600],
  [4, 5, 200],
];

const conductivityKP: KnowledgePointDef = {
  id: "thermal-conductivity-of-a-gas",
  title: t("The thermal conductivity of a gas", "气体的热导率"),
  explanation: t(
    `Heat flows through a gas the same way momentum does. Molecules crossing a plane carry the thermal energy of the place where they last collided; from the hot side they bring more. Each molecule holds $\\frac f2kT$, and counting crossings as for viscosity gives the **thermal conductivity**

$$\\kappa = \\frac13\\,\\frac{C_V}{V}\\,\\bar v\\,\\lambda = \\frac{\\frac f2 k\\,\\bar v}{3\\sqrt2\\,\\pi d^2},$$

with $f$ the number of quadratic degrees of freedom: $3$ for a monatomic gas, $5$ for a diatomic one at room temperature. Like viscosity, it does not depend on pressure, until the mean free path becomes as long as the container. Then it falls, which is how a vacuum flask keeps drinks hot.

> **Watch out.** Use the heat capacity per molecule at constant volume, $\\frac f2k$, not $\\frac{f+2}{2}k$. Light molecules move faster and conduct heat better: helium conducts far better than argon.`,
    `热量在气体中的传递方式与动量相同。穿过一个平面的分子带着它们最后一次碰撞之处的热能；从热的一侧来的分子带来的更多。每个分子拥有 $\\frac f2kT$，像计算黏度那样计数穿过的分子，得到**热导率**

$$\\kappa = \\frac13\\,\\frac{C_V}{V}\\,\\bar v\\,\\lambda = \\frac{\\frac f2 k\\,\\bar v}{3\\sqrt2\\,\\pi d^2},$$

其中 $f$ 是二次自由度的数目：单原子气体为 $3$，室温下的双原子气体为 $5$。与黏度一样，它与压强无关，直到平均自由程与容器一样长。此后它下降，保温瓶正是靠这一点使饮料保持热度。

> **注意。** 要用每个分子的定容热容 $\\frac f2k$，不是 $\\frac{f+2}{2}k$。轻的分子运动快，导热好：氦的导热远好于氩。`,
  ),
  generate(rng) {
    const [gi, f, T] = rng.cycle(conductivityCases);
    const [en, zh, A, dn] = gasOf(gi);
    const m = A * u;
    const d = dn * 1e-9;
    const v = meanSpeed(m, T);
    const kappa = ((f / 2) * kB * v) / (3 * Math.SQRT2 * Math.PI * d * d);
    const kind = f === 3 ? t("monatomic", "单原子") : t("diatomic", "双原子");
    return ask(
      t(
        `Estimate from kinetic theory the thermal conductivity of ${en}, a ${kind.en} gas (molecular mass $${A}\\ \\mathrm{u}$, diameter $${dn}\\ \\mathrm{nm}$), at $${T}\\ \\mathrm{K}$, in mW/(m·K). Take $f = ${f}$ degrees of freedom. (${kTex}, ${uTex}.)`,
        `用分子动理论估算 $${T}\\ \\mathrm{K}$ 时${zh}（${kind["zh-CN"]}气体，分子质量 $${A}\\ \\mathrm{u}$，直径 $${dn}\\ \\mathrm{nm}$）的热导率（mW/(m·K)）。取自由度 $f = ${f}$。（${kTex}，${uTex}。）`,
      ),
      kappa * 1000,
      "mW/(m·K)",
      [
        slip(
          kappa * ((f + 2) / f) * 1000,
          t("Use the heat capacity at constant volume, $\\frac f2k$ per molecule.", "要用定容热容，每个分子 $\\frac f2k$。"),
        ),
        slip(kappa * 3 * 1000, t("Keep the $\\frac13$ from the directions of motion.", "要保留来自运动方向的 $\\frac13$。")),
        ...(f === 5
          ? [
              slip(
                kappa * 0.6 * 1000,
                t("A diatomic molecule at room temperature has $f = 5$, not $3$.", "室温下的双原子分子 $f = 5$，不是 $3$。"),
              ),
            ]
          : [slip(kappa * 4 * 1000, t("The cross-section uses the diameter: $\\pi d^2$.", "截面用直径：$\\pi d^2$。"))]),
      ],
      t(
        `The average speed is $\\bar v = \\sqrt{\\frac{8kT}{\\pi m}} \\approx ${sq(v, "m/s")}$ and each molecule holds $\\frac f2k = ${s(f / 2)}k$ per kelvin. So

$$\\kappa = \\frac{\\frac f2k\\,\\bar v}{3\\sqrt2\\,\\pi d^2} = \\frac{${s(f / 2)} \\times 1.38 \\times 10^{-23} \\times ${s(v)}}{3\\sqrt2\\,\\pi \\times (${s(d)})^2} \\approx ${sq(kappa, "W/(m·K)")} = ${sq(kappa * 1000, "mW/(m·K)")}.$$

**Check.** Gases conduct heat at tens of milliwatts per metre per kelvin, thousands of times less than metals; that is why trapped air insulates. ✓`,
        `平均速率 $\\bar v = \\sqrt{\\frac{8kT}{\\pi m}} \\approx ${sq(v, "m/s")}$，每个分子每开尔文储存 $\\frac f2k = ${s(f / 2)}k$。所以

$$\\kappa = \\frac{\\frac f2k\\,\\bar v}{3\\sqrt2\\,\\pi d^2} = \\frac{${s(f / 2)} \\times 1.38 \\times 10^{-23} \\times ${s(v)}}{3\\sqrt2\\,\\pi \\times (${s(d)})^2} \\approx ${sq(kappa, "W/(m·K)")} = ${sq(kappa * 1000, "mW/(m·K)")}.$$

**检验。** 气体的热导率是每米每开尔文几十毫瓦，比金属小几千倍；这就是封闭的空气能隔热的原因。✓`,
      ),
    );
  },
};

/** scalingCases are a gas (English and Chinese names), its measured viscosity in µPa·s at a temperature in K and pressure in kPa, and a new temperature and pressure. */
const scalingCases: readonly (readonly [string, string, number, number, number, number, number])[] = [
  ["air", "空气", 18.5, 300, 101, 600, 101],
  ["nitrogen", "氮气", 17.9, 300, 101, 400, 200],
  ["helium", "氦气", 19.9, 300, 101, 77, 101],
  ["argon", "氩气", 22.7, 300, 101, 1200, 50],
  ["hydrogen", "氢气", 8.9, 300, 101, 500, 1000],
  ["carbon dioxide", "二氧化碳", 15, 300, 101, 450, 101],
  ["air", "空气", 18.5, 300, 101, 200, 20],
  ["oxygen", "氧气", 20.6, 300, 101, 900, 300],
  ["neon", "氖气", 31.7, 300, 101, 150, 101],
  ["methane", "甲烷", 11.1, 300, 101, 600, 500],
  ["helium", "氦气", 19.9, 300, 101, 1000, 10],
  ["nitrogen", "氮气", 17.9, 300, 101, 100, 101],
];

const scalingKP: KnowledgePointDef = {
  id: "viscosity-at-another-temperature",
  title: t("How gas viscosity scales", "气体黏度的变化规律"),
  explanation: t(
    `In $\\eta = \\frac{m\\bar v}{3\\sqrt2\\,\\pi d^2}$ only the average speed changes with conditions, and $\\bar v \\propto \\sqrt T$. So for one gas

$$\\frac{\\eta_2}{\\eta_1} = \\sqrt{\\frac{T_2}{T_1}},$$

whatever the pressures. The same holds for the thermal conductivity. Maxwell tested this prediction himself, swinging disks in a gas at different pressures, and found the damping did not change: one of the first triumphs of the molecular picture. Real gases grow a little faster than $\\sqrt T$, because hot molecules look slightly smaller when they collide harder.

> **Watch out.** The pressure does not enter: a denser gas has more carriers of momentum but each travels less far. Heating a gas makes it **more** viscous, unlike a liquid.`,
    `在 $\\eta = \\frac{m\\bar v}{3\\sqrt2\\,\\pi d^2}$ 中，只有平均速率随条件变化，而 $\\bar v \\propto \\sqrt T$。所以对同一种气体，

$$\\frac{\\eta_2}{\\eta_1} = \\sqrt{\\frac{T_2}{T_1}},$$

与压强无关。热导率也是如此。麦克斯韦亲自检验了这个预言：他让圆盘在不同压强的气体中摆动，发现阻尼不变，这是分子图像最早的胜利之一。真实气体的黏度增长得比 $\\sqrt T$ 稍快，因为热的分子碰撞得更猛，看起来稍小一些。

> **注意。** 压强不出现：更密的气体有更多携带动量的分子，但每个分子走得更短。加热气体使它的黏度**增大**，这与液体相反。`,
  ),
  generate(rng) {
    const [en, zh, eta1, T1, P1, T2, P2] = rng.cycle(scalingCases);
    const eta2 = eta1 * Math.sqrt(T2 / T1);
    return ask(
      t(
        `The viscosity of ${en} is $${eta1}\\ \\mathrm{\\mu Pa \\cdot s}$ at $${T1}\\ \\mathrm{K}$ and $${P1}\\ \\mathrm{kPa}$. Using the kinetic-theory scaling, estimate it at $${T2}\\ \\mathrm{K}$ and $${P2}\\ \\mathrm{kPa}$, in µPa·s.`,
        `${zh}在 $${T1}\\ \\mathrm{K}$、$${P1}\\ \\mathrm{kPa}$ 时的黏度为 $${eta1}\\ \\mathrm{\\mu Pa \\cdot s}$。用分子动理论的变化规律，估算它在 $${T2}\\ \\mathrm{K}$、$${P2}\\ \\mathrm{kPa}$ 时的黏度（µPa·s）。`,
      ),
      eta2,
      "µPa·s",
      [
        slip(
          (eta1 * T2) / T1,
          t(
            "The viscosity follows the average speed, which grows as $\\sqrt T$, not $T$.",
            "黏度随平均速率变化，后者按 $\\sqrt T$ 增长，不是按 $T$。",
          ),
        ),
        slip(eta1 * Math.sqrt(T1 / T2), t("A gas grows **more** viscous when heated.", "气体被加热时黏度**增大**。")),
        ...(P2 !== P1
          ? [slip((eta2 * P2) / P1, t("The viscosity of a gas does not depend on its pressure.", "气体的黏度与压强无关。"))]
          : [
              slip(
                eta1,
                t(
                  "The pressure is the same, but the temperature changed: $\\eta \\propto \\sqrt T$.",
                  "压强不变，但温度变了：$\\eta \\propto \\sqrt T$。",
                ),
              ),
            ]),
      ],
      t(
        `Only $\\bar v \\propto \\sqrt T$ changes; the pressure cancels out of $\\eta = \\frac13\\frac NV m\\bar v\\lambda$. So

$$\\eta_2 = \\eta_1\\sqrt{\\frac{T_2}{T_1}} = ${eta1} \\times \\sqrt{\\frac{${T2}}{${T1}}} \\approx ${eta1} \\times ${s(Math.sqrt(T2 / T1))} \\approx ${sq(eta2, "µPa·s")}.$$

**Check.** The gas is ${T2 > T1 ? "hotter, so its molecules carry momentum faster and the viscosity has risen" : "colder, so its molecules carry momentum more slowly and the viscosity has fallen"}${P2 !== P1 ? `; the change of pressure to $${P2}\\ \\mathrm{kPa}$ plays no part` : ""}. ✓`,
        `只有 $\\bar v \\propto \\sqrt T$ 变化；压强从 $\\eta = \\frac13\\frac NV m\\bar v\\lambda$ 中消掉了。所以

$$\\eta_2 = \\eta_1\\sqrt{\\frac{T_2}{T_1}} = ${eta1} \\times \\sqrt{\\frac{${T2}}{${T1}}} \\approx ${eta1} \\times ${s(Math.sqrt(T2 / T1))} \\approx ${sq(eta2, "µPa·s")}.$$

**检验。** 气体${T2 > T1 ? "更热，分子传递动量更快，黏度增大" : "更冷，分子传递动量更慢，黏度减小"}${P2 !== P1 ? `；压强变为 $${P2}\\ \\mathrm{kPa}$ 不起作用` : ""}。✓`,
      ),
    );
  },
};

/** transportInGases is the topic of viscosity and thermal conductivity from kinetic theory. */
export const transportInGases: TopicDef = {
  id: "viscosity-and-thermal-conductivity",
  title: t("Viscosity and thermal conductivity of gases", "气体的黏度与热导率"),
  summary: t(
    "Molecules carry momentum and energy a mean free path: η = (1/3)(N/V)m v̄ λ and κ = (1/3)(C_V/V) v̄ λ, independent of pressure and growing as √T.",
    "分子把动量和能量带过一个平均自由程：η = (1/3)(N/V)m v̄ λ，κ = (1/3)(C_V/V) v̄ λ，与压强无关，按 √T 增长。",
  ),
  strand: "thermal",
  prerequisites: ["mean-free-path", "heat-conduction"],
  encompasses: [],
  intro: t(
    `A gas resists being sheared, and it conducts heat. Both happen because molecules wander from one layer to another, carrying with them the momentum or energy of the place they came from.

The mean free path sets how far they carry it, and the average speed how fast.

Kinetic theory then predicts something that surprised even Maxwell: a gas is no less viscous at low pressure than at high pressure, and grows more viscous when heated.`,
    `气体抵抗剪切，也能导热。两者都是因为分子从一层游荡到另一层，带去它们来处的动量或能量。

平均自由程决定了它们带多远，平均速率决定了带多快。

分子动理论于是预言了一件连麦克斯韦都感到意外的事：气体在低压下的黏度并不比高压下小，而且加热后黏度更大。`,
  ),
  knowledgePoints: [viscosityKP, conductivityKP, scalingKP],
};

// Diffusion and random walks

/** diffusionGasCases index a gas in gases, with a temperature in K and a pressure in Pa. */
const diffusionGasCases: readonly (readonly [number, number, number])[] = [
  [0, 300, 101300],
  [1, 300, 101300],
  [2, 300, 101300],
  [3, 300, 101300],
  [4, 300, 101300],
  [5, 300, 101300],
  [0, 300, 10000],
  [2, 77, 101300],
  [6, 500, 101300],
  [7, 300, 50000],
  [8, 300, 101300],
  [9, 400, 200000],
];

const diffusionGasKP: KnowledgePointDef = {
  id: "diffusion-coefficient-of-a-gas",
  title: t("The diffusion coefficient of a gas", "气体的扩散系数"),
  explanation: t(
    `When some molecules are more crowded in one place than another, random motion carries more of them out of the crowded region than into it. The net flow is proportional to the gradient of concentration; the constant is the **diffusion coefficient** $D$. Counting crossings once more, for molecules diffusing among others like them,

$$D = \\frac13\\,\\bar v\\,\\lambda.$$

In air at room conditions $D$ is about $0.1$ to $0.2\\ \\mathrm{cm^2/s}$. Unlike viscosity, it **does** depend on pressure: $\\lambda \\propto \\frac1P$, so diffusion is faster in thin gas.

> **Watch out.** $D$ has units of area per time. $1\\ \\mathrm{cm^2/s} = 10^{-4}\\ \\mathrm{m^2/s}$. Use the average speed and keep the $\\frac13$.`,
    `当某些分子在一处比另一处更拥挤时，无规运动从拥挤区带出的分子比带入的多。净流量与浓度梯度成正比，比例常量就是**扩散系数** $D$。再次计数穿过的分子，对于在同类分子中扩散的分子，

$$D = \\frac13\\,\\bar v\\,\\lambda.$$

常温常压下空气中的 $D$ 约为 $0.1$ 到 $0.2\\ \\mathrm{cm^2/s}$。与黏度不同，它**确实**依赖于压强：$\\lambda \\propto \\frac1P$，所以在稀薄气体中扩散更快。

> **注意。** $D$ 的单位是面积每时间。$1\\ \\mathrm{cm^2/s} = 10^{-4}\\ \\mathrm{m^2/s}$。要用平均速率，并保留 $\\frac13$。`,
  ),
  generate(rng) {
    const [gi, T, P] = rng.cycle(diffusionGasCases);
    const [en, zh, A, dn] = gasOf(gi);
    const m = A * u;
    const d = dn * 1e-9;
    const v = meanSpeed(m, T);
    const lam = meanFree(d, T, P);
    const D = (v * lam) / 3;
    return ask(
      t(
        `Estimate the self-diffusion coefficient of ${en} (molecular mass $${A}\\ \\mathrm{u}$, diameter $${dn}\\ \\mathrm{nm}$) at $${T}\\ \\mathrm{K}$ and $${s(P)}\\ \\mathrm{Pa}$, in $\\mathrm{cm^2/s}$. (${kTex}, ${uTex}.)`,
        `估算 $${T}\\ \\mathrm{K}$、$${s(P)}\\ \\mathrm{Pa}$ 时${zh}（分子质量 $${A}\\ \\mathrm{u}$，直径 $${dn}\\ \\mathrm{nm}$）的自扩散系数（$\\mathrm{cm^2/s}$）。（${kTex}，${uTex}。）`,
      ),
      D * 1e4,
      "cm^2/s",
      [
        slip(D * 3 * 1e4, t("Keep the $\\frac13$.", "要保留 $\\frac13$。")),
        slip(D, t("$1\\ \\mathrm{m^2/s} = 10^4\\ \\mathrm{cm^2/s}$.", "$1\\ \\mathrm{m^2/s} = 10^4\\ \\mathrm{cm^2/s}$。")),
        slip(
          (Math.sqrt((3 * kB * T) / m) * lam * 1e4) / 3,
          t("Use the average speed $\\sqrt{\\frac{8kT}{\\pi m}}$.", "要用平均速率 $\\sqrt{\\frac{8kT}{\\pi m}}$。"),
        ),
      ],
      t(
        `The mean free path is $\\lambda = \\frac{kT}{\\sqrt2\\,\\pi d^2P} \\approx ${sq(lam, "m")}$ and the average speed $\\bar v \\approx ${sq(v, "m/s")}$. So

$$D = \\frac13\\bar v\\lambda = \\frac13 \\times ${s(v)} \\times ${s(lam)} \\approx ${sq(D, "m^2/s")} = ${sq(D * 1e4, "cm^2/s")}.$$

**Check.** A random walker spreads about $\\sqrt{2Dt}$; in one second that is $${sq(Math.sqrt(2 * D) * 100, "cm")}$, the slow creep of a smell in still air. ✓`,
        `平均自由程 $\\lambda = \\frac{kT}{\\sqrt2\\,\\pi d^2P} \\approx ${sq(lam, "m")}$，平均速率 $\\bar v \\approx ${sq(v, "m/s")}$。所以

$$D = \\frac13\\bar v\\lambda = \\frac13 \\times ${s(v)} \\times ${s(lam)} \\approx ${sq(D, "m^2/s")} = ${sq(D * 1e4, "cm^2/s")}.$$

**检验。** 无规行走者扩展约 $\\sqrt{2Dt}$；一秒内为 $${sq(Math.sqrt(2 * D) * 100, "cm")}$，正是静止空气中气味缓慢扩散的样子。✓`,
      ),
    );
  },
};

/** walkCases are a diffusing substance (English and Chinese descriptions), its diffusion coefficient in m²/s, and a distance in m. */
const walkCases: readonly (readonly [string, string, number, number])[] = [
  ["sugar molecules in water", "水中的糖分子", 5.2e-10, 0.01],
  ["oxygen in water", "水中的氧气", 2.1e-9, 0.001],
  ["carbon dioxide in air", "空气中的二氧化碳", 1.6e-5, 1],
  ["a protein in water", "水中的一种蛋白质", 6e-11, 1e-5],
  ["glucose in water", "水中的葡萄糖", 6.7e-10, 1e-4],
  ["water vapour in air", "空气中的水蒸气", 2.4e-5, 0.1],
  ["a neurotransmitter across a synapse", "穿过突触间隙的神经递质", 4e-10, 2e-8],
  ["salt ions in water", "水中的盐离子", 1.5e-9, 0.01],
  ["oxygen in air", "空气中的氧气", 2e-5, 3],
  ["sugar molecules in water", "水中的糖分子", 5.2e-10, 1e-5],
  ["oxygen in water", "水中的氧气", 2.1e-9, 0.1],
  ["helium in air", "空气中的氦气", 7e-5, 1],
];

/** timeUnit picks ms, s, h or a for a time in s, with the factor that converts to it. */
function timeUnit(x: number): readonly [string, number] {
  if (x < 1) return ["ms", 1e3];
  if (x < 1e4) return ["s", 1];
  return ["h", 1 / 3600];
}

const walkKP: KnowledgePointDef = {
  id: "random-walk-spreading",
  title: t("How far a random walk spreads", "无规行走扩展多远"),
  explanation: t(
    `A diffusing molecule takes a **random walk**: each step, between collisions, is in a random direction, so the steps do not add up in a line. After $n$ steps of length $\\lambda$ the typical distance from the start is only $\\sqrt n\\,\\lambda$. In terms of time and the diffusion coefficient, the root-mean-square distance along any one direction grows as

$$x_{\\text{rms}} = \\sqrt{2Dt}, \\qquad t = \\frac{x^2}{2D}.$$

Distance grows as the **square root** of time: going ten times as far takes a hundred times as long. Diffusion is fast over a cell, slow across a room, and hopeless across a glass of tea without stirring.

> **Watch out.** Time grows as the square of the distance. $\\sqrt{2Dt}$ is along one direction; in three dimensions the full distance is $\\sqrt{6Dt}$.`,
    `扩散的分子在做**无规行走**：每一步（两次碰撞之间）的方向都是随机的，所以各步不会排成一条直线累加。走了 $n$ 步长为 $\\lambda$ 的步子后，离起点的典型距离只有 $\\sqrt n\\,\\lambda$。用时间和扩散系数表示，沿任一方向的方均根距离按下式增长：

$$x_{\\text{rms}} = \\sqrt{2Dt}, \\qquad t = \\frac{x^2}{2D}.$$

距离按时间的**平方根**增长：要走十倍远，需要一百倍的时间。扩散穿过一个细胞很快，穿过一个房间很慢，不搅拌就想让它穿过一杯茶，几乎无望。

> **注意。** 时间按距离的平方增长。$\\sqrt{2Dt}$ 是沿一个方向的；在三维中总距离是 $\\sqrt{6Dt}$。`,
  ),
  generate(rng) {
    const [en, zh, D, x] = rng.cycle(walkCases);
    const tt = (x * x) / (2 * D);
    const [unit, f] = timeUnit(tt);
    return ask(
      t(
        `For ${en}, $D = ${s(D)}\\ \\mathrm{m^2/s}$. About how long does it take to spread $${s(x)}\\ \\mathrm{m}$ along one direction, in the sense $x_{\\text{rms}} = \\sqrt{2Dt}$? Answer in ${unit}.`,
        `对于${zh}，$D = ${s(D)}\\ \\mathrm{m^2/s}$。按 $x_{\\text{rms}} = \\sqrt{2Dt}$ 的意义，沿一个方向扩展 $${s(x)}\\ \\mathrm{m}$ 大约需要多长时间？以 ${unit} 为单位作答。`,
      ),
      tt * f,
      unit,
      [
        slip(((x * x) / D) * f, t("$x_{\\text{rms}}^2 = 2Dt$: divide by $2D$.", "$x_{\\text{rms}}^2 = 2Dt$：要除以 $2D$。")),
        slip((x / (2 * D)) * f, t("Time grows as the **square** of the distance.", "时间按距离的**平方**增长。")),
        slip(
          ((x * x) / (6 * D)) * f,
          t(
            "Along one direction it is $2Dt$; $6Dt$ is for the full distance in three dimensions.",
            "沿一个方向是 $2Dt$；$6Dt$ 是三维中的总距离。",
          ),
        ),
      ],
      t(
        `From $x_{\\text{rms}} = \\sqrt{2Dt}$, the time to spread a distance $x$ is

$$t = \\frac{x^2}{2D} = \\frac{(${s(x)})^2}{2 \\times ${s(D)}} \\approx ${sq(tt, "s")}${unit === "s" ? "" : ` \\approx ${sq(tt * f, unit)}`}.$$

**Check.** Half the distance would take a quarter of the time: diffusion is quick over short distances and slow over long ones. ✓`,
        `由 $x_{\\text{rms}} = \\sqrt{2Dt}$，扩展距离 $x$ 所需时间为

$$t = \\frac{x^2}{2D} = \\frac{(${s(x)})^2}{2 \\times ${s(D)}} \\approx ${sq(tt, "s")}${unit === "s" ? "" : ` \\approx ${sq(tt * f, unit)}`}.$$

**检验。** 距离减半，时间只要四分之一：扩散在短距离上快，在长距离上慢。✓`,
      ),
    );
  },
};

/** fickCases are a diffusion coefficient in m²/s, the concentrations on the two sides in mol/m³, and a thickness in mm. */
const fickCases: readonly (readonly [number, number, number, number])[] = [
  [2.1e-9, 0.25, 0, 1],
  [1e-9, 100, 20, 0.5],
  [1.6e-5, 40, 15, 10],
  [5.2e-10, 300, 0, 2],
  [2e-5, 8.6, 0.5, 50],
  [1.5e-9, 1000, 100, 0.1],
  [6.7e-10, 50, 5, 0.01],
  [2.4e-5, 1.3, 0.4, 5],
  [2.1e-9, 0.27, 0.05, 0.2],
  [7e-5, 40, 0, 100],
  [1e-10, 500, 50, 0.05],
  [1.6e-5, 0.5, 0.1, 1],
];

const fickKP: KnowledgePointDef = {
  id: "ficks-law",
  title: t("Fick's law", "菲克定律"),
  explanation: t(
    `The flow of a diffusing substance is described by its **flux** $J$, the amount crossing a unit area each second. **Fick's law** says it runs down the gradient of concentration $c$:

$$J = -D\\,\\frac{dc}{dx}.$$

Across a layer of thickness $\\Delta x$ with concentrations $c_1$ and $c_2$ held on its two sides, the gradient is steady and $|J| = D\\,\\frac{c_1 - c_2}{\\Delta x}$. It has the same form as Fourier's law of heat conduction, $q = -\\kappa\\frac{dT}{dx}$, and for the same reason: random motion carries more from where there is more.

> **Watch out.** Put the thickness in metres. With $D$ in $\\mathrm{m^2/s}$ and $c$ in $\\mathrm{mol/m^3}$, $J$ comes out in $\\mathrm{mol/(m^2 \\cdot s)}$. The flow runs from high concentration to low.`,
    `扩散物质的流动用**通量** $J$ 描述，即每秒穿过单位面积的量。**菲克定律**说，它沿浓度 $c$ 的梯度向下流：

$$J = -D\\,\\frac{dc}{dx}.$$

厚度为 $\\Delta x$ 的一层，两侧保持浓度 $c_1$ 和 $c_2$，梯度是稳定的，$|J| = D\\,\\frac{c_1 - c_2}{\\Delta x}$。它与傅里叶热传导定律 $q = -\\kappa\\frac{dT}{dx}$ 形式相同，原因也相同：无规运动从多的地方带走的更多。

> **注意。** 厚度要用米。$D$ 用 $\\mathrm{m^2/s}$、$c$ 用 $\\mathrm{mol/m^3}$ 时，$J$ 的单位是 $\\mathrm{mol/(m^2 \\cdot s)}$。流动从高浓度流向低浓度。`,
  ),
  generate(rng) {
    const [D, c1, c2, mm] = rng.cycle(fickCases);
    const dx = mm / 1000;
    const J = (D * (c1 - c2)) / dx;
    return ask(
      t(
        `A substance with diffusion coefficient $${s(D)}\\ \\mathrm{m^2/s}$ crosses a layer $${mm}\\ \\mathrm{mm}$ thick, with concentrations of $${c1}\\ \\mathrm{mol/m^3}$ and $${c2}\\ \\mathrm{mol/m^3}$ held on its two sides. What is the steady flux, in $\\mathrm{mol/(m^2 \\cdot s)}$?`,
        `扩散系数为 $${s(D)}\\ \\mathrm{m^2/s}$ 的物质穿过厚 $${mm}\\ \\mathrm{mm}$ 的一层，两侧浓度分别保持为 $${c1}\\ \\mathrm{mol/m^3}$ 和 $${c2}\\ \\mathrm{mol/m^3}$。稳定的通量是多少（$\\mathrm{mol/(m^2 \\cdot s)}$）？`,
      ),
      J,
      "mol/(m^2·s)",
      [
        slip(
          J / 1000,
          t(
            "Convert the thickness to metres: $1\\ \\mathrm{mm} = 10^{-3}\\ \\mathrm{m}$.",
            "要把厚度换算成米：$1\\ \\mathrm{mm} = 10^{-3}\\ \\mathrm{m}$。",
          ),
        ),
        slip(
          D * (c1 - c2),
          t(
            "Divide by the thickness: the flux follows the gradient, $\\frac{\\Delta c}{\\Delta x}$.",
            "要除以厚度：通量取决于梯度 $\\frac{\\Delta c}{\\Delta x}$。",
          ),
        ),
        ...(c2 > 0
          ? [slip((D * c1) / dx, t("Use the difference of the concentrations, $c_1 - c_2$.", "要用浓度之差 $c_1 - c_2$。"))]
          : [
              slip(
                (D * c1) / dx / 2,
                t(
                  "The gradient is the whole difference over the whole thickness; there is no factor $\\frac12$.",
                  "梯度是整个差值除以整个厚度；没有因子 $\\frac12$。",
                ),
              ),
            ]),
      ],
      t(
        `The steady gradient is $\\frac{\\Delta c}{\\Delta x} = \\frac{${c1} - ${c2}}{${s(dx)}\\ \\mathrm{m}} \\approx ${s((c1 - c2) / dx)}\\ \\mathrm{mol/m^4}$. By Fick's law

$$|J| = D\\,\\frac{\\Delta c}{\\Delta x} = ${s(D)} \\times ${s((c1 - c2) / dx)} \\approx ${sq(J, "mol/(m^2·s)")},$$

flowing from the side at $${c1}\\ \\mathrm{mol/m^3}$ to the side at $${c2}\\ \\mathrm{mol/m^3}$.

**Check.** Units: $\\mathrm{m^2/s} \\times \\mathrm{mol/m^4} = \\mathrm{mol/(m^2 \\cdot s)}$. A thinner layer or a larger difference would give a larger flux. ✓`,
        `稳定的梯度为 $\\frac{\\Delta c}{\\Delta x} = \\frac{${c1} - ${c2}}{${s(dx)}\\ \\mathrm{m}} \\approx ${s((c1 - c2) / dx)}\\ \\mathrm{mol/m^4}$。由菲克定律，

$$|J| = D\\,\\frac{\\Delta c}{\\Delta x} = ${s(D)} \\times ${s((c1 - c2) / dx)} \\approx ${sq(J, "mol/(m^2·s)")},$$

从浓度为 $${c1}\\ \\mathrm{mol/m^3}$ 的一侧流向 $${c2}\\ \\mathrm{mol/m^3}$ 的一侧。

**检验。** 单位：$\\mathrm{m^2/s} \\times \\mathrm{mol/m^4} = \\mathrm{mol/(m^2 \\cdot s)}$。层更薄或浓度差更大，通量都会更大。✓`,
      ),
    );
  },
};

/** diffusionAndRandomWalks is the topic of diffusion as a random walk. */
export const diffusionAndRandomWalks: TopicDef = {
  id: "diffusion-and-random-walks",
  title: t("Diffusion and random walks", "扩散与无规行走"),
  summary: t(
    "D = (1/3) v̄ λ for a gas; random walks spread as √(2Dt); Fick's law J = −D dc/dx.",
    "气体的 D = (1/3) v̄ λ；无规行走按 √(2Dt) 扩展；菲克定律 J = −D dc/dx。",
  ),
  strand: "thermal",
  prerequisites: ["mean-free-path"],
  encompasses: [],
  intro: t(
    `A drop of ink in still water spreads slowly, though its molecules move fast. Each is knocked in a new direction at every collision and wanders without purpose.

Such a random walk covers distance only as the square root of time, which is why diffusion rules inside a cell and is useless across a room.

The diffusion coefficient sums it up: kinetic theory estimates it for a gas, and Fick's law turns it into a flow.`,
    `一滴墨水在静水中扩散得很慢，尽管它的分子运动得很快。每个分子每次碰撞都被撞向新的方向，毫无目的地游荡。

这样的无规行走所走的距离只按时间的平方根增长，所以扩散在细胞内起主导作用，在房间尺度上却无济于事。

扩散系数概括了这一切：分子动理论可以为气体估算它，菲克定律把它变成流动。`,
  ),
  knowledgePoints: [diffusionGasKP, walkKP, fickKP],
};

// Fluctuations

/** energyFlucCases are a number of molecules and their number of quadratic degrees of freedom. */
const energyFlucCases: readonly (readonly [number, number])[] = [
  [100, 3],
  [1e4, 5],
  [1e6, 3],
  [1e20, 3],
  [1000, 5],
  [6.02e23, 3],
  [50, 3],
  [1e12, 5],
  [1e8, 3],
  [2.5e19, 5],
  [10, 3],
  [1e16, 5],
];

const energyFlucKP: KnowledgePointDef = {
  id: "energy-fluctuations",
  title: t("Fluctuations of energy", "能量的涨落"),
  explanation: t(
    `A system in contact with a reservoir at temperature $T$ does not have a fixed energy: it trades energy back and forth, and its energy fluctuates about the average $\\bar E$. From the partition function, the variance is

$$\\sigma_E^2 = \\overline{E^2} - \\bar E^2 = kT^2C_V.$$

For an ideal gas of $N$ molecules with $f$ quadratic degrees of freedom, $\\bar E = \\frac f2NkT$ and $C_V = \\frac f2Nk$, so

$$\\frac{\\sigma_E}{\\bar E} = \\frac{\\sqrt{\\frac f2N}\\,kT}{\\frac f2NkT} = \\sqrt{\\frac{2}{fN}}.$$

For a handful of molecules the energy jumps about wildly; for a mole the relative fluctuation is about $10^{-12}$, far too small to see. This is why thermodynamics, which ignores fluctuations, works for everyday objects.

> **Watch out.** The relative fluctuation falls as $\\frac{1}{\\sqrt N}$, not $\\frac1N$. The absolute fluctuation $\\sigma_E$ grows as $\\sqrt N$.`,
    `与温度为 $T$ 的热库接触的系统，能量并不固定：它与热库来回交换能量，能量在平均值 $\\bar E$ 附近涨落。由配分函数可得方差为

$$\\sigma_E^2 = \\overline{E^2} - \\bar E^2 = kT^2C_V.$$

对于由 $N$ 个分子组成、每个分子有 $f$ 个二次自由度的理想气体，$\\bar E = \\frac f2NkT$，$C_V = \\frac f2Nk$，所以

$$\\frac{\\sigma_E}{\\bar E} = \\frac{\\sqrt{\\frac f2N}\\,kT}{\\frac f2NkT} = \\sqrt{\\frac{2}{fN}}.$$

只有几个分子时能量剧烈跳动；一摩尔时相对涨落约为 $10^{-12}$，小到无法察觉。这就是忽略涨落的热力学适用于日常物体的原因。

> **注意。** 相对涨落按 $\\frac{1}{\\sqrt N}$ 减小，不是按 $\\frac1N$。绝对涨落 $\\sigma_E$ 按 $\\sqrt N$ 增大。`,
  ),
  generate(rng) {
    const [N, f] = rng.cycle(energyFlucCases);
    const rel = Math.sqrt(2 / (f * N));
    const kind =
      f === 3 ? t("a monatomic ideal gas", "单原子理想气体") : t("a diatomic ideal gas at room temperature", "室温下的双原子理想气体");
    return ask(
      t(
        `A sample of ${kind.en} with $${s(N)}$ molecules is in contact with a reservoir. What is the relative fluctuation of its energy, $\\frac{\\sigma_E}{\\bar E}$?`,
        `含 $${s(N)}$ 个分子的${kind["zh-CN"]}样品与热库接触。它的能量相对涨落 $\\frac{\\sigma_E}{\\bar E}$ 是多少？`,
      ),
      rel,
      "",
      [
        slip(1 / Math.sqrt(N), t("Include the degrees of freedom: $\\sqrt{\\frac{2}{fN}}$.", "要计入自由度：$\\sqrt{\\frac{2}{fN}}$。")),
        slip(
          Math.sqrt(f / (2 * N)),
          t(
            "$\\frac{\\sigma_E}{\\bar E} = \\frac{\\sqrt{kT^2C_V}}{\\bar E}$ gives $\\sqrt{\\frac{2}{fN}}$, not its inverse times $\\frac{1}{N}$.",
            "$\\frac{\\sigma_E}{\\bar E} = \\frac{\\sqrt{kT^2C_V}}{\\bar E}$ 给出 $\\sqrt{\\frac{2}{fN}}$。",
          ),
        ),
        slip(2 / (f * N), t("Take the square root: $kT^2C_V$ is the variance.", "要开平方：$kT^2C_V$ 是方差。")),
      ],
      t(
        `With $C_V = \\frac f2Nk$, the variance is $\\sigma_E^2 = kT^2C_V = \\frac f2N(kT)^2$, while $\\bar E = \\frac f2NkT$. So

$$\\frac{\\sigma_E}{\\bar E} = \\sqrt{\\frac{2}{fN}} = \\sqrt{\\frac{2}{${f} \\times ${s(N)}}} \\approx ${s(rel)}.$$

**Check.** ${N < 1e6 ? "With so few molecules the energy visibly wanders" : "With so many molecules the energy is sharp to many decimal places"}: the larger the system, the smaller its relative fluctuations. ✓`,
        `由 $C_V = \\frac f2Nk$，方差 $\\sigma_E^2 = kT^2C_V = \\frac f2N(kT)^2$，而 $\\bar E = \\frac f2NkT$。所以

$$\\frac{\\sigma_E}{\\bar E} = \\sqrt{\\frac{2}{fN}} = \\sqrt{\\frac{2}{${f} \\times ${s(N)}}} \\approx ${s(rel)}.$$

**检验。** ${N < 1e6 ? "分子这么少，能量明显地游移" : "分子这么多，能量精确到许多位小数"}：系统越大，相对涨落越小。✓`,
      ),
    );
  },
};

/** numberFlucCases are the side of a cube in m, a temperature in K and a pressure in Pa. */
const numberFlucCases: readonly (readonly [number, number, number])[] = [
  [1e-8, 300, 101300],
  [1e-7, 300, 101300],
  [1e-6, 300, 101300],
  [3e-8, 300, 101300],
  [1e-5, 300, 101300],
  [1e-6, 300, 100],
  [5e-8, 273, 101300],
  [1e-4, 300, 1],
  [2e-7, 500, 50000],
  [1e-3, 300, 101300],
  [3e-6, 300, 1000],
  [1e-2, 300, 1e-6],
];

const numberFlucKP: KnowledgePointDef = {
  id: "number-fluctuations",
  title: t("Fluctuations in the number of molecules", "分子数目的涨落"),
  explanation: t(
    `Look at a small imagined box inside a gas. Molecules wander in and out independently, so the number inside fluctuates. For independent particles the count follows a **Poisson distribution**, whose standard deviation is the square root of its mean:

$$\\sigma_N = \\sqrt{\\bar N}, \\qquad \\frac{\\sigma_N}{\\bar N} = \\frac{1}{\\sqrt{\\bar N}}, \\qquad \\bar N = \\frac{PV}{kT}.$$

In a cube of air $10\\ \\mathrm{nm}$ across, about $25$ molecules, the number swings by twenty percent. Such **density fluctuations** scatter sunlight, more strongly at short wavelengths: that is why the sky is blue.

> **Watch out.** $\\sigma_N$ is the absolute spread, $\\sqrt{\\bar N}$; the relative one is $\\frac{1}{\\sqrt{\\bar N}}$. The volume of a cube of side $a$ is $a^3$.`,
    `在气体中设想一个小盒子。分子各自独立地进进出出，所以盒中分子数会涨落。对于独立的粒子，计数遵从**泊松分布**，它的标准差等于平均值的平方根：

$$\\sigma_N = \\sqrt{\\bar N}, \\qquad \\frac{\\sigma_N}{\\bar N} = \\frac{1}{\\sqrt{\\bar N}}, \\qquad \\bar N = \\frac{PV}{kT}.$$

在边长 $10\\ \\mathrm{nm}$ 的空气立方体中，约有 $25$ 个分子，分子数的起伏达百分之二十。这样的**密度涨落**会散射阳光，波长越短散射越强：这就是天空呈蓝色的原因。

> **注意。** $\\sigma_N$ 是绝对的离散程度 $\\sqrt{\\bar N}$；相对的是 $\\frac{1}{\\sqrt{\\bar N}}$。边长为 $a$ 的立方体体积是 $a^3$。`,
  ),
  generate(rng) {
    const [a, T, P] = rng.cycle(numberFlucCases);
    const N = (P * a ** 3) / (kB * T);
    const rel = 100 / Math.sqrt(N);
    return ask(
      t(
        `Imagine a cube of side $${s(a)}\\ \\mathrm{m}$ inside a gas at $${T}\\ \\mathrm{K}$ and $${s(P)}\\ \\mathrm{Pa}$. By what percentage does the number of molecules in it typically fluctuate, $\\frac{\\sigma_N}{\\bar N}$? (${kTex}.)`,
        `在 $${T}\\ \\mathrm{K}$、$${s(P)}\\ \\mathrm{Pa}$ 的气体中设想一个边长 $${s(a)}\\ \\mathrm{m}$ 的立方体。其中分子数的典型相对涨落 $\\frac{\\sigma_N}{\\bar N}$ 是百分之几？（${kTex}。）`,
      ),
      rel,
      "%",
      [
        slip(
          100 / N,
          t(
            "The spread is $\\sqrt{\\bar N}$, so the relative spread is $\\frac{1}{\\sqrt{\\bar N}}$, not $\\frac{1}{\\bar N}$.",
            "离散程度是 $\\sqrt{\\bar N}$，所以相对离散程度是 $\\frac{1}{\\sqrt{\\bar N}}$，不是 $\\frac{1}{\\bar N}$。",
          ),
        ),
        slip(100 / Math.sqrt((P * a * a) / (kB * T)), t("The volume is $a^3$.", "体积是 $a^3$。")),
        slip(
          100 / Math.sqrt(2 * N),
          t(
            "For a Poisson count the variance equals the mean, $\\sigma_N^2 = \\bar N$.",
            "泊松计数的方差等于平均值，$\\sigma_N^2 = \\bar N$。",
          ),
        ),
      ],
      t(
        `On average the cube holds

$$\\bar N = \\frac{PV}{kT} = \\frac{${s(P)} \\times (${s(a)})^3}{1.38 \\times 10^{-23} \\times ${T}} \\approx ${s(N)}$$

molecules. Independent molecules give a Poisson count, so $\\sigma_N = \\sqrt{\\bar N} \\approx ${s(Math.sqrt(N))}$, and $\\frac{\\sigma_N}{\\bar N} = \\frac{1}{\\sqrt{${s(N)}}} \\approx ${s(rel)}\\%$.

**Check.** ${N < 1e4 ? "So few molecules give a large fluctuation; for a box that small the idea of a steady density breaks down." : "So many molecules make the fluctuation tiny; a box this size has a sharp density."} ✓`,
        `立方体中平均有

$$\\bar N = \\frac{PV}{kT} = \\frac{${s(P)} \\times (${s(a)})^3}{1.38 \\times 10^{-23} \\times ${T}} \\approx ${s(N)}$$

个分子。独立的分子给出泊松计数，所以 $\\sigma_N = \\sqrt{\\bar N} \\approx ${s(Math.sqrt(N))}$，$\\frac{\\sigma_N}{\\bar N} = \\frac{1}{\\sqrt{${s(N)}}} \\approx ${s(rel)}\\%$。

**检验。** ${N < 1e4 ? "分子这么少，涨落就大；对这么小的盒子，稳定密度的概念不再适用。" : "分子这么多，涨落就很小；这么大的盒子有确定的密度。"}✓`,
      ),
    );
  },
};

/** springCases are an object (English and Chinese descriptions), its spring constant in N/m, a temperature in K and the unit to answer in. */
const springCases: readonly (readonly [string, string, number, number, "nm" | "pm"])[] = [
  ["a soft cantilever of an atomic force microscope", "原子力显微镜的软悬臂", 0.1, 300, "nm"],
  ["a stiff cantilever of an atomic force microscope", "原子力显微镜的硬悬臂", 40, 300, "pm"],
  ["an optical trap holding a bead", "捕获小珠的光镊", 1e-5, 300, "nm"],
  ["a mirror on a spring in a gravitational-wave detector", "引力波探测器中挂在弹簧上的反射镜", 100, 300, "pm"],
  ["a soft cantilever cooled in liquid helium", "用液氦冷却的软悬臂", 0.1, 4, "nm"],
  ["a vibrating micro-beam", "振动的微梁", 10, 300, "pm"],
  ["an optical trap holding a bead", "捕获小珠的光镊", 1e-4, 310, "nm"],
  ["a quartz tuning fork", "石英音叉", 1800, 300, "pm"],
  ["a stiff cantilever cooled in liquid nitrogen", "用液氮冷却的硬悬臂", 40, 77, "pm"],
  ["a soft cantilever", "软悬臂", 0.01, 300, "nm"],
  ["a nanomechanical string", "纳米机械弦", 1, 300, "pm"],
  ["a weak optical trap", "弱光镊", 2e-6, 300, "nm"],
];

const springKP: KnowledgePointDef = {
  id: "thermal-motion-of-a-spring",
  title: t("The thermal jitter of a spring", "弹簧的热抖动"),
  explanation: t(
    `Anything held by a spring of constant $\\kappa$ is a degree of freedom with energy $\\frac12\\kappa x^2$, a quadratic term. At temperature $T$ equipartition gives it $\\frac12kT$ on average, so

$$\\frac12\\kappa\\overline{x^2} = \\frac12kT, \\qquad x_{\\text{rms}} = \\sqrt{\\frac{kT}{\\kappa}}.$$

The jitter is a fluctuation driven by the random kicks of molecules. It sets the noise floor of the most sensitive instruments: the cantilever of an atomic force microscope, a bead in an optical trap, the mirrors of a gravitational-wave detector. Physicists turn it around too, measuring $\\overline{x^2}$ to find $\\kappa$, or to measure $k$ itself, as Perrin did with Brownian motion.

> **Watch out.** The energy $\\frac12\\kappa x^2$ gets $\\frac12kT$, not $kT$: there is no factor $2$ under the root. Take the square root at the end, and use kelvins.`,
    `被劲度系数为 $\\kappa$ 的弹簧拉住的任何物体，都有一个能量为 $\\frac12\\kappa x^2$ 的自由度，这是一个二次项。在温度 $T$ 下，能量均分使它平均拥有 $\\frac12kT$，所以

$$\\frac12\\kappa\\overline{x^2} = \\frac12kT, \\qquad x_{\\text{rms}} = \\sqrt{\\frac{kT}{\\kappa}}.$$

这种抖动是由分子的随机撞击驱动的涨落。它决定了最灵敏仪器的噪声下限：原子力显微镜的悬臂、光镊中的小珠、引力波探测器的反射镜。物理学家也反过来利用它：测量 $\\overline{x^2}$ 来求出 $\\kappa$，甚至求出 $k$ 本身，就像佩兰利用布朗运动所做的那样。

> **注意。** 能量 $\\frac12\\kappa x^2$ 分到的是 $\\frac12kT$，不是 $kT$：根号下没有因子 $2$。最后要开平方，温度用开尔文。`,
  ),
  generate(rng) {
    const [en, zh, kap, T, unit] = rng.cycle(springCases);
    const x = Math.sqrt((kB * T) / kap);
    const f = unit === "nm" ? 1e9 : 1e12;
    return ask(
      t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has spring constant $${s(kap)}\\ \\mathrm{N/m}$ and sits at $${T}\\ \\mathrm{K}$. What is the root-mean-square thermal jitter of its position, in ${unit}? (${kTex}.)`,
        `${zh}的劲度系数为 $${s(kap)}\\ \\mathrm{N/m}$，温度为 $${T}\\ \\mathrm{K}$。它位置的方均根热抖动是多少（${unit}）？（${kTex}。）`,
      ),
      x * f,
      unit,
      [
        slip(
          Math.sqrt((2 * kB * T) / kap) * f,
          t(
            "A quadratic degree of freedom holds $\\frac12kT$: $\\frac12\\kappa\\overline{x^2} = \\frac12kT$.",
            "一个二次自由度拥有 $\\frac12kT$：$\\frac12\\kappa\\overline{x^2} = \\frac12kT$。",
          ),
        ),
        slip(((kB * T) / kap) * f, t("That is $\\overline{x^2}$; take the square root.", "那是 $\\overline{x^2}$；要开平方。")),
        slip(
          Math.sqrt(kap / (kB * T)) * (unit === "nm" ? 1e-9 : 1e-12),
          t(
            "$x_{\\text{rms}} = \\sqrt{\\frac{kT}{\\kappa}}$: a stiffer spring jitters less.",
            "$x_{\\text{rms}} = \\sqrt{\\frac{kT}{\\kappa}}$：弹簧越硬抖动越小。",
          ),
        ),
      ],
      t(
        `Equipartition gives the spring's energy $\\frac12\\kappa\\overline{x^2} = \\frac12kT$, so $\\overline{x^2} = \\frac{kT}{\\kappa} = \\frac{1.38 \\times 10^{-23} \\times ${T}}{${s(kap)}} \\approx ${sq((kB * T) / kap, "m^2")}$ and

$$x_{\\text{rms}} = \\sqrt{\\frac{kT}{\\kappa}} \\approx ${sq(x, "m")} = ${sq(x * f, unit)}.$$

**Check.** ${unit === "nm" ? "A soft spring jitters by nanometres or more, enough to matter in a microscope" : "A stiff spring jitters by only picometres, a small fraction of an atom's size"}; cooling it would shrink the jitter as $\\sqrt T$. ✓`,
        `能量均分给出弹簧的能量 $\\frac12\\kappa\\overline{x^2} = \\frac12kT$，所以 $\\overline{x^2} = \\frac{kT}{\\kappa} = \\frac{1.38 \\times 10^{-23} \\times ${T}}{${s(kap)}} \\approx ${sq((kB * T) / kap, "m^2")}$，

$$x_{\\text{rms}} = \\sqrt{\\frac{kT}{\\kappa}} \\approx ${sq(x, "m")} = ${sq(x * f, unit)}.$$

**检验。** ${unit === "nm" ? "软弹簧的抖动达到纳米甚至更大，在显微镜中不可忽视" : "硬弹簧的抖动只有几皮米，是原子尺寸的一小部分"}；冷却会使抖动按 $\\sqrt T$ 减小。✓`,
      ),
    );
  },
};

/** fluctuations is the topic of thermal fluctuations of energy, number and position. */
export const fluctuations: TopicDef = {
  id: "thermal-fluctuations",
  title: t("Thermal fluctuations", "热涨落"),
  summary: t(
    "σ_E² = kT²C_V and σ_E/E = √(2/fN); Poisson fluctuations σ_N = √N̄ in a small volume; the thermal jitter √(kT/κ) of a spring.",
    "σ_E² = kT²C_V 与 σ_E/E = √(2/fN)；小体积中的泊松涨落 σ_N = √N̄；弹簧的热抖动 √(kT/κ)。",
  ),
  strand: "thermal",
  prerequisites: ["average-energy-and-equipartition"],
  encompasses: [],
  intro: t(
    `Thermodynamics speaks of the energy, the pressure, the density of a system as if each had one value. Statistical mechanics says they only have averages: the real values flicker about them.

For everyday objects the flicker is far too small to notice, which is why thermodynamics works. For small systems it is large, and it is measurable.

Fluctuations make the sky blue, limit the most sensitive instruments, and once let Perrin count atoms by watching grains jiggle.`,
    `热力学谈论系统的能量、压强、密度时，仿佛每个量只有一个值。统计力学说它们只有平均值：真实的值在平均值附近闪动。

对日常物体，这种闪动小到无法察觉，所以热力学适用。对小系统，它很大，而且可以测量。

涨落使天空呈蓝色，限制了最灵敏的仪器，还曾让佩兰通过观察微粒的抖动来数原子。`,
  ),
  knowledgePoints: [energyFlucKP, numberFlucKP, springKP],
};

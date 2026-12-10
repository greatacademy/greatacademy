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

/** k is Coulomb's constant in N·m²/C², eps0 the permittivity of free space in F/m and mu0 the permeability of free space in T·m/A. */
const k = 8.99e9;
const eps0 = 8.85e-12;
const mu0 = 4 * Math.PI * 1e-7;
/** c is the speed of light in m/s, e the elementary charge in C and me the electron's mass in kg. */
const c = 3e8;
const e = 1.6e-19;
const me = 9.11e-31;
const cTex = "c = 3.00 \\times 10^{8}\\ \\mathrm{m/s}";
const eTex = "e = 1.6 \\times 10^{-19}\\ \\mathrm{C}";
const meTex = "m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}";
const kTex = "k = 8.99 \\times 10^{9}\\ \\mathrm{N \\cdot m^2/C^2}";
const eps0Tex = "\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}";
const mu0Tex = "\\mu_0 = 4\\pi \\times 10^{-7}\\ \\mathrm{T \\cdot m/A}";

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

/** svgOpen starts a hand-drawn figure `w` wide and `h` high. */
const svgOpen = (w: number, h: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" font-size="13" text-anchor="middle">`;
/** label writes text at (x, y) in a hand-drawn figure. */
const label = (x: number, y: number, text: string, anchor = "middle") =>
  `<text x="${x}" y="${y}" stroke="none" fill="currentColor" text-anchor="${anchor}">${text}</text>`;
/** deg converts degrees to radians. */
const deg = (d: number) => (d * Math.PI) / 180;
/** curve samples a function on [a, b] as graph points. */
const curve = (f: (x: number) => number, a: number, b: number, n = 60): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((b - a) * i) / n;
    return [x, f(x)] as [number, number];
  });

// The displacement current and Maxwell's equations in full

/** acFieldCases are the amplitude of an oscillating electric field, in V/m, and its frequency in kHz. */
const acFieldCases: readonly (readonly [number, number])[] = [
  [1000, 100],
  [500, 1000],
  [2000, 50],
  [100, 10000],
  [5000, 20],
  [300, 3000],
  [10000, 1],
  [50, 100000],
  [800, 500],
  [3000, 200],
  [20, 1000000],
  [150, 40000],
];

const displacementDensityKP: KnowledgePointDef = {
  id: "displacement-current-density",
  title: t("Displacement current density", "位移电流密度"),
  explanation: t(
    `Ampère's law $\\nabla \\times \\vec B = \\mu_0\\vec J$ cannot hold when charge piles up: the divergence of a curl is zero, but $\\nabla \\cdot \\vec J = -\\frac{\\partial \\rho}{\\partial t}$ is not. Maxwell repaired it with Gauss's law, $\\rho = \\varepsilon_0\\nabla \\cdot \\vec E$, adding the **displacement current density**

$$\\vec J_d = \\varepsilon_0\\frac{\\partial \\vec E}{\\partial t},\\qquad \\nabla \\times \\vec B = \\mu_0\\vec J + \\mu_0\\varepsilon_0\\frac{\\partial \\vec E}{\\partial t}.$$

For a field $E = E_0\\sin\\omega t$ the displacement current density has amplitude $\\varepsilon_0E_0\\omega$, with $\\omega = 2\\pi f$. It grows with frequency, which is why it matters most for fast fields and for light.

> **Watch out.** Use the angular frequency $\\omega = 2\\pi f$, not $f$, when differentiating $\\sin\\omega t$.`,
    `当电荷堆积时，安培定律 $\\nabla \\times \\vec B = \\mu_0\\vec J$ 不能成立：旋度的散度为零，而 $\\nabla \\cdot \\vec J = -\\frac{\\partial \\rho}{\\partial t}$ 不为零。麦克斯韦借助高斯定律 $\\rho = \\varepsilon_0\\nabla \\cdot \\vec E$ 修正了它，加入了**位移电流密度**

$$\\vec J_d = \\varepsilon_0\\frac{\\partial \\vec E}{\\partial t},\\qquad \\nabla \\times \\vec B = \\mu_0\\vec J + \\mu_0\\varepsilon_0\\frac{\\partial \\vec E}{\\partial t}.$$

对场 $E = E_0\\sin\\omega t$，位移电流密度的幅值为 $\\varepsilon_0E_0\\omega$，其中 $\\omega = 2\\pi f$。它随频率增大，所以对快速变化的场和光最重要。

> **注意。** 对 $\\sin\\omega t$ 求导时要用角频率 $\\omega = 2\\pi f$，不是 $f$。`,
  ),
  generate(rng) {
    const [E0, fk] = rng.cycle(acFieldCases);
    const w = 2 * Math.PI * fk * 1000;
    const J = eps0 * E0 * w;
    return ask(
      t(
        `The electric field in a region oscillates as $E = E_0\\sin\\omega t$ with amplitude $${E0}\\ \\mathrm{V/m}$ and frequency $${fk}\\ \\mathrm{kHz}$. What is the amplitude of the displacement current density, in A/m²? (${eps0Tex}.)`,
        `某区域的电场按 $E = E_0\\sin\\omega t$ 振荡，幅值 $${E0}\\ \\mathrm{V/m}$，频率 $${fk}\\ \\mathrm{kHz}$。位移电流密度的幅值是多少（A/m²）？（${eps0Tex}。）`,
      ),
      J,
      "A/m^2",
      [
        slip(
          eps0 * E0 * fk * 1000,
          t(
            "Differentiating $\\sin\\omega t$ brings out $\\omega = 2\\pi f$, not $f$.",
            "对 $\\sin\\omega t$ 求导得到 $\\omega = 2\\pi f$，不是 $f$。",
          ),
        ),
        slip(eps0 * E0 * 2 * Math.PI * fk, t("Convert kilohertz to hertz.", "要把千赫化为赫兹。")),
        slip(
          mu0 * eps0 * E0 * w,
          t(
            "$J_d = \\varepsilon_0\\frac{\\partial E}{\\partial t}$; the $\\mu_0$ belongs to the curl of $\\vec B$.",
            "$J_d = \\varepsilon_0\\frac{\\partial E}{\\partial t}$；$\\mu_0$ 属于 $\\vec B$ 的旋度方程。",
          ),
        ),
      ],
      t(
        `$\\frac{\\partial E}{\\partial t} = E_0\\omega\\cos\\omega t$, so the amplitude of $J_d = \\varepsilon_0\\frac{\\partial E}{\\partial t}$ is $\\varepsilon_0E_0\\omega$, with $\\omega = 2\\pi \\times ${s(fk * 1000)} \\approx ${s(w)}\\ \\mathrm{rad/s}$.

$$J_d = ${s(eps0)} \\times ${E0} \\times ${s(w)} \\approx ${sq(J, "A/m^2")}.$$

**Check.** Doubling the frequency at the same amplitude doubles $J_d$: fast fields have large displacement currents. ✓`,
        `$\\frac{\\partial E}{\\partial t} = E_0\\omega\\cos\\omega t$，所以 $J_d = \\varepsilon_0\\frac{\\partial E}{\\partial t}$ 的幅值为 $\\varepsilon_0E_0\\omega$，其中 $\\omega = 2\\pi \\times ${s(fk * 1000)} \\approx ${s(w)}\\ \\mathrm{rad/s}$。

$$J_d = ${s(eps0)} \\times ${E0} \\times ${s(w)} \\approx ${sq(J, "A/m^2")}.$$

**检验。** 幅值不变时频率加倍，$J_d$ 也加倍：快速变化的场有大的位移电流。✓`,
      ),
    );
  },
};

/** capacitorRateCases are a parallel-plate capacitor's plate area in cm², gap in mm, and the rate its voltage changes in kV/s. */
const capacitorRateCases: readonly (readonly [number, number, number])[] = [
  [100, 1, 500],
  [50, 0.5, 1000],
  [200, 2, 100],
  [400, 1, 50],
  [25, 0.2, 2000],
  [1000, 5, 300],
  [80, 0.4, 800],
  [150, 3, 10000],
  [300, 0.1, 20],
  [60, 1.5, 5000],
  [500, 2.5, 1500],
  [10, 0.05, 400],
];

const capacitorDisplacementKP: KnowledgePointDef = {
  id: "displacement-current-in-a-capacitor",
  title: t("The displacement current in a capacitor", "电容器中的位移电流"),
  explanation: t(
    `While a capacitor charges, no charge crosses the gap, yet Ampère's law must give the same field round the wire whichever surface spans the loop. Between parallel plates of area $A$ and gap $d$, $E = \\frac{V}{d}$, so the total displacement current is

$$I_d = \\varepsilon_0A\\frac{\\mathrm{d}E}{\\mathrm{d}t} = \\frac{\\varepsilon_0A}{d}\\frac{\\mathrm{d}V}{\\mathrm{d}t} = C\\frac{\\mathrm{d}V}{\\mathrm{d}t}.$$

That is exactly the conduction current $I = \\frac{\\mathrm{d}Q}{\\mathrm{d}t}$ in the leads: the current is continuous through the gap once the displacement current is counted. With it, Maxwell's equations are complete:

$$\\nabla \\cdot \\vec E = \\frac{\\rho}{\\varepsilon_0},\\quad \\nabla \\cdot \\vec B = 0,\\quad \\nabla \\times \\vec E = -\\frac{\\partial \\vec B}{\\partial t},\\quad \\nabla \\times \\vec B = \\mu_0\\vec J + \\mu_0\\varepsilon_0\\frac{\\partial \\vec E}{\\partial t}.$$

> **Watch out.** The field is $\\frac{V}{d}$: divide by the gap. And area in cm² must become m² before multiplying.`,
    `电容器充电时，没有电荷穿过间隙，但无论用哪个曲面张在回路上，安培定律都必须给出导线周围相同的场。在面积 $A$、间距 $d$ 的平行板之间 $E = \\frac{V}{d}$，所以总位移电流为

$$I_d = \\varepsilon_0A\\frac{\\mathrm{d}E}{\\mathrm{d}t} = \\frac{\\varepsilon_0A}{d}\\frac{\\mathrm{d}V}{\\mathrm{d}t} = C\\frac{\\mathrm{d}V}{\\mathrm{d}t}.$$

这正是引线中的传导电流 $I = \\frac{\\mathrm{d}Q}{\\mathrm{d}t}$：计入位移电流后，电流在间隙中也是连续的。有了它，麦克斯韦方程组就完整了：

$$\\nabla \\cdot \\vec E = \\frac{\\rho}{\\varepsilon_0},\\quad \\nabla \\cdot \\vec B = 0,\\quad \\nabla \\times \\vec E = -\\frac{\\partial \\vec B}{\\partial t},\\quad \\nabla \\times \\vec B = \\mu_0\\vec J + \\mu_0\\varepsilon_0\\frac{\\partial \\vec E}{\\partial t}.$$

> **注意。** 场是 $\\frac{V}{d}$：要除以间距。面积以 cm² 给出时，相乘前要化为 m²。`,
  ),
  generate(rng) {
    const [Acm, dmm, rate] = rng.cycle(capacitorRateCases);
    const A = Acm * 1e-4;
    const d = dmm / 1000;
    const C = (eps0 * A) / d;
    const I = C * rate * 1000;
    return ask(
      t(
        `A parallel-plate capacitor in air has plates of area $${Acm}\\ \\mathrm{cm^2}$ separated by $${dmm}\\ \\mathrm{mm}$. Its voltage rises at $${rate}\\ \\mathrm{kV/s}$. What is the displacement current between the plates, in µA? (${eps0Tex}.)`,
        `空气中一个平行板电容器的极板面积为 $${Acm}\\ \\mathrm{cm^2}$，间距 $${dmm}\\ \\mathrm{mm}$。它的电压以 $${rate}\\ \\mathrm{kV/s}$ 升高。两板之间的位移电流是多少（µA）？（${eps0Tex}。）`,
      ),
      I * 1e6,
      "µA",
      [
        slip(
          eps0 * A * rate * 1000 * 1e6,
          t("The field between the plates is $\\frac{V}{d}$: divide by the gap.", "两板间的场是 $\\frac{V}{d}$：要除以间距。"),
        ),
        slip(
          I * 1e10,
          t(
            "Convert cm² to m²: $1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$.",
            "要把 cm² 化为 m²：$1\\ \\mathrm{cm^2} = 10^{-4}\\ \\mathrm{m^2}$。",
          ),
        ),
        slip(I * 1e3, t("The rate is in kilovolts per second.", "变化率以千伏每秒为单位。")),
      ],
      t(
        `The capacitance is $C = \\frac{\\varepsilon_0A}{d} = \\frac{${s(eps0)} \\times ${s(A)}}{${s(d)}} \\approx ${s(C)}\\ \\mathrm{F}$, and $E = \\frac{V}{d}$ between the plates, so

$$I_d = \\varepsilon_0A\\frac{\\mathrm{d}E}{\\mathrm{d}t} = C\\frac{\\mathrm{d}V}{\\mathrm{d}t} = ${s(C)} \\times ${s(rate * 1000)} \\approx ${sq(I * 1e6, "µA")}.$$

**Check.** This equals the charging current $\\frac{\\mathrm{d}Q}{\\mathrm{d}t} = C\\frac{\\mathrm{d}V}{\\mathrm{d}t}$ in the wires, as continuity of current demands. ✓`,
        `电容 $C = \\frac{\\varepsilon_0A}{d} = \\frac{${s(eps0)} \\times ${s(A)}}{${s(d)}} \\approx ${s(C)}\\ \\mathrm{F}$，两板间 $E = \\frac{V}{d}$，所以

$$I_d = \\varepsilon_0A\\frac{\\mathrm{d}E}{\\mathrm{d}t} = C\\frac{\\mathrm{d}V}{\\mathrm{d}t} = ${s(C)} \\times ${s(rate * 1000)} \\approx ${sq(I * 1e6, "µA")}.$$

**检验。** 它等于导线中的充电电流 $\\frac{\\mathrm{d}Q}{\\mathrm{d}t} = C\\frac{\\mathrm{d}V}{\\mathrm{d}t}$，正如电流连续性所要求的。✓`,
      ),
    );
  },
};

/** ratioCases are a material (English and Chinese names, conductivity in S/m, relative permittivity) and a frequency in Hz. */
const ratioCases: readonly (readonly [string, string, number, number, number])[] = [
  ["sea water", "海水", 4, 80, 1e6],
  ["sea water", "海水", 4, 80, 1e10],
  ["copper", "铜", 6e7, 1, 1e9],
  ["dry soil", "干土", 1e-4, 4, 1e5],
  ["dry soil", "干土", 1e-4, 4, 1e8],
  ["fresh water", "淡水", 0.01, 80, 1e6],
  ["fresh water", "淡水", 0.01, 80, 1e9],
  ["silicon", "硅", 4e-4, 12, 1e7],
  ["wet soil", "湿土", 0.02, 25, 1e7],
  ["glass", "玻璃", 1e-12, 5, 50],
  ["muscle tissue", "肌肉组织", 0.7, 60, 1e8],
  ["graphite", "石墨", 7e4, 10, 1e12],
];

const conductionRatioKP: KnowledgePointDef = {
  id: "conduction-and-displacement-current",
  title: t("Conduction and displacement current", "传导电流与位移电流"),
  explanation: t(
    `In a material of conductivity $\\sigma$ and permittivity $\\varepsilon = \\varepsilon_r\\varepsilon_0$, an oscillating field $E_0\\sin\\omega t$ drives both a conduction current $J_c = \\sigma E$ and a displacement current $J_d = \\varepsilon\\frac{\\partial E}{\\partial t}$. Their amplitudes compare as

$$\\frac{J_c}{J_d} = \\frac{\\sigma}{\\varepsilon\\omega}.$$

When this ratio is much more than 1 the material acts as a **conductor** at that frequency; when it is much less, as an **insulator**. Sea water conducts radio waves of a megahertz but is closer to a dielectric for microwaves, which is why submarines need very low frequencies.

> **Watch out.** Use $\\varepsilon = \\varepsilon_r\\varepsilon_0$, not $\\varepsilon_0$ alone, and $\\omega = 2\\pi f$.`,
    `在电导率为 $\\sigma$、介电常量为 $\\varepsilon = \\varepsilon_r\\varepsilon_0$ 的材料中，振荡场 $E_0\\sin\\omega t$ 同时驱动传导电流 $J_c = \\sigma E$ 和位移电流 $J_d = \\varepsilon\\frac{\\partial E}{\\partial t}$。两者的幅值之比为

$$\\frac{J_c}{J_d} = \\frac{\\sigma}{\\varepsilon\\omega}.$$

这个比值远大于 1 时，材料在该频率下表现为**导体**；远小于 1 时表现为**绝缘体**。海水对一兆赫的无线电波是导体，对微波却更接近电介质，所以潜艇要用很低的频率通信。

> **注意。** 要用 $\\varepsilon = \\varepsilon_r\\varepsilon_0$，不能只用 $\\varepsilon_0$；并且 $\\omega = 2\\pi f$。`,
  ),
  generate(rng) {
    const [en, zh, sigma, er, f] = rng.cycle(ratioCases);
    const w = 2 * Math.PI * f;
    const ratio = sigma / (er * eps0 * w);
    return ask(
      t(
        `${en[0]?.toUpperCase()}${en.slice(1)} has conductivity $${s(sigma)}\\ \\mathrm{S/m}$ and relative permittivity $${er}$. For a field oscillating at $${s(f)}\\ \\mathrm{Hz}$, what is the ratio of the conduction current to the displacement current? (${eps0Tex}.)`,
        `${zh}的电导率为 $${s(sigma)}\\ \\mathrm{S/m}$，相对介电常量为 $${er}$。对频率为 $${s(f)}\\ \\mathrm{Hz}$ 的振荡场，传导电流与位移电流之比是多少？（${eps0Tex}。）`,
      ),
      ratio,
      "",
      [
        slip(
          sigma / (eps0 * w),
          t("The permittivity of the material is $\\varepsilon_r\\varepsilon_0$.", "材料的介电常量是 $\\varepsilon_r\\varepsilon_0$。"),
        ),
        slip(sigma / (er * eps0 * f), t("Use $\\omega = 2\\pi f$.", "要用 $\\omega = 2\\pi f$。")),
        slip(
          1 / ratio,
          t(
            "The ratio asked is conduction over displacement, $\\frac{\\sigma}{\\varepsilon\\omega}$.",
            "所求的是传导电流比位移电流，即 $\\frac{\\sigma}{\\varepsilon\\omega}$。",
          ),
        ),
      ],
      t(
        `$J_c = \\sigma E_0$ and $J_d = \\varepsilon\\omega E_0$ in amplitude, so

$$\\frac{J_c}{J_d} = \\frac{\\sigma}{\\varepsilon_r\\varepsilon_0\\omega} = \\frac{${s(sigma)}}{${er} \\times ${s(eps0)} \\times 2\\pi \\times ${s(f)}} \\approx ${s(ratio)}.$$

At this frequency the ${en} behaves as ${ratio > 1 ? "a conductor" : "an insulator"}.

**Check.** The ratio falls as $\\frac{1}{f}$: every material looks less conducting at higher frequencies. ✓`,
        `幅值上 $J_c = \\sigma E_0$，$J_d = \\varepsilon\\omega E_0$，所以

$$\\frac{J_c}{J_d} = \\frac{\\sigma}{\\varepsilon_r\\varepsilon_0\\omega} = \\frac{${s(sigma)}}{${er} \\times ${s(eps0)} \\times 2\\pi \\times ${s(f)}} \\approx ${s(ratio)}.$$

在这个频率下${zh}表现为${ratio > 1 ? "导体" : "绝缘体"}。

**检验。** 比值按 $\\frac{1}{f}$ 减小：频率越高，任何材料看起来都越不导电。✓`,
      ),
    );
  },
};

/** maxwellsEquationsInFull is the topic of the displacement current, which completes Maxwell's equations. */
export const maxwellsEquationsInFull: TopicDef = {
  id: "displacement-current-and-maxwells-equations",
  title: t("The displacement current and Maxwell's equations", "位移电流与麦克斯韦方程组"),
  summary: t(
    "Why Ampère's law needs ε₀∂E/∂t, the displacement current in a capacitor, and conduction against displacement current in matter.",
    "安培定律为何需要 ε₀∂E/∂t、电容器中的位移电流，以及物质中传导电流与位移电流的比较。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["maxwells-equations", "faradays-law-in-differential-form"],
  encompasses: [],
  intro: t(
    `By the middle of the nineteenth century three of the four field equations were known. The fourth, Ampère's law, contradicted charge conservation whenever charge built up anywhere.

Maxwell's fix was a single term: a changing electric field acts as a current. It is tiny for slow fields and for everyday currents, which is why nobody had noticed it.

But it makes the equations consistent, and, together with Faraday's law, it lets changing electric and magnetic fields sustain each other: light.`,
    `到十九世纪中叶，四个场方程中已知三个。第四个，即安培定律，在任何地方有电荷积累时都与电荷守恒相矛盾。

麦克斯韦的修正只是一项：变化的电场起电流的作用。对缓慢变化的场和日常电流，它非常小，所以没人注意到它。

但它使方程组自洽，并且与法拉第定律一起，让变化的电场和磁场相互维持：这就是光。`,
  ),
  knowledgePoints: [displacementDensityKP, capacitorDisplacementKP, conductionRatioKP],
};

// Boundary conditions in electrodynamics

/** normalJumpCases are the normal component of E just above and just below a surface, in kV/m, both measured along the same upward normal. */
const normalJumpCases: readonly (readonly [number, number])[] = [
  [50, 20],
  [100, -100],
  [30, 0],
  [10, 40],
  [-20, -80],
  [200, 50],
  [5, -15],
  [0, 60],
  [75, 25],
  [-40, 10],
  [300, 100],
  [12, -6],
];

const normalJumpKP: KnowledgePointDef = {
  id: "surface-charge-from-a-jump-in-e",
  title: t("Surface charge from a jump in E", "由 E 的跃变求面电荷"),
  explanation: t(
    `Maxwell's equations in integral form, applied to a thin pillbox or a thin loop straddling a surface, give four boundary conditions. Writing $1$ for above and $2$ for below, with $\\hat n$ pointing from $2$ to $1$:

$$E_1^\\perp - E_2^\\perp = \\frac{\\sigma}{\\varepsilon_0},\\qquad B_1^\\perp - B_2^\\perp = 0,$$

$$\\vec E_1^\\parallel - \\vec E_2^\\parallel = 0,\\qquad \\vec B_1^\\parallel - \\vec B_2^\\parallel = \\mu_0\\vec K \\times \\hat n.$$

They hold even when the fields change in time: the time-derivative terms vanish as the pillbox or loop is flattened. A surface charge makes the normal component of $\\vec E$ jump by $\\frac{\\sigma}{\\varepsilon_0}$.

> **Watch out.** Both components are measured along the **same** normal. A field pointing down below the surface counts as negative.`,
    `把积分形式的麦克斯韦方程组用于跨过曲面的薄扁盒或细回路，得到四个边界条件。用 $1$ 表示上方、$2$ 表示下方，$\\hat n$ 从 $2$ 指向 $1$：

$$E_1^\\perp - E_2^\\perp = \\frac{\\sigma}{\\varepsilon_0},\\qquad B_1^\\perp - B_2^\\perp = 0,$$

$$\\vec E_1^\\parallel - \\vec E_2^\\parallel = 0,\\qquad \\vec B_1^\\parallel - \\vec B_2^\\parallel = \\mu_0\\vec K \\times \\hat n.$$

即使场随时间变化，它们也成立：扁盒或回路压扁时，含时间导数的项消失。面电荷使 $\\vec E$ 的法向分量跃变 $\\frac{\\sigma}{\\varepsilon_0}$。

> **注意。** 两个分量都沿**同一**法线计量。表面下方向下的场记为负。`,
  ),
  generate(rng) {
    const [E1, E2] = rng.cycle(normalJumpCases);
    const sigma = eps0 * (E1 - E2) * 1000;
    return ask(
      t(
        `Just above a charged surface the normal component of the electric field is $${E1}\\ \\mathrm{kV/m}$; just below it is $${E2}\\ \\mathrm{kV/m}$, both measured along the upward normal. What is the surface charge density, in nC/m²? (${eps0Tex}.)`,
        `某带电曲面正上方电场的法向分量为 $${E1}\\ \\mathrm{kV/m}$，正下方为 $${E2}\\ \\mathrm{kV/m}$，都沿向上的法线计量。面电荷密度是多少（nC/m²）？（${eps0Tex}。）`,
      ),
      sigma * 1e9,
      "nC/m^2",
      [
        slip(
          eps0 * (E1 + E2) * 1000 * 1e9,
          t(
            "The charge sets the **jump**, $E_1^\\perp - E_2^\\perp$, not the sum.",
            "电荷决定的是**跃变** $E_1^\\perp - E_2^\\perp$，不是和。",
          ),
        ),
        slip(-sigma * 1e9, t("Subtract the field below from the field above.", "要用上方的场减去下方的场。")),
        slip(
          eps0 * (E1 - E2) * 1e9,
          t("Convert kV/m to V/m before multiplying by $\\varepsilon_0$.", "乘以 $\\varepsilon_0$ 之前要把 kV/m 化为 V/m。"),
        ),
      ],
      t(
        `A thin pillbox across the surface encloses charge $\\sigma A$, and Gauss's law gives $(E_1^\\perp - E_2^\\perp)A = \\frac{\\sigma A}{\\varepsilon_0}$. So

$$\\sigma = \\varepsilon_0\\left(E_1^\\perp - E_2^\\perp\\right) = ${s(eps0)} \\times (${s(E1 * 1000)} - (${s(E2 * 1000)})) \\approx ${sq(sigma * 1e9, "nC/m^2")}.$$

**Check.** ${E1 - E2 > 0 ? "The field grows going up through the surface, so the surface sends field out: it is positive." : "The field falls going up through the surface, so field lines end there: it is negative."} ✓`,
        `穿过曲面的薄扁盒包围电荷 $\\sigma A$，高斯定律给出 $(E_1^\\perp - E_2^\\perp)A = \\frac{\\sigma A}{\\varepsilon_0}$。所以

$$\\sigma = \\varepsilon_0\\left(E_1^\\perp - E_2^\\perp\\right) = ${s(eps0)} \\times (${s(E1 * 1000)} - (${s(E2 * 1000)})) \\approx ${sq(sigma * 1e9, "nC/m^2")}.$$

**检验。** ${E1 - E2 > 0 ? "向上穿过曲面时场增大，曲面向外发出电场线：带正电。" : "向上穿过曲面时场减小，电场线终止于此：带负电。"}✓`,
      ),
    );
  },
};

/** tangentialJumpCases are the tangential component of B just above and just below a surface, in mT, measured along the same direction. */
const tangentialJumpCases: readonly (readonly [number, number])[] = [
  [2, -2],
  [5, 1],
  [0.5, 0],
  [10, 4],
  [-1, -3],
  [3, -1],
  [0, -0.8],
  [20, 12],
  [1.2, 0.2],
  [8, -8],
  [0.3, -0.1],
  [15, 5],
];

const tangentialJumpKP: KnowledgePointDef = {
  id: "surface-current-from-a-jump-in-b",
  title: t("Surface current from a jump in B", "由 B 的跃变求面电流"),
  explanation: t(
    `A thin rectangular loop straddling a surface, with its long sides parallel to it, encloses only the surface current crossing it. Ampère–Maxwell's law then gives

$$B_1^\\parallel - B_2^\\parallel = \\mu_0K$$

for the component of $\\vec B$ parallel to the surface and perpendicular to $\\vec K$. The normal component of $\\vec B$ never jumps, since $\\nabla \\cdot \\vec B = 0$.

At the surface of a perfect conductor the fields inside are zero, so the tangential $\\vec B$ just outside fixes the surface current: $K = \\frac{B^\\parallel}{\\mu_0}$. This is how a wave reflecting from a metal drives currents in it.

> **Watch out.** The jump is $\\mu_0K$, so $K = \\frac{\\Delta B}{\\mu_0}$: divide by $\\mu_0$. And measure both sides along the same direction.`,
    `一个跨过曲面、长边与曲面平行的细矩形回路，只包围穿过它的面电流。安培–麦克斯韦定律于是给出

$$B_1^\\parallel - B_2^\\parallel = \\mu_0K,$$

其中是 $\\vec B$ 平行于曲面、垂直于 $\\vec K$ 的分量。$\\vec B$ 的法向分量从不跃变，因为 $\\nabla \\cdot \\vec B = 0$。

在理想导体表面，内部的场为零，所以表面外侧的切向 $\\vec B$ 决定面电流：$K = \\frac{B^\\parallel}{\\mu_0}$。电磁波从金属反射时，正是这样在金属中驱动电流的。

> **注意。** 跃变是 $\\mu_0K$，所以 $K = \\frac{\\Delta B}{\\mu_0}$：要除以 $\\mu_0$。两侧都要沿同一方向计量。`,
  ),
  generate(rng) {
    const [B1, B2] = rng.cycle(tangentialJumpCases);
    const K = (B1 - B2) / 1000 / mu0;
    return ask(
      t(
        `Just above a current-carrying sheet the tangential magnetic field is $${B1}\\ \\mathrm{mT}$; just below it is $${B2}\\ \\mathrm{mT}$, measured along the same direction, perpendicular to the current. What is the size of the surface current density, in A/m? (${mu0Tex}.)`,
        `某载流薄层正上方的切向磁场为 $${B1}\\ \\mathrm{mT}$，正下方为 $${B2}\\ \\mathrm{mT}$，沿同一方向计量，且垂直于电流。面电流密度的大小是多少（A/m）？（${mu0Tex}。）`,
      ),
      Math.abs(K),
      "A/m",
      [
        ...(B1 !== 0 && B2 !== 0
          ? [
              slip(
                Math.abs((B1 + B2) / 1000 / mu0),
                t("The current sets the **jump** in $B^\\parallel$, not the sum.", "电流决定的是 $B^\\parallel$ 的**跃变**，不是和。"),
              ),
            ]
          : []),
        slip(
          Math.abs(((B1 - B2) / 1000) * mu0),
          t("$K = \\frac{\\Delta B}{\\mu_0}$: divide by $\\mu_0$.", "$K = \\frac{\\Delta B}{\\mu_0}$：要除以 $\\mu_0$。"),
        ),
        slip(
          Math.abs(K) / 2,
          t(
            "$\\frac{\\mu_0K}{2}$ is the field on each side of a lone sheet; the jump across it is $\\mu_0K$.",
            "$\\frac{\\mu_0K}{2}$ 是孤立薄层每一侧的场；跨过它的跃变是 $\\mu_0K$。",
          ),
        ),
      ],
      t(
        `A thin loop across the sheet gives $B_1^\\parallel - B_2^\\parallel = \\mu_0K$, so

$$K = \\frac{|B_1^\\parallel - B_2^\\parallel|}{\\mu_0} = \\frac{${s(Math.abs(B1 - B2) / 1000)}}{4\\pi \\times 10^{-7}} \\approx ${sq(Math.abs(K), "A/m")}.$$

**Check.** A lone sheet with this current gives $\\pm\\frac{\\mu_0K}{2}$ on its two sides; any field added from elsewhere is the same on both sides and leaves the jump unchanged. ✓`,
        `跨过薄层的细回路给出 $B_1^\\parallel - B_2^\\parallel = \\mu_0K$，所以

$$K = \\frac{|B_1^\\parallel - B_2^\\parallel|}{\\mu_0} = \\frac{${s(Math.abs(B1 - B2) / 1000)}}{4\\pi \\times 10^{-7}} \\approx ${sq(Math.abs(K), "A/m")}.$$

**检验。** 承载这个电流的孤立薄层在两侧给出 $\\pm\\frac{\\mu_0K}{2}$；从别处叠加的场在两侧相同，不改变跃变。✓`,
      ),
    );
  },
};

/** dielectricFieldCases are a field in kV/m at an angle in degrees from the normal in a medium of relative permittivity εr1, crossing into εr2. */
const dielectricFieldCases: readonly (readonly [number, number, number, number])[] = [
  [10, 30, 1, 4],
  [5, 60, 2, 1],
  [20, 0, 1, 5],
  [8, 45, 3, 1.5],
  [12, 85, 1, 6],
  [3, 20, 1, 2],
  [15, 70, 5, 1],
  [6, 10, 2.5, 10],
  [25, 50, 1, 3],
  [4, 0, 8, 2],
  [9, 35, 4, 1],
  [30, 80, 1, 2],
];

const dielectricFieldKP: KnowledgePointDef = {
  id: "field-across-a-dielectric-boundary",
  title: t("The field across a dielectric boundary", "跨越介质界面的场"),
  explanation: t(
    `Between two linear dielectrics with no free surface charge, the boundary conditions read

$$E_1^\\parallel = E_2^\\parallel,\\qquad \\varepsilon_1E_1^\\perp = \\varepsilon_2E_2^\\perp.$$

So to cross the boundary, split $\\vec E_1$ into its parts along the surface and along the normal: keep the first, scale the second by $\\frac{\\varepsilon_1}{\\varepsilon_2}$, and recombine:

$$E_2 = \\sqrt{\\left(E_1\\sin\\theta_1\\right)^2 + \\left(\\frac{\\varepsilon_1}{\\varepsilon_2}E_1\\cos\\theta_1\\right)^2},$$

with $\\theta_1$ measured from the normal. A field along the surface passes unchanged; a field along the normal is reduced by the full ratio.

> **Watch out.** It is $D^\\perp = \\varepsilon E^\\perp$ that carries across, so $E^\\perp$ is **smaller** on the side with the larger permittivity.`,
    `在两种线性电介质之间，若没有自由面电荷，边界条件为

$$E_1^\\parallel = E_2^\\parallel,\\qquad \\varepsilon_1E_1^\\perp = \\varepsilon_2E_2^\\perp.$$

所以要越过界面，就把 $\\vec E_1$ 分解为沿表面和沿法线的部分：前者保持不变，后者乘以 $\\frac{\\varepsilon_1}{\\varepsilon_2}$，再合成：

$$E_2 = \\sqrt{\\left(E_1\\sin\\theta_1\\right)^2 + \\left(\\frac{\\varepsilon_1}{\\varepsilon_2}E_1\\cos\\theta_1\\right)^2},$$

其中 $\\theta_1$ 从法线量起。沿表面的场不变地通过；沿法线的场按整个比值减小。

> **注意。** 保持连续的是 $D^\\perp = \\varepsilon E^\\perp$，所以介电常量较大的一侧 $E^\\perp$ **较小**。`,
  ),
  generate(rng) {
    const [E1, th, e1, e2] = rng.cycle(dielectricFieldCases);
    const par = E1 * Math.sin(deg(th));
    const perp = E1 * Math.cos(deg(th));
    const E2 = Math.hypot(par, (e1 / e2) * perp);
    return ask(
      t(
        `An electric field of $${E1}\\ \\mathrm{kV/m}$ in a medium of relative permittivity $${e1}$ meets a flat boundary at $${th}°$ from the normal. Beyond it lies a medium of relative permittivity $${e2}$, and there is no free charge on the boundary. What is the size of the field just across it, in kV/m?`,
        `相对介电常量为 $${e1}$ 的介质中，$${E1}\\ \\mathrm{kV/m}$ 的电场以与法线成 $${th}°$ 的方向到达平直界面。界面另一侧是相对介电常量为 $${e2}$ 的介质，界面上没有自由电荷。界面另一侧紧邻处场的大小是多少（kV/m）？`,
      ),
      E2,
      "kV/m",
      [
        slip(
          Math.hypot(par, (e2 / e1) * perp),
          t(
            "$\\varepsilon_1E_1^\\perp = \\varepsilon_2E_2^\\perp$, so $E_2^\\perp = \\frac{\\varepsilon_1}{\\varepsilon_2}E_1^\\perp$.",
            "$\\varepsilon_1E_1^\\perp = \\varepsilon_2E_2^\\perp$，所以 $E_2^\\perp = \\frac{\\varepsilon_1}{\\varepsilon_2}E_1^\\perp$。",
          ),
        ),
        slip(
          E1,
          t(
            "Only the tangential part of $\\vec E$ is continuous; the normal part changes.",
            "只有 $\\vec E$ 的切向部分连续；法向部分会改变。",
          ),
        ),
        slip(
          E1 * (e1 / e2),
          t("Only the normal part is scaled; the part along the surface stays.", "只有法向部分要乘以比值；沿表面的部分不变。"),
        ),
      ],
      t(
        `Along the surface: $E^\\parallel = ${E1}\\sin ${th}° \\approx ${s(par)}\\ \\mathrm{kV/m}$ on both sides. Along the normal: $E_1^\\perp = ${E1}\\cos ${th}° \\approx ${s(perp)}\\ \\mathrm{kV/m}$, and $E_2^\\perp = \\frac{${e1}}{${e2}} \\times ${s(perp)} \\approx ${s((e1 / e2) * perp)}\\ \\mathrm{kV/m}$.

$$E_2 = \\sqrt{(${s(par)})^2 + (${s((e1 / e2) * perp)})^2} \\approx ${sq(E2, "kV/m")}.$$

**Check.** ${e2 > e1 ? "Entering the medium of larger permittivity, the field is weakened, but no further than its tangential part." : "Entering the medium of smaller permittivity, the normal part grows, so the field is no weaker than before."} ✓`,
        `沿表面：两侧 $E^\\parallel = ${E1}\\sin ${th}° \\approx ${s(par)}\\ \\mathrm{kV/m}$。沿法线：$E_1^\\perp = ${E1}\\cos ${th}° \\approx ${s(perp)}\\ \\mathrm{kV/m}$，$E_2^\\perp = \\frac{${e1}}{${e2}} \\times ${s(perp)} \\approx ${s((e1 / e2) * perp)}\\ \\mathrm{kV/m}$。

$$E_2 = \\sqrt{(${s(par)})^2 + (${s((e1 / e2) * perp)})^2} \\approx ${sq(E2, "kV/m")}.$$

**检验。** ${e2 > e1 ? "进入介电常量较大的介质，场减弱，但不低于其切向部分。" : "进入介电常量较小的介质，法向部分增大，所以场不比原来弱。"}✓`,
      ),
    );
  },
};

/** boundaryConditions is the topic of the boundary conditions on E and B at surfaces, in electrodynamics. */
export const boundaryConditions: TopicDef = {
  id: "boundary-conditions-in-electrodynamics",
  title: t("Boundary conditions in electrodynamics", "电动力学中的边界条件"),
  summary: t(
    "The four boundary conditions from Maxwell's equations: surface charge and the jump in E, surface current and the jump in B, fields across dielectrics.",
    "由麦克斯韦方程组得到的四个边界条件：面电荷与 E 的跃变、面电流与 B 的跃变、跨越电介质的场。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: [
    "displacement-current-and-maxwells-equations",
    "displacement-field-and-linear-dielectrics",
    "h-field-and-linear-magnetic-materials",
  ],
  encompasses: [],
  intro: t(
    `Fields can change abruptly at a surface: at a charged sheet, at a current sheet, at the face of a dielectric or a metal. Maxwell's equations in integral form say exactly how.

Two conditions concern the normal components, from the divergence equations; two concern the tangential components, from the curl equations. They are the same in statics and in electrodynamics.

These conditions are the rules at every interface where waves reflect and refract, and at the walls of every waveguide.`,
    `场在曲面上可能突然变化：在带电薄层、电流薄层、电介质或金属的表面上。积分形式的麦克斯韦方程组精确地说明了如何变化。

两个条件涉及法向分量，来自散度方程；两个涉及切向分量，来自旋度方程。它们在静场和电动力学中都相同。

这些条件是电磁波反射和折射的每个界面上的规则，也是每个波导管壁上的规则。`,
  ),
  knowledgePoints: [normalJumpKP, tangentialJumpKP, dielectricFieldKP],
};

// The Poynting theorem and energy flow

/** poyntingCases are an electric field in V/m and a magnetic field in µT, with the angle between them in degrees. */
const poyntingCases: readonly (readonly [number, number, number])[] = [
  [300, 1, 90],
  [1000, 5, 90],
  [50, 0.2, 30],
  [600, 2, 90],
  [2000, 10, 60],
  [150, 0.5, 90],
  [800, 4, 45],
  [30, 0.1, 90],
  [5000, 20, 90],
  [400, 3, 120],
  [100, 0.4, 90],
  [1200, 6, 75],
];

const poyntingVectorKP: KnowledgePointDef = {
  id: "the-poynting-vector",
  title: t("The Poynting vector", "坡印亭矢量"),
  explanation: t(
    `The energy per unit volume in the fields is $u = \\frac{\\varepsilon_0}{2}E^2 + \\frac{B^2}{2\\mu_0}$. From Maxwell's equations one can show **Poynting's theorem**:

$$\\frac{\\partial u}{\\partial t} = -\\nabla \\cdot \\vec S - \\vec J \\cdot \\vec E,\\qquad \\vec S = \\frac{1}{\\mu_0}\\vec E \\times \\vec B.$$

Field energy in a region falls as it flows out through the boundary, at a rate given by the flux of the **Poynting vector** $\\vec S$, and as the fields do work on the charges, $\\vec J \\cdot \\vec E$ per unit volume. $\\vec S$ is the energy crossing unit area per unit time, in W/m², and points along $\\vec E \\times \\vec B$.

> **Watch out.** $S = \\frac{EB\\sin\\theta}{\\mu_0}$, with $\\theta$ the angle between $\\vec E$ and $\\vec B$; it is not $\\mu_0EB$.`,
    `场中单位体积的能量为 $u = \\frac{\\varepsilon_0}{2}E^2 + \\frac{B^2}{2\\mu_0}$。由麦克斯韦方程组可以证明**坡印亭定理**：

$$\\frac{\\partial u}{\\partial t} = -\\nabla \\cdot \\vec S - \\vec J \\cdot \\vec E,\\qquad \\vec S = \\frac{1}{\\mu_0}\\vec E \\times \\vec B.$$

一个区域内的场能减少，一是因为能量从边界流出，速率由**坡印亭矢量** $\\vec S$ 的通量给出；二是因为场对电荷做功，单位体积为 $\\vec J \\cdot \\vec E$。$\\vec S$ 是单位时间穿过单位面积的能量，单位 W/m²，方向沿 $\\vec E \\times \\vec B$。

> **注意。** $S = \\frac{EB\\sin\\theta}{\\mu_0}$，$\\theta$ 是 $\\vec E$ 与 $\\vec B$ 的夹角；不是 $\\mu_0EB$。`,
  ),
  generate(rng) {
    const [E, BuT, th] = rng.cycle(poyntingCases);
    const B = BuT * 1e-6;
    const S = (E * B * Math.sin(deg(th))) / mu0;
    return ask(
      t(
        `At a point the electric field is $${E}\\ \\mathrm{V/m}$ and the magnetic field is $${BuT}\\ \\mathrm{\\mu T}$, at $${th}°$ to each other. What is the size of the Poynting vector, in W/m²? (${mu0Tex}.)`,
        `某点电场为 $${E}\\ \\mathrm{V/m}$，磁场为 $${BuT}\\ \\mathrm{\\mu T}$，两者夹角 $${th}°$。坡印亭矢量的大小是多少（W/m²）？（${mu0Tex}。）`,
      ),
      S,
      "W/m^2",
      [
        slip(
          E * B * Math.sin(deg(th)) * mu0,
          t(
            "$\\vec S = \\frac{1}{\\mu_0}\\vec E \\times \\vec B$: divide by $\\mu_0$.",
            "$\\vec S = \\frac{1}{\\mu_0}\\vec E \\times \\vec B$：要除以 $\\mu_0$。",
          ),
        ),
        ...(th !== 90
          ? [slip(Math.abs((E * B * Math.cos(deg(th))) / mu0), t("A cross product takes $\\sin\\theta$.", "叉积取 $\\sin\\theta$。"))]
          : []),
        slip(S * 1e6, t("Convert microtesla to tesla.", "要把微特斯拉化为特斯拉。")),
      ],
      t(
        `$$S = \\frac{EB\\sin\\theta}{\\mu_0} = \\frac{${E} \\times ${s(B)} \\times \\sin ${th}°}{4\\pi \\times 10^{-7}} \\approx ${sq(S, "W/m^2")}.$$

It points perpendicular to both $\\vec E$ and $\\vec B$, along $\\vec E \\times \\vec B$.

**Check.** $\\frac{\\mathrm{V}}{\\mathrm{m}} \\cdot \\mathrm{T} \\cdot \\frac{\\mathrm{A}}{\\mathrm{T \\cdot m}} = \\frac{\\mathrm{V \\cdot A}}{\\mathrm{m^2}} = \\mathrm{W/m^2}$. ✓`,
        `$$S = \\frac{EB\\sin\\theta}{\\mu_0} = \\frac{${E} \\times ${s(B)} \\times \\sin ${th}°}{4\\pi \\times 10^{-7}} \\approx ${sq(S, "W/m^2")}.$$

它同时垂直于 $\\vec E$ 和 $\\vec B$，沿 $\\vec E \\times \\vec B$ 方向。

**检验。** $\\frac{\\mathrm{V}}{\\mathrm{m}} \\cdot \\mathrm{T} \\cdot \\frac{\\mathrm{A}}{\\mathrm{T \\cdot m}} = \\frac{\\mathrm{V \\cdot A}}{\\mathrm{m^2}} = \\mathrm{W/m^2}$。✓`,
      ),
    );
  },
};

const wireFlowFigure = fig(
  `${svgOpen(320, 190)}<rect x="40" y="70" width="240" height="30" rx="4"/><path d="M28 70 v30 M23 70 h10 M23 100 h10"/>${label(20, 89, "2a", "end")}<path d="M290 85 h20 m-8 -5 l8 5 l-8 5" />${label(300, 76, "I")}${[
    80, 140, 200, 260,
  ]
    .map((x) => `<path d="M${x} 20 v40 m-5 -8 l5 8 l5 -8"/><path d="M${x} 150 v-40 m-5 8 l5 -8 l5 8"/>`)
    .join(
      "",
    )}${label(170, 40, "S")}${label(170, 140, "S")}<path d="M92 63 h36 m-8 -4 l8 4 l-8 4"/>${label(110, 57, "E")}<path d="M40 165 h240 M40 159 v12 M280 159 v12"/>${label(160, 183, "L")}</svg>`,
  "A straight wire carrying current I, with the electric field E along it and the Poynting vector S pointing radially inward into the wire from all sides.",
  "一根通有电流 I 的直导线，电场 E 沿导线方向，坡印亭矢量 S 从四周沿径向指向导线内部。",
);

/** wireFlowCases are a wire's voltage drop in V, current in A, radius in mm and length in m. */
const wireFlowCases: readonly (readonly [number, number, number, number])[] = [
  [10, 5, 1, 2],
  [2, 20, 2, 10],
  [0.5, 10, 0.5, 1],
  [12, 1, 0.2, 0.5],
  [120, 3, 1.5, 50],
  [5, 50, 4, 20],
  [1, 2, 0.1, 0.3],
  [24, 8, 1, 5],
  [3, 15, 2.5, 4],
  [230, 10, 2, 100],
  [0.2, 30, 3, 1],
  [9, 0.5, 0.25, 0.8],
];

const wireFlowKP: KnowledgePointDef = {
  id: "energy-flow-into-a-resistor",
  title: t("Energy flow into a resistor", "流入电阻的能量"),
  explanation: t(
    `Where does the energy dissipated in a wire come from? Not along the wire, but in from the space around it. Inside a wire of length $L$ and radius $a$ with a voltage drop $V$, the electric field along it is $E = \\frac{V}{L}$; at its surface the magnetic field circles it, $B = \\frac{\\mu_0I}{2\\pi a}$. So $\\vec S = \\frac{1}{\\mu_0}\\vec E \\times \\vec B$ points radially **inward**, with

$$S = \\frac{EB}{\\mu_0} = \\frac{V}{L}\\cdot\\frac{I}{2\\pi a}.$$

Over the side of the wire, area $2\\pi aL$, the energy flowing in per second is $VI$: exactly the Joule heating, as Poynting's theorem demands.

{{figure 0}}

> **Watch out.** The energy enters through the **side** of the wire, area $2\\pi aL$, not through its cross-section $\\pi a^2$.`,
    `导线中耗散的能量从哪里来？不是沿着导线，而是从周围的空间流进来。在长 $L$、半径 $a$、电压降为 $V$ 的导线内，沿导线的电场为 $E = \\frac{V}{L}$；在其表面，磁场绕导线环绕，$B = \\frac{\\mu_0I}{2\\pi a}$。所以 $\\vec S = \\frac{1}{\\mu_0}\\vec E \\times \\vec B$ 沿径向**向内**，

$$S = \\frac{EB}{\\mu_0} = \\frac{V}{L}\\cdot\\frac{I}{2\\pi a}.$$

在导线侧面，面积 $2\\pi aL$ 上，每秒流入的能量为 $VI$：正是焦耳热，与坡印亭定理的要求一致。

{{figure 0}}

> **注意。** 能量从导线的**侧面**进入，面积为 $2\\pi aL$，不是从截面 $\\pi a^2$ 进入。`,
  ),
  figures: [wireFlowFigure],
  generate(rng) {
    const [V, I, amm, L] = rng.cycle(wireFlowCases);
    const a = amm / 1000;
    const S = (V / L) * (I / (2 * Math.PI * a));
    return ask(
      t(
        `A wire $${L}\\ \\mathrm{m}$ long and of radius $${amm}\\ \\mathrm{mm}$ carries a steady current of $${I}\\ \\mathrm{A}$ with a voltage drop of $${V}\\ \\mathrm{V}$ along it. What is the size of the Poynting vector at its surface, in W/m²?`,
        `一根长 $${L}\\ \\mathrm{m}$、半径 $${amm}\\ \\mathrm{mm}$ 的导线通有 $${I}\\ \\mathrm{A}$ 的稳恒电流，沿线电压降为 $${V}\\ \\mathrm{V}$。其表面坡印亭矢量的大小是多少（W/m²）？`,
      ),
      S,
      "W/m^2",
      [
        slip(
          (V * I) / (Math.PI * a * a),
          t("The energy flows in through the side, area $2\\pi aL$, not the cross-section.", "能量从侧面流入，面积 $2\\pi aL$，不是截面。"),
        ),
        slip(
          (V / L) * (I / a),
          t("At the surface $B = \\frac{\\mu_0I}{2\\pi a}$: keep the $2\\pi$.", "表面处 $B = \\frac{\\mu_0I}{2\\pi a}$：要保留 $2\\pi$。"),
        ),
        slip(S / 1000, t("Convert millimetres to metres.", "要把毫米化为米。")),
      ],
      t(
        `At the surface $E = \\frac{V}{L} = ${s(V / L)}\\ \\mathrm{V/m}$ along the wire and $B = \\frac{\\mu_0I}{2\\pi a}$ round it, so

$$S = \\frac{EB}{\\mu_0} = \\frac{V}{L}\\cdot\\frac{I}{2\\pi a} = ${s(V / L)} \\times \\frac{${I}}{2\\pi \\times ${s(a)}} \\approx ${sq(S, "W/m^2")},$$

pointing into the wire.

**Check.** Times the side area $2\\pi aL$ this gives $${s(S * 2 * Math.PI * a * L)}\\ \\mathrm{W}$, equal to $VI = ${s(V * I)}\\ \\mathrm{W}$. ✓`,
        `在表面，沿导线 $E = \\frac{V}{L} = ${s(V / L)}\\ \\mathrm{V/m}$，绕导线 $B = \\frac{\\mu_0I}{2\\pi a}$，所以

$$S = \\frac{EB}{\\mu_0} = \\frac{V}{L}\\cdot\\frac{I}{2\\pi a} = ${s(V / L)} \\times \\frac{${I}}{2\\pi \\times ${s(a)}} \\approx ${sq(S, "W/m^2")},$$

方向指向导线内部。

**检验。** 乘以侧面积 $2\\pi aL$ 得 $${s(S * 2 * Math.PI * a * L)}\\ \\mathrm{W}$，等于 $VI = ${s(V * I)}\\ \\mathrm{W}$。✓`,
      ),
    );
  },
};

/** chargingFlowCases are circular plates' radius in cm, gap in mm, the voltage in V and its rate of rise in kV/s. */
const chargingFlowCases: readonly (readonly [number, number, number, number])[] = [
  [5, 1, 100, 1000],
  [10, 2, 50, 500],
  [3, 0.5, 200, 100],
  [8, 1, 20, 5000],
  [15, 3, 300, 200],
  [4, 0.2, 10, 2000],
  [20, 5, 1000, 50],
  [6, 1.5, 150, 800],
  [12, 0.8, 40, 300],
  [2, 0.1, 5, 10000],
  [25, 4, 500, 150],
  [7, 0.7, 80, 1200],
];

const chargingFlowKP: KnowledgePointDef = {
  id: "energy-flow-into-a-charging-capacitor",
  title: t("Energy flow into a charging capacitor", "流入充电电容器的能量"),
  explanation: t(
    `As a capacitor with circular plates of radius $a$ and gap $d$ charges, the field $E$ between them grows, and the displacement current makes a magnetic field circling the axis. At the rim, $2\\pi aB = \\mu_0\\varepsilon_0\\pi a^2\\frac{\\mathrm{d}E}{\\mathrm{d}t}$.

$\\vec E \\times \\vec B$ there points radially **inward**: energy flows into the gap from the sides. Its total rate is

$$P = S \\cdot 2\\pi ad = \\varepsilon_0\\pi a^2d\\,E\\frac{\\mathrm{d}E}{\\mathrm{d}t} = CV\\frac{\\mathrm{d}V}{\\mathrm{d}t} = \\frac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\tfrac12CV^2\\right),$$

exactly the rate at which the stored energy grows.

> **Watch out.** The rate of energy storage is $CV\\frac{\\mathrm{d}V}{\\mathrm{d}t}$: the derivative of $\\frac12CV^2$ has no $\\frac12$ left.`,
    `圆形极板半径为 $a$、间距为 $d$ 的电容器充电时，两板间的场 $E$ 增大，位移电流产生绕轴的磁场。在边缘处，$2\\pi aB = \\mu_0\\varepsilon_0\\pi a^2\\frac{\\mathrm{d}E}{\\mathrm{d}t}$。

那里的 $\\vec E \\times \\vec B$ 沿径向**向内**：能量从侧面流入间隙。总速率为

$$P = S \\cdot 2\\pi ad = \\varepsilon_0\\pi a^2d\\,E\\frac{\\mathrm{d}E}{\\mathrm{d}t} = CV\\frac{\\mathrm{d}V}{\\mathrm{d}t} = \\frac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\tfrac12CV^2\\right),$$

正是储存能量增长的速率。

> **注意。** 储能速率是 $CV\\frac{\\mathrm{d}V}{\\mathrm{d}t}$：$\\frac12CV^2$ 求导后不再有 $\\frac12$。`,
  ),
  generate(rng) {
    const [acm, dmm, V, rate] = rng.cycle(chargingFlowCases);
    const a = acm / 100;
    const d = dmm / 1000;
    const C = (eps0 * Math.PI * a * a) / d;
    const P = C * V * rate * 1000;
    return ask(
      t(
        `A capacitor has circular plates of radius $${acm}\\ \\mathrm{cm}$, $${dmm}\\ \\mathrm{mm}$ apart in air. At the moment its voltage is $${V}\\ \\mathrm{V}$ and rising at $${rate}\\ \\mathrm{kV/s}$, at what rate does energy flow in through the sides of the gap, in µW? (${eps0Tex}.)`,
        `一个电容器的圆形极板半径为 $${acm}\\ \\mathrm{cm}$，在空气中相距 $${dmm}\\ \\mathrm{mm}$。当它的电压为 $${V}\\ \\mathrm{V}$、并以 $${rate}\\ \\mathrm{kV/s}$ 升高时，能量从间隙侧面流入的速率是多少（µW）？（${eps0Tex}。）`,
      ),
      P * 1e6,
      "µW",
      [
        slip(
          P * 0.5 * 1e6,
          t(
            "The derivative of $\\frac12CV^2$ is $CV\\frac{\\mathrm{d}V}{\\mathrm{d}t}$, with no $\\frac12$.",
            "$\\frac12CV^2$ 的导数是 $CV\\frac{\\mathrm{d}V}{\\mathrm{d}t}$，没有 $\\frac12$。",
          ),
        ),
        slip(
          eps0 * Math.PI * a * a * d * V * rate * 1000 * 1e6,
          t("$C = \\frac{\\varepsilon_0A}{d}$: divide by the gap.", "$C = \\frac{\\varepsilon_0A}{d}$：要除以间距。"),
        ),
        slip(
          C * rate * 1000 * 1e6,
          t(
            "Power is $CV\\frac{\\mathrm{d}V}{\\mathrm{d}t}$; $C\\frac{\\mathrm{d}V}{\\mathrm{d}t}$ is the current.",
            "功率是 $CV\\frac{\\mathrm{d}V}{\\mathrm{d}t}$；$C\\frac{\\mathrm{d}V}{\\mathrm{d}t}$ 是电流。",
          ),
        ),
      ],
      t(
        `The capacitance is $C = \\frac{\\varepsilon_0\\pi a^2}{d} = \\frac{${s(eps0)} \\times \\pi \\times ${a}^2}{${s(d)}} \\approx ${s(C)}\\ \\mathrm{F}$. The flux of $\\vec S$ in through the sides equals the rate of growth of $\\frac12CV^2$:

$$P = CV\\frac{\\mathrm{d}V}{\\mathrm{d}t} = ${s(C)} \\times ${V} \\times ${s(rate * 1000)} \\approx ${sq(P * 1e6, "µW")}.$$

**Check.** It is also the power the source delivers, $VI$, with charging current $I = C\\frac{\\mathrm{d}V}{\\mathrm{d}t} \\approx ${s(C * rate * 1000)}\\ \\mathrm{A}$. ✓`,
        `电容 $C = \\frac{\\varepsilon_0\\pi a^2}{d} = \\frac{${s(eps0)} \\times \\pi \\times ${a}^2}{${s(d)}} \\approx ${s(C)}\\ \\mathrm{F}$。从侧面流入的 $\\vec S$ 的通量等于 $\\frac12CV^2$ 的增长率：

$$P = CV\\frac{\\mathrm{d}V}{\\mathrm{d}t} = ${s(C)} \\times ${V} \\times ${s(rate * 1000)} \\approx ${sq(P * 1e6, "µW")}.$$

**检验。** 它也等于电源输出的功率 $VI$，其中充电电流 $I = C\\frac{\\mathrm{d}V}{\\mathrm{d}t} \\approx ${s(C * rate * 1000)}\\ \\mathrm{A}$。✓`,
      ),
    );
  },
};

/** poyntingTheorem is the topic of energy conservation in electrodynamics and the Poynting vector. */
export const poyntingTheorem: TopicDef = {
  id: "poynting-theorem-and-energy-flow",
  title: t("The Poynting theorem and energy flow", "坡印亭定理与能流"),
  summary: t(
    "S = E×B/μ₀ as the flow of field energy: its size, the energy entering a resistor, and the energy entering a charging capacitor.",
    "S = E×B/μ₀ 作为场能的流动：它的大小、流入电阻的能量，以及流入充电电容器的能量。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["displacement-current-and-maxwells-equations", "energy-in-electromagnetic-fields"],
  encompasses: [],
  intro: t(
    `Energy is stored in electric and magnetic fields. If it is conserved locally, it must flow from place to place, and Maxwell's equations say how: along the Poynting vector.

This is the electromagnetic form of energy conservation, like the continuity equation for charge.

It gives surprising pictures. A battery's energy reaches a lamp not through the wires but through the space beside them, and a capacitor fills with energy from its sides.`,
    `能量储存在电场和磁场中。若能量局域守恒，它就必须从一处流向另一处，麦克斯韦方程组说明了怎样流动：沿着坡印亭矢量。

这是能量守恒的电磁形式，就像电荷的连续性方程。

它给出令人惊讶的图景。电池的能量不是沿导线、而是经由导线旁的空间到达灯泡；电容器的能量则从它的侧面注入。`,
  ),
  knowledgePoints: [poyntingVectorKP, wireFlowKP, chargingFlowKP],
};

// Momentum in fields and radiation pressure

/** beamMomentumCases are a beam's power in W, how long it shines in s, and whether the target absorbs or reflects it. */
const beamMomentumCases: readonly (readonly [number, number, "absorb" | "reflect"])[] = [
  [1, 10, "absorb"],
  [5, 2, "reflect"],
  [0.01, 60, "absorb"],
  [100, 0.5, "reflect"],
  [20, 30, "absorb"],
  [0.5, 120, "reflect"],
  [1000, 1, "absorb"],
  [3, 5, "reflect"],
  [50, 0.2, "absorb"],
  [0.2, 600, "reflect"],
  [10, 8, "absorb"],
  [250, 4, "reflect"],
];

const beamMomentumKP: KnowledgePointDef = {
  id: "momentum-delivered-by-a-beam",
  title: t("Momentum delivered by a beam", "光束传递的动量"),
  explanation: t(
    `Fields carry momentum as well as energy. Maxwell's equations give the force on the charges in a region as the rate of change of their momentum plus that of the fields, with the **momentum density**

$$\\vec g = \\mu_0\\varepsilon_0\\vec S = \\frac{\\vec S}{c^2}.$$

For a beam travelling at $c$, every joule of energy carries $\\frac{1}{c}$ of momentum. So a beam of power $P$ shining for a time $t$ delivers momentum

$$\\Delta p = \\frac{Pt}{c}\\ \\text{if absorbed},\\qquad \\Delta p = \\frac{2Pt}{c}\\ \\text{if reflected straight back},$$

since reflection reverses the momentum.

> **Watch out.** Divide the energy by $c$; and a reflected beam gives **twice** the momentum of an absorbed one.`,
    `场不仅携带能量，还携带动量。由麦克斯韦方程组，一个区域内电荷所受的力等于电荷动量与场动量的变化率之和，场的**动量密度**为

$$\\vec g = \\mu_0\\varepsilon_0\\vec S = \\frac{\\vec S}{c^2}.$$

对以 $c$ 传播的光束，每焦耳能量携带 $\\frac{1}{c}$ 的动量。所以功率为 $P$ 的光束照射时间 $t$，传递的动量为

$$\\Delta p = \\frac{Pt}{c}\\ \\text{（被吸收）},\\qquad \\Delta p = \\frac{2Pt}{c}\\ \\text{（被原路反射）},$$

因为反射使动量反向。

> **注意。** 能量要除以 $c$；反射光束给出的动量是被吸收光束的**两倍**。`,
  ),
  generate(rng) {
    const [P, time, how] = rng.cycle(beamMomentumCases);
    const refl = how === "reflect";
    const dp = ((refl ? 2 : 1) * P * time) / c;
    return ask(
      t(
        `A beam of light of power $${P}\\ \\mathrm{W}$ shines for $${time}\\ \\mathrm{s}$ on a target that ${refl ? "reflects it straight back" : "absorbs it completely"}. How much momentum does it give the target, in nN·s? (${cTex}.)`,
        `功率为 $${P}\\ \\mathrm{W}$ 的光束照射一个靶 $${time}\\ \\mathrm{s}$，靶把光${refl ? "原路反射回去" : "完全吸收"}。光给靶的动量是多少（nN·s）？（${cTex}。）`,
      ),
      dp * 1e9,
      "nN·s",
      [
        slip(
          (refl ? 0.5 : 2) * dp * 1e9,
          t(
            refl
              ? "Reflection reverses the light's momentum, so the target receives twice $\\frac{Pt}{c}$."
              : "An absorbing target takes $\\frac{Pt}{c}$; twice that is for a mirror.",
            refl ? "反射使光的动量反向，所以靶得到 $\\frac{Pt}{c}$ 的两倍。" : "吸收的靶得到 $\\frac{Pt}{c}$；两倍是镜面的情况。",
          ),
        ),
        slip((refl ? 2 : 1) * P * time * c * 1e9, t("Momentum is energy **divided** by $c$.", "动量是能量**除以** $c$。")),
        slip((((refl ? 2 : 1) * P) / c) * 1e9, t("Multiply the power by the time to get the energy.", "功率要乘以时间才得到能量。")),
      ],
      t(
        `The beam delivers energy $U = Pt = ${s(P * time)}\\ \\mathrm{J}$, carrying momentum $\\frac{U}{c}$. ${refl ? "Reflected straight back, its momentum reverses, so the target receives twice that:" : "Absorbed, all of it goes to the target:"}

$$\\Delta p = \\frac{${refl ? "2" : ""}Pt}{c} = \\frac{${refl ? "2 \\times " : ""}${s(P * time)}}{3.00 \\times 10^{8}} \\approx ${sq(dp, "N·s")} = ${sq(dp * 1e9, "nN·s")}.$$

**Check.** Even a kilowatt beam pushes with only a few micronewtons: light's momentum is tiny next to its energy. ✓`,
        `光束传递能量 $U = Pt = ${s(P * time)}\\ \\mathrm{J}$，携带动量 $\\frac{U}{c}$。${refl ? "原路反射时动量反向，所以靶得到两倍：" : "被吸收时全部给了靶："}

$$\\Delta p = \\frac{${refl ? "2" : ""}Pt}{c} = \\frac{${refl ? "2 \\times " : ""}${s(P * time)}}{3.00 \\times 10^{8}} \\approx ${sq(dp, "N·s")} = ${sq(dp * 1e9, "nN·s")}.$$

**检验。** 即使一千瓦的光束，推力也只有几微牛：光的动量与其能量相比非常小。✓`,
      ),
    );
  },
};

/** obliqueCases are an intensity in W/m², the angle of incidence from the normal in degrees, and whether the surface absorbs or reflects. */
const obliqueCases: readonly (readonly [number, number, "absorb" | "reflect"])[] = [
  [1360, 30, "absorb"],
  [1360, 45, "reflect"],
  [1000, 60, "absorb"],
  [500, 20, "reflect"],
  [2000, 0, "absorb"],
  [1360, 70, "reflect"],
  [800, 50, "absorb"],
  [3000, 10, "reflect"],
  [1500, 40, "absorb"],
  [100, 0, "reflect"],
  [5000, 75, "absorb"],
  [700, 35, "reflect"],
];

const obliqueKP: KnowledgePointDef = {
  id: "pressure-at-oblique-incidence",
  title: t("Radiation pressure at oblique incidence", "斜入射的辐射压强"),
  explanation: t(
    `A beam of intensity $I$ striking a surface at angle $\\theta$ from the normal is spread over a larger area: the power per unit area of surface is $I\\cos\\theta$. And only the momentum along the normal pushes on the surface, a further factor of $\\cos\\theta$. So the pressure is

$$P = \\frac{I\\cos^2\\theta}{c}\\ \\text{(absorbing)},\\qquad P = \\frac{2I\\cos^2\\theta}{c}\\ \\text{(perfect mirror)}.$$

An absorbing surface also feels a force along it, $\\frac{I\\cos\\theta\\sin\\theta}{c}$ per unit area; a mirror does not, since the reflected beam's sideways momentum is unchanged.

> **Watch out.** The cosine appears **squared**: once for the spread of the beam, once for the direction of the push.`,
    `强度为 $I$、与法线成 $\\theta$ 角射到表面上的光束分布在更大的面积上：表面单位面积的功率为 $I\\cos\\theta$。而且只有沿法线的动量推动表面，又多一个因子 $\\cos\\theta$。所以压强为

$$P = \\frac{I\\cos^2\\theta}{c}\\ \\text{（吸收面）},\\qquad P = \\frac{2I\\cos^2\\theta}{c}\\ \\text{（理想镜面）}.$$

吸收面还受到沿表面的力，单位面积为 $\\frac{I\\cos\\theta\\sin\\theta}{c}$；镜面则没有，因为反射光的横向动量不变。

> **注意。** 余弦要**平方**：一次来自光束的展开，一次来自推力的方向。`,
  ),
  generate(rng) {
    const [I, th, how] = rng.cycle(obliqueCases);
    const refl = how === "reflect";
    const f = refl ? 2 : 1;
    const cos = Math.cos(deg(th));
    const P = (f * I * cos * cos) / c;
    return ask(
      t(
        `Light of intensity $${I}\\ \\mathrm{W/m^2}$ strikes a ${refl ? "perfectly reflecting" : "perfectly absorbing"} flat surface at $${th}°$ from the normal. What pressure does it exert on the surface, in µPa? (${cTex}.)`,
        `强度为 $${I}\\ \\mathrm{W/m^2}$ 的光以与法线成 $${th}°$ 的角度射到一个${refl ? "理想反射" : "理想吸收"}的平面上。它对表面的压强是多少（µPa）？（${cTex}。）`,
      ),
      P * 1e6,
      "µPa",
      [
        ...(th !== 0
          ? [
              slip(
                ((f * I * cos) / c) * 1e6,
                t(
                  "The cosine appears twice: once for the spread of the beam, once for the direction of the push.",
                  "余弦出现两次：一次来自光束展开，一次来自推力方向。",
                ),
              ),
            ]
          : []),
        slip(
          ((refl ? 1 : 2) * I * cos * cos * 1e6) / c,
          t(
            refl
              ? "A mirror reverses the normal momentum: the pressure is doubled."
              : "Only a mirror doubles the pressure; an absorber takes $\\frac{I\\cos^2\\theta}{c}$.",
            refl ? "镜面使法向动量反向：压强加倍。" : "只有镜面使压强加倍；吸收面为 $\\frac{I\\cos^2\\theta}{c}$。",
          ),
        ),
        slip(
          ((f * I) / c) * 1e6,
          t("At oblique incidence the pressure is reduced by $\\cos^2\\theta$.", "斜入射时压强要乘以 $\\cos^2\\theta$。"),
        ),
      ],
      t(
        `The surface receives power $I\\cos\\theta$ per unit area, and only the normal component of momentum, another $\\cos\\theta$, pushes on it${refl ? "; reflection doubles the normal momentum" : ""}:

$$P = \\frac{${refl ? "2" : ""}I\\cos^2\\theta}{c} = \\frac{${refl ? "2 \\times " : ""}${I} \\times \\cos^2 ${th}°}{3.00 \\times 10^{8}} \\approx ${sq(P * 1e6, "µPa")}.$$

**Check.** Sunlight at the Earth, $1360\\ \\mathrm{W/m^2}$, gives at most $9\\ \\mathrm{\\mu Pa}$ on a mirror: a hundred-billionth of air pressure. ✓`,
        `表面单位面积接收功率 $I\\cos\\theta$，并且只有动量的法向分量（又一个 $\\cos\\theta$）推动它${refl ? "；反射使法向动量加倍" : ""}：

$$P = \\frac{${refl ? "2" : ""}I\\cos^2\\theta}{c} = \\frac{${refl ? "2 \\times " : ""}${I} \\times \\cos^2 ${th}°}{3.00 \\times 10^{8}} \\approx ${sq(P * 1e6, "µPa")}.$$

**检验。** 地球处的阳光 $1360\\ \\mathrm{W/m^2}$ 对镜面最多产生 $9\\ \\mathrm{\\mu Pa}$：只有大气压的千亿分之一。✓`,
      ),
    );
  },
};

/** sailCases are a reflecting sail's area in m², the craft's mass in kg, and the sunlight's intensity in W/m². */
const sailCases: readonly (readonly [number, number, number])[] = [
  [1000, 100, 1360],
  [32, 5, 1360],
  [100, 10, 1360],
  [10000, 500, 1360],
  [400, 50, 2700],
  [1600, 80, 600],
  [200, 4, 1360],
  [5000, 1000, 1360],
  [50, 1, 9000],
  [2500, 300, 2000],
  [80, 20, 1360],
  [20000, 2000, 500],
];

const sailKP: KnowledgePointDef = {
  id: "solar-sail",
  title: t("Solar sails", "太阳帆"),
  explanation: t(
    `A **solar sail** is a large, light mirror pushed by sunlight. Facing the Sun squarely, a perfectly reflecting sail of area $A$ in sunlight of intensity $I$ feels a force

$$F = \\frac{2IA}{c},$$

and a craft of total mass $m$ accelerates at $a = \\frac{F}{m}$. The acceleration is tiny, but it lasts as long as the Sun shines, with no fuel. Near the Earth $I \\approx 1360\\ \\mathrm{W/m^2}$; it falls as $\\frac{1}{r^2}$ farther out.

> **Watch out.** A mirror doubles the push of an absorber. Divide the force by the **mass of the whole craft**, sail and payload.`,
    `**太阳帆**是一面被阳光推动的、大而轻的镜子。正对太阳时，面积为 $A$ 的理想反射帆在强度为 $I$ 的阳光中受力

$$F = \\frac{2IA}{c},$$

总质量为 $m$ 的飞行器的加速度为 $a = \\frac{F}{m}$。加速度很小，但只要有阳光就一直存在，不需要燃料。在地球附近 $I \\approx 1360\\ \\mathrm{W/m^2}$；越远按 $\\frac{1}{r^2}$ 减小。

> **注意。** 镜面的推力是吸收面的两倍。力要除以**整个飞行器的质量**，包括帆和载荷。`,
  ),
  generate(rng) {
    const [A, m, I] = rng.cycle(sailCases);
    const F = (2 * I * A) / c;
    const a = F / m;
    return ask(
      t(
        `A spacecraft of total mass $${m}\\ \\mathrm{kg}$ has a perfectly reflecting sail of area $${A}\\ \\mathrm{m^2}$, facing sunlight of intensity $${I}\\ \\mathrm{W/m^2}$ squarely. What is its acceleration, in mm/s²? (${cTex}.)`,
        `总质量 $${m}\\ \\mathrm{kg}$ 的航天器有一面面积 $${A}\\ \\mathrm{m^2}$ 的理想反射帆，正对强度为 $${I}\\ \\mathrm{W/m^2}$ 的阳光。它的加速度是多少（mm/s²）？（${cTex}。）`,
      ),
      a * 1000,
      "mm/s^2",
      [
        slip(
          (a / 2) * 1000,
          t("A mirror reverses the light's momentum: $F = \\frac{2IA}{c}$.", "镜面使光的动量反向：$F = \\frac{2IA}{c}$。"),
        ),
        slip(F * m * 1000, t("$a = \\frac{F}{m}$: divide by the mass.", "$a = \\frac{F}{m}$：要除以质量。")),
        slip(a, t("Convert m/s² to mm/s².", "要把 m/s² 化为 mm/s²。")),
      ],
      t(
        `The force on the sail is

$$F = \\frac{2IA}{c} = \\frac{2 \\times ${I} \\times ${A}}{3.00 \\times 10^{8}} \\approx ${sq(F, "N")},$$

so $a = \\frac{F}{m} = \\frac{${s(F)}}{${m}} \\approx ${sq(a, "m/s^2")} = ${sq(a * 1000, "mm/s^2")}$.

**Check.** Over a day, $86\\,400\\ \\mathrm{s}$, this adds $${s(a * 86400)}\\ \\mathrm{m/s}$ of speed, with no fuel at all. ✓`,
        `帆受的力为

$$F = \\frac{2IA}{c} = \\frac{2 \\times ${I} \\times ${A}}{3.00 \\times 10^{8}} \\approx ${sq(F, "N")},$$

所以 $a = \\frac{F}{m} = \\frac{${s(F)}}{${m}} \\approx ${sq(a, "m/s^2")} = ${sq(a * 1000, "mm/s^2")}$。

**检验。** 一天 $86\\,400\\ \\mathrm{s}$ 下来，速度增加 $${s(a * 86400)}\\ \\mathrm{m/s}$，完全不用燃料。✓`,
      ),
    );
  },
};

/** fieldMomentum is the topic of the momentum carried by electromagnetic fields and the pressure of light. */
export const fieldMomentum: TopicDef = {
  id: "momentum-in-fields-and-radiation-pressure",
  title: t("Momentum in fields and radiation pressure", "场的动量与辐射压强"),
  summary: t(
    "Momentum density S/c², the momentum a beam delivers, radiation pressure at oblique incidence, and solar sails.",
    "动量密度 S/c²、光束传递的动量、斜入射的辐射压强，以及太阳帆。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["poynting-theorem-and-energy-flow", "energy-and-momentum-of-em-waves"],
  encompasses: [],
  intro: t(
    `Newton's third law seems to fail in electrodynamics: two moving charges can push on each other with forces that are not equal and opposite. The missing momentum is in the fields.

Electromagnetic fields carry momentum with density $\\frac{\\vec S}{c^2}$, so light pushes on whatever absorbs or reflects it.

The push is feeble, but it shapes comet tails, steadies the outer layers of stars, and can drive spacecraft without fuel.`,
    `在电动力学中，牛顿第三定律似乎不成立：两个运动电荷之间的作用力可以不等大反向。缺少的动量在场中。

电磁场携带密度为 $\\frac{\\vec S}{c^2}$ 的动量，所以光会推动吸收或反射它的物体。

这种推力很微弱，但它塑造了彗尾，支撑着恒星的外层，还能不用燃料推动航天器。`,
  ),
  knowledgePoints: [beamMomentumKP, obliqueKP, sailKP],
};

// The wave equation and plane waves in vacuum

/** omegaCases are the angular frequency of a plane wave as a mantissa and a power of ten, in rad/s. */
const omegaCases: readonly (readonly [number, number])[] = [
  [6, 6],
  [2, 9],
  [3.8, 15],
  [1.2, 11],
  [5, 7],
  [2.4, 13],
  [9, 8],
  [1.5, 16],
  [3, 10],
  [7, 5],
  [4.5, 14],
  [1, 12],
];

const waveEquationKP: KnowledgePointDef = {
  id: "the-wave-equation-for-the-fields",
  title: t("The wave equation for the fields", "场的波动方程"),
  explanation: t(
    `In empty space, $\\rho = 0$ and $\\vec J = 0$. Taking the curl of Faraday's law and using the Ampère–Maxwell law gives, for each component of each field,

$$\\nabla^2\\vec E = \\mu_0\\varepsilon_0\\frac{\\partial^2\\vec E}{\\partial t^2},\\qquad \\nabla^2\\vec B = \\mu_0\\varepsilon_0\\frac{\\partial^2\\vec B}{\\partial t^2}.$$

These are wave equations with speed

$$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} \\approx 3.00 \\times 10^8\\ \\mathrm{m/s}.$$

A plane wave $E_0\\cos(kz - \\omega t)$ solves them when $\\omega = ck$; its wavelength is $\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi c}{\\omega}$.

> **Watch out.** $\\omega$ is in radians per second: $\\lambda = \\frac{2\\pi c}{\\omega}$, not $\\frac{c}{\\omega}$.`,
    `在真空中 $\\rho = 0$，$\\vec J = 0$。对法拉第定律取旋度，再利用安培–麦克斯韦定律，得到每个场的每个分量满足

$$\\nabla^2\\vec E = \\mu_0\\varepsilon_0\\frac{\\partial^2\\vec E}{\\partial t^2},\\qquad \\nabla^2\\vec B = \\mu_0\\varepsilon_0\\frac{\\partial^2\\vec B}{\\partial t^2}.$$

这是波动方程，波速为

$$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} \\approx 3.00 \\times 10^8\\ \\mathrm{m/s}.$$

平面波 $E_0\\cos(kz - \\omega t)$ 在 $\\omega = ck$ 时满足它们；波长为 $\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi c}{\\omega}$。

> **注意。** $\\omega$ 以弧度每秒为单位：$\\lambda = \\frac{2\\pi c}{\\omega}$，不是 $\\frac{c}{\\omega}$。`,
  ),
  generate(rng) {
    const [m, n] = rng.cycle(omegaCases);
    const w = m * 10 ** n;
    const lambda = (2 * Math.PI * c) / w;
    const k = w / c;
    return ask(
      t(
        `A plane electromagnetic wave in vacuum is $E = E_0\\cos(kz - \\omega t)$ with $\\omega = ${m} \\times 10^{${n}}\\ \\mathrm{rad/s}$. What is its wavelength, in m? (${cTex}.)`,
        `真空中一列平面电磁波为 $E = E_0\\cos(kz - \\omega t)$，$\\omega = ${m} \\times 10^{${n}}\\ \\mathrm{rad/s}$。它的波长是多少（m）？（${cTex}。）`,
      ),
      lambda,
      "m",
      [
        slip(
          c / w,
          t(
            "$\\omega = 2\\pi f$, so $\\lambda = \\frac{c}{f} = \\frac{2\\pi c}{\\omega}$.",
            "$\\omega = 2\\pi f$，所以 $\\lambda = \\frac{c}{f} = \\frac{2\\pi c}{\\omega}$。",
          ),
        ),
        slip(
          k,
          t(
            "$k = \\frac{\\omega}{c}$ is the wavenumber; the wavelength is $\\frac{2\\pi}{k}$.",
            "$k = \\frac{\\omega}{c}$ 是波数；波长是 $\\frac{2\\pi}{k}$。",
          ),
        ),
        slip(c / (2 * Math.PI * w), t("Multiply by $2\\pi$; do not divide.", "要乘以 $2\\pi$，不是除以。")),
      ],
      t(
        `The wave equation requires $\\omega = ck$, so $k = \\frac{\\omega}{c} \\approx ${s(k)}\\ \\mathrm{rad/m}$, and

$$\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi c}{\\omega} = \\frac{2\\pi \\times 3.00 \\times 10^{8}}{${m} \\times 10^{${n}}} \\approx ${sq(lambda, "m")}.$$

**Check.** The frequency is $f = \\frac{\\omega}{2\\pi} \\approx ${s(w / (2 * Math.PI))}\\ \\mathrm{Hz}$, and $f\\lambda = c$. ✓`,
        `波动方程要求 $\\omega = ck$，所以 $k = \\frac{\\omega}{c} \\approx ${s(k)}\\ \\mathrm{rad/m}$，

$$\\lambda = \\frac{2\\pi}{k} = \\frac{2\\pi c}{\\omega} = \\frac{2\\pi \\times 3.00 \\times 10^{8}}{${m} \\times 10^{${n}}} \\approx ${sq(lambda, "m")}.$$

**检验。** 频率 $f = \\frac{\\omega}{2\\pi} \\approx ${s(w / (2 * Math.PI))}\\ \\mathrm{Hz}$，且 $f\\lambda = c$。✓`,
      ),
    );
  },
};

const planeWaveFigure = fig(
  `${svgOpen(340, 200)}<line x1="20" y1="100" x2="320" y2="100"/><path d="M314 96 l8 4 l-8 4" fill="currentColor"/>${label(330, 104, "z", "start")}<line x1="20" y1="100" x2="20" y2="20"/>${label(20, 14, "E")}<path d="M${curve(
    (x) => x,
    0,
    1,
    80,
  )
    .map(([u]) => `${20 + u * 280} ${100 - 60 * Math.sin(u * 4 * Math.PI)}`)
    .join(" L")}" stroke-width="2"/><path d="M${curve((x) => x, 0, 1, 80)
    .map(([u]) => `${20 + u * 280 - 8 * Math.sin(u * 4 * Math.PI)} ${100 + 30 * Math.sin(u * 4 * Math.PI)}`)
    .join(
      " L",
    )}" stroke-dasharray="5 3"/><line x1="20" y1="100" x2="9" y2="141"/>${label(6, 156, "B")}<path d="M230 182 h50 m-8 -5 l8 5 l-8 5"/>${label(255, 174, "c")}</svg>`,
  "A plane electromagnetic wave travelling along z: the electric field oscillates up and down as a solid sine curve, and the magnetic field oscillates in phase in the perpendicular direction, drawn dashed in perspective.",
  "沿 z 方向传播的平面电磁波：电场上下振荡，画成实线正弦曲线；磁场在垂直方向上同相振荡，按透视画成虚线。",
);

/** waveFieldCases are either an electric amplitude in V/m asking B, or a magnetic amplitude in nT asking E. */
const waveFieldCases: readonly (readonly ["E" | "B", number])[] = [
  ["E", 30],
  ["B", 100],
  ["E", 600],
  ["B", 2],
  ["E", 1000],
  ["B", 50],
  ["E", 0.5],
  ["B", 1000],
  ["E", 15],
  ["B", 7],
  ["E", 3000],
  ["B", 0.4],
];

const waveFieldKP: KnowledgePointDef = {
  id: "magnetic-field-of-a-plane-wave",
  title: t("The magnetic field of a plane wave", "平面波的磁场"),
  explanation: t(
    `Faraday's law ties the two fields of a plane wave together. For $\\vec E = E_0\\cos(kz - \\omega t)\\,\\hat x$ travelling along $\\hat z$,

$$\\vec B = \\frac{E_0}{c}\\cos(kz - \\omega t)\\,\\hat y,$$

so the fields are **in phase**, perpendicular to each other and to the direction of travel, with $\\vec E \\times \\vec B$ along the direction of travel, and

$$B_0 = \\frac{E_0}{c}.$$

{{figure 0}}

Because $c$ is so large, the magnetic field of light is small in tesla: a wave with $E_0 = 300\\ \\mathrm{V/m}$ has $B_0 = 1\\ \\mathrm{\\mu T}$.

> **Watch out.** $B_0 = \\frac{E_0}{c}$, not $E_0c$. The small tesla value does not make the magnetic part weaker: it carries half the wave's energy.`,
    `法拉第定律把平面波的两个场联系起来。对沿 $\\hat z$ 传播的 $\\vec E = E_0\\cos(kz - \\omega t)\\,\\hat x$，

$$\\vec B = \\frac{E_0}{c}\\cos(kz - \\omega t)\\,\\hat y,$$

所以两个场**同相**，彼此垂直，也都垂直于传播方向，$\\vec E \\times \\vec B$ 沿传播方向，并且

$$B_0 = \\frac{E_0}{c}.$$

{{figure 0}}

由于 $c$ 很大，光的磁场以特斯拉计很小：$E_0 = 300\\ \\mathrm{V/m}$ 的波，$B_0 = 1\\ \\mathrm{\\mu T}$。

> **注意。** $B_0 = \\frac{E_0}{c}$，不是 $E_0c$。特斯拉数值小并不说明磁场部分弱：它携带了波的一半能量。`,
  ),
  figures: [planeWaveFigure],
  generate(rng) {
    const [what, v] = rng.cycle(waveFieldCases);
    if (what === "E") {
      const B = v / c;
      return ask(
        t(
          `A plane electromagnetic wave in vacuum has an electric field amplitude of $${v}\\ \\mathrm{V/m}$. What is the amplitude of its magnetic field, in nT? (${cTex}.)`,
          `真空中一列平面电磁波的电场幅值为 $${v}\\ \\mathrm{V/m}$。它的磁场幅值是多少（nT）？（${cTex}。）`,
        ),
        B * 1e9,
        "nT",
        [
          slip(v * c * 1e9, t("$B_0 = \\frac{E_0}{c}$: divide by $c$.", "$B_0 = \\frac{E_0}{c}$：要除以 $c$。")),
          slip(B * 1e6, t("Convert tesla to nanotesla: multiply by $10^9$.", "特斯拉化为纳特斯拉：乘以 $10^9$。")),
        ],
        t(
          `Faraday's law makes the fields of a plane wave keep the ratio $\\frac{E}{B} = c$ at every instant, so

$$B_0 = \\frac{E_0}{c} = \\frac{${v}}{3.00 \\times 10^{8}} \\approx ${sq(B, "T")} = ${sq(B * 1e9, "nT")}.$$

**Check.** $\\frac{\\mathrm{V/m}}{\\mathrm{m/s}} = \\frac{\\mathrm{V \\cdot s}}{\\mathrm{m^2}} = \\mathrm{T}$. ✓`,
          `法拉第定律使平面波的两个场在每一时刻都保持比值 $\\frac{E}{B} = c$，所以

$$B_0 = \\frac{E_0}{c} = \\frac{${v}}{3.00 \\times 10^{8}} \\approx ${sq(B, "T")} = ${sq(B * 1e9, "nT")}.$$

**检验。** $\\frac{\\mathrm{V/m}}{\\mathrm{m/s}} = \\frac{\\mathrm{V \\cdot s}}{\\mathrm{m^2}} = \\mathrm{T}$。✓`,
        ),
      );
    }
    const E = v * 1e-9 * c;
    return ask(
      t(
        `A plane electromagnetic wave in vacuum has a magnetic field amplitude of $${v}\\ \\mathrm{nT}$. What is the amplitude of its electric field, in V/m? (${cTex}.)`,
        `真空中一列平面电磁波的磁场幅值为 $${v}\\ \\mathrm{nT}$。它的电场幅值是多少（V/m）？（${cTex}。）`,
      ),
      E,
      "V/m",
      [
        slip((v * 1e-9) / c, t("$E_0 = cB_0$: multiply by $c$.", "$E_0 = cB_0$：要乘以 $c$。")),
        slip(v * c, t("Convert nanotesla to tesla first.", "要先把纳特斯拉化为特斯拉。")),
      ],
      t(
        `The fields of a plane wave keep the ratio $\\frac{E}{B} = c$, so

$$E_0 = cB_0 = 3.00 \\times 10^{8} \\times ${s(v * 1e-9)} \\approx ${sq(E, "V/m")}.$$

**Check.** $300\\ \\mathrm{V/m}$ goes with $1000\\ \\mathrm{nT}$; this wave scales in proportion. ✓`,
        `平面波的两个场保持比值 $\\frac{E}{B} = c$，所以

$$E_0 = cB_0 = 3.00 \\times 10^{8} \\times ${s(v * 1e-9)} \\approx ${sq(E, "V/m")}.$$

**检验。** $300\\ \\mathrm{V/m}$ 对应 $1000\\ \\mathrm{nT}$；这列波按比例换算。✓`,
      ),
    );
  },
};

/** waveEnergyCases are an electric field amplitude in V/m, asking the average energy density or the intensity. */
const waveEnergyCases: readonly (readonly ["u" | "I", number])[] = [
  ["u", 100],
  ["I", 1000],
  ["u", 30],
  ["I", 50],
  ["u", 1000],
  ["I", 2],
  ["u", 5],
  ["I", 300],
  ["u", 250],
  ["I", 10],
  ["u", 3000],
  ["I", 80],
];

const waveEnergyKP: KnowledgePointDef = {
  id: "energy-and-intensity-of-a-plane-wave",
  title: t("Energy and intensity of a plane wave", "平面波的能量与强度"),
  explanation: t(
    `In a plane wave the electric and magnetic energy densities are equal, since $\\frac{B^2}{2\\mu_0} = \\frac{E^2}{2\\mu_0c^2} = \\frac{\\varepsilon_0E^2}{2}$. So the total is $u = \\varepsilon_0E^2$, and as $\\cos^2$ averages to $\\frac12$ over a cycle,

$$\\langle u\\rangle = \\tfrac12\\varepsilon_0E_0^2.$$

This energy travels at $c$, so the average Poynting vector, the **intensity**, is

$$I = \\langle S\\rangle = c\\langle u\\rangle = \\tfrac12c\\varepsilon_0E_0^2.$$

> **Watch out.** $\\frac12\\varepsilon_0E_0^2$ already includes the magnetic energy: the $\\frac12$ is from averaging, the electric and magnetic halves add to $\\varepsilon_0E^2$.`,
    `在平面波中，电场和磁场的能量密度相等，因为 $\\frac{B^2}{2\\mu_0} = \\frac{E^2}{2\\mu_0c^2} = \\frac{\\varepsilon_0E^2}{2}$。所以总能量密度为 $u = \\varepsilon_0E^2$，而 $\\cos^2$ 在一个周期内的平均值为 $\\frac12$，

$$\\langle u\\rangle = \\tfrac12\\varepsilon_0E_0^2.$$

这些能量以 $c$ 传播，所以坡印亭矢量的平均值，即**强度**，为

$$I = \\langle S\\rangle = c\\langle u\\rangle = \\tfrac12c\\varepsilon_0E_0^2.$$

> **注意。** $\\frac12\\varepsilon_0E_0^2$ 已经包含了磁场能量：$\\frac12$ 来自取平均，电场和磁场的两半相加为 $\\varepsilon_0E^2$。`,
  ),
  generate(rng) {
    const [what, E0] = rng.cycle(waveEnergyCases);
    const u = 0.5 * eps0 * E0 * E0;
    if (what === "u") {
      return ask(
        t(
          `A plane electromagnetic wave in vacuum has an electric field amplitude of $${E0}\\ \\mathrm{V/m}$. What is its average energy density, in µJ/m³? (${eps0Tex}.)`,
          `真空中一列平面电磁波的电场幅值为 $${E0}\\ \\mathrm{V/m}$。它的平均能量密度是多少（µJ/m³）？（${eps0Tex}。）`,
        ),
        u * 1e6,
        "µJ/m^3",
        [
          slip(
            u * 0.5 * 1e6,
            t(
              "$\\frac14\\varepsilon_0E_0^2$ leaves out the magnetic energy, which equals the electric.",
              "$\\frac14\\varepsilon_0E_0^2$ 漏掉了与电场能量相等的磁场能量。",
            ),
          ),
          slip(2 * u * 1e6, t("The fields oscillate: average $\\cos^2$ to $\\frac12$.", "场在振荡：$\\cos^2$ 的平均值为 $\\frac12$。")),
        ],
        t(
          `The electric and magnetic energies are equal, so $u = \\varepsilon_0E^2$, and over a cycle $\\langle\\cos^2\\rangle = \\frac12$:

$$\\langle u\\rangle = \\tfrac12\\varepsilon_0E_0^2 = \\tfrac12 \\times ${s(eps0)} \\times ${E0}^2 \\approx ${sq(u * 1e6, "µJ/m^3")}.$$

**Check.** Times $c$ this gives the intensity $${s(u * c)}\\ \\mathrm{W/m^2}$. ✓`,
          `电场和磁场能量相等，所以 $u = \\varepsilon_0E^2$，一个周期内 $\\langle\\cos^2\\rangle = \\frac12$：

$$\\langle u\\rangle = \\tfrac12\\varepsilon_0E_0^2 = \\tfrac12 \\times ${s(eps0)} \\times ${E0}^2 \\approx ${sq(u * 1e6, "µJ/m^3")}.$$

**检验。** 乘以 $c$ 得强度 $${s(u * c)}\\ \\mathrm{W/m^2}$。✓`,
        ),
      );
    }
    const I = u * c;
    return ask(
      t(
        `A plane electromagnetic wave in vacuum has an electric field amplitude of $${E0}\\ \\mathrm{V/m}$. What is its intensity, in W/m²? (${eps0Tex}, ${cTex}.)`,
        `真空中一列平面电磁波的电场幅值为 $${E0}\\ \\mathrm{V/m}$。它的强度是多少（W/m²）？（${eps0Tex}，${cTex}。）`,
      ),
      I,
      "W/m^2",
      [
        slip(
          2 * I,
          t("Average over a cycle: $\\langle\\cos^2\\rangle = \\frac12$.", "要对一个周期取平均：$\\langle\\cos^2\\rangle = \\frac12$。"),
        ),
        slip(I / 2, t("The magnetic energy equals the electric; both travel with the wave.", "磁场能量与电场能量相等；两者都随波传播。")),
        slip(u, t("Intensity is energy density times the speed $c$.", "强度是能量密度乘以速度 $c$。")),
      ],
      t(
        `The average energy density is $\\frac12\\varepsilon_0E_0^2$, and it travels at $c$:

$$I = \\tfrac12c\\varepsilon_0E_0^2 = \\tfrac12 \\times 3.00 \\times 10^{8} \\times ${s(eps0)} \\times ${E0}^2 \\approx ${sq(I, "W/m^2")}.$$

**Check.** Sunlight, about $1000\\ \\mathrm{W/m^2}$, has $E_0 \\approx 870\\ \\mathrm{V/m}$; intensity grows as $E_0^2$. ✓`,
        `平均能量密度为 $\\frac12\\varepsilon_0E_0^2$，并以 $c$ 传播：

$$I = \\tfrac12c\\varepsilon_0E_0^2 = \\tfrac12 \\times 3.00 \\times 10^{8} \\times ${s(eps0)} \\times ${E0}^2 \\approx ${sq(I, "W/m^2")}.$$

**检验。** 约 $1000\\ \\mathrm{W/m^2}$ 的阳光，$E_0 \\approx 870\\ \\mathrm{V/m}$；强度随 $E_0^2$ 增大。✓`,
      ),
    );
  },
};

/** planeWaves is the topic of the wave equation from Maxwell's equations and plane waves in vacuum. */
export const planeWaves: TopicDef = {
  id: "plane-waves-in-vacuum",
  title: t("The wave equation and plane waves in vacuum", "波动方程与真空中的平面波"),
  summary: t(
    "c = 1/√(μ₀ε₀) from Maxwell's equations, plane waves with ω = ck, B₀ = E₀/c, and the energy density and intensity ½cε₀E₀².",
    "由麦克斯韦方程组得 c = 1/√(μ₀ε₀)、ω = ck 的平面波、B₀ = E₀/c，以及能量密度和强度 ½cε₀E₀²。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["displacement-current-and-maxwells-equations"],
  encompasses: [],
  intro: t(
    `Far from all charges and currents, Maxwell's equations still allow fields: they combine into wave equations, with a speed fixed by two constants measured with capacitors and coils.

That speed turned out to be the measured speed of light. Light is an electromagnetic wave.

The simplest solutions are plane waves: electric and magnetic fields in step, perpendicular to each other and to the direction of travel, carrying energy at $c$.`,
    `远离一切电荷和电流的地方，麦克斯韦方程组仍允许场存在：它们合并为波动方程，其波速由用电容器和线圈测出的两个常量决定。

这个速度恰好就是测得的光速。光是电磁波。

最简单的解是平面波：电场和磁场同步振荡，彼此垂直，也都垂直于传播方向，以 $c$ 输送能量。`,
  ),
  knowledgePoints: [waveEquationKP, waveFieldKP, waveEnergyKP],
};

// Polarization of electromagnetic waves

/** malusCases are an incident intensity in W/m², whether it is polarized, and the angle in degrees between the light's polarization (or the first polarizer) and the analyzer. */
const malusCases: readonly (readonly [number, "polarized" | "unpolarized", number])[] = [
  [100, "polarized", 30],
  [80, "unpolarized", 45],
  [500, "polarized", 60],
  [40, "unpolarized", 20],
  [1000, "polarized", 75],
  [200, "unpolarized", 60],
  [60, "polarized", 10],
  [300, "unpolarized", 30],
  [25, "polarized", 45],
  [150, "unpolarized", 70],
  [400, "polarized", 85],
  [90, "unpolarized", 0],
];

const malusKP: KnowledgePointDef = {
  id: "malus-law",
  title: t("Malus's law", "马吕斯定律"),
  explanation: t(
    `The **polarization** of a wave is the direction of its electric field. A polarizer passes only the component of $\\vec E$ along its axis, $E_0\\cos\\theta$, and intensity goes as $E^2$, so linearly polarized light of intensity $I_0$ at angle $\\theta$ to the axis comes through with

$$I = I_0\\cos^2\\theta.$$

This is **Malus's law**. Unpolarized light, such as sunlight or a lamp's, has its field in every direction at random; averaging $\\cos^2\\theta$ gives $\\frac12$, so the first polarizer passes half, $\\frac{I_0}{2}$, now polarized along its axis.

> **Watch out.** The cosine is **squared**, because intensity goes as the square of the field. Unpolarized light loses half at the first polarizer whatever its angle.`,
    `波的**偏振**是其电场的方向。偏振片只让 $\\vec E$ 沿其透振方向的分量 $E_0\\cos\\theta$ 通过，而强度与 $E^2$ 成正比，所以强度为 $I_0$、与透振方向成 $\\theta$ 角的线偏振光通过后为

$$I = I_0\\cos^2\\theta.$$

这就是**马吕斯定律**。自然光（如阳光或灯光）的电场随机地指向各个方向；对 $\\cos^2\\theta$ 取平均得 $\\frac12$，所以第一块偏振片通过一半，$\\frac{I_0}{2}$，并变为沿其透振方向的偏振光。

> **注意。** 余弦要**平方**，因为强度与场的平方成正比。自然光通过第一块偏振片时，无论角度如何都损失一半。`,
  ),
  generate(rng) {
    const [I0, kind, th] = rng.cycle(malusCases);
    const cos = Math.cos(deg(th));
    const pol = kind === "polarized";
    const I = (pol ? I0 : I0 / 2) * cos * cos;
    return ask(
      t(
        pol
          ? `Linearly polarized light of intensity $${I0}\\ \\mathrm{W/m^2}$ falls on a polarizer whose axis is at $${th}°$ to the light's polarization. What intensity comes through, in W/m²?`
          : `Unpolarized light of intensity $${I0}\\ \\mathrm{W/m^2}$ passes through two polarizers whose axes are at $${th}°$ to each other. What intensity comes through both, in W/m²?`,
        pol
          ? `强度为 $${I0}\\ \\mathrm{W/m^2}$ 的线偏振光射到一块偏振片上，偏振片透振方向与光的偏振方向成 $${th}°$。透过的强度是多少（W/m²）？`
          : `强度为 $${I0}\\ \\mathrm{W/m^2}$ 的自然光通过两块透振方向成 $${th}°$ 的偏振片。透过两块后的强度是多少（W/m²）？`,
      ),
      I,
      "W/m^2",
      [
        ...(th !== 0
          ? [
              slip(
                (pol ? I0 : I0 / 2) * cos,
                t("Intensity goes as the square of the field: $\\cos^2\\theta$.", "强度与场的平方成正比：$\\cos^2\\theta$。"),
              ),
            ]
          : []),
        slip(
          pol ? (I0 / 2) * cos * cos : I0 * cos * cos,
          t(
            pol
              ? "Polarized light loses no half at the polarizer; only the $\\cos^2\\theta$ factor applies."
              : "Unpolarized light loses half at the first polarizer.",
            pol ? "偏振光在偏振片处不损失一半；只乘以 $\\cos^2\\theta$。" : "自然光通过第一块偏振片损失一半。",
          ),
        ),
        ...(th !== 0 && th !== 45
          ? [
              slip(
                (pol ? I0 : I0 / 2) * Math.sin(deg(th)) ** 2,
                t("$\\theta$ is measured from the axis, so use the cosine.", "$\\theta$ 从透振方向量起，所以用余弦。"),
              ),
            ]
          : []),
      ],
      t(
        `${pol ? "The light is already polarized, so Malus's law applies directly:" : "The first polarizer passes half the unpolarized light, $\\frac{I_0}{2}$, polarized along its axis; the second then applies Malus's law:"}

$$I = ${pol ? "I_0" : "\\frac{I_0}{2}"}\\cos^2\\theta = ${pol ? `${I0}` : `${I0 / 2}`} \\times \\cos^2 ${th}° \\approx ${sq(I, "W/m^2")}.$$

**Check.** At $0°$ ${pol ? "everything" : "half"} would pass and at $90°$ nothing; $${th}°$ lies between. ✓`,
        `${pol ? "光已经是偏振光，所以直接用马吕斯定律：" : "第一块偏振片让一半自然光通过，即 $\\frac{I_0}{2}$，沿其透振方向偏振；第二块再用马吕斯定律："}

$$I = ${pol ? "I_0" : "\\frac{I_0}{2}"}\\cos^2\\theta = ${pol ? `${I0}` : `${I0 / 2}`} \\times \\cos^2 ${th}° \\approx ${sq(I, "W/m^2")}.$$

**检验。** $0°$ 时${pol ? "全部" : "一半"}通过，$90°$ 时完全不通过；$${th}°$ 介于两者之间。✓`,
      ),
    );
  },
};

/** seriesCases are an unpolarized intensity in W/m² and the axes of the second and third polarizers in degrees, measured from the first. */
const seriesCases: readonly (readonly [number, number, number])[] = [
  [100, 45, 90],
  [200, 30, 90],
  [80, 60, 90],
  [500, 20, 60],
  [40, 15, 45],
  [300, 45, 105],
  [120, 30, 60],
  [1000, 10, 90],
  [60, 50, 80],
  [250, 70, 90],
  [400, 25, 100],
  [90, 40, 120],
];

const seriesKP: KnowledgePointDef = {
  id: "polarizers-in-series",
  title: t("Polarizers in series", "串联的偏振片"),
  explanation: t(
    `Each polarizer passes the component of the field along its axis and leaves the light polarized along that axis. So through a chain, apply $\\cos^2$ of the angle **between each polarizer and the one before it**:

$$I = \\frac{I_0}{2}\\cos^2\\theta_{12}\\cos^2\\theta_{23}\\cdots$$

for unpolarized light of intensity $I_0$. A surprising result: two crossed polarizers pass nothing, but slipping a third between them at $45°$ lets through $\\frac{I_0}{2} \\times \\frac12 \\times \\frac12 = \\frac{I_0}{8}$. The middle one rotates the polarization in two steps.

> **Watch out.** Use the angle between **neighbouring** polarizers, not each one's angle from the first.`,
    `每块偏振片让场沿其透振方向的分量通过，并使光变为沿该方向偏振。所以通过一串偏振片时，对**每块与前一块之间**的夹角取 $\\cos^2$：

$$I = \\frac{I_0}{2}\\cos^2\\theta_{12}\\cos^2\\theta_{23}\\cdots$$

其中 $I_0$ 为自然光的强度。一个出人意料的结果：两块正交偏振片完全不透光，但在它们之间以 $45°$ 插入第三块，就能透过 $\\frac{I_0}{2} \\times \\frac12 \\times \\frac12 = \\frac{I_0}{8}$。中间那块把偏振方向分两步转过去。

> **注意。** 要用**相邻**偏振片之间的夹角，不是每块相对第一块的角度。`,
  ),
  generate(rng) {
    const [I0, a2, a3] = rng.cycle(seriesCases);
    const c12 = Math.cos(deg(a2)) ** 2;
    const c23 = Math.cos(deg(a3 - a2)) ** 2;
    const I = (I0 / 2) * c12 * c23;
    return ask(
      t(
        `Unpolarized light of intensity $${I0}\\ \\mathrm{W/m^2}$ passes through three polarizers in turn. Measured from the first one's axis, the second's axis is at $${a2}°$ and the third's at $${a3}°$. What intensity comes out, in W/m²?`,
        `强度为 $${I0}\\ \\mathrm{W/m^2}$ 的自然光依次通过三块偏振片。从第一块的透振方向量起，第二块的透振方向在 $${a2}°$，第三块在 $${a3}°$。射出的强度是多少（W/m²）？`,
      ),
      I,
      "W/m^2",
      [
        slip(
          (I0 / 2) * Math.cos(deg(a3)) ** 2,
          t("The middle polarizer matters: it changes the light's polarization.", "中间的偏振片有作用：它改变了光的偏振方向。"),
        ),
        slip(
          (I0 / 2) * c12 * Math.cos(deg(a3)) ** 2,
          t(
            "The third polarizer's angle counts from the **second**, $\\theta_3 - \\theta_2$.",
            "第三块的角度要从**第二块**量起，即 $\\theta_3 - \\theta_2$。",
          ),
        ),
        slip(I0 * c12 * c23, t("Unpolarized light loses half at the first polarizer.", "自然光通过第一块偏振片损失一半。")),
      ],
      t(
        `After the first polarizer: $\\frac{I_0}{2} = ${I0 / 2}\\ \\mathrm{W/m^2}$. The second is $${a2}°$ from the first, the third $${a3 - a2}°$ from the second:

$$I = \\frac{I_0}{2}\\cos^2 ${a2}°\\cos^2 ${a3 - a2}° = ${I0 / 2} \\times ${s(c12)} \\times ${s(c23)} \\approx ${sq(I, "W/m^2")}.$$

**Check.** Without the middle polarizer the result would be $${s((I0 / 2) * Math.cos(deg(a3)) ** 2)}\\ \\mathrm{W/m^2}$; ${I > (I0 / 2) * Math.cos(deg(a3)) ** 2 ? "inserting it lets more through, by turning the polarization in steps" : "here it removes more light"}. ✓`,
        `通过第一块后：$\\frac{I_0}{2} = ${I0 / 2}\\ \\mathrm{W/m^2}$。第二块与第一块成 $${a2}°$，第三块与第二块成 $${a3 - a2}°$：

$$I = \\frac{I_0}{2}\\cos^2 ${a2}°\\cos^2 ${a3 - a2}° = ${I0 / 2} \\times ${s(c12)} \\times ${s(c23)} \\approx ${sq(I, "W/m^2")}.$$

**检验。** 没有中间那块，结果为 $${s((I0 / 2) * Math.cos(deg(a3)) ** 2)}\\ \\mathrm{W/m^2}$；${I > (I0 / 2) * Math.cos(deg(a3)) ** 2 ? "插入它反而透过更多，因为它分步转动了偏振方向" : "这里它挡掉了更多光"}。✓`,
      ),
    );
  },
};

/** plateCases are a crystal (English and Chinese names, birefringence |nₑ − nₒ|), a vacuum wavelength in nm, and the plate wanted. */
const plateCases: readonly (readonly [string, string, number, number, "quarter" | "half"])[] = [
  ["quartz", "石英", 0.0092, 589, "quarter"],
  ["calcite", "方解石", 0.172, 589, "quarter"],
  ["mica", "云母", 0.0045, 633, "half"],
  ["quartz", "石英", 0.0092, 1064, "half"],
  ["calcite", "方解石", 0.172, 405, "half"],
  ["mica", "云母", 0.0045, 532, "quarter"],
  ["quartz", "石英", 0.0092, 633, "quarter"],
  ["calcite", "方解石", 0.172, 1550, "quarter"],
  ["mica", "云母", 0.0045, 780, "half"],
  ["quartz", "石英", 0.0092, 532, "half"],
  ["calcite", "方解石", 0.172, 633, "half"],
  ["mica", "云母", 0.0045, 405, "quarter"],
];

const plateKP: KnowledgePointDef = {
  id: "wave-plates",
  title: t("Wave plates", "波片"),
  explanation: t(
    `The field of any polarized wave can be split into two perpendicular components, $E_x$ and $E_y$. In phase, they make **linear** polarization; equal and a quarter cycle apart, they make **circular** polarization, the field turning round at constant size; anything else is **elliptical**.

A **wave plate** shifts one component against the other. A birefringent crystal has two refractive indices for fields along its two axes, so a plate of thickness $d$ delays one by an optical path $|n_e - n_o|d$. A **quarter-wave plate** makes this $\\frac{\\lambda}{4}$ and turns linear light at $45°$ to its axes into circular light; a **half-wave plate** makes it $\\frac{\\lambda}{2}$ and rotates linear polarization:

$$d_{\\lambda/4} = \\frac{\\lambda}{4|n_e - n_o|},\\qquad d_{\\lambda/2} = \\frac{\\lambda}{2|n_e - n_o|}.$$

> **Watch out.** Divide by the **difference** of the indices, which is small; the plate is many wavelengths thick.`,
    `任何偏振波的场都可分解为两个相互垂直的分量 $E_x$ 和 $E_y$。同相时为**线**偏振；大小相等、相差四分之一周期时为**圆**偏振，场以不变的大小旋转；其他情况为**椭圆**偏振。

**波片**使一个分量相对另一个移相。双折射晶体对沿其两个轴的场有两个折射率，所以厚 $d$ 的晶片使一个分量多走光程 $|n_e - n_o|d$。**四分之一波片**使它为 $\\frac{\\lambda}{4}$，把与其轴成 $45°$ 的线偏振光变为圆偏振光；**半波片**使它为 $\\frac{\\lambda}{2}$，能转动线偏振的方向：

$$d_{\\lambda/4} = \\frac{\\lambda}{4|n_e - n_o|},\\qquad d_{\\lambda/2} = \\frac{\\lambda}{2|n_e - n_o|}.$$

> **注意。** 要除以折射率之**差**，它很小；波片有许多个波长厚。`,
  ),
  generate(rng) {
    const [en, zh, dn, nm, kind] = rng.cycle(plateCases);
    const q = kind === "quarter";
    const d = (nm * 1e-9) / ((q ? 4 : 2) * dn);
    return ask(
      t(
        `What is the thinnest ${q ? "quarter" : "half"}-wave plate of ${en}, with $|n_e - n_o| = ${dn}$, for light of vacuum wavelength $${nm}\\ \\mathrm{nm}$, in µm?`,
        `用${zh}（$|n_e - n_o| = ${dn}$）做真空波长 $${nm}\\ \\mathrm{nm}$ 的光的${q ? "四分之一" : "半"}波片，最薄是多少（µm）？`,
      ),
      d * 1e6,
      "µm",
      [
        slip(
          (nm * 1e-9 * 1e6) / ((q ? 2 : 4) * dn),
          t(
            q ? "A quarter-wave plate delays by $\\frac{\\lambda}{4}$." : "A half-wave plate delays by $\\frac{\\lambda}{2}$.",
            q ? "四分之一波片延迟 $\\frac{\\lambda}{4}$。" : "半波片延迟 $\\frac{\\lambda}{2}$。",
          ),
        ),
        slip(
          ((nm * 1e-9) / (q ? 4 : 2)) * 1e6,
          t("The delay is $|n_e - n_o|d$: divide by the birefringence.", "延迟是 $|n_e - n_o|d$：要除以双折射率差。"),
        ),
        slip(
          d * 1e9,
          t(
            "Convert nanometres to metres: $1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$.",
            "要把纳米化为米：$1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$。",
          ),
        ),
      ],
      t(
        `The plate must delay one component by $\\frac{\\lambda}{${q ? 4 : 2}}$ against the other, and the delay is $|n_e - n_o|d$:

$$d = \\frac{\\lambda}{${q ? 4 : 2}|n_e - n_o|} = \\frac{${s(nm * 1e-9)}}{${q ? 4 : 2} \\times ${dn}} \\approx ${sq(d, "m")} = ${sq(d * 1e6, "µm")}.$$

**Check.** That is about $${s(d / (nm * 1e-9))}$ wavelengths thick; plates ${q ? "three" : "five"} times as thick would serve too, but are more sensitive to the wavelength. ✓`,
        `波片要使一个分量相对另一个延迟 $\\frac{\\lambda}{${q ? 4 : 2}}$，延迟为 $|n_e - n_o|d$：

$$d = \\frac{\\lambda}{${q ? 4 : 2}|n_e - n_o|} = \\frac{${s(nm * 1e-9)}}{${q ? 4 : 2} \\times ${dn}} \\approx ${sq(d, "m")} = ${sq(d * 1e6, "µm")}.$$

**检验。** 它约有 $${s(d / (nm * 1e-9))}$ 个波长厚；厚 ${q ? "三" : "五"} 倍的波片也能用，但对波长更敏感。✓`,
      ),
    );
  },
};

/** wavePolarization is the topic of the polarization of electromagnetic waves: Malus's law, polarizers in series and wave plates. */
export const wavePolarization: TopicDef = {
  id: "polarization-of-electromagnetic-waves",
  title: t("Polarization of electromagnetic waves", "电磁波的偏振"),
  summary: t(
    "Linear, circular and elliptical polarization; Malus's law I = I₀cos²θ; polarizers in series; quarter- and half-wave plates.",
    "线偏振、圆偏振与椭圆偏振；马吕斯定律 I = I₀cos²θ；串联的偏振片；四分之一波片与半波片。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["plane-waves-in-vacuum", "polarization-and-lasers"],
  encompasses: [],
  intro: t(
    `A plane wave's electric field points across its direction of travel, and that leaves a choice: which way across. This is its polarization.

Polarizers select one direction, and Malus's law says how much gets through. Chains of them can do surprising things.

Crystals that treat two directions differently can turn one kind of polarization into another, as used in sunglasses, screens, 3D cinema and optical instruments.`,
    `平面波的电场垂直于传播方向，这还留下一个选择：指向哪个横向方向。这就是它的偏振。

偏振片选出一个方向，马吕斯定律说明能通过多少。几块偏振片串在一起会出现出人意料的结果。

对两个方向区别对待的晶体能把一种偏振变为另一种，用于太阳镜、显示屏、立体电影和光学仪器。`,
  ),
  knowledgePoints: [malusKP, seriesKP, plateKP],
};

// Waves in linear media and reflection at normal incidence

/** mediumCases are a medium's relative permittivity and relative permeability. */
const mediumCases: readonly (readonly [number, number])[] = [
  [2.25, 1],
  [4, 1],
  [80, 1],
  [1.77, 1],
  [12, 1],
  [9, 4],
  [2.6, 1],
  [6, 1.5],
  [3.8, 1],
  [16, 1],
  [5, 2],
  [1.0006, 1],
];

const linearMediumKP: KnowledgePointDef = {
  id: "speed-in-a-linear-medium",
  title: t("The speed of light in a linear medium", "线性介质中的光速"),
  explanation: t(
    `Inside a linear medium with no free charge or current, Maxwell's equations take the vacuum form with $\\varepsilon_0 \\to \\varepsilon = \\varepsilon_r\\varepsilon_0$ and $\\mu_0 \\to \\mu = \\mu_r\\mu_0$. Waves then travel at

$$v = \\frac{1}{\\sqrt{\\varepsilon\\mu}} = \\frac{c}{n},\\qquad n = \\sqrt{\\varepsilon_r\\mu_r},$$

which defines the **refractive index** $n$. For most transparent materials $\\mu_r \\approx 1$, so $n \\approx \\sqrt{\\varepsilon_r}$. In the wave, $B_0 = \\frac{E_0}{v}$, and the intensity is $I = \\frac12\\varepsilon vE_0^2$.

The permittivity here is the one at the wave's frequency: water's static $\\varepsilon_r = 80$ gives $n \\approx 9$ for radio waves, but for light its $n$ is $1.33$.

> **Watch out.** The index is the **square root** of $\\varepsilon_r\\mu_r$, not the product itself.`,
    `在没有自由电荷和电流的线性介质中，麦克斯韦方程组形式与真空中相同，只是 $\\varepsilon_0 \\to \\varepsilon = \\varepsilon_r\\varepsilon_0$，$\\mu_0 \\to \\mu = \\mu_r\\mu_0$。于是波速为

$$v = \\frac{1}{\\sqrt{\\varepsilon\\mu}} = \\frac{c}{n},\\qquad n = \\sqrt{\\varepsilon_r\\mu_r},$$

这定义了**折射率** $n$。对大多数透明材料 $\\mu_r \\approx 1$，所以 $n \\approx \\sqrt{\\varepsilon_r}$。波中 $B_0 = \\frac{E_0}{v}$，强度为 $I = \\frac12\\varepsilon vE_0^2$。

这里的介电常量是波的频率下的值：水的静态 $\\varepsilon_r = 80$ 使无线电波的 $n \\approx 9$，但对光它的 $n$ 是 $1.33$。

> **注意。** 折射率是 $\\varepsilon_r\\mu_r$ 的**平方根**，不是乘积本身。`,
  ),
  generate(rng) {
    const [er, mr] = rng.cycle(mediumCases);
    const n = Math.sqrt(er * mr);
    const v = c / n;
    return ask(
      t(
        `A wave travels through a linear medium with relative permittivity $${er}$ and relative permeability $${mr}$ at its frequency. What is its speed, in m/s? (${cTex}.)`,
        `一列波在线性介质中传播，在该频率下介质的相对介电常量为 $${er}$，相对磁导率为 $${mr}$。它的速度是多少（m/s）？（${cTex}。）`,
      ),
      v,
      "m/s",
      [
        slip(
          c / (er * mr),
          t("$n = \\sqrt{\\varepsilon_r\\mu_r}$: take the square root.", "$n = \\sqrt{\\varepsilon_r\\mu_r}$：要开平方。"),
        ),
        ...(mr !== 1
          ? [
              slip(
                c / Math.sqrt(er),
                t("Include the permeability: $n = \\sqrt{\\varepsilon_r\\mu_r}$.", "要计入磁导率：$n = \\sqrt{\\varepsilon_r\\mu_r}$。"),
              ),
            ]
          : []),
        slip(c * n, t("A medium slows the wave: $v = \\frac{c}{n}$.", "介质使波变慢：$v = \\frac{c}{n}$。")),
      ],
      t(
        `The refractive index is $n = \\sqrt{\\varepsilon_r\\mu_r} = \\sqrt{${er} \\times ${mr}} \\approx ${s(n)}$, so

$$v = \\frac{c}{n} = \\frac{3.00 \\times 10^{8}}{${s(n)}} \\approx ${sq(v, "m/s")}.$$

**Check.** $v = \\frac{1}{\\sqrt{\\varepsilon\\mu}}$ is less than $c$ for any medium with $\\varepsilon_r\\mu_r > 1$. ✓`,
        `折射率 $n = \\sqrt{\\varepsilon_r\\mu_r} = \\sqrt{${er} \\times ${mr}} \\approx ${s(n)}$，所以

$$v = \\frac{c}{n} = \\frac{3.00 \\times 10^{8}}{${s(n)}} \\approx ${sq(v, "m/s")}.$$

**检验。** 对任何 $\\varepsilon_r\\mu_r > 1$ 的介质，$v = \\frac{1}{\\sqrt{\\varepsilon\\mu}}$ 都小于 $c$。✓`,
      ),
    );
  },
};

/** normalCases are the refractive indices on the two sides of a boundary, with English and Chinese names. */
const normalCases: readonly (readonly [string, string, number, string, string, number])[] = [
  ["air", "空气", 1, "glass", "玻璃", 1.5],
  ["air", "空气", 1, "water", "水", 1.33],
  ["air", "空气", 1, "diamond", "金刚石", 2.42],
  ["water", "水", 1.33, "glass", "玻璃", 1.5],
  ["air", "空气", 1, "silicon", "硅", 3.5],
  ["glass", "玻璃", 1.5, "air", "空气", 1],
  ["air", "空气", 1, "germanium", "锗", 4],
  ["oil", "油", 1.47, "glass", "玻璃", 1.52],
  ["air", "空气", 1, "flint glass", "火石玻璃", 1.66],
  ["diamond", "金刚石", 2.42, "water", "水", 1.33],
  ["air", "空气", 1, "sapphire", "蓝宝石", 1.77],
  ["water", "水", 1.33, "air", "空气", 1],
];

const reflectanceKP: KnowledgePointDef = {
  id: "reflectance-at-normal-incidence",
  title: t("Reflectance at normal incidence", "正入射的反射率"),
  explanation: t(
    `A wave meeting a boundary head-on splits into a reflected and a transmitted wave. The boundary conditions, continuous tangential $\\vec E$ and $\\vec H$, give for the amplitudes

$$E_{0R} = \\frac{n_1 - n_2}{n_1 + n_2}E_{0I},\\qquad E_{0T} = \\frac{2n_1}{n_1 + n_2}E_{0I}.$$

The fractions of the intensity reflected and transmitted are

$$R = \\left(\\frac{n_1 - n_2}{n_1 + n_2}\\right)^2,\\qquad T = \\frac{n_2}{n_1}\\left(\\frac{2n_1}{n_1 + n_2}\\right)^2,$$

and $R + T = 1$. Air to glass reflects about $4\\%$ at each surface, which is why lenses are coated.

> **Watch out.** $R$ is the **square** of the amplitude ratio. It is the same whichever side the light comes from.`,
    `正对界面射来的波分为反射波和透射波。边界条件，即切向 $\\vec E$ 和 $\\vec H$ 连续，给出振幅

$$E_{0R} = \\frac{n_1 - n_2}{n_1 + n_2}E_{0I},\\qquad E_{0T} = \\frac{2n_1}{n_1 + n_2}E_{0I}.$$

被反射和透射的强度比例为

$$R = \\left(\\frac{n_1 - n_2}{n_1 + n_2}\\right)^2,\\qquad T = \\frac{n_2}{n_1}\\left(\\frac{2n_1}{n_1 + n_2}\\right)^2,$$

且 $R + T = 1$。空气到玻璃每个表面约反射 $4\\%$，所以透镜要镀膜。

> **注意。** $R$ 是振幅比的**平方**。无论光从哪一侧射来，它都相同。`,
  ),
  generate(rng) {
    const [e1, z1, n1, e2, z2, n2] = rng.cycle(normalCases);
    const r = (n1 - n2) / (n1 + n2);
    const R = r * r * 100;
    return ask(
      t(
        `Light passes from ${e1} ($n = ${n1}$) into ${e2} ($n = ${n2}$), meeting the flat boundary at normal incidence. What percentage of the intensity is reflected?`,
        `光从${z1}（$n = ${n1}$）垂直射入${z2}（$n = ${n2}$）的平直界面。被反射的强度占百分之几？`,
      ),
      R,
      "%",
      [
        slip(Math.abs(r) * 100, t("The reflectance is the **square** of the amplitude ratio.", "反射率是振幅比的**平方**。")),
        slip(100 - R, t("That is the transmitted part; the reflected part is $R$.", "那是透射部分；反射部分是 $R$。")),
        slip(((n2 - n1) / n2) ** 2 * 100, t("Divide by the **sum** of the indices.", "要除以折射率之**和**。")),
      ],
      t(
        `The amplitude ratio is $\\frac{n_1 - n_2}{n_1 + n_2} = \\frac{${n1} - ${n2}}{${n1} + ${n2}} \\approx ${s(r)}$, and the reflectance is its square:

$$R = \\left(\\frac{n_1 - n_2}{n_1 + n_2}\\right)^2 \\approx ${s(r * r)} = ${sq(R, "%")}.$$

**Check.** The transmittance is $T = \\frac{n_2}{n_1}\\left(\\frac{2n_1}{n_1 + n_2}\\right)^2 \\approx ${s((n2 / n1) * ((2 * n1) / (n1 + n2)) ** 2 * 100)}\\%$, and $R + T = 100\\%$. ✓`,
        `振幅比为 $\\frac{n_1 - n_2}{n_1 + n_2} = \\frac{${n1} - ${n2}}{${n1} + ${n2}} \\approx ${s(r)}$，反射率是它的平方：

$$R = \\left(\\frac{n_1 - n_2}{n_1 + n_2}\\right)^2 \\approx ${s(r * r)} = ${sq(R, "%")}.$$

**检验。** 透射率 $T = \\frac{n_2}{n_1}\\left(\\frac{2n_1}{n_1 + n_2}\\right)^2 \\approx ${s((n2 / n1) * ((2 * n1) / (n1 + n2)) ** 2 * 100)}\\%$，且 $R + T = 100\\%$。✓`,
      ),
    );
  },
};

/** amplitudeCases are an incident amplitude in V/m, the indices on the two sides, and whether the reflected or transmitted amplitude is asked. */
const amplitudeCases: readonly (readonly [number, number, number, "R" | "T"])[] = [
  [100, 1, 1.5, "T"],
  [50, 1, 1.33, "R"],
  [200, 1.5, 1, "T"],
  [80, 1, 2.42, "R"],
  [30, 1.33, 1.5, "T"],
  [500, 1, 3.5, "R"],
  [10, 2.42, 1, "T"],
  [400, 1.5, 1, "R"],
  [60, 1, 4, "T"],
  [150, 1.33, 1, "R"],
  [250, 1, 1.77, "T"],
  [20, 1, 1.66, "R"],
];

const amplitudeKP: KnowledgePointDef = {
  id: "reflected-and-transmitted-amplitudes",
  title: t("Reflected and transmitted amplitudes", "反射波与透射波的振幅"),
  explanation: t(
    `At normal incidence the two boundary conditions, $E_{0I} + E_{0R} = E_{0T}$ for $\\vec E$ and $n_1(E_{0I} - E_{0R}) = n_2E_{0T}$ for $\\vec H$, solve to

$$E_{0R} = \\frac{n_1 - n_2}{n_1 + n_2}E_{0I},\\qquad E_{0T} = \\frac{2n_1}{n_1 + n_2}E_{0I}.$$

When $n_2 > n_1$, $E_{0R}$ is negative: the reflected wave is **inverted**, like a pulse on a rope reflecting from a heavier rope. When $n_2 < n_1$ it is upright. The transmitted wave is never inverted, and going into a less dense medium its amplitude is **larger** than the incident one, though it carries less energy.

> **Watch out.** The numerator of the transmitted ratio is $2n_1$, the index of the side the wave comes **from**.`,
    `正入射时，两个边界条件，即 $\\vec E$ 的 $E_{0I} + E_{0R} = E_{0T}$ 和 $\\vec H$ 的 $n_1(E_{0I} - E_{0R}) = n_2E_{0T}$，解得

$$E_{0R} = \\frac{n_1 - n_2}{n_1 + n_2}E_{0I},\\qquad E_{0T} = \\frac{2n_1}{n_1 + n_2}E_{0I}.$$

当 $n_2 > n_1$ 时，$E_{0R}$ 为负：反射波**反相**，就像绳上的脉冲从较重的绳反射回来。当 $n_2 < n_1$ 时不反相。透射波从不反相；射入光疏介质时，它的振幅**大于**入射波，尽管携带的能量较少。

> **注意。** 透射比的分子是 $2n_1$，即波**来自**的那一侧的折射率。`,
  ),
  generate(rng) {
    const [E0, n1, n2, what] = rng.cycle(amplitudeCases);
    const rr = (n1 - n2) / (n1 + n2);
    const tt = (2 * n1) / (n1 + n2);
    if (what === "T") {
      const ET = tt * E0;
      return ask(
        t(
          `A plane wave of amplitude $${E0}\\ \\mathrm{V/m}$ in a medium of index $${n1}$ meets a medium of index $${n2}$ at normal incidence. What is the amplitude of the transmitted wave, in V/m?`,
          `折射率为 $${n1}$ 的介质中，振幅为 $${E0}\\ \\mathrm{V/m}$ 的平面波正入射到折射率为 $${n2}$ 的介质上。透射波的振幅是多少（V/m）？`,
        ),
        ET,
        "V/m",
        [
          slip(
            ((2 * n2) / (n1 + n2)) * E0,
            t("The numerator is $2n_1$, the index of the incident side.", "分子是 $2n_1$，即入射一侧的折射率。"),
          ),
          slip(tt * tt * E0, t("This ratio is for amplitudes; do not square it.", "这是振幅之比，不要平方。")),
          slip(
            (1 - Math.abs(rr)) * E0,
            t(
              "Amplitudes do not add to the incident one; the boundary conditions give $\\frac{2n_1}{n_1 + n_2}$.",
              "振幅之间不是简单相减；边界条件给出 $\\frac{2n_1}{n_1 + n_2}$。",
            ),
          ),
        ],
        t(
          `From the boundary conditions,

$$E_{0T} = \\frac{2n_1}{n_1 + n_2}E_{0I} = \\frac{2 \\times ${n1}}{${n1} + ${n2}} \\times ${E0} \\approx ${sq(ET, "V/m")}.$$

**Check.** $E_{0I} + E_{0R} = ${E0} + (${s(rr * E0)}) \\approx ${s(ET)}$, equal to $E_{0T}$, as continuity of tangential $\\vec E$ requires. ✓`,
          `由边界条件，

$$E_{0T} = \\frac{2n_1}{n_1 + n_2}E_{0I} = \\frac{2 \\times ${n1}}{${n1} + ${n2}} \\times ${E0} \\approx ${sq(ET, "V/m")}.$$

**检验。** $E_{0I} + E_{0R} = ${E0} + (${s(rr * E0)}) \\approx ${s(ET)}$，等于 $E_{0T}$，正如切向 $\\vec E$ 的连续性所要求的。✓`,
        ),
      );
    }
    const ER = rr * E0;
    return ask(
      t(
        `A plane wave of amplitude $${E0}\\ \\mathrm{V/m}$ in a medium of index $${n1}$ meets a medium of index $${n2}$ at normal incidence. What is the amplitude of the reflected wave, in V/m, with a negative sign if it is inverted?`,
        `折射率为 $${n1}$ 的介质中，振幅为 $${E0}\\ \\mathrm{V/m}$ 的平面波正入射到折射率为 $${n2}$ 的介质上。反射波的振幅是多少（V/m）？若反相则取负号。`,
      ),
      ER,
      "V/m",
      [
        slip(
          -ER,
          t(
            n2 > n1
              ? "Reflecting from a higher index, the wave is inverted: $E_{0R} < 0$."
              : "Reflecting from a lower index, the wave is not inverted.",
            n2 > n1 ? "从较高折射率反射时波反相：$E_{0R} < 0$。" : "从较低折射率反射时波不反相。",
          ),
        ),
        slip(rr * rr * E0, t("This ratio is for amplitudes; do not square it.", "这是振幅之比，不要平方。")),
        slip(tt * E0, t("That is the transmitted amplitude.", "那是透射波的振幅。")),
      ],
      t(
        `From the boundary conditions,

$$E_{0R} = \\frac{n_1 - n_2}{n_1 + n_2}E_{0I} = \\frac{${n1} - ${n2}}{${n1} + ${n2}} \\times ${E0} \\approx ${sq(ER, "V/m")}.$$

${ER < 0 ? "The sign is negative: reflecting from the denser medium inverts the wave." : "The sign is positive: reflecting from the less dense medium leaves the wave upright."}

**Check.** $E_{0I} + E_{0R} = ${s(E0 + ER)}\\ \\mathrm{V/m}$ equals $E_{0T} = \\frac{2n_1}{n_1 + n_2}E_{0I} = ${s(tt * E0)}\\ \\mathrm{V/m}$. ✓`,
        `由边界条件，

$$E_{0R} = \\frac{n_1 - n_2}{n_1 + n_2}E_{0I} = \\frac{${n1} - ${n2}}{${n1} + ${n2}} \\times ${E0} \\approx ${sq(ER, "V/m")}.$$

${ER < 0 ? "符号为负：从光密介质反射使波反相。" : "符号为正：从光疏介质反射，波不反相。"}

**检验。** $E_{0I} + E_{0R} = ${s(E0 + ER)}\\ \\mathrm{V/m}$，等于 $E_{0T} = \\frac{2n_1}{n_1 + n_2}E_{0I} = ${s(tt * E0)}\\ \\mathrm{V/m}$。✓`,
      ),
    );
  },
};

/** linearMedia is the topic of waves in linear media and their reflection and transmission at normal incidence. */
export const linearMedia: TopicDef = {
  id: "waves-in-linear-media-and-normal-incidence",
  title: t("Waves in linear media and normal incidence", "线性介质中的波与正入射"),
  summary: t(
    "n = √(εᵣμᵣ) and v = c/n; reflected and transmitted amplitudes and the reflectance R and transmittance T at normal incidence.",
    "n = √(εᵣμᵣ) 与 v = c/n；正入射时反射波与透射波的振幅，以及反射率 R 和透射率 T。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["boundary-conditions-in-electrodynamics", "plane-waves-in-vacuum"],
  encompasses: [],
  intro: t(
    `In glass, water or plastic, light still obeys Maxwell's equations, with the permittivity and permeability of the material. It travels more slowly, by the refractive index.

At the boundary between two materials the fields must satisfy the boundary conditions, and a single incident wave cannot do that alone: part of it is reflected.

At normal incidence the reflected and transmitted parts follow from two lines of algebra, and they explain why glass shines and why lenses are coated.`,
    `在玻璃、水或塑料中，光仍遵从麦克斯韦方程组，只是要用材料的介电常量和磁导率。它传播得更慢，慢的倍数就是折射率。

在两种材料的界面上，场必须满足边界条件，而单独一列入射波做不到这一点：一部分被反射。

正入射时，反射部分和透射部分由两行代数就能得出，它们解释了玻璃为什么会反光，透镜为什么要镀膜。`,
  ),
  knowledgePoints: [linearMediumKP, reflectanceKP, amplitudeKP],
};

// Fresnel equations and Brewster's angle

const brewsterFigure = fig(
  `${svgOpen(300, 220)}<rect x="20" y="110" width="260" height="100" fill="currentColor" fill-opacity="0.08" stroke="none"/><line x1="20" y1="110" x2="280" y2="110"/><line x1="150" y1="20" x2="150" y2="200" stroke-dasharray="4 3"/><line x1="70" y1="40" x2="150" y2="110" stroke-width="2"/><line x1="150" y1="110" x2="230" y2="40" stroke-width="2"/><line x1="150" y1="110" x2="216" y2="185" stroke-width="2"/><path d="M150 80 A30 30 0 0 0 128 90"/>${label(132, 72, `θ<tspan font-size="10" dy="3">B</tspan>`)}<path d="M160.5 100.8 L169.8 111.3 L159.2 120.5"/>${label(178, 122, "90°", "start")}${label(268, 100, "n₁", "end")}${label(268, 130, "n₂", "end")}</svg>`,
  "Light striking a boundary at Brewster's angle from the normal: the reflected and refracted rays leave at right angles to each other.",
  "光以布儒斯特角（从法线量起）射到界面上：反射光线与折射光线相互垂直。",
);

/** brewsterCases are the refractive indices on the incident and far sides. */
const brewsterCases: readonly (readonly [number, number])[] = [
  [1, 1.5],
  [1, 1.33],
  [1, 2.42],
  [1.33, 1.5],
  [1.5, 1],
  [1, 1.66],
  [1.33, 1],
  [1, 3.5],
  [1, 1.77],
  [1.5, 1.33],
  [1, 1.2],
  [2.42, 1],
];

const brewsterKP: KnowledgePointDef = {
  id: "brewsters-angle",
  title: t("Brewster's angle", "布儒斯特角"),
  explanation: t(
    `At oblique incidence the reflection depends on the polarization. For light polarized **in the plane of incidence** (p-polarized), the reflected amplitude vanishes at **Brewster's angle**:

$$\\tan\\theta_B = \\frac{n_2}{n_1}.$$

At that angle the reflected and refracted rays are at right angles: the dipoles driven in the second medium oscillate along the would-be reflected ray, and a dipole does not radiate along its own axis. So unpolarized light reflected at $\\theta_B$ comes off fully **s-polarized**, perpendicular to the plane of incidence. Polarizing sunglasses cut this glare.

{{figure 0}}

> **Watch out.** It is the **tangent**, with the far side's index on top; the sine of $\\frac{n_2}{n_1}$ gives the critical angle, a different thing.`,
    `斜入射时反射与偏振有关。对**在入射面内**偏振的光（p 偏振），反射振幅在**布儒斯特角**处为零：

$$\\tan\\theta_B = \\frac{n_2}{n_1}.$$

在这个角度，反射光线与折射光线相互垂直：第二种介质中被驱动的偶极子沿着本应是反射光线的方向振动，而偶极子不沿自身轴线辐射。所以以 $\\theta_B$ 反射的自然光完全是 **s 偏振**的，即垂直于入射面。偏振太阳镜就是用来消除这种眩光的。

{{figure 0}}

> **注意。** 用的是**正切**，远侧介质的折射率在分子上；$\\frac{n_2}{n_1}$ 的反正弦给出的是临界角，那是另一回事。`,
  ),
  figures: [brewsterFigure],
  generate(rng) {
    const [n1, n2] = rng.cycle(brewsterCases);
    const thB = Math.atan(n2 / n1) / deg(1);
    return ask(
      t(
        `Light travels in a medium of index $${n1}$ toward a flat boundary with a medium of index $${n2}$. At what angle from the normal is the reflected light completely polarized?`,
        `光在折射率为 $${n1}$ 的介质中射向与折射率为 $${n2}$ 的介质的平直界面。入射角（从法线量起）为多大时，反射光是完全偏振的？`,
      ),
      thB,
      "°",
      [
        slip(
          Math.atan(n1 / n2) / deg(1),
          t(
            "$\\tan\\theta_B = \\frac{n_2}{n_1}$: the far side's index goes on top.",
            "$\\tan\\theta_B = \\frac{n_2}{n_1}$：远侧的折射率在分子上。",
          ),
        ),
        ...(n2 < n1
          ? [
              slip(
                Math.asin(n2 / n1) / deg(1),
                t("That is the critical angle, where the sine equals $\\frac{n_2}{n_1}$.", "那是临界角，那里正弦等于 $\\frac{n_2}{n_1}$。"),
              ),
            ]
          : []),
        slip(90 - thB, t("Measure the angle from the normal, not from the surface.", "角度要从法线量起，不是从表面。")),
      ],
      t(
        `The p-polarized reflection vanishes at Brewster's angle, leaving the reflected light fully s-polarized:

$$\\theta_B = \\arctan\\frac{n_2}{n_1} = \\arctan\\frac{${n2}}{${n1}} \\approx ${s(thB)}°.$$

**Check.** By Snell's law the refraction angle is $${s(Math.asin((n1 / n2) * Math.sin(deg(thB))) / deg(1))}°$, and $\\theta_B$ plus it is $90°$: the reflected and refracted rays are perpendicular. ✓`,
        `p 偏振的反射在布儒斯特角处为零，于是反射光完全是 s 偏振的：

$$\\theta_B = \\arctan\\frac{n_2}{n_1} = \\arctan\\frac{${n2}}{${n1}} \\approx ${s(thB)}°.$$

**检验。** 由斯涅耳定律，折射角为 $${s(Math.asin((n1 / n2) * Math.sin(deg(thB))) / deg(1))}°$，它与 $\\theta_B$ 之和为 $90°$：反射光线与折射光线垂直。✓`,
      ),
    );
  },
};

/** fresnelCases are the indices on the incident and far sides and the angle of incidence in degrees. */
const fresnelCases: readonly (readonly [number, number, number])[] = [
  [1, 1.5, 30],
  [1, 1.5, 70],
  [1, 1.33, 45],
  [1, 2.42, 60],
  [1.33, 1.5, 40],
  [1, 1.5, 85],
  [1, 1.33, 80],
  [1.5, 1, 20],
  [1, 3.5, 30],
  [1, 1.66, 50],
  [1, 1.33, 20],
  [1, 2.42, 30],
];

/** fresnel gives the angle of refraction and the s and p amplitude reflection coefficients. */
function fresnel(n1: number, n2: number, th: number) {
  const ci = Math.cos(deg(th));
  const st = (n1 / n2) * Math.sin(deg(th));
  const ct = Math.sqrt(1 - st * st);
  return {
    thetaT: Math.asin(st) / deg(1),
    ci,
    ct,
    rs: (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct),
    rp: (n2 * ci - n1 * ct) / (n2 * ci + n1 * ct),
  };
}

const sReflectanceKP: KnowledgePointDef = {
  id: "reflectance-for-s-polarization",
  title: t("Reflectance for s-polarization", "s 偏振的反射率"),
  explanation: t(
    `For oblique incidence at angle $\\theta_I$, with refraction angle $\\theta_T$ from Snell's law, the boundary conditions give the **Fresnel equations**. For light polarized **perpendicular** to the plane of incidence (s, from the German *senkrecht*),

$$r_s = \\frac{n_1\\cos\\theta_I - n_2\\cos\\theta_T}{n_1\\cos\\theta_I + n_2\\cos\\theta_T},\\qquad R_s = r_s^2.$$

At normal incidence it reduces to $\\left(\\frac{n_1 - n_2}{n_1 + n_2}\\right)^2$. As the angle grows toward grazing, $R_s$ rises steadily to $100\\%$: a lake reflects the distant shore like a mirror.

> **Watch out.** Find $\\theta_T$ by Snell's law first, and use the **cosines** of the angles, which are measured from the normal.`,
    `斜入射时，入射角为 $\\theta_I$，由斯涅耳定律得折射角 $\\theta_T$，边界条件给出**菲涅耳公式**。对**垂直**于入射面偏振的光（s 偏振，来自德语 *senkrecht*），

$$r_s = \\frac{n_1\\cos\\theta_I - n_2\\cos\\theta_T}{n_1\\cos\\theta_I + n_2\\cos\\theta_T},\\qquad R_s = r_s^2.$$

正入射时它化为 $\\left(\\frac{n_1 - n_2}{n_1 + n_2}\\right)^2$。随着角度增大到掠射，$R_s$ 一直增大到 $100\\%$：湖面像镜子一样映出远处的岸。

> **注意。** 先用斯涅耳定律求 $\\theta_T$，再用这些角（从法线量起）的**余弦**。`,
  ),
  generate(rng) {
    const [n1, n2, th] = rng.cycle(fresnelCases);
    const f = fresnel(n1, n2, th);
    const R = f.rs * f.rs * 100;
    return ask(
      t(
        `s-polarized light in a medium of index $${n1}$ strikes a flat boundary with a medium of index $${n2}$ at $${th}°$ from the normal. What percentage of its intensity is reflected?`,
        `折射率为 $${n1}$ 的介质中的 s 偏振光，以与法线成 $${th}°$ 的角度射到与折射率为 $${n2}$ 的介质的平直界面上。被反射的强度占百分之几？`,
      ),
      R,
      "%",
      [
        slip(
          ((n1 - n2) / (n1 + n2)) ** 2 * 100,
          t("That is the normal-incidence value; at an angle use the Fresnel equation.", "那是正入射的值；斜入射要用菲涅耳公式。"),
        ),
        slip(Math.abs(f.rs) * 100, t("The reflectance is the **square** of $r_s$.", "反射率是 $r_s$ 的**平方**。")),
        slip(
          f.rp * f.rp * 100,
          t(
            "That is the p-polarized reflectance; s uses $n_1\\cos\\theta_I - n_2\\cos\\theta_T$.",
            "那是 p 偏振的反射率；s 偏振用 $n_1\\cos\\theta_I - n_2\\cos\\theta_T$。",
          ),
        ),
      ],
      t(
        `Snell's law gives $\\sin\\theta_T = \\frac{${n1}}{${n2}}\\sin ${th}°$, so $\\theta_T \\approx ${s(f.thetaT)}°$. Then

$$r_s = \\frac{${n1} \\times ${s(f.ci)} - ${n2} \\times ${s(f.ct)}}{${n1} \\times ${s(f.ci)} + ${n2} \\times ${s(f.ct)}} \\approx ${s(f.rs)},\\qquad R_s = r_s^2 \\approx ${sq(R, "%")}.$$

**Check.** At normal incidence the same surface reflects $${s(((n1 - n2) / (n1 + n2)) ** 2 * 100)}\\%$; s-reflection ${R > ((n1 - n2) / (n1 + n2)) ** 2 * 100 ? "grows" : "stays about the same"} at this angle. ✓`,
        `由斯涅耳定律 $\\sin\\theta_T = \\frac{${n1}}{${n2}}\\sin ${th}°$，得 $\\theta_T \\approx ${s(f.thetaT)}°$。于是

$$r_s = \\frac{${n1} \\times ${s(f.ci)} - ${n2} \\times ${s(f.ct)}}{${n1} \\times ${s(f.ci)} + ${n2} \\times ${s(f.ct)}} \\approx ${s(f.rs)},\\qquad R_s = r_s^2 \\approx ${sq(R, "%")}.$$

**检验。** 正入射时同一表面反射 $${s(((n1 - n2) / (n1 + n2)) ** 2 * 100)}\\%$；在这个角度，s 偏振的反射${R > ((n1 - n2) / (n1 + n2)) ** 2 * 100 ? "增大了" : "差不多"}。✓`,
      ),
    );
  },
};

const pReflectanceKP: KnowledgePointDef = {
  id: "reflectance-for-p-polarization",
  title: t("Reflectance for p-polarization", "p 偏振的反射率"),
  explanation: t(
    `For light polarized **in** the plane of incidence (p, for parallel), the Fresnel equation is

$$r_p = \\frac{n_2\\cos\\theta_I - n_1\\cos\\theta_T}{n_2\\cos\\theta_I + n_1\\cos\\theta_T},\\qquad R_p = r_p^2.$$

Its numerator vanishes at Brewster's angle, where $R_p = 0$; beyond it, $R_p$ rises again to $100\\%$ at grazing incidence. At every angle between, $R_p < R_s$, which is why reflected light is partly polarized perpendicular to the plane of incidence.

> **Watch out.** The p-formula has the indices **swapped** against the cosines compared with the s-formula: $n_2\\cos\\theta_I$, not $n_1\\cos\\theta_I$.`,
    `对在入射面**内**偏振的光（p 偏振，即平行），菲涅耳公式为

$$r_p = \\frac{n_2\\cos\\theta_I - n_1\\cos\\theta_T}{n_2\\cos\\theta_I + n_1\\cos\\theta_T},\\qquad R_p = r_p^2.$$

它的分子在布儒斯特角处为零，那里 $R_p = 0$；超过这个角，$R_p$ 又增大，到掠射时达到 $100\\%$。在其间的每个角度都有 $R_p < R_s$，所以反射光部分地垂直于入射面偏振。

> **注意。** 与 s 公式相比，p 公式中折射率与余弦的搭配**互换**：是 $n_2\\cos\\theta_I$，不是 $n_1\\cos\\theta_I$。`,
  ),
  generate(rng) {
    const [n1, n2, th] = rng.cycle(fresnelCases);
    const f = fresnel(n1, n2, th);
    const R = f.rp * f.rp * 100;
    const thB = Math.atan(n2 / n1) / deg(1);
    return ask(
      t(
        `p-polarized light in a medium of index $${n1}$ strikes a flat boundary with a medium of index $${n2}$ at $${th}°$ from the normal. What percentage of its intensity is reflected?`,
        `折射率为 $${n1}$ 的介质中的 p 偏振光，以与法线成 $${th}°$ 的角度射到与折射率为 $${n2}$ 的介质的平直界面上。被反射的强度占百分之几？`,
      ),
      R,
      "%",
      [
        slip(
          ((n1 - n2) / (n1 + n2)) ** 2 * 100,
          t("That is the normal-incidence value; at an angle use the Fresnel equation.", "那是正入射的值；斜入射要用菲涅耳公式。"),
        ),
        slip(
          f.rs * f.rs * 100,
          t(
            "That is the s-polarized reflectance; p uses $n_2\\cos\\theta_I - n_1\\cos\\theta_T$.",
            "那是 s 偏振的反射率；p 偏振用 $n_2\\cos\\theta_I - n_1\\cos\\theta_T$。",
          ),
        ),
        slip(Math.abs(f.rp) * 100, t("The reflectance is the **square** of $r_p$.", "反射率是 $r_p$ 的**平方**。")),
      ],
      t(
        `Snell's law gives $\\theta_T \\approx ${s(f.thetaT)}°$. Then

$$r_p = \\frac{${n2} \\times ${s(f.ci)} - ${n1} \\times ${s(f.ct)}}{${n2} \\times ${s(f.ci)} + ${n1} \\times ${s(f.ct)}} \\approx ${s(f.rp)},\\qquad R_p = r_p^2 \\approx ${sq(R, "%")}.$$

**Check.** Brewster's angle here is $${s(thB)}°$, where $R_p = 0$; the incidence is ${th < thB ? "below it" : "beyond it"}, and $R_p$ is less than $R_s \\approx ${s(f.rs * f.rs * 100)}\\%$. ✓`,
        `由斯涅耳定律得 $\\theta_T \\approx ${s(f.thetaT)}°$。于是

$$r_p = \\frac{${n2} \\times ${s(f.ci)} - ${n1} \\times ${s(f.ct)}}{${n2} \\times ${s(f.ci)} + ${n1} \\times ${s(f.ct)}} \\approx ${s(f.rp)},\\qquad R_p = r_p^2 \\approx ${sq(R, "%")}.$$

**检验。** 这里的布儒斯特角为 $${s(thB)}°$，那里 $R_p = 0$；入射角${th < thB ? "小于它" : "大于它"}，且 $R_p$ 小于 $R_s \\approx ${s(f.rs * f.rs * 100)}\\%$。✓`,
      ),
    );
  },
};

/** fresnelBrewster is the topic of oblique incidence: the Fresnel equations and Brewster's angle. */
export const fresnelBrewster: TopicDef = {
  id: "fresnel-equations-and-brewsters-angle",
  title: t("Oblique incidence: Fresnel equations and Brewster's angle", "斜入射：菲涅耳公式与布儒斯特角"),
  summary: t(
    "Brewster's angle tan θ_B = n₂/n₁, and the Fresnel reflectances for s- and p-polarized light at any angle.",
    "布儒斯特角 tan θ_B = n₂/n₁，以及任意角度下 s 偏振和 p 偏振光的菲涅耳反射率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["waves-in-linear-media-and-normal-incidence", "snells-law"],
  encompasses: [],
  intro: t(
    `When light meets a boundary at an angle, the boundary conditions still fix everything: the law of reflection, Snell's law, and how much is reflected.

How much depends on the polarization. The Fresnel equations give it separately for fields perpendicular to and in the plane of incidence.

One striking result is Brewster's angle, at which one polarization is not reflected at all, so reflected glare is polarized.`,
    `光以一定角度射到界面上时，边界条件仍然决定一切：反射定律、斯涅耳定律，以及反射多少。

反射多少与偏振有关。菲涅耳公式分别给出电场垂直于入射面和在入射面内两种情况的结果。

一个引人注目的结果是布儒斯特角：在这个角度，一种偏振完全不被反射，所以反射的眩光是偏振的。`,
  ),
  knowledgePoints: [brewsterKP, sReflectanceKP, pReflectanceKP],
};

// Waves in conductors and the skin depth

const skinFigure = fig(
  graph({ xMax: 6, xStep: 1, yMin: -1, yMax: 1, yStep: 0.5, xName: "z/δ", yName: "E/E₀", xLabelEvery: 1, yLabelEvery: 2 }, [
    { kind: "line", points: curve((x) => Math.exp(-x) * Math.cos(x), 0, 6, 120), accent: true },
    { kind: "line", points: curve((x) => Math.exp(-x), 0, 6), dashed: true },
    { kind: "line", points: curve((x) => -Math.exp(-x), 0, 6), dashed: true },
  ]),
  "A wave inside a conductor against depth in units of the skin depth: it oscillates with wavelength 2π skin depths while its amplitude falls as the dashed exponential envelope, to 1/e at one skin depth.",
  "导体内的波随深度（以趋肤深度为单位）的变化：它以 2π 个趋肤深度为波长振荡，振幅沿虚线所示的指数包络减小，在一个趋肤深度处降为 1/e。",
);

/** skinCases are a conductor (English and Chinese names, conductivity in S/m) and a frequency in Hz. */
const skinCases: readonly (readonly [string, string, number, number])[] = [
  ["copper", "铜", 5.96e7, 60],
  ["copper", "铜", 5.96e7, 1e6],
  ["aluminium", "铝", 3.5e7, 1e9],
  ["silver", "银", 6.3e7, 1e10],
  ["sea water", "海水", 4, 1000],
  ["gold", "金", 4.1e7, 1e8],
  ["copper", "铜", 5.96e7, 1e9],
  ["sea water", "海水", 4, 10],
  ["aluminium", "铝", 3.5e7, 50],
  ["graphite", "石墨", 7e4, 1e6],
  ["silver", "银", 6.3e7, 1e5],
  ["gold", "金", 4.1e7, 1e4],
];

const skinKP: KnowledgePointDef = {
  id: "skin-depth",
  title: t("The skin depth", "趋肤深度"),
  explanation: t(
    `In a conductor, free charge disappears almost at once, but the current $\\vec J = \\sigma\\vec E$ remains. It adds a term to the wave equation that makes the wavenumber complex: the wave oscillates and decays. In a good conductor, $\\sigma \\gg \\varepsilon\\omega$, both happen on the same scale, the **skin depth**

$$\\delta = \\sqrt{\\frac{2}{\\omega\\mu\\sigma}},$$

over which the amplitude falls by $\\frac{1}{e}$. High-frequency currents flow only in a thin skin of a wire; sea water stops radio waves within metres.

{{figure 0}}

> **Watch out.** $\\omega = 2\\pi f$, and the 2 inside the square root is easy to drop. For non-magnetic metals use $\\mu = \\mu_0$.`,
    `在导体中，自由电荷几乎立即消失，但电流 $\\vec J = \\sigma\\vec E$ 依然存在。它在波动方程中加了一项，使波数成为复数：波一边振荡一边衰减。在良导体中，$\\sigma \\gg \\varepsilon\\omega$，两者在同一尺度上发生，这个尺度就是**趋肤深度**

$$\\delta = \\sqrt{\\frac{2}{\\omega\\mu\\sigma}},$$

在这段距离上振幅降为 $\\frac{1}{e}$。高频电流只在导线表面的薄层中流动；海水在几米内就挡住了无线电波。

{{figure 0}}

> **注意。** $\\omega = 2\\pi f$，根号里的 2 很容易漏掉。对非磁性金属用 $\\mu = \\mu_0$。`,
  ),
  figures: [skinFigure],
  generate(rng) {
    const [en, zh, sigma, f] = rng.cycle(skinCases);
    const w = 2 * Math.PI * f;
    const d = Math.sqrt(2 / (w * mu0 * sigma));
    const big = d > 0.01;
    const scale = big ? 1 : 1e6;
    const unit = big ? "m" : "µm";
    return ask(
      t(
        `What is the skin depth of ${en}, of conductivity $${s(sigma)}\\ \\mathrm{S/m}$ and $\\mu = \\mu_0$, for a wave of frequency $${s(f)}\\ \\mathrm{Hz}$, in ${unit}? (${mu0Tex}.)`,
        `电导率为 $${s(sigma)}\\ \\mathrm{S/m}$、$\\mu = \\mu_0$ 的${zh}，对频率为 $${s(f)}\\ \\mathrm{Hz}$ 的波，趋肤深度是多少（${unit}）？（${mu0Tex}。）`,
      ),
      d * scale,
      unit,
      [
        slip(
          Math.sqrt(1 / (w * mu0 * sigma)) * scale,
          t(
            "$\\delta = \\sqrt{\\frac{2}{\\omega\\mu\\sigma}}$: keep the 2.",
            "$\\delta = \\sqrt{\\frac{2}{\\omega\\mu\\sigma}}$：要保留 2。",
          ),
        ),
        slip(Math.sqrt(2 / (f * mu0 * sigma)) * scale, t("Use $\\omega = 2\\pi f$.", "要用 $\\omega = 2\\pi f$。")),
        slip((2 / (w * mu0 * sigma)) * scale, t("Take the square root.", "要开平方。")),
      ],
      t(
        `With $\\omega = 2\\pi \\times ${s(f)} \\approx ${s(w)}\\ \\mathrm{rad/s}$,

$$\\delta = \\sqrt{\\frac{2}{\\omega\\mu_0\\sigma}} = \\sqrt{\\frac{2}{${s(w)} \\times 4\\pi \\times 10^{-7} \\times ${s(sigma)}}} \\approx ${sq(d * scale, unit)}.$$

**Check.** $\\delta$ falls as $\\frac{1}{\\sqrt f}$: a hundred times the frequency gives a tenth the depth. ✓`,
        `$\\omega = 2\\pi \\times ${s(f)} \\approx ${s(w)}\\ \\mathrm{rad/s}$，

$$\\delta = \\sqrt{\\frac{2}{\\omega\\mu_0\\sigma}} = \\sqrt{\\frac{2}{${s(w)} \\times 4\\pi \\times 10^{-7} \\times ${s(sigma)}}} \\approx ${sq(d * scale, unit)}.$$

**检验。** $\\delta$ 按 $\\frac{1}{\\sqrt f}$ 减小：频率增大一百倍，深度变为十分之一。✓`,
      ),
    );
  },
};

/** decayCases are a skin depth in µm and either a depth in µm asking the fraction of intensity left, or a fraction of amplitude in percent asking the depth. */
const decayCases: readonly (readonly ["left" | "depth", number, number])[] = [
  ["left", 2, 1],
  ["depth", 2, 1],
  ["left", 10, 5],
  ["depth", 65, 10],
  ["left", 0.8, 2],
  ["depth", 8, 0.1],
  ["left", 66, 33],
  ["depth", 1.5, 5],
  ["left", 3, 6],
  ["depth", 20, 50],
  ["left", 5, 0.5],
  ["depth", 0.6, 20],
];

const decayKP: KnowledgePointDef = {
  id: "attenuation-in-a-conductor",
  title: t("Attenuation in a conductor", "导体中的衰减"),
  explanation: t(
    `Inside a conductor the wave's amplitude falls as

$$E(z) = E_0e^{-z/\\delta},$$

and its intensity, which goes as the square of the amplitude, as $e^{-2z/\\delta}$. After one skin depth the amplitude is $37\\%$ and the intensity $14\\%$ of their values at the surface; after five skin depths almost nothing is left.

To find the depth at which the amplitude has fallen to a fraction $f$, take logarithms: $z = \\delta\\ln\\frac{1}{f}$.

> **Watch out.** Intensity falls twice as fast as amplitude: $e^{-2z/\\delta}$. And use the natural logarithm.`,
    `在导体内部，波的振幅按

$$E(z) = E_0e^{-z/\\delta}$$

减小，而强度与振幅的平方成正比，按 $e^{-2z/\\delta}$ 减小。经过一个趋肤深度，振幅为表面值的 $37\\%$，强度为 $14\\%$；经过五个趋肤深度，几乎什么都不剩了。

要求振幅降到比例 $f$ 的深度，取对数：$z = \\delta\\ln\\frac{1}{f}$。

> **注意。** 强度比振幅衰减快一倍：$e^{-2z/\\delta}$。并且要用自然对数。`,
  ),
  generate(rng) {
    const [what, d, v] = rng.cycle(decayCases);
    if (what === "left") {
      const frac = Math.exp((-2 * v) / d) * 100;
      return ask(
        t(
          `A wave enters a metal whose skin depth at its frequency is $${d}\\ \\mathrm{\\mu m}$. What percentage of the intensity at the surface remains $${v}\\ \\mathrm{\\mu m}$ inside?`,
          `一列波射入金属，在该频率下金属的趋肤深度为 $${d}\\ \\mathrm{\\mu m}$。在深入 $${v}\\ \\mathrm{\\mu m}$ 处，剩下表面强度的百分之几？`,
        ),
        frac,
        "%",
        [
          slip(
            Math.exp(-v / d) * 100,
            t(
              "That is the amplitude; the intensity goes as its square, $e^{-2z/\\delta}$.",
              "那是振幅；强度与它的平方成正比，$e^{-2z/\\delta}$。",
            ),
          ),
          slip(
            Math.exp((-2 * d) / v) * 100,
            t(
              "The exponent is depth over skin depth, $\\frac{2z}{\\delta}$, not the other way up.",
              "指数是深度除以趋肤深度，$\\frac{2z}{\\delta}$，不要倒过来。",
            ),
          ),
        ],
        t(
          `The amplitude falls as $e^{-z/\\delta}$, so the intensity falls as $e^{-2z/\\delta}$:

$$\\frac{I}{I_0} = e^{-2 \\times ${v}/${d}} = e^{-${s((2 * v) / d)}} \\approx ${sq(frac, "%")}.$$

**Check.** At one skin depth the intensity is $e^{-2} \\approx 13.5\\%$; this depth is $${s(v / d)}$ skin depths, so the answer is ${v > d ? "smaller" : v < d ? "larger" : "the same"}. ✓`,
          `振幅按 $e^{-z/\\delta}$ 减小，所以强度按 $e^{-2z/\\delta}$ 减小：

$$\\frac{I}{I_0} = e^{-2 \\times ${v}/${d}} = e^{-${s((2 * v) / d)}} \\approx ${sq(frac, "%")}.$$

**检验。** 一个趋肤深度处强度为 $e^{-2} \\approx 13.5\\%$；这个深度是 $${s(v / d)}$ 个趋肤深度，所以结果${v > d ? "更小" : v < d ? "更大" : "相同"}。✓`,
        ),
      );
    }
    const z = d * Math.log(100 / v);
    return ask(
      t(
        `A wave enters a metal whose skin depth at its frequency is $${d}\\ \\mathrm{\\mu m}$. At what depth has its amplitude fallen to $${v}\\%$ of its value at the surface, in µm?`,
        `一列波射入金属，在该频率下金属的趋肤深度为 $${d}\\ \\mathrm{\\mu m}$。在多深处它的振幅降为表面值的 $${v}\\%$（µm）？`,
      ),
      z,
      "µm",
      [
        slip(
          d * Math.log10(100 / v),
          t("Use the natural logarithm: $z = \\delta\\ln\\frac{1}{f}$.", "要用自然对数：$z = \\delta\\ln\\frac{1}{f}$。"),
        ),
        slip(
          z / 2,
          t("That would be for the intensity; the amplitude falls as $e^{-z/\\delta}$.", "那是强度的情况；振幅按 $e^{-z/\\delta}$ 减小。"),
        ),
      ],
      t(
        `Set $e^{-z/\\delta} = ${s(v / 100)}$ and take logarithms:

$$z = \\delta\\ln\\frac{1}{${s(v / 100)}} = ${d} \\times ${s(Math.log(100 / v))} \\approx ${sq(z, "µm")}.$$

**Check.** $e^{-${s(z / d)}} \\approx ${s(Math.exp(-z / d) * 100)}\\%$. ✓`,
        `令 $e^{-z/\\delta} = ${s(v / 100)}$，取对数：

$$z = \\delta\\ln\\frac{1}{${s(v / 100)}} = ${d} \\times ${s(Math.log(100 / v))} \\approx ${sq(z, "µm")}.$$

**检验。** $e^{-${s(z / d)}} \\approx ${s(Math.exp(-z / d) * 100)}\\%$。✓`,
      ),
    );
  },
};

/** conductorWaveCases are a conductor (English and Chinese names, conductivity in S/m) and a frequency in Hz. */
const conductorWaveCases: readonly (readonly [string, string, number, number])[] = [
  ["copper", "铜", 5.96e7, 1e6],
  ["sea water", "海水", 4, 1e4],
  ["aluminium", "铝", 3.5e7, 1e8],
  ["copper", "铜", 5.96e7, 60],
  ["silver", "银", 6.3e7, 1e9],
  ["sea water", "海水", 4, 100],
  ["gold", "金", 4.1e7, 1e7],
  ["graphite", "石墨", 7e4, 1e5],
  ["aluminium", "铝", 3.5e7, 1e3],
  ["copper", "铜", 5.96e7, 1e10],
  ["sea water", "海水", 4, 1e6],
  ["silver", "银", 6.3e7, 1e4],
];

const conductorWaveKP: KnowledgePointDef = {
  id: "wave-speed-in-a-conductor",
  title: t("Wavelength and speed in a conductor", "导体中的波长与波速"),
  explanation: t(
    `In a good conductor the real and imaginary parts of the wavenumber are equal, both $\\frac{1}{\\delta}$. So the wave inside has

$$\\lambda = 2\\pi\\delta,\\qquad v = \\frac{\\omega}{k} = \\omega\\delta.$$

These are tiny: a wave of a megahertz moves through copper at a few hundred metres per second. The magnetic field also lags the electric by $45°$ and is much larger than $\\frac{E}{c}$, so in a conductor the energy is mostly magnetic.

> **Watch out.** Inside a conductor the speed is $\\omega\\delta$, nothing like $c$ or $\\frac{c}{n}$.`,
    `在良导体中，波数的实部和虚部相等，都是 $\\frac{1}{\\delta}$。所以导体内的波

$$\\lambda = 2\\pi\\delta,\\qquad v = \\frac{\\omega}{k} = \\omega\\delta.$$

它们很小：一兆赫的波在铜中只以每秒几百米的速度传播。磁场还比电场落后 $45°$，并且远大于 $\\frac{E}{c}$，所以导体中的能量主要是磁能。

> **注意。** 导体内的波速是 $\\omega\\delta$，与 $c$ 或 $\\frac{c}{n}$ 完全不同。`,
  ),
  generate(rng) {
    const [en, zh, sigma, f] = rng.cycle(conductorWaveCases);
    const w = 2 * Math.PI * f;
    const d = Math.sqrt(2 / (w * mu0 * sigma));
    const v = w * d;
    return ask(
      t(
        `A wave of frequency $${s(f)}\\ \\mathrm{Hz}$ enters ${en}, of conductivity $${s(sigma)}\\ \\mathrm{S/m}$ and $\\mu = \\mu_0$. How fast does it travel inside, in m/s? (${mu0Tex}.)`,
        `频率为 $${s(f)}\\ \\mathrm{Hz}$ 的波射入电导率为 $${s(sigma)}\\ \\mathrm{S/m}$、$\\mu = \\mu_0$ 的${zh}。它在内部传播得多快（m/s）？（${mu0Tex}。）`,
      ),
      v,
      "m/s",
      [
        slip(
          f * d,
          t(
            "$v = \\frac{\\omega}{k} = \\omega\\delta$, with $\\omega = 2\\pi f$.",
            "$v = \\frac{\\omega}{k} = \\omega\\delta$，其中 $\\omega = 2\\pi f$。",
          ),
        ),
        slip(c, t("Inside a conductor the wave is far slower than $c$.", "在导体内，波比 $c$ 慢得多。")),
        slip(
          w * Math.sqrt(1 / (w * mu0 * sigma)),
          t(
            "$\\delta = \\sqrt{\\frac{2}{\\omega\\mu\\sigma}}$: keep the 2.",
            "$\\delta = \\sqrt{\\frac{2}{\\omega\\mu\\sigma}}$：要保留 2。",
          ),
        ),
      ],
      t(
        `First the skin depth: $\\delta = \\sqrt{\\frac{2}{\\omega\\mu_0\\sigma}} \\approx ${sq(d, "m")}$, with $\\omega \\approx ${s(w)}\\ \\mathrm{rad/s}$. In a good conductor $k = \\frac{1}{\\delta}$, so

$$v = \\omega\\delta = ${s(w)} \\times ${s(d)} \\approx ${sq(v, "m/s")}.$$

**Check.** The wavelength inside is $2\\pi\\delta \\approx ${s(2 * Math.PI * d)}\\ \\mathrm{m}$, and $f\\lambda$ gives the same speed. ✓`,
        `先求趋肤深度：$\\delta = \\sqrt{\\frac{2}{\\omega\\mu_0\\sigma}} \\approx ${sq(d, "m")}$，其中 $\\omega \\approx ${s(w)}\\ \\mathrm{rad/s}$。在良导体中 $k = \\frac{1}{\\delta}$，所以

$$v = \\omega\\delta = ${s(w)} \\times ${s(d)} \\approx ${sq(v, "m/s")}.$$

**检验。** 内部波长为 $2\\pi\\delta \\approx ${s(2 * Math.PI * d)}\\ \\mathrm{m}$，$f\\lambda$ 给出同样的速度。✓`,
      ),
    );
  },
};

/** conductorWaves is the topic of electromagnetic waves in conductors and the skin depth. */
export const conductorWaves: TopicDef = {
  id: "waves-in-conductors-and-skin-depth",
  title: t("Waves in conductors and the skin depth", "导体中的波与趋肤深度"),
  summary: t(
    "δ = √(2/ωμσ); how a wave decays inside a conductor, and its wavelength 2πδ and speed ωδ there.",
    "δ = √(2/ωμσ)；波在导体内如何衰减，以及那里的波长 2πδ 和波速 ωδ。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["waves-in-linear-media-and-normal-incidence"],
  encompasses: [],
  intro: t(
    `Metals are opaque and shiny. Both facts follow from Maxwell's equations once the free current $\\sigma\\vec E$ is included.

A wave entering a conductor drives currents that dissipate its energy, so it dies away within a short distance, the skin depth. Most of the incident wave is reflected instead.

The skin depth explains why high-frequency currents crowd to the surface of wires, why microwave cavities are silver-plated, and why submarines listen at very low frequencies.`,
    `金属不透明而有光泽。计入自由电流 $\\sigma\\vec E$ 后，这两点都可由麦克斯韦方程组得出。

射入导体的波驱动电流，电流耗散其能量，所以波在很短的距离内就消失了，这个距离就是趋肤深度。入射波的大部分则被反射。

趋肤深度解释了为什么高频电流挤在导线表面，为什么微波谐振腔要镀银，为什么潜艇要在很低的频率上接收信号。`,
  ),
  knowledgePoints: [skinKP, decayKP, conductorWaveKP],
};

// Dispersion and the plasma frequency

/** plasmaCases are free-electron densities in m⁻³. */
const plasmaCases: readonly number[] = [1e10, 1e11, 5e11, 1e12, 2e12, 3e10, 8e10, 4e11, 1e9, 6e12, 2.5e11, 1e13];

const plasmaKP: KnowledgePointDef = {
  id: "plasma-frequency",
  title: t("The plasma frequency", "等离子体频率"),
  explanation: t(
    `In a gas of free electrons, an ionized gas or **plasma**, a wave's field shakes the electrons, and their current changes how the wave travels. Solving Newton's law for the electrons with Maxwell's equations gives a refractive index

$$n^2 = 1 - \\frac{\\omega_p^2}{\\omega^2},\\qquad \\omega_p = \\sqrt{\\frac{n_ee^2}{\\varepsilon_0m_e}},$$

where $n_e$ is the number of free electrons per cubic metre. The **plasma frequency** in hertz is $f_p = \\frac{\\omega_p}{2\\pi} \\approx 8.98\\sqrt{n_e}\\ \\mathrm{Hz}$. Above $f_p$ the plasma is transparent; below it $n^2 < 0$, the wave cannot travel and is reflected.

> **Watch out.** $\\omega_p$ is in radians per second; divide by $2\\pi$ for hertz. The square root covers the whole fraction.`,
    `在自由电子气体中，即电离气体或**等离子体**中，波的电场使电子振动，电子的电流改变了波的传播方式。把电子的牛顿定律与麦克斯韦方程组联立，得到折射率

$$n^2 = 1 - \\frac{\\omega_p^2}{\\omega^2},\\qquad \\omega_p = \\sqrt{\\frac{n_ee^2}{\\varepsilon_0m_e}},$$

其中 $n_e$ 是每立方米的自由电子数。以赫兹计的**等离子体频率**为 $f_p = \\frac{\\omega_p}{2\\pi} \\approx 8.98\\sqrt{n_e}\\ \\mathrm{Hz}$。高于 $f_p$ 时等离子体是透明的；低于它时 $n^2 < 0$，波不能传播而被反射。

> **注意。** $\\omega_p$ 以弧度每秒为单位；除以 $2\\pi$ 才得赫兹。根号覆盖整个分式。`,
  ),
  generate(rng) {
    const ne = rng.cycle(plasmaCases);
    const wp = Math.sqrt((ne * e * e) / (eps0 * me));
    const fp = wp / (2 * Math.PI);
    return ask(
      t(
        `A layer of the ionosphere has $${s(ne)}$ free electrons per cubic metre. What is its plasma frequency $f_p$, in MHz? (${eTex}, ${meTex}, ${eps0Tex}.)`,
        `电离层的某一层每立方米有 $${s(ne)}$ 个自由电子。它的等离子体频率 $f_p$ 是多少（MHz）？（${eTex}，${meTex}，${eps0Tex}。）`,
      ),
      fp / 1e6,
      "MHz",
      [
        slip(
          wp / 1e6,
          t("That is $\\omega_p$ in rad/s; divide by $2\\pi$ for hertz.", "那是以 rad/s 计的 $\\omega_p$；除以 $2\\pi$ 才得赫兹。"),
        ),
        slip(
          (ne * e * e) / (eps0 * me) / (2 * Math.PI) / 1e6,
          t("Take the square root of $\\frac{n_ee^2}{\\varepsilon_0m_e}$.", "要对 $\\frac{n_ee^2}{\\varepsilon_0m_e}$ 开平方。"),
        ),
        slip(fp, t("Convert hertz to megahertz.", "要把赫兹化为兆赫。")),
      ],
      t(
        `The angular plasma frequency is

$$\\omega_p = \\sqrt{\\frac{n_ee^2}{\\varepsilon_0m_e}} = \\sqrt{\\frac{${s(ne)} \\times (1.6 \\times 10^{-19})^2}{8.85 \\times 10^{-12} \\times 9.11 \\times 10^{-31}}} \\approx ${sq(wp, "rad/s")},$$

so $f_p = \\frac{\\omega_p}{2\\pi} \\approx ${sq(fp, "Hz")} = ${sq(fp / 1e6, "MHz")}$.

**Check.** The rule $f_p \\approx 8.98\\sqrt{n_e}\\ \\mathrm{Hz}$ gives $${s(8.98 * Math.sqrt(ne))}\\ \\mathrm{Hz}$. ✓`,
        `等离子体角频率为

$$\\omega_p = \\sqrt{\\frac{n_ee^2}{\\varepsilon_0m_e}} = \\sqrt{\\frac{${s(ne)} \\times (1.6 \\times 10^{-19})^2}{8.85 \\times 10^{-12} \\times 9.11 \\times 10^{-31}}} \\approx ${sq(wp, "rad/s")},$$

所以 $f_p = \\frac{\\omega_p}{2\\pi} \\approx ${sq(fp, "Hz")} = ${sq(fp / 1e6, "MHz")}$。

**检验。** 经验式 $f_p \\approx 8.98\\sqrt{n_e}\\ \\mathrm{Hz}$ 给出 $${s(8.98 * Math.sqrt(ne))}\\ \\mathrm{Hz}$。✓`,
      ),
    );
  },
};

/** ionosphereCases are the highest frequencies in MHz reflected by a layer at vertical incidence. */
const ionosphereCases: readonly number[] = [3, 5, 9, 12, 2, 7, 4.5, 10, 1.5, 6, 8, 11];

const ionosphereKP: KnowledgePointDef = {
  id: "electron-density-from-reflection",
  title: t("Electron density from radio reflection", "由无线电反射求电子密度"),
  explanation: t(
    `A radio wave sent straight up is reflected where the ionosphere's plasma frequency reaches the wave's frequency, since above that height it cannot travel. The highest frequency a layer reflects at vertical incidence, its **critical frequency** $f_c$, is the plasma frequency at the layer's densest point. So **ionosondes** measure the electron density by sweeping the frequency:

$$n_e = \\frac{\\varepsilon_0m_e\\omega_p^2}{e^2} = \\frac{4\\pi^2\\varepsilon_0m_ef_c^2}{e^2}.$$

Waves above $f_c$ pass through into space, which is why satellites use microwaves while short-wave radio can hop round the Earth.

> **Watch out.** Square the frequency, and convert megahertz to hertz first; $\\omega = 2\\pi f$ brings the $4\\pi^2$.`,
    `垂直向上发射的无线电波在电离层等离子体频率达到波的频率处被反射，因为在那以上它不能传播。一层在垂直入射时能反射的最高频率，即其**临界频率** $f_c$，就是该层最稠密处的等离子体频率。所以**电离层测高仪**通过扫描频率来测量电子密度：

$$n_e = \\frac{\\varepsilon_0m_e\\omega_p^2}{e^2} = \\frac{4\\pi^2\\varepsilon_0m_ef_c^2}{e^2}.$$

高于 $f_c$ 的波穿过它进入太空，所以卫星用微波，而短波无线电能沿地球跳跃传播。

> **注意。** 频率要平方，并且先把兆赫化为赫兹；$\\omega = 2\\pi f$ 带来了 $4\\pi^2$。`,
  ),
  generate(rng) {
    const fMHz = rng.cycle(ionosphereCases);
    const f = fMHz * 1e6;
    const ne = (4 * Math.PI ** 2 * eps0 * me * f * f) / (e * e);
    return ask(
      t(
        `An ionosonde finds that the highest frequency a layer of the ionosphere reflects straight back is $${fMHz}\\ \\mathrm{MHz}$. What is the greatest density of free electrons in the layer, in m⁻³? (${eTex}, ${meTex}, ${eps0Tex}.)`,
        `电离层测高仪测得电离层某一层能垂直反射的最高频率为 $${fMHz}\\ \\mathrm{MHz}$。该层自由电子的最大密度是多少（m⁻³）？（${eTex}，${meTex}，${eps0Tex}。）`,
      ),
      ne,
      "m^-3",
      [
        slip(
          (eps0 * me * f * f) / (e * e),
          t("Use $\\omega = 2\\pi f$: the formula has $4\\pi^2f^2$.", "要用 $\\omega = 2\\pi f$：公式中是 $4\\pi^2f^2$。"),
        ),
        slip(
          (4 * Math.PI ** 2 * eps0 * me * fMHz * fMHz) / (e * e),
          t("Convert megahertz to hertz before squaring.", "平方之前要把兆赫化为赫兹。"),
        ),
        slip(
          (2 * Math.PI * eps0 * me * f) / (e * e),
          t("Square the angular frequency: $n_e \\propto \\omega_p^2$.", "角频率要平方：$n_e \\propto \\omega_p^2$。"),
        ),
      ],
      t(
        `At the layer's densest point the plasma frequency equals $f_c = ${s(f)}\\ \\mathrm{Hz}$, so $\\omega_p = 2\\pi f_c$ and

$$n_e = \\frac{4\\pi^2\\varepsilon_0m_ef_c^2}{e^2} = \\frac{4\\pi^2 \\times 8.85 \\times 10^{-12} \\times 9.11 \\times 10^{-31} \\times (${s(f)})^2}{(1.6 \\times 10^{-19})^2} \\approx ${sq(ne, "m^-3")}.$$

**Check.** $8.98\\sqrt{n_e} \\approx ${s(8.98 * Math.sqrt(ne))}\\ \\mathrm{Hz}$, the frequency we started from. ✓`,
        `在该层最稠密处等离子体频率等于 $f_c = ${s(f)}\\ \\mathrm{Hz}$，所以 $\\omega_p = 2\\pi f_c$，

$$n_e = \\frac{4\\pi^2\\varepsilon_0m_ef_c^2}{e^2} = \\frac{4\\pi^2 \\times 8.85 \\times 10^{-12} \\times 9.11 \\times 10^{-31} \\times (${s(f)})^2}{(1.6 \\times 10^{-19})^2} \\approx ${sq(ne, "m^-3")}.$$

**检验。** $8.98\\sqrt{n_e} \\approx ${s(8.98 * Math.sqrt(ne))}\\ \\mathrm{Hz}$，正是出发时的频率。✓`,
      ),
    );
  },
};

const dispersionFigure = fig(
  graph({ xMax: 4, xStep: 0.5, yMin: 0, yMax: 4, yStep: 0.5, xName: "f/fₚ", yName: "v/c", xLabelEvery: 2, yLabelEvery: 2 }, [
    { kind: "line", points: curve((x) => Math.sqrt(1 - 1 / (x * x)), 1, 4), accent: true },
    { kind: "line", points: curve((x) => Math.min(4, 1 / Math.sqrt(1 - 1 / (x * x))), 1.033, 4), dashed: true },
    { kind: "label", at: [3, Math.sqrt(1 - 1 / 9)], text: "vg", dir: "s" },
    { kind: "label", at: [3, 1 / Math.sqrt(1 - 1 / 9)], text: "vp", dir: "n" },
  ]),
  "Group velocity (solid) and phase velocity (dashed) of a wave in a plasma against frequency in units of the plasma frequency: below the plasma frequency no wave travels; just above it the group velocity is near zero and the phase velocity very large; at high frequency both approach c.",
  "等离子体中波的群速度（实线）和相速度（虚线）随频率（以等离子体频率为单位）的变化：低于等离子体频率时波不能传播；刚高于它时群速度接近零，相速度很大；高频时两者都趋于 c。",
);

/** speedCases are a plasma frequency and a wave frequency in MHz, and which velocity is asked. */
const speedCases: readonly (readonly [number, number, "group" | "phase"])[] = [
  [9, 12, "group"],
  [5, 6, "phase"],
  [3, 10, "group"],
  [8, 20, "phase"],
  [9, 9.5, "group"],
  [4, 5, "phase"],
  [6, 15, "group"],
  [10, 11, "phase"],
  [2, 3, "group"],
  [7, 14, "phase"],
  [5, 25, "group"],
  [9, 10, "phase"],
];

const plasmaSpeedKP: KnowledgePointDef = {
  id: "phase-and-group-velocity-in-a-plasma",
  title: t("Phase and group velocity in a plasma", "等离子体中的相速度与群速度"),
  explanation: t(
    `A medium whose refractive index depends on frequency is **dispersive**. A wave crest moves at the **phase velocity** $v_p = \\frac{\\omega}{k}$; a pulse, and the energy and information it carries, at the **group velocity** $v_g = \\frac{d\\omega}{dk}$. In a plasma, $\\omega^2 = \\omega_p^2 + c^2k^2$, so

$$v_p = \\frac{c}{\\sqrt{1 - f_p^2/f^2}},\\qquad v_g = c\\sqrt{1 - \\frac{f_p^2}{f^2}},\\qquad v_pv_g = c^2.$$

The phase velocity exceeds $c$, which breaks no law since crests carry no signal; the group velocity is always below $c$.

{{figure 0}}

> **Watch out.** The ratio of frequencies is **squared** under the root. Signals travel at $v_g$, not $v_p$.`,
    `折射率随频率变化的介质是**色散**介质。波峰以**相速度** $v_p = \\frac{\\omega}{k}$ 运动；脉冲及其携带的能量和信息以**群速度** $v_g = \\frac{d\\omega}{dk}$ 运动。在等离子体中 $\\omega^2 = \\omega_p^2 + c^2k^2$，所以

$$v_p = \\frac{c}{\\sqrt{1 - f_p^2/f^2}},\\qquad v_g = c\\sqrt{1 - \\frac{f_p^2}{f^2}},\\qquad v_pv_g = c^2.$$

相速度超过 $c$，这并不违反任何定律，因为波峰不携带信号；群速度总是小于 $c$。

{{figure 0}}

> **注意。** 根号下频率之比要**平方**。信号以 $v_g$ 传播，不是 $v_p$。`,
  ),
  figures: [dispersionFigure],
  generate(rng) {
    const [fp, f, kind] = rng.cycle(speedCases);
    const root = Math.sqrt(1 - (fp * fp) / (f * f));
    const group = kind === "group";
    const v = group ? c * root : c / root;
    return ask(
      t(
        `A radio wave of frequency $${f}\\ \\mathrm{MHz}$ travels through a plasma whose plasma frequency is $${fp}\\ \\mathrm{MHz}$. What is its ${group ? "group" : "phase"} velocity, in m/s? (${cTex}.)`,
        `频率为 $${f}\\ \\mathrm{MHz}$ 的无线电波穿过等离子体频率为 $${fp}\\ \\mathrm{MHz}$ 的等离子体。它的${group ? "群" : "相"}速度是多少（m/s）？（${cTex}。）`,
      ),
      v,
      "m/s",
      [
        slip(
          group ? c / root : c * root,
          t(
            group
              ? "That is the phase velocity; the group velocity is $c\\sqrt{1 - f_p^2/f^2}$, less than $c$."
              : "That is the group velocity; the phase velocity is $\\frac{c}{\\sqrt{1 - f_p^2/f^2}}$, more than $c$.",
            group
              ? "那是相速度；群速度是 $c\\sqrt{1 - f_p^2/f^2}$，小于 $c$。"
              : "那是群速度；相速度是 $\\frac{c}{\\sqrt{1 - f_p^2/f^2}}$，大于 $c$。",
          ),
        ),
        slip(group ? c * Math.sqrt(1 - fp / f) : c / Math.sqrt(1 - fp / f), t("Square the ratio of frequencies.", "频率之比要平方。")),
        slip(
          group ? c * root * root : c / (root * root),
          t("Take the square root of $1 - \\frac{f_p^2}{f^2}$.", "要对 $1 - \\frac{f_p^2}{f^2}$ 开平方。"),
        ),
      ],
      t(
        `$1 - \\frac{f_p^2}{f^2} = 1 - \\frac{${fp}^2}{${f}^2} \\approx ${s(root * root)}$, whose square root is $${s(root)}$. So

$$v_${group ? "g = c\\sqrt{1 - f_p^2/f^2}" : "p = \\frac{c}{\\sqrt{1 - f_p^2/f^2}}"} = ${group ? `3.00 \\times 10^{8} \\times ${s(root)}` : `\\frac{3.00 \\times 10^{8}}{${s(root)}}`} \\approx ${sq(v, "m/s")}.$$

**Check.** $v_pv_g = c^2$: the other velocity is $${s((c * c) / v)}\\ \\mathrm{m/s}$, and ${group ? "$v_g < c$" : "$v_p > c$"}, as it must be. ✓`,
        `$1 - \\frac{f_p^2}{f^2} = 1 - \\frac{${fp}^2}{${f}^2} \\approx ${s(root * root)}$，其平方根为 $${s(root)}$。所以

$$v_${group ? "g = c\\sqrt{1 - f_p^2/f^2}" : "p = \\frac{c}{\\sqrt{1 - f_p^2/f^2}}"} = ${group ? `3.00 \\times 10^{8} \\times ${s(root)}` : `\\frac{3.00 \\times 10^{8}}{${s(root)}}`} \\approx ${sq(v, "m/s")}.$$

**检验。** $v_pv_g = c^2$：另一个速度为 $${s((c * c) / v)}\\ \\mathrm{m/s}$，且${group ? "$v_g < c$" : "$v_p > c$"}，理应如此。✓`,
      ),
    );
  },
};

/** plasmaDispersion is the topic of dispersion and the propagation of waves in a plasma. */
export const plasmaDispersion: TopicDef = {
  id: "dispersion-and-the-plasma-frequency",
  title: t("Dispersion and the plasma frequency", "色散与等离子体频率"),
  summary: t(
    "The plasma frequency ω_p = √(nₑe²/ε₀mₑ), reflection from the ionosphere, and phase and group velocities in a dispersive medium.",
    "等离子体频率 ω_p = √(nₑe²/ε₀mₑ)、电离层的反射，以及色散介质中的相速度与群速度。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["waves-in-linear-media-and-normal-incidence"],
  encompasses: [],
  intro: t(
    `The refractive index of a material is not a fixed number: it depends on the frequency, because the charges inside respond differently to fast and slow fields. This is dispersion, and it is why a prism spreads white light into colours.

The simplest dispersive medium is a plasma of free electrons. Below a certain frequency, the plasma frequency, it reflects waves; above it, it lets them through.

In a dispersive medium a wave has two speeds: the crests move at the phase velocity, while pulses and the signals they carry move at the group velocity.`,
    `材料的折射率不是一个固定的数：它随频率而变，因为材料内部的电荷对快变和慢变的场响应不同。这就是色散，棱镜把白光分成各种颜色就是因为它。

最简单的色散介质是自由电子组成的等离子体。低于某个频率，即等离子体频率，它反射电磁波；高于这个频率，它让电磁波通过。

在色散介质中，波有两个速度：波峰以相速度运动，脉冲及其携带的信号以群速度运动。`,
  ),
  knowledgePoints: [plasmaKP, ionosphereKP, plasmaSpeedKP],
};

// Waveguides

const guideFigure = fig(
  `${svgOpen(320, 200)}<rect x="40" y="40" width="240" height="110" stroke-width="3"/>${[0.1, 0.25, 0.4, 0.5, 0.6, 0.75, 0.9]
    .map((u) => {
      const x = 40 + 240 * u;
      const h = 90 * Math.sin(Math.PI * u);
      return `<line x1="${x}" y1="${95 + h / 2}" x2="${x}" y2="${95 - h / 2}"/><path d="M${x - 4} ${95 - h / 2 + 7} l4 -7 l4 7" fill="currentColor"/>`;
    })
    .join(
      "",
    )}<path d="M40 172 h240 M40 166 v12 M280 166 v12"/>${label(160, 190, "a")}<path d="M296 40 v110 M290 40 h12 M290 150 h12"/>${label(308, 100, "b", "start")}${label(160, 26, "TE₁₀")}</svg>`,
  "Cross-section of a rectangular waveguide of width a and height b, with the electric field of the TE₁₀ mode: vertical arrows, longest at the middle and shrinking to nothing at the side walls.",
  "宽为 a、高为 b 的矩形波导的横截面，以及 TE₁₀ 模的电场：竖直的箭头，中间最长，到两侧壁处缩为零。",
);

/** cutoffCases are a guide's width and height in cm and the mode numbers m and n of a TE mode. */
const cutoffCases: readonly (readonly [number, number, number, number])[] = [
  [2.286, 1.016, 1, 0],
  [2.286, 1.016, 2, 0],
  [2.286, 1.016, 0, 1],
  [2.286, 1.016, 1, 1],
  [7.214, 3.404, 1, 0],
  [4.755, 2.215, 1, 1],
  [1.58, 0.79, 1, 0],
  [3.485, 1.58, 2, 0],
  [10.92, 5.46, 0, 1],
  [2.286, 1.016, 2, 1],
  [4.755, 2.215, 1, 0],
  [1.067, 0.432, 1, 1],
];

const cutoffKP: KnowledgePointDef = {
  id: "cutoff-frequency-of-a-waveguide-mode",
  title: t("Cutoff frequencies of a waveguide", "波导的截止频率"),
  explanation: t(
    `A **waveguide** is a hollow metal pipe that carries microwaves. At its perfectly conducting walls the tangential $\\vec E$ and normal $\\vec B$ must vanish, so only certain patterns, or **modes**, fit. In a rectangular guide of width $a$ and height $b$, the transverse electric modes $\\mathrm{TE}_{mn}$ have $m$ half-waves across $a$ and $n$ across $b$, and each travels only above its **cutoff frequency**

$$f_{mn} = \\frac{c}{2}\\sqrt{\\left(\\frac{m}{a}\\right)^2 + \\left(\\frac{n}{b}\\right)^2}.$$

{{figure 0}}

With $a > b$ the lowest is $\\mathrm{TE}_{10}$, with $f_{10} = \\frac{c}{2a}$: the guide must be at least half a wavelength wide.

> **Watch out.** Add the squares under the root, and keep the factor $\\frac{c}{2}$. Express $a$ and $b$ in metres.`,
    `**波导**是传输微波的空心金属管。在理想导体壁上，切向 $\\vec E$ 和法向 $\\vec B$ 必须为零，所以只有某些图样，即**模式**，能够存在。在宽为 $a$、高为 $b$ 的矩形波导中，横电模 $\\mathrm{TE}_{mn}$ 沿 $a$ 有 $m$ 个半波，沿 $b$ 有 $n$ 个半波，每个模式只在其**截止频率**以上才能传播：

$$f_{mn} = \\frac{c}{2}\\sqrt{\\left(\\frac{m}{a}\\right)^2 + \\left(\\frac{n}{b}\\right)^2}.$$

{{figure 0}}

当 $a > b$ 时最低的是 $\\mathrm{TE}_{10}$，$f_{10} = \\frac{c}{2a}$：波导宽度至少要有半个波长。

> **注意。** 根号下是平方和，并且要保留因子 $\\frac{c}{2}$。$a$ 和 $b$ 要用米表示。`,
  ),
  figures: [guideFigure],
  generate(rng) {
    const [a, b, m, n] = rng.cycle(cutoffCases);
    const A = a / 100;
    const B = b / 100;
    const f = (c / 2) * Math.hypot(m / A, n / B);
    return ask(
      t(
        `A rectangular waveguide is $${a}\\ \\mathrm{cm}$ wide and $${b}\\ \\mathrm{cm}$ high. What is the cutoff frequency of its $\\mathrm{TE}_{${m}${n}}$ mode, in GHz? (${cTex}.)`,
        `矩形波导宽 $${a}\\ \\mathrm{cm}$，高 $${b}\\ \\mathrm{cm}$。它的 $\\mathrm{TE}_{${m}${n}}$ 模的截止频率是多少（GHz）？（${cTex}。）`,
      ),
      f / 1e9,
      "GHz",
      [
        slip(
          (2 * f) / 1e9,
          t(
            "Keep the factor $\\frac{c}{2}$: a mode needs half-waves across the guide.",
            "要保留因子 $\\frac{c}{2}$：模式在波导横向上是半波。",
          ),
        ),
        slip(
          ((c / 2) * (m / A + n / B)) / 1e9,
          t("Add the **squares** under a square root, not the terms themselves.", "根号下要把**平方**相加，不是把各项直接相加。"),
        ),
        slip(
          ((c / 2) * Math.hypot(m / B, n / A)) / 1e9,
          t(
            "$m$ counts half-waves across the width $a$, $n$ across the height $b$.",
            "$m$ 是沿宽度 $a$ 的半波数，$n$ 是沿高度 $b$ 的半波数。",
          ),
        ),
        slip(f / 1e11, t("Convert centimetres to metres.", "要把厘米化为米。")),
      ],
      t(
        `With $a = ${s(A)}\\ \\mathrm{m}$ and $b = ${s(B)}\\ \\mathrm{m}$,

$$f_{${m}${n}} = \\frac{c}{2}\\sqrt{\\left(\\frac{${m}}{${s(A)}}\\right)^2 + \\left(\\frac{${n}}{${s(B)}}\\right)^2} \\approx ${sq(f, "Hz")} = ${sq(f / 1e9, "GHz")}.$$

**Check.** The free-space wavelength at cutoff is $\\frac{c}{f} \\approx ${s((c / f) * 100)}\\ \\mathrm{cm}$, comparable to the guide's size, as it should be. ✓`,
        `$a = ${s(A)}\\ \\mathrm{m}$，$b = ${s(B)}\\ \\mathrm{m}$，

$$f_{${m}${n}} = \\frac{c}{2}\\sqrt{\\left(\\frac{${m}}{${s(A)}}\\right)^2 + \\left(\\frac{${n}}{${s(B)}}\\right)^2} \\approx ${sq(f, "Hz")} = ${sq(f / 1e9, "GHz")}.$$

**检验。** 截止时的自由空间波长 $\\frac{c}{f} \\approx ${s((c / f) * 100)}\\ \\mathrm{cm}$，与波导尺寸相当，理应如此。✓`,
      ),
    );
  },
};

/** bandCases are a guide's width and height in cm. */
const bandCases: readonly (readonly [number, number])[] = [
  [2.286, 1.016],
  [7.214, 3.404],
  [4.755, 2.215],
  [1.58, 0.79],
  [3.485, 1.58],
  [10.92, 5.46],
  [2, 1.5],
  [3, 2],
  [1.067, 0.432],
  [5, 4],
  [2.5, 0.8],
  [6, 4],
];

const bandKP: KnowledgePointDef = {
  id: "single-mode-operation-of-a-waveguide",
  title: t("Single-mode operation", "单模工作"),
  explanation: t(
    `Each mode travels at its own speed, so a pulse carried by several modes at once would smear out. Waveguides are therefore run where **only one mode**, $\\mathrm{TE}_{10}$, can travel: above $f_{10} = \\frac{c}{2a}$ but below the next cutoff.

The next mode is whichever of $\\mathrm{TE}_{20}$, with $f_{20} = \\frac{c}{a}$, and $\\mathrm{TE}_{01}$, with $f_{01} = \\frac{c}{2b}$, has the lower cutoff. Standard guides are made with $a \\approx 2b$, so that the single-mode band runs up to twice $f_{10}$.

> **Watch out.** Compare **both** candidates; for a guide with $b > \\frac{a}{2}$, $\\mathrm{TE}_{01}$ comes first.`,
    `各个模式传播速度不同，所以同时由几个模式携带的脉冲会被拉散。因此波导工作在**只有一个模式** $\\mathrm{TE}_{10}$ 能传播的频段：高于 $f_{10} = \\frac{c}{2a}$，但低于下一个截止频率。

下一个模式是 $\\mathrm{TE}_{20}$（$f_{20} = \\frac{c}{a}$）和 $\\mathrm{TE}_{01}$（$f_{01} = \\frac{c}{2b}$）中截止频率较低的那个。标准波导做成 $a \\approx 2b$，使单模频段一直延伸到 $f_{10}$ 的两倍。

> **注意。** 要比较**两个**候选；对于 $b > \\frac{a}{2}$ 的波导，$\\mathrm{TE}_{01}$ 先出现。`,
  ),
  generate(rng) {
    const [a, b] = rng.cycle(bandCases);
    const A = a / 100;
    const B = b / 100;
    const f10 = c / (2 * A);
    const f20 = c / A;
    const f01 = c / (2 * B);
    const top = Math.min(f20, f01);
    const other = Math.max(f20, f01);
    const which = f01 < f20 ? "01" : "20";
    return ask(
      t(
        `A rectangular waveguide is $${a}\\ \\mathrm{cm}$ wide and $${b}\\ \\mathrm{cm}$ high. Up to what frequency, in GHz, does it carry only the $\\mathrm{TE}_{10}$ mode? (${cTex}.)`,
        `矩形波导宽 $${a}\\ \\mathrm{cm}$，高 $${b}\\ \\mathrm{cm}$。在多高的频率（GHz）以下它只传输 $\\mathrm{TE}_{10}$ 模？（${cTex}。）`,
      ),
      top / 1e9,
      "GHz",
      [
        slip(
          f10 / 1e9,
          t(
            "That is where $\\mathrm{TE}_{10}$ starts; the band ends at the next cutoff.",
            "那是 $\\mathrm{TE}_{10}$ 开始传播的频率；频段止于下一个截止频率。",
          ),
        ),
        slip(
          other / 1e9,
          t("The band ends at the **lower** of $f_{20}$ and $f_{01}$.", "频段止于 $f_{20}$ 和 $f_{01}$ 中**较低**的那个。"),
        ),
        slip(
          ((c / 2) * Math.hypot(1 / A, 1 / B)) / 1e9,
          t(
            "$\\mathrm{TE}_{11}$ is not the next mode: $\\mathrm{TE}_{20}$ or $\\mathrm{TE}_{01}$ comes first.",
            "下一个模式不是 $\\mathrm{TE}_{11}$：$\\mathrm{TE}_{20}$ 或 $\\mathrm{TE}_{01}$ 更早出现。",
          ),
        ),
      ],
      t(
        `The candidates for the next mode are

$$f_{20} = \\frac{c}{a} \\approx ${sq(f20 / 1e9, "GHz")},\\qquad f_{01} = \\frac{c}{2b} \\approx ${sq(f01 / 1e9, "GHz")}.$$

The lower is $f_{${which}}$, so the guide carries only $\\mathrm{TE}_{10}$ from $f_{10} = \\frac{c}{2a} \\approx ${sq(f10 / 1e9, "GHz")}$ up to $${sq(top / 1e9, "GHz")}$.

**Check.** ${which === "20" ? `Here $b \\le \\frac{a}{2}$, so $\\mathrm{TE}_{20}$ comes first and the band is a full factor of two.` : `Here $b > \\frac{a}{2}$, so $\\mathrm{TE}_{01}$ comes first and the band is narrower than a factor of two.`} ✓`,
        `下一个模式的候选为

$$f_{20} = \\frac{c}{a} \\approx ${sq(f20 / 1e9, "GHz")},\\qquad f_{01} = \\frac{c}{2b} \\approx ${sq(f01 / 1e9, "GHz")}.$$

较低的是 $f_{${which}}$，所以波导从 $f_{10} = \\frac{c}{2a} \\approx ${sq(f10 / 1e9, "GHz")}$ 到 $${sq(top / 1e9, "GHz")}$ 只传输 $\\mathrm{TE}_{10}$。

**检验。** ${which === "20" ? "这里 $b \\le \\frac{a}{2}$，所以 $\\mathrm{TE}_{20}$ 先出现，频段正好是两倍。" : "这里 $b > \\frac{a}{2}$，所以 $\\mathrm{TE}_{01}$ 先出现，频段不到两倍。"} ✓`,
      ),
    );
  },
};

/** guideCases are a guide's width in cm, a frequency in GHz for the TE₁₀ mode, and what is asked. */
const guideCases: readonly (readonly [number, number, "vg" | "lg"])[] = [
  [2.286, 10, "vg"],
  [2.286, 8, "lg"],
  [4.755, 4, "vg"],
  [7.214, 2.45, "lg"],
  [1.58, 12, "vg"],
  [2.286, 12, "lg"],
  [4.755, 5, "lg"],
  [7.214, 3, "vg"],
  [1.58, 15, "lg"],
  [2.286, 7, "vg"],
  [3.485, 5, "lg"],
  [3.485, 6, "vg"],
];

const guideSpeedKP: KnowledgePointDef = {
  id: "group-velocity-and-guide-wavelength",
  title: t("Group velocity and guide wavelength", "波导中的群速度与波导波长"),
  explanation: t(
    `A mode in a guide is like a plane wave bouncing between the walls at an angle, so it moves down the guide more slowly than $c$. With $f_c$ the mode's cutoff, the dispersion relation is $\\omega^2 = \\omega_c^2 + c^2k^2$, just as in a plasma, and

$$v_g = c\\sqrt{1 - \\frac{f_c^2}{f^2}},\\qquad \\lambda_g = \\frac{2\\pi}{k} = \\frac{\\lambda_0}{\\sqrt{1 - f_c^2/f^2}},$$

where $\\lambda_0 = \\frac{c}{f}$ is the free-space wavelength. The **guide wavelength** $\\lambda_g$, the distance between crests along the guide, is longer than $\\lambda_0$, and energy travels at $v_g < c$.

> **Watch out.** $\\lambda_g$ is **longer** than $\\lambda_0$: divide by the root. Near cutoff $v_g \\to 0$ and $\\lambda_g \\to \\infty$.`,
    `波导中的模式就像一列平面波以一定角度在壁间来回反射，所以它沿波导前进得比 $c$ 慢。设 $f_c$ 为该模式的截止频率，色散关系为 $\\omega^2 = \\omega_c^2 + c^2k^2$，与等离子体中的一样，

$$v_g = c\\sqrt{1 - \\frac{f_c^2}{f^2}},\\qquad \\lambda_g = \\frac{2\\pi}{k} = \\frac{\\lambda_0}{\\sqrt{1 - f_c^2/f^2}},$$

其中 $\\lambda_0 = \\frac{c}{f}$ 是自由空间波长。**波导波长** $\\lambda_g$，即沿波导相邻波峰的距离，比 $\\lambda_0$ 长，而能量以 $v_g < c$ 传播。

> **注意。** $\\lambda_g$ 比 $\\lambda_0$ **长**：要除以根式。接近截止时 $v_g \\to 0$，$\\lambda_g \\to \\infty$。`,
  ),
  generate(rng) {
    const [a, fG, kind] = rng.cycle(guideCases);
    const fc = c / (2 * (a / 100));
    const f = fG * 1e9;
    const root = Math.sqrt(1 - (fc * fc) / (f * f));
    const l0 = c / f;
    if (kind === "vg") {
      const vg = c * root;
      return ask(
        t(
          `Microwaves of frequency $${fG}\\ \\mathrm{GHz}$ travel in the $\\mathrm{TE}_{10}$ mode of a rectangular waveguide $${a}\\ \\mathrm{cm}$ wide. At what speed does their energy travel along the guide, in m/s? (${cTex}.)`,
          `频率为 $${fG}\\ \\mathrm{GHz}$ 的微波在宽 $${a}\\ \\mathrm{cm}$ 的矩形波导中以 $\\mathrm{TE}_{10}$ 模传播。它们的能量沿波导传播的速度是多少（m/s）？（${cTex}。）`,
        ),
        vg,
        "m/s",
        [
          slip(
            c / root,
            t("That is the phase velocity; energy moves at the group velocity, below $c$.", "那是相速度；能量以群速度传播，小于 $c$。"),
          ),
          slip(c * root * root, t("Take the square root of $1 - \\frac{f_c^2}{f^2}$.", "要对 $1 - \\frac{f_c^2}{f^2}$ 开平方。")),
          slip(c * Math.sqrt(1 - fc / f), t("Square the ratio of frequencies.", "频率之比要平方。")),
        ],
        t(
          `The cutoff of $\\mathrm{TE}_{10}$ is $f_c = \\frac{c}{2a} \\approx ${sq(fc / 1e9, "GHz")}$, so $\\sqrt{1 - \\frac{f_c^2}{f^2}} \\approx ${s(root)}$ and

$$v_g = c\\sqrt{1 - \\frac{f_c^2}{f^2}} \\approx 3.00 \\times 10^{8} \\times ${s(root)} \\approx ${sq(vg, "m/s")}.$$

**Check.** $v_g < c$, and the phase velocity $\\frac{c^2}{v_g} \\approx ${s(c / root)}\\ \\mathrm{m/s}$ exceeds $c$. ✓`,
          `$\\mathrm{TE}_{10}$ 的截止频率为 $f_c = \\frac{c}{2a} \\approx ${sq(fc / 1e9, "GHz")}$，所以 $\\sqrt{1 - \\frac{f_c^2}{f^2}} \\approx ${s(root)}$，

$$v_g = c\\sqrt{1 - \\frac{f_c^2}{f^2}} \\approx 3.00 \\times 10^{8} \\times ${s(root)} \\approx ${sq(vg, "m/s")}.$$

**检验。** $v_g < c$，而相速度 $\\frac{c^2}{v_g} \\approx ${s(c / root)}\\ \\mathrm{m/s}$ 超过 $c$。✓`,
        ),
      );
    }
    const lg = l0 / root;
    return ask(
      t(
        `Microwaves of frequency $${fG}\\ \\mathrm{GHz}$ travel in the $\\mathrm{TE}_{10}$ mode of a rectangular waveguide $${a}\\ \\mathrm{cm}$ wide. What is the guide wavelength, in cm? (${cTex}.)`,
        `频率为 $${fG}\\ \\mathrm{GHz}$ 的微波在宽 $${a}\\ \\mathrm{cm}$ 的矩形波导中以 $\\mathrm{TE}_{10}$ 模传播。波导波长是多少（cm）？（${cTex}。）`,
      ),
      lg * 100,
      "cm",
      [
        slip(l0 * 100, t("That is the free-space wavelength; in the guide it is longer.", "那是自由空间波长；在波导中更长。")),
        slip(
          l0 * root * 100,
          t("Divide by the root: $\\lambda_g$ is longer than $\\lambda_0$.", "要除以根式：$\\lambda_g$ 比 $\\lambda_0$ 长。"),
        ),
        slip(
          2 * a,
          t("$2a$ is the wavelength at cutoff, not in the guide at this frequency.", "$2a$ 是截止波长，不是这个频率下的波导波长。"),
        ),
      ],
      t(
        `The free-space wavelength is $\\lambda_0 = \\frac{c}{f} \\approx ${sq(l0 * 100, "cm")}$, and the cutoff of $\\mathrm{TE}_{10}$ is $f_c = \\frac{c}{2a} \\approx ${sq(fc / 1e9, "GHz")}$. So

$$\\lambda_g = \\frac{\\lambda_0}{\\sqrt{1 - f_c^2/f^2}} \\approx \\frac{${s(l0 * 100)}}{${s(root)}} \\approx ${sq(lg * 100, "cm")}.$$

**Check.** $\\lambda_g > \\lambda_0$, and $\\frac{1}{\\lambda_0^2} = \\frac{1}{\\lambda_g^2} + \\frac{1}{(2a)^2}$ holds. ✓`,
        `自由空间波长 $\\lambda_0 = \\frac{c}{f} \\approx ${sq(l0 * 100, "cm")}$，$\\mathrm{TE}_{10}$ 的截止频率 $f_c = \\frac{c}{2a} \\approx ${sq(fc / 1e9, "GHz")}$。所以

$$\\lambda_g = \\frac{\\lambda_0}{\\sqrt{1 - f_c^2/f^2}} \\approx \\frac{${s(l0 * 100)}}{${s(root)}} \\approx ${sq(lg * 100, "cm")}.$$

**检验。** $\\lambda_g > \\lambda_0$，并且 $\\frac{1}{\\lambda_0^2} = \\frac{1}{\\lambda_g^2} + \\frac{1}{(2a)^2}$ 成立。✓`,
      ),
    );
  },
};

/** waveguides is the topic of rectangular waveguides: modes, cutoffs and propagation. */
export const waveguides: TopicDef = {
  id: "rectangular-waveguides",
  title: t("Waveguides", "波导"),
  summary: t(
    "TE modes of a rectangular guide and their cutoffs f_mn, single-mode operation, group velocity and guide wavelength.",
    "矩形波导的 TE 模及其截止频率 f_mn、单模工作、群速度与波导波长。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["waves-in-linear-media-and-normal-incidence"],
  encompasses: [],
  intro: t(
    `Microwaves in radar, satellite links and particle accelerators are carried not by wires but by hollow metal pipes: waveguides.

The walls force the fields into particular patterns, the modes. Each mode can only travel above a cutoff frequency set by the size of the pipe, so a guide must be about half a wavelength wide.

Inside the guide the waves are dispersive, like waves in a plasma: energy moves more slowly than $c$, and crests are farther apart than in free space.`,
    `雷达、卫星链路和粒子加速器中的微波不是用导线，而是用空心金属管传输的：这就是波导。

管壁迫使场形成特定的图样，即模式。每个模式只能在由管子尺寸决定的截止频率以上传播，所以波导的宽度要有半个波长左右。

波导中的波是色散的，就像等离子体中的波：能量传播得比 $c$ 慢，波峰之间的距离比在自由空间中大。`,
  ),
  knowledgePoints: [cutoffKP, bandKP, guideSpeedKP],
};

// Potentials and gauges

/** potentialCases are the gradient of V in V/m along x and the rate of change of A in V/m along z. */
const potentialCases: readonly (readonly [number, number])[] = [
  [30, 40],
  [5, 12],
  [100, 100],
  [8, 15],
  [60, 25],
  [200, 150],
  [7, 24],
  [20, 21],
  [9, 40],
  [300, 400],
  [12, 35],
  [50, 120],
];

const fieldsFromPotentialsKP: KnowledgePointDef = {
  id: "fields-from-potentials",
  title: t("Fields from the potentials", "由势求场"),
  explanation: t(
    `Since $\\nabla \\cdot \\vec B = 0$ always, $\\vec B = \\nabla \\times \\vec A$ still holds when fields change. But Faraday's law now gives $\\nabla \\times \\left(\\vec E + \\frac{\\partial\\vec A}{\\partial t}\\right) = 0$, so it is $\\vec E + \\frac{\\partial\\vec A}{\\partial t}$, not $\\vec E$ alone, that is a gradient:

$$\\vec E = -\\nabla V - \\frac{\\partial\\vec A}{\\partial t},\\qquad \\vec B = \\nabla \\times \\vec A.$$

The scalar potential no longer gives the whole electric field: a changing vector potential adds an induced part.

> **Watch out.** Both terms carry a **minus** sign, and they are vectors: add them as components.`,
    `因为总有 $\\nabla \\cdot \\vec B = 0$，所以场随时间变化时 $\\vec B = \\nabla \\times \\vec A$ 仍成立。但法拉第定律现在给出 $\\nabla \\times \\left(\\vec E + \\frac{\\partial\\vec A}{\\partial t}\\right) = 0$，所以是 $\\vec E + \\frac{\\partial\\vec A}{\\partial t}$，而不是 $\\vec E$ 本身，才是梯度：

$$\\vec E = -\\nabla V - \\frac{\\partial\\vec A}{\\partial t},\\qquad \\vec B = \\nabla \\times \\vec A.$$

标量势不再给出全部电场：变化的矢量势增加了感应部分。

> **注意。** 两项都带**负**号，而且它们是矢量：要按分量相加。`,
  ),
  generate(rng) {
    const [g, r] = rng.cycle(potentialCases);
    const E = Math.hypot(g, r);
    return ask(
      t(
        `In a region, $V = ${g}x$ (volts, with $x$ in metres) and $\\vec A = ${r}t\\,\\hat z$ (in T·m, with $t$ in seconds). What is the magnitude of the electric field, in V/m?`,
        `某区域中 $V = ${g}x$（伏特，$x$ 以米计），$\\vec A = ${r}t\\,\\hat z$（T·m，$t$ 以秒计）。电场的大小是多少（V/m）？`,
      ),
      E,
      "V/m",
      [
        slip(
          g,
          t(
            "The changing $\\vec A$ adds $-\\frac{\\partial\\vec A}{\\partial t}$ to the field.",
            "变化的 $\\vec A$ 给场增加了 $-\\frac{\\partial\\vec A}{\\partial t}$。",
          ),
        ),
        slip(
          g + r,
          t(
            "The two parts point along $x$ and $z$: add them as perpendicular components.",
            "两部分分别沿 $x$ 和 $z$：要按相互垂直的分量相加。",
          ),
        ),
        slip(Math.abs(g - r), t("The two parts are perpendicular, not opposite.", "两部分相互垂直，不是相反。")),
      ],
      t(
        `$-\\nabla V = -${g}\\,\\hat x\\ \\mathrm{V/m}$ and $-\\frac{\\partial\\vec A}{\\partial t} = -${r}\\,\\hat z\\ \\mathrm{V/m}$, so

$$\\vec E = -${g}\\,\\hat x - ${r}\\,\\hat z,\\qquad |\\vec E| = \\sqrt{${g}^2 + ${r}^2} \\approx ${sq(E, "V/m")}.$$

**Check.** $\\vec A$ is uniform in space, so $\\vec B = \\nabla \\times \\vec A = 0$; the field is purely electric. ✓`,
        `$-\\nabla V = -${g}\\,\\hat x\\ \\mathrm{V/m}$，$-\\frac{\\partial\\vec A}{\\partial t} = -${r}\\,\\hat z\\ \\mathrm{V/m}$，所以

$$\\vec E = -${g}\\,\\hat x - ${r}\\,\\hat z,\\qquad |\\vec E| = \\sqrt{${g}^2 + ${r}^2} \\approx ${sq(E, "V/m")}.$$

**检验。** $\\vec A$ 在空间中均匀，所以 $\\vec B = \\nabla \\times \\vec A = 0$；场是纯电场。✓`,
      ),
    );
  },
};

/** gaugeCases are κ in λ = κxt (V/m), and a position in m or a time in s at which V′ or A′ is asked. */
const gaugeCases: readonly (readonly [number, "V" | "A", number])[] = [
  [5, "V", 2],
  [3, "A", 4],
  [10, "V", 0.5],
  [8, "A", 1.5],
  [2, "V", 7],
  [4, "A", 3],
  [6, "V", 1.2],
  [12, "A", 0.25],
  [7, "V", 3],
  [9, "A", 2],
  [15, "V", 0.4],
  [20, "A", 0.6],
];

const gaugeKP: KnowledgePointDef = {
  id: "gauge-transformations",
  title: t("Gauge transformations", "规范变换"),
  explanation: t(
    `The potentials are not unique. For any function $\\lambda(\\vec r, t)$, the **gauge transformation**

$$\\vec A' = \\vec A + \\nabla\\lambda,\\qquad V' = V - \\frac{\\partial\\lambda}{\\partial t}$$

leaves $\\vec E$ and $\\vec B$ unchanged: $\\nabla \\times \\nabla\\lambda = 0$, and in $\\vec E$ the two extra terms, $+\\nabla\\frac{\\partial\\lambda}{\\partial t}$ and $-\\frac{\\partial}{\\partial t}\\nabla\\lambda$, cancel. So the fields are physical and the potentials are a description, which we may choose to suit the problem. Even empty space, with $\\vec E = \\vec B = 0$, can be given non-zero potentials.

> **Watch out.** $V$ changes by **minus** the time derivative of $\\lambda$; $\\vec A$ by **plus** its gradient.`,
    `势不是唯一的。对任意函数 $\\lambda(\\vec r, t)$，**规范变换**

$$\\vec A' = \\vec A + \\nabla\\lambda,\\qquad V' = V - \\frac{\\partial\\lambda}{\\partial t}$$

不改变 $\\vec E$ 和 $\\vec B$：$\\nabla \\times \\nabla\\lambda = 0$，而在 $\\vec E$ 中多出的两项 $+\\nabla\\frac{\\partial\\lambda}{\\partial t}$ 和 $-\\frac{\\partial}{\\partial t}\\nabla\\lambda$ 相互抵消。所以场是物理的，势只是一种描述，可以按问题的需要选择。即使是 $\\vec E = \\vec B = 0$ 的空旷空间，也可以赋予非零的势。

> **注意。** $V$ 的改变量是 $\\lambda$ 对时间导数的**负**值；$\\vec A$ 的改变量是 $\\lambda$ 梯度的**正**值。`,
  ),
  generate(rng) {
    const [kappa, what, v] = rng.cycle(gaugeCases);
    if (what === "V") {
      const V = -kappa * v;
      return ask(
        t(
          `In empty space with $V = 0$ and $\\vec A = 0$, a gauge transformation uses $\\lambda = ${kappa}xt$ (in V·s, with $x$ in metres and $t$ in seconds). What is the new scalar potential $V'$ at $x = ${v}\\ \\mathrm{m}$, in V?`,
          `在 $V = 0$、$\\vec A = 0$ 的空旷空间中，用 $\\lambda = ${kappa}xt$（$x$ 以米计，$t$ 以秒计）做规范变换。在 $x = ${v}\\ \\mathrm{m}$ 处新的标量势 $V'$ 是多少（V）？`,
        ),
        V,
        "V",
        [
          slip(
            -V,
            t(
              "$V' = V - \\frac{\\partial\\lambda}{\\partial t}$: subtract the derivative.",
              "$V' = V - \\frac{\\partial\\lambda}{\\partial t}$：要减去导数。",
            ),
          ),
          slip(
            -kappa,
            t(
              `$\\frac{\\partial\\lambda}{\\partial t} = ${kappa}x$ still depends on $x$.`,
              `$\\frac{\\partial\\lambda}{\\partial t} = ${kappa}x$ 仍与 $x$ 有关。`,
            ),
          ),
        ],
        t(
          `$\\frac{\\partial\\lambda}{\\partial t} = ${kappa}x$, so $V' = V - \\frac{\\partial\\lambda}{\\partial t} = -${kappa}x$, and at $x = ${v}\\ \\mathrm{m}$

$$V' = -${kappa} \\times ${v} = ${sq(V, "V")}.$$

**Check.** The new potentials give $\\vec A' = \\nabla\\lambda = ${kappa}t\\,\\hat x$, and $\\vec E' = -\\nabla V' - \\frac{\\partial\\vec A'}{\\partial t} = ${kappa}\\,\\hat x - ${kappa}\\,\\hat x = 0$: still no field. ✓`,
          `$\\frac{\\partial\\lambda}{\\partial t} = ${kappa}x$，所以 $V' = V - \\frac{\\partial\\lambda}{\\partial t} = -${kappa}x$，在 $x = ${v}\\ \\mathrm{m}$ 处

$$V' = -${kappa} \\times ${v} = ${sq(V, "V")}.$$

**检验。** 新的势给出 $\\vec A' = \\nabla\\lambda = ${kappa}t\\,\\hat x$，而 $\\vec E' = -\\nabla V' - \\frac{\\partial\\vec A'}{\\partial t} = ${kappa}\\,\\hat x - ${kappa}\\,\\hat x = 0$：仍然没有场。✓`,
        ),
      );
    }
    const A = kappa * v;
    return ask(
      t(
        `In empty space with $V = 0$ and $\\vec A = 0$, a gauge transformation uses $\\lambda = ${kappa}xt$ (with $x$ in metres and $t$ in seconds). What is the $x$-component of the new vector potential $\\vec A'$ at $t = ${v}\\ \\mathrm{s}$, in T·m?`,
        `在 $V = 0$、$\\vec A = 0$ 的空旷空间中，用 $\\lambda = ${kappa}xt$（$x$ 以米计，$t$ 以秒计）做规范变换。在 $t = ${v}\\ \\mathrm{s}$ 时新的矢量势 $\\vec A'$ 的 $x$ 分量是多少（T·m）？`,
      ),
      A,
      "T·m",
      [
        slip(-A, t("$\\vec A' = \\vec A + \\nabla\\lambda$: add the gradient.", "$\\vec A' = \\vec A + \\nabla\\lambda$：要加上梯度。")),
        slip(
          kappa,
          t(
            `$\\frac{\\partial\\lambda}{\\partial x} = ${kappa}t$ still depends on $t$.`,
            `$\\frac{\\partial\\lambda}{\\partial x} = ${kappa}t$ 仍与 $t$ 有关。`,
          ),
        ),
      ],
      t(
        `$\\nabla\\lambda = ${kappa}t\\,\\hat x$, so $\\vec A' = \\vec A + \\nabla\\lambda = ${kappa}t\\,\\hat x$, and at $t = ${v}\\ \\mathrm{s}$

$$A'_x = ${kappa} \\times ${v} = ${sq(A, "T·m")}.$$

**Check.** $\\vec B' = \\nabla \\times \\vec A' = 0$, and with $V' = -${kappa}x$ the electric field $${kappa}\\,\\hat x - ${kappa}\\,\\hat x$ is zero too: the physics is unchanged. ✓`,
        `$\\nabla\\lambda = ${kappa}t\\,\\hat x$，所以 $\\vec A' = \\vec A + \\nabla\\lambda = ${kappa}t\\,\\hat x$，在 $t = ${v}\\ \\mathrm{s}$ 时

$$A'_x = ${kappa} \\times ${v} = ${sq(A, "T·m")}.$$

**检验。** $\\vec B' = \\nabla \\times \\vec A' = 0$，而 $V' = -${kappa}x$ 使电场 $${kappa}\\,\\hat x - ${kappa}\\,\\hat x$ 也为零：物理没有改变。✓`,
      ),
    );
  },
};

/** lorenzCases are either a rate of change of V in V/s asking ∇·A in pT, or ∇·A in pT asking the rate of V in V/s. */
const lorenzCases: readonly (readonly ["divA" | "dV", number])[] = [
  ["divA", 9e6],
  ["dV", 50],
  ["divA", 4.5e7],
  ["dV", 2],
  ["divA", 1.8e8],
  ["dV", 300],
  ["divA", 2.7e6],
  ["dV", 10],
  ["divA", 9e9],
  ["dV", 0.5],
  ["divA", 3.6e7],
  ["dV", 80],
];

const lorenzKP: KnowledgePointDef = {
  id: "the-lorenz-gauge",
  title: t("The Lorenz gauge", "洛伦茨规范"),
  explanation: t(
    `A gauge is chosen by adding one condition on the potentials. The **Coulomb gauge**, $\\nabla \\cdot \\vec A = 0$, keeps $V$ as in electrostatics but makes $\\vec A$ awkward. The **Lorenz gauge**,

$$\\nabla \\cdot \\vec A = -\\frac{1}{c^2}\\frac{\\partial V}{\\partial t},$$

treats $V$ and $\\vec A$ alike: Maxwell's equations become four wave equations of the same form,

$$\\nabla^2V - \\frac{1}{c^2}\\frac{\\partial^2V}{\\partial t^2} = -\\frac{\\rho}{\\varepsilon_0},\\qquad \\nabla^2\\vec A - \\frac{1}{c^2}\\frac{\\partial^2\\vec A}{\\partial t^2} = -\\mu_0\\vec J,$$

each sourced by charge or current, and it suits relativity.

> **Watch out.** The factor is $\\frac{1}{c^2}$, which makes $\\nabla \\cdot \\vec A$ tiny in tesla; mind the minus sign.`,
    `规范通过给势加一个条件来选定。**库仑规范** $\\nabla \\cdot \\vec A = 0$ 使 $V$ 保持静电学中的形式，但 $\\vec A$ 变得难处理。**洛伦茨规范**

$$\\nabla \\cdot \\vec A = -\\frac{1}{c^2}\\frac{\\partial V}{\\partial t}$$

对 $V$ 和 $\\vec A$ 一视同仁：麦克斯韦方程组变为四个形式相同的波动方程，

$$\\nabla^2V - \\frac{1}{c^2}\\frac{\\partial^2V}{\\partial t^2} = -\\frac{\\rho}{\\varepsilon_0},\\qquad \\nabla^2\\vec A - \\frac{1}{c^2}\\frac{\\partial^2\\vec A}{\\partial t^2} = -\\mu_0\\vec J,$$

各自以电荷或电流为源，而且它适合相对论。

> **注意。** 因子是 $\\frac{1}{c^2}$，它使 $\\nabla \\cdot \\vec A$ 以特斯拉计很小；注意负号。`,
  ),
  generate(rng) {
    const [what, v] = rng.cycle(lorenzCases);
    if (what === "divA") {
      const div = -v / (c * c);
      return ask(
        t(
          `At a point, the scalar potential rises at $\\frac{\\partial V}{\\partial t} = ${s(v)}\\ \\mathrm{V/s}$. In the Lorenz gauge, what is $\\nabla \\cdot \\vec A$ there, in pT? (${cTex}.)`,
          `某点的标量势以 $\\frac{\\partial V}{\\partial t} = ${s(v)}\\ \\mathrm{V/s}$ 增大。在洛伦茨规范下，该点的 $\\nabla \\cdot \\vec A$ 是多少（pT）？（${cTex}。）`,
        ),
        div * 1e12,
        "pT",
        [
          slip(
            -div * 1e12,
            t(
              "The Lorenz condition has a minus sign: $\\nabla \\cdot \\vec A = -\\frac{1}{c^2}\\frac{\\partial V}{\\partial t}$.",
              "洛伦茨条件带负号：$\\nabla \\cdot \\vec A = -\\frac{1}{c^2}\\frac{\\partial V}{\\partial t}$。",
            ),
          ),
          slip((-v / c) * 1e12, t("Divide by $c^2$, not $c$.", "要除以 $c^2$，不是 $c$。")),
        ],
        t(
          `The Lorenz condition gives

$$\\nabla \\cdot \\vec A = -\\frac{1}{c^2}\\frac{\\partial V}{\\partial t} = -\\frac{${s(v)}}{(3.00 \\times 10^{8})^2} \\approx ${sq(div, "T")} = ${sq(div * 1e12, "pT")}.$$

**Check.** $\\frac{\\mathrm{V/s}}{\\mathrm{m^2/s^2}} = \\frac{\\mathrm{V \\cdot s}}{\\mathrm{m^2}} = \\mathrm{T}$, the unit of $\\nabla \\cdot \\vec A$. ✓`,
          `洛伦茨条件给出

$$\\nabla \\cdot \\vec A = -\\frac{1}{c^2}\\frac{\\partial V}{\\partial t} = -\\frac{${s(v)}}{(3.00 \\times 10^{8})^2} \\approx ${sq(div, "T")} = ${sq(div * 1e12, "pT")}.$$

**检验。** $\\frac{\\mathrm{V/s}}{\\mathrm{m^2/s^2}} = \\frac{\\mathrm{V \\cdot s}}{\\mathrm{m^2}} = \\mathrm{T}$，正是 $\\nabla \\cdot \\vec A$ 的单位。✓`,
        ),
      );
    }
    const rate = -c * c * v * 1e-12;
    return ask(
      t(
        `At a point, $\\nabla \\cdot \\vec A = ${v}\\ \\mathrm{pT}$. In the Lorenz gauge, at what rate is the scalar potential changing there, $\\frac{\\partial V}{\\partial t}$, in V/s? (${cTex}.)`,
        `某点的 $\\nabla \\cdot \\vec A = ${v}\\ \\mathrm{pT}$。在洛伦茨规范下，该点标量势的变化率 $\\frac{\\partial V}{\\partial t}$ 是多少（V/s）？（${cTex}。）`,
      ),
      rate,
      "V/s",
      [
        slip(
          -rate,
          t(
            "Mind the sign: $\\frac{\\partial V}{\\partial t} = -c^2\\nabla \\cdot \\vec A$.",
            "注意符号：$\\frac{\\partial V}{\\partial t} = -c^2\\nabla \\cdot \\vec A$。",
          ),
        ),
        slip(-c * v * 1e-12, t("Multiply by $c^2$, not $c$.", "要乘以 $c^2$，不是 $c$。")),
        slip(-c * c * v, t("Convert picotesla to tesla.", "要把皮特斯拉化为特斯拉。")),
      ],
      t(
        `Rearranging the Lorenz condition,

$$\\frac{\\partial V}{\\partial t} = -c^2\\nabla \\cdot \\vec A = -(3.00 \\times 10^{8})^2 \\times ${s(v * 1e-12)} \\approx ${sq(rate, "V/s")}.$$

**Check.** A tiny divergence of $\\vec A$ goes with a large rate of change of $V$, because of the factor $c^2$. ✓`,
        `把洛伦茨条件变形，

$$\\frac{\\partial V}{\\partial t} = -c^2\\nabla \\cdot \\vec A = -(3.00 \\times 10^{8})^2 \\times ${s(v * 1e-12)} \\approx ${sq(rate, "V/s")}.$$

**检验。** 由于因子 $c^2$，$\\vec A$ 的微小散度对应 $V$ 的很大变化率。✓`,
      ),
    );
  },
};

/** potentialsGauges is the topic of the potential formulation of electrodynamics and gauge freedom. */
export const potentialsGauges: TopicDef = {
  id: "potentials-and-gauges",
  title: t("Potentials and gauges", "势与规范"),
  summary: t(
    "E = −∇V − ∂A/∂t and B = ∇×A; gauge transformations; the Coulomb and Lorenz gauges.",
    "E = −∇V − ∂A/∂t 与 B = ∇×A；规范变换；库仑规范与洛伦茨规范。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["displacement-current-and-maxwells-equations", "vector-potential"],
  encompasses: [],
  intro: t(
    `In electrostatics the field is the gradient of a potential, and in magnetostatics the curl of a vector potential. When fields change in time, the two potentials still describe everything, but they mix.

The potentials are not unique: a gauge transformation changes them without changing any field. This freedom can be used to simplify the equations.

In the Lorenz gauge, Maxwell's equations become wave equations for the potentials, the starting point for radiation.`,
    `在静电学中，场是势的梯度；在静磁学中，是矢量势的旋度。当场随时间变化时，这两个势仍能描述一切，但它们混合在一起。

势不是唯一的：规范变换改变势而不改变任何场。可以利用这种自由来简化方程。

在洛伦茨规范下，麦克斯韦方程组变为势的波动方程，这是研究辐射的出发点。`,
  ),
  knowledgePoints: [fieldsFromPotentialsKP, gaugeKP, lorenzKP],
};

// Retarded potentials

/** delayCases are distances in m from a source to a point. */
const delayCases: readonly number[] = [0.3, 1.5, 3, 30, 45, 6, 12, 90, 0.6, 150, 240, 9];

const retardedTimeKP: KnowledgePointDef = {
  id: "retarded-time",
  title: t("The retarded time", "推迟时间"),
  explanation: t(
    `In the Lorenz gauge the potentials obey wave equations, so news of a change in the charges travels outward at $c$. The potentials at a point $\\vec r$ and time $t$ are set by the sources as they were at the **retarded time**

$$t_r = t - \\frac{\\mathscr{r}}{c},$$

where $\\mathscr{r}$ is the distance from the source to the point. Light covers about $30\\ \\mathrm{cm}$ in a nanosecond, so a source $3\\ \\mathrm{m}$ away is seen as it was $10\\ \\mathrm{ns}$ earlier.

> **Watch out.** The delay is distance **divided** by $c$, one way only, not there and back.`,
    `在洛伦茨规范下势满足波动方程，所以电荷变化的消息以 $c$ 向外传播。点 $\\vec r$ 处时刻 $t$ 的势由源在**推迟时间**

$$t_r = t - \\frac{\\mathscr{r}}{c}$$

时的状态决定，其中 $\\mathscr{r}$ 是源到该点的距离。光在一纳秒内约走 $30\\ \\mathrm{cm}$，所以 $3\\ \\mathrm{m}$ 外的源被"看到"的是它 $10\\ \\mathrm{ns}$ 之前的样子。

> **注意。** 延迟是距离**除以** $c$，只算单程，不是往返。`,
  ),
  generate(rng) {
    const r = rng.cycle(delayCases);
    const dt = r / c;
    return ask(
      t(
        `A charge $${r}\\ \\mathrm{m}$ from a point suddenly moves. How long after the move does the potential at the point first change, in ns? (${cTex}.)`,
        `一个电荷与某点相距 $${r}\\ \\mathrm{m}$，它突然移动。移动之后多久该点的势才开始变化（ns）？（${cTex}。）`,
      ),
      dt * 1e9,
      "ns",
      [
        slip(
          2 * dt * 1e9,
          t("The delay is one way, $\\frac{\\mathscr{r}}{c}$, not there and back.", "延迟是单程的 $\\frac{\\mathscr{r}}{c}$，不是往返。"),
        ),
        slip(dt, t("Convert seconds to nanoseconds.", "要把秒化为纳秒。")),
        slip(
          dt * 1e6,
          t(
            "A nanosecond is $10^{-9}\\ \\mathrm{s}$, not $10^{-6}\\ \\mathrm{s}$.",
            "一纳秒是 $10^{-9}\\ \\mathrm{s}$，不是 $10^{-6}\\ \\mathrm{s}$。",
          ),
        ),
      ],
      t(
        `The change spreads at $c$, so it reaches the point after

$$\\Delta t = \\frac{\\mathscr{r}}{c} = \\frac{${r}}{3.00 \\times 10^{8}} \\approx ${sq(dt, "s")} = ${sq(dt * 1e9, "ns")}.$$

Until then the potential there is still the one set by the charge where it was.

**Check.** Light goes $30\\ \\mathrm{cm}$ per nanosecond, and $\\frac{${r}}{0.3} = ${s(r / 0.3)}$. ✓`,
        `变化以 $c$ 传播，所以它在

$$\\Delta t = \\frac{\\mathscr{r}}{c} = \\frac{${r}}{3.00 \\times 10^{8}} \\approx ${sq(dt, "s")} = ${sq(dt * 1e9, "ns")}$$

之后到达该点。在此之前，那里的势仍是电荷在原处时的势。

**检验。** 光每纳秒走 $30\\ \\mathrm{cm}$，$\\frac{${r}}{0.3} = ${s(r / 0.3)}$。✓`,
      ),
    );
  },
};

/** chargingCases are the current feeding a small sphere in µA from t = 0, the distance in m, and the time in µs. */
const chargingCases: readonly (readonly [number, number, number])[] = [
  [5, 150, 2],
  [10, 300, 3],
  [2, 60, 1],
  [20, 600, 4],
  [1, 30, 0.5],
  [8, 450, 2.5],
  [50, 900, 5],
  [3, 90, 0.6],
  [15, 240, 1.2],
  [4, 120, 1],
  [25, 750, 3],
  [6, 180, 0.9],
];

const chargingKP: KnowledgePointDef = {
  id: "potential-of-a-changing-charge",
  title: t("The potential of a changing charge", "变化电荷的势"),
  explanation: t(
    `The solutions of the wave equations for the potentials are the **retarded potentials**

$$V(\\vec r, t) = \\frac{1}{4\\pi\\varepsilon_0}\\int\\frac{\\rho(\\vec r', t_r)}{\\mathscr{r}}\\,d\\tau',\\qquad \\vec A(\\vec r, t) = \\frac{\\mu_0}{4\\pi}\\int\\frac{\\vec J(\\vec r', t_r)}{\\mathscr{r}}\\,d\\tau'.$$

They look like the static formulas, with each piece of source evaluated at its own retarded time. For a small charged body whose charge $q(t)$ changes,

$$V = \\frac{k\\,q(t - \\mathscr{r}/c)}{\\mathscr{r}}.$$

> **Watch out.** Use the charge at the **retarded** time, not the present one. (The fields are not simply the static ones retarded: they have extra terms.)`,
    `势的波动方程的解是**推迟势**

$$V(\\vec r, t) = \\frac{1}{4\\pi\\varepsilon_0}\\int\\frac{\\rho(\\vec r', t_r)}{\\mathscr{r}}\\,d\\tau',\\qquad \\vec A(\\vec r, t) = \\frac{\\mu_0}{4\\pi}\\int\\frac{\\vec J(\\vec r', t_r)}{\\mathscr{r}}\\,d\\tau'.$$

它们与静态公式形式相同，只是源的每一部分都取其各自推迟时间的值。对于电荷 $q(t)$ 变化的小带电体，

$$V = \\frac{k\\,q(t - \\mathscr{r}/c)}{\\mathscr{r}}.$$

> **注意。** 要用**推迟**时间的电荷，不是现在的电荷。（场并不只是把静态场推迟：它们还有额外的项。）`,
  ),
  generate(rng) {
    const [I, r, tus] = rng.cycle(chargingCases);
    const tr = tus * 1e-6 - r / c;
    const q = I * 1e-6 * tr;
    const V = (k * q) / r;
    return ask(
      t(
        `Starting at $t = 0$, a steady current of $${I}\\ \\mathrm{\\mu A}$ charges a small, initially neutral sphere. What is the potential due to the sphere at a point $${r}\\ \\mathrm{m}$ away at $t = ${tus}\\ \\mathrm{\\mu s}$, in V? (${kTex}, ${cTex}.)`,
        `从 $t = 0$ 起，$${I}\\ \\mathrm{\\mu A}$ 的恒定电流给一个原来不带电的小球充电。在 $t = ${tus}\\ \\mathrm{\\mu s}$ 时，距球 $${r}\\ \\mathrm{m}$ 处由球产生的电势是多少（V）？（${kTex}，${cTex}。）`,
      ),
      V,
      "V",
      [
        slip(
          (k * I * 1e-6 * tus * 1e-6) / r,
          t(
            "Use the charge at the retarded time $t - \\frac{\\mathscr{r}}{c}$, not at $t$.",
            "要用推迟时间 $t - \\frac{\\mathscr{r}}{c}$ 时的电荷，不是 $t$ 时的。",
          ),
        ),
        slip(
          (k * q) / (r * r),
          t(
            "The potential falls as $\\frac{1}{\\mathscr{r}}$, not $\\frac{1}{\\mathscr{r}^2}$.",
            "电势按 $\\frac{1}{\\mathscr{r}}$ 减小，不是 $\\frac{1}{\\mathscr{r}^2}$。",
          ),
        ),
        slip(
          (k * I * 1e-6 * (tus * 1e-6 + r / c)) / r,
          t(
            "The retarded time is **earlier**: subtract $\\frac{\\mathscr{r}}{c}$.",
            "推迟时间更**早**：要减去 $\\frac{\\mathscr{r}}{c}$。",
          ),
        ),
      ],
      t(
        `The point learns of the charge with a delay $\\frac{\\mathscr{r}}{c} = ${s((r / c) * 1e6)}\\ \\mathrm{\\mu s}$, so the retarded time is $t_r = ${tus} - ${s((r / c) * 1e6)} = ${s(tr * 1e6)}\\ \\mathrm{\\mu s}$, when the charge was $q = It_r = ${sq(q, "C")}$. Then

$$V = \\frac{kq}{\\mathscr{r}} = \\frac{8.99 \\times 10^{9} \\times ${s(q)}}{${r}} \\approx ${sq(V, "V")}.$$

**Check.** Ignoring the delay would give $${s((k * I * 1e-6 * tus * 1e-6) / r)}\\ \\mathrm{V}$, larger, since the charge has grown since $t_r$. ✓`,
        `该点得知电荷的消息有延迟 $\\frac{\\mathscr{r}}{c} = ${s((r / c) * 1e6)}\\ \\mathrm{\\mu s}$，所以推迟时间为 $t_r = ${tus} - ${s((r / c) * 1e6)} = ${s(tr * 1e6)}\\ \\mathrm{\\mu s}$，那时电荷为 $q = It_r = ${sq(q, "C")}$。于是

$$V = \\frac{kq}{\\mathscr{r}} = \\frac{8.99 \\times 10^{9} \\times ${s(q)}}{${r}} \\approx ${sq(V, "V")}.$$

**检验。** 若忽略延迟，会得 $${s((k * I * 1e-6 * tus * 1e-6) / r)}\\ \\mathrm{V}$，更大，因为 $t_r$ 之后电荷还在增加。✓`,
      ),
    );
  },
};

/** lienardCases are a charge in nC, its retarded distance in m, its speed as a fraction of c, and whether it moves toward or away from the point. */
const lienardCases: readonly (readonly [number, number, number, "toward" | "away"])[] = [
  [1, 1, 0.5, "toward"],
  [2, 3, 0.8, "away"],
  [5, 2, 0.6, "toward"],
  [10, 5, 0.9, "away"],
  [3, 0.5, 0.3, "toward"],
  [1, 2, 0.95, "toward"],
  [4, 4, 0.5, "away"],
  [8, 10, 0.75, "toward"],
  [6, 1.5, 0.2, "away"],
  [2, 0.2, 0.4, "toward"],
  [7, 3.5, 0.6, "away"],
  [0.5, 0.1, 0.9, "toward"],
];

const lienardKP: KnowledgePointDef = {
  id: "lienard-wiechert-potentials",
  title: t("Liénard–Wiechert potentials", "李纳–维谢尔势"),
  explanation: t(
    `For a moving point charge the retarded potentials give the **Liénard–Wiechert potentials**

$$V = \\frac{kq}{\\mathscr{r}\\left(1 - \\hat{\\mathscr{r}} \\cdot \\vec v/c\\right)},\\qquad \\vec A = \\frac{\\vec v}{c^2}V,$$

with the distance $\\mathscr{r}$, the direction $\\hat{\\mathscr{r}}$ toward the point, and the velocity $\\vec v$ all taken at the retarded time. The factor $1 - \\hat{\\mathscr{r}} \\cdot \\vec v/c$ is geometric: a charge moving toward the point is "seen" for longer as its signals pile up, so its potential is larger; moving away, smaller.

> **Watch out.** The factor is $1 - \\frac{v}{c}$ for motion **toward** the point and $1 + \\frac{v}{c}$ for motion away. It is not a Lorentz factor.`,
    `对运动的点电荷，推迟势给出**李纳–维谢尔势**

$$V = \\frac{kq}{\\mathscr{r}\\left(1 - \\hat{\\mathscr{r}} \\cdot \\vec v/c\\right)},\\qquad \\vec A = \\frac{\\vec v}{c^2}V,$$

其中距离 $\\mathscr{r}$、指向该点的方向 $\\hat{\\mathscr{r}}$ 和速度 $\\vec v$ 都取推迟时间的值。因子 $1 - \\hat{\\mathscr{r}} \\cdot \\vec v/c$ 是几何上的：向该点运动的电荷，其信号堆积在一起，被"看到"的时间更长，所以势更大；远离时更小。

> **注意。** 向该点**靠近**时因子是 $1 - \\frac{v}{c}$，远离时是 $1 + \\frac{v}{c}$。它不是洛伦兹因子。`,
  ),
  generate(rng) {
    const [q, r, b, dir] = rng.cycle(lienardCases);
    const toward = dir === "toward";
    const f = toward ? 1 - b : 1 + b;
    const V0 = (k * q * 1e-9) / r;
    const V = V0 / f;
    return ask(
      t(
        `A charge of $${q}\\ \\mathrm{nC}$ moves at $${b}c$ straight ${toward ? "toward" : "away from"} a point. At the retarded time it was $${r}\\ \\mathrm{m}$ from the point. What is the scalar potential at the point, in V? (${kTex}.)`,
        `一个 $${q}\\ \\mathrm{nC}$ 的电荷以 $${b}c$ 沿直线${toward ? "向某点运动" : "远离某点运动"}。在推迟时间它与该点相距 $${r}\\ \\mathrm{m}$。该点的标量势是多少（V）？（${kTex}。）`,
      ),
      V,
      "V",
      [
        slip(
          V0,
          t(
            "A moving charge's potential carries the factor $\\frac{1}{1 - \\hat{\\mathscr{r}} \\cdot \\vec v/c}$.",
            "运动电荷的势带有因子 $\\frac{1}{1 - \\hat{\\mathscr{r}} \\cdot \\vec v/c}$。",
          ),
        ),
        slip(
          V0 / (toward ? 1 + b : 1 - b),
          t(
            toward
              ? "Moving toward the point, $\\hat{\\mathscr{r}} \\cdot \\vec v = +v$: the factor is $1 - \\frac{v}{c}$."
              : "Moving away, $\\hat{\\mathscr{r}} \\cdot \\vec v = -v$: the factor is $1 + \\frac{v}{c}$.",
            toward
              ? "向该点运动时 $\\hat{\\mathscr{r}} \\cdot \\vec v = +v$：因子是 $1 - \\frac{v}{c}$。"
              : "远离时 $\\hat{\\mathscr{r}} \\cdot \\vec v = -v$：因子是 $1 + \\frac{v}{c}$。",
          ),
        ),
        slip(
          V0 / Math.sqrt(1 - b * b),
          t("The factor is not the Lorentz factor; it is $1 \\mp \\frac{v}{c}$.", "这个因子不是洛伦兹因子，而是 $1 \\mp \\frac{v}{c}$。"),
        ),
      ],
      t(
        `The charge moves ${toward ? "toward" : "away from"} the point, so $\\hat{\\mathscr{r}} \\cdot \\vec v/c = ${toward ? "" : "-"}${b}$ and

$$V = \\frac{kq}{\\mathscr{r}(1 ${toward ? "-" : "+"} ${b})} = \\frac{8.99 \\times 10^{9} \\times ${s(q * 1e-9)}}{${r} \\times ${s(f)}} \\approx ${sq(V, "V")}.$$

**Check.** At rest the potential would be $${s(V0)}\\ \\mathrm{V}$; motion ${toward ? "toward the point raises" : "away lowers"} it. ✓`,
        `电荷${toward ? "向该点运动" : "远离该点运动"}，所以 $\\hat{\\mathscr{r}} \\cdot \\vec v/c = ${toward ? "" : "-"}${b}$，

$$V = \\frac{kq}{\\mathscr{r}(1 ${toward ? "-" : "+"} ${b})} = \\frac{8.99 \\times 10^{9} \\times ${s(q * 1e-9)}}{${r} \\times ${s(f)}} \\approx ${sq(V, "V")}.$$

**检验。** 静止时电势为 $${s(V0)}\\ \\mathrm{V}$；${toward ? "向该点运动使它增大" : "远离使它减小"}。✓`,
      ),
    );
  },
};

/** retardedPotentials is the topic of retarded time, retarded potentials and the Liénard–Wiechert potentials. */
export const retardedPotentials: TopicDef = {
  id: "retarded-potentials",
  title: t("Retarded potentials", "推迟势"),
  summary: t(
    "The retarded time t − r/c, the retarded potentials of changing sources, and the Liénard–Wiechert potentials of a moving point charge.",
    "推迟时间 t − r/c、变化源的推迟势，以及运动点电荷的李纳–维谢尔势。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["potentials-and-gauges"],
  encompasses: [],
  intro: t(
    `Coulomb's law says a charge's potential is felt everywhere at once. That cannot be right when charges move: no signal travels faster than light.

The wave equations of the Lorenz gauge fix this. Their solutions are the static formulas with each source taken at the retarded time, when its influence set out.

For a moving point charge they give the Liénard–Wiechert potentials, from which the fields of moving and accelerating charges, and radiation, follow.`,
    `库仑定律说电荷的势瞬间在各处都能感受到。当电荷运动时，这不可能对：没有信号比光传播得更快。

洛伦茨规范下的波动方程解决了这个问题。它们的解就是静态公式，只是每个源都取推迟时间，即它的影响出发时的值。

对运动的点电荷，它们给出李纳–维谢尔势，由此可以得出运动和加速电荷的场，以及辐射。`,
  ),
  knowledgePoints: [retardedTimeKP, chargingKP, lienardKP],
};

// Electric dipole radiation

/** larmorCases are an electron's acceleration as a mantissa and a power of ten, in m/s². */
const larmorCases: readonly (readonly [number, number])[] = [
  [1, 19],
  [3, 19],
  [1, 20],
  [2.5, 20],
  [5, 20],
  [1, 21],
  [8, 19],
  [4, 20],
  [6, 19],
  [1.5, 21],
  [7, 20],
  [2, 19],
];

const larmorKP: KnowledgePointDef = {
  id: "larmor-formula",
  title: t("The Larmor formula", "拉莫尔公式"),
  explanation: t(
    `The Liénard–Wiechert fields of a point charge have a part that falls as $\\frac{1}{\\mathscr{r}}$ and is proportional to the charge's **acceleration**. Its Poynting flux through a large sphere does not shrink with the sphere's size: the energy leaves for good. This is **radiation**. For a charge moving slowly compared with $c$, the power radiated is the **Larmor formula**

$$P = \\frac{q^2a^2}{6\\pi\\varepsilon_0c^3}.$$

A charge at rest or moving steadily does not radiate; only acceleration makes light. Electrons decelerating in an X-ray tube and circling in a synchrotron radiate this way.

> **Watch out.** Both $q$ and $a$ are **squared**, and the denominator has $6\\pi$ and $c^3$.`,
    `点电荷的李纳–维谢尔场中有一部分按 $\\frac{1}{\\mathscr{r}}$ 减小，并与电荷的**加速度**成正比。它穿过大球面的坡印亭通量不随球面增大而减小：能量一去不返。这就是**辐射**。对速度远小于 $c$ 的电荷，辐射功率由**拉莫尔公式**给出：

$$P = \\frac{q^2a^2}{6\\pi\\varepsilon_0c^3}.$$

静止或匀速运动的电荷不辐射；只有加速才产生光。X 射线管中减速的电子和同步加速器中做圆周运动的电子就是这样辐射的。

> **注意。** $q$ 和 $a$ 都要**平方**，分母中是 $6\\pi$ 和 $c^3$。`,
  ),
  generate(rng) {
    const [m, n] = rng.cycle(larmorCases);
    const a = m * 10 ** n;
    const P = (e * e * a * a) / (6 * Math.PI * eps0 * c ** 3);
    return ask(
      t(
        `An electron has an acceleration of $${m} \\times 10^{${n}}\\ \\mathrm{m/s^2}$, at a speed much less than $c$. At what rate does it radiate energy, in fW? (${eTex}, ${eps0Tex}, ${cTex}.)`,
        `一个电子的加速度为 $${m} \\times 10^{${n}}\\ \\mathrm{m/s^2}$，速度远小于 $c$。它辐射能量的功率是多少（fW）？（${eTex}，${eps0Tex}，${cTex}。）`,
      ),
      P * 1e15,
      "fW",
      [
        slip(
          1.5 * P * 1e15,
          t("The Larmor formula has $6\\pi$, not $4\\pi$, in the denominator.", "拉莫尔公式分母中是 $6\\pi$，不是 $4\\pi$。"),
        ),
        slip(((e * e * a) / (6 * Math.PI * eps0 * c ** 3)) * 1e15, t("Square the acceleration.", "加速度要平方。")),
        slip(((e * a * a) / (6 * Math.PI * eps0 * c ** 3)) * 1e15, t("Square the charge.", "电荷要平方。")),
      ],
      t(
        `By the Larmor formula,

$$P = \\frac{e^2a^2}{6\\pi\\varepsilon_0c^3} = \\frac{(1.6 \\times 10^{-19})^2 \\times (${m} \\times 10^{${n}})^2}{6\\pi \\times 8.85 \\times 10^{-12} \\times (3.00 \\times 10^{8})^3} \\approx ${sq(P, "W")} = ${sq(P * 1e15, "fW")}.$$

**Check.** The power grows as $a^2$: double the acceleration and it radiates four times as fast. ✓`,
        `由拉莫尔公式，

$$P = \\frac{e^2a^2}{6\\pi\\varepsilon_0c^3} = \\frac{(1.6 \\times 10^{-19})^2 \\times (${m} \\times 10^{${n}})^2}{6\\pi \\times 8.85 \\times 10^{-12} \\times (3.00 \\times 10^{8})^3} \\approx ${sq(P, "W")} = ${sq(P * 1e15, "fW")}.$$

**检验。** 功率随 $a^2$ 增大：加速度加倍，辐射快四倍。✓`,
      ),
    );
  },
};

/** dipoleCases are the charge amplitude in nC at each end, the separation in cm, and the frequency in MHz. */
const dipoleCases: readonly (readonly [number, number, number])[] = [
  [1, 10, 100],
  [2, 5, 300],
  [0.5, 20, 50],
  [5, 2, 1000],
  [1, 30, 30],
  [3, 10, 200],
  [0.2, 50, 100],
  [10, 1, 500],
  [1, 15, 150],
  [4, 4, 400],
  [0.8, 25, 80],
  [2, 8, 600],
];

const dipolePowerKP: KnowledgePointDef = {
  id: "power-of-an-oscillating-dipole",
  title: t("Power of an oscillating electric dipole", "振荡电偶极子的功率"),
  explanation: t(
    `Two charges $\\pm q_0\\cos\\omega t$ a distance $d$ apart, much less than the wavelength, form an oscillating electric dipole $p(t) = p_0\\cos\\omega t$ with $p_0 = q_0d$. Far away, the retarded potentials give fields

$$E = -\\frac{\\mu_0p_0\\omega^2}{4\\pi}\\frac{\\sin\\theta}{r}\\cos\\left[\\omega\\left(t - \\frac{r}{c}\\right)\\right],\\qquad B = \\frac{E}{c},$$

and integrating the average Poynting vector over a sphere gives the power

$$\\langle P\\rangle = \\frac{\\mu_0p_0^2\\omega^4}{12\\pi c}.$$

It is the Larmor formula averaged over a cycle, since $\\ddot p = -\\omega^2p$.

> **Watch out.** The power goes as $\\omega^4$, with $\\omega = 2\\pi f$; doubling the frequency gives sixteen times the power. This is why the sky is blue.`,
    `相距 $d$（远小于波长）的两个电荷 $\\pm q_0\\cos\\omega t$ 构成振荡电偶极子 $p(t) = p_0\\cos\\omega t$，$p_0 = q_0d$。在远处，推迟势给出场

$$E = -\\frac{\\mu_0p_0\\omega^2}{4\\pi}\\frac{\\sin\\theta}{r}\\cos\\left[\\omega\\left(t - \\frac{r}{c}\\right)\\right],\\qquad B = \\frac{E}{c},$$

把坡印亭矢量的平均值在球面上积分，得功率

$$\\langle P\\rangle = \\frac{\\mu_0p_0^2\\omega^4}{12\\pi c}.$$

它就是拉莫尔公式对一个周期的平均，因为 $\\ddot p = -\\omega^2p$。

> **注意。** 功率随 $\\omega^4$ 变化，$\\omega = 2\\pi f$；频率加倍，功率变为十六倍。这就是天空是蓝色的原因。`,
  ),
  generate(rng) {
    const [q0, dcm, fM] = rng.cycle(dipoleCases);
    const p0 = q0 * 1e-9 * (dcm / 100);
    const w = 2 * Math.PI * fM * 1e6;
    const P = (mu0 * p0 * p0 * w ** 4) / (12 * Math.PI * c);
    return ask(
      t(
        `Charges of $\\pm${q0}\\ \\mathrm{nC}$ amplitude oscillate at $${fM}\\ \\mathrm{MHz}$ on the ends of a short rod $${dcm}\\ \\mathrm{cm}$ long, forming an electric dipole. What average power does it radiate, in mW? (${mu0Tex}, ${cTex}.)`,
        `幅值为 $\\pm${q0}\\ \\mathrm{nC}$ 的电荷在一根长 $${dcm}\\ \\mathrm{cm}$ 的短杆两端以 $${fM}\\ \\mathrm{MHz}$ 振荡，构成电偶极子。它辐射的平均功率是多少（mW）？（${mu0Tex}，${cTex}。）`,
      ),
      P * 1e3,
      "mW",
      [
        slip((P / (2 * Math.PI) ** 4) * 1e3, t("Use $\\omega = 2\\pi f$, not $f$.", "要用 $\\omega = 2\\pi f$，不是 $f$。")),
        slip((P / (w * w)) * 1e3, t("The power goes as $\\omega^4$.", "功率随 $\\omega^4$ 变化。")),
        slip(2 * P * 1e3, t("That is the peak; the average over a cycle has $12\\pi$.", "那是峰值；一个周期内的平均值分母是 $12\\pi$。")),
      ],
      t(
        `The dipole amplitude is $p_0 = q_0d = ${s(q0 * 1e-9)} \\times ${s(dcm / 100)} = ${sq(p0, "C·m")}$ and $\\omega = 2\\pi f \\approx ${sq(w, "rad/s")}$. So

$$\\langle P\\rangle = \\frac{\\mu_0p_0^2\\omega^4}{12\\pi c} = \\frac{4\\pi \\times 10^{-7} \\times (${s(p0)})^2 \\times (${s(w)})^4}{12\\pi \\times 3.00 \\times 10^{8}} \\approx ${sq(P * 1e3, "mW")}.$$

**Check.** The rod is $${s(dcm / 100 / (c / (fM * 1e6)))}$ wavelengths long, small, as the dipole approximation needs. ✓`,
        `偶极矩幅值 $p_0 = q_0d = ${s(q0 * 1e-9)} \\times ${s(dcm / 100)} = ${sq(p0, "C·m")}$，$\\omega = 2\\pi f \\approx ${sq(w, "rad/s")}$。所以

$$\\langle P\\rangle = \\frac{\\mu_0p_0^2\\omega^4}{12\\pi c} = \\frac{4\\pi \\times 10^{-7} \\times (${s(p0)})^2 \\times (${s(w)})^4}{12\\pi \\times 3.00 \\times 10^{8}} \\approx ${sq(P * 1e3, "mW")}.$$

**检验。** 杆长为 $${s(dcm / 100 / (c / (fM * 1e6)))}$ 个波长，很小，符合偶极近似的要求。✓`,
      ),
    );
  },
};

const patternPath = (cx: number, cy: number, R: number) =>
  `M${curve((th) => th, 0, 2 * Math.PI, 160)
    .map(([th]) => {
      const r = R * Math.sin(th) ** 2;
      return `${(cx + r * Math.sin(th)).toFixed(1)} ${(cy - r * Math.cos(th)).toFixed(1)}`;
    })
    .join(" L")}Z`;

const patternFigure = fig(
  `${svgOpen(320, 220)}<path d="${patternPath(160, 110, 130)}" stroke-width="2"/><line x1="160" y1="10" x2="160" y2="210" stroke-dasharray="4 3"/><line x1="160" y1="124" x2="160" y2="92" stroke-width="3"/><path d="M155 98 l5 -9 l5 9" fill="currentColor"/>${label(150, 96, "p", "end")}<line x1="160" y1="110" x2="${160 + 120 * Math.sin(deg(50))}" y2="${110 - 120 * Math.cos(deg(50))}"/><path d="M160 70 A40 40 0 0 1 ${160 + 40 * Math.sin(deg(50))} ${110 - 40 * Math.cos(deg(50))}"/>${label(176, 62, "θ")}</svg>`,
  "Radiation pattern of an oscillating electric dipole pointing up: two lobes on either side, widest perpendicular to the dipole and shrinking to nothing along its axis, with the angle θ measured from the axis.",
  "竖直向上的振荡电偶极子的辐射方向图：两侧各一个瓣，在垂直于偶极子的方向最宽，沿其轴线缩为零，角 θ 从轴线量起。",
);

/** patternCases are the intensity in mW/m² at 1 km broadside, an angle from the axis in degrees, and a distance in km. */
const patternCases: readonly (readonly [number, number, number])[] = [
  [10, 30, 1],
  [10, 90, 2],
  [5, 45, 3],
  [20, 60, 0.5],
  [8, 20, 1],
  [12, 70, 4],
  [6, 90, 0.2],
  [15, 10, 1],
  [4, 50, 2.5],
  [25, 35, 5],
  [9, 80, 1.5],
  [30, 60, 10],
];

const patternKP: KnowledgePointDef = {
  id: "dipole-radiation-pattern",
  title: t("The radiation pattern of a dipole", "偶极子的辐射方向图"),
  explanation: t(
    `The radiation fields of a dipole are proportional to $\\frac{\\sin\\theta}{r}$, with $\\theta$ measured from the dipole's axis, so the intensity is

$$I(r, \\theta) = I_0\\left(\\frac{r_0}{r}\\right)^2\\sin^2\\theta,$$

where $I_0$ is the intensity at distance $r_0$ **broadside**, at $\\theta = 90°$. Nothing is radiated along the axis; most goes out sideways, in a doughnut-shaped pattern. A vertical broadcast antenna sends its signal along the ground, not up into the sky.

{{figure 0}}

> **Watch out.** It is $\\sin^2\\theta$, with $\\theta$ from the **axis**; and intensity falls as $\\frac{1}{r^2}$.`,
    `偶极子的辐射场与 $\\frac{\\sin\\theta}{r}$ 成正比，$\\theta$ 从偶极子的轴线量起，所以强度为

$$I(r, \\theta) = I_0\\left(\\frac{r_0}{r}\\right)^2\\sin^2\\theta,$$

其中 $I_0$ 是在距离 $r_0$ 处**侧向**（$\\theta = 90°$）的强度。沿轴线没有辐射；大部分向侧面发出，形成面包圈形的方向图。竖直的广播天线把信号沿地面发出，而不是射向天空。

{{figure 0}}

> **注意。** 是 $\\sin^2\\theta$，$\\theta$ 从**轴线**量起；并且强度按 $\\frac{1}{r^2}$ 减小。`,
  ),
  figures: [patternFigure],
  generate(rng) {
    const [I0, th, r] = rng.cycle(patternCases);
    const sin = Math.sin(deg(th));
    const I = (I0 * sin * sin) / (r * r);
    return ask(
      t(
        `A small oscillating dipole antenna produces an intensity of $${I0}\\ \\mathrm{mW/m^2}$ at $1\\ \\mathrm{km}$ in the direction perpendicular to its axis. What is the intensity at $${r}\\ \\mathrm{km}$ in a direction $${th}°$ from its axis, in mW/m²?`,
        `一个小的振荡偶极天线在垂直于其轴线的方向上、$1\\ \\mathrm{km}$ 处产生的强度为 $${I0}\\ \\mathrm{mW/m^2}$。在 $${r}\\ \\mathrm{km}$ 处、与轴线成 $${th}°$ 的方向上，强度是多少（mW/m²）？`,
      ),
      I,
      "mW/m^2",
      [
        ...(th !== 90
          ? [
              slip(
                (I0 * sin) / (r * r),
                t("Intensity goes as the square of the field: $\\sin^2\\theta$.", "强度与场的平方成正比：$\\sin^2\\theta$。"),
              ),
            ]
          : []),
        ...(th !== 45
          ? [
              slip(
                (I0 * Math.cos(deg(th)) ** 2) / (r * r),
                t(
                  "$\\theta$ is measured from the axis, where nothing is radiated: use $\\sin^2\\theta$.",
                  "$\\theta$ 从轴线量起，沿轴线没有辐射：用 $\\sin^2\\theta$。",
                ),
              ),
            ]
          : []),
        ...(r !== 1 ? [slip((I0 * sin * sin) / r, t("Intensity falls as $\\frac{1}{r^2}$.", "强度按 $\\frac{1}{r^2}$ 减小。"))] : []),
        slip(
          I0 / (r * r),
          t("The intensity depends on direction: multiply by $\\sin^2\\theta$.", "强度与方向有关：要乘以 $\\sin^2\\theta$。"),
        ),
      ],
      t(
        `The intensity goes as $\\frac{\\sin^2\\theta}{r^2}$, so

$$I = I_0\\left(\\frac{r_0}{r}\\right)^2\\sin^2\\theta = ${I0} \\times \\left(\\frac{1}{${r}}\\right)^2 \\times \\sin^2 ${th}° \\approx ${sq(I, "mW/m^2")}.$$

**Check.** Along the axis, $\\theta = 0$, the intensity would be zero; broadside it is greatest. ✓`,
        `强度与 $\\frac{\\sin^2\\theta}{r^2}$ 成正比，所以

$$I = I_0\\left(\\frac{r_0}{r}\\right)^2\\sin^2\\theta = ${I0} \\times \\left(\\frac{1}{${r}}\\right)^2 \\times \\sin^2 ${th}° \\approx ${sq(I, "mW/m^2")}.$$

**检验。** 沿轴线 $\\theta = 0$ 时强度为零；侧向最大。✓`,
      ),
    );
  },
};

/** dipoleRadiation is the topic of radiation from accelerated charges and oscillating electric dipoles. */
export const dipoleRadiation: TopicDef = {
  id: "electric-dipole-radiation",
  title: t("Electric dipole radiation", "电偶极辐射"),
  summary: t(
    "The Larmor formula P = q²a²/(6πε₀c³), the power μ₀p₀²ω⁴/(12πc) of an oscillating dipole, and its sin²θ radiation pattern.",
    "拉莫尔公式 P = q²a²/(6πε₀c³)、振荡偶极子的功率 μ₀p₀²ω⁴/(12πc)，以及它的 sin²θ 辐射方向图。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["retarded-potentials", "poynting-theorem-and-energy-flow"],
  encompasses: [],
  intro: t(
    `Every electromagnetic wave, from radio to gamma rays, is made by accelerating charges. The retarded potentials show how.

An accelerated charge has fields that fall as $\\frac{1}{r}$, so their energy flux through a distant sphere does not vanish: energy streams away for good. The Larmor formula gives how much.

An oscillating electric dipole is the simplest source of steady radiation: the model for antennas, for atoms emitting light, and for the scattering that makes the sky blue.`,
    `从无线电波到伽马射线，每一种电磁波都是由加速电荷产生的。推迟势说明了其中的道理。

加速电荷的场按 $\\frac{1}{r}$ 减小，所以它们穿过远处球面的能流不会消失：能量一去不返地流走。拉莫尔公式给出流走的多少。

振荡电偶极子是最简单的稳定辐射源：它是天线、原子发光以及使天空呈蓝色的散射的模型。`,
  ),
  knowledgePoints: [larmorKP, dipolePowerKP, patternKP],
};

// Antennas and magnetic dipole radiation

/** antennaCases are a short antenna's length in m and its frequency in MHz. */
const antennaCases: readonly (readonly [number, number])[] = [
  [1, 3],
  [2, 10],
  [0.5, 30],
  [5, 1],
  [10, 1.5],
  [0.2, 100],
  [3, 5],
  [1, 20],
  [0.1, 150],
  [4, 2],
  [0.3, 60],
  [2, 6],
];

const radiationResistanceKP: KnowledgePointDef = {
  id: "radiation-resistance",
  title: t("Radiation resistance", "辐射电阻"),
  explanation: t(
    `A short antenna of length $d$ fed with current $I_0\\cos\\omega t$ is an oscillating dipole with $p_0 = \\frac{I_0d}{\\omega}$. Its radiated power can be written like the heat in a resistor, $\\langle P\\rangle = \\frac12I_0^2R_{\\text{rad}}$, which defines the **radiation resistance**

$$R_{\\text{rad}} = 80\\pi^2\\left(\\frac{d}{\\lambda}\\right)^2 \\approx 790\\ \\Omega\\left(\\frac{d}{\\lambda}\\right)^2.$$

(This assumes the same current all along; with the current falling to zero at the ends, as in a real short antenna, it is a quarter of this.) Because $\\frac{d}{\\lambda}$ is small, $R_{\\text{rad}}$ is small, and a short antenna wastes most of its power in its own resistance. Efficient antennas are about half a wavelength long.

> **Watch out.** Square the ratio $\\frac{d}{\\lambda}$, with $\\lambda = \\frac{c}{f}$.`,
    `长为 $d$、通以电流 $I_0\\cos\\omega t$ 的短天线是一个振荡偶极子，$p_0 = \\frac{I_0d}{\\omega}$。它的辐射功率可以写成电阻发热的形式 $\\langle P\\rangle = \\frac12I_0^2R_{\\text{rad}}$，这定义了**辐射电阻**

$$R_{\\text{rad}} = 80\\pi^2\\left(\\frac{d}{\\lambda}\\right)^2 \\approx 790\\ \\Omega\\left(\\frac{d}{\\lambda}\\right)^2.$$

（这里假设电流沿天线处处相同；实际短天线中电流在两端降为零，结果为此值的四分之一。）由于 $\\frac{d}{\\lambda}$ 很小，$R_{\\text{rad}}$ 也很小，短天线把大部分功率浪费在自身电阻上。高效的天线长约半个波长。

> **注意。** 比值 $\\frac{d}{\\lambda}$ 要平方，$\\lambda = \\frac{c}{f}$。`,
  ),
  generate(rng) {
    const [d, fM] = rng.cycle(antennaCases);
    const lambda = c / (fM * 1e6);
    const ratio = d / lambda;
    const R = 80 * Math.PI ** 2 * ratio * ratio;
    return ask(
      t(
        `A short straight antenna $${d}\\ \\mathrm{m}$ long carries a current of the same amplitude all along it, oscillating at $${fM}\\ \\mathrm{MHz}$. What is its radiation resistance, in Ω? (${cTex}.)`,
        `一根长 $${d}\\ \\mathrm{m}$ 的短直天线中电流沿线幅值处处相同，以 $${fM}\\ \\mathrm{MHz}$ 振荡。它的辐射电阻是多少（Ω）？（${cTex}。）`,
      ),
      R,
      "Ω",
      [
        slip(80 * Math.PI ** 2 * ratio, t("Square the ratio $\\frac{d}{\\lambda}$.", "比值 $\\frac{d}{\\lambda}$ 要平方。")),
        slip(
          80 * Math.PI * ratio * ratio,
          t("The constant is $80\\pi^2 \\approx 790\\ \\Omega$.", "常数是 $80\\pi^2 \\approx 790\\ \\Omega$。"),
        ),
        slip(
          80 * Math.PI ** 2 * (d / (c / fM)) ** 2,
          t("Convert megahertz to hertz before finding $\\lambda$.", "求 $\\lambda$ 之前要把兆赫化为赫兹。"),
        ),
      ],
      t(
        `The wavelength is $\\lambda = \\frac{c}{f} = \\frac{3.00 \\times 10^{8}}{${s(fM * 1e6)}} = ${sq(lambda, "m")}$, so $\\frac{d}{\\lambda} = ${s(ratio)}$ and

$$R_{\\text{rad}} = 80\\pi^2\\left(\\frac{d}{\\lambda}\\right)^2 = 80\\pi^2 \\times (${s(ratio)})^2 \\approx ${sq(R, "Ω")}.$$

**Check.** $\\frac{d}{\\lambda} \\ll 1$, so the dipole formula applies, and the resistance is small next to the $50\\ \\Omega$ of a typical feed line. ✓`,
        `波长 $\\lambda = \\frac{c}{f} = \\frac{3.00 \\times 10^{8}}{${s(fM * 1e6)}} = ${sq(lambda, "m")}$，所以 $\\frac{d}{\\lambda} = ${s(ratio)}$，

$$R_{\\text{rad}} = 80\\pi^2\\left(\\frac{d}{\\lambda}\\right)^2 = 80\\pi^2 \\times (${s(ratio)})^2 \\approx ${sq(R, "Ω")}.$$

**检验。** $\\frac{d}{\\lambda} \\ll 1$，所以偶极公式适用，而辐射电阻比一般馈线的 $50\\ \\Omega$ 小。✓`,
      ),
    );
  },
};

/** antennaPowerCases are a short antenna's length in m, its frequency in MHz, and the current amplitude in A. */
const antennaPowerCases: readonly (readonly [number, number, number])[] = [
  [1, 10, 2],
  [2, 5, 1],
  [0.5, 50, 3],
  [3, 3, 5],
  [1, 30, 0.5],
  [5, 2, 4],
  [0.2, 200, 1.5],
  [2, 15, 2],
  [10, 1, 10],
  [0.5, 100, 0.8],
  [4, 4, 3],
  [1.5, 20, 1],
];

const antennaPowerKP: KnowledgePointDef = {
  id: "power-radiated-by-a-short-antenna",
  title: t("Power radiated by a short antenna", "短天线的辐射功率"),
  explanation: t(
    `Once the radiation resistance is known, an antenna behaves, as far as the power it sends out is concerned, like a resistor $R_{\\text{rad}}$ carrying the antenna current. With current amplitude $I_0$,

$$\\langle P\\rangle = \\tfrac12I_0^2R_{\\text{rad}},\\qquad R_{\\text{rad}} = 80\\pi^2\\left(\\frac{d}{\\lambda}\\right)^2.$$

The $\\frac12$ is the average of $\\cos^2$ over a cycle; with the rms current it is $I_{\\text{rms}}^2R_{\\text{rad}}$. The power rises as $d^2f^2$: a longer antenna or a higher frequency radiates more for the same current.

> **Watch out.** $I_0$ is the **amplitude**: keep the $\\frac12$. And square the current.`,
    `一旦知道了辐射电阻，就发出的功率而言，天线就像一个通有天线电流的电阻 $R_{\\text{rad}}$。电流幅值为 $I_0$ 时，

$$\\langle P\\rangle = \\tfrac12I_0^2R_{\\text{rad}},\\qquad R_{\\text{rad}} = 80\\pi^2\\left(\\frac{d}{\\lambda}\\right)^2.$$

$\\frac12$ 是 $\\cos^2$ 在一个周期内的平均值；用有效值电流则为 $I_{\\text{rms}}^2R_{\\text{rad}}$。功率随 $d^2f^2$ 增大：同样的电流下，天线越长或频率越高，辐射越多。

> **注意。** $I_0$ 是**幅值**：要保留 $\\frac12$。电流要平方。`,
  ),
  generate(rng) {
    const [d, fM, I0] = rng.cycle(antennaPowerCases);
    const ratio = d / (c / (fM * 1e6));
    const R = 80 * Math.PI ** 2 * ratio * ratio;
    const P = 0.5 * I0 * I0 * R;
    return ask(
      t(
        `A short antenna $${d}\\ \\mathrm{m}$ long carries a current of amplitude $${I0}\\ \\mathrm{A}$, the same all along it, at $${fM}\\ \\mathrm{MHz}$. What average power does it radiate, in W? (${cTex}.)`,
        `一根长 $${d}\\ \\mathrm{m}$ 的短天线中电流幅值为 $${I0}\\ \\mathrm{A}$，沿线处处相同，频率为 $${fM}\\ \\mathrm{MHz}$。它辐射的平均功率是多少（W）？（${cTex}。）`,
      ),
      P,
      "W",
      [
        slip(2 * P, t("$I_0$ is the amplitude: the average power has $\\frac12$.", "$I_0$ 是幅值：平均功率有 $\\frac12$。")),
        ...(I0 !== 1 ? [slip(0.5 * I0 * R, t("Square the current.", "电流要平方。"))] : []),
        slip(
          0.5 * I0 * I0 * 80 * Math.PI ** 2 * ratio,
          t("Square $\\frac{d}{\\lambda}$ in the radiation resistance.", "辐射电阻中 $\\frac{d}{\\lambda}$ 要平方。"),
        ),
      ],
      t(
        `Here $\\lambda = \\frac{c}{f} = ${sq(c / (fM * 1e6), "m")}$ and $\\frac{d}{\\lambda} = ${s(ratio)}$, so $R_{\\text{rad}} = 80\\pi^2 \\times (${s(ratio)})^2 \\approx ${sq(R, "Ω")}$. Then

$$\\langle P\\rangle = \\tfrac12I_0^2R_{\\text{rad}} = \\tfrac12 \\times ${I0}^2 \\times ${s(R)} \\approx ${sq(P, "W")}.$$

**Check.** The same current in a $50\\ \\Omega$ resistor would dissipate $${s(0.5 * I0 * I0 * 50)}\\ \\mathrm{W}$; a short antenna radiates ${P < 0.5 * I0 * I0 * 50 ? "far less" : "more"}. ✓`,
        `这里 $\\lambda = \\frac{c}{f} = ${sq(c / (fM * 1e6), "m")}$，$\\frac{d}{\\lambda} = ${s(ratio)}$，所以 $R_{\\text{rad}} = 80\\pi^2 \\times (${s(ratio)})^2 \\approx ${sq(R, "Ω")}$。于是

$$\\langle P\\rangle = \\tfrac12I_0^2R_{\\text{rad}} = \\tfrac12 \\times ${I0}^2 \\times ${s(R)} \\approx ${sq(P, "W")}.$$

**检验。** 同样的电流通过 $50\\ \\Omega$ 电阻会耗散 $${s(0.5 * I0 * I0 * 50)}\\ \\mathrm{W}$；短天线辐射的${P < 0.5 * I0 * I0 * 50 ? "少得多" : "更多"}。✓`,
      ),
    );
  },
};

/** loopCases are a small loop's radius in cm, its current amplitude in A, and its frequency in MHz. */
const loopCases: readonly (readonly [number, number, number])[] = [
  [10, 1, 100],
  [5, 2, 100],
  [10, 0.5, 50],
  [2, 1, 300],
  [20, 1, 30],
  [3, 4, 200],
  [15, 2, 40],
  [1, 5, 600],
  [8, 1.5, 80],
  [25, 0.4, 20],
  [4, 3, 150],
  [12, 0.8, 60],
];

const magneticDipoleKP: KnowledgePointDef = {
  id: "magnetic-dipole-radiation",
  title: t("Magnetic dipole radiation", "磁偶极辐射"),
  explanation: t(
    `A small loop of radius $b$ carrying $I_0\\cos\\omega t$ is an oscillating **magnetic dipole**, $m_0 = \\pi b^2I_0$. The retarded vector potential gives radiation fields like those of an electric dipole with $\\vec E$ and $\\vec B$ exchanged in role, the same $\\sin^2\\theta$ pattern, and an average power

$$\\langle P\\rangle = \\frac{\\mu_0m_0^2\\omega^4}{12\\pi c^3}.$$

Compared with an electric dipole of similar size, the power is smaller by about $\\left(\\frac{\\omega b}{c}\\right)^2$, which is tiny for a small loop. That is why, in atoms, magnetic dipole transitions are much slower than electric ones.

> **Watch out.** The denominator has $c^3$, not $c$; and $m_0 = \\pi b^2I_0$, with $b$ in metres.`,
    `半径为 $b$、通有 $I_0\\cos\\omega t$ 的小线圈是一个振荡**磁偶极子**，$m_0 = \\pi b^2I_0$。推迟矢量势给出的辐射场与电偶极子的类似，只是 $\\vec E$ 和 $\\vec B$ 的角色互换，方向图同为 $\\sin^2\\theta$，平均功率为

$$\\langle P\\rangle = \\frac{\\mu_0m_0^2\\omega^4}{12\\pi c^3}.$$

与尺寸相近的电偶极子相比，功率约小 $\\left(\\frac{\\omega b}{c}\\right)^2$ 倍，对小线圈来说这非常小。所以在原子中，磁偶极跃迁比电偶极跃迁慢得多。

> **注意。** 分母中是 $c^3$，不是 $c$；$m_0 = \\pi b^2I_0$，$b$ 以米计。`,
  ),
  generate(rng) {
    const [bcm, I0, fM] = rng.cycle(loopCases);
    const b = bcm / 100;
    const m0 = Math.PI * b * b * I0;
    const w = 2 * Math.PI * fM * 1e6;
    const P = (mu0 * m0 * m0 * w ** 4) / (12 * Math.PI * c ** 3);
    return ask(
      t(
        `A small circular loop of radius $${bcm}\\ \\mathrm{cm}$ carries a current of amplitude $${I0}\\ \\mathrm{A}$ at $${fM}\\ \\mathrm{MHz}$. What average power does it radiate as a magnetic dipole, in mW? (${mu0Tex}, ${cTex}.)`,
        `半径为 $${bcm}\\ \\mathrm{cm}$ 的小圆线圈通有幅值 $${I0}\\ \\mathrm{A}$、频率 $${fM}\\ \\mathrm{MHz}$ 的电流。它作为磁偶极子辐射的平均功率是多少（mW）？（${mu0Tex}，${cTex}。）`,
      ),
      P * 1e3,
      "mW",
      [
        slip(
          (P / Math.PI ** 2) * 1e3,
          t("The dipole moment is current times area, $m_0 = \\pi b^2I_0$.", "偶极矩是电流乘以面积，$m_0 = \\pi b^2I_0$。"),
        ),
        slip((P / (2 * Math.PI) ** 4) * 1e3, t("Use $\\omega = 2\\pi f$, not $f$.", "要用 $\\omega = 2\\pi f$，不是 $f$。")),
        slip((P / (w * w)) * 1e3, t("The power goes as $\\omega^4$.", "功率随 $\\omega^4$ 变化。")),
      ],
      t(
        `The magnetic moment is $m_0 = \\pi b^2I_0 = \\pi \\times (${s(b)})^2 \\times ${I0} \\approx ${sq(m0, "A·m^2")}$, and $\\omega = 2\\pi f \\approx ${sq(w, "rad/s")}$. So

$$\\langle P\\rangle = \\frac{\\mu_0m_0^2\\omega^4}{12\\pi c^3} = \\frac{4\\pi \\times 10^{-7} \\times (${s(m0)})^2 \\times (${s(w)})^4}{12\\pi \\times (3.00 \\times 10^{8})^3} \\approx ${sq(P * 1e3, "mW")}.$$

**Check.** $\\frac{\\omega b}{c} \\approx ${s((w * b) / c)}$, less than one, so the loop is small compared with the wavelength, as the formula needs. ✓`,
        `磁矩 $m_0 = \\pi b^2I_0 = \\pi \\times (${s(b)})^2 \\times ${I0} \\approx ${sq(m0, "A·m^2")}$，$\\omega = 2\\pi f \\approx ${sq(w, "rad/s")}$。所以

$$\\langle P\\rangle = \\frac{\\mu_0m_0^2\\omega^4}{12\\pi c^3} = \\frac{4\\pi \\times 10^{-7} \\times (${s(m0)})^2 \\times (${s(w)})^4}{12\\pi \\times (3.00 \\times 10^{8})^3} \\approx ${sq(P * 1e3, "mW")}.$$

**检验。** $\\frac{\\omega b}{c} \\approx ${s((w * b) / c)}$，小于一，所以线圈与波长相比很小，符合公式的要求。✓`,
      ),
    );
  },
};

/** antennas is the topic of antennas, radiation resistance and magnetic dipole radiation. */
export const antennas: TopicDef = {
  id: "antennas-and-magnetic-dipole-radiation",
  title: t("Antennas and magnetic dipole radiation", "天线与磁偶极辐射"),
  summary: t(
    "Radiation resistance 80π²(d/λ)², the power ½I₀²R of a short antenna, and the power μ₀m₀²ω⁴/(12πc³) of a magnetic dipole.",
    "辐射电阻 80π²(d/λ)²、短天线的功率 ½I₀²R，以及磁偶极子的功率 μ₀m₀²ω⁴/(12πc³)。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-dipole-radiation"],
  encompasses: [],
  intro: t(
    `An antenna is a conductor in which a current is made to oscillate, so that it radiates. To the circuit that feeds it, the radiated power looks like the heat in a resistor: the radiation resistance.

The radiation resistance grows as the square of the antenna's length in wavelengths, which is why short antennas are inefficient and good ones are about half a wavelength long.

A small loop of oscillating current radiates too, as a magnetic dipole, but far more weakly than an electric dipole of the same size.`,
    `天线是让电流在其中振荡从而产生辐射的导体。对馈电电路来说，辐射功率就像电阻中的热：这就是辐射电阻。

辐射电阻随以波长计的天线长度的平方增大，所以短天线效率低，好的天线长约半个波长。

振荡电流的小线圈也会辐射，作为磁偶极子，但比同样大小的电偶极子弱得多。`,
  ),
  knowledgePoints: [radiationResistanceKP, antennaPowerKP, magneticDipoleKP],
};

// The relativistic transformation of the fields

/** pureECases are an electric field in kV/m, the speed of a frame moving perpendicular to it as a fraction of c, and which field is asked. */
const pureECases: readonly (readonly [number, number, "E" | "B"])[] = [
  [100, 0.6, "B"],
  [50, 0.8, "E"],
  [300, 0.5, "B"],
  [20, 0.9, "E"],
  [1000, 0.1, "B"],
  [80, 0.6, "E"],
  [10, 0.99, "B"],
  [500, 0.28, "E"],
  [200, 0.8, "B"],
  [150, 0.5, "E"],
  [60, 0.96, "B"],
  [400, 0.3, "E"],
];

const pureEKP: KnowledgePointDef = {
  id: "electric-field-seen-from-a-moving-frame",
  title: t("An electric field seen from a moving frame", "运动参考系中看到的电场"),
  explanation: t(
    `What one observer calls an electric field, another moving relative to the first sees partly as a magnetic field. For a frame moving at velocity $\\vec v$, the components of the fields **along** $\\vec v$ are unchanged, and those perpendicular transform as

$$\\vec E'_\\perp = \\gamma\\left(\\vec E + \\vec v \\times \\vec B\\right)_\\perp,\\qquad \\vec B'_\\perp = \\gamma\\left(\\vec B - \\frac{\\vec v \\times \\vec E}{c^2}\\right)_\\perp.$$

So a pure electric field $E$ perpendicular to $\\vec v$ is seen as a stronger electric field $E' = \\gamma E$ together with a magnetic field of size $B' = \\frac{\\gamma vE}{c^2}$, perpendicular to both. This is how the field of a moving charge gains its magnetic part.

> **Watch out.** The new magnetic field has $c^2$ below, not $c$; and both fields carry $\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}$.`,
    `一个观察者称为电场的东西，相对于他运动的另一个观察者会部分地看成磁场。对以速度 $\\vec v$ 运动的参考系，场**沿** $\\vec v$ 的分量不变，垂直分量按

$$\\vec E'_\\perp = \\gamma\\left(\\vec E + \\vec v \\times \\vec B\\right)_\\perp,\\qquad \\vec B'_\\perp = \\gamma\\left(\\vec B - \\frac{\\vec v \\times \\vec E}{c^2}\\right)_\\perp$$

变换。所以与 $\\vec v$ 垂直的纯电场 $E$ 被看成更强的电场 $E' = \\gamma E$，同时还有大小为 $B' = \\frac{\\gamma vE}{c^2}$ 的磁场，与两者都垂直。运动电荷的场就是这样获得磁场部分的。

> **注意。** 新磁场的分母是 $c^2$，不是 $c$；两个场都带 $\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}$。`,
  ),
  generate(rng) {
    const [E, b, what] = rng.cycle(pureECases);
    const g = 1 / Math.sqrt(1 - b * b);
    if (what === "E") {
      const Ep = g * E;
      return ask(
        t(
          `In one frame there is a uniform electric field of $${E}\\ \\mathrm{kV/m}$ and no magnetic field. What electric field does an observer moving at $${b}c$ perpendicular to it measure, in kV/m?`,
          `在某参考系中有 $${E}\\ \\mathrm{kV/m}$ 的匀强电场，没有磁场。垂直于电场以 $${b}c$ 运动的观察者测得的电场是多少（kV/m）？`,
        ),
        Ep,
        "kV/m",
        [
          slip(E, t("The perpendicular field is multiplied by $\\gamma$.", "垂直分量要乘以 $\\gamma$。")),
          slip(
            E / g,
            t(
              "Fields perpendicular to the motion are **enhanced** by $\\gamma$, not reduced.",
              "垂直于运动方向的场被 $\\gamma$ **增强**，不是减弱。",
            ),
          ),
          slip(g * g * E, t("One factor of $\\gamma$, not two.", "只乘一个 $\\gamma$，不是两个。")),
        ],
        t(
          `With $\\vec B = 0$, the perpendicular field becomes $\\gamma E$, where

$$\\gamma = \\frac{1}{\\sqrt{1 - ${b}^2}} \\approx ${s(g)},\\qquad E' = \\gamma E \\approx ${s(g)} \\times ${E} \\approx ${sq(Ep, "kV/m")}.$$

**Check.** The moving observer also sees a magnetic field $\\frac{\\gamma vE}{c^2} \\approx ${s(((g * b * E * 1e3) / c) * 1e6)}\\ \\mathrm{\\mu T}$. ✓`,
          `$\\vec B = 0$ 时，垂直分量变为 $\\gamma E$，其中

$$\\gamma = \\frac{1}{\\sqrt{1 - ${b}^2}} \\approx ${s(g)},\\qquad E' = \\gamma E \\approx ${s(g)} \\times ${E} \\approx ${sq(Ep, "kV/m")}.$$

**检验。** 运动的观察者还看到磁场 $\\frac{\\gamma vE}{c^2} \\approx ${s(((g * b * E * 1e3) / c) * 1e6)}\\ \\mathrm{\\mu T}$。✓`,
        ),
      );
    }
    const Bp = (g * b * E * 1e3) / c;
    return ask(
      t(
        `In one frame there is a uniform electric field of $${E}\\ \\mathrm{kV/m}$ and no magnetic field. What magnetic field does an observer moving at $${b}c$ perpendicular to it measure, in µT? (${cTex}.)`,
        `在某参考系中有 $${E}\\ \\mathrm{kV/m}$ 的匀强电场，没有磁场。垂直于电场以 $${b}c$ 运动的观察者测得的磁场是多少（µT）？（${cTex}。）`,
      ),
      Bp * 1e6,
      "µT",
      [
        slip(
          ((b * E * 1e3) / c) * 1e6,
          t("Include $\\gamma$: $B' = \\frac{\\gamma vE}{c^2}$.", "要计入 $\\gamma$：$B' = \\frac{\\gamma vE}{c^2}$。"),
        ),
        slip(
          ((g * E * 1e3) / c) * 1e6,
          t(
            "$B' = \\frac{\\gamma vE}{c^2}$: the speed enters as $\\frac{v}{c}$.",
            "$B' = \\frac{\\gamma vE}{c^2}$：速度以 $\\frac{v}{c}$ 出现。",
          ),
        ),
        slip(((g * b * E) / c) * 1e6, t("Convert kV/m to V/m.", "要把 kV/m 化为 V/m。")),
      ],
      t(
        `With $\\vec B = 0$, the moving observer sees $B' = \\frac{\\gamma vE}{c^2} = \\frac{\\gamma\\beta E}{c}$, with $\\beta = ${b}$ and $\\gamma = \\frac{1}{\\sqrt{1 - ${b}^2}} \\approx ${s(g)}$:

$$B' = \\frac{${s(g)} \\times ${b} \\times ${s(E * 1e3)}}{3.00 \\times 10^{8}} \\approx ${sq(Bp, "T")} = ${sq(Bp * 1e6, "µT")}.$$

**Check.** $E'^2 - c^2B'^2 = \\gamma^2E^2(1 - \\beta^2) = E^2$: the invariant is unchanged. ✓`,
        `$\\vec B = 0$ 时，运动的观察者看到 $B' = \\frac{\\gamma vE}{c^2} = \\frac{\\gamma\\beta E}{c}$，其中 $\\beta = ${b}$，$\\gamma = \\frac{1}{\\sqrt{1 - ${b}^2}} \\approx ${s(g)}$：

$$B' = \\frac{${s(g)} \\times ${b} \\times ${s(E * 1e3)}}{3.00 \\times 10^{8}} \\approx ${sq(Bp, "T")} = ${sq(Bp * 1e6, "µT")}.$$

**检验。** $E'^2 - c^2B'^2 = \\gamma^2E^2(1 - \\beta^2) = E^2$：不变量没有改变。✓`,
      ),
    );
  },
};

/** pureBCases are a magnetic field in mT and the speed of a frame moving perpendicular to it as a fraction of c. */
const pureBCases: readonly (readonly [number, number])[] = [
  [1, 0.5],
  [10, 0.1],
  [0.5, 0.8],
  [2, 0.6],
  [100, 0.01],
  [5, 0.9],
  [0.2, 0.99],
  [20, 0.3],
  [3, 0.75],
  [50, 0.05],
  [8, 0.4],
  [0.1, 0.96],
];

const pureBKP: KnowledgePointDef = {
  id: "magnetic-field-seen-from-a-moving-frame",
  title: t("A magnetic field seen from a moving frame", "运动参考系中看到的磁场"),
  explanation: t(
    `A pure magnetic field $B$, seen from a frame moving at $v$ perpendicular to it, becomes $B' = \\gamma B$ together with an electric field

$$E' = \\gamma vB,$$

perpendicular to both. This explains motional emf from the rod's point of view: in the frame of a rod moving through a magnetic field, its charges are at rest and feel no magnetic force, but they feel the electric field $\\vec E' = \\gamma\\vec v \\times \\vec B$, which drives them along the rod. At everyday speeds $\\gamma \\approx 1$ and $E' \\approx vB$.

> **Watch out.** $E' = \\gamma vB$ is in V/m when $v$ is in m/s and $B$ in tesla; with $v = \\beta c$ it is $\\gamma\\beta cB$.`,
    `与 $v$ 垂直的纯磁场 $B$，在以 $v$ 运动的参考系中看来，变为 $B' = \\gamma B$，同时还有电场

$$E' = \\gamma vB,$$

与两者都垂直。这从导体棒的角度解释了动生电动势：在穿过磁场运动的棒的参考系中，棒中电荷是静止的，不受磁力，但它们受到电场 $\\vec E' = \\gamma\\vec v \\times \\vec B$ 的作用，被推动沿棒运动。在日常速度下 $\\gamma \\approx 1$，$E' \\approx vB$。

> **注意。** $v$ 以 m/s、$B$ 以特斯拉计时，$E' = \\gamma vB$ 的单位是 V/m；$v = \\beta c$ 时它等于 $\\gamma\\beta cB$。`,
  ),
  generate(rng) {
    const [BmT, b] = rng.cycle(pureBCases);
    const g = 1 / Math.sqrt(1 - b * b);
    const B = BmT / 1000;
    const Ep = g * b * c * B;
    return ask(
      t(
        `In one frame there is a uniform magnetic field of $${BmT}\\ \\mathrm{mT}$ and no electric field. What electric field does an observer moving at $${b}c$ perpendicular to it measure, in kV/m? (${cTex}.)`,
        `在某参考系中有 $${BmT}\\ \\mathrm{mT}$ 的匀强磁场，没有电场。垂直于磁场以 $${b}c$ 运动的观察者测得的电场是多少（kV/m）？（${cTex}。）`,
      ),
      Ep / 1e3,
      "kV/m",
      [
        ...(b > 0.1 ? [slip((b * c * B) / 1e3, t("Include $\\gamma$: $E' = \\gamma vB$.", "要计入 $\\gamma$：$E' = \\gamma vB$。"))] : []),
        slip((g * c * B) / 1e3, t(`The speed enters: $E' = \\gamma vB$ with $v = ${b}c$.`, `速度要计入：$E' = \\gamma vB$，$v = ${b}c$。`)),
        slip((g * b * B) / 1e3, t("$v = \\beta c$: multiply by $c$ to get metres per second.", "$v = \\beta c$：要乘以 $c$ 化为米每秒。")),
      ],
      t(
        `The frame moves at $v = ${b} \\times 3.00 \\times 10^{8} = ${sq(b * c, "m/s")}$ with $\\gamma = \\frac{1}{\\sqrt{1 - ${b}^2}} \\approx ${s(g)}$, so

$$E' = \\gamma vB = ${s(g)} \\times ${s(b * c)} \\times ${s(B)} \\approx ${sq(Ep, "V/m")} = ${sq(Ep / 1e3, "kV/m")}.$$

**Check.** $c^2B'^2 - E'^2 = \\gamma^2c^2B^2(1 - \\beta^2) = c^2B^2$: the invariant $E^2 - c^2B^2$ is the same in both frames. ✓`,
        `参考系速度 $v = ${b} \\times 3.00 \\times 10^{8} = ${sq(b * c, "m/s")}$，$\\gamma = \\frac{1}{\\sqrt{1 - ${b}^2}} \\approx ${s(g)}$，所以

$$E' = \\gamma vB = ${s(g)} \\times ${s(b * c)} \\times ${s(B)} \\approx ${sq(Ep, "V/m")} = ${sq(Ep / 1e3, "kV/m")}.$$

**检验。** $c^2B'^2 - E'^2 = \\gamma^2c^2B^2(1 - \\beta^2) = c^2B^2$：不变量 $E^2 - c^2B^2$ 在两个参考系中相同。✓`,
      ),
    );
  },
};

/** invariantCases are perpendicular fields E in kV/m and B in mT with E > cB. */
const invariantCases: readonly (readonly [number, number])[] = [
  [500, 1],
  [1000, 2],
  [400, 0.5],
  [300, 0.8],
  [2000, 5],
  [650, 2],
  [130, 0.4],
  [250, 0.7],
  [1500, 3],
  [900, 2.4],
  [170, 0.5],
  [750, 1.5],
];

const invariantKP: KnowledgePointDef = {
  id: "invariants-of-the-electromagnetic-field",
  title: t("Invariants of the field", "电磁场的不变量"),
  explanation: t(
    `Although $\\vec E$ and $\\vec B$ change from frame to frame, two combinations do not:

$$E^2 - c^2B^2\\qquad\\text{and}\\qquad \\vec E \\cdot \\vec B.$$

If $\\vec E \\perp \\vec B$ and $E > cB$, then $\\vec E \\cdot \\vec B = 0$ and $E^2 - c^2B^2 > 0$ in every frame, and there is a frame, moving at $v = \\frac{c^2B}{E}$ along $\\vec E \\times \\vec B$, where the magnetic field vanishes and only

$$E' = \\sqrt{E^2 - c^2B^2}$$

remains. If instead $cB > E$, a frame moving at $v = \\frac{E}{B}$ sees a pure magnetic field $\\sqrt{B^2 - E^2/c^2}$. A plane wave, with $E = cB$, is the same kind of field in every frame.

> **Watch out.** Subtract $c^2B^2$; do not add it. Convert both fields to V/m and T first.`,
    `虽然 $\\vec E$ 和 $\\vec B$ 随参考系变化，但有两个组合不变：

$$E^2 - c^2B^2\\qquad\\text{和}\\qquad \\vec E \\cdot \\vec B.$$

若 $\\vec E \\perp \\vec B$ 且 $E > cB$，则在每个参考系中 $\\vec E \\cdot \\vec B = 0$，$E^2 - c^2B^2 > 0$，并且存在一个沿 $\\vec E \\times \\vec B$ 以 $v = \\frac{c^2B}{E}$ 运动的参考系，在其中磁场消失，只剩下

$$E' = \\sqrt{E^2 - c^2B^2}.$$

若 $cB > E$，则以 $v = \\frac{E}{B}$ 运动的参考系看到纯磁场 $\\sqrt{B^2 - E^2/c^2}$。平面波 $E = cB$ 在每个参考系中都是同一类场。

> **注意。** 要减去 $c^2B^2$，不是加上。先把两个场化为 V/m 和 T。`,
  ),
  generate(rng) {
    const [EkV, BmT] = rng.cycle(invariantCases);
    const E = EkV * 1e3;
    const B = BmT / 1000;
    const Ep = Math.sqrt(E * E - c * c * B * B);
    const v = (c * c * B) / E;
    return ask(
      t(
        `In a region there are perpendicular uniform fields $E = ${EkV}\\ \\mathrm{kV/m}$ and $B = ${BmT}\\ \\mathrm{mT}$. In a frame where the magnetic field vanishes, how strong is the electric field, in kV/m? (${cTex}.)`,
        `某区域中有相互垂直的匀强场 $E = ${EkV}\\ \\mathrm{kV/m}$ 和 $B = ${BmT}\\ \\mathrm{mT}$。在磁场消失的参考系中，电场多强（kV/m）？（${cTex}。）`,
      ),
      Ep / 1e3,
      "kV/m",
      [
        slip(Math.sqrt(E * E + c * c * B * B) / 1e3, t("The invariant is $E^2 - c^2B^2$: subtract.", "不变量是 $E^2 - c^2B^2$：要相减。")),
        slip((E - c * B) / 1e3, t("Subtract the **squares**, then take the root.", "要把**平方**相减，再开方。")),
        slip(EkV, t("The electric field changes between frames; $E^2 - c^2B^2$ does not.", "电场随参考系变化；$E^2 - c^2B^2$ 不变。")),
      ],
      t(
        `Here $cB = 3.00 \\times 10^{8} \\times ${s(B)} = ${sq((c * B) / 1e3, "kV/m")}$, less than $E$, so a frame with no magnetic field exists. The invariant $E^2 - c^2B^2$ is the same there, where it is $E'^2$:

$$E' = \\sqrt{E^2 - c^2B^2} = \\sqrt{${EkV}^2 - ${s((c * B) / 1e3)}^2}\\ \\mathrm{kV/m} \\approx ${sq(Ep / 1e3, "kV/m")}.$$

**Check.** That frame moves at $v = \\frac{c^2B}{E} \\approx ${sq(v, "m/s")}$, less than $c$, and $\\gamma(E - vB) = ${s((E - v * B) / Math.sqrt(1 - (v * v) / (c * c)) / 1e3)}\\ \\mathrm{kV/m}$ agrees. ✓`,
        `这里 $cB = 3.00 \\times 10^{8} \\times ${s(B)} = ${sq((c * B) / 1e3, "kV/m")}$，小于 $E$，所以存在没有磁场的参考系。不变量 $E^2 - c^2B^2$ 在那里相同，并等于 $E'^2$：

$$E' = \\sqrt{E^2 - c^2B^2} = \\sqrt{${EkV}^2 - ${s((c * B) / 1e3)}^2}\\ \\mathrm{kV/m} \\approx ${sq(Ep / 1e3, "kV/m")}.$$

**检验。** 那个参考系以 $v = \\frac{c^2B}{E} \\approx ${sq(v, "m/s")}$ 运动，小于 $c$，且 $\\gamma(E - vB) = ${s((E - v * B) / Math.sqrt(1 - (v * v) / (c * c)) / 1e3)}\\ \\mathrm{kV/m}$，结果一致。✓`,
      ),
    );
  },
};

/** fieldTransformation is the topic of how electric and magnetic fields transform between inertial frames. */
export const fieldTransformation: TopicDef = {
  id: "relativistic-transformation-of-fields",
  title: t("The relativistic transformation of E and B", "E 与 B 的相对论变换"),
  summary: t(
    "How E and B mix between frames moving relative to each other, E′ = γ(E + v×B) and B′ = γ(B − v×E/c²), and the invariants E² − c²B² and E·B.",
    "相对运动的参考系之间 E 与 B 如何混合：E′ = γ(E + v×B)，B′ = γ(B − v×E/c²)，以及不变量 E² − c²B² 和 E·B。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["lorentz-transformations", "displacement-current-and-maxwells-equations"],
  encompasses: [],
  intro: t(
    `Einstein's paper on special relativity begins with a magnet and a coil: move the magnet and a current flows because of an electric field; move the coil instead and the same current flows because of a magnetic force. Only the relative motion matters.

The resolution is that electric and magnetic fields are not separate things. What is purely electric in one frame is partly magnetic in another, and the transformation mixes them.

Two combinations of the fields are the same for every observer, and they decide whether a field can be made purely electric or purely magnetic by changing frames.`,
    `爱因斯坦关于狭义相对论的论文从一块磁铁和一个线圈开始：移动磁铁，电场使电流流动；改为移动线圈，磁力使同样的电流流动。只有相对运动才是重要的。

解答是：电场和磁场并不是分开的东西。在一个参考系中是纯电场的，在另一个参考系中部分地是磁场，变换把它们混合在一起。

场的两个组合对每个观察者都相同，它们决定了能否通过换参考系使场成为纯电场或纯磁场。`,
  ),
  knowledgePoints: [pureEKP, pureBKP, invariantKP],
};

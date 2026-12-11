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

/** HC is hc in eV·nm, which is also MeV·fm. */
const HC = 1239.84;
/** c is the speed of light in m/s. */
const c = 3e8;
/** RY is the Rydberg energy in eV. */
const RY = 13.6;
/** G is the gravitational constant in N·m²/kg², MSUN the Sun's mass in kg and KPC a kiloparsec in m. */
const G = 6.674e-11;
const MSUN = 1.989e30;
const KPC = 3.086e19;
/** MEV is one MeV in J. */
const MEV = 1.602e-13;
/** U is the atomic mass unit in kg. */
const U = 1.6605e-27;

/** Miss is a likely wrong value with what went wrong. */
interface Miss {
  readonly x: number;
  readonly why: Text;
}
const miss = (x: number, en: string, zh: string): Miss => ({ x, why: t(en, zh) });

/** Worked is one worked quantity problem: its prompt, answer, likely mistakes, the reasoning and the check. */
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
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b), 1e-12);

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

// The twin paradox

/** gammaOf is the Lorentz factor of a speed βc. */
const gammaOf = (b: number): number => 1 / Math.sqrt(1 - b * b);

/** trips are the distance to a star in light-years and the speed as a fraction of c. */
const trips: readonly (readonly [number, number])[] = [
  [4.2, 0.8],
  [4.2, 0.6],
  [10, 0.8],
  [10, 0.6],
  [8, 0.96],
  [20, 0.99],
  [6, 0.5],
  [12, 0.9],
  [25, 0.95],
  [3, 0.28],
  [15, 0.7],
  [50, 0.995],
];

const twinIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `One twin stays on Earth; the other flies at speed $v = \\beta c$ to a star a distance $D$ away and comes straight back. In Earth's frame the trip takes $T = \\frac{2D}{v}$. The traveller's clock measures the **proper time** along the path, the spacetime interval

$$\\tau = 2\\sqrt{\\left(\\frac{T}{2}\\right)^{2} - \\frac{D^{2}}{c^{2}}} = \\frac{T}{\\gamma},\\qquad \\gamma = \\frac{1}{\\sqrt{1 - \\beta^{2}}}.$$

The situation is not symmetric: only the traveller turns round, changing inertial frames. A straight worldline between two events has the **longest** proper time, so the twin who stayed home is older. With distances in light-years and $\\beta$ given, times come out in years.

${enExtra}`,
    `一个孪生子留在地球；另一个以速度 $v = \\beta c$ 飞向距离为 $D$ 的恒星，再直接飞回。在地球参考系中旅程历时 $T = \\frac{2D}{v}$。旅行者的钟测得的是沿路径的**固有时**，即时空间隔

$$\\tau = 2\\sqrt{\\left(\\frac{T}{2}\\right)^{2} - \\frac{D^{2}}{c^{2}}} = \\frac{T}{\\gamma},\\qquad \\gamma = \\frac{1}{\\sqrt{1 - \\beta^{2}}}.$$

情形并不对称：只有旅行者掉头，换了惯性系。两个事件之间的直线世界线固有时**最长**，所以留在家里的孪生子更老。距离以光年计、给定 $\\beta$ 时，时间以年计。

${zhExtra}`,
  );

const travellerKP = quantityKP(
  "time-on-the-travellers-clock",
  t("Time on the traveller's clock", "旅行者钟上的时间"),
  twinIntro(
    `> **Watch out.** Divide Earth's time by $\\gamma$; the travelling clock is the one that runs slow, and it measures the whole round trip, both legs.`,
    `> **注意。** 地球时间要除以 $\\gamma$；走得慢的是旅行的钟，它测量整个往返，两段都算。`,
  ),
  trips,
  ([D, b]) => {
    const g = gammaOf(b);
    const T = (2 * D) / b;
    const tau = T / g;
    return {
      prompt: t(
        `A twin flies at $${b}c$ to a star $${D}$ light-years away and returns at the same speed. How many years pass on the traveller's clock for the whole trip?`,
        `一个孪生子以 $${b}c$ 飞向 $${D}$ 光年外的恒星，再以同样的速度返回。整个旅程中旅行者的钟走过多少年？`,
      ),
      answer: tau,
      unit: "",
      mistakes: [
        miss(T, "That is the time on Earth; the traveller's clock shows T/γ.", "那是地球上的时间；旅行者的钟显示 T/γ。"),
        miss(T * g, "Moving clocks run slow: divide by γ, do not multiply.", "运动的钟走得慢：要除以 γ，不是乘以。"),
        miss(tau / 2, "Count both legs of the trip.", "要算往返两段。"),
      ],
      reason: t(
        `On Earth $T = \\frac{2 \\times ${D}}{${b}} \\approx ${sh(T)}$ years, and $\\gamma = \\frac{1}{\\sqrt{1 - ${b}^{2}}} \\approx ${sh(g, 4)}$, so

$$\\tau = \\frac{T}{\\gamma} \\approx \\frac{${sh(T)}}{${sh(g, 4)}} \\approx ${sh(tau)}\\ \\text{years}.$$`,
        `地球上 $T = \\frac{2 \\times ${D}}{${b}} \\approx ${sh(T)}$ 年，$\\gamma = \\frac{1}{\\sqrt{1 - ${b}^{2}}} \\approx ${sh(g, 4)}$，所以

$$\\tau = \\frac{T}{\\gamma} \\approx \\frac{${sh(T)}}{${sh(g, 4)}} \\approx ${sh(tau)}\\ \\text{年}.$$`,
      ),
      check: t(
        `The interval agrees: $\\sqrt{${sh(T)}^{2} - ${sh(2 * D)}^{2}} \\approx ${sh(tau)}$ years, less than Earth's $${sh(T)}$. ✓`,
        `用间隔验证：$\\sqrt{${sh(T)}^{2} - ${sh(2 * D)}^{2}} \\approx ${sh(tau)}$ 年，少于地球上的 $${sh(T)}$ 年。✓`,
      ),
    };
  },
);

const differenceKP = quantityKP(
  "age-difference-of-the-twins",
  t("The age difference of the twins", "孪生子的年龄差"),
  twinIntro(
    `When they meet again, the twin who stayed is older by

$$\\Delta = T - \\tau = \\frac{2D}{v}\\left(1 - \\frac{1}{\\gamma}\\right).$$

Real clocks flown round the Earth (Hafele and Keating, 1971) and muons in storage rings show exactly this kind of difference.

> **Watch out.** Subtract the traveller's time from Earth's time; the difference is not $T(\\gamma - 1)$.`,
    `重逢时，留下的孪生子年长

$$\\Delta = T - \\tau = \\frac{2D}{v}\\left(1 - \\frac{1}{\\gamma}\\right).$$

绕地球飞行的真实时钟（哈菲尔–基廷，1971 年）和储存环中的μ子都显示了这种差别。

> **注意。** 用地球时间减去旅行者的时间；差不是 $T(\\gamma - 1)$。`,
  ),
  trips,
  ([D, b]) => {
    const g = gammaOf(b);
    const T = (2 * D) / b;
    const d = T - T / g;
    return {
      prompt: t(
        `A twin flies at $${b}c$ to a star $${D}$ light-years away and back. When the twins meet again, by how many years is the one who stayed on Earth older?`,
        `一个孪生子以 $${b}c$ 飞向 $${D}$ 光年外的恒星再返回。两人重逢时，留在地球的那个年长多少年？`,
      ),
      answer: d,
      unit: "",
      mistakes: [
        miss(T * (g - 1), "The traveller's time is T/γ, so the difference is T(1 − 1/γ).", "旅行者的时间是 T/γ，所以差是 T(1 − 1/γ)。"),
        miss(T / g, "That is the traveller's time, not the difference.", "那是旅行者的时间，不是差。"),
        miss(d / 2, "Count both legs.", "两段都要算。"),
      ],
      reason: t(
        `$T = ${sh(T)}$ years and $\\tau = T/\\gamma \\approx ${sh(T / g)}$ years, so

$$\\Delta = ${sh(T)} - ${sh(T / g)} \\approx ${sh(d)}\\ \\text{years}.$$`,
        `$T = ${sh(T)}$ 年，$\\tau = T/\\gamma \\approx ${sh(T / g)}$ 年，所以

$$\\Delta = ${sh(T)} - ${sh(T / g)} \\approx ${sh(d)}\\ \\text{年}.$$`,
      ),
      check: t(
        `Less than the whole Earth time $${sh(T)}$ years; faster trips make it a larger share. ✓`,
        `少于地球上的全部时间 $${sh(T)}$ 年；速度越快，所占比例越大。✓`,
      ),
    };
  },
);

/** signalCases are a trip and whether to count signals on the way out (true) or back (false). */
const signalCases: readonly (readonly [number, number, boolean])[] = [
  [4.2, 0.8, true],
  [4.2, 0.8, false],
  [10, 0.6, true],
  [10, 0.6, false],
  [12, 0.9, true],
  [12, 0.9, false],
  [6, 0.5, true],
  [6, 0.5, false],
  [8, 0.96, true],
  [8, 0.96, false],
  [15, 0.7, true],
  [15, 0.7, false],
];

const signalKP = quantityKP(
  "birthday-signals-between-the-twins",
  t("Birthday signals between the twins", "孪生子之间的生日信号"),
  twinIntro(
    `Let the Earth twin send a light signal every birthday. By the relativistic Doppler effect, the traveller receives them at the rate $\\sqrt{\\frac{1 - \\beta}{1 + \\beta}}$ per year of the traveller's time while moving away, and $\\sqrt{\\frac{1 + \\beta}{1 - \\beta}}$ while returning. Each leg lasts $\\frac{D}{\\gamma v}$ on the traveller's clock, so the counts are

$$N_{\\text{out}} = \\frac{D}{\\beta}(1 - \\beta),\\qquad N_{\\text{back}} = \\frac{D}{\\beta}(1 + \\beta),$$

and together they make $\\frac{2D}{\\beta}$, every birthday on Earth. The traveller sees the Earth twin age slowly, then quickly: the turn-round is where the asymmetry lies.

> **Watch out.** Use the redshifted rate on the way out and the blueshifted rate on the way back.`,
    `设地球上的孪生子每个生日发出一个光信号。由相对论多普勒效应，旅行者远离时按旅行者时间每年收到 $\\sqrt{\\frac{1 - \\beta}{1 + \\beta}}$ 个，返回时每年收到 $\\sqrt{\\frac{1 + \\beta}{1 - \\beta}}$ 个。每段在旅行者的钟上历时 $\\frac{D}{\\gamma v}$，所以个数为

$$N_{\\text{去}} = \\frac{D}{\\beta}(1 - \\beta),\\qquad N_{\\text{回}} = \\frac{D}{\\beta}(1 + \\beta),$$

两者合计 $\\frac{2D}{\\beta}$，即地球上的每个生日。旅行者看到地球上的孪生子先慢后快地变老：不对称就在于掉头。

> **注意。** 去程用红移的频率，回程用蓝移的频率。`,
  ),
  signalCases,
  ([D, b, out]) => {
    const g = gammaOf(b);
    const leg = D / (b * g);
    const red = Math.sqrt((1 - b) / (1 + b));
    const N = out ? (D / b) * (1 - b) : (D / b) * (1 + b);
    const other = out ? (D / b) * (1 + b) : (D / b) * (1 - b);
    return {
      prompt: t(
        `A twin flies at $${b}c$ to a star $${D}$ light-years away and back. The Earth twin sends a light signal every birthday. On the ${out ? "outbound leg" : "return leg"}, how many of the Earth twin's years does the traveller see pass by these signals (counting fractions of a year)?`,
        `一个孪生子以 $${b}c$ 飞向 $${D}$ 光年外的恒星再返回。地球上的孪生子每个生日发出一个光信号。在${out ? "去程" : "回程"}中，旅行者由这些信号看到地球上的孪生子度过了多少年（不足一年的部分也计入）？`,
      ),
      answer: N,
      unit: "",
      mistakes: [
        miss(
          other,
          out ? "Moving away, the signals are redshifted: fewer arrive." : "Coming back, the signals are blueshifted: more arrive.",
          out ? "远离时信号红移：收到的较少。" : "返回时信号蓝移：收到的较多。",
        ),
        miss(leg, "Multiply the leg's time by the Doppler factor.", "要把这段的时间乘以多普勒因子。"),
        miss(
          D / b,
          "That is half of Earth's time; the Doppler shift makes the legs unequal.",
          "那是地球时间的一半；多普勒频移使两段不相等。",
        ),
      ],
      reason: t(
        `The leg lasts $\\frac{D}{\\gamma v} \\approx ${sh(leg)}$ years for the traveller, and the signals arrive at $${out ? `\\sqrt{\\frac{1 - \\beta}{1 + \\beta}} \\approx ${sh(red, 4)}` : `\\sqrt{\\frac{1 + \\beta}{1 - \\beta}} \\approx ${sh(1 / red, 4)}`}$ per year, so

$$N = ${sh(leg)} \\times ${sh(out ? red : 1 / red, 4)} \\approx ${sh(N)}.$$`,
        `对旅行者而言这段历时 $\\frac{D}{\\gamma v} \\approx ${sh(leg)}$ 年，信号以每年 $${out ? `\\sqrt{\\frac{1 - \\beta}{1 + \\beta}} \\approx ${sh(red, 4)}` : `\\sqrt{\\frac{1 + \\beta}{1 - \\beta}} \\approx ${sh(1 / red, 4)}`}$ 个到达，所以

$$N = ${sh(leg)} \\times ${sh(out ? red : 1 / red, 4)} \\approx ${sh(N)}.$$`,
      ),
      check: t(
        `With the other leg's $${sh(other)}$, the total is $${sh(N + other)} = \\frac{2D}{\\beta}$, every birthday on Earth. ✓`,
        `加上另一段的 $${sh(other)}$ 个，共 $${sh(N + other)} = \\frac{2D}{\\beta}$ 个，即地球上的每个生日。✓`,
      ),
    };
  },
);

/** twinParadox teaches the twin paradox with numbers: the traveller's time, the twins' age difference, and the birthday signals each receives. */
export const twinParadox: TopicDef = {
  id: "twin-paradox",
  title: t("The Twin Paradox", "孪生子佯谬"),
  summary: t(
    "Work the twin paradox with numbers: the traveller's proper time 2D/(γv), the age difference 2D/v (1 − 1/γ), and the birthday signals received on each leg, D(1 ∓ β)/β.",
    "用数字处理孪生子佯谬：旅行者的固有时 2D/(γv)、年龄差 2D/v (1 − 1/γ)，以及每段收到的生日信号 D(1 ∓ β)/β。",
  ),
  strand: "modern",
  prerequisites: ["spacetime-interval-and-proper-time", "relativistic-doppler-effect"],
  encompasses: [],
  intro: t(
    `If each twin sees the other's clock run slow, which one is younger when they meet? This puzzle, the twin paradox, troubled people for decades.

The answer is that the two are not equivalent. The traveller turns round and so changes inertial frames, while the Earth twin does not. Proper time along each worldline settles who has aged more, and signals sent between them show how it happens.

In this lesson you compute the traveller's time, the gap in ages, and the count of birthday signals each way.`,
    `如果每个孪生子都看到对方的钟走得慢，重逢时谁更年轻？这个难题，即孪生子佯谬，困扰了人们几十年。

答案是两者并不等价。旅行者掉头，因而换了惯性系，而地球上的孪生子没有。沿各自世界线的固有时决定了谁老得更多，它们之间互发的信号则显示了这是怎样发生的。

这节课计算旅行者的时间、年龄的差距，以及两个方向上生日信号的个数。`,
  ),
  knowledgePoints: [travellerKP, differenceKP, signalKP],
};

// Pair production and annihilation

/** particles are a particle's names and its rest energy in MeV. */
const particles: readonly (readonly [string, string, number])[] = [
  ["electron", "电子", 0.511],
  ["muon", "μ子", 105.66],
  ["charged pion", "带电π介子", 139.57],
  ["charged kaon", "带电K介子", 493.68],
  ["proton", "质子", 938.27],
  ["Λ hyperon", "Λ超子", 1115.68],
  ["Σ⁺ hyperon", "Σ⁺超子", 1189.37],
  ["Ξ⁻ hyperon", "Ξ⁻超子", 1321.71],
  ["Ω⁻ hyperon", "Ω⁻超子", 1672.45],
  ["tau lepton", "τ轻子", 1776.86],
  ["D meson", "D介子", 1869.66],
  ["B meson", "B介子", 5279.3],
];

const pairIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `A particle and its antiparticle can **annihilate** into photons, and a photon can create a particle–antiparticle **pair**, as long as energy, momentum and charge are conserved. A lone photon cannot make a pair in empty space: it carries momentum $E/c$, which the pair at rest cannot. A nucleus or another particle nearby takes up the momentum.

${enExtra}`,
    `粒子与它的反粒子可以**湮灭**为光子，光子也可以产生粒子–反粒子**对**，只要能量、动量和电荷守恒。单个光子在真空中不能产生粒子对：它带有动量 $E/c$，而静止的粒子对没有动量。附近的原子核或其他粒子承担动量。

${zhExtra}`,
  );

const annihilationKP = quantityKP(
  "photons-from-annihilation-at-rest",
  t("Photons from annihilation at rest", "静止湮灭产生的光子"),
  pairIntro(
    `When a particle of mass $m$ meets its antiparticle at rest, momentum zero forces two photons in opposite directions, each with energy $mc^{2}$ and wavelength

$$\\lambda = \\frac{hc}{mc^{2}},\\qquad hc = 1240\\ \\mathrm{MeV \\cdot fm}.$$

For electrons these are the $0.511\\ \\mathrm{MeV}$ gamma rays used in PET scans.

> **Watch out.** Each photon carries $mc^{2}$, not $2mc^{2}$: the total $2mc^{2}$ is shared between two photons.`,
    `质量为 $m$ 的粒子与它的反粒子在静止时相遇，总动量为零，要求产生两个方向相反的光子，每个的能量为 $mc^{2}$，波长为

$$\\lambda = \\frac{hc}{mc^{2}},\\qquad hc = 1240\\ \\mathrm{MeV \\cdot fm}.$$

对电子，这就是 PET 扫描所用的 $0.511\\ \\mathrm{MeV}$ γ 射线。

> **注意。** 每个光子带 $mc^{2}$，不是 $2mc^{2}$：总能量 $2mc^{2}$ 由两个光子分享。`,
  ),
  particles,
  ([en, zh, m]) => {
    const lam = HC / m;
    return {
      prompt: t(
        `A ${en} ($mc^{2} = ${m}\\ \\mathrm{MeV}$) and its antiparticle annihilate at rest into two photons. What is the wavelength of each photon? ($hc = 1240\\ \\mathrm{MeV \\cdot fm}$)`,
        `${zh}（$mc^{2} = ${m}\\ \\mathrm{MeV}$）与它的反粒子在静止时湮灭为两个光子。每个光子的波长是多少？（$hc = 1240\\ \\mathrm{MeV \\cdot fm}$）`,
      ),
      answer: lam,
      unit: "fm",
      mistakes: [
        miss(lam / 2, "Each photon carries mc², not 2mc².", "每个光子带 mc²，不是 2mc²。"),
        miss((2 * Math.PI * HC) / m, "Use hc, not 2π times it.", "用 hc，不要乘 2π。"),
        miss(lam * 2, "The photon energy is mc², so λ = hc/(mc²).", "光子能量是 mc²，所以 λ = hc/(mc²)。"),
      ],
      reason: t(
        `Each photon has $E = ${m}\\ \\mathrm{MeV}$, so

$$\\lambda = \\frac{1240\\ \\mathrm{MeV \\cdot fm}}{${m}\\ \\mathrm{MeV}} \\approx ${qv(lam, "fm")}.$$`,
        `每个光子 $E = ${m}\\ \\mathrm{MeV}$，所以

$$\\lambda = \\frac{1240\\ \\mathrm{MeV \\cdot fm}}{${m}\\ \\mathrm{MeV}} \\approx ${qv(lam, "fm")}.$$`,
      ),
      check: t(
        `This is the particle's Compton wavelength $h/(mc)$: heavier particles give shorter wavelengths. ✓`,
        `这就是粒子的康普顿波长 $h/(mc)$：粒子越重，波长越短。✓`,
      ),
    };
  },
);

/** shareCases are the pair's names, its particles' rest energy in MeV and the photon energy in MeV. */
const shareCases: readonly (readonly [string, string, number, number])[] = [
  ["an electron–positron pair", "电子–正电子对", 0.511, 1.5],
  ["an electron–positron pair", "电子–正电子对", 0.511, 2],
  ["an electron–positron pair", "电子–正电子对", 0.511, 3],
  ["an electron–positron pair", "电子–正电子对", 0.511, 5],
  ["an electron–positron pair", "电子–正电子对", 0.511, 10],
  ["an electron–positron pair", "电子–正电子对", 0.511, 1.2],
  ["an electron–positron pair", "电子–正电子对", 0.511, 4.4],
  ["an electron–positron pair", "电子–正电子对", 0.511, 20],
  ["a muon–antimuon pair", "μ子–反μ子对", 105.66, 250],
  ["a muon–antimuon pair", "μ子–反μ子对", 105.66, 300],
  ["a muon–antimuon pair", "μ子–反μ子对", 105.66, 500],
  ["a pion pair π⁺π⁻", "π⁺π⁻ 介子对", 139.57, 400],
];

const shareKP = quantityKP(
  "kinetic-energy-of-a-created-pair",
  t("The kinetic energy of a created pair", "产生的粒子对的动能"),
  pairIntro(
    `Near a heavy nucleus, which takes momentum but almost no energy, a photon of energy $E_\\gamma$ makes a pair of mass $m$ each when $E_\\gamma \\ge 2mc^{2}$. The rest goes into kinetic energy; if shared equally, each particle gets

$$K = \\frac{E_\\gamma - 2mc^{2}}{2}.$$

> **Watch out.** Subtract the rest energy of **both** particles, $2mc^{2}$, before sharing.`,
    `在重原子核附近（它承担动量却几乎不带走能量），能量为 $E_\\gamma$ 的光子在 $E_\\gamma \\ge 2mc^{2}$ 时产生每个质量为 $m$ 的粒子对。其余的能量变为动能；若平均分配，每个粒子得到

$$K = \\frac{E_\\gamma - 2mc^{2}}{2}.$$

> **注意。** 分配之前要减去**两个**粒子的静能 $2mc^{2}$。`,
  ),
  shareCases,
  ([en, zh, m, E]) => {
    const K = (E - 2 * m) / 2;
    return {
      prompt: t(
        `A photon of $${E}\\ \\mathrm{MeV}$ near a heavy nucleus creates ${en} (rest energy $${m}\\ \\mathrm{MeV}$ each), which share the remaining energy equally. What is the kinetic energy of each particle?`,
        `$${E}\\ \\mathrm{MeV}$ 的光子在重原子核附近产生${zh}（每个静能 $${m}\\ \\mathrm{MeV}$），两者平分剩余的能量。每个粒子的动能是多少？`,
      ),
      answer: K,
      unit: "MeV",
      mistakes: [
        miss(E - 2 * m, "The two particles share it: divide by 2.", "两个粒子分享：要除以 2。"),
        miss((E - m) / 2, "Both particles need their rest energy: subtract 2mc².", "两个粒子都要静能：减去 2mc²。"),
        miss(E / 2, "Subtract the rest energy first.", "要先减去静能。"),
      ],
      reason: t(
        `$$K = \\frac{${E} - 2 \\times ${m}}{2} = ${qv(K, "MeV")}.$$`,
        `$$K = \\frac{${E} - 2 \\times ${m}}{2} = ${qv(K, "MeV")}.$$`,
      ),
      check: t(
        `$2(K + mc^{2}) = 2(${sh(K)} + ${m}) = ${sh(2 * (K + m))}\\ \\mathrm{MeV}$, the photon's energy. ✓`,
        `$2(K + mc^{2}) = 2(${sh(K)} + ${m}) = ${sh(2 * (K + m))}\\ \\mathrm{MeV}$，正是光子的能量。✓`,
      ),
    };
  },
);

/** thresholdCases are the pair's names and particle rest energy, then the target's names and rest energy, all in MeV. */
const thresholdCases: readonly (readonly [string, string, number, string, string, number])[] = [
  ["an electron–positron pair", "电子–正电子对", 0.511, "a free electron", "自由电子", 0.511],
  ["an electron–positron pair", "电子–正电子对", 0.511, "a proton", "质子", 938.27],
  ["an electron–positron pair", "电子–正电子对", 0.511, "a deuteron", "氘核", 1875.6],
  ["a muon pair", "μ子对", 105.66, "a proton", "质子", 938.27],
  ["a muon pair", "μ子对", 105.66, "a free electron", "自由电子", 0.511],
  ["a muon pair", "μ子对", 105.66, "a carbon-12 nucleus", "碳-12 核", 11174.9],
  ["a pion pair π⁺π⁻", "π⁺π⁻ 介子对", 139.57, "a proton", "质子", 938.27],
  ["a pion pair π⁺π⁻", "π⁺π⁻ 介子对", 139.57, "a helium-4 nucleus", "氦-4 核", 3727.4],
  ["a proton–antiproton pair", "质子–反质子对", 938.27, "a proton", "质子", 938.27],
  ["a kaon pair K⁺K⁻", "K⁺K⁻ 介子对", 493.68, "a proton", "质子", 938.27],
  ["a muon pair", "μ子对", 105.66, "a helium-4 nucleus", "氦-4 核", 3727.4],
  ["a tau pair", "τ轻子对", 1776.86, "a proton", "质子", 938.27],
];

const thresholdKP = quantityKP(
  "threshold-for-pair-production",
  t("The threshold for pair production", "粒子对产生的阈值"),
  pairIntro(
    `If the target of mass $M$ is light, it must recoil, and the photon needs more than $2mc^{2}$. At threshold everything moves together; the invariant $E^{2} - (pc)^{2}$ of photon plus target at rest, $(E_\\gamma + Mc^{2})^{2} - E_\\gamma^{2}$, must equal $(M + 2m)^{2}c^{4}$, so

$$E_{\\text{th}} = 2mc^{2}\\left(1 + \\frac{m}{M}\\right).$$

For an electron–positron pair on a free electron this is $4m_ec^{2} = 2.04\\ \\mathrm{MeV}$.

> **Watch out.** The extra factor $1 + \\frac{m}{M}$ uses the mass of one created particle over the target's mass.`,
    `如果质量为 $M$ 的靶很轻，它必须反冲，光子需要超过 $2mc^{2}$ 的能量。在阈值处一切一起运动；光子加静止靶的不变量 $E^{2} - (pc)^{2}$，即 $(E_\\gamma + Mc^{2})^{2} - E_\\gamma^{2}$，必须等于 $(M + 2m)^{2}c^{4}$，所以

$$E_{\\text{th}} = 2mc^{2}\\left(1 + \\frac{m}{M}\\right).$$

在自由电子上产生电子–正电子对时，它是 $4m_ec^{2} = 2.04\\ \\mathrm{MeV}$。

> **注意。** 额外的因子 $1 + \\frac{m}{M}$ 用的是一个产生的粒子的质量除以靶的质量。`,
  ),
  thresholdCases,
  ([en, zh, m, ten, tzh, M]) => {
    const E = 2 * m * (1 + m / M);
    return {
      prompt: t(
        `What is the least photon energy that can create ${en} (rest energy $${m}\\ \\mathrm{MeV}$ each) by striking ${ten} at rest (rest energy $${M}\\ \\mathrm{MeV}$)?`,
        `光子撞击静止的${tzh}（静能 $${M}\\ \\mathrm{MeV}$）产生${zh}（每个静能 $${m}\\ \\mathrm{MeV}$），所需的最小光子能量是多少？`,
      ),
      answer: E,
      unit: "MeV",
      mistakes: [
        miss(2 * m, "The target must recoil: multiply by 1 + m/M.", "靶必须反冲：要乘以 1 + m/M。"),
        miss(2 * m * (1 + (2 * m) / M), "The factor is 1 + m/M, with one particle's mass.", "因子是 1 + m/M，用一个粒子的质量。"),
        miss(m * (1 + m / M), "Two particles are created: 2mc².", "产生了两个粒子：2mc²。"),
      ],
      reason: t(
        `$$E_{\\text{th}} = 2 \\times ${m} \\times \\left(1 + \\frac{${m}}{${M}}\\right) \\approx ${qv(E, "MeV")}.$$`,
        `$$E_{\\text{th}} = 2 \\times ${m} \\times \\left(1 + \\frac{${m}}{${M}}\\right) \\approx ${qv(E, "MeV")}.$$`,
      ),
      check: t(
        `At least $2mc^{2} = ${sh(2 * m)}\\ \\mathrm{MeV}$; the lighter the target, the more is wasted on its recoil. ✓`,
        `至少为 $2mc^{2} = ${sh(2 * m)}\\ \\mathrm{MeV}$；靶越轻，浪费在反冲上的能量越多。✓`,
      ),
    };
  },
);

/** pairProductionAndAnnihilation teaches annihilation photons, the energy shared by a created pair, and the threshold for pair production on a target. */
export const pairProductionAndAnnihilation: TopicDef = {
  id: "pair-production-and-annihilation",
  title: t("Pair Production and Annihilation", "粒子对的产生与湮灭"),
  summary: t(
    "Turn matter into light and back: the wavelength hc/(mc²) of annihilation photons, the kinetic energy (E − 2mc²)/2 of each particle of a created pair, and the threshold 2mc²(1 + m/M) on a target.",
    "物质变为光，光又变为物质：湮灭光子的波长 hc/(mc²)、产生的粒子对中每个粒子的动能 (E − 2mc²)/2，以及在靶上产生粒子对的阈值 2mc²(1 + m/M)。",
  ),
  strand: "modern",
  prerequisites: ["compton-scattering"],
  encompasses: [],
  intro: t(
    `In 1932 Anderson saw a track in a cloud chamber that curved like an electron's but the other way: the positron, the first antiparticle, predicted by Dirac.

Matter and antimatter turn into light when they meet, and light turns into matter when it has enough energy and something to push against. These are the plainest proofs of $E = mc^{2}$.

In this lesson you compute the photons from annihilation, the energy of a created pair, and the least photon energy that can make one.`,
    `1932 年，安德森在云室中看到一条径迹，弯曲得像电子，方向却相反：这就是狄拉克预言的正电子，第一种反粒子。

物质与反物质相遇时变为光，光在能量足够且有东西可推时变为物质。这是 $E = mc^{2}$ 最直接的证明。

这节课计算湮灭产生的光子、产生的粒子对的能量，以及产生粒子对所需的最小光子能量。`,
  ),
  knowledgePoints: [annihilationKP, shareKP, thresholdKP],
};

// The Franck–Hertz experiment

const fhIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `In 1914 Franck and Hertz accelerated electrons through a gas toward a grid and measured the current that reached a plate just beyond it. As the voltage rose the current rose, then fell sharply, then rose again, with dips at **equal spacings** of voltage. Electrons with less kinetic energy than the atoms' first excitation energy $E_1$ bounce off elastically; once they reach $E_1$, they give it up to an atom and can no longer reach the plate. Each dip marks one more inelastic collision, so the spacing between dips is $E_1/e$. A small **contact potential** shifts every dip by the same amount, so use the spacing, not the voltage of a single dip.

${enExtra}`,
    `1914 年，弗兰克和赫兹让电子穿过气体加速飞向栅极，测量刚好越过栅极到达极板的电流。随着电压升高，电流上升，接着急剧下降，再上升，下降出现在**等间隔**的电压上。动能小于原子第一激发能 $E_1$ 的电子发生弹性碰撞；一旦达到 $E_1$，它就把这份能量交给一个原子，再也到不了极板。每个电流谷标志着多一次非弹性碰撞，所以谷之间的间隔是 $E_1/e$。一个小的**接触电势**使每个谷移动同样的量，所以要用间隔，而不是单个谷的电压。

${zhExtra}`,
  );

/** dipCases are the gas's names, its excitation energy in eV, the contact offset in V, and the numbers of two dips. */
const dipCases: readonly (readonly [string, string, number, number, number, number])[] = [
  ["mercury", "汞", 4.9, 2.1, 1, 4],
  ["mercury", "汞", 4.9, 2.4, 2, 5],
  ["mercury", "汞", 4.9, 1.6, 3, 6],
  ["neon", "氖", 18.7, 1.2, 1, 3],
  ["neon", "氖", 18.7, 0.8, 2, 4],
  ["argon", "氩", 11.6, 1.5, 1, 4],
  ["argon", "氩", 11.6, 2.2, 2, 5],
  ["sodium", "钠", 2.1, 0.6, 1, 6],
  ["potassium", "钾", 1.6, 0.4, 2, 7],
  ["krypton", "氪", 10, 1.8, 1, 3],
  ["xenon", "氙", 8.4, 1.1, 2, 6],
  ["helium", "氦", 19.8, 1.4, 1, 3],
];

const dipKP = quantityKP(
  "excitation-energy-from-current-dips",
  t("The excitation energy from the current dips", "由电流谷求激发能"),
  fhIntro(
    `If dip $j$ is at $V_j$ and dip $k$ at $V_k$, then

$$E_1 = \\frac{e(V_k - V_j)}{k - j}.$$

> **Watch out.** Divide by the number of spacings $k - j$, not by $k$.`,
    `若第 $j$ 个谷在 $V_j$，第 $k$ 个谷在 $V_k$，则

$$E_1 = \\frac{e(V_k - V_j)}{k - j}.$$

> **注意。** 要除以间隔数 $k - j$，不是除以 $k$。`,
  ),
  dipCases,
  ([en, zh, E, off, j, k]) => {
    const Vj = Number((off + j * E).toFixed(2));
    const Vk = Number((off + k * E).toFixed(2));
    const E1 = (Vk - Vj) / (k - j);
    return {
      prompt: t(
        `In a Franck–Hertz tube filled with ${en}, dip number $${j}$ of the plate current is at $${Vj}\\ \\mathrm{V}$ and dip number $${k}$ at $${Vk}\\ \\mathrm{V}$. What is the first excitation energy of the atoms?`,
        `在充${zh}的弗兰克–赫兹管中，极板电流的第 $${j}$ 个谷在 $${Vj}\\ \\mathrm{V}$，第 $${k}$ 个谷在 $${Vk}\\ \\mathrm{V}$。原子的第一激发能是多少？`,
      ),
      answer: E1,
      unit: "eV",
      mistakes: [
        miss(Vk - Vj, "Divide by the number of spacings between the dips.", "要除以两谷之间的间隔数。"),
        miss(Vk / k, "A contact potential shifts every dip: use the spacing.", "接触电势使每个谷都移动：要用间隔。"),
        miss((Vk - Vj) / k, "There are k − j spacings, not k.", "间隔数是 k − j，不是 k。"),
      ],
      reason: t(
        `$$E_1 = \\frac{${Vk} - ${Vj}}{${k} - ${j}}\\ \\mathrm{eV} = ${qv(E1, "eV")}.$$`,
        `$$E_1 = \\frac{${Vk} - ${Vj}}{${k} - ${j}}\\ \\mathrm{eV} = ${qv(E1, "eV")}.$$`,
      ),
      check: t(
        `Dip $${j}$ at $${j} \\times ${sh(E1)} = ${sh(j * E1)}\\ \\mathrm{V}$ plus a contact potential of $${sh(Vj - j * E1)}\\ \\mathrm{V}$ matches. ✓`,
        `第 $${j}$ 个谷在 $${j} \\times ${sh(E1)} = ${sh(j * E1)}\\ \\mathrm{V}$ 加上 $${sh(Vj - j * E1)}\\ \\mathrm{V}$ 的接触电势，吻合。✓`,
      ),
    };
  },
);

/** lightCases are the gas's names and its first excitation energy in eV. */
const lightCases: readonly (readonly [string, string, number])[] = [
  ["mercury", "汞", 4.89],
  ["sodium", "钠", 2.1],
  ["potassium", "钾", 1.61],
  ["lithium", "锂", 1.85],
  ["zinc", "锌", 4.03],
  ["cadmium", "镉", 3.8],
  ["helium", "氦", 21.2],
  ["neon", "氖", 16.85],
  ["argon", "氩", 11.62],
  ["krypton", "氪", 10.03],
  ["xenon", "氙", 8.44],
  ["hydrogen atoms", "氢原子", 10.2],
];

const lightKP = quantityKP(
  "light-from-the-excited-atoms",
  t("Light from the excited atoms", "受激原子发出的光"),
  fhIntro(
    `The excited atoms fall back and emit photons of energy $E_1$. Franck and Hertz found mercury vapour glowing at $254\\ \\mathrm{nm}$, ultraviolet, just as the dips predicted:

$$\\lambda = \\frac{hc}{E_1},\\qquad hc = 1240\\ \\mathrm{eV \\cdot nm}.$$

> **Watch out.** Use the excitation energy itself, not the voltage of the first dip, which includes the contact potential.`,
    `受激原子跃迁回来，发出能量为 $E_1$ 的光子。弗兰克和赫兹发现汞蒸气发出 $254\\ \\mathrm{nm}$ 的紫外光，正如电流谷所预言：

$$\\lambda = \\frac{hc}{E_1},\\qquad hc = 1240\\ \\mathrm{eV \\cdot nm}.$$

> **注意。** 要用激发能本身，不是第一个谷的电压，后者包含接触电势。`,
  ),
  lightCases,
  ([en, zh, E]) => {
    const lam = HC / E;
    return {
      prompt: t(
        `In a Franck–Hertz experiment with ${en}, the current dips are $${E}\\ \\mathrm{V}$ apart. What wavelength of light do the excited atoms emit? ($hc = 1240\\ \\mathrm{eV \\cdot nm}$)`,
        `在用${zh}做的弗兰克–赫兹实验中，电流谷相隔 $${E}\\ \\mathrm{V}$。受激原子发出的光波长是多少？（$hc = 1240\\ \\mathrm{eV \\cdot nm}$）`,
      ),
      answer: lam,
      unit: "nm",
      mistakes: [
        miss(HC / (2 * E), "One photon carries the whole excitation energy E₁.", "一个光子带走全部激发能 E₁。"),
        miss(
          HC / (E + 2),
          "Use the spacing of the dips, not a dip's voltage with the contact potential.",
          "要用谷的间隔，不是含接触电势的谷电压。",
        ),
        miss((HC / E) * 2 * Math.PI, "Use hc, not 2π times it.", "用 hc，不要乘 2π。"),
      ],
      reason: t(
        `$$\\lambda = \\frac{1240\\ \\mathrm{eV \\cdot nm}}{${E}\\ \\mathrm{eV}} \\approx ${qv(lam, "nm")}.$$`,
        `$$\\lambda = \\frac{1240\\ \\mathrm{eV \\cdot nm}}{${E}\\ \\mathrm{eV}} \\approx ${qv(lam, "nm")}.$$`,
      ),
      check: t(
        lam < 400
          ? `Shorter than violet light: ultraviolet, invisible to the eye. ✓`
          : `Within or near the visible range, $400$ to $750\\ \\mathrm{nm}$. ✓`,
        lam < 400 ? `比紫光短：是紫外光，肉眼看不见。✓` : `在可见光范围 $400$ 到 $750\\ \\mathrm{nm}$ 之内或附近。✓`,
      ),
    };
  },
);

/** leftCases are the gas's names, its excitation energy in eV and the accelerating energy in eV. */
const leftCases: readonly (readonly [string, string, number, number])[] = [
  ["mercury", "汞", 4.9, 12],
  ["mercury", "汞", 4.9, 17],
  ["mercury", "汞", 4.9, 7],
  ["mercury", "汞", 4.9, 26],
  ["sodium", "钠", 2.1, 7],
  ["sodium", "钠", 2.1, 10],
  ["neon", "氖", 18.7, 30],
  ["neon", "氖", 18.7, 45],
  ["argon", "氩", 11.6, 30],
  ["potassium", "钾", 1.6, 5.5],
  ["xenon", "氙", 8.4, 20],
  ["krypton", "氪", 10, 25],
];

const leftKP = quantityKP(
  "energy-left-after-inelastic-collisions",
  t("Energy left after inelastic collisions", "非弹性碰撞后剩下的能量"),
  fhIntro(
    `In the simple picture, an electron gains energy steadily and gives up exactly $E_1$ each time it reaches $E_1$. After gaining $eV$ it has made $n = \\lfloor eV/E_1 \\rfloor$ inelastic collisions and keeps

$$K = eV - nE_1.$$

> **Watch out.** The electron gives up $E_1$ as many times as it can, not just once.`,
    `在简单图像中，电子稳定地获得能量，每次达到 $E_1$ 时恰好交出 $E_1$。获得 $eV$ 之后，它发生了 $n = \\lfloor eV/E_1 \\rfloor$ 次非弹性碰撞，剩下

$$K = eV - nE_1.$$

> **注意。** 电子能交出 $E_1$ 多少次就交多少次，不只是一次。`,
  ),
  leftCases,
  ([en, zh, E, V]) => {
    const n = Math.floor(V / E);
    const K = V - n * E;
    return {
      prompt: t(
        `In ${en} vapour, whose atoms take exactly $${E}\\ \\mathrm{eV}$ in each inelastic collision, an electron gains $${V}\\ \\mathrm{eV}$ in all from the field, losing $${E}\\ \\mathrm{eV}$ each time it reaches that energy. Ignoring the contact potential, how much kinetic energy does it have at the grid?`,
        `在${zh}蒸气中，原子在每次非弹性碰撞中恰好吸收 $${E}\\ \\mathrm{eV}$。电子从电场共获得 $${V}\\ \\mathrm{eV}$，每次达到这个能量就失去 $${E}\\ \\mathrm{eV}$。忽略接触电势，它到达栅极时的动能是多少？`,
      ),
      answer: K,
      unit: "eV",
      mistakes: [
        miss(V - E, "It collides as many times as it can, not once.", "它能碰撞多少次就碰撞多少次，不是一次。"),
        miss(V, "Inelastic collisions take energy away.", "非弹性碰撞会带走能量。"),
        miss(V - (n + 1) * E, "It cannot give up more than it has: n = ⌊eV/E₁⌋.", "它不能交出多于它拥有的能量：n = ⌊eV/E₁⌋。"),
      ],
      reason: t(
        `$\\frac{${V}}{${E}} \\approx ${sh(V / E)}$, so $n = ${n}$ collisions and

$$K = ${V} - ${n} \\times ${E} = ${qv(K, "eV")}.$$`,
        `$\\frac{${V}}{${E}} \\approx ${sh(V / E)}$，所以碰撞 $n = ${n}$ 次，

$$K = ${V} - ${n} \\times ${E} = ${qv(K, "eV")}.$$`,
      ),
      check: t(
        `Less than $E_1 = ${E}\\ \\mathrm{eV}$, as it must be after the last collision. ✓`,
        `小于 $E_1 = ${E}\\ \\mathrm{eV}$，最后一次碰撞之后理应如此。✓`,
      ),
    };
  },
);

/** franckHertzExperiment teaches the Franck–Hertz experiment: the excitation energy from the current dips, the light emitted, and the energy left after inelastic collisions. */
export const franckHertzExperiment: TopicDef = {
  id: "franck-hertz-experiment",
  title: t("The Franck–Hertz Experiment", "弗兰克–赫兹实验"),
  summary: t(
    "Read atomic energy levels from electron collisions: the excitation energy from the spacing of current dips, the wavelength hc/E₁ of the light emitted, and the energy an electron keeps after its inelastic collisions.",
    "由电子碰撞读出原子能级：由电流谷的间隔求激发能、发出的光的波长 hc/E₁，以及电子在非弹性碰撞后剩下的能量。",
  ),
  strand: "modern",
  prerequisites: ["bohr-model"],
  encompasses: [],
  intro: t(
    `Line spectra suggested that atoms have fixed energy levels. In 1914 Franck and Hertz showed it another way, without light: by firing electrons into a gas and watching how much energy they could lose.

The electrons lost energy only in one fixed amount, the same that the atoms then emitted as light. Atoms absorb energy in quanta from collisions just as from photons.

In this lesson you read an excitation energy from the current dips, find the light it gives, and follow an electron through its collisions.`,
    `线状光谱暗示原子有固定的能级。1914 年弗兰克和赫兹用另一种方法、不用光证明了这一点：把电子射入气体，看它们能损失多少能量。

电子只以一个固定的量损失能量，正是原子随后以光发出的那个量。原子从碰撞中吸收能量也是一份一份的，正如从光子中吸收一样。

这节课由电流谷读出激发能，求出它发出的光，并跟踪电子经历的碰撞。`,
  ),
  knowledgePoints: [dipKP, lightKP, leftKP],
};

// Hydrogen-like ions in the Bohr model

/** ions are an ion's name and its nuclear charge. */
const ions: readonly (readonly [string, number])[] = [
  ["\\mathrm{He^{+}}", 2],
  ["\\mathrm{Li^{2+}}", 3],
  ["\\mathrm{Be^{3+}}", 4],
  ["\\mathrm{B^{4+}}", 5],
  ["\\mathrm{C^{5+}}", 6],
  ["\\mathrm{N^{6+}}", 7],
  ["\\mathrm{O^{7+}}", 8],
  ["\\mathrm{Ne^{9+}}", 10],
  ["\\mathrm{Fe^{25+}}", 26],
  ["\\mathrm{He^{+}}", 2],
  ["\\mathrm{Li^{2+}}", 3],
  ["\\mathrm{C^{5+}}", 6],
];
/** ionLevels are the levels asked about, one for each ion. */
const ionLevels: readonly number[] = [1, 1, 2, 1, 3, 1, 2, 1, 1, 3, 2, 4];

const ionIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Bohr's model works for any atom stripped to one electron. With nuclear charge $Ze$ the Coulomb force is $Z$ times stronger, the orbits shrink by $Z$, and the energies grow by $Z^{2}$:

$$E_n = -\\frac{13.6\\ \\mathrm{eV}\\,Z^{2}}{n^{2}},\\qquad r_n = \\frac{n^{2}a_0}{Z}.$$

The spectral lines follow the Rydberg formula with $Z^{2}$:

$$\\frac{1}{\\lambda} = Z^{2}R\\left(\\frac{1}{n_1^{2}} - \\frac{1}{n_2^{2}}\\right),\\qquad \\frac{1}{R} = 91.18\\ \\mathrm{nm}.$$

${enExtra}`,
    `玻尔模型适用于任何只剩一个电子的原子。核电荷为 $Ze$ 时库仑力强 $Z$ 倍，轨道缩小 $Z$ 倍，能量增大 $Z^{2}$ 倍：

$$E_n = -\\frac{13.6\\ \\mathrm{eV}\\,Z^{2}}{n^{2}},\\qquad r_n = \\frac{n^{2}a_0}{Z}.$$

谱线服从带 $Z^{2}$ 的里德伯公式：

$$\\frac{1}{\\lambda} = Z^{2}R\\left(\\frac{1}{n_1^{2}} - \\frac{1}{n_2^{2}}\\right),\\qquad \\frac{1}{R} = 91.18\\ \\mathrm{nm}.$$

${zhExtra}`,
  );

const ionizeKP = quantityKP(
  "ionization-energy-of-a-hydrogen-like-ion",
  t("The ionization energy of a hydrogen-like ion", "类氢离子的电离能"),
  ionIntro(
    `The energy to remove the electron from level $n$ is $|E_n| = 13.6\\ \\mathrm{eV}\\,Z^{2}/n^{2}$. Highly charged iron, $\\mathrm{Fe^{25+}}$, holds its last electron by over $9\\ \\mathrm{keV}$; its X-ray lines are seen in the hottest gas of galaxy clusters.

> **Watch out.** Square $Z$, and divide by $n^{2}$.`,
    `把电子从能级 $n$ 移走所需的能量为 $|E_n| = 13.6\\ \\mathrm{eV}\\,Z^{2}/n^{2}$。高度电离的铁 $\\mathrm{Fe^{25+}}$ 以超过 $9\\ \\mathrm{keV}$ 束缚它最后的电子；在星系团最热的气体中能看到它的 X 射线谱线。

> **注意。** $Z$ 要平方，并除以 $n^{2}$。`,
  ),
  ions.map((ion, i) => [ion[0], ion[1], ionLevels[i] ?? 1] as const),
  ([name, Z, n]) => {
    const E = (RY * Z * Z) / (n * n);
    return {
      prompt: t(
        `In the Bohr model, how much energy does it take to remove the electron of the ion $${name}$ ($Z = ${Z}$) from the level $n = ${n}$?`,
        `在玻尔模型中，把离子 $${name}$（$Z = ${Z}$）的电子从能级 $n = ${n}$ 移走需要多少能量？`,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss((RY * Z) / (n * n), "The energy goes as Z², not Z.", "能量按 Z² 变化，不是 Z。"),
        miss((RY * Z * Z) / n, "Divide by n², not n.", "要除以 n²，不是 n。"),
        miss(RY / (n * n), "Include the nuclear charge, Z².", "要包括核电荷，即 Z²。"),
      ],
      reason: t(
        `$$|E_{${n}}| = \\frac{13.6 \\times ${Z}^{2}}{${n}^{2}}\\ \\mathrm{eV} \\approx ${qv(E, "eV")}.$$`,
        `$$|E_{${n}}| = \\frac{13.6 \\times ${Z}^{2}}{${n}^{2}}\\ \\mathrm{eV} \\approx ${qv(E, "eV")}.$$`,
      ),
      check: t(
        `$${sh((Z * Z) / (n * n))}$ times hydrogen's $13.6\\ \\mathrm{eV}$ from its ground state. ✓`,
        `是氢从基态电离所需 $13.6\\ \\mathrm{eV}$ 的 $${sh((Z * Z) / (n * n))}$ 倍。✓`,
      ),
    };
  },
);

/** lineCases are an ion, its Z, and the upper and lower levels of a line. */
const lineCases: readonly (readonly [string, number, number, number])[] = [
  ["\\mathrm{He^{+}}", 2, 2, 1],
  ["\\mathrm{He^{+}}", 2, 3, 2],
  ["\\mathrm{He^{+}}", 2, 4, 3],
  ["\\mathrm{He^{+}}", 2, 6, 4],
  ["\\mathrm{Li^{2+}}", 3, 2, 1],
  ["\\mathrm{Li^{2+}}", 3, 3, 2],
  ["\\mathrm{Be^{3+}}", 4, 2, 1],
  ["\\mathrm{C^{5+}}", 6, 2, 1],
  ["\\mathrm{C^{5+}}", 6, 4, 3],
  ["\\mathrm{O^{7+}}", 8, 2, 1],
  ["\\mathrm{Ne^{9+}}", 10, 3, 2],
  ["\\mathrm{Fe^{25+}}", 26, 2, 1],
];

const lineKP = quantityKP(
  "spectral-lines-of-a-hydrogen-like-ion",
  t("Spectral lines of a hydrogen-like ion", "类氢离子的谱线"),
  ionIntro(
    `Every line of hydrogen appears in $\\mathrm{He^{+}}$ at a quarter of the wavelength. Pickering found a series in starlight in 1896 that matched no hydrogen line; Bohr showed it was $\\mathrm{He^{+}}$ falling to $n = 4$, whose even lines coincide with hydrogen's Balmer lines.

> **Watch out.** $Z^{2}$ multiplies $1/\\lambda$, so it divides $\\lambda$.`,
    `氢的每条谱线都出现在 $\\mathrm{He^{+}}$ 中，波长为四分之一。1896 年皮克林在星光中发现一个与任何氢谱线都不符的线系；玻尔证明它是 $\\mathrm{He^{+}}$ 跃迁到 $n = 4$ 的线系，其中偶数项与氢的巴耳末线重合。

> **注意。** $Z^{2}$ 乘的是 $1/\\lambda$，所以它除 $\\lambda$。`,
  ),
  lineCases,
  ([name, Z, hi, lo]) => {
    const f = 1 / (lo * lo) - 1 / (hi * hi);
    const lam = 91.18 / (Z * Z * f);
    return {
      prompt: t(
        `What is the wavelength of the line emitted when the electron of $${name}$ ($Z = ${Z}$) falls from $n = ${hi}$ to $n = ${lo}$? ($1/R = 91.18\\ \\mathrm{nm}$)`,
        `$${name}$（$Z = ${Z}$）的电子从 $n = ${hi}$ 跃迁到 $n = ${lo}$ 时发出的谱线波长是多少？（$1/R = 91.18\\ \\mathrm{nm}$）`,
      ),
      answer: lam,
      unit: "nm",
      mistakes: [
        miss(91.18 / (Z * f), "Use Z², not Z.", "要用 Z²，不是 Z。"),
        miss(91.18 / f, "Include Z²: the ion's lines are shorter than hydrogen's.", "要包括 Z²：离子的谱线比氢的短。"),
        miss(91.18 / (Z * Z * (1 / lo - 1 / hi)), "Square the quantum numbers.", "量子数要平方。"),
      ],
      reason: t(
        `$$\\lambda = \\frac{91.18\\ \\mathrm{nm}}{${Z}^{2}\\left(\\frac{1}{${lo}^{2}} - \\frac{1}{${hi}^{2}}\\right)} = \\frac{91.18}{${Z * Z} \\times ${sh(f, 4)}}\\ \\mathrm{nm} \\approx ${qv(lam, "nm")}.$$`,
        `$$\\lambda = \\frac{91.18\\ \\mathrm{nm}}{${Z}^{2}\\left(\\frac{1}{${lo}^{2}} - \\frac{1}{${hi}^{2}}\\right)} = \\frac{91.18}{${Z * Z} \\times ${sh(f, 4)}}\\ \\mathrm{nm} \\approx ${qv(lam, "nm")}.$$`,
      ),
      check: t(
        `$\\frac{1}{${Z * Z}}$ of hydrogen's $${sh(91.18 / f)}\\ \\mathrm{nm}$ for the same jump. ✓`,
        `是氢在同样跃迁下 $${sh(91.18 / f)}\\ \\mathrm{nm}$ 的 $\\frac{1}{${Z * Z}}$。✓`,
      ),
    };
  },
);

/** MP is the proton's mass in electron masses, MD the deuteron's and MT the triton's. */
const MP = 1836.15;
const MD = 3670.48;
const MT = 5496.92;

/** shiftCases are a line's names, its wavelength in hydrogen in nm, and the heavier isotope's names and nuclear mass in electron masses. */
const shiftCases: readonly (readonly [string, string, number, string, string, number])[] = [
  ["Balmer-alpha", "巴耳末 α", 656.47, "deuterium", "氘", MD],
  ["Balmer-beta", "巴耳末 β", 486.27, "deuterium", "氘", MD],
  ["Balmer-gamma", "巴耳末 γ", 434.17, "deuterium", "氘", MD],
  ["Lyman-alpha", "莱曼 α", 121.57, "deuterium", "氘", MD],
  ["Lyman-beta", "莱曼 β", 102.57, "deuterium", "氘", MD],
  ["Paschen-alpha", "帕邢 α", 1875.6, "deuterium", "氘", MD],
  ["Balmer-alpha", "巴耳末 α", 656.47, "tritium", "氚", MT],
  ["Balmer-beta", "巴耳末 β", 486.27, "tritium", "氚", MT],
  ["Lyman-alpha", "莱曼 α", 121.57, "tritium", "氚", MT],
  ["Balmer-delta", "巴耳末 δ", 410.29, "deuterium", "氘", MD],
  ["Paschen-alpha", "帕邢 α", 1875.6, "tritium", "氚", MT],
  ["Balmer-gamma", "巴耳末 γ", 434.17, "tritium", "氚", MT],
];

const shiftKP = quantityKP(
  "isotope-shift-from-the-reduced-mass",
  t("The isotope shift from the reduced mass", "由约化质量求同位素位移"),
  ionIntro(
    `The nucleus is not infinitely heavy: electron and nucleus both circle their centre of mass. In every formula the electron's mass becomes the **reduced mass** $\\mu = \\frac{m_eM}{m_e + M}$, and energies scale as $\\mu$, wavelengths as $1/\\mu$. A heavier isotope has a slightly larger $\\mu$ and slightly shorter lines:

$$\\Delta\\lambda = \\lambda_{\\mathrm{H}}\\left(1 - \\frac{\\mu_{\\mathrm{H}}}{\\mu_{\\text{iso}}}\\right),\\qquad \\frac{\\mu_{\\mathrm{H}}}{\\mu_{\\text{iso}}} = \\frac{1 + m_e/M_{\\text{iso}}}{1 + m_e/m_p}.$$

Urey discovered deuterium in 1931 from faint lines just beside hydrogen's.

> **Watch out.** The shift comes from the **difference** of the two corrections, about $m_e/m_p - m_e/M_{\\text{iso}}$, not from $m_e/m_p$ alone.`,
    `原子核并非无限重：电子和原子核都绕它们的质心转动。在每个公式中，电子的质量变为**约化质量** $\\mu = \\frac{m_eM}{m_e + M}$，能量按 $\\mu$ 缩放，波长按 $1/\\mu$ 缩放。较重的同位素 $\\mu$ 稍大，谱线稍短：

$$\\Delta\\lambda = \\lambda_{\\mathrm{H}}\\left(1 - \\frac{\\mu_{\\mathrm{H}}}{\\mu_{\\text{iso}}}\\right),\\qquad \\frac{\\mu_{\\mathrm{H}}}{\\mu_{\\text{iso}}} = \\frac{1 + m_e/M_{\\text{iso}}}{1 + m_e/m_p}.$$

1931 年尤里从紧挨着氢谱线的微弱谱线中发现了氘。

> **注意。** 位移来自两个修正的**差**，约为 $m_e/m_p - m_e/M_{\\text{iso}}$，不是单独的 $m_e/m_p$。`,
  ),
  shiftCases,
  ([en, zh, lam, ien, izh, M]) => {
    const ratio = (1 + 1 / M) / (1 + 1 / MP);
    const d = lam * (1 - ratio) * 1000;
    return {
      prompt: t(
        `The ${en} line of hydrogen is at $${lam}\\ \\mathrm{nm}$. By how much shorter is the same line of ${ien}, whose nucleus has mass $${M}\\,m_e$? ($m_p = ${MP}\\,m_e$)`,
        `氢的${zh}线在 $${lam}\\ \\mathrm{nm}$。原子核质量为 $${M}\\,m_e$ 的${izh}的同一条谱线短多少？（$m_p = ${MP}\\,m_e$）`,
      ),
      answer: d,
      unit: "pm",
      mistakes: [
        miss(
          (lam * 1000) / MP,
          "That is the shift from an infinitely heavy nucleus; subtract the isotope's own correction.",
          "那是相对无限重原子核的位移；还要减去同位素自身的修正。",
        ),
        miss((lam * 1000) / M, "The shift is the difference of the two corrections.", "位移是两个修正的差。"),
        miss(lam * 1000 * (1 / MP + 1 / M), "The two corrections subtract, not add.", "两个修正相减，不是相加。"),
      ],
      reason: t(
        `$\\frac{\\mu_{\\mathrm{H}}}{\\mu_{\\text{iso}}} = \\frac{1 + 1/${M}}{1 + 1/${MP}} \\approx ${sh(ratio, 8)}$, so

$$\\Delta\\lambda = ${lam}\\ \\mathrm{nm} \\times ${sh(1 - ratio, 4)} \\approx ${qv(d, "pm")}.$$`,
        `$\\frac{\\mu_{\\mathrm{H}}}{\\mu_{\\text{iso}}} = \\frac{1 + 1/${M}}{1 + 1/${MP}} \\approx ${sh(ratio, 8)}$，所以

$$\\Delta\\lambda = ${lam}\\ \\mathrm{nm} \\times ${sh(1 - ratio, 4)} \\approx ${qv(d, "pm")}.$$`,
      ),
      check: t(
        `About $\\lambda\\left(\\frac{1}{1836} - \\frac{1}{${Math.round(M)}}\\right) \\approx ${sh(lam * 1000 * (1 / MP - 1 / M))}\\ \\mathrm{pm}$: tiny, but easily seen with a good spectrometer. ✓`,
        `约为 $\\lambda\\left(\\frac{1}{1836} - \\frac{1}{${Math.round(M)}}\\right) \\approx ${sh(lam * 1000 * (1 / MP - 1 / M))}\\ \\mathrm{pm}$：很小，但用好的光谱仪很容易看到。✓`,
      ),
    };
  },
);

/** hydrogenLikeIons teaches the Bohr model for one-electron ions: ionization energies with Z², spectral lines, and isotope shifts from the reduced mass. */
export const hydrogenLikeIons: TopicDef = {
  id: "hydrogen-like-ions",
  title: t("Hydrogen-Like Ions", "类氢离子"),
  summary: t(
    "Extend the Bohr model to one-electron ions and real nuclei: ionization energies 13.6 eV Z²/n², spectral lines 91.18 nm/(Z²(1/n₁² − 1/n₂²)), and the isotope shift of hydrogen's lines from the reduced mass.",
    "把玻尔模型推广到单电子离子和真实的原子核：电离能 13.6 eV Z²/n²、谱线 91.18 nm/(Z²(1/n₁² − 1/n₂²))，以及由约化质量引起的氢谱线的同位素位移。",
  ),
  strand: "modern",
  prerequisites: ["bohr-model"],
  encompasses: [],
  intro: t(
    `Bohr's model was built for hydrogen, but its first great success was helium: a set of lines in starlight that no one could place turned out to come from helium ions with one electron left.

Any nucleus holding a single electron behaves like hydrogen, scaled by its charge. And because no nucleus is infinitely heavy, even isotopes of hydrogen differ, enough to reveal deuterium.

In this lesson you compute the energies and lines of hydrogen-like ions and the shift between hydrogen's isotopes.`,
    `玻尔模型是为氢建立的，但它的第一个重大成功是氦：星光中一组无人能解释的谱线，原来来自只剩一个电子的氦离子。

任何只带一个电子的原子核都像氢一样，只是按电荷缩放。由于原子核不是无限重的，连氢的同位素也有差别，足以揭示氘的存在。

这节课计算类氢离子的能量和谱线，以及氢的同位素之间的位移。`,
  ),
  knowledgePoints: [ionizeKP, lineKP, shiftKP],
};

// Decay chains and radioactive equilibrium

/** YEAR is a year in days. */
const YEAR = 365.25;

/** chains are the parent's name, its half-life in days and as written, the daughter's name, its half-life in days and as written, and both mass numbers. */
const chains: readonly (readonly [string, number, string, string, number, string, number, number])[] = [
  ["^{238}U", 4.468e9 * YEAR, "4.47 \\times 10^{9}\\ \\text{y}", "^{226}Ra", 1600 * YEAR, "1600\\ \\text{y}", 238, 226],
  ["^{226}Ra", 1600 * YEAR, "1600\\ \\text{y}", "^{222}Rn", 3.82, "3.82\\ \\text{d}", 226, 222],
  ["^{232}Th", 1.405e10 * YEAR, "1.41 \\times 10^{10}\\ \\text{y}", "^{228}Ra", 5.75 * YEAR, "5.75\\ \\text{y}", 232, 228],
  ["^{235}U", 7.04e8 * YEAR, "7.04 \\times 10^{8}\\ \\text{y}", "^{231}Pa", 32760 * YEAR, "32\\,760\\ \\text{y}", 235, 231],
  ["^{90}Sr", 28.8 * YEAR, "28.8\\ \\text{y}", "^{90}Y", 64.1 / 24, "64.1\\ \\text{h}", 90, 90],
  ["^{137}Cs", 30.17 * YEAR, "30.2\\ \\text{y}", "^{137m}Ba", 2.552 / 1440, "2.55\\ \\text{min}", 137, 137],
  ["^{226}Ra", 1600 * YEAR, "1600\\ \\text{y}", "^{210}Pb", 22.2 * YEAR, "22.2\\ \\text{y}", 226, 210],
  ["^{238}U", 4.468e9 * YEAR, "4.47 \\times 10^{9}\\ \\text{y}", "^{234}U", 2.455e5 * YEAR, "2.46 \\times 10^{5}\\ \\text{y}", 238, 234],
  ["^{238}U", 4.468e9 * YEAR, "4.47 \\times 10^{9}\\ \\text{y}", "^{230}Th", 7.54e4 * YEAR, "7.54 \\times 10^{4}\\ \\text{y}", 238, 230],
  ["^{232}Th", 1.405e10 * YEAR, "1.41 \\times 10^{10}\\ \\text{y}", "^{228}Th", 1.912 * YEAR, "1.91\\ \\text{y}", 232, 228],
  ["^{68}Ge", 270.9, "271\\ \\text{d}", "^{68}Ga", 67.7 / 1440, "67.7\\ \\text{min}", 68, 68],
  ["^{226}Ra", 1600 * YEAR, "1600\\ \\text{y}", "^{210}Po", 138.4, "138\\ \\text{d}", 226, 210],
];

const chainIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Many decays lead to a daughter that is itself radioactive. If the parent lives far longer than the daughter, the daughter builds up until it decays as fast as it is made. In this **secular equilibrium** their activities are equal:

$$\\lambda_1N_1 = \\lambda_2N_2\\quad\\Rightarrow\\quad \\frac{N_2}{N_1} = \\frac{\\lambda_1}{\\lambda_2} = \\frac{T_2}{T_1}.$$

Every member of a long chain, such as the fourteen steps from uranium-238 to lead-206, ends up with the same activity as the parent.

${enExtra}`,
    `许多衰变产生的子核本身也有放射性。如果母核寿命远长于子核，子核就会积累，直到它衰变的速度等于它产生的速度。在这种**长期平衡**中，两者的活度相等：

$$\\lambda_1N_1 = \\lambda_2N_2\\quad\\Rightarrow\\quad \\frac{N_2}{N_1} = \\frac{\\lambda_1}{\\lambda_2} = \\frac{T_2}{T_1}.$$

长衰变链的每个成员，例如从铀-238 到铅-206 的十四步，最终都与母核的活度相同。

${zhExtra}`,
  );

const atomsKP = quantityKP(
  "atoms-in-secular-equilibrium",
  t("Atoms in secular equilibrium", "长期平衡中的原子数"),
  chainIntro(
    `> **Watch out.** The short-lived daughter is the rare one: $N_2/N_1 = T_2/T_1$, a small number.`,
    `> **注意。** 寿命短的子核才是稀少的：$N_2/N_1 = T_2/T_1$，是个小数。`,
  ),
  chains,
  ([p, T1, t1, d, T2, t2]) => {
    const r = T2 / T1;
    return {
      prompt: t(
        `$\\mathrm{${p}}$ (half-life $${t1}$) decays into $\\mathrm{${d}}$ (half-life $${t2}$), and an old sample is in secular equilibrium. What is the ratio $N_{\\mathrm{${d}}}/N_{\\mathrm{${p}}}$ of the numbers of atoms?`,
        `$\\mathrm{${p}}$（半衰期 $${t1}$）衰变为 $\\mathrm{${d}}$（半衰期 $${t2}$），一块古老的样品处于长期平衡。原子数之比 $N_{\\mathrm{${d}}}/N_{\\mathrm{${p}}}$ 是多少？`,
      ),
      answer: r,
      unit: "",
      mistakes: [
        miss(1 / r, "Equal activities: the short-lived daughter has fewer atoms.", "活度相等：寿命短的子核原子较少。"),
        miss(r * Math.LN2, "The ln 2 cancels in the ratio of half-lives.", "在半衰期之比中 ln 2 约去了。"),
        miss(1, "Equal activities, not equal numbers of atoms.", "是活度相等，不是原子数相等。"),
      ],
      reason: t(
        `Write both half-lives in the same units, then

$$\\frac{N_2}{N_1} = \\frac{T_2}{T_1} = \\frac{${sh(T2)}\\ \\text{d}}{${sh(T1)}\\ \\text{d}} \\approx ${sh(r)}.$$`,
        `把两个半衰期写成同样的单位，于是

$$\\frac{N_2}{N_1} = \\frac{T_2}{T_1} = \\frac{${sh(T2)}\\ \\text{d}}{${sh(T1)}\\ \\text{d}} \\approx ${sh(r)}.$$`,
      ),
      check: t(`Far less than $1$: the daughter decays almost as soon as it forms. ✓`, `远小于 $1$：子核几乎一产生就衰变。✓`),
    };
  },
);

/** growthCases are the daughter's name, its half-life in days and as written, and the time since separation in days and as written. */
const growthCases: readonly (readonly [string, number, string, number, string])[] = [
  ["^{222}Rn", 3.82, "3.82\\ \\text{d}", 1, "1\\ \\text{d}"],
  ["^{222}Rn", 3.82, "3.82\\ \\text{d}", 2, "2\\ \\text{d}"],
  ["^{222}Rn", 3.82, "3.82\\ \\text{d}", 5, "5\\ \\text{d}"],
  ["^{222}Rn", 3.82, "3.82\\ \\text{d}", 10, "10\\ \\text{d}"],
  ["^{222}Rn", 3.82, "3.82\\ \\text{d}", 14, "14\\ \\text{d}"],
  ["^{90}Y", 64.1 / 24, "64.1\\ \\text{h}", 1, "24\\ \\text{h}"],
  ["^{90}Y", 64.1 / 24, "64.1\\ \\text{h}", 2, "48\\ \\text{h}"],
  ["^{90}Y", 64.1 / 24, "64.1\\ \\text{h}", 100 / 24, "100\\ \\text{h}"],
  ["^{137m}Ba", 2.552 / 1440, "2.55\\ \\text{min}", 1 / 1440, "1\\ \\text{min}"],
  ["^{137m}Ba", 2.552 / 1440, "2.55\\ \\text{min}", 5 / 1440, "5\\ \\text{min}"],
  ["^{68}Ga", 67.7 / 1440, "67.7\\ \\text{min}", 30 / 1440, "30\\ \\text{min}"],
  ["^{68}Ga", 67.7 / 1440, "67.7\\ \\text{min}", 2 / 24, "2\\ \\text{h}"],
];

const growthKP = quantityKP(
  "growth-of-a-daughter",
  t("The growth of a daughter", "子核的增长"),
  chainIntro(
    `If the daughter is removed, say radon pumped off radium, it grows back. While the parent's activity $A_1$ stays steady, the daughter's activity climbs as

$$A_2 = A_1\\left(1 - e^{-\\lambda_2t}\\right) = A_1\\left(1 - 2^{-t/T_2}\\right).$$

After one half-life of the daughter it reaches half the parent's activity, after several almost all. Medical generators "milk" short-lived isotopes this way.

> **Watch out.** $2^{-t/T_2}$ is what is still **missing**; subtract it from $1$.`,
    `如果把子核移走，例如从镭中抽走氡，它会重新生长。在母核活度 $A_1$ 保持不变时，子核的活度按

$$A_2 = A_1\\left(1 - e^{-\\lambda_2t}\\right) = A_1\\left(1 - 2^{-t/T_2}\\right)$$

上升。经过子核的一个半衰期，它达到母核活度的一半，经过几个半衰期几乎全部达到。医用发生器就这样"挤出"短寿命的同位素。

> **注意。** $2^{-t/T_2}$ 是仍然**缺少**的部分；要用 $1$ 减去它。`,
  ),
  growthCases,
  ([d, T2, t2, tt, ts]) => {
    const f = (1 - 2 ** (-tt / T2)) * 100;
    return {
      prompt: t(
        `All the $\\mathrm{${d}}$ (half-life $${t2}$) is removed from a long-lived parent. After $${ts}$, what percentage of the parent's activity has the daughter's activity regained?`,
        `把长寿命母核中的 $\\mathrm{${d}}$（半衰期 $${t2}$）全部移走。经过 $${ts}$ 后，子核的活度恢复到母核活度的百分之几？`,
      ),
      answer: f,
      unit: "%",
      mistakes: [
        miss(100 - f, "2^(−t/T) is what is still missing; subtract it from 1.", "2^(−t/T) 是仍然缺少的部分；要用 1 减去它。"),
        miss(Math.min(100, (tt / T2) * 50), "The growth is exponential, not linear.", "增长是指数式的，不是线性的。"),
        miss((1 - Math.exp(-tt / T2)) * 100, "The exponent is λt = ln 2 · t/T.", "指数是 λt = ln 2 · t/T。"),
      ],
      reason: t(
        `$t/T_2 \\approx ${sh(tt / T2)}$, so

$$\\frac{A_2}{A_1} = 1 - 2^{-${sh(tt / T2)}} \\approx ${qv(f, "%")}.$$`,
        `$t/T_2 \\approx ${sh(tt / T2)}$，所以

$$\\frac{A_2}{A_1} = 1 - 2^{-${sh(tt / T2)}} \\approx ${qv(f, "%")}.$$`,
      ),
      check: t(
        tt < T2
          ? `Less than $50\\%$, since less than one half-life has passed. ✓`
          : `More than $50\\%$, since more than one half-life has passed. ✓`,
        tt < T2 ? `少于 $50\\%$，因为还不到一个半衰期。✓` : `多于 $50\\%$，因为已超过一个半衰期。✓`,
      ),
    };
  },
);

/** massCases are a chain from chains and the parent's mass in grams. */
const massCases: readonly (readonly [number, number])[] = [
  [0, 1e6],
  [0, 1e5],
  [1, 1],
  [1, 0.1],
  [2, 1e6],
  [3, 1e6],
  [4, 1],
  [5, 1],
  [6, 1],
  [7, 1e3],
  [9, 1e5],
  [11, 1],
];

const massKP = quantityKP(
  "mass-of-a-daughter-in-equilibrium",
  t("The mass of a daughter in equilibrium", "平衡时子核的质量"),
  chainIntro(
    `To turn numbers of atoms into masses, multiply each by its mass number:

$$m_2 = m_1\\,\\frac{T_2}{T_1}\\,\\frac{A_2}{A_1}.$$

Marie and Pierre Curie processed tonnes of pitchblende to collect a fraction of a gram of radium: a tonne of uranium holds only about a third of a gram.

> **Watch out.** Multiply by the ratio of mass numbers $A_2/A_1$, and keep the half-lives in the same units.`,
    `把原子数换成质量，各乘以它的质量数：

$$m_2 = m_1\\,\\frac{T_2}{T_1}\\,\\frac{A_2}{A_1}.$$

居里夫妇处理了几吨沥青铀矿才收集到不到一克的镭：一吨铀中只含约三分之一克镭。

> **注意。** 要乘以质量数之比 $A_2/A_1$，两个半衰期要用同样的单位。`,
  ),
  massCases,
  ([i, m1]) => {
    const [p, T1, t1, d, T2, t2, A1, A2] = chains[i] ?? chains[0] ?? ["", 1, "", "", 1, "", 1, 1];
    const m2 = m1 * (T2 / T1) * (A2 / A1) * 1000;
    const mass = m1 >= 1000 ? `${sh(m1 / 1000)}\\ \\mathrm{kg}` : `${sh(m1)}\\ \\mathrm{g}`;
    return {
      prompt: t(
        `A sample holds $${mass}$ of $\\mathrm{${p}}$ (half-life $${t1}$) in secular equilibrium with its daughter $\\mathrm{${d}}$ (half-life $${t2}$). What mass of $\\mathrm{${d}}$ does it contain?`,
        `一块样品含 $${mass}$ 的 $\\mathrm{${p}}$（半衰期 $${t1}$），与它的子核 $\\mathrm{${d}}$（半衰期 $${t2}$）处于长期平衡。它含多少质量的 $\\mathrm{${d}}$？`,
      ),
      answer: m2,
      unit: "mg",
      mistakes: [
        miss(m1 * (T2 / T1) * 1000, "Multiply by the ratio of mass numbers.", "要乘以质量数之比。"),
        miss(m1 * (T1 / T2) * (A2 / A1) * 1000, "The short-lived daughter is the rare one: T₂/T₁.", "寿命短的子核才是稀少的：T₂/T₁。"),
        miss(m1 * (T2 / T1) * (A2 / A1) * 1000 * Math.LN2, "No ln 2: it cancels in the ratio.", "没有 ln 2：它在比值中约去了。"),
      ],
      reason: t(
        `$$m_2 = ${sh(m1)}\\ \\mathrm{g} \\times \\frac{${sh(T2)}\\ \\text{d}}{${sh(T1)}\\ \\text{d}} \\times \\frac{${A2}}{${A1}} \\approx ${sh(m2 / 1000)}\\ \\mathrm{g} = ${qv(m2, "mg")}.$$`,
        `$$m_2 = ${sh(m1)}\\ \\mathrm{g} \\times \\frac{${sh(T2)}\\ \\text{d}}{${sh(T1)}\\ \\text{d}} \\times \\frac{${A2}}{${A1}} \\approx ${sh(m2 / 1000)}\\ \\mathrm{g} = ${qv(m2, "mg")}.$$`,
      ),
      check: t(
        `A tiny share of the parent's mass, set by the ratio of half-lives $${sh(T2 / T1)}$. ✓`,
        `只占母核质量的极小部分，由半衰期之比 $${sh(T2 / T1)}$ 决定。✓`,
      ),
    };
  },
);

/** decayChainsAndRadioactiveEquilibrium teaches secular equilibrium: the ratio of atoms, the growth of a daughter, and the mass of a daughter in equilibrium. */
export const decayChainsAndRadioactiveEquilibrium: TopicDef = {
  id: "decay-chains-and-radioactive-equilibrium",
  title: t("Decay Chains and Radioactive Equilibrium", "衰变链与放射性平衡"),
  summary: t(
    "Follow a radioactive daughter: in secular equilibrium N₂/N₁ = T₂/T₁, after separation its activity grows as 1 − 2^(−t/T₂), and its mass in equilibrium is m₁(T₂/T₁)(A₂/A₁).",
    "跟踪放射性子核：长期平衡时 N₂/N₁ = T₂/T₁；分离后它的活度按 1 − 2^(−t/T₂) 增长；平衡时它的质量为 m₁(T₂/T₁)(A₂/A₁)。",
  ),
  strand: "modern",
  prerequisites: ["radioactive-decay-law"],
  encompasses: [],
  intro: t(
    `Radium has a half-life of only 1600 years, yet it is still found in rocks four billion years old. It is made continually, by the slow decay of uranium.

When a long-lived parent feeds a short-lived daughter, the two settle into a balance in which the daughter decays exactly as fast as it is made. This balance sets how much radon seeps from the ground and how hospitals obtain short-lived isotopes.

In this lesson you find how many daughter atoms there are, how fast a removed daughter grows back, and how much of it a sample holds.`,
    `镭的半衰期只有 1600 年，可在四十亿年的岩石中仍能找到它。它由铀的缓慢衰变不断产生。

当长寿命的母核供给短寿命的子核时，两者达到一种平衡：子核衰变的速度恰好等于它产生的速度。这种平衡决定了有多少氡从地下渗出，也决定了医院如何获得短寿命的同位素。

这节课求子核原子的数目、移走的子核恢复得多快，以及样品含有多少子核。`,
  ),
  knowledgePoints: [atomsKP, growthKP, massKP],
};

// Chain reactions and reactor criticality

/** multCases are k, the generation time in s and as written, and the elapsed time in s and as written. */
const multCases: readonly (readonly [number, number, string, number, string])[] = [
  [1.001, 1e-4, "0.1\\ \\mathrm{ms}", 0.1, "0.1\\ \\mathrm{s}"],
  [1.001, 1e-4, "0.1\\ \\mathrm{ms}", 0.5, "0.5\\ \\mathrm{s}"],
  [1.0005, 1e-4, "0.1\\ \\mathrm{ms}", 0.6, "0.6\\ \\mathrm{s}"],
  [1.001, 0.1, "0.1\\ \\mathrm{s}", 60, "60\\ \\mathrm{s}"],
  [1.003, 0.08, "0.08\\ \\mathrm{s}", 20, "20\\ \\mathrm{s}"],
  [0.99, 1e-3, "1\\ \\mathrm{ms}", 0.1, "0.1\\ \\mathrm{s}"],
  [0.995, 0.1, "0.1\\ \\mathrm{s}", 60, "60\\ \\mathrm{s}"],
  [1.01, 1e-3, "1\\ \\mathrm{ms}", 0.05, "0.05\\ \\mathrm{s}"],
  [2, 1e-8, "10\\ \\mathrm{ns}", 5e-7, "0.5\\ \\mathrm{\\mu s}"],
  [1.5, 1e-8, "10\\ \\mathrm{ns}", 2e-7, "0.2\\ \\mathrm{\\mu s}"],
  [1.0002, 0.1, "0.1\\ \\mathrm{s}", 100, "100\\ \\mathrm{s}"],
  [0.98, 1e-3, "1\\ \\mathrm{ms}", 0.03, "30\\ \\mathrm{ms}"],
];

const reactorIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Each fission of uranium-235 releases about $200\\ \\mathrm{MeV}$ and two or three neutrons, which can cause further fissions. The **multiplication factor** $k$ is the average number of neutrons from one fission that go on to cause another. With $k < 1$ the chain dies out; with $k = 1$ it is **critical** and steady, as in a working reactor; with $k > 1$ it grows. After $N$ generations the number of neutrons is multiplied by

$$k^{N},\\qquad N = \\frac{t}{\\tau},$$

where $\\tau$ is the time from one generation to the next.

${enExtra}`,
    `铀-235 每次裂变释放约 $200\\ \\mathrm{MeV}$ 和两三个中子，它们能引起进一步的裂变。**增殖因子** $k$ 是一次裂变产生的中子中平均能引起下一次裂变的个数。$k < 1$ 时链式反应熄灭；$k = 1$ 时它处于**临界**，稳定进行，正如运行的反应堆；$k > 1$ 时它增长。经过 $N$ 代，中子数乘以

$$k^{N},\\qquad N = \\frac{t}{\\tau},$$

其中 $\\tau$ 是一代到下一代的时间。

${zhExtra}`,
  );

const multKP = quantityKP(
  "growth-of-a-chain-reaction",
  t("The growth of a chain reaction", "链式反应的增长"),
  reactorIntro(
    `Prompt neutrons follow in about $0.1\\ \\mathrm{ms}$, so even $k = 1.001$ would multiply the power by $e$ every tenth of a second, too fast to control. A small share of neutrons come from fission products seconds later; they stretch the effective generation time to about $0.1\\ \\mathrm{s}$, which gives control rods time to act.

> **Watch out.** The growth is $k^{N}$, compounding each generation, not $1 + N(k - 1)$.`,
    `瞬发中子约 $0.1\\ \\mathrm{ms}$ 后出现，所以即使 $k = 1.001$，功率也会每十分之一秒乘以 $e$，快得无法控制。一小部分中子由裂变产物在几秒后发出；它们把有效的代时间拉长到约 $0.1\\ \\mathrm{s}$，使控制棒有时间起作用。

> **注意。** 增长是 $k^{N}$，每代复利，不是 $1 + N(k - 1)$。`,
  ),
  multCases,
  ([k, tau, ts, tt, ttx]) => {
    const N = tt / tau;
    const f = k ** N;
    return {
      prompt: t(
        `In an assembly with multiplication factor $k = ${k}$ and generation time $${ts}$, by what factor does the number of neutrons change in $${ttx}$?`,
        `在增殖因子 $k = ${k}$、代时间 $${ts}$ 的装置中，经过 $${ttx}$ 中子数变为原来的多少倍？`,
      ),
      answer: f,
      unit: "",
      mistakes: [
        miss(1 + N * (k - 1), "The growth compounds: k^N, not 1 + N(k − 1).", "增长是复利式的：k^N，不是 1 + N(k − 1)。"),
        miss(k * N, "Raise k to the power N.", "要把 k 乘 N 次方。"),
        miss(k ** (N / 2), "N = t/τ generations.", "代数 N = t/τ。"),
      ],
      reason: t(
        `$N = \\frac{t}{\\tau} = ${sh(N)}$ generations, so

$$\\frac{n}{n_0} = ${k}^{${sh(N)}} \\approx ${sh(f)}.$$`,
        `代数 $N = \\frac{t}{\\tau} = ${sh(N)}$，所以

$$\\frac{n}{n_0} = ${k}^{${sh(N)}} \\approx ${sh(f)}.$$`,
      ),
      check: t(
        k > 1 ? `Greater than $1$: a supercritical assembly grows. ✓` : `Less than $1$: a subcritical assembly dies away. ✓`,
        k > 1 ? `大于 $1$：超临界装置增长。✓` : `小于 $1$：次临界装置衰减。✓`,
      ),
    };
  },
);

/** moderators are a moderator's names, its mean logarithmic energy loss ξ, the start energy in MeV and the end energy in eV. */
const moderators: readonly (readonly [string, string, number, number, number])[] = [
  ["ordinary water (hydrogen)", "普通水（氢）", 1, 2, 0.025],
  ["heavy water (deuterium)", "重水（氘）", 0.725, 2, 0.025],
  ["graphite (carbon)", "石墨（碳）", 0.158, 2, 0.025],
  ["beryllium", "铍", 0.209, 2, 0.025],
  ["oxygen", "氧", 0.12, 2, 0.025],
  ["ordinary water (hydrogen)", "普通水（氢）", 1, 1, 1],
  ["graphite (carbon)", "石墨（碳）", 0.158, 1, 1],
  ["heavy water (deuterium)", "重水（氘）", 0.725, 5, 0.025],
  ["graphite (carbon)", "石墨（碳）", 0.158, 5, 0.025],
  ["beryllium", "铍", 0.209, 1, 0.1],
  ["ordinary water (hydrogen)", "普通水（氢）", 1, 10, 0.025],
  ["heavy water (deuterium)", "重水（氘）", 0.725, 1, 1],
];

const moderatorKP = quantityKP(
  "collisions-to-slow-a-neutron",
  t("Collisions to slow a neutron", "使中子慢化的碰撞次数"),
  reactorIntro(
    `Uranium-235 fissions far more readily with slow, **thermal** neutrons of about $0.025\\ \\mathrm{eV}$ than with the fast $\\mathrm{MeV}$ neutrons fission gives out. A **moderator** slows them by elastic collisions. On average each collision reduces $\\ln E$ by a fixed amount $\\xi$, which is $1$ for hydrogen and smaller for heavier nuclei, so the number of collisions needed is

$$n = \\frac{\\ln(E_0/E)}{\\xi}.$$

> **Watch out.** Use the natural logarithm of the ratio of energies, then divide by $\\xi$.`,
    `铀-235 与约 $0.025\\ \\mathrm{eV}$ 的慢**热**中子发生裂变，比与裂变放出的 $\\mathrm{MeV}$ 级快中子容易得多。**慢化剂**通过弹性碰撞使中子变慢。平均每次碰撞使 $\\ln E$ 减少一个固定的量 $\\xi$，氢为 $1$，较重的原子核更小，所以所需的碰撞次数为

$$n = \\frac{\\ln(E_0/E)}{\\xi}.$$

> **注意。** 要取能量之比的自然对数，再除以 $\\xi$。`,
  ),
  moderators,
  ([en, zh, xi, E0, E]) => {
    const r = (E0 * 1e6) / E;
    const n = Math.log(r) / xi;
    return {
      prompt: t(
        `A neutron of $${E0}\\ \\mathrm{MeV}$ is slowed to $${E}\\ \\mathrm{eV}$ in ${en}, for which $\\xi = ${xi}$. About how many collisions does it take?`,
        `$${E0}\\ \\mathrm{MeV}$ 的中子在${zh}中慢化到 $${E}\\ \\mathrm{eV}$，$\\xi = ${xi}$。大约需要碰撞多少次？`,
      ),
      answer: n,
      unit: "",
      mistakes: [
        miss(Math.log10(r) / xi, "Use the natural logarithm.", "要用自然对数。"),
        miss(Math.log(r) * xi, "Divide by ξ: lighter moderators need fewer collisions.", "要除以 ξ：慢化剂越轻，所需碰撞越少。"),
        miss(Math.log2(r) / xi, "ξ is the average loss in ln E, so use ln.", "ξ 是 ln E 的平均损失，所以要用 ln。"),
      ],
      reason: t(
        `$\\frac{E_0}{E} = \\frac{${sh(E0 * 1e6)}}{${E}} = ${sh(r)}$, so

$$n = \\frac{\\ln ${sh(r)}}{${xi}} = \\frac{${sh(Math.log(r), 4)}}{${xi}} \\approx ${sh(n)}.$$`,
        `$\\frac{E_0}{E} = \\frac{${sh(E0 * 1e6)}}{${E}} = ${sh(r)}$，所以

$$n = \\frac{\\ln ${sh(r)}}{${xi}} = \\frac{${sh(Math.log(r), 4)}}{${xi}} \\approx ${sh(n)}.$$`,
      ),
      check: t(
        `Light nuclei take most energy per collision, as a ball does from an equal ball; carbon needs about six times as many collisions as hydrogen. ✓`,
        `轻原子核每次碰撞带走的能量最多，就像一个球被同样的球撞击；碳所需的碰撞约为氢的六倍。✓`,
      ),
    };
  },
);

/** burnCases are the thermal power in MW and the running time in days. */
const burnCases: readonly (readonly [number, number])[] = [
  [3000, 1],
  [1000, 1],
  [100, 30],
  [3400, 365],
  [50, 10],
  [10, 365],
  [2000, 7],
  [4000, 1],
  [500, 30],
  [20, 100],
  [1, 365],
  [250, 2],
];

const burnKP = quantityKP(
  "fuel-used-by-a-reactor",
  t("The fuel used by a reactor", "反应堆消耗的燃料"),
  reactorIntro(
    `A reactor making thermal power $P$ needs $P/(200\\ \\mathrm{MeV})$ fissions a second, each consuming one uranium-235 nucleus of mass $235\\ \\mathrm{u}$. Over a time $t$ it uses

$$m = \\frac{Pt}{200\\ \\mathrm{MeV}} \\times 235\\ \\mathrm{u},\\qquad 1\\ \\mathrm{MeV} = 1.602 \\times 10^{-13}\\ \\mathrm{J},\\quad 1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}.$$

A large power station burns about three kilograms a day; a coal station of the same power burns about ten thousand tonnes.

> **Watch out.** Multiply the number of fissions by the mass of one nucleus, $235\\ \\mathrm{u}$, not $1\\ \\mathrm{u}$.`,
    `热功率为 $P$ 的反应堆每秒需要 $P/(200\\ \\mathrm{MeV})$ 次裂变，每次消耗一个质量为 $235\\ \\mathrm{u}$ 的铀-235 核。在时间 $t$ 内它消耗

$$m = \\frac{Pt}{200\\ \\mathrm{MeV}} \\times 235\\ \\mathrm{u},\\qquad 1\\ \\mathrm{MeV} = 1.602 \\times 10^{-13}\\ \\mathrm{J},\\quad 1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}.$$

一座大型电站每天约烧掉三千克；同样功率的燃煤电站要烧掉约一万吨煤。

> **注意。** 要把裂变次数乘以一个原子核的质量 $235\\ \\mathrm{u}$，不是 $1\\ \\mathrm{u}$。`,
  ),
  burnCases,
  ([P, days]) => {
    const fissions = (P * 1e6 * days * 86400) / (200 * MEV);
    const m = fissions * 235 * U * 1000;
    return {
      prompt: t(
        `A reactor runs at a thermal power of $${P}\\ \\mathrm{MW}$ for $${days}$ ${days === 1 ? "day" : "days"}. Taking $200\\ \\mathrm{MeV}$ per fission, what mass of uranium-235 does it fission?`,
        `反应堆以 $${P}\\ \\mathrm{MW}$ 的热功率运行 $${days}$ 天。取每次裂变 $200\\ \\mathrm{MeV}$，它裂变了多少质量的铀-235？`,
      ),
      answer: m,
      unit: "g",
      mistakes: [
        miss(m / 235, "Each nucleus has mass 235 u, not 1 u.", "每个原子核的质量是 235 u，不是 1 u。"),
        miss(m / 86400, "Convert the days to seconds.", "要把天换算成秒。"),
        miss(m * 3, "The power given is already thermal; no efficiency enters.", "给出的已是热功率；不涉及效率。"),
      ],
      reason: t(
        `Fissions: $\\frac{${sh(P * 1e6)}\\ \\mathrm{W} \\times ${sh(days * 86400)}\\ \\mathrm{s}}{200 \\times 1.602 \\times 10^{-13}\\ \\mathrm{J}} \\approx ${sh(fissions)}$. Then

$$m = ${sh(fissions)} \\times 235 \\times 1.6605 \\times 10^{-27}\\ \\mathrm{kg} \\approx ${qv(m, "g")}.$$`,
        `裂变次数：$\\frac{${sh(P * 1e6)}\\ \\mathrm{W} \\times ${sh(days * 86400)}\\ \\mathrm{s}}{200 \\times 1.602 \\times 10^{-13}\\ \\mathrm{J}} \\approx ${sh(fissions)}$。于是

$$m = ${sh(fissions)} \\times 235 \\times 1.6605 \\times 10^{-27}\\ \\mathrm{kg} \\approx ${qv(m, "g")}.$$`,
      ),
      check: t(
        `About $1\\ \\mathrm{g}$ per megawatt-day, the rule of thumb for fission: $${sh(m / (P * days), 3)}\\ \\mathrm{g}$ per $\\mathrm{MW}$ per day. ✓`,
        `每兆瓦·天约 $1\\ \\mathrm{g}$，这是裂变的经验法则：每 $\\mathrm{MW}$ 每天 $${sh(m / (P * days), 3)}\\ \\mathrm{g}$。✓`,
      ),
    };
  },
);

/** chainReactionsAndReactors teaches chain reactions and reactors: growth with the multiplication factor, slowing neutrons in a moderator, and the fuel a reactor uses. */
export const chainReactionsAndReactors: TopicDef = {
  id: "chain-reactions-and-reactors",
  title: t("Chain Reactions and Reactors", "链式反应与反应堆"),
  summary: t(
    "Control a fission chain: the growth k^(t/τ) with multiplication factor k, the collisions ln(E₀/E)/ξ that slow a neutron in a moderator, and the uranium-235 a reactor of given power fissions.",
    "控制裂变链：增殖因子为 k 时的增长 k^(t/τ)、中子在慢化剂中慢化所需的碰撞次数 ln(E₀/E)/ξ，以及给定功率的反应堆裂变的铀-235 质量。",
  ),
  strand: "modern",
  prerequisites: ["energetics-of-fission-and-fusion"],
  encompasses: [],
  intro: t(
    `In December 1942, under the stands of a Chicago football field, Fermi's pile of graphite and uranium went critical: the first controlled chain reaction.

A reactor is a balance. Each fission must cause, on average, exactly one more; the neutrons must be slowed so uranium will catch them; and the timing must be slow enough for control rods to act.

In this lesson you compute how fast a chain grows or dies, how many collisions slow a neutron, and how much fuel a reactor burns.`,
    `1942 年 12 月，在芝加哥一座橄榄球场的看台下，费米的石墨铀堆达到临界：这是第一次受控的链式反应。

反应堆是一种平衡。每次裂变平均必须恰好再引起一次裂变；中子必须被慢化，铀才能俘获它们；时间节奏必须足够慢，控制棒才来得及起作用。

这节课计算链式反应增长或熄灭得多快、多少次碰撞能使中子慢化，以及反应堆烧掉多少燃料。`,
  ),
  knowledgePoints: [multKP, moderatorKP, burnKP],
};

// Fusion in the Sun

/** LSUN is the Sun's luminosity in W and QPP the energy of one completed proton–proton chain in MeV. */
const LSUN = 3.85e26;
const QPP = 26.7;

/** places are a place's names and its distance from the Sun in m. */
const places: readonly (readonly [string, string, number])[] = [
  ["Mercury", "水星", 5.79e10],
  ["Venus", "金星", 1.082e11],
  ["the Earth", "地球", 1.496e11],
  ["Mars", "火星", 2.279e11],
  ["Ceres", "谷神星", 4.14e11],
  ["Jupiter", "木星", 7.785e11],
  ["Saturn", "土星", 1.434e12],
  ["Uranus", "天王星", 2.871e12],
  ["Neptune", "海王星", 4.495e12],
  ["Pluto", "冥王星", 5.906e12],
  ["a probe at its closest approach to the Sun", "最接近太阳时的探测器", 6.9e9],
  ["a comet at its farthest point", "处于远日点的彗星", 5.25e12],
];

/** stars are a main-sequence star's names, its mass in solar masses and its luminosity in solar luminosities. */
const stars: readonly (readonly [string, string, number, number])[] = [
  ["the Sun", "太阳", 1, 1],
  ["Sirius A", "天狼星 A", 2.06, 25.4],
  ["Vega", "织女星", 2.14, 40.1],
  ["Proxima Centauri", "比邻星", 0.122, 0.0017],
  ["Alpha Centauri A", "南门二 A", 1.1, 1.52],
  ["Procyon A", "南河三 A", 1.5, 6.93],
  ["Altair", "牛郎星", 1.86, 10.6],
  ["Tau Ceti", "天仓五", 0.78, 0.52],
  ["Spica A", "角宿一 A", 11.4, 20500],
  ["Regulus", "轩辕十四", 3.8, 288],
  ["Barnard's Star", "巴纳德星", 0.144, 0.0035],
  ["Epsilon Eridani", "天苑四", 0.82, 0.34],
];

const sunIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `The Sun shines by turning hydrogen into helium. In the **proton–proton chain**, four protons become one helium-4 nucleus, two positrons (which annihilate) and **two neutrinos**:

$$4\\,\\mathrm{p} \\to \\mathrm{^{4}He} + 2\\mathrm{e^{+}} + 2\\nu_e,\\qquad Q = 26.7\\ \\mathrm{MeV}.$$

The Sun's luminosity $L_\\odot = 3.85 \\times 10^{26}\\ \\mathrm{W}$ therefore fixes how many chains run each second, $L_\\odot/(26.7\\ \\mathrm{MeV})$, with $1\\ \\mathrm{MeV} = 1.602 \\times 10^{-13}\\ \\mathrm{J}$.

${enExtra}`,
    `太阳靠把氢变成氦发光。在**质子–质子链**中，四个质子变为一个氦-4 核、两个正电子（随即湮灭）和**两个中微子**：

$$4\\,\\mathrm{p} \\to \\mathrm{^{4}He} + 2\\mathrm{e^{+}} + 2\\nu_e,\\qquad Q = 26.7\\ \\mathrm{MeV}.$$

所以太阳的光度 $L_\\odot = 3.85 \\times 10^{26}\\ \\mathrm{W}$ 决定了每秒进行多少次这样的链：$L_\\odot/(26.7\\ \\mathrm{MeV})$，$1\\ \\mathrm{MeV} = 1.602 \\times 10^{-13}\\ \\mathrm{J}$。

${zhExtra}`,
  );

const fluxKP = quantityKP(
  "flux-of-solar-neutrinos",
  t("The flux of solar neutrinos", "太阳中微子的通量"),
  sunIntro(
    `Neutrinos pass straight out of the Sun and spread over a sphere of radius $d$, so the number crossing each square metre each second is

$$\\Phi = \\frac{2L_\\odot/(26.7\\ \\mathrm{MeV})}{4\\pi d^{2}}.$$

At the Earth about sixty billion pass through each square centimetre every second, almost all straight through the planet.

> **Watch out.** Two neutrinos per chain; and $1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$.`,
    `中微子径直飞出太阳，分布在半径为 $d$ 的球面上，所以每秒穿过每平方米的个数为

$$\\Phi = \\frac{2L_\\odot/(26.7\\ \\mathrm{MeV})}{4\\pi d^{2}}.$$

在地球上，每秒约有六百亿个穿过每平方厘米，几乎全都径直穿过整个地球。

> **注意。** 每条链两个中微子；$1\\ \\mathrm{cm^{2}} = 10^{-4}\\ \\mathrm{m^{2}}$。`,
  ),
  places,
  ([en, zh, d]) => {
    const rate = (2 * LSUN) / (QPP * MEV);
    const phi = rate / (4 * Math.PI * d * d) / 1e4;
    return {
      prompt: t(
        `How many solar neutrinos pass through each square centimetre each second at ${en}, $${sh(d)}\\ \\mathrm{m}$ from the Sun? ($L_\\odot = 3.85 \\times 10^{26}\\ \\mathrm{W}$, $26.7\\ \\mathrm{MeV}$ and two neutrinos per chain)`,
        `在距太阳 $${sh(d)}\\ \\mathrm{m}$ 的${zh}处，每秒穿过每平方厘米的太阳中微子有多少个？（$L_\\odot = 3.85 \\times 10^{26}\\ \\mathrm{W}$，每条链 $26.7\\ \\mathrm{MeV}$、两个中微子）`,
      ),
      answer: phi,
      unit: "",
      mistakes: [
        miss(phi / 2, "Each chain makes two neutrinos.", "每条链产生两个中微子。"),
        miss(phi * 1e4, "That is per square metre; a square centimetre is 10⁻⁴ m².", "那是每平方米的；一平方厘米是 10⁻⁴ m²。"),
        miss(phi * 4 * Math.PI, "Spread them over the whole sphere, 4πd².", "要分布到整个球面 4πd² 上。"),
      ],
      reason: t(
        `Neutrinos per second: $\\frac{2 \\times 3.85 \\times 10^{26}}{26.7 \\times 1.602 \\times 10^{-13}} \\approx ${sh(rate)}$. Then

$$\\Phi = \\frac{${sh(rate)}}{4\\pi \\times (${sh(d)})^{2}} \\approx ${sh(phi * 1e4)}\\ \\text{per m}^{2} = ${sh(phi)}\\ \\text{per cm}^{2}.$$`,
        `每秒的中微子数：$\\frac{2 \\times 3.85 \\times 10^{26}}{26.7 \\times 1.602 \\times 10^{-13}} \\approx ${sh(rate)}$。于是

$$\\Phi = \\frac{${sh(rate)}}{4\\pi \\times (${sh(d)})^{2}} \\approx ${sh(phi * 1e4)}\\ \\text{每 m}^{2} = ${sh(phi)}\\ \\text{每 cm}^{2}.$$`,
      ),
      check: t(
        `It falls as $1/d^{2}$: the Earth's $6.4 \\times 10^{10}$ times $(d_\\oplus/d)^{2} = ${sh((1.496e11 / d) ** 2)}$ gives the same. ✓`,
        `它按 $1/d^{2}$ 减小：地球处的 $6.4 \\times 10^{10}$ 乘以 $(d_\\oplus/d)^{2} = ${sh((1.496e11 / d) ** 2)}$，结果相同。✓`,
      ),
    };
  },
);

const burnRateKP = quantityKP(
  "hydrogen-burned-each-second",
  t("The hydrogen burned each second", "每秒燃烧的氢"),
  sunIntro(
    `Each chain uses four protons, $4 \\times 1.6726 \\times 10^{-27}\\ \\mathrm{kg}$, so a star of luminosity $L$ burns hydrogen at

$$\\frac{dm}{dt} = \\frac{L}{26.7\\ \\mathrm{MeV}} \\times 4m_p.$$

The Sun burns about six hundred million tonnes a second, of which only $0.7\\%$, about four million tonnes, turns into energy.

> **Watch out.** This is the hydrogen **used**, four protons per chain; the mass converted to energy, $L/c^{2}$, is far less.`,
    `每条链用掉四个质子，即 $4 \\times 1.6726 \\times 10^{-27}\\ \\mathrm{kg}$，所以光度为 $L$ 的恒星燃烧氢的速率为

$$\\frac{dm}{dt} = \\frac{L}{26.7\\ \\mathrm{MeV}} \\times 4m_p.$$

太阳每秒烧掉约六亿吨氢，其中只有 $0.7\\%$，即约四百万吨，变为能量。

> **注意。** 这是**消耗**的氢，每条链四个质子；转化为能量的质量 $L/c^{2}$ 要少得多。`,
  ),
  stars,
  ([en, zh, , Lr]) => {
    const L = Lr * LSUN;
    const rate = (L / (QPP * MEV)) * 4 * 1.6726e-27;
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)} shines with $${Lr}$ times the Sun's luminosity ($L_\\odot = 3.85 \\times 10^{26}\\ \\mathrm{W}$), by the proton–proton chain. What mass of hydrogen does it burn each second? ($m_p = 1.6726 \\times 10^{-27}\\ \\mathrm{kg}$)`,
        `${zh}的光度是太阳的 $${Lr}$ 倍（$L_\\odot = 3.85 \\times 10^{26}\\ \\mathrm{W}$），靠质子–质子链发光。它每秒燃烧多少质量的氢？（$m_p = 1.6726 \\times 10^{-27}\\ \\mathrm{kg}$）`,
      ),
      answer: rate,
      unit: "kg",
      mistakes: [
        miss(
          L / (c * c),
          "That is the mass turned into energy, L/c²; four protons are used per chain.",
          "那是转化为能量的质量 L/c²；每条链用掉四个质子。",
        ),
        miss(rate / 4, "Each chain uses four protons.", "每条链用掉四个质子。"),
        miss(rate * 2, "Four protons per chain, not eight.", "每条链四个质子，不是八个。"),
      ],
      reason: t(
        `Chains per second: $\\frac{${sh(L)}}{26.7 \\times 1.602 \\times 10^{-13}} \\approx ${sh(L / (QPP * MEV))}$. Then

$$\\frac{dm}{dt} = ${sh(L / (QPP * MEV))} \\times 4 \\times 1.6726 \\times 10^{-27} \\approx ${qv(rate, "kg")}\\ \\text{per second}.$$`,
        `每秒的链数：$\\frac{${sh(L)}}{26.7 \\times 1.602 \\times 10^{-13}} \\approx ${sh(L / (QPP * MEV))}$。于是

$$\\frac{dm}{dt} = ${sh(L / (QPP * MEV))} \\times 4 \\times 1.6726 \\times 10^{-27} \\approx ${qv(rate, "kg")}\\ \\text{每秒}.$$`,
      ),
      check: t(
        `About $140$ times the mass converted to energy, $L/c^{2} \\approx ${sh(L / (c * c))}\\ \\mathrm{kg}$: only $0.7\\%$ of the hydrogen's mass is released. ✓`,
        `约为转化为能量的质量 $L/c^{2} \\approx ${sh(L / (c * c))}\\ \\mathrm{kg}$ 的 $140$ 倍：氢的质量只有 $0.7\\%$ 被释放。✓`,
      ),
    };
  },
);

const lifeKP = quantityKP(
  "lifetime-of-a-star-on-hydrogen",
  t("The lifetime of a star on hydrogen", "恒星燃烧氢的寿命"),
  sunIntro(
    `A star leaves the main sequence when the hydrogen in its core, about $10\\%$ of its mass, is used up. Fusion releases $0.7\\%$ of that mass as energy, so the lifetime is roughly

$$t \\approx \\frac{0.1 \\times 0.007\\,Mc^{2}}{L},\\qquad M_\\odot = 1.989 \\times 10^{30}\\ \\mathrm{kg},\\quad 1\\ \\text{year} = 3.156 \\times 10^{7}\\ \\mathrm{s}.$$

For the Sun this is about ten billion years. Since $L$ grows roughly as $M^{3.5}$, massive stars burn out in millions of years and the smallest last for trillions.

> **Watch out.** Include both fractions, $10\\%$ of the mass burned and $0.7\\%$ of that released.`,
    `当核心中的氢（约占质量的 $10\\%$）用完时，恒星离开主序。聚变把这部分质量的 $0.7\\%$ 释放为能量，所以寿命约为

$$t \\approx \\frac{0.1 \\times 0.007\\,Mc^{2}}{L},\\qquad M_\\odot = 1.989 \\times 10^{30}\\ \\mathrm{kg},\\quad 1\\ \\text{年} = 3.156 \\times 10^{7}\\ \\mathrm{s}.$$

太阳约为一百亿年。由于 $L$ 大致按 $M^{3.5}$ 增长，大质量恒星几百万年就燃尽，最小的恒星能维持几万亿年。

> **注意。** 两个比例都要算上：燃烧质量的 $10\\%$，以及其中释放的 $0.7\\%$。`,
  ),
  stars,
  ([en, zh, Mr, Lr]) => {
    const tYears = (0.1 * 0.007 * Mr * MSUN * c * c) / (Lr * LSUN) / 3.156e7;
    const tb = tYears / 1e9;
    return {
      prompt: t(
        `${en.charAt(0).toUpperCase()}${en.slice(1)} has $${Mr}$ solar masses and $${Lr}$ times the Sun's luminosity. If it burns $10\\%$ of its mass, releasing $0.7\\%$ of that as energy, for how many billion years can it shine? ($M_\\odot = 1.989 \\times 10^{30}\\ \\mathrm{kg}$, $L_\\odot = 3.85 \\times 10^{26}\\ \\mathrm{W}$)`,
        `${zh}的质量为 $${Mr}$ 个太阳质量，光度是太阳的 $${Lr}$ 倍。如果它燃烧质量的 $10\\%$，其中 $0.7\\%$ 释放为能量，它能发光多少十亿年？（$M_\\odot = 1.989 \\times 10^{30}\\ \\mathrm{kg}$，$L_\\odot = 3.85 \\times 10^{26}\\ \\mathrm{W}$）`,
      ),
      answer: tb,
      unit: "",
      mistakes: [
        miss(tb * 10, "Only 10% of the mass is burned.", "只有 10% 的质量被燃烧。"),
        miss(tb / 0.007, "Only 0.7% of the burned mass becomes energy.", "被燃烧的质量只有 0.7% 变为能量。"),
        miss(tb * Lr * Lr, "Divide by the luminosity: brighter stars burn out sooner.", "要除以光度：越亮的恒星燃尽得越快。"),
      ],
      reason: t(
        `$$t = \\frac{0.1 \\times 0.007 \\times ${sh(Mr * MSUN)} \\times (3 \\times 10^{8})^{2}}{${sh(Lr * LSUN)}} \\approx ${sh(tYears * 3.156e7)}\\ \\mathrm{s} \\approx ${sh(tb)}\\ \\text{billion years}.$$`,
        `$$t = \\frac{0.1 \\times 0.007 \\times ${sh(Mr * MSUN)} \\times (3 \\times 10^{8})^{2}}{${sh(Lr * LSUN)}} \\approx ${sh(tYears * 3.156e7)}\\ \\mathrm{s} \\approx ${sh(tb)}\\ \\text{十亿年}.$$`,
      ),
      check: t(
        `The Sun's $10.3$ billion years times $\\frac{M/M_\\odot}{L/L_\\odot} = ${sh(Mr / Lr)}$ gives the same. ✓`,
        `用太阳的 $10.3$ 十亿年乘以 $\\frac{M/M_\\odot}{L/L_\\odot} = ${sh(Mr / Lr)}$，结果相同。✓`,
      ),
    };
  },
);

/** fusionInTheSun teaches the Sun as a fusion reactor: the flux of solar neutrinos, the hydrogen burned each second, and how long stars can shine. */
export const fusionInTheSun: TopicDef = {
  id: "fusion-in-the-sun",
  title: t("Fusion in the Sun", "太阳中的聚变"),
  summary: t(
    "Use the proton–proton chain, 26.7 MeV and two neutrinos per helium nucleus, to find the flux of solar neutrinos at a distance, the hydrogen a star burns each second, and how long a star can shine.",
    "用质子–质子链（每个氦核 26.7 MeV 和两个中微子）求某距离处的太阳中微子通量、恒星每秒燃烧的氢，以及恒星能发光多久。",
  ),
  strand: "modern",
  prerequisites: ["energetics-of-fission-and-fusion"],
  encompasses: [],
  intro: t(
    `In the nineteenth century no one could explain how the Sun had shone for the hundreds of millions of years geology required. Chemical burning or slow contraction would have used it up long before.

The answer, found by Bethe in 1938, is fusion of hydrogen into helium. The Sun's steady light fixes how fast that fusion runs, and the neutrinos it makes, detected deep underground, confirm it is happening now.

In this lesson you count the Sun's neutrinos, weigh the hydrogen it burns, and estimate how long stars live.`,
    `十九世纪时，没有人能解释太阳怎样照耀了地质学所要求的几亿年。化学燃烧或缓慢收缩早就会把它耗尽。

答案是氢聚变为氦，由贝特在 1938 年找到。太阳稳定的光决定了聚变进行得多快，而它产生的中微子在深深的地下被探测到，证实了聚变此刻正在进行。

这节课计算太阳的中微子数目，称量它燃烧的氢，并估计恒星的寿命。`,
  ),
  knowledgePoints: [fluxKP, burnRateKP, lifeKP],
};

// Dark matter and galaxy rotation

/** galaxies are a galaxy's names, an orbital speed in km/s and a radius in kpc. */
const galaxies: readonly (readonly [string, string, number, number])[] = [
  ["the Milky Way, at the Sun's orbit", "银河系太阳轨道处", 220, 8.2],
  ["the Milky Way, far out", "银河系外围", 200, 25],
  ["the Andromeda galaxy", "仙女座星系", 250, 30],
  ["the Triangulum galaxy", "三角座星系", 120, 15],
  ["a dwarf galaxy", "一个矮星系", 50, 3],
  ["a large spiral galaxy", "一个大型旋涡星系", 300, 40],
  ["the galaxy NGC 3198", "星系 NGC 3198", 150, 30],
  ["the Large Magellanic Cloud", "大麦哲伦云", 90, 8],
  ["the Whirlpool galaxy", "涡状星系", 210, 20],
  ["the Sombrero galaxy", "草帽星系", 340, 15],
  ["the galaxy NGC 2403", "星系 NGC 2403", 135, 18],
  ["a low-brightness spiral", "一个低面亮度旋涡星系", 100, 25],
];

const dmIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Stars and gas orbit the centre of a galaxy as planets orbit the Sun. For a circular orbit of radius $r$ and speed $v$, gravity from the mass $M(r)$ inside the orbit supplies the centripetal force:

$$\\frac{GM(r)}{r^{2}} = \\frac{v^{2}}{r}\\quad\\Rightarrow\\quad M(r) = \\frac{v^{2}r}{G},$$

with $G = 6.674 \\times 10^{-11}\\ \\mathrm{N \\cdot m^{2}/kg^{2}}$, $1\\ \\mathrm{kpc} = 3.086 \\times 10^{19}\\ \\mathrm{m}$ and $M_\\odot = 1.989 \\times 10^{30}\\ \\mathrm{kg}$.

${enExtra}`,
    `恒星和气体绕星系中心运动，正如行星绕太阳运动。对半径为 $r$、速度为 $v$ 的圆轨道，轨道内质量 $M(r)$ 的引力提供向心力：

$$\\frac{GM(r)}{r^{2}} = \\frac{v^{2}}{r}\\quad\\Rightarrow\\quad M(r) = \\frac{v^{2}r}{G},$$

其中 $G = 6.674 \\times 10^{-11}\\ \\mathrm{N \\cdot m^{2}/kg^{2}}$，$1\\ \\mathrm{kpc} = 3.086 \\times 10^{19}\\ \\mathrm{m}$，$M_\\odot = 1.989 \\times 10^{30}\\ \\mathrm{kg}$。

${zhExtra}`,
  );

const massInsideKP = quantityKP(
  "mass-inside-an-orbit",
  t("The mass inside an orbit", "轨道内的质量"),
  dmIntro(
    `> **Watch out.** Convert $v$ to $\\mathrm{m/s}$ and $r$ to metres before squaring and multiplying.`,
    `> **注意。** 平方和相乘之前，要把 $v$ 换算成 $\\mathrm{m/s}$，$r$ 换算成米。`,
  ),
  galaxies,
  ([en, zh, v, r]) => {
    const M = ((v * 1e3) ** 2 * r * KPC) / G / MSUN;
    return {
      prompt: t(
        `In ${en}, stars orbit at $${v}\\ \\mathrm{km/s}$ at $${r}\\ \\mathrm{kpc}$ from the centre. How many solar masses lie inside their orbit?`,
        `在${zh}，恒星在距中心 $${r}\\ \\mathrm{kpc}$ 处以 $${v}\\ \\mathrm{km/s}$ 运行。它们的轨道内有多少个太阳质量？`,
      ),
      answer: M,
      unit: "",
      mistakes: [
        miss((v * 1e3 * r * KPC) / G / MSUN, "Square the speed.", "速度要平方。"),
        miss(M / 2, "Gravity supplies the whole centripetal force: M = v²r/G.", "引力提供全部向心力：M = v²r/G。"),
        miss(M / 1e6, "Convert km/s to m/s before squaring.", "平方之前要把 km/s 换算成 m/s。"),
      ],
      reason: t(
        `$$M = \\frac{(${sh(v * 1e3)})^{2} \\times ${sh(r * KPC)}}{6.674 \\times 10^{-11}} \\approx ${sh(M * MSUN)}\\ \\mathrm{kg} \\approx ${sh(M)}\\,M_\\odot.$$`,
        `$$M = \\frac{(${sh(v * 1e3)})^{2} \\times ${sh(r * KPC)}}{6.674 \\times 10^{-11}} \\approx ${sh(M * MSUN)}\\ \\mathrm{kg} \\approx ${sh(M)}\\,M_\\odot.$$`,
      ),
      check: t(
        `Billions of suns or more, as a galaxy holds; this counts every kind of mass, seen or not. ✓`,
        `数十亿个太阳甚至更多，正如一个星系所含；这里计入了所有质量，无论看得见与否。✓`,
      ),
    };
  },
);

/** keplerCases are an inner speed in km/s and radius in kpc, and an outer radius in kpc. */
const keplerCases: readonly (readonly [number, number, number])[] = [
  [220, 8, 16],
  [220, 8, 32],
  [200, 10, 40],
  [250, 5, 30],
  [150, 6, 24],
  [180, 4, 20],
  [120, 3, 15],
  [300, 10, 50],
  [100, 2, 18],
  [230, 8, 25],
  [160, 5, 12],
  [210, 6, 60],
];

const keplerKP = quantityKP(
  "keplerian-speed-without-dark-matter",
  t("The Keplerian speed without dark matter", "没有暗物质时的开普勒速度"),
  dmIntro(
    `Most of a galaxy's light comes from its central parts. If that were all the mass, stars outside it would orbit like planets around the Sun, with $v \\propto 1/\\sqrt{r}$:

$$v(r) = v_0\\sqrt{\\frac{r_0}{r}}.$$

Instead, Vera Rubin and others found in the 1970s that rotation curves stay **flat** far out. The mass keeps growing as $M \\propto r$ where little light is seen: **dark matter**.

> **Watch out.** The speed falls as the **square root** of the ratio of radii.`,
    `星系的光大多来自中心部分。如果那就是全部质量，外面的恒星就会像行星绕太阳那样运动，$v \\propto 1/\\sqrt{r}$：

$$v(r) = v_0\\sqrt{\\frac{r_0}{r}}.$$

然而，维拉·鲁宾等人在 1970 年代发现，自转曲线在很远处仍保持**平坦**。在几乎看不到光的地方，质量仍按 $M \\propto r$ 增长：这就是**暗物质**。

> **注意。** 速度按半径之比的**平方根**减小。`,
  ),
  keplerCases,
  ([v0, r0, r]) => {
    const v = v0 * Math.sqrt(r0 / r);
    return {
      prompt: t(
        `Stars orbit at $${v0}\\ \\mathrm{km/s}$ at $${r0}\\ \\mathrm{kpc}$ from a galaxy's centre. If all its mass lay inside that radius, how fast would stars orbit at $${r}\\ \\mathrm{kpc}$?`,
        `恒星在距星系中心 $${r0}\\ \\mathrm{kpc}$ 处以 $${v0}\\ \\mathrm{km/s}$ 运行。如果星系的全部质量都在这个半径之内，在 $${r}\\ \\mathrm{kpc}$ 处恒星的运行速度是多少？`,
      ),
      answer: v,
      unit: "km/s",
      mistakes: [
        miss((v0 * r0) / r, "v ∝ 1/√r, not 1/r.", "v ∝ 1/√r，不是 1/r。"),
        miss(
          v0,
          "That is the flat curve actually seen; without extra mass the speed falls.",
          "那是实际看到的平坦曲线；没有额外质量时速度会下降。",
        ),
        miss(v0 * Math.sqrt(r / r0), "Farther out, gravity is weaker: the speed falls.", "越往外引力越弱：速度下降。"),
      ],
      reason: t(
        `$$v = ${v0} \\times \\sqrt{\\frac{${r0}}{${r}}} \\approx ${qv(v, "km/s")}.$$`,
        `$$v = ${v0} \\times \\sqrt{\\frac{${r0}}{${r}}} \\approx ${qv(v, "km/s")}.$$`,
      ),
      check: t(
        `Real galaxies keep near $${v0}\\ \\mathrm{km/s}$ out there: the gap is the evidence for dark matter. ✓`,
        `真实的星系在那里仍保持接近 $${v0}\\ \\mathrm{km/s}$：这一差距正是暗物质的证据。✓`,
      ),
    };
  },
);

/** darkCases are a galaxy from galaxies and its visible mass in billions of solar masses. */
const darkCases: readonly (readonly [number, number])[] = [
  [0, 60],
  [1, 65],
  [2, 100],
  [3, 8],
  [4, 0.3],
  [5, 150],
  [6, 25],
  [7, 3],
  [8, 50],
  [9, 200],
  [10, 10],
  [11, 4],
];

const darkKP = quantityKP(
  "dark-fraction-of-a-galaxy",
  t("The dark fraction of a galaxy", "星系中暗物质所占的比例"),
  dmIntro(
    `Comparing the mass from the orbits with the mass in stars and gas, counted from their light, gives the share that is dark:

$$f_{\\text{dark}} = 1 - \\frac{M_{\\text{visible}}}{M(r)}.$$

In large galaxies it is most of the mass within the visible disc and more beyond; in faint dwarf galaxies it can exceed $90\\%$.

> **Watch out.** The dark fraction is what is **not** visible: subtract the visible share from $1$.`,
    `把由轨道得出的质量与由光算出的恒星和气体质量比较，就得到暗的部分所占的比例：

$$f_{\\text{暗}} = 1 - \\frac{M_{\\text{可见}}}{M(r)}.$$

在大星系中，可见盘内大部分质量是暗的，盘外更多；在暗弱的矮星系中可超过 $90\\%$。

> **注意。** 暗物质比例是**不**可见的部分：要用 $1$ 减去可见部分。`,
  ),
  darkCases,
  ([i, vis]) => {
    const [en, zh, v, r] = galaxies[i] ?? galaxies[0] ?? ["", "", 1, 1];
    const M = ((v * 1e3) ** 2 * r * KPC) / G / MSUN;
    const f = (1 - (vis * 1e9) / M) * 100;
    return {
      prompt: t(
        `In ${en}, stars orbit at $${v}\\ \\mathrm{km/s}$ at $${r}\\ \\mathrm{kpc}$ from the centre, while the stars and gas inside that radius add up to $${vis}$ billion solar masses. What percentage of the mass inside is dark?`,
        `在${zh}，恒星在距中心 $${r}\\ \\mathrm{kpc}$ 处以 $${v}\\ \\mathrm{km/s}$ 运行，而这个半径内的恒星和气体共 $${vis}$ 十亿个太阳质量。内部质量中有百分之几是暗的？`,
      ),
      answer: f,
      unit: "%",
      mistakes: [
        miss(100 - f, "That is the visible share; the dark share is the rest.", "那是可见部分；暗的部分是其余的。"),
        miss(
          (M / (vis * 1e9) - 1) * 100,
          "Divide by the total mass from the orbit, not the visible mass.",
          "要除以由轨道得出的总质量，不是可见质量。",
        ),
        miss((1 - (vis * 1e9) / (M / 2)) * 100, "The orbital mass is v²r/G, without a half.", "轨道质量是 v²r/G，没有一半。"),
      ],
      reason: t(
        `$M(r) = \\frac{v^{2}r}{G} \\approx ${sh(M)}\\,M_\\odot$, so

$$f_{\\text{dark}} = 1 - \\frac{${sh(vis * 1e9)}}{${sh(M)}} \\approx ${qv(f, "%")}.$$`,
        `$M(r) = \\frac{v^{2}r}{G} \\approx ${sh(M)}\\,M_\\odot$，所以

$$f_{\\text{暗}} = 1 - \\frac{${sh(vis * 1e9)}}{${sh(M)}} \\approx ${qv(f, "%")}.$$`,
      ),
      check: t(
        `Between $0$ and $100\\%$: the orbits weigh more than the light shows, and the gap grows farther out. ✓`,
        `在 $0$ 与 $100\\%$ 之间：轨道称出的质量多于光所显示的，越往外差距越大。✓`,
      ),
    };
  },
);

/** darkMatterAndGalaxyRotation teaches the evidence for dark matter from rotation: the mass inside an orbit, the Keplerian fall-off expected without it, and the dark share of a galaxy. */
export const darkMatterAndGalaxyRotation: TopicDef = {
  id: "dark-matter-and-galaxy-rotation",
  title: t("Dark Matter and Galaxy Rotation", "暗物质与星系自转"),
  summary: t(
    "Weigh galaxies by their rotation: the mass v²r/G inside an orbit, the speed v₀√(r₀/r) expected if the visible centre held all the mass, and the share 1 − M_visible/M that is dark.",
    "用自转称量星系：轨道内的质量 v²r/G、若可见的中心部分包含全部质量时预期的速度 v₀√(r₀/r)，以及暗物质所占的比例 1 − M可见/M。",
  ),
  strand: "modern",
  prerequisites: ["satellite-orbits"],
  encompasses: [],
  intro: t(
    `Most of the matter in the universe gives off no light. We know it is there only by its pull.

The clearest sign is how galaxies spin. Far from the bright centre, where stars thin out, the outer stars and gas should orbit more slowly, as Neptune does compared with Mercury. They do not: they go just as fast, so something unseen must hold them in.

In this lesson you weigh a galaxy from its orbits, compute how fast its outskirts would turn without dark matter, and find how much of it is dark.`,
    `宇宙中的大部分物质不发光。我们只能通过它的引力知道它的存在。

最清楚的迹象是星系的自转。远离明亮的中心、恒星稀疏的地方，外围的恒星和气体应当运行得更慢，正如海王星比水星慢。但它们并非如此：它们运行得同样快，所以必定有看不见的东西把它们拉住。

这节课由轨道称量星系，计算没有暗物质时外围转得多快，并求出其中多少是暗的。`,
  ),
  knowledgePoints: [massInsideKP, keplerKP, darkKP],
};

// Coherence and beams of laser light

/** linewidths are a source's names, its frequency width in Hz and as written. */
const linewidths: readonly (readonly [string, string, number, string])[] = [
  ["a single-mode helium–neon laser", "单模氦氖激光器", 1e6, "1\\ \\mathrm{MHz}"],
  ["a multimode helium–neon laser", "多模氦氖激光器", 1.5e9, "1.5\\ \\mathrm{GHz}"],
  ["a diode laser", "二极管激光器", 1e7, "10\\ \\mathrm{MHz}"],
  ["a stabilized laser", "稳频激光器", 1e3, "1\\ \\mathrm{kHz}"],
  ["a sodium lamp's line", "钠灯的谱线", 5e8, "500\\ \\mathrm{MHz}"],
  ["a cheap laser pointer", "廉价激光笔", 3e11, "300\\ \\mathrm{GHz}"],
  ["a fibre laser", "光纤激光器", 1e4, "10\\ \\mathrm{kHz}"],
  ["a mercury lamp's green line", "汞灯的绿线", 2.5e10, "25\\ \\mathrm{GHz}"],
  ["an argon-ion laser", "氩离子激光器", 5e9, "5\\ \\mathrm{GHz}"],
  ["a distributed-feedback diode laser", "分布反馈二极管激光器", 2e6, "2\\ \\mathrm{MHz}"],
  ["an ultra-stable reference laser", "超稳参考激光器", 1, "1\\ \\mathrm{Hz}"],
  ["a ruby laser pulse", "红宝石激光脉冲", 6e7, "60\\ \\mathrm{MHz}"],
];

const cohIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `No source emits a single, endless sine wave. Light from a source spread over a range of frequencies $\\Delta f$ keeps a steady phase only for a **coherence time** $\\tau_c \\approx 1/\\Delta f$, and so over a **coherence length**

$$L_c = c\\,\\tau_c \\approx \\frac{c}{\\Delta f} = \\frac{\\lambda^{2}}{\\Delta\\lambda}.$$

Two beams split from it interfere only if their paths differ by less than $L_c$. Because stimulated emission copies the phase of the light, lasers can be far more coherent than lamps.

${enExtra}`,
    `没有光源能发出单一的、无限长的正弦波。频率分布在 $\\Delta f$ 范围内的光源，其相位只在**相干时间** $\\tau_c \\approx 1/\\Delta f$ 内保持稳定，因而只在**相干长度**

$$L_c = c\\,\\tau_c \\approx \\frac{c}{\\Delta f} = \\frac{\\lambda^{2}}{\\Delta\\lambda}$$

内保持稳定。从它分出的两束光，只有在光程差小于 $L_c$ 时才能干涉。由于受激辐射复制光的相位，激光的相干性可以远远好于普通光源。

${zhExtra}`,
  );

const cohLengthKP = quantityKP(
  "coherence-length-from-a-linewidth",
  t("The coherence length from a linewidth", "由线宽求相干长度"),
  cohIntro(
    `> **Watch out.** Divide $c$ by the frequency width; a narrower line means a longer coherence length.`,
    `> **注意。** 用 $c$ 除以频率宽度；谱线越窄，相干长度越长。`,
  ),
  linewidths,
  ([en, zh, df, dfs]) => {
    const L = c / df;
    return {
      prompt: t(
        `The light of ${en} spreads over a frequency width of $${dfs}$. What is its coherence length?`,
        `${zh}的光分布在 $${dfs}$ 的频率宽度内。它的相干长度是多少？`,
      ),
      answer: L,
      unit: "m",
      mistakes: [
        miss(c / (2 * Math.PI * df), "L = c/Δf, without 2π.", "L = c/Δf，没有 2π。"),
        miss(1 / df, "That is the coherence time; multiply by c.", "那是相干时间；要乘以 c。"),
        miss(c / (2 * df), "L = c/Δf, without a half.", "L = c/Δf，没有一半。"),
      ],
      reason: t(
        `$$L_c = \\frac{3 \\times 10^{8}\\ \\mathrm{m/s}}{${sh(df)}\\ \\mathrm{Hz}} = ${qv(L, "m")}.$$`,
        `$$L_c = \\frac{3 \\times 10^{8}\\ \\mathrm{m/s}}{${sh(df)}\\ \\mathrm{Hz}} = ${qv(L, "m")}.$$`,
      ),
      check: t(
        `The coherence time is $1/\\Delta f = ${sh(1 / df)}\\ \\mathrm{s}$, and light covers $${sh(L)}\\ \\mathrm{m}$ in it. ✓`,
        `相干时间为 $1/\\Delta f = ${sh(1 / df)}\\ \\mathrm{s}$，光在其中走过 $${sh(L)}\\ \\mathrm{m}$。✓`,
      ),
    };
  },
);

/** spectralCases are a source's names, its wavelength in nm and its spectral width in nm. */
const spectralCases: readonly (readonly [string, string, number, number])[] = [
  ["white light", "白光", 550, 300],
  ["a red LED", "红色发光二极管", 630, 20],
  ["a green LED", "绿色发光二极管", 525, 35],
  ["a sodium lamp's yellow line", "钠灯的黄线", 589, 0.02],
  ["a mercury lamp's green line", "汞灯的绿线", 546.1, 0.025],
  ["a femtosecond laser pulse", "飞秒激光脉冲", 800, 50],
  ["a superluminescent diode", "超辐射发光二极管", 840, 40],
  ["a multimode helium–neon laser", "多模氦氖激光器", 632.8, 0.002],
  ["sunlight through a green filter", "通过绿色滤光片的阳光", 530, 10],
  ["an infrared LED", "红外发光二极管", 940, 50],
  ["a cadmium lamp's red line", "镉灯的红线", 643.8, 0.0013],
  ["a blue LED", "蓝色发光二极管", 460, 25],
];

const spectralKP = quantityKP(
  "coherence-length-from-a-spectral-width",
  t("The coherence length from a spectral width", "由谱宽求相干长度"),
  cohIntro(
    `Since $f = c/\\lambda$, a spread $\\Delta\\lambda$ in wavelength is a spread $\\Delta f = c\\Delta\\lambda/\\lambda^{2}$ in frequency, so $L_c = \\lambda^{2}/\\Delta\\lambda$. White light is coherent over only a micrometre or so, which is why thin films show colours only when very thin; the cadmium red line was once the standard of length because it stays coherent over tens of centimetres.

> **Watch out.** Square the wavelength, and keep both lengths in the same unit.`,
    `由于 $f = c/\\lambda$，波长范围 $\\Delta\\lambda$ 对应频率范围 $\\Delta f = c\\Delta\\lambda/\\lambda^{2}$，所以 $L_c = \\lambda^{2}/\\Delta\\lambda$。白光只在一微米左右的范围内相干，所以薄膜只有很薄时才显出颜色；镉的红线曾是长度标准，因为它在几十厘米内保持相干。

> **注意。** 波长要平方，两个长度要用同样的单位。`,
  ),
  spectralCases,
  ([en, zh, lam, dl]) => {
    const L = (lam * lam) / dl / 1000;
    return {
      prompt: t(
        `The light of ${en} is centred on $${lam}\\ \\mathrm{nm}$ with a spectral width of $${dl}\\ \\mathrm{nm}$. What is its coherence length?`,
        `${zh}的光以 $${lam}\\ \\mathrm{nm}$ 为中心，谱宽 $${dl}\\ \\mathrm{nm}$。它的相干长度是多少？`,
      ),
      answer: L,
      unit: "µm",
      mistakes: [
        miss(lam / dl / 1000, "Square the wavelength: L = λ²/Δλ.", "波长要平方：L = λ²/Δλ。"),
        miss((lam * dl) / 1000, "Divide λ² by Δλ.", "要用 λ² 除以 Δλ。"),
        miss((lam * lam) / (2 * dl) / 1000, "L = λ²/Δλ, without a half.", "L = λ²/Δλ，没有一半。"),
      ],
      reason: t(
        `$$L_c = \\frac{(${lam}\\ \\mathrm{nm})^{2}}{${dl}\\ \\mathrm{nm}} \\approx ${sh(L * 1000)}\\ \\mathrm{nm} = ${qv(L, "µm")}.$$`,
        `$$L_c = \\frac{(${lam}\\ \\mathrm{nm})^{2}}{${dl}\\ \\mathrm{nm}} \\approx ${sh(L * 1000)}\\ \\mathrm{nm} = ${qv(L, "µm")}.$$`,
      ),
      check: t(
        `That is $\\lambda/\\Delta\\lambda \\approx ${sh(lam / dl)}$ wavelengths: the narrower the spectrum, the more waves stay in step. ✓`,
        `即 $\\lambda/\\Delta\\lambda \\approx ${sh(lam / dl)}$ 个波长：谱越窄，保持同步的波越多。✓`,
      ),
    };
  },
);

/** beamCases are a beam's names, its wavelength in nm, the aperture in m and the distance in m. */
const beamCases: readonly (readonly [string, string, number, number, number])[] = [
  ["a green laser aimed at the Moon through a 1 m telescope", "通过 1 m 望远镜射向月球的绿色激光", 532, 1, 3.84e8],
  ["a red laser pointer", "红色激光笔", 650, 1e-3, 100],
  ["a helium–neon laser", "氦氖激光器", 632.8, 2e-3, 50],
  ["an infrared laser to a satellite", "射向卫星的红外激光", 1064, 0.3, 4e5],
  ["a green laser pointer", "绿色激光笔", 532, 1.5e-3, 1000],
  ["a red laser aimed at the Moon through a 1.5 m telescope", "通过 1.5 m 望远镜射向月球的红色激光", 694, 1.5, 3.84e8],
  ["a laser on a surveyor's level", "测量水准仪上的激光", 635, 3e-3, 200],
  ["a blue laser", "蓝色激光", 450, 2e-3, 20],
  ["a laser link between satellites", "卫星之间的激光链路", 1550, 0.1, 4.5e7],
  ["a carbon-dioxide laser", "二氧化碳激光器", 10600, 0.02, 1000],
  ["a laser from Earth to Mars through a 10 m telescope", "通过 10 m 望远镜从地球射向火星的激光", 1064, 10, 7.8e10],
  ["a laser from a lighthouse", "灯塔上的激光", 532, 0.05, 2e4],
];

const beamKP = quantityKP(
  "spread-of-a-laser-beam",
  t("The spread of a laser beam", "激光束的扩展"),
  cohIntro(
    `Spatial coherence lets a laser beam stay narrow. Even so, a beam leaving an aperture of diameter $d$ spreads by diffraction through a half-angle $\\theta \\approx 1.22\\lambda/d$, so at a distance $L$ its spot has a diameter of about

$$D \\approx 2.44\\,\\frac{\\lambda L}{d}.$$

Laser ranging to the Moon's retroreflectors works this way: a beam sent through a metre-wide telescope lights a spot several kilometres across.

> **Watch out.** The diameter uses $2.44$, twice the $1.22$ of the half-angle.`,
    `空间相干性使激光束保持很窄。即便如此，从直径为 $d$ 的孔射出的光束仍因衍射以半角 $\\theta \\approx 1.22\\lambda/d$ 扩展，所以在距离 $L$ 处光斑直径约为

$$D \\approx 2.44\\,\\frac{\\lambda L}{d}.$$

对月球上的后向反射器进行激光测距就是这样：通过一米宽的望远镜射出的光束照亮几千米宽的光斑。

> **注意。** 直径用 $2.44$，是半角中 $1.22$ 的两倍。`,
  ),
  beamCases,
  ([en, zh, lam, d, L]) => {
    const D = (2.44 * lam * 1e-9 * L) / d;
    return {
      prompt: t(
        `The beam of ${en} has wavelength $${lam}\\ \\mathrm{nm}$ and leaves an aperture $${sh(d)}\\ \\mathrm{m}$ wide. Ignoring the air, how wide is its spot $${sh(L)}\\ \\mathrm{m}$ away?`,
        `${zh}的光束波长为 $${lam}\\ \\mathrm{nm}$，从 $${sh(d)}\\ \\mathrm{m}$ 宽的孔射出。忽略空气的影响，在 $${sh(L)}\\ \\mathrm{m}$ 外光斑有多宽？`,
      ),
      answer: D,
      unit: "m",
      mistakes: [
        miss(D / 2, "That is the radius; the diameter uses 2.44.", "那是半径；直径用 2.44。"),
        miss(D / 2.44, "Include the factor 2.44 for a circular aperture.", "要包括圆孔的因子 2.44。"),
        miss(D * 1e3, "Convert nm to m: 1 nm = 10⁻⁹ m.", "要把 nm 换算成 m：1 nm = 10⁻⁹ m。"),
      ],
      reason: t(
        `$$D = 2.44 \\times \\frac{${sh(lam * 1e-9)} \\times ${sh(L)}}{${sh(d)}} \\approx ${qv(D, "m")}.$$`,
        `$$D = 2.44 \\times \\frac{${sh(lam * 1e-9)} \\times ${sh(L)}}{${sh(d)}} \\approx ${qv(D, "m")}.$$`,
      ),
      check: t(
        `A wider aperture gives a narrower spread: the beam's half-angle is only $${sh((1.22 * lam * 1e-9) / d)}\\ \\mathrm{rad}$. ✓`,
        `孔越宽，扩展越小：光束的半角只有 $${sh((1.22 * lam * 1e-9) / d)}\\ \\mathrm{rad}$。✓`,
      ),
    };
  },
);

/** coherenceOfLaserLight teaches the coherence and spread of laser light: coherence length from a linewidth or a spectral width, and the diffraction spread of a beam. */
export const coherenceOfLaserLight: TopicDef = {
  id: "coherence-of-laser-light",
  title: t("Coherence of Laser Light", "激光的相干性"),
  summary: t(
    "Measure how orderly light is: the coherence length c/Δf from a linewidth, λ²/Δλ from a spectral width, and the spot 2.44λL/d that a beam spreads to by diffraction.",
    "衡量光的有序程度：由线宽求相干长度 c/Δf，由谱宽求 λ²/Δλ，以及光束因衍射扩展成的光斑 2.44λL/d。",
  ),
  strand: "modern",
  prerequisites: ["lasers-and-stimulated-emission"],
  encompasses: [],
  intro: t(
    `A light bulb and a laser may give the same power, yet only the laser can make a hologram, measure distances to a fraction of a wavelength, or reach the Moon as a narrow beam.

The difference is coherence. A laser's waves keep in step for metres or kilometres, and its beam spreads only as much as diffraction forces. A lamp's waves fall out of step within micrometres.

In this lesson you compute coherence lengths from linewidths and spectral widths, and how wide a laser beam grows over a distance.`,
    `灯泡和激光器可能功率相同，但只有激光能制作全息图、以几分之一波长的精度测距，或以细光束到达月球。

区别在于相干性。激光的波在几米甚至几千米内保持同步，光束只按衍射所要求的那样扩展。普通灯的波在几微米内就失去同步。

这节课由线宽和谱宽计算相干长度，并计算激光束经过一段距离后变得多宽。`,
  ),
  knowledgePoints: [cohLengthKP, spectralKP, beamKP],
};

// Molecular vibrations

/** muOf is the reduced mass m₁m₂/(m₁ + m₂) of two atoms. */
const muOf = (m1: number, m2: number): number => (m1 * m2) / (m1 + m2);

/** bonds are a molecule as LaTeX, its force constant in N/m and its atoms' masses in u. */
const bonds: readonly (readonly [string, number, number, number])[] = [
  ["\\mathrm{H^{35}Cl}", 516, 1.008, 34.97],
  ["\\mathrm{^{12}C^{16}O}", 1902, 12, 15.995],
  ["\\mathrm{H_2}", 575, 1.008, 1.008],
  ["\\mathrm{^{14}N_2}", 2294, 14.003, 14.003],
  ["\\mathrm{^{16}O_2}", 1177, 15.995, 15.995],
  ["\\mathrm{^{14}N^{16}O}", 1595, 14.003, 15.995],
  ["\\mathrm{H^{19}F}", 966, 1.008, 18.998],
  ["\\mathrm{H^{79}Br}", 412, 1.008, 78.918],
  ["\\mathrm{H^{127}I}", 314, 1.008, 126.904],
  ["\\mathrm{^{35}Cl_2}", 323, 34.969, 34.969],
  ["\\mathrm{^{23}Na^{35}Cl}", 109, 22.99, 34.969],
  ["\\mathrm{^{7}Li^{1}H}", 103, 7.016, 1.008],
];

const vibIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `The bond between two atoms acts like a spring of force constant $k$. The atoms vibrate about their centre of mass as one particle of **reduced mass** $\\mu = \\frac{m_1m_2}{m_1 + m_2}$, at frequency

$$f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{\\mu}},$$

with $1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$. Quantum mechanics gives the levels of an oscillator, $E_n = \\left(n + \\frac{1}{2}\\right)hf$, and photons absorbed or emitted change $n$ by one, so molecules absorb infrared light of frequency $f$. This is how infrared spectroscopy identifies molecules and why carbon dioxide and water vapour warm the Earth.

${enExtra}`,
    `两个原子之间的化学键像劲度系数为 $k$ 的弹簧。两个原子绕质心振动，相当于一个**约化质量**为 $\\mu = \\frac{m_1m_2}{m_1 + m_2}$ 的粒子，频率为

$$f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{\\mu}},$$

其中 $1\\ \\mathrm{u} = 1.6605 \\times 10^{-27}\\ \\mathrm{kg}$。量子力学给出振子的能级 $E_n = \\left(n + \\frac{1}{2}\\right)hf$，吸收或发射的光子使 $n$ 改变 1，所以分子吸收频率为 $f$ 的红外光。红外光谱就是这样识别分子的，二氧化碳和水蒸气也因此使地球变暖。

${zhExtra}`,
  );

const vibFreqKP = quantityKP(
  "vibration-frequency-of-a-bond",
  t("The vibration frequency of a bond", "化学键的振动频率"),
  vibIntro(
    `> **Watch out.** Use the reduced mass, not either atom's mass, and divide by $2\\pi$ to turn $\\sqrt{k/\\mu}$ into a frequency.`,
    `> **注意。** 要用约化质量，不是任一原子的质量；还要除以 $2\\pi$，把 $\\sqrt{k/\\mu}$ 变为频率。`,
  ),
  bonds,
  ([name, k, m1, m2]) => {
    const mu = muOf(m1, m2) * U;
    const f = Math.sqrt(k / mu) / (2 * Math.PI) / 1e12;
    return {
      prompt: t(
        `The bond of $${name}$ has force constant $${k}\\ \\mathrm{N/m}$, and its atoms have masses $${m1}\\ \\mathrm{u}$ and $${m2}\\ \\mathrm{u}$. At what frequency does it vibrate?`,
        `$${name}$ 的化学键劲度系数为 $${k}\\ \\mathrm{N/m}$，两个原子的质量为 $${m1}\\ \\mathrm{u}$ 和 $${m2}\\ \\mathrm{u}$。它的振动频率是多少？`,
      ),
      answer: f,
      unit: "THz",
      mistakes: [
        miss(f * 2 * Math.PI, "√(k/μ) is the angular frequency; divide by 2π.", "√(k/μ) 是角频率；要除以 2π。"),
        miss(
          Math.sqrt(k / (Math.min(m1, m2) * U)) / (2 * Math.PI) / 1e12,
          "Use the reduced mass, not one atom's mass.",
          "要用约化质量，不是一个原子的质量。",
        ),
        miss(
          Math.sqrt(k / ((m1 + m2) * U)) / (2 * Math.PI) / 1e12,
          "The reduced mass is m₁m₂/(m₁ + m₂), not the sum.",
          "约化质量是 m₁m₂/(m₁ + m₂)，不是总和。",
        ),
      ],
      reason: t(
        `$\\mu = \\frac{${m1} \\times ${m2}}{${m1} + ${m2}}\\ \\mathrm{u} \\approx ${sh(muOf(m1, m2), 4)}\\ \\mathrm{u} = ${sh(mu)}\\ \\mathrm{kg}$, so

$$f = \\frac{1}{2\\pi}\\sqrt{\\frac{${k}}{${sh(mu)}}} \\approx ${sh(f * 1e12)}\\ \\mathrm{Hz} = ${qv(f, "THz")}.$$`,
        `$\\mu = \\frac{${m1} \\times ${m2}}{${m1} + ${m2}}\\ \\mathrm{u} \\approx ${sh(muOf(m1, m2), 4)}\\ \\mathrm{u} = ${sh(mu)}\\ \\mathrm{kg}$，所以

$$f = \\frac{1}{2\\pi}\\sqrt{\\frac{${k}}{${sh(mu)}}} \\approx ${sh(f * 1e12)}\\ \\mathrm{Hz} = ${qv(f, "THz")}.$$`,
      ),
      check: t(
        `The matching wavelength $c/f \\approx ${sh((3e8 / (f * 1e12)) * 1e6)}\\ \\mathrm{\\mu m}$ lies in the infrared. ✓`,
        `对应的波长 $c/f \\approx ${sh((3e8 / (f * 1e12)) * 1e6)}\\ \\mathrm{\\mu m}$ 在红外区。✓`,
      ),
    };
  },
);

/** isotopologues are two forms of a molecule as LaTeX, the first's frequency in THz, and each form's atomic masses in u. */
const isotopologues: readonly (readonly [string, string, number, number, number, number, number])[] = [
  ["\\mathrm{H^{35}Cl}", "\\mathrm{D^{35}Cl}", 86.6, 1.008, 34.969, 2.014, 34.969],
  ["\\mathrm{H^{35}Cl}", "\\mathrm{H^{37}Cl}", 86.6, 1.008, 34.969, 1.008, 36.966],
  ["\\mathrm{H_2}", "\\mathrm{D_2}", 124.6, 1.008, 1.008, 2.014, 2.014],
  ["\\mathrm{H_2}", "\\mathrm{HD}", 124.6, 1.008, 1.008, 1.008, 2.014],
  ["\\mathrm{^{12}C^{16}O}", "\\mathrm{^{13}C^{16}O}", 64.2, 12, 15.995, 13.003, 15.995],
  ["\\mathrm{^{12}C^{16}O}", "\\mathrm{^{12}C^{18}O}", 64.2, 12, 15.995, 12, 17.999],
  ["\\mathrm{H^{19}F}", "\\mathrm{D^{19}F}", 118.8, 1.008, 18.998, 2.014, 18.998],
  ["\\mathrm{H^{79}Br}", "\\mathrm{D^{79}Br}", 76.7, 1.008, 78.918, 2.014, 78.918],
  ["\\mathrm{^{14}N_2}", "\\mathrm{^{15}N_2}", 70.7, 14.003, 14.003, 15, 15],
  ["\\mathrm{^{16}O_2}", "\\mathrm{^{18}O_2}", 47.4, 15.995, 15.995, 17.999, 17.999],
  ["\\mathrm{^{1}H^{127}I}", "\\mathrm{^{2}H^{127}I}", 69.2, 1.008, 126.904, 2.014, 126.904],
  ["\\mathrm{^{7}Li^{1}H}", "\\mathrm{^{7}Li^{2}H}", 42.1, 7.016, 1.008, 7.016, 2.014],
];

const isoKP = quantityKP(
  "isotope-shift-of-a-vibration",
  t("The isotope shift of a vibration", "振动的同位素位移"),
  vibIntro(
    `Swapping an atom for another isotope leaves the bond, and so $k$, unchanged; only $\\mu$ changes. The frequencies therefore compare as

$$\\frac{f_2}{f_1} = \\sqrt{\\frac{\\mu_1}{\\mu_2}}.$$

Replacing hydrogen by deuterium lowers a frequency by nearly $\\sqrt{2}$, a shift chemists use to label molecules.

> **Watch out.** Compare reduced masses, not the masses of the swapped atoms, and take the square root.`,
    `把一个原子换成它的另一种同位素，化学键以及 $k$ 都不变；只有 $\\mu$ 改变。所以频率之比为

$$\\frac{f_2}{f_1} = \\sqrt{\\frac{\\mu_1}{\\mu_2}}.$$

把氢换成氘使频率降低将近 $\\sqrt{2}$ 倍，化学家用这种位移来标记分子。

> **注意。** 比较的是约化质量，不是被替换的原子的质量；还要开平方。`,
  ),
  isotopologues,
  ([a, b, f1, a1, a2, b1, b2]) => {
    const mu1 = muOf(a1, a2);
    const mu2 = muOf(b1, b2);
    const f2 = f1 * Math.sqrt(mu1 / mu2);
    const swapped = a1 !== b1 ? [a1, b1] : [a2, b2];
    return {
      prompt: t(
        `$${a}$ (atomic masses $${a1}$ and $${a2}\\ \\mathrm{u}$) vibrates at $${f1}\\ \\mathrm{THz}$. Taking the same force constant, at what frequency does $${b}$ (atomic masses $${b1}$ and $${b2}\\ \\mathrm{u}$) vibrate?`,
        `$${a}$（原子质量 $${a1}$ 和 $${a2}\\ \\mathrm{u}$）以 $${f1}\\ \\mathrm{THz}$ 振动。取同样的劲度系数，$${b}$（原子质量 $${b1}$ 和 $${b2}\\ \\mathrm{u}$）的振动频率是多少？`,
      ),
      answer: f2,
      unit: "THz",
      mistakes: [
        miss((f1 * mu1) / mu2, "Take the square root of the ratio of reduced masses.", "约化质量之比要开平方。"),
        miss(f1 * Math.sqrt(mu2 / mu1), "The heavier molecule vibrates more slowly.", "较重的分子振动得较慢。"),
        miss(
          f1 * Math.sqrt((swapped[0] ?? 1) / (swapped[1] ?? 1)),
          "Compare the reduced masses, not the masses of the swapped atoms.",
          "要比较约化质量，不是被替换原子的质量。",
        ),
      ],
      reason: t(
        `$\\mu_1 \\approx ${sh(mu1, 5)}\\ \\mathrm{u}$ and $\\mu_2 \\approx ${sh(mu2, 5)}\\ \\mathrm{u}$, so

$$f_2 = ${f1} \\times \\sqrt{\\frac{${sh(mu1, 5)}}{${sh(mu2, 5)}}} \\approx ${qv(f2, "THz")}.$$`,
        `$\\mu_1 \\approx ${sh(mu1, 5)}\\ \\mathrm{u}$，$\\mu_2 \\approx ${sh(mu2, 5)}\\ \\mathrm{u}$，所以

$$f_2 = ${f1} \\times \\sqrt{\\frac{${sh(mu1, 5)}}{${sh(mu2, 5)}}} \\approx ${qv(f2, "THz")}.$$`,
      ),
      check: t(`Lower than $${f1}\\ \\mathrm{THz}$, since $\\mu_2 > \\mu_1$. ✓`, `低于 $${f1}\\ \\mathrm{THz}$，因为 $\\mu_2 > \\mu_1$。✓`),
    };
  },
);

/** rovibCases are a molecule as LaTeX, hf and B in meV, the branch, and J. */
const rovibCases: readonly (readonly [string, number, number, "R" | "P", number])[] = [
  ["\\mathrm{HCl}", 357.8, 1.313, "R", 0],
  ["\\mathrm{HCl}", 357.8, 1.313, "R", 3],
  ["\\mathrm{HCl}", 357.8, 1.313, "P", 1],
  ["\\mathrm{HCl}", 357.8, 1.313, "P", 4],
  ["\\mathrm{CO}", 265.7, 0.2393, "R", 5],
  ["\\mathrm{CO}", 265.7, 0.2393, "P", 10],
  ["\\mathrm{HBr}", 317.3, 1.049, "R", 2],
  ["\\mathrm{HBr}", 317.3, 1.049, "P", 3],
  ["\\mathrm{HF}", 491.2, 2.549, "R", 1],
  ["\\mathrm{HF}", 491.2, 2.549, "P", 2],
  ["\\mathrm{CO}", 265.7, 0.2393, "R", 20],
  ["\\mathrm{HCl}", 357.8, 1.313, "R", 7],
];

const rovibKP = quantityKP(
  "lines-of-a-vibration-rotation-band",
  t("Lines of a vibration–rotation band", "振转谱带的谱线"),
  vibIntro(
    `A molecule also rotates, with levels $E_J = BJ(J + 1)$. When a photon raises $n$ by one, $J$ must change by one too. Going up, $J \\to J + 1$, gives the **R branch**; going down, $J \\to J - 1$, the **P branch**:

$$E_{\\mathrm{R}}(J) = hf + 2B(J + 1),\\qquad E_{\\mathrm{P}}(J) = hf - 2BJ,$$

where $J$ is the rotational number of the lower state. Lines are spaced $2B$ apart, with a gap of $4B$ at $hf$ where no line appears, since $J$ cannot stay the same.

> **Watch out.** R adds $2B(J + 1)$, P subtracts $2BJ$; they are not mirror images about $hf$.`,
    `分子还会转动，能级为 $E_J = BJ(J + 1)$。光子使 $n$ 增加 1 时，$J$ 也必须改变 1。$J \\to J + 1$ 得到 **R 支**；$J \\to J - 1$ 得到 **P 支**：

$$E_{\\mathrm{R}}(J) = hf + 2B(J + 1),\\qquad E_{\\mathrm{P}}(J) = hf - 2BJ,$$

其中 $J$ 是下态的转动量子数。谱线间隔 $2B$，在 $hf$ 处有宽 $4B$ 的空缺，没有谱线，因为 $J$ 不能不变。

> **注意。** R 支加 $2B(J + 1)$，P 支减 $2BJ$；它们并不关于 $hf$ 对称。`,
  ),
  rovibCases,
  ([name, hf, B, br, J]) => {
    const E = br === "R" ? hf + 2 * B * (J + 1) : hf - 2 * B * J;
    return {
      prompt: t(
        `For $${name}$, $hf = ${hf}\\ \\mathrm{meV}$ and $B = ${B}\\ \\mathrm{meV}$. What photon energy does the ${br} branch line from $J = ${J}$ of the lower state have?`,
        `对于 $${name}$，$hf = ${hf}\\ \\mathrm{meV}$，$B = ${B}\\ \\mathrm{meV}$。从下态 $J = ${J}$ 出发的 ${br} 支谱线光子能量是多少？`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss(
          br === "R" ? hf + 2 * B * J : hf - 2 * B * (J + 1),
          br === "R" ? "In the R branch J rises to J + 1: add 2B(J + 1)." : "In the P branch J falls to J − 1: subtract 2BJ.",
          br === "R" ? "R 支中 J 升到 J + 1：加 2B(J + 1)。" : "P 支中 J 降到 J − 1：减 2BJ。",
        ),
        miss(
          br === "R" ? hf - 2 * B * (J + 1) : hf + 2 * B * J,
          br === "R" ? "The R branch lies above hf." : "The P branch lies below hf.",
          br === "R" ? "R 支在 hf 之上。" : "P 支在 hf 之下。",
        ),
        miss(
          br === "R" ? hf + B * (J + 1) : hf - B * J,
          "Rotational levels differ by 2B(J + 1) between J and J + 1.",
          "J 与 J + 1 之间的转动能级差是 2B(J + 1)。",
        ),
      ],
      reason: t(
        br === "R"
          ? `$$E = hf + 2B(J + 1) = ${hf} + 2 \\times ${B} \\times ${J + 1} = ${qv(E, "meV")}.$$`
          : `$$E = hf - 2BJ = ${hf} - 2 \\times ${B} \\times ${J} = ${qv(E, "meV")}.$$`,
        br === "R"
          ? `$$E = hf + 2B(J + 1) = ${hf} + 2 \\times ${B} \\times ${J + 1} = ${qv(E, "meV")}.$$`
          : `$$E = hf - 2BJ = ${hf} - 2 \\times ${B} \\times ${J} = ${qv(E, "meV")}.$$`,
      ),
      check: t(
        `${br === "R" ? "Above" : "Below"} $hf$, as the ${br} branch should be; the photon's wavelength is $1240/${sh(E)} \\approx ${sh(1240 / E, 4)}\\ \\mathrm{\\mu m}$, in the infrared. ✓`,
        `位于 $hf$ ${br === "R" ? "之上" : "之下"}，正如 ${br} 支应有的那样；光子波长为 $1240/${sh(E)} \\approx ${sh(1240 / E, 4)}\\ \\mathrm{\\mu m}$，在红外区。✓`,
      ),
    };
  },
);

/** molecularVibrations teaches the vibrations of diatomic molecules: the frequency from the force constant, the isotope shift, and the lines of a vibration–rotation band. */
export const molecularVibrations: TopicDef = {
  id: "molecular-vibrations",
  title: t("Molecular Vibrations", "分子的振动"),
  summary: t(
    "Treat a chemical bond as a quantum spring: the frequency (1/2π)√(k/μ) from the force constant, the shift √(μ₁/μ₂) when an atom changes isotope, and the R and P lines hf + 2B(J + 1) and hf − 2BJ of a vibration–rotation band.",
    "把化学键当作量子弹簧：由劲度系数求频率 (1/2π)√(k/μ)、原子换成同位素时的位移 √(μ₁/μ₂)，以及振转谱带的 R 线和 P 线 hf + 2B(J + 1) 与 hf − 2BJ。",
  ),
  strand: "modern",
  prerequisites: ["molecular-bonds-and-rotational-spectra"],
  encompasses: [],
  intro: t(
    `Shine infrared light through a gas of hydrogen chloride and it absorbs not one line but a comb of them, evenly spaced on either side of a gap.

The comb comes from two motions at once. The bond stretches like a spring, giving the quantum oscillator's evenly spaced levels, and the molecule spins, adding the rotational levels. Each line is one jump of both.

In this lesson you compute a bond's vibration frequency, how it shifts with isotopes, and where the lines of the comb fall.`,
    `让红外光穿过氯化氢气体，它吸收的不是一条谱线，而是一排谱线，在一个空缺的两侧等距排列。

这排谱线来自同时进行的两种运动。化学键像弹簧一样伸缩，给出量子振子等距的能级；分子又在转动，加上转动能级。每条谱线是两者同时的一次跃迁。

这节课计算化学键的振动频率、它随同位素的位移，以及这排谱线的位置。`,
  ),
  knowledgePoints: [vibFreqKP, isoKP, rovibKP],
};

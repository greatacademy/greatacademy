import type { KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import { withCheck } from "./sound.ts";

/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
const sh = (x: number, digits = 3): string => show(num(x), digits);
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);
const rad = (deg: number): number => (deg * Math.PI) / 180;
const deg = (r: number): number => (r * 180) / Math.PI;

/** HC is hc in eV·nm, which is also keV·pm. */
const HC = 1239.84;
/** ME is the electron's rest energy in keV. */
const ME = 510.999;
/** PC_PER_TM is the momentum p·c in MeV of a singly charged particle on a circle of 1 m in 1 T. */
const PC_PER_TM = 299.792;
/** T_SUN is the Sun's surface temperature in K. */
const T_SUN = 5772;
/** L_SUN is the Sun's luminosity in W. */
const L_SUN = 3.828e26;
/** LY is a light-year in m. */
const LY = 9.461e15;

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
    return quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(kept.length > 0 && { mistakes: kept.map((m) => ({ value: num(m.x), why: m.why })) }),
      solution: withCheck(w.reason, w.check),
    });
  },
});

// Relativistic collisions and decays

const pairCases: readonly (readonly [number, number, number])[] = [
  [100, 100, 90],
  [200, 50, 60],
  [80, 80, 180],
  [500, 20, 120],
  [150, 150, 45],
  [300, 100, 90],
  [60, 90, 150],
  [1000, 10, 90],
  [250, 250, 30],
  [400, 40, 60],
  [120, 30, 180],
  [700, 70, 20],
];

const invariantKP = quantityKP(
  "invariant-mass-of-two-photons",
  t("The invariant mass of two photons", "两个光子的不变质量"),
  t(
    `For any system of particles the combination

$$(Mc^2)^2 = E_{\\text{tot}}^2 - (p_{\\text{tot}}c)^2$$

has the same value in every frame; $M$ is the **invariant mass**, the mass of a particle that could decay into the system. For two photons of energies $E_1$ and $E_2$ with an angle $\\theta$ between them, $p_1c = E_1$ and $p_2c = E_2$, so

$$Mc^2 = \\sqrt{2E_1E_2(1 - \\cos\\theta)}.$$

Physicists find short-lived particles, such as the $\\pi^0$ and the Higgs boson, this way.

> **Watch out.** The invariant mass is not the total energy $E_1 + E_2$: the momenta must be subtracted as vectors. Two photons moving the same way have zero invariant mass.`,
    `对任何粒子系统，组合

$$(Mc^2)^2 = E_{\\text{tot}}^2 - (p_{\\text{tot}}c)^2$$

在所有参考系中都相同；$M$ 是**不变质量**，即能衰变成该系统的粒子的质量。对夹角为 $\\theta$、能量为 $E_1$ 与 $E_2$ 的两个光子，$p_1c = E_1$，$p_2c = E_2$，所以

$$Mc^2 = \\sqrt{2E_1E_2(1 - \\cos\\theta)}。$$

物理学家就是这样找到 $\\pi^0$、希格斯玻色子等短寿命粒子的。

> **注意。** 不变质量不是总能量 $E_1 + E_2$：动量要按矢量相减。同向运动的两个光子不变质量为零。`,
  ),
  pairCases,
  ([E1, E2, th]) => {
    const M = Math.sqrt(2 * E1 * E2 * (1 - Math.cos(rad(th))));
    return {
      prompt: t(
        `A detector records two photons of $${E1}\\ \\mathrm{MeV}$ and $${E2}\\ \\mathrm{MeV}$ with an angle of $${th}°$ between their directions. If they came from the decay of one particle, what was its rest energy $Mc^2$?`,
        `探测器记录到能量为 $${E1}\\ \\mathrm{MeV}$ 和 $${E2}\\ \\mathrm{MeV}$ 的两个光子，它们的方向夹角为 $${th}°$。如果它们来自同一个粒子的衰变，该粒子的静能 $Mc^2$ 是多少？`,
      ),
      answer: M,
      unit: "MeV",
      mistakes: [
        miss(
          E1 + E2,
          "The total energy also includes the motion of the parent; subtract the momentum.",
          "总能量中还包含母粒子的运动；要减去动量。",
        ),
        miss(
          Math.sqrt(E1 * E2 * (1 - Math.cos(rad(th)))),
          "(Mc²)² = 2E₁E₂(1 − cos θ): the factor 2 is missing.",
          "(Mc²)² = 2E₁E₂(1 − cos θ)：漏了因子 2。",
        ),
        miss(
          Math.sqrt(2 * E1 * E2 * (1 + Math.cos(rad(th)))),
          "The momenta add as vectors: p² = p₁² + p₂² + 2p₁p₂cos θ, giving 1 − cos θ.",
          "动量按矢量相加：p² = p₁² + p₂² + 2p₁p₂cos θ，得到 1 − cos θ。",
        ),
      ],
      reason: t(
        `$(Mc^2)^2 = 2 \\times ${E1} \\times ${E2} \\times (1 - \\cos ${th}°) = ${sh(M * M)}\\ \\mathrm{MeV^2}$, so $Mc^2 = ${qv(M, "MeV")}$.`,
        `$(Mc^2)^2 = 2 \\times ${E1} \\times ${E2} \\times (1 - \\cos ${th}°) = ${sh(M * M)}\\ \\mathrm{MeV^2}$，所以 $Mc^2 = ${qv(M, "MeV")}$。`,
      ),
      check: t(
        `The total momentum is $pc = \\sqrt{${E1}^2 + ${E2}^2 + 2 \\times ${E1} \\times ${E2}\\cos ${th}°} = ${sh(Math.sqrt(E1 ** 2 + E2 ** 2 + 2 * E1 * E2 * Math.cos(rad(th))))}\\ \\mathrm{MeV}$, and $\\sqrt{${E1 + E2}^2 - ${sh(Math.sqrt(E1 ** 2 + E2 ** 2 + 2 * E1 * E2 * Math.cos(rad(th))))}^2} = ${sh(M)}$, no more than $E_1 + E_2$. ✓`,
        `总动量为 $pc = \\sqrt{${E1}^2 + ${E2}^2 + 2 \\times ${E1} \\times ${E2}\\cos ${th}°} = ${sh(Math.sqrt(E1 ** 2 + E2 ** 2 + 2 * E1 * E2 * Math.cos(rad(th))))}\\ \\mathrm{MeV}$，$\\sqrt{${E1 + E2}^2 - ${sh(Math.sqrt(E1 ** 2 + E2 ** 2 + 2 * E1 * E2 * Math.cos(rad(th))))}^2} = ${sh(M)}$，不超过 $E_1 + E_2$。✓`,
      ),
    };
  },
);

/** Reaction is a reaction on a target at rest: its equation, the incident and target rest energies, and the sum of the products' rest energies, in MeV. */
interface Reaction {
  readonly eq: string;
  readonly m1: number;
  readonly m2: number;
  readonly out: number;
}

const MP = 938.272;
const MN = 939.565;
const MPI = 139.57;
const MPI0 = 134.977;
const ME_MEV = 0.511;

const reactions: readonly Reaction[] = [
  { eq: "p + p \\to p + p + \\pi^0", m1: MP, m2: MP, out: 2 * MP + MPI0 },
  { eq: "p + p \\to p + p + p + \\bar p", m1: MP, m2: MP, out: 4 * MP },
  { eq: "\\gamma + p \\to p + \\pi^0", m1: 0, m2: MP, out: MP + MPI0 },
  { eq: "\\gamma + e^- \\to e^- + e^- + e^+", m1: 0, m2: ME_MEV, out: 3 * ME_MEV },
  { eq: "\\gamma + p \\to n + \\pi^+", m1: 0, m2: MP, out: MN + MPI },
  { eq: "\\pi^- + p \\to K^0 + \\Lambda", m1: MPI, m2: MP, out: 497.611 + 1115.683 },
  { eq: "p + p \\to p + n + \\pi^+", m1: MP, m2: MP, out: MP + MN + MPI },
  { eq: "\\gamma + p \\to p + \\eta", m1: 0, m2: MP, out: MP + 547.862 },
  { eq: "p + p \\to d + \\pi^+", m1: MP, m2: MP, out: 1875.613 + MPI },
  { eq: "\\gamma + n \\to p + \\pi^-", m1: 0, m2: MN, out: MP + MPI },
  { eq: "e^+ + e^- \\to \\mu^+ + \\mu^-", m1: ME_MEV, m2: ME_MEV, out: 2 * 105.658 },
  { eq: "\\gamma + p \\to p + \\pi^+ + \\pi^-", m1: 0, m2: MP, out: MP + 2 * MPI },
];

const thresholdKP = quantityKP(
  "threshold-energy-of-a-reaction",
  t("The threshold energy of a reaction", "反应的阈能"),
  t(
    `A beam particle of rest energy $m_1c^2$ strikes a target $m_2$ at rest. The products can just be made when, in the centre-of-momentum frame, they are all at rest, so the invariant mass of the system must reach the sum $\\sum m_f$ of their masses. Working out $E^2 - (pc)^2$ in the lab frame gives the **threshold kinetic energy**

$$K_{\\text{th}} = \\frac{\\left(\\sum m_f\\right)^2 - (m_1 + m_2)^2}{2m_2}\\,c^2.$$

> **Watch out.** The threshold is more than the energy $Q = (\\sum m_f - m_1 - m_2)c^2$ that turns into mass, because momentum must be conserved and the products must still move in the lab. Divide by twice the **target** mass.`,
    `静能为 $m_1c^2$ 的入射粒子打在静止的靶粒子 $m_2$ 上。在质心系中所有产物都静止时，产物恰好能产生，所以系统的不变质量必须达到产物质量之和 $\\sum m_f$。在实验室系中计算 $E^2 - (pc)^2$，得到**阈动能**

$$K_{\\text{th}} = \\frac{\\left(\\sum m_f\\right)^2 - (m_1 + m_2)^2}{2m_2}\\,c^2。$$

> **注意。** 阈能大于转化为质量的能量 $Q = (\\sum m_f - m_1 - m_2)c^2$，因为动量必须守恒，产物在实验室中仍要运动。分母是**靶**粒子质量的两倍。`,
  ),
  reactions,
  (r) => {
    const K = (r.out ** 2 - (r.m1 + r.m2) ** 2) / (2 * r.m2);
    const Q = r.out - r.m1 - r.m2;
    return {
      prompt: t(
        `What is the least kinetic energy of the first particle for the reaction $${r.eq}$ on a target at rest? The rest energies are $m_p c^2 = 938.27$, $m_n c^2 = 939.57$, $m_{\\pi^\\pm}c^2 = 139.57$, $m_{\\pi^0}c^2 = 134.98$, $m_e c^2 = 0.511$, $m_\\mu c^2 = 105.66$, $m_\\eta c^2 = 547.86$, $m_K c^2 = 497.61$, $m_\\Lambda c^2 = 1115.68$ and $m_d c^2 = 1875.61\\ \\mathrm{MeV}$.`,
        `对反应 $${r.eq}$，靶粒子静止，第一个粒子的最小动能是多少？静能取 $m_p c^2 = 938.27$、$m_n c^2 = 939.57$、$m_{\\pi^\\pm}c^2 = 139.57$、$m_{\\pi^0}c^2 = 134.98$、$m_e c^2 = 0.511$、$m_\\mu c^2 = 105.66$、$m_\\eta c^2 = 547.86$、$m_K c^2 = 497.61$、$m_\\Lambda c^2 = 1115.68$、$m_d c^2 = 1875.61\\ \\mathrm{MeV}$。`,
      ),
      answer: K,
      unit: "MeV",
      mistakes: [
        miss(Q, "Q alone is not enough: the products must keep the incoming momentum.", "只有 Q 不够：产物必须带走入射的动量。"),
        miss(
          K + r.m1,
          "That is the total energy of the beam particle; subtract its rest energy.",
          "这是入射粒子的总能量；要减去它的静能。",
        ),
        miss((r.out ** 2 - (r.m1 + r.m2) ** 2) / r.m2, "The denominator is 2m₂c².", "分母是 2m₂c²。"),
      ],
      reason: t(
        `$\\sum m_f c^2 = ${sh(r.out, 5)}\\ \\mathrm{MeV}$ and $(m_1 + m_2)c^2 = ${sh(r.m1 + r.m2, 5)}\\ \\mathrm{MeV}$, so $K_{\\text{th}} = (${sh(r.out, 5)}^2 - ${sh(r.m1 + r.m2, 5)}^2)/(2 \\times ${sh(r.m2, 5)}) = ${qv(K, "MeV")}$.`,
        `$\\sum m_f c^2 = ${sh(r.out, 5)}\\ \\mathrm{MeV}$，$(m_1 + m_2)c^2 = ${sh(r.m1 + r.m2, 5)}\\ \\mathrm{MeV}$，所以 $K_{\\text{th}} = (${sh(r.out, 5)}^2 - ${sh(r.m1 + r.m2, 5)}^2)/(2 \\times ${sh(r.m2, 5)}) = ${qv(K, "MeV")}$。`,
      ),
      check: t(
        `The threshold exceeds $Q = ${sh(Q)}\\ \\mathrm{MeV}$, as it must: the factor $(\\sum m_f + m_1 + m_2)/2m_2 = ${sh((r.out + r.m1 + r.m2) / (2 * r.m2))}$ times $Q$ gives $${sh(Q * ((r.out + r.m1 + r.m2) / (2 * r.m2)))}$. ✓`,
        `阈能大于 $Q = ${sh(Q)}\\ \\mathrm{MeV}$，正应如此：$Q$ 乘以因子 $(\\sum m_f + m_1 + m_2)/2m_2 = ${sh((r.out + r.m1 + r.m2) / (2 * r.m2))}$ 得 $${sh(Q * ((r.out + r.m1 + r.m2) / (2 * r.m2)))}$。✓`,
      ),
    };
  },
);

/** Decay is a two-body decay at rest: its equation and the rest energies of the parent and the two products, in MeV. */
interface Decay {
  readonly eq: string;
  readonly M: number;
  readonly m1: number;
  readonly m2: number;
}

const decays: readonly Decay[] = [
  { eq: "\\pi^+ \\to \\mu^+ + \\nu_\\mu", M: 139.57, m1: 105.66, m2: 0 },
  { eq: "K^+ \\to \\mu^+ + \\nu_\\mu", M: 493.68, m1: 105.66, m2: 0 },
  { eq: "K^+ \\to \\pi^+ + \\pi^0", M: 493.68, m1: 139.57, m2: 134.98 },
  { eq: "\\Lambda \\to p + \\pi^-", M: 1115.68, m1: 938.27, m2: 139.57 },
  { eq: "K^0 \\to \\pi^+ + \\pi^-", M: 497.61, m1: 139.57, m2: 139.57 },
  { eq: "\\Sigma^+ \\to p + \\pi^0", M: 1189.37, m1: 938.27, m2: 134.98 },
  { eq: "\\Xi^- \\to \\Lambda + \\pi^-", M: 1321.71, m1: 1115.68, m2: 139.57 },
  { eq: "D^0 \\to K^- + \\pi^+", M: 1864.84, m1: 493.68, m2: 139.57 },
  { eq: "J/\\psi \\to \\mu^+ + \\mu^-", M: 3096.9, m1: 105.66, m2: 105.66 },
  { eq: "\\phi \\to K^+ + K^-", M: 1019.46, m1: 493.68, m2: 493.68 },
  { eq: "\\Omega^- \\to \\Lambda + K^-", M: 1672.45, m1: 1115.68, m2: 493.68 },
  { eq: "\\pi^- \\to e^- + \\bar\\nu_e", M: 139.57, m1: 0.511, m2: 0 },
];

const decayKP = quantityKP(
  "two-body-decay-at-rest",
  t("A two-body decay at rest", "静止粒子的两体衰变"),
  t(
    `A particle of mass $M$ at rest decays into two particles $m_1$ and $m_2$. They fly apart with equal and opposite momenta, and their energies add up to $Mc^2$. Solving the two conditions gives

$$E_1 = \\frac{M^2 + m_1^2 - m_2^2}{2M}\\,c^2, \\qquad K_1 = E_1 - m_1c^2.$$

The energies are fixed: a two-body decay always gives the same line in the spectrum. A spread of energies, as in beta decay, shows that a third, unseen particle is there.

> **Watch out.** The energy released, $Q = (M - m_1 - m_2)c^2$, is not shared equally: the lighter particle takes more. Answer with the kinetic energy $K_1$, not the total $E_1$.`,
    `静止的质量为 $M$ 的粒子衰变为 $m_1$ 与 $m_2$ 两个粒子。它们以大小相等、方向相反的动量分开，能量之和为 $Mc^2$。由这两个条件解得

$$E_1 = \\frac{M^2 + m_1^2 - m_2^2}{2M}\\,c^2, \\qquad K_1 = E_1 - m_1c^2。$$

能量是确定的：两体衰变总在能谱上给出同一条谱线。如果能量是弥散的，就像β衰变那样，说明还有第三个看不见的粒子。

> **注意。** 释放的能量 $Q = (M - m_1 - m_2)c^2$ 并非平分：较轻的粒子分得更多。要答动能 $K_1$，不是总能量 $E_1$。`,
  ),
  decays,
  (d) => {
    const E1 = (d.M ** 2 + d.m1 ** 2 - d.m2 ** 2) / (2 * d.M);
    const K1 = E1 - d.m1;
    const Q = d.M - d.m1 - d.m2;
    const E2 = d.M - E1;
    return {
      prompt: t(
        `A particle at rest decays as $${d.eq}$, with rest energies $${d.M}$, $${d.m1}$ and $${d.m2}\\ \\mathrm{MeV}$ in that order. What is the kinetic energy of the first product?`,
        `静止的粒子按 $${d.eq}$ 衰变，三者的静能依次为 $${d.M}$、$${d.m1}$ 和 $${d.m2}\\ \\mathrm{MeV}$。第一个产物的动能是多少？`,
      ),
      answer: K1,
      unit: "MeV",
      mistakes: [
        miss(
          Q / 2,
          "The energy released is not shared equally; the lighter product takes more.",
          "释放的能量不是平分的；较轻的产物分得更多。",
        ),
        miss(E1, "That is the total energy; subtract the rest energy m₁c².", "这是总能量；要减去静能 m₁c²。"),
        miss(Q - K1, "That is the kinetic energy of the second product.", "这是第二个产物的动能。"),
      ],
      reason: t(
        `$E_1 = (${d.M}^2 + ${d.m1}^2 - ${d.m2}^2)/(2 \\times ${d.M}) = ${sh(E1, 5)}\\ \\mathrm{MeV}$, so $K_1 = ${sh(E1, 5)} - ${d.m1} = ${qv(K1, "MeV")}$.`,
        `$E_1 = (${d.M}^2 + ${d.m1}^2 - ${d.m2}^2)/(2 \\times ${d.M}) = ${sh(E1, 5)}\\ \\mathrm{MeV}$，所以 $K_1 = ${sh(E1, 5)} - ${d.m1} = ${qv(K1, "MeV")}$。`,
      ),
      check: t(
        `The second product has $E_2 = ${sh(E2, 5)}\\ \\mathrm{MeV}$, and both have the same momentum: $\\sqrt{E_1^2 - m_1^2} = ${sh(Math.sqrt(E1 ** 2 - d.m1 ** 2))}$ and $\\sqrt{E_2^2 - m_2^2} = ${sh(Math.sqrt(Math.max(0, E2 ** 2 - d.m2 ** 2)))}\\ \\mathrm{MeV}$. ✓`,
        `第二个产物的 $E_2 = ${sh(E2, 5)}\\ \\mathrm{MeV}$，两者动量相同：$\\sqrt{E_1^2 - m_1^2} = ${sh(Math.sqrt(E1 ** 2 - d.m1 ** 2))}$，$\\sqrt{E_2^2 - m_2^2} = ${sh(Math.sqrt(Math.max(0, E2 ** 2 - d.m2 ** 2)))}\\ \\mathrm{MeV}$。✓`,
      ),
    };
  },
);

/** relativisticCollisions is the topic on invariant mass, thresholds and two-body decays. */
export const relativisticCollisions: TopicDef = {
  id: "relativistic-collisions-and-decays",
  title: t("Relativistic Collisions and Decays", "相对论性碰撞与衰变"),
  summary: t(
    "Use the invariant mass E² − (pc)² to find the mass of a particle from its decay photons, the threshold kinetic energy of a reaction on a fixed target, and the energies of a two-body decay at rest.",
    "利用不变质量 E² − (pc)² 由衰变光子求粒子质量，求固定靶反应的阈动能，以及静止粒子两体衰变的能量。",
  ),
  strand: "modern",
  prerequisites: ["relativistic-momentum-and-energy"],
  encompasses: [],
  intro: t(
    `When particles collide at nearly the speed of light, mass and energy trade places: new particles appear, and old ones vanish into photons. Newton's rules for collisions no longer hold, but conservation of energy and momentum still do.

One quantity makes the bookkeeping simple: the invariant mass, which every observer agrees on.

In this lesson we use it to identify particles, to find how much energy a reaction needs, and to share out the energy of a decay.`,
    `当粒子以接近光速相撞时，质量与能量相互转换：新粒子出现，旧粒子化为光子。牛顿的碰撞规律不再成立，但能量守恒和动量守恒仍然成立。

有一个量让计算变得简单：所有观察者都认同的不变质量。

这节课用它来识别粒子、求反应所需的能量，并分配衰变的能量。`,
  ),
  knowledgePoints: [invariantKP, thresholdKP, decayKP],
};

// Electron diffraction

/** NI_D is the spacing of the rows of atoms on a nickel surface, in nm. */
const NI_D = 0.215;
/** lambdaV is the wavelength in nm of an electron accelerated through V volts, ignoring relativity. */
const lambdaV = (V: number): number => HC / Math.sqrt(2 * ME * 1000 * V);

const dgCases: readonly number[] = [54, 40, 60, 70, 100, 80, 45, 120, 150, 65, 90, 200];

const dgKP = quantityKP(
  "the-davisson-germer-experiment",
  t("The Davisson–Germer experiment", "戴维孙–革末实验"),
  t(
    `In 1927 Davisson and Germer fired slow electrons at a nickel crystal and found that they bounced back most strongly at particular angles, as X-rays do. The rows of atoms on the surface act as a reflection grating of spacing $D$, and the first maximum lies at the angle $\\varphi$ from the incoming beam where

$$D\\sin\\varphi = \\lambda, \\qquad \\lambda = \\frac{h}{\\sqrt{2meV}} = \\frac{1.226}{\\sqrt{V}}\\ \\mathrm{nm}.$$

For nickel $D = 0.215\\ \\mathrm{nm}$; at $54\\ \\mathrm{V}$ the peak lay at $50°$, just as de Broglie's wavelength predicts.

> **Watch out.** The surface rows form a grating, so the condition is $D\\sin\\varphi = \\lambda$, not Bragg's $2d\\sin\\theta = \\lambda$. The wavelength falls as $1/\\sqrt V$, not $1/V$.`,
    `1927 年，戴维孙和革末用慢电子轰击镍晶体，发现电子在某些角度反射得最强，就像 X 射线那样。表面上的原子行相当于间距为 $D$ 的反射光栅，第一个极大出现在与入射束成 $\\varphi$ 角处，满足

$$D\\sin\\varphi = \\lambda, \\qquad \\lambda = \\frac{h}{\\sqrt{2meV}} = \\frac{1.226}{\\sqrt{V}}\\ \\mathrm{nm}。$$

镍的 $D = 0.215\\ \\mathrm{nm}$；在 $54\\ \\mathrm{V}$ 时峰值在 $50°$，正如德布罗意波长所预言。

> **注意。** 表面原子行构成光栅，所以条件是 $D\\sin\\varphi = \\lambda$，不是布拉格的 $2d\\sin\\theta = \\lambda$。波长按 $1/\\sqrt V$ 减小，不是 $1/V$。`,
  ),
  dgCases,
  (V) => {
    const lam = lambdaV(V);
    const phi = deg(Math.asin(lam / NI_D));
    return {
      prompt: t(
        `Electrons accelerated through $${V}\\ \\mathrm{V}$ strike a nickel crystal whose surface rows are $0.215\\ \\mathrm{nm}$ apart. At what angle from the incoming beam is the first maximum of the scattered electrons? Take $\\lambda = 1.226/\\sqrt{V}\\ \\mathrm{nm}$.`,
        `经 $${V}\\ \\mathrm{V}$ 加速的电子打在镍晶体上，晶体表面原子行间距为 $0.215\\ \\mathrm{nm}$。散射电子的第一个极大与入射束成多大角度？取 $\\lambda = 1.226/\\sqrt{V}\\ \\mathrm{nm}$。`,
      ),
      answer: phi,
      unit: "°",
      mistakes: [
        miss(
          deg(Math.asin(lam / (2 * NI_D))),
          "The surface rows act as a grating: D sin φ = λ, not 2D sin φ = λ.",
          "表面原子行相当于光栅：D sin φ = λ，不是 2D sin φ = λ。",
        ),
        miss(
          deg(Math.asin(1.226 / V / NI_D)),
          "λ = 1.226/√V nm: take the square root of the voltage.",
          "λ = 1.226/√V nm：要对电压开平方。",
        ),
        miss(90 - phi, "φ is measured from the incoming beam, not from the surface.", "φ 从入射束量起，不是从表面量起。"),
      ],
      reason: t(
        `$\\lambda = 1.226/\\sqrt{${V}} = ${sh(lam)}\\ \\mathrm{nm}$, so $\\sin\\varphi = ${sh(lam)}/0.215 = ${sh(lam / NI_D)}$ and $\\varphi = ${qv(phi, "°")}$.`,
        `$\\lambda = 1.226/\\sqrt{${V}} = ${sh(lam)}\\ \\mathrm{nm}$，所以 $\\sin\\varphi = ${sh(lam)}/0.215 = ${sh(lam / NI_D)}$，$\\varphi = ${qv(phi, "°")}$。`,
      ),
      check: t(
        `$0.215 \\times \\sin ${sh(phi)}° = ${sh(NI_D * Math.sin(rad(phi)))}\\ \\mathrm{nm}$ is the wavelength again. ✓`,
        `$0.215 \\times \\sin ${sh(phi)}° = ${sh(NI_D * Math.sin(rad(phi)))}\\ \\mathrm{nm}$，又得到波长。✓`,
      ),
    };
  },
);

const relCases: readonly number[] = [10, 50, 100, 200, 300, 500, 1000, 25, 150, 400, 750, 2000];

const relLambdaKP = quantityKP(
  "wavelength-of-fast-electrons",
  t("The wavelength of fast electrons", "高速电子的波长"),
  t(
    `An electron microscope accelerates electrons through tens or hundreds of kilovolts, where the kinetic energy $K$ is no longer small beside $m_ec^2 = 511\\ \\mathrm{keV}$. The momentum then comes from $E^2 = (pc)^2 + (m_ec^2)^2$ with $E = K + m_ec^2$:

$$pc = \\sqrt{K^2 + 2Km_ec^2}, \\qquad \\lambda = \\frac{hc}{pc} = \\frac{1240\\ \\mathrm{keV{\\cdot}pm}}{\\sqrt{K^2 + 2K \\times 511\\ \\mathrm{keV}}}.$$

> **Watch out.** The non-relativistic $pc = \\sqrt{2Km_ec^2}$ overestimates the wavelength, by about 5% at 100 keV. And $\\lambda = hc/K$ holds for photons only.`,
    `电子显微镜把电子加速到几十或几百千伏，这时动能 $K$ 与 $m_ec^2 = 511\\ \\mathrm{keV}$ 相比不再很小。动量要由 $E^2 = (pc)^2 + (m_ec^2)^2$ 及 $E = K + m_ec^2$ 求出：

$$pc = \\sqrt{K^2 + 2Km_ec^2}, \\qquad \\lambda = \\frac{hc}{pc} = \\frac{1240\\ \\mathrm{keV{\\cdot}pm}}{\\sqrt{K^2 + 2K \\times 511\\ \\mathrm{keV}}}。$$

> **注意。** 非相对论的 $pc = \\sqrt{2Km_ec^2}$ 会高估波长，在 100 keV 时约高 5%。$\\lambda = hc/K$ 只对光子成立。`,
  ),
  relCases,
  (K) => {
    const pc = Math.sqrt(K * K + 2 * K * ME);
    const lam = HC / pc;
    return {
      prompt: t(
        `What is the de Broglie wavelength of an electron with kinetic energy $${K}\\ \\mathrm{keV}$? Take $hc = 1240\\ \\mathrm{keV{\\cdot}pm}$ and $m_ec^2 = 511\\ \\mathrm{keV}$.`,
        `动能为 $${K}\\ \\mathrm{keV}$ 的电子，德布罗意波长是多少？取 $hc = 1240\\ \\mathrm{keV{\\cdot}pm}$，$m_ec^2 = 511\\ \\mathrm{keV}$。`,
      ),
      answer: lam,
      unit: "pm",
      mistakes: [
        miss(
          HC / Math.sqrt(2 * K * ME),
          "At this energy relativity matters: pc = √(K² + 2Kmc²).",
          "在这个能量下相对论效应不可忽略：pc = √(K² + 2Kmc²)。",
        ),
        miss(HC / K, "λ = hc/E holds for photons; an electron's momentum is not K/c.", "λ = hc/E 只适用于光子；电子的动量不是 K/c。"),
        miss(HC / (K + ME), "E = K + mc² is the total energy, not pc.", "E = K + mc² 是总能量，不是 pc。"),
      ],
      reason: t(
        `$pc = \\sqrt{${K}^2 + 2 \\times ${K} \\times 511} = ${sh(pc)}\\ \\mathrm{keV}$, so $\\lambda = 1240/${sh(pc)} = ${qv(lam, "pm")}$.`,
        `$pc = \\sqrt{${K}^2 + 2 \\times ${K} \\times 511} = ${sh(pc)}\\ \\mathrm{keV}$，所以 $\\lambda = 1240/${sh(pc)} = ${qv(lam, "pm")}$。`,
      ),
      check: t(
        `$E = ${K} + 511 = ${K + 511}\\ \\mathrm{keV}$ and $\\sqrt{E^2 - 511^2} = ${sh(Math.sqrt((K + ME) ** 2 - ME * ME))}\\ \\mathrm{keV}$ is the same $pc$. ✓`,
        `$E = ${K} + 511 = ${K + 511}\\ \\mathrm{keV}$，$\\sqrt{E^2 - 511^2} = ${sh(Math.sqrt((K + ME) ** 2 - ME * ME))}\\ \\mathrm{keV}$，是同一个 $pc$。✓`,
      ),
    };
  },
);

const ringCases: readonly (readonly [number, number, number])[] = [
  [5, 0.2, 15],
  [10, 0.25, 20],
  [3, 0.15, 12],
  [8, 0.3, 25],
  [4, 0.2, 10],
  [6, 0.12, 15],
  [10, 0.2, 30],
  [2, 0.25, 12],
  [5, 0.35, 20],
  [7, 0.15, 18],
  [12, 0.2, 25],
  [3.5, 0.3, 14],
];

const ringKP = quantityKP(
  "rings-of-electron-diffraction",
  t("The rings of electron diffraction", "电子衍射环"),
  t(
    `A thin foil of graphite or gold holds tiny crystals in every orientation. Those whose planes of spacing $d$ meet the beam at the Bragg angle,

$$2d\\sin\\theta = \\lambda,$$

turn the electrons through $2\\theta$, so a screen at distance $L$ shows a ring of radius

$$R = L\\tan 2\\theta.$$

This is how G. P. Thomson showed electron waves in 1927, and how a teaching tube shows them today.

> **Watch out.** The beam is turned through $2\\theta$, twice the Bragg angle. Find $\\lambda$ from the accelerating voltage first, in nm.`,
    `石墨或金的薄箔中含有朝向各异的微小晶体。其中间距为 $d$ 的晶面与电子束成布拉格角时，

$$2d\\sin\\theta = \\lambda，$$

电子被偏转 $2\\theta$，所以距离为 $L$ 的屏上出现半径为

$$R = L\\tan 2\\theta$$

的圆环。G. P. 汤姆孙在 1927 年就是这样显示电子波的，今天的教学用电子衍射管也是这样。

> **注意。** 电子束被偏转 $2\\theta$，是布拉格角的两倍。先由加速电压求出以 nm 为单位的 $\\lambda$。`,
  ),
  ringCases,
  ([kV, d, L]) => {
    const lam = lambdaV(kV * 1000);
    const th = Math.asin(lam / (2 * d));
    const R = L * Math.tan(2 * th);
    return {
      prompt: t(
        `Electrons accelerated through $${kV}\\ \\mathrm{kV}$ pass a thin polycrystalline foil and fall on a screen $${L}\\ \\mathrm{cm}$ away. What is the radius of the ring from crystal planes $${d}\\ \\mathrm{nm}$ apart? Take $\\lambda = 1.226/\\sqrt{V}\\ \\mathrm{nm}$.`,
        `经 $${kV}\\ \\mathrm{kV}$ 加速的电子穿过多晶薄箔，落在 $${L}\\ \\mathrm{cm}$ 外的屏上。间距为 $${d}\\ \\mathrm{nm}$ 的晶面产生的衍射环半径是多少？取 $\\lambda = 1.226/\\sqrt{V}\\ \\mathrm{nm}$。`,
      ),
      answer: R,
      unit: "cm",
      mistakes: [
        miss(L * Math.tan(th), "The beam turns through 2θ, not θ.", "电子束偏转 2θ，不是 θ。"),
        miss(L * Math.tan(2 * Math.asin(lam / d)), "Bragg's law is 2d sin θ = λ.", "布拉格定律是 2d sin θ = λ。"),
        miss(
          L * Math.tan(2 * Math.asin(lambdaV(kV) / (2 * d))),
          "Convert kilovolts to volts before taking the root.",
          "开方前要把千伏化成伏。",
        ),
      ],
      reason: t(
        `$\\lambda = 1.226/\\sqrt{${kV * 1000}} = ${sh(lam)}\\ \\mathrm{nm}$, so $\\sin\\theta = ${sh(lam)}/(2 \\times ${d})$ gives $\\theta = ${sh(deg(th))}°$. Then $R = ${L}\\tan ${sh(2 * deg(th))}° = ${qv(R, "cm")}$.`,
        `$\\lambda = 1.226/\\sqrt{${kV * 1000}} = ${sh(lam)}\\ \\mathrm{nm}$，所以 $\\sin\\theta = ${sh(lam)}/(2 \\times ${d})$，$\\theta = ${sh(deg(th))}°$。于是 $R = ${L}\\tan ${sh(2 * deg(th))}° = ${qv(R, "cm")}$。`,
      ),
      check: t(
        `The angles are small, so $R \\approx L\\lambda/d = ${L} \\times ${sh(lam)}/${d} = ${sh((L * lam) / d)}\\ \\mathrm{cm}$, close to the exact value. ✓`,
        `角度很小，所以 $R \\approx L\\lambda/d = ${L} \\times ${sh(lam)}/${d} = ${sh((L * lam) / d)}\\ \\mathrm{cm}$，与精确值接近。✓`,
      ),
    };
  },
);

/** electronDiffraction is the topic on the diffraction of electrons by crystals. */
export const electronDiffraction: TopicDef = {
  id: "electron-diffraction",
  title: t("Electron Diffraction", "电子衍射"),
  summary: t(
    "Find the angle of the Davisson–Germer peak from D sin φ = λ, the relativistic wavelength of fast electrons, and the radius of the rings that a polycrystalline foil makes on a screen.",
    "由 D sin φ = λ 求戴维孙–革末实验的峰值角，求高速电子的相对论波长，以及多晶薄箔在屏上形成的衍射环半径。",
  ),
  strand: "modern",
  prerequisites: ["matter-waves"],
  encompasses: [],
  intro: t(
    `De Broglie's idea that electrons are waves was bold, and it needed proof. Within three years it came twice: from electrons reflected by a nickel crystal and from electrons passing through thin foils.

Both experiments rest on the same diffraction you know from light and X-rays, with the electron's wavelength in place of the light's.

In this lesson we predict where the electrons go.`,
    `德布罗意关于电子是波的设想很大胆，需要证据。不到三年，证据来了两次：镍晶体反射的电子，以及穿过薄箔的电子。

两个实验都基于你在光和 X 射线中熟悉的衍射，只是把光的波长换成了电子的波长。

这节课预言电子会去向哪里。`,
  ),
  knowledgePoints: [dgKP, relLambdaKP, ringKP],
};

// X-ray diffraction

const braggCases: readonly (readonly [number, number, number])[] = [
  [0.154, 0.282, 1],
  [0.071, 0.201, 1],
  [0.154, 0.201, 2],
  [0.1, 0.3, 1],
  [0.154, 0.314, 2],
  [0.071, 0.282, 3],
  [0.12, 0.25, 1],
  [0.154, 0.405, 2],
  [0.05, 0.2, 2],
  [0.0709, 0.181, 1],
  [0.154, 0.234, 1],
  [0.09, 0.28, 3],
];

const braggKP = quantityKP(
  "the-bragg-angle",
  t("The Bragg angle", "布拉格角"),
  t(
    `X-rays reflect weakly from each plane of atoms in a crystal. Reflections from planes a distance $d$ apart add up only when the extra path $2d\\sin\\theta$ is a whole number of wavelengths:

$$2d\\sin\\theta = n\\lambda, \\qquad n = 1, 2, 3, \\dots$$

This is **Bragg's law**. The angle $\\theta$ is the **glancing angle**, between the ray and the planes.

> **Watch out.** $\\theta$ is measured from the planes, not from their normal as in optics, and the beam is turned through $2\\theta$. Keep the factor 2 and the order $n$.`,
    `X 射线在晶体中每一层原子面上都发生微弱的反射。间距为 $d$ 的各晶面的反射只有在附加光程 $2d\\sin\\theta$ 为整数个波长时才相互加强：

$$2d\\sin\\theta = n\\lambda, \\qquad n = 1, 2, 3, \\dots$$

这就是**布拉格定律**。$\\theta$ 是**掠射角**，即射线与晶面的夹角。

> **注意。** $\\theta$ 从晶面量起，不像光学那样从法线量起，射线偏转 $2\\theta$。不要丢掉因子 2 和级次 $n$。`,
  ),
  braggCases,
  ([lam, d, n]) => {
    const th = deg(Math.asin((n * lam) / (2 * d)));
    return {
      prompt: t(
        `X-rays of wavelength $${lam}\\ \\mathrm{nm}$ fall on crystal planes $${d}\\ \\mathrm{nm}$ apart. At what glancing angle is the order $n = ${n}$ reflection?`,
        `波长为 $${lam}\\ \\mathrm{nm}$ 的 X 射线照射间距为 $${d}\\ \\mathrm{nm}$ 的晶面。第 $n = ${n}$ 级反射的掠射角是多少？`,
      ),
      answer: th,
      unit: "°",
      mistakes: [
        miss(
          deg(Math.asin((n * lam) / d)),
          "Bragg's law has 2d: the path difference is 2d sin θ.",
          "布拉格定律中是 2d：光程差为 2d sin θ。",
        ),
        miss(
          deg(Math.asin(lam / (2 * d))),
          `This is the first order; the question asks for n = ${n}.`,
          `这是第一级；题目问的是 n = ${n}。`,
        ),
        miss(90 - th, "θ is the glancing angle from the planes, not from the normal.", "θ 是与晶面的掠射角，不是与法线的夹角。"),
        miss(2 * th, "2θ is the angle the beam turns through; the Bragg angle is θ.", "2θ 是射线的偏转角；布拉格角是 θ。"),
      ],
      reason: t(
        `$\\sin\\theta = ${n} \\times ${lam}/(2 \\times ${d}) = ${sh((n * lam) / (2 * d))}$, so $\\theta = ${qv(th, "°")}$.`,
        `$\\sin\\theta = ${n} \\times ${lam}/(2 \\times ${d}) = ${sh((n * lam) / (2 * d))}$，所以 $\\theta = ${qv(th, "°")}$。`,
      ),
      check: t(
        `$2 \\times ${d} \\times \\sin ${sh(th)}° = ${sh(2 * d * Math.sin(rad(th)))}\\ \\mathrm{nm} = ${n}\\lambda$. ✓`,
        `$2 \\times ${d} \\times \\sin ${sh(th)}° = ${sh(2 * d * Math.sin(rad(th)))}\\ \\mathrm{nm} = ${n}\\lambda$。✓`,
      ),
    };
  },
);

const spacingCases: readonly (readonly [number, number, number])[] = [
  [0.154, 22.4, 1],
  [0.071, 10.2, 1],
  [0.154, 31.7, 2],
  [0.1, 14, 1],
  [0.154, 44.5, 2],
  [0.071, 18, 2],
  [0.12, 15, 1],
  [0.154, 19.2, 1],
  [0.05, 8, 2],
  [0.0709, 20, 3],
  [0.154, 60, 3],
  [0.09, 25, 2],
];

const spacingKP = quantityKP(
  "plane-spacing-from-bragg-reflection",
  t("The spacing of planes from a Bragg reflection", "由布拉格反射求晶面间距"),
  t(
    `Turned around, Bragg's law measures crystals. Knowing the X-ray wavelength and finding the angle of a reflection gives the spacing of the planes:

$$d = \\frac{n\\lambda}{2\\sin\\theta}.$$

With the spacings of several sets of planes, crystallographers work out how the atoms are arranged; the structure of DNA was found this way.

> **Watch out.** Use the glancing angle $\\theta$; if the angle given is the one the beam turns through, halve it first. Divide by $2\\sin\\theta$.`,
    `把布拉格定律反过来就能测量晶体。已知 X 射线的波长，测出反射的角度，就得到晶面间距：

$$d = \\frac{n\\lambda}{2\\sin\\theta}。$$

有了几组晶面的间距，晶体学家就能推出原子的排列；DNA 的结构就是这样发现的。

> **注意。** 要用掠射角 $\\theta$；如果给出的是射线的偏转角，先把它减半。要除以 $2\\sin\\theta$。`,
  ),
  spacingCases,
  ([lam, th, n]) => {
    const d = (n * lam) / (2 * Math.sin(rad(th)));
    return {
      prompt: t(
        `X-rays of wavelength $${lam}\\ \\mathrm{nm}$ give an order $n = ${n}$ Bragg reflection at a glancing angle of $${th}°$. How far apart are the crystal planes?`,
        `波长为 $${lam}\\ \\mathrm{nm}$ 的 X 射线在掠射角 $${th}°$ 处产生第 $n = ${n}$ 级布拉格反射。晶面间距是多少？`,
      ),
      answer: d,
      unit: "nm",
      mistakes: [
        miss((n * lam) / Math.sin(rad(th)), "Divide by 2 sin θ: the path difference is 2d sin θ.", "要除以 2 sin θ：光程差为 2d sin θ。"),
        miss(lam / (2 * Math.sin(rad(th))), `Include the order: d = nλ/2 sin θ with n = ${n}.`, `要计入级次：d = nλ/2 sin θ，n = ${n}。`),
        miss((n * lam) / (2 * Math.cos(rad(th))), "θ is measured from the planes, so use sin θ.", "θ 从晶面量起，要用 sin θ。"),
      ],
      reason: t(
        `$d = ${n} \\times ${lam}/(2\\sin ${th}°) = ${sh(n * lam)}/${sh(2 * Math.sin(rad(th)))} = ${qv(d, "nm")}$.`,
        `$d = ${n} \\times ${lam}/(2\\sin ${th}°) = ${sh(n * lam)}/${sh(2 * Math.sin(rad(th)))} = ${qv(d, "nm")}$。`,
      ),
      check: t(
        `$2 \\times ${sh(d)} \\times \\sin ${th}° = ${sh(2 * d * Math.sin(rad(th)))}\\ \\mathrm{nm}$, which is $${n} \\times ${lam}$. ✓`,
        `$2 \\times ${sh(d)} \\times \\sin ${th}° = ${sh(2 * d * Math.sin(rad(th)))}\\ \\mathrm{nm}$，即 $${n} \\times ${lam}$。✓`,
      ),
    };
  },
);

const orderCases: readonly (readonly [number, number])[] = [
  [0.154, 0.282],
  [0.071, 0.201],
  [0.154, 0.405],
  [0.1, 0.32],
  [0.071, 0.405],
  [0.154, 0.201],
  [0.12, 0.25],
  [0.05, 0.21],
  [0.0709, 0.314],
  [0.154, 0.6],
  [0.09, 0.28],
  [0.03, 0.2],
];

const orderKP = quantityKP(
  "highest-order-of-bragg-reflection",
  t("The highest order of Bragg reflection", "布拉格反射的最高级次"),
  t(
    `Since $\\sin\\theta$ cannot exceed 1, Bragg's law allows only the orders with

$$n \\le \\frac{2d}{\\lambda}.$$

The highest order is the largest whole number not above $2d/\\lambda$. When $\\lambda > 2d$ there is no reflection at all, which is why visible light, with wavelengths thousands of times the spacing of atoms, is never Bragg reflected by a crystal.

> **Watch out.** The bound is $2d/\\lambda$, not $d/\\lambda$, and it must be rounded down: an order that would need $\\sin\\theta > 1$ does not exist.`,
    `由于 $\\sin\\theta$ 不能超过 1，布拉格定律只允许满足

$$n \\le \\frac{2d}{\\lambda}$$

的级次。最高级次是不超过 $2d/\\lambda$ 的最大整数。当 $\\lambda > 2d$ 时根本没有反射，所以波长是原子间距几千倍的可见光从不会被晶体布拉格反射。

> **注意。** 上限是 $2d/\\lambda$，不是 $d/\\lambda$，而且要向下取整：需要 $\\sin\\theta > 1$ 的级次不存在。`,
  ),
  orderCases,
  ([lam, d]) => {
    const r = (2 * d) / lam;
    const n = Math.floor(r);
    return {
      prompt: t(
        `X-rays of wavelength $${lam}\\ \\mathrm{nm}$ fall on crystal planes $${d}\\ \\mathrm{nm}$ apart. What is the highest order of Bragg reflection?`,
        `波长为 $${lam}\\ \\mathrm{nm}$ 的 X 射线照射间距为 $${d}\\ \\mathrm{nm}$ 的晶面。布拉格反射的最高级次是多少？`,
      ),
      answer: n,
      unit: "",
      mistakes: [
        miss(
          Math.floor(d / lam),
          "The bound is 2d/λ, from sin θ ≤ 1 in 2d sin θ = nλ.",
          "上限是 2d/λ，来自 2d sin θ = nλ 中的 sin θ ≤ 1。",
        ),
        miss(n + 1, "Round down: that order would need sin θ > 1.", "要向下取整：那一级需要 sin θ > 1。"),
      ],
      reason: t(
        `$2d/\\lambda = 2 \\times ${d}/${lam} = ${sh(r)}$, so the highest order is $n = ${n}$.`,
        `$2d/\\lambda = 2 \\times ${d}/${lam} = ${sh(r)}$，所以最高级次为 $n = ${n}$。`,
      ),
      check: t(
        `For $n = ${n}$, $\\sin\\theta = ${sh((n * lam) / (2 * d))} \\le 1$; for $n = ${n + 1}$ it would be $${sh(((n + 1) * lam) / (2 * d))} > 1$. ✓`,
        `$n = ${n}$ 时 $\\sin\\theta = ${sh((n * lam) / (2 * d))} \\le 1$；$n = ${n + 1}$ 时将是 $${sh(((n + 1) * lam) / (2 * d))} > 1$。✓`,
      ),
    };
  },
);

/** xRayDiffraction is the topic on Bragg's law and the diffraction of X-rays by crystals. */
export const xRayDiffraction: TopicDef = {
  id: "x-ray-diffraction",
  title: t("X-Ray Diffraction", "X 射线衍射"),
  summary: t(
    "Use Bragg's law 2d sin θ = nλ to find the glancing angle of a reflection, the spacing of crystal planes from a measured angle, and the highest order a crystal can reflect.",
    "用布拉格定律 2d sin θ = nλ 求反射的掠射角、由测得的角度求晶面间距，以及晶体能反射的最高级次。",
  ),
  strand: "modern",
  prerequisites: ["pauli-principle-and-x-ray-spectra"],
  encompasses: [],
  intro: t(
    `X-rays have wavelengths about the size of the gaps between atoms, so a crystal is a natural diffraction grating for them. In 1913 William and Lawrence Bragg turned this into a simple rule.

With it, X-rays measure crystals and crystals measure X-rays.

In this lesson we use Bragg's law both ways.`,
    `X 射线的波长与原子间距相当，所以晶体天然就是它的衍射光栅。1913 年，布拉格父子把这一点归纳成一条简单的规律。

利用它，可以用 X 射线测量晶体，也可以用晶体测量 X 射线。

这节课从两个方向运用布拉格定律。`,
  ),
  knowledgePoints: [braggKP, spacingKP, orderKP],
};

// The attenuation of gamma rays

const fractionCases: readonly (readonly [number, number])[] = [
  [1.2, 3.6],
  [0.8, 2],
  [5, 12],
  [1, 4.5],
  [2.5, 5],
  [0.5, 3],
  [4, 6],
  [1.5, 7.5],
  [3, 4],
  [0.9, 1.8],
  [6, 15],
  [2, 9],
];

const fractionKP = quantityKP(
  "gamma-rays-through-a-shield",
  t("Gamma rays through a shield", "γ 射线穿过屏蔽层"),
  t(
    `A beam of gamma rays is not stopped at a definite depth, as alpha particles are. Each layer of material removes the same fraction of the photons that reach it, so the intensity falls exponentially:

$$I = I_0\\left(\\tfrac12\\right)^{x/x_{1/2}} = I_0\\,e^{-\\mu x}, \\qquad \\mu = \\frac{\\ln 2}{x_{1/2}}.$$

The **half-value thickness** $x_{1/2}$ halves the beam; it is about $1.2\\ \\mathrm{cm}$ of lead for the gamma rays of cobalt-60.

> **Watch out.** Each half-value thickness halves the beam, so two of them leave a quarter, not none. The fall is exponential, like radioactive decay in time.`,
    `γ 射线束不像 α 粒子那样在确定的深度处被挡住。每一层物质都吸收到达它的光子中的同一比例，所以强度按指数下降：

$$I = I_0\\left(\\tfrac12\\right)^{x/x_{1/2}} = I_0\\,e^{-\\mu x}, \\qquad \\mu = \\frac{\\ln 2}{x_{1/2}}。$$

**半值层厚度** $x_{1/2}$ 使射线束减半；对钴-60 的 γ 射线，它约为 $1.2\\ \\mathrm{cm}$ 的铅。

> **注意。** 每个半值层使射线减半，所以两个半值层剩下四分之一，而不是零。这种下降是指数式的，就像放射性物质随时间的衰变。`,
  ),
  fractionCases,
  ([h, x]) => {
    const f = 0.5 ** (x / h);
    return {
      prompt: t(
        `The half-value thickness of a shield for some gamma rays is $${h}\\ \\mathrm{cm}$. What fraction of the gamma rays passes through $${x}\\ \\mathrm{cm}$ of it?`,
        `某种 γ 射线在某屏蔽材料中的半值层厚度为 $${h}\\ \\mathrm{cm}$。穿过 $${x}\\ \\mathrm{cm}$ 厚的该材料的 γ 射线占多大比例？`,
      ),
      answer: f,
      unit: "",
      mistakes: [
        miss(
          1 - x / (2 * h),
          "The fall is exponential, not linear: each half-value thickness halves what is left.",
          "下降是指数式的，不是线性的：每个半值层使剩下的减半。",
        ),
        miss(
          Math.exp(-x / h),
          "The base is ½ per half-value thickness; e^(−x/x½) uses the wrong constant.",
          "每个半值层的底数是 ½；e^(−x/x½) 用错了常数。",
        ),
        miss(1 - f, "That is the fraction absorbed.", "这是被吸收的比例。"),
      ],
      reason: t(
        `$${x}\\ \\mathrm{cm}$ is $${x}/${h} = ${sh(x / h)}$ half-value thicknesses, so the fraction left is $(\\tfrac12)^{${sh(x / h)}} = ${sh(f)}$.`,
        `$${x}\\ \\mathrm{cm}$ 相当于 $${x}/${h} = ${sh(x / h)}$ 个半值层，所以剩下的比例为 $(\\tfrac12)^{${sh(x / h)}} = ${sh(f)}$。`,
      ),
      check: t(
        `With $\\mu = \\ln 2/${h} = ${sh(Math.LN2 / h)}\\ \\mathrm{cm^{-1}}$, $e^{-\\mu x} = e^{-${sh((Math.LN2 * x) / h)}} = ${sh(Math.exp((-Math.LN2 * x) / h))}$, the same. ✓`,
        `取 $\\mu = \\ln 2/${h} = ${sh(Math.LN2 / h)}\\ \\mathrm{cm^{-1}}$，$e^{-\\mu x} = e^{-${sh((Math.LN2 * x) / h)}} = ${sh(Math.exp((-Math.LN2 * x) / h))}$，结果相同。✓`,
      ),
    };
  },
);

const thicknessCases: readonly (readonly [number, number])[] = [
  [1.2, 0.01],
  [0.8, 0.1],
  [5, 0.05],
  [1, 0.001],
  [2.5, 0.2],
  [0.5, 0.02],
  [4, 0.125],
  [1.5, 0.03],
  [3, 0.005],
  [0.9, 0.25],
  [6, 0.1],
  [2, 0.0625],
];

const thicknessKP = quantityKP(
  "thickness-of-a-shield",
  t("The thickness of a shield", "屏蔽层的厚度"),
  t(
    `To cut a beam to a fraction $f$ of its intensity, solve $(\\tfrac12)^{x/x_{1/2}} = f$:

$$x = x_{1/2}\\,\\log_2\\frac{1}{f} = x_{1/2}\\,\\frac{\\ln(1/f)}{\\ln 2}.$$

Ten half-value thicknesses cut a beam about a thousandfold, since $2^{10} = 1024$.

> **Watch out.** Divide by $\\ln 2$: the number of halvings is $\\log_2(1/f)$, not $\\ln(1/f)$. And a smaller fraction needs a thicker shield, but only logarithmically.`,
    `要把射线束的强度减到原来的 $f$，解 $(\\tfrac12)^{x/x_{1/2}} = f$：

$$x = x_{1/2}\\,\\log_2\\frac{1}{f} = x_{1/2}\\,\\frac{\\ln(1/f)}{\\ln 2}。$$

十个半值层使射线束减弱约一千倍，因为 $2^{10} = 1024$。

> **注意。** 要除以 $\\ln 2$：减半的次数是 $\\log_2(1/f)$，不是 $\\ln(1/f)$。比例越小需要的屏蔽层越厚，但只是按对数增加。`,
  ),
  thicknessCases,
  ([h, f]) => {
    const x = (h * Math.log(1 / f)) / Math.LN2;
    return {
      prompt: t(
        `A shield has a half-value thickness of $${h}\\ \\mathrm{cm}$ for some gamma rays. How thick must it be to let through only a fraction $${f}$ of them?`,
        `某屏蔽材料对某种 γ 射线的半值层厚度为 $${h}\\ \\mathrm{cm}$。要使只有 $${f}$ 的 γ 射线透过，它应多厚？`,
      ),
      answer: x,
      unit: "cm",
      mistakes: [
        miss(h * Math.log(1 / f), "Count halvings: divide ln(1/f) by ln 2.", "要数减半的次数：ln(1/f) 要除以 ln 2。"),
        miss((h * (1 - f)) / 0.5, "The fall is exponential, not linear.", "下降是指数式的，不是线性的。"),
        miss(h / f, "The thickness grows as log(1/f), not as 1/f.", "厚度按 log(1/f) 增长，不是按 1/f。"),
      ],
      reason: t(
        `The beam must be halved $\\log_2(1/${f}) = ${sh(Math.log(1 / f) / Math.LN2)}$ times, so $x = ${sh(Math.log(1 / f) / Math.LN2)} \\times ${h} = ${qv(x, "cm")}$.`,
        `射线束需要减半 $\\log_2(1/${f}) = ${sh(Math.log(1 / f) / Math.LN2)}$ 次，所以 $x = ${sh(Math.log(1 / f) / Math.LN2)} \\times ${h} = ${qv(x, "cm")}$。`,
      ),
      check: t(
        `$(\\tfrac12)^{${sh(x)}/${h}} = ${sh(0.5 ** (x / h))}$, the fraction asked for. ✓`,
        `$(\\tfrac12)^{${sh(x)}/${h}} = ${sh(0.5 ** (x / h))}$，正是所求的比例。✓`,
      ),
    };
  },
);

const hvlCases: readonly (readonly [number, number, number])[] = [
  [1200, 300, 2.4],
  [800, 200, 1.6],
  [1000, 125, 3],
  [5000, 2500, 0.9],
  [640, 80, 4.5],
  [900, 400, 2],
  [2000, 700, 3],
  [1500, 1000, 1],
  [3600, 450, 6],
  [1000, 600, 2.5],
  [4800, 1200, 5],
  [750, 150, 4],
];

const hvlKP = quantityKP(
  "half-value-thickness-from-counts",
  t("The half-value thickness from counts", "由计数求半值层厚度"),
  t(
    `In the laboratory a Geiger counter records a count rate $C_0$ with no shield and $C$ behind a thickness $x$, both after the background is subtracted. Then

$$\\frac{C}{C_0} = e^{-\\mu x} \\quad\\Rightarrow\\quad \\mu = \\frac{\\ln(C_0/C)}{x}, \\qquad x_{1/2} = \\frac{\\ln 2}{\\mu} = \\frac{x\\ln 2}{\\ln(C_0/C)}.$$

Plotting $\\ln C$ against $x$ gives a straight line of slope $-\\mu$.

> **Watch out.** Subtract the background before taking the ratio. The half-value thickness has $\\ln 2$ on top and $\\ln(C_0/C)$ below, not the other way round.`,
    `在实验室里，盖革计数器在没有屏蔽时记录计数率 $C_0$，在厚度为 $x$ 的屏蔽后记录 $C$，两者都已扣除本底。于是

$$\\frac{C}{C_0} = e^{-\\mu x} \\quad\\Rightarrow\\quad \\mu = \\frac{\\ln(C_0/C)}{x}, \\qquad x_{1/2} = \\frac{\\ln 2}{\\mu} = \\frac{x\\ln 2}{\\ln(C_0/C)}。$$

以 $\\ln C$ 对 $x$ 作图得到一条斜率为 $-\\mu$ 的直线。

> **注意。** 求比值前先扣除本底。半值层厚度的分子是 $\\ln 2$，分母是 $\\ln(C_0/C)$，不能颠倒。`,
  ),
  hvlCases,
  ([C0, C, x]) => {
    const h = (x * Math.LN2) / Math.log(C0 / C);
    return {
      prompt: t(
        `After subtracting the background, a counter records $${C0}$ counts per minute from a gamma source with no shield and $${C}$ behind $${x}\\ \\mathrm{cm}$ of a material. What is the half-value thickness of the material?`,
        `扣除本底后，计数器在没有屏蔽时记录到γ源每分钟 $${C0}$ 个计数，在 $${x}\\ \\mathrm{cm}$ 厚的某材料后记录到 $${C}$ 个。该材料的半值层厚度是多少？`,
      ),
      answer: h,
      unit: "cm",
      mistakes: [
        miss((x * C) / C0, "The fall is exponential; take logarithms.", "下降是指数式的；要取对数。"),
        miss((x * Math.log(C0 / C)) / Math.LN2, "x½ = x ln 2/ln(C₀/C): the ratio is upside down.", "x½ = x ln 2/ln(C₀/C)：比值颠倒了。"),
        miss(x / Math.log(C0 / C), "Multiply by ln 2 to turn 1/μ into the half-value thickness.", "要乘以 ln 2，把 1/μ 化为半值层厚度。"),
      ],
      reason: t(
        `$\\ln(${C0}/${C}) = ${sh(Math.log(C0 / C))}$, so $\\mu = ${sh(Math.log(C0 / C))}/${x} = ${sh(Math.log(C0 / C) / x)}\\ \\mathrm{cm^{-1}}$ and $x_{1/2} = 0.693/${sh(Math.log(C0 / C) / x)} = ${qv(h, "cm")}$.`,
        `$\\ln(${C0}/${C}) = ${sh(Math.log(C0 / C))}$，所以 $\\mu = ${sh(Math.log(C0 / C))}/${x} = ${sh(Math.log(C0 / C) / x)}\\ \\mathrm{cm^{-1}}$，$x_{1/2} = 0.693/${sh(Math.log(C0 / C) / x)} = ${qv(h, "cm")}$。`,
      ),
      check: t(
        `$${x}\\ \\mathrm{cm}$ is $${sh(x / h)}$ half-value thicknesses, and $${C0} \\times (\\tfrac12)^{${sh(x / h)}} = ${sh(C0 * 0.5 ** (x / h))}$ counts per minute. ✓`,
        `$${x}\\ \\mathrm{cm}$ 相当于 $${sh(x / h)}$ 个半值层，$${C0} \\times (\\tfrac12)^{${sh(x / h)}} = ${sh(C0 * 0.5 ** (x / h))}$ 个每分钟。✓`,
      ),
    };
  },
);

/** gammaAttenuation is the topic on the exponential absorption of gamma rays by a shield. */
export const gammaAttenuation: TopicDef = {
  id: "attenuation-of-gamma-rays",
  title: t("The Attenuation of Gamma Rays", "γ 射线的衰减"),
  summary: t(
    "Find the fraction of gamma rays passing a shield from its half-value thickness, the thickness needed to cut a beam to a given fraction, and the half-value thickness from count rates.",
    "由半值层厚度求 γ 射线穿过屏蔽层的比例，求把射线束减到给定比例所需的厚度，并由计数率求半值层厚度。",
  ),
  strand: "modern",
  prerequisites: ["half-life"],
  encompasses: [],
  intro: t(
    `A sheet of paper stops alpha particles and a few millimetres of aluminium stop beta particles, but gamma rays are only weakened, never stopped completely.

Their intensity falls by the same fraction in every layer, just as a radioactive sample loses the same fraction in every half-life. The same mathematics, in space instead of time, decides how thick a shield must be.

In this lesson we work with half-value thicknesses.`,
    `一张纸就能挡住 α 粒子，几毫米铝板就能挡住 β 粒子，但 γ 射线只会被削弱，永远不会被完全挡住。

它的强度在每一层中按同样的比例下降，正如放射性样品在每个半衰期中损失同样的比例。同样的数学，从时间换到空间，就决定了屏蔽层必须多厚。

这节课运用半值层厚度。`,
  ),
  knowledgePoints: [fractionKP, thicknessKP, hvlKP],
};

// Stars as black bodies

const lumCases: readonly (readonly [number, number])[] = [
  [2, 5772],
  [0.5, 8000],
  [10, 4000],
  [1.5, 10000],
  [100, 3500],
  [0.01, 12000],
  [3, 6500],
  [0.8, 4500],
  [20, 20000],
  [700, 3600],
  [1.2, 6000],
  [5, 9000],
];

const lumKP = quantityKP(
  "luminosity-of-a-star",
  t("The luminosity of a star", "恒星的光度"),
  t(
    `A star radiates nearly as a black body. By the Stefan–Boltzmann law each square metre of its surface gives out $\\sigma T^4$, so a star of radius $R$ has **luminosity**

$$L = 4\\pi R^2\\sigma T^4.$$

Comparing with the Sun ($T_\\odot = 5772\\ \\mathrm{K}$) removes the constants:

$$\\frac{L}{L_\\odot} = \\left(\\frac{R}{R_\\odot}\\right)^2\\left(\\frac{T}{T_\\odot}\\right)^4.$$

> **Watch out.** The radius enters squared and the temperature to the fourth power: a star twice as hot is sixteen times as bright per square metre.`,
    `恒星的辐射近似于黑体。根据斯特藩–玻尔兹曼定律，其表面每平方米辐射 $\\sigma T^4$，所以半径为 $R$ 的恒星的**光度**为

$$L = 4\\pi R^2\\sigma T^4。$$

与太阳（$T_\\odot = 5772\\ \\mathrm{K}$）相比，常数就消去了：

$$\\frac{L}{L_\\odot} = \\left(\\frac{R}{R_\\odot}\\right)^2\\left(\\frac{T}{T_\\odot}\\right)^4。$$

> **注意。** 半径以平方出现，温度以四次方出现：温度加倍的恒星每平方米亮十六倍。`,
  ),
  lumCases,
  ([R, T]) => {
    const L = R * R * (T / T_SUN) ** 4;
    return {
      prompt: t(
        `A star has $${R}$ times the radius of the Sun and a surface temperature of $${T}\\ \\mathrm{K}$. How many times the Sun's luminosity does it give out? Take $T_\\odot = 5772\\ \\mathrm{K}$.`,
        `某恒星的半径是太阳的 $${R}$ 倍，表面温度为 $${T}\\ \\mathrm{K}$。它的光度是太阳的多少倍？取 $T_\\odot = 5772\\ \\mathrm{K}$。`,
      ),
      answer: L,
      unit: "",
      mistakes: [
        miss(R * (T / T_SUN) ** 4, "The area grows as R², so square the radius ratio.", "面积按 R² 增长，所以半径比要平方。"),
        miss(
          R * R * (T / T_SUN) ** 2,
          "Each square metre radiates σT⁴: use the fourth power of the temperature ratio.",
          "每平方米辐射 σT⁴：温度比要取四次方。",
        ),
        miss(
          R * R * (T / T_SUN),
          "Each square metre radiates σT⁴: use the fourth power of the temperature ratio.",
          "每平方米辐射 σT⁴：温度比要取四次方。",
        ),
      ],
      reason: t(
        `$L/L_\\odot = ${R}^2 \\times (${T}/5772)^4 = ${sh(R * R)} \\times ${sh((T / T_SUN) ** 4)} = ${sh(L)}$.`,
        `$L/L_\\odot = ${R}^2 \\times (${T}/5772)^4 = ${sh(R * R)} \\times ${sh((T / T_SUN) ** 4)} = ${sh(L)}$。`,
      ),
      check: t(
        `Working back, $\\sqrt{${sh(L)}}/(${T}/5772)^2 = ${sh(Math.sqrt(L) / (T / T_SUN) ** 2)}$ is the radius ratio. ✓`,
        `反过来算，$\\sqrt{${sh(L)}}/(${T}/5772)^2 = ${sh(Math.sqrt(L) / (T / T_SUN) ** 2)}$，正是半径比。✓`,
      ),
    };
  },
);

const radiusCases: readonly (readonly [number, number])[] = [
  [100, 4000],
  [0.01, 10000],
  [25, 9000],
  [0.2, 4500],
  [1000, 3500],
  [50, 15000],
  [3, 6500],
  [0.001, 8000],
  [10000, 25000],
  [0.5, 5000],
  [80, 7000],
  [4, 5772],
];

const radiusKP = quantityKP(
  "radius-of-a-star",
  t("The radius of a star from its light", "由星光求恒星的半径"),
  t(
    `The luminosity of a star follows from its brightness and distance, and its temperature from its colour, through Wien's law. Solving $L = 4\\pi R^2\\sigma T^4$ for the radius gives

$$\\frac{R}{R_\\odot} = \\sqrt{\\frac{L}{L_\\odot}}\\left(\\frac{T_\\odot}{T}\\right)^2.$$

This is how we know that red giants are hundreds of times the Sun's size and white dwarfs about the size of the Earth.

> **Watch out.** Take the square root of the luminosity ratio, and divide by the square of the temperature ratio: a hotter star of the same luminosity is smaller.`,
    `恒星的光度由其亮度与距离求出，温度由其颜色通过维恩定律求出。由 $L = 4\\pi R^2\\sigma T^4$ 解出半径：

$$\\frac{R}{R_\\odot} = \\sqrt{\\frac{L}{L_\\odot}}\\left(\\frac{T_\\odot}{T}\\right)^2。$$

我们就是这样知道红巨星是太阳的几百倍大，而白矮星只有地球那么大。

> **注意。** 光度比要开平方，再除以温度比的平方：光度相同时，温度越高的恒星越小。`,
  ),
  radiusCases,
  ([L, T]) => {
    const R = Math.sqrt(L) * (T_SUN / T) ** 2;
    return {
      prompt: t(
        `A star is $${L}$ times as luminous as the Sun and has a surface temperature of $${T}\\ \\mathrm{K}$. How many times the Sun's radius is it? Take $T_\\odot = 5772\\ \\mathrm{K}$.`,
        `某恒星的光度是太阳的 $${L}$ 倍，表面温度为 $${T}\\ \\mathrm{K}$。它的半径是太阳的多少倍？取 $T_\\odot = 5772\\ \\mathrm{K}$。`,
      ),
      answer: R,
      unit: "",
      mistakes: [
        miss(L * (T_SUN / T) ** 4, "L grows as R²: take the square root to find R.", "L 按 R² 增长：要开平方才得 R。"),
        miss(
          Math.sqrt(L) * (T / T_SUN) ** 2,
          "A hotter star needs less area for the same light: divide by (T/T☉)².",
          "温度越高，同样的光需要的面积越小：要除以 (T/T☉)²。",
        ),
        miss(Math.sqrt(L) * (T_SUN / T) ** 4, "R² ∝ L/T⁴, so R ∝ √L/T².", "R² ∝ L/T⁴，所以 R ∝ √L/T²。"),
      ],
      reason: t(
        `$R/R_\\odot = \\sqrt{${L}} \\times (5772/${T})^2 = ${sh(Math.sqrt(L))} \\times ${sh((T_SUN / T) ** 2)} = ${sh(R)}$.`,
        `$R/R_\\odot = \\sqrt{${L}} \\times (5772/${T})^2 = ${sh(Math.sqrt(L))} \\times ${sh((T_SUN / T) ** 2)} = ${sh(R)}$。`,
      ),
      check: t(
        `$${sh(R)}^2 \\times (${T}/5772)^4 = ${sh(R * R * (T / T_SUN) ** 4)}$ is the luminosity ratio again. ✓`,
        `$${sh(R)}^2 \\times (${T}/5772)^4 = ${sh(R * R * (T / T_SUN) ** 4)}$，又得到光度比。✓`,
      ),
    };
  },
);

const fluxCases: readonly (readonly [number, number])[] = [
  [1, 10],
  [25, 8.6],
  [0.5, 4.2],
  [100, 50],
  [10, 25],
  [5000, 640],
  [2, 11],
  [40, 37],
  [0.1, 6],
  [120000, 860],
  [8, 16],
  [1000, 300],
];

const fluxKP = quantityKP(
  "brightness-of-a-distant-star",
  t("The brightness of a distant star", "遥远恒星的亮度"),
  t(
    `The light of a star spreads over a sphere, so at a distance $d$ the power through each square metre, its **brightness** or flux, is

$$F = \\frac{L}{4\\pi d^2}.$$

The Sun, with $L_\\odot = 3.83 \\times 10^{26}\\ \\mathrm{W}$, gives the Earth about $1360\\ \\mathrm{W/m^2}$; the nearest stars give a hundred billion times less.

> **Watch out.** The area is $4\\pi d^2$, the whole sphere, and the distance must be in metres: a light-year is $9.46 \\times 10^{15}\\ \\mathrm{m}$.`,
    `恒星的光分布在球面上，所以在距离 $d$ 处每平方米通过的功率，即它的**亮度**或辐射通量，为

$$F = \\frac{L}{4\\pi d^2}。$$

太阳的 $L_\\odot = 3.83 \\times 10^{26}\\ \\mathrm{W}$，照到地球上约 $1360\\ \\mathrm{W/m^2}$；最近的恒星给的要少千亿倍。

> **注意。** 面积是整个球面 $4\\pi d^2$，距离要用米：一光年是 $9.46 \\times 10^{15}\\ \\mathrm{m}$。`,
  ),
  fluxCases,
  ([L, d]) => {
    const dm = d * LY;
    const F = (L * L_SUN) / (4 * Math.PI * dm * dm);
    return {
      prompt: t(
        `A star $${d}$ light-years away has $${L}$ times the Sun's luminosity. What power per square metre does its light bring to the Earth? Take $L_\\odot = 3.83 \\times 10^{26}\\ \\mathrm{W}$ and $1\\ \\text{light-year} = 9.46 \\times 10^{15}\\ \\mathrm{m}$.`,
        `某恒星距离地球 $${d}$ 光年，光度是太阳的 $${L}$ 倍。它的光照到地球上每平方米的功率是多少？取 $L_\\odot = 3.83 \\times 10^{26}\\ \\mathrm{W}$，$1$ 光年 $= 9.46 \\times 10^{15}\\ \\mathrm{m}$。`,
      ),
      answer: F,
      unit: "W/m^2",
      mistakes: [
        miss((L * L_SUN) / (Math.PI * dm * dm), "The light spreads over the whole sphere, 4πd².", "光分布在整个球面 4πd² 上。"),
        miss((L * L_SUN) / (4 * Math.PI * dm), "Brightness falls as 1/d²: square the distance.", "亮度按 1/d² 下降：距离要平方。"),
        miss((L * L_SUN) / (4 * Math.PI * d * d), "Convert light-years to metres first.", "先把光年化成米。"),
      ],
      reason: t(
        `$d = ${d} \\times 9.46 \\times 10^{15} = ${sh(dm)}\\ \\mathrm{m}$ and $L = ${sh(L * L_SUN)}\\ \\mathrm{W}$, so $F = ${sh(L * L_SUN)}/(4\\pi \\times ${sh(dm)}^2) = ${qv(F, "W/m^2")}$.`,
        `$d = ${d} \\times 9.46 \\times 10^{15} = ${sh(dm)}\\ \\mathrm{m}$，$L = ${sh(L * L_SUN)}\\ \\mathrm{W}$，所以 $F = ${sh(L * L_SUN)}/(4\\pi \\times ${sh(dm)}^2) = ${qv(F, "W/m^2")}$。`,
      ),
      check: t(
        `Multiplying back, $4\\pi d^2 F = ${sh(4 * Math.PI * dm * dm * F)}\\ \\mathrm{W}$ is the star's luminosity. ✓`,
        `乘回去，$4\\pi d^2 F = ${sh(4 * Math.PI * dm * dm * F)}\\ \\mathrm{W}$，正是恒星的光度。✓`,
      ),
    };
  },
);

/** starsAsBlackBodies is the topic on the luminosity, size and brightness of stars. */
export const starsAsBlackBodies: TopicDef = {
  id: "stars-as-black-bodies",
  title: t("Stars as Black Bodies", "作为黑体的恒星"),
  summary: t(
    "Use L = 4πR²σT⁴ to compare a star's luminosity with the Sun's, find its radius from its luminosity and temperature, and find the power per square metre its light brings to the Earth.",
    "利用 L = 4πR²σT⁴ 把恒星的光度与太阳比较，由光度和温度求半径，并求它的光照到地球上每平方米的功率。",
  ),
  strand: "modern",
  prerequisites: ["cosmic-microwave-background"],
  encompasses: [],
  intro: t(
    `A star is far too distant to measure with a ruler, yet we know the sizes of many. The trick is that stars shine almost as black bodies.

Their colour gives their temperature, their brightness and distance give the power they pour out, and the Stefan–Boltzmann law ties these to the area of the glowing surface.

In this lesson we weigh up stars by their light.`,
    `恒星远得无法用尺子量，但我们知道许多恒星的大小。秘诀在于恒星发光几乎就像黑体。

它们的颜色给出温度，亮度和距离给出它们发出的功率，斯特藩–玻尔兹曼定律把这些与发光表面的面积联系起来。

这节课凭星光来衡量恒星。`,
  ),
  knowledgePoints: [lumKP, radiusKP, fluxKP],
};

// Particle tracks

const trackCases: readonly (readonly [number, number])[] = [
  [1, 1],
  [2, 0.5],
  [0.5, 2],
  [1.5, 3],
  [4, 1.2],
  [0.2, 0.8],
  [3.8, 10],
  [1, 0.05],
  [2, 2.5],
  [0.8, 0.3],
  [4, 50],
  [1.2, 0.15],
];

const pTrackKP = quantityKP(
  "momentum-from-a-track",
  t("Momentum from a track", "由径迹求动量"),
  t(
    `A charged particle crossing a magnetic field $B$ at right angles bends into a circle of radius $r = p/qB$, and this holds at any speed if $p$ is the relativistic momentum. For a particle of charge $e$ it is handy to measure momentum by $pc$ in MeV:

$$pc = ecBr = 299.8\\ \\mathrm{MeV} \\times \\frac{B}{1\\ \\mathrm{T}} \\times \\frac{r}{1\\ \\mathrm{m}}.$$

Detectors at colliders measure the curvature of tracks to find each particle's momentum.

> **Watch out.** The radius gives the momentum, not the speed or the energy. The factor is $299.8\\ \\mathrm{MeV}$ per tesla-metre: $c$ times $e$ in these units.`,
    `垂直穿过磁场 $B$ 的带电粒子弯成半径为 $r = p/qB$ 的圆，只要 $p$ 取相对论动量，这对任何速度都成立。对电荷为 $e$ 的粒子，用以 MeV 为单位的 $pc$ 来量动量很方便：

$$pc = ecBr = 299.8\\ \\mathrm{MeV} \\times \\frac{B}{1\\ \\mathrm{T}} \\times \\frac{r}{1\\ \\mathrm{m}}。$$

对撞机上的探测器就是通过测量径迹的曲率求出每个粒子的动量。

> **注意。** 半径给出的是动量，不是速度或能量。因子是每特斯拉·米 $299.8\\ \\mathrm{MeV}$：即这些单位下的 $c$ 乘以 $e$。`,
  ),
  trackCases,
  ([B, r]) => {
    const pc = PC_PER_TM * B * r;
    return {
      prompt: t(
        `A singly charged particle leaves a circular track of radius $${r}\\ \\mathrm{m}$ in a field of $${B}\\ \\mathrm{T}$ perpendicular to its motion. What is its momentum $pc$? Take $ec = 299.8\\ \\mathrm{MeV/(T{\\cdot}m)}$.`,
        `一个带一个单位电荷的粒子在垂直于其运动的 $${B}\\ \\mathrm{T}$ 磁场中留下半径为 $${r}\\ \\mathrm{m}$ 的圆形径迹。它的动量 $pc$ 是多少？取 $ec = 299.8\\ \\mathrm{MeV/(T{\\cdot}m)}$。`,
      ),
      answer: pc,
      unit: "MeV",
      mistakes: [
        miss((PC_PER_TM * B) / r, "r = p/qB, so p grows with r: multiply by the radius.", "r = p/qB，所以 p 随 r 增大：要乘以半径。"),
        miss(0.2998 * B * r, "0.2998 gives pc in GeV; convert to MeV.", "0.2998 给出的是以 GeV 为单位的 pc；要化成 MeV。"),
        miss((PC_PER_TM * B * r) / 2, "pc = ecBr with no factor ½.", "pc = ecBr，没有因子 ½。"),
      ],
      reason: t(
        `$pc = 299.8 \\times ${B} \\times ${r} = ${qv(pc, "MeV")}$.`,
        `$pc = 299.8 \\times ${B} \\times ${r} = ${qv(pc, "MeV")}$。`,
      ),
      check: t(
        `Dividing back, $${sh(pc)}/(299.8 \\times ${B}) = ${sh(pc / (PC_PER_TM * B))}\\ \\mathrm{m}$ is the radius. ✓`,
        `除回去，$${sh(pc)}/(299.8 \\times ${B}) = ${sh(pc / (PC_PER_TM * B))}\\ \\mathrm{m}$，正是半径。✓`,
      ),
    };
  },
);

/** Charged is a singly charged particle and its rest energy in MeV. */
interface Charged {
  readonly en: string;
  readonly zh: string;
  readonly m: number;
}

const electronP: Charged = { en: "an electron", zh: "电子", m: 0.511 };
const muonP: Charged = { en: "a muon", zh: "μ 子", m: 105.66 };
const pionP: Charged = { en: "a charged pion", zh: "带电 π 介子", m: 139.57 };
const protonP: Charged = { en: "a proton", zh: "质子", m: 938.27 };
const kaonP: Charged = { en: "a charged kaon", zh: "带电 K 介子", m: 493.68 };

const keCases: readonly (readonly [Charged, number, number])[] = [
  [protonP, 1, 2],
  [muonP, 1.5, 0.5],
  [pionP, 2, 0.3],
  [electronP, 0.1, 0.05],
  [protonP, 2, 0.5],
  [kaonP, 1, 2],
  [muonP, 0.5, 1],
  [electronP, 0.5, 0.2],
  [pionP, 1, 1],
  [protonP, 4, 1.5],
  [kaonP, 2, 0.4],
  [electronP, 0.02, 0.1],
];

const keKP = quantityKP(
  "kinetic-energy-from-a-track",
  t("Kinetic energy from a track", "由径迹求动能"),
  t(
    `Once the track has given $pc$, the particle's identity gives its rest energy $mc^2$, and the energy follows from

$$E = \\sqrt{(pc)^2 + (mc^2)^2}, \\qquad K = E - mc^2.$$

For $pc \\ll mc^2$ this reduces to $K \\approx (pc)^2/2mc^2$; for $pc \\gg mc^2$, $K \\approx pc$.

> **Watch out.** Use $K = (pc)^2/2mc^2$ only when $pc$ is much less than $mc^2$; otherwise it overestimates. And $E$ includes the rest energy, so subtract it for $K$.`,
    `径迹给出 $pc$ 以后，粒子的种类给出它的静能 $mc^2$，能量由下式求出：

$$E = \\sqrt{(pc)^2 + (mc^2)^2}, \\qquad K = E - mc^2。$$

当 $pc \\ll mc^2$ 时它化为 $K \\approx (pc)^2/2mc^2$；当 $pc \\gg mc^2$ 时，$K \\approx pc$。

> **注意。** 只有当 $pc$ 远小于 $mc^2$ 时才能用 $K = (pc)^2/2mc^2$，否则会高估。$E$ 含有静能，求 $K$ 时要减去。`,
  ),
  keCases,
  ([p, B, r]) => {
    const pc = PC_PER_TM * B * r;
    const E = Math.sqrt(pc * pc + p.m * p.m);
    const K = E - p.m;
    return {
      prompt: t(
        `The track of ${p.en} ($mc^2 = ${p.m}\\ \\mathrm{MeV}$) in a field of $${B}\\ \\mathrm{T}$ is a circle of radius $${r}\\ \\mathrm{m}$. What is its kinetic energy? Take $ec = 299.8\\ \\mathrm{MeV/(T{\\cdot}m)}$.`,
        `${p.zh}（$mc^2 = ${p.m}\\ \\mathrm{MeV}$）在 $${B}\\ \\mathrm{T}$ 磁场中的径迹是半径为 $${r}\\ \\mathrm{m}$ 的圆。它的动能是多少？取 $ec = 299.8\\ \\mathrm{MeV/(T{\\cdot}m)}$。`,
      ),
      answer: K,
      unit: "MeV",
      mistakes: [
        miss(
          (pc * pc) / (2 * p.m),
          "At this momentum use E = √((pc)² + (mc²)²); the Newtonian p²/2m is not good enough.",
          "在这个动量下要用 E = √((pc)² + (mc²)²)；牛顿的 p²/2m 不够准确。",
        ),
        miss(E, "That is the total energy; subtract mc².", "这是总能量；要减去 mc²。"),
        miss(pc, "K equals pc only for a massless particle.", "只有无质量粒子才有 K = pc。"),
      ],
      reason: t(
        `$pc = 299.8 \\times ${B} \\times ${r} = ${sh(pc)}\\ \\mathrm{MeV}$, so $E = \\sqrt{${sh(pc)}^2 + ${p.m}^2} = ${sh(E, 5)}\\ \\mathrm{MeV}$ and $K = ${sh(E, 5)} - ${p.m} = ${qv(K, "MeV")}$.`,
        `$pc = 299.8 \\times ${B} \\times ${r} = ${sh(pc)}\\ \\mathrm{MeV}$，所以 $E = \\sqrt{${sh(pc)}^2 + ${p.m}^2} = ${sh(E, 5)}\\ \\mathrm{MeV}$，$K = ${sh(E, 5)} - ${p.m} = ${qv(K, "MeV")}$。`,
      ),
      check: t(
        `The speed is $v/c = pc/E = ${sh(pc / E)}$, below 1, and $K$ lies between $pc - mc^2$ and $pc$. ✓`,
        `速度 $v/c = pc/E = ${sh(pc / E)}$，小于 1，$K$ 在 $pc - mc^2$ 与 $pc$ 之间。✓`,
      ),
    };
  },
);

const radiusTrackCases: readonly (readonly [Charged, number, number])[] = [
  [protonP, 500, 2],
  [muonP, 200, 1.5],
  [electronP, 10, 0.5],
  [pionP, 300, 2],
  [protonP, 50, 1],
  [kaonP, 1000, 4],
  [electronP, 1, 0.2],
  [muonP, 1000, 2],
  [protonP, 2000, 4],
  [pionP, 100, 0.5],
  [kaonP, 200, 1],
  [electronP, 0.5, 0.01],
];

const rTrackKP = quantityKP(
  "radius-of-a-fast-particle-s-track",
  t("The radius of a fast particle's track", "高速粒子径迹的半径"),
  t(
    `To predict how sharply a particle of known kinetic energy will bend, find its momentum first:

$$pc = \\sqrt{K^2 + 2Kmc^2}, \\qquad r = \\frac{pc}{ecB} = \\frac{pc}{299.8\\ \\mathrm{MeV} \\times B/\\mathrm{T}}\\ \\mathrm{m}.$$

Faster particles bend less; at a given energy, lighter particles have less momentum and bend more.

> **Watch out.** The Newtonian $pc = \\sqrt{2Kmc^2}$ is wrong once $K$ is comparable with $mc^2$, and it is far wrong for electrons of an MeV or more.`,
    `要预言动能已知的粒子弯得多厉害，先求它的动量：

$$pc = \\sqrt{K^2 + 2Kmc^2}, \\qquad r = \\frac{pc}{ecB} = \\frac{pc}{299.8\\ \\mathrm{MeV} \\times B/\\mathrm{T}}\\ \\mathrm{m}。$$

越快的粒子弯得越少；能量相同时，较轻的粒子动量较小，弯得更厉害。

> **注意。** 当 $K$ 与 $mc^2$ 可比时，牛顿的 $pc = \\sqrt{2Kmc^2}$ 就不对了；对 1 MeV 以上的电子更是错得厉害。`,
  ),
  radiusTrackCases,
  ([p, K, B]) => {
    const pc = Math.sqrt(K * K + 2 * K * p.m);
    const r = pc / (PC_PER_TM * B);
    return {
      prompt: t(
        `${p.en.charAt(0).toUpperCase()}${p.en.slice(1)} ($mc^2 = ${p.m}\\ \\mathrm{MeV}$) with kinetic energy $${K}\\ \\mathrm{MeV}$ moves at right angles to a field of $${B}\\ \\mathrm{T}$. What is the radius of its track? Take $ec = 299.8\\ \\mathrm{MeV/(T{\\cdot}m)}$.`,
        `动能为 $${K}\\ \\mathrm{MeV}$ 的${p.zh}（$mc^2 = ${p.m}\\ \\mathrm{MeV}$）垂直于 $${B}\\ \\mathrm{T}$ 的磁场运动。它的径迹半径是多少？取 $ec = 299.8\\ \\mathrm{MeV/(T{\\cdot}m)}$。`,
      ),
      answer: r,
      unit: "m",
      mistakes: [
        miss(Math.sqrt(2 * K * p.m) / (PC_PER_TM * B), "Use the relativistic pc = √(K² + 2Kmc²).", "要用相对论的 pc = √(K² + 2Kmc²)。"),
        miss(K / (PC_PER_TM * B), "pc equals K only for a massless particle.", "只有无质量粒子才有 pc = K。"),
        miss((K + p.m) / (PC_PER_TM * B), "K + mc² is the total energy E, not pc.", "K + mc² 是总能量 E，不是 pc。"),
      ],
      reason: t(
        `$pc = \\sqrt{${K}^2 + 2 \\times ${K} \\times ${p.m}} = ${sh(pc)}\\ \\mathrm{MeV}$, so $r = ${sh(pc)}/(299.8 \\times ${B}) = ${qv(r, "m")}$.`,
        `$pc = \\sqrt{${K}^2 + 2 \\times ${K} \\times ${p.m}} = ${sh(pc)}\\ \\mathrm{MeV}$，所以 $r = ${sh(pc)}/(299.8 \\times ${B}) = ${qv(r, "m")}$。`,
      ),
      check: t(
        `$E = ${K} + ${p.m} = ${sh(K + p.m, 5)}\\ \\mathrm{MeV}$ and $\\sqrt{E^2 - (mc^2)^2} = ${sh(Math.sqrt((K + p.m) ** 2 - p.m ** 2))}\\ \\mathrm{MeV}$, the same $pc$. ✓`,
        `$E = ${K} + ${p.m} = ${sh(K + p.m, 5)}\\ \\mathrm{MeV}$，$\\sqrt{E^2 - (mc^2)^2} = ${sh(Math.sqrt((K + p.m) ** 2 - p.m ** 2))}\\ \\mathrm{MeV}$，是同一个 $pc$。✓`,
      ),
    };
  },
);

/** particleTracks is the topic on measuring particles by the curvature of their tracks. */
export const particleTracks: TopicDef = {
  id: "particle-tracks",
  title: t("Particle Tracks in a Magnetic Field", "磁场中的粒子径迹"),
  summary: t(
    "Read a particle's momentum pc = ecBr from the radius of its track, find its kinetic energy from its momentum and rest energy, and predict the radius of the track of a fast particle of given energy.",
    "由径迹半径读出粒子的动量 pc = ecBr，由动量和静能求动能，并预言给定能量的高速粒子径迹半径。",
  ),
  strand: "modern",
  prerequisites: ["circular-motion-in-a-magnetic-field", "relativistic-momentum-and-energy"],
  encompasses: [],
  intro: t(
    `Bubble chambers once showed particle collisions as delicate curling lines; today's silicon detectors record the same curves electronically. In both, a magnetic field bends each track, and the bend tells the momentum.

At these energies the particles are relativistic, so the momentum must be tied to the energy by Einstein's relation, not by Newton's.

In this lesson we read momentum and energy from tracks.`,
    `气泡室曾把粒子碰撞显示为纤细卷曲的线条；今天的硅探测器以电子方式记录同样的曲线。两者中，磁场都使每条径迹弯曲，而弯曲程度说明了动量。

在这样的能量下粒子是相对论性的，所以动量与能量要用爱因斯坦的关系而不是牛顿的关系联系起来。

这节课从径迹中读出动量和能量。`,
  ),
  knowledgePoints: [pTrackKP, keKP, rTrackKP],
};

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

/** HBAR is the reduced Planck constant in J·s, H the Planck constant in J·s and HEV it in eV·s. */
const HBAR = 1.0546e-34;
const H = 6.626e-34;
const HEV = 4.1357e-15;
/** c is the speed of light in m/s, e the elementary charge in C and me the electron's mass in kg. */
const c = 3e8;
const e = 1.6e-19;
const me = 9.11e-31;
/** eps0 is the permittivity of free space in F/m. */
const eps0 = 8.85e-12;
/** A0 is the Bohr radius in m and RY the Rydberg energy in eV. */
const A0 = 5.29e-11;
const RY = 13.6;
/** ALPHA is the fine-structure constant and MEC2 the electron's rest energy in eV. */
const ALPHA = 1 / 137;
const MEC2 = 0.511e6;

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

// Hyperfine structure and the 21 cm line

/** hfCases are an atom's names, the nucleus's g-factor, its mass in electron masses, and the principal quantum number of the s state. */
const hfCases: readonly (readonly [string, string, number, number, number])[] = [
  ["hydrogen", "氢原子", 5.586, 1836, 1],
  ["hydrogen", "氢原子", 5.586, 1836, 2],
  ["hydrogen", "氢原子", 5.586, 1836, 3],
  ["hydrogen", "氢原子", 5.586, 1836, 4],
  ["hydrogen", "氢原子", 5.586, 1836, 5],
  ["muonium (an electron bound to a positive muon)", "μ 子素（电子与正 μ 子的束缚态）", 2.002, 207, 1],
  ["muonium (an electron bound to a positive muon)", "μ 子素（电子与正 μ 子的束缚态）", 2.002, 207, 2],
  ["muonium (an electron bound to a positive muon)", "μ 子素（电子与正 μ 子的束缚态）", 2.002, 207, 3],
  ["tritium", "氚原子", 5.958, 5497, 1],
  ["tritium", "氚原子", 5.958, 5497, 2],
  ["tritium", "氚原子", 5.958, 5497, 3],
  ["muonium (an electron bound to a positive muon)", "μ 子素（电子与正 μ 子的束缚态）", 2.002, 207, 4],
];

/** hfFreq is the hyperfine splitting of an s state as a frequency in Hz, for a nucleus of spin ½ with g-factor g and mass ratio M/mₑ, without the reduced-mass correction. */
const hfFreq = (g: number, ratio: number, n: number): number => ((4 / 3) * g * (1 / ratio) * ALPHA ** 4 * MEC2) / (HEV * n ** 3);

/** F21 is the measured frequency of the 21 cm line in MHz. */
const F21 = 1420.4;

const hfIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `The proton is a small magnet too, with magnetic moment $\\mu_p = g_p\\frac{e}{2m_p}\\mathbf{S}_p$, $g_p = 5.586$. Its interaction with the electron's spin splits each level a little further, the **hyperfine structure**. In the ground state the electron and proton spins combine to total spin $1$ (triplet) or $0$ (singlet), and first-order perturbation theory gives the splitting

$$\\Delta E = \\frac{4}{3}\\,g_p\\frac{m_e}{m_p}\\,\\alpha^{4}m_ec^{2}\\cdot\\frac{1}{n^{3}}\\quad(\\text{for } s \\text{ states}).$$

For hydrogen's ground state it is $5.88 \\times 10^{-6}\\ \\mathrm{eV}$, a photon of frequency $1420\\ \\mathrm{MHz}$ and wavelength $21\\ \\mathrm{cm}$.

${enExtra}`,
    `质子也是一个小磁体，磁矩 $\\mu_p = g_p\\frac{e}{2m_p}\\mathbf{S}_p$，$g_p = 5.586$。它与电子自旋的相互作用使每个能级再分裂一点，这就是**超精细结构**。在基态，电子和质子的自旋合成总自旋 $1$（三重态）或 $0$（单态），一级微扰论给出分裂

$$\\Delta E = \\frac{4}{3}\\,g_p\\frac{m_e}{m_p}\\,\\alpha^{4}m_ec^{2}\\cdot\\frac{1}{n^{3}}\\quad(\\text{对 } s \\text{ 态}).$$

氢原子基态的分裂为 $5.88 \\times 10^{-6}\\ \\mathrm{eV}$，对应频率 $1420\\ \\mathrm{MHz}$、波长 $21\\ \\mathrm{cm}$ 的光子。

${zhExtra}`,
  );

const hfKP = quantityKP(
  "hyperfine-splitting-of-an-s-state",
  t("The hyperfine splitting of an s state", "s 态的超精细分裂"),
  hfIntro(
    `The same formula serves any nucleus of spin $\\frac{1}{2}$: replace $g_p$ and $m_p$ by the nucleus's own. A lighter nucleus is a stronger magnet, so muonium splits about three times wider than hydrogen.

> **Watch out.** The splitting falls as $1/n^{3}$, not $1/n^{2}$: the electron's density at the nucleus falls that fast.`,
    `同样的公式适用于任何自旋为 $\\frac{1}{2}$ 的核：把 $g_p$ 和 $m_p$ 换成该核自己的值。核越轻磁性越强，所以 μ 子素的分裂约为氢原子的三倍。

> **注意。** 分裂按 $1/n^{3}$ 减小，不是 $1/n^{2}$：电子在核处的密度减小得这么快。`,
  ),
  hfCases,
  ([en, zh, g, ratio, n]) => {
    const f = hfFreq(g, ratio, n) / 1e6;
    return {
      prompt: t(
        `The nucleus of ${en} has spin $\\frac{1}{2}$, $g = ${g}$ and mass $${ratio}m_e$. Ignoring the reduced mass, what is the hyperfine splitting of its $${n}s$ level, as a frequency? ($\\alpha = 1/137$, $m_ec^{2} = 0.511\\ \\mathrm{MeV}$, $h = 4.136 \\times 10^{-15}\\ \\mathrm{eV \\cdot s}$)`,
        `${zh}的核自旋为 $\\frac{1}{2}$，$g = ${g}$，质量为 $${ratio}m_e$。忽略约化质量，它的 $${n}s$ 能级的超精细分裂以频率表示是多少？（$\\alpha = 1/137$，$m_ec^{2} = 0.511\\ \\mathrm{MeV}$，$h = 4.136 \\times 10^{-15}\\ \\mathrm{eV \\cdot s}$）`,
      ),
      answer: f,
      unit: "MHz",
      mistakes: [
        ...(n > 1 ? [miss(f * n, "s-state splittings fall as 1/n³, not 1/n².", "s 态分裂按 1/n³ 减小，不是 1/n²。")] : []),
        miss(f * 0.75, "The factor is 4/3.", "因子是 4/3。"),
        miss(f * 2 * Math.PI, "Divide the energy by h, not ħ.", "能量要除以 h，不是 ħ。"),
      ],
      reason: t(
        `$\\alpha^{4}m_ec^{2} = \\frac{511\\,000}{137^{4}} \\approx ${sh(ALPHA ** 4 * MEC2)}\\ \\mathrm{eV}$, so

$$\\Delta E = \\frac{4}{3} \\times ${g} \\times \\frac{1}{${ratio}} \\times ${sh(ALPHA ** 4 * MEC2)} \\times \\frac{1}{${n}^{3}} \\approx ${sh(f * 1e6 * HEV)}\\ \\mathrm{eV},$$

and $f = \\Delta E/h \\approx ${qv(f, "MHz")}$.`,
        `$\\alpha^{4}m_ec^{2} = \\frac{511\\,000}{137^{4}} \\approx ${sh(ALPHA ** 4 * MEC2)}\\ \\mathrm{eV}$，所以

$$\\Delta E = \\frac{4}{3} \\times ${g} \\times \\frac{1}{${ratio}} \\times ${sh(ALPHA ** 4 * MEC2)} \\times \\frac{1}{${n}^{3}} \\approx ${sh(f * 1e6 * HEV)}\\ \\mathrm{eV},$$

$f = \\Delta E/h \\approx ${qv(f, "MHz")}$。`,
      ),
      check: t(
        `Hydrogen's ground state gives $${sh(hfFreq(5.586, 1836, 1) / 1e6, 4)}\\ \\mathrm{MHz}$ by this formula, against $1420.4\\ \\mathrm{MHz}$ measured. ✓`,
        `用这个公式，氢原子基态得 $${sh(hfFreq(5.586, 1836, 1) / 1e6, 4)}\\ \\mathrm{MHz}$，实测为 $1420.4\\ \\mathrm{MHz}$。✓`,
      ),
    };
  },
);

/** C_KMS is the speed of light in km/s. */
const C_KMS = 3e5;
/** dopplerCases are the frequency in MHz at which a cloud's 21 cm line is observed. */
const dopplerCases: readonly number[] = [1420.0, 1419.5, 1421.0, 1418.2, 1420.9, 1417.0, 1415.4, 1422.1, 1419.0, 1410.0, 1400.0, 1421.5];

const dopplerKP = quantityKP(
  "velocities-from-the-21-cm-line",
  t("Velocities from the 21 cm line", "由 21 cm 谱线求速度"),
  hfIntro(
    `The upper level lives about ten million years, but there is so much hydrogen between the stars that the $1420.4\\ \\mathrm{MHz}$ line is one of the brightest in radio astronomy, and radio waves pass through dust. Its Doppler shift gives a cloud's velocity along the line of sight:

$$v = c\\,\\frac{f_0 - f}{f_0},$$

positive when the cloud recedes. Mapping these velocities across the sky revealed the spiral arms of our Galaxy and the rotation curves that point to dark matter.

> **Watch out.** A **lower** observed frequency means the cloud moves **away**.`,
    `上能级的寿命约为一千万年，但星际氢非常多，所以 $1420.4\\ \\mathrm{MHz}$ 谱线是射电天文中最亮的谱线之一，而且射电波能穿透尘埃。它的多普勒频移给出气体云沿视线方向的速度：

$$v = c\\,\\frac{f_0 - f}{f_0},$$

气体云远离时为正。在全天测绘这些速度，揭示了银河系的旋臂，以及指向暗物质的自转曲线。

> **注意。** 观测频率**较低**表示气体云在**远离**。`,
  ),
  dopplerCases,
  (f) => {
    const v = (C_KMS * (F21 - f)) / F21;
    return {
      prompt: t(
        `The 21 cm line, emitted at $${F21}\\ \\mathrm{MHz}$, is observed from a hydrogen cloud at $${f}\\ \\mathrm{MHz}$. What is the cloud's velocity along the line of sight, taking recession as positive? ($c = 3 \\times 10^{5}\\ \\mathrm{km/s}$)`,
        `21 cm 谱线的发射频率为 $${F21}\\ \\mathrm{MHz}$，从某氢气云观测到的频率为 $${f}\\ \\mathrm{MHz}$。以远离为正，气体云沿视线方向的速度是多少？（$c = 3 \\times 10^{5}\\ \\mathrm{km/s}$）`,
      ),
      answer: v,
      unit: "km/s",
      mistakes: [
        miss(-v, "A lower frequency means recession: v = c(f₀ − f)/f₀.", "频率降低表示远离：v = c(f₀ − f)/f₀。"),
        miss(v * 1000, "c is 3 × 10⁵ km/s here, and the answer is in km/s.", "这里 c 取 3 × 10⁵ km/s，答案以 km/s 表示。"),
        miss(
          (F21 - f) * 21.1,
          "Use the fractional shift times c, not the shift times the wavelength in cm.",
          "要用相对频移乘以 c，而不是频移乘以以 cm 计的波长。",
        ),
      ],
      reason: t(
        `$$v = c\\,\\frac{f_0 - f}{f_0} = 3 \\times 10^{5} \\times \\frac{${sh(F21 - f)}}{${F21}} \\approx ${qv(v, "km/s")}.$$`,
        `$$v = c\\,\\frac{f_0 - f}{f_0} = 3 \\times 10^{5} \\times \\frac{${sh(F21 - f)}}{${F21}} \\approx ${qv(v, "km/s")}.$$`,
      ),
      check: t(
        v > 0
          ? `Positive: the line is shifted to lower frequency, so the cloud recedes. ✓`
          : `Negative: the line is shifted to higher frequency, so the cloud approaches. ✓`,
        v > 0 ? `为正：谱线移向低频，所以气体云在远离。✓` : `为负：谱线移向高频，所以气体云在靠近。✓`,
      ),
    };
  },
);

/** T21 is the 21 cm transition energy divided by Boltzmann's constant, in K. */
const T21 = 0.0682;

/** popCases are temperatures in K. */
const popCases: readonly number[] = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2.7, 0.03, 0.07, 0.15, 0.3];

const popKP = quantityKP(
  "populations-of-the-hyperfine-levels",
  t("Populations of the hyperfine levels", "超精细能级的布居"),
  hfIntro(
    `In thermal equilibrium at temperature $T$, the ratio of atoms in the upper (triplet) level to the lower (singlet) level is

$$\\frac{N_1}{N_0} = \\frac{3}{1}\\,e^{-\\Delta E/k_BT},\\qquad \\frac{\\Delta E}{k_B} = 0.0682\\ \\mathrm{K}.$$

The triplet has three states and the singlet one. Since $0.0682\\ \\mathrm{K}$ is far below any interstellar temperature, the ratio is almost exactly $3$.

> **Watch out.** Include the degeneracies: three states above, one below.`,
    `在温度 $T$ 的热平衡中，处于上能级（三重态）与下能级（单态）的原子数之比为

$$\\frac{N_1}{N_0} = \\frac{3}{1}\\,e^{-\\Delta E/k_BT},\\qquad \\frac{\\Delta E}{k_B} = 0.0682\\ \\mathrm{K}.$$

三重态有三个态，单态只有一个。由于 $0.0682\\ \\mathrm{K}$ 远低于任何星际温度，这个比值几乎恰好是 $3$。

> **注意。** 要计入简并度：上面三个态，下面一个态。`,
  ),
  popCases,
  (T) => {
    const r = 3 * Math.exp(-T21 / T);
    return {
      prompt: t(
        `Hydrogen atoms are in equilibrium at $${T}\\ \\mathrm{K}$. What is the ratio of the number in the upper hyperfine level of the ground state to the number in the lower? ($\\Delta E/k_B = 0.0682\\ \\mathrm{K}$)`,
        `氢原子在 $${T}\\ \\mathrm{K}$ 下处于平衡。基态上超精细能级与下超精细能级的原子数之比是多少？（$\\Delta E/k_B = 0.0682\\ \\mathrm{K}$）`,
      ),
      answer: r,
      unit: "",
      mistakes: [
        miss(r / 3, "The upper level is a triplet: three states.", "上能级是三重态：有三个态。"),
        miss(r / 9, "The ratio of degeneracies is 3/1, not 1/3.", "简并度之比是 3/1，不是 1/3。"),
        miss(3 * Math.exp(T21 / T), "The Boltzmann factor is e^(−ΔE/kT).", "玻尔兹曼因子是 e^(−ΔE/kT)。"),
      ],
      reason: t(
        `$$\\frac{N_1}{N_0} = 3e^{-0.0682/${T}} = 3 \\times ${sh(Math.exp(-T21 / T))} \\approx ${sh(r)}.$$`,
        `$$\\frac{N_1}{N_0} = 3e^{-0.0682/${T}} = 3 \\times ${sh(Math.exp(-T21 / T))} \\approx ${sh(r)}.$$`,
      ),
      check: t(
        `Between $0$ and $3$, approaching $3$ as $T$ rises well above $0.0682\\ \\mathrm{K}$. ✓`,
        `在 $0$ 与 $3$ 之间，当 $T$ 远高于 $0.0682\\ \\mathrm{K}$ 时趋于 $3$。✓`,
      ),
    };
  },
);

/** hyperfineStructureAndThe21CmLine teaches the hyperfine splitting of s states, velocities from the 21 cm line, and the populations of the hyperfine levels. */
export const hyperfineStructureAndThe21CmLine: TopicDef = {
  id: "hyperfine-structure-and-the-21-cm-line",
  title: t("Hyperfine Structure and the 21 cm Line", "超精细结构与 21 cm 谱线"),
  summary: t(
    "Find the hyperfine splitting (4/3)g(mₑ/M)α⁴mₑc²/n³ of an s state, a hydrogen cloud's velocity from the Doppler shift of the 21 cm line, and the populations 3e^(−ΔE/kT) of the two hyperfine levels.",
    "求 s 态的超精细分裂 (4/3)g(mₑ/M)α⁴mₑc²/n³，由 21 cm 谱线的多普勒频移求氢气云的速度，以及两个超精细能级的布居 3e^(−ΔE/kT)。",
  ),
  strand: "modern",
  prerequisites: ["fine-structure-of-hydrogen"],
  encompasses: [],
  intro: t(
    `Fine structure splits hydrogen's levels by about $10^{-4}\\ \\mathrm{eV}$. Look closer and even the ground state is split in two, by a thousand times less: the proton's own small magnetism, interacting with the electron's spin.

That tiny splitting gives one of the most important lines in astronomy. Its photons, of wavelength 21 centimetres, come from the cold hydrogen between the stars and pass through the dust that hides visible light.

In this lesson you compute the splitting for hydrogen and its cousins, use the line to measure the motion of distant gas, and find how atoms share the two levels.`,
    `精细结构使氢原子能级分裂约 $10^{-4}\\ \\mathrm{eV}$。再仔细看，连基态也分裂为两个，分裂小一千倍：这是质子自身微弱的磁性与电子自旋相互作用的结果。

这个微小的分裂产生了天文学中最重要的谱线之一。它的光子波长为 21 厘米，来自星际的冷氢，并能穿过遮住可见光的尘埃。

这节课计算氢原子及其同类的分裂，用这条谱线测量远处气体的运动，并求原子在两个能级间的分布。`,
  ),
  knowledgePoints: [hfKP, dopplerKP, popKP],
};

// The quadratic Stark effect

/** alphaH is the static polarizability of hydrogen's ground state, (9/2)·4πε₀a₀³, in C·m²/V. */
const alphaH = 4.5 * 4 * Math.PI * eps0 * A0 ** 3;

const starkIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `An electric field $\\mathcal{E}$ along $z$ adds $H' = e\\mathcal{E}z$ to an atom. A nondegenerate state, such as hydrogen's ground state, has no permanent dipole moment, so the first-order shift $\\langle H'\\rangle$ vanishes by parity. The first shift is at **second order**, quadratic in the field:

$$E^{(2)} = -\\frac{1}{2}\\alpha\\mathcal{E}^{2},\\qquad \\alpha = 2e^{2}\\sum_{m \\ne 0}\\frac{|\\langle m|z|0\\rangle|^{2}}{E_m - E_0}.$$

Here $\\alpha$ is the **polarizability**: the field induces a dipole $p = \\alpha\\mathcal{E}$, and the energy is half of $-p\\mathcal{E}$ because the dipole grows as the field is turned on. For hydrogen's ground state the sum can be done exactly: $\\alpha = \\frac{9}{2}\\,4\\pi\\varepsilon_0a_0^{3}$.

${enExtra}`,
    `沿 $z$ 方向的电场 $\\mathcal{E}$ 给原子加上 $H' = e\\mathcal{E}z$。非简并态，例如氢原子基态，没有永久偶极矩，所以由于宇称，一级修正 $\\langle H'\\rangle$ 为零。第一个移动出现在**二级**，与场强的平方成正比：

$$E^{(2)} = -\\frac{1}{2}\\alpha\\mathcal{E}^{2},\\qquad \\alpha = 2e^{2}\\sum_{m \\ne 0}\\frac{|\\langle m|z|0\\rangle|^{2}}{E_m - E_0}.$$

这里 $\\alpha$ 是**极化率**：场感生偶极矩 $p = \\alpha\\mathcal{E}$，能量是 $-p\\mathcal{E}$ 的一半，因为偶极矩是随场的建立而增长的。对氢原子基态，求和可以精确完成：$\\alpha = \\frac{9}{2}\\,4\\pi\\varepsilon_0a_0^{3}$。

${zhExtra}`,
  );

/** shiftCases are a field in MV/m. */
const shiftCases: readonly number[] = [1, 2, 5, 10, 20, 50, 100, 3, 7, 15, 30, 70];

const shiftKP = quantityKP(
  "stark-shift-of-hydrogens-ground-state",
  t("The Stark shift of hydrogen's ground state", "氢原子基态的斯塔克移动"),
  starkIntro(
    `The shift is tiny for fields reachable in a laboratory: a few megahertz at $10\\ \\mathrm{MV/m}$.

> **Watch out.** Keep the $\\frac{1}{2}$, and $\\alpha$ includes the factor $4\\pi\\varepsilon_0$.`,
    `对实验室中能达到的场，这个移动很小：$10\\ \\mathrm{MV/m}$ 时只有几兆赫。

> **注意。** 保留 $\\frac{1}{2}$，并且 $\\alpha$ 中包含因子 $4\\pi\\varepsilon_0$。`,
  ),
  shiftCases,
  (EMV) => {
    const E = EMV * 1e6;
    const dE = 0.5 * alphaH * E * E;
    const f = dE / H / 1e6;
    return {
      prompt: t(
        `A field of $${EMV}\\ \\mathrm{MV/m}$ is applied to hydrogen in its ground state, with polarizability $\\alpha = \\frac{9}{2}\\,4\\pi\\varepsilon_0a_0^{3}$. By how much is the level lowered, as a frequency $|\\Delta E|/h$? ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}$, $a_0 = 5.29 \\times 10^{-11}\\ \\mathrm{m}$, $h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$)`,
        `对处于基态的氢原子加 $${EMV}\\ \\mathrm{MV/m}$ 的电场，极化率 $\\alpha = \\frac{9}{2}\\,4\\pi\\varepsilon_0a_0^{3}$。能级降低了多少，以频率 $|\\Delta E|/h$ 表示？（$\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}$，$a_0 = 5.29 \\times 10^{-11}\\ \\mathrm{m}$，$h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$）`,
      ),
      answer: f,
      unit: "MHz",
      mistakes: [
        miss(2 * f, "The energy is −½αE², not −αE².", "能量是 −½αE²，不是 −αE²。"),
        miss(f / 4.5, "Hydrogen's polarizability is (9/2)·4πε₀a₀³.", "氢原子的极化率是 (9/2)·4πε₀a₀³。"),
        miss(f * 2 * Math.PI, "Divide by h, not ħ.", "要除以 h，不是 ħ。"),
      ],
      reason: t(
        `$\\alpha = 4.5 \\times 4\\pi \\times 8.85 \\times 10^{-12} \\times (5.29 \\times 10^{-11})^{3} \\approx ${sh(alphaH)}\\ \\mathrm{C \\cdot m^{2}/V}$, so

$$|\\Delta E| = \\frac{1}{2}\\alpha\\mathcal{E}^{2} = \\frac{1}{2} \\times ${sh(alphaH)} \\times (${sh(E)})^{2} \\approx ${sh(dE)}\\ \\mathrm{J},$$

and $|\\Delta E|/h \\approx ${qv(f, "MHz")}$.`,
        `$\\alpha = 4.5 \\times 4\\pi \\times 8.85 \\times 10^{-12} \\times (5.29 \\times 10^{-11})^{3} \\approx ${sh(alphaH)}\\ \\mathrm{C \\cdot m^{2}/V}$，所以

$$|\\Delta E| = \\frac{1}{2}\\alpha\\mathcal{E}^{2} = \\frac{1}{2} \\times ${sh(alphaH)} \\times (${sh(E)})^{2} \\approx ${sh(dE)}\\ \\mathrm{J},$$

$|\\Delta E|/h \\approx ${qv(f, "MHz")}$。`,
      ),
      check: t(
        `Compared with the binding energy $13.6\\ \\mathrm{eV} \\approx 3.3 \\times 10^{9}\\ \\mathrm{MHz}$, a tiny shift, which is why perturbation theory works. ✓`,
        `与结合能 $13.6\\ \\mathrm{eV} \\approx 3.3 \\times 10^{9}\\ \\mathrm{MHz}$ 相比，移动很小，所以微扰论适用。✓`,
      ),
    };
  },
);

/** dipoleCases are an atom's names, its polarizability volume α/(4πε₀) in 10⁻³⁰ m³, and the field in MV/m. */
const dipoleCases: readonly (readonly [string, string, number, number])[] = [
  ["helium", "氦", 0.205, 10],
  ["hydrogen", "氢", 0.667, 10],
  ["neon", "氖", 0.396, 5],
  ["argon", "氩", 1.64, 2],
  ["sodium", "钠", 24.1, 1],
  ["caesium", "铯", 59.4, 1],
  ["lithium", "锂", 24.3, 0.5],
  ["xenon", "氙", 4.04, 3],
  ["potassium", "钾", 43.4, 0.2],
  ["krypton", "氪", 2.48, 20],
  ["hydrogen", "氢", 0.667, 50],
  ["helium", "氦", 0.205, 100],
];

const dipoleKP = quantityKP(
  "dipole-induced-in-an-atom",
  t("The dipole induced in an atom", "原子中感生的偶极矩"),
  starkIntro(
    `Polarizabilities are usually quoted as a volume, $\\alpha/(4\\pi\\varepsilon_0)$, roughly the atom's size cubed. Then

$$p = 4\\pi\\varepsilon_0\\,\\frac{\\alpha}{4\\pi\\varepsilon_0}\\,\\mathcal{E}.$$

Alkali atoms, with one loosely bound outer electron and a nearby excited level, are about a hundred times more polarizable than noble gases.

> **Watch out.** Multiply the polarizability volume by $4\\pi\\varepsilon_0$ to get $\\alpha$ in $\\mathrm{C \\cdot m^{2}/V}$.`,
    `极化率通常以体积 $\\alpha/(4\\pi\\varepsilon_0)$ 给出，约为原子尺寸的立方。于是

$$p = 4\\pi\\varepsilon_0\\,\\frac{\\alpha}{4\\pi\\varepsilon_0}\\,\\mathcal{E}.$$

碱金属原子有一个束缚很松的外层电子和一个邻近的激发能级，极化率约为惰性气体的一百倍。

> **注意。** 极化率体积要乘以 $4\\pi\\varepsilon_0$ 才得到以 $\\mathrm{C \\cdot m^{2}/V}$ 计的 $\\alpha$。`,
  ),
  dipoleCases,
  ([en, zh, vol, EMV]) => {
    const E = EMV * 1e6;
    const p = 4 * Math.PI * eps0 * vol * 1e-30 * E;
    return {
      prompt: t(
        `The polarizability volume of ${en} is $${vol} \\times 10^{-30}\\ \\mathrm{m^3}$. What dipole moment does a field of $${EMV}\\ \\mathrm{MV/m}$ induce in one atom? ($\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}$)`,
        `${zh}的极化率体积为 $${vol} \\times 10^{-30}\\ \\mathrm{m^3}$。$${EMV}\\ \\mathrm{MV/m}$ 的场在一个原子中感生的偶极矩是多少？（$\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\mathrm{F/m}$）`,
      ),
      answer: p,
      unit: "C·m",
      mistakes: [
        miss(vol * 1e-30 * E, "Multiply by 4πε₀ to turn the volume into α.", "要乘以 4πε₀ 把体积换成 α。"),
        miss(eps0 * vol * 1e-30 * E, "The factor is 4πε₀, not ε₀.", "因子是 4πε₀，不是 ε₀。"),
        miss(p / 2, "p = αE; the ½ belongs to the energy.", "p = αE；½ 属于能量。"),
      ],
      reason: t(
        `$$p = 4\\pi\\varepsilon_0 \\times ${vol} \\times 10^{-30} \\times ${sh(E)} = 4\\pi \\times 8.85 \\times 10^{-12} \\times ${vol} \\times 10^{-30} \\times ${sh(E)} \\approx ${qv(p, "C·m")}.$$`,
        `$$p = 4\\pi\\varepsilon_0 \\times ${vol} \\times 10^{-30} \\times ${sh(E)} = 4\\pi \\times 8.85 \\times 10^{-12} \\times ${vol} \\times 10^{-30} \\times ${sh(E)} \\approx ${qv(p, "C·m")}.$$`,
      ),
      check: t(
        `As a displacement of one electron, $p/e \\approx ${sh(p / e)}\\ \\mathrm{m}$, far smaller than the atom: a gentle distortion. ✓`,
        `折合为一个电子的位移，$p/e \\approx ${sh(p / e)}\\ \\mathrm{m}$，远小于原子：只是轻微的变形。✓`,
      ),
    };
  },
);

/** ionCases are a hydrogen-like ion's symbol, its nuclear charge Z, and the field in MV/m. */
const ionCases: readonly (readonly [string, number, number])[] = [
  ["He^{+}", 2, 10],
  ["He^{+}", 2, 100],
  ["Li^{2+}", 3, 50],
  ["Li^{2+}", 3, 200],
  ["Be^{3+}", 4, 100],
  ["Be^{3+}", 4, 500],
  ["B^{4+}", 5, 200],
  ["B^{4+}", 5, 1000],
  ["C^{5+}", 6, 300],
  ["C^{5+}", 6, 1000],
  ["He^{+}", 2, 30],
  ["Li^{2+}", 3, 20],
];

const ionKP = quantityKP(
  "stark-shift-of-a-hydrogen-like-ion",
  t("The Stark shift of a hydrogen-like ion", "类氢离子的斯塔克移动"),
  starkIntro(
    `For a hydrogen-like ion of nuclear charge $Z$, the orbit shrinks as $a_0/Z$ and the energy gaps grow as $Z^{2}$. The matrix elements $|\\langle m|z|0\\rangle|^{2}$ scale as $1/Z^{2}$, so

$$\\alpha_Z = \\frac{\\alpha_H}{Z^{4}},\\qquad \\Delta E = -\\frac{1}{2}\\frac{\\alpha_H}{Z^{4}}\\mathcal{E}^{2}.$$

> **Watch out.** The polarizability falls as $Z^{4}$: $Z^{2}$ from the smaller orbit and $Z^{2}$ from the wider gaps.`,
    `对核电荷为 $Z$ 的类氢离子，轨道按 $a_0/Z$ 缩小，能级间隔按 $Z^{2}$ 增大。矩阵元 $|\\langle m|z|0\\rangle|^{2}$ 按 $1/Z^{2}$ 变化，所以

$$\\alpha_Z = \\frac{\\alpha_H}{Z^{4}},\\qquad \\Delta E = -\\frac{1}{2}\\frac{\\alpha_H}{Z^{4}}\\mathcal{E}^{2}.$$

> **注意。** 极化率按 $Z^{4}$ 减小：$Z^{2}$ 来自更小的轨道，$Z^{2}$ 来自更大的能级间隔。`,
  ),
  ionCases,
  ([ion, Z, EMV]) => {
    const E = EMV * 1e6;
    const f = (0.5 * alphaH * E * E) / Z ** 4 / H / 1e6;
    return {
      prompt: t(
        `A field of $${EMV}\\ \\mathrm{MV/m}$ acts on the ion $\\mathrm{${ion}}$ in its ground state. Hydrogen's ground state has $\\alpha_H = ${sh(alphaH)}\\ \\mathrm{C \\cdot m^{2}/V}$. By how much is the ion's level lowered, as a frequency? ($h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$)`,
        `$${EMV}\\ \\mathrm{MV/m}$ 的场作用于处于基态的离子 $\\mathrm{${ion}}$。氢原子基态 $\\alpha_H = ${sh(alphaH)}\\ \\mathrm{C \\cdot m^{2}/V}$。离子的能级降低了多少，以频率表示？（$h = 6.626 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$）`,
      ),
      answer: f,
      unit: "MHz",
      mistakes: [
        miss(f * Z ** 2, "α falls as Z⁴, not Z².", "α 按 Z⁴ 减小，不是 Z²。"),
        miss(f * Z, "α falls as Z⁴, not Z³.", "α 按 Z⁴ 减小，不是 Z³。"),
        miss(f * Z ** 4, "A tighter ion is harder to polarize: divide by Z⁴.", "更紧的离子更难极化：要除以 Z⁴。"),
      ],
      reason: t(
        `$\\alpha_Z = \\alpha_H/${Z}^{4} \\approx ${sh(alphaH / Z ** 4)}\\ \\mathrm{C \\cdot m^{2}/V}$, so

$$\\frac{|\\Delta E|}{h} = \\frac{\\alpha_Z\\mathcal{E}^{2}}{2h} = \\frac{${sh(alphaH / Z ** 4)} \\times (${sh(E)})^{2}}{2 \\times 6.626 \\times 10^{-34}} \\approx ${qv(f, "MHz")}.$$`,
        `$\\alpha_Z = \\alpha_H/${Z}^{4} \\approx ${sh(alphaH / Z ** 4)}\\ \\mathrm{C \\cdot m^{2}/V}$，所以

$$\\frac{|\\Delta E|}{h} = \\frac{\\alpha_Z\\mathcal{E}^{2}}{2h} = \\frac{${sh(alphaH / Z ** 4)} \\times (${sh(E)})^{2}}{2 \\times 6.626 \\times 10^{-34}} \\approx ${qv(f, "MHz")}.$$`,
      ),
      check: t(
        `The same field would shift hydrogen $${Z ** 4}$ times more, $${sh(f * Z ** 4)}\\ \\mathrm{MHz}$. ✓`,
        `同样的场使氢原子移动大 $${Z ** 4}$ 倍，为 $${sh(f * Z ** 4)}\\ \\mathrm{MHz}$。✓`,
      ),
    };
  },
);

/** quadraticStarkEffect teaches the second-order Stark shift of hydrogen's ground state, the dipole induced in an atom, and the Stark shift of hydrogen-like ions. */
export const quadraticStarkEffect: TopicDef = {
  id: "quadratic-stark-effect",
  title: t("The Quadratic Stark Effect", "二次斯塔克效应"),
  summary: t(
    "Find the second-order shift −½αE² of hydrogen's ground state with α = (9/2)·4πε₀a₀³, the dipole αE induced in an atom from its polarizability volume, and the shift of a hydrogen-like ion, whose α falls as 1/Z⁴.",
    "求氢原子基态的二级移动 −½αE²，其中 α = (9/2)·4πε₀a₀³；由极化率体积求原子中感生的偶极矩 αE；以及类氢离子的移动，其 α 按 1/Z⁴ 减小。",
  ),
  strand: "modern",
  prerequisites: ["nondegenerate-perturbation-theory", "hydrogen-radial-wave-functions"],
  encompasses: [],
  intro: t(
    `Hydrogen's excited levels split linearly in an electric field, because they are degenerate and can mix states of opposite parity. The ground state cannot: it has no permanent dipole moment to turn in the field.

Yet it does shift. The field pulls the electron cloud one way and the nucleus the other, inducing a dipole, and the energy falls as the square of the field. This is second-order perturbation theory at work, and it measures how easily an atom is polarized.

In this lesson you compute the shift for hydrogen, the dipoles induced in other atoms, and how the effect weakens for tightly bound ions.`,
    `氢原子的激发能级在电场中线性分裂，因为它们是简并的，能把宇称相反的态混合起来。基态不行：它没有可以在场中转向的永久偶极矩。

但它仍然移动。场把电子云拉向一边、把核拉向另一边，感生出偶极矩，能量按场强的平方下降。这是二级微扰论的作用，它衡量原子被极化的难易。

这节课计算氢原子的移动、其他原子中感生的偶极矩，以及对束缚很紧的离子这个效应如何减弱。`,
  ),
  knowledgePoints: [shiftKP, dipoleKP, ionKP],
};

// The hydrogen molecule ion

/** overlapS is the overlap ⟨ψ₁|ψ₂⟩ of hydrogen ground states centred a distance x·a₀ apart. */
const overlapS = (x: number): number => (1 + x + (x * x) / 3) * Math.exp(-x);
/** directD is the direct integral a⟨ψ₁|1/r₂|ψ₁⟩ at separation x·a₀. */
const directD = (x: number): number => 1 / x - (1 + 1 / x) * Math.exp(-2 * x);
/** exchangeX is the exchange integral a⟨ψ₁|1/r₁|ψ₂⟩ at separation x·a₀. */
const exchangeX = (x: number): number => (1 + x) * Math.exp(-x);
/** ionF is the variational energy of H₂⁺, proton repulsion included, in units of 13.6 eV, at separation x·a₀. */
const ionF = (x: number): number => -(1 + (2 * (directD(x) + exchangeX(x))) / (1 + overlapS(x))) + 2 / x;

const ionIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `The simplest molecule, $\\mathrm{H_2^+}$, is two protons a distance $R$ apart sharing one electron. Take as a trial function the even combination of hydrogen ground states on each proton,

$$\\psi = A\\left[\\psi_0(r_1) + \\psi_0(r_2)\\right],\\qquad x = R/a_0.$$

Normalizing it needs the **overlap integral** $I = \\langle\\psi_0(r_1)|\\psi_0(r_2)\\rangle = \\left(1 + x + \\frac{x^{2}}{3}\\right)e^{-x}$. The variational principle, with the **direct** integral $D = \\frac{1}{x} - \\left(1 + \\frac{1}{x}\\right)e^{-2x}$ and the **exchange** integral $X = (1 + x)e^{-x}$, then gives the electron's energy $\\left[1 + 2\\frac{D + X}{1 + I}\\right]E_1$, with $E_1 = -13.6\\ \\mathrm{eV}$. Adding the protons' repulsion $\\frac{2}{x}(13.6\\ \\mathrm{eV})$,

$$E(x) = 13.6\\ \\mathrm{eV}\\times\\left[-1 - 2\\frac{D + X}{1 + I} + \\frac{2}{x}\\right].$$

${enExtra}`,
    `最简单的分子 $\\mathrm{H_2^+}$ 是相距 $R$ 的两个质子共享一个电子。取两个质子上氢原子基态的偶组合作试探函数，

$$\\psi = A\\left[\\psi_0(r_1) + \\psi_0(r_2)\\right],\\qquad x = R/a_0.$$

归一化需要**重叠积分** $I = \\langle\\psi_0(r_1)|\\psi_0(r_2)\\rangle = \\left(1 + x + \\frac{x^{2}}{3}\\right)e^{-x}$。用变分原理，加上**直接**积分 $D = \\frac{1}{x} - \\left(1 + \\frac{1}{x}\\right)e^{-2x}$ 和**交换**积分 $X = (1 + x)e^{-x}$，得到电子的能量 $\\left[1 + 2\\frac{D + X}{1 + I}\\right]E_1$，$E_1 = -13.6\\ \\mathrm{eV}$。加上质子间的排斥 $\\frac{2}{x}(13.6\\ \\mathrm{eV})$，

$$E(x) = 13.6\\ \\mathrm{eV}\\times\\left[-1 - 2\\frac{D + X}{1 + I} + \\frac{2}{x}\\right].$$

${zhExtra}`,
  );

/** overlapCases are separations in Bohr radii. */
const overlapCases: readonly number[] = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 0.8, 1.2];

const overlapKP = quantityKP(
  "overlap-of-two-atomic-orbitals",
  t("The overlap of two atomic orbitals", "两个原子轨道的重叠"),
  ionIntro(
    `The overlap is $1$ when the protons coincide and falls off as they separate. It measures how much the two orbitals share space, and so how strongly they can bond.

> **Watch out.** All three terms count: $1 + x + \\frac{x^{2}}{3}$, times $e^{-x}$.`,
    `两个质子重合时重叠为 $1$，分开后逐渐减小。它衡量两个轨道共享空间的程度，因而衡量它们能多强地成键。

> **注意。** 三项都要算：$1 + x + \\frac{x^{2}}{3}$，再乘以 $e^{-x}$。`,
  ),
  overlapCases,
  (x) => {
    const S = overlapS(x);
    return {
      prompt: t(
        `Two hydrogen ground-state orbitals are centred $${x}a_0$ apart. What is their overlap integral $I = \\left(1 + x + \\frac{x^{2}}{3}\\right)e^{-x}$?`,
        `两个氢原子基态轨道的中心相距 $${x}a_0$。它们的重叠积分 $I = \\left(1 + x + \\frac{x^{2}}{3}\\right)e^{-x}$ 是多少？`,
      ),
      answer: S,
      unit: "",
      mistakes: [
        miss(Math.exp(-x), "Include the polynomial 1 + x + x²/3.", "要包括多项式 1 + x + x²/3。"),
        miss((1 + x) * Math.exp(-x), "Keep the x²/3 term.", "要保留 x²/3 项。"),
        miss((1 + x + (x * x) / 3) * Math.exp(-2 * x), "The exponent is −x, not −2x.", "指数是 −x，不是 −2x。"),
      ],
      reason: t(
        `$$I = \\left(1 + ${x} + \\frac{${x}^{2}}{3}\\right)e^{-${x}} = ${sh(1 + x + (x * x) / 3)} \\times ${sh(Math.exp(-x))} \\approx ${sh(S)}.$$`,
        `$$I = \\left(1 + ${x} + \\frac{${x}^{2}}{3}\\right)e^{-${x}} = ${sh(1 + x + (x * x) / 3)} \\times ${sh(Math.exp(-x))} \\approx ${sh(S)}.$$`,
      ),
      check: t(
        `Between $0$ and $1$, as an overlap of two normalized states must be. ✓`,
        `在 $0$ 与 $1$ 之间，两个归一化态的重叠应当如此。✓`,
      ),
    };
  },
);

const energyCurveKP = quantityKP(
  "energy-of-the-hydrogen-molecule-ion",
  t("The energy of the hydrogen molecule ion", "氢分子离子的能量"),
  ionIntro(
    `At short distance the protons' repulsion wins and $E$ rises steeply; far apart $E$ approaches $-13.6\\ \\mathrm{eV}$, a hydrogen atom and a bare proton. In between it dips below $-13.6\\ \\mathrm{eV}$: a bond, with minimum near $x = 2.5$.

> **Watch out.** Include the protons' repulsion $+\\frac{2}{x}(13.6\\ \\mathrm{eV})$; without it the energy only falls as they approach.`,
    `距离很近时质子的排斥占优，$E$ 急剧上升；相距很远时 $E$ 趋于 $-13.6\\ \\mathrm{eV}$，即一个氢原子加一个裸质子。在两者之间它降到 $-13.6\\ \\mathrm{eV}$ 以下：这就是化学键，极小值在 $x = 2.5$ 附近。

> **注意。** 要包括质子间的排斥 $+\\frac{2}{x}(13.6\\ \\mathrm{eV})$；没有它，两个质子靠近时能量只会下降。`,
  ),
  overlapCases,
  (x) => {
    const D = directD(x);
    const X = exchangeX(x);
    const S = overlapS(x);
    const E = RY * ionF(x);
    return {
      prompt: t(
        `In the variational model of $\\mathrm{H_2^+}$, what is the total energy, protons' repulsion included, when the protons are $${x}a_0$ apart?`,
        `在 $\\mathrm{H_2^+}$ 的变分模型中，质子相距 $${x}a_0$ 时，包括质子间排斥在内的总能量是多少？`,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(E - (2 * RY) / x, "Add the protons' repulsion, 2/x times 13.6 eV.", "要加上质子间的排斥，即 2/x 乘以 13.6 eV。"),
        miss(RY * (-(1 + 2 * (D + X)) + 2 / x), "Divide D + X by the normalization 1 + I.", "D + X 要除以归一化因子 1 + I。"),
        miss(RY * (-(1 + (2 * (D - X)) / (1 - S)) + 2 / x), "That is the odd, antibonding combination.", "那是奇组合，即反键态。"),
      ],
      reason: t(
        `At $x = ${x}$: $I \\approx ${sh(S)}$, $D \\approx ${sh(D)}$, $X \\approx ${sh(X)}$. Then

$$E = 13.6 \\times \\left[-1 - 2 \\times \\frac{${sh(D + X)}}{${sh(1 + S)}} + \\frac{2}{${x}}\\right] \\approx ${qv(E, "eV")}.$$`,
        `在 $x = ${x}$：$I \\approx ${sh(S)}$，$D \\approx ${sh(D)}$，$X \\approx ${sh(X)}$。于是

$$E = 13.6 \\times \\left[-1 - 2 \\times \\frac{${sh(D + X)}}{${sh(1 + S)}} + \\frac{2}{${x}}\\right] \\approx ${qv(E, "eV")}.$$`,
      ),
      check: t(
        E < -RY
          ? `Below $-13.6\\ \\mathrm{eV}$: at this distance the ion is bound. ✓`
          : `Above $-13.6\\ \\mathrm{eV}$: at this distance the repulsion outweighs the bonding. ✓`,
        E < -RY ? `低于 $-13.6\\ \\mathrm{eV}$：在这个距离上离子是束缚的。✓` : `高于 $-13.6\\ \\mathrm{eV}$：在这个距离上排斥超过了成键。✓`,
      ),
    };
  },
);

/** bondCases are separations in Bohr radii at which the ion is bound. */
const bondCases: readonly number[] = [1.8, 2, 2.2, 2.4, 2.5, 2.6, 2.8, 3, 3.5, 4, 5, 6];

const bondKP = quantityKP(
  "binding-of-the-hydrogen-molecule-ion",
  t("The binding of the hydrogen molecule ion", "氢分子离子的结合"),
  ionIntro(
    `The **binding energy** at separation $x$ is how far $E(x)$ lies below the energy $-13.6\\ \\mathrm{eV}$ of a hydrogen atom and a distant proton:

$$B(x) = -13.6\\ \\mathrm{eV} - E(x).$$

The model gives its largest value, $1.8\\ \\mathrm{eV}$, at $R \\approx 2.5a_0 = 0.13\\ \\mathrm{nm}$; the measured values are $2.8\\ \\mathrm{eV}$ at $0.106\\ \\mathrm{nm}$. The variational principle promises only an upper bound on the energy, so the true binding is stronger.

> **Watch out.** The binding is measured from $-13.6\\ \\mathrm{eV}$, not from zero.`,
    `间距 $x$ 处的**结合能**是 $E(x)$ 低于一个氢原子加一个远处质子的能量 $-13.6\\ \\mathrm{eV}$ 的量：

$$B(x) = -13.6\\ \\mathrm{eV} - E(x).$$

这个模型在 $R \\approx 2.5a_0 = 0.13\\ \\mathrm{nm}$ 处给出最大值 $1.8\\ \\mathrm{eV}$；实测值为 $0.106\\ \\mathrm{nm}$ 处的 $2.8\\ \\mathrm{eV}$。变分原理只保证能量的上界，所以真实的结合更强。

> **注意。** 结合能从 $-13.6\\ \\mathrm{eV}$ 量起，不是从零量起。`,
  ),
  bondCases,
  (x) => {
    const E = RY * ionF(x);
    const B = -RY - E;
    return {
      prompt: t(
        `In the variational model of $\\mathrm{H_2^+}$, how far below the energy of a hydrogen atom and a distant proton does the ion lie when the protons are $${x}a_0$ apart?`,
        `在 $\\mathrm{H_2^+}$ 的变分模型中，质子相距 $${x}a_0$ 时，离子的能量比一个氢原子加一个远处质子的能量低多少？`,
      ),
      answer: B,
      unit: "eV",
      mistakes: [
        miss(-E, "Measure from −13.6 eV, not from zero.", "要从 −13.6 eV 量起，不是从零。"),
        miss(B + (2 * RY) / x, "Include the protons' repulsion.", "要包括质子间的排斥。"),
        miss(
          -B,
          "B = −13.6 eV − E: a bound ion lies below −13.6 eV, so B is positive.",
          "B = −13.6 eV − E：束缚的离子低于 −13.6 eV，所以 B 为正。",
        ),
      ],
      reason: t(
        `$E(${x}a_0) \\approx ${sh(E, 4)}\\ \\mathrm{eV}$, so

$$B = -13.6 - (${sh(E, 4)}) \\approx ${qv(B, "eV")}.$$`,
        `$E(${x}a_0) \\approx ${sh(E, 4)}\\ \\mathrm{eV}$，所以

$$B = -13.6 - (${sh(E, 4)}) \\approx ${qv(B, "eV")}.$$`,
      ),
      check: t(
        `Positive and at most about $1.8\\ \\mathrm{eV}$, the model's deepest binding near $x = 2.5$. ✓`,
        `为正且不超过约 $1.8\\ \\mathrm{eV}$，即模型在 $x = 2.5$ 附近的最深结合。✓`,
      ),
    };
  },
);

/** hydrogenMoleculeIon teaches the variational treatment of H₂⁺: the overlap integral, the energy curve, and the binding energy. */
export const hydrogenMoleculeIon: TopicDef = {
  id: "hydrogen-molecule-ion",
  title: t("The Hydrogen Molecule Ion", "氢分子离子"),
  summary: t(
    "Treat H₂⁺ by the variational principle with a sum of two atomic orbitals: find their overlap (1 + x + x²/3)e^(−x), the energy E(x) with the protons' repulsion, and the binding energy below a hydrogen atom and a proton.",
    "用两个原子轨道之和作试探函数，以变分原理处理 H₂⁺：求它们的重叠 (1 + x + x²/3)e^(−x)、包括质子排斥的能量 E(x)，以及低于一个氢原子加一个质子的结合能。",
  ),
  strand: "modern",
  prerequisites: ["variational-principle", "hydrogen-radial-wave-functions"],
  encompasses: [],
  intro: t(
    `Why do atoms bind into molecules at all? The simplest case to answer is $\\mathrm{H_2^+}$: two protons and one electron.

The Schrödinger equation for it cannot be solved in elementary functions, but the variational principle can show that a bond exists. Guess that the electron sits in a mixture of the two atomic orbitals, compute the energy, and see whether it falls below that of a separate atom and proton.

In this lesson you compute the overlap of the orbitals, the energy as the protons move apart, and how strongly the ion is bound.`,
    `原子为什么会结合成分子？最容易回答的情形是 $\\mathrm{H_2^+}$：两个质子和一个电子。

它的薛定谔方程不能用初等函数求解，但变分原理能证明化学键的存在。猜测电子处于两个原子轨道的混合中，算出能量，看它是否低于一个分开的原子加一个质子的能量。

这节课计算轨道的重叠、质子分开时的能量，以及离子结合的强度。`,
  ),
  knowledgePoints: [overlapKP, energyCurveKP, bondKP],
};

// Gamow's theory of alpha decay

/** K1 is Gamow's constant (e²/4πε₀)(π√(2m)/ħ) for an alpha particle, in MeV^½. */
const K1 = 1.98;
/** K2 is Gamow's constant (e²/4πε₀)^½(4√m/ħ) for an alpha particle, in fm^−½. */
const K2 = 1.485;
/** gamowGamma is the WKB exponent γ for an alpha particle of energy E in MeV leaving a daughter of charge Z with nuclear radius r1 in fm. */
const gamowGamma = (Z: number, E: number, r1: number): number => (K1 * Z) / Math.sqrt(E) - K2 * Math.sqrt(Z * r1);
/** nucRadius is the radius 1.07 fm · A^⅓ of a nucleus of mass number A, in fm. */
const nucRadius = (A: number): number => 1.07 * Math.cbrt(A);

/** emitters are an alpha emitter's name, its mass number, the daughter's charge, and the alpha particle's energy in MeV. */
const emitters: readonly (readonly [string, number, number, number])[] = [
  ["^{238}U", 238, 90, 4.27],
  ["^{232}Th", 232, 88, 4.08],
  ["^{226}Ra", 226, 86, 4.87],
  ["^{222}Rn", 222, 84, 5.59],
  ["^{210}Po", 210, 82, 5.41],
  ["^{218}Po", 218, 82, 6.11],
  ["^{214}Po", 214, 82, 7.83],
  ["^{212}Po", 212, 82, 8.95],
  ["^{234}U", 234, 90, 4.86],
  ["^{239}Pu", 239, 92, 5.24],
  ["^{241}Am", 241, 93, 5.64],
  ["^{244}Cm", 244, 94, 5.9],
];

const gamowIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `An alpha particle inside a nucleus of radius $r_1$ has energy $E$ but is held in by the Coulomb barrier $V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^{2}}{r}$ of the daughter nucleus, charge $Ze$, far higher than $E$. In the WKB approximation it tunnels out with probability $T \\approx e^{-2\\gamma}$, where Gamow found

$$\\gamma = \\frac{1}{\\hbar}\\int_{r_1}^{r_2}\\sqrt{2m(V - E)}\\,dr \\approx K_1\\frac{Z}{\\sqrt{E}} - K_2\\sqrt{Zr_1},$$

with $K_1 = 1.98\\ \\mathrm{MeV^{1/2}}$, $K_2 = 1.485\\ \\mathrm{fm^{-1/2}}$, $E$ in $\\mathrm{MeV}$ and $r_1 \\approx 1.07\\ \\mathrm{fm} \\cdot A^{1/3}$.

${enExtra}`,
    `核内的 α 粒子能量为 $E$，但被子核（电荷 $Ze$）的库仑势垒 $V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^{2}}{r}$ 关在半径 $r_1$ 之内，势垒远高于 $E$。在 WKB 近似下，它以概率 $T \\approx e^{-2\\gamma}$ 隧穿出去，伽莫夫求得

$$\\gamma = \\frac{1}{\\hbar}\\int_{r_1}^{r_2}\\sqrt{2m(V - E)}\\,dr \\approx K_1\\frac{Z}{\\sqrt{E}} - K_2\\sqrt{Zr_1},$$

其中 $K_1 = 1.98\\ \\mathrm{MeV^{1/2}}$，$K_2 = 1.485\\ \\mathrm{fm^{-1/2}}$，$E$ 以 $\\mathrm{MeV}$ 计，$r_1 \\approx 1.07\\ \\mathrm{fm} \\cdot A^{1/3}$。

${zhExtra}`,
  );

const gammaKP = quantityKP(
  "the-gamow-factor",
  t("The Gamow factor", "伽莫夫因子"),
  gamowIntro(
    `The first term is the whole barrier from $r = 0$; the second subtracts the part inside the nucleus, which the particle need not cross.

> **Watch out.** $Z$ is the charge of the **daughter** nucleus, two less than the parent's.`,
    `第一项是从 $r = 0$ 起的整个势垒；第二项减去核内那一段，粒子不必穿过它。

> **注意。** $Z$ 是**子核**的电荷，比母核少 2。`,
  ),
  emitters,
  ([name, A, Z, E]) => {
    const r1 = nucRadius(A);
    const g = gamowGamma(Z, E, r1);
    return {
      prompt: t(
        `$\\mathrm{${name}}$ emits alpha particles of $${E}\\ \\mathrm{MeV}$, leaving a daughter of charge $${Z}e$. Taking $r_1 = 1.07\\ \\mathrm{fm} \\times ${A}^{1/3}$, what is Gamow's exponent $\\gamma$?`,
        `$\\mathrm{${name}}$ 发射 $${E}\\ \\mathrm{MeV}$ 的 α 粒子，子核电荷为 $${Z}e$。取 $r_1 = 1.07\\ \\mathrm{fm} \\times ${A}^{1/3}$，伽莫夫指数 $\\gamma$ 是多少？`,
      ),
      answer: g,
      unit: "",
      mistakes: [
        miss((K1 * Z) / Math.sqrt(E), "Subtract the part of the barrier inside the nucleus, K₂√(Zr₁).", "要减去核内那段势垒 K₂√(Zr₁)。"),
        miss(gamowGamma(Z + 2, E, r1), "Use the daughter's charge, not the parent's.", "要用子核的电荷，不是母核的。"),
        miss((K1 * Z) / E - K2 * Math.sqrt(Z * r1), "The first term goes as 1/√E.", "第一项按 1/√E 变化。"),
      ],
      reason: t(
        `$r_1 = 1.07 \\times ${A}^{1/3} \\approx ${sh(r1)}\\ \\mathrm{fm}$, so

$$\\gamma = 1.98 \\times \\frac{${Z}}{\\sqrt{${E}}} - 1.485\\sqrt{${Z} \\times ${sh(r1)}} = ${sh((K1 * Z) / Math.sqrt(E))} - ${sh(K2 * Math.sqrt(Z * r1))} \\approx ${sh(g)}.$$`,
        `$r_1 = 1.07 \\times ${A}^{1/3} \\approx ${sh(r1)}\\ \\mathrm{fm}$，所以

$$\\gamma = 1.98 \\times \\frac{${Z}}{\\sqrt{${E}}} - 1.485\\sqrt{${Z} \\times ${sh(r1)}} = ${sh((K1 * Z) / Math.sqrt(E))} - ${sh(K2 * Math.sqrt(Z * r1))} \\approx ${sh(g)}.$$`,
      ),
      check: t(
        `A large exponent, as it must be for a barrier tens of MeV high and tens of femtometres wide. ✓`,
        `指数很大，对于高几十 MeV、宽几十飞米的势垒理应如此。✓`,
      ),
    };
  },
);

const tunnelKP = quantityKP(
  "probability-of-escape-per-collision",
  t("The probability of escape per collision", "每次碰撞逃逸的概率"),
  gamowIntro(
    `Each time the alpha particle strikes the wall it escapes with probability $T = e^{-2\\gamma}$. It strikes about $v/(2r_1)$ times a second, about $10^{21}$, so the lifetime is roughly

$$\\tau \\approx \\frac{2r_1}{v}e^{2\\gamma}.$$

> **Watch out.** The probability is $e^{-2\\gamma}$, not $e^{-\\gamma}$: $\\gamma$ is the exponent of the amplitude.`,
    `α 粒子每撞击一次势垒，就以概率 $T = e^{-2\\gamma}$ 逃逸。它每秒撞击约 $v/(2r_1)$ 次，约 $10^{21}$ 次，所以寿命约为

$$\\tau \\approx \\frac{2r_1}{v}e^{2\\gamma}.$$

> **注意。** 概率是 $e^{-2\\gamma}$，不是 $e^{-\\gamma}$：$\\gamma$ 是振幅的指数。`,
  ),
  emitters,
  ([name, A, Z, E]) => {
    const r1 = nucRadius(A);
    const g = gamowGamma(Z, E, r1);
    const T = Math.exp(-2 * g);
    const v = c * Math.sqrt((2 * E) / 3727);
    const tau = (2 * r1 * 1e-15) / v / T;
    return {
      prompt: t(
        `$\\mathrm{${name}}$ emits alpha particles of $${E}\\ \\mathrm{MeV}$ through the barrier of a daughter of charge $${Z}e$, with $r_1 = 1.07\\ \\mathrm{fm} \\times ${A}^{1/3}$. What is the probability $e^{-2\\gamma}$ that the particle escapes at one collision with the barrier?`,
        `$\\mathrm{${name}}$ 的 α 粒子能量为 $${E}\\ \\mathrm{MeV}$，要穿过电荷为 $${Z}e$ 的子核的势垒，$r_1 = 1.07\\ \\mathrm{fm} \\times ${A}^{1/3}$。粒子撞击势垒一次时逃逸的概率 $e^{-2\\gamma}$ 是多少？`,
      ),
      answer: T,
      unit: "",
      mistakes: [
        miss(Math.exp(-g), "The probability is e^(−2γ), the square of the amplitude.", "概率是 e^(−2γ)，即振幅的平方。"),
        miss(Math.exp((-2 * (K1 * Z)) / Math.sqrt(E)), "Subtract K₂√(Zr₁) in γ.", "γ 中要减去 K₂√(Zr₁)。"),
        miss(Math.exp(2 * g), "That is the number of collisions needed, 1/T.", "那是需要的碰撞次数 1/T。"),
      ],
      reason: t(
        `$\\gamma = 1.98 \\times \\frac{${Z}}{\\sqrt{${E}}} - 1.485\\sqrt{${Z} \\times ${sh(r1)}} \\approx ${sh(g, 4)}$, so

$$T = e^{-2\\gamma} = e^{-${sh(2 * g, 4)}} \\approx ${sh(T)}.$$`,
        `$\\gamma = 1.98 \\times \\frac{${Z}}{\\sqrt{${E}}} - 1.485\\sqrt{${Z} \\times ${sh(r1)}} \\approx ${sh(g, 4)}$，所以

$$T = e^{-2\\gamma} = e^{-${sh(2 * g, 4)}} \\approx ${sh(T)}.$$`,
      ),
      check: t(
        `With $v = c\\sqrt{2E/(3727\\ \\mathrm{MeV})} \\approx ${sh(v)}\\ \\mathrm{m/s}$, the estimated lifetime is $\\frac{2r_1}{v}e^{2\\gamma} \\approx ${sh(tau)}\\ \\mathrm{s}$: tiny chances, tried very often. ✓`,
        `取 $v = c\\sqrt{2E/(3727\\ \\mathrm{MeV})} \\approx ${sh(v)}\\ \\mathrm{m/s}$，估计寿命为 $\\frac{2r_1}{v}e^{2\\gamma} \\approx ${sh(tau)}\\ \\mathrm{s}$：机会极小，但尝试极多。✓`,
      ),
    };
  },
);

/** pairCases are two isotopes of one element: a label, the daughter's charge, the mass numbers and the alpha energies in MeV. */
const pairCases: readonly (readonly [string, string, number, number, number, number, number])[] = [
  ["^{210}Po", "^{214}Po", 82, 210, 214, 5.41, 7.83],
  ["^{210}Po", "^{212}Po", 82, 210, 212, 5.41, 8.95],
  ["^{218}Po", "^{214}Po", 82, 218, 214, 6.11, 7.83],
  ["^{238}U", "^{234}U", 90, 238, 234, 4.27, 4.86],
  ["^{232}Th", "^{228}Th", 88, 232, 228, 4.08, 5.52],
  ["^{226}Ra", "^{224}Ra", 86, 226, 224, 4.87, 5.79],
  ["^{238}U", "^{230}U", 90, 238, 230, 4.27, 5.99],
  ["^{222}Rn", "^{220}Rn", 84, 222, 220, 5.59, 6.4],
  ["^{218}Po", "^{212}Po", 82, 218, 212, 6.11, 8.95],
  ["^{232}Th", "^{230}Th", 88, 232, 230, 4.08, 4.77],
  ["^{226}Ra", "^{223}Ra", 86, 226, 223, 4.87, 5.98],
  ["^{210}Po", "^{218}Po", 82, 210, 218, 5.41, 6.11],
];

const pairKP = quantityKP(
  "lifetimes-of-two-alpha-emitters",
  t("The lifetimes of two alpha emitters", "两个 α 放射体的寿命之比"),
  gamowIntro(
    `For isotopes of one element, the prefactor $2r_1/v$ hardly changes, so the ratio of lifetimes comes from the exponents:

$$\\frac{\\tau_1}{\\tau_2} \\approx e^{2(\\gamma_1 - \\gamma_2)}.$$

Since $\\gamma$ goes as $1/\\sqrt{E}$, a modest change in energy changes the lifetime by many powers of ten. This is the **Geiger–Nuttall law**: $\\ln\\tau$ is nearly linear in $1/\\sqrt{E}$, and alpha lifetimes range from microseconds to billions of years while energies range only from about $4$ to $9\\ \\mathrm{MeV}$.

> **Watch out.** The exponent is $2(\\gamma_1 - \\gamma_2)$; a small error in $\\gamma$ makes a large error in the ratio, so keep several figures.`,
    `对同一元素的同位素，前因子 $2r_1/v$ 几乎不变，所以寿命之比来自指数：

$$\\frac{\\tau_1}{\\tau_2} \\approx e^{2(\\gamma_1 - \\gamma_2)}.$$

由于 $\\gamma$ 按 $1/\\sqrt{E}$ 变化，能量稍有变化，寿命就变化许多个数量级。这就是**盖革–努塔尔定律**：$\\ln\\tau$ 与 $1/\\sqrt{E}$ 近似成线性关系；α 能量只在约 $4$ 到 $9\\ \\mathrm{MeV}$ 之间，寿命却从微秒到数十亿年。

> **注意。** 指数是 $2(\\gamma_1 - \\gamma_2)$；$\\gamma$ 的小误差会造成比值的大误差，所以要多保留几位。`,
  ),
  pairCases,
  ([n1, n2, Z, A1, A2, E1, E2]) => {
    const g1 = gamowGamma(Z, E1, nucRadius(A1));
    const g2 = gamowGamma(Z, E2, nucRadius(A2));
    const ratio = Math.exp(2 * (g1 - g2));
    return {
      prompt: t(
        `$\\mathrm{${n1}}$ emits alpha particles of $${E1}\\ \\mathrm{MeV}$ and $\\mathrm{${n2}}$ of $${E2}\\ \\mathrm{MeV}$; both leave daughters of charge $${Z}e$. Using Gamow's $\\gamma$ with $r_1 = 1.07\\ \\mathrm{fm} \\cdot A^{1/3}$ and ignoring the prefactor, about how many times longer does $\\mathrm{${n1}}$ live?`,
        `$\\mathrm{${n1}}$ 发射 $${E1}\\ \\mathrm{MeV}$ 的 α 粒子，$\\mathrm{${n2}}$ 发射 $${E2}\\ \\mathrm{MeV}$ 的；两者的子核电荷都是 $${Z}e$。用伽莫夫的 $\\gamma$，取 $r_1 = 1.07\\ \\mathrm{fm} \\cdot A^{1/3}$，忽略前因子，$\\mathrm{${n1}}$ 的寿命约为 $\\mathrm{${n2}}$ 的多少倍？`,
      ),
      answer: ratio,
      unit: "",
      mistakes: [
        miss(
          Math.exp(g1 - g2),
          "The lifetime goes as e^(2γ), so the ratio is e^(2(γ₁ − γ₂)).",
          "寿命按 e^(2γ) 变化，所以比值是 e^(2(γ₁ − γ₂))。",
        ),
        miss(1 / ratio, "The lower-energy emitter lives longer: the ratio is greater than 1.", "能量较低的放射体寿命较长：比值大于 1。"),
        miss(E2 / E1, "The lifetime depends exponentially on the energy, not in proportion.", "寿命与能量是指数关系，不是正比关系。"),
      ],
      reason: t(
        `$\\gamma_1 \\approx ${sh(g1, 5)}$ and $\\gamma_2 \\approx ${sh(g2, 5)}$, so

$$\\frac{\\tau_1}{\\tau_2} \\approx e^{2(${sh(g1, 5)} - ${sh(g2, 5)})} = e^{${sh(2 * (g1 - g2), 4)}} \\approx ${sh(ratio)}.$$`,
        `$\\gamma_1 \\approx ${sh(g1, 5)}$，$\\gamma_2 \\approx ${sh(g2, 5)}$，所以

$$\\frac{\\tau_1}{\\tau_2} \\approx e^{2(${sh(g1, 5)} - ${sh(g2, 5)})} = e^{${sh(2 * (g1 - g2), 4)}} \\approx ${sh(ratio)}.$$`,
      ),
      check: t(
        `An energy ratio of only $${sh(E2 / E1)}$ changes the lifetime by about $${sh(Math.log10(ratio), 2)}$ powers of ten. ✓`,
        `能量之比仅为 $${sh(E2 / E1)}$，寿命却相差约 $${sh(Math.log10(ratio), 2)}$ 个数量级。✓`,
      ),
    };
  },
);

/** gamowTheoryOfAlphaDecay teaches Gamow's WKB treatment of alpha decay: the Gamow factor, the probability of escape, and the ratio of lifetimes behind the Geiger–Nuttall law. */
export const gamowTheoryOfAlphaDecay: TopicDef = {
  id: "gamow-theory-of-alpha-decay",
  title: t("Gamow's Theory of Alpha Decay", "伽莫夫的 α 衰变理论"),
  summary: t(
    "Use the WKB approximation for alpha decay: find Gamow's exponent γ = K₁Z/√E − K₂√(Zr₁), the probability e^(−2γ) of escape at each collision, and the ratio e^(2(γ₁ − γ₂)) of two isotopes' lifetimes.",
    "用 WKB 近似处理 α 衰变：求伽莫夫指数 γ = K₁Z/√E − K₂√(Zr₁)、每次碰撞逃逸的概率 e^(−2γ)，以及两个同位素的寿命之比 e^(2(γ₁ − γ₂))。",
  ),
  strand: "modern",
  prerequisites: ["wkb-approximation"],
  encompasses: [],
  intro: t(
    `Uranium-238 lives four and a half billion years; polonium-212 lives less than a microsecond. Yet the alpha particles they emit differ in energy only by a factor of two.

In 1928 Gamow explained this as tunnelling, one of the first triumphs of quantum mechanics. The alpha particle is trapped behind the Coulomb barrier of the nucleus, and the chance of tunnelling through depends exponentially on its energy.

In this lesson you compute Gamow's exponent with the WKB approximation, the tiny chance of escape at each try, and how lifetimes of isotopes compare.`,
    `铀-238 的寿命为四十五亿年；钋-212 的寿命不到一微秒。可它们发射的 α 粒子能量只相差两倍。

1928 年伽莫夫把它解释为隧穿，这是量子力学最早的成就之一。α 粒子被困在核的库仑势垒之后，隧穿的机会与它的能量呈指数关系。

这节课用 WKB 近似计算伽莫夫指数、每次尝试时逃逸的微小机会，以及同位素寿命的比较。`,
  ),
  knowledgePoints: [gammaKP, tunnelKP, pairKP],
};

// Hund's rules and the periodic table

/** HundState is the ground state of a partly filled subshell: total spin, total orbital and total angular momentum. */
interface HundState {
  readonly S: number;
  readonly L: number;
  readonly J: number;
}
/** hund finds the ground term of k electrons in a subshell of orbital quantum number l by Hund's rules. */
const hund = (l: number, k: number): HundState => {
  const slots = 2 * l + 1;
  const up = Math.min(k, slots);
  const down = k - up;
  let mSum = 0;
  for (let i = 0; i < up; i++) mSum += l - i;
  for (let i = 0; i < down; i++) mSum += l - i;
  const S = (up - down) / 2;
  const L = Math.abs(mSum);
  const J = k <= slots ? Math.abs(L - S) : L + S;
  return { S, L, J };
};
/** letters are the spectroscopic letters for L = 0, 1, 2, …. */
const letters = ["S", "P", "D", "F", "G", "H", "I", "K"] as const;
/** half writes a whole or half-integer as LaTeX. */
const half = (x: number): string => (Number.isInteger(x) ? `${x}` : `\\frac{${2 * x}}{2}`);
/** termTex writes the term symbol ²ˢ⁺¹L_J of a Hund state. */
const termTex = (h: HundState): string => `{}^{${2 * h.S + 1}}\\mathrm{${letters[h.L] ?? "?"}}_{${half(h.J)}}`;

/** atoms are an atom or ion's names, its open subshell as LaTeX, that subshell's l, and its number of electrons. */
const atoms: readonly (readonly [string, string, string, number, number])[] = [
  ["boron", "硼", "2p^{1}", 1, 1],
  ["carbon", "碳", "2p^{2}", 1, 2],
  ["nitrogen", "氮", "2p^{3}", 1, 3],
  ["oxygen", "氧", "2p^{4}", 1, 4],
  ["fluorine", "氟", "2p^{5}", 1, 5],
  ["titanium", "钛", "3d^{2}", 2, 2],
  ["vanadium", "钒", "3d^{3}", 2, 3],
  ["iron", "铁", "3d^{6}", 2, 6],
  ["cobalt", "钴", "3d^{7}", 2, 7],
  ["nickel", "镍", "3d^{8}", 2, 8],
  ["the ion Nd³⁺", "离子 Nd³⁺", "4f^{3}", 3, 3],
  ["the ion Er³⁺", "离子 Er³⁺", "4f^{11}", 3, 11],
];

const hundIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Electrons fill subshells $nl$ in order of energy, each holding $2(2l + 1)$ electrons, which builds the periodic table. Filled subshells have $L = S = 0$; the term of an atom's ground state is set by its one partly filled subshell, written ${"$"}{}^{2S+1}L_J${"$"} with $L = 0, 1, 2, 3, \\ldots$ named $\\mathrm{S, P, D, F, G, H, I}$. **Hund's rules** pick the ground state:

1. Largest total spin $S$: put electrons in different $m_l$ with parallel spins first. Exchange keeps parallel-spin electrons apart, lowering their repulsion.
2. For that $S$, largest $L$: fill $m_l = l, l - 1, \\ldots$ first.
3. $J = |L - S|$ if the subshell is at most half full, $J = L + S$ if more than half full.

${enExtra}`,
    `电子按能量顺序填充支壳层 $nl$，每个支壳层容纳 $2(2l + 1)$ 个电子，由此构成元素周期表。填满的支壳层 $L = S = 0$；原子基态的谱项由唯一未填满的支壳层决定，记作 ${"$"}{}^{2S+1}L_J${"$"}，$L = 0, 1, 2, 3, \\ldots$ 分别记为 $\\mathrm{S, P, D, F, G, H, I}$。**洪德规则**选出基态：

1. 总自旋 $S$ 最大：先让电子以平行自旋占据不同的 $m_l$。交换作用使自旋平行的电子彼此远离，降低排斥。
2. 在此 $S$ 下 $L$ 最大：先填 $m_l = l, l - 1, \\ldots$。
3. 支壳层不超过半满时 $J = |L - S|$，超过半满时 $J = L + S$。

${zhExtra}`,
  );

const multiplicityKP = quantityKP(
  "spin-multiplicity-of-a-ground-state",
  t("The spin multiplicity of a ground state", "基态的自旋多重度"),
  hundIntro(
    `With $2l + 1$ orbitals, up to $2l + 1$ electrons can all have parallel spins; beyond that each new electron must pair with one already there, so $S$ falls again.

> **Watch out.** Past half filling, count the unpaired electrons: $2S = 2(2l + 1) - k$ for $k$ electrons.`,
    `有 $2l + 1$ 个轨道时，最多 $2l + 1$ 个电子能全部自旋平行；再多的电子必须与已有的电子配对，所以 $S$ 又减小。

> **注意。** 超过半满后要数未配对的电子：$k$ 个电子时 $2S = 2(2l + 1) - k$。`,
  ),
  atoms,
  ([en, zh, cfg, l, k]) => {
    const h = hund(l, k);
    const mult = 2 * h.S + 1;
    return {
      prompt: t(
        `The open subshell of ${en} is $${cfg}$. By Hund's first rule, what is the spin multiplicity $2S + 1$ of its ground state?`,
        `${zh}的未满支壳层是 $${cfg}$。按洪德第一规则，它的基态自旋多重度 $2S + 1$ 是多少？`,
      ),
      answer: mult,
      unit: "",
      mistakes: [
        miss(h.S, "The multiplicity is 2S + 1, not S.", "多重度是 2S + 1，不是 S。"),
        miss(k + 1, "Past half filling, electrons pair up: count only the unpaired ones.", "超过半满后电子要配对：只数未配对的电子。"),
        miss(
          (k % 2) + 1,
          "Hund's first rule maximizes S: spins stay parallel as long as they can.",
          "洪德第一规则使 S 最大：自旋尽可能保持平行。",
        ),
      ],
      reason: t(
        `The $${2 * l + 1}$ orbitals of $l = ${l}$ take ${Math.min(k, 2 * l + 1)} spin-up electrons${k > 2 * l + 1 ? ` and then ${k - 2 * l - 1} spin-down` : ""}, so $S = ${half(h.S)}$ and $2S + 1 = ${mult}$.`,
        `$l = ${l}$ 的 $${2 * l + 1}$ 个轨道先放 ${Math.min(k, 2 * l + 1)} 个自旋向上的电子${k > 2 * l + 1 ? `，再放 ${k - 2 * l - 1} 个自旋向下的` : ""}，所以 $S = ${half(h.S)}$，$2S + 1 = ${mult}$。`,
      ),
      check: t(`The ground term is $${termTex(h)}$. ✓`, `基态谱项为 $${termTex(h)}$。✓`),
    };
  },
);

const orbitalKP = quantityKP(
  "orbital-angular-momentum-of-a-ground-state",
  t("The orbital angular momentum of a ground state", "基态的轨道角动量"),
  hundIntro(
    `$L$ is the size of $\\sum m_l$ with electrons placed in $m_l = l, l - 1, \\ldots$, first spin up, then spin down. A half-filled subshell has every $m_l$ once, so $L = 0$.

> **Watch out.** Each electron of a spin uses each $m_l$ only once: you cannot put them all in $m_l = l$.`,
    `$L$ 是 $\\sum m_l$ 的大小，电子按 $m_l = l, l - 1, \\ldots$ 放置，先自旋向上，后自旋向下。半满的支壳层每个 $m_l$ 都用一次，所以 $L = 0$。

> **注意。** 同一自旋的电子每个 $m_l$ 只能用一次：不能把它们都放在 $m_l = l$。`,
  ),
  atoms,
  ([en, zh, cfg, l, k]) => {
    const h = hund(l, k);
    const slots = 2 * l + 1;
    const ups = Array.from({ length: Math.min(k, slots) }, (_, i) => l - i);
    const downs = Array.from({ length: Math.max(0, k - slots) }, (_, i) => l - i);
    const terms = [...ups, ...downs].map((m) => (m < 0 ? `(${m})` : `${m}`)).join(" + ");
    return {
      prompt: t(
        `The open subshell of ${en} is $${cfg}$. By Hund's rules, what is the total orbital angular momentum quantum number $L$ of its ground state?`,
        `${zh}的未满支壳层是 $${cfg}$。按洪德规则，它的基态总轨道角动量量子数 $L$ 是多少？`,
      ),
      answer: h.L,
      unit: "",
      mistakes: [
        miss(l, "L is the total of all the electrons' m_l, not one electron's l.", "L 是所有电子 m_l 之和，不是单个电子的 l。"),
        miss(k * l, "The Pauli principle allows each m_l once per spin.", "泡利原理规定每个 m_l 对每种自旋只能用一次。"),
        miss(
          ups.reduce((a, b) => a + b, 0),
          "Add the m_l of the spin-down electrons too.",
          "自旋向下电子的 m_l 也要加上。",
        ),
      ],
      reason: t(
        `The electrons take $m_l = ${terms}$, so $L = |\\sum m_l| = ${h.L}$, a ${letters[h.L]} term.`,
        `电子占据 $m_l = ${terms}$，所以 $L = |\\sum m_l| = ${h.L}$，为 ${letters[h.L]} 谱项。`,
      ),
      check: t(`The ground term is $${termTex(h)}$. ✓`, `基态谱项为 $${termTex(h)}$。✓`),
    };
  },
);

const totalJKP = quantityKP(
  "total-angular-momentum-of-a-ground-state",
  t("The total angular momentum of a ground state", "基态的总角动量"),
  hundIntro(
    `The third rule comes from spin–orbit coupling, whose sign flips past half filling: fewer than half, the electrons' own coupling favours $L$ and $S$ opposed; more than half, the subshell behaves like holes of opposite charge, favouring them aligned.

> **Watch out.** Decide first whether the subshell is more or less than half full.`,
    `第三条规则来自自旋–轨道耦合，它的符号在超过半满时反转：少于半满时，电子自身的耦合使 $L$ 与 $S$ 反向更有利；多于半满时，支壳层表现得像带相反电荷的空穴，使它们同向更有利。

> **注意。** 先判断支壳层是多于还是少于半满。`,
  ),
  atoms,
  ([en, zh, cfg, l, k]) => {
    const h = hund(l, k);
    const more = k > 2 * l + 1;
    return {
      prompt: t(
        `The open subshell of ${en} is $${cfg}$. By Hund's rules, what is the total angular momentum quantum number $J$ of its ground state?`,
        `${zh}的未满支壳层是 $${cfg}$。按洪德规则，它的基态总角动量量子数 $J$ 是多少？`,
      ),
      answer: h.J,
      unit: "",
      mistakes: [
        miss(
          more ? Math.abs(h.L - h.S) : h.L + h.S,
          more ? "More than half full: J = L + S." : "At most half full: J = |L − S|.",
          more ? "超过半满：J = L + S。" : "不超过半满：J = |L − S|。",
        ),
        miss(h.L, "J combines L with the spin S.", "J 是 L 与自旋 S 的组合。"),
        miss(h.S, "J combines S with the orbital L.", "J 是 S 与轨道 L 的组合。"),
      ],
      reason: t(
        `Hund's first two rules give $S = ${half(h.S)}$ and $L = ${h.L}$. The subshell holds ${k} of $${2 * (2 * l + 1)}$ electrons, ${more ? "more than half" : "at most half"}, so $J = ${more ? "L + S" : "|L - S|"} = ${half(h.J)}$.`,
        `洪德前两条规则给出 $S = ${half(h.S)}$，$L = ${h.L}$。支壳层在 $${2 * (2 * l + 1)}$ 个位置中有 ${k} 个电子，${more ? "超过半满" : "不超过半满"}，所以 $J = ${more ? "L + S" : "|L - S|"} = ${half(h.J)}$。`,
      ),
      check: t(
        `The ground term is $${termTex(h)}$, and $J$ lies between $|L - S|$ and $L + S$. ✓`,
        `基态谱项为 $${termTex(h)}$，$J$ 在 $|L - S|$ 与 $L + S$ 之间。✓`,
      ),
    };
  },
);

/** hundsRulesAndThePeriodicTable teaches the ground terms of atoms from Hund's rules: spin multiplicity, orbital angular momentum and total angular momentum. */
export const hundsRulesAndThePeriodicTable: TopicDef = {
  id: "hunds-rules-and-the-periodic-table",
  title: t("Hund's Rules and the Periodic Table", "洪德规则与元素周期表"),
  summary: t(
    "Find the ground term ²ˢ⁺¹L_J of an atom or ion from its open subshell by Hund's rules: the largest S, then the largest L, then J = |L − S| or L + S by filling.",
    "由原子或离子的未满支壳层，用洪德规则求基态谱项 ²ˢ⁺¹L_J：先 S 最大，再 L 最大，再按填充程度取 J = |L − S| 或 L + S。",
  ),
  strand: "modern",
  prerequisites: ["identical-particles-and-exchange"],
  encompasses: [],
  intro: t(
    `The periodic table follows from filling subshells with electrons, two to an orbital. But a partly filled subshell can be arranged in many ways, with different spins and orbital momenta, and they do not have the same energy.

Hund found three rules, from the spectra of atoms, that pick the lowest. They rest on quantum mechanics you know: exchange keeps electrons with parallel spins apart, and spin–orbit coupling sets how the spin and orbital momenta combine.

In this lesson you use the rules to find the ground state of atoms and of the ions that make magnets and lasers.`,
    `元素周期表来自用电子填充支壳层，每个轨道两个。但未满的支壳层可以有多种排法，自旋和轨道角动量各不相同，它们的能量也不相同。

洪德从原子光谱中总结出三条规则，选出能量最低的排法。它们依据你学过的量子力学：交换作用使自旋平行的电子彼此远离，自旋–轨道耦合决定自旋与轨道角动量如何组合。

这节课用这些规则求原子以及用于磁体和激光的离子的基态。`,
  ),
  knowledgePoints: [multiplicityKP, orbitalKP, totalJKP],
};

// The Aharonov–Bohm effect

/** PHI0 is the flux quantum h/e in Wb. */
const PHI0 = H / e;

const abIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Outside a long solenoid $\\mathbf{B} = 0$, but the vector potential is not: $\\oint\\mathbf{A}\\cdot d\\mathbf{l} = \\Phi$, the flux inside. In quantum mechanics a charge $q$ moving where $\\mathbf{B} = 0$ still picks up the phase $\\frac{q}{\\hbar}\\int\\mathbf{A}\\cdot d\\mathbf{l}$. Two beams passing on opposite sides of the solenoid therefore differ in phase by

$$\\Delta\\varphi = \\frac{q\\Phi}{\\hbar},$$

though neither ever meets a magnetic field. This is the **Aharonov–Bohm effect**; it is a Berry phase, and it shows that the potentials, not only the fields, enter quantum mechanics.

${enExtra}`,
    `长螺线管外 $\\mathbf{B} = 0$，但矢势不为零：$\\oint\\mathbf{A}\\cdot d\\mathbf{l} = \\Phi$，即管内的磁通。在量子力学中，电荷 $q$ 即使在 $\\mathbf{B} = 0$ 的地方运动，也会获得相位 $\\frac{q}{\\hbar}\\int\\mathbf{A}\\cdot d\\mathbf{l}$。所以从螺线管两侧经过的两束粒子，相位相差

$$\\Delta\\varphi = \\frac{q\\Phi}{\\hbar},$$

尽管两者都从未遇到磁场。这就是**阿哈罗诺夫–玻姆效应**；它是一种贝里相位，表明进入量子力学的是势，而不只是场。

${zhExtra}`,
  );

/** phaseCases are the field inside the solenoid in mT and its radius in μm. */
const abPhaseCases: readonly (readonly [number, number])[] = [
  [1, 1],
  [0.5, 1],
  [2, 0.5],
  [10, 0.2],
  [0.1, 3],
  [5, 0.4],
  [1, 2],
  [20, 0.1],
  [0.2, 2.5],
  [3, 0.6],
  [50, 0.05],
  [0.8, 1.5],
];

const abPhaseKP = quantityKP(
  "aharonov-bohm-phase",
  t("The Aharonov–Bohm phase", "阿哈罗诺夫–玻姆相位"),
  abIntro(
    `For electrons, $q = -e$; only the size of the phase difference matters for the shift of the pattern.

> **Watch out.** Divide by $\\hbar$, not $h$, to get the phase in radians; and the flux uses the solenoid's radius, $\\Phi = B\\pi r^{2}$.`,
    `对电子 $q = -e$；条纹的移动只取决于相位差的大小。

> **注意。** 要除以 $\\hbar$ 而不是 $h$ 才得到以弧度计的相位；磁通用螺线管的半径计算，$\\Phi = B\\pi r^{2}$。`,
  ),
  abPhaseCases,
  ([BmT, rum]) => {
    const Phi = BmT * 1e-3 * Math.PI * (rum * 1e-6) ** 2;
    const ph = (e * Phi) / HBAR;
    return {
      prompt: t(
        `Electron beams pass on either side of a tiny solenoid of radius $${rum}\\ \\mathrm{\\mu m}$ with a field of $${BmT}\\ \\mathrm{mT}$ inside. What phase difference does the enclosed flux add between them? ($e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$, $\\hbar = 1.0546 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$)`,
        `电子束从半径 $${rum}\\ \\mathrm{\\mu m}$、内部磁场 $${BmT}\\ \\mathrm{mT}$ 的微小螺线管两侧经过。被包围的磁通在两者之间增加了多大的相位差？（$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$，$\\hbar = 1.0546 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$）`,
      ),
      answer: ph,
      unit: "rad",
      mistakes: [
        miss(ph / (2 * Math.PI), "Divide by ħ, not h, for radians.", "要除以 ħ 而不是 h，才得到弧度。"),
        miss(ph * 4, "Φ = Bπr² uses the radius, not the diameter.", "Φ = Bπr² 用的是半径，不是直径。"),
        miss(ph / Math.PI, "The flux is Bπr².", "磁通是 Bπr²。"),
      ],
      reason: t(
        `$\\Phi = B\\pi r^{2} = ${sh(BmT * 1e-3)} \\times \\pi \\times (${sh(rum * 1e-6)})^{2} \\approx ${sh(Phi)}\\ \\mathrm{Wb}$, so

$$\\Delta\\varphi = \\frac{e\\Phi}{\\hbar} = \\frac{1.6 \\times 10^{-19} \\times ${sh(Phi)}}{1.0546 \\times 10^{-34}} \\approx ${qv(ph, "rad")}.$$`,
        `$\\Phi = B\\pi r^{2} = ${sh(BmT * 1e-3)} \\times \\pi \\times (${sh(rum * 1e-6)})^{2} \\approx ${sh(Phi)}\\ \\mathrm{Wb}$，所以

$$\\Delta\\varphi = \\frac{e\\Phi}{\\hbar} = \\frac{1.6 \\times 10^{-19} \\times ${sh(Phi)}}{1.0546 \\times 10^{-34}} \\approx ${qv(ph, "rad")}.$$`,
      ),
      check: t(
        `That is $${sh(ph / (2 * Math.PI))}$ full turns of phase, so the pattern shifts by that many fringes. ✓`,
        `即相位转过 $${sh(ph / (2 * Math.PI))}$ 整圈，所以条纹移动这么多条。✓`,
      ),
    };
  },
);

/** fringeCases are the field inside the solenoid in mT and its radius in μm. */
const fringeCases: readonly (readonly [number, number])[] = [
  [1.32, 1],
  [5, 0.5],
  [0.3, 2],
  [100, 0.1],
  [8, 0.3],
  [0.05, 10],
  [2, 2],
  [40, 0.2],
  [0.6, 1.2],
  [15, 0.25],
  [1, 3],
  [250, 0.03],
];

const fringeKP = quantityKP(
  "fringe-shift-from-enclosed-flux",
  t("The fringe shift from an enclosed flux", "由包围的磁通求条纹移动"),
  abIntro(
    `Each $2\\pi$ of phase moves the interference pattern by one fringe, so the number of fringes is

$$N = \\frac{\\Delta\\varphi}{2\\pi} = \\frac{\\Phi}{h/e},$$

counting the flux in units of the **flux quantum** $h/e = 4.14 \\times 10^{-15}\\ \\mathrm{Wb}$. Tonomura confirmed this in 1986 with electrons passing a tiny ring magnet sealed in a superconductor, so no field could leak.

> **Watch out.** For single electrons the quantum is $h/e$; the $h/(2e)$ of superconductors belongs to electron pairs.`,
    `相位每变化 $2\\pi$，干涉图样移动一条，所以条纹数为

$$N = \\frac{\\Delta\\varphi}{2\\pi} = \\frac{\\Phi}{h/e},$$

即以**磁通量子** $h/e = 4.14 \\times 10^{-15}\\ \\mathrm{Wb}$ 为单位计算磁通。外村彰在 1986 年用电子绕过封在超导体中的微小环形磁体证实了这一点，超导体保证没有磁场漏出。

> **注意。** 对单个电子，量子是 $h/e$；超导体中的 $h/(2e)$ 属于电子对。`,
  ),
  fringeCases,
  ([BmT, rum]) => {
    const Phi = BmT * 1e-3 * Math.PI * (rum * 1e-6) ** 2;
    const N = Phi / PHI0;
    return {
      prompt: t(
        `A solenoid of radius $${rum}\\ \\mathrm{\\mu m}$ with a field of $${BmT}\\ \\mathrm{mT}$ inside sits between the two paths of an electron interferometer. By how many fringes does it shift the pattern? ($h/e = 4.14 \\times 10^{-15}\\ \\mathrm{Wb}$)`,
        `半径 $${rum}\\ \\mathrm{\\mu m}$、内部磁场 $${BmT}\\ \\mathrm{mT}$ 的螺线管位于电子干涉仪的两条路径之间。它使图样移动多少条条纹？（$h/e = 4.14 \\times 10^{-15}\\ \\mathrm{Wb}$）`,
      ),
      answer: N,
      unit: "",
      mistakes: [
        miss(2 * N, "For electrons the flux quantum is h/e, not h/2e.", "对电子，磁通量子是 h/e，不是 h/2e。"),
        miss(N * 2 * Math.PI, "That is the phase in radians; a fringe is 2π.", "那是以弧度计的相位；一条条纹是 2π。"),
        miss(N * 4, "Φ = Bπr² uses the radius.", "Φ = Bπr² 用的是半径。"),
      ],
      reason: t(
        `$\\Phi = B\\pi r^{2} \\approx ${sh(Phi)}\\ \\mathrm{Wb}$, so

$$N = \\frac{\\Phi}{h/e} = \\frac{${sh(Phi)}}{4.14 \\times 10^{-15}} \\approx ${sh(N)}.$$`,
        `$\\Phi = B\\pi r^{2} \\approx ${sh(Phi)}\\ \\mathrm{Wb}$，所以

$$N = \\frac{\\Phi}{h/e} = \\frac{${sh(Phi)}}{4.14 \\times 10^{-15}} \\approx ${sh(N)}.$$`,
      ),
      check: t(
        `The phase is $2\\pi N \\approx ${sh(2 * Math.PI * N)}\\ \\mathrm{rad}$; adding whole flux quanta would leave the pattern looking the same. ✓`,
        `相位为 $2\\pi N \\approx ${sh(2 * Math.PI * N)}\\ \\mathrm{rad}$；增加整数个磁通量子后图样看起来不变。✓`,
      ),
    };
  },
);

/** ringCases are a ring's radius in nm and the flux through it in units of h/e. */
const ringCases: readonly (readonly [number, number])[] = [
  [10, 0.2],
  [10, 0.3],
  [20, 0.7],
  [5, 0.4],
  [15, 1.2],
  [8, 1.6],
  [30, 2.3],
  [12, 0.45],
  [25, 3.8],
  [6, 0.9],
  [50, 5.3],
  [10, 2.6],
];

const ringKP = quantityKP(
  "energy-levels-of-a-ring-with-flux",
  t("Energy levels of a ring threaded by flux", "有磁通穿过的圆环中的能级"),
  abIntro(
    `For an electron confined to a ring of radius $b$ around the solenoid, the vector potential shifts the allowed energies:

$$E_n = \\frac{\\hbar^{2}}{2mb^{2}}\\left(n - \\frac{\\Phi}{\\Phi_0}\\right)^{2},\\qquad n = 0, \\pm 1, \\pm 2, \\ldots,\\quad \\Phi_0 = \\frac{h}{e}.$$

The lowest state is the $n$ nearest $\\Phi/\\Phi_0$. The spectrum repeats each time the flux grows by $\\Phi_0$: tiny metal rings carry currents that oscillate this way.

> **Watch out.** The lowest level is not always $n = 0$: pick the integer nearest $\\Phi/\\Phi_0$.`,
    `对于限制在螺线管周围半径为 $b$ 的圆环上的电子，矢势使允许的能量移动：

$$E_n = \\frac{\\hbar^{2}}{2mb^{2}}\\left(n - \\frac{\\Phi}{\\Phi_0}\\right)^{2},\\qquad n = 0, \\pm 1, \\pm 2, \\ldots,\\quad \\Phi_0 = \\frac{h}{e}.$$

最低态是最接近 $\\Phi/\\Phi_0$ 的 $n$。磁通每增加 $\\Phi_0$，能谱重复一次：微小的金属环中的电流就这样振荡。

> **注意。** 最低能级不一定是 $n = 0$：要取最接近 $\\Phi/\\Phi_0$ 的整数。`,
  ),
  ringCases,
  ([bnm, f]) => {
    const E0 = (HBAR * HBAR) / (2 * me * (bnm * 1e-9) ** 2) / e;
    const n = Math.round(f);
    const E = E0 * (n - f) ** 2 * 1000;
    return {
      prompt: t(
        `An electron is confined to a ring of radius $${bnm}\\ \\mathrm{nm}$ threaded by a flux $\\Phi = ${f}\\,h/e$. What is the energy of its lowest state? ($\\hbar = 1.0546 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$, $m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$, $e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$)`,
        `电子被限制在半径 $${bnm}\\ \\mathrm{nm}$ 的圆环上，穿过圆环的磁通 $\\Phi = ${f}\\,h/e$。它的最低态能量是多少？（$\\hbar = 1.0546 \\times 10^{-34}\\ \\mathrm{J \\cdot s}$，$m_e = 9.11 \\times 10^{-31}\\ \\mathrm{kg}$，$e = 1.6 \\times 10^{-19}\\ \\mathrm{C}$）`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss(E0 * f * f * 1000, "Take the n nearest Φ/Φ₀, not always n = 0.", "要取最接近 Φ/Φ₀ 的 n，而不总是 n = 0。"),
        miss(E0 * Math.abs(n - f) * 1000, "Square n − Φ/Φ₀.", "n − Φ/Φ₀ 要平方。"),
        miss(E0 * (n + f) ** 2 * 1000, "The levels go as (n − Φ/Φ₀)².", "能级按 (n − Φ/Φ₀)² 变化。"),
      ],
      reason: t(
        `$\\frac{\\hbar^{2}}{2m_eb^{2}} = \\frac{(1.0546 \\times 10^{-34})^{2}}{2 \\times 9.11 \\times 10^{-31} \\times (${sh(bnm * 1e-9)})^{2}} \\approx ${sh(E0 * 1000)}\\ \\mathrm{meV}$. The integer nearest $${f}$ is $n = ${n}$, so

$$E = ${sh(E0 * 1000)} \\times (${n} - ${f})^{2} \\approx ${qv(E, "meV")}.$$`,
        `$\\frac{\\hbar^{2}}{2m_eb^{2}} = \\frac{(1.0546 \\times 10^{-34})^{2}}{2 \\times 9.11 \\times 10^{-31} \\times (${sh(bnm * 1e-9)})^{2}} \\approx ${sh(E0 * 1000)}\\ \\mathrm{meV}$。最接近 $${f}$ 的整数是 $n = ${n}$，所以

$$E = ${sh(E0 * 1000)} \\times (${n} - ${f})^{2} \\approx ${qv(E, "meV")}.$$`,
      ),
      check: t(
        `At most a quarter of $\\frac{\\hbar^{2}}{2m_eb^{2}}$, as it must be when $|n - \\Phi/\\Phi_0| \\le \\frac{1}{2}$. ✓`,
        `不超过 $\\frac{\\hbar^{2}}{2m_eb^{2}}$ 的四分之一，因为 $|n - \\Phi/\\Phi_0| \\le \\frac{1}{2}$。✓`,
      ),
    };
  },
);

/** aharonovBohmEffect teaches the Aharonov–Bohm phase, the fringe shift it causes, and the energy levels of a ring threaded by flux. */
export const aharonovBohmEffect: TopicDef = {
  id: "aharonov-bohm-effect",
  title: t("The Aharonov–Bohm Effect", "阿哈罗诺夫–玻姆效应"),
  summary: t(
    "Find the phase eΦ/ħ that an enclosed flux adds between two electron paths where B = 0, the fringe shift Φ/(h/e), and the lowest level (ħ²/2mb²)(n − Φ/Φ₀)² of an electron on a ring threaded by flux.",
    "求被包围的磁通在 B = 0 处的两条电子路径之间增加的相位 eΦ/ħ、条纹移动 Φ/(h/e)，以及有磁通穿过的圆环上电子的最低能级 (ħ²/2mb²)(n − Φ/Φ₀)²。",
  ),
  strand: "modern",
  prerequisites: ["adiabatic-approximation-and-berrys-phase", "vector-potential"],
  encompasses: [],
  intro: t(
    `In classical physics the vector potential is a convenience: only the fields $\\mathbf{E}$ and $\\mathbf{B}$ push on charges. In 1959 Aharonov and Bohm showed that quantum mechanics disagrees.

Send electrons around both sides of a long solenoid. They never enter the magnetic field, yet their interference pattern shifts when the current is switched on. The potential they travel through changes their phase.

In this lesson you compute that phase, the shift of the fringes, and how the flux moves the energy levels of an electron on a ring.`,
    `在经典物理中，矢势只是一种方便：只有场 $\\mathbf{E}$ 和 $\\mathbf{B}$ 才推动电荷。1959 年，阿哈罗诺夫和玻姆证明量子力学不这样认为。

让电子从长螺线管的两侧绕过。它们从未进入磁场，但接通电流后干涉图样移动了。它们经过的势改变了它们的相位。

这节课计算这个相位、条纹的移动，以及磁通如何移动圆环上电子的能级。`,
  ),
  knowledgePoints: [abPhaseKP, fringeKP, ringKP],
};

// Periodic potentials and energy bands

/** HB2M is ħ²/2mₑ for an electron, in eV·nm². */
const HB2M = 0.0381;
/** combF is the right side cos z + β sin z / z of the Dirac comb's band condition. */
const combF = (beta: number, z: number): number => Math.cos(z) + (beta * Math.sin(z)) / z;
/** bandBottom finds the z = ka in (0, π) where the Dirac comb's first band begins, solving cos z + β sin z / z = 1 by bisection. */
const bandBottom = (beta: number): number => {
  let lo = 1e-9;
  let hi = Math.PI;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (combF(beta, mid) > 1) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
};

const combIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `In a crystal an electron moves through a periodic potential, $V(x + a) = V(x)$. **Bloch's theorem** says the stationary states can be chosen so that $\\psi(x + a) = e^{iKa}\\psi(x)$, for some real $K$. Kronig and Penney's simplest model is the **Dirac comb**, a row of delta-function spikes $V = \\alpha\\sum_j\\delta(x - ja)$. Matching $\\psi$ across a spike gives the condition

$$\\cos(Ka) = \\cos z + \\beta\\frac{\\sin z}{z},\\qquad z = ka,\\quad k = \\frac{\\sqrt{2mE}}{\\hbar},\\quad \\beta = \\frac{m\\alpha a}{\\hbar^{2}}.$$

Since $|\\cos(Ka)| \\le 1$, only energies with $|f(z)| \\le 1$ are allowed: they come in **bands**, separated by forbidden **gaps**.

${enExtra}`,
    `在晶体中，电子在周期势 $V(x + a) = V(x)$ 中运动。**布洛赫定理**说，定态可以选得满足 $\\psi(x + a) = e^{iKa}\\psi(x)$，$K$ 为某个实数。克勒尼希和彭尼最简单的模型是**狄拉克梳**，即一排 δ 函数尖峰 $V = \\alpha\\sum_j\\delta(x - ja)$。在尖峰两侧匹配 $\\psi$ 得到条件

$$\\cos(Ka) = \\cos z + \\beta\\frac{\\sin z}{z},\\qquad z = ka,\\quad k = \\frac{\\sqrt{2mE}}{\\hbar},\\quad \\beta = \\frac{m\\alpha a}{\\hbar^{2}}.$$

由于 $|\\cos(Ka)| \\le 1$，只有 $|f(z)| \\le 1$ 的能量是允许的：它们组成**能带**，被禁止的**能隙**隔开。

${zhExtra}`,
  );

/** fCases are β and z = ka in radians. */
const fCases: readonly (readonly [number, number])[] = [
  [1, 2],
  [1, 3],
  [2, 1],
  [2, 2.5],
  [5, 2.8],
  [5, 1.5],
  [10, 3],
  [3, 4],
  [3, 6],
  [8, 6.5],
  [1.5, 5],
  [4, 9],
];

const fKP = quantityKP(
  "allowed-or-forbidden-energies",
  t("Allowed and forbidden energies", "允许的与禁止的能量"),
  combIntro(
    `To test an energy, compute $z = ka$ and then $f(z) = \\cos z + \\beta\\frac{\\sin z}{z}$. If $-1 \\le f \\le 1$ the energy lies in a band; otherwise it lies in a gap.

> **Watch out.** $z$ is in radians, and the second term is divided by $z$.`,
    `要检验一个能量，先算 $z = ka$，再算 $f(z) = \\cos z + \\beta\\frac{\\sin z}{z}$。若 $-1 \\le f \\le 1$，这个能量在能带中；否则在能隙中。

> **注意。** $z$ 以弧度计，第二项要除以 $z$。`,
  ),
  fCases,
  ([beta, z]) => {
    const f = combF(beta, z);
    return {
      prompt: t(
        `For a Dirac comb with $\\beta = ${beta}$, what is $f(z) = \\cos z + \\beta\\frac{\\sin z}{z}$ at $z = ka = ${z}$?`,
        `对于 $\\beta = ${beta}$ 的狄拉克梳，$f(z) = \\cos z + \\beta\\frac{\\sin z}{z}$ 在 $z = ka = ${z}$ 处的值是多少？`,
      ),
      answer: f,
      unit: "",
      mistakes: [
        miss(Math.cos(z) + beta * Math.sin(z), "Divide β sin z by z.", "β sin z 要除以 z。"),
        miss(Math.cos(z) - (beta * Math.sin(z)) / z, "The term β sin z / z is added.", "β sin z / z 项是加上的。"),
        miss(Math.cos((z * Math.PI) / 180) + (beta * Math.sin((z * Math.PI) / 180)) / z, "z is in radians.", "z 以弧度计。"),
      ],
      reason: t(
        `$$f = \\cos ${z} + ${beta}\\,\\frac{\\sin ${z}}{${z}} = ${sh(Math.cos(z))} + ${beta} \\times \\frac{${sh(Math.sin(z))}}{${z}} \\approx ${sh(f)}.$$`,
        `$$f = \\cos ${z} + ${beta}\\,\\frac{\\sin ${z}}{${z}} = ${sh(Math.cos(z))} + ${beta} \\times \\frac{${sh(Math.sin(z))}}{${z}} \\approx ${sh(f)}.$$`,
      ),
      check: t(
        Math.abs(f) <= 1
          ? `$|f| \\le 1$: this energy lies in an allowed band. ✓`
          : `$|f| > 1$: no real $K$ fits, so this energy lies in a gap. ✓`,
        Math.abs(f) <= 1 ? `$|f| \\le 1$：这个能量在允许的能带中。✓` : `$|f| > 1$：没有实数 $K$ 满足，所以这个能量在能隙中。✓`,
      ),
    };
  },
);

/** bandCases are β and the spacing a in nm. */
const bandCases: readonly (readonly [number, number])[] = [
  [0.5, 0.3],
  [1, 0.3],
  [2, 0.25],
  [3, 0.4],
  [5, 0.3],
  [8, 0.5],
  [10, 0.2],
  [15, 0.3],
  [20, 0.35],
  [1.5, 0.45],
  [4, 0.2],
  [6, 0.25],
];

const bottomKP = quantityKP(
  "bottom-of-the-lowest-band",
  t("The bottom of the lowest band", "最低能带的底"),
  combIntro(
    `For $\\beta > 0$, $f(0) = 1 + \\beta > 1$, so very low energies are forbidden. $f$ falls as $z$ grows, and the lowest band begins where $f(z) = 1$, at some $z_0$ between $0$ and $\\pi$, found numerically. Its energy is

$$E = \\frac{\\hbar^{2}z_0^{2}}{2ma^{2}},\\qquad \\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}.$$

> **Watch out.** The band starts where $f = +1$, not where $f = 0$.`,
    `对 $\\beta > 0$，$f(0) = 1 + \\beta > 1$，所以很低的能量是禁止的。$f$ 随 $z$ 增大而减小，最低能带从 $f(z) = 1$ 处开始，$z_0$ 在 $0$ 与 $\\pi$ 之间，用数值方法求出。它的能量为

$$E = \\frac{\\hbar^{2}z_0^{2}}{2ma^{2}},\\qquad \\frac{\\hbar^{2}}{2m_e} = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}.$$

> **注意。** 能带从 $f = +1$ 处开始，不是从 $f = 0$ 处。`,
  ),
  bandCases,
  ([beta, a]) => {
    const z0 = bandBottom(beta);
    const E = (HB2M * z0 * z0) / (a * a);
    const top = (HB2M * Math.PI ** 2) / (a * a);
    return {
      prompt: t(
        `Electrons move through a Dirac comb of spikes $${a}\\ \\mathrm{nm}$ apart with $\\beta = ${beta}$. The lowest band begins where $\\cos z + \\beta\\frac{\\sin z}{z} = 1$, at $z_0 \\approx ${sh(z0, 4)}$. At what energy does it begin? ($\\hbar^{2}/2m_e = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$)`,
        `电子在尖峰间距 $${a}\\ \\mathrm{nm}$、$\\beta = ${beta}$ 的狄拉克梳中运动。最低能带从 $\\cos z + \\beta\\frac{\\sin z}{z} = 1$ 处开始，$z_0 \\approx ${sh(z0, 4)}$。它从什么能量开始？（$\\hbar^{2}/2m_e = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$）`,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss((HB2M * z0) / (a * a), "Square z₀: E = (ħ²/2m)(z₀/a)².", "z₀ 要平方：E = (ħ²/2m)(z₀/a)²。"),
        miss(top, "That is the top of the band, at z = π.", "那是能带的顶，在 z = π 处。"),
        miss((HB2M * z0 * z0) / a, "Divide by a², not a.", "要除以 a²，不是 a。"),
      ],
      reason: t(
        `$$E = 0.0381 \\times \\left(\\frac{${sh(z0, 4)}}{${a}}\\right)^{2} \\approx ${qv(E, "eV")}.$$`,
        `$$E = 0.0381 \\times \\left(\\frac{${sh(z0, 4)}}{${a}}\\right)^{2} \\approx ${qv(E, "eV")}.$$`,
      ),
      check: t(
        `Below the band's top at $z = \\pi$, $${sh(top)}\\ \\mathrm{eV}$, and above zero: the spikes forbid the lowest energies. ✓`,
        `低于能带在 $z = \\pi$ 处的顶 $${sh(top)}\\ \\mathrm{eV}$，且高于零：尖峰禁止了最低的能量。✓`,
      ),
    };
  },
);

const widthKP = quantityKP(
  "width-of-the-lowest-band",
  t("The width of the lowest band", "最低能带的宽度"),
  combIntro(
    `The lowest band ends where $f = -1$. At $z = \\pi$, $\\sin z = 0$ and $f = \\cos\\pi = -1$ exactly, so the band's top is always at $z = \\pi$, the energy $\\frac{\\hbar^{2}\\pi^{2}}{2ma^{2}}$ of a free wave of wavelength $2a$. The width is

$$\\Delta E = \\frac{\\hbar^{2}}{2ma^{2}}\\left(\\pi^{2} - z_0^{2}\\right).$$

Strong spikes, large $\\beta$, push $z_0$ toward $\\pi$ and squeeze the band narrow, as tightly bound electrons give narrow bands.

> **Watch out.** Subtract the energies, not the values of $z$: $\\pi^{2} - z_0^{2}$, not $(\\pi - z_0)^{2}$.`,
    `最低能带在 $f = -1$ 处结束。在 $z = \\pi$ 处 $\\sin z = 0$，$f = \\cos\\pi = -1$，所以能带的顶总在 $z = \\pi$，即波长为 $2a$ 的自由波的能量 $\\frac{\\hbar^{2}\\pi^{2}}{2ma^{2}}$。宽度为

$$\\Delta E = \\frac{\\hbar^{2}}{2ma^{2}}\\left(\\pi^{2} - z_0^{2}\\right).$$

尖峰越强、$\\beta$ 越大，$z_0$ 越接近 $\\pi$，能带被压得越窄，正如束缚很紧的电子形成很窄的能带。

> **注意。** 要把能量相减，而不是把 $z$ 相减：是 $\\pi^{2} - z_0^{2}$，不是 $(\\pi - z_0)^{2}$。`,
  ),
  bandCases,
  ([beta, a]) => {
    const z0 = bandBottom(beta);
    const W = (HB2M * (Math.PI ** 2 - z0 * z0)) / (a * a);
    return {
      prompt: t(
        `A Dirac comb has spikes $${a}\\ \\mathrm{nm}$ apart with $\\beta = ${beta}$; its lowest band begins at $z_0 \\approx ${sh(z0, 4)}$. How wide in energy is the band? ($\\hbar^{2}/2m_e = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$)`,
        `狄拉克梳的尖峰间距 $${a}\\ \\mathrm{nm}$，$\\beta = ${beta}$；最低能带从 $z_0 \\approx ${sh(z0, 4)}$ 开始。这个能带在能量上有多宽？（$\\hbar^{2}/2m_e = 0.0381\\ \\mathrm{eV \\cdot nm^{2}}$）`,
      ),
      answer: W,
      unit: "eV",
      mistakes: [
        miss(
          (HB2M * (Math.PI - z0) ** 2) / (a * a),
          "Subtract energies: π² − z₀², not (π − z₀)².",
          "要把能量相减：π² − z₀²，不是 (π − z₀)²。",
        ),
        miss((HB2M * Math.PI ** 2) / (a * a), "That is the top; subtract the bottom.", "那是顶；还要减去底。"),
        miss(
          (HB2M * (4 * Math.PI ** 2 - z0 * z0)) / (a * a),
          "The first band ends at z = π, not 2π.",
          "第一能带在 z = π 处结束，不是 2π。",
        ),
      ],
      reason: t(
        `The band runs from $z_0$ to $\\pi$:

$$\\Delta E = 0.0381 \\times \\frac{\\pi^{2} - ${sh(z0, 4)}^{2}}{${a}^{2}} \\approx ${qv(W, "eV")}.$$`,
        `能带从 $z_0$ 延伸到 $\\pi$：

$$\\Delta E = 0.0381 \\times \\frac{\\pi^{2} - ${sh(z0, 4)}^{2}}{${a}^{2}} \\approx ${qv(W, "eV")}.$$`,
      ),
      check: t(
        `It is $${sh((100 * (Math.PI ** 2 - z0 * z0)) / Math.PI ** 2)}\\%$ of the energy at the top; the larger $\\beta$, the smaller this fraction. ✓`,
        `它是顶部能量的 $${sh((100 * (Math.PI ** 2 - z0 * z0)) / Math.PI ** 2)}\\%$；$\\beta$ 越大，这个比例越小。✓`,
      ),
    };
  },
);

/** periodicPotentialsAndEnergyBands teaches Bloch's theorem and the Dirac comb: which energies are allowed, the bottom of the lowest band, and its width. */
export const periodicPotentialsAndEnergyBands: TopicDef = {
  id: "periodic-potentials-and-energy-bands",
  title: t("Periodic Potentials and Energy Bands", "周期势与能带"),
  summary: t(
    "Use Bloch's theorem and the Dirac comb, cos Ka = cos z + β sin z / z: decide whether an energy is allowed, and find the bottom and the width of the lowest band.",
    "用布洛赫定理和狄拉克梳 cos Ka = cos z + β sin z / z：判断一个能量是否允许，并求最低能带的底和宽度。",
  ),
  strand: "modern",
  prerequisites: ["free-electron-gas-and-fermi-energy", "delta-function-well"],
  encompasses: [],
  intro: t(
    `The free-electron model explains why metals conduct, but not why diamond does not. For that the electrons must feel the regular rows of atoms they move through.

A periodic potential does something no single well does: it splits the energies into bands where electrons can travel, separated by gaps where no state exists. Whether a band is full or partly filled decides whether a solid is an insulator or a metal.

In this lesson you meet Bloch's theorem and solve the simplest periodic potential, a row of delta-function spikes, to find its bands.`,
    `自由电子模型解释了金属为什么导电，却不能解释金刚石为什么不导电。为此，电子必须感受到它们所穿过的一排排规则的原子。

周期势能做到单个势阱做不到的事：它把能量分成电子能在其中运动的能带，中间隔着没有任何态的能隙。能带是满的还是部分填充，决定了固体是绝缘体还是金属。

这节课学习布洛赫定理，并求解最简单的周期势，即一排 δ 函数尖峰，找出它的能带。`,
  ),
  knowledgePoints: [fKP, bottomKP, widthKP],
};

// Neutrino oscillations

/** experiments are a setup's names, its Δm² in eV², sin²2θ, the baseline in km and the neutrino energy in GeV. */
const experiments: readonly (readonly [string, string, number, number, number, number])[] = [
  ["an accelerator beam to a detector", "加速器束流到探测器", 2.5e-3, 0.99, 295, 0.6],
  ["an accelerator beam to a far detector", "加速器束流到远探测器", 2.5e-3, 0.99, 810, 2],
  ["an accelerator beam to an underground mine", "加速器束流到地下矿井", 2.5e-3, 0.99, 735, 3],
  ["reactor antineutrinos to a near-site detector", "反应堆反中微子到近点探测器", 2.5e-3, 0.085, 1.6, 0.004],
  ["reactor antineutrinos to a far detector", "反应堆反中微子到远探测器", 2.5e-3, 0.085, 1, 0.003],
  ["reactor antineutrinos to a distant detector", "反应堆反中微子到遥远的探测器", 7.5e-5, 0.85, 180, 0.004],
  ["atmospheric neutrinos coming straight down", "从正上方来的大气中微子", 2.5e-3, 0.99, 15, 1],
  ["atmospheric neutrinos crossing the Earth", "穿过地球的大气中微子", 2.5e-3, 0.99, 12700, 10],
  ["atmospheric neutrinos from the horizon", "来自地平线方向的大气中微子", 2.5e-3, 0.99, 500, 1],
  ["an accelerator beam to a long-baseline detector", "加速器束流到长基线探测器", 2.5e-3, 0.99, 1300, 2.5],
  ["reactor antineutrinos to a mid-range detector", "反应堆反中微子到中程探测器", 7.5e-5, 0.85, 53, 0.004],
  ["an accelerator beam to a short-baseline detector", "加速器束流到短基线探测器", 2.5e-3, 0.99, 120, 0.8],
];

const nuIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `Neutrinos are made and detected in **flavour** states, such as $\\nu_\\mu$ and $\\nu_e$, but travel in **mass** states $\\nu_1$, $\\nu_2$ of masses $m_1$, $m_2$. With two flavours,

$$|\\nu_\\mu\\rangle = \\cos\\theta\\,|\\nu_1\\rangle + \\sin\\theta\\,|\\nu_2\\rangle.$$

Like any two-level system, each mass state evolves with its own phase $e^{-iE_jt/\\hbar}$. At the same momentum $E_j \\approx pc + \\frac{m_j^{2}c^{4}}{2pc}$, so the phases drift apart, and after a distance $L$ the chance of finding the other flavour is

$$P = \\sin^{2}2\\theta\\;\\sin^{2}\\!\\left(\\frac{\\Delta m^{2}c^{4}L}{4\\hbar cE}\\right) = \\sin^{2}2\\theta\\;\\sin^{2}\\!\\left(1.27\\,\\frac{\\Delta m^{2}[\\mathrm{eV^{2}}]\\,L[\\mathrm{km}]}{E[\\mathrm{GeV}]}\\right).$$

${enExtra}`,
    `中微子以**味**本征态（例如 $\\nu_\\mu$ 和 $\\nu_e$）产生和被探测，却以质量为 $m_1$、$m_2$ 的**质量**本征态 $\\nu_1$、$\\nu_2$ 传播。只考虑两种味时，

$$|\\nu_\\mu\\rangle = \\cos\\theta\\,|\\nu_1\\rangle + \\sin\\theta\\,|\\nu_2\\rangle.$$

与任何二能级系统一样，每个质量本征态以自己的相位 $e^{-iE_jt/\\hbar}$ 演化。动量相同时 $E_j \\approx pc + \\frac{m_j^{2}c^{4}}{2pc}$，所以相位逐渐错开，经过距离 $L$ 后测到另一种味的概率为

$$P = \\sin^{2}2\\theta\\;\\sin^{2}\\!\\left(\\frac{\\Delta m^{2}c^{4}L}{4\\hbar cE}\\right) = \\sin^{2}2\\theta\\;\\sin^{2}\\!\\left(1.27\\,\\frac{\\Delta m^{2}[\\mathrm{eV^{2}}]\\,L[\\mathrm{km}]}{E[\\mathrm{GeV}]}\\right).$$

${zhExtra}`,
  );

const nuProbKP = quantityKP(
  "probability-of-a-flavour-change",
  t("The probability of a flavour change", "味改变的概率"),
  nuIntro(
    `The mixing $\\sin^{2}2\\theta$ sets the largest possible probability; the second factor oscillates with $L/E$. If neutrinos had no mass, $\\Delta m^{2} = 0$ and they could never change flavour: oscillations prove they have mass.

> **Watch out.** The argument of the sine is in radians, and both factors are squared.`,
    `混合 $\\sin^{2}2\\theta$ 决定概率的最大可能值；第二个因子随 $L/E$ 振荡。如果中微子没有质量，$\\Delta m^{2} = 0$，它们就永远不能改变味：振荡证明了它们有质量。

> **注意。** 正弦的宗量以弧度计，两个因子都要平方。`,
  ),
  experiments,
  ([en, zh, dm2, s22, L, E]) => {
    const arg = (1.27 * dm2 * L) / E;
    const P = s22 * Math.sin(arg) ** 2;
    return {
      prompt: t(
        `For ${en}, $L = ${L}\\ \\mathrm{km}$ and $E = ${E}\\ \\mathrm{GeV}$. With $\\Delta m^{2} = ${sh(dm2)}\\ \\mathrm{eV^{2}}$ and $\\sin^{2}2\\theta = ${s22}$, what is the probability that a neutrino arrives as the other flavour?`,
        `对于${zh}，$L = ${L}\\ \\mathrm{km}$，$E = ${E}\\ \\mathrm{GeV}$。取 $\\Delta m^{2} = ${sh(dm2)}\\ \\mathrm{eV^{2}}$，$\\sin^{2}2\\theta = ${s22}$，中微子到达时变成另一种味的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(s22 * Math.abs(Math.sin(arg)), "Square the oscillating sine.", "振荡的正弦要平方。"),
        miss(1 - P, "That is the probability of keeping the original flavour.", "那是保持原来味的概率。"),
        miss(s22 * Math.sin((dm2 * L) / E) ** 2, "The phase is 1.27 Δm²L/E in these units.", "在这些单位下相位是 1.27 Δm²L/E。"),
      ],
      reason: t(
        `The phase is $1.27 \\times \\frac{${sh(dm2)} \\times ${L}}{${E}} \\approx ${sh(arg)}\\ \\mathrm{rad}$, so

$$P = ${s22} \\times \\sin^{2}(${sh(arg)}) = ${s22} \\times ${sh(Math.sin(arg) ** 2)} \\approx ${sh(P)}.$$`,
        `相位为 $1.27 \\times \\frac{${sh(dm2)} \\times ${L}}{${E}} \\approx ${sh(arg)}\\ \\mathrm{rad}$，所以

$$P = ${s22} \\times \\sin^{2}(${sh(arg)}) = ${s22} \\times ${sh(Math.sin(arg) ** 2)} \\approx ${sh(P)}.$$`,
      ),
      check: t(
        `Between $0$ and $\\sin^{2}2\\theta = ${s22}$, as the formula requires. ✓`,
        `在 $0$ 与 $\\sin^{2}2\\theta = ${s22}$ 之间，符合公式的要求。✓`,
      ),
    };
  },
);

/** lengthCases are Δm² in eV² and the neutrino energy in GeV. */
const lengthCases: readonly (readonly [number, number])[] = [
  [2.5e-3, 1],
  [2.5e-3, 0.6],
  [2.5e-3, 2],
  [2.5e-3, 10],
  [7.5e-5, 0.004],
  [2.5e-3, 0.004],
  [7.5e-5, 0.01],
  [2.5e-3, 0.3],
  [1, 0.03],
  [2.5e-3, 5],
  [7.5e-5, 0.002],
  [1, 1],
];

const nuLengthKP = quantityKP(
  "oscillation-length",
  t("The oscillation length", "振荡长度"),
  nuIntro(
    `The probability repeats each time the phase $1.27\\,\\Delta m^{2}L/E$ grows by $\\pi$, so the **oscillation length** is

$$L_{\\text{osc}} = \\frac{\\pi E}{1.27\\,\\Delta m^{2}} \\approx 2.47\\,\\frac{E[\\mathrm{GeV}]}{\\Delta m^{2}[\\mathrm{eV^{2}}]}\\ \\mathrm{km}.$$

Experiments are built at distances near $L_{\\text{osc}}/2$, where the change of flavour is largest.

> **Watch out.** $\\sin^{2}$ repeats every $\\pi$, not every $2\\pi$.`,
    `每当相位 $1.27\\,\\Delta m^{2}L/E$ 增加 $\\pi$，概率就重复一次，所以**振荡长度**为

$$L_{\\text{osc}} = \\frac{\\pi E}{1.27\\,\\Delta m^{2}} \\approx 2.47\\,\\frac{E[\\mathrm{GeV}]}{\\Delta m^{2}[\\mathrm{eV^{2}}]}\\ \\mathrm{km}.$$

实验建在 $L_{\\text{osc}}/2$ 附近的距离，那里味的改变最大。

> **注意。** $\\sin^{2}$ 每隔 $\\pi$ 重复，不是每隔 $2\\pi$。`,
  ),
  lengthCases,
  ([dm2, E]) => {
    const Lo = (Math.PI * E) / (1.27 * dm2);
    return {
      prompt: t(
        `Neutrinos of energy $${E}\\ \\mathrm{GeV}$ oscillate with $\\Delta m^{2} = ${sh(dm2)}\\ \\mathrm{eV^{2}}$. Over what distance does the probability of a flavour change go through one full cycle?`,
        `能量为 $${E}\\ \\mathrm{GeV}$ 的中微子以 $\\Delta m^{2} = ${sh(dm2)}\\ \\mathrm{eV^{2}}$ 振荡。味改变的概率在多长的距离上完成一个完整周期？`,
      ),
      answer: Lo,
      unit: "km",
      mistakes: [
        miss(
          Lo / 2,
          "That is the distance to the first maximum; a full cycle is twice as long.",
          "那是到第一个极大的距离；完整周期是它的两倍。",
        ),
        miss(2 * Lo, "sin² repeats every π of phase, not 2π.", "sin² 每隔 π 的相位重复，不是 2π。"),
        miss(E / (1.27 * dm2), "The phase must grow by π.", "相位要增加 π。"),
      ],
      reason: t(
        `$$L_{\\text{osc}} = \\frac{\\pi \\times ${E}}{1.27 \\times ${sh(dm2)}} \\approx ${qv(Lo, "km")}.$$`,
        `$$L_{\\text{osc}} = \\frac{\\pi \\times ${E}}{1.27 \\times ${sh(dm2)}} \\approx ${qv(Lo, "km")}.$$`,
      ),
      check: t(
        `Proportional to $E/\\Delta m^{2}$: faster neutrinos, or closer masses, oscillate over longer distances. ✓`,
        `与 $E/\\Delta m^{2}$ 成正比：中微子越快，或质量越接近，振荡的距离越长。✓`,
      ),
    };
  },
);

/** peakCases are Δm² in eV² and the baseline in km. */
const peakCases: readonly (readonly [number, number])[] = [
  [2.5e-3, 295],
  [2.5e-3, 810],
  [2.5e-3, 735],
  [2.5e-3, 1300],
  [2.5e-3, 1.6],
  [7.5e-5, 180],
  [2.5e-3, 12700],
  [2.5e-3, 500],
  [7.5e-5, 53],
  [2.5e-3, 120],
  [1, 0.5],
  [2.5e-3, 2000],
];

const nuPeakKP = quantityKP(
  "energy-of-the-first-oscillation-maximum",
  t("The energy of the first oscillation maximum", "第一个振荡极大的能量"),
  nuIntro(
    `At a fixed baseline $L$, the flavour change is largest at the energy where the phase is $\\frac{\\pi}{2}$:

$$1.27\\,\\frac{\\Delta m^{2}L}{E} = \\frac{\\pi}{2}\\quad\\Rightarrow\\quad E = \\frac{2.54\\,\\Delta m^{2}L}{\\pi}\\ \\mathrm{GeV}.$$

Beams are tuned to this energy. Lower energies give further maxima, at phases $\\frac{3\\pi}{2}, \\frac{5\\pi}{2}, \\ldots$.

> **Watch out.** The first maximum is at phase $\\frac{\\pi}{2}$; at phase $\\pi$ the neutrinos are back to their original flavour.`,
    `在固定基线 $L$ 上，相位为 $\\frac{\\pi}{2}$ 的能量处味改变最大：

$$1.27\\,\\frac{\\Delta m^{2}L}{E} = \\frac{\\pi}{2}\\quad\\Rightarrow\\quad E = \\frac{2.54\\,\\Delta m^{2}L}{\\pi}\\ \\mathrm{GeV}.$$

束流就调到这个能量。更低的能量给出后续的极大，相位为 $\\frac{3\\pi}{2}, \\frac{5\\pi}{2}, \\ldots$。

> **注意。** 第一个极大在相位 $\\frac{\\pi}{2}$ 处；相位为 $\\pi$ 时中微子回到原来的味。`,
  ),
  peakCases,
  ([dm2, L]) => {
    const E = (2.54 * dm2 * L) / Math.PI;
    return {
      prompt: t(
        `A detector sits $${L}\\ \\mathrm{km}$ from a neutrino source, and $\\Delta m^{2} = ${sh(dm2)}\\ \\mathrm{eV^{2}}$. At what neutrino energy is the first maximum of the flavour change?`,
        `探测器距中微子源 $${L}\\ \\mathrm{km}$，$\\Delta m^{2} = ${sh(dm2)}\\ \\mathrm{eV^{2}}$。在什么中微子能量处出现味改变的第一个极大？`,
      ),
      answer: E * 1000,
      unit: "MeV",
      mistakes: [
        miss(
          (E * 1000) / 2,
          "At phase π the flavour is back to the original; the maximum is at π/2.",
          "相位为 π 时回到原来的味；极大在 π/2 处。",
        ),
        miss(E, "Give the answer in MeV.", "答案用 MeV 表示。"),
        miss(((1.27 * dm2 * L) / Math.PI) * 1000, "Solve 1.27Δm²L/E = π/2: E = 2.54Δm²L/π.", "解 1.27Δm²L/E = π/2：E = 2.54Δm²L/π。"),
      ],
      reason: t(
        `$$E = \\frac{2.54\\,\\Delta m^{2}L}{\\pi} = \\frac{2.54 \\times ${sh(dm2)} \\times ${L}}{\\pi} \\approx ${sh(E)}\\ \\mathrm{GeV} = ${qv(E * 1000, "MeV")}.$$`,
        `$$E = \\frac{2.54\\,\\Delta m^{2}L}{\\pi} = \\frac{2.54 \\times ${sh(dm2)} \\times ${L}}{\\pi} \\approx ${sh(E)}\\ \\mathrm{GeV} = ${qv(E * 1000, "MeV")}.$$`,
      ),
      check: t(
        `At this energy the phase is $1.27 \\times ${sh(dm2)} \\times ${L}/${sh(E)} \\approx ${sh((1.27 * dm2 * L) / E)} = \\pi/2$. ✓`,
        `在这个能量下相位为 $1.27 \\times ${sh(dm2)} \\times ${L}/${sh(E)} \\approx ${sh((1.27 * dm2 * L) / E)} = \\pi/2$。✓`,
      ),
    };
  },
);

/** neutrinoOscillations teaches two-flavour neutrino oscillations: the probability of a flavour change, the oscillation length, and the energy of the first maximum. */
export const neutrinoOscillations: TopicDef = {
  id: "neutrino-oscillations",
  title: t("Neutrino Oscillations", "中微子振荡"),
  summary: t(
    "Treat two neutrino flavours as a two-level system: find the probability sin²2θ sin²(1.27Δm²L/E) of a flavour change, the oscillation length πE/(1.27Δm²), and the energy of the first maximum at a given baseline.",
    "把两种中微子味当作二能级系统：求味改变的概率 sin²2θ sin²(1.27Δm²L/E)、振荡长度 πE/(1.27Δm²)，以及给定基线上第一个极大的能量。",
  ),
  strand: "modern",
  prerequisites: ["two-level-systems-and-rabi-oscillations"],
  encompasses: [],
  intro: t(
    `For decades detectors caught only a third of the neutrinos the Sun should send. The answer, confirmed around the year 2000, was that neutrinos change type as they travel.

It is quantum mechanics of two levels at work. A neutrino is born in a state of definite flavour, which is a superposition of two states of definite mass. Those states evolve at slightly different rates, and the mixture drifts from one flavour to the other and back.

In this lesson you compute the chance of a change, the distance over which it repeats, and the energy at which a detector sees the most.`,
    `几十年来，探测器只捕获到太阳应发出的中微子的三分之一。大约在 2000 年得到证实的答案是：中微子在传播中会改变种类。

这是二能级量子力学的作用。中微子产生时处于确定的味态，它是两个确定质量的态的叠加。这两个态演化的快慢略有不同，混合态就从一种味漂移到另一种味，再漂移回来。

这节课计算改变的概率、它重复的距离，以及探测器看到最多改变的能量。`,
  ),
  knowledgePoints: [nuProbKP, nuLengthKP, nuPeakKP],
};

// The quantum Zeno effect

const zenoIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `A measurement that finds a system in a state leaves it there. Measure often enough and a system can be held in place: the **quantum Zeno effect**. Take a spin, or a polarized photon, whose state rotates through a total angle $\\Theta$ in Hilbert space over a time $T$. If it is checked $N$ times at equal intervals, it survives each check with probability $\\cos^{2}(\\Theta/N)$, so it survives them all with probability

$$P_N = \\cos^{2N}\\!\\left(\\frac{\\Theta}{N}\\right) \\approx 1 - \\frac{\\Theta^{2}}{N}\\quad\\text{for large }N,$$

which tends to $1$ as $N \\to \\infty$.

${enExtra}`,
    `一次测量发现系统处于某个态，就把它留在那个态。测量得足够频繁，就能把系统冻结在原处：这就是**量子芝诺效应**。设一个自旋或一个偏振光子的态在时间 $T$ 内在希尔伯特空间中转过总角度 $\\Theta$。若在相等的间隔内检查 $N$ 次，它每次通过检查的概率为 $\\cos^{2}(\\Theta/N)$，所以全部通过的概率为

$$P_N = \\cos^{2N}\\!\\left(\\frac{\\Theta}{N}\\right) \\approx 1 - \\frac{\\Theta^{2}}{N}\\quad\\text{当 }N\\text{ 很大时},$$

当 $N \\to \\infty$ 时趋于 $1$。

${zhExtra}`,
  );

/** polarizerCases are the number of polarizers turning light by 90°. */
const polarizerCases: readonly number[] = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30, 50];

const polarizerKP = quantityKP(
  "turning-polarization-in-steps",
  t("Turning polarization in steps", "分步旋转偏振"),
  zenoIntro(
    `A classic picture: turn the polarization of light by $90°$ using $N$ polarizers, each rotated $\\frac{90°}{N}$ from the last. Each passes $\\cos^{2}\\frac{90°}{N}$ of the photons, so the fraction getting through all of them is

$$P = \\cos^{2N}\\!\\left(\\frac{90°}{N}\\right),$$

which approaches $1$: frequent measurement drags the state along.

> **Watch out.** The angle between neighbours is $90°/N$, and each of the $N$ polarizers contributes a factor $\\cos^{2}$.`,
    `一个经典的例子：用 $N$ 个偏振片把偏振旋转 $90°$，每个比前一个转过 $\\frac{90°}{N}$。每个通过 $\\cos^{2}\\frac{90°}{N}$ 的光子，所以通过全部偏振片的比例为

$$P = \\cos^{2N}\\!\\left(\\frac{90°}{N}\\right),$$

它趋于 $1$：频繁的测量拖着态一起转。

> **注意。** 相邻偏振片之间的角度是 $90°/N$，$N$ 个偏振片每个贡献一个 $\\cos^{2}$ 因子。`,
  ),
  polarizerCases,
  (N) => {
    const th = Math.PI / 2 / N;
    const P = Math.cos(th) ** (2 * N);
    return {
      prompt: t(
        `Vertically polarized photons pass through $${N}$ polarizers whose axes step from vertical to horizontal, each turned $\\frac{90°}{${N}}$ from the one before; the first is turned $\\frac{90°}{${N}}$ from vertical. What fraction of the photons comes out horizontally polarized?`,
        `竖直偏振的光子依次通过 $${N}$ 个偏振片，它们的轴从竖直逐步转到水平，每个比前一个转过 $\\frac{90°}{${N}}$；第一个与竖直方向成 $\\frac{90°}{${N}}$。出射的水平偏振光子占多大比例？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(Math.cos(th) ** N, "Each polarizer passes cos², not cos.", "每个偏振片通过 cos²，不是 cos。"),
        miss(Math.cos(th) ** 2, "All N polarizers each take their share.", "N 个偏振片每个都要扣除一部分。"),
        miss(1 - (Math.PI / 2) ** 2 / N, "Use the exact cos^(2N), not the large-N estimate.", "要用精确的 cos^(2N)，不是 N 很大时的估计。"),
      ],
      reason: t(
        `$$P = \\cos^{${2 * N}}\\!\\left(\\frac{90°}{${N}}\\right) = (${sh(Math.cos(th) ** 2, 5)})^{${N}} \\approx ${sh(P)}.$$`,
        `$$P = \\cos^{${2 * N}}\\!\\left(\\frac{90°}{${N}}\\right) = (${sh(Math.cos(th) ** 2, 5)})^{${N}} \\approx ${sh(P)}.$$`,
      ),
      check: t(
        `More polarizers pass more light; without any in between, crossed polarizers pass none. ✓`,
        `偏振片越多，通过的光越多；中间一个都没有时，正交的偏振片完全不透光。✓`,
      ),
    };
  },
);

/** rabiZenoCases are the total angle ΩT in units of π and the number of measurements. */
const rabiZenoCases: readonly (readonly [number, number])[] = [
  [1, 3],
  [1, 5],
  [1, 10],
  [1, 20],
  [1, 50],
  [1, 100],
  [0.5, 4],
  [0.5, 10],
  [0.5, 25],
  [0.25, 6],
  [0.25, 12],
  [2, 40],
];

const rabiZenoKP = quantityKP(
  "measurements-freezing-a-rabi-flip",
  t("Measurements freezing a Rabi flip", "测量冻结拉比翻转"),
  zenoIntro(
    `A two-level atom driven on resonance with Rabi frequency $\\Omega$ has $P_{\\text{excited}} = \\sin^{2}(\\Omega t/2)$: its state turns through the angle $\\Omega t/2$. Left alone for $T = \\pi/\\Omega$ it flips completely. Checking it $N$ times during a time $T$ and finding it still in the ground state each time has probability

$$P = \\cos^{2N}\\!\\left(\\frac{\\Omega T}{2N}\\right).$$

Itano's group saw this in 1990 with beryllium ions, interrupting a flip with laser pulses.

> **Watch out.** The angle per interval is $\\Omega T/(2N)$: the half comes from the Rabi formula.`,
    `共振驱动的二能级原子，拉比频率为 $\\Omega$，$P_{\\text{激发}} = \\sin^{2}(\\Omega t/2)$：它的态转过角度 $\\Omega t/2$。不去干扰时，经过 $T = \\pi/\\Omega$ 它完全翻转。在时间 $T$ 内检查 $N$ 次，每次都发现它仍在基态的概率为

$$P = \\cos^{2N}\\!\\left(\\frac{\\Omega T}{2N}\\right).$$

伊塔诺（Itano）的小组在 1990 年用铍离子观察到这一点，用激光脉冲打断翻转。

> **注意。** 每个间隔的角度是 $\\Omega T/(2N)$：一半来自拉比公式。`,
  ),
  rabiZenoCases,
  ([cycles, N]) => {
    const total = (cycles * Math.PI) / 2;
    const P = Math.cos(total / N) ** (2 * N);
    const OT = cycles === 1 ? "\\pi" : `${cycles}\\pi`;
    return {
      prompt: t(
        `A two-level atom starts in its ground state and is driven on resonance for a time $T$ with $\\Omega T = ${OT}$. It is measured $${N}$ times at equal intervals, the last at $T$. What is the probability that every measurement finds it in the ground state?`,
        `二能级原子从基态出发，被共振驱动时间 $T$，$\\Omega T = ${OT}$。在相等的间隔内测量 $${N}$ 次，最后一次在 $T$ 时刻。每次测量都发现它在基态的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(Math.cos((2 * total) / N) ** (2 * N), "The state turns through Ωt/2, not Ωt.", "态转过的角度是 Ωt/2，不是 Ωt。"),
        miss(Math.cos(total) ** 2, "That is a single measurement at the end; there are N of them.", "那是只在最后测量一次；实际有 N 次。"),
        miss(Math.cos(total / N) ** N, "Each check passes with cos², not cos.", "每次检查通过的概率是 cos²，不是 cos。"),
      ],
      reason: t(
        `Between checks the state turns by $\\frac{\\Omega T}{2N} = \\frac{${OT}}{${2 * N}} \\approx ${sh(total / N, 4)}\\ \\mathrm{rad}$, so

$$P = \\cos^{${2 * N}}(${sh(total / N, 4)}) \\approx ${sh(P)}.$$`,
        `两次检查之间态转过 $\\frac{\\Omega T}{2N} = \\frac{${OT}}{${2 * N}} \\approx ${sh(total / N, 4)}\\ \\mathrm{rad}$，所以

$$P = \\cos^{${2 * N}}(${sh(total / N, 4)}) \\approx ${sh(P)}.$$`,
      ),
      check: t(
        `Without the measurements the ground-state probability at $T$ would be $\\cos^{2}(\\Omega T/2) \\approx ${sh(Math.cos(total) ** 2)}$; watching holds the atom back. ✓`,
        `不测量时，$T$ 时刻在基态的概率为 $\\cos^{2}(\\Omega T/2) \\approx ${sh(Math.cos(total) ** 2)}$；观察把原子拉住了。✓`,
      ),
    };
  },
);

/** shortTimeCases are the energy spread ΔH in μeV and the time in ps. */
const shortTimeCases: readonly (readonly [number, number])[] = [
  [10, 5],
  [10, 10],
  [20, 5],
  [50, 2],
  [5, 20],
  [100, 1],
  [30, 4],
  [15, 8],
  [40, 3],
  [8, 15],
  [60, 1.5],
  [25, 6],
];

const shortTimeKP = quantityKP(
  "survival-at-short-times",
  t("Survival at short times", "短时间内的存活"),
  zenoIntro(
    `The effect is general. For any state $|\\psi\\rangle$ with energy spread $\\Delta H$, expanding $e^{-iHt/\\hbar}$ gives the probability of still finding it unchanged:

$$P(t) = |\\langle\\psi|e^{-iHt/\\hbar}|\\psi\\rangle|^{2} \\approx 1 - \\left(\\frac{\\Delta H\\,t}{\\hbar}\\right)^{2}.$$

The loss starts **quadratically** in $t$, not linearly. Measuring $N$ times in a time $T$ multiplies $N$ such factors, $\\left[1 - (\\Delta H\\,T/N\\hbar)^{2}\\right]^{N} \\approx 1 - \\frac{(\\Delta H\\,T/\\hbar)^{2}}{N}$, which tends to $1$.

> **Watch out.** The time scale is $\\hbar/\\Delta H$, with $\\hbar = 6.58 \\times 10^{-16}\\ \\mathrm{eV \\cdot s}$; square the ratio.`,
    `这个效应是普遍的。对能量弥散为 $\\Delta H$ 的任意态 $|\\psi\\rangle$，展开 $e^{-iHt/\\hbar}$ 得到它仍未改变的概率：

$$P(t) = |\\langle\\psi|e^{-iHt/\\hbar}|\\psi\\rangle|^{2} \\approx 1 - \\left(\\frac{\\Delta H\\,t}{\\hbar}\\right)^{2}.$$

损失在 $t$ 上是**二次**开始的，不是线性的。在时间 $T$ 内测量 $N$ 次，把 $N$ 个这样的因子相乘，$\\left[1 - (\\Delta H\\,T/N\\hbar)^{2}\\right]^{N} \\approx 1 - \\frac{(\\Delta H\\,T/\\hbar)^{2}}{N}$，趋于 $1$。

> **注意。** 时间尺度是 $\\hbar/\\Delta H$，$\\hbar = 6.58 \\times 10^{-16}\\ \\mathrm{eV \\cdot s}$；比值要平方。`,
  ),
  shortTimeCases,
  ([dH, tps]) => {
    const HB = 6.58e-16;
    const x = (dH * 1e-6 * tps * 1e-12) / HB;
    const loss = x * x * 100;
    return {
      prompt: t(
        `A state has energy spread $\\Delta H = ${dH}\\ \\mathrm{\\mu eV}$. Using $P \\approx 1 - (\\Delta H\\,t/\\hbar)^{2}$, what percentage of the probability has left the state after $${tps}\\ \\mathrm{ps}$? ($\\hbar = 6.58 \\times 10^{-16}\\ \\mathrm{eV \\cdot s}$)`,
        `某个态的能量弥散为 $\\Delta H = ${dH}\\ \\mathrm{\\mu eV}$。用 $P \\approx 1 - (\\Delta H\\,t/\\hbar)^{2}$，经过 $${tps}\\ \\mathrm{ps}$ 后有百分之几的概率离开了这个态？（$\\hbar = 6.58 \\times 10^{-16}\\ \\mathrm{eV \\cdot s}$）`,
      ),
      answer: loss,
      unit: "%",
      mistakes: [
        miss(x * 100, "The loss is quadratic: square ΔH·t/ħ.", "损失是二次的：ΔH·t/ħ 要平方。"),
        miss(loss / (2 * Math.PI) ** 2, "Use ħ, not h.", "要用 ħ，不是 h。"),
        miss(100 - loss, "That is the probability that remains.", "那是剩下的概率。"),
      ],
      reason: t(
        `$$\\frac{\\Delta H\\,t}{\\hbar} = \\frac{${sh(dH * 1e-6)} \\times ${sh(tps * 1e-12)}}{6.58 \\times 10^{-16}} \\approx ${sh(x, 4)},$$

so the loss is $${sh(x, 4)}^{2} \\approx ${sh(x * x, 4)} = ${qv(loss, "%")}$.`,
        `$$\\frac{\\Delta H\\,t}{\\hbar} = \\frac{${sh(dH * 1e-6)} \\times ${sh(tps * 1e-12)}}{6.58 \\times 10^{-16}} \\approx ${sh(x, 4)},$$

所以损失为 $${sh(x, 4)}^{2} \\approx ${sh(x * x, 4)} = ${qv(loss, "%")}$。`,
      ),
      check: t(
        `Small, as the short-time formula needs; halving $t$ would cut the loss to a quarter. ✓`,
        `很小，正是短时间公式所要求的；$t$ 减半，损失就降到四分之一。✓`,
      ),
    };
  },
);

/** quantumZenoEffect teaches how frequent measurement freezes evolution: polarizers in steps, an interrupted Rabi flip, and quadratic loss at short times. */
export const quantumZenoEffect: TopicDef = {
  id: "quantum-zeno-effect",
  title: t("The Quantum Zeno Effect", "量子芝诺效应"),
  summary: t(
    "See how frequent measurement holds a system in place: light through N polarizers, cos^(2N)(90°/N); a Rabi flip checked N times, cos^(2N)(ΩT/2N); and the quadratic loss 1 − (ΔH t/ħ)² at short times.",
    "看频繁的测量如何把系统冻结在原处：光通过 N 个偏振片，cos^(2N)(90°/N)；拉比翻转被检查 N 次，cos^(2N)(ΩT/2N)；以及短时间内的二次损失 1 − (ΔH t/ħ)²。",
  ),
  strand: "modern",
  prerequisites: ["two-level-systems-and-rabi-oscillations"],
  encompasses: [],
  intro: t(
    `"A watched pot never boils" is false for pots, but nearly true for quantum systems.

A measurement collapses the state onto the outcome found. If a system is checked so often that it has barely begun to change, each check almost surely finds it unchanged and resets it. The evolution is frozen, a result named after Zeno's paradox of the arrow.

In this lesson you compute how polarizers in steps turn light, how measurements stop a Rabi flip, and why the effect rests on the slow, quadratic start of every evolution.`,
    `"盯着的壶永远烧不开"对水壶不成立，对量子系统却几乎成立。

测量使态坍缩到测得的结果上。如果检查得如此频繁，以至于系统几乎还没开始变化，每次检查就几乎必然发现它没变，并把它重置。演化被冻结了，这个结果以芝诺的飞矢悖论命名。

这节课计算分步的偏振片如何旋转光、测量如何阻止拉比翻转，以及为什么这个效应依赖于一切演化缓慢的二次开端。`,
  ),
  knowledgePoints: [polarizerKP, rabiZenoKP, shortTimeKP],
};

// Positronium and exotic atoms

/** exotic are a hydrogen-like system's names, the orbiting particle's and the nucleus's masses in units of mₑ, and the nuclear charge. */
const exotic: readonly (readonly [string, string, number, number, number])[] = [
  ["positronium (e⁺e⁻)", "电子偶素（e⁺e⁻）", 1, 1, 1],
  ["muonium (μ⁺e⁻)", "μ子素（μ⁺e⁻）", 1, 206.77, 1],
  ["muonic hydrogen (pμ⁻)", "μ子氢（pμ⁻）", 206.77, 1836.15, 1],
  ["muonic helium (⁴He μ⁻)", "μ子氦（⁴He μ⁻）", 206.77, 7294.3, 2],
  ["pionic hydrogen (pπ⁻)", "π介子氢（pπ⁻）", 273.13, 1836.15, 1],
  ["kaonic hydrogen (pK⁻)", "K介子氢（pK⁻）", 966.1, 1836.15, 1],
  ["protonium (pp̄)", "质子偶素（pp̄）", 1836.15, 1836.15, 1],
  ["muonic carbon (¹²C μ⁻)", "μ子碳（¹²C μ⁻）", 206.77, 21868.7, 6],
  ["true muonium (μ⁺μ⁻)", "真μ子素（μ⁺μ⁻）", 206.77, 206.77, 1],
  ["antiprotonic helium (⁴He p̄)", "反质子氦（⁴He p̄）", 1836.15, 7294.3, 2],
  ["the ion He⁺", "离子 He⁺", 1, 7294.3, 2],
  ["muonic lithium (⁷Li μ⁻)", "μ子锂（⁷Li μ⁻）", 206.77, 12786.4, 3],
];

/** reduced is the reduced mass m₁m₂/(m₁ + m₂). */
const reduced = (m1: number, m2: number): number => (m1 * m2) / (m1 + m2);

const exoticIntro = (enExtra: string, zhExtra: string): Text =>
  t(
    `The hydrogen solution applies to any two particles bound by the Coulomb force, once the electron's mass is replaced by the **reduced mass** $\\mu = \\frac{m_1m_2}{m_1 + m_2}$ and the proton's charge by $Ze$:

$$E_n = -13.6\\ \\mathrm{eV}\\,\\frac{\\mu}{m_e}\\,\\frac{Z^{2}}{n^{2}},\\qquad a = a_0\\,\\frac{m_e}{\\mu}\\,\\frac{1}{Z},\\quad a_0 = 52.9\\ \\mathrm{pm}.$$

In **positronium**, $\\mu = m_e/2$: the energies halve and the atom doubles in size. In **muonic** atoms a muon, $207$ times heavier than an electron, orbits so close that it probes the nucleus itself.

${enExtra}`,
    `把电子的质量换成**约化质量** $\\mu = \\frac{m_1m_2}{m_1 + m_2}$，把质子的电荷换成 $Ze$，氢原子的解就适用于任何两个由库仑力束缚的粒子：

$$E_n = -13.6\\ \\mathrm{eV}\\,\\frac{\\mu}{m_e}\\,\\frac{Z^{2}}{n^{2}},\\qquad a = a_0\\,\\frac{m_e}{\\mu}\\,\\frac{1}{Z},\\quad a_0 = 52.9\\ \\mathrm{pm}.$$

在**电子偶素**中 $\\mu = m_e/2$：能量减半，原子大小加倍。在**μ子原子**中，比电子重 $207$ 倍的μ子绕得如此之近，以致能探测原子核本身。

${zhExtra}`,
  );

const exoticEnergyKP = quantityKP(
  "ground-state-energy-of-an-exotic-atom",
  t("The ground-state energy of an exotic atom", "奇异原子的基态能量"),
  exoticIntro(
    `> **Watch out.** Use the reduced mass, not the orbiting particle's mass: for positronium the two are equal, so $\\mu = m_e/2$.`,
    `> **注意。** 要用约化质量，不是绕行粒子的质量：电子偶素中两者相等，所以 $\\mu = m_e/2$。`,
  ),
  exotic,
  ([en, zh, m1, m2, Z]) => {
    const mu = reduced(m1, m2);
    const E = (-RY * mu * Z * Z) / 1000;
    return {
      prompt: t(
        `In ${en} the orbiting particle has mass $${m1}\\,m_e$ and the other $${m2}\\,m_e$, with nuclear charge $${Z}e$. What is the ground-state energy?`,
        `在${zh}中，绕行粒子的质量为 $${m1}\\,m_e$，另一个为 $${m2}\\,m_e$，核电荷为 $${Z}e$。基态能量是多少？`,
      ),
      answer: E,
      unit: "keV",
      mistakes: [
        miss((-RY * m1 * Z * Z) / 1000, "Use the reduced mass m₁m₂/(m₁ + m₂).", "要用约化质量 m₁m₂/(m₁ + m₂)。"),
        miss((-RY * mu * Z) / 1000, "The energy goes as Z².", "能量按 Z² 变化。"),
        miss((-RY * Z * Z) / 1000, "Scale by μ/mₑ.", "要乘以 μ/mₑ。"),
      ],
      reason: t(
        `$\\mu = \\frac{${m1} \\times ${m2}}{${m1} + ${m2}}\\,m_e \\approx ${sh(mu, 4)}\\,m_e$, so

$$E_1 = -13.6\\ \\mathrm{eV} \\times ${sh(mu, 4)} \\times ${Z}^{2} \\approx ${qv(E, "keV")}.$$`,
        `$\\mu = \\frac{${m1} \\times ${m2}}{${m1} + ${m2}}\\,m_e \\approx ${sh(mu, 4)}\\,m_e$，所以

$$E_1 = -13.6\\ \\mathrm{eV} \\times ${sh(mu, 4)} \\times ${Z}^{2} \\approx ${qv(E, "keV")}.$$`,
      ),
      check: t(
        `$\\mu$ is less than the lighter mass, $${Math.min(m1, m2)}\\,m_e$, as a reduced mass must be. ✓`,
        `$\\mu$ 小于较轻的质量 $${Math.min(m1, m2)}\\,m_e$，约化质量理应如此。✓`,
      ),
    };
  },
);

const exoticRadiusKP = quantityKP(
  "size-of-an-exotic-atom",
  t("The size of an exotic atom", "奇异原子的大小"),
  exoticIntro(
    `The Bohr radius shrinks as $1/(\\mu Z)$. In muonic lead the muon's orbit lies inside the nucleus; in muonic hydrogen it is $200$ times smaller than hydrogen, small enough that the proton's size shifts its levels measurably. Measuring that shift in 2010 gave a proton radius smaller than expected, the **proton radius puzzle**.

> **Watch out.** The radius goes as $1/Z$, not $1/Z^{2}$.`,
    `玻尔半径按 $1/(\\mu Z)$ 缩小。在μ子铅中，μ子的轨道位于原子核内部；在μ子氢中，它比氢原子小 $200$ 倍，小到质子的大小会可测量地移动它的能级。2010 年测量这一移动得到的质子半径比预期的小，这就是**质子半径之谜**。

> **注意。** 半径按 $1/Z$ 变化，不是 $1/Z^{2}$。`,
  ),
  exotic,
  ([en, zh, m1, m2, Z]) => {
    const mu = reduced(m1, m2);
    const a = (52.9 * 1000) / (mu * Z);
    return {
      prompt: t(
        `In ${en} the orbiting particle has mass $${m1}\\,m_e$ and the other $${m2}\\,m_e$, with nuclear charge $${Z}e$. What is the Bohr radius $a = a_0(m_e/\\mu)/Z$ of its ground state? ($a_0 = 52.9\\ \\mathrm{pm}$)`,
        `在${zh}中，绕行粒子的质量为 $${m1}\\,m_e$，另一个为 $${m2}\\,m_e$，核电荷为 $${Z}e$。它的基态玻尔半径 $a = a_0(m_e/\\mu)/Z$ 是多少？（$a_0 = 52.9\\ \\mathrm{pm}$）`,
      ),
      answer: a,
      unit: "fm",
      mistakes: [
        miss((52.9 * 1000) / (m1 * Z), "Use the reduced mass.", "要用约化质量。"),
        miss((52.9 * 1000) / (mu * Z * Z), "The radius goes as 1/Z, not 1/Z².", "半径按 1/Z 变化，不是 1/Z²。"),
        miss((52.9 * 1000 * mu) / Z, "The radius shrinks as the mass grows: divide by μ/mₑ.", "质量越大半径越小：要除以 μ/mₑ。"),
      ],
      reason: t(
        `$\\mu \\approx ${sh(mu, 4)}\\,m_e$, so

$$a = \\frac{52.9\\ \\mathrm{pm}}{${sh(mu, 4)} \\times ${Z}} \\approx ${sh(a / 1000)}\\ \\mathrm{pm} = ${qv(a, "fm")}.$$`,
        `$\\mu \\approx ${sh(mu, 4)}\\,m_e$，所以

$$a = \\frac{52.9\\ \\mathrm{pm}}{${sh(mu, 4)} \\times ${Z}} \\approx ${sh(a / 1000)}\\ \\mathrm{pm} = ${qv(a, "fm")}.$$`,
      ),
      check: t(
        a < 1000
          ? `Only some hundreds of femtometres or less: the orbit comes close to the nucleus, whose radius is a few fm. ✓`
          : `Compare hydrogen's $52\\,900\\ \\mathrm{fm}$: heavier orbiting particles and larger $Z$ shrink the atom. ✓`,
        a < 1000
          ? `只有几百飞米或更小：轨道很接近半径只有几飞米的原子核。✓`
          : `与氢的 $52\\,900\\ \\mathrm{fm}$ 相比：绕行粒子越重、$Z$ 越大，原子越小。✓`,
      ),
    };
  },
);

const exoticLymanKP = quantityKP(
  "lyman-alpha-of-an-exotic-atom",
  t("The Lyman-alpha line of an exotic atom", "奇异原子的莱曼 α 线"),
  exoticIntro(
    `The $2 \\to 1$ transition releases $\\frac{3}{4}|E_1|$, so the **Lyman-alpha** wavelength scales from hydrogen's $121.5\\ \\mathrm{nm}$ (for $\\mu = m_e$, $Z = 1$):

$$\\lambda = \\frac{121.5\\ \\mathrm{nm}}{(\\mu/m_e)\\,Z^{2}}.$$

For muonic atoms these are X-rays, and they are how the muonic levels are measured.

> **Watch out.** A larger energy means a shorter wavelength: divide by $(\\mu/m_e)Z^{2}$.`,
    `$2 \\to 1$ 跃迁释放 $\\frac{3}{4}|E_1|$，所以**莱曼 α** 波长由氢的 $121.5\\ \\mathrm{nm}$（$\\mu = m_e$，$Z = 1$）缩放：

$$\\lambda = \\frac{121.5\\ \\mathrm{nm}}{(\\mu/m_e)\\,Z^{2}}.$$

对μ子原子，这些是 X 射线，μ子能级就是这样测量的。

> **注意。** 能量越大波长越短：要除以 $(\\mu/m_e)Z^{2}$。`,
  ),
  exotic,
  ([en, zh, m1, m2, Z]) => {
    const mu = reduced(m1, m2);
    const lam = (121.5 * 1000) / (mu * Z * Z);
    return {
      prompt: t(
        `In ${en} the orbiting particle has mass $${m1}\\,m_e$ and the other $${m2}\\,m_e$, with nuclear charge $${Z}e$. What is the wavelength of its $n = 2 \\to 1$ line? (For hydrogen with $\\mu = m_e$ it is $121.5\\ \\mathrm{nm}$.)`,
        `在${zh}中，绕行粒子的质量为 $${m1}\\,m_e$，另一个为 $${m2}\\,m_e$，核电荷为 $${Z}e$。它的 $n = 2 \\to 1$ 谱线波长是多少？（对 $\\mu = m_e$ 的氢为 $121.5\\ \\mathrm{nm}$。）`,
      ),
      answer: lam,
      unit: "pm",
      mistakes: [
        miss((121.5 * 1000) / (m1 * Z * Z), "Use the reduced mass.", "要用约化质量。"),
        miss((121.5 * 1000) / (mu * Z), "The energy, and so 1/λ, goes as Z².", "能量以及 1/λ 按 Z² 变化。"),
        miss(121.5 * 1000 * mu * Z * Z, "A larger energy gives a shorter wavelength.", "能量越大，波长越短。"),
      ],
      reason: t(
        `$\\mu \\approx ${sh(mu, 4)}\\,m_e$, so

$$\\lambda = \\frac{121.5\\ \\mathrm{nm}}{${sh(mu, 4)} \\times ${Z}^{2}} \\approx ${qv(lam, "pm")}.$$`,
        `$\\mu \\approx ${sh(mu, 4)}\\,m_e$，所以

$$\\lambda = \\frac{121.5\\ \\mathrm{nm}}{${sh(mu, 4)} \\times ${Z}^{2}} \\approx ${qv(lam, "pm")}.$$`,
      ),
      check: t(
        `The photon carries $\\frac{3}{4}|E_1| \\approx ${sh(0.75 * RY * mu * Z * Z)}\\ \\mathrm{eV}$, and $hc/\\lambda$ gives the same. ✓`,
        `光子带走 $\\frac{3}{4}|E_1| \\approx ${sh(0.75 * RY * mu * Z * Z)}\\ \\mathrm{eV}$，$hc/\\lambda$ 给出同样的值。✓`,
      ),
    };
  },
);

/** positroniumAndExoticAtoms teaches hydrogen-like systems with other particles: their energies, sizes and Lyman-alpha lines from the reduced mass. */
export const positroniumAndExoticAtoms: TopicDef = {
  id: "positronium-and-exotic-atoms",
  title: t("Positronium and Exotic Atoms", "电子偶素与奇异原子"),
  summary: t(
    "Apply the hydrogen solution to positronium, muonic and other exotic atoms with the reduced mass μ: the ground-state energy −13.6 eV (μ/mₑ)Z², the radius a₀(mₑ/μ)/Z, and the Lyman-alpha wavelength.",
    "用约化质量 μ 把氢原子的解用于电子偶素、μ子原子和其他奇异原子：基态能量 −13.6 eV (μ/mₑ)Z²、半径 a₀(mₑ/μ)/Z，以及莱曼 α 波长。",
  ),
  strand: "modern",
  prerequisites: ["hydrogen-radial-wave-functions"],
  encompasses: [],
  intro: t(
    `Nothing in the hydrogen solution requires an electron and a proton. Bind an electron to a positron, a muon to a proton, or an antiproton to a helium nucleus, and the same energies and orbitals appear, rescaled.

These exotic atoms are tools. Positronium tests quantum electrodynamics; muonic hydrogen measures the proton's size; pionic and kaonic atoms probe the strong force.

In this lesson you rescale hydrogen's energy, radius and spectral line using the reduced mass and the nuclear charge.`,
    `氢原子的解并不要求一定是电子和质子。把电子和正电子束缚在一起，把μ子和质子束缚在一起，或把反质子和氦核束缚在一起，同样的能量和轨道都会出现，只是按比例缩放。

这些奇异原子是工具。电子偶素检验量子电动力学；μ子氢测量质子的大小；π介子原子和 K 介子原子探测强相互作用。

这节课用约化质量和核电荷缩放氢原子的能量、半径和谱线。`,
  ),
  knowledgePoints: [exoticEnergyKP, exoticRadiusKP, exoticLymanKP],
};

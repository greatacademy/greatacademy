import type { Figure, KnowledgePointDef, Problem, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { Q } from "@ga/subject-math";
import { graph, qty, quantityProblem, show, toQ } from "@ga/subject-physics";
import type { Case } from "./sound.ts";
import { classify, withCheck } from "./sound.ts";

/** fig pairs an SVG with its alt text in both languages. */
const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
/** num reads a floating-point result as an exact Q to eight significant figures, so that tiny and huge values survive. */
const num = (x: number): Q => toQ(String(Number(x.toPrecision(8))));
/** sh writes a number as LaTeX to `digits` significant figures. */
const sh = (x: number, digits = 3): string => show(num(x), digits);
/** qv writes a number with its unit as LaTeX to `digits` significant figures. */
const qv = (x: number, unit: string, digits = 3): string => qty(num(x), unit, digits);

/** g is the acceleration of free fall in m/s². */
const g = 9.8;
/** G is the gravitational constant in N·m²/kg². */
const G = 6.674e-11;
const gTex = "g = 9.8\\ \\mathrm{m/s^2}";
const GTex = "G = 6.67 \\times 10^{-11}\\ \\mathrm{N \\cdot m^2/kg^2}";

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
const apart = (a: number, b: number): boolean => Math.abs(a - b) > 1e-3 * Math.max(Math.abs(a), Math.abs(b));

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

// The virial theorem

/** powerCases are a system's names, the power n of its potential U ∝ rⁿ, its total energy in J, and whether ⟨T⟩ or ⟨U⟩ is asked. */
const powerCases: readonly (readonly [string, string, number, number, "T" | "U"])[] = [
  ["a satellite in a circular or elliptical orbit", "沿圆或椭圆轨道运行的卫星", -1, -2.4e10, "T"],
  ["a planet on an elliptical orbit", "沿椭圆轨道运行的行星", -1, -2.6e33, "U"],
  ["a mass on a spring, moving in a plane", "在平面内运动的弹簧振子", 2, 3.6, "T"],
  ["a ball rolling in a parabolic bowl", "在抛物面碗中滚动的小球", 2, 0.48, "U"],
  ["a particle in a quartic well $U = cr^4$", "四次方势阱 $U = cr^4$ 中的粒子", 4, 1.2, "T"],
  ["a particle in a quartic well $U = cr^4$", "四次方势阱 $U = cr^4$ 中的粒子", 4, 0.9, "U"],
  ["a particle in a linear well $U = c\\,r$", "线性势阱 $U = c\\,r$ 中的粒子", 1, 4.5, "T"],
  ["a quark pair held by a linear potential $U = c\\,r$", "受线性势 $U = c\\,r$ 束缚的夸克对", 1, 6e-11, "U"],
  ["a binary star", "双星", -1, -4e40, "T"],
  ["a comet on a bound orbit", "沿束缚轨道运行的彗星", -1, -5e17, "U"],
  ["an atom held by springs in a crystal", "在晶体中被弹簧般束缚的原子", 2, 6e-21, "T"],
  ["a particle in a sextic well $U = cr^6$", "六次方势阱 $U = cr^6$ 中的粒子", 6, 2, "T"],
];

const powerLawVirialKP = quantityKP(
  "virial-theorem-for-a-power-law",
  t("The virial theorem for a power law", "幂律势的位力定理"),
  t(
    `For a bound motion that stays in a finite region, the time average of $\\frac{d}{dt}(\\mathbf{p}\\cdot\\mathbf{r})$ is zero. Since $\\frac{d}{dt}(\\mathbf{p}\\cdot\\mathbf{r}) = 2T + \\mathbf{F}\\cdot\\mathbf{r}$, the **virial theorem** follows:

$$2\\langle T\\rangle = -\\langle \\mathbf{F}\\cdot\\mathbf{r}\\rangle.$$

For a central potential $U = c\\,r^{n}$, $\\mathbf{F}\\cdot\\mathbf{r} = -nU$, so

$$\\langle T\\rangle = \\frac{n}{2}\\langle U\\rangle,\\qquad E = \\langle T\\rangle + \\langle U\\rangle.$$

For gravity, $n = -1$: $\\langle T\\rangle = -E$ and $\\langle U\\rangle = 2E$. For a spring, $n = 2$: the energy is shared equally on average.

> **Watch out.** The theorem is about **time averages** over a bounded motion; at a single moment $T$ and $U$ can be anything that adds to $E$.`,
    `对于始终停留在有限区域内的束缚运动，$\\frac{d}{dt}(\\mathbf{p}\\cdot\\mathbf{r})$ 的时间平均为零。由于 $\\frac{d}{dt}(\\mathbf{p}\\cdot\\mathbf{r}) = 2T + \\mathbf{F}\\cdot\\mathbf{r}$，得到**位力定理**：

$$2\\langle T\\rangle = -\\langle \\mathbf{F}\\cdot\\mathbf{r}\\rangle.$$

对于有心势 $U = c\\,r^{n}$，$\\mathbf{F}\\cdot\\mathbf{r} = -nU$，所以

$$\\langle T\\rangle = \\frac{n}{2}\\langle U\\rangle,\\qquad E = \\langle T\\rangle + \\langle U\\rangle.$$

对于引力，$n = -1$：$\\langle T\\rangle = -E$，$\\langle U\\rangle = 2E$。对于弹簧，$n = 2$：能量平均起来平分。

> **注意。** 定理说的是束缚运动的**时间平均**；在某一时刻，$T$ 和 $U$ 可以是和为 $E$ 的任何值。`,
  ),
  powerCases,
  ([en, zh, n, E, what]) => {
    const T = (E * n) / (n + 2);
    const U = (2 * E) / (n + 2);
    const isT = what === "T";
    const ans = isT ? T : U;
    return {
      prompt: t(
        `For ${en}, the potential energy is proportional to $r^{${n}}$ and the total energy is $E = ${sh(E)}\\ \\mathrm{J}$. What is the time-averaged ${isT ? "kinetic energy $\\langle T\\rangle$" : "potential energy $\\langle U\\rangle$"}?`,
        `对于${zh}，势能正比于 $r^{${n}}$，总能量 $E = ${sh(E)}\\ \\mathrm{J}$。时间平均的${isT ? "动能 $\\langle T\\rangle$" : "势能 $\\langle U\\rangle$"}是多少？`,
      ),
      answer: ans,
      unit: "J",
      mistakes: [
        miss(E / 2, "Equal sharing holds only for n = 2.", "平分只对 n = 2 成立。"),
        miss(
          isT ? (E * 2) / (n + 2) : (E * n) / (n + 2),
          "That is the other average: ⟨T⟩ = (n/2)⟨U⟩.",
          "那是另一个平均值：⟨T⟩ = (n/2)⟨U⟩。",
        ),
        miss(isT ? -T : -U, "Watch the signs: for gravity ⟨T⟩ = −E > 0.", "注意符号：对引力，⟨T⟩ = −E > 0。"),
      ],
      reason: t(
        `With $\\langle T\\rangle = \\frac{n}{2}\\langle U\\rangle$ and $E = \\langle T\\rangle + \\langle U\\rangle = \\left(1 + \\frac{n}{2}\\right)\\langle U\\rangle$, we get $\\langle U\\rangle = \\frac{2E}{n + 2}$ and $\\langle T\\rangle = \\frac{nE}{n + 2}$.

Here $n = ${n}$, so $${isT ? "\\langle T\\rangle" : "\\langle U\\rangle"} = \\frac{${isT ? n : 2} \\times (${sh(E)})}{${n + 2}} = ${qv(ans, "J")}$.`,
        `由 $\\langle T\\rangle = \\frac{n}{2}\\langle U\\rangle$ 和 $E = \\langle T\\rangle + \\langle U\\rangle = \\left(1 + \\frac{n}{2}\\right)\\langle U\\rangle$，得 $\\langle U\\rangle = \\frac{2E}{n + 2}$，$\\langle T\\rangle = \\frac{nE}{n + 2}$。

这里 $n = ${n}$，所以 $${isT ? "\\langle T\\rangle" : "\\langle U\\rangle"} = \\frac{${isT ? n : 2} \\times (${sh(E)})}{${n + 2}} = ${qv(ans, "J")}$。`,
      ),
      check: t(
        `The kinetic energy $${sh(T)}\\ \\mathrm{J}$ is positive, as it must be, and $\\langle T\\rangle + \\langle U\\rangle = ${sh(T)} + (${sh(U)}) = ${sh(E)}\\ \\mathrm{J} = E$. ✓`,
        `动能 $${sh(T)}\\ \\mathrm{J}$ 为正，理应如此；$\\langle T\\rangle + \\langle U\\rangle = ${sh(T)} + (${sh(U)}) = ${sh(E)}\\ \\mathrm{J} = E$。✓`,
      ),
    };
  },
);

/** clusterCases are a system's names, its line-of-sight velocity dispersion in km/s and its radius in m. */
const clusterCases: readonly (readonly [string, string, number, number])[] = [
  ["the Coma cluster of galaxies", "后发座星系团", 1000, 6e22],
  ["the Virgo cluster of galaxies", "室女座星系团", 700, 4.5e22],
  ["a small group of galaxies", "一个小星系群", 250, 1.5e22],
  ["a rich cluster of galaxies", "一个富星系团", 1200, 7e22],
  ["a globular star cluster", "一个球状星团", 10, 3e17],
  ["a large globular cluster, Omega Centauri", "大型球状星团半人马座 ω", 17, 4e17],
  ["an open star cluster", "一个疏散星团", 1, 1e17],
  ["the Local Group of galaxies", "本星系群", 60, 3e22],
  ["a dwarf spheroidal galaxy", "一个矮椭球星系", 9, 1.5e19],
  ["an elliptical galaxy", "一个椭圆星系", 250, 3e20],
  ["the Pleiades", "昴星团", 0.5, 1.2e17],
  ["a compact group of galaxies", "一个致密星系群", 300, 2e21],
];

const clusterMassKP = quantityKP(
  "mass-of-a-cluster-from-the-virial-theorem",
  t("The mass of a cluster from the virial theorem", "由位力定理求星团的质量"),
  t(
    `Applied to a whole swarm of stars or galaxies held by their own gravity, the virial theorem reads $2\\langle T\\rangle = -\\langle U\\rangle$. Model the swarm as a uniform sphere of mass $M$ and radius $R$, so $U = -\\frac{3}{5}\\frac{GM^{2}}{R}$, and write $T = \\frac{1}{2}M\\langle v^{2}\\rangle$. Then $M\\langle v^{2}\\rangle = \\frac{3}{5}\\frac{GM^{2}}{R}$.

Astronomers measure only the spread $\\sigma$ of velocities along the line of sight, and $\\langle v^{2}\\rangle = 3\\sigma^{2}$ for random motions, so

$$M \\approx \\frac{5\\sigma^{2}R}{G}.$$

This is how Zwicky found in 1933 that the Coma cluster weighs far more than its visible galaxies: the first sign of dark matter.

> **Watch out.** Convert $\\sigma$ from km/s to m/s before squaring, and use $3\\sigma^{2}$, not $\\sigma^{2}$, for the full mean square speed.`,
    `把位力定理用于靠自身引力束缚的一大群恒星或星系，得 $2\\langle T\\rangle = -\\langle U\\rangle$。把这群天体看作质量 $M$、半径 $R$ 的均匀球，$U = -\\frac{3}{5}\\frac{GM^{2}}{R}$，并写 $T = \\frac{1}{2}M\\langle v^{2}\\rangle$，则 $M\\langle v^{2}\\rangle = \\frac{3}{5}\\frac{GM^{2}}{R}$。

天文学家只能测出视线方向速度的弥散 $\\sigma$，对于随机运动 $\\langle v^{2}\\rangle = 3\\sigma^{2}$，所以

$$M \\approx \\frac{5\\sigma^{2}R}{G}.$$

兹威基在 1933 年就是这样发现后发座星系团的质量远大于其可见星系的质量：这是暗物质的第一个迹象。

> **注意。** 平方之前要把 $\\sigma$ 从 km/s 换成 m/s；完整的均方速率用 $3\\sigma^{2}$，不是 $\\sigma^{2}$。`,
  ),
  clusterCases,
  ([en, zh, sig, R]) => {
    const s = sig * 1000;
    const M = (5 * s * s * R) / G;
    return {
      prompt: t(
        `The line-of-sight velocity dispersion in ${en} is $${sig}\\ \\mathrm{km/s}$ and its radius is about $${sh(R)}\\ \\mathrm{m}$. Treating it as a uniform sphere in virial equilibrium, estimate its mass. ($${GTex}$)`,
        `${zh}视线方向的速度弥散为 $${sig}\\ \\mathrm{km/s}$，半径约 $${sh(R)}\\ \\mathrm{m}$。把它看作处于位力平衡的均匀球，估算它的质量。（$${GTex}$）`,
      ),
      answer: M,
      unit: "kg",
      mistakes: [
        miss((5 * s * s * R) / (3 * G), "The mean square speed is 3σ², counting all three directions.", "均方速率是 3σ²，要计入三个方向。"),
        miss((5 * sig * sig * R) / G, "Convert σ from km/s to m/s.", "要把 σ 从 km/s 换成 m/s。"),
        miss((s * s * R) / G, "For a uniform sphere U = −(3/5)GM²/R, giving the factor 5.", "均匀球的 U = −(3/5)GM²/R，由此得到因子 5。"),
      ],
      reason: t(
        `From $2\\langle T\\rangle = -\\langle U\\rangle$ with $\\langle v^{2}\\rangle = 3\\sigma^{2}$: $3M\\sigma^{2} = \\frac{3}{5}\\frac{GM^{2}}{R}$, so

$$M = \\frac{5\\sigma^{2}R}{G} = \\frac{5 \\times (${sh(s)})^{2} \\times ${sh(R)}}{6.67 \\times 10^{-11}} \\approx ${qv(M, "kg")}.$$`,
        `由 $2\\langle T\\rangle = -\\langle U\\rangle$ 和 $\\langle v^{2}\\rangle = 3\\sigma^{2}$：$3M\\sigma^{2} = \\frac{3}{5}\\frac{GM^{2}}{R}$，所以

$$M = \\frac{5\\sigma^{2}R}{G} = \\frac{5 \\times (${sh(s)})^{2} \\times ${sh(R)}}{6.67 \\times 10^{-11}} \\approx ${qv(M, "kg")}.$$`,
      ),
      check: t(
        `That is about $${sh(M / 2e30, 2)}$ solar masses ($2 \\times 10^{30}\\ \\mathrm{kg}$ each), ${M > 1e37 ? "the scale of galaxies and clusters of galaxies" : "the scale of star clusters"}. ✓`,
        `约为 $${sh(M / 2e30, 2)}$ 个太阳质量（每个 $2 \\times 10^{30}\\ \\mathrm{kg}$），${M > 1e37 ? "正是星系和星系团的量级" : "正是星团的量级"}。✓`,
      ),
    };
  },
);

/** lossCases are a system's names, the energy it loses in J, and whether the change in kinetic ("T") or potential ("U") energy is asked. */
const lossCases: readonly (readonly [string, string, number, "T" | "U"])[] = [
  ["A satellite in low orbit loses energy to air drag", "低轨卫星因空气阻力损失能量", 2e8, "T"],
  ["A satellite in low orbit loses energy to air drag", "低轨卫星因空气阻力损失能量", 5e7, "U"],
  ["A contracting cloud of gas, held by its own gravity, radiates energy", "靠自身引力束缚的收缩气体云辐射能量", 4e35, "T"],
  ["A contracting cloud of gas, held by its own gravity, radiates energy", "靠自身引力束缚的收缩气体云辐射能量", 2e36, "U"],
  ["A young star contracting toward the main sequence radiates energy", "向主序收缩的年轻恒星辐射能量", 1e41, "T"],
  ["A young star contracting toward the main sequence radiates energy", "向主序收缩的年轻恒星辐射能量", 3e40, "U"],
  ["A star cluster loses energy as stars escape", "星团因恒星逃逸而损失能量", 6e40, "T"],
  ["A binary star loses energy to gravitational waves", "双星因引力波损失能量", 8e39, "U"],
  ["The International Space Station loses energy to drag in a day", "国际空间站一天内因阻力损失能量", 1.4e9, "T"],
  ["A piece of space debris loses energy to drag", "一块太空碎片因阻力损失能量", 3e5, "U"],
  ["A planetesimal disc loses energy to collisions", "星子盘因碰撞损失能量", 7e30, "T"],
  ["A pair of orbiting black holes loses energy to gravitational waves", "相互绕转的黑洞对因引力波损失能量", 5e46, "U"],
];

const negativeHeatKP = quantityKP(
  "losing-energy-and-speeding-up",
  t("Losing energy and speeding up", "失去能量反而加速"),
  t(
    `For anything held by gravity, the virial theorem gives $\\langle T\\rangle = -E$ and $\\langle U\\rangle = 2E$. If the system loses an energy $\\Delta E$, so that $E$ falls by $\\Delta E$:

$$\\Delta T = +\\Delta E,\\qquad \\Delta U = -2\\,\\Delta E.$$

The potential energy falls twice as far as the total; half the drop is lost, the other half **speeds the system up**. A satellite slowed by air drag sinks and moves faster; a cloud of gas that radiates contracts and grows hotter. Gravitating systems behave as if they had a negative heat capacity.

> **Watch out.** Drag lowers the energy but **raises** the speed: the kinetic energy rises by exactly the energy lost.`,
    `对于任何靠引力束缚的系统，位力定理给出 $\\langle T\\rangle = -E$，$\\langle U\\rangle = 2E$。如果系统损失能量 $\\Delta E$，即 $E$ 减小 $\\Delta E$：

$$\\Delta T = +\\Delta E,\\qquad \\Delta U = -2\\,\\Delta E.$$

势能下降的量是总能量的两倍；其中一半损失掉，另一半**使系统加速**。受空气阻力减速的卫星会下沉并运动得更快；辐射能量的气体云会收缩并变得更热。引力系统表现得就像热容为负。

> **注意。** 阻力降低了能量，却**提高**了速率：动能增加的量恰好等于损失的能量。`,
  ),
  lossCases,
  ([en, zh, dE, what]) => {
    const isT = what === "T";
    const ans = isT ? dE : -2 * dE;
    return {
      prompt: t(
        `${en}: its total energy falls by $${sh(dE)}\\ \\mathrm{J}$, slowly enough that it stays in virial equilibrium. What is the change in its ${isT ? "kinetic" : "potential"} energy? (Give a fall as a negative number.)`,
        `${zh}：它的总能量缓慢减小 $${sh(dE)}\\ \\mathrm{J}$，始终保持位力平衡。它的${isT ? "动" : "势"}能变化多少？（减少记为负数。）`,
      ),
      answer: ans,
      unit: "J",
      mistakes: isT
        ? [
            miss(-dE, "Losing energy speeds a bound system up: T = −E rises.", "失去能量使束缚系统加速：T = −E 增大。"),
            miss(2 * dE, "ΔT = −ΔE_total, not twice it.", "ΔT 等于总能量的减少量，不是两倍。"),
          ]
        : [
            miss(-dE, "U = 2E, so U falls twice as much as E.", "U = 2E，所以 U 下降的量是 E 的两倍。"),
            miss(2 * dE, "The potential energy falls: the system sinks deeper.", "势能减小：系统陷得更深。"),
          ],
      reason: t(
        `For a gravitating system $T = -E$ and $U = 2E$. The total changes by $\\Delta E = -${sh(dE)}\\ \\mathrm{J}$, so

$$${isT ? `\\Delta T = -\\Delta E = ${qv(ans, "J")}` : `\\Delta U = 2\\,\\Delta E = ${qv(ans, "J")}`}.$$`,
        `对引力系统 $T = -E$，$U = 2E$。总能量变化 $\\Delta E = -${sh(dE)}\\ \\mathrm{J}$，所以

$$${isT ? `\\Delta T = -\\Delta E = ${qv(ans, "J")}` : `\\Delta U = 2\\,\\Delta E = ${qv(ans, "J")}`}.$$`,
      ),
      check: t(
        `The changes add up: $\\Delta T + \\Delta U = ${sh(dE)} - ${sh(2 * dE)} = -${sh(dE)}\\ \\mathrm{J}$, the energy lost. ✓`,
        `各变化相加：$\\Delta T + \\Delta U = ${sh(dE)} - ${sh(2 * dE)} = -${sh(dE)}\\ \\mathrm{J}$，正是损失的能量。✓`,
      ),
    };
  },
);

/** virialTheorem teaches the virial theorem for power-law potentials, the mass of a cluster from its velocity spread, and why gravitating systems speed up as they lose energy. */
export const virialTheorem: TopicDef = {
  id: "virial-theorem",
  title: t("The Virial Theorem", "位力定理"),
  summary: t(
    "Use the virial theorem ⟨T⟩ = (n/2)⟨U⟩ for a potential ∝ rⁿ, estimate the mass of a cluster as 5σ²R/G, and find how a gravitating system's kinetic and potential energies change as it loses energy.",
    "用位力定理 ⟨T⟩ = (n/2)⟨U⟩ 处理正比于 rⁿ 的势，以 5σ²R/G 估算星团的质量，求引力系统损失能量时动能和势能的变化。",
  ),
  strand: "mechanics",
  prerequisites: ["kepler-orbits"],
  encompasses: [],
  intro: t(
    `For a planet on a circular orbit, the kinetic energy is exactly minus half the potential energy. That is no accident of circles: it holds on average for every bound orbit, and for whole clusters of stars.

The virial theorem says so. Averaged over a long time, a bound system's kinetic energy is fixed by how its forces depend on distance. For gravity, $2\\langle T\\rangle + \\langle U\\rangle = 0$.

The result reaches far. It weighs clusters of galaxies from how fast their members move, which first revealed dark matter, and it explains why a satellite dragged by the air speeds up, and why a star that radiates grows hotter.`,
    `对于沿圆轨道运行的行星，动能恰好等于势能的负一半。这不是圆的巧合：它对每一条束缚轨道在平均意义上都成立，对整个星团也成立。

位力定理说明了这一点。在长时间平均下，束缚系统的动能由力随距离变化的方式决定。对于引力，$2\\langle T\\rangle + \\langle U\\rangle = 0$。

这个结果影响深远。它根据成员运动的快慢称出星系团的质量，由此首次揭示了暗物质；它还解释了为什么受空气阻力的卫星会加速，为什么辐射能量的恒星会变热。`,
  ),
  knowledgePoints: [powerLawVirialKP, clusterMassKP, negativeHeatKP],
};

// Hill spheres and Lagrange points

/** hillCases are a system's names, the small body's mass and the large body's mass in kg, and their distance in km. */
const hillCases: readonly (readonly [string, string, number, number, number])[] = [
  ["the Earth around the Sun", "绕太阳运行的地球", 5.97e24, 1.99e30, 1.496e8],
  ["Jupiter around the Sun", "绕太阳运行的木星", 1.9e27, 1.99e30, 7.78e8],
  ["Mars around the Sun", "绕太阳运行的火星", 6.42e23, 1.99e30, 2.28e8],
  ["Saturn around the Sun", "绕太阳运行的土星", 5.68e26, 1.99e30, 1.43e9],
  ["Neptune around the Sun", "绕太阳运行的海王星", 1.02e26, 1.99e30, 4.5e9],
  ["the Moon around the Earth", "绕地球运行的月球", 7.35e22, 5.97e24, 3.84e5],
  ["Venus around the Sun", "绕太阳运行的金星", 4.87e24, 1.99e30, 1.08e8],
  ["Mercury around the Sun", "绕太阳运行的水星", 3.3e23, 1.99e30, 5.79e7],
  ["Titan around Saturn", "绕土星运行的土卫六", 1.35e23, 5.68e26, 1.22e6],
  ["Ceres around the Sun", "绕太阳运行的谷神星", 9.4e20, 1.99e30, 4.14e8],
  ["Uranus around the Sun", "绕太阳运行的天王星", 8.68e25, 1.99e30, 2.87e9],
  ["Ganymede around Jupiter", "绕木星运行的木卫三", 1.48e23, 1.9e27, 1.07e6],
];

const hillRadiusKP = quantityKP(
  "hill-radius",
  t("The Hill radius", "希尔半径"),
  t(
    `A small body of mass $m$ orbiting a large one of mass $M \\gg m$ at distance $a$ can hold its own satellites only within its **Hill sphere**. Beyond it, the tidal pull of the large body and the centrifugal force of the rotating frame win over the small body's gravity. Balancing them, as for a tidal force, gives the **Hill radius**

$$r_H = a\\left(\\frac{m}{3M}\\right)^{1/3}.$$

The two Lagrange points $L_1$ and $L_2$, on either side of the small body, lie at about this distance. Real moons stay well inside, within about half of $r_H$, to be stable for long.

> **Watch out.** It is a **cube** root, and the 3 sits inside it.`,
    `质量为 $m$ 的小天体在距离 $a$ 处绕质量 $M \\gg m$ 的大天体运行，它只能在自己的**希尔球**内拥有卫星。在球外，大天体的潮汐力和转动参考系中的离心力胜过小天体的引力。像求潮汐力那样令它们平衡，得到**希尔半径**

$$r_H = a\\left(\\frac{m}{3M}\\right)^{1/3}.$$

小天体两侧的拉格朗日点 $L_1$ 和 $L_2$ 大约就在这个距离上。真实的卫星都在其中很深处，约在 $r_H$ 的一半以内，才能长期稳定。

> **注意。** 是**立方**根，3 在根号里面。`,
  ),
  hillCases,
  ([en, zh, m, M, a]) => {
    const rH = a * (m / (3 * M)) ** (1 / 3);
    return {
      prompt: t(
        `For ${en}: the small body's mass is $${sh(m)}\\ \\mathrm{kg}$, the large body's $${sh(M)}\\ \\mathrm{kg}$, and their distance $${sh(a)}\\ \\mathrm{km}$. What is the small body's Hill radius?`,
        `对于${zh}：小天体质量为 $${sh(m)}\\ \\mathrm{kg}$，大天体质量为 $${sh(M)}\\ \\mathrm{kg}$，两者相距 $${sh(a)}\\ \\mathrm{km}$。小天体的希尔半径是多少？`,
      ),
      answer: rH,
      unit: "km",
      mistakes: [
        miss(a * (m / M) ** (1 / 3), "Keep the 3 inside the cube root: (m/3M)^(1/3).", "立方根里要保留 3：(m/3M)^(1/3)。"),
        miss(a * (m / (3 * M)) ** (1 / 2), "It is a cube root, not a square root.", "是立方根，不是平方根。"),
        miss((a * m) / (3 * M), "Take the cube root of the mass ratio.", "质量比要开立方。"),
      ],
      reason: t(
        `The mass ratio is $\\frac{m}{3M} = \\frac{${sh(m)}}{3 \\times ${sh(M)}} \\approx ${sh(m / (3 * M))}$, whose cube root is $${sh((m / (3 * M)) ** (1 / 3))}$.

$$r_H = ${sh(a)} \\times ${sh((m / (3 * M)) ** (1 / 3))} \\approx ${qv(rH, "km")}.$$`,
        `质量比 $\\frac{m}{3M} = \\frac{${sh(m)}}{3 \\times ${sh(M)}} \\approx ${sh(m / (3 * M))}$，它的立方根为 $${sh((m / (3 * M)) ** (1 / 3))}$。

$$r_H = ${sh(a)} \\times ${sh((m / (3 * M)) ** (1 / 3))} \\approx ${qv(rH, "km")}.$$`,
      ),
      check: t(
        `The Hill radius is ${sh((100 * rH) / a, 2)}% of the orbit, small because the mass ratio is small; for the Earth it is about $1.5$ million km, four times the Moon's distance, so the Moon is safely inside. ✓`,
        `希尔半径是轨道半径的 ${sh((100 * rH) / a, 2)}%，因为质量比很小而很小；地球的希尔半径约 $150$ 万千米，是月地距离的四倍，所以月球稳居其内。✓`,
      ),
    };
  },
);

/** l1Point solves for the distance of L₁ from the smaller body m, with masses in any unit and the separation a. */
function l1Point(m: number, M: number, a: number): number {
  const xc = (a * m) / (M + m);
  const f = (r: number) => M / (r * r) - m / ((a - r) * (a - r)) - ((M + m) / a ** 3) * (r - xc);
  let lo = xc + 1e-9 * a;
  let hi = a * (1 - 1e-9);
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) > 0) lo = mid;
    else hi = mid;
  }
  return a - (lo + hi) / 2;
}

/** l1Cases are a system's names, the smaller and the larger mass in kg, and their separation in km. */
const l1Cases: readonly (readonly [string, string, number, number, number])[] = [
  ["the Earth and the Moon", "地球和月球", 7.35e22, 5.97e24, 3.84e5],
  ["the Sun and the Earth", "太阳和地球", 5.97e24, 1.99e30, 1.496e8],
  ["the Sun and Jupiter", "太阳和木星", 1.9e27, 1.99e30, 7.78e8],
  ["Pluto and Charon", "冥王星和冥卫一", 1.59e21, 1.3e22, 19600],
  ["a binary star with masses in the ratio 1 : 2", "质量比为 1 : 2 的双星", 1e30, 2e30, 3e6],
  ["a binary star of two equal stars", "两颗质量相等的恒星组成的双星", 2e30, 2e30, 5e6],
  ["the Sun and Mars", "太阳和火星", 6.42e23, 1.99e30, 2.28e8],
  ["Saturn and Titan", "土星和土卫六", 1.35e23, 5.68e26, 1.22e6],
  ["a binary star with masses in the ratio 1 : 4", "质量比为 1 : 4 的双星", 5e29, 2e30, 2e6],
  ["the Sun and Venus", "太阳和金星", 4.87e24, 1.99e30, 1.08e8],
  ["Jupiter and Ganymede", "木星和木卫三", 1.48e23, 1.9e27, 1.07e6],
  ["a binary star with masses in the ratio 1 : 10", "质量比为 1 : 10 的双星", 2e29, 2e30, 4e6],
];

const l1KP = quantityKP(
  "the-inner-lagrange-point",
  t("The inner Lagrange point", "内拉格朗日点"),
  t(
    `In the frame rotating with two bodies of masses $M$ and $m$ about their centre of mass, five points let a third, tiny body stay at rest. The inner one, $L_1$, lies between them. At a distance $r$ from $M$ there, gravity and the centrifugal force balance:

$$\\frac{GM}{r^{2}} - \\frac{Gm}{(a - r)^{2}} = \\Omega^{2}(r - x_c),\\qquad \\Omega^{2} = \\frac{G(M + m)}{a^{3}},\\quad x_c = \\frac{ma}{M + m},$$

where $x_c$ is the distance of the centre of mass from $M$. The equation is a quintic, solved numerically. When $m \\ll M$ the distance of $L_1$ from $m$ is close to the Hill radius $a\\left(\\frac{m}{3M}\\right)^{1/3}$; for comparable masses it is not. $L_1$ of the Sun and the Earth, $1.5$ million km sunward, hosts solar observatories.

> **Watch out.** The centrifugal term is measured from the **centre of mass**, not from the large body.`,
    `在随质量为 $M$ 和 $m$ 的两天体绕质心转动的参考系中，有五个点可以让第三个很小的天体保持静止。内侧的 $L_1$ 在两者之间。在那里离 $M$ 距离为 $r$ 处，引力与离心力平衡：

$$\\frac{GM}{r^{2}} - \\frac{Gm}{(a - r)^{2}} = \\Omega^{2}(r - x_c),\\qquad \\Omega^{2} = \\frac{G(M + m)}{a^{3}},\\quad x_c = \\frac{ma}{M + m},$$

其中 $x_c$ 是质心到 $M$ 的距离。这是一个五次方程，要数值求解。当 $m \\ll M$ 时，$L_1$ 到 $m$ 的距离接近希尔半径 $a\\left(\\frac{m}{3M}\\right)^{1/3}$；两质量相当时则不然。日地系统的 $L_1$ 在地球向阳方向 $150$ 万千米处，那里设有太阳观测台。

> **注意。** 离心项要从**质心**量起，不是从大天体量起。`,
  ),
  l1Cases,
  ([en, zh, m, M, a]) => {
    const d = l1Point(m, M, a);
    const hill = a * (m / (3 * M)) ** (1 / 3);
    return {
      prompt: t(
        `For ${en}, the masses are $${sh(m)}\\ \\mathrm{kg}$ and $${sh(M)}\\ \\mathrm{kg}$ and their separation is $${sh(a)}\\ \\mathrm{km}$, on circular orbits. Solving the balance equation numerically, how far is the inner Lagrange point $L_1$ from the ${m === M ? "nearer" : "smaller"} body?`,
        `对于${zh}，两者质量为 $${sh(m)}\\ \\mathrm{kg}$ 和 $${sh(M)}\\ \\mathrm{kg}$，相距 $${sh(a)}\\ \\mathrm{km}$，沿圆轨道运行。数值求解平衡方程，内拉格朗日点 $L_1$ 离${m === M ? "较近的" : "较小的"}天体多远？`,
      ),
      answer: d,
      unit: "km",
      mistakes: [
        ...(m / M > 0.05
          ? [miss(hill, "The Hill formula assumes m ≪ M; here the masses are comparable.", "希尔公式假定 m ≪ M；这里两质量相当。")]
          : []),
        miss(
          (a * Math.sqrt(m)) / (Math.sqrt(m) + Math.sqrt(M)),
          "Where the two pulls cancel is not L₁: the centrifugal force must be balanced too.",
          "两引力相抵的点不是 L₁：还要平衡离心力。",
        ),
        miss(a * (m / M) ** (1 / 3), "Even the approximation is a(m/3M)^(1/3).", "即使近似式也是 a(m/3M)^(1/3)。"),
      ],
      reason: t(
        `With $x_c = \\frac{ma}{M + m} \\approx ${sh((m * a) / (M + m))}\\ \\mathrm{km}$, the left and right sides of the balance equation, as functions of $r$, cross at $r \\approx ${sh(a - d, 4)}\\ \\mathrm{km}$ from the ${m === M ? "farther" : "larger"} body.

So $L_1$ is $a - r \\approx ${qv(d, "km")}$ from the ${m === M ? "nearer" : "smaller"} body.`,
        `$x_c = \\frac{ma}{M + m} \\approx ${sh((m * a) / (M + m))}\\ \\mathrm{km}$，平衡方程两边作为 $r$ 的函数，在离${m === M ? "较远" : "较大"}天体 $r \\approx ${sh(a - d, 4)}\\ \\mathrm{km}$ 处相交。

所以 $L_1$ 离${m === M ? "较近的" : "较小的"}天体 $a - r \\approx ${qv(d, "km")}$。`,
      ),
      check: t(
        m === M
          ? `By symmetry, $L_1$ of equal masses is exactly halfway, $${sh(a / 2)}\\ \\mathrm{km}$ from each. ✓`
          : `The Hill approximation gives $${qv(hill, "km")}$, ${m / M < 0.05 ? "close, as expected for a small mass ratio" : "noticeably off, as expected when the masses are comparable"}. ✓`,
        m === M
          ? `由对称性，等质量时 $L_1$ 恰在中点，离每个天体 $${sh(a / 2)}\\ \\mathrm{km}$。✓`
          : `希尔近似给出 $${qv(hill, "km")}$，${m / M < 0.05 ? "相当接近，质量比很小时理应如此" : "偏差明显，两质量相当时理应如此"}。✓`,
      ),
    };
  },
);

const trojanCats = {
  stable: {
    name: t("Stable", "稳定"),
    not: t("The ratio of the masses is above about 25, which makes the triangular points stable.", "质量比超过约 25，三角点是稳定的。"),
  },
  unstable: {
    name: t("Unstable", "不稳定"),
    not: t("The ratio of the masses is below about 25, so the triangular points are unstable.", "质量比低于约 25，三角点不稳定。"),
  },
} as const;

const trojanCases: readonly Case<keyof typeof trojanCats>[] = [
  {
    q: t(
      "Are the triangular points $L_4$ and $L_5$ of the Sun and Jupiter (mass ratio about 1050) stable?",
      "太阳和木星（质量比约 1050）的三角点 $L_4$、$L_5$ 稳定吗？",
    ),
    k: "stable",
    reason: t("1050 is far above 25: the Trojan asteroids gather there.", "1050 远大于 25：特洛伊小行星就聚集在那里。"),
  },
  {
    q: t("Are the triangular points of the Earth and the Moon (mass ratio about 81) stable?", "地球和月球（质量比约 81）的三角点稳定吗？"),
    k: "stable",
    reason: t("81 is above 25, so they are linearly stable.", "81 大于 25，所以它们是线性稳定的。"),
  },
  {
    q: t(
      "Are the triangular points of the Sun and the Earth (mass ratio about 330 000) stable?",
      "太阳和地球（质量比约 330 000）的三角点稳定吗？",
    ),
    k: "stable",
    reason: t("The ratio is enormous; an Earth Trojan asteroid has indeed been found.", "质量比极大；确实已发现地球的特洛伊小行星。"),
  },
  {
    q: t(
      "Are the triangular points of Saturn and its moon Tethys (mass ratio about 900 000) stable?",
      "土星和土卫三（质量比约 900 000）的三角点稳定吗？",
    ),
    k: "stable",
    reason: t(
      "The ratio is far above 25; the small moons Telesto and Calypso sit there.",
      "质量比远大于 25；小卫星土卫十三和土卫十四就在那里。",
    ),
  },
  {
    q: t("Are the triangular points of a binary star of two equal stars stable?", "两颗等质量恒星组成的双星的三角点稳定吗？"),
    k: "unstable",
    reason: t("A mass ratio of 1 is far below 25.", "质量比 1 远小于 25。"),
  },
  {
    q: t("Are the triangular points of Pluto and Charon (mass ratio about 8) stable?", "冥王星和冥卫一（质量比约 8）的三角点稳定吗？"),
    k: "unstable",
    reason: t("8 is below 25, so they are unstable.", "8 小于 25，所以不稳定。"),
  },
  {
    q: t("Are the triangular points of a binary star with masses in the ratio 1 : 10 stable?", "质量比为 1 : 10 的双星的三角点稳定吗？"),
    k: "unstable",
    reason: t("10 is below 25.", "10 小于 25。"),
  },
  {
    q: t("Are the triangular points of a binary star with masses in the ratio 1 : 20 stable?", "质量比为 1 : 20 的双星的三角点稳定吗？"),
    k: "unstable",
    reason: t("20 is still below the critical ratio of about 25.", "20 仍低于约 25 的临界比值。"),
  },
  {
    q: t("Are the triangular points of two masses in the ratio 1 : 50 stable?", "质量比为 1 : 50 的两天体的三角点稳定吗？"),
    k: "stable",
    reason: t("50 is above 25.", "50 大于 25。"),
  },
  {
    q: t("Are the triangular points of two masses in the ratio 1 : 3 stable?", "质量比为 1 : 3 的两天体的三角点稳定吗？"),
    k: "unstable",
    reason: t("3 is far below 25.", "3 远小于 25。"),
  },
  {
    q: t(
      "Are the triangular points of the Sun and Neptune (mass ratio about 19 000) stable?",
      "太阳和海王星（质量比约 19 000）的三角点稳定吗？",
    ),
    k: "stable",
    reason: t("The ratio is far above 25; Neptune has Trojans too.", "质量比远大于 25；海王星也有特洛伊天体。"),
  },
  {
    q: t("Are the triangular points of a planet and a moon with mass ratio 15 stable?", "质量比为 15 的行星和卫星的三角点稳定吗？"),
    k: "unstable",
    reason: t("15 is below 25.", "15 小于 25。"),
  },
];

const trojanKP: KnowledgePointDef = {
  id: "stability-of-the-triangular-points",
  title: t("Stability of the triangular points", "三角点的稳定性"),
  explanation: t(
    `Two of the five Lagrange points, $L_4$ and $L_5$, form equilateral triangles with the two bodies: $60^\\circ$ ahead of and behind the smaller one on its orbit. They sit at maxima of the effective potential, yet the Coriolis force can hold a body near them. A linear analysis (Routh's criterion) shows they are stable when

$$\\frac{M}{m} > \\frac{25 + \\sqrt{621}}{2} \\approx 25.$$

Jupiter's Trojan asteroids, thousands of them, gather at its $L_4$ and $L_5$. The collinear points $L_1$, $L_2$ and $L_3$ are always unstable; spacecraft there must keep correcting their orbits.

> **Watch out.** Stability needs a **large** mass ratio: the bigger body must dominate.`,
    `五个拉格朗日点中的 $L_4$ 和 $L_5$ 与两个天体构成等边三角形：在较小天体轨道上它的前方和后方 $60^\\circ$ 处。它们位于等效势的极大点，然而科里奥利力能把天体维持在附近。线性分析（劳斯判据）表明，当

$$\\frac{M}{m} > \\frac{25 + \\sqrt{621}}{2} \\approx 25$$

时它们是稳定的。木星的特洛伊小行星有数千颗，聚集在它的 $L_4$ 和 $L_5$ 附近。共线点 $L_1$、$L_2$、$L_3$ 总是不稳定的；那里的航天器必须不断修正轨道。

> **注意。** 稳定需要**大的**质量比：较大的天体必须占主导。`,
  ),
  generate: (rng) => classify(rng, trojanCats, trojanCases, t("Compare the mass ratio M/m with about 25.", "把质量比 M/m 与约 25 比较。")),
};

/** hillSphereAndLagrangePoints teaches the Hill radius, the inner Lagrange point found numerically, and the stability of the triangular points. */
export const hillSphereAndLagrangePoints: TopicDef = {
  id: "hill-sphere-and-lagrange-points",
  title: t("The Hill Sphere and the Lagrange Points", "希尔球与拉格朗日点"),
  summary: t(
    "Find the Hill radius a(m/3M)^(1/3), locate the inner Lagrange point L₁ by balancing gravity and the centrifugal force, and tell whether the triangular points L₄ and L₅ are stable.",
    "求希尔半径 a(m/3M)^(1/3)，由引力与离心力平衡求内拉格朗日点 L₁ 的位置，判断三角点 L₄ 和 L₅ 是否稳定。",
  ),
  strand: "mechanics",
  prerequisites: ["tidal-forces", "centrifugal-and-coriolis-forces"],
  encompasses: [],
  intro: t(
    `The Moon orbits the Earth, yet the Sun pulls on it more than twice as hard as the Earth does. Why does it stay? And how far from a planet can a moon still be held?

The answer lies in the frame that turns with a planet around its star. There, the planet's gravity, the star's tidal pull and the centrifugal force share out space: inside the Hill sphere the planet rules.

The same frame has five points where a small body can sit still: the Lagrange points. Two of them, sixty degrees ahead of and behind a planet, are stable when the star far outweighs the planet, and Jupiter's Trojan asteroids crowd there.`,
    `月球绕地球运行，然而太阳对它的引力是地球的两倍多。它为什么不离开？一颗卫星离行星多远时仍能被束缚？

答案在于随行星绕恒星转动的参考系。在那里，行星的引力、恒星的潮汐力和离心力瓜分了空间：在希尔球内，行星说了算。

这个参考系中有五个点，小天体可以在那里静止不动：拉格朗日点。其中两个分别在行星前方和后方六十度处，当恒星质量远大于行星时它们是稳定的，木星的特洛伊小行星就聚集在那里。`,
  ),
  knowledgePoints: [hillRadiusKP, l1KP, trojanKP],
};

// Noether's theorem

const noetherCats = {
  p: {
    name: t("A component of linear momentum", "线动量的一个分量"),
    not: t("That comes from invariance under a shift in space.", "那来自空间平移下的不变性。"),
  },
  l: {
    name: t("A component of angular momentum", "角动量的一个分量"),
    not: t("That comes from invariance under a rotation about an axis.", "那来自绕某轴转动下的不变性。"),
  },
  e: {
    name: t("The energy", "能量"),
    not: t(
      "That comes from invariance under a shift in time: no explicit $t$ in the Lagrangian.",
      "那来自时间平移下的不变性：拉格朗日量不显含 $t$。",
    ),
  },
} as const;

const noetherCases: readonly Case<keyof typeof noetherCats>[] = [
  {
    q: t(
      "A particle moves above an infinite uniform plane $z = 0$ that attracts it. Shifting the particle in $x$ changes nothing. What is conserved?",
      "粒子在吸引它的无限大均匀平面 $z = 0$ 上方运动。把粒子沿 $x$ 平移不改变任何东西。什么守恒？",
    ),
    k: "p",
    reason: t("Invariance under a shift in $x$ conserves $p_x$.", "沿 $x$ 平移不变，$p_x$ 守恒。"),
  },
  {
    q: t(
      "A charge moves near an infinite straight wire along $z$, with no time dependence. Of the conserved quantities linked to shifting along $z$, rotating about $z$, and shifting in time, which belongs to shifting along $z$?",
      "电荷在沿 $z$ 的无限长直导线附近运动，与时间无关。在沿 $z$ 平移、绕 $z$ 转动和时间平移所对应的守恒量中，哪个属于沿 $z$ 平移？",
    ),
    k: "p",
    reason: t("Shifting along the wire's axis conserves $p_z$.", "沿导线轴平移对应 $p_z$ 守恒。"),
  },
  {
    q: t(
      "A Lagrangian $L = \\frac{1}{2}m(\\dot x^{2} + \\dot y^{2}) - U(y)$ is unchanged when $x \\to x + \\epsilon$. What is conserved?",
      "拉格朗日量 $L = \\frac{1}{2}m(\\dot x^{2} + \\dot y^{2}) - U(y)$ 在 $x \\to x + \\epsilon$ 时不变。什么守恒？",
    ),
    k: "p",
    reason: t("$x$ is cyclic, so $p_x = m\\dot x$ is conserved.", "$x$ 是循环坐标，所以 $p_x = m\\dot x$ 守恒。"),
  },
  {
    q: t(
      "Two particles interact only through a force depending on their separation, with no outside forces. Shifting both together changes nothing. What is conserved?",
      "两个粒子只通过取决于其间距的力相互作用，没有外力。把两者一起平移不改变任何东西。什么守恒？",
    ),
    k: "p",
    reason: t("Invariance under a common shift conserves the total linear momentum.", "整体平移不变，总线动量守恒。"),
  },
  {
    q: t(
      "A planet moves in the gravity of a fixed star. Rotating the whole system about the $z$ axis through the star changes nothing. Which quantity does this symmetry conserve?",
      "行星在固定恒星的引力中运动。绕过恒星的 $z$ 轴转动整个系统不改变任何东西。这一对称性使什么守恒？",
    ),
    k: "l",
    reason: t("Rotation about $z$ conserves $L_z$.", "绕 $z$ 转动对应 $L_z$ 守恒。"),
  },
  {
    q: t(
      "A bead slides on a frictionless vertical axis-symmetric bowl. The Lagrangian does not depend on the azimuthal angle $\\phi$. What is conserved?",
      "珠子在光滑的竖直轴对称碗中滑动。拉格朗日量不依赖方位角 $\\phi$。什么守恒？",
    ),
    k: "l",
    reason: t("$\\phi$ is cyclic, so $p_\\phi = L_z$ is conserved.", "$\\phi$ 是循环坐标，所以 $p_\\phi = L_z$ 守恒。"),
  },
  {
    q: t(
      "A spherical pendulum swings under gravity. Rotating it about the vertical through the support changes nothing. Which quantity does this symmetry conserve?",
      "球面摆在重力作用下摆动。绕过悬点的竖直轴转动它不改变任何东西。这一对称性使什么守恒？",
    ),
    k: "l",
    reason: t(
      "Rotation about the vertical conserves the vertical component of angular momentum.",
      "绕竖直轴转动对应角动量的竖直分量守恒。",
    ),
  },
  {
    q: t(
      "A charge moves in the field of a fixed charged ring, which is unchanged by rotation about the ring's axis. Which quantity does this symmetry conserve?",
      "电荷在固定带电圆环的场中运动，场在绕圆环轴转动时不变。这一对称性使什么守恒？",
    ),
    k: "l",
    reason: t("Rotation about the axis conserves the axial angular momentum.", "绕轴转动对应轴向角动量守恒。"),
  },
  {
    q: t(
      "A Lagrangian $L(q, \\dot q)$ has no explicit dependence on time. What is conserved?",
      "拉格朗日量 $L(q, \\dot q)$ 不显含时间。什么守恒？",
    ),
    k: "e",
    reason: t(
      "Time-shift invariance conserves $h = \\sum \\dot q\\,\\partial L/\\partial \\dot q - L$, the energy.",
      "时间平移不变，$h = \\sum \\dot q\\,\\partial L/\\partial \\dot q - L$ 即能量守恒。",
    ),
  },
  {
    q: t(
      "A mass on a spring with fixed stiffness, in a fixed frame: running the experiment an hour later gives the same motion. What does this symmetry conserve?",
      "在固定参考系中劲度系数不变的弹簧振子：一小时后重做实验得到相同的运动。这一对称性使什么守恒？",
    ),
    k: "e",
    reason: t("Invariance under a shift in time conserves the energy.", "时间平移不变，能量守恒。"),
  },
  {
    q: t(
      "A pendulum hangs from a fixed support in uniform gravity. Its Lagrangian $\\frac{1}{2}mL^{2}\\dot\\phi^{2} + mgL\\cos\\phi$ has no $t$. Which quantity does that conserve?",
      "单摆挂在固定悬点上，处于均匀重力场中。它的拉格朗日量 $\\frac{1}{2}mL^{2}\\dot\\phi^{2} + mgL\\cos\\phi$ 不含 $t$。这使什么守恒？",
    ),
    k: "e",
    reason: t("No explicit time dependence: the energy is conserved.", "不显含时间：能量守恒。"),
  },
  {
    q: t(
      "A particle moves in a static potential $U(x, y, z)$ with no symmetry in space at all. Which of these can still be conserved?",
      "粒子在完全没有空间对称性的静态势 $U(x, y, z)$ 中运动。下列哪个仍可能守恒？",
    ),
    k: "e",
    reason: t("Only the time symmetry is left, so only the energy is conserved.", "只剩下时间对称性，所以只有能量守恒。"),
  },
];

const noetherClassifyKP: KnowledgePointDef = {
  id: "symmetries-and-conserved-quantities",
  title: t("Symmetries and conserved quantities", "对称性与守恒量"),
  explanation: t(
    `**Noether's theorem** says that each continuous symmetry of the Lagrangian brings a conserved quantity. If $L$ is unchanged when every coordinate shifts by $q_i \\to q_i + \\epsilon\\,K_i(q)$, then

$$I = \\sum_i \\frac{\\partial L}{\\partial \\dot q_i}K_i = \\sum_i p_iK_i$$

is constant. The three great cases:

| symmetry | conserved |
| :--- | :--- |
| shift in space | linear momentum along the shift |
| rotation about an axis | angular momentum about that axis |
| shift in time | energy, $h = \\sum_i \\dot q_i p_i - L$ |

> **Watch out.** A symmetry of only part of the system, such as a potential that is round only about one axis, conserves only the matching **component**.`,
    `**诺特定理**说，拉格朗日量的每一个连续对称性都带来一个守恒量。若每个坐标作 $q_i \\to q_i + \\epsilon\\,K_i(q)$ 的移动时 $L$ 不变，则

$$I = \\sum_i \\frac{\\partial L}{\\partial \\dot q_i}K_i = \\sum_i p_iK_i$$

为常量。三种最重要的情形：

| 对称性 | 守恒量 |
| :--- | :--- |
| 空间平移 | 沿平移方向的线动量 |
| 绕某轴转动 | 绕该轴的角动量 |
| 时间平移 | 能量，$h = \\sum_i \\dot q_i p_i - L$ |

> **注意。** 只是部分的对称性，例如只绕一个轴对称的势，只使相应的**分量**守恒。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      noetherCats,
      noetherCases,
      t("Name the change that leaves the system unchanged: a shift, a rotation or a delay.", "找出使系统不变的变换：平移、转动还是延时。"),
    ),
};

/** diagonalCases are a sign s for a potential U(x − s·y), initial velocities in m/s, and a later vₓ in m/s. */
const diagonalCases: readonly (readonly [1 | -1, number, number, number])[] = [
  [1, 3, 2, 5],
  [1, 4, -1, 1],
  [-1, 2, 2, 6],
  [-1, 5, 0, 1],
  [1, 0, 4, 3],
  [-1, -2, 3, 1],
  [1, 6, 1, 2],
  [-1, 1, 1, -3],
  [1, -3, 2, 0],
  [-1, 4, -2, 0],
  [1, 2.5, 1.5, 4],
  [-1, 3, 3, 4.5],
];

const diagonalKP = quantityKP(
  "momentum-along-a-symmetry-direction",
  t("Momentum along a direction of symmetry", "沿对称方向的动量"),
  t(
    `A potential need not be symmetric along an axis to conserve some momentum. If $U$ depends only on $x - y$, it is unchanged by the shift $x \\to x + \\epsilon$, $y \\to y + \\epsilon$, which has $K_x = K_y = 1$. Noether's theorem conserves

$$I = p_x + p_y.$$

Likewise, if $U$ depends only on $x + y$, the shift $(+\\epsilon, -\\epsilon)$ conserves $p_x - p_y$. In each case the momentum along the direction in which nothing changes is conserved; the momentum across it is not.

> **Watch out.** Find the shift that leaves the argument of $U$ unchanged: for $U(x - y)$ both coordinates must move **together**.`,
    `势不必沿某个坐标轴对称，也能使某个动量守恒。若 $U$ 只依赖 $x - y$，它在 $x \\to x + \\epsilon$、$y \\to y + \\epsilon$ 的平移下不变，$K_x = K_y = 1$。诺特定理给出守恒量

$$I = p_x + p_y.$$

同样，若 $U$ 只依赖 $x + y$，平移 $(+\\epsilon, -\\epsilon)$ 使 $p_x - p_y$ 守恒。每种情形中，沿着什么都不变的方向的动量守恒；横跨它的动量不守恒。

> **注意。** 要找出使 $U$ 的自变量不变的平移：对于 $U(x - y)$，两个坐标必须**同向**移动。`,
  ),
  diagonalCases,
  ([sgn, vx0, vy0, vx]) => {
    // U(x − s·y): invariant under (ε, sgn·ε), so p_x + sgn·p_y is conserved.
    const I = vx0 + sgn * vy0;
    const vy = sgn * (I - vx);
    const arg = sgn === 1 ? "x - y" : "x + y";
    const cons = sgn === 1 ? "p_x + p_y" : "p_x - p_y";
    return {
      prompt: t(
        `A particle moves in the plane in a potential $U(${arg})$ that depends only on $${arg}$. Its velocity starts as $(${vx0}, ${vy0})\\ \\mathrm{m/s}$. Later, $v_x = ${vx}\\ \\mathrm{m/s}$. What is $v_y$ then?`,
        `粒子在平面内的势 $U(${arg})$ 中运动，势只依赖 $${arg}$。初速度为 $(${vx0}, ${vy0})\\ \\mathrm{m/s}$。后来 $v_x = ${vx}\\ \\mathrm{m/s}$。此时 $v_y$ 是多少？`,
      ),
      answer: vy,
      unit: "m/s",
      mistakes: [
        miss(
          -sgn * (I - vx) + 0,
          "Check which combination is conserved: the shift must leave the argument of U unchanged.",
          "检查哪个组合守恒：平移必须使 U 的自变量不变。",
        ),
        miss(vy0, "p_y alone is not conserved: U depends on y.", "p_y 单独并不守恒：U 依赖 y。"),
        miss(
          vy0 + sgn * (vx - vx0),
          "The momentum along the symmetry direction stays fixed; recheck the sign.",
          "沿对称方向的动量不变；重新检查符号。",
        ),
      ],
      reason: t(
        `$U(${arg})$ is unchanged by the shift $x \\to x + \\epsilon$, $y \\to y ${sgn === 1 ? "+" : "-"} \\epsilon$, so $${cons} = m(v_x ${sgn === 1 ? "+" : "-"} v_y)$ is conserved. Initially $v_x ${sgn === 1 ? "+" : "-"} v_y = ${vx0} ${sgn === 1 ? "+" : "-"} (${vy0}) = ${I}\\ \\mathrm{m/s}$.

Later $${vx} ${sgn === 1 ? "+" : "-"} v_y = ${I}$, so $v_y = ${qv(vy, "m/s")}$.`,
        `$U(${arg})$ 在 $x \\to x + \\epsilon$、$y \\to y ${sgn === 1 ? "+" : "-"} \\epsilon$ 的平移下不变，所以 $${cons} = m(v_x ${sgn === 1 ? "+" : "-"} v_y)$ 守恒。开始时 $v_x ${sgn === 1 ? "+" : "-"} v_y = ${vx0} ${sgn === 1 ? "+" : "-"} (${vy0}) = ${I}\\ \\mathrm{m/s}$。

后来 $${vx} ${sgn === 1 ? "+" : "-"} v_y = ${I}$，所以 $v_y = ${qv(vy, "m/s")}$。`,
      ),
      check: t(
        `The change in velocity, $(${vx - vx0}, ${vy - vy0})\\ \\mathrm{m/s}$, points ${sgn === 1 ? "along $(1, -1)$" : "along $(1, 1)$"}, the direction of the force $-\\nabla U$, as it must. ✓`,
        `速度的变化 $(${vx - vx0}, ${vy - vy0})\\ \\mathrm{m/s}$ ${sgn === 1 ? "沿 $(1, -1)$" : "沿 $(1, 1)$"}，正是力 $-\\nabla U$ 的方向，理应如此。✓`,
      ),
    };
  },
);

/** rodCases are a bead's mass in kg, the rod's angular speed in rad/s, the bead's starting radius in m and radial speed in m/s, and a later radius in m. */
const rodCases: readonly (readonly [number, number, number, number, number])[] = [
  [0.1, 2, 0.1, 0, 0.5],
  [0.2, 3, 0.2, 0.1, 0.6],
  [0.05, 4, 0.05, 0.2, 0.3],
  [0.1, 1.5, 0.3, 0.5, 1],
  [0.3, 2.5, 0.1, 0, 0.8],
  [0.1, 5, 0.02, 0.1, 0.2],
  [0.2, 1, 0.5, 0.3, 1.5],
  [0.15, 6, 0.05, 0, 0.25],
  [0.1, 2, 0.4, 0.2, 0.9],
  [0.25, 3.5, 0.1, 0.05, 0.4],
  [0.05, 8, 0.01, 0.05, 0.1],
  [0.1, 1.2, 0.2, 0.6, 1.2],
];

const jacobiKP = quantityKP(
  "conserved-energy-function-on-a-turning-rod",
  t("The conserved energy function on a turning rod", "转动杆上守恒的能量函数"),
  t(
    `A bead slides freely on a straight horizontal rod that a motor turns at a fixed angular speed $\\omega$. With $r$ the bead's distance from the axis,

$$L = \\frac{1}{2}m\\left(\\dot r^{2} + \\omega^{2}r^{2}\\right).$$

$L$ has no explicit $t$, so the **energy function** $h = \\dot r\\frac{\\partial L}{\\partial \\dot r} - L$ is conserved:

$$h = \\frac{1}{2}m\\dot r^{2} - \\frac{1}{2}m\\omega^{2}r^{2}.$$

This is **not** the kinetic energy $T = \\frac{1}{2}m(\\dot r^{2} + \\omega^{2}r^{2})$, which grows as the motor does work on the bead. Conserving $h$ gives $\\dot r^{2} = \\dot r_0^{2} + \\omega^{2}(r^{2} - r_0^{2})$.

> **Watch out.** $h$ equals the energy only when the constraints do not depend on time; here the rod is driven, so $T$ is not conserved but $h$ is.`,
    `珠子在水平直杆上自由滑动，电动机使杆以恒定角速度 $\\omega$ 转动。以 $r$ 表示珠子到转轴的距离，

$$L = \\frac{1}{2}m\\left(\\dot r^{2} + \\omega^{2}r^{2}\\right).$$

$L$ 不显含 $t$，所以**能量函数** $h = \\dot r\\frac{\\partial L}{\\partial \\dot r} - L$ 守恒：

$$h = \\frac{1}{2}m\\dot r^{2} - \\frac{1}{2}m\\omega^{2}r^{2}.$$

它**不是**动能 $T = \\frac{1}{2}m(\\dot r^{2} + \\omega^{2}r^{2})$；电动机对珠子做功，动能不断增大。由 $h$ 守恒得 $\\dot r^{2} = \\dot r_0^{2} + \\omega^{2}(r^{2} - r_0^{2})$。

> **注意。** 只有约束与时间无关时 $h$ 才等于能量；这里杆被驱动，$T$ 不守恒，但 $h$ 守恒。`,
  ),
  rodCases,
  ([m, w, r0, v0, r]) => {
    const vr = Math.sqrt(v0 * v0 + w * w * (r * r - r0 * r0));
    return {
      prompt: t(
        `A bead of mass $${m}\\ \\mathrm{kg}$ slides without friction on a horizontal rod turned at a steady $${w}\\ \\mathrm{rad/s}$ about a vertical axis through one end. It starts $${r0}\\ \\mathrm{m}$ from the axis, moving outward along the rod at $${v0}\\ \\mathrm{m/s}$. How fast is it moving along the rod when it is $${r}\\ \\mathrm{m}$ from the axis?`,
        `质量 $${m}\\ \\mathrm{kg}$ 的珠子在水平杆上无摩擦地滑动，杆绕过其一端的竖直轴以恒定的 $${w}\\ \\mathrm{rad/s}$ 转动。珠子开始时离轴 $${r0}\\ \\mathrm{m}$，沿杆向外的速率为 $${v0}\\ \\mathrm{m/s}$。它离轴 $${r}\\ \\mathrm{m}$ 时沿杆运动的速率是多少？`,
      ),
      answer: vr,
      unit: "m/s",
      mistakes: [
        ...(v0 * v0 - w * w * (r * r - r0 * r0) > 0
          ? [
              miss(
                Math.sqrt(v0 * v0 - w * w * (r * r - r0 * r0)),
                "Conserving the kinetic energy T would give this, but the motor does work on the bead; it is h that is conserved.",
                "若动能 T 守恒会得到这个结果，但电动机对珠子做功；守恒的是 h。",
              ),
            ]
          : []),
        miss(
          v0,
          "The bead does not keep its speed along the rod: the centrifugal push in the turning frame speeds it up.",
          "珠子沿杆的速率并不保持：转动参考系中的离心推力使它加速。",
        ),
        miss(w * r, "ωr is the sideways speed carried by the rod, not the speed along it.", "ωr 是杆带动的横向速率，不是沿杆的速率。"),
      ],
      reason: t(
        `The energy function $h = \\frac{1}{2}m\\dot r^{2} - \\frac{1}{2}m\\omega^{2}r^{2}$ is conserved, so $\\dot r^{2} = \\dot r_0^{2} + \\omega^{2}(r^{2} - r_0^{2})$:

$$\\dot r = \\sqrt{${v0}^{2} + ${w}^{2}\\,(${r}^{2} - ${r0}^{2})} \\approx ${qv(vr, "m/s")}.$$`,
        `能量函数 $h = \\frac{1}{2}m\\dot r^{2} - \\frac{1}{2}m\\omega^{2}r^{2}$ 守恒，所以 $\\dot r^{2} = \\dot r_0^{2} + \\omega^{2}(r^{2} - r_0^{2})$：

$$\\dot r = \\sqrt{${v0}^{2} + ${w}^{2}\\,(${r}^{2} - ${r0}^{2})} \\approx ${qv(vr, "m/s")}.$$`,
      ),
      check: t(
        `The Lagrange equation $\\ddot r = \\omega^{2}r$ pushes the bead outward ever harder, so it is faster at $${r}\\ \\mathrm{m}$ than at the start; the mass cancels. ✓`,
        `拉格朗日方程 $\\ddot r = \\omega^{2}r$ 使珠子向外加速越来越快，所以在 $${r}\\ \\mathrm{m}$ 处比开始时快；质量被消去。✓`,
      ),
    };
  },
);

/** noethersTheorem teaches which symmetry conserves which quantity, momentum along a direction of symmetry, and the conserved energy function of a driven system. */
export const noethersTheorem: TopicDef = {
  id: "noethers-theorem",
  title: t("Noether's Theorem", "诺特定理"),
  summary: t(
    "Match each symmetry of a Lagrangian with its conserved quantity, use the momentum along a direction of symmetry, and conserve the energy function h = Σq̇p − L of a bead on a turning rod.",
    "把拉格朗日量的每种对称性与其守恒量对应起来，利用沿对称方向的动量，并利用转动杆上珠子的能量函数 h = Σq̇p − L 守恒。",
  ),
  strand: "mechanics",
  prerequisites: ["cyclic-coordinates-and-conserved-momenta"],
  encompasses: [],
  intro: t(
    `Why is momentum conserved? Not because of Newton's third law alone, but because empty space is the same everywhere. Why is energy conserved? Because the laws of physics are the same today as tomorrow.

Emmy Noether proved in 1918 that every continuous symmetry of a system's Lagrangian brings a conserved quantity, and showed how to write it down. Cyclic coordinates are the simplest case; her theorem covers any shift, along any direction, of any combination of coordinates.

In this lesson you match symmetries with what they conserve, find momenta along slanted directions of symmetry, and meet a quantity that stays fixed even when the energy does not.`,
    `动量为什么守恒？不仅仅因为牛顿第三定律，而是因为空无一物的空间处处相同。能量为什么守恒？因为物理定律今天和明天一样。

埃米·诺特在 1918 年证明，系统拉格朗日量的每一个连续对称性都带来一个守恒量，并给出了它的写法。循环坐标是最简单的情形；她的定理适用于沿任何方向、任何坐标组合的移动。

这节课把对称性与它们保持的量对应起来，求沿倾斜对称方向的动量，并认识一个即使能量不守恒也保持不变的量。`,
  ),
  knowledgePoints: [noetherClassifyKP, diagonalKP, jacobiKP],
};

// The Lagrangian of a charged particle

/** canonicalCases are a particle, a field B in T, a position x in mm, and a velocity v_y in m/s. */
const particles = {
  e: ["an electron", "电子", -1.6e-19, 9.11e-31],
  p: ["a proton", "质子", 1.6e-19, 1.67e-27],
  a: ["an alpha particle", "α 粒子", 3.2e-19, 6.64e-27],
} as const;
type Particle = keyof typeof particles;

const canonicalCases: readonly (readonly [Particle, number, number, number])[] = [
  ["p", 0.5, 2, 1e5],
  ["p", 1, 5, -2e5],
  ["e", 0.01, 1, 1e6],
  ["e", 0.002, 3, -5e5],
  ["a", 0.8, 4, 3e5],
  ["a", 1.5, -2, 1e5],
  ["p", 2, -1, 5e5],
  ["e", 0.05, 0.5, 2e6],
  ["p", 0.2, 10, 0],
  ["e", 0.1, -0.2, 0],
  ["a", 0.5, 6, -4e5],
  ["p", 1.2, 3, 3e5],
];

const canonicalKP = quantityKP(
  "canonical-momentum-of-a-charge",
  t("The canonical momentum of a charge", "电荷的正则动量"),
  t(
    `The Lorentz force depends on velocity, so it has no ordinary potential energy. It still follows from a Lagrangian:

$$L = \\frac{1}{2}mv^{2} - q\\phi + q\\,\\mathbf{v}\\cdot\\mathbf{A},$$

where $\\phi$ is the electric potential and $\\mathbf{A}$ the vector potential, with $\\mathbf{B} = \\nabla \\times \\mathbf{A}$. Lagrange's equations give exactly $m\\dot{\\mathbf{v}} = q(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B})$. The **canonical momentum** is then

$$\\mathbf{p} = \\frac{\\partial L}{\\partial \\mathbf{v}} = m\\mathbf{v} + q\\mathbf{A}.$$

For a uniform field $B$ along $z$, one choice is $\\mathbf{A} = (0, Bx, 0)$, so $p_y = mv_y + qBx$.

> **Watch out.** The charge's sign matters: for an electron $q = -e$, and $qBx$ can cancel or add to $mv_y$.`,
    `洛伦兹力依赖速度，所以没有普通的势能。但它仍可由一个拉格朗日量得到：

$$L = \\frac{1}{2}mv^{2} - q\\phi + q\\,\\mathbf{v}\\cdot\\mathbf{A},$$

其中 $\\phi$ 是电势，$\\mathbf{A}$ 是矢势，$\\mathbf{B} = \\nabla \\times \\mathbf{A}$。拉格朗日方程恰好给出 $m\\dot{\\mathbf{v}} = q(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B})$。于是**正则动量**为

$$\\mathbf{p} = \\frac{\\partial L}{\\partial \\mathbf{v}} = m\\mathbf{v} + q\\mathbf{A}.$$

对于沿 $z$ 的均匀磁场 $B$，可选 $\\mathbf{A} = (0, Bx, 0)$，于是 $p_y = mv_y + qBx$。

> **注意。** 电荷的符号很重要：电子 $q = -e$，$qBx$ 可能与 $mv_y$ 相消，也可能相加。`,
  ),
  canonicalCases,
  ([pk, B, xmm, vy]) => {
    const [en, zh, q, m] = particles[pk];
    const x = xmm / 1000;
    const py = m * vy + q * B * x;
    return {
      prompt: t(
        `In a uniform magnetic field $${B}\\ \\mathrm{T}$ along $z$, described by $\\mathbf{A} = (0, Bx, 0)$, ${en} (charge $${sh(q, 2)}\\ \\mathrm{C}$, mass $${sh(m)}\\ \\mathrm{kg}$) is at $x = ${xmm}\\ \\mathrm{mm}$ with $v_y = ${sh(vy)}\\ \\mathrm{m/s}$. What is its canonical momentum $p_y$?`,
        `在沿 $z$ 的均匀磁场 $${B}\\ \\mathrm{T}$ 中，取 $\\mathbf{A} = (0, Bx, 0)$，${zh}（电荷 $${sh(q, 2)}\\ \\mathrm{C}$，质量 $${sh(m)}\\ \\mathrm{kg}$）位于 $x = ${xmm}\\ \\mathrm{mm}$，$v_y = ${sh(vy)}\\ \\mathrm{m/s}$。它的正则动量 $p_y$ 是多少？`,
      ),
      answer: py,
      unit: "kg·m/s",
      mistakes: [
        ...(vy !== 0 ? [miss(m * vy, "The canonical momentum adds qA to mv.", "正则动量要在 mv 上加 qA。")] : []),
        miss(m * vy - q * B * x, "p = mv + qA, with a plus sign.", "p = mv + qA，是加号。"),
        miss(m * vy + q * B * xmm, "Convert x from mm to m.", "x 要从 mm 换成 m。"),
      ],
      reason: t(
        `With $\\mathbf{A} = (0, Bx, 0)$, $p_y = mv_y + qA_y = mv_y + qBx$. The two terms are $mv_y = ${sh(m * vy)}$ and $qBx = ${sh(q)} \\times ${B} \\times ${sh(x)} = ${sh(q * B * x)}$, in $\\mathrm{kg \\cdot m/s}$.

$$p_y = ${qv(py, "kg·m/s")}.$$`,
        `由 $\\mathbf{A} = (0, Bx, 0)$，$p_y = mv_y + qA_y = mv_y + qBx$。两项分别为 $mv_y = ${sh(m * vy)}$，$qBx = ${sh(q)} \\times ${B} \\times ${sh(x)} = ${sh(q * B * x)}$，单位 $\\mathrm{kg \\cdot m/s}$。

$$p_y = ${qv(py, "kg·m/s")}.$$`,
      ),
      check: t(
        `$L$ does not depend on $y$, so this $p_y$ stays fixed as the charge circles, though $mv_y$ alone changes. ✓`,
        `$L$ 不依赖 $y$，所以电荷做圆周运动时这个 $p_y$ 保持不变，尽管 $mv_y$ 本身在变。✓`,
      ),
    };
  },
);

/** gyroCases are a particle, B in T, a starting v_y in m/s, and a displacement Δx in mm. */
const gyroCases: readonly (readonly [Particle, number, number, number])[] = [
  ["p", 0.5, 1e5, 1],
  ["p", 1, 2e5, -1.5],
  ["e", 0.001, 1e6, 2],
  ["e", 0.0005, -5e5, -3],
  ["a", 1, 3e5, 2],
  ["a", 0.5, -1e5, -1],
  ["p", 0.2, 0, 2],
  ["e", 0.002, 0, -1],
  ["p", 2, 4e5, 0.5],
  ["a", 2, 0, 1],
  ["e", 0.01, 2e6, 0.5],
  ["p", 0.1, -5e4, -3],
];

const gyroKP = quantityKP(
  "velocity-from-the-conserved-canonical-momentum",
  t("Velocity from the conserved canonical momentum", "由守恒的正则动量求速度"),
  t(
    `In a uniform field $B$ along $z$ with $\\mathbf{A} = (0, Bx, 0)$, the Lagrangian has no $y$ in it, so $p_y = mv_y + qBx$ is conserved. Whenever the charge moves across the field by $\\Delta x$, its $v_y$ must change by

$$\\Delta v_y = -\\frac{qB}{m}\\Delta x = -\\omega_c\\,\\Delta x,\\qquad \\omega_c = \\frac{qB}{m}.$$

This is the circling motion seen from one coordinate, with no need to solve the equations of motion.

> **Watch out.** Use the signed charge: the change in $v_y$ has opposite signs for an electron and a proton moving the same way.`,
    `在沿 $z$ 的均匀磁场 $B$ 中取 $\\mathbf{A} = (0, Bx, 0)$，拉格朗日量不含 $y$，所以 $p_y = mv_y + qBx$ 守恒。电荷每横越磁场移动 $\\Delta x$，它的 $v_y$ 就必须改变

$$\\Delta v_y = -\\frac{qB}{m}\\Delta x = -\\omega_c\\,\\Delta x,\\qquad \\omega_c = \\frac{qB}{m}.$$

这就是从一个坐标看到的圆周运动，无需求解运动方程。

> **注意。** 要用带符号的电荷：电子和质子朝同一方向移动时，$v_y$ 的变化符号相反。`,
  ),
  gyroCases,
  ([pk, B, vy0, dxmm]) => {
    const [en, zh, q, m] = particles[pk];
    const dx = dxmm / 1000;
    const vy = vy0 - ((q * B) / m) * dx;
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} (charge $${sh(q, 2)}\\ \\mathrm{C}$, mass $${sh(m)}\\ \\mathrm{kg}$) moves in the $xy$ plane in a uniform field $${B}\\ \\mathrm{T}$ along $z$. It has $v_y = ${sh(vy0)}\\ \\mathrm{m/s}$ at one moment; later its $x$ coordinate has changed by $${dxmm}\\ \\mathrm{mm}$. Using the conserved canonical momentum $p_y$, what is $v_y$ then?`,
        `${zh}（电荷 $${sh(q, 2)}\\ \\mathrm{C}$，质量 $${sh(m)}\\ \\mathrm{kg}$）在沿 $z$ 的均匀磁场 $${B}\\ \\mathrm{T}$ 中于 $xy$ 平面内运动。某时刻 $v_y = ${sh(vy0)}\\ \\mathrm{m/s}$；后来它的 $x$ 坐标改变了 $${dxmm}\\ \\mathrm{mm}$。利用守恒的正则动量 $p_y$，此时 $v_y$ 是多少？`,
      ),
      answer: vy,
      unit: "m/s",
      mistakes: [
        miss(
          vy0 + ((q * B) / m) * dx,
          "From mv_y + qBx = constant, v_y falls by (qB/m)Δx: watch the sign.",
          "由 mv_y + qBx = 常量，v_y 减少 (qB/m)Δx：注意符号。",
        ),
        miss(vy0 - ((q * B) / m) * dxmm, "Convert Δx from mm to m.", "Δx 要从 mm 换成 m。"),
        ...(vy0 !== 0
          ? [miss(vy0, "v_y changes; it is p_y = mv_y + qBx that stays fixed.", "v_y 会变；保持不变的是 p_y = mv_y + qBx。")]
          : []),
      ],
      reason: t(
        `Conserving $p_y = mv_y + qBx$ gives $\\Delta v_y = -\\frac{qB}{m}\\Delta x$. Here $\\frac{qB}{m} = \\frac{${sh(q, 2)} \\times ${B}}{${sh(m)}} \\approx ${sh((q * B) / m)}\\ \\mathrm{s^{-1}}$, so $\\Delta v_y \\approx ${sh(-((q * B) / m) * dx)}\\ \\mathrm{m/s}$.

$$v_y = ${sh(vy0)} + (${sh(-((q * B) / m) * dx)}) \\approx ${qv(vy, "m/s")}.$$`,
        `由 $p_y = mv_y + qBx$ 守恒得 $\\Delta v_y = -\\frac{qB}{m}\\Delta x$。这里 $\\frac{qB}{m} = \\frac{${sh(q, 2)} \\times ${B}}{${sh(m)}} \\approx ${sh((q * B) / m)}\\ \\mathrm{s^{-1}}$，所以 $\\Delta v_y \\approx ${sh(-((q * B) / m) * dx)}\\ \\mathrm{m/s}$。

$$v_y = ${sh(vy0)} + (${sh(-((q * B) / m) * dx)}) \\approx ${qv(vy, "m/s")}.$$`,
      ),
      check: t(
        `The force $q\\mathbf{v} \\times \\mathbf{B}$ has $y$ component $-qv_xB$; integrating it over time gives $m\\Delta v_y = -qB\\,\\Delta x$, the same result. ✓`,
        `力 $q\\mathbf{v} \\times \\mathbf{B}$ 的 $y$ 分量是 $-qv_xB$；对时间积分得 $m\\Delta v_y = -qB\\,\\Delta x$，结果相同。✓`,
      ),
    };
  },
);

/** kickCases are a particle, a magnetic flux in mWb through a long solenoid, and the particle's distance from its axis in cm. */
const kickCases: readonly (readonly [Particle, number, number])[] = [
  ["e", 0.002, 5],
  ["e", 0.001, 2],
  ["e", 0.004, 10],
  ["p", 10, 3],
  ["p", 5, 1],
  ["a", 20, 4],
  ["e", 0.0005, 1],
  ["p", 50, 5],
  ["a", 8, 2],
  ["e", 0.003, 3],
  ["p", 1, 0.5],
  ["a", 30, 10],
];

const kickKP = quantityKP(
  "kick-from-a-collapsing-field",
  t("The kick from a collapsing field", "磁场消失时的冲击"),
  t(
    `Outside a long solenoid the magnetic field is zero, but the vector potential is not: it circles the axis with $A = \\frac{\\Phi}{2\\pi r}$, where $\\Phi$ is the flux inside. A charge at rest at distance $r$ has canonical momentum $p = m\\cdot 0 + qA$.

If the current is switched off, $A$ falls to zero. As long as the charge barely moves meanwhile, the symmetry about the axis keeps its canonical angular momentum $r(mv + qA)$ fixed, so it ends with

$$mv = qA = \\frac{q\\Phi}{2\\pi r},$$

along the circle. The push comes from the electric field induced by the changing flux.

> **Watch out.** Use the flux **inside** the solenoid, $\\Phi = BA_{\\text{coil}}$, and the charge's distance $r$ from the axis, outside the coil.`,
    `长螺线管外的磁场为零，但矢势不为零：它绕轴环行，$A = \\frac{\\Phi}{2\\pi r}$，$\\Phi$ 是管内的磁通量。在距离 $r$ 处静止的电荷，正则动量为 $p = m\\cdot 0 + qA$。

如果切断电流，$A$ 降为零。只要电荷在此期间几乎不动，绕轴的对称性使它的正则角动量 $r(mv + qA)$ 保持不变，于是它最终沿圆周获得

$$mv = qA = \\frac{q\\Phi}{2\\pi r}.$$

推动它的是变化的磁通产生的感应电场。

> **注意。** 要用螺线管**内部**的磁通量 $\\Phi = BA_{\\text{线圈}}$，以及电荷到轴的距离 $r$（在线圈外）。`,
  ),
  kickCases,
  ([pk, PhimWb, rcm]) => {
    const [en, zh, q, m] = particles[pk];
    const Phi = PhimWb / 1000;
    const r = rcm / 100;
    const v = (Math.abs(q) * Phi) / (2 * Math.PI * r * m);
    return {
      prompt: t(
        `${en[0]?.toUpperCase()}${en.slice(1)} (charge magnitude $${sh(Math.abs(q), 2)}\\ \\mathrm{C}$, mass $${sh(m)}\\ \\mathrm{kg}$) sits at rest $${rcm}\\ \\mathrm{cm}$ from the axis of a long solenoid carrying a magnetic flux of $${PhimWb}\\ \\mathrm{mWb}$. The current is switched off quickly. Using its conserved canonical momentum, how fast is it moving afterwards?`,
        `${zh}（电荷量 $${sh(Math.abs(q), 2)}\\ \\mathrm{C}$，质量 $${sh(m)}\\ \\mathrm{kg}$）静止在离长螺线管轴 $${rcm}\\ \\mathrm{cm}$ 处，管内磁通量为 $${PhimWb}\\ \\mathrm{mWb}$。电流被迅速切断。利用守恒的正则动量，此后它的速率是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss((Math.abs(q) * Phi) / (r * m), "A = Φ/(2πr): the flux spreads round the whole circle.", "A = Φ/(2πr)：磁通分布在整个圆周上。"),
        miss((Math.abs(q) * PhimWb) / (2 * Math.PI * r * m), "Convert mWb to Wb.", "要把 mWb 换成 Wb。"),
        miss((Math.abs(q) * Phi) / (2 * Math.PI * rcm * m), "Convert the distance to metres.", "距离要换成米。"),
      ],
      reason: t(
        `Before, $p = qA = \\frac{q\\Phi}{2\\pi r}$; after, $A = 0$ and $p = mv$. So

$$v = \\frac{q\\Phi}{2\\pi rm} = \\frac{${sh(Math.abs(q), 2)} \\times ${sh(Phi)}}{2\\pi \\times ${sh(r)} \\times ${sh(m)}} \\approx ${qv(v, "m/s")}.$$`,
        `之前 $p = qA = \\frac{q\\Phi}{2\\pi r}$；之后 $A = 0$，$p = mv$。所以

$$v = \\frac{q\\Phi}{2\\pi rm} = \\frac{${sh(Math.abs(q), 2)} \\times ${sh(Phi)}}{2\\pi \\times ${sh(r)} \\times ${sh(m)}} \\approx ${qv(v, "m/s")}.$$`,
      ),
      check: t(
        `Faraday's law gives the same: the induced field $E = \\frac{1}{2\\pi r}\\frac{d\\Phi}{dt}$ acting for the switching time gives an impulse $\\frac{q\\Phi}{2\\pi r}$. ✓`,
        `法拉第定律给出同样的结果：感应电场 $E = \\frac{1}{2\\pi r}\\frac{d\\Phi}{dt}$ 在切断期间作用，冲量为 $\\frac{q\\Phi}{2\\pi r}$。✓`,
      ),
    };
  },
);

/** lagrangianOfAChargedParticle teaches the canonical momentum mv + qA, its conservation in a uniform field, and the kick a charge receives when a solenoid's field collapses. */
export const lagrangianOfAChargedParticle: TopicDef = {
  id: "lagrangian-of-a-charged-particle",
  title: t("The Lagrangian of a Charged Particle", "带电粒子的拉格朗日量"),
  summary: t(
    "Write the Lagrangian ½mv² − qφ + qv·A of a charge, find its canonical momentum mv + qA, use its conservation in a uniform magnetic field, and find the kick a charge gets when a solenoid's field collapses.",
    "写出电荷的拉格朗日量 ½mv² − qφ + qv·A，求正则动量 mv + qA，利用它在均匀磁场中的守恒，求螺线管磁场消失时电荷受到的冲击。",
  ),
  strand: "mechanics",
  prerequisites: ["cyclic-coordinates-and-conserved-momenta", "lorentz-force"],
  encompasses: [],
  intro: t(
    `The magnetic force depends on how fast a charge moves, so it cannot come from a potential energy $U(\\mathbf{r})$. Does Lagrangian mechanics fail for electromagnetism?

It does not. Adding the term $q\\,\\mathbf{v}\\cdot\\mathbf{A}$, built from the vector potential, to the Lagrangian yields the full Lorentz force through Lagrange's equations. The price is that momentum gets a new meaning: the canonical momentum is $m\\mathbf{v} + q\\mathbf{A}$.

That canonical momentum, not $m\\mathbf{v}$, is what symmetry conserves. With it you can follow a circling charge from one coordinate, and explain how a charge outside a solenoid, where there is no magnetic field, is set moving when the current inside is cut.`,
    `磁力取决于电荷运动的快慢，所以它不可能来自势能 $U(\\mathbf{r})$。拉格朗日力学对电磁学失效了吗？

并没有。在拉格朗日量中加上由矢势构成的一项 $q\\,\\mathbf{v}\\cdot\\mathbf{A}$，拉格朗日方程就给出完整的洛伦兹力。代价是动量有了新含义：正则动量是 $m\\mathbf{v} + q\\mathbf{A}$。

对称性保持守恒的是正则动量，而不是 $m\\mathbf{v}$。利用它，可以只用一个坐标跟踪做圆周运动的电荷，还能解释螺线管外没有磁场的地方，电荷为什么会在管内电流被切断时运动起来。`,
  ),
  knowledgePoints: [canonicalKP, gyroKP, kickKP],
};

// Fourier series and periodic driving

/** Wave is the shape of a periodic force: a square wave between ±F₀, or a sawtooth rising steadily from −F₀ to +F₀. */
type Wave = "square" | "saw";
/** waveName names a wave shape in both languages. */
const waveName = { square: ["square wave", "方波"], saw: ["sawtooth wave", "锯齿波"] } as const;
/** harmonic gives the size of the n-th sine coefficient of a wave of height F₀. */
const harmonic = (w: Wave, F0: number, n: number): number =>
  w === "square" ? (n % 2 === 1 ? (4 * F0) / (n * Math.PI) : 0) : (2 * F0) / (n * Math.PI);

/** coefficientCases are a wave shape, its height F₀ in N, and the harmonic n asked for. */
const coefficientCases: readonly (readonly [Wave, number, number])[] = [
  ["square", 2, 1],
  ["square", 5, 3],
  ["square", 1.5, 5],
  ["square", 10, 7],
  ["square", 3, 1],
  ["square", 8, 9],
  ["saw", 2, 1],
  ["saw", 6, 2],
  ["saw", 4, 3],
  ["saw", 9, 4],
  ["saw", 1, 5],
  ["saw", 12, 6],
];

const coefficientKP = quantityKP(
  "fourier-coefficients-of-a-periodic-force",
  t("Fourier coefficients of a periodic force", "周期力的傅里叶系数"),
  t(
    `Any periodic force of period $\\tau$ can be written as a **Fourier series**, a sum of sines and cosines at the multiples $n\\omega$ of $\\omega = 2\\pi/\\tau$:

$$f(t) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}\\left[a_n\\cos n\\omega t + b_n\\sin n\\omega t\\right],\\qquad b_n = \\frac{2}{\\tau}\\int_{0}^{\\tau} f(t)\\sin n\\omega t\\,dt.$$

Two standard results, for an odd force of height $F_0$:

- a **square wave**, $+F_0$ for half the period and $-F_0$ for the other half: $b_n = \\frac{4F_0}{n\\pi}$ for odd $n$, and $0$ for even $n$;
- a **sawtooth**, rising steadily from $-F_0$ to $+F_0$ over each period: $|b_n| = \\frac{2F_0}{n\\pi}$ for every $n$, with alternating signs.

> **Watch out.** A square wave has **no even harmonics**, and its fundamental is $\\frac{4}{\\pi}F_0$, larger than $F_0$ itself.`,
    `任何周期为 $\\tau$ 的周期力都可以写成**傅里叶级数**，即频率为 $\\omega = 2\\pi/\\tau$ 的整数倍 $n\\omega$ 的正弦和余弦之和：

$$f(t) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}\\left[a_n\\cos n\\omega t + b_n\\sin n\\omega t\\right],\\qquad b_n = \\frac{2}{\\tau}\\int_{0}^{\\tau} f(t)\\sin n\\omega t\\,dt.$$

对于高度为 $F_0$ 的奇函数力，有两个标准结果：

- **方波**，半个周期为 $+F_0$，另半个周期为 $-F_0$：奇数 $n$ 时 $b_n = \\frac{4F_0}{n\\pi}$，偶数 $n$ 时为 $0$；
- **锯齿波**，每个周期内从 $-F_0$ 匀速升到 $+F_0$：对每个 $n$，$|b_n| = \\frac{2F_0}{n\\pi}$，符号交替。

> **注意。** 方波**没有偶次谐波**，而它的基波幅值是 $\\frac{4}{\\pi}F_0$，比 $F_0$ 本身还大。`,
  ),
  coefficientCases,
  ([w, F0, n]) => {
    const b = harmonic(w, F0, n);
    const [en, zh] = waveName[w];
    const factor = w === "square" ? 4 : 2;
    return {
      prompt: t(
        `A periodic force is a ${en} of height $F_0 = ${F0}\\ \\mathrm{N}$${w === "square" ? ", switching between $+F_0$ and $-F_0$" : ", rising steadily from $-F_0$ to $+F_0$ in each period"}. What is the amplitude $|b_{${n}}|$ of its harmonic $n = ${n}$?`,
        `一个周期力是高度 $F_0 = ${F0}\\ \\mathrm{N}$ 的${zh}${w === "square" ? "，在 $+F_0$ 与 $-F_0$ 之间切换" : "，每个周期内从 $-F_0$ 匀速升到 $+F_0$"}。它的第 $n = ${n}$ 次谐波的幅值 $|b_{${n}}|$ 是多少？`,
      ),
      answer: b,
      unit: "N",
      mistakes: [
        miss((factor * F0) / Math.PI, "Divide by n: the harmonics shrink as 1/n.", "要除以 n：谐波按 1/n 减小。"),
        miss(
          ((6 - factor) * F0) / (n * Math.PI),
          w === "square" ? "For a square wave the factor is 4/(nπ)." : "For a sawtooth the factor is 2/(nπ).",
          w === "square" ? "方波的因子是 4/(nπ)。" : "锯齿波的因子是 2/(nπ)。",
        ),
        miss(F0 / n, "The integral brings in a factor 1/π.", "积分会带来因子 1/π。"),
      ],
      reason: t(
        `For a ${en}, $|b_n| = \\frac{${factor}F_0}{n\\pi}$${w === "square" ? " for odd $n$" : ""}. With $n = ${n}$:

$$|b_{${n}}| = \\frac{${factor} \\times ${F0}}{${n}\\pi} \\approx ${qv(b, "N")}.$$`,
        `对于${zh}，$|b_n| = \\frac{${factor}F_0}{n\\pi}$${w === "square" ? "（$n$ 为奇数）" : ""}。取 $n = ${n}$：

$$|b_{${n}}| = \\frac{${factor} \\times ${F0}}{${n}\\pi} \\approx ${qv(b, "N")}.$$`,
      ),
      check: t(
        `The harmonics fall off as $1/n$, so harmonic ${n} is $1/${n}$ of the fundamental $${qv(harmonic(w, F0, 1), "N")}$. ✓`,
        `谐波按 $1/n$ 减小，所以第 ${n} 次谐波是基波 $${qv(harmonic(w, F0, 1), "N")}$ 的 $1/${n}$。✓`,
      ),
    };
  },
);

/** responseCases are a mass in kg, a spring constant in N/m, a damping constant β in s⁻¹, a square wave's height in N, its angular frequency in rad/s, and the odd harmonic asked for. */
const responseCases: readonly (readonly [number, number, number, number, number, number])[] = [
  [0.5, 200, 1, 2, 6.5, 3],
  [0.5, 200, 1, 2, 6.5, 1],
  [1, 100, 0.5, 5, 2, 5],
  [1, 100, 0.5, 5, 2, 1],
  [0.2, 80, 2, 1, 4, 5],
  [2, 450, 1, 10, 5, 3],
  [0.1, 160, 4, 0.5, 13, 3],
  [0.4, 100, 0.8, 3, 3, 5],
  [0.25, 64, 1.5, 1, 16, 1],
  [1, 400, 2, 4, 7, 3],
  [0.5, 50, 0.4, 2, 2, 5],
  [3, 300, 1, 6, 3.5, 3],
];

const responseKP = quantityKP(
  "response-to-each-harmonic",
  t("The response to each harmonic", "对每个谐波的响应"),
  t(
    `The equation of a damped oscillator, $\\ddot x + 2\\beta\\dot x + \\omega_0^{2}x = f(t)/m$, is linear. So if the force is a sum of harmonics, the steady motion is the sum of the responses to each one. The harmonic $b_n\\sin n\\omega t$ alone gives an oscillation of amplitude

$$A_n = \\frac{b_n/m}{\\sqrt{\\left(\\omega_0^{2} - n^{2}\\omega^{2}\\right)^{2} + 4\\beta^{2}n^{2}\\omega^{2}}}.$$

A harmonic whose frequency $n\\omega$ lies close to $\\omega_0$ is picked out and amplified, even if it is a small part of the force.

> **Watch out.** Use the harmonic's own frequency $n\\omega$ in the denominator, and its own size $b_n$, not $F_0$, on top.`,
    `阻尼振子的方程 $\\ddot x + 2\\beta\\dot x + \\omega_0^{2}x = f(t)/m$ 是线性的。所以如果力是若干谐波之和，稳态运动就是对每个谐波响应之和。单独一个谐波 $b_n\\sin n\\omega t$ 产生的振动振幅为

$$A_n = \\frac{b_n/m}{\\sqrt{\\left(\\omega_0^{2} - n^{2}\\omega^{2}\\right)^{2} + 4\\beta^{2}n^{2}\\omega^{2}}}.$$

频率 $n\\omega$ 接近 $\\omega_0$ 的谐波会被挑出并放大，即使它只占力的一小部分。

> **注意。** 分母中要用这个谐波自己的频率 $n\\omega$，分子中用它自己的大小 $b_n$，而不是 $F_0$。`,
  ),
  responseCases,
  ([m, k, beta, F0, w, n]) => {
    const w0sq = k / m;
    const amp = (b: number, om: number) => b / m / Math.sqrt((w0sq - om * om) ** 2 + 4 * beta * beta * om * om);
    const bn = harmonic("square", F0, n);
    const A = amp(bn, n * w);
    return {
      prompt: t(
        `A mass of $${m}\\ \\mathrm{kg}$ on a spring of $${k}\\ \\mathrm{N/m}$, with damping constant $\\beta = ${beta}\\ \\mathrm{s^{-1}}$, is driven by a square-wave force switching between $\\pm${F0}\\ \\mathrm{N}$ at angular frequency $\\omega = ${w}\\ \\mathrm{rad/s}$. What is the amplitude of the steady oscillation at the harmonic $n = ${n}$?`,
        `质量 $${m}\\ \\mathrm{kg}$ 的物体挂在 $${k}\\ \\mathrm{N/m}$ 的弹簧上，阻尼常数 $\\beta = ${beta}\\ \\mathrm{s^{-1}}$，受到在 $\\pm${F0}\\ \\mathrm{N}$ 之间切换、角频率 $\\omega = ${w}\\ \\mathrm{rad/s}$ 的方波力驱动。第 $n = ${n}$ 次谐波处稳态振动的振幅是多少？`,
      ),
      answer: A * 100,
      unit: "cm",
      mistakes: [
        miss(amp(F0, n * w) * 100, "The harmonic's size is b_n = 4F₀/(nπ), not F₀.", "谐波的大小是 b_n = 4F₀/(nπ)，不是 F₀。"),
        ...(n > 1 ? [miss(amp(bn, w) * 100, "Use the harmonic's frequency nω in the denominator.", "分母中要用谐波的频率 nω。")] : []),
        miss(amp((4 * F0) / Math.PI, n * w) * 100, "Divide the fundamental 4F₀/π by n to get b_n.", "基波 4F₀/π 要除以 n 才得到 b_n。"),
      ],
      reason: t(
        `Here $\\omega_0^{2} = k/m = ${sh(w0sq)}\\ \\mathrm{s^{-2}}$, $n\\omega = ${sh(n * w)}\\ \\mathrm{rad/s}$ and $b_{${n}} = \\frac{4 \\times ${F0}}{${n}\\pi} \\approx ${sh(bn)}\\ \\mathrm{N}$.

$$A_{${n}} = \\frac{${sh(bn)}/${m}}{\\sqrt{(${sh(w0sq)} - ${sh(n * n * w * w)})^{2} + 4 \\times ${beta}^{2} \\times ${sh(n * n * w * w)}}} \\approx ${qv(A, "m")} = ${qv(A * 100, "cm")}.$$`,
        `这里 $\\omega_0^{2} = k/m = ${sh(w0sq)}\\ \\mathrm{s^{-2}}$，$n\\omega = ${sh(n * w)}\\ \\mathrm{rad/s}$，$b_{${n}} = \\frac{4 \\times ${F0}}{${n}\\pi} \\approx ${sh(bn)}\\ \\mathrm{N}$。

$$A_{${n}} = \\frac{${sh(bn)}/${m}}{\\sqrt{(${sh(w0sq)} - ${sh(n * n * w * w)})^{2} + 4 \\times ${beta}^{2} \\times ${sh(n * n * w * w)}}} \\approx ${qv(A, "m")} = ${qv(A * 100, "cm")}.$$`,
      ),
      check: t(
        `The natural frequency is $\\omega_0 = ${sh(Math.sqrt(w0sq))}\\ \\mathrm{rad/s}$; this harmonic, at $${sh(n * w)}\\ \\mathrm{rad/s}$, is ${Math.abs(n * w - Math.sqrt(w0sq)) < 0.15 * Math.sqrt(w0sq) ? "near it, so it is strongly amplified" : "away from it, so it is not much amplified"}. ✓`,
        `固有频率 $\\omega_0 = ${sh(Math.sqrt(w0sq))}\\ \\mathrm{rad/s}$；这个谐波在 $${sh(n * w)}\\ \\mathrm{rad/s}$，${Math.abs(n * w - Math.sqrt(w0sq)) < 0.15 * Math.sqrt(w0sq) ? "离它很近，所以被强烈放大" : "离它较远，所以放大不多"}。✓`,
      ),
    };
  },
);

/** resonanceCases are a wave shape, an oscillator's natural frequency in Hz, and which resonant drive frequency is asked for, counting down from the highest. */
const resonanceCases: readonly (readonly [Wave, number, number])[] = [
  ["square", 12, 2],
  ["square", 30, 3],
  ["square", 4.5, 2],
  ["square", 21, 4],
  ["square", 50, 2],
  ["square", 9, 3],
  ["saw", 12, 2],
  ["saw", 30, 3],
  ["saw", 8, 4],
  ["saw", 15, 2],
  ["saw", 40, 5],
  ["saw", 6, 3],
];

const ordinal = ["first", "second", "third", "fourth", "fifth"] as const;
const ordinalZh = ["第一", "第二", "第三", "第四", "第五"] as const;

const resonanceKP = quantityKP(
  "resonance-with-a-harmonic",
  t("Resonance with a harmonic", "与谐波共振"),
  t(
    `A lightly damped oscillator of natural frequency $f_0$ responds strongly whenever **any** harmonic of the drive matches $f_0$. A periodic force of frequency $f$ has harmonics at $nf$, so resonance happens at

$$f = \\frac{f_0}{n}$$

for every $n$ the force actually contains. A sawtooth contains every $n$, so it resonates at $f_0, \\frac{f_0}{2}, \\frac{f_0}{3}, \\dots$ A square wave contains only odd $n$, so it resonates at $f_0, \\frac{f_0}{3}, \\frac{f_0}{5}, \\dots$, and not at $\\frac{f_0}{2}$. Pushing a swing once every second cycle works for the same reason.

> **Watch out.** Resonance at a drive **below** $f_0$ comes from a higher harmonic; a drive above $f_0$ has no harmonic that can match.`,
    `固有频率为 $f_0$ 的弱阻尼振子，只要驱动力的**任何**一个谐波与 $f_0$ 相符，就会强烈响应。频率为 $f$ 的周期力，其谐波在 $nf$，所以共振发生在

$$f = \\frac{f_0}{n}$$

处，$n$ 取力中实际含有的每一个值。锯齿波含有每个 $n$，所以在 $f_0, \\frac{f_0}{2}, \\frac{f_0}{3}, \\dots$ 共振。方波只含奇数 $n$，所以在 $f_0, \\frac{f_0}{3}, \\frac{f_0}{5}, \\dots$ 共振，而不在 $\\frac{f_0}{2}$。每隔一个周期推一次秋千也能荡高，道理相同。

> **注意。** 驱动频率**低于** $f_0$ 时的共振来自较高的谐波；驱动频率高于 $f_0$ 时，没有哪个谐波能与之相符。`,
  ),
  resonanceCases,
  ([w, f0, k]) => {
    const n = w === "square" ? 2 * k - 1 : k;
    const f = f0 / n;
    const [en, zh] = waveName[w];
    return {
      prompt: t(
        `A lightly damped oscillator has natural frequency $${f0}\\ \\mathrm{Hz}$. It is driven by a ${en}. Listing the drive frequencies that make it resonate from the highest down, what is the ${ordinal[k - 1]}?`,
        `一个弱阻尼振子的固有频率为 $${f0}\\ \\mathrm{Hz}$，受${zh}驱动。把使它共振的驱动频率从高到低排列，${ordinalZh[k - 1]}个是多少？`,
      ),
      answer: f,
      unit: "Hz",
      mistakes: [
        miss(
          w === "square" ? f0 / k : f0 / (2 * k - 1),
          w === "square" ? "A square wave has no even harmonics." : "A sawtooth has even harmonics too.",
          w === "square" ? "方波没有偶次谐波。" : "锯齿波也有偶次谐波。",
        ),
        miss(
          f0 * n,
          "Resonance needs a harmonic nf equal to f₀, so f = f₀/n, below f₀.",
          "共振要求谐波 nf 等于 f₀，所以 f = f₀/n，低于 f₀。",
        ),
        miss(
          w === "square" ? f0 / (n + 2) : f0 / (n + 1),
          "The highest resonant drive is f₀ itself, with n = 1; count from there.",
          "最高的共振驱动频率就是 f₀ 本身，对应 n = 1；从它数起。",
        ),
      ],
      reason: t(
        `A ${en} has harmonics at $nf$ with ${w === "square" ? "$n = 1, 3, 5, \\dots$" : "$n = 1, 2, 3, \\dots$"}. The ${ordinal[k - 1]} of these is $n = ${n}$, which resonates when $${n}f = f_0$:

$$f = \\frac{${f0}}{${n}} \\approx ${qv(f, "Hz")}.$$`,
        `${zh}的谐波在 $nf$，${w === "square" ? "$n = 1, 3, 5, \\dots$" : "$n = 1, 2, 3, \\dots$"}。其中${ordinalZh[k - 1]}个是 $n = ${n}$，当 $${n}f = f_0$ 时共振：

$$f = \\frac{${f0}}{${n}} \\approx ${qv(f, "Hz")}.$$`,
      ),
      check: t(
        `Its harmonic ${n} is at $${n} \\times ${sh(f)} = ${f0}\\ \\mathrm{Hz}$, exactly the natural frequency. ✓`,
        `它的第 ${n} 次谐波在 $${n} \\times ${sh(f)} = ${f0}\\ \\mathrm{Hz}$，正是固有频率。✓`,
      ),
    };
  },
);

/** fourierSeriesAndPeriodicDriving teaches the Fourier coefficients of square and sawtooth forces, the response to each harmonic, and resonance at fractions of the natural frequency. */
export const fourierSeriesAndPeriodicDriving: TopicDef = {
  id: "fourier-series-and-periodic-driving",
  title: t("Fourier Series and Periodic Driving", "傅里叶级数与周期驱动"),
  summary: t(
    "Find the Fourier coefficients 4F₀/(nπ) of a square wave and 2F₀/(nπ) of a sawtooth, add up the responses of a damped oscillator to each harmonic, and find the drive frequencies f₀/n that resonate.",
    "求方波的傅里叶系数 4F₀/(nπ) 和锯齿波的 2F₀/(nπ)，叠加阻尼振子对每个谐波的响应，求引起共振的驱动频率 f₀/n。",
  ),
  strand: "mechanics",
  prerequisites: ["driven-oscillations"],
  encompasses: [],
  intro: t(
    `A child on a swing can be pushed once each cycle, or once every two or three cycles, and still swing higher. Real driving forces are rarely pure sines: a piston kicks, a motor jerks, a square wave switches.

Fourier showed that any periodic force is a sum of sines at whole multiples of its frequency. Since a damped oscillator obeys a linear equation, its response to the whole force is the sum of its responses to each sine.

So the theory of sinusoidal driving covers every periodic force. In this lesson you find the harmonics of square and sawtooth forces, work out how strongly an oscillator answers each one, and find every drive frequency that makes it resonate.`,
    `荡秋千的孩子可以每个周期推一次，也可以每两三个周期推一次，同样越荡越高。实际的驱动力很少是纯正弦：活塞会猛推，电机会抖动，方波会突然切换。

傅里叶指出，任何周期力都是频率为其整数倍的正弦之和。阻尼振子服从线性方程，所以它对整个力的响应就是对每个正弦响应之和。

于是正弦驱动的理论覆盖了所有周期力。这节课求方波和锯齿波力的谐波，算出振子对每个谐波响应的强弱，并找出使它共振的每个驱动频率。`,
  ),
  knowledgePoints: [coefficientKP, responseKP, resonanceKP],
};

// Two-dimensional oscillators

/** isoCases are a mass in kg, a spring constant in N/m, a starting displacement along x in cm, and a starting velocity along y in m/s. */
const isoCases: readonly (readonly [number, number, number, number])[] = [
  [0.5, 50, 10, 0.5],
  [0.5, 50, 10, 2],
  [1, 100, 5, 1],
  [0.2, 20, 8, 0.3],
  [2, 50, 20, 0.5],
  [0.1, 40, 4, 1.2],
  [0.4, 160, 6, 2],
  [1, 25, 30, 0.6],
  [0.25, 100, 3, 0.8],
  [0.5, 200, 12, 1],
  [3, 75, 15, 1.5],
  [0.8, 20, 25, 1],
];

const isoKP = quantityKP(
  "isotropic-oscillator-orbits",
  t("Orbits of an isotropic oscillator", "各向同性振子的轨道"),
  t(
    `A mass held by a force $\\mathbf{F} = -k\\mathbf{r}$, the same in every direction, is an **isotropic oscillator**. Each coordinate moves on its own at the same angular frequency $\\omega = \\sqrt{k/m}$:

$$x = A_x\\cos(\\omega t - \\delta_x),\\qquad y = A_y\\cos(\\omega t - \\delta_y).$$

The path is an **ellipse centred on the origin**, closed after one period $2\\pi/\\omega$ whatever its shape. Started at $(x_0, 0)$ with velocity $(0, v_0)$, the mass traces an ellipse with semi-axes $x_0$ along $x$ and $v_0/\\omega$ along $y$; it is a circle when they are equal.

> **Watch out.** The centre of the ellipse is the centre of force; unlike a planet's orbit, it has no focus there.`,
    `受各个方向相同的力 $\\mathbf{F} = -k\\mathbf{r}$ 作用的物体是**各向同性振子**。每个坐标各自以相同的角频率 $\\omega = \\sqrt{k/m}$ 运动：

$$x = A_x\\cos(\\omega t - \\delta_x),\\qquad y = A_y\\cos(\\omega t - \\delta_y).$$

轨迹是**以原点为中心的椭圆**，无论形状如何，经过一个周期 $2\\pi/\\omega$ 就闭合。从 $(x_0, 0)$ 以速度 $(0, v_0)$ 出发，物体画出的椭圆沿 $x$ 的半轴为 $x_0$，沿 $y$ 的半轴为 $v_0/\\omega$；两者相等时就是圆。

> **注意。** 椭圆的中心就是力心；与行星轨道不同，力心不在焦点上。`,
  ),
  isoCases,
  ([m, k, x0, v0]) => {
    const w = Math.sqrt(k / m);
    const b = (v0 / w) * 100;
    const far = Math.max(x0, b);
    return {
      prompt: t(
        `A $${m}\\ \\mathrm{kg}$ puck on a frictionless table is held by springs that give a force $-k\\mathbf{r}$ with $k = ${k}\\ \\mathrm{N/m}$. It is pulled $${x0}\\ \\mathrm{cm}$ along $x$ and launched along $y$ at $${v0}\\ \\mathrm{m/s}$. What is its greatest distance from the centre during the motion?`,
        `光滑桌面上 $${m}\\ \\mathrm{kg}$ 的冰球被弹簧束缚，受力 $-k\\mathbf{r}$，$k = ${k}\\ \\mathrm{N/m}$。把它沿 $x$ 拉开 $${x0}\\ \\mathrm{cm}$，再沿 $y$ 以 $${v0}\\ \\mathrm{m/s}$ 发射。运动中它离中心的最大距离是多少？`,
      ),
      answer: far,
      unit: "cm",
      mistakes: [
        miss(
          Math.min(x0, b),
          "That is the shorter semi-axis; the greatest distance is the longer one.",
          "那是较短的半轴；最大距离是较长的半轴。",
        ),
        miss(
          Math.sqrt(x0 * x0 + b * b),
          "The two semi-axes are reached at different times, so they do not add like a vector.",
          "两个半轴在不同时刻达到，不能像矢量那样相加。",
        ),
        miss(v0 * w * 100, "The semi-axis along y is v₀/ω, not v₀ω.", "沿 y 的半轴是 v₀/ω，不是 v₀ω。"),
      ],
      reason: t(
        `$\\omega = \\sqrt{${k}/${m}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$. The motion is $x = x_0\\cos\\omega t$, $y = \\frac{v_0}{\\omega}\\sin\\omega t$, an ellipse with semi-axes $${x0}\\ \\mathrm{cm}$ and $\\frac{v_0}{\\omega} = ${qv(b, "cm")}$.

The greatest distance from the centre is the longer semi-axis, $${qv(far, "cm")}$.`,
        `$\\omega = \\sqrt{${k}/${m}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$。运动为 $x = x_0\\cos\\omega t$，$y = \\frac{v_0}{\\omega}\\sin\\omega t$，是半轴为 $${x0}\\ \\mathrm{cm}$ 和 $\\frac{v_0}{\\omega} = ${qv(b, "cm")}$ 的椭圆。

离中心的最大距离是较长的半轴 $${qv(far, "cm")}$。`,
      ),
      check: t(
        `Energy agrees: at the end of the longer axis the puck ${far === x0 ? "is at its starting point" : "moves along $x$ at $\\omega x_0$"}, and $\\frac{1}{2}kx_0^{2} + \\frac{1}{2}mv_0^{2}$ is the same at both ends of the axes. ✓`,
        `能量相符：在长轴端点，冰球${far === x0 ? "正处于出发点" : "沿 $x$ 以 $\\omega x_0$ 运动"}，$\\frac{1}{2}kx_0^{2} + \\frac{1}{2}mv_0^{2}$ 在两轴端点处相同。✓`,
      ),
    };
  },
);

/** anisoCases are a mass in kg, the spring constant along x in N/m, and the whole numbers p and q with ω_y/ω_x = q/p in lowest terms. */
const anisoCases: readonly (readonly [number, number, number, number])[] = [
  [0.5, 20, 1, 2],
  [1, 9, 3, 2],
  [0.2, 16, 4, 3],
  [0.4, 25, 1, 3],
  [0.25, 36, 2, 3],
  [1, 100, 2, 1],
  [0.5, 64, 4, 5],
  [0.1, 4, 1, 4],
  [0.3, 27, 3, 1],
  [1.5, 75, 5, 3],
  [0.8, 32, 4, 1],
  [2, 50, 3, 4],
];

const anisoKP = quantityKP(
  "repeat-time-of-an-anisotropic-oscillator",
  t("When an anisotropic oscillator repeats", "各向异性振子何时重复"),
  t(
    `If the springs are stiffer along one axis, $F_x = -k_xx$ and $F_y = -k_yy$, the two coordinates oscillate at different frequencies $\\omega_x = \\sqrt{k_x/m}$ and $\\omega_y = \\sqrt{k_y/m}$. The path is a **Lissajous figure**.

When $\\omega_y/\\omega_x = q/p$, a ratio of whole numbers in lowest terms, the motion repeats once $x$ has made $p$ oscillations and $y$ has made $q$:

$$T = p\\,\\frac{2\\pi}{\\omega_x} = q\\,\\frac{2\\pi}{\\omega_y}.$$

If the ratio is irrational, the path never closes and in time fills a rectangle.

> **Watch out.** Frequencies go as the **square root** of the spring constants: $k_y = 4k_x$ gives $\\omega_y = 2\\omega_x$.`,
    `如果沿某一轴的弹簧更硬，$F_x = -k_xx$，$F_y = -k_yy$，两个坐标以不同的频率 $\\omega_x = \\sqrt{k_x/m}$ 和 $\\omega_y = \\sqrt{k_y/m}$ 振动。轨迹是**李萨如图形**。

当 $\\omega_y/\\omega_x = q/p$ 是既约的整数比时，$x$ 振动 $p$ 次、$y$ 振动 $q$ 次后运动重复：

$$T = p\\,\\frac{2\\pi}{\\omega_x} = q\\,\\frac{2\\pi}{\\omega_y}.$$

如果比值是无理数，轨迹永不闭合，久而久之会填满一个矩形。

> **注意。** 频率与劲度系数的**平方根**成正比：$k_y = 4k_x$ 给出 $\\omega_y = 2\\omega_x$。`,
  ),
  anisoCases,
  ([m, kx, p, q]) => {
    const ky = kx * (q / p) ** 2;
    const wx = Math.sqrt(kx / m);
    const Tx = (2 * Math.PI) / wx;
    const Ty = (Tx * p) / q;
    const T = p * Tx;
    return {
      prompt: t(
        `A $${m}\\ \\mathrm{kg}$ mass moves in a plane held by springs with $k_x = ${kx}\\ \\mathrm{N/m}$ and $k_y = ${sh(ky)}\\ \\mathrm{N/m}$. After how long does its path first repeat?`,
        `$${m}\\ \\mathrm{kg}$ 的物体在平面内运动，受弹簧束缚，$k_x = ${kx}\\ \\mathrm{N/m}$，$k_y = ${sh(ky)}\\ \\mathrm{N/m}$。经过多长时间它的轨迹首次重复？`,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        ...(p > 1
          ? [
              miss(
                Tx,
                "x alone repeats after T_x, but y must also be back where it started.",
                "x 单独经过 T_x 就重复，但 y 也必须回到起点。",
              ),
            ]
          : []),
        ...(q > 1
          ? [
              miss(
                Ty,
                "y alone repeats after T_y, but x must also be back where it started.",
                "y 单独经过 T_y 就重复，但 x 也必须回到起点。",
              ),
            ]
          : []),
        miss(
          q * Tx,
          "In the repeat time x makes p oscillations and y makes q; check which is which.",
          "在重复时间内 x 振动 p 次、y 振动 q 次；看清哪个是哪个。",
        ),
        miss((p * 2 * Math.PI * m) / kx, "ω = √(k/m): take the square root.", "ω = √(k/m)：要开平方。"),
      ],
      reason: t(
        `$\\omega_x = \\sqrt{${kx}/${m}} \\approx ${sh(wx)}\\ \\mathrm{rad/s}$ and $\\omega_y/\\omega_x = \\sqrt{k_y/k_x} = ${q}/${p}$, so $T_x = ${sh(Tx)}\\ \\mathrm{s}$ and $T_y = ${sh(Ty)}\\ \\mathrm{s}$.

The path repeats after $${p}$ oscillations of $x$ and $${q}$ of $y$: $T = ${p} \\times ${sh(Tx)} \\approx ${qv(T, "s")}$.`,
        `$\\omega_x = \\sqrt{${kx}/${m}} \\approx ${sh(wx)}\\ \\mathrm{rad/s}$，$\\omega_y/\\omega_x = \\sqrt{k_y/k_x} = ${q}/${p}$，所以 $T_x = ${sh(Tx)}\\ \\mathrm{s}$，$T_y = ${sh(Ty)}\\ \\mathrm{s}$。

$x$ 振动 $${p}$ 次、$y$ 振动 $${q}$ 次后轨迹重复：$T = ${p} \\times ${sh(Tx)} \\approx ${qv(T, "s")}$。`,
      ),
      check: t(
        `The same time is $${q}$ periods of $y$: $${q} \\times ${sh(Ty)} \\approx ${sh(q * Ty)}\\ \\mathrm{s}$. ✓`,
        `同样的时间是 $y$ 的 $${q}$ 个周期：$${q} \\times ${sh(Ty)} \\approx ${sh(q * Ty)}\\ \\mathrm{s}$。✓`,
      ),
    };
  },
);

const lissajousCats = {
  line: {
    name: t("A straight line segment", "一条线段"),
    not: t("The two coordinates are in step or exactly opposite, so the path is a line.", "两个坐标同相或恰好反相，所以轨迹是直线。"),
  },
  circle: {
    name: t("A circle", "一个圆"),
    not: t("Equal amplitudes a quarter cycle apart trace a circle.", "振幅相等、相差四分之一周期，画出的是圆。"),
  },
  ellipse: {
    name: t("An ellipse that is not a circle", "一个不是圆的椭圆"),
    not: t(
      "The phase difference is neither 0 nor 180°, and the path is not a circle, so it is an ellipse.",
      "相位差既不是 0 也不是 180°，轨迹又不是圆，所以是椭圆。",
    ),
  },
} as const;

const lissajousCases: readonly Case<keyof typeof lissajousCats>[] = [
  {
    q: t("$x = 3\\cos\\omega t$, $y = 5\\cos\\omega t$. What is the path?", "$x = 3\\cos\\omega t$，$y = 5\\cos\\omega t$。轨迹是什么？"),
    k: "line",
    reason: t("In step: $y = \\frac{5}{3}x$, a line.", "同相：$y = \\frac{5}{3}x$，直线。"),
  },
  {
    q: t(
      "$x = 4\\cos\\omega t$, $y = 4\\cos(\\omega t + \\pi)$. What is the path?",
      "$x = 4\\cos\\omega t$，$y = 4\\cos(\\omega t + \\pi)$。轨迹是什么？",
    ),
    k: "line",
    reason: t("Exactly opposite: $y = -x$.", "恰好反相：$y = -x$。"),
  },
  {
    q: t(
      "A mass on an isotropic spring is released from rest at $(3, 4)\\ \\mathrm{cm}$. What is its path?",
      "各向同性弹簧上的物体从 $(3, 4)\\ \\mathrm{cm}$ 处由静止释放。它的轨迹是什么？",
    ),
    k: "line",
    reason: t(
      "Released from rest, it oscillates back and forth through the centre along one line.",
      "由静止释放，它沿一条直线穿过中心来回振动。",
    ),
  },
  {
    q: t("$x = 2\\sin\\omega t$, $y = -6\\sin\\omega t$. What is the path?", "$x = 2\\sin\\omega t$，$y = -6\\sin\\omega t$。轨迹是什么？"),
    k: "line",
    reason: t("$y = -3x$ at every moment.", "每一时刻都有 $y = -3x$。"),
  },
  {
    q: t("$x = 5\\cos\\omega t$, $y = 5\\sin\\omega t$. What is the path?", "$x = 5\\cos\\omega t$，$y = 5\\sin\\omega t$。轨迹是什么？"),
    k: "circle",
    reason: t("$x^{2} + y^{2} = 25$.", "$x^{2} + y^{2} = 25$。"),
  },
  {
    q: t(
      "$x = 2\\cos\\omega t$, $y = 2\\cos(\\omega t - \\pi/2)$. What is the path?",
      "$x = 2\\cos\\omega t$，$y = 2\\cos(\\omega t - \\pi/2)$。轨迹是什么？",
    ),
    k: "circle",
    reason: t("Equal amplitudes a quarter cycle apart: $x^{2} + y^{2} = 4$.", "振幅相等、相差四分之一周期：$x^{2} + y^{2} = 4$。"),
  },
  {
    q: t(
      "A puck on an isotropic spring is pulled $10\\ \\mathrm{cm}$ out and launched sideways at $\\omega \\times 10\\ \\mathrm{cm}$. What is its path?",
      "各向同性弹簧上的冰球被拉出 $10\\ \\mathrm{cm}$，再以 $\\omega \\times 10\\ \\mathrm{cm}$ 的速率横向发射。它的轨迹是什么？",
    ),
    k: "circle",
    reason: t("Both semi-axes are $10\\ \\mathrm{cm}$.", "两个半轴都是 $10\\ \\mathrm{cm}$。"),
  },
  {
    q: t("$x = 3\\sin\\omega t$, $y = 3\\cos\\omega t$. What is the path?", "$x = 3\\sin\\omega t$，$y = 3\\cos\\omega t$。轨迹是什么？"),
    k: "circle",
    reason: t("$x^{2} + y^{2} = 9$, traced clockwise.", "$x^{2} + y^{2} = 9$，顺时针画出。"),
  },
  {
    q: t("$x = 3\\cos\\omega t$, $y = 5\\sin\\omega t$. What is the path?", "$x = 3\\cos\\omega t$，$y = 5\\sin\\omega t$。轨迹是什么？"),
    k: "ellipse",
    reason: t("$\\frac{x^{2}}{9} + \\frac{y^{2}}{25} = 1$, with unequal axes.", "$\\frac{x^{2}}{9} + \\frac{y^{2}}{25} = 1$，两轴不等。"),
  },
  {
    q: t(
      "$x = 4\\cos\\omega t$, $y = 4\\cos(\\omega t + \\pi/4)$. What is the path?",
      "$x = 4\\cos\\omega t$，$y = 4\\cos(\\omega t + \\pi/4)$。轨迹是什么？",
    ),
    k: "ellipse",
    reason: t("A phase difference of 45° gives a tilted ellipse.", "45° 的相位差给出一个倾斜的椭圆。"),
  },
  {
    q: t(
      "A puck on an isotropic spring is pulled $10\\ \\mathrm{cm}$ out and launched sideways at $\\omega \\times 4\\ \\mathrm{cm}$. What is its path?",
      "各向同性弹簧上的冰球被拉出 $10\\ \\mathrm{cm}$，再以 $\\omega \\times 4\\ \\mathrm{cm}$ 的速率横向发射。它的轨迹是什么？",
    ),
    k: "ellipse",
    reason: t(
      "The semi-axes are $10\\ \\mathrm{cm}$ and $4\\ \\mathrm{cm}$.",
      "两个半轴分别是 $10\\ \\mathrm{cm}$ 和 $4\\ \\mathrm{cm}$。",
    ),
  },
  {
    q: t(
      "$x = 2\\cos\\omega t$, $y = 2\\cos(\\omega t + 2\\pi/3)$. What is the path?",
      "$x = 2\\cos\\omega t$，$y = 2\\cos(\\omega t + 2\\pi/3)$。轨迹是什么？",
    ),
    k: "ellipse",
    reason: t(
      "120° is neither 0, 90° nor 180°, so even with equal amplitudes it is a tilted ellipse.",
      "120° 既不是 0、90° 也不是 180°，所以即使振幅相等也是倾斜的椭圆。",
    ),
  },
];

const lissajousKP: KnowledgePointDef = {
  id: "shapes-of-equal-frequency-orbits",
  title: t("Shapes of equal-frequency orbits", "等频率轨道的形状"),
  explanation: t(
    `With equal frequencies, $x = A\\cos\\omega t$ and $y = B\\cos(\\omega t + \\phi)$. The shape depends on the phase difference $\\phi$ and the amplitudes:

- $\\phi = 0$ or $\\pi$: the coordinates move in step or exactly opposite, and the path is a **straight line** through the centre;
- $\\phi = \\pm\\pi/2$ with $A = B$: a **circle**;
- anything else: an **ellipse**, upright when $\\phi = \\pm\\pi/2$, tilted otherwise.

Swapping $\\sin$ for $\\cos$ is a phase shift of $\\pi/2$.

> **Watch out.** Equal amplitudes alone do not make a circle: the phase difference must be a **quarter** cycle.`,
    `频率相同时，$x = A\\cos\\omega t$，$y = B\\cos(\\omega t + \\phi)$。形状取决于相位差 $\\phi$ 和振幅：

- $\\phi = 0$ 或 $\\pi$：两个坐标同相或恰好反相运动，轨迹是穿过中心的**直线**；
- $\\phi = \\pm\\pi/2$ 且 $A = B$：**圆**；
- 其他情形：**椭圆**，$\\phi = \\pm\\pi/2$ 时是正的，否则是倾斜的。

把 $\\cos$ 换成 $\\sin$ 相当于相位移动 $\\pi/2$。

> **注意。** 仅仅振幅相等不能构成圆：相位差还必须是**四分之一**周期。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      lissajousCats,
      lissajousCases,
      t("Find the phase difference between x and y, then compare the amplitudes.", "先求 x 与 y 的相位差，再比较振幅。"),
    ),
};

/** twoDimensionalOscillators teaches the elliptical orbits of an isotropic oscillator, when an anisotropic one repeats, and the shapes of equal-frequency orbits. */
export const twoDimensionalOscillators: TopicDef = {
  id: "two-dimensional-oscillators",
  title: t("Two-Dimensional Oscillators", "二维振子"),
  summary: t(
    "Find the elliptical orbit of an isotropic oscillator, the time after which an anisotropic oscillator's Lissajous path repeats, and tell a line, a circle and an ellipse apart from the phase difference.",
    "求各向同性振子的椭圆轨道，求各向异性振子的李萨如轨迹重复所需的时间，由相位差区分直线、圆和椭圆。",
  ),
  strand: "mechanics",
  prerequisites: ["shm-from-the-differential-equation"],
  encompasses: [],
  intro: t(
    `A ball hung on a string and pushed sideways does not swing back and forth along a line: it circles, or traces an ellipse. A puck held by springs on an air table does the same.

The reason is simple. Near equilibrium each direction is its own oscillator. If the restoring force is the same in every direction, both coordinates share one frequency, and the path is an ellipse centred on the equilibrium point.

If the springs differ, the frequencies differ, and the path becomes a Lissajous figure, closing only when the frequencies are in a ratio of whole numbers. In this lesson you find these orbits, how long they take to repeat, and what shape a given pair of motions makes.`,
    `把挂在线上的球侧向推一下，它不会沿直线来回摆，而是绕圈，或画出椭圆。气垫桌上被弹簧束缚的冰球也是如此。

原因很简单。在平衡位置附近，每个方向都是一个独立的振子。如果回复力在各个方向都相同，两个坐标的频率相同，轨迹就是以平衡点为中心的椭圆。

如果弹簧不同，频率也不同，轨迹就成为李萨如图形，只有当频率成整数比时才闭合。这节课求这些轨道、它们重复所需的时间，以及给定的一对运动构成什么形状。`,
  ),
  knowledgePoints: [isoKP, anisoKP, lissajousKP],
};

// Normal modes of a linear triatomic molecule

/** triCases are a system's names, the outer mass and the middle mass in kg, and the spring constant in N/m. */
const triCases: readonly (readonly [string, string, number, number, number])[] = [
  [
    "three carts on an air track, outer carts $0.2\\ \\mathrm{kg}$, middle cart $0.4\\ \\mathrm{kg}$",
    "气垫导轨上的三辆小车，外侧小车 $0.2\\ \\mathrm{kg}$，中间小车 $0.4\\ \\mathrm{kg}$",
    0.2,
    0.4,
    20,
  ],
  [
    "three carts on an air track, outer carts $0.5\\ \\mathrm{kg}$, middle cart $0.25\\ \\mathrm{kg}$",
    "气垫导轨上的三辆小车，外侧小车 $0.5\\ \\mathrm{kg}$，中间小车 $0.25\\ \\mathrm{kg}$",
    0.5,
    0.25,
    50,
  ],
  [
    "three gliders, outer $0.3\\ \\mathrm{kg}$ each, middle $0.6\\ \\mathrm{kg}$",
    "三个滑块，外侧各 $0.3\\ \\mathrm{kg}$，中间 $0.6\\ \\mathrm{kg}$",
    0.3,
    0.6,
    12,
  ],
  [
    "three gliders, outer $0.1\\ \\mathrm{kg}$ each, middle $1\\ \\mathrm{kg}$",
    "三个滑块，外侧各 $0.1\\ \\mathrm{kg}$，中间 $1\\ \\mathrm{kg}$",
    0.1,
    1,
    40,
  ],
  ["three equal carts of $0.4\\ \\mathrm{kg}$", "三辆 $0.4\\ \\mathrm{kg}$ 的相同小车", 0.4, 0.4, 25],
  [
    "three carts, outer $1\\ \\mathrm{kg}$ each, middle $0.2\\ \\mathrm{kg}$",
    "三辆小车，外侧各 $1\\ \\mathrm{kg}$，中间 $0.2\\ \\mathrm{kg}$",
    1,
    0.2,
    100,
  ],
  [
    "a model of carbon dioxide, O–C–O, with oxygen $2.66 \\times 10^{-26}\\ \\mathrm{kg}$ and carbon $1.99 \\times 10^{-26}\\ \\mathrm{kg}$",
    "二氧化碳 O–C–O 的模型，氧 $2.66 \\times 10^{-26}\\ \\mathrm{kg}$，碳 $1.99 \\times 10^{-26}\\ \\mathrm{kg}$",
    2.66e-26,
    1.99e-26,
    1680,
  ],
  [
    "a model of carbon disulfide, S–C–S, with sulfur $5.32 \\times 10^{-26}\\ \\mathrm{kg}$ and carbon $1.99 \\times 10^{-26}\\ \\mathrm{kg}$",
    "二硫化碳 S–C–S 的模型，硫 $5.32 \\times 10^{-26}\\ \\mathrm{kg}$，碳 $1.99 \\times 10^{-26}\\ \\mathrm{kg}$",
    5.32e-26,
    1.99e-26,
    750,
  ],
  [
    "a model of beryllium hydride, H–Be–H, with hydrogen $1.67 \\times 10^{-27}\\ \\mathrm{kg}$ and beryllium $1.50 \\times 10^{-26}\\ \\mathrm{kg}$",
    "氢化铍 H–Be–H 的模型，氢 $1.67 \\times 10^{-27}\\ \\mathrm{kg}$，铍 $1.50 \\times 10^{-26}\\ \\mathrm{kg}$",
    1.67e-27,
    1.5e-26,
    230,
  ],
  [
    "three gliders, outer $0.15\\ \\mathrm{kg}$ each, middle $0.05\\ \\mathrm{kg}$",
    "三个滑块，外侧各 $0.15\\ \\mathrm{kg}$，中间 $0.05\\ \\mathrm{kg}$",
    0.15,
    0.05,
    30,
  ],
  [
    "three carts, outer $0.8\\ \\mathrm{kg}$ each, middle $1.6\\ \\mathrm{kg}$",
    "三辆小车，外侧各 $0.8\\ \\mathrm{kg}$，中间 $1.6\\ \\mathrm{kg}$",
    0.8,
    1.6,
    80,
  ],
  [
    "three carts, outer $0.25\\ \\mathrm{kg}$ each, middle $0.5\\ \\mathrm{kg}$",
    "三辆小车，外侧各 $0.25\\ \\mathrm{kg}$，中间 $0.5\\ \\mathrm{kg}$",
    0.25,
    0.5,
    9,
  ],
];

const triatomicExplanation = (enExtra: string, zhExtra: string): Text =>
  t(
    `Three masses in a line, $m$–$M$–$m$, joined by two springs of constant $k$, model a linear molecule such as carbon dioxide or three carts on an air track. Three coordinates give three normal modes:

- $\\omega = 0$: all three move together; there is no restoring force;
- the **symmetric stretch**, the outer masses moving in and out together while the middle one stays still: $\\omega_1 = \\sqrt{k/m}$;
- the **antisymmetric stretch**, the outer masses moving together one way and the middle mass the other way: $\\omega_2 = \\sqrt{\\dfrac{k}{m}\\left(1 + \\dfrac{2m}{M}\\right)}$.

${enExtra}`,
    `直线上的三个质量 $m$–$M$–$m$ 由两根劲度系数为 $k$ 的弹簧相连，可以作为二氧化碳之类线形分子的模型，也可以是气垫导轨上的三辆小车。三个坐标给出三个简正模式：

- $\\omega = 0$：三者一起运动，没有回复力；
- **对称伸缩**，两个外侧质量一起向内和向外运动，中间质量不动：$\\omega_1 = \\sqrt{k/m}$；
- **反对称伸缩**，两个外侧质量一起朝一个方向运动，中间质量朝另一个方向运动：$\\omega_2 = \\sqrt{\\dfrac{k}{m}\\left(1 + \\dfrac{2m}{M}\\right)}$。

${zhExtra}`,
  );

/** antisymmetricExplanation recalls the three modes in prose and gives the antisymmetric frequency, listing them only once in the topic. */
const antisymmetricExplanation = (enExtra: string, zhExtra: string): Text =>
  t(
    `The three masses $m$–$M$–$m$ joined by two springs $k$ can move as a whole at $\\omega = 0$, or in the symmetric stretch at $\\omega_1 = \\sqrt{k/m}$ with the middle mass still. In the third mode, the **antisymmetric stretch**, the outer masses move together one way while the middle mass moves the other way, at

$$\\omega_2 = \\sqrt{\\frac{k}{m}\\left(1 + \\frac{2m}{M}\\right)}.$$

${enExtra}`,
    `由两根劲度系数为 $k$ 的弹簧相连的三个质量 $m$–$M$–$m$，可以整体以 $\\omega = 0$ 运动，也可以中间质量不动、以 $\\omega_1 = \\sqrt{k/m}$ 做对称伸缩。第三个模式是**反对称伸缩**：两个外侧质量一起朝一个方向运动，中间质量朝另一个方向运动，角频率为

$$\\omega_2 = \\sqrt{\\frac{k}{m}\\left(1 + \\frac{2m}{M}\\right)}.$$

${zhExtra}`,
  );

/** middleExplanation recalls the two stretches in prose before the centre-of-mass argument, listing the modes only once in the topic. */
const middleExplanation = (enExtra: string, zhExtra: string): Text =>
  t(
    `In the two vibrations of the molecule $m$–$M$–$m$, the outer masses either move oppositely, the symmetric stretch, or together one way, the antisymmetric stretch. How far the middle mass moves follows from momentum alone.

${enExtra}`,
    `在分子 $m$–$M$–$m$ 的两种振动中，两个外侧质量要么反向运动（对称伸缩），要么一起朝一个方向运动（反对称伸缩）。中间质量移动多远，只用动量就能求出。

${zhExtra}`,
  );

const symmetricKP = quantityKP(
  "symmetric-stretch",
  t("The symmetric stretch", "对称伸缩"),
  triatomicExplanation(
    `In the symmetric stretch the middle mass is at rest, so each outer mass is simply held by one spring to a fixed point: $\\omega_1 = \\sqrt{k/m}$, whatever $M$ is.

> **Watch out.** Divide by $2\\pi$ to turn the angular frequency into a frequency in hertz.`,
    `在对称伸缩中中间质量静止，所以每个外侧质量相当于被一根弹簧连在固定点上：$\\omega_1 = \\sqrt{k/m}$，与 $M$ 无关。

> **注意。** 角频率要除以 $2\\pi$ 才是以赫兹为单位的频率。`,
  ),
  triCases,
  ([en, zh, m, M, k]) => {
    const f = Math.sqrt(k / m) / (2 * Math.PI);
    return {
      prompt: t(
        `For ${en}, joined by springs of $${k}\\ \\mathrm{N/m}$, what is the frequency of the symmetric stretch, in which the middle mass stays still?`,
        `对于${zh}，由 $${k}\\ \\mathrm{N/m}$ 的弹簧相连，中间质量不动的对称伸缩模式频率是多少？`,
      ),
      answer: f,
      unit: "Hz",
      mistakes: [
        miss(Math.sqrt(k / m), "That is ω; divide by 2π for the frequency.", "那是 ω；除以 2π 才是频率。"),
        miss(
          Math.sqrt(k / M) / (2 * Math.PI),
          "The outer masses move in this mode, not the middle one.",
          "这个模式中运动的是外侧质量，不是中间质量。",
        ),
        miss(Math.sqrt((k / m) * (1 + (2 * m) / M)) / (2 * Math.PI), "That is the antisymmetric stretch.", "那是反对称伸缩。"),
        miss(Math.sqrt((2 * k) / m) / (2 * Math.PI), "Each outer mass feels only one spring.", "每个外侧质量只受一根弹簧作用。"),
      ],
      reason: t(
        `With the middle mass still, each outer mass oscillates on one spring: $\\omega_1 = \\sqrt{k/m} = \\sqrt{${k}/${sh(m)}} \\approx ${sh(Math.sqrt(k / m))}\\ \\mathrm{rad/s}$.

$$f_1 = \\frac{\\omega_1}{2\\pi} \\approx ${qv(f, "Hz")}.$$`,
        `中间质量不动，每个外侧质量在一根弹簧上振动：$\\omega_1 = \\sqrt{k/m} = \\sqrt{${k}/${sh(m)}} \\approx ${sh(Math.sqrt(k / m))}\\ \\mathrm{rad/s}$。

$$f_1 = \\frac{\\omega_1}{2\\pi} \\approx ${qv(f, "Hz")}.$$`,
      ),
      check: t(
        m < 1e-20
          ? `A molecular vibration near $10^{13}$ to $10^{14}\\ \\mathrm{Hz}$ lies in the infrared, as observed. ✓`
          : `A few hertz suits carts on springs on a track. ✓`,
        m < 1e-20
          ? `分子振动频率在 $10^{13}$ 到 $10^{14}\\ \\mathrm{Hz}$ 附近，属于红外区，与观测相符。✓`
          : `几赫兹正是导轨上弹簧小车的量级。✓`,
      ),
    };
  },
);

const antisymmetricKP = quantityKP(
  "antisymmetric-stretch",
  t("The antisymmetric stretch", "反对称伸缩"),
  antisymmetricExplanation(
    `In the antisymmetric stretch both springs are compressed and stretched at once, and the middle mass moves too. Its frequency is higher than the symmetric one by the factor $\\sqrt{1 + 2m/M}$: much higher when the middle mass is light.

> **Watch out.** The factor is $1 + \\dfrac{2m}{M}$, with the **outer** mass on top.`,
    `在反对称伸缩中两根弹簧同时被压缩和拉伸，中间质量也在运动。它的频率比对称模式高出因子 $\\sqrt{1 + 2m/M}$：中间质量越轻，高出越多。

> **注意。** 因子是 $1 + \\dfrac{2m}{M}$，**外侧**质量在分子上。`,
  ),
  triCases,
  ([en, zh, m, M, k]) => {
    const w2 = Math.sqrt((k / m) * (1 + (2 * m) / M));
    const f = w2 / (2 * Math.PI);
    return {
      prompt: t(
        `For ${en}, joined by springs of $${k}\\ \\mathrm{N/m}$, what is the frequency of the antisymmetric stretch?`,
        `对于${zh}，由 $${k}\\ \\mathrm{N/m}$ 的弹簧相连，反对称伸缩模式的频率是多少？`,
      ),
      answer: f,
      unit: "Hz",
      mistakes: [
        miss(
          Math.sqrt(k / m) / (2 * Math.PI),
          "That is the symmetric stretch; here the middle mass moves too.",
          "那是对称伸缩；这里中间质量也在运动。",
        ),
        miss(
          Math.sqrt((k / m) * (1 + (2 * M) / m)) / (2 * Math.PI),
          "The factor is 1 + 2m/M, outer mass on top.",
          "因子是 1 + 2m/M，外侧质量在分子上。",
        ),
        miss(Math.sqrt((k / m) * (1 + m / M)) / (2 * Math.PI), "There are two outer masses: 1 + 2m/M.", "外侧有两个质量：1 + 2m/M。"),
        miss(w2, "Divide ω by 2π.", "ω 要除以 2π。"),
      ],
      reason: t(
        `$1 + \\frac{2m}{M} = 1 + \\frac{2 \\times ${sh(m)}}{${sh(M)}} \\approx ${sh(1 + (2 * m) / M)}$, so $\\omega_2 = \\sqrt{\\frac{${k}}{${sh(m)}} \\times ${sh(1 + (2 * m) / M)}} \\approx ${sh(w2)}\\ \\mathrm{rad/s}$.

$$f_2 = \\frac{\\omega_2}{2\\pi} \\approx ${qv(f, "Hz")}.$$`,
        `$1 + \\frac{2m}{M} = 1 + \\frac{2 \\times ${sh(m)}}{${sh(M)}} \\approx ${sh(1 + (2 * m) / M)}$，所以 $\\omega_2 = \\sqrt{\\frac{${k}}{${sh(m)}} \\times ${sh(1 + (2 * m) / M)}} \\approx ${sh(w2)}\\ \\mathrm{rad/s}$。

$$f_2 = \\frac{\\omega_2}{2\\pi} \\approx ${qv(f, "Hz")}.$$`,
      ),
      check: t(
        `It is $${sh(Math.sqrt(1 + (2 * m) / M))}$ times the symmetric stretch, higher as it must be, since both springs pull the middle mass back together. ✓`,
        `它是对称伸缩的 $${sh(Math.sqrt(1 + (2 * m) / M))}$ 倍，理应更高，因为两根弹簧一起把中间质量拉回。✓`,
      ),
    };
  },
);

/** middleCases are the outer and middle masses in kg and the outer masses' amplitude in cm. */
const middleCases: readonly (readonly [number, number, number])[] = [
  [0.2, 0.4, 3],
  [0.5, 0.25, 1],
  [0.3, 0.6, 4],
  [0.1, 1, 5],
  [0.4, 0.4, 2],
  [1, 0.2, 0.5],
  [0.15, 0.05, 1.2],
  [0.8, 1.6, 6],
  [0.25, 0.5, 2.5],
  [0.6, 0.3, 1.5],
  [0.2, 0.8, 8],
  [0.5, 2, 4],
];

const middleKP = quantityKP(
  "motion-of-the-middle-mass",
  t("The motion of the middle mass", "中间质量的运动"),
  middleExplanation(
    `No outside force acts along the line, so in any vibration the **centre of mass stays still**. In the antisymmetric stretch both outer masses move by $A$ one way, so the middle mass moves the other way by

$$mA + mA + Mx_M = 0 \\quad\\Rightarrow\\quad |x_M| = \\frac{2m}{M}A.$$

In the symmetric stretch the outer masses move oppositely and the middle one stays still.

> **Watch out.** Count **both** outer masses: the middle mass balances $2mA$.`,
    `沿线方向没有外力，所以在任何振动中**质心保持不动**。在反对称伸缩中两个外侧质量都朝一个方向移动 $A$，所以中间质量朝另一个方向移动

$$mA + mA + Mx_M = 0 \\quad\\Rightarrow\\quad |x_M| = \\frac{2m}{M}A.$$

在对称伸缩中外侧质量反向运动，中间质量不动。

> **注意。** 要计入**两个**外侧质量：中间质量平衡的是 $2mA$。`,
  ),
  middleCases,
  ([m, M, A]) => {
    const xM = ((2 * m) / M) * A;
    return {
      prompt: t(
        `Three carts on an air track, $${m}\\ \\mathrm{kg}$, $${M}\\ \\mathrm{kg}$ and $${m}\\ \\mathrm{kg}$, are joined in a line by two equal springs. In the antisymmetric stretch the outer carts swing with amplitude $${A}\\ \\mathrm{cm}$. What is the amplitude of the middle cart?`,
        `气垫导轨上的三辆小车 $${m}\\ \\mathrm{kg}$、$${M}\\ \\mathrm{kg}$、$${m}\\ \\mathrm{kg}$ 由两根相同的弹簧连成一排。在反对称伸缩中，外侧小车的振幅为 $${A}\\ \\mathrm{cm}$。中间小车的振幅是多少？`,
      ),
      answer: xM,
      unit: "cm",
      mistakes: [
        miss((m / M) * A, "Both outer carts move the same way: 2mA.", "两个外侧小车同向运动：2mA。"),
        miss((M / (2 * m)) * A, "The lighter body moves farther: |x_M| = (2m/M)A.", "较轻的物体移动得更远：|x_M| = (2m/M)A。"),
        ...(2 * m !== M
          ? [miss(A, "The middle cart's amplitude equals A only when M = 2m.", "只有 M = 2m 时中间小车的振幅才等于 A。")]
          : []),
      ],
      reason: t(
        `The centre of mass stays still: $2mA + Mx_M = 0$, so

$$|x_M| = \\frac{2m}{M}A = \\frac{2 \\times ${m}}{${M}} \\times ${A} = ${qv(xM, "cm")}.$$`,
        `质心保持不动：$2mA + Mx_M = 0$，所以

$$|x_M| = \\frac{2m}{M}A = \\frac{2 \\times ${m}}{${M}} \\times ${A} = ${qv(xM, "cm")}.$$`,
      ),
      check: t(
        `The momenta balance at every moment: $2 \\times ${m} \\times ${A} = ${sh(2 * m * A)}$ and $${M} \\times ${sh(xM)} = ${sh(M * xM)}$, in $\\mathrm{kg \\cdot cm}$. ✓`,
        `动量时刻平衡：$2 \\times ${m} \\times ${A} = ${sh(2 * m * A)}$，$${M} \\times ${sh(xM)} = ${sh(M * xM)}$，单位 $\\mathrm{kg \\cdot cm}$。✓`,
      ),
    };
  },
);

/** normalModesOfALinearTriatomicMolecule teaches the symmetric and antisymmetric stretches of a linear triatomic molecule and the motion of its middle atom. */
export const normalModesOfALinearTriatomicMolecule: TopicDef = {
  id: "normal-modes-of-a-linear-triatomic-molecule",
  title: t("Normal Modes of a Linear Triatomic Molecule", "线形三原子分子的简正模式"),
  summary: t(
    "Find the frequencies √(k/m) and √((k/m)(1 + 2m/M)) of the symmetric and antisymmetric stretches of three masses joined by two springs, and the amplitude (2m/M)A of the middle mass.",
    "求由两根弹簧相连的三个质量的对称伸缩频率 √(k/m) 和反对称伸缩频率 √((k/m)(1 + 2m/M))，以及中间质量的振幅 (2m/M)A。",
  ),
  strand: "mechanics",
  prerequisites: ["normal-modes-and-beats"],
  encompasses: [],
  intro: t(
    `Carbon dioxide warms the Earth because its molecules absorb infrared light at frequencies where they naturally vibrate. Which frequencies are those?

A carbon dioxide molecule is three atoms in a line, O–C–O, held by two bonds that act like springs. Like any system of coupled oscillators it has normal modes, here three: a free sliding of the whole, and two stretches.

In this lesson you find the frequencies of the two stretches, and see from momentum alone how the middle atom moves. The same mathematics describes three carts linked by springs on an air track.`,
    `二氧化碳使地球变暖，是因为它的分子在自身固有振动的频率上吸收红外光。这些频率是多少？

二氧化碳分子是排成一线的三个原子 O–C–O，由两个像弹簧一样的化学键连在一起。和任何耦合振子系统一样，它有简正模式，这里有三个：整体的自由滑动，以及两种伸缩。

这节课求两种伸缩的频率，并只用动量看出中间原子如何运动。同样的数学也描述气垫导轨上由弹簧连起来的三辆小车。`,
  ),
  knowledgePoints: [symmetricKP, antisymmetricKP, middleKP],
};

// Rotating fluids and the shape of the Earth

/** surfaceCases are a point (r₀, h₀) on the surface in cm, and the graph's x range and step and y range and step in cm. */
const surfaceCases: readonly (readonly [number, number, number, number, number, number])[] = [
  [10, 2, 15, 5, 6, 1],
  [20, 4, 20, 5, 5, 1],
  [15, 6, 20, 5, 12, 2],
  [10, 5, 15, 5, 12, 2],
  [30, 9, 30, 10, 10, 2],
  [20, 10, 25, 5, 16, 2],
  [6, 1, 10, 2, 3, 1],
  [40, 8, 50, 10, 14, 2],
  [25, 5, 30, 5, 8, 1],
  [12, 3, 16, 4, 6, 1],
  [8, 4, 12, 4, 10, 2],
  [50, 20, 50, 10, 20, 4],
];

/** surfaceFigure draws the height of a spinning liquid's surface against the distance from the axis, through the point (r₀, h₀). */
const surfaceFigure = (r0: number, h0: number, xMax: number, xStep: number, yMax: number, yStep: number): Figure => {
  const rEnd = Math.min(xMax, r0 * Math.sqrt(yMax / h0));
  const points: [number, number][] = [];
  for (let i = 0; i <= 24; i++) {
    const r = (rEnd * i) / 24;
    points.push([r, h0 * (r / r0) ** 2]);
  }
  return fig(
    graph({ xMax, xStep, yMin: 0, yMax, yStep, xName: "r/cm", yName: "h/cm" }, [
      { kind: "line", points, accent: true },
      { kind: "point", at: [r0, h0], label: `(${r0}, ${h0})`, dir: "nw" },
    ]),
    `A parabola rising from the origin: the height h of the liquid surface, in centimetres, against the distance r from the axis, in centimetres. It passes through the point (${r0}, ${h0}).`,
    `从原点上升的抛物线：液面高度 h（厘米）随到轴距离 r（厘米）的变化。它经过点 (${r0}, ${h0})。`,
  );
};

const surfaceKP = quantityKP(
  "surface-of-a-spinning-liquid",
  t("The surface of a spinning liquid", "旋转液体的表面"),
  t(
    `Water in a bucket turning steadily at $\\omega$ comes to rest relative to the bucket. In the rotating frame each bit of the surface feels gravity $g$ down and the centrifugal force $\\omega^{2}r$ outward per unit mass, and the surface sets itself perpendicular to their sum. Its slope is

$$\\frac{dh}{dr} = \\frac{\\omega^{2}r}{g}\\quad\\Rightarrow\\quad h = \\frac{\\omega^{2}r^{2}}{2g},$$

a **paraboloid**, with $h$ measured up from the lowest point on the axis. It does not depend on the liquid's density.

> **Watch out.** Work in metres: with $h$ and $r$ in centimetres, $\\omega = \\sqrt{2gh}/r$ comes out wrong by a factor of 10.`,
    `以 $\\omega$ 匀速转动的桶中的水，最终相对于桶静止。在转动参考系中，表面的每一小块单位质量受到向下的重力 $g$ 和向外的离心力 $\\omega^{2}r$，液面与两者的合力垂直。它的斜率为

$$\\frac{dh}{dr} = \\frac{\\omega^{2}r}{g}\\quad\\Rightarrow\\quad h = \\frac{\\omega^{2}r^{2}}{2g},$$

是一个**旋转抛物面**，$h$ 从轴上的最低点往上量。它与液体密度无关。

> **注意。** 要用米计算：若 $h$ 和 $r$ 用厘米，$\\omega = \\sqrt{2gh}/r$ 会差 10 倍。`,
  ),
  surfaceCases,
  ([r0, h0, xMax, xStep, yMax, yStep]) => {
    const w = Math.sqrt(2 * g * (h0 / 100)) / (r0 / 100);
    return {
      prompt: t(
        `Water in a cylinder spins steadily about its vertical axis. The graph shows the height $h$ of the surface above its lowest point against the distance $r$ from the axis; the curve passes through the marked point $r = ${r0}\\ \\mathrm{cm}$, $h = ${h0}\\ \\mathrm{cm}$. What is the angular speed? ($${gTex}$)`,
        `圆筒中的水绕竖直轴匀速旋转。图中是液面高出其最低点的高度 $h$ 随到轴距离 $r$ 的变化；曲线经过标出的点 $r = ${r0}\\ \\mathrm{cm}$，$h = ${h0}\\ \\mathrm{cm}$。角速度是多少？（$${gTex}$）`,
      ),
      answer: w,
      unit: "rad/s",
      mistakes: [
        miss(Math.sqrt(g * (h0 / 100)) / (r0 / 100), "h = ω²r²/(2g): keep the factor 2.", "h = ω²r²/(2g)：保留因子 2。"),
        miss(Math.sqrt(2 * g * h0) / r0, "Convert centimetres to metres.", "要把厘米换成米。"),
        miss((2 * g * (h0 / 100)) / (r0 / 100) ** 2, "Take the square root: that is ω².", "要开平方：那是 ω²。"),
      ],
      reason: t(
        `The surface passes through $r = ${r0}\\ \\mathrm{cm}$, $h = ${h0}\\ \\mathrm{cm}$. From $h = \\frac{\\omega^{2}r^{2}}{2g}$:

$$\\omega = \\frac{\\sqrt{2gh}}{r} = \\frac{\\sqrt{2 \\times 9.8 \\times ${sh(h0 / 100)}}}{${sh(r0 / 100)}} \\approx ${qv(w, "rad/s")}.$$`,
        `液面经过 $r = ${r0}\\ \\mathrm{cm}$，$h = ${h0}\\ \\mathrm{cm}$。由 $h = \\frac{\\omega^{2}r^{2}}{2g}$：

$$\\omega = \\frac{\\sqrt{2gh}}{r} = \\frac{\\sqrt{2 \\times 9.8 \\times ${sh(h0 / 100)}}}{${sh(r0 / 100)}} \\approx ${qv(w, "rad/s")}.$$`,
      ),
      check: t(
        `That is $${sh((w * 60) / (2 * Math.PI))}$ turns a minute, a plausible speed for a turntable or a mixer. ✓`,
        `即每分钟 $${sh((w * 60) / (2 * Math.PI))}$ 转，对转台或搅拌器来说是合理的转速。✓`,
      ),
      figure: surfaceFigure(r0, h0, xMax, xStep, yMax, yStep),
    };
  },
);

/** bulgeCases are a body's names, its rotation period in hours, its mean radius in km, and its surface gravity in m/s². */
const bulgeCases: readonly (readonly [string, string, number, number, number])[] = [
  ["the Earth", "地球", 23.93, 6371, 9.81],
  ["Mars", "火星", 24.62, 3390, 3.71],
  ["Jupiter", "木星", 9.93, 69911, 24.8],
  ["Saturn", "土星", 10.66, 58232, 10.4],
  ["Uranus", "天王星", 17.24, 25362, 8.87],
  ["Neptune", "海王星", 16.11, 24622, 11.15],
  ["the dwarf planet Ceres", "矮行星谷神星", 9.07, 470, 0.28],
  ["the Moon", "月球", 655.7, 1737, 1.62],
  ["the Sun", "太阳", 609.1, 696000, 274],
  ["an Earth that turned once every 12 hours", "每 12 小时自转一周的地球", 12, 6371, 9.81],
  ["an Earth that turned once every 6 hours", "每 6 小时自转一周的地球", 6, 6371, 9.81],
  ["Pluto", "冥王星", 153.3, 1188, 0.62],
];

const bulgeKP = quantityKP(
  "equatorial-bulge-of-a-spinning-planet",
  t("The equatorial bulge of a spinning planet", "自转行星的赤道隆起"),
  t(
    `A spinning planet that behaves as a fluid settles into a shape whose surface is everywhere level in its rotating frame, like water in a bucket. Spin makes it bulge at the equator. What sets the bulge is the ratio of the centrifugal acceleration to gravity at the equator:

$$q = \\frac{\\omega^{2}R}{g}.$$

For a planet of **uniform density**, Newton found the flattening $f = \\frac{a - c}{a}$, with $a$ and $c$ the equatorial and polar radii, to be

$$f \\approx \\frac{5}{4}q,\\qquad a - c \\approx \\frac{5}{4}\\frac{\\omega^{2}R^{2}}{g}.$$

Real planets are denser at the centre and bulge less: for the Earth Newton's estimate gives about $27\\ \\mathrm{km}$, against the measured $21\\ \\mathrm{km}$.

> **Watch out.** Convert the rotation period to seconds before finding $\\omega = 2\\pi/T$, and $R$ to metres.`,
    `表现得像流体的自转行星，会稳定在这样一个形状上：在它的转动参考系中，表面处处水平，就像桶里的水。自转使它在赤道处隆起。决定隆起大小的是赤道上离心加速度与重力之比：

$$q = \\frac{\\omega^{2}R}{g}.$$

对于**密度均匀**的行星，牛顿求出扁率 $f = \\frac{a - c}{a}$（$a$、$c$ 为赤道半径和极半径）为

$$f \\approx \\frac{5}{4}q,\\qquad a - c \\approx \\frac{5}{4}\\frac{\\omega^{2}R^{2}}{g}.$$

真实的行星中心更致密，隆起较小：对地球，牛顿的估计约为 $27\\ \\mathrm{km}$，而实测为 $21\\ \\mathrm{km}$。

> **注意。** 求 $\\omega = 2\\pi/T$ 之前要把自转周期换成秒，$R$ 换成米。`,
  ),
  bulgeCases,
  ([en, zh, hours, Rkm, gs]) => {
    const w = (2 * Math.PI) / (hours * 3600);
    const R = Rkm * 1000;
    const q = (w * w * R) / gs;
    const d = 1.25 * q * Rkm;
    return {
      prompt: t(
        `Treat ${en} as a fluid of uniform density. It turns once every $${hours}\\ \\mathrm{h}$, its mean radius is $${Rkm}\\ \\mathrm{km}$ and its surface gravity $${gs}\\ \\mathrm{m/s^2}$. Using Newton's estimate, by how much does its equatorial radius exceed its polar radius?`,
        `把${zh}看作密度均匀的流体。它每 $${hours}\\ \\mathrm{h}$ 自转一周，平均半径 $${Rkm}\\ \\mathrm{km}$，表面重力加速度 $${gs}\\ \\mathrm{m/s^2}$。用牛顿的估计，它的赤道半径比极半径大多少？`,
      ),
      answer: d,
      unit: "km",
      mistakes: [
        miss(q * Rkm, "For a uniform fluid the flattening is (5/4)q, not q.", "均匀流体的扁率是 (5/4)q，不是 q。"),
        miss(
          0.5 * q * Rkm,
          "½q is for all the mass at the centre; a uniform planet bulges more: (5/4)q.",
          "½q 对应全部质量集中在中心；均匀行星隆起更大：(5/4)q。",
        ),
        miss(
          (1.25 * ((2 * Math.PI) / hours) ** 2 * R * R) / gs / 1000,
          "Convert the period from hours to seconds.",
          "周期要从小时换成秒。",
        ),
      ],
      reason: t(
        `$\\omega = \\frac{2\\pi}{${hours} \\times 3600\\ \\mathrm{s}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$, so $q = \\frac{\\omega^{2}R}{g} = \\frac{(${sh(w)})^{2} \\times ${sh(R)}}{${gs}} \\approx ${sh(q)}$.

$$a - c \\approx \\frac{5}{4}qR = 1.25 \\times ${sh(q)} \\times ${Rkm}\\ \\mathrm{km} \\approx ${qv(d, "km")}.$$`,
        `$\\omega = \\frac{2\\pi}{${hours} \\times 3600\\ \\mathrm{s}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$，所以 $q = \\frac{\\omega^{2}R}{g} = \\frac{(${sh(w)})^{2} \\times ${sh(R)}}{${gs}} \\approx ${sh(q)}$。

$$a - c \\approx \\frac{5}{4}qR = 1.25 \\times ${sh(q)} \\times ${Rkm}\\ \\mathrm{km} \\approx ${qv(d, "km")}.$$`,
      ),
      check: t(
        `The flattening is $f \\approx ${sh(1.25 * q)}$, ${q < 0.01 ? "small, as the spin is slow compared with what would fling matter off" : "large, as fast spin and weak gravity together allow; a real, centrally condensed planet bulges less"}. ✓`,
        `扁率 $f \\approx ${sh(1.25 * q)}$，${q < 0.01 ? "很小，因为与能甩出物质的转速相比自转很慢" : "很大，自转快、重力弱共同造成；真实的中心致密的行星隆起较小"}。✓`,
      ),
    };
  },
);

/** mirrorCases say whether the focal length ("f") or the rotation period ("T") is asked, and the other quantity: a period in s or a focal length in m. */
const mirrorCases: readonly (readonly ["f" | "T", number])[] = [
  ["f", 8.5],
  ["f", 6],
  ["f", 10],
  ["f", 4],
  ["f", 12],
  ["f", 2.5],
  ["T", 9],
  ["T", 3],
  ["T", 1.5],
  ["T", 5],
  ["T", 20],
  ["T", 0.5],
];

const mirrorKP = quantityKP(
  "liquid-mirror-telescopes",
  t("Liquid mirror telescopes", "液体镜面望远镜"),
  t(
    `A dish of mercury spinning at a steady $\\omega$ takes the shape $h = \\frac{\\omega^{2}r^{2}}{2g}$, a perfect paraboloid, which is just what a telescope mirror needs. A parabolic mirror $h = \\frac{r^{2}}{4f}$ brings parallel light to a focus at height $f$, so matching the two:

$$f = \\frac{g}{2\\omega^{2}} = \\frac{gT^{2}}{8\\pi^{2}},$$

where $T$ is the period of rotation. The Large Zenith Telescope in Canada used a $6\\ \\mathrm{m}$ mercury mirror turning once every $8.5\\ \\mathrm{s}$.

> **Watch out.** Faster spin gives a **shorter** focal length: $f$ goes as $1/\\omega^{2}$.`,
    `以恒定的 $\\omega$ 旋转的一盘水银，表面形状为 $h = \\frac{\\omega^{2}r^{2}}{2g}$，是完美的旋转抛物面，正是望远镜反射镜所需要的。抛物面镜 $h = \\frac{r^{2}}{4f}$ 把平行光会聚在高度 $f$ 处，两者对比：

$$f = \\frac{g}{2\\omega^{2}} = \\frac{gT^{2}}{8\\pi^{2}},$$

其中 $T$ 是旋转周期。加拿大的大天顶望远镜用一面 $6\\ \\mathrm{m}$ 的水银镜，每 $8.5\\ \\mathrm{s}$ 转一周。

> **注意。** 转得越快，焦距越**短**：$f$ 与 $1/\\omega^{2}$ 成正比。`,
  ),
  mirrorCases,
  ([what, x]) => {
    if (what === "f") {
      const T = x;
      const w = (2 * Math.PI) / T;
      const f = g / (2 * w * w);
      return {
        prompt: t(
          `A pool of mercury spins about a vertical axis once every $${T}\\ \\mathrm{s}$ to form a telescope mirror. What is its focal length? ($${gTex}$)`,
          `一池水银绕竖直轴每 $${T}\\ \\mathrm{s}$ 转一周，形成望远镜反射镜。它的焦距是多少？（$${gTex}$）`,
        ),
        answer: f,
        unit: "m",
        mistakes: [
          miss(g / (w * w), "A mirror h = r²/(4f) gives f = g/(2ω²).", "镜面 h = r²/(4f) 给出 f = g/(2ω²)。"),
          miss(g / (4 * w * w), "Match ω²/(2g) with 1/(4f): f = g/(2ω²).", "把 ω²/(2g) 与 1/(4f) 对比：f = g/(2ω²)。"),
          miss(g / (2 * T * T), "ω = 2π/T, not T.", "ω = 2π/T，不是 T。"),
        ],
        reason: t(
          `$\\omega = \\frac{2\\pi}{${T}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$. Matching $\\frac{\\omega^{2}}{2g}$ with $\\frac{1}{4f}$:

$$f = \\frac{g}{2\\omega^{2}} = \\frac{9.8}{2 \\times (${sh(w)})^{2}} \\approx ${qv(f, "m")}.$$`,
          `$\\omega = \\frac{2\\pi}{${T}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$。把 $\\frac{\\omega^{2}}{2g}$ 与 $\\frac{1}{4f}$ 对比：

$$f = \\frac{g}{2\\omega^{2}} = \\frac{9.8}{2 \\times (${sh(w)})^{2}} \\approx ${qv(f, "m")}.$$`,
        ),
        check: t(
          `Directly, $f = \\frac{gT^{2}}{8\\pi^{2}} = \\frac{9.8 \\times ${T}^{2}}{8\\pi^{2}} \\approx ${sh((g * T * T) / (8 * Math.PI * Math.PI))}\\ \\mathrm{m}$. ✓`,
          `直接计算，$f = \\frac{gT^{2}}{8\\pi^{2}} = \\frac{9.8 \\times ${T}^{2}}{8\\pi^{2}} \\approx ${sh((g * T * T) / (8 * Math.PI * Math.PI))}\\ \\mathrm{m}$。✓`,
        ),
      };
    }
    const f = x;
    const w = Math.sqrt(g / (2 * f));
    const T = (2 * Math.PI) / w;
    return {
      prompt: t(
        `A liquid mirror telescope needs a focal length of $${f}\\ \\mathrm{m}$. How long should each turn of its spinning mercury take? ($${gTex}$)`,
        `一台液体镜面望远镜需要 $${f}\\ \\mathrm{m}$ 的焦距。它旋转的水银每转一周应用多长时间？（$${gTex}$）`,
      ),
      answer: T,
      unit: "s",
      mistakes: [
        miss(w, "That is ω; the period is 2π/ω.", "那是 ω；周期是 2π/ω。"),
        miss(2 * Math.PI * Math.sqrt(f / g), "From f = g/(2ω²), ω = √(g/(2f)): keep the 2.", "由 f = g/(2ω²)，ω = √(g/(2f))：保留 2。"),
        miss(2 * Math.PI * Math.sqrt(g / (2 * f)), "T = 2π/ω = 2π√(2f/g); the ratio is upside down.", "T = 2π/ω = 2π√(2f/g)；比值颠倒了。"),
      ],
      reason: t(
        `From $f = \\frac{g}{2\\omega^{2}}$, $\\omega = \\sqrt{\\frac{g}{2f}} = \\sqrt{\\frac{9.8}{2 \\times ${f}}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$.

$$T = \\frac{2\\pi}{\\omega} \\approx ${qv(T, "s")}.$$`,
        `由 $f = \\frac{g}{2\\omega^{2}}$，$\\omega = \\sqrt{\\frac{g}{2f}} = \\sqrt{\\frac{9.8}{2 \\times ${f}}} \\approx ${sh(w)}\\ \\mathrm{rad/s}$。

$$T = \\frac{2\\pi}{\\omega} \\approx ${qv(T, "s")}.$$`,
      ),
      check: t(
        `Putting it back: $\\frac{gT^{2}}{8\\pi^{2}} = \\frac{9.8 \\times (${sh(T)})^{2}}{8\\pi^{2}} \\approx ${sh((g * T * T) / (8 * Math.PI * Math.PI))}\\ \\mathrm{m}$, the focal length asked for. ✓`,
        `代回检验：$\\frac{gT^{2}}{8\\pi^{2}} = \\frac{9.8 \\times (${sh(T)})^{2}}{8\\pi^{2}} \\approx ${sh((g * T * T) / (8 * Math.PI * Math.PI))}\\ \\mathrm{m}$，正是所要求的焦距。✓`,
      ),
    };
  },
);

/** rotatingFluidsAndTheShapeOfTheEarth teaches the paraboloid surface of a spinning liquid, the equatorial bulge of a spinning planet, and liquid mirror telescopes. */
export const rotatingFluidsAndTheShapeOfTheEarth: TopicDef = {
  id: "rotating-fluids-and-the-shape-of-the-earth",
  title: t("Rotating Fluids and the Shape of the Earth", "旋转流体与地球的形状"),
  summary: t(
    "Find the paraboloid h = ω²r²/(2g) of a spinning liquid, estimate a planet's equatorial bulge (5/4)ω²R²/g, and relate a liquid mirror's focal length g/(2ω²) to its spin.",
    "求旋转液体的旋转抛物面 h = ω²r²/(2g)，估算行星的赤道隆起 (5/4)ω²R²/g，由液体镜面的转速求焦距 g/(2ω²)。",
  ),
  strand: "mechanics",
  prerequisites: ["centrifugal-and-coriolis-forces"],
  encompasses: [],
  intro: t(
    `Stir a cup of tea and its surface dips in the middle. Newton spun a bucket of water to the same effect, and argued from the curved surface that rotation is absolute.

In the frame that turns with the liquid, gravity and the centrifugal force together decide which way is "down", and the surface lies level with respect to that. The result is a paraboloid.

The same reasoning shaped the Earth: Newton predicted from it that the Earth is flattened at the poles, decades before surveys proved it. And astronomers spin pools of mercury to make cheap, perfect telescope mirrors.`,
    `搅动一杯茶，茶面中间会凹下去。牛顿转动一桶水看到了同样的现象，并由弯曲的水面论证转动是绝对的。

在随液体转动的参考系中，重力和离心力共同决定哪个方向是"下"，液面相对于这个方向是水平的。结果就是一个旋转抛物面。

同样的推理塑造了地球：牛顿由此预言地球在两极是扁的，几十年后测量才证实了这一点。天文学家还旋转一池水银，做成廉价而完美的望远镜反射镜。`,
  ),
  knowledgePoints: [surfaceKP, bulgeKP, mirrorKP],
};

// Canonical transformations

const canonicalCats = {
  yes: {
    name: t("Canonical", "是正则变换"),
    not: t("Its Poisson bracket $\\{Q, P\\}$ is exactly 1.", "它的泊松括号 $\\{Q, P\\}$ 恰好等于 1。"),
  },
  no: {
    name: t("Not canonical", "不是正则变换"),
    not: t("Its Poisson bracket $\\{Q, P\\}$ is not 1.", "它的泊松括号 $\\{Q, P\\}$ 不等于 1。"),
  },
} as const;

const canonicalTestCases: readonly Case<keyof typeof canonicalCats>[] = [
  {
    q: t("Is $Q = p$, $P = -q$ canonical?", "$Q = p$，$P = -q$ 是正则变换吗？"),
    k: "yes",
    reason: t(
      "$\\{Q, P\\} = 0 \\cdot 0 - 1 \\cdot (-1) = 1$: swapping coordinate and momentum, with a sign, is canonical.",
      "$\\{Q, P\\} = 0 \\cdot 0 - 1 \\cdot (-1) = 1$：交换坐标和动量并加一个负号，是正则的。",
    ),
  },
  {
    q: t("Is $Q = 2q$, $P = p/2$ canonical?", "$Q = 2q$，$P = p/2$ 是正则变换吗？"),
    k: "yes",
    reason: t("$\\{Q, P\\} = 2 \\times \\frac{1}{2} = 1$.", "$\\{Q, P\\} = 2 \\times \\frac{1}{2} = 1$。"),
  },
  {
    q: t("Is $Q = \\ln q$, $P = qp$ canonical?", "$Q = \\ln q$，$P = qp$ 是正则变换吗？"),
    k: "yes",
    reason: t("$\\{Q, P\\} = \\frac{1}{q} \\cdot q - 0 = 1$.", "$\\{Q, P\\} = \\frac{1}{q} \\cdot q - 0 = 1$。"),
  },
  {
    q: t("Is $Q = e^{q}$, $P = pe^{-q}$ canonical?", "$Q = e^{q}$，$P = pe^{-q}$ 是正则变换吗？"),
    k: "yes",
    reason: t("$\\{Q, P\\} = e^{q} \\cdot e^{-q} - 0 = 1$.", "$\\{Q, P\\} = e^{q} \\cdot e^{-q} - 0 = 1$。"),
  },
  {
    q: t(
      "Is $Q = \\sqrt{2q}\\cos p$, $P = \\sqrt{2q}\\sin p$ canonical?",
      "$Q = \\sqrt{2q}\\cos p$，$P = \\sqrt{2q}\\sin p$ 是正则变换吗？",
    ),
    k: "yes",
    reason: t(
      "$\\{Q, P\\} = \\frac{\\cos p}{\\sqrt{2q}}\\sqrt{2q}\\cos p + \\sqrt{2q}\\sin p\\,\\frac{\\sin p}{\\sqrt{2q}} = \\cos^{2}p + \\sin^{2}p = 1$.",
      "$\\{Q, P\\} = \\frac{\\cos p}{\\sqrt{2q}}\\sqrt{2q}\\cos p + \\sqrt{2q}\\sin p\\,\\frac{\\sin p}{\\sqrt{2q}} = \\cos^{2}p + \\sin^{2}p = 1$。",
    ),
  },
  {
    q: t(
      "Is the rotation $Q = q\\cos\\alpha - p\\sin\\alpha$, $P = q\\sin\\alpha + p\\cos\\alpha$, with $\\alpha$ fixed, canonical?",
      "转动 $Q = q\\cos\\alpha - p\\sin\\alpha$，$P = q\\sin\\alpha + p\\cos\\alpha$（$\\alpha$ 固定）是正则变换吗？",
    ),
    k: "yes",
    reason: t(
      "$\\{Q, P\\} = \\cos^{2}\\alpha + \\sin^{2}\\alpha = 1$: rotations in phase space are canonical.",
      "$\\{Q, P\\} = \\cos^{2}\\alpha + \\sin^{2}\\alpha = 1$：相空间中的转动是正则的。",
    ),
  },
  {
    q: t("Is $Q = p$, $P = q$ canonical?", "$Q = p$，$P = q$ 是正则变换吗？"),
    k: "no",
    reason: t(
      "$\\{Q, P\\} = 0 - 1 \\cdot 1 = -1$: a plain swap reverses the sign.",
      "$\\{Q, P\\} = 0 - 1 \\cdot 1 = -1$：直接交换会反转符号。",
    ),
  },
  {
    q: t("Is $Q = q$, $P = 2p$ canonical?", "$Q = q$，$P = 2p$ 是正则变换吗？"),
    k: "no",
    reason: t("$\\{Q, P\\} = 2$: scaling only the momentum stretches phase-space areas.", "$\\{Q, P\\} = 2$：只放大动量会拉伸相空间面积。"),
  },
  {
    q: t("Is $Q = q + p$, $P = q - p$ canonical?", "$Q = q + p$，$P = q - p$ 是正则变换吗？"),
    k: "no",
    reason: t("$\\{Q, P\\} = 1 \\cdot (-1) - 1 \\cdot 1 = -2$.", "$\\{Q, P\\} = 1 \\cdot (-1) - 1 \\cdot 1 = -2$。"),
  },
  {
    q: t("Is $Q = q^{2}$, $P = p$ canonical?", "$Q = q^{2}$，$P = p$ 是正则变换吗？"),
    k: "no",
    reason: t("$\\{Q, P\\} = 2q$, not 1.", "$\\{Q, P\\} = 2q$，不是 1。"),
  },
  {
    q: t("Is $Q = q^{3}$, $P = p/q^{2}$ canonical?", "$Q = q^{3}$，$P = p/q^{2}$ 是正则变换吗？"),
    k: "no",
    reason: t(
      "$\\{Q, P\\} = 3q^{2} \\cdot \\frac{1}{q^{2}} = 3$; it would need $P = p/(3q^{2})$.",
      "$\\{Q, P\\} = 3q^{2} \\cdot \\frac{1}{q^{2}} = 3$；需要 $P = p/(3q^{2})$ 才行。",
    ),
  },
  {
    q: t("Is $Q = -p$, $P = -q$ canonical?", "$Q = -p$，$P = -q$ 是正则变换吗？"),
    k: "no",
    reason: t("$\\{Q, P\\} = 0 - (-1)(-1) = -1$.", "$\\{Q, P\\} = 0 - (-1)(-1) = -1$。"),
  },
];

const canonicalTestKP: KnowledgePointDef = {
  id: "testing-a-canonical-transformation",
  title: t("Testing a canonical transformation", "检验正则变换"),
  explanation: t(
    `A change of variables $(q, p) \\to (Q, P)$ is **canonical** if Hamilton's equations keep their form in the new variables, with some new Hamiltonian. For one degree of freedom the test is a single Poisson bracket:

$$\\{Q, P\\}_{q,p} = \\frac{\\partial Q}{\\partial q}\\frac{\\partial P}{\\partial p} - \\frac{\\partial Q}{\\partial p}\\frac{\\partial P}{\\partial q} = 1.$$

Equivalently, the transformation keeps areas in phase space. So $Q = p$, $P = -q$ is canonical, and coordinates and momenta lose their separate identities; but scaling $q$ alone, or swapping $q$ and $p$ without a sign, is not.

> **Watch out.** The bracket must equal **exactly 1**; $-1$, $2$ or a function of $q$ all fail.`,
    `变量变换 $(q, p) \\to (Q, P)$ 如果使哈密顿方程在新变量中保持形式（带某个新的哈密顿量），就是**正则变换**。对于一个自由度，检验只需一个泊松括号：

$$\\{Q, P\\}_{q,p} = \\frac{\\partial Q}{\\partial q}\\frac{\\partial P}{\\partial p} - \\frac{\\partial Q}{\\partial p}\\frac{\\partial P}{\\partial q} = 1.$$

等价地说，变换保持相空间中的面积。所以 $Q = p$，$P = -q$ 是正则的，坐标和动量不再各有固定的身份；但只放大 $q$，或交换 $q$ 和 $p$ 而不加负号，都不是。

> **注意。** 括号必须**恰好等于 1**；$-1$、$2$ 或 $q$ 的函数都不行。`,
  ),
  generate: (rng) =>
    classify(rng, canonicalCats, canonicalTestCases, t("Compute {Q, P} with respect to q and p.", "对 q 和 p 计算 {Q, P}。")),
};

/** constantCases are a family of transformations and the power a in it. */
const constantCases: readonly (readonly ["power" | "exp" | "momentum", number])[] = [
  ["power", 2],
  ["power", 3],
  ["power", 0.5],
  ["power", -1],
  ["exp", 2],
  ["exp", 5],
  ["exp", -3],
  ["exp", 0.25],
  ["momentum", 2],
  ["momentum", 4],
  ["momentum", -2],
  ["momentum", 1.5],
];

const constantKP = quantityKP(
  "making-a-transformation-canonical",
  t("Making a transformation canonical", "使变换成为正则变换"),
  t(
    `A transformation with a free constant can often be made canonical by choosing the constant so that $\\{Q, P\\} = 1$. Compute the bracket in terms of the constant, set it equal to 1 and solve. For example, for $Q = q^{a}$, $P = c\\,p\\,q^{1-a}$:

$$\\{Q, P\\} = aq^{a-1} \\cdot c\\,q^{1-a} - 0 = ac = 1 \\quad\\Rightarrow\\quad c = \\frac{1}{a}.$$

The same idea gives the scale transformations $Q = \\lambda q$, $P = \\mu p$, canonical exactly when $\\lambda\\mu = 1$.

> **Watch out.** Keep the minus sign of the second term when $Q$ depends on $p$.`,
    `含一个待定常量的变换，常常可以通过选择常量使 $\\{Q, P\\} = 1$ 而成为正则变换。用该常量把括号算出来，令它等于 1 再求解。例如，对 $Q = q^{a}$，$P = c\\,p\\,q^{1-a}$：

$$\\{Q, P\\} = aq^{a-1} \\cdot c\\,q^{1-a} - 0 = ac = 1 \\quad\\Rightarrow\\quad c = \\frac{1}{a}.$$

同样的思路给出尺度变换 $Q = \\lambda q$，$P = \\mu p$，当且仅当 $\\lambda\\mu = 1$ 时是正则的。

> **注意。** 当 $Q$ 依赖 $p$ 时，要保留第二项的负号。`,
  ),
  constantCases,
  ([family, a]) => {
    const c = 1 / a;
    const [en, zh, enWork, zhWork] =
      family === "power"
        ? [
            `$Q = q^{${a}}$, $P = c\\,p\\,q^{${sh(1 - a)}}$`,
            `$Q = q^{${a}}$，$P = c\\,p\\,q^{${sh(1 - a)}}$`,
            `$\\{Q, P\\} = ${a}q^{${sh(a - 1)}} \\cdot c\\,q^{${sh(1 - a)}} - 0 = ${a}c$`,
            `$\\{Q, P\\} = ${a}q^{${sh(a - 1)}} \\cdot c\\,q^{${sh(1 - a)}} - 0 = ${a}c$`,
          ]
        : family === "exp"
          ? [
              `$Q = c\\,e^{${a}q}$, $P = p\\,e^{${sh(-a)}q}$`,
              `$Q = c\\,e^{${a}q}$，$P = p\\,e^{${sh(-a)}q}$`,
              `$\\{Q, P\\} = ${a}c\\,e^{${a}q} \\cdot e^{${sh(-a)}q} - 0 = ${a}c$`,
              `$\\{Q, P\\} = ${a}c\\,e^{${a}q} \\cdot e^{${sh(-a)}q} - 0 = ${a}c$`,
            ]
          : [
              `$Q = c\\,p^{${a}}$, $P = -q\\,p^{${sh(1 - a)}}$`,
              `$Q = c\\,p^{${a}}$，$P = -q\\,p^{${sh(1 - a)}}$`,
              `$\\{Q, P\\} = 0 - ${a}c\\,p^{${sh(a - 1)}} \\cdot (-p^{${sh(1 - a)}}) = ${a}c$`,
              `$\\{Q, P\\} = 0 - ${a}c\\,p^{${sh(a - 1)}} \\cdot (-p^{${sh(1 - a)}}) = ${a}c$`,
            ];
    return {
      prompt: t(`For what constant $c$ is the transformation ${en} canonical?`, `常量 $c$ 取何值时，变换 ${zh} 是正则变换？`),
      answer: c,
      unit: "",
      mistakes: [
        miss(a, "Solve ac = 1 for c: c = 1/a.", "由 ac = 1 解出 c：c = 1/a。"),
        miss(
          -c,
          family === "momentum" ? "The two minus signs cancel: the bracket is +ac." : "No minus sign enters here: the bracket is +ac.",
          family === "momentum" ? "两个负号相消：括号是 +ac。" : "这里不出现负号：括号是 +ac。",
        ),
        miss(1 / (a * a), "The bracket is ac, linear in a.", "括号是 ac，对 a 是一次的。"),
      ],
      reason: t(
        `${enWork}. Setting it equal to 1 gives $c = \\frac{1}{${a}} = ${sh(c)}$.`,
        `${zhWork}。令它等于 1，得 $c = \\frac{1}{${a}} = ${sh(c)}$。`,
      ),
      check: t(
        `With $c = ${sh(c)}$, $${a} \\times ${sh(c)} = 1$, so $\\{Q, P\\} = 1$. ✓`,
        `取 $c = ${sh(c)}$，$${a} \\times ${sh(c)} = 1$，所以 $\\{Q, P\\} = 1$。✓`,
      ),
    };
  },
);

/** actionCases are a mass in kg, an angular frequency in rad/s, a position in m, a momentum in kg·m/s, and whether the new momentum P or the angle Q is asked. */
const actionCases: readonly (readonly [number, number, number, number, "P" | "Q"])[] = [
  [0.5, 4, 0.1, 0.3, "P"],
  [2, 3, 0.2, 1, "P"],
  [0.1, 10, 0.05, 0.2, "P"],
  [1, 2, 0.5, 0, "P"],
  [0.2, 5, 0, 0.4, "P"],
  [3, 1, 1, 2, "P"],
  [0.5, 4, 0.1, 0.3, "Q"],
  [2, 3, 0.2, 1, "Q"],
  [0.1, 10, 0.05, 0.2, "Q"],
  [1, 2, 0.3, 0.6, "Q"],
  [0.4, 5, 0.08, 0.1, "Q"],
  [3, 1, 1, 2, "Q"],
];

const actionAngleKP = quantityKP(
  "action-and-angle-of-an-oscillator",
  t("Action and angle of an oscillator", "振子的作用量与角变量"),
  t(
    `For the oscillator $H = \\frac{p^{2}}{2m} + \\frac{1}{2}m\\omega^{2}q^{2}$, the generating function $F_1 = \\frac{1}{2}m\\omega q^{2}\\cot Q$ gives the canonical transformation

$$q = \\sqrt{\\frac{2P}{m\\omega}}\\sin Q,\\qquad p = \\sqrt{2m\\omega P}\\cos Q.$$

In the new variables $H = \\omega P$: $Q$ is **cyclic**, so $P$ is constant, and $\\dot Q = \\partial H/\\partial P = \\omega$, so $Q = \\omega t + Q_0$ grows steadily. $P = E/\\omega$ is the **action** and $Q$ the **angle**. Back in the old variables,

$$P = \\frac{E}{\\omega},\\qquad \\tan Q = \\frac{m\\omega q}{p}.$$

> **Watch out.** $P$ is $E/\\omega$, not $E$; it has units of $\\mathrm{J \\cdot s}$, like angular momentum.`,
    `对于振子 $H = \\frac{p^{2}}{2m} + \\frac{1}{2}m\\omega^{2}q^{2}$，生成函数 $F_1 = \\frac{1}{2}m\\omega q^{2}\\cot Q$ 给出正则变换

$$q = \\sqrt{\\frac{2P}{m\\omega}}\\sin Q,\\qquad p = \\sqrt{2m\\omega P}\\cos Q.$$

在新变量中 $H = \\omega P$：$Q$ 是**循环坐标**，所以 $P$ 为常量；$\\dot Q = \\partial H/\\partial P = \\omega$，所以 $Q = \\omega t + Q_0$ 均匀增长。$P = E/\\omega$ 是**作用量**，$Q$ 是**角变量**。回到旧变量，

$$P = \\frac{E}{\\omega},\\qquad \\tan Q = \\frac{m\\omega q}{p}.$$

> **注意。** $P$ 是 $E/\\omega$，不是 $E$；它的单位是 $\\mathrm{J \\cdot s}$，与角动量相同。`,
  ),
  actionCases,
  ([m, w, q, p, what]) => {
    const E = (p * p) / (2 * m) + 0.5 * m * w * w * q * q;
    const P = E / w;
    const Q = Math.atan2(m * w * q, p);
    const isP = what === "P";
    return {
      prompt: t(
        `An oscillator of mass $${m}\\ \\mathrm{kg}$ and angular frequency $${w}\\ \\mathrm{rad/s}$ is at $q = ${q}\\ \\mathrm{m}$ with momentum $p = ${p}\\ \\mathrm{kg \\cdot m/s}$. With $q = \\sqrt{2P/(m\\omega)}\\sin Q$ and $p = \\sqrt{2m\\omega P}\\cos Q$, what is ${isP ? "the action $P$" : "the angle $Q$, between $0$ and $\\pi/2$"}?`,
        `质量 $${m}\\ \\mathrm{kg}$、角频率 $${w}\\ \\mathrm{rad/s}$ 的振子位于 $q = ${q}\\ \\mathrm{m}$，动量 $p = ${p}\\ \\mathrm{kg \\cdot m/s}$。取 $q = \\sqrt{2P/(m\\omega)}\\sin Q$，$p = \\sqrt{2m\\omega P}\\cos Q$，${isP ? "作用量 $P$" : "角变量 $Q$（在 $0$ 与 $\\pi/2$ 之间）"}是多少？`,
      ),
      answer: isP ? P : Q,
      unit: isP ? "J·s" : "rad",
      mistakes: isP
        ? [
            miss(E, "The action is E/ω, not E.", "作用量是 E/ω，不是 E。"),
            miss(E * w, "Divide the energy by ω.", "能量要除以 ω。"),
            miss(
              (2 * Math.PI * E) / w,
              "2πE/ω is the area of the orbit in phase space; P is that area over 2π.",
              "2πE/ω 是相空间中轨道的面积；P 是它除以 2π。",
            ),
          ]
        : [
            miss(Math.atan2(q, p), "tan Q = mωq/p: include mω.", "tan Q = mωq/p：要包括 mω。"),
            miss(Math.atan2(p, m * w * q), "The ratio is upside down: tan Q = mωq/p.", "比值颠倒了：tan Q = mωq/p。"),
            miss((Math.atan2(m * w * q, p) * 180) / Math.PI, "Give the angle in radians.", "角度要用弧度表示。"),
          ],
      reason: isP
        ? t(
            `The energy is $E = \\frac{p^{2}}{2m} + \\frac{1}{2}m\\omega^{2}q^{2} = \\frac{${p}^{2}}{2 \\times ${m}} + \\frac{1}{2} \\times ${m} \\times ${w}^{2} \\times ${q}^{2} = ${sh(E)}\\ \\mathrm{J}$.

$$P = \\frac{E}{\\omega} = \\frac{${sh(E)}}{${w}} \\approx ${qv(P, "J·s")}.$$`,
            `能量 $E = \\frac{p^{2}}{2m} + \\frac{1}{2}m\\omega^{2}q^{2} = \\frac{${p}^{2}}{2 \\times ${m}} + \\frac{1}{2} \\times ${m} \\times ${w}^{2} \\times ${q}^{2} = ${sh(E)}\\ \\mathrm{J}$。

$$P = \\frac{E}{\\omega} = \\frac{${sh(E)}}{${w}} \\approx ${qv(P, "J·s")}.$$`,
          )
        : t(
            `Dividing the two equations, $\\tan Q = \\frac{m\\omega q}{p} = \\frac{${m} \\times ${w} \\times ${q}}{${p}} = ${sh((m * w * q) / p)}$.

$$Q = \\arctan ${sh((m * w * q) / p)} \\approx ${qv(Q, "rad")}.$$`,
            `两式相除，$\\tan Q = \\frac{m\\omega q}{p} = \\frac{${m} \\times ${w} \\times ${q}}{${p}} = ${sh((m * w * q) / p)}$。

$$Q = \\arctan ${sh((m * w * q) / p)} \\approx ${qv(Q, "rad")}.$$`,
          ),
      check: isP
        ? t(
            `In the new variables $H = \\omega P = ${w} \\times ${sh(P)} = ${sh(E)}\\ \\mathrm{J}$, the energy again. ✓`,
            `在新变量中 $H = \\omega P = ${w} \\times ${sh(P)} = ${sh(E)}\\ \\mathrm{J}$，又得到能量。✓`,
          )
        : t(
            `With $P = E/\\omega = ${sh(P)}\\ \\mathrm{J \\cdot s}$, $\\sqrt{2P/(m\\omega)}\\sin Q = ${sh(Math.sqrt((2 * P) / (m * w)) * Math.sin(Q))}\\ \\mathrm{m}$, which is $q$. ✓`,
            `取 $P = E/\\omega = ${sh(P)}\\ \\mathrm{J \\cdot s}$，$\\sqrt{2P/(m\\omega)}\\sin Q = ${sh(Math.sqrt((2 * P) / (m * w)) * Math.sin(Q))}\\ \\mathrm{m}$，正是 $q$。✓`,
          ),
    };
  },
);

/** canonicalTransformations teaches the Poisson-bracket test for a canonical transformation, choosing a constant to make one canonical, and the action and angle of an oscillator. */
export const canonicalTransformations: TopicDef = {
  id: "canonical-transformations",
  title: t("Canonical Transformations", "正则变换"),
  summary: t(
    "Test a change of variables with {Q, P} = 1, choose a constant to make a transformation canonical, and find the action E/ω and the angle of an oscillator.",
    "用 {Q, P} = 1 检验变量变换，选择常量使变换成为正则变换，求振子的作用量 E/ω 和角变量。",
  ),
  strand: "mechanics",
  prerequisites: ["poisson-brackets"],
  encompasses: [],
  intro: t(
    `In Lagrangian mechanics you may choose any coordinates you like. Hamiltonian mechanics allows far more: new coordinates and new momenta can both be mixtures of the old ones, as long as Hamilton's equations keep their form.

Such changes are called canonical transformations. They can turn a coordinate into a momentum and back, and the clever ones turn a hard problem into one where every coordinate is cyclic and the motion is trivial.

In this lesson you test transformations with a single Poisson bracket, fix free constants to make them canonical, and use the transformation that turns the harmonic oscillator into a steadily turning angle and a constant action.`,
    `在拉格朗日力学中，坐标可以随意选。哈密顿力学允许的更多：新坐标和新动量都可以是旧变量的混合，只要哈密顿方程保持形式即可。

这样的变换叫做正则变换。它们可以把坐标变成动量，再变回来；巧妙的变换能把难题变成每个坐标都是循环坐标、运动一目了然的问题。

这节课用一个泊松括号检验变换，确定待定常量使变换成为正则变换，并使用把谐振子变成均匀转动的角变量和恒定作用量的变换。`,
  ),
  knowledgePoints: [canonicalTestKP, constantKP, actionAngleKP],
};

// Adiabatic invariants

/** boxCases are a starting width in cm, a starting speed in m/s, and a final width in cm. */
const boxCases: readonly (readonly [number, number, number])[] = [
  [50, 2, 25],
  [40, 3, 60],
  [100, 1.5, 40],
  [30, 4, 10],
  [80, 0.5, 120],
  [20, 6, 50],
  [60, 2.5, 15],
  [45, 1, 90],
  [10, 8, 4],
  [75, 3, 30],
  [25, 2, 100],
  [36, 5, 12],
];

const boxKP = quantityKP(
  "ball-between-slowly-moving-walls",
  t("A ball between slowly moving walls", "在缓慢移动的墙之间的球"),
  t(
    `A system whose parameters change **slowly** compared with its own motion keeps certain quantities almost exactly fixed: its **adiabatic invariants**. For any periodic motion the invariant is the action

$$J = \\oint p\\,dq,$$

the area its orbit encloses in phase space. A ball bouncing elastically between two walls a distance $L$ apart has momentum $\\pm mv$ over a path of length $2L$, so $J = 2mvL$, and as the walls move slowly,

$$vL = \\text{constant}.$$

Pushing the walls together speeds the ball up: each bounce off an approaching wall adds a little speed.

> **Watch out.** It is $vL$ that stays fixed, so the **energy** goes as $1/L^{2}$.`,
    `参数相对于系统自身运动**缓慢**变化时，系统的某些量几乎精确地保持不变：这就是**浸渐不变量**。对任何周期运动，不变量是作用量

$$J = \\oint p\\,dq,$$

即轨道在相空间中围成的面积。在相距 $L$ 的两墙之间弹性往返的球，在长 $2L$ 的路径上动量为 $\\pm mv$，所以 $J = 2mvL$；墙缓慢移动时，

$$vL = \\text{常量}.$$

把两墙推近会使球加速：每次从迎面而来的墙上弹回，速率都增加一点。

> **注意。** 保持不变的是 $vL$，所以**能量**与 $1/L^{2}$ 成正比。`,
  ),
  boxCases,
  ([L0, v0, L]) => {
    const v = (v0 * L0) / L;
    return {
      prompt: t(
        `A small ball bounces elastically back and forth at $${v0}\\ \\mathrm{m/s}$ between two walls $${L0}\\ \\mathrm{cm}$ apart, on a frictionless floor. One wall is moved very slowly until they are $${L}\\ \\mathrm{cm}$ apart. How fast is the ball moving then?`,
        `在光滑地面上，一个小球以 $${v0}\\ \\mathrm{m/s}$ 在相距 $${L0}\\ \\mathrm{cm}$ 的两墙之间来回弹性碰撞。一面墙被非常缓慢地移动，直到两墙相距 $${L}\\ \\mathrm{cm}$。此时球的速率是多少？`,
      ),
      answer: v,
      unit: "m/s",
      mistakes: [
        miss((v0 * L) / L0, "Closer walls mean a faster ball: vL is constant.", "墙越近球越快：vL 是常量。"),
        miss(v0 * Math.sqrt(L0 / L), "It is v, not v², that goes as 1/L.", "与 1/L 成正比的是 v，不是 v²。"),
        miss(
          v0,
          "Each bounce off a moving wall changes the speed a little; over many bounces vL stays fixed.",
          "每次从移动的墙上弹回，速率都略有改变；多次之后保持不变的是 vL。",
        ),
      ],
      reason: t(
        `The action $J = 2mvL$ is an adiabatic invariant, so $vL$ stays fixed:

$$v = v_0\\frac{L_0}{L} = ${v0} \\times \\frac{${L0}}{${L}} = ${qv(v, "m/s")}.$$`,
        `作用量 $J = 2mvL$ 是浸渐不变量，所以 $vL$ 保持不变：

$$v = v_0\\frac{L_0}{L} = ${v0} \\times \\frac{${L0}}{${L}} = ${qv(v, "m/s")}.$$`,
      ),
      check: t(
        `${L < L0 ? "The walls came closer and the ball sped up" : "The walls moved apart and the ball slowed"}, by the factor $${sh(L0 / L)}$; its energy changed by $${sh((L0 / L) ** 2)}$, the work done on it by the moving wall. ✓`,
        `${L < L0 ? "两墙靠近，球加速" : "两墙分开，球减速"}，速率变为 $${sh(L0 / L)}$ 倍；能量变为 $${sh((L0 / L) ** 2)}$ 倍，差额是移动的墙对它做的功。✓`,
      ),
    };
  },
);

/** pendulumCases are a starting length in m, a starting amplitude in degrees, and a final length in m. */
const pendulumCases: readonly (readonly [number, number, number])[] = [
  [1, 8, 2],
  [2, 10, 1],
  [0.5, 6, 2],
  [3, 4, 1],
  [1.5, 12, 0.5],
  [1, 5, 4],
  [4, 3, 1],
  [0.8, 9, 2.4],
  [2.5, 6, 10],
  [1.2, 10, 0.3],
  [5, 2, 1.25],
  [0.6, 7, 1.8],
];

const pendulumKP = quantityKP(
  "slowly-lengthened-pendulum",
  t("A slowly lengthened pendulum", "缓慢加长的单摆"),
  t(
    `For an oscillator the adiabatic invariant is $J = 2\\pi E/\\omega$, so $E/\\omega$ stays fixed when its parameters change slowly. A pendulum of length $L$ swinging through a small angle $\\theta_0$ has

$$E = \\frac{1}{2}mgL\\theta_0^{2},\\qquad \\omega = \\sqrt{g/L},\\qquad \\frac{E}{\\omega} \\propto L^{3/2}\\theta_0^{2}.$$

So if its string is slowly pulled in or let out,

$$\\theta_0 \\propto L^{-3/4}.$$

Shortening the string makes the swing wider in angle: the hand pulling the string does work against the tension, which is largest at the bottom of each swing.

> **Watch out.** The power is $-\\tfrac{3}{4}$, from $\\theta_0^{2}L^{3/2}$ = constant; it is neither $-\\tfrac{1}{2}$ nor $-1$.`,
    `对振子，浸渐不变量是 $J = 2\\pi E/\\omega$，所以参数缓慢变化时 $E/\\omega$ 保持不变。长 $L$、以小角度 $\\theta_0$ 摆动的单摆有

$$E = \\frac{1}{2}mgL\\theta_0^{2},\\qquad \\omega = \\sqrt{g/L},\\qquad \\frac{E}{\\omega} \\propto L^{3/2}\\theta_0^{2}.$$

所以如果缓慢收短或放长摆线，

$$\\theta_0 \\propto L^{-3/4}.$$

收短摆线使摆动的角度变大：拉线的手克服张力做功，而张力在每次摆到最低点时最大。

> **注意。** 幂次是 $-\\tfrac{3}{4}$，来自 $\\theta_0^{2}L^{3/2}$ = 常量；既不是 $-\\tfrac{1}{2}$ 也不是 $-1$。`,
  ),
  pendulumCases,
  ([L0, th0, L]) => {
    const th = th0 * (L / L0) ** -0.75;
    return {
      prompt: t(
        `A pendulum $${L0}\\ \\mathrm{m}$ long swings with an amplitude of $${th0}^\\circ$. Its string is ${L < L0 ? "pulled up through the support" : "let out through the support"} very slowly until it is $${L}\\ \\mathrm{m}$ long. What is the amplitude then?`,
        `长 $${L0}\\ \\mathrm{m}$ 的单摆以 $${th0}^\\circ$ 的振幅摆动。摆线穿过悬点被非常缓慢地${L < L0 ? "往上拉" : "往下放"}，直到长 $${L}\\ \\mathrm{m}$。此时振幅是多少？`,
      ),
      answer: th,
      unit: "°",
      mistakes: [
        miss(th0 * (L / L0) ** -0.5, "E/ω ∝ L^{3/2}θ₀², so θ₀ ∝ L^{−3/4}.", "E/ω ∝ L^{3/2}θ₀²，所以 θ₀ ∝ L^{−3/4}。"),
        miss(th0 * (L / L0) ** 0.75, "A shorter string gives a wider swing: the power is negative.", "摆线越短摆角越大：幂次为负。"),
        miss(
          (th0 * L0) / L,
          "Keeping the arc length Lθ₀ fixed is not the invariant; E/ω is.",
          "保持弧长 Lθ₀ 不变并不是不变量；不变量是 E/ω。",
        ),
        miss(th0, "The amplitude changes; E/ω stays fixed.", "振幅会变；保持不变的是 E/ω。"),
      ],
      reason: t(
        `$E/\\omega \\propto L^{3/2}\\theta_0^{2}$ stays fixed, so $\\theta_0 \\propto L^{-3/4}$:

$$\\theta = ${th0}^\\circ \\times \\left(\\frac{${L}}{${L0}}\\right)^{-3/4} \\approx ${qv(th, "°")}.$$`,
        `$E/\\omega \\propto L^{3/2}\\theta_0^{2}$ 保持不变，所以 $\\theta_0 \\propto L^{-3/4}$：

$$\\theta = ${th0}^\\circ \\times \\left(\\frac{${L}}{${L0}}\\right)^{-3/4} \\approx ${qv(th, "°")}.$$`,
      ),
      check: t(
        `$L^{3/2}\\theta^{2}$ is $${sh(L0 ** 1.5 * th0 * th0)}$ before and $${sh(L ** 1.5 * th * th)}$ after, in units of $\\mathrm{m^{3/2}}$ and degrees squared. ✓`,
        `$L^{3/2}\\theta^{2}$ 之前是 $${sh(L0 ** 1.5 * th0 * th0)}$，之后是 $${sh(L ** 1.5 * th * th)}$（单位为 $\\mathrm{m^{3/2}}$ 与度的平方）。✓`,
      ),
    };
  },
);

/** mirrorFieldCases say whether the loss-cone angle ("cone") or the field where a particle turns back ("turn") is asked, the field at the weakest point in T, and the strongest field in T or the pitch angle there in degrees. */
const mirrorFieldCases: readonly (readonly ["cone" | "turn", number, number])[] = [
  ["cone", 1, 4],
  ["cone", 0.5, 5],
  ["cone", 2, 10],
  ["cone", 0.1, 0.4],
  ["cone", 3e-5, 6e-5],
  ["cone", 1, 20],
  ["turn", 1, 30],
  ["turn", 0.5, 45],
  ["turn", 2, 60],
  ["turn", 3e-5, 20],
  ["turn", 0.2, 50],
  ["turn", 1.5, 35],
];

const magneticMirrorKP = quantityKP(
  "magnetic-mirrors",
  t("Magnetic mirrors", "磁镜"),
  t(
    `A charge circling a magnetic field line has an adiabatic invariant too. If the field changes slowly along its path, the **magnetic moment**

$$\\mu = \\frac{mv_\\perp^{2}}{2B}$$

stays fixed, where $v_\\perp$ is the velocity across the field. The magnetic force does no work, so the speed $v$ is constant too. As the charge moves into a stronger field, $v_\\perp^{2}$ grows in proportion to $B$, taking speed from the motion along the field, until that motion stops and the charge turns back: a **magnetic mirror**.

A charge crossing the weakest field $B_0$ at pitch angle $\\alpha_0$ to the field has $v_\\perp = v\\sin\\alpha_0$, and it turns back where

$$B = \\frac{B_0}{\\sin^{2}\\alpha_0}.$$

If that exceeds the strongest field $B_{\\max}$, it escapes. The **loss cone** holds the pitch angles below $\\alpha_c$, with $\\sin^{2}\\alpha_c = B_0/B_{\\max}$. The Earth's radiation belts are charges trapped this way.

> **Watch out.** The ratio of fields equals $\\sin^{2}\\alpha$, so take a **square root** before the arcsine.`,
    `绕磁感线回旋的电荷也有浸渐不变量。如果沿它的路径磁场缓慢变化，**磁矩**

$$\\mu = \\frac{mv_\\perp^{2}}{2B}$$

保持不变，$v_\\perp$ 是垂直于磁场的速度。磁力不做功，所以速率 $v$ 也不变。电荷进入较强的磁场时，$v_\\perp^{2}$ 与 $B$ 成正比地增大，从沿磁场的运动中夺走速率，直到沿磁场的运动停止，电荷折返：这就是**磁镜**。

以与磁场成投掷角 $\\alpha_0$ 穿过最弱磁场 $B_0$ 的电荷，$v_\\perp = v\\sin\\alpha_0$，它在

$$B = \\frac{B_0}{\\sin^{2}\\alpha_0}$$

处折返。如果这超过了最强磁场 $B_{\\max}$，它就逃逸。**损失锥**包含小于 $\\alpha_c$ 的投掷角，$\\sin^{2}\\alpha_c = B_0/B_{\\max}$。地球的辐射带就是以这种方式被俘获的电荷。

> **注意。** 磁场之比等于 $\\sin^{2}\\alpha$，所以取反正弦之前要先**开平方**。`,
  ),
  mirrorFieldCases,
  ([what, B0, x]) => {
    if (what === "cone") {
      const Bmax = x;
      const a = (Math.asin(Math.sqrt(B0 / Bmax)) * 180) / Math.PI;
      return {
        prompt: t(
          `In a magnetic bottle the field is $${sh(B0)}\\ \\mathrm{T}$ at the middle and $${sh(Bmax)}\\ \\mathrm{T}$ at the ends. Charged particles crossing the middle at too small a pitch angle escape through the ends. What is the largest such angle, the edge of the loss cone?`,
          `磁瓶中部的磁场为 $${sh(B0)}\\ \\mathrm{T}$，两端为 $${sh(Bmax)}\\ \\mathrm{T}$。以太小的投掷角穿过中部的带电粒子会从两端逃逸。这样的最大角，即损失锥的边缘，是多少？`,
        ),
        answer: a,
        unit: "°",
        mistakes: [
          miss(
            (Math.asin(B0 / Bmax) * 180) / Math.PI,
            "B₀/B_max is sin²α, so take its square root first.",
            "B₀/B_max 是 sin²α，要先开平方。",
          ),
          miss(
            (Math.acos(Math.sqrt(B0 / Bmax)) * 180) / Math.PI,
            "The pitch angle is measured from the field, so v_⊥ = v sin α.",
            "投掷角从磁场方向量起，所以 v_⊥ = v sin α。",
          ),
          miss(Math.asin(Math.sqrt(B0 / Bmax)), "Give the angle in degrees.", "角度要用度表示。"),
        ],
        reason: t(
          `A particle just reaches the strongest field before turning back if $\\sin^{2}\\alpha_c = \\frac{B_0}{B_{\\max}} = \\frac{${sh(B0)}}{${sh(Bmax)}} = ${sh(B0 / Bmax)}$.

$$\\alpha_c = \\arcsin\\sqrt{${sh(B0 / Bmax)}} \\approx ${qv(a, "°")}.$$`,
          `如果 $\\sin^{2}\\alpha_c = \\frac{B_0}{B_{\\max}} = \\frac{${sh(B0)}}{${sh(Bmax)}} = ${sh(B0 / Bmax)}$，粒子恰好在最强磁场处折返。

$$\\alpha_c = \\arcsin\\sqrt{${sh(B0 / Bmax)}} \\approx ${qv(a, "°")}.$$`,
        ),
        check: t(
          `A stronger ratio of fields would shrink the cone; with a ratio of $${sh(Bmax / B0)}$, particles with pitch angles above $${sh(a)}^\\circ$ are trapped. ✓`,
          `磁场之比越大，损失锥越小；比值为 $${sh(Bmax / B0)}$ 时，投掷角大于 $${sh(a)}^\\circ$ 的粒子被俘获。✓`,
        ),
      };
    }
    const alpha = x;
    const s2 = Math.sin((alpha * Math.PI) / 180) ** 2;
    const B = B0 / s2;
    return {
      prompt: t(
        `A proton crosses the weakest point of a magnetic field, $${sh(B0)}\\ \\mathrm{T}$, at a pitch angle of $${alpha}^\\circ$ to the field. Moving along the field line into stronger field, at what field strength does it turn back?`,
        `一个质子以与磁场成 $${alpha}^\\circ$ 的投掷角穿过磁场最弱处，那里磁场为 $${sh(B0)}\\ \\mathrm{T}$。它沿磁感线进入较强的磁场，在磁场多强处折返？`,
      ),
      answer: B,
      unit: "T",
      mistakes: [
        miss(
          B0 / Math.sin((alpha * Math.PI) / 180),
          "μ = mv_⊥²/(2B): B grows as sin², not sin.",
          "μ = mv_⊥²/(2B)：B 按 sin² 增长，而不是 sin。",
        ),
        miss(B0 * s2, "The particle turns back in a stronger field: divide by sin²α.", "粒子在更强的磁场处折返：要除以 sin²α。"),
        miss(
          B0 / Math.cos((alpha * Math.PI) / 180) ** 2,
          "v_⊥ = v sin α, with α measured from the field.",
          "v_⊥ = v sin α，α 从磁场方向量起。",
        ),
      ],
      reason: t(
        `$v_\\perp^{2}/B$ stays fixed and the speed is constant. The particle turns back when all its speed is across the field, $v_\\perp = v$:

$$B = \\frac{B_0}{\\sin^{2}\\alpha_0} = \\frac{${sh(B0)}}{\\sin^{2}${alpha}^\\circ} = \\frac{${sh(B0)}}{${sh(s2)}} \\approx ${qv(B, "T")}.$$`,
        `$v_\\perp^{2}/B$ 保持不变，速率也不变。当全部速率都垂直于磁场，即 $v_\\perp = v$ 时，粒子折返：

$$B = \\frac{B_0}{\\sin^{2}\\alpha_0} = \\frac{${sh(B0)}}{\\sin^{2}${alpha}^\\circ} = \\frac{${sh(B0)}}{${sh(s2)}} \\approx ${qv(B, "T")}.$$`,
      ),
      check: t(
        `The field at the turning point is $${sh(1 / s2)}$ times the weakest field; a particle at $90^\\circ$ would turn back at once, as $\\sin 90^\\circ = 1$. ✓`,
        `折返点的磁场是最弱磁场的 $${sh(1 / s2)}$ 倍；投掷角为 $90^\\circ$ 的粒子会立即折返，因为 $\\sin 90^\\circ = 1$。✓`,
      ),
    };
  },
);

/** adiabaticInvariants teaches the action vL of a ball between moving walls, the amplitude of a slowly lengthened pendulum, and magnetic mirrors. */
export const adiabaticInvariants: TopicDef = {
  id: "adiabatic-invariants",
  title: t("Adiabatic Invariants", "浸渐不变量"),
  summary: t(
    "Use the action ∮p dq as an adiabatic invariant: vL for a ball between slowly moving walls, θ₀ ∝ L^(−3/4) for a slowly lengthened pendulum, and v⊥²/B for a charge in a magnetic mirror.",
    "把作用量 ∮p dq 用作浸渐不变量：缓慢移动的墙之间的球 vL 不变，缓慢加长的单摆 θ₀ ∝ L^(−3/4)，磁镜中电荷的 v⊥²/B 不变。",
  ),
  strand: "mechanics",
  prerequisites: ["phase-space-and-liouvilles-theorem"],
  encompasses: [],
  intro: t(
    `Pull a swinging pendulum's string slowly up through its support and the swing grows wider. Push a piston slowly into a gas and its molecules speed up. Energy is not conserved in either case: something is doing work. Is anything conserved?

Yes. When a system's parameters change slowly compared with its own motion, the area its orbit encloses in phase space, the action, hardly changes. Such a quantity is an adiabatic invariant.

This lesson uses the action to follow a ball between moving walls, a pendulum whose string is pulled in, and a charged particle spiralling into a stronger magnetic field, where it is turned back as if by a mirror.`,
    `把正在摆动的单摆的摆线穿过悬点缓慢往上拉，摆幅会变大。把活塞缓慢推入气体，分子会加速。这两种情形中能量都不守恒：有东西在做功。还有什么守恒吗？

有。当系统参数的变化相对于它自身的运动很缓慢时，轨道在相空间中围成的面积，即作用量，几乎不变。这样的量叫做浸渐不变量。

这节课用作用量跟踪移动的墙之间的球、摆线被收短的单摆，以及螺旋进入较强磁场的带电粒子，它会像遇到镜子一样被反射回来。`,
  ),
  knowledgePoints: [boxKP, pendulumKP, magneticMirrorKP],
};

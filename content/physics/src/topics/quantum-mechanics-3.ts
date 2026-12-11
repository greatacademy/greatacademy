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

/** HB2M is ħ²/2mₑ for an electron, in eV·nm². */
const HB2M = 0.0380998;
/** BOX is π²ħ²/2mₑ, the ground-state energy of an electron in a box of width 1 nm, in eV. */
const BOX = Math.PI ** 2 * HB2M;
/** MUB is the Bohr magneton in meV/T. */
const MUB = 0.0578838;
/** H_OVER_E is the flux quantum h/e in units of 10⁻¹⁵ T·m². */
const H_OVER_E = 4.135667696;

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
    return quantityProblem({
      prompt: w.prompt,
      answer: num(w.answer),
      unit: w.unit,
      ...(kept.length > 0 && { mistakes: kept.map((m) => ({ value: num(m.x), why: m.why })) }),
      solution: withCheck(w.reason, w.check),
    });
  },
});

const electron = t(
  "Take $\\hbar^2/2m_e = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$ for the electron.",
  "电子取 $\\hbar^2/2m_e = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$。",
);
const withT = (a: Text, b: Text): Text => t(`${a.en} ${b.en}`, `${a["zh-CN"]}${b["zh-CN"]}`);

// Tunnelling through a rectangular barrier

/** kappa is the decay constant inside a barrier of height V0 for an electron of energy E, in 1/nm. */
const kappa = (V0: number, E: number): number => Math.sqrt((V0 - E) / HB2M);
/** exactT is the transmission of an electron through a rectangular barrier when E < V0. */
const exactT = (V0: number, E: number, a: number): number => 1 / (1 + (V0 ** 2 * Math.sinh(kappa(V0, E) * a) ** 2) / (4 * E * (V0 - E)));

const exactCases: readonly (readonly [number, number, number])[] = [
  [1, 0.5, 0.5],
  [2, 1, 0.3],
  [1, 0.25, 0.4],
  [3, 1, 0.2],
  [0.5, 0.2, 1],
  [1.5, 0.5, 0.4],
  [2, 0.5, 0.3],
  [4, 2, 0.2],
  [1, 0.75, 0.6],
  [0.8, 0.4, 0.7],
  [5, 2, 0.15],
  [2.5, 1, 0.25],
];

const exactKP = quantityKP(
  "transmission-through-a-rectangular-barrier",
  t("The exact transmission through a barrier", "穿过势垒的精确透射率"),
  t(
    `A barrier of height $V_0$ and width $a$ stands in the path of a particle of energy $E < V_0$. Inside, the wave function is a mix of $e^{\\kappa x}$ and $e^{-\\kappa x}$ with

$$\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}.$$

Matching $\\psi$ and $\\psi'$ at both edges gives the **transmission coefficient**

$$T = \\left[1 + \\frac{V_0^2 \\sinh^2(\\kappa a)}{4E(V_0 - E)}\\right]^{-1}.$$

It is never zero: the particle tunnels. As $a \\to 0$ the barrier vanishes and $T \\to 1$.

> **Watch out.** The function is the hyperbolic sine, not the sine: inside the barrier the wave does not oscillate. And $\\kappa$ uses $V_0 - E$, not $V_0$.`,
    `高为 $V_0$、宽为 $a$ 的势垒挡在能量 $E < V_0$ 的粒子前面。势垒内波函数是 $e^{\\kappa x}$ 与 $e^{-\\kappa x}$ 的组合，

$$\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}$$

在两侧边界上衔接 $\\psi$ 与 $\\psi'$，得到**透射系数**

$$T = \\left[1 + \\frac{V_0^2 \\sinh^2(\\kappa a)}{4E(V_0 - E)}\\right]^{-1}$$

它从不为零：粒子隧穿过去。当 $a \\to 0$ 时势垒消失，$T \\to 1$。

> **注意。** 这里是双曲正弦，不是正弦：势垒内波不振荡。$\\kappa$ 用的是 $V_0 - E$，不是 $V_0$。`,
  ),
  exactCases,
  ([V0, E, a]) => {
    const k = kappa(V0, E);
    const T = exactT(V0, E, a);
    const R = 1 - T;
    return {
      prompt: withT(
        t(
          `An electron of energy $${E}\\ \\mathrm{eV}$ meets a rectangular barrier $${V0}\\ \\mathrm{eV}$ high and $${a}\\ \\mathrm{nm}$ wide. What fraction of the incident electrons is transmitted?`,
          `能量为 $${E}\\ \\mathrm{eV}$ 的电子遇到高 $${V0}\\ \\mathrm{eV}$、宽 $${a}\\ \\mathrm{nm}$ 的矩形势垒。入射电子中透射过去的比例是多少？`,
        ),
        electron,
      ),
      answer: T,
      unit: "",
      mistakes: [
        miss(
          Math.exp(-2 * k * a),
          "e^(−2κa) alone drops the prefactor and is only rough for a thin barrier; use the exact formula.",
          "只用 e^(−2κa) 丢了前面的系数，对薄势垒也很粗糙；要用精确公式。",
        ),
        miss(
          1 / (1 + (V0 ** 2 * Math.sin(k * a) ** 2) / (4 * E * (V0 - E))),
          "Inside the barrier the wave decays, so the formula has sinh, not sin.",
          "势垒内波是衰减的，公式中是 sinh，不是 sin。",
        ),
        miss(R, "That is the reflected fraction 1 − T.", "这是反射比例 1 − T。"),
      ],
      reason: t(
        `$\\kappa = \\sqrt{(${V0} - ${E})/0.0381} = ${sh(k)}\\ \\mathrm{nm^{-1}}$, so $\\kappa a = ${sh(k * a)}$ and $\\sinh^2(\\kappa a) = ${sh(Math.sinh(k * a) ** 2)}$. Then $T = [1 + ${V0}^2 \\times ${sh(Math.sinh(k * a) ** 2)}/(4 \\times ${E} \\times ${sh(V0 - E)})]^{-1} = ${sh(T)}$.`,
        `$\\kappa = \\sqrt{(${V0} - ${E})/0.0381} = ${sh(k)}\\ \\mathrm{nm^{-1}}$，所以 $\\kappa a = ${sh(k * a)}$，$\\sinh^2(\\kappa a) = ${sh(Math.sinh(k * a) ** 2)}$。于是 $T = [1 + ${V0}^2 \\times ${sh(Math.sinh(k * a) ** 2)}/(4 \\times ${E} \\times ${sh(V0 - E)})]^{-1} = ${sh(T)}$。`,
      ),
      check: t(
        `$T$ lies between 0 and 1, and the reflected fraction $R = ${sh(R)}$ makes $T + R = 1$. ✓`,
        `$T$ 在 0 与 1 之间，反射比例 $R = ${sh(R)}$，满足 $T + R = 1$。✓`,
      ),
    };
  },
);

const thickCases: readonly (readonly [number, number, number])[] = [
  [1, 0.5, 1.5],
  [2, 1, 1],
  [5, 2, 0.8],
  [3, 1, 1],
  [1, 0.2, 2],
  [10, 5, 0.5],
  [4, 1, 0.8],
  [2, 0.5, 1.5],
  [6, 3, 0.6],
  [1.5, 0.5, 2],
  [8, 4, 0.5],
  [3, 2, 1.2],
];

const thickKP = quantityKP(
  "tunnelling-through-a-thick-barrier",
  t("Tunnelling through a thick barrier", "穿过厚势垒的隧穿"),
  t(
    `When $\\kappa a \\gg 1$ the hyperbolic sine is nearly $\\tfrac12 e^{\\kappa a}$, and the exact transmission becomes

$$T \\approx 16\\,\\frac{E}{V_0}\\left(1 - \\frac{E}{V_0}\\right) e^{-2\\kappa a}.$$

The exponential does almost all the work: adding a fraction of a nanometre to the width can cut $T$ a thousandfold. This is why a scanning tunnelling microscope is so sensitive to the gap.

> **Watch out.** The exponent is $2\\kappa a$, because $T$ goes as the square of the amplitude, which falls as $e^{-\\kappa a}$. Keep the prefactor $16\\,\\varepsilon(1 - \\varepsilon)$ with $\\varepsilon = E/V_0$.`,
    `当 $\\kappa a \\gg 1$ 时，双曲正弦近似为 $\\tfrac12 e^{\\kappa a}$，精确透射率变为

$$T \\approx 16\\,\\frac{E}{V_0}\\left(1 - \\frac{E}{V_0}\\right) e^{-2\\kappa a}$$

几乎全部作用来自指数：宽度增加零点几纳米就能让 $T$ 降低上千倍。这就是扫描隧道显微镜对间隙如此敏感的原因。

> **注意。** 指数是 $2\\kappa a$，因为 $T$ 是振幅的平方，而振幅按 $e^{-\\kappa a}$ 衰减。别丢掉系数 $16\\,\\varepsilon(1 - \\varepsilon)$，其中 $\\varepsilon = E/V_0$。`,
  ),
  thickCases,
  ([V0, E, a]) => {
    const k = kappa(V0, E);
    const eps = E / V0;
    const pre = 16 * eps * (1 - eps);
    const T = pre * Math.exp(-2 * k * a);
    return {
      prompt: withT(
        t(
          `An electron of energy $${E}\\ \\mathrm{eV}$ meets a barrier $${V0}\\ \\mathrm{eV}$ high and $${a}\\ \\mathrm{nm}$ thick. Estimate its transmission with the thick-barrier formula.`,
          `能量为 $${E}\\ \\mathrm{eV}$ 的电子遇到高 $${V0}\\ \\mathrm{eV}$、厚 $${a}\\ \\mathrm{nm}$ 的势垒。用厚势垒公式估算它的透射率。`,
        ),
        electron,
      ),
      answer: T,
      unit: "",
      mistakes: [
        miss(Math.exp(-2 * k * a), "The prefactor 16ε(1 − ε) is missing.", "漏了系数 16ε(1 − ε)。"),
        miss(
          pre * Math.exp(-k * a),
          "T is the square of the amplitude: the exponent is 2κa, not κa.",
          "T 是振幅的平方：指数是 2κa，不是 κa。",
        ),
        miss(pre * Math.exp(-2 * Math.sqrt(V0 / HB2M) * a), "κ depends on V₀ − E, not on V₀ alone.", "κ 取决于 V₀ − E，而不只是 V₀。"),
      ],
      reason: t(
        `$\\kappa = \\sqrt{${sh(V0 - E)}/0.0381} = ${sh(k)}\\ \\mathrm{nm^{-1}}$, so $2\\kappa a = ${sh(2 * k * a)}$. With $\\varepsilon = ${sh(eps)}$ the prefactor is $16 \\times ${sh(eps)} \\times ${sh(1 - eps)} = ${sh(pre)}$, and $T \\approx ${sh(pre)}\\,e^{-${sh(2 * k * a)}} = ${sh(T)}$.`,
        `$\\kappa = \\sqrt{${sh(V0 - E)}/0.0381} = ${sh(k)}\\ \\mathrm{nm^{-1}}$，所以 $2\\kappa a = ${sh(2 * k * a)}$。$\\varepsilon = ${sh(eps)}$ 时系数为 $16 \\times ${sh(eps)} \\times ${sh(1 - eps)} = ${sh(pre)}$，$T \\approx ${sh(pre)}\\,e^{-${sh(2 * k * a)}} = ${sh(T)}$。`,
      ),
      check: t(
        `$\\kappa a = ${sh(k * a)}$ is well above 1, so the estimate is good: the exact formula gives $${sh(exactT(V0, E, a))}$. ✓`,
        `$\\kappa a = ${sh(k * a)}$ 远大于 1，估算可靠：精确公式给出 $${sh(exactT(V0, E, a))}$。✓`,
      ),
    };
  },
);

const resonanceCases: readonly (readonly [number, number, number])[] = [
  [1, 1, 1],
  [2, 0.5, 1],
  [0.5, 1, 2],
  [3, 0.8, 1],
  [1, 2, 3],
  [2, 1, 2],
  [5, 0.6, 1],
  [0.2, 1.5, 2],
  [1.5, 0.7, 2],
  [4, 1.2, 3],
  [0.8, 2, 4],
  [2.5, 0.4, 1],
];

const resonanceKP = quantityKP(
  "resonant-transmission-over-a-barrier",
  t("Resonant transmission over a barrier", "越过势垒的共振透射"),
  t(
    `When $E > V_0$ the wave inside the barrier oscillates with $k' = \\sqrt{2m(E - V_0)}/\\hbar$, and

$$T = \\left[1 + \\frac{V_0^2 \\sin^2(k'a)}{4E(E - V_0)}\\right]^{-1}.$$

A classical particle would always pass, but the quantum one is partly reflected. Only when the barrier holds a whole number of half wavelengths, $k'a = n\\pi$, is the reflection zero. Those **transmission resonances** lie at

$$E_n = V_0 + n^2\\,\\frac{\\pi^2\\hbar^2}{2ma^2}.$$

> **Watch out.** The resonances are the box energies measured from the top of the barrier, so add $V_0$. A well of depth $V_0$ has the same condition with $E_n = -V_0 + \\dots$.`,
    `当 $E > V_0$ 时，势垒内的波以 $k' = \\sqrt{2m(E - V_0)}/\\hbar$ 振荡，

$$T = \\left[1 + \\frac{V_0^2 \\sin^2(k'a)}{4E(E - V_0)}\\right]^{-1}$$

经典粒子总能通过，量子粒子却会被部分反射。只有当势垒内恰好容纳整数个半波长，即 $k'a = n\\pi$ 时，反射才为零。这些**透射共振**位于

$$E_n = V_0 + n^2\\,\\frac{\\pi^2\\hbar^2}{2ma^2}$$

> **注意。** 共振能量是从势垒顶部量起的箱中能级，所以要加上 $V_0$。深为 $V_0$ 的势阱有同样的条件，只是 $E_n = -V_0 + \\dots$。`,
  ),
  resonanceCases,
  ([V0, a, n]) => {
    const step = BOX / a ** 2;
    const E = V0 + n ** 2 * step;
    return {
      prompt: withT(
        t(
          `Electrons pass over a rectangular barrier $${V0}\\ \\mathrm{eV}$ high and $${a}\\ \\mathrm{nm}$ wide. At what energy is the transmission complete for the ${n === 1 ? "first" : n === 2 ? "second" : n === 3 ? "third" : "fourth"} time above the barrier?`,
          `电子越过高 $${V0}\\ \\mathrm{eV}$、宽 $${a}\\ \\mathrm{nm}$ 的矩形势垒。在势垒以上，第 ${n} 次完全透射发生在什么能量？`,
        ),
        electron,
      ),
      answer: E,
      unit: "eV",
      mistakes: [
        miss(n ** 2 * step, "That is measured from the top of the barrier; add V₀.", "这是从势垒顶部量起的；要加上 V₀。"),
        miss(V0 + n * step, "The box energies grow as n², not n.", "箱中能级按 n² 增长，不是 n。"),
        miss(
          V0 + (n * step) / 4,
          "Use k′a = nπ, a whole number of half wavelengths, not of whole wavelengths.",
          "条件是 k′a = nπ，即整数个半波长，不是整数个波长。",
        ),
      ],
      reason: t(
        `$k'a = ${n}\\pi$ gives $E - V_0 = ${n}^2\\pi^2\\hbar^2/2ma^2 = ${n ** 2} \\times ${sh(BOX)}/${a}^2 = ${sh(n ** 2 * step)}\\ \\mathrm{eV}$, so $E = ${V0} + ${sh(n ** 2 * step)} = ${qv(E, "eV")}$.`,
        `$k'a = ${n}\\pi$ 给出 $E - V_0 = ${n}^2\\pi^2\\hbar^2/2ma^2 = ${n ** 2} \\times ${sh(BOX)}/${a}^2 = ${sh(n ** 2 * step)}\\ \\mathrm{eV}$，所以 $E = ${V0} + ${sh(n ** 2 * step)} = ${qv(E, "eV")}$。`,
      ),
      check: t(
        `Then $k' = \\sqrt{${sh(E - V0)}/0.0381} = ${sh(Math.sqrt((E - V0) / HB2M))}\\ \\mathrm{nm^{-1}}$ and $k'a/\\pi = ${sh((Math.sqrt((E - V0) / HB2M) * a) / Math.PI)}$, a whole number, so $\\sin(k'a) = 0$ and $T = 1$. ✓`,
        `此时 $k' = \\sqrt{${sh(E - V0)}/0.0381} = ${sh(Math.sqrt((E - V0) / HB2M))}\\ \\mathrm{nm^{-1}}$，$k'a/\\pi = ${sh((Math.sqrt((E - V0) / HB2M) * a) / Math.PI)}$ 是整数，所以 $\\sin(k'a) = 0$，$T = 1$。✓`,
      ),
    };
  },
);

/** rectangularBarrier is the topic on tunnelling through and passing over a rectangular barrier. */
export const rectangularBarrier: TopicDef = {
  id: "rectangular-barrier",
  title: t("The Rectangular Barrier", "矩形势垒"),
  summary: t(
    "Find the exact transmission of a rectangular barrier, estimate it for a thick barrier with 16ε(1 − ε)e^(−2κa), and locate the resonances where a particle above the barrier passes without reflection.",
    "求矩形势垒的精确透射率，用 16ε(1 − ε)e^(−2κa) 估算厚势垒的透射，并找出势垒上方粒子无反射通过的共振能量。",
  ),
  strand: "modern",
  prerequisites: ["scattering-at-a-step"],
  encompasses: [],
  intro: t(
    `A step reflects part of a wave; a barrier is two steps back to back, and between them the wave either decays or oscillates.

Below the top, the particle tunnels with a probability that falls exponentially with the width. Above it, reflections from the two edges interfere, and at certain energies they cancel completely.

In this lesson we work out both cases exactly and see when a simple estimate is enough.`,
    `势阶会反射一部分波；势垒是背靠背的两个势阶，两者之间的波要么衰减，要么振荡。

能量低于顶部时，粒子以随宽度指数下降的概率隧穿。高于顶部时，两条边的反射相互干涉，在某些能量上完全抵消。

这节课精确求出这两种情况，并看看什么时候用简单估算就够了。`,
  ),
  knowledgePoints: [exactKP, thickKP, resonanceKP],
};

// Sequential Stern–Gerlach experiments

const cos2half = (deg: number): number => Math.cos(rad(deg) / 2) ** 2;

const twoMagnetCases: readonly (readonly [number, number])[] = [
  [1000, 60],
  [800, 90],
  [1200, 30],
  [500, 120],
  [2000, 45],
  [1000, 150],
  [600, 60],
  [900, 90],
  [1600, 120],
  [400, 30],
  [3000, 135],
  [750, 45],
];

const twoMagnetKP = quantityKP(
  "a-spin-sent-through-a-tilted-magnet",
  t("A spin sent through a tilted magnet", "自旋通过倾斜的磁铁"),
  t(
    `A Stern–Gerlach magnet whose field gradient points along a unit vector $\\hat n$ measures $S_n$ and splits a beam of spin-½ atoms in two. An atom in $|{+z}\\rangle$ sent into a magnet tilted by $\\theta$ from $z$ is found up along $\\hat n$ with probability

$$P_+ = |\\langle +n | +z\\rangle|^2 = \\cos^2\\frac{\\theta}{2},$$

and down with $\\sin^2(\\theta/2)$. Out of $N$ atoms, about $N\\cos^2(\\theta/2)$ leave in the upper beam.

> **Watch out.** The angle is halved: spin states turn half as fast as the axis. At $\\theta = 90°$ the split is even, and only at $\\theta = 180°$ do all the atoms go down.`,
    `磁场梯度沿单位矢量 $\\hat n$ 的施特恩–格拉赫磁铁测量 $S_n$，把自旋 ½ 原子束分成两束。处于 $|{+z}\\rangle$ 的原子进入与 $z$ 轴夹角为 $\\theta$ 的磁铁，沿 $\\hat n$ 测得向上的概率为

$$P_+ = |\\langle +n | +z\\rangle|^2 = \\cos^2\\frac{\\theta}{2}，$$

向下的概率为 $\\sin^2(\\theta/2)$。$N$ 个原子中约有 $N\\cos^2(\\theta/2)$ 个进入上束。

> **注意。** 角度要减半：自旋态转动的角度是轴的一半。$\\theta = 90°$ 时对半分开，只有 $\\theta = 180°$ 时原子才全部向下。`,
  ),
  twoMagnetCases,
  ([N, th]) => {
    const up = N * cos2half(th);
    return {
      prompt: t(
        `$${N}$ atoms, all in the state $|{+z}\\rangle$, enter a Stern–Gerlach magnet whose axis is tilted $${th}°$ from $z$. On average, how many leave in the upper beam?`,
        `$${N}$ 个原子都处于 $|{+z}\\rangle$ 态，进入轴线与 $z$ 轴成 $${th}°$ 的施特恩–格拉赫磁铁。平均有多少个原子进入上束？`,
      ),
      answer: up,
      unit: "",
      mistakes: [
        miss(
          N * Math.cos(rad(th)) ** 2,
          "The angle is halved for spin ½: use cos²(θ/2), not cos²θ.",
          "自旋 ½ 的角度要减半：用 cos²(θ/2)，不是 cos²θ。",
        ),
        miss(N - up, "That is the lower beam, N sin²(θ/2).", "这是下束，N sin²(θ/2)。"),
        miss(N * Math.cos(rad(th) / 2), "A probability is the square of the amplitude cos(θ/2).", "概率是振幅 cos(θ/2) 的平方。"),
      ],
      reason: t(
        `$P_+ = \\cos^2(${th}°/2) = ${sh(cos2half(th))}$, so about $${N} \\times ${sh(cos2half(th))} = ${sh(up)}$ atoms go up.`,
        `$P_+ = \\cos^2(${th}°/2) = ${sh(cos2half(th))}$，所以约有 $${N} \\times ${sh(cos2half(th))} = ${sh(up)}$ 个原子向上。`,
      ),
      check: t(
        `The lower beam holds $${N}\\sin^2(${th / 2}°) = ${sh(N - up)}$, and the two add up to $${N}$. ✓`,
        `下束有 $${N}\\sin^2(${th / 2}°) = ${sh(N - up)}$ 个，两束之和为 $${N}$。✓`,
      ),
    };
  },
);

const threeMagnetCases = twoMagnetCases;

const threeMagnetKP = quantityKP(
  "three-magnets-in-a-row",
  t("Three magnets in a row", "三块磁铁串联"),
  t(
    `Put three magnets in a row: the first keeps only $|{+z}\\rangle$, the second, tilted by $\\theta$, keeps only $|{+n}\\rangle$, and the third measures $S_z$ again. A measurement leaves the atom in the state it found, so the probabilities multiply:

$$P(+z \\to +n \\to -z) = \\cos^2\\frac{\\theta}{2}\\,\\sin^2\\frac{\\theta}{2} = \\frac{\\sin^2\\theta}{4}.$$

Without the middle magnet no atom could come out in $|{-z}\\rangle$; with it, as many as a quarter do when $\\theta = 90°$.

> **Watch out.** The middle magnet does not just pass atoms through: it prepares a new state and forgets the old one. Multiply the two probabilities; do not use $\\langle -z | +z\\rangle = 0$.`,
    `把三块磁铁排成一列：第一块只保留 $|{+z}\\rangle$，第二块倾斜 $\\theta$，只保留 $|{+n}\\rangle$，第三块再次测量 $S_z$。测量会让原子留在测得的态上，所以概率相乘：

$$P(+z \\to +n \\to -z) = \\cos^2\\frac{\\theta}{2}\\,\\sin^2\\frac{\\theta}{2} = \\frac{\\sin^2\\theta}{4}$$

没有中间那块磁铁，没有原子能以 $|{-z}\\rangle$ 出来；有了它，$\\theta = 90°$ 时多达四分之一的原子会这样出来。

> **注意。** 中间的磁铁不只是让原子通过：它制备了新的态，原来的态被忘掉了。要把两个概率相乘，不能用 $\\langle -z | +z\\rangle = 0$。`,
  ),
  threeMagnetCases,
  ([N, th]) => {
    const p1 = cos2half(th);
    const out = N * p1 * (1 - p1);
    return {
      prompt: t(
        `$${N}$ atoms in $|{+z}\\rangle$ pass a magnet tilted $${th}°$ from $z$, which keeps only its upper beam. That beam then enters a magnet along $z$. On average, how many atoms leave this last magnet in $|{-z}\\rangle$?`,
        `$${N}$ 个处于 $|{+z}\\rangle$ 的原子通过与 $z$ 轴成 $${th}°$ 的磁铁，只保留其上束。这一束再进入沿 $z$ 轴的磁铁。平均有多少个原子以 $|{-z}\\rangle$ 离开最后这块磁铁？`,
      ),
      answer: out,
      unit: "",
      mistakes: [
        miss(0, "The middle magnet prepares a new state, so −z is no longer forbidden.", "中间的磁铁制备了新的态，−z 不再被禁止。"),
        miss(N * (1 - p1), "The middle magnet first lets through only N cos²(θ/2) atoms.", "中间的磁铁只让 N cos²(θ/2) 个原子通过。"),
        miss(
          N * p1 * p1,
          "From |+n⟩ the chance of −z is sin²(θ/2), not cos²(θ/2).",
          "从 |+n⟩ 得到 −z 的概率是 sin²(θ/2)，不是 cos²(θ/2)。",
        ),
      ],
      reason: t(
        `The middle magnet keeps $${N}\\cos^2(${th / 2}°) = ${sh(N * p1)}$ atoms in $|{+n}\\rangle$. Each of them is found in $|{-z}\\rangle$ with probability $\\sin^2(${th / 2}°) = ${sh(1 - p1)}$, so $${sh(N * p1)} \\times ${sh(1 - p1)} = ${sh(out)}$ come out down.`,
        `中间的磁铁保留 $${N}\\cos^2(${th / 2}°) = ${sh(N * p1)}$ 个处于 $|{+n}\\rangle$ 的原子。每个原子以 $\\sin^2(${th / 2}°) = ${sh(1 - p1)}$ 的概率测得 $|{-z}\\rangle$，所以向下出来的有 $${sh(N * p1)} \\times ${sh(1 - p1)} = ${sh(out)}$ 个。`,
      ),
      check: t(
        `By the shortcut, $${N}\\sin^2(${th}°)/4 = ${sh((N * Math.sin(rad(th)) ** 2) / 4)}$, the same. ✓`,
        `用简便式，$${N}\\sin^2(${th}°)/4 = ${sh((N * Math.sin(rad(th)) ** 2) / 4)}$，结果相同。✓`,
      ),
    };
  },
);

const unpolarizedCases: readonly (readonly [number, number])[] = [
  [1000, 60],
  [2000, 90],
  [1200, 30],
  [4000, 120],
  [800, 45],
  [3000, 150],
  [1600, 60],
  [500, 90],
  [2400, 120],
  [600, 30],
  [1000, 135],
  [5000, 45],
];

const unpolarizedKP = quantityKP(
  "an-unpolarized-beam-through-two-magnets",
  t("An unpolarized beam through two magnets", "非偏振束通过两块磁铁"),
  t(
    `Atoms from an oven are **unpolarized**: their spins point every way, and any magnet, whatever its axis, sends half of them up and half down. Once one magnet has kept only $|{+z}\\rangle$, the beam is polarized, and a second magnet at angle $\\theta$ keeps a fraction $\\cos^2(\\theta/2)$ of it:

$$N_{\\text{out}} = \\frac{N}{2}\\cos^2\\frac{\\theta}{2}.$$

> **Watch out.** The first magnet loses half the atoms whatever its direction. An unpolarized beam is not a superposition of up and down; it is a mixture, and no direction is special.`,
    `从炉中出来的原子是**非偏振**的：自旋指向各个方向，无论磁铁的轴朝哪，都把一半送往上、一半送往下。一旦第一块磁铁只保留了 $|{+z}\\rangle$，束就被极化了，与之成 $\\theta$ 角的第二块磁铁保留其中 $\\cos^2(\\theta/2)$ 的比例：

$$N_{\\text{out}} = \\frac{N}{2}\\cos^2\\frac{\\theta}{2}$$

> **注意。** 无论方向如何，第一块磁铁都会损失一半原子。非偏振束不是上与下的叠加，而是混合，没有哪个方向特殊。`,
  ),
  unpolarizedCases,
  ([N, th]) => {
    const out = (N / 2) * cos2half(th);
    return {
      prompt: t(
        `An oven sends $${N}$ unpolarized spin-½ atoms into a magnet along $z$, which keeps only its upper beam. The beam then enters a second magnet tilted $${th}°$ from $z$. On average, how many atoms leave the second magnet in its upper beam?`,
        `炉子把 $${N}$ 个非偏振的自旋 ½ 原子送进沿 $z$ 轴的磁铁，只保留其上束。这一束再进入与 $z$ 轴成 $${th}°$ 的第二块磁铁。平均有多少个原子从第二块磁铁的上束离开？`,
      ),
      answer: out,
      unit: "",
      mistakes: [
        miss(N * cos2half(th), "The first magnet keeps only half of an unpolarized beam.", "第一块磁铁只保留非偏振束的一半。"),
        miss(
          N / 2,
          "The second magnet passes only the fraction cos²(θ/2) of a polarized beam.",
          "第二块磁铁只让极化束中 cos²(θ/2) 的比例通过。",
        ),
        miss((N / 2) * Math.cos(rad(th)) ** 2, "For spin ½ the angle is halved: cos²(θ/2).", "自旋 ½ 的角度要减半：cos²(θ/2)。"),
      ],
      reason: t(
        `The first magnet keeps $${N}/2 = ${N / 2}$ atoms in $|{+z}\\rangle$; the second keeps $\\cos^2(${th / 2}°) = ${sh(cos2half(th))}$ of them, so $${N / 2} \\times ${sh(cos2half(th))} = ${sh(out)}$ atoms come out.`,
        `第一块磁铁保留 $${N}/2 = ${N / 2}$ 个处于 $|{+z}\\rangle$ 的原子；第二块保留其中的 $\\cos^2(${th / 2}°) = ${sh(cos2half(th))}$，所以出来 $${N / 2} \\times ${sh(cos2half(th))} = ${sh(out)}$ 个原子。`,
      ),
      check: t(
        `The answer lies between 0 and $${N / 2}$, as it must after a magnet that halves the beam. ✓`,
        `答案在 0 与 $${N / 2}$ 之间，这正是束被减半之后应有的。✓`,
      ),
    };
  },
);

/** sternGerlachSequences is the topic on spins sent through several Stern–Gerlach magnets. */
export const sternGerlachSequences: TopicDef = {
  id: "sequential-stern-gerlach-experiments",
  title: t("Sequential Stern–Gerlach Experiments", "串联的施特恩–格拉赫实验"),
  summary: t(
    "Find how many spin-½ atoms leave tilted magnets with cos²(θ/2), follow a beam through three magnets where measurement prepares a new state, and treat an unpolarized beam as a mixture.",
    "用 cos²(θ/2) 求自旋 ½ 原子通过倾斜磁铁的数目，追踪原子束通过三块磁铁、测量制备新态的过程，并把非偏振束当作混合态处理。",
  ),
  strand: "modern",
  prerequisites: ["spin-one-half-and-pauli-matrices"],
  encompasses: [],
  intro: t(
    `In 1922 Stern and Gerlach sent silver atoms through a nonuniform magnetic field, and the beam split in two. Spin had been seen.

Put several such magnets in a row and the rules of quantum measurement show plainly: each magnet asks one question, its answer is random, and asking a new question erases the answer to the old one.

In this lesson we count the atoms that come out of chains of magnets.`,
    `1922 年，施特恩和格拉赫让银原子穿过不均匀磁场，原子束一分为二。自旋第一次被看见了。

把几块这样的磁铁排成一列，量子测量的规则就一目了然：每块磁铁提出一个问题，它的答案是随机的，而提出新问题会抹去旧问题的答案。

这节课计算从一串磁铁中出来的原子数。`,
  ),
  knowledgePoints: [twoMagnetKP, threeMagnetKP, unpolarizedKP],
};

// Density matrices and mixed states

const mixCases: readonly (readonly [number, number])[] = [
  [0.5, 90],
  [0.3, 60],
  [0.7, 120],
  [0.4, 180],
  [0.6, 90],
  [0.2, 45],
  [0.8, 60],
  [0.5, 120],
  [0.25, 90],
  [0.9, 180],
  [0.35, 150],
  [0.65, 30],
];

/** mixPrompt states the mixture of |+z⟩ and a tilted state used throughout the density-matrix topic. */
const mixPrompt = (p: number, th: number): Text =>
  t(
    `A source emits spin-½ particles, a fraction $${p}$ of them in $|{+z}\\rangle$ and the rest in $|{+n}\\rangle$, where $\\hat n$ lies in the $xz$-plane at $${th}°$ from $z$.`,
    `某源发出自旋 ½ 粒子，其中比例为 $${p}$ 的处于 $|{+z}\\rangle$，其余处于 $|{+n}\\rangle$，$\\hat n$ 在 $xz$ 平面内，与 $z$ 轴成 $${th}°$。`,
  );

/** bloch is the Bloch vector (x, z) of the mixture. */
/** zeroed makes a rounding residue such as sin 180° exactly zero, so that a solution never shows 10⁻¹⁷. */
const zeroed = (v: number): number => (Math.abs(v) < 1e-12 ? 0 : v);
const bloch = (p: number, th: number): readonly [number, number] => [
  zeroed((1 - p) * Math.sin(rad(th))),
  zeroed(p + (1 - p) * Math.cos(rad(th))),
];

const purityKP = quantityKP(
  "purity-of-a-mixed-state",
  t("The purity of a mixed state", "混合态的纯度"),
  t(
    `When a source prepares $|\\psi_1\\rangle$ with probability $p_1$, $|\\psi_2\\rangle$ with $p_2$, and so on, the state is described by the **density matrix**

$$\\rho = \\sum_i p_i\\,|\\psi_i\\rangle\\langle\\psi_i|, \\qquad \\operatorname{Tr}\\rho = 1.$$

Its **purity** $\\operatorname{Tr}\\rho^2$ is 1 for a pure state and less for a mixture; for spin ½ it is at least $\\tfrac12$. For two states,

$$\\operatorname{Tr}\\rho^2 = p_1^2 + p_2^2 + 2p_1p_2\\,|\\langle\\psi_1|\\psi_2\\rangle|^2.$$

> **Watch out.** The cross term counts the overlap of the two states: a mixture of two nearly equal states is nearly pure. Only for orthogonal states is the purity just $p_1^2 + p_2^2$.`,
    `当源以概率 $p_1$ 制备 $|\\psi_1\\rangle$、以 $p_2$ 制备 $|\\psi_2\\rangle$ 等等时，状态用**密度矩阵**描述：

$$\\rho = \\sum_i p_i\\,|\\psi_i\\rangle\\langle\\psi_i|, \\qquad \\operatorname{Tr}\\rho = 1$$

它的**纯度** $\\operatorname{Tr}\\rho^2$ 对纯态为 1，对混合态小于 1；自旋 ½ 的纯度至少为 $\\tfrac12$。对两个态，

$$\\operatorname{Tr}\\rho^2 = p_1^2 + p_2^2 + 2p_1p_2\\,|\\langle\\psi_1|\\psi_2\\rangle|^2$$

> **注意。** 交叉项计入了两个态的重叠：两个几乎相同的态混合后几乎是纯态。只有两个态正交时，纯度才恰好是 $p_1^2 + p_2^2$。`,
  ),
  mixCases,
  ([p, th]) => {
    const ov = cos2half(th);
    const P = p ** 2 + (1 - p) ** 2 + 2 * p * (1 - p) * ov;
    return {
      prompt: withT(
        mixPrompt(p, th),
        t("What is the purity $\\operatorname{Tr}\\rho^2$ of the beam?", "该束的纯度 $\\operatorname{Tr}\\rho^2$ 是多少？"),
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(
          p ** 2 + (1 - p) ** 2,
          "The states overlap, so the cross term 2p(1 − p)|⟨+z|+n⟩|² stays.",
          "两态有重叠，交叉项 2p(1 − p)|⟨+z|+n⟩|² 要保留。",
        ),
        miss(1, "A mixture of different states is not pure.", "不同态的混合不是纯态。"),
        miss(
          p ** 2 + (1 - p) ** 2 + 2 * p * (1 - p) * Math.cos(rad(th / 2)),
          "The overlap enters squared: |⟨+z|+n⟩|² = cos²(θ/2).",
          "重叠要取平方：|⟨+z|+n⟩|² = cos²(θ/2)。",
        ),
      ],
      reason: t(
        `$|\\langle +z|+n\\rangle|^2 = \\cos^2(${th / 2}°) = ${sh(ov)}$, so $\\operatorname{Tr}\\rho^2 = ${p}^2 + ${sh(1 - p)}^2 + 2 \\times ${p} \\times ${sh(1 - p)} \\times ${sh(ov)} = ${sh(P)}$.`,
        `$|\\langle +z|+n\\rangle|^2 = \\cos^2(${th / 2}°) = ${sh(ov)}$，所以 $\\operatorname{Tr}\\rho^2 = ${p}^2 + ${sh(1 - p)}^2 + 2 \\times ${p} \\times ${sh(1 - p)} \\times ${sh(ov)} = ${sh(P)}$。`,
      ),
      check: t(
        `The purity lies between $\\tfrac12$ and 1, as it must for spin ½. ✓`,
        `纯度在 $\\tfrac12$ 与 1 之间，正符合自旋 ½ 的要求。✓`,
      ),
    };
  },
);

const sigmaZKP = quantityKP(
  "expectation-value-from-a-density-matrix",
  t("An expectation value from a density matrix", "由密度矩阵求期望值"),
  t(
    `The expectation value of an observable $A$ in the state $\\rho$ is

$$\\langle A\\rangle = \\operatorname{Tr}(\\rho A) = \\sum_i p_i\\,\\langle\\psi_i|A|\\psi_i\\rangle,$$

the average over the mixture of the averages in each pure state. For spin ½ along $\\hat n$ at angle $\\theta$ from $z$, $\\langle +n|\\sigma_z|+n\\rangle = \\cos\\theta$.

> **Watch out.** Average the expectation values, not the amplitudes: in a mixture there is no interference between the members. And $\\langle\\sigma_z\\rangle = \\cos\\theta$ uses the full angle, while the probability of $+z$ uses $\\cos^2(\\theta/2)$.`,
    `可观测量 $A$ 在态 $\\rho$ 中的期望值为

$$\\langle A\\rangle = \\operatorname{Tr}(\\rho A) = \\sum_i p_i\\,\\langle\\psi_i|A|\\psi_i\\rangle，$$

即对各纯态中的平均值再按混合比例求平均。对沿与 $z$ 轴成 $\\theta$ 角的 $\\hat n$ 方向的自旋 ½，$\\langle +n|\\sigma_z|+n\\rangle = \\cos\\theta$。

> **注意。** 要平均的是期望值，不是振幅：混合态的成员之间没有干涉。$\\langle\\sigma_z\\rangle = \\cos\\theta$ 用的是整个角度，而测得 $+z$ 的概率用的是 $\\cos^2(\\theta/2)$。`,
  ),
  mixCases,
  ([p, th]) => {
    const [, z] = bloch(p, th);
    return {
      prompt: withT(
        mixPrompt(p, th),
        t("What is $\\langle\\sigma_z\\rangle$ for the beam?", "该束的 $\\langle\\sigma_z\\rangle$ 是多少？"),
      ),
      answer: z,
      unit: "",
      mistakes: [
        miss(
          p + (1 - p) * cos2half(th),
          "cos²(θ/2) is the probability of +z, not the mean of σ_z.",
          "cos²(θ/2) 是测得 +z 的概率，不是 σ_z 的平均值。",
        ),
        miss(p + (1 - p) * Math.cos(rad(th / 2)), "For |+n⟩, ⟨σ_z⟩ = cos θ with the full angle.", "对 |+n⟩，⟨σ_z⟩ = cos θ，用整个角度。"),
        miss(p, "The particles in |+n⟩ contribute (1 − p) cos θ as well.", "处于 |+n⟩ 的粒子也贡献 (1 − p) cos θ。"),
      ],
      reason: t(
        `$\\langle\\sigma_z\\rangle = ${p} \\times 1 + ${sh(1 - p)} \\times \\cos ${th}° = ${sh(z)}$.`,
        `$\\langle\\sigma_z\\rangle = ${p} \\times 1 + ${sh(1 - p)} \\times \\cos ${th}° = ${sh(z)}$。`,
      ),
      check: t(
        `In terms of probabilities, $P(+z) - P(-z) = 2P(+z) - 1$ with $P(+z) = ${p} + ${sh(1 - p)}\\cos^2(${th / 2}°) = ${sh(p + (1 - p) * cos2half(th))}$, which gives $${sh(2 * (p + (1 - p) * cos2half(th)) - 1)}$ again. ✓`,
        `用概率表示，$P(+z) - P(-z) = 2P(+z) - 1$，其中 $P(+z) = ${p} + ${sh(1 - p)}\\cos^2(${th / 2}°) = ${sh(p + (1 - p) * cos2half(th))}$，又得 $${sh(2 * (p + (1 - p) * cos2half(th)) - 1)}$。✓`,
      ),
    };
  },
);

const blochKP = quantityKP(
  "length-of-the-bloch-vector",
  t("The length of the Bloch vector", "布洛赫矢量的长度"),
  t(
    `Every spin-½ density matrix can be written

$$\\rho = \\tfrac12\\left(I + \\vec r \\cdot \\vec\\sigma\\right), \\qquad \\vec r = \\langle\\vec\\sigma\\rangle,$$

with the **Bloch vector** $\\vec r$. A pure state along $\\hat n$ has $\\vec r = \\hat n$, on the surface of the unit sphere; a mixture has $\\vec r$ equal to the weighted average of its members' vectors, inside the sphere. Its length tells how mixed the state is:

$$\\operatorname{Tr}\\rho^2 = \\tfrac12\\left(1 + |\\vec r|^2\\right).$$

> **Watch out.** Add the vectors, then take the length. The length of the average is smaller than the average length, 1, unless all members point the same way.`,
    `任何自旋 ½ 的密度矩阵都可写成

$$\\rho = \\tfrac12\\left(I + \\vec r \\cdot \\vec\\sigma\\right), \\qquad \\vec r = \\langle\\vec\\sigma\\rangle，$$

其中 $\\vec r$ 是**布洛赫矢量**。沿 $\\hat n$ 的纯态有 $\\vec r = \\hat n$，位于单位球面上；混合态的 $\\vec r$ 等于各成员矢量的加权平均，位于球内。它的长度表明态混合的程度：

$$\\operatorname{Tr}\\rho^2 = \\tfrac12\\left(1 + |\\vec r|^2\\right)$$

> **注意。** 先把矢量相加，再取长度。平均矢量的长度小于平均长度 1，除非所有成员指向同一方向。`,
  ),
  mixCases,
  ([p, th]) => {
    const [x, z] = bloch(p, th);
    const r = Math.hypot(x, z);
    const P = p ** 2 + (1 - p) ** 2 + 2 * p * (1 - p) * cos2half(th);
    return {
      prompt: withT(mixPrompt(p, th), t("What is the length $|\\vec r|$ of its Bloch vector?", "它的布洛赫矢量长度 $|\\vec r|$ 是多少？")),
      answer: r,
      unit: "",
      mistakes: [
        miss(
          1,
          "Each member has length 1, but the average of vectors pointing different ways is shorter.",
          "每个成员的长度都是 1，但指向不同的矢量取平均后会变短。",
        ),
        miss(
          z,
          "That is only the z-component; the x-component (1 − p) sin θ counts too.",
          "这只是 z 分量；x 分量 (1 − p) sin θ 也要算上。",
        ),
        miss(P, "That is the purity (1 + r²)/2, not r.", "这是纯度 (1 + r²)/2，不是 r。"),
      ],
      reason: t(
        `$r_x = ${sh(1 - p)}\\sin ${th}° = ${sh(x)}$ and $r_z = ${p} + ${sh(1 - p)}\\cos ${th}° = ${sh(z)}$, so $|\\vec r| = \\sqrt{(${sh(x)})^2 + (${sh(z)})^2} = ${sh(r)}$.`,
        `$r_x = ${sh(1 - p)}\\sin ${th}° = ${sh(x)}$，$r_z = ${p} + ${sh(1 - p)}\\cos ${th}° = ${sh(z)}$，所以 $|\\vec r| = \\sqrt{(${sh(x)})^2 + (${sh(z)})^2} = ${sh(r)}$。`,
      ),
      check: t(
        `Then $\\tfrac12(1 + r^2) = ${sh((1 + r * r) / 2)}$ equals the purity $p^2 + (1-p)^2 + 2p(1-p)\\cos^2(\\theta/2) = ${sh(P)}$. ✓`,
        `于是 $\\tfrac12(1 + r^2) = ${sh((1 + r * r) / 2)}$，与纯度 $p^2 + (1-p)^2 + 2p(1-p)\\cos^2(\\theta/2) = ${sh(P)}$ 相等。✓`,
      ),
    };
  },
);

/** densityMatrices is the topic on density matrices, mixtures and the Bloch vector. */
export const densityMatrices: TopicDef = {
  id: "density-matrices-and-mixed-states",
  title: t("Density Matrices and Mixed States", "密度矩阵与混合态"),
  summary: t(
    "Describe a mixture of spin states by its density matrix, find its purity Tr ρ² and the expectation value Tr(ρA), and read how mixed it is from the length of its Bloch vector.",
    "用密度矩阵描述自旋态的混合，求其纯度 Tr ρ² 和期望值 Tr(ρA)，并由布洛赫矢量的长度判断它混合的程度。",
  ),
  strand: "modern",
  prerequisites: ["spin-one-half-and-pauli-matrices"],
  encompasses: [],
  intro: t(
    `A state vector describes a system we know everything about. Often we do not: a source sends out one state or another at random, or the system is entangled with something we cannot see.

The density matrix handles both cases. It holds the probabilities of the source and the quantum states together, and every prediction comes from a trace.

In this lesson we build density matrices for spin ½ and picture them as points inside the Bloch sphere.`,
    `态矢量描述的是我们一清二楚的系统。但我们常常并不清楚：源随机地发出这个态或那个态，或者系统与我们看不到的东西纠缠在一起。

密度矩阵可以处理这两种情况。它把源的概率与量子态合在一起，每个预言都来自求迹。

这节课为自旋 ½ 构造密度矩阵，并把它们画成布洛赫球内的点。`,
  ),
  knowledgePoints: [purityKP, sigmaZKP, blochKP],
};

// Landau levels

const cyclotronCases: readonly (readonly [number, number])[] = [
  [1, 1],
  [5, 1],
  [10, 0.067],
  [2, 0.067],
  [8, 0.19],
  [4, 0.5],
  [12, 0.067],
  [6, 1],
  [3, 0.19],
  [15, 0.5],
  [9, 0.067],
  [20, 1],
];

/** massText says which particle carries the charge: a free electron or one with an effective mass. */
const massText = (mr: number): Text =>
  mr === 1 ? t("a free electron", "自由电子") : t(`an electron with effective mass $${mr}\\,m_e$`, `有效质量为 $${mr}\\,m_e$ 的电子`);

const cyclotronKP = quantityKP(
  "spacing-of-landau-levels",
  t("The spacing of Landau levels", "朗道能级的间距"),
  t(
    `A charged particle moving in a plane perpendicular to a uniform field $B$ circles at the **cyclotron frequency** $\\omega_c = eB/m$. Quantum mechanically its motion in the plane is a harmonic oscillator of that frequency, so the energies are the **Landau levels**

$$E_n = \\hbar\\omega_c\\left(n + \\tfrac12\\right), \\qquad \\hbar\\omega_c = \\frac{\\hbar e B}{m}.$$

For an electron $\\hbar e/m_e = 2\\mu_B$, so $\\hbar\\omega_c = 2\\mu_B B\\,(m_e/m) = 0.1158\\ \\mathrm{meV/T} \\times B \\times m_e/m$. In a semiconductor the electron's **effective mass** $m$ can be far smaller than $m_e$, and the levels far wider apart.

> **Watch out.** The spacing is $2\\mu_B B$ for a free electron, twice the Zeeman energy $\\mu_B B$. A smaller mass makes the spacing larger, not smaller.`,
    `在垂直于匀强磁场 $B$ 的平面内运动的带电粒子以**回旋频率** $\\omega_c = eB/m$ 做圆周运动。在量子力学中，它在平面内的运动是以该频率振动的谐振子，所以能量为**朗道能级**

$$E_n = \\hbar\\omega_c\\left(n + \\tfrac12\\right), \\qquad \\hbar\\omega_c = \\frac{\\hbar e B}{m}$$

对电子，$\\hbar e/m_e = 2\\mu_B$，所以 $\\hbar\\omega_c = 2\\mu_B B\\,(m_e/m) = 0.1158\\ \\mathrm{meV/T} \\times B \\times m_e/m$。在半导体中电子的**有效质量** $m$ 可以远小于 $m_e$，能级间距也就大得多。

> **注意。** 自由电子的间距是 $2\\mu_B B$，是塞曼能 $\\mu_B B$ 的两倍。质量越小，间距越大，而不是越小。`,
  ),
  cyclotronCases,
  ([B, mr]) => {
    const dE = (2 * MUB * B) / mr;
    return {
      prompt: t(
        `What is the spacing $\\hbar\\omega_c$ of the Landau levels of ${massText(mr).en} in a field of $${B}\\ \\mathrm{T}$? Take $\\mu_B = 0.0579\\ \\mathrm{meV/T}$.`,
        `${massText(mr)["zh-CN"]}在 $${B}\\ \\mathrm{T}$ 的磁场中，朗道能级的间距 $\\hbar\\omega_c$ 是多少？取 $\\mu_B = 0.0579\\ \\mathrm{meV/T}$。`,
      ),
      answer: dE,
      unit: "meV",
      mistakes: [
        miss(dE / 2, "ħω_c = 2μ_B B for a free electron; μ_B B is the Zeeman energy.", "自由电子的 ħω_c = 2μ_B B；μ_B B 是塞曼能。"),
        miss(
          2 * MUB * B * mr,
          "ω_c = eB/m: a smaller mass gives a larger spacing, so divide by m/mₑ.",
          "ω_c = eB/m：质量越小间距越大，所以要除以 m/mₑ。",
        ),
        miss(
          dE * 1.5,
          "The spacing between neighbours is ħω_c; (n + ½)ħω_c is a level's energy.",
          "相邻能级的间距是 ħω_c；(n + ½)ħω_c 是某一能级的能量。",
        ),
      ],
      reason: t(
        `$\\hbar\\omega_c = 2\\mu_B B\\,(m_e/m) = 2 \\times 0.0579 \\times ${B}/${mr} = ${qv(dE, "meV")}$.`,
        `$\\hbar\\omega_c = 2\\mu_B B\\,(m_e/m) = 2 \\times 0.0579 \\times ${B}/${mr} = ${qv(dE, "meV")}$。`,
      ),
      check: t(
        `For a free electron at $1\\ \\mathrm{T}$ the spacing is $0.116\\ \\mathrm{meV}$; this case scales it by $${B}/${mr}$, giving $${sh(0.1157676 * (B / mr))}\\ \\mathrm{meV}$. ✓`,
        `自由电子在 $1\\ \\mathrm{T}$ 下的间距为 $0.116\\ \\mathrm{meV}$；本题把它乘以 $${B}/${mr}$，得 $${sh(0.1157676 * (B / mr))}\\ \\mathrm{meV}$。✓`,
      ),
    };
  },
);

const levelCases: readonly (readonly [number, number, number])[] = [
  [1, 1, 0],
  [5, 1, 2],
  [10, 0.067, 1],
  [2, 0.067, 3],
  [8, 0.19, 0],
  [4, 0.5, 4],
  [12, 0.067, 2],
  [6, 1, 5],
  [3, 0.19, 1],
  [15, 0.5, 3],
  [9, 0.067, 0],
  [20, 1, 1],
];

const levelKP = quantityKP(
  "energy-of-a-landau-level",
  t("The energy of a Landau level", "朗道能级的能量"),
  t(
    `The Landau levels are evenly spaced like an oscillator's, starting half a step above zero:

$$E_n = \\left(n + \\tfrac12\\right)\\hbar\\omega_c, \\qquad n = 0, 1, 2, \\dots$$

The lowest, $n = 0$, carries the zero-point energy $\\tfrac12\\hbar\\omega_c$. These energies are those of the motion in the plane; motion along $B$ adds $\\hbar^2k_z^2/2m$, and the spin adds its Zeeman energy.

> **Watch out.** Count from $n = 0$, and do not forget the $\\tfrac12$: the lowest level is not at zero energy.`,
    `朗道能级像谐振子的能级那样等间距，从零以上半个间距开始：

$$E_n = \\left(n + \\tfrac12\\right)\\hbar\\omega_c, \\qquad n = 0, 1, 2, \\dots$$

最低的 $n = 0$ 能级带有零点能 $\\tfrac12\\hbar\\omega_c$。这些是平面内运动的能量；沿 $B$ 方向的运动再加上 $\\hbar^2k_z^2/2m$，自旋再加上它的塞曼能。

> **注意。** 从 $n = 0$ 开始数，不要忘记 $\\tfrac12$：最低能级不在零能量。`,
  ),
  levelCases,
  ([B, mr, n]) => {
    const dE = (2 * MUB * B) / mr;
    const E = (n + 0.5) * dE;
    return {
      prompt: t(
        `What is the energy of the Landau level $n = ${n}$ of ${massText(mr).en} in a field of $${B}\\ \\mathrm{T}$, counting only the motion in the plane perpendicular to the field? Take $\\mu_B = 0.0579\\ \\mathrm{meV/T}$.`,
        `${massText(mr)["zh-CN"]}在 $${B}\\ \\mathrm{T}$ 的磁场中，只计垂直于磁场的平面内的运动，$n = ${n}$ 的朗道能级能量是多少？取 $\\mu_B = 0.0579\\ \\mathrm{meV/T}$。`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss(n * dE, "The levels start at ½ħω_c: E_n = (n + ½)ħω_c.", "能级从 ½ħω_c 开始：E_n = (n + ½)ħω_c。"),
        miss((n + 1) * dE, "The levels are (n + ½)ħω_c, not (n + 1)ħω_c.", "能级是 (n + ½)ħω_c，不是 (n + 1)ħω_c。"),
        miss(
          (n + 0.5) * dE * mr * mr,
          "ω_c = eB/m: divide by the effective mass ratio, do not multiply.",
          "ω_c = eB/m：要除以有效质量比，而不是乘。",
        ),
      ],
      reason: t(
        `$\\hbar\\omega_c = 2 \\times 0.0579 \\times ${B}/${mr} = ${sh(dE)}\\ \\mathrm{meV}$, so $E_{${n}} = (${n} + \\tfrac12) \\times ${sh(dE)} = ${qv(E, "meV")}$.`,
        `$\\hbar\\omega_c = 2 \\times 0.0579 \\times ${B}/${mr} = ${sh(dE)}\\ \\mathrm{meV}$，所以 $E_{${n}} = (${n} + \\tfrac12) \\times ${sh(dE)} = ${qv(E, "meV")}$。`,
      ),
      check: t(
        `The energy is $${2 * n + 1}$ half-steps of $${sh(dE / 2)}\\ \\mathrm{meV}$: $${2 * n + 1} \\times ${sh(dE / 2)} = ${sh(E)}$. ✓`,
        `能量是 $${2 * n + 1}$ 个半间距 $${sh(dE / 2)}\\ \\mathrm{meV}$：$${2 * n + 1} \\times ${sh(dE / 2)} = ${sh(E)}$。✓`,
      ),
    };
  },
);

const fillingCases: readonly (readonly [number, number])[] = [
  [3, 2],
  [5, 4],
  [2, 1],
  [4, 8],
  [6, 3],
  [1.5, 1.5],
  [3, 6],
  [8, 4],
  [2.5, 5],
  [5, 10],
  [7, 2],
  [1, 0.5],
];

const fillingKP = quantityKP(
  "filling-factor-of-landau-levels",
  t("The filling factor", "填充因子"),
  t(
    `Each Landau level is hugely **degenerate**: in a sample of area $A$ it holds one state for each flux quantum $h/e$ threading the sample,

$$N = \\frac{BA}{h/e}, \\qquad \\frac{N}{A} = \\frac{eB}{h} = \\frac{B}{4.136 \\times 10^{-15}\\ \\mathrm{T{\\cdot}m^2}}$$

for each spin. A two-dimensional gas of $n_s$ electrons per unit area fills

$$\\nu = \\frac{n_s}{eB/h} = \\frac{n_s h}{eB}$$

levels, the **filling factor**. When $\\nu$ is a whole number the quantum Hall effect appears.

> **Watch out.** Use $h$, not $\\hbar$: one state per flux quantum $h/e$. A stronger field means more states per level and so a smaller $\\nu$.`,
    `每个朗道能级都是高度**简并**的：在面积为 $A$ 的样品中，每有一个磁通量子 $h/e$ 穿过样品，能级就容纳一个态，

$$N = \\frac{BA}{h/e}, \\qquad \\frac{N}{A} = \\frac{eB}{h} = \\frac{B}{4.136 \\times 10^{-15}\\ \\mathrm{T{\\cdot}m^2}}$$

（每个自旋方向）。面密度为 $n_s$ 的二维电子气填满

$$\\nu = \\frac{n_s}{eB/h} = \\frac{n_s h}{eB}$$

个能级，这就是**填充因子**。当 $\\nu$ 为整数时出现量子霍尔效应。

> **注意。** 用 $h$，不是 $\\hbar$：每个磁通量子 $h/e$ 对应一个态。磁场越强，每个能级的态越多，$\\nu$ 越小。`,
  ),
  fillingCases,
  ([ns, B]) => {
    const nu = (ns * H_OVER_E) / B;
    return {
      prompt: t(
        `A two-dimensional electron gas holds $${ns} \\times 10^{15}$ electrons per square metre in a field of $${B}\\ \\mathrm{T}$. Counting the states of one spin direction per level, what is the filling factor $\\nu$? Take $h/e = 4.136 \\times 10^{-15}\\ \\mathrm{T{\\cdot}m^2}$.`,
        `二维电子气每平方米有 $${ns} \\times 10^{15}$ 个电子，处在 $${B}\\ \\mathrm{T}$ 的磁场中。每个能级只计一个自旋方向的态，填充因子 $\\nu$ 是多少？取 $h/e = 4.136 \\times 10^{-15}\\ \\mathrm{T{\\cdot}m^2}$。`,
      ),
      answer: nu,
      unit: "",
      mistakes: [
        miss(nu / (2 * Math.PI), "One state per flux quantum h/e, not ħ/e.", "每个磁通量子 h/e 对应一个态，不是 ħ/e。"),
        miss(
          1 / nu,
          "ν = n_s/(eB/h): the electron density over the states per level, not the reverse.",
          "ν = n_s/(eB/h)：是电子密度除以每个能级的态密度，不是反过来。",
        ),
        miss(
          nu * B * B,
          "A stronger field holds more states per level, so ν falls as 1/B.",
          "磁场越强每个能级容纳的态越多，所以 ν 按 1/B 下降。",
        ),
      ],
      reason: t(
        `Each level holds $eB/h = ${B}/(4.136 \\times 10^{-15}) = ${sh(B / H_OVER_E)} \\times 10^{15}\\ \\mathrm{m^{-2}}$, so $\\nu = ${ns}/${sh(B / H_OVER_E)} = ${sh(nu)}$.`,
        `每个能级容纳 $eB/h = ${B}/(4.136 \\times 10^{-15}) = ${sh(B / H_OVER_E)} \\times 10^{15}\\ \\mathrm{m^{-2}}$，所以 $\\nu = ${ns}/${sh(B / H_OVER_E)} = ${sh(nu)}$。`,
      ),
      check: t(
        `$\\nu$ levels hold $${sh(nu)} \\times ${sh(B / H_OVER_E)} \\times 10^{15} = ${sh(nu * (B / H_OVER_E))} \\times 10^{15}$ electrons per square metre, the given density. ✓`,
        `$\\nu$ 个能级容纳 $${sh(nu)} \\times ${sh(B / H_OVER_E)} \\times 10^{15} = ${sh(nu * (B / H_OVER_E))} \\times 10^{15}$ 个电子每平方米，正是给定的密度。✓`,
      ),
    };
  },
);

/** landauLevels is the topic on a charged particle's quantized motion in a magnetic field. */
export const landauLevels: TopicDef = {
  id: "landau-levels",
  title: t("Landau Levels", "朗道能级"),
  summary: t(
    "Find the Landau levels (n + ½)ħω_c of an electron in a magnetic field, their spacing for free and effective masses, and the filling factor n_s h/eB of a two-dimensional electron gas.",
    "求电子在磁场中的朗道能级 (n + ½)ħω_c、自由电子与有效质量电子的能级间距，以及二维电子气的填充因子 n_s h/eB。",
  ),
  strand: "modern",
  prerequisites: ["ladder-operators"],
  encompasses: [],
  intro: t(
    `A classical electron in a magnetic field circles at the cyclotron frequency, on an orbit of any size. Quantum mechanics allows only certain energies, evenly spaced like those of an oscillator.

Each level holds an enormous number of states, one for every flux quantum through the sample. Counting how many levels a sheet of electrons fills leads straight to the quantum Hall effect.

In this lesson we find the Landau levels and count their states.`,
    `磁场中的经典电子以回旋频率做圆周运动，轨道可以有任意大小。量子力学只允许某些能量，它们像谐振子的能级那样等间距。

每个能级容纳数量巨大的态，样品中每有一个磁通量子就有一个态。数一数一层电子填满了多少能级，就直接通向量子霍尔效应。

这节课求出朗道能级并数出它们的态。`,
  ),
  knowledgePoints: [cyclotronKP, levelKP, fillingKP],
};

// Coherent states

const meanCases: readonly (readonly [number, number])[] = [
  [10, 2],
  [5, 3],
  [20, 1],
  [2, 4],
  [50, 1.5],
  [1, 5],
  [8, 2.5],
  [30, 0.5],
  [4, 3.5],
  [15, 2],
  [3, 6],
  [12, 1.2],
];

const meanKP = quantityKP(
  "energy-of-a-coherent-state",
  t("The energy of a coherent state", "相干态的能量"),
  t(
    `A **coherent state** $|\\alpha\\rangle$ is an eigenstate of the lowering operator: $a|\\alpha\\rangle = \\alpha|\\alpha\\rangle$. In terms of the number states,

$$|\\alpha\\rangle = e^{-|\\alpha|^2/2}\\sum_n \\frac{\\alpha^n}{\\sqrt{n!}}|n\\rangle.$$

Since $\\hat N = a^\\dagger a$, the mean number of quanta is $\\langle N\\rangle = |\\alpha|^2$, and the mean energy is

$$\\langle E\\rangle = \\hbar\\omega\\left(|\\alpha|^2 + \\tfrac12\\right).$$

> **Watch out.** The mean number is $|\\alpha|^2$, not $|\\alpha|$. Keep the zero-point $\\tfrac12\\hbar\\omega$; the state $\\alpha = 0$ is the ground state.`,
    `**相干态** $|\\alpha\\rangle$ 是降算符的本征态：$a|\\alpha\\rangle = \\alpha|\\alpha\\rangle$。用粒子数态表示，

$$|\\alpha\\rangle = e^{-|\\alpha|^2/2}\\sum_n \\frac{\\alpha^n}{\\sqrt{n!}}|n\\rangle$$

由于 $\\hat N = a^\\dagger a$，平均量子数为 $\\langle N\\rangle = |\\alpha|^2$，平均能量为

$$\\langle E\\rangle = \\hbar\\omega\\left(|\\alpha|^2 + \\tfrac12\\right)$$

> **注意。** 平均量子数是 $|\\alpha|^2$，不是 $|\\alpha|$。别丢掉零点能 $\\tfrac12\\hbar\\omega$；$\\alpha = 0$ 的态就是基态。`,
  ),
  meanCases,
  ([hw, a]) => {
    const E = hw * (a * a + 0.5);
    return {
      prompt: t(
        `An oscillator with $\\hbar\\omega = ${hw}\\ \\mathrm{meV}$ is in the coherent state with $\\alpha = ${a}$. What is its mean energy?`,
        `$\\hbar\\omega = ${hw}\\ \\mathrm{meV}$ 的谐振子处于 $\\alpha = ${a}$ 的相干态。它的平均能量是多少？`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss(hw * a * a, "Keep the zero-point energy ½ħω.", "要保留零点能 ½ħω。"),
        miss(hw * (a + 0.5), "The mean number of quanta is |α|², not |α|.", "平均量子数是 |α|²，不是 |α|。"),
        miss(hw * (a * a + 1), "The ground state has ½ħω, not ħω.", "基态能量是 ½ħω，不是 ħω。"),
      ],
      reason: t(
        `$\\langle N\\rangle = ${a}^2 = ${sh(a * a)}$, so $\\langle E\\rangle = ${hw} \\times (${sh(a * a)} + 0.5) = ${qv(E, "meV")}$.`,
        `$\\langle N\\rangle = ${a}^2 = ${sh(a * a)}$，所以 $\\langle E\\rangle = ${hw} \\times (${sh(a * a)} + 0.5) = ${qv(E, "meV")}$。`,
      ),
      check: t(
        `Subtracting the zero-point energy $${sh(hw / 2)}\\ \\mathrm{meV}$ and dividing by $\\hbar\\omega$ leaves $${sh((E - hw / 2) / hw)} = |\\alpha|^2$ quanta. ✓`,
        `减去零点能 $${sh(hw / 2)}\\ \\mathrm{meV}$ 再除以 $\\hbar\\omega$，剩下 $${sh((E - hw / 2) / hw)} = |\\alpha|^2$ 个量子。✓`,
      ),
    };
  },
);

const poissonCases: readonly (readonly [number, number])[] = [
  [1, 0],
  [1, 1],
  [2, 2],
  [4, 3],
  [0.5, 1],
  [3, 0],
  [4, 4],
  [2, 3],
  [9, 8],
  [1.5, 2],
  [6, 5],
  [0.25, 2],
];

const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));

const poissonKP = quantityKP(
  "number-distribution-of-a-coherent-state",
  t("How many quanta a coherent state holds", "相干态中量子数的分布"),
  t(
    `Measuring the number of quanta in $|\\alpha\\rangle$ gives $n$ with probability

$$P(n) = |\\langle n|\\alpha\\rangle|^2 = e^{-|\\alpha|^2}\\,\\frac{|\\alpha|^{2n}}{n!},$$

a **Poisson distribution** with mean $|\\alpha|^2$ and standard deviation $|\\alpha|$. Laser light is close to a coherent state, which is why the photons it delivers in a fixed time are Poisson distributed.

> **Watch out.** The power is $|\\alpha|^{2n}$, the mean $|\\alpha|^2$ raised to $n$. Do not drop $e^{-|\\alpha|^2}$, which makes the probabilities add up to 1.`,
    `在 $|\\alpha\\rangle$ 中测量量子数，得到 $n$ 的概率为

$$P(n) = |\\langle n|\\alpha\\rangle|^2 = e^{-|\\alpha|^2}\\,\\frac{|\\alpha|^{2n}}{n!}，$$

这是平均值为 $|\\alpha|^2$、标准差为 $|\\alpha|$ 的**泊松分布**。激光很接近相干态，所以它在固定时间内送出的光子数服从泊松分布。

> **注意。** 幂次是 $|\\alpha|^{2n}$，即平均值 $|\\alpha|^2$ 的 $n$ 次方。不要丢掉 $e^{-|\\alpha|^2}$，它使概率之和为 1。`,
  ),
  poissonCases,
  ([m, n]) => {
    const P = (Math.exp(-m) * m ** n) / factorial(n);
    return {
      prompt: t(
        `An oscillator is in a coherent state with $|\\alpha|^2 = ${m}$. What is the probability of finding exactly $${n}$ quanta?`,
        `谐振子处于 $|\\alpha|^2 = ${m}$ 的相干态。恰好测得 $${n}$ 个量子的概率是多少？`,
      ),
      answer: P,
      unit: "",
      mistakes: [
        miss(m ** n / factorial(n), "The factor e^(−|α|²) is missing.", "漏了因子 e^(−|α|²)。"),
        miss(Math.exp(-m) * m ** n, "Divide by n!.", "要除以 n!。"),
        miss((Math.exp(-m) * Math.sqrt(m) ** n) / factorial(n), "The power is |α|²ⁿ, not |α|ⁿ.", "幂次是 |α|²ⁿ，不是 |α|ⁿ。"),
      ],
      reason: t(
        `$P(${n}) = e^{-${m}} \\times ${m}^{${n}}/${n}! = ${sh(Math.exp(-m))} \\times ${sh(m ** n)}/${factorial(n)} = ${sh(P)}$.`,
        `$P(${n}) = e^{-${m}} \\times ${m}^{${n}}/${n}! = ${sh(Math.exp(-m))} \\times ${sh(m ** n)}/${factorial(n)} = ${sh(P)}$。`,
      ),
      check: t(
        `A Poisson probability never exceeds 1, and $P(n)/P(n-1) = |\\alpha|^2/n$ links neighbouring values: here $P(${n + 1}) = ${sh(P)} \\times ${m}/${n + 1} = ${sh((P * m) / (n + 1))}$. ✓`,
        `泊松概率不会超过 1，相邻值满足 $P(n)/P(n-1) = |\\alpha|^2/n$：这里 $P(${n + 1}) = ${sh(P)} \\times ${m}/${n + 1} = ${sh((P * m) / (n + 1))}$。✓`,
      ),
    };
  },
);

const swingCases: readonly (readonly [number, number])[] = [
  [10, 2],
  [5, 3],
  [20, 1],
  [2, 4],
  [50, 1.5],
  [1, 5],
  [8, 2.5],
  [30, 0.5],
  [4, 3.5],
  [15, 2],
  [3, 6],
  [12, 1.2],
];

const swingKP = quantityKP(
  "swing-of-a-coherent-state",
  t("The swing of a coherent state", "相干态的摆动"),
  t(
    `A coherent state is the quantum oscillator that looks most classical. Its wave packet keeps the shape of the ground state and swings back and forth like a classical particle:

$$\\langle x\\rangle(t) = \\sqrt{2}\\,x_0\\,|\\alpha|\\cos(\\omega t - \\varphi), \\qquad x_0 = \\sqrt{\\frac{\\hbar}{m\\omega}},$$

where $\\alpha = |\\alpha|e^{i\\varphi}$. The width of the packet stays $\\Delta x = x_0/\\sqrt2$, so for large $|\\alpha|$ the swing dwarfs the spread. For an electron, $x_0 = \\sqrt{2 \\times 0.0381\\ \\mathrm{eV{\\cdot}nm^2}/\\hbar\\omega}$.

> **Watch out.** The amplitude is $\\sqrt2\\,x_0|\\alpha|$, from $x = x_0(a + a^\\dagger)/\\sqrt2$. Use $|\\alpha|$, not $|\\alpha|^2$, and convert $\\hbar\\omega$ to eV before taking the root.`,
    `相干态是最像经典粒子的量子谐振子。它的波包保持基态的形状，像经典粒子一样来回摆动：

$$\\langle x\\rangle(t) = \\sqrt{2}\\,x_0\\,|\\alpha|\\cos(\\omega t - \\varphi), \\qquad x_0 = \\sqrt{\\frac{\\hbar}{m\\omega}}，$$

其中 $\\alpha = |\\alpha|e^{i\\varphi}$。波包宽度保持 $\\Delta x = x_0/\\sqrt2$，所以 $|\\alpha|$ 很大时摆幅远大于弥散。对电子，$x_0 = \\sqrt{2 \\times 0.0381\\ \\mathrm{eV{\\cdot}nm^2}/\\hbar\\omega}$。

> **注意。** 振幅是 $\\sqrt2\\,x_0|\\alpha|$，来自 $x = x_0(a + a^\\dagger)/\\sqrt2$。用 $|\\alpha|$，不是 $|\\alpha|^2$；开方前要把 $\\hbar\\omega$ 化成 eV。`,
  ),
  swingCases,
  ([hw, a]) => {
    const x0 = Math.sqrt((2 * HB2M) / (hw / 1000));
    const A = Math.SQRT2 * x0 * a;
    return {
      prompt: t(
        `An electron in a harmonic trap with $\\hbar\\omega = ${hw}\\ \\mathrm{meV}$ is in the coherent state with $\\alpha = ${a}$. What is the amplitude of the oscillation of $\\langle x\\rangle$? Take $\\hbar^2/2m_e = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$.`,
        `处于 $\\hbar\\omega = ${hw}\\ \\mathrm{meV}$ 的谐振势阱中的电子处于 $\\alpha = ${a}$ 的相干态。$\\langle x\\rangle$ 振动的振幅是多少？取 $\\hbar^2/2m_e = 0.0381\\ \\mathrm{eV{\\cdot}nm^2}$。`,
      ),
      answer: A,
      unit: "nm",
      mistakes: [
        miss(x0 * a, "x = x₀(a + a†)/√2, so ⟨x⟩ swings with amplitude √2 x₀|α|.", "x = x₀(a + a†)/√2，所以 ⟨x⟩ 的振幅是 √2 x₀|α|。"),
        miss(Math.SQRT2 * x0 * a * a, "The amplitude grows as |α|, not |α|².", "振幅按 |α| 增长，不是 |α|²。"),
        miss(
          Math.SQRT2 * Math.sqrt((2 * HB2M) / hw) * a,
          "Convert ħω to eV before using ħ²/2m in eV·nm².",
          "用 eV·nm² 的 ħ²/2m 之前要把 ħω 化成 eV。",
        ),
      ],
      reason: t(
        `$x_0 = \\sqrt{\\hbar^2/m\\cdot\\hbar\\omega} = \\sqrt{2 \\times 0.0381/${sh(hw / 1000)}} = ${sh(x0)}\\ \\mathrm{nm}$, so the amplitude is $\\sqrt2 \\times ${sh(x0)} \\times ${a} = ${qv(A, "nm")}$.`,
        `$x_0 = \\sqrt{\\hbar^2/m\\cdot\\hbar\\omega} = \\sqrt{2 \\times 0.0381/${sh(hw / 1000)}} = ${sh(x0)}\\ \\mathrm{nm}$，所以振幅为 $\\sqrt2 \\times ${sh(x0)} \\times ${a} = ${qv(A, "nm")}$。`,
      ),
      check: t(
        `A classical particle with energy $|\\alpha|^2\\hbar\\omega$ swings with $A = \\sqrt{2E/m\\omega^2}$, which is also $\\sqrt2\\,x_0|\\alpha| = ${sh(A)}\\ \\mathrm{nm}$. ✓`,
        `能量为 $|\\alpha|^2\\hbar\\omega$ 的经典粒子摆幅为 $A = \\sqrt{2E/m\\omega^2}$，也等于 $\\sqrt2\\,x_0|\\alpha| = ${sh(A)}\\ \\mathrm{nm}$。✓`,
      ),
    };
  },
);

/** coherentStates is the topic on the coherent states of the harmonic oscillator. */
export const coherentStates: TopicDef = {
  id: "coherent-states",
  title: t("Coherent States", "相干态"),
  summary: t(
    "Use the eigenstates of the lowering operator to find a coherent state's mean energy ħω(|α|² + ½), its Poisson distribution of quanta and the classical swing √2 x₀|α| of its wave packet.",
    "利用降算符的本征态求相干态的平均能量 ħω(|α|² + ½)、量子数的泊松分布以及波包的经典摆幅 √2 x₀|α|。",
  ),
  strand: "modern",
  prerequisites: ["ladder-operators"],
  encompasses: [],
  intro: t(
    `The stationary states of an oscillator do not move: their probability densities stand still. Yet a pendulum swings. Which quantum states behave like it?

The answer is the coherent states, the eigenstates of the lowering operator. Their wave packets swing without spreading, and they describe the light of a laser.

In this lesson we work out their energy, the numbers of quanta they hold and how far they swing.`,
    `谐振子的定态不会运动：它们的概率密度是静止的。可是单摆会摆动。哪些量子态的行为像它？

答案是相干态，即降算符的本征态。它们的波包摆动而不弥散，也描述了激光的光。

这节课求出它们的能量、所含的量子数以及摆动的幅度。`,
  ),
  knowledgePoints: [meanKP, poissonKP, swingKP],
};

// The three-dimensional oscillator

const anisoCases: readonly (readonly [number, number, number, number, number, number])[] = [
  [10, 10, 20, 1, 0, 0],
  [5, 8, 12, 0, 1, 1],
  [20, 20, 40, 2, 1, 0],
  [3, 4, 5, 1, 1, 1],
  [10, 15, 30, 0, 0, 1],
  [6, 6, 6, 2, 0, 1],
  [12, 18, 24, 1, 2, 0],
  [2, 5, 9, 3, 0, 0],
  [8, 8, 16, 0, 2, 1],
  [4, 10, 25, 2, 1, 0],
  [7, 14, 21, 1, 0, 2],
  [15, 15, 15, 1, 1, 0],
];

const anisoKP = quantityKP(
  "energy-of-a-three-dimensional-oscillator",
  t("The energy of a three-dimensional oscillator", "三维谐振子的能量"),
  t(
    `The potential $V = \\tfrac12 m(\\omega_x^2x^2 + \\omega_y^2y^2 + \\omega_z^2z^2)$ separates in Cartesian coordinates into three independent oscillators, and the energies add:

$$E = \\hbar\\omega_x\\left(n_x + \\tfrac12\\right) + \\hbar\\omega_y\\left(n_y + \\tfrac12\\right) + \\hbar\\omega_z\\left(n_z + \\tfrac12\\right).$$

When the three frequencies are equal the oscillator is **isotropic** and $E = \\hbar\\omega(N + \\tfrac32)$ with $N = n_x + n_y + n_z$. Atoms in optical traps and electrons in quantum dots are often held in such potentials.

> **Watch out.** Each direction contributes its own zero-point $\\tfrac12\\hbar\\omega_i$, even when $n_i = 0$: the ground state has $\\tfrac12\\hbar(\\omega_x + \\omega_y + \\omega_z)$.`,
    `势 $V = \\tfrac12 m(\\omega_x^2x^2 + \\omega_y^2y^2 + \\omega_z^2z^2)$ 在直角坐标中分离为三个独立的谐振子，能量相加：

$$E = \\hbar\\omega_x\\left(n_x + \\tfrac12\\right) + \\hbar\\omega_y\\left(n_y + \\tfrac12\\right) + \\hbar\\omega_z\\left(n_z + \\tfrac12\\right)$$

三个频率相等时谐振子是**各向同性**的，$E = \\hbar\\omega(N + \\tfrac32)$，其中 $N = n_x + n_y + n_z$。光阱中的原子和量子点中的电子常被束缚在这样的势中。

> **注意。** 每个方向都贡献自己的零点能 $\\tfrac12\\hbar\\omega_i$，即使 $n_i = 0$：基态能量为 $\\tfrac12\\hbar(\\omega_x + \\omega_y + \\omega_z)$。`,
  ),
  anisoCases,
  ([wx, wy, wz, nx, ny, nz]) => {
    const E = wx * (nx + 0.5) + wy * (ny + 0.5) + wz * (nz + 0.5);
    const noZero = wx * nx + wy * ny + wz * nz;
    return {
      prompt: t(
        `A particle in a trap has $\\hbar\\omega_x = ${wx}$, $\\hbar\\omega_y = ${wy}$ and $\\hbar\\omega_z = ${wz}\\ \\mathrm{meV}$. What is the energy of the state $(n_x, n_y, n_z) = (${nx}, ${ny}, ${nz})$?`,
        `势阱中粒子的 $\\hbar\\omega_x = ${wx}$、$\\hbar\\omega_y = ${wy}$、$\\hbar\\omega_z = ${wz}\\ \\mathrm{meV}$。态 $(n_x, n_y, n_z) = (${nx}, ${ny}, ${nz})$ 的能量是多少？`,
      ),
      answer: E,
      unit: "meV",
      mistakes: [
        miss(noZero, "Each direction adds its zero-point energy ½ħω_i.", "每个方向都要加上零点能 ½ħω_i。"),
        miss(noZero + 0.5 * wx, "All three directions have a zero-point energy, not just one.", "三个方向都有零点能，不只一个。"),
        miss(
          ((wx + wy + wz) / 3) * (nx + ny + nz + 1.5),
          "The frequencies differ, so the isotropic formula ħω(N + 3/2) does not apply.",
          "频率不相等，不能用各向同性的公式 ħω(N + 3/2)。",
        ),
      ],
      reason: t(
        `$E = ${wx}(${nx} + \\tfrac12) + ${wy}(${ny} + \\tfrac12) + ${wz}(${nz} + \\tfrac12) = ${sh(wx * (nx + 0.5))} + ${sh(wy * (ny + 0.5))} + ${sh(wz * (nz + 0.5))} = ${qv(E, "meV")}$.`,
        `$E = ${wx}(${nx} + \\tfrac12) + ${wy}(${ny} + \\tfrac12) + ${wz}(${nz} + \\tfrac12) = ${sh(wx * (nx + 0.5))} + ${sh(wy * (ny + 0.5))} + ${sh(wz * (nz + 0.5))} = ${qv(E, "meV")}$。`,
      ),
      check: t(
        `The ground state has $\\tfrac12(${wx} + ${wy} + ${wz}) = ${sh((wx + wy + wz) / 2)}\\ \\mathrm{meV}$, and the quanta add $${sh(noZero)}\\ \\mathrm{meV}$ on top, $${sh(E)}$ in all. ✓`,
        `基态能量为 $\\tfrac12(${wx} + ${wy} + ${wz}) = ${sh((wx + wy + wz) / 2)}\\ \\mathrm{meV}$，各量子再加上 $${sh(noZero)}\\ \\mathrm{meV}$，共 $${sh(E)}$。✓`,
      ),
    };
  },
);

const levelNs: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const degeneracyKP = quantityKP(
  "degeneracy-of-the-isotropic-oscillator",
  t("The degeneracy of the isotropic oscillator", "各向同性谐振子的简并度"),
  t(
    `In the isotropic oscillator the energy $\\hbar\\omega(N + \\tfrac32)$ depends only on $N = n_x + n_y + n_z$. The number of ways to split $N$ quanta among three directions is

$$g_N = \\frac{(N+1)(N+2)}{2}.$$

Choose $n_x$ from 0 to $N$; then $n_y$ has $N - n_x + 1$ choices and $n_z$ is fixed. Summing gives $1 + 2 + \\dots + (N+1)$.

> **Watch out.** Count ordered triples: $(1, 0, 0)$, $(0, 1, 0)$ and $(0, 0, 1)$ are three different states. With spin ½ each state doubles.`,
    `在各向同性谐振子中，能量 $\\hbar\\omega(N + \\tfrac32)$ 只取决于 $N = n_x + n_y + n_z$。把 $N$ 个量子分到三个方向上的方式数为

$$g_N = \\frac{(N+1)(N+2)}{2}$$

$n_x$ 从 0 到 $N$ 任取；这时 $n_y$ 有 $N - n_x + 1$ 种取法，$n_z$ 随之确定。求和得 $1 + 2 + \\dots + (N+1)$。

> **注意。** 要数有序三元组：$(1, 0, 0)$、$(0, 1, 0)$、$(0, 0, 1)$ 是三个不同的态。计入自旋 ½ 时每个态加倍。`,
  ),
  levelNs,
  (N) => {
    const g = ((N + 1) * (N + 2)) / 2;
    return {
      prompt: t(
        `How many states, not counting spin, share the energy $${N + 1.5}\\,\\hbar\\omega$ of an isotropic three-dimensional oscillator?`,
        `不计自旋，各向同性三维谐振子中有多少个态的能量为 $${N + 1.5}\\,\\hbar\\omega$？`,
      ),
      answer: g,
      unit: "",
      mistakes: [
        miss(N + 1, "That is the count in two dimensions; in three it is (N + 1)(N + 2)/2.", "这是二维的计数；三维是 (N + 1)(N + 2)/2。"),
        miss(2 * N + 1, "2N + 1 counts the m values of a single l, not the whole level.", "2N + 1 是某一个 l 的 m 值个数，不是整个能级。"),
        miss((N + 1) * (N + 2), "Divide by 2: the count is 1 + 2 + … + (N + 1).", "要除以 2：计数是 1 + 2 + … + (N + 1)。"),
      ],
      reason: t(
        `The energy $(N + \\tfrac32)\\hbar\\omega$ has $N = ${N}$, so $g = (${N} + 1)(${N} + 2)/2 = ${g}$.`,
        `能量 $(N + \\tfrac32)\\hbar\\omega$ 对应 $N = ${N}$，所以 $g = (${N} + 1)(${N} + 2)/2 = ${g}$。`,
      ),
      check: t(
        `Adding the choices for $n_x = 0, 1, \\dots, ${N}$ gives $${Array.from({ length: N + 1 }, (_, i) => N + 1 - i).join(" + ")} = ${g}$. ✓`,
        `把 $n_x = 0, 1, \\dots, ${N}$ 时的取法相加得 $${Array.from({ length: N + 1 }, (_, i) => N + 1 - i).join(" + ")} = ${g}$。✓`,
      ),
    };
  },
);

const lValuesKP = quantityKP(
  "angular-momenta-in-an-oscillator-level",
  t("The angular momenta in an oscillator level", "谐振子能级中的角动量"),
  t(
    `The isotropic oscillator is spherically symmetric, so its states can also be labelled by $l$ and $m$. The level $N$ contains

$$l = N,\\ N - 2,\\ N - 4,\\ \\dots,\\ \\text{down to } 1 \\text{ or } 0,$$

each with its $2l + 1$ values of $m$. All the $l$ in a level have the parity of $N$, so the level holds $\\lfloor N/2\\rfloor + 1$ different values of $l$.

> **Watch out.** $l$ steps down by 2, not by 1: unlike hydrogen, a level of the oscillator never mixes even and odd $l$. The $2l + 1$ states of each $l$ add up to $(N+1)(N+2)/2$.`,
    `各向同性谐振子是球对称的，所以它的态也可以用 $l$ 与 $m$ 标记。第 $N$ 能级包含

$$l = N,\\ N - 2,\\ N - 4,\\ \\dots,\\ \\text{直到 } 1 \\text{ 或 } 0，$$

每个 $l$ 有 $2l + 1$ 个 $m$ 值。同一能级中所有 $l$ 的奇偶性与 $N$ 相同，所以该能级有 $\\lfloor N/2\\rfloor + 1$ 个不同的 $l$ 值。

> **注意。** $l$ 每次减 2，不是减 1：与氢原子不同，谐振子的一个能级从不混合奇、偶 $l$。各 $l$ 的 $2l + 1$ 个态加起来是 $(N+1)(N+2)/2$。`,
  ),
  levelNs,
  (N) => {
    const count = Math.floor(N / 2) + 1;
    const ls = Array.from({ length: count }, (_, i) => N - 2 * i);
    const total = ls.reduce((s, l) => s + 2 * l + 1, 0);
    return {
      prompt: t(
        `How many different values of the orbital quantum number $l$ occur among the states of energy $${N + 1.5}\\,\\hbar\\omega$ of an isotropic three-dimensional oscillator?`,
        `各向同性三维谐振子中能量为 $${N + 1.5}\\,\\hbar\\omega$ 的态里，轨道量子数 $l$ 有多少个不同的值？`,
      ),
      answer: count,
      unit: "",
      mistakes: [
        miss(N + 1, "l steps down by 2 from N, not by 1 as in hydrogen.", "l 从 N 开始每次减 2，不像氢原子那样减 1。"),
        miss(Math.floor(N / 2), `Count both ends: l = ${N} down to ${N % 2}.`, `两端都要算：l 从 ${N} 到 ${N % 2}。`),
        miss(((N + 1) * (N + 2)) / 2, "That counts states, not values of l.", "这是态的个数，不是 l 值的个数。"),
      ],
      reason: t(
        `$N = ${N}$ allows $l = ${ls.join(", ")}$, which is $${count}$ values.`,
        `$N = ${N}$ 允许 $l = ${ls.join(", ")}$，共 $${count}$ 个值。`,
      ),
      check: t(
        `Their states add up: $${ls.map((l) => `${2 * l + 1}`).join(" + ")} = ${total} = (${N}+1)(${N}+2)/2$. ✓`,
        `它们的态数加起来：$${ls.map((l) => `${2 * l + 1}`).join(" + ")} = ${total} = (${N}+1)(${N}+2)/2$。✓`,
      ),
    };
  },
);

/** threeDimensionalOscillator is the topic on the harmonic oscillator in three dimensions. */
export const threeDimensionalOscillator: TopicDef = {
  id: "three-dimensional-oscillator",
  title: t("The Three-Dimensional Oscillator", "三维谐振子"),
  summary: t(
    "Add the energies of three independent oscillators, count the (N + 1)(N + 2)/2 states of an isotropic level, and find the values of l, stepping by 2, that the level contains.",
    "把三个独立谐振子的能量相加，数出各向同性能级的 (N + 1)(N + 2)/2 个态，并找出该能级包含的、每次相差 2 的 l 值。",
  ),
  strand: "modern",
  prerequisites: ["quantum-harmonic-oscillator", "orbital-angular-momentum"],
  encompasses: [],
  intro: t(
    `A ball on springs pulling it toward a point oscillates in three directions at once. Its quantum version separates into three one-dimensional oscillators, so we already know its energies.

When the springs are equal the levels become highly degenerate, and the same states can be sorted by angular momentum. The two ways of counting must agree, and they do.

In this lesson we find the levels of the three-dimensional oscillator and count their states.`,
    `被弹簧拉向一点的小球在三个方向上同时振动。它的量子版本分离成三个一维谐振子，所以我们已经知道它的能量。

当弹簧相同时，能级高度简并，同样的态还可以按角动量分类。两种计数方法必须一致，结果确实一致。

这节课求三维谐振子的能级并数出它们的态。`,
  ),
  knowledgePoints: [anisoKP, degeneracyKP, lValuesKP],
};
